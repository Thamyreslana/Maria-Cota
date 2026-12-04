// Maria Cota: publica o contrato de cotas na rede de teste e cria as transações de exemplo.
// Precisa de computador com Node 18+. Passo a passo no README (seção "Como reproduzir").
//   npm install ethers@6 solc@0.8.28
//   node reproduzir.js https://ethereum-sepolia-rpc.publicnode.com
// Na primeira vez, o script cria o arquivo chaves.json com carteiras novas e para,
// mostrando o endereço do administrador para você mandar ETH de teste (torneira).
// NUNCA publique o chaves.json: ele tem as chaves privadas. Ele já está no .gitignore.
const {ethers}=require('ethers');const solc=require('solc');const fs=require('fs');const path=require('path');
const RPC=process.argv[2]||'https://ethereum-sepolia-rpc.publicnode.com';
const SAIDA=path.join(__dirname,'sepolia.json');
const KF=path.join(__dirname,'chaves.json');
const NOMES=['admin','maria','beto','cris','outra','vazia'];
const C=x=>ethers.parseUnits(String(x),6); // 6 casas decimais: 1 cota = 1.000.000 unidades mínimas

function compilar(){
  const src={'CotaHortaDaVila.sol':{content:fs.readFileSync(path.join(__dirname,'CotaHortaDaVila.sol'),'utf8')}};
  const out=JSON.parse(solc.compile(JSON.stringify({language:'Solidity',sources:src,settings:{optimizer:{enabled:true,runs:200},evmVersion:'paris',outputSelection:{'*':{'*':['abi','evm.bytecode.object','metadata']}}}})));
  const e=(out.errors||[]).filter(x=>x.severity==='error');if(e.length)throw new Error(e.map(x=>x.formattedMessage).join('\n'));
  const c=out.contracts['CotaHortaDaVila.sol'].CotaHortaDaVila;
  return{abi:c.abi,bytecode:'0x'+c.evm.bytecode.object,metadata:c.metadata};
}
(async()=>{
  if(!fs.existsSync(KF)){
    const k={};for(const n of NOMES)k[n]=ethers.Wallet.createRandom().privateKey;
    fs.writeFileSync(KF,JSON.stringify(k,null,1),{mode:0o600});
    console.log('Criei chaves.json (NÃO publique). Mande ETH de teste para o administrador e rode de novo:');
    console.log('  ',new ethers.Wallet(k.admin).address);return;
  }
  const K=JSON.parse(fs.readFileSync(KF));
  const p=new ethers.JsonRpcProvider(RPC);const net=await p.getNetwork();
  const w={},A={};for(const n of NOMES){A[n]=new ethers.Wallet(K[n]).address;w[n]=new ethers.NonceManager(new ethers.Wallet(K[n],p));}
  const saldo=await p.getBalance(A.admin);
  console.log('Rede',net.chainId.toString(),'· administrador',A.admin,'· saldo',ethers.formatEther(saldo),'ETH');
  if(saldo===0n)throw new Error('O administrador está sem ETH de teste. Use uma torneira (faucet) da Sepolia.');
  const b=compilar();fs.writeFileSync(path.join(__dirname,'abi.json'),JSON.stringify(b.abi,null,1));
  // Progresso salvo em progresso.json: se a conexão cair no meio, rodar de novo continua de onde parou.
  const PF=path.join(__dirname,'progresso.json');
  const prog=fs.existsSync(PF)?JSON.parse(fs.readFileSync(PF)):{contrato:null,blocoInicial:null,feitos:[]};
  const salvar=()=>fs.writeFileSync(PF,JSON.stringify(prog,null,1));
  const esperarFila=async(a)=>{while(await p.getTransactionCount(a,'pending')>await p.getTransactionCount(a,'latest'))await new Promise(r=>setTimeout(r,4000));};
  for(const n of NOMES)await esperarFila(A[n]);
  if(!prog.contrato){
    const F=new ethers.ContractFactory(b.abi,b.bytecode,w.admin);const c0=await F.deploy();const dr=await c0.deploymentTransaction().wait(2);
    prog.contrato=await c0.getAddress();prog.blocoInicial=dr.blockNumber;prog.feitos.push({passo:'publicar o contrato',tx:dr.hash,bloco:dr.blockNumber,status:'aprovada'});salvar();
  }
  const end=prog.contrato;
  while((await p.getCode(end))==='0x')await new Promise(r=>setTimeout(r,3000));
  console.log('✓ contrato',end);
  const c=new ethers.Contract(end,b.abi,p);const adm=c.connect(w.admin);
  // Espera 2 blocos em cada passo: servidores públicos às vezes estão um bloco atrasados.
  const passo=async(nome,fn)=>{
    if(prog.feitos.some(x=>x.passo===nome)){console.log('· já feito:',nome);return;}
    for(let t=1;;t++){
      try{const tx=await fn();const r=await tx.wait(2);prog.feitos.push({passo:nome,tx:r.hash,bloco:r.blockNumber,status:r.status===1?'aprovada':'falhou'});salvar();console.log('✓',nome,r.hash);return;}
      catch(e){if(t>=4)throw e;console.log('… tentando de novo:',nome,'(',e.shortMessage||e.message,')');for(const n of NOMES)await esperarFila(A[n]);}
    }
  };
  await passo('Emissão em lote: 3 cotas para Maria e 5 para Cris (mesmo bloco)',()=>adm.emitirLote([A.maria,A.cris],[C(3),C(5)],'Boletim de subscrição nº 001 (fictício)'));
  for(const n of ['maria','cris'])await passo('ETH de teste para o gás de '+n,async()=>{if(await p.getBalance(A[n])>0n)return{wait:async()=>({hash:'(já tinha saldo)',blockNumber:null,status:1})};return w.admin.sendTransaction({to:A[n],value:ethers.parseEther('0.0003')});});
  await passo('Bloqueio de 1 cota da Maria, com o motivo em branco',()=>adm.bloquear(A.maria,C(1),''));
  await passo('Maria tenta enviar 3 cotas ao Beto: o contrato recusa',()=>c.connect(w.maria).transfer(A.beto,C(3)));
  await passo('Desbloqueio de 1 cota da Maria',()=>adm.desbloquear(A.maria,C(1)));
  await passo('Maria envia 1,5 cota ao Beto',()=>c.connect(w.maria).transfer(A.beto,C(1.5)));
  await passo('Resgate de 0,5 cota do Beto, sem valor pago informado',()=>adm.resgatar(A.beto,C(0.5),0));
  await passo('Cris envia 2 cotas para outra carteira',()=>c.connect(w.cris).transfer(A.outra,C(2)));
  await passo('Defeito de propósito: saldo da Cris vira 4 sem nenhum evento',()=>adm.corrigirSaldoSemEvento(A.cris,C(4)));
  const log=prog.feitos;const dr={blockNumber:prog.blocoInicial};
  const finais={};for(const n of ['maria','beto','cris','outra','vazia'])finais[n]=ethers.formatUnits(await c.balanceOf(A[n]),6);
  const res={rede:Number(net.chainId),contrato:end,blocoInicial:dr.blockNumber,administrador:A.admin,carteiras:{maria:A.maria,beto:A.beto,cris:A.cris,outra:A.outra,vazia:A.vazia},saldosFinais:finais,transacoes:log};
  fs.writeFileSync(SAIDA,JSON.stringify(res,null,1));fs.writeFileSync(path.join(__dirname,'metadata.json'),b.metadata);
  console.log('Pronto. Resultado em sepolia.json. Saldos finais:',finais);
})().catch(e=>{console.error('Erro:',e.shortMessage||e.message);process.exit(1);});
