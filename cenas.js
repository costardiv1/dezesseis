/* As cenas do livro.
   Cada cena tem falas (f) e peças (p). O tempo é contado em falas: 0 = primeira fala, 1 = segunda...
   Peça: i = imagem; h = desenho; a = [x%, y%, largura] deitado; m = o mesmo em pé (celular);
   r = giro; k = quadros [tempo, dx%, dy%, giro, escala, opacidade].
   Fala: texto puro = tira de papel; '#' = letras grandes; '~' = escrito à mão; '!' = tira preta. */
const SOL='<svg viewBox="0 0 200 200" fill="none" stroke="#fffbe8" stroke-width="7" stroke-linecap="round"><path d="M100 58c30-3 45 20 42 43s-22 42-45 40-41-24-38-46 18-36 41-37z" fill="#ffd84a"/><path d="M100 36V12M146 55l17-18M165 100h25M147 146l18 17M100 164v25M54 147l-18 18M36 100H10M53 54 36 36"/></svg>';
const CASA='<svg viewBox="0 0 420 400"><path d="M8 12 411 7l3 382-402 5z" fill="#fffdf6"/><path d="M10 139 412 135M11 265l401-4M143 10l3 382M277 9l3 381" stroke="#ebe5d3" stroke-width="2"/><g fill="none" stroke="#1b3f9c" stroke-linecap="round" stroke-linejoin="round"><path d="M95 164 95 135 285 135M313 135 385 135 385 325 322 325M290 325 95 325 95 206M95 235 215 235M215 135 215 202M215 230 215 247M215 275 215 325M275 135 275 195 250 195M225 195 215 195M275 195 290 195M352 195 385 195" stroke-width="5.4"/><path d="M91 164v42M99 164v42M91 164h8M91 206h8M215 202h-28a28 28 0 0 0 28 28M215 275h-28a28 28 0 0 1 28-28M250 195v-25a25 25 0 0 0-25 25M285 135v28a28 28 0 0 0 28-28M290 325v-32a32 32 0 0 1 32 32M148 141h44v48h-44zM148 157h44M153 144h15v9h-15zM173 144h15v9h-15zM101 278h52v38h-52zM116 278v38M104 283h8v28h-8zM224 141h14v7h-14zM231 148a8 9 0 1 0 .1 0M352 141h27v48h-27zM357 150h17v12h-17zM359 172a4 4 0 1 0 .1 0M371 172a4 4 0 1 0 .1 0M359 181a3 3 0 1 0 .1 0M371 181a3 3 0 1 0 .1 0M356 226h24v76h-24zM372 226v76M356 239h16M356 289h16" stroke-width="2.1"/><path d="M52 171a14 14 0 1 0 .1 0M52 162v-10M52 208v10M33 185h-10M38 171l-7-7M38 199l-7 7M66 171l7-7M66 199l7 7M72 185h9" stroke-width="2.6"/><path d="M122 100v-22M122 78c-15 3-22-11-13-19-4-13 13-19 19-9 13-5 21 10 12 18 1 9-10 14-18 10M165 108l4-9 4 9M180 112l4-9 4 9M236 110l4-9 4 9M251 106l4-9 4 9" stroke-width="2.1"/><path d="M95 128V28h290v100" stroke-width="2.1" stroke-dasharray="7 7"/></g><g class="traco" fill="none" stroke="#1b3f9c" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M284 39 374 37 376 106 285 108Z"/></g><g font-family="Reenie Beanie" fill="#1b3f9c" text-anchor="middle"><text x="138" y="225" font-size="24">quarto</text><text x="152" y="262" font-size="24">quarto</text><text x="254" y="165" font-size="20">wc</text><text x="317" y="183" font-size="24">cozinha</text><text x="286" y="264" font-size="31">sala</text><text x="205" y="80" font-size="30">quintal</text><text class="op" x="330" y="83" font-size="34">Opala</text><text x="212" y="372" font-size="42">só se for a quarenta</text></g></svg>';
const NOTA='<svg viewBox="0 0 400 260"><path d="M5 8 393 2l4 248-391 6z" fill="#fdfcf6"/><g stroke="#a9c4e4">'+Array.from({length:7},(_,i)=>`<path d="M8 ${44+i*32}h384"/>`).join('')+'</g><path d="M52 6v248" stroke="#e58b8b"/><g font-family="Reenie Beanie" fill="#1b3f9c"><text x="76" y="103" font-size="58">não freou</text><text class="t2" x="76" y="167" font-size="50">não freou ou<tspan x="76" dy="50">não conseguiu?</tspan></text></g><path class="traco" pathLength="1" d="M66 92C120 80 170 98 250 82" fill="none" stroke="#1b3f9c" stroke-width="5" stroke-linecap="round"/></svg>';
const CRUZES4='<svg viewBox="0 0 390 150" stroke="#2a1712" stroke-width="3" fill="#f6f2e6"><path d="M60 142V60H34V44h26V16h16v28h26v16H76v82zM146 144V56h-28V40h28V8h16v32h28v16h-28v88zM232 142V66h-24V51h24V26h14v25h24v15h-24v76z"/><path fill="#7cc3ef" d="M318 145V54h-28V37h28V5h17v32h28v17h-28v91z"/></svg>';
const PIPA_DES='<svg viewBox="0 0 300 380"><path d="M4 6 294 2l4 372-292 4z" fill="#fdfcf6"/><g stroke="#a9c4e4">'+Array.from({length:12},(_,i)=>`<path d="M8 ${38+i*28}h286"/>`).join('')+'</g><path d="M46 4v372" stroke="#e58b8b"/><g class="traco" fill="none" stroke="#222" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M196 40 246 96 196 172 148 96zM196 40V172M148 96h98M196 172c-26 22 22 40-4 62s22 38-4 60 20 34-8 56"/></g><text class="dúvida" x="86" y="350" font-family="Reenie Beanie" font-size="88" fill="#1b3f9c">?</text></svg>';
const CRUZES='<svg viewBox="0 0 300 150" stroke="#2a1712" stroke-width="3" fill="#f6f2e6"><path d="M60 142V60H34V44h26V16h16v28h26v16H76v82zM146 144V56h-28V40h28V8h16v32h28v16h-28v88zM232 142V66h-24V51h24V26h14v25h24v15h-24v76z"/></svg>';
const MESA='<img data-src="img/mesa.webp" alt="" width="1248" height="848"><img class="bt" data-src="img/botao.webp" alt="" width="356" height="348">';
const FOLHA='<img data-src="img/envelope.webp" alt="" width="768" height="872"><span class="folha"><svg viewBox="0 0 300 380"><path d="M4 6 296 3l2 374-296 1z" fill="#fdfcf6"/><g stroke="#a9c4e4">'+Array.from({length:14},(_,i)=>`<path d="M6 ${52+i*23}h288"/>`).join('')+'</g><path d="M40 6v370" stroke="#e79a9a"/><path d="M4 126 297 124M3 250l294-2" stroke="#d8d0bb" stroke-width="2.5"/><g fill="none" stroke="#1b3f9c" stroke-width="1.6" stroke-linecap="round">'+Array.from({length:10},(_,l)=>{let d=`M48 ${73+l*23}`,x=48,n=l*5;const f=l==9?150:[272,280,262,276,268,282,258,274,266][l];while(x<f){const letras=[5,3,7,4,2,6,5,8,3][n%9];for(let k=0;k<letras&&x<f;k++,n++){const w=[5.5,4.5,6.5,5][n%4],a=[7,5,8,16,6,7,-9][(n*3+l)%7];d+=`c${w*.1} ${-a} ${w*.75} ${-a} ${w*.6} ${-a*.25}s${w*.1} ${a*.35} ${w*.4} ${a*.25}`;x+=w}d+='m6 0';x+=6;n++}return `<path d="${d}"/>`}).join('')+'</g><g fill="#1b3f9c" font-family="Reenie Beanie" font-size="38"><text x="48" y="47">Sofia,</text><text x="222" y="334">João</text></g></svg></span><img class="frente" data-src="img/envfrente.webp" alt="" width="768" height="872">';
const PAPEL=t=>`<svg viewBox="0 0 320 130"><path d="M6 10 308 3l8 112-306 11z" fill="#fdfcf6"/><path d="M160 5v118" stroke="#ddd5c2" stroke-width="2"/><circle cx="292" cy="104" r="11" fill="#2f55b8" opacity=".55"/><text x="158" y="76" text-anchor="middle" font-family="Reenie Beanie" font-size="38" fill="#1b3f9c">${t}</text></svg>`;
const RISCADA='<svg viewBox="0 0 300 340"><path d="M6 6 292 2l5 330-288 5z" fill="#f4eedd"/><g font-family="Special Elite" font-size="25" fill="#222" text-anchor="end"><text x="232" y="52">120</text><text x="232" y="86">340</text><text x="232" y="120">715</text><text x="232" y="154">1.480</text><text x="232" y="188">2.960</text></g><path d="M130 200h112" stroke="#222" stroke-width="2"/><g font-family="Special Elite" font-size="21" fill="#222"><text x="34" y="240">Sofia.</text><text x="34" y="268">Ônibus das 6h30.</text><text x="34" y="296">Anda lendo.</text></g><path class="traco" pathLength="1" d="M270 26C200 120 120 210 26 314" fill="none" stroke="#b3121d" stroke-width="8" stroke-linecap="round"/></svg>';
const FUBA='<svg viewBox="0 0 400 190"><ellipse cx="200" cy="160" rx="194" ry="26" fill="#f6f2e6" stroke="#b9b2a4" stroke-width="3"/><path d="M50 78v62c0 26 300 26 300 0V78z" fill="#e9a91c" stroke="#f6f2e6" stroke-width="6"/><path d="M50 78c0-34 300-34 300 0s-300 34-300 0z" fill="#f8cf55" stroke="#f6f2e6" stroke-width="6"/><g fill="#c9860f"><circle cx="110" cy="128" r="4"/><circle cx="170" cy="138" r="5"/><circle cx="240" cy="132" r="4"/><circle cx="300" cy="126" r="5"/></g></svg>';
const PREGO='<svg viewBox="0 0 60 60"><circle cx="30" cy="26" r="11" fill="#8b8f94" stroke="#2a2a2e" stroke-width="3"/><circle cx="27" cy="23" r="3.5" fill="#dfe3e6"/></svg>';
const CAL=()=>'<div class="cal"><b>Novembro</b><div>'+Array.from({length:30},(_,i)=>`<span data-d="${i}">${i+1}</span>`).join('')+'</div></div>';
const VELAS=(n,base,topo,larg,prof)=>{let s=base;for(let i=0;i<n;i++){const t=i/n*6.283,x=50+Math.cos(t)*larg*(i%2?.62:1),y=topo+Math.sin(t)*prof*(i%2?.55:1);s+=`<span class="vela" style="left:${x-1.1}%;bottom:${100-y}%;z-index:${Math.round(y)};--g:${((i*37)%11-5)*1.1}deg;--cv:${['#d81e26','#1f5fae','#f7c21a','#2a9d68'][i%4]}"></span>`}return s};

