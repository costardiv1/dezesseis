{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=16;const sorte=()=>(seed=(seed*16807)%2147483647)/2147483647,entre=(a,b)=>a+(b-a)*sorte();
const prende=(v,a,b)=>Math.min(b,Math.max(a,v));

/* ---------- letras e tiras recortadas ---------- */
const FONTES=['"Abril Fatface",serif','"Alfa Slab One",serif','Anton,sans-serif','"Bowlby One",sans-serif','"Special Elite",monospace'];
const TINTAS=[['#17141a','#f6f2e6'],['#f6f2e6','#17141a'],['#d81e26','#fff8e4'],['#1f5fae','#fff8e4'],['#fbf8ee','#d81e26'],['#f7c21a','#17141a'],['#fbf8ee','#1f5fae'],['#2a7d5a','#fff8e4']];
const recorteLetra=()=>`polygon(${entre(0,7)}% ${entre(0,6)}%,${entre(93,100)}% ${entre(0,8)}%,${entre(94,100)}% ${entre(93,100)}%,${entre(0,6)}% ${entre(94,100)}%)`;
let ult=-1,ultF=-1;
function letra(c,rom){let t,f;do t=Math.floor(sorte()*TINTAS.length);while(t===ult);do f=Math.floor(sorte()*(rom===true?2:4));while(f===ultF);ult=t;ultF=f;
 return `<i style="font-family:${FONTES[f].replace(/"/g,"'")};background-color:${TINTAS[t][0]};color:${TINTAS[t][1]};--g:${entre(-6,6).toFixed(1)}deg;--y:${entre(-.05,.05).toFixed(3)}em;clip-path:${recorteLetra()}">${c}</i>`}
const numero=c=>[...c.n||c.r].map(l=>letra(l,!c.n)).join('');
function corte(el){const p=[];for(let i=0;i<=5;i++)p.push(`${i*20}% ${entre(0,6).toFixed(1)}px`);for(let i=1;i<4;i++)p.push(`calc(100% - ${entre(0,6).toFixed(1)}px) ${i*28}%`);for(let i=5;i>=0;i--)p.push(`${i*20}% calc(100% - ${entre(0,6).toFixed(1)}px)`);for(let i=3;i>0;i--)p.push(`${entre(0,6).toFixed(1)}px ${i*28}%`);el.style.setProperty('--corte',`polygon(${p.join()})`)}
function fala(x){
 if(typeof x!=='string'){const b=document.createElement('button');b.className='agir';b.textContent=x.b;b.dataset.x=x.x;return b}
 const p=document.createElement('p'),m=x[0],t=x.replace(/^[#~!]/,'');
 if(m==='#'){p.className='grande';t.replace(/^— /,'—\u00a0').split(' ').forEach((w,i)=>{const s=document.createElement('span');s.className='pal';let c;do c=Math.floor(sorte()*TINTAS.length);while(c===ult);ult=c;s.style.cssText=`font-family:${FONTES[Math.floor(sorte()*4)]};background:${TINTAS[c][0]};color:${TINTAS[c][1]};--g:${entre(-2.6,2.6).toFixed(1)}deg;font-size:${entre(.86,1.12).toFixed(2)}em`;s.textContent=w;if(i)p.append(' ');p.append(s)})}
 else{p.className=m==='~'?'mao':m==='!'?'tira preta':'tira';p.textContent=t;corte(p)}
 return p}

/* ---------- peças ---------- */
const FAROIS={opala:[[8,57.8],[46,67]],maverick:[[48,67.8],[92,51]]},FREIOS=[[7,49],[39,70]];
const METADE={e:'polygon(0 0,50% 0,46% 14%,55% 30%,45% 46%,54% 62%,46% 78%,52% 100%,0 100%)',d:'polygon(100% 0,50% 0,46% 14%,55% 30%,45% 46%,54% 62%,46% 78%,52% 100%,100% 100%)'};
function peca(p,z){
 const d=document.createElement('div'),s=document.createElement('span');d.className='peca '+(p.w||'');s.style.display='block';d.style.zIndex=p.z===-1?1:z+2;
 const v=document.createElement('div');v.style.position='relative';if(p.esp)v.style.transform='scaleX(-1)';if(p.corta)v.style.clipPath=METADE[p.corta];
 if(p.i){const i=new Image;i.alt='';i.decoding='async';i.draggable=false;i.dataset.src=`img/${p.i}.webp`;if(TAM[p.i])[i.width,i.height]=TAM[p.i];v.append(i);
  if(p.alt){const o=new Image;o.alt='';o.className='outra';o.draggable=false;o.dataset.src=`img/${p.alt}.webp`;v.append(o)}
  if(p.i==='lampada'){const o=document.createElement('b');o.className='halo';v.prepend(o)}
  if(p.luz!==undefined){(p.i==='traseira'?FREIOS:FAROIS[p.i]||[]).forEach(q=>{const f=document.createElement('b');f.className=p.i==='traseira'?'freio':'farol';f.style.left=q[0]+'%';f.style.top=q[1]+'%';v.append(f)});if(p.luz!==1)d.classList.add('aceso')}
  if(p.pont){const n=document.createElement('b');n.className='agulha';v.append(n);d.agulha=n}}
 else v.innerHTML=p.h;
 s.append(v);d.append(s);
 if(p.traco)$$('.traco',v).forEach(g=>{(g.tagName==='path'?[g]:$$('path',g)).forEach(q=>{q.setAttribute('pathLength',1);q.style.strokeDasharray='1 1'})});
 if(p.velas)$$('.vela',v).forEach(q=>q.style.setProperty('--v',0));
 if(p.fogo)$$('.vela',v).forEach(q=>q.style.setProperty('--fogo',1));
 return Object.assign(p,{el:d})}

/* ---------- montagem ---------- */
const CAPA={n:'capa',c:'#f7c21a',dur:1.1,f:[],p:[
 {i:'poste',a:[90,46,20],m:[88,56,34],w:'treme',k:[[0,0,0],[1.1,-10,-6]]},
 {i:'ipe',a:[8,45,30],m:[8,47,56],r:-9,k:[[0,0,0],[1.1,-20,-20]]},
 {i:'fumo2',a:[93,84,24],m:[92,60,48],k:[[0,0,0],[1.1,20,10,0,1.6]]},
 {i:'opala',a:[48,68,72],m:[79,65,158],w:'treme q-opala',esq:1,luz:1,k:[[0,0,0],[.35,0,0,0,1.02],[1.1,-105,34,-3,1.3]]}]};
const livro=$('#livro'),cenas=[];
function monta(c,sec,palco){
 c.sec=sec;c.palco=palco;c.p=c.p.filter(p=>!p.nada);const f=document.createDocumentFragment();c.p.forEach((p,z)=>{peca(p,z);f.append(p.el)});palco.append(f);
 c.falas=[];c.f.forEach((g,i)=>{const d=document.createElement('div');d.className='falas '+c.t;g.forEach(x=>d.append(fala(x)));
  if(i===c.f.length-1){const b=document.createElement('button');b.className='ler';b.textContent='Ler o capítulo inteiro';b.dataset.cap=c.idx;d.append(b)}
  palco.append(d);c.falas.push(d)});
 c.dur=c.dur||c.f.length;sec.style.height=(c.dur*(c.f.length?92:100)+100)+'svh';c.atual=-1;c.vista=null;cenas.push(c)}
$('#capa h1').innerHTML=[...'DEZESSEIS'].map((l,i)=>letra(l)+(i===4?'<b class="quebra"></b>':'')).join('');
monta(CAPA,$('#capa'),$('#capa .palco'));
CENAS.forEach((c,i)=>{c.idx=i;const s=document.createElement('section');s.className='cena';c.slug=c.n||'16-'+(i-16);s.id='colagem-'+c.slug;s.setAttribute('aria-label','Capítulo '+(c.n||c.r));
 const p=document.createElement('div');p.className='palco';s.append(p);
 const n=document.createElement('h2');n.className='num '+(c.t==='d'?'d':'');n.style.margin=0;n.style.fontWeight=400;n.innerHTML=numero(c);
 livro.append(s);monta(c,s,p);p.append(n);const e=document.createElement('div');e.className='escuro';p.append(e);const k=document.createElement('div');k.className='conta';k.setAttribute('aria-hidden','true');p.append(k)});
const porId=id=>cenas.find(c=>c.sec.id===id);
/* dois modos: o livro (texto completo, o principal) e as colagens (o extra) */
let colagens=false;const vivas=()=>colagens?cenas:[CAPA];

/* ---------- o livro inteiro ---------- */
const historia=$('#historia'),capitulos=[],linhas=[];
function figura(x,n){
 const f=document.createElement('figure'),i=typeof x==='string'?x:null;f.setAttribute('aria-hidden','true');f.className='fig '+(n%2?'dir':'esq');f.style.setProperty('--g',[-4,3,-2,5][n%4]+'deg');
 if(i){const m=new Image;m.alt='';m.loading='lazy';m.decoding='async';if(TAM[i]){[m.width,m.height]=TAM[i];const r=TAM[i][0]/TAM[i][1];f.classList.add(i==='lampada'?'fio':r<.7?'alta':r<1.25?'media':'larga')}m.src=`img/${i}.webp`;f.append(m)}
 else{const d=document.createElement('div');d.innerHTML=x.h;d.style.position='relative';f.classList.add('media');if(x.w)f.classList.add(x.w);f.append(d)}
 return f}
function paragrafo(p){const e=document.createElement('p');p.split(/(\*[^*]+\*)/).forEach(z=>{if(/^\*.+\*$/.test(z)){const m=document.createElement('em');m.textContent=z.slice(1,-1);e.append(m)}else e.append(z)});return e}
let nFig=0;
(window.LIVRO||[]).forEach((L,i)=>{const c=CENAS[i],a=document.createElement('article');a.className='cap';a.id='cap-'+c.slug;a.style.setProperty('--b',typeof c.c==='string'?c.c:c.c[0][1]);
 const h=document.createElement('header'),t=document.createElement('h2'),m=new Image;t.setAttribute('aria-label','Capítulo '+(c.n||c.r));t.innerHTML=numero(c);
 m.alt='';m.src=`img/${c.capa}.webp`;m.decoding='async';if(i)m.loading='lazy';[m.width,m.height]=TAM[c.capa];if(c.capa==='lampada')m.className='fio';h.append(t,m);a.append(h);
 const b=document.createElement('div');b.className='corpo';const fig=[...(ILUS[i]||[])];
 L.forEach(p=>{if(p==='*'){b.append(document.createElement('hr'));return}const e=paragrafo(p);b.append(e);linhas.push(e);
  const k=fig.findIndex(f=>e.textContent.includes(f[0]));if(k>=0)b.append(figura(fig.splice(k,1)[0][1],nFig++))});
 fig.forEach(f=>console.error('figura sem lugar',i,f[0]));
 const v=document.createElement('button');v.className='ler';v.textContent='Ver este capítulo em colagens';v.onclick=()=>entra(i);b.append(v);a.append(b);
 if(i===17){const z=document.createElement('div');z.className='adeus';z.setAttribute('aria-hidden','true');z.innerHTML='<img src="img/traseira.webp" alt="" loading="lazy">';a.append(z)}
 historia.append(a);capitulos.push(a)});
if(!window.LIVRO)historia.innerHTML='<p class="corpo">O texto não carregou. Recarregue a página para tentar de novo.</p>';
/* as fotos só se mexem quando chegam na altura dos olhos, e o Opala só vai embora com ele no meio da tela (e volta se a pessoa voltar) */
if('IntersectionObserver'in window){const olha=new IntersectionObserver(q=>q.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visto');olha.unobserve(e.target)}}),{rootMargin:'0px 0px -28% 0px',threshold:.5});$$('.fig',historia).forEach(f=>{f.classList.add('espera');olha.observe(f)});
 const parte=new IntersectionObserver(q=>q.forEach(e=>{if(e.intersectionRatio>=.5)e.target.classList.add('visto')}),{rootMargin:'0px 0px -44% 0px',threshold:.5}),some=new IntersectionObserver(q=>q.forEach(e=>{if(!e.isIntersecting)e.target.classList.remove('visto')}));$$('.adeus',historia).forEach(f=>{parte.observe(f);some.observe(f)})}

/* ---------- animação ligada à rolagem ---------- */
const suave=x=>x*x*(3-2*x);
function entreQ(k,t){let a=k[0],b=k[k.length-1];if(t<=a[0])return a;if(t>=b[0])return b;let i=1;while(k[i][0]<t)i++;a=k[i-1];b=k[i];const u=suave((t-a[0])/(b[0]-a[0]));const r=[t];for(let j=1;j<6;j++){const d=j>3?1:0,x=a[j]===undefined?d:a[j],y=b[j]===undefined?d:b[j];r[j]=x+(y-x)*u}return r}
const rgb=h=>[1,3,5].map(i=>parseInt((h.length===4?'#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]:h).slice(i,i+2),16));
function cor(c,t){if(typeof c==='string')return c;if(t<=c[0][0])return c[0][1];for(let i=1;i<c.length;i++)if(t<c[i][0]){const u=(t-c[i-1][0])/(c[i][0]-c[i-1][0]),a=rgb(c[i-1][1]),b=rgb(c[i][1]);return `rgb(${a.map((x,j)=>Math.round(x+(b[j]-x)*u))})`}return c[c.length-1][1]}
let W=1,H=1,pe=false;
function mede(){W=document.documentElement.clientWidth;H=$('#capa .palco').offsetHeight||innerHeight;pe=W/H<.9;
 vivas().forEach(c=>{c.topo=c.sec.offsetTop;c.alt=c.sec.offsetHeight-H;c.vista=null;c.p.forEach(p=>{const q=pe?p.m:p.a,w=q[2];p.px=p.esq&&pe?Math.min(w*W/100,H*.86):w>=105?w*W/100:Math.min(w*W/100,pe?w*H*.0057:w*H*.0172);if(p.esq&&pe)p.m[0]=p.px/2/W*100;p.el.style.width=p.px.toFixed(1)+'px'});
 /* quadros de entrada e saída: garante que a peça fique toda fora da tela */
 c.p.forEach(p=>{const q=pe?p.m:p.a,n=p.k.length-1;p.raio=Math.hypot(p.px,p.el.offsetHeight||p.px)/2;p.kk=p.k.map((k,i)=>{const dx=k[1]||0,dy=k[2]||0,e=k[4]===undefined?1:k[4],m=Math.max(Math.abs(dx),Math.abs(dy));
  if(k[5]===0||e<.5||!(m>=60||(i===0||i===n)&&Math.abs(dx)+Math.abs(dy)>=40))return k;
  const z=k.slice(),R=p.raio*e;if(Math.abs(dx)*W>=Math.abs(dy)*H){const l=dx>0?(W+R)/W*100:-R/W*100;if(Math.abs(l-q[0])>Math.abs(dx))z[1]=l-q[0]}else{const l=dy>0?(H+R)/H*100:-R/H*100;if(Math.abs(l-q[1])>Math.abs(dy))z[2]=l-q[1]}return z})})})}
function pinta(c,t){
 c.palco.style.setProperty('--c',cor(c.c,t));
 for(const p of c.p){const q=pe?p.m:p.a,k=entreQ(p.kk,t),o=k[5]===undefined?1:k[5],e=k[4]===undefined?1:k[4];
  const x=(q[0]+(k[1]||0))/100*W,y=(q[1]+(k[2]||0))/100*H,meio=p.raio*e;
  const fora=o<.02||x+meio<0||x-meio>W||y+meio<0||y-meio>H;
  if(fora!==p.fora){p.el.style.visibility=fora?'hidden':'visible';p.fora=fora}
  if(fora)continue;
  p.el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%) rotate(${((p.r||0)+(k[3]||0)).toFixed(2)}deg) scale(${e.toFixed(3)})`;
  p.el.style.opacity=o.toFixed(2);
  if(p.pont){const v=entreQ(p.pont.map(a=>[a[0],a[1]]),t)[1];p.el.agulha.style.transform=`rotate(${(153.4+v*1.06).toFixed(1)}deg)`}
  if(p.traco){const u=prende((t-p.traco[0])/(p.traco[1]-p.traco[0]),0,1);$$('.traco path,path.traco',p.el).forEach(z=>z.style.strokeDashoffset=1-u);const i=$('text[class]',p.el);if(i)i.style.opacity=u>=.98?1:0}
  if(p.liga)p.el.classList.toggle('troca',p.liga.some(q=>t>=q[0]&&t<q[1])===!!p.el.inv);
  if(p.sobe)p.el.style.setProperty('--u',suave(prende((t-p.sobe[0])/(p.sobe[1]-p.sobe[0]),0,1)).toFixed(3));
  if(p.velas){const v=$$('.vela',p.el),u=(t-p.velas[0])/(p.velas[1]-p.velas[0])*v.length;v.forEach((z,i)=>z.style.setProperty('--v',prende(u-i,0,1).toFixed(2)))}}
 const n=c.falas.length;if(!n)return;
 c.falas.forEach((d,i)=>{const de=t-i,ate=i+1-t;let o=1,y=0;if(i>0&&de<.12){o=prende((de+.02)/.14,0,1);y=(1-o)*46}if(i<n-1&&ate<.12){o=prende(ate/.12,0,1);y=-(1-o)*46}
  if(i>0&&de<-.02||i<n-1&&ate<0)o=0;
  d.style.visibility=o?'visible':'hidden';d.style.opacity=o.toFixed(2);d.style.transform=`translate3d(0,calc(${pe?0:-50}% + ${calmo?0:y.toFixed(1)}px),0)`});
 const a=prende(Math.floor(t),0,n-1);if(a!==c.atual){c.atual=a;const e=c.e&&c.e[a];if(e&&SONS[e])SONS[e]()}}
let y=scrollY,rodando=false;const opalinha=$('#pista img'),pista=$('#pista');
function quadro(){
 const alvo=scrollY,d=alvo-y;y=calmo||Math.abs(d)>H*1.6||Math.abs(d)<.4?alvo:y+d*.2;
 for(const c of vivas()){const perto=c.topo<y+H*1.05&&c.topo+c.alt+H>y-H*.05;if(perto!==c.ativa){c.ativa=perto;c.sec.classList.toggle('ativa',perto)}
  if(!c.carregada&&c.topo<y+H*3.2&&c.topo+c.alt+H>y-H*2){c.carregada=true;c.p.forEach(p=>$$('img[data-src]',p.el).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')}))}
  if(!perto)continue;let t=prende((y-c.topo)/c.alt,0,1)*c.dur;if(calmo&&c.f.length)t=Math.min(c.dur-.4,Math.floor(t)+.6);if(t!==c.vista){c.vista=t;pinta(c,t)}}
 const f=cenas[cenas.length-1],u=colagens?prende(y/(f.topo+f.alt),0,1):prende((y-historia.offsetTop)/Math.max(1,historia.offsetHeight-H),0,1);opalinha.style.left=`${30+u*(pista.clientWidth-60)}px`;
 if(y!==alvo)requestAnimationFrame(quadro);else rodando=false}
const acorda=()=>{if(!rodando){rodando=true;requestAnimationFrame(quadro)}};
addEventListener('scroll',acorda,{passive:true});
let larg=0;addEventListener('resize',()=>{const w=innerWidth;if(w===larg&&pe&&Math.abs(H-($('#capa .palco').offsetHeight))<2)return;larg=w;mede();acorda()});
const vai=(c,t=0,liso)=>scrollTo({top:c.topo+t/c.dur*c.alt+(t?0:1),behavior:liso&&!calmo?'smooth':'auto'});

/* ---------- som (sintetizado, só depois de um toque) ---------- */
let ac,mestre,motor,ligado=false;const botaoSom=$('#som');
function audio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;ac=new A;mestre=ac.createGain();mestre.gain.value=.55;mestre.connect(ac.destination)}ac.resume&&ac.resume();return true}
function ruido(s){const b=ac.createBuffer(1,ac.sampleRate*s,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const n=ac.createBufferSource();n.buffer=b;return n}
function toque(f,q,v,tipo='triangle',at=0){if(!ligado||!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0006,t+q);o.connect(g).connect(mestre);o.start(t);o.stop(t+q+.05)}
function chia(q,f,v,fim){if(!ligado||!ac)return;const t=ac.currentTime,n=ruido(q),b=ac.createBiquadFilter(),g=ac.createGain();b.type='bandpass';b.Q.value=7;b.frequency.setValueAtTime(f,t);b.frequency.linearRampToValueAtTime(fim||f,t+q);g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+q*.6);g.gain.linearRampToValueAtTime(0,t+q);n.connect(b).connect(g).connect(mestre);n.start(t)}
function giraMotor(){if(motor)return;const f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=300;f.Q.value=2;g.gain.value=0;const os=[[1,'sawtooth',.5],[.5,'square',.28],[1.505,'sawtooth',.16]].map(([m,tp,v])=>{const o=ac.createOscillator(),k=ac.createGain();o.type=tp;o.frequency.value=38*m;k.gain.value=v;o.connect(k).connect(f);o.start();return[o,m]});
 const tr=ac.createOscillator(),td=ac.createGain();tr.frequency.value=11;td.gain.value=.05;tr.connect(td).connect(g.gain);tr.start();f.connect(g).connect(mestre);motor={os,f,g,td}}
function rotacao(pts,vol){const t=ac.currentTime;motor.os.forEach(([o,m])=>{o.frequency.cancelScheduledValues(t);o.frequency.setValueAtTime(o.frequency.value,t);pts.forEach(([q,h])=>o.frequency.linearRampToValueAtTime(h*m,t+q))});motor.f.frequency.cancelScheduledValues(t);motor.f.frequency.setValueAtTime(motor.f.frequency.value,t);pts.forEach(([q,h])=>motor.f.frequency.linearRampToValueAtTime(h*6+70,t+q));motor.g.gain.cancelScheduledValues(t);motor.g.gain.setValueAtTime(motor.g.gain.value,t);vol.forEach(([q,v])=>motor.g.gain.linearRampToValueAtTime(v,t+q))}
const SONS={
 motorLiga(){if(!ligado||!ac)return;giraMotor();rotacao([[.1,40],[.55,120],[1,52],[1.5,150],[2.3,44],[6,40]],[[.1,.32],[2.3,.2],[6,0]])},
 arranca(){if(!ligado||!ac)return;giraMotor();rotacao([[.2,60],[1.1,170],[1.2,95],[2.2,200],[2.3,120],[3.4,215]],[[.2,.34],[2.6,.24],[3.6,0]])},
 morre(){if(!ligado||!ac)return;giraMotor();for(let i=0;i<3;i++)chia(.09,150+i*20,.5);rotacao([[.25,62],[.5,34],[.62,50],[.95,10]],[[.2,.32],[.6,.3],[.95,0]])},
 pegou(){SONS.motorLiga()},
 motorNao(){motor&&rotacao([[.3,20]],[[.3,0]])},silencio(){motor&&rotacao([[.05,40]],[[.05,0]])},
 freada(){chia(1.5,1150,.8,760);motor&&rotacao([[1.2,30]],[[1.2,0]])},
 tique(){toque(2400,.04,.25,'square')},papel(){chia(.12,2600,.35)},
 cordas(){[82.4,110,146.8,196,246.9,329.6].forEach((f,i)=>{toque(f,2.4,.24,'triangle',i*.055);toque(f*2,1.2,.06,'sawtooth',i*.055)})},
 click(){toque(900,.03,.4,'square');toque(320,.05,.3,'square',.012)},sopro(){chia(.6,620,.6,300)},bate(){toque(130,.09,.6);toque(700,.03,.2,'square')}};
function liga(v){if(v&&!audio())return;ligado=v;botaoSom.textContent=v?'Som: sim':'Som: não';botaoSom.setAttribute('aria-pressed',v);if(!v)SONS.silencio()}
botaoSom.onclick=()=>{liga(!ligado);if(ligado)SONS.motorLiga()};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ligado&&ac.resume()});

/* ---------- o que dá para tocar ---------- */
const mexe=(el,k,o={})=>el&&el.animate&&!calmo?el.animate(k,{duration:420,easing:'ease-out',...o}):null;
function conta(c,s,ms=700){const k=$('.conta',c.palco);k.textContent=s;k.style.fontSize=String(s).length>2?'24vmin':'';k.animate?k.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1.05)',offset:.2},{opacity:1,transform:'scale(1)',offset:.7},{opacity:0,transform:'scale(1.2)'}],{duration:ms}):0}
const dentro=(c,q)=>{const e=$(q,c.palco);return e&&e.firstElementChild};
const treme=[{transform:'translate(0,0) rotate(0)'},{transform:'translate(-9px,4px) rotate(-3deg)'},{transform:'translate(9px,-4px) rotate(3deg)'},{transform:'translate(-6px,-3px) rotate(-1.5deg)'},{transform:'translate(0,0)'}];
const ACOES={
 morre(c,b){b.n=(b.n||0)+1;const v=$('[class*="peca"] img[src*="radio"]',c.palco);if(b.n<8){SONS.morre();mexe(c.palco.querySelector('.peca'),[{translate:'0 0'},{translate:'-10px 5px'},{translate:'12px -4px'},{translate:'0 0'}],{duration:500});mexe(v,treme);if(b.n>=3)conta(c,b.n===7?'Sete!':b.n,950);b.textContent=b.n===7?'Tentar mais uma':'Tentar de novo'}else{SONS.motorLiga();b.textContent='Pegou!';b.classList.add('fim');b.n=0}},
 sol(c,b){const e=dentro(c,'.q-carro');b.ida=!b.ida;SONS.arranca();e.style.transition='transform 1.1s cubic-bezier(.6,0,.9,.5)';e.style.transform=b.ida?'translateX(-150vw)':'';b.textContent=b.ida?'Voltar com o carro':'Tirar o carro'},
 sacode(c,b){const e=dentro(c,'.q-violao');mexe(e,treme,{duration:360,iterations:2});SONS.bate();b.n=(b.n||0)+1;if(b.n%2===0||b.n===1){const r=e.getBoundingClientRect(),o=document.createElement('div'),moeda=b.n%8===4;o.style.cssText=`position:absolute;z-index:39;left:${r.left+r.width*entre(.3,.6)}px;top:${r.top-c.palco.getBoundingClientRect().top+r.height*.36}px;width:${moeda?30:26}px;height:${moeda?30:30}px;background:${moeda?'#cfd3d6':['#d81e26','#1f5fae','#17141a'][b.n%3]};clip-path:${moeda?'circle(50%)':'polygon(0 12%,20% 0,80% 0,100% 12%,62% 92%,50% 100%,38% 92%)'}`;c.palco.append(o);const a=o.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${entre(-60,60)}px,${H*.55}px) rotate(560deg)`}],{duration:900,easing:'cubic-bezier(.5,0,.9,.6)'});a.onfinish=()=>o.remove()}},
 verde(c,b){const v=$('.q-sinal',c.palco).classList.toggle('troca');b.textContent=v?'Fechar o sinal':'Abrir o sinal';SONS.click();if(v){SONS.arranca();$$('.peca.forte>span',c.palco).forEach((e,i)=>mexe(e,[{transform:'none'},{transform:`translate(${i?-5:-9}vw,${i?3:4}vh) scale(1.16)`,offset:.6},{transform:'none'}],{duration:1500}))}},
 farois(c,b){if(b.off)return;b.off=1;const o=$('.q-opala',c.palco),e=$('.escuro',c.palco);o.classList.remove('aceso');e.style.transition='opacity .2s';e.style.opacity=.8;SONS.click();let n=0;b.textContent='…';const t=setInterval(()=>{n++;if(n<6){conta(c,n,820);SONS.tique()}else{clearInterval(t);o.classList.add('aceso');e.style.opacity=0;b.off=0;b.textContent='Apagar os faróis';SONS.motorLiga()}},850)},
 chuta(c,b){if(b.off)return;b.off=1;const o=$('.q-mesa .bt',c.palco);SONS.bate();const fim=()=>{conta(c,'Gol!',1200);b.off=0;b.textContent='Chutar de novo';SONS.cordas()};if(!o.animate||calmo)return fim();const q=o.parentNode.offsetWidth/100,k=(x,y,r,f)=>({transform:`translate(${(x*q).toFixed(1)}px,${(y*q).toFixed(1)}px) rotate(${r}deg)`,offset:f});const a=o.animate([k(0,0,0,0),k(-17,15,-200,.28),k(-27,3,-420,.46),k(-44,-6,-900,.74),k(-55,-9.5,-1240,.94),k(-55,-9.5,-1260,1)],{duration:2300,fill:'forwards'});setTimeout(SONS.bate,640);setTimeout(SONS.bate,1050);a.onfinish=fim},
 marca(c,b){const d=$$('.cal span:not(.x)',c.palco)[0];if(d){d.classList.add('x');SONS.papel();mexe(d,[{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:260});b.textContent='Mais um dia'}else{$$('.cal span',c.palco).forEach(e=>e.classList.remove('x'));b.textContent='Marcar um X'}},
 freia(c){SONS.freada();mexe(dentro(c,'.q-freia'),[{transform:'translate(4vw,2vh) rotate(4deg)'},{transform:'translate(-2vw,0) rotate(-6deg)'},{transform:'none'}],{duration:1300});mexe(dentro(c,'.q-carrinho'),treme,{duration:300,iterations:4});vai(c,2.4,true)},
 lamp(c){const e=$('.q-lamp',c.palco);e.inv=!e.inv;e.classList.toggle('troca');SONS.click()},
 corda(c){const e=dentro(c,'.q-rel');e.g=(e.g||0)+1;for(let i=0;i<4;i++)setTimeout(SONS.tique,i*90);mexe(e,[{transform:'rotate(0)'},{transform:'rotate(3.5deg)'},{transform:'rotate(-1.5deg)'},{transform:'none'}],{duration:420})},
 cordas(c){SONS.cordas();mexe(dentro(c,'.q-boca'),[{transform:'translateY(0)'},{transform:'translateY(3px)'},{transform:'translateY(-3px)'},{transform:'translateY(2px)'},{transform:'translateY(0)'}],{duration:120,iterations:7})},
 sopra(c,b){const v=$$('.q-velas .vela',c.palco),on=!b.n;b.n=on;if(on)SONS.sopro();v.forEach((e,i)=>setTimeout(()=>e.style.setProperty('--fogo',on?0:1),i*(on?45:90)));b.textContent=on?'Acender de novo':'Soprar as velas'}};
livro.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.closest('.cena'),c=porId(s.id);if(b.dataset.x)ACOES[b.dataset.x](c,b);else if(b.dataset.cap)sai(+b.dataset.cap)});

/* ---------- capítulos, leitura, playlist ---------- */
const indice=$('#indice'),guarda={le(k){try{return JSON.parse(localStorage.getItem('dezesseis-'+k))}catch(e){return null}},poe(k,v){try{localStorage.setItem('dezesseis-'+k,JSON.stringify(v))}catch(e){}}};
const altura=e=>e.getBoundingClientRect().top+scrollY,ate=(e,folga=0,liso)=>scrollTo({top:altura(e)-folga,behavior:liso&&!calmo?'smooth':'auto'});
/* parágrafo que está no alto da tela */
function lendo(){let a=0,b=linhas.length-1;while(a<b){const m=(a+b)>>1;if(linhas[m].getBoundingClientRect().bottom<60)a=m+1;else b=m}return a}
function modo(v){colagens=v;document.body.classList.toggle('modo-colagens',v);if(!v){liga(false)}mede()}
let volta=-1;const marca=()=>scrollY>historia.offsetTop-H/2&&scrollY<historia.offsetTop+historia.offsetHeight?lendo():-1;
function entra(i,som){if(!colagens)volta=marca();modo(true);if(som)liga(true);const c=cenas[i+1];vai(c);y=scrollY;acorda();endereco(c.sec.id)}
function sai(i){const onde=[...cenas].reverse().find(c=>c.idx!==undefined&&c.topo<=scrollY+H/2);modo(false);const e=i!==undefined?capitulos[i]:volta>=0?linhas[volta]:onde?capitulos[onde.idx]:capitulos[0];ate(e,e.matches('p')?70:0);y=scrollY;acorda();endereco(i!==undefined?capitulos[i].id:'')}
/* endereço: #cap-05 abre o texto, #colagem-05 abre a colagem; o botão voltar do celular também funciona */
let atual=location.hash.slice(1);try{history.scrollRestoration='manual'}catch(e){}
function endereco(id){if(id===atual)return;atual=id;try{if(id)history.pushState(null,'','#'+id);else history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
function rota(){const id=location.hash.slice(1);if(id===atual)return;atual=id;const c=porId(id),k=capitulos.find(a=>a.id===id);if(c&&c!==CAPA){if(!colagens)volta=marca();modo(true);vai(c)}else{const era=colagens;if(era)modo(false);if(k)ate(k);else if(era)volta>=0?ate(linhas[volta],70):scrollTo(0,0)}y=scrollY;acorda()}
addEventListener('popstate',rota);addEventListener('hashchange',rota);
const capaOpala=$('#capa .q-opala');
/* saída da capa: rolagem lenta, com o Opala indo embora; qualquer toque da pessoa interrompe */
let passeio=0;const paraPasseio=()=>{cancelAnimationFrame(passeio);passeio=0};
['wheel','touchstart','pointerdown','keydown'].forEach(t=>addEventListener(t,paraPasseio,{passive:true}));
function passeia(e,dura){paraPasseio();const de=scrollY;let t0;const passo=t=>{t0??=t;const n=Math.min(1,(t-t0)/dura),r=.22,s=(n<r?n*n/(2*r):n>1-r?1-r-(1-n)*(1-n)/(2*r):n-r/2)/(1-r);scrollTo(0,de+(altura(e)-de)*s);passeio=n<1?requestAnimationFrame(passo):0};passeio=requestAnimationFrame(passo)}
$('#comeca').onclick=()=>{capaOpala.classList.add('aceso');if(calmo)ate(capitulos[0]);else setTimeout(()=>passeia(capitulos[0],3000),450)};
$('#verColagens').onclick=$('#verColagens2').onclick=()=>entra(0,true);$('#voltar').onclick=()=>sai();
/* guarda o ponto da leitura neste aparelho */
let relogioLe;addEventListener('scroll',()=>{if(colagens)return;clearTimeout(relogioLe);relogioLe=setTimeout(()=>{if(colagens||scrollY<altura(historia)+H*.5)return;guarda.poe('linha',scrollY>altura(historia)+historia.offsetHeight-H?0:lendo())},350)},{passive:true});
const parou=guarda.le('linha');if(parou>0&&linhas[parou]){const b=$('#continua');b.hidden=false;b.classList.replace('ler','agir');$('#comeca').classList.replace('agir','ler');$('#comeca').textContent='Ler do começo';b.after($('#comeca'));b.onclick=()=>ate(linhas[parou],70)}
/* tamanho da letra */
let tam=prende(+guarda.le('letra')||0,0,2);const poeLetra=()=>{historia.style.setProperty('--letra',[1,1.17,1.36][tam]);$('#letra').textContent=tam===2?'Letra normal':'Letra maior'};poeLetra();
$('#letra').onclick=()=>{const e=linhas[lendo()],d=e.getBoundingClientRect().top,dentroDoTexto=scrollY>altura(historia)-H/2&&scrollY<altura(historia)+historia.offsetHeight;tam=(tam+1)%3;poeLetra();guarda.poe('letra',tam);if(dentroDoTexto)scrollBy(0,e.getBoundingClientRect().top-d)};
const mostra=d=>{d.showModal?d.showModal():d.setAttribute('open','')},some=d=>d.close?d.close():d.removeAttribute('open');
$$('[data-fecha]').forEach(b=>b.onclick=()=>some(b.closest('dialog')));
$('#abreLista').onclick=()=>mostra(indice);
CENAS.forEach((c,i)=>{const b=document.createElement('button');b.style.setProperty('--b',typeof c.c==='string'?c.c:c.c[0][1]);b.setAttribute('aria-label','Capítulo '+(c.n||c.r+', depois do 16'));b.innerHTML=`<b>${c.n||c.r}</b><img src="img/${c.capa}.webp" alt="" loading="lazy">`;b.onclick=()=>{some(indice);if(colagens){vai(cenas[i+1]);endereco(cenas[i+1].sec.id)}else{ate(capitulos[i]);endereco(capitulos[i].id)}};$('#lista').append(b)});
/* doação por Pix */
const pix=v=>{$('#pix').hidden=!v;$('#abrePix').setAttribute('aria-expanded',v)};
$('#abrePix').onclick=()=>{pix($('#pix').hidden);if(!$('#pix').hidden)$('#pix').scrollIntoView({block:'nearest',behavior:calmo?'auto':'smooth'})};
$('#copiaPix').onclick=async()=>{const k=$('#chave');try{await navigator.clipboard.writeText(k.textContent);$('#avisoPix').textContent='Chave copiada. Agora é só colar no Pix do seu banco.'}catch(e){getSelection().selectAllChildren(k);$('#avisoPix').textContent='A chave está selecionada. Segure o dedo nela e toque em copiar.'}};
const url=id=>'https://open.spotify.com/track/'+id;
FAIXAS.forEach(([lado,fs])=>{const li=document.createElement('li');li.innerHTML=`<h3>${lado}</h3>`+fs.map(([n,a,id])=>`<a href="${url(id)}" target="_blank" rel="noopener"><span>${n}</span><small>${a}</small></a>`).join('');$('#faixas').append(li)});
/* tocador do Spotify: só fora do claude.ai, que não deixa páginas de outros sites aparecerem dentro da dele */
if(!/claude/.test(location.hostname)){const s=$('#spot'),f=document.createElement('iframe');f.src=s.href.replace('.com/','.com/embed/');f.title='Playlist Dezesseis no Spotify';f.height=420;f.loading='lazy';f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';s.after(f);document.addEventListener('securitypolicyviolation',()=>f.remove(),{once:true})}
/* compartilhar: no celular abre a lista de aplicativos do aparelho; no computador, um menu pequeno. Durante a leitura o botão fica encolhido na margem, para não cobrir o texto */
{const LINK='https://dezesseis.xyz/',FALA='Dezesseis, uma história por Vinícius Costardi, inspirada na canção da Legião Urbana.',bt=$('#compartilha'),op=$('#opcoes'),caixa=$('#mandar'),toque=matchMedia('(pointer:coarse)');
$('#mandaZap').href='https://wa.me/?text='+encodeURIComponent(FALA+' '+LINK);
const menu=v=>{op.hidden=!v;bt.setAttribute('aria-expanded',v);$('#avisoLink').textContent=''};
bt.onclick=async()=>{if(!op.hidden)return menu(false);if(navigator.share&&toque.matches){try{await navigator.share({title:'Dezesseis',text:FALA,url:LINK});return}catch(e){if(e.name==='AbortError')return}}menu(true)};
$('#copiaLink').onclick=async()=>{const a=$('#avisoLink');try{await navigator.clipboard.writeText(LINK);a.textContent='Link copiado. Agora é só colar.'}catch(e){a.textContent=LINK;getSelection().selectAllChildren(a)}};
$('#mandaZap').onclick=()=>setTimeout(menu,300,false);
document.addEventListener('click',e=>{if(!op.hidden&&!caixa.contains(e.target))menu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!op.hidden){menu(false);bt.focus()}});
let ant=scrollY,soma=0;const aba=()=>{const d=scrollY-ant;ant=scrollY;soma=d*soma>0?soma+d:d;const capa=!colagens&&scrollY<innerHeight*.5,fim=!colagens&&$('#doar').getBoundingClientRect().top<innerHeight*.8;
 caixa.classList.toggle('na-capa',capa);caixa.classList.toggle('no-fim',fim);if(fim)caixa.classList.remove('encolhe');else if(colagens||capa||soma>24)caixa.classList.add('encolhe');else if(soma<-60)caixa.classList.remove('encolhe')};
addEventListener('scroll',aba,{passive:true});addEventListener('resize',aba);aba()}
$('#denovo').onclick=()=>scrollTo({top:0,behavior:'auto'});

mede();larg=innerWidth;const h=location.hash.slice(1);if(h){atual='';rota()}y=scrollY;acorda();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{mede();acorda()});addEventListener('load',()=>{mede();acorda()});
}
