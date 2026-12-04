// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

/// @title Cota do Fundo Horta da Vila (fictício, só rede de teste)
/// @notice Contrato educativo do site Maria Cota (Hacklab Glina 2026, Desafio 05).
///         Não representa nenhum fundo real e não tem valor.
/// @dev decimals = 6: 1 cota = 1.000.000 unidades mínimas.
///      A função corrigirSaldoSemEvento é um DEFEITO DE PROPÓSITO: ela muda um saldo
///      sem emitir evento, para que o site mostre como detecta saldo que não bate.
contract CotaHortaDaVila {
    string public constant name = "Cota Fundo Horta da Vila (teste)";
    string public constant symbol = "MCOTA";
    uint8 public constant decimals = 6;

    address public administrador;
    uint256 public totalSupply;
    mapping(address => uint256) public balanceOf;
    mapping(address => uint256) public bloqueado;
    mapping(address => mapping(address => uint256)) public allowance;

    // Padrão ERC-20
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    // Eventos do ciclo de vida da cota
    event Emissao(address indexed para, uint256 quantidade, string documento);
    event Bloqueio(address indexed carteira, uint256 quantidade, string motivo);
    event Desbloqueio(address indexed carteira, uint256 quantidade);
    event Resgate(address indexed carteira, uint256 quantidade, uint256 valorPagoCentavos);
    event OperacaoRecusada(address indexed de, address indexed para, uint256 quantidade, string motivo);

    modifier soAdmin() {
        require(msg.sender == administrador, "so o administrador");
        _;
    }

    constructor() {
        administrador = msg.sender;
    }

    function disponivel(address carteira) public view returns (uint256) {
        uint256 b = balanceOf[carteira];
        uint256 l = bloqueado[carteira];
        return b > l ? b - l : 0;
    }

    // ---------- Emissão ----------
    function emitir(address para, uint256 quantidade, string calldata documento) public soAdmin {
        require(para != address(0), "endereco vazio");
        totalSupply += quantidade;
        balanceOf[para] += quantidade;
        emit Transfer(address(0), para, quantidade);
        emit Emissao(para, quantidade, documento);
    }

    /// @notice Emite para várias carteiras na mesma transação (vários eventos no mesmo bloco).
    function emitirLote(address[] calldata para, uint256[] calldata quantidades, string calldata documento) external soAdmin {
        require(para.length == quantidades.length, "tamanhos diferentes");
        for (uint256 i = 0; i < para.length; i++) emitir(para[i], quantidades[i], documento);
    }

    // ---------- Bloqueio ----------
    function bloquear(address carteira, uint256 quantidade, string calldata motivo) external soAdmin {
        require(bloqueado[carteira] + quantidade <= balanceOf[carteira], "bloqueio maior que o saldo");
        bloqueado[carteira] += quantidade;
        emit Bloqueio(carteira, quantidade, motivo);
    }

    function desbloquear(address carteira, uint256 quantidade) external soAdmin {
        require(quantidade <= bloqueado[carteira], "desbloqueio maior que o bloqueado");
        bloqueado[carteira] -= quantidade;
        emit Desbloqueio(carteira, quantidade);
    }

    // ---------- Transferência ----------
    /// @dev Se a quantidade passa do disponível (saldo menos bloqueado), a operação é
    ///      recusada: nada se move, o contrato registra OperacaoRecusada e devolve false.
    function transfer(address to, uint256 value) external returns (bool) {
        return _mover(msg.sender, to, value);
    }

    function approve(address spender, uint256 value) external returns (bool) {
        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) external returns (bool) {
        require(allowance[from][msg.sender] >= value, "sem autorizacao");
        allowance[from][msg.sender] -= value;
        return _mover(from, to, value);
    }

    function _mover(address from, address to, uint256 value) internal returns (bool) {
        require(to != address(0), "use o resgate para encerrar cotas");
        if (value > balanceOf[from]) {
            emit OperacaoRecusada(from, to, value, "saldo insuficiente");
            return false;
        }
        if (value > disponivel(from)) {
            emit OperacaoRecusada(from, to, value, "cotas bloqueadas");
            return false;
        }
        balanceOf[from] -= value;
        balanceOf[to] += value;
        emit Transfer(from, to, value);
        return true;
    }

    // ---------- Resgate ----------
    /// @param valorPagoCentavos valor pago em centavos de real; 0 = não informado.
    function resgatar(address carteira, uint256 quantidade, uint256 valorPagoCentavos) external soAdmin {
        require(quantidade <= disponivel(carteira), "cotas indisponiveis");
        balanceOf[carteira] -= quantidade;
        totalSupply -= quantidade;
        emit Transfer(carteira, address(0), quantidade);
        emit Resgate(carteira, quantidade, valorPagoCentavos);
    }

    // ---------- Defeito de propósito ----------
    /// @notice NÃO USE em contrato real. Altera o saldo sem emitir nenhum evento,
    ///         para demonstrar a verificação de consistência do site.
    function corrigirSaldoSemEvento(address carteira, uint256 novoSaldo) external soAdmin {
        uint256 antigo = balanceOf[carteira];
        balanceOf[carteira] = novoSaldo;
        totalSupply = totalSupply + novoSaldo - antigo;
    }
}
