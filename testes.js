// Testes da tradução de eventos do Maria Cota.
// Rodar: node --test testes.js   (Node 18 ou mais novo, sem instalar nada)
// Os testes leem o código do leitor direto do index.html (entre LEITOR-INICIO e LEITOR-FIM).
const test=require('node:test');const assert=require('node:assert/strict');
const fs=require('fs');const path=require('path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const ini=html.indexOf('/* LEITOR-INICIO'),fim=html.indexOf('/* LEITOR-FIM */');
const L=new Function(html.slice(ini,fim)+'\nreturn LeitorCota;')();

// ---------- Ajudantes para montar logs como a rede devolve ----------
const T={Transfer:'0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef',Emissao:'0x2dd2a8564f139f07819ad6440489cbb82b1a2a3224a96347e6da741eb3c1c959',Bloqueio:'0x6d1725315dbc3b6ed1d8e9118766f076d8b2cc45b65379fce35d516bc44cd239',Desbloqueio:'0xef0a4806cbf194bb1920c6b4770dc0780cb3e80f421621171b645b78d2e50edb',Resgate:'0x93996e3b2315757779039e84605470d9d2d8ee4682b307432490afad914a4e3e',Recusa:'0x492d0071f67ad16843748debc05475e7c80d6005d8c624d6ed93ac907ec42b2e'};
const EU='0x'+'a'.repeat(40),OUTRO='0x'+'b'.repeat(40),Z=L.ZERO;
const top=a=>'0x'+a.slice(2).padStart(64,'0');
const n=x=>BigInt(x).toString(16).padStart(64,'0');
const str=s=>{const h=Buffer.from(s,'utf8').toString('hex');return n(h.length/2)+h.padEnd(Math.ceil(h.length/64)*64||0,'0');};
let seq=0;
const log=(tipo,topicos,dados,{bloco=100,itx=0,ilog=seq++,tx='0x'+String(bloco).padStart(4,'0')+'0'.repeat(60)}={})=>({topics:[T[tipo],...topicos.map(top)],data:'0x'+dados,blockNumber:'0x'+bloco.toString(16),transactionIndex:'0x'+itx.toString(16),logIndex:'0x'+ilog.toString(16),transactionHash:tx});
const um=1000000n; // decimals 6
const dec=ls=>L.ordenarSemRepetir(ls.map(L.decodificarLog));
const trad=(ls,extra={})=>L.traduzir(dec(ls),EU,{decimals:6,tempos:{100:1764849600,101:1764936000},fuso:'America/Sao_Paulo',...extra});

test('unidades mínimas viram cotas com 6 casas decimais',()=>{
  assert.equal(L.formatarQtd(1000000n,6),'1');
  assert.equal(L.formatarQtd(1500000n,6),'1,5');
  assert.equal(L.formatarQtd(1234567000000n,6),'1.234.567');
  assert.equal(L.cotas(1000000n,6),'1 cota');
  assert.equal(L.cotas(2000000n,6),'2 cotas');
  assert.equal(L.cotas(0n,6),'0 cotas');
  assert.equal(L.cotas(1000000n,null),'1000000 unidades mínimas');
});

test('endereço inválido é recusado antes de qualquer consulta',()=>{
  assert.equal(L.validarEndereco('').erro,'vazio');
  assert.equal(L.validarEndereco('abc').erro,'sem0x');
  assert.equal(L.validarEndereco('0x123').erro,'tamanho');
  assert.equal(L.validarEndereco('0x'+'g'.repeat(40)).erro,'caractere');
  assert.equal(L.validarEndereco(Z).erro,'zero');
  assert.deepEqual(L.validarEndereco('  0x'+'A'.repeat(40)+' '),{ok:true,endereco:EU});
});

test('emissão: Emissao + Transfer(0→você) viram UM momento, com data e documento',()=>{
  const it=trad([log('Transfer',[Z,EU],n(3n*um)),log('Emissao',[EU],n(3n*um)+n(64)+str('Boletim nº 1'))]);
  assert.equal(it.length,1);
  assert.equal(it[0].tipo,'emissao');
  assert.equal(it[0].frase,'Em 4 de dezembro de 2025, você recebeu 3 cotas novas, criadas pelo fundo e enviadas para a sua carteira.');
  assert.match(it[0].detalhe,/Boletim nº 1/);
  assert.equal(it[0].alertas.length,0);
  assert.equal(it[0].brutos.length,2);
  assert.match(it[0].naoProva,/pagamento.*lastro/);
  assert.match(it[0].id,/^0x[0-9a-f]+:\d+$/);
});

test('transferência enviada e recebida, com contraparte e nome conhecido',()=>{
  const it=trad([log('Transfer',[OUTRO,EU],n(15n*um/10n)),log('Transfer',[EU,OUTRO],n(um),{bloco:101})],{nomes:{[OUTRO]:'Beto'}});
  assert.equal(it[0].frase,'Em 4 de dezembro de 2025, você recebeu 1,5 cota da carteira de Beto (0xbbbb…bbbb).');
  assert.equal(it[1].frase,'Em 5 de dezembro de 2025, você enviou 1 cota para a carteira de Beto (0xbbbb…bbbb).');
  assert.equal(it[1].delta,-um);
});

test('bloqueio sem motivo é sinalizado como dado ausente',()=>{
  const it=trad([log('Bloqueio',[EU],n(um)+n(64)+n(0))]);
  assert.equal(it[0].tipo,'bloqueio');
  assert.match(it[0].frase,/1 cota da sua carteira foi bloqueada/);
  assert.equal(it[0].alertas[0][0],'Motivo não informado');
  assert.equal(it[0].delta,0n);
});

test('desbloqueio',()=>{
  const it=trad([log('Desbloqueio',[EU],n(2n*um))]);
  assert.match(it[0].frase,/2 cotas da sua carteira foram desbloqueadas/);
});

test('operação recusada: aparece, mas não muda o saldo',()=>{
  const it=trad([log('Recusa',[EU,OUTRO],n(3n*um)+n(64)+str('cotas bloqueadas'))]);
  assert.equal(it[0].tipo,'recusada');
  assert.match(it[0].frase,/você tentou enviar 3 cotas .* mas o contrato recusou \(cotas bloqueadas\)/);
  assert.equal(it[0].delta,0n);
});

test('resgate sem valor pago é sinalizado; com valor mostra reais',()=>{
  const sem=trad([log('Transfer',[EU,Z],n(um/2n)),log('Resgate',[EU],n(um/2n)+n(0))]);
  assert.equal(sem.length,1);
  assert.match(sem[0].frase,/você resgatou 0,5 cota/);
  assert.equal(sem[0].alertas[0][0],'Valor pago não informado');
  const com=trad([log('Transfer',[EU,Z],n(um)),log('Resgate',[EU],n(um)+n(10450))]);
  assert.equal(com[0].detalhe,'O contrato anotou um pagamento de R$ 104,50.');
  assert.match(com[0].naoProva,/não um comprovante/);
});

test('vários eventos no mesmo bloco seguem a ordem da transação e do evento',()=>{
  const a=log('Transfer',[Z,EU],n(um),{bloco:100,itx:2,ilog:7,tx:'0xc'});
  const b=log('Transfer',[EU,OUTRO],n(um),{bloco:100,itx:2,ilog:9,tx:'0xc'});
  const c=log('Bloqueio',[EU],n(um)+n(64)+str('x'),{bloco:100,itx:0,ilog:1,tx:'0xa'});
  const ev=dec([b,c,a]);
  assert.deepEqual(ev.map(e=>e.indiceLog),[1,7,9]);
});

test('consulta repetida não duplica a linha do tempo',()=>{
  const a=log('Transfer',[Z,EU],n(um),{ilog:3}),b=log('Transfer',[EU,OUTRO],n(um),{ilog:4});
  assert.equal(dec([a,b,a,b,a]).length,2);
});

test('saldo reconstruído pelos eventos e divergência',()=>{
  const ev=dec([log('Transfer',[Z,EU],n(5n*um)),log('Transfer',[EU,OUTRO],n(2n*um))]);
  assert.equal(L.reconstruirSaldo(ev,EU),3n*um);
  // o contrato diria 4: a página compara e sinaliza (r.divergente)
  assert.notEqual(L.reconstruirSaldo(ev,EU),4n*um);
});

test('evento desconhecido não some: vira alerta',()=>{
  const l={topics:['0x'+'1'.repeat(64),top(EU)],data:'0x',blockNumber:'0x64',transactionIndex:'0x0',logIndex:'0x0',transactionHash:'0xf'};
  const it=trad([l]);
  assert.equal(it[0].tipo,'desconhecido');
  assert.equal(it[0].alertas[0][0],'Não consegui interpretar');
});

test('data ausente é dita, não inventada',()=>{
  const it=L.traduzir(dec([log('Transfer',[Z,EU],n(um),{bloco:555})]),EU,{decimals:6,tempos:{}});
  assert.match(it[0].frase,/^Numa data que não consegui confirmar/);
  assert.equal(it[0].alertas[0][0],'Data não confirmada');
});

// ---------- Falhas de rede: erro de consulta nunca vira "saldo zero" ----------
function rede(resp){return async(url,opt)=>{const b=JSON.parse(opt.body);const r=resp(url,b.method,b.params);if(r instanceof Error)throw r;return{ok:true,json:async()=>({result:r})};};}
const base={rpcs:['http://rpc'],contrato:'0x'+'c'.repeat(40),carteira:EU};

test('RPC indisponível → erro "rpc-indisponivel"',async()=>{
  global.fetch=rede(()=>new Error('offline'));
  await assert.rejects(L.lerCarteira(base),e=>e.tipo==='rpc-indisponivel');
});
test('rede errada → erro "rede"',async()=>{
  global.fetch=rede((u,m)=>m==='eth_chainId'?'0x1':null);
  await assert.rejects(L.lerCarteira(base),e=>e.tipo==='rede'&&e.det.recebida===1);
});
test('contrato inexistente → erro "sem-contrato"',async()=>{
  global.fetch=rede((u,m)=>m==='eth_chainId'?'0xaa36a7':m==='eth_getCode'?'0x':null);
  await assert.rejects(L.lerCarteira(base),e=>e.tipo==='sem-contrato');
});
test('carteira sem eventos → saldo 0 confirmado (não é erro)',async()=>{
  global.fetch=rede((u,m,p)=>({eth_chainId:'0xaa36a7',eth_getCode:'0x60',eth_blockNumber:'0x10',eth_getLogs:[]})[m]??(p[0].data.startsWith('0x313ce567')?'0x'+n(6):p[0].data.startsWith('0x70a08231')||p[0].data.startsWith('0x226cda83')?'0x'+n(0):'0x'+n(32)+str('X')));
  const r=await L.lerCarteira(base);
  assert.equal(r.saldo,0n);assert.equal(r.itens.length,0);assert.equal(r.divergente,false);
});
test('metadado ausente (decimals) → aviso e quantidades em unidades mínimas',async()=>{
  global.fetch=rede((u,m,p)=>({eth_chainId:'0xaa36a7',eth_getCode:'0x60',eth_blockNumber:'0x10',eth_getLogs:[]})[m]??(p[0].data.startsWith('0x70a08231')?'0x'+n(1500000):'0x'));
  const r=await L.lerCarteira(base);
  assert.equal(r.meta.decimals,null);
  assert.ok(r.avisos.some(a=>a[0]==='Casas decimais não informadas'));
  assert.equal(r.divergente,true); // saldo 1.500.000 sem nenhum evento que explique
});
test('saldo que não pôde ser lido fica null, não zero',async()=>{
  global.fetch=rede((u,m,p)=>({eth_chainId:'0xaa36a7',eth_getCode:'0x60',eth_blockNumber:'0x10',eth_getLogs:[]})[m]??(p[0].data.startsWith('0x313ce567')?'0x'+n(6):p[0].data.startsWith('0x70a08231')?new Error('falhou'):'0x'+n(32)+str('X')));
  const r=await L.lerCarteira(base);
  assert.equal(r.saldo,null);assert.ok(r.avisos.some(a=>a[0]==='Saldo não lido'));
});

test('reorganização: log marcado como removido é ignorado; evento recente avisa que ainda pode mudar',async()=>{
  const C='0x'+'c'.repeat(40);
  const velho=log('Transfer',[Z,EU],n(2n*um),{bloco:0x10,ilog:1,tx:'0xa1'});
  const novo=log('Transfer',[Z,EU],n(um),{bloco:0x30,ilog:2,tx:'0xa2'});
  const desfeito={...log('Transfer',[Z,EU],n(5n*um),{bloco:0x31,ilog:3,tx:'0xa3'}),removed:true};
  global.fetch=rede((u,m,p)=>{
    if(m==='eth_getBlockByNumber')return p[0]==='finalized'?{number:'0x20'}:{timestamp:'0x6931a400'};
    return ({eth_chainId:'0xaa36a7',eth_getCode:'0x60',eth_blockNumber:'0x40',eth_getLogs:[velho,novo,desfeito]})[m]??(p[0].data.startsWith('0x313ce567')?'0x'+n(6):p[0].data.startsWith('0x70a08231')?'0x'+n(3n*um):'0x'+n(32)+str('X'));
  });
  const r=await L.lerCarteira({...base,contrato:C});
  assert.equal(r.itens.length,2);
  assert.equal(r.reconstruido,3n*um);
  assert.equal(r.finalizado,0x20);
  assert.ok(!r.itens[0].alertas.some(a=>a[0]==='Ainda pode mudar'));
  assert.ok(r.itens[1].alertas.some(a=>a[0]==='Ainda pode mudar'));
});