const COPLA=t=>{const w=t.length*17+44;return `<svg viewBox="0 0 ${w} 70"><path d="M4 9 ${w-5} 2l3 58L7 67z" fill="#fdfcf6"/><text x="${w/2}" y="49" text-anchor="middle" font-family="Reenie Beanie" font-size="52" fill="#1b3f9c">${t}</text></svg>`};
const GAVETA='<svg viewBox="0 0 400 270"><path d="M4 8 396 3l2 260-392 4z" fill="#f6f2e6"/><path d="M12 15 388 11l2 245-377 4z" fill="#5d3821"/><path d="M34 36 366 33l2 200-333 4z" fill="#8a5937"/><g stroke="#754829" stroke-width="3" fill="none"><path d="M35 82c110-8 220 8 332-2M35 128c90 8 210-6 332 2M35 178c130-8 200 8 332-2"/></g><g fill="#b98a62"><path d="M176 44h48l4 58h-56zM172 166h56l-6 60h-44z"/><circle cx="200" cy="134" r="45"/><rect x="243" y="127" width="11" height="14" rx="3"/></g></svg>';

const CENAS=[
{n:'00',c:[[0,'#0f0d12'],[3.4,'#0f0d12'],[4,'#7d1a14']],t:'d',capa:'motor',f:[
 ['O motor seis cilindros ronca, bombeia gasolina e transforma o calor em energia. Os pneus cantam a mais doce melodia dos pegas noturnos em Brasília.'],
 ['No rádio, a fita que ele ganhou de seu amor toca alguma música dos Rolling Stones.'],
 ['Ele sabe que é o melhor, e por isso não vai vacilar. Ele sabe que esta noite a sua vida vai mudar para sempre.'],
 ['#Talvez esse seja o maior pega que já existiu...']],
 p:[{i:'poente',a:[50,24,112],m:[50,17,170],k:[[0,0,0],[4,-5,-6]]},
  {i:'noite',a:[30,86,62],m:[50,62,120],k:[[0,0,26],[1.2,0,0],[4,0,-8]]},
  {i:'motor',a:[31,55,46],m:[50,34,92],w:'forte',k:[[0,0,0,-4],[1,-4,3,-6],[1.5,-70,10,-20]]},
  {i:'fita',a:[30,52,36],m:[50,36,74],r:-6,w:'treme',k:[[.8,40,60,30],[1.2,0,0,0],[1.8,2,-3,3],[2.2,-70,-30,-30]]},
  {i:'veloc',a:[30,52,34],m:[50,34,74],k:[[1.8,0,95],[2.2,0,0],[4,0,-3,0,1.12]],pont:[[2,0],[2.6,90],[3.2,150],[4,205]]},
  {i:'fumo1',a:[12,88,34],m:[12,60,70],k:[[0,-30,30,0,.5],[1,0,0,4,1],[4,8,-10,-6,1.5]]},
  {i:'fumo2',a:[46,95,26],m:[88,64,60],k:[[0,30,30,0,.5],[1.4,0,0,-4,1],[4,-6,-8,6,1.6]]}]},

{n:'01',c:'#3a2b4c',t:'e',capa:'lirio',f:[
 ['#Depois do enterro, a casa ficou grande demais.'],
 ['O relógio continuava funcionando. João ficou um tempo parado na frente dele, ofendido com aquilo.'],
 ['O Opala azul metálico estava onde o pai o tinha deixado, meio torto, porque nos últimos meses Carlos já não tinha força para manobrar direito. Ninguém tinha coragem de tocar.'],
 ['— Eu nem sei dirigir, mãe.','— Ele sabia disso. Disse que você ia aprender sozinho, como aprendeu o violão.'],
 ['Girou a chave. O motor roncou alto, e só então, com o barulho cobrindo tudo, ele chorou.','!Tinha quinze anos.']],
 p:[{i:'lirio',a:[72,48,40],m:[60,33,82],w:'treme',k:[[0,0,0,-6],[1,3,6,6],[1.5,40,40,50]]},
  {i:'lirio',a:[92,88,24],m:[96,56,46],r:50,w:'treme b',k:[[0,0,0],[1,0,4,10],[1.6,40,30,60]]},
  {i:'relogio',a:[72,50,42],m:[52,34,84],w:'treme',k:[[.7,0,-100,-30],[1.2,0,0,0],[1.8,0,2,3],[2.3,0,-100,20]]},
  {h:PREGO,a:[60,18,3],m:[24,23,7],k:[[1.8,0,-40],[2.2,0,0],[5,0,0]]},
  {i:'capacete',a:[60,26,17],m:[27,28,36],r:-9,k:[[1.8,0,-60],[2.2,0,0],[5,0,0]]},
  {i:'opala',a:[73,64,52],m:[56,44,104],r:-3,w:'q-opala',luz:1,k:[[1.8,70,0],[2.4,0,0],[4,0,0],[4.3,0,0,0,1.05],[5,-3,2,0,1.12]]}],
 e:{4:'motorLiga'}},

{n:'02',c:[[0,'#101c44'],[3.3,'#101c44'],[4,'#12806f']],t:'d',capa:'volante',f:[
 ['Brasília, às três da manhã, parecia uma cidade que alguém tinha terminado de construir e esquecido de avisar as pessoas.'],
 ['Na primeira noite, o carro morreu sete vezes antes de sair da quadra.',{b:'Dar a partida',x:'morre'}],
 ['Não adiantava pensar, tinha que ouvir. O motor subia de tom, e o tom avisava a hora da marcha. A curva avisava a hora de frear. Era só prestar atenção.'],
 ['Voltou devagar. A luz da varanda estava acesa.'],
 ['Ele riu. Johnny. Experimentou o nome por dentro, como quem experimenta uma jaqueta.']],
 p:[{i:'congresso',a:[50,40,112],m:[50,31,190],k:[[0,0,0],[3.4,-4,-3],[4,0,-100]]},
  {i:'poste',a:[9,58,24],m:[12,44,40],k:[[0,0,0],[1.2,-8,0],[1.8,-60,0]]},
  {i:'radio',a:[24,74,25],m:[70,44,48],r:5,w:'treme',k:[[.8,-60,30],[1.2,0,0],[1.8,0,0],[2.2,-70,20,-20]]},
  {i:'volante',a:[31,60,34],m:[50,36,74],k:[[1.8,0,100,0],[2.2,0,0,0],[2.5,0,0,-50],[2.75,0,0,38],[3,0,0,0],[3.3,0,110,0]]},
  {i:'lampada',alt:'lampoff',a:[30,14,14],m:[50,19,30],w:'pendura',liga:[[3.3,9]],k:[[2.8,0,-100],[3.2,0,0],[3.8,0,0],[4.2,0,-100]]},
  {i:'jaqueta',a:[31,54,38],m:[52,36,80],r:-3,w:'treme',k:[[3.8,-70,0,-30],[4.25,0,0,0],[5,0,0,2]]},
  {i:'violao',a:[9,62,17],m:[14,38,30],r:-14,k:[[4,-50,20],[4.5,0,0],[5,0,0]]}]},

{n:'03',c:'#1f9e98',t:'e',capa:'cavalo',f:[
 ['— Você está tapando o sol — disse ela, sentada no banco da calçada, sem levantar os olhos do livro.',{b:'Tirar o carro',x:'sol'}],
 ['— Sabe quem eu sou?','— O menino que toca Strawberry Fields no tom errado.'],
 ['— Quando a correnteza está forte, eles enrolam o rabo em alguma coisa e ficam ali, segurando, até passar — disse ela. — Acho inteligente.'],
 ['— E se não tiver nada para segurar?','— Aí eles seguram um no outro.'],
 ['— Eu quero que essa quadra não acabe — respondeu.','A quadra acabou. Eles atravessaram a rua e começaram outra.'],
 ['~Para o João, não para o Johnny.']],
 p:[{h:SOL,a:[73,40,38],m:[56,30,80],w:'treme q-sol',k:[[0,0,0],[.7,0,-6],[1.2,14,-30,40,.6],[6,14,-34,90,.6]]},
  {i:'opala',a:[73,54,54],m:[54,36,104],w:'q-carro',k:[[0,0,0],[.6,0,0],[1.1,-120,20,-6]]},
  {i:'oculos',a:[70,66,42],m:[50,47,84],r:-5,w:'treme',k:[[.8,80,30],[1.2,0,0],[1.8,0,0],[2.2,80,30,20]]},
  {i:'violao',a:[74,35,17],m:[54,25,29],r:72,k:[[.75,60,-80],[1.2,0,0],[1.8,0,0],[2.2,60,-80]],z:-1},
  {i:'cavalo',a:[66,52,23],m:[34,34,44],w:'treme',k:[[1.8,-20,100,40],[2.25,6,0,0],[3,6,2,-6],[3.4,0,0,0],[3.8,0,0,0],[4.2,-20,-110]]},
  {i:'cavalo',a:[84,52,23],m:[70,34,44],esp:1,w:'treme b',k:[[2.9,60,10,20],[3.4,0,0,0],[3.8,0,0,0],[4.2,20,-110]]},
  {i:'mangas',a:[74,50,40],m:[55,34,84],w:'treme',k:[[3.8,30,-110,-40],[4.25,0,0,0],[4.8,0,0,4],[5.2,60,60,60]]},
  {i:'fita',a:[73,48,42],m:[52,33,88],r:-7,w:'treme',k:[[4.8,60,-60,50],[5.25,0,0,0],[6,0,-2,3]]}]},

{n:'04',c:[[0,'#f4793f'],[2,'#f4793f'],[2.5,'#5aaee0']],t:'d',capa:'kombi',f:[
 ['#Foram as melhores férias da vida dele, e tiveram a sorte de não saber disso.'],
 ['— Desiste. Esse violão come tudo. Já engoliu três palhetas e uma moeda.',{b:'Sacudir o violão',x:'sacode'}],
 ['João atravessou a cidade inteira a quarenta por hora. Foram ultrapassados por um ônibus, por uma Kombi carregada de melancias e por um senhor de bicicleta, que ainda deu um adeusinho.'],
 ['— Está vendo? — disse ela, com o braço para fora da janela. — Assim dá para ver as coisas.'],
 ['Dobrou o guardanapo e o guardou dentro do livro, junto do cavalo-marinho.']],
 p:[{i:'ipe',a:[29,46,48],m:[50,32,104],r:-4,k:[[0,0,0],[1,-6,-6,-4],[1.4,-80,-20,-20]]},
  {i:'violeta',a:[47,80,18],m:[84,54,36],r:6,w:'treme',k:[[0,0,0],[.8,0,3],[1.3,10,80]]},
  {i:'violao',a:[29,49,22],m:[50,33,40],r:172,w:'q-violao',k:[[.8,0,-120],[1.2,0,0],[1.8,0,0],[2.2,-40,-120]]},
  {i:'ceu',a:[50,26,112],m:[50,20,190],k:[[1.9,0,-100],[2.4,0,0],[4,-4,0],[4.4,-4,-100]]},
  {i:'grama',a:[50,97,112],m:[50,60,190],k:[[1.9,0,80],[2.4,0,0],[4,-4,0],[4.4,0,90]]},
  {i:'onibus',a:[30,42,36],m:[50,24,70],esp:1,k:[[2,-60,0],[2.75,110,4]]},
  {i:'kombi',a:[30,49,32],m:[50,31,62],esp:1,w:'treme',k:[[2.3,-60,0],[3.2,120,4]]},
  {i:'opala',a:[29,70,42],m:[50,44,80],esp:1,w:'treme',k:[[1.9,-80,0],[2.4,0,0],[3.9,6,0],[4.4,120,0]]},
  {h:CASA,a:[30,53,38],m:[50,33,80],r:-3,w:'treme',traco:[4.45,4.8],k:[[3.9,0,100,20],[4.35,0,0,0],[5,0,-1,2]]},
  {i:'cavalo',a:[52,86,12],m:[90,58,22],r:12,k:[[4.1,30,60],[4.6,0,0],[5,0,0]]}]},

{n:'05',c:'#b8121c',t:'e',capa:'semaforo',f:[
 ['#A primeira corrida aconteceu num sinal vermelho.'],
 ['— O papai sabe que você pegou o carro, garoto?',{b:'Abrir o sinal',x:'verde'}],
 ['Era isso que ninguém entenderia depois: lá dentro, a cento e vinte por hora, tudo ficava em silêncio. Não tinha velório, não tinha mãe chorando atrás da porta. Só a rua.'],
 ['— E se tivesse alguém atravessando a rua?','— Não tinha.','— E se tivesse, João?']],
 p:[{i:'noite',a:[76,62,60],m:[50,46,130],k:[[0,0,0],[2,0,4],[3,0,10],[3.3,0,100]]},
  {i:'semaforo',a:[72,46,29],m:[60,31,56],alt:'semaforov',w:'q-sinal',k:[[0,0,0],[1,15,-18,2,.62],[1.7,15,-18,2,.62],[2.2,50,-90]]},
  {i:'maverick',a:[66,44,30],m:[32,29,56],w:'forte',k:[[.6,-20,-60,0,.4],[1.1,0,0,0,1],[1.7,0,0,0,1],[2.6,30,-50,0,.25],[3,30,-52,0,.18]]},
  {i:'opala',a:[79,70,44],m:[58,46,86],w:'forte',luz:2,k:[[.6,80,20],[1.1,0,0],[1.7,0,0],[2.4,-4,-8,0,1.2],[2.9,-6,0,0,1.35],[3.3,-120,60,0,1.6]]},
  {i:'faixa',a:[74,50,54],m:[50,33,112],r:2,k:[[2.8,0,-100],[3.25,0,0],[4,0,2,2]]}]},

{n:'06',c:[[0,'#e0306a'],[.9,'#e0306a'],[1.2,'#1b1a33'],[2,'#1b1a33'],[2.3,'#e0306a'],[3,'#e0306a'],[3.3,'#5c0f14']],t:'d',capa:'jaqueta',f:[
 ['#Na sexta seguinte, Johnny ganhou de novo. E na outra. E na outra.'],
 ['No meio dela, Johnny apagou os faróis e contou até cinco, só com a lua no asfalto, para ver se conseguia.',{b:'Apagar os faróis',x:'farois'}],
 ['— Ele corre bem — disse Eduardo.','— Ele corre do pai — respondeu ela.'],
 ['Viu entrar a sessão das seis. Viu entrar a das oito.','Johnny só se lembrou no dia seguinte, quando encontrou no para-brisa o ingresso que ela tinha comprado para ele.']],
 p:[{i:'jaqueta',a:[30,52,40],m:[52,34,84],r:-4,w:'treme',k:[[0,0,0],[.8,0,0,3],[1.2,-80,0,-20]]},
  {i:'calota',a:[9,80,20],m:[14,52,40],k:[[0,0,0,0],[1.2,130,10,700]]},
  {i:'noite',a:[30,72,62],m:[50,44,130],k:[[.8,0,100],[1.2,0,0],[1.8,0,0],[2.2,0,100]]},
  {i:'opala',a:[31,58,50],m:[50,37,100],w:'forte q-opala',luz:3,k:[[.8,80,-30,0,.4],[1.25,0,0,0,1],[1.8,0,0,0,1.05],[2.25,-110,40,0,1.4]]},
  {i:'motor',a:[29,52,44],m:[52,34,94],r:4,w:'treme',k:[[1.8,0,-110],[2.25,0,0],[2.8,0,0,-3],[3.2,-90,0]]},
  {i:'cinema',a:[28,48,54],m:[50,32,112],r:-2,k:[[2.8,-80,0],[3.25,0,0],[4,0,-2]]},
  {h:PAPEL('sessão das seis'),a:[42,80,24],m:[70,51,50],r:8,w:'treme',k:[[3.2,40,60,40],[3.6,0,0,0],[4,0,0,-3]]}]},

{n:'07',c:'#f0a81c',t:'e',capa:'violeta',f:[
 ['No domingo, Johnny foi buscar Sofia a pé.','— Eram mais — disse ele.'],
 ['Caiu na palma da sua mão um botãozinho branco, de camisa social.','Vânia reconheceu. Tinha pregado aquele botão umas três vezes.'],
 ['O um foi do botão de Carlos, numa jogada que não tinha a menor chance de dar certo: bateu na borda, bateu no zagueiro, rodou como moeda e entrou devagarinho.',{b:'Chutar o botão',x:'chuta'}],
 ['Muito tempo depois, quando Vânia tentava lembrar da última vez em que a casa tinha feito barulho, era sempre naquele domingo que ela parava.']],
 p:[{i:'ceu',a:[82,24,60],m:[50,18,170],k:[[0,0,0],[4,-4,-2]]},
  {i:'violeta',a:[74,56,30],m:[56,36,64],w:'treme',k:[[0,0,0],[.8,0,0,4],[1.2,70,20,30]]},
  {i:'botoes2',a:[74,52,50],m:[50,34,106],r:-2,k:[[.8,0,90],[1.2,0,0],[1.8,0,0],[2.2,0,100]]},
  {i:'botao',a:[75,54,11],m:[53,38,23],k:[[.9,6,-90,-400],[1.4,0,0,0],[1.8,0,0,0],[2.2,0,100]]},
  {h:MESA,a:[73,54,48],m:[50,34,94],r:-3,w:'q-mesa',k:[[1.8,90,0,20],[2.25,0,0,0],[2.85,0,0,0],[3.3,0,-110]]},
  {i:'vitrola',a:[74,58,44],m:[52,36,92],r:2,w:'treme',k:[[2.85,90,20],[3.3,0,0],[4,0,0]]}]},

{n:'08',c:'#080b1c',t:'d',capa:'piscina',f:[
 ['#As festas começavam quando as corridas acabavam.'],
 ['No pé do muro, onde o reboco terminava, havia uma mão de criança afundada no cimento.','Pôs a sua por cima. Cobria inteira.'],
 ['— Garoto, vou te dar um conselho: desse aí, você não aceita nem água.'],
 ['Do outro lado da porta, passavam vozes, copos, gente rindo. Trinta, quarenta adultos naquela casa, e todos tinham visto o menino entrar ali. Ninguém bateu.'],
 ['!Durou meia hora.','!Passou meses tentando voltar para aquela meia hora.']],
 p:[{i:'piscina',a:[50,50,114],m:[50,38,230],k:[[0,0,0],[2,-4,-2,0,1.05],[3,-6,0,0,1.15],[4,-8,0,0,1.5],[5,-8,0,0,1.9]]},
  {i:'vitrola',a:[29,66,42],m:[52,42,88],r:-5,w:'treme',k:[[0,0,0],[.8,0,0,3],[1.2,-80,20,-20]]},
  {i:'cimento',a:[30,55,40],m:[50,34,86],r:-3,k:[[.8,0,100],[1.25,0,0],[1.8,0,0,0,1.06],[2.2,0,100]]},
  {i:'caderninho',a:[30,54,30],m:[52,34,62],w:'treme',k:[[1.8,-80,0,-30],[2.25,0,0,0],[2.8,0,0,4],[3.2,-20,110,30]]},
  {i:'retrato',a:[29,55,46],m:[50,33,98],k:[[2.85,0,-110,-20],[3.3,0,0,0],[3.85,0,0,0],[4.2,-80,20,-10]]}]},

{n:'09',c:[[0,'#b04a28'],[2.9,'#b04a28'],[3.4,'#3f4d5c']],t:'e',capa:'varal',f:[
 ['#Sofia notou primeiro as pequenas coisas.'],
 ['— É a seca — disse ele, limpando o nariz na manga da jaqueta. — Brasília inteira sangra em agosto.'],
 ['Ficaram assim, cada uma de um lado do vidro, cada uma protegendo a outra, até que passou um ônibus e cada uma seguiu seu caminho.'],
 ['Não sabia o nome do que estava acontecendo, mas sabia que o João estava indo embora aos poucos, e que alguém muito parecido com ele vinha ficando no lugar. Johnny.']],
 p:[{i:'olho',a:[74,48,46],m:[52,34,98],r:-4,w:'treme',k:[[0,0,0],[.8,0,0,2],[1.2,80,-20]]},
  {i:'varal',a:[74,48,54],m:[50,32,112],r:-2,k:[[.8,90,0],[1.25,0,0],[1.8,0,0],[2.2,0,-110]]},
  {i:'laranja',a:[92,88,18],m:[90,54,34],k:[[.9,40,40],[1.4,0,0],[1.8,0,0],[2.2,40,40]]},
  {i:'onibus',a:[74,54,62],m:[50,36,130],k:[[1.8,110,0],[2.3,18,0],[2.7,-20,0],[3.2,-140,0]]},
  {i:'chuva',a:[76,40,66],m:[50,27,170],k:[[2.8,0,-110],[3.3,0,0],[4,0,-2]]},
  {i:'jaqueta',a:[74,60,38],m:[54,38,80],r:4,w:'treme',k:[[2.9,80,20,20],[3.4,0,0,0],[4,2,-3,-3,.8,1]]}]},

{n:'10',c:[[0,'#1a171b'],[1.9,'#1a171b'],[2.3,'#54687d']],t:'d',capa:'caderninho',f:[
 ['— Isso não vale nada, Johnny.','— Vale para mim.','— Ah. — Colocou no próprio pulso e fechou a fivela. — Então eu fico com ele.'],
 ['Vânia procurou o relógio pela casa inteira.','— Nada — disse. — Já achei.'],
 ['— Ah, o carro. — Ele riu, e a risada não era dele. — Sabia que uma hora você ia chegar no dinheiro. Você é igual às outras, Sofia. Uma interesseira.'],
 ['#— Tchau, Johnny.','Foi a primeira vez que ela o chamou assim. Doeu.']],
 p:[{i:'caderninho',a:[24,54,30],m:[34,34,58],r:-8,w:'treme',k:[[0,0,0],[.8,0,0,3],[1.2,-70,0,-30]]},
  {i:'relogio',a:[36,50,34],m:[64,32,66],w:'treme b',k:[[0,0,0],[.8,-8,2,-8],[1.2,-80,0,-40]]},
  {i:'xicara',nada:1},
  {h:GAVETA,a:[30,52,46],m:[52,33,94],r:-2,k:[[.8,0,100],[1.25,0,0],[1.8,0,0],[2.2,0,100]]},
  {i:'chuva',a:[30,44,68],m:[50,30,190],k:[[1.8,0,-110],[2.3,0,0],[4,0,-2]]},
  {i:'opala',a:[29,60,52],m:[50,40,104],corta:'e',w:'treme',k:[[1.8,-90,0],[2.35,0,0],[2.95,0,0],[3.3,-9,4,-9],[4,-14,8,-14]]},
  {i:'opala',a:[29,60,52],m:[50,40,104],corta:'d',w:'treme',k:[[1.8,-90,0],[2.35,0,0],[2.95,0,0],[3.3,7,-3,8],[4,10,-5,13]]}]},

{n:'11',c:'#23262a',t:'e',capa:'porquinho',f:[
 ['#Sem Sofia, os dias perderam a ordem.'],
 ['— Dia doze de dezembro — disse Jeremias. — Dezessete anos. Bonita idade. Você tem até lá.'],
 ['— João? É o Edu. O Santo Cristo me ligou. Abre, cara.'],
 ['— Edu, se eu te pedisse uma coisa, você faria sem perguntar?','— Depende. É coisa boa?','— Ainda não sei — disse Johnny. E ficou olhando o ônibus até ele ir embora.']],
 p:[{h:'<div class="azulejo" style="height:130vh"></div>',a:[80,50,60],m:[50,20,120],r:3,k:[[0,60,0],[1.8,60,0],[2.2,0,0],[2.8,0,0],[3.2,70,0]]},
  {i:'relogio',a:[72,50,44],m:[52,34,90],w:'treme',k:[[0,0,0,0],[.9,0,0,200],[1.6,0,0,380,1.15],[2.1,0,-110,460]]},
  {i:'lampada',a:[76,14,14],m:[56,18,30],w:'pendura',k:[[1.8,0,-80],[2.25,0,0],[2.8,0,0],[3.2,0,-90]]},
  {i:'porquinho',a:[91,80,18],m:[86,52,34],w:'treme',k:[[3.1,40,50],[3.5,0,0],[4,0,0]]},
  {i:'nuvens',a:[76,30,66],m:[50,22,170],k:[[2.8,0,-100],[3.2,0,0],[4,-4,0]]},
  {i:'onibus',a:[70,58,50],m:[48,37,104],esp:1,w:'treme',k:[[2.8,-90,0,0,1.2],[3.3,0,0,0,1],[3.7,8,-6,0,.75],[4,16,-12,0,.45]]}]},

{n:'12',c:[[0,'#2f6db5'],[1.9,'#2f6db5'],[2.4,'#d81e26'],[3.8,'#d81e26'],[4.2,'#1d1838']],t:'d',capa:'telefone',f:[
 ['— Um dia — falou.','Ele entendeu. Um dia sem usar nada.',{b:'Marcar um X',x:'marca'}],
 ['— Contou que a mãe punha uma laranja na janela todo dia. Até o fim.'],
 ['— Um lugar cheio de morango. Que ninguém sabe onde fica.','— E tem uma pipa. A pipa é vermelha.'],
 ['— Se você achar esse lugar, vai. Não fica esperando a gente, não.'],
 ['— É o tom certo — disse Sofia.','— Vai dormir — falou ela. E, depois de um tempo: — Boa noite, João.']],
 p:[{h:CAL(),a:[29,50,34],m:[50,32,72],r:-3,w:'q-cal',k:[[0,0,0],[.8,0,0],[1.2,-80,0,-20]]},
  {i:'ceu',a:[29,42,44],m:[50,30,96],r:1,k:[[.8,0,-110],[1.25,0,0],[1.8,0,0],[2.2,0,-110]]},
  {i:'laranja',a:[29,66,24],m:[50,42,46],k:[[1,-50,40,-90],[1.45,0,0,0],[1.8,0,0,0],[2.2,0,90]]},
  {i:'nuvens',a:[50,20,112],m:[50,16,190],k:[[1.9,0,-90],[2.4,0,0],[3.8,-4,0],[4.2,0,-90]]},
  {i:'morangueiro',a:[14,78,30],m:[22,51,56],r:-4,k:[[1.9,-60,40],[2.4,0,0],[3.8,0,0],[4.2,-60,40]]},
  {i:'radio',a:[46,84,17],m:[84,55,32],r:5,w:'treme',k:[[1.9,10,60],[2.4,0,0],[3.8,0,0],[4.2,10,60]]},
  {i:'pipa',a:[33,44,16],m:[60,27,31],r:3,w:'treme b',k:[[1.95,30,110],[2.4,0,0],[3.75,3,-5],[4.15,20,-160]]},
  {i:'telefone',a:[30,54,42],m:[52,34,88],r:-4,w:'treme',k:[[3.8,-80,20],[4.25,0,0],[5,0,0,3]]}]},

{n:'13',c:[[0,'#15727a'],[.8,'#15727a'],[1.1,'#19171c'],[2.8,'#19171c'],[3.2,'#6d1420']],t:'e',capa:'carrinho',f:[
 ['Na quarta-feira, Sofia trocou de lugar.','Não olhou para trás nenhuma vez. Mas ele estava aprendendo a fazer conta.'],
 ['No meio da pista, o homem do cachorro-quente atravessava com o carrinho.',{b:'Frear!',x:'freia'}],
 ['#Johnny freou.','Quando a fumaça baixou, o para-choque estava a um palmo do carrinho.'],
 ['— De um homem desses, só tem dois jeitos de sair, João. Ou a pessoa some, ou acaba com ele.','— Eu nunca aprendi a sumir.']],
 p:[{h:'<svg viewBox="0 0 300 260" stroke="#0d3a3f" stroke-width="3">'+[0,1,2,3,4,5].map(l=>[0,1,2,3,4].map(c=>`<rect x="${22+c*54}" y="${14+l*41}" width="36" height="25" fill="${c==2&&l==2?'#d81e26':c==2&&l==5?'#1f5fae':'#e9d6ae'}"/>`).join('')).join('')+'</svg>',a:[74,52,40],m:[52,34,82],r:4,w:'treme',k:[[0,0,0],[.7,0,0],[1.05,80,0]]},
  {i:'freada',a:[76,56,54],m:[50,40,130],k:[[.8,0,110],[1.1,0,0],[2.8,0,0],[3.2,0,110]]},
  {i:'carrinho',a:[59,48,20],m:[22,34,44],w:'q-carrinho',k:[[.8,0,-90],[1.15,0,0],[2.8,0,0],[3.2,-20,-110]]},
  {i:'opala',a:[84,62,36],m:[72,42,66],w:'forte q-freia',luz:4,k:[[.9,60,20],[1.3,12,3],[1.6,10,3],[1.95,0,0],[2.8,0,0],[3.2,80,20]]},
  {i:'fumo1',a:[92,84,30],m:[86,55,60],k:[[1.7,30,30,0,.3,0],[2,0,0,0,1,1],[2.7,6,-6,8,1.3,1],[3,30,20,0,1,0]]},
  {i:'mala',a:[74,50,54],m:[50,33,112],r:-2,k:[[2.85,0,100],[3.3,0,0],[4,0,-2,-2]]}]},

{n:'14',c:[[0,'#b43f24'],[3.9,'#b43f24'],[4.3,'#121018']],t:'d',capa:'estrada',f:[
 ['— Curva do Diabo — disse o borracheiro, limpando as mãos num pano que não limpava mais nada. — O povo desce aqui a cento e tantos. Todo mês tem um.'],
 ['— Aquela ali vai para onde? — perguntou, quando voltou.','— Para lugar nenhum — respondeu o borracheiro. — Vai dar em Goiás.'],
 ['~Um palmo é muito pouco, João.','Ele leu aquilo umas dez vezes. Faltava uma fileira.'],
 ['Depois ficou parado muito tempo, olhando para o capacete pendurado no prego.','E parou de fazer que não.'],
 ['— Quinta é dia onze — disse uma voz baixa.','— Dia doze você é meu.','#E sorriu.']],
 p:[{i:'estrada',a:[50,34,112],m:[50,26,200],k:[[0,0,0],[1,-3,0,0,1.06],[1.9,-3,0],[2.3,0,-110]]},
  {h:CRUZES,a:[27,66,32],m:[50,45,70],w:'treme',k:[[0,0,0],[.9,-4,2],[1.3,-70,10]]},
  {i:'terra',a:[29,56,34],m:[50,34,58],r:-4,k:[[.8,-20,110],[1.25,0,0],[1.8,0,-3],[2.2,-80,0]]},
  {i:'freada',a:[29,50,38],m:[50,33,84],r:4,k:[[1.8,0,110],[2.25,0,0],[2.8,0,0],[3.2,0,-110]]},
  {h:PREGO,a:[30,24,4],m:[50,19,9],k:[[2.8,0,-60],[3.25,0,0],[3.9,0,0],[4.2,0,-60]]},
  {i:'capacete',a:[30,42,32],m:[51,30,66],r:-8,w:'treme',k:[[2.8,0,-100],[3.25,0,0],[3.9,0,2,0,1.1],[4.2,0,-110]]},
  {i:'maverick',a:[17,62,34],m:[24,42,56],k:[[3.9,-60,10],[4.3,0,0],[5,0,0]]},
  {i:'opala',a:[34,52,42],m:[66,32,80],luz:3,w:'aceso',k:[[3.9,-90,-10],[4.35,0,0],[5,0,0]]}]},

{n:'15',c:[[0,'#f0a020'],[2.6,'#f0a020'],[3.1,'#c9562a'],[4,'#c9562a'],[4.4,'#231b46']],t:'e',capa:'lampada',f:[
 ['— João Roberto. O senhor está adiantado.','— Hoje eu vim, seu diretor.'],
 ['Tinha uma resposta. Não podia dar. No fim, desenhou no canto da folha uma pipa, com um rabo comprido que descia pela margem até o pé da página.'],
 ['Ele rosqueou a lâmpada nova, desceu, acendeu e apagou três vezes.',{b:'Acender e apagar',x:'lamp'}],
 ['— Tem uma corda ruim — disse. — Só a Sofia sabe trocar direito.'],
 ['— Deixa a luz acesa — pediu.','— Eu sempre deixo.']],
 p:[{i:'flamboyant',a:[74,46,58],m:[52,32,124],r:2,k:[[0,0,0],[.8,0,-2],[1.2,90,-10]]},
  {i:'relogio',nada:1},
  {h:PIPA_DES,a:[74,52,34],m:[52,33,66],r:4,w:'q-desenho',k:[[.8,80,10],[1.2,0,0],[1.85,0,0],[2.2,0,-120]],traco:[1.2,1.75]},
  {i:'lampada',alt:'lampoff',a:[74,16,16],m:[54,20,32],w:'pendura q-lamp',liga:[[2.35,9]],k:[[1.8,0,-110],[2.25,0,0],[2.8,0,0],[3.1,0,-110],[4,0,-110],[4.35,0,0],[5,0,0]]},
  {i:'violao',a:[76,50,25],m:[56,33,44],r:9,w:'treme',k:[[2.8,60,30,30],[3.25,0,0,0],[3.9,0,0,-2],[4.2,60,30,30]]}]},

{n:'16',c:[[0,'#0c0b10'],[4.5,'#0c0b10'],[5,'#000']],t:'e',capa:'traseira',f:[
 ['#Tinha gente que não acabava mais.'],
 ['— Vai com Deus, João.','— Fica com ele, João.'],
 ['#O lenço desce.'],
 ['O Opala e o Maverick correm lado a lado, tão perto que os retrovisores quase se tocam. Cento e quarenta. Cento e cinquenta.'],
 ['#Freia.','O Opala segue sozinho.'],
 ['!Johnny solta uma das mãos do volante.','!E então, finalmente, fica tudo em silêncio.'],
 ['As luzes não acenderam.','Uma calota veio rolando pela pista, em pé, sem pressa nenhuma.'],
 ['Abriu a caixinha e foi espetando as velas, uma por uma, com cuidado para não ficarem tortas.','!Eram dezessete.']],
 p:[{i:'poente',a:[50,18,112],m:[50,14,170],k:[[0,0,0],[2,0,-6],[3,0,-30],[3.6,0,-90]]},
  {i:'noite',a:[72,66,66],m:[50,46,150],k:[[0,0,0],[3,0,-6,0,1.1],[4.6,0,-10,0,1.4,1],[4.95,0,-10,0,1.6,0]]},
  {i:'traseira',a:[78,60,48],m:[62,40,88],k:[[0,0,0],[1.95,0,0,0,1.04,1],[2.5,0,-16,0,.4,1],[2.75,0,-21,0,.2,0]]},
  {i:'fumo1',a:[60,84,34],m:[24,56,70],k:[[1.9,-20,40,0,.4,0],[2.3,0,0,0,1,1],[2.8,0,-10,10,1.8,1],[3.1,0,60,0,2,0]]},
  {i:'fumo2',a:[86,86,34],m:[80,58,70],k:[[1.9,20,40,0,.4,0],[2.35,0,0,0,1,1],[2.8,0,-10,-10,1.8,1],[3.1,0,60,0,2,0]]},
  {i:'maverick',a:[65,44,34],m:[30,25,58],w:'forte',luz:0,k:[[2.8,-10,-60,0,.3,0],[3.15,0,0,0,1,1],[3.9,0,0,0,1,1],[4.2,-14,-20,300,.6,1],[4.5,-30,-80,420,.3,0]]},
  {i:'opala',a:[80,64,46],m:[62,41,86],w:'forte aceso',luz:3,k:[[2.8,10,-70,0,.3,0],[3.15,0,0,0,1,1],[4,0,0,0,1,1],[4.6,-6,2,0,1.35,1],[4.95,-14,8,0,1.8,0]]},
  {i:'veloc',a:[90,20,19],m:[82,14,34],k:[[2.8,40,-40],[3.2,0,0],[4.6,0,0],[4.9,0,0,0,1,0]],pont:[[3,60],[3.5,140],[3.9,160],[4.6,130]]},
  {i:'volante',a:[74,50,32],m:[52,33,68],k:[[4.75,0,0,0,.9,0],[5.05,0,0,0,1,1],[5.5,0,0,-6,1,1],[5.8,0,0,-6,1,0]]},
  ...[1,2,3,4,5,6,1,3,2,5].map((n,j)=>({i:'caco'+n,a:[[62,24,15],[84,18,12],[72,48,13],[92,46,9],[56,66,12],[80,70,10],[68,80,9],[94,74,10],[60,44,7],[88,88,9]][j],m:[[24,18,28],[72,13,24],[48,30,24],[86,32,16],[16,42,22],[66,46,18],[38,52,16],[90,54,18],[34,34,12],[58,20,14]][j],k:[[5.95,0,-120,j*80],[6.25+j*.04,0,0,j*37],[6.85,0,2,j*37+4],[7.15,0,110,j*37+90]]})),
  {i:'calota',a:[70,88,11],m:[50,58,20],k:[[6.2,60,0,900],[6.75,0,0,0],[6.95,0,0,0],[7.2,-90,0,-400]]},
  {h:VELAS(17,'<img src="img/bolo.webp" alt="">',30,36,12),a:[74,58,44],m:[52,38,88],velas:[7.15,7.8],k:[[6.9,0,90],[7.2,0,0],[8,0,0]]}],
 e:{0:'motorLiga',5:'silencio'}},

{n:'',r:'I',c:[[0,'#2c3a34'],[1.9,'#2c3a34'],[2.4,'#8fa8b8'],[3.9,'#8fa8b8'],[4.35,'#08070b']],t:'d',capa:'lousa',nome:'Bye, bye',f:[
 ['— O aluno João Roberto não está mais entre nós.','#— Ele só tinha dezesseis.'],
 ['— Pereira — disse, baixo. — O Johnny era um caso perdido.','— O nome dele era João Roberto.'],
 ['Outro acompanhou. Depois mais três. Depois a rua inteira, todo mundo baixinho, como se houvesse alguém dormindo por perto.'],
 ['Aos poucos, a letra foi mudando sozinha. Já não falava de morango nenhum. Bye, bye, Johnny, cantavam. Johnny, bye, bye.'],
 ['Sofia apertou a mochila.','!Só ela, ali, nunca o tinha chamado assim por gosto.'],
 ['#Bye, bye, Johnny...']],
 p:[{i:'lousa',a:[30,46,56],m:[50,31,112],r:-1.5,k:[[0,0,0],[1.8,0,0],[2.2,0,-110]]},
  {h:'<div class="lousado">17?</div>',nada:1},
  {i:'oculosg',a:[34,60,32],m:[56,42,62],r:4,w:'treme',k:[[.8,-60,30],[1.2,0,0],[1.8,0,0],[2.2,-60,60]]},
  {i:'flamboyant',a:[29,50,58],m:[50,32,126],r:1,k:[[1.8,0,110],[2.3,0,0],[3.8,0,-2],[4.2,0,-110]]},
  ...['Bye, bye, Johnny','Johnny, bye, bye','bye, bye','Johnny'].map((t,j)=>({h:COPLA(t),a:[[17,24,27],[41,62,25],[42,19,14],[14,72,13]][j],m:[[38,17,62],[62,46,58],[78,24,32],[22,54,28]][j],r:[-6,4,5,-8][j],w:j%2?'treme':'treme b',k:[[2.95,j%2?70:-70,0],[3.25+j*.07,0,0],[3.85,0,-3],[4.15,0,-120]]})),
  {i:'noite',a:[29,62,60],m:[50,38,150],z:-1,k:[[3.85,0,110],[4.3,0,0],[6,0,0]]},
  {i:'traseira',a:[29,58,42],m:[50,40,80],k:[[3.9,-50,40,0,1,1],[4.35,0,0,0,.8,1],[4.9,1,-3,0,.55,1],[5.4,4,-11,0,.24,1],[5.75,5,-15,0,.1,0]]}]},

{n:'',r:'II',c:[[0,'#3f7d5a'],[1.9,'#3f7d5a'],[2.35,'#c98a1f'],[2.9,'#c98a1f'],[3.35,'#1f2430'],[3.9,'#1f2430'],[4.35,'#4a5f43']],t:'e',capa:'caco1',nome:'A curva',f:[
 ['A Curva do Diabo era só uma curva. Foi isso que mais doeu.','Agora eram quatro cruzes.'],
 ['No meio do cascalho, alguma coisa brilhava.','Era uma lasca de lataria do tamanho de uma unha, azul, metálica.'],
 ['Ali não havia linha nenhuma.','Todo mundo freia. Até bêbado freia.'],
 ['Depois tirou do bolso um caderninho preto e riscou uma página inteira.','— Engraçado. Eu não sei dizer. Só me lembro do relógio.'],
 ['Em agosto, ela tinha acreditado na seca.','!Dessa vez, não ia acreditar em nada.']],
 p:[{i:'estrada',a:[73,36,58],m:[50,26,200],k:[[0,0,0],[1.8,-2,0],[2.2,0,-110]]},
  {h:CRUZES4,a:[73,66,38],m:[50,45,82],w:'treme',k:[[0,0,0],[.85,0,0],[1.2,60,20]]},
  {i:'caco1',a:[73,60,20],m:[50,36,54],r:14,w:'treme',k:[[.85,-30,80,-160,.3,1],[1.35,0,0,0,1,1],[1.85,0,0,8,1.1,1],[2.2,40,80,90,1,1]]},
  {h:NOTA,a:[73,50,44],m:[50,33,92],r:-3,k:[[1.85,60,70,20],[2.3,0,0],[2.85,0,0],[3.2,-20,-110,-10]],traco:[2.3,2.55]},
  {i:'caderninho',a:[64,46,27],m:[32,25,52],r:-7,k:[[2.85,-30,-110],[3.3,0,0],[3.85,0,0],[4.2,-30,-110]]},
  {i:'relogio',a:[83,60,24],m:[70,44,48],r:8,w:'treme',k:[[2.9,60,40],[3.4,0,0],[3.85,0,0],[4.2,60,40]]},
  {h:PIPA_DES,a:[73,48,32],m:[50,33,70],r:-3,w:'q-desenho',k:[[3.85,60,80],[4.3,0,0],[5,0,0]]},
  {i:'caco1',a:[86,74,10],m:[78,50,24],r:20,w:'treme',k:[[4.05,30,60,200],[4.5,0,0,0],[5,0,0,0]]}]},

{n:'',r:'III',c:[[0,'#a2361e'],[2.9,'#a2361e'],[3.3,'#d9a13a'],[3.9,'#d9a13a'],[4.3,'#2a2440']],t:'e',capa:'relogio',nome:'O relógio',f:[
 ['— Eu estou procurando um homem com um relógio velho — disse, por fim. — E um caderninho preto.'],
 ['O risco era um só. Começava na dívida e terminava nela.'],
 ['Falou assim: avisa o João que acabou.','— Que João?'],
 ['Depois puxou o pininho e deu corda, devagar, como fazia toda manhã, antes de passar o café.',{b:'Dar corda',x:'corda'}],
 ['— Outro dia eu troco — falou.','!Outro dia demorou quase um ano.']],
 p:[{i:'terra',a:[80,50,40],m:[60,33,74],r:3,k:[[0,0,0],[2.8,0,-4],[3.2,80,0]]},
  {i:'caderninho',a:[64,60,24],m:[30,42,42],r:-6,w:'treme',k:[[0,0,0],[.8,0,0,4],[1.1,-10,110]]},
  {h:RISCADA,a:[72,52,31],m:[50,33,62],r:-3,k:[[.8,80,10,20],[1.2,0,0,0],[1.8,0,0,0],[2.2,80,-30,20]],traco:[1.3,1.75]},
  {i:'lirio',a:[72,52,40],m:[52,33,82],w:'treme',k:[[1.8,0,100],[2.25,0,0],[2.85,0,0],[3.2,0,100]]},
  {i:'relogio',a:[73,50,46],m:[52,33,94],w:'q-rel',k:[[2.85,0,-110],[3.25,0,0],[3.85,0,0],[4.2,0,-110]]},
  {i:'violao',a:[74,46,24],m:[54,31,42],r:86,w:'treme',k:[[3.85,60,0],[4.3,0,0],[5,0,0]]},
  {h:'<svg viewBox="0 0 400 150"><path d="M4 6 394 2l3 146H6z" fill="#5a3a26"/><path d="M4 6 394 2l1 16L5 22z" fill="#7a5236"/><path d="M200 22v126" stroke="#3c2416" stroke-width="4"/><circle cx="186" cy="84" r="5" fill="#e0b050"/><circle cx="214" cy="84" r="5" fill="#e0b050"/></svg>',a:[74,84,58],m:[52,52,100],k:[[3.85,0,90],[4.3,0,0],[5,0,0]]}]},

{n:'17',c:[[0,'#d9822b'],[1.9,'#d9822b'],[2.4,'#3f9ddb'],[4.8,'#3f9ddb'],[5.2,'#e2603a'],[5.8,'#e2603a'],[6.2,'#2f7d4f'],[6.8,'#2f7d4f'],[7.2,'#241c48'],[9,'#241c48'],[9.7,'#0b0a10']],t:'e',capa:'envelope',f:[
 ['#Não havia nenhuma corda ruim.',{b:'Tocar as cordas',x:'cordas'}],
 ['~a corda não está ruim. Desculpa. Foi o único jeito que eu achei de só você ler isto.'],
 ['~Não precisa vir. Mas, se um dia você quiser, olha para cima.'],
 ['#Sofia olhou para cima.','Estava lá.'],
 ['— Você está tapando o sol — disse.'],
 ['#Foi ela que beijou.','Foi um beijo comprido, com gosto de sal, sem pressa nenhuma. Quarenta por hora.'],
 ['— Pipa já tinha. Faltava o resto.','— Meu pai sempre soube que era mentira — falou João.','— Agora não é mais.'],
 ['— Eu falei para não voltar tarde — disse.','E a covinha apareceu.'],
 ['Faltavam três minutos para a meia-noite. Três minutos para os dezoito.','Então ainda dava tempo.',{b:'Soprar as velas',x:'sopra'}],
 ['Depois estendeu o braço para dentro da porta e apagou a luz.'],
 ['#Era vermelha.']],
 p:[{i:'boca',a:[74,48,58],m:[52,31,124],w:'q-boca',k:[[0,0,0],[.6,0,0,0,1],[1,2,0,0,3.4],[1.15,2,0,0,5,0]]},
  {h:FOLHA,a:[74,55,38],m:[51,34,72],r:3,w:'q-carta',sobe:[1.2,1.55],k:[[.9,0,0,-20,.1,0],[1.25,0,0,0,1,1],[1.85,0,0,-2,1,1],[2.2,80,-40,30]]},
  {i:'ceu',a:[50,38,116],m:[50,24,270],k:[[1.9,0,-110],[2.4,0,0],[4.8,-5,2],[5.1,0,-120]]},
  {i:'terra',a:[90,76,30],m:[84,46,52],r:5,k:[[2,50,40],[2.45,0,0],[2.9,0,0],[3.2,50,50]]},
  {i:'onibus',a:[72,66,46],m:[50,42,94],w:'treme',k:[[2,100,0],[2.45,0,0],[2.8,-8,0],[3.2,-150,4]]},
  {h:SOL,a:[68,46,34],m:[42,32,72],w:'treme',k:[[3.85,-20,100],[4.35,0,0],[4.8,0,0],[5.2,0,110]]},
  {i:'pipa',a:[75,46,18],m:[60,29,34],r:4,w:'treme b',k:[[2.95,20,110],[3.4,0,0],[3.9,0,0],[4.4,14,-4,8],[4.8,14,-6,8],[5.2,30,-140]]},
  {i:'beijo',a:[73,44,56],m:[50,28,114],r:-1,k:[[4.85,0,-110],[5.3,0,0],[5.85,0,0,0,1.06],[6.2,0,-110]]},
  {i:'morangueiro',a:[73,46,48],m:[50,30,96],r:3,k:[[5.85,60,60,20],[6.3,0,0],[6.85,0,0],[7.2,-60,70]]},
  {i:'lampada',alt:'lampoff',a:[74,14,15],m:[52,18,31],w:'pendura',liga:[[0,9.5]],k:[[6.9,0,-110],[7.3,0,0],[7.8,0,0],[8.2,0,-26],[8.85,0,-26],[9.15,0,0],[9.8,0,0],[10,0,-120]]},
  {h:VELAS(17,FUBA,44,33,12),a:[74,66,44],m:[52,42,86],w:'q-velas',fogo:1,k:[[7.9,0,100],[8.25,0,0],[8.85,0,0],[9.2,0,110]]},
  {h:PREGO,a:[64,22,3.4],m:[28,17,8],k:[[9.6,0,0,0,1,0],[10,0,0,0,1,1],[11,0,0]]},
  {i:'capacete',a:[64,38,25],m:[30,24,44],r:-8,k:[[9.6,0,-90,0,1,1],[10.05,0,0],[11,0,0]]},
  {h:PREGO,a:[84.5,12,3],m:[72,13,7],k:[[9.6,0,0,0,1,0],[10,0,0,0,1,1],[11,0,0]]},
  {i:'pipa',a:[84,48,18],m:[71,31,34],r:-2,w:'treme b',k:[[9.8,40,-60,40,1,0],[10.35,0,0,0,1,1],[11,0,0,0,1.05]]}],
 e:{9:'motorNao'}}
];
/* figuras recortadas no meio do texto completo: aparecem logo depois do parágrafo que contém a frase */
const ILUS=[
 [['No rádio, a fita','fita']],
 [['O relógio continuava funcionando','relogio'],['O Opala azul metálico estava','opala']],
 [['o carro morreu sete vezes','congresso'],['A luz da varanda estava acesa','lampada'],['Experimentou o nome por dentro','jaqueta']],
 [['O menino que toca Strawberry Fields','oculos'],['A quadra acabou','mangas'],['Para o João, não para o Johnny','fita']],
 [['tiveram a sorte de não saber disso','ipe'],['Esse violão come tudo','violao'],['e acrescentou um quadrado nos fundos',{h:CASA,w:'planta'}]],
 [['O papai sabe que você pegou o carro','maverick'],['E se tivesse, João?','faixa']],
 [['Ele corre do pai','motor'],['Viu entrar a sessão das seis','cinema']],
 [['Caiu na palma da sua mão','botoes2'],['O um foi do botão de Carlos',{h:MESA.replaceAll('data-src','src'),w:'q-mesa'}],['Muito tempo depois, quando Vânia','vitrola']],
 [['havia uma mão de criança afundada','cimento'],['desse aí, você não aceita nem água','caderninho'],['Trinta, quarenta adultos naquela casa','retrato']],
 [['limpando o nariz na manga da jaqueta','laranja'],['até que passou um ônibus','onibus']],
 [['Colocou no próprio pulso e fechou a fivela','relogio'],['Foi a primeira vez que ela o chamou assim','chuva']],
 [['Você tem até lá','relogio'],['O Santo Cristo me ligou','lampada'],['E ficou olhando o ônibus','onibus']],
 [['Um dia sem usar nada',{h:CAL()}],['punha uma laranja na janela','laranja'],['Um lugar cheio de morango','morangueiro']],
 [['o para-choque estava a um palmo','freada'],['só tem dois jeitos de sair','mala']],
 [['Curva do Diabo — disse o borracheiro',{h:CRUZES}],['olhando para o capacete pendurado','capacete'],['Dia doze você é meu','maverick']],
 [['Hoje eu vim, seu diretor','flamboyant'],['desenhou no canto da folha uma pipa',{h:PIPA_DES}],['Tem uma corda ruim','violao']],
 [['O Opala e o Maverick correm lado a lado','opala'],['Johnny solta uma das mãos','volante'],['Uma calota veio rolando','calota'],['Eram dezessete','bolo']],
 [['O nome dele era João Roberto','oculosg'],['inventando o que não sabia','flamboyant']],
 [['Agora eram quatro cruzes',{h:CRUZES4}],['Riscou e escreveu embaixo',{h:NOTA}],['A pipa ainda estava lá',{h:PIPA_DES}]],
 [['O ônibus quebrou no caminho','terra'],['Também estava riscado',{h:RISCADA}],['Outro dia eu troco','violao']],
 [['Não havia nenhuma corda ruim','boca'],['Estava lá. Alta','pipa'],['Foi ela que beijou','beijo'],['e, em cada lata, um pé de morango','morangueiro'],['E a covinha apareceu','lampada'],['Então ainda dava tempo',{h:VELAS(17,FUBA,44,33,12),w:'fogo'}]]
];
const FAIXAS=[['Lado A',[['Dezesseis','Legião Urbana','64j3ahQoKoAikvei7D52Bh'],['Strawberry Fields Forever','The Beatles','3BHyKEF6rI7wPoODDbLLyf'],['Eduardo e Mônica','Legião Urbana','6Pa6VpdGS8OfiVOEnNAHHw'],['Faroeste Caboclo','Legião Urbana','7zKP8sqaK3k1tRycHcO6oe'],['Antes das Seis','Legião Urbana','0nTcOLfYUu7BcsuAGh6Jmi'],['Love in the Afternoon','Legião Urbana','1JczMlg70smZjwL9Dl7xwt']]],
['Lado B',[['Drive My Car','The Beatles','06ypiqmILMdVeaiErMFA91'],['While My Guitar Gently Weeps','The Beatles','6JBjqwVQNIPpXHedQaP82R'],['Piece of My Heart','Janis Joplin','1xKQbqQtQWrtQS47fUJBtl'],['Me and Bobby McGee','Janis Joplin','1IqFh00G2kvvMm8pRMpehA'],['Whole Lotta Love','Led Zeppelin','49Y7HyMsxQegZqry19Ev9N'],['Stairway to Heaven','Led Zeppelin','5CQ30WqJwcep0pYcV4AMNc'],['Paint It, Black','The Rolling Stones','63T7DJ1AFDD6Bn8VzG6JE8'],['Gimme Shelter','The Rolling Stones','6H3kDe7CGoWYBabAeVWGiD']]]];
const TAM={"beijo":[1200,743],"boca":[900,597],"bolo":[666,485],"botao":[356,348],"botoes2":[1000,750],"caco1":[242,236],"caco2":[202,114],"caco3":[182,131],"caco4":[162,124],"caco5":[212,163],"caco6":[142,92],"caderninho":[466,525],"calota":[466,466],"capa":[480,480],"capacete":[466,328],"carrinho":[606,735],"cavalo":[346,479],"ceu":[1300,799],"chuva":[1200,798],"cimento":[900,894],"cinema":[1100,734],"congresso":[1300,832],"envelope":[768,872],"envfrente":[768,872],"estrada":[1300,906],"faixa":[1000,750],"fita":[606,339],"flamboyant":[900,685],"freada":[900,902],"fumo1":[666,387],"fumo2":[506,299],"grama":[1300,521],"ipe":[800,600],"jaqueta":[688,739],"kombi":[828,473],"lampada":[424,1801],"lampoff":[424,1801],"laranja":[588,596],"lirio":[566,527],"lousa":[1036,787],"mala":[1000,667],"mangas":[566,499],"maverick":[950,577],"mesa":[1248,848],"morangueiro":[900,675],"motor":[806,611],"noite":[1000,1028],"nuvens":[1300,731],"oculos":[684,237],"oculosg":[624,257],"olho":[666,487],"onibus":[946,470],"opala":[1576,977],"pipa":[584,1470],"piscina":[1200,900],"poente":[1300,867],"porquinho":[466,550],"poste":[466,720],"radio":[606,387],"relogio":[606,426],"retrato":[1076,753],"semaforo":[626,1059],"semaforov":[626,1059],"telefone":[888,765],"terra":[900,1461],"traseira":[1150,798],"varal":[1100,849],"veloc":[686,686],"violao":[466,1056],"violeta":[888,695],"vitrola":[666,435],"volante":[748,748]};
