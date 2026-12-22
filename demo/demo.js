(()=>{
'use strict';
const D={"Course":[{"title":"Grüezi mitenand","cards":[{"id":"g01","de":"Guten Tag (Sie)","zh":"Grüezi","example":{"zh":"Grüezi, Frau Meier. Wie gaats Ine?"}},{"id":"g02","de":"Guten Tag zusammen (Sie)","zh":"Grüezi mitenand","example":{"zh":"Grüezi mitenand! Isch da na frei?"}},{"id":"g05","de":"Guten Morgen","zh":"Guete Morge","example":{"zh":"Guete Morge, hesch guet gschlaafe?"}},{"id":"g12","de":"Danke","zh":"Merci","example":{"zh":"Merci für de Kafi!"}},{"id":"g09","de":"Tschüss (unter Freunden)","zh":"Tschau","example":{"zh":"Tschau, bis moorn im Büro!"}}]},{"title":"Unter Freunden","cards":[{"id":"g03","de":"Hallo (du)","zh":"Hoi","example":{"zh":"Hoi, bisch au scho da?"}},{"id":"g04","de":"Hallo zusammen (ihr)","zh":"Hoi zäme","example":{"zh":"Hoi zäme, chömed er mit?"}},{"id":"g20","de":"Wie geht es dir?","zh":"Wie gaats dir?","example":{"zh":"Hoi Nora, wie gaats dir?"}},{"id":"g22","de":"Mir geht es gut, danke.","zh":"Mir gaats guet, merci.","example":{"zh":"Mir gaats guet, merci. Und sälber?"}},{"id":"g23","de":"Und dir?","zh":"Und dir?","example":{"zh":"Mir gaats prima. Und dir?"}}]},{"title":"In der Bäckerei","cards":[{"id":"f08","de":"Croissant","zh":"Gipfeli","example":{"zh":"Es Gipfeli zum Mitnäh, bitte."}},{"id":"f12","de":"einen Kaffee","zh":"en Kafi","example":{"zh":"Trinksch au en Kafi?"}},{"id":"f16","de":"Ich hätte gern ein Croissant, bitte.","zh":"Ich hett gärn es Gipfeli, bitte.","example":{"zh":"Ich hett gärn es Gipfeli, bitte. Und en Tee."}},{"id":"f17","de":"Was kostet das?","zh":"Was choscht das?","example":{"zh":"Was choscht das mit em Kafi zäme?"}},{"id":"g13","de":"Vielen Dank","zh":"Merci vilmal","example":{"zh":"Merci vilmal für d Hilf!"}}]}],"Encounters":[{"goal":"Begrüsse die ganze Gruppe höflich. Nimm ein Gipfeli und bedanke dich.","tip":"Mit «mitenand» sprichst du alle an. Unter Freunden reicht auch «zäme».","name":"Mia","end":{"zh":"En schöne Tag na!"},"turns":[{"partner":{"zh":"Guete Morge!"},"answer":{"zh":"Grüezi mitenand!"},"other":{"zh":"Tschau!"},"repair":{"zh":"Mir sind z dritt."}},{"partner":{"zh":"Es Gipfeli für Si?"},"answer":{"zh":"Ja, merci."},"other":{"zh":"Näi, merci."},"repair":{"zh":"Also käis?"}},{"partner":{"zh":"Da, bitte schön."},"answer":{"zh":"Merci vilmal!"},"other":{"zh":"Guete Morge!"},"repair":{"zh":"Mir händ eus scho begrüesst."}}]},{"goal":"Dir geht es gut. Frag zurück und sag für heute Abend zu.","tip":"«Und dir?» wird in Bern kurz zu «U dir?». Beides gibt die Frage zurück.","name":"Luca","end":{"zh":"Bis dänn!"},"turns":[{"partner":{"zh":"Hoi, wie gaats dir?"},"answer":{"zh":"Mir gaats guet, merci."},"other":{"zh":"Ich häisse Anna."},"repair":{"zh":"Ich weiss doch, wie du häissisch."}},{"partner":{"zh":"Das fröit mi."},"answer":{"zh":"Und dir?"},"other":{"zh":"Bis spööter!"},"repair":{"zh":"Muesch scho wiiter?"}},{"partner":{"zh":"Au guet. Bis am Abig?"},"answer":{"zh":"Ja, bis spööter!"},"other":{"zh":"Näi, guet Nacht."},"repair":{"zh":"Chunsch nöd?"}}]},{"goal":"Bestell ein Gipfeli und einen Kaffee. Frag nach dem Preis.","tip":"Hör beim Kaffee auf den Artikel. In Zürich bestellst du hier «en Kafi», in Bern «es Kafi».","name":"Nina","end":{"zh":"Sächs Franke, bitte."},"turns":[{"partner":{"zh":"Grüezi. Was hetted Si gärn?"},"answer":{"zh":"Es Gipfeli, bitte."},"other":{"zh":"Es Brot, bitte."},"repair":{"zh":"Es ganzes Brot?"}},{"partner":{"zh":"Und öppis zum Trinke?"},"answer":{"zh":"En Kafi, bitte."},"other":{"zh":"Es Wasser, bitte."},"repair":{"zh":"Lieber Wasser als Kafi?"}},{"partner":{"zh":"Suscht na öppis?"},"answer":{"zh":"Näi, merci. Was choscht das?"},"other":{"zh":"Ja, na es Gipfeli."},"repair":{"zh":"Also zwäi zäme?"}}]}],"Mountains":[{"name":"Uetliberg","x":0.602,"y":0.425,"ratio":1.3332078313253013,"code":"A1","peak":"Uetliberg","height":871}],"schritte":175,"media":{"Uetliberg.jpg":"medien/uetliberg.webp","Zurich.jpg":"medien/zurich.webp","zh-g01.mp3":"medien/zh-g01.mp3","zh-g02.mp3":"medien/zh-g02.mp3","zh-g05.mp3":"medien/zh-g05.mp3","zh-g12.mp3":"medien/zh-g12.mp3","zh-g09.mp3":"medien/zh-g09.mp3","ton1.wav":"medien/ton1.mp3","ton2.wav":"medien/ton2.mp3","ton3.wav":"medien/ton3.mp3","ton4.wav":"medien/ton4.mp3","ton5.wav":"medien/ton5.mp3","ton6.wav":"medien/ton6.mp3","ton7.wav":"medien/ton7.mp3","ton8.wav":"medien/ton8.mp3","retry.wav":"medien/retry.mp3","retry2.wav":"medien/retry2.mp3","hoehe.wav":"medien/hoehe.mp3","runde.wav":"medien/runde.mp3"}};
D.store=document.documentElement.dataset.store||'';
const $=q=>document.querySelector(q);
const all=q=>[...document.querySelectorAll(q)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const levels=['A1','A2','B1','B2','C1','C2'];
const svg={"back":"M15.5 4.5 8 12l7.5 7.5","next":"M8.5 4.5 16 12l-7.5 7.5","close":"M5 5l14 14M5 19 19 5","check":"m4 13 5 5L20 6","done":"M21.9 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7.5 12l3.2 3.5 6-6.5","word":"M5 5V3h14v2M5 1.5h14M3 8h18v13H3zM9 17l3-6 3 6m-5-2h4","sound":"M2.5 10v4m4-8v12m3.8-15v18m4-13v8m3.8-12v16m3.6-11v6","bookmark":"M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5Z","play":"M7 4 20 12 7 20Z","pause":"M8 5v14m8-14v14","fire":"M13.4 2c1 6.4-5.6 6.6-4.8 12-2.1-1.4-2.7-3.6-2.5-5.4-2 2.1-3.2 4.4-2.5 7.5C4.5 20 8 22 12 22c5 0 8-3.8 8-8.1 0-5.6-3.6-10-6.6-11.9Z","turn":"M3 8V3m0 5h5m-5 0a9.2 9.2 0 1 1 .7 9","hint":"M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8Zm0 4h6","tune":"M3 6h3m4 0h11M3 18h11m4 0h3M3 12h8m4 0h6M6 4v4m9 2v4m3 2v4","quiz":"M5 4h14v17H5ZM9 2.8h6v3H9ZM8.5 11l1.5 1.5 2.5-3M8.5 17l1.5 1.5 2.5-3M15 12h1.5M15 17.5h1.5","fcArrows":"M3 8h18m-5-5 5 5-5 5M21 16H3l5 5M3 16l5-5"};
function ico(k,n=23,solid=false){return `<svg aria-hidden="true" class="ico" width="${n}" height="${n}" viewBox="0 0 24 24"><path d="${svg[k]}" ${solid?'fill="currentColor"':''}/></svg>`}
const btn=(a,label,cls='',alt='')=>`<button data-do="${esc(a)}" class="${cls}" ${alt?'aria-label="'+esc(alt)+'"':''}>${label}</button>`;
const round=(a,k,t)=>btn(a,ico(k,21),'round',t);
const primary=(a,t)=>btn(a,t,'main');
const top=(title='',right='',left=round('back','back','Zurück'))=>`<div class="topline">${left}<strong>${title}</strong>${right||'<span class="filler"></span>'}</div>`;
const getSaved=()=>({dialect:'zh',mode:'dark',onboarded:true,mute:false});
const mem=getSaved();
let muted=mem.mute??false;
let dialect=mem.dialect==='be'?'be':'zh';
let peak=clamp(mem.peak|0,0,5);
let place='start';
let toastId;
let slide=0;
let today=()=>{let t=new Date();return Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/86400000)};
function longName(){return dialect==='be'?'Berndeutsch':'Zürichdeutsch'}
function book(){
let b=mem[dialect]??={};b.done??={};b.recall??={};b.saved??=[];b.days??={};b.misses??=[];b.speaking??={};b.quiz??={};b.tours??=[0,0,0,0,0,0];return b;
}
function storeIt(){}
function persist(){}
function locationName(){return dialect==='zh'?'Züri':'Bärn'}
const coreWords=D.Course.flatMap((c,i)=>[...c.cards,...(c.shelf||[])].map(p=>({...p,chapter:i})));
const shots=D.Mountains.map(p=>D.media[p.name+'.jpg']);
let pendingClimb=null;
const own=()=>D.Mountains[peak];
const pathStart=()=>0;
const unitFinish=()=>0;
function home(){return flashPage()}
function note(text){clearTimeout(toastId);$('#note').textContent=text;toastId=setTimeout(()=>$('#note').textContent='',2700)}
function sheet(title,body){
$('#phone').classList.add('modal');$('#screen').inert=true;
$('#overlay').innerHTML=`<div class="sheet frosted night"  role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="row"><h2>${title}</h2>${round('dismiss','close','Schliessen')}</div><div class="scroll">${body}</div></div>`;
}
function dismiss(){$('#phone').classList.remove('modal');$('#overlay').innerHTML='';$('#screen').inert=false}
function go(page){stopMedia();dismiss();place=page;draw()}
function back(){if($('#overlay').childElementCount){dismiss();return}sag('zu')}
function draw(){
applyScheme();
$('#screen').innerHTML=(place==='spiel'?exercise:place==='ende'?result:flashPage)();
afterDraw();
$('#phone').classList.toggle('dark',!!$('#screen>.night'));
$('#screen').style.setProperty('--shift',(slide||1)*24+'px');slide=0
}
function act(value){
const [a,arg,extra]=value.split(':'),i=Number(arg),q=place==='spiel'&&play?play.queue[0]:null;
switch(a){
case 'dismiss':dismiss();break;
case 'back':case 'endDone':back();break;
case 'nochmal':laufend++;karten();break;
case 'fcFlip':flashFlip();break;
case 'fcMark':flashJudge(!!i);break;
case 'fcUndo':if(flash.ratings.length&&flash.ratings.length<flash.ids.length&&!flashExit){pause();flash.ratings.pop();flash.face=0;draw()}break;
case 'fcSwap':flash.rev=!flash.rev;flash.face=0;draw();break;
case 'hearCard':playFile(D.media[dialect+'-'+arg+'.mp3']);break;
case 'pin':{const b=book();b.saved=b.saved.includes(arg)?b.saved.filter(x=>x!==arg):[...b.saved,arg];draw();break}
case 'choose':if(q&&!play.answer&&i<q.a.length){checkAnswer(q.a[i]);if(drillTypes.has(q.type))drillPaint()}break;
case 'advance':advance();break;
case 'pair':tapPair(arg,Number(extra));break;
case 'takeTile':takeTile(i);break;
case 'typeKey':typeLetter(arg);break;
case 'writeCheck':submitWriting();break;
case 'word':case 'unword':layWord(i,a==='word');break;
case 'checkOrder':if(q&&q.order.length===q.a.length)checkAnswer(q.order.map(n=>q.a[n]).join(' '));else note('Verwende alle Wörter.');break;
case 'hint':sheet('Hinweis',`<p>${esc(q.tip||q.hint)}</p>${primary('dismiss','Weiter')}`);break;
case 'playLine':playQuestion(q);break;
case 'speedQ':{const laeuft=!!$('.playLine.playing');q.slow=!q.slow;draw();if(laeuft)playQuestion(q);break}
case 'revealLine':q.reveal=true;draw();break;
}
}
function afterDraw(){
if(place==='ende')playEnd();else endRun++;
const q=place==='spiel'&&play?.queue[0];
if(q?.type==='listen'&&!q.heard&&!play.answer){q.heard=true;if(gehoert)setTimeout(()=>{if(play?.queue[0]===q&&!play.answer)playQuestion(q)},340)}
}
function boot(){
document.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(b&&!b.disabled)act(b.dataset.do);else if(e.target===$('#overlay'))dismiss()});
for(const typ of ['pointerdown','touchend','keydown'])addEventListener(typ,()=>{gehoert=true;wakeCues();loadCues()},{capture:true,passive:true});
addEventListener('pointerdown',e=>{
$('#phone').classList.remove('keys');const b=e.target.closest?.('.trailRound .choice');if(!b)return;
const r=b.getBoundingClientRect(),z=r.width/(b.offsetWidth||r.width);b.style.setProperty('--tx',(e.clientX-r.x)/z+'px');b.style.setProperty('--ty',(e.clientY-r.y)/z+'px')
},{passive:true});
addEventListener('click',e=>{if(place==='ende'&&play&&!play.climbed&&!e.target.closest('button,a'))play.settle?.()});
addEventListener('keydown',e=>{
$('#phone').classList.add('keys');if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
if(e.key==='Escape'){if($('#overlay').childElementCount)dismiss();else sag('raus');return}
if($('#overlay').childElementCount)return;
if(place!=='spiel'||!play)return;
const q=play.queue[0],n=Number(e.key);
if(q.type==='write'&&!play.answer){
if(e.key==='Backspace'){e.preventDefault();takeTile(-1)}
else if(e.key.length===1){const t=q.tiles.find(({x,i})=>x===e.key.toLowerCase()&&!q.picked.includes(i));if(t){e.preventDefault();takeTile(t.i)}}
else if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();submitWriting()}
return}
if(n>=1&&n<=9){const b=all(q.type==='order'?'#screen .parts .token:not(:disabled)':'#screen .choice:not(:disabled)')[n-1];if(b){e.preventDefault();b.click()}}
else if(e.key==='Enter'&&!e.target.closest('button')){const b=$('#screen .footZone .main');if(b){e.preventDefault();b.click()}}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
addEventListener('message',e=>{if(e.origin!==location.origin)return;if(e.data==='los'){gehoert=true;$('#phone').focus({preventScroll:true})}else if(e.data==='halt')pause();else if(e.data==='neu'){laufend=0;karten()}});
useDialect('zh');addEventListener('resize',mass);mass();bindFlash();karten();sag('bereit')
}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let play=null;
const exclusions=[['g03','g09'],['g12','g13'],['g14','g15'],['g16','g17'],['s23','f30'],['g09','g08'],['f25','f24']];
function choice(card,rev=false){
const lang=rev?dialect:'de',from=rev?'de':dialect;
return {id:card.id,type:'quiz',rev,title:card[from],hint:rev?'Wie sagst du das auf '+longName()+'?':'Was bedeutet das?',a:deal([card[lang],...foils(card).map(c=>c[lang])]),yes:card[lang]}
}
function launch(label,questions,node=null,ch=chapter()){
if(!questions.length){note('Keine passenden Einträge gefunden.');return}
play={label,original:questions.map(q=>({...q})),queue:questions.map(q=>({...q})),count:questions.length,first:0,tries:0,correct:0,combo:0,best:0,answer:null,node,ch,saved:false,newLevel:false};
go('spiel',place!=='ende')
}
function exercise(){
const g=play,q=g.queue[0],head=roundHead(g,q);
if(q.type==='speak')return speechView(g,q,head);
return drillView(g,q,head)||roundStage(g,q)
}
const intervals=[1,3,7,14,30];
function remember(q,good){
if(!findWord(q.id))return;
const d=today(),prev=book().recall[q.id];
if(good&&(q.failed||prev?.due>d))return;
const stage=good?Math.min((prev?.stage??-1)+1,intervals.length-1):0;
book().recall[q.id]={stage,due:d+intervals[stage],date:d,first:good}
}
function checkAnswer(value){
const g=play,q=g.queue[0];if(g.answer)return;
pause();g.tries++;const good=q.yes===value,run=g.combo,old=book().recall[q.id],known=old&&{...old,missed:book().misses.includes(q.id)};
if(good){if(!q.failed)g.first++;g.combo++;g.best=Math.max(g.best,g.combo);cue('correct',{step:g.combo})}
else{q.failed=true;g.combo=0;cue('retry');if(q.id&&!book().misses.includes(q.id))book().misses.push(q.id)}
noteAnswer(q,good,known);trackSkill(q,good);remember(q,good);g.answer={good,value};storeIt();
if(!paintVerdict(run))draw()
}
function advance(){
const g=play;if(!g.answer)return;
stopMedia();turn=0;
let q=g.queue.shift();
if(g.answer.good){
g.correct++;
if(q.id&&!q.failed){const b=book();if(b.misses.includes(q.id)){b.misses=b.misses.filter(x=>x!==q.id);storeIt()}}
}else{
if(q.type==='reply'){q.a=shuffle(q.a);g.queue.unshift(q)}else g.queue.push(retryTask(q))
}
g.answer=null;
if(g.queue.length){cue('step');if(!turnRound())draw();return}
if(g.transfer){turn=0;go('anwenden',false);return}
endRound(g)
}
function result(){
const teile=roundEnd().split('<div class="endActions">');
return teile[0]+`<div class="endActions zuEnde">${schluss()}</div></section>`
}
const cityPhoto=()=>dialect==='zh'?'Zurich':'Bern';
const citySample=ch=>[2,4,6,8,11,22].includes(ch)?'Bakery':[0,1,3,5,9,10,12,13,14,17,19].includes(ch)?cityPhoto():[own().name,'Dusk','North'][ch%3];
const norm=s=>s.toLocaleLowerCase('de-CH').trim().replaceAll('ß','ss').replace(/[aä]e*/g,'a').replace(/[oö]e*/g,'o').replace(/[uü]e*/g,'u').normalize('NFD').replace(/\p{Mark}|[’'„“,.!?]/gu,'').replace(/\s+/g,' ');
const savedWord=c=>book().saved.includes(c.id);
const findWord=id=>byCard.get(id);
function wordExample(c){
if(c.example?.[dialect])return c.example[dialect];
const s=D.Scenes[c.chapter][dialect].split('\n');return (s.find(x=>norm(x).includes(norm(c[dialect])))||s[0]).replace(/[«»]/g,'')
}
function vocabulary(){return flashPage()}
const suitShapes=[
'<circle cx="12" cy="6.2" r="4.4"/><circle cx="17.5" cy="10.2" r="4.4"/><circle cx="15.4" cy="16.7" r="4.4"/><circle cx="8.6" cy="16.7" r="4.4"/><circle cx="6.5" cy="10.2" r="4.4"/><circle class="cut" cx="12" cy="12" r="3.7"/><circle cx="12" cy="12" r="1.8"/>',
'<circle class="line" cx="12" cy="3.6" r="1.9"/><circle cx="12" cy="13.7" r="8.4"/><path class="slit" d="M3 12.1h18M12 17v6"/><circle class="cut" cx="12" cy="16.9" r="1.7"/>',
'<path d="M4.2 4.1c2.8 1 5.6.5 7.8-1.6 2.2 2.1 5 2.6 7.8 1.6.7 8.3-1.2 14.5-7.8 17.9C5.4 18.6 3.5 12.4 4.2 4.1Z"/><path class="slit" d="M6.9 7c1.9.3 3.6-.1 5.1-1.2 1.5 1.1 3.2 1.5 5.1 1.2.1 5.6-1.3 9.5-5.1 12-3.8-2.5-5.2-6.4-5.1-12Z"/>',
'<path d="M5.9 11.7h12.2c.5 5-2.4 8.5-6.1 10.7-3.7-2.2-6.6-5.7-6.1-10.7Z"/><path d="M4 10.1C4 6.6 7.5 4.7 12 4.7s8 1.9 8 5.4c0 .3-.2.5-.5.5h-15c-.3 0-.5-.2-.5-.5Z"/><path class="line" d="M12 5c0-1.6.6-2.6 1.8-3.3"/>'
];
const suitMark=c=>`<svg class="suit" viewBox="0 0 24 24" aria-hidden="true">${suitShapes[c.chapter%4]}</svg>`;
const cardTall=153.6;
function cardPhoto(g,end){
const p=D.Mountains[g],y=clamp(end*107+17,66,104),w=Math.max(100,50/p.x,50/(1-p.x),(cardTall-y)/(1-p.y)*p.ratio),h=w/p.ratio,top=y-p.y*h,from=Math.max(Math.min(y-24,end*107-5),top+1);
return {w,top,left:50-p.x*w,from:from/cardTall*100,full:Math.max(from+14,y-5)/cardTall*100}
}
let cardPen=null;
function inkWidth(text){
try{cardPen??=document.createElement('canvas').getContext('2d');cardPen.font='680 50px -apple-system,system-ui,sans-serif';const w=cardPen.measureText(text).width/50-text.length*.05;if(w>0)return w}catch{}
return text.length*.49
}
function cardFit(word,note=''){
const parts=word.split(/\s+/),size=Math.min(note?.155:.2,.79/Math.max(...parts.map(inkWidth)),Math.sqrt(.83*(note?.26:.36)/(word.length*.6)));
let lines=1,row='';
for(const w of parts){const next=row?row+' '+w:w;if(row&&inkWidth(next)*size>.815){lines++;row=w}else row=next}
return{size,end:.2+lines*size*1.03+(note?.045+Math.ceil(note.length/29)*.075:0)}
}
function cardEnd(c,de,face,shown,note=''){
const word=c[de?'de':dialect],g=grade(c),{size,end}=cardFit(word,note),v=cardPhoto(g,end);
return `<span class="cardEnd" data-face="${face}" aria-hidden="${!shown}"><span class="cardFrame"><span class="cardView" style="--from:${v.from.toFixed(1)}%;--full:${v.full.toFixed(1)}%"><img alt="" src="${shots[g]}" style="width:${v.w.toFixed(1)}%;margin:${v.top.toFixed(1)}% 0 0 ${v.left.toFixed(1)}%"></span>
 <span class="cardIndex"><b>${levels[g]}</b>${suitMark(c)}</span>
 <span class="cardWord"><strong style="--type:${size.toFixed(4)}">${esc(word)}</strong>${note?`<small>${esc(note)}</small>`:''}</span></span></span>`
}
const twoEnds=(front,back)=>`<span class="twoEnds">${front}${back}</span>`;
let audio=null;
let clockId;
let turn=0;
const recording=()=>false;
function cue(kind,options={}){const feel=playCue(kind,options);if(feel)options.delay?setTimeout(()=>buzz(feel),options.delay*1000):buzz(feel)}
function pause(){
if(globalThis.speechSynthesis?.speaking||globalThis.speechSynthesis?.pending)globalThis.speechSynthesis.cancel();
$('.playLine')?.classList.remove('playing');
clearInterval(clockId);if(audio){audio.pause();audio=null}
let playButton=$('[data-do="voice"]');if(playButton){playButton.innerHTML=ico('play',26,true);playButton.setAttribute('aria-label','Anhören')}
}
function stopMedia(){pause()}
function playFile(src,start=0,end=Infinity,rate=1){
pause();if(recording())return;
const a=audio=new Audio(src);a.onplaying=()=>{if(audio===a)$('.playLine')?.classList.add('playing')};
const finish=()=>{if(a===audio)pause()};
a.onended=finish;
a.onloadedmetadata=()=>{
if(a!==audio)return;
a.currentTime=start;a.playbackRate=rate;
a.play().catch(()=>{finish();note('Audio konnte nicht gestartet werden.')})
};
a.onerror=()=>{finish();note('Diese Aufnahme ist nicht verfügbar.')};
const b=$('[data-do="voice"]');if(b){b.innerHTML=ico('pause',25,true);b.setAttribute('aria-label','Anhalten')}
clockId=setInterval(()=>{
if(a!==audio)return;
if(a.currentTime>=end)finish();
if(Number.isFinite(a.duration))all('.wave i').forEach((e,i,arr)=>e.classList.toggle('lit',i/arr.length<(a.currentTime-start)/((end===Infinity?a.duration:end)-start)))
},30)
}
const soundBars={"be-g01.mp3":[0,1,1,1,2,14,39,40,46,41,55,55,63,90,100,85,78,79,61,68,66,65,62,61,65,61,71,65,38,32,28,20,17,14,13,12,13,15,39,63,44,31,26,32,22,23,19,16,15,15,17,27,22,25,17,23,20,20,20,19,15,14,13,12,13,12,10,8,6,5,6,5,4,3,2,0],"be-g02.mp3":[0,1,4,11,24,38,55,84,61,38,64,67,59,70,69,57,54,38,17,12,14,16,28,68,57,53,45,26,39,15,39,100,73,69,76,69,49,42,19,12,12,13,10,6,18,69,88,70,39,50,60,62,57,46,48,40,40,34,26,26,22,27,22,19,16,20,16,17,11,7,5,4,3,2,1,0],"be-g05.mp3":[0,0,0,1,20,46,45,80,82,72,66,69,64,58,42,18,18,19,16,16,13,21,56,100,66,39,39,56,68,61,53,62,69,59,62,55,64,65,60,63,55,52,41,24,52,42,19,17,11,43,36,46,74,51,29,36,25,28,34,27,30,23,17,15,11,10,8,6,6,6,4,4,3,2,1,0],"be-g09.mp3":[0,0,0,0,1,2,2,4,1,2,5,2,4,17,24,36,52,44,54,41,100,79,59,58,54,51,55,55,57,61,63,65,67,72,73,76,74,73,73,72,71,68,68,69,69,66,64,61,55,45,39,19,19,20,18,15,14,11,9,7,6,5,4,3,2,1,1,1,0,0,0,0,0,0,0,0],"be-g12.mp3":[0,0,0,2,3,3,4,66,73,76,86,77,80,75,71,74,78,54,57,69,67,80,47,30,22,20,21,23,22,17,15,12,11,11,12,12,12,12,12,33,100,73,67,61,57,64,59,63,61,60,67,63,61,66,65,60,54,34,23,19,14,14,11,9,6,6,6,6,5,5,3,1,0,0,0,0],"zh-g01.mp3":[0,2,1,1,3,4,4,14,26,13,64,92,68,47,84,88,92,98,100,94,86,83,76,79,74,84,73,59,17,7,3,2,2,2,4,5,6,8,9,9,10,11,11,12,18,63,76,86,73,71,58,53,48,45,36,32,28,27,28,24,17,17,14,11,6,3,2,1,1,1,1,1,1,0,0,0],"zh-g02.mp3":[0,1,4,20,30,80,66,61,91,93,83,75,69,78,71,25,4,2,4,8,9,12,11,69,93,90,93,94,92,91,90,87,90,46,14,6,3,2,10,29,90,100,66,60,55,64,70,59,49,45,42,39,31,25,21,27,26,22,7,2,7,6,6,7,7,6,5,5,5,2,2,1,1,0,0,0],"zh-g05.mp3":[0,0,0,0,8,17,37,61,84,83,80,85,80,71,50,9,4,3,2,2,3,14,56,76,69,58,67,79,82,78,76,72,74,82,82,84,80,78,76,75,85,100,53,38,43,22,5,2,3,4,19,47,76,77,75,71,62,44,38,31,27,24,24,18,16,12,9,6,3,2,2,1,1,0,0,0],"zh-g09.mp3":[0,0,0,0,0,2,8,3,5,6,7,38,65,84,96,100,90,79,76,75,76,79,80,80,80,80,80,73,76,78,69,70,62,61,56,53,53,51,54,53,53,46,48,42,39,34,24,21,17,14,12,9,8,7,6,5,3,3,2,2,2,2,2,1,1,1,1,1,1,0,0,0,0,0,0,0],"zh-g12.mp3":[0,0,0,0,1,3,12,44,53,66,82,94,97,100,86,84,76,80,86,82,74,40,13,12,9,9,7,7,6,5,5,5,5,6,6,7,7,7,7,15,55,64,64,68,66,62,65,60,57,59,57,52,52,48,45,39,33,35,30,28,23,15,9,3,2,2,1,1,1,1,1,0,0,0,0,0]};
const coreCount=D.Course.length;
const stageSpeaks=(u,lang)=>!!(u.partner?.[lang]&&u.reply?.[lang])&&u.cards.every(c=>c[lang]&&c.example?.[lang]);
const everyStage=[D.Course.map((s,ch)=>({id:'intro-'+ch,topic:s.title,level:levels[0],levelIndex:0,ch,core:true,cards:coreWords.filter(c=>c.chapter===ch)}))];
const courses={};
function courseOf(lang){
if(courses[lang])return courses[lang];
const stages=everyStage.map(list=>list.filter(u=>u.core||stageSpeaks(u,lang))),flat=stages.flat(),words=[...coreWords,...flat.flatMap(u=>u.core?[]:u.cards)];
return courses[lang]={stages,words,byStage:new Map(flat.map(u=>[u.id,u])),byWord:new Map(words.map(c=>[c.id,c])),
phrases:[...new Map(words.filter(c=>c.example?.de&&c.example[lang]).map(c=>[german(c.example),c])).values()]}
}
let cat;
let bank;
let byPack;
let byCard;
let phraseLibrary;
function useDialect(lang){
dialect=lang==='be'?'be':'zh';
({stages:cat,words:bank,byStage:byPack,byWord:byCard,phrases:phraseLibrary}=courseOf(dialect))
}
useDialect(dialect);
const grade=c=>c.levelIndex??Math.floor(c.chapter/4);
const total=()=>D.schritte;
const finalIndex=(i=peak)=>total(i)-1;
const courseKey=n=>'probe-'+n;
const completed=()=>false;
const currentIndex=()=>progress();
const progress=()=>Object.keys(book().done).length;
function heightAt(n,i=peak){const low=baseHeight(i);return Math.round(low+(D.Mountains[i].height-low)*n/total(i))}
const stageIndex=(i=peak)=>Math.floor(currentIndex(i)/3);
function chapter(){return peak*4+Math.min(3,stageIndex())}
let mapFocus=0;
function listenTask(c){
const src=dialect+'-'+c.id+'.mp3',native=!!D.media[src],q=choice(c,!native);
return {...q,type:'listen',sound:native?src:null,spoken:q.title,
title:native?'Was hast du gehört?':'Wie sagst du das auf '+longName()+'?',
hint:native?'Hör zu und wähle die Bedeutung.':'Hör die Bedeutung auf Hochdeutsch.'}
}
function dialogueTurn(pack,k){
if(pack.core){
const r=D.Encounters[pack.ch],n=Math.min(k,r.turns.length-1),t=r.turns[n];
return {type:'reply',id:'role'+pack.ch+'-'+n,title:t.partner[dialect],yes:t.answer[dialect],a:deal([t.answer[dialect],t.other[dialect]]),repair:t.repair[dialect],hint:r.goal,name:r.name,tip:r.tip}
}
const [from,at]=foilOf(pack).split(':');
const yes=pack.reply[dialect];
return {type:'reply',id:'response-'+pack.id,title:pack.partner[dialect],yes,a:deal([yes,byPack.get(from).cards[+at].example[dialect]]),hint:pack.task,repair:pack.task,tip:pack.task,name:pack.topic}
}
function hearingView(q,answer){
const known=q.sound&&soundBars[q.sound],shape=known?known.filter((_,i)=>i%2===0).slice(0,44):Array.from({length:44},(_,i)=>Math.round(16+(Math.sin(i*1.7)+1)*13+Math.sin(Math.PI*i/43)**2*(26+21*Math.sin(i*.93))));
const bars=shape.map((n,i)=>`<i style="height:${Math.max(7,n)}%;--i:${i}"></i>`).join('');
const open=q.reveal||answer,tongue=q.sound?gsw:'';
return `<div class="hearStage ${open?'open':''}">
 ${btn('playLine',`<span class="hearWave" aria-hidden="true">${bars}</span><span class="hearDisc">${ico('play',30,true)}</span>`,'playLine','Anhören')}
 <div class="hearText">${open?`<h1 ${tongue} style="font-size:${phraseFit(q.spoken,{max:46,height:96})}px">${esc(q.spoken)}</h1>`:`<button data-do="speedQ" class="quietLink ${q.slow?'on':''}" aria-pressed="${!!q.slow}">Langsam</button>${btn('revealLine','Text zeigen','quietLink')}`}</div></div>`
}
const speechView=()=>'';
function playQuestion(q){
const speak=q.spoken;
if(!speak)return;
pause();
if(q.sound){playFile(D.media[q.sound],0,Infinity,q.slow?.75:1);return}
const engine=globalThis.speechSynthesis;
const voice=engine?.getVoices().find(v=>v.localService&&v.lang.slice(0,2).toLowerCase()===tongue);
if(!engine||!voice||!globalThis.SpeechSynthesisUtterance){
q.reveal=true;draw();note('Auf diesem Gerät fehlt die Stimme dafür. Hier ist der Text.');return
}
const u=new SpeechSynthesisUtterance(speak.replace(/\s*\([^)]*\)/g,''));
u.voice=voice;u.lang=voice.lang;u.rate=q.slow?.72:.96;
u.onstart=()=>{if(play?.queue[0]===q)$('.playLine')?.classList.add('playing')};
u.onend=()=>$('.playLine')?.classList.remove('playing');
u.onerror=(e)=>{if(!['canceled','interrupted'].includes(e.error)&&place==='spiel'&&play?.queue[0]===q){q.reveal=true;draw()}};
engine.speak(u)
}
function logRound({count=1,kind='Übung',points=0}={}){
const d=today(),b=book();b.days[d]=(b.days[d]||0)+count;
b.points=(b.points||0)+points;historyFor(d,true).score+=points;
b.sessions??=[];b.sessions.unshift({date:d,kind,points});b.sessions=b.sessions.slice(0,250);roundLogged(kind,count)
}
function endRound(g){
const last=g.node===finalIndex(),success=!last||g.first>=6;
g.passed=success;const n=progress(),from=pathStart();
if(success&&g.node!==null&&g.node===currentIndex()&&!completed(g.node)){
book().done[courseKey(g.node)]=today();g.newLevel=true
}
if(g.newLevel){if(!pendingClimb||pendingClimb.code!==levels[peak]||pendingClimb.dialect!==dialect)pendingClimb={code:levels[peak],dialect,from};mapFocus=stageIndex()}
g.before=n;g.after=progress();g.meters=heightAt(g.after)-heightAt(n);
g.award=g.newLevel&&!last&&unitFinish(Math.floor(g.node/3))===3;
g.dayGoal=takeGoal();
const row=historyFor(today(),true);
row.up=(row.up||0)+Number(!!g.newLevel);row.clean=(row.clean||0)+Number(g.count-(g.spoken||0)>=3&&g.first===g.count-(g.spoken||0));
row.climb+=g.meters;row.steps+=Number(!!g.award);
row.spoken+=g.spoken||0;
g.graded=g.count-(g.spoken||0);
g.xp=(g.newLevel?10:0)+g.first*2+(g.first===g.graded&&g.graded>=3?5:0)+(g.spoken||0)*2+(g.award?10:0);
if(g.award)queueMoment({type:'stage',level:peak,index:Math.floor(g.node/3)});
if(g.newLevel&&last){queueMoment({type:'summit',level:peak});if(peak<5&&!levelFree(peak+1))queueMoment({type:'border',level:peak})}
logRound({kind:g.label,points:g.xp});finishWeekTask(g);
storeIt();if(!success)cue('retry');else if(!calm())cue('round');go('ende',false)
}
function historyFor(d,create=false){
const b=book(),empty=()=>({seen:[],kinds:{},attempts:0,hits:0,climb:0,steps:0,spoken:0,score:0});
if(!create)return b.stats?.[d]||empty();
b.stats??={};
return b.stats[d]??=empty()
}
function trackSkill(q,good){
if(q.type==='pairs')return trackPairs(q);
if(q.failedBefore||q.type==='speak')return;
const row=historyFor(today(),true);q.failedBefore=true;
if(findWord(q.id)&&!row.seen.includes(q.id))row.seen.push(q.id);
row.attempts++;row.hits+=Number(good);
const kind=q.clip?'listen':q.type==='listen'&&q.reveal?'scene':q.type;
row.kinds[kind]=(row.kinds[kind]||0)+1
}
const num=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'’');
const schemes=[['light','Hell'],['dark','Dunkel'],['system','Automatisch']];
const deviceMode=globalThis.matchMedia?.('(prefers-color-scheme: light)');
const currentMode=()=>schemes.find(([id])=>id===mem.mode)||schemes[1];
function applyScheme(){
const mode=currentMode()[0],light=mode==='system'?!!deviceMode?.matches:mode==='light';
$('#phone').classList.toggle('sunlit',light);
$('#phone').style.setProperty('color-scheme',light?'light':'dark')
}
function finishWeekTask(){}
let flash=null;
let flashDrag=null;
let flashExit=null;
function flashKeep(){}
function flashStore(){for(const [i,ok] of flash.ratings.entries())remember({id:flash.ids[i]},ok)}
function flashJudge(known,animate=true){
const f=flash;
if(!f||place!=='lernkarten'||f.ratings.length>=f.ids.length||flashExit)return;
pause();
const done=()=>{
flashExit=null;
if(place!=='lernkarten'||f!==flash)return;
f.ratings.push(known);f.face=0;
if(f.ratings.length===f.ids.length){flashStore();cue('stage')}
else{flashKeep();cue(known?'correct':'tap')}
draw()
};
const card=$('.fcMotion');
if(animate&&card&&typeof card.animate==='function'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
const dir=known?1:-1,anim=card.animate([{transform:getComputedStyle(card).transform,opacity:1},{transform:'translateX('+dir*410+'px) rotate('+dir*17+'deg)',opacity:.1}],{duration:196,easing:'cubic-bezier(.3,.05,.65,.94)',fill:'forwards'});
flashExit=anim;anim.oncancel=anim.onfinish=()=>{if(flashExit===anim)done()}
}else done()
}
function flashFlip(){
if(!flash||flashExit)return;
flash.face=Number(!flash.face);const card=$('.fcScene');
if(!card)return;
card.classList.toggle('turned',!!flash.face);card.classList.remove('lifted');void card.offsetWidth;card.classList.add('lifted');
for(const face of card.querySelectorAll('[data-face]'))face.setAttribute('aria-hidden',String(Number(face.dataset.face)!==flash.face));
card.setAttribute('aria-label',card.querySelector('[data-face="'+flash.face+'"]').querySelector('strong').textContent+', umdrehen');cue('flip')
}
function flashFinish(f){queueMicrotask(uebung);return flashStill(f)}
function flashPage(){
const f=flash;
if(!f||f.lang!==dialect)return vocabulary();
const pos=f.ratings.length,len=f.ids.length;
if(pos>=len)return flashFinish(f);
const c=findWord(f.ids[pos]),saved=savedWord(c),known=f.ratings.filter(Boolean).length,hasSound=D.media[dialect+'-'+c.id+'.mp3'];
const end=back=>cardEnd(c,back!==f.rev,Number(back),Number(back)===f.face,back?wordExample(c):'');
return `<section class="night nightPage flashRoom">
 ${top('Karteikarten',round('fcPrefs','tune','Karten einstellen'),round('back','close','Schliessen'))}
 <div class="fcPlay">
 <div class="fcStats" aria-live="polite"><div>${ico('turn',17)} ${pos-known}</div><b>${pos+1} von ${len}</b><div>${known} ${ico('check',19)}</div></div>
 <div class="fcDots" aria-hidden="true">${f.ids.map((_,i)=>`<i class="${i===pos?'here':i>pos?'':f.ratings[i]?'yes':'retry'}"></i>`).join('')}</div>
 <div class="fcTable">
 ${len-pos>2?'<i class="fcUnder"></i>':''}${len-pos>1?'<i class="fcUnder"></i>':''}<div class="fcMotion">
 ${btn('fcFlip',twoEnds(end(false),end(true)),'fcScene '+(f.face?'turned':''),c[f.face!==Number(f.rev)?'de':dialect]+', umdrehen')}
 ${btn('pin:'+c.id,ico('bookmark',22,saved),'round fcSave',saved?'Aus Merkliste entfernen':'Zur Merkliste hinzufügen')}
 ${hasSound?btn('hearCard:'+c.id,ico('sound',22),'round fcAudio','Anhören') :''}
 <div class="fcStamp" aria-hidden="true"></div>
 </div></div>
 <div class="fcAux">${btn('fcUndo',ico('turn',19)+'Zurück','fcUndo','Letzte Karte zurückholen').replace('<button ',pos?'<button ':'<button disabled ')}
 ${btn('fcSwap',ico('fcArrows',19)+(f.rev?'Deutsch zuerst':locationName()+' zuerst'),'fcSwap','Vorderseite wechseln')}</div>
 <div class="fcRates">${btn('fcMark:0',ico('turn',20)+'Nochmal','fcBad')}${btn('fcMark:1',ico('check',22)+'Gewusst','fcGood')}</div>
 </div></section>`
}
function bindFlash(){
const screen=$('#screen');
const reset=(drag)=>{
if(!drag)return;
drag.motion.style.removeProperty('transform');
drag.motion.classList.remove('dragging');
drag.stamp.removeAttribute('style');
drag.stamp.textContent=''
};
screen.addEventListener('pointerdown',e=>{
const card=e.target.closest('.fcScene');
if(!card||!e.isPrimary||e.button!==0||flashExit)return;
const motion=card.closest('.fcMotion');
flashDrag={card,motion,stamp:motion.querySelector('.fcStamp'),x:e.clientX,y:e.clientY,id:e.pointerId,ratio:motion.offsetWidth/motion.getBoundingClientRect().width};
card.setPointerCapture(e.pointerId)
});
screen.addEventListener('pointermove',e=>{
const drag=flashDrag;if(!drag||e.pointerId!==drag.id||flashExit)return;
const x=(e.clientX-drag.x)*drag.ratio,y=(e.clientY-drag.y)*drag.ratio,amount=Math.abs(x);
if(!drag.active&&(amount<7||amount<Math.abs(y)*1.15))return;
drag.active=true;
drag.motion.classList.add('dragging');
drag.motion.style.transform=`translate(${x}px,${clamp(y*.15,-30,30)}px) rotate(${clamp(x/20,-13,13)}deg)`;
drag.stamp.textContent=x<0?'Nochmal':'Gewusst';
drag.stamp.classList.toggle('isYes',x>0);
drag.stamp.style.opacity=String(clamp((amount-14)/50,0,1))
});
const finish=e=>{
const drag=flashDrag;if(!drag||e.pointerId!==drag.id)return;
flashDrag=null;
const dx=(e.clientX-drag.x)*drag.ratio;
if(e.type==='pointerup'&&drag.active){
document.addEventListener('click',ev=>{if(ev.target.closest('.fcScene')){ev.preventDefault();ev.stopPropagation()}},{capture:true,once:true,signal:AbortSignal.timeout(220)});
if(Math.abs(dx)>=62){flashJudge(dx>0);return}
}
reset(drag)
};
for(const type of ['pointerup','pointercancel','lostpointercapture'])screen.addEventListener(type,finish);
document.addEventListener('keydown',e=>{
if(place!=='lernkarten'||!flash||flash.ratings.length===flash.ids.length||flashExit||flashDrag||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.repeat||$('#choose').open||$('#overlay').childElementCount)return;
if(e.key===' '&&(!e.target.closest('button')||e.target.closest('.fcScene'))){e.preventDefault();flashFlip()}
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();flashJudge(e.key==='ArrowRight')}
})
}
const hasNative=()=>false;
function buzz(){}
const soundRunning=()=>!!audio&&!audio.paused;
const takeGoal=()=>null;
const minuteWord=n=>n===1?'Minute':'Minuten';
const baseHeight=i=>i>0?D.Mountains[Math.min(i,6)-1].height:0;
const fmtHeight=m=>num(Math.round(m))+' m';
const levelFree=()=>true;
const calm=()=>!!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
const metres=m=>typeof fmtHeight==='function'?fmtHeight(m):num(m)+' m';
const cueBook={
tap:['','tap'],select:['','select'],tile:['','select'],flip:['','tap'],step:['','step'],tick:['','step'],save:['','select'],whoosh:['',''],
correct:['ton','correct',1],combo:['','combo'],retry:['retry','wrong',1,2],wrong:['retry','wrong',1,2],
round:['runde','success',1],height:['hoehe','success',1],stage:['stage','success',1],success:['runde','success',1],
goal:['ziel','goal',1],task:['aufgabe','success',1],unlock:['abzeichen','success',1],rest:['ruhe','tap',1],
ignite:['feuer','goal',1],rocket:['rakete','',.8],burst:['knall','step',.9],
summit:['summit','summit',1],premium:['premium','summit',1]
};
const ladderTop=10;
const cueLoud=.9;
const lastTake={};
const takes=(file,many)=>Array.from({length:many},(_,i)=>file+(i?i+1:''));
const cueFiles=[...new Set([...Object.values(cueBook).filter(c=>c[0]&&c[0]!=='ton').flatMap(([file,,,many=1])=>takes(file,many)),...Array.from({length:ladderTop},(_,i)=>'ton'+(i+1))])];
let cueCtx=null;
let cueOut=null;
let cueBuffers=null;
let cueNap=0;
let cueCount=0;
let cueWoke=-1e9;
let cueWatch=0;
let ladder=0;
let ladderAt=0;
const cueLive=new Set();
async function loadCues(){
const Deco=globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext;
if(cueBuffers||!Deco)return;
cueBuffers={};
const deco=new Deco(1,1,44100);
for(const name of cueFiles)try{
const url=D.media[name+'.wav'];if(!url)continue;
const data=url.startsWith('data:')?Uint8Array.from(atob(url.slice(url.indexOf(',')+1)),c=>c.charCodeAt(0)).buffer:await (await fetch(url)).arrayBuffer();
cueBuffers[name]=await deco.decodeAudioData(data)
}catch{}
}
function wakeCues(){
const Live=globalThis.AudioContext||globalThis.webkitAudioContext;
if(!Live||muted||recording())return;
try{
if(!cueCtx){cueCtx=new Live({latencyHint:'interactive'});cueOut=cueCtx.createGain();cueOut.gain.value=cueLoud;cueOut.connect(cueCtx.destination)}
cueWoke=performance.now();if(cueCtx.state!=='running')cueCtx.resume()?.catch?.(()=>{});
clearTimeout(cueNap);cueNap=setTimeout(()=>{if(cueCtx?.state==='running')cueCtx.suspend()?.catch?.(()=>{})},25000)
}catch{cueCtx=null}
}
function strike(name,volume,rate=1,delay=0){
const buffer=cueBuffers?.[name];
if(!cueCtx||!buffer||cueCtx.state==='closed'||cueCtx.state!=='running'&&performance.now()-cueWoke>600)return;
const source=cueCtx.createBufferSource(),gain=cueCtx.createGain(),live={source,gain};
source.buffer=buffer;source.playbackRate.value=rate;gain.gain.value=volume;
source.connect(gain).connect(cueOut);source.onended=()=>cueLive.delete(live);
source.start(cueCtx.currentTime+delay);cueLive.add(live);
if(!cueWatch)cueWatch=setInterval(yieldToVoice,40)
}
const voiceOn=()=>typeof soundRunning==='function'&&soundRunning();
function yieldToVoice(){
if(cueLive.size&&voiceOn()){
const t=cueCtx.currentTime;
for(const {source,gain} of cueLive){gain.gain.setTargetAtTime(0,t,.02);source.stop(t+.12)}
cueLive.clear()
}
if(!cueLive.size){clearInterval(cueWatch);cueWatch=0}
}
function playCue(kind,{step,delay=0,volume=1,rate=1,silent=false}={}){
cueCount++;
const [file,touch,loud,many=1]=cueBook[kind]||cueBook.tap;
let name=file,feel=touch;
if(kind==='correct'){
const now=Date.now();
ladder=step??(now-ladderAt<15000?ladder+1:1);ladderAt=now;
const note=(Math.max(1,ladder)-1)%ladderTop+1;
name='ton'+note;feel=note===ladderTop?'success':note>=3?'combo':'correct'
}else if(['retry','wrong','round','stage','success'].includes(kind))ladder=0;
if(many>1){const take=(lastTake[file]??-1)+1+Math.floor(Math.random()*(many-1));lastTake[file]=take%many;name=takes(file,many)[take%many]}
if(recording())return '';
if(name&&!muted&&!voiceOn())strike(name,loud*volume*(.94+Math.random()*.06),rate,delay);
return silent?'':feel
}
const fxStages=new Map();
function fxOn(canvas,fade=0){
if(!canvas?.getContext||!globalThis.requestAnimationFrame)return null;
let s=fxStages.get(canvas);
if(!s){
const w=canvas.offsetWidth||402,h=canvas.offsetHeight||874,zoom=canvas.getBoundingClientRect().width/w||1,ratio=Math.min(2,Math.max(1,(globalThis.devicePixelRatio||1)*zoom));
canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);if(canvas.id!=='fx')canvas.style.height=h+'px';
s={canvas,ctx:canvas.getContext('2d'),w,h,ratio,list:[],raf:0,last:0,fade};fxStages.set(canvas,s)
}
return s
}
function fxAdd(s,effect){
if(!s)return effect;
s.list.push(effect);
if(!s.raf)s.raf=requestAnimationFrame(t=>fxFrame(s,t));
return effect
}
function fxClear(s,keep=0){
const c=s.ctx;c.setTransform(1,0,0,1,0,0);
if(keep){c.globalCompositeOperation='destination-out';c.globalAlpha=keep;c.fillStyle='#000';c.fillRect(0,0,s.canvas.width,s.canvas.height)}
else c.clearRect(0,0,s.canvas.width,s.canvas.height);
c.globalAlpha=1;c.globalCompositeOperation='source-over';c.setTransform(s.ratio,0,0,s.ratio,0,0)
}
function fxFrame(s,now){
s.raf=0;
if(!s.canvas.isConnected){fxStages.delete(s.canvas);return}
const dt=clamp((now-(s.last||now-16))/1000,.001,.034);s.last=now;
fxClear(s,s.fade&&s.list.length?1-Math.pow(1-s.fade,dt*60):0);
s.list=s.list.filter(e=>{if(e.step(dt,s)===false)return false;e.draw(s.ctx,s);return true});
if(s.list.length)s.raf=requestAnimationFrame(t=>fxFrame(s,t));
else{fxClear(s);s.last=0;if(s.canvas.id==='fx'){s.canvas.remove();fxStages.delete(s.canvas)}}
}
const glowSprites={};
function glowSprite(rgb){
if(glowSprites[rgb])return glowSprites[rgb];
const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');if(!x)return null;
const g=x.createRadialGradient(32,32,0,32,32,32);
g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.35,`rgba(${rgb},.55)`);g.addColorStop(.7,`rgba(${rgb},.13)`);g.addColorStop(1,`rgba(${rgb},0)`);
x.fillStyle=g;x.fillRect(0,0,64,64);return glowSprites[rgb]=c
}
const between=(a,b)=>a+Math.random()*(b-a);
function sparkBurst(x,y,{hues=['255,206,140','255,255,255'],count=16,power=1}={}){
const bits=Array.from({length:count},(_,i)=>{const a=Math.PI*2*i/count+between(-.25,.25),v=between(40,190)*power;return {x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30*power,age:0,life:between(.4,.95)*(.7+.3*power),hue:hues[i%hues.length],s:between(1,2.3),turn:between(0,6)}});
return {
step(dt){let on=false;for(const p of bits){p.age+=dt;if(p.age<p.life)on=true;p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;const d=Math.pow(.045,dt);p.vx*=d;p.vy=p.vy*d+80*dt}return on},
draw(c){
c.globalCompositeOperation='lighter';c.lineCap='round';
for(const p of bits){const k=p.age/p.life;if(k>=1)continue;const g=glowSprite(p.hue),r=p.s*4.500*(1-k);if(g){c.globalAlpha=.5*(1-k);c.drawImage(g,p.x-r,p.y-r,2*r,2*r)}c.globalAlpha=1-k*k;c.strokeStyle=`rgb(${p.hue})`;c.lineWidth=p.s*(1-.5*k);c.beginPath();c.moveTo(p.px-p.vx*.012,p.py-p.vy*.012);c.lineTo(p.x,p.y);c.stroke()}
c.globalAlpha=1;c.globalCompositeOperation='source-over'
}}
}
function fxOver(){
const phone=$('#phone');if(!phone?.append||!globalThis.requestAnimationFrame||calm())return null;
let c=$('#fx');if(!c){c=document.createElement('canvas');c.id='fx';c.setAttribute('aria-hidden','true');phone.append(c)}
return fxOn(c)
}
function cheer(kind='correct',element=null,{x,y}={}){
const s=fxOver();if(!s)return;
const base=s.canvas.getBoundingClientRect(),k=s.w/(base.width||s.w),r=element?.getBoundingClientRect?.();
const px=x??(r?(r.x+r.width/2-base.x)*k:201),py=y??(r?(r.y+r.height/2-base.y)*k:437);
fxAdd(s,sparkBurst(px,py,kind==='combo'?{count:30,power:1.5}:{hues:['150,255,205','255,255,255'],count:14}))
}
function queueMoment(){}
function roundLogged(){}
const skyTone=['#93a0a9','#8fb9d4','#6f96c6','#6a9bbc','#1f64ad','#7079a8'];
const onPage=y=>Math.round(y*($('#screen')?.offsetHeight||874)/874);
function shotWidth(i,tx,ty,low){const p=D.Mountains[i];return Math.max(402,tx/p.x,(402-tx)/(1-p.x),(low-ty)/(1-p.y)*p.ratio)}
function peakShot(i,tx=201,ty=430,low=880,cls='',more=''){
ty=onPage(ty);low=onPage(low);
const p=D.Mountains[i],w=shotWidth(i,tx,ty,low),h=w/p.ratio,y=ty-p.y*h,shot=(name,top)=>`<img alt="" class="${name}" src="${shots[i]}" style="width:${w.toFixed(0)}px;height:${h.toFixed(0)}px;left:${(tx-p.x*w).toFixed(0)}px;top:${top.toFixed(0)}px">`;
return `<div class="peakShot ${cls}" aria-hidden="true" style="--sx:${tx}px;--sy:${ty}px;--sky:${skyTone[i]};--clear:${(p.y*h*.9).toFixed(0)}px;--more:${Math.max(1,(y+70)/(p.y*h*.8)).toFixed(2)}"><div class="camera ${y>0?'openSky':''}">${y>0?shot('cloudOn',y+70):''}${shot('',y)}</div><i class="skyLight"></i><i class="rockLight"></i>${more==='fire'?`<div class="fireLit">${shot('',y)}</div>`:''}<i class="shade"></i></div>`
}
const placeShot=(photo,cls='')=>`<div class="peakShot ${cls}" aria-hidden="true" style="--sx:201px;--sy:330px"><div class="camera"><img class="whole" alt="" src="${D.media[photo+'.jpg']||shots[peak]}"></div><i class="skyLight"></i><i class="rockLight"></i><i class="shade"></i></div>`;
function photoShot(photo,cls='',tx=276,ty=318){
const i=D.Mountains.findIndex(m=>m.name===photo);
return i<0?placeShot(photo,cls):peakShot(i,tx,ty,880,cls)
}
const gsw='lang="gsw-CH"';
const dialectWord=(t,tag='span')=>`<${tag} ${gsw}>${esc(t)}</${tag}>`;
function roundTongues(q){
if(q.type==='reply')return [true,true];
if(q.type==='order')return [false,true];
if(q.type==='scene')return [true,false];
if(q.type==='speak')return [!q.hint.startsWith('Sag das auf'),true];
if(q.type==='listen')return q.sound?[true,false]:[false,true];
return q.hint.startsWith('Wie sagst du')?[false,true]:[true,false]
}
const holdSmall=t=>String(t).replace(/(^|[\s«])(\S{1,2}) (?=\S)/g,'$1$2\u00a0').replace(/(\s[dszi]) (?=\S)/g,'$1\u00a0');
function phraseFit(text,{max=62,min=23,width=356,height=200}={}){
const parts=holdSmall(text).split('\n').map(l=>l.split(' ').map(w=>Math.max(w.length*.88,inkWidth(w)/.497)));let best=0;
for(let size=max;size>min;size--){
const letter=size*.515;let rows=0,wide=false,lonely=false;
for(const words of parts){
let row=0;
words.forEach((n,i)=>{
if(n*letter*1.05>width)wide=true;
if(row&&(row+1+n)*letter*1.03>width){rows++;if(row*letter<width*.42&&words.length>2)lonely=true;row=n}else row+=(row?1:0)+n
});rows++
}
if(wide||rows*size*1.05>height)continue;
if(!lonely)return best&&size<best*.8?best:size;
best=best||size
}
return best||min
}
const walkedNow=g=>g.correct+Number(!!g.answer?.good);
const warmth=run=>(Math.min(run,8)/8).toFixed(3);
function roundHead(g,q){
const n=walkedNow(g),card=q.id&&q.type!=='reply'&&q.type!=='scene'&&findWord(q.id),kept=card&&savedWord(card);
return `<div class="row lineTitle roundHead">${round('back','close','Übung verlassen')}
 <div class="wayLine" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${g.count}" aria-valuenow="${n}" style="--walked:${(n/g.count).toFixed(4)}"><i></i></div>
 ${q.clip?round('listenQ','play','Nochmal anhören'):card?btn('pin:'+q.id,ico('bookmark',21,kept),'round',kept?'Aus der Merkliste entfernen':'Wort merken'):'<span class="filler"></span>'}</div>`
}
const missLine=(q,g)=>q.type==='reply'?q.name&&g.ch<coreCount?q.name+' fragt nach':'Versuch es nochmal':g.queue.length>1?'Kommt gleich nochmal':'Gleich nochmal';
function roundReveal(g,q){
const a=g.answer;if(!a||q.type==='speak')return '';
const card=q.id&&findWord(q.id),[,says]=roundTongues(q),say=t=>dialectWord(t,'b');
if(q.type==='reply')return a.good?g.queue.length===1&&g.ch<coreCount&&D.Encounters[g.ch]?.end[dialect]?say(D.Encounters[g.ch].end[dialect]):'':
(g.ch<coreCount?say(q.repair):'')+`<p>${esc(q.hint)}</p>`;
if(q.type==='order')return a.good?'':say(q.yes);
if(!a.good){
const mate=bank.find(c=>says?c[dialect]===a.value:c.de===a.value);
return mate&&mate[dialect]!==mate.de?`<p class="mixup">${dialectWord(mate[dialect])}<i>${esc(mate.de)}</i></p>`:''
}
const spoken=q.type==='listen'&&q.sound?q.spoken:'',line=card&&card.example?wordExample(card):'';
return line&&line!==q.title&&line!==q.yes&&line!==spoken?dialectWord(line,'p'):''
}
function roundPhrase(g,q){
const [ask]=roundTongues(q),a=g.answer;
if(q.type==='listen')return hearingView(q,a);
const place={order:{max:34,height:112},scene:{max:44,height:150},reply:{max:52,height:200}}[q.type]||{};
return `<h1 ${ask?gsw:''} style="font-size:${phraseFit(q.title,place)}px">${esc(holdSmall(q.title))}</h1>`
}
const decision=good=>`<svg class="decision" viewBox="0 0 28 28" aria-hidden="true"><path pathLength="1" d="${good?'M5 14.600l6.200 6.200L23.500 7.500':'M7 7l14 14M21 7 7 21'}"/></svg>`;
function choiceState(g,q,x){
const a=g.answer;if(!a)return '';
return x===q.yes?'right':a.value===x?'wrong':'quiet'
}
function roundChoices(g,q){
const [,says]=roundTongues(q),long=Math.max(...q.a.map(x=>x.length)),a=g.answer;
return `<div class="choiceList ${long>58?'tiny':long>30?'dense':''}">${q.a.map((x,i)=>{
const state=choiceState(g,q,x);
return `<button data-do="choose:${i}" class="choice ${state}" ${a?'disabled':''}><span ${says?gsw:''}>${esc(x)}</span>${state==='right'||state==='wrong'?decision(state==='right'):''}</button>`}).join('')}</div>`
}
function roundWords(g,q){
const a=g.answer,rows=Math.ceil(q.a.reduce((n,w)=>n+w.length*10.4+39,0)/350);
return `<div class="builder" style="--rows:${rows}"><div class="sentence ${a?a.good?'fits':'off':''}" aria-label="Dein Satz">${q.order.map(i=>`<button data-do="unword:${i}" class="token laid" ${a?'disabled':''} ${gsw}>${esc(q.a[i])}</button>`).join('')}</div>
 <div class="parts">${q.a.map((x,i)=>`<button data-do="word:${i}" class="token ${q.order.includes(i)?'used':''}" ${a||q.order.includes(i)?'disabled':''} ${gsw}>${esc(x)}</button>`).join('')}</div></div>`
}
function roundFoot(g,q){
const a=g.answer,run=g.combo;
let line='',action='';
if(a){
line=a.good?run>=3?`<b class="run">${run} in Folge</b>`:'<span class="srOnly">Richtig</span>':`<b>${esc(missLine(q,g))}</b>`;
action=primary('advance',!a.good&&q.type==='reply'?'Nochmal antworten':'Weiter')
}else if(q.type==='order')action=`<button data-do="checkOrder" class="main ${q.order.length===q.a.length?'':'waiting'}">Prüfen</button>`;
else if(q.type==='reply')action=btn('hint','Hinweis','quietLink');
return `<div class="footWords" role="status">${line}</div>${action}`
}
const roundKey=(g,q)=>[g.count,g.correct,g.tries-Number(!!g.answer),q.type].join('-');
function roundBody(g,q,quiet){
const order=q.type==='order',ask=q.type==='listen'&&!g.answer?'':q.hint;
return `<div class="askZone${quiet?'':' coming'}"><p class="roundHint">${q.type==='reply'?esc(q.name):esc(order?'Bilde den Satz':ask||'Hör zu')}</p>${roundPhrase(g,q)}<div class="reveal">${roundReveal(g,q)}</div></div>
 <div class="replyZone${quiet?'':' coming'}">${order?roundWords(g,q):roundChoices(g,q)}</div>`
}
function roundStage(g,q){
const key=roundKey(g,q),quiet=g.shown===key;g.shown=key;
const photo=q.type==='reply'?citySample(g.ch):own().name;
return `<section class="lesson night nightPage trailRound ${'is-'+q.type} ${g.answer?g.answer.good?'solved':'missed':''}" data-key="${key}" data-photo="${photo}" style="--warm:${warmth(g.combo)}">${photoShot(photo,'ask')}${roundHead(g,q)}
 <div class="stageBody">${roundBody(g,q,quiet)}</div><div class="footZone">${roundFoot(g,q)}</div></section>`
}
function moveWay(g){
const bar=$('#screen .wayLine'),box=$('#screen .trailRound');if(!bar)return;
bar.style.setProperty('--walked',(walkedNow(g)/g.count).toFixed(4));bar.setAttribute('aria-valuenow',walkedNow(g));
box?.style.setProperty('--warm',warmth(g.combo));
if(g.answer?.good){bar.classList.remove('surge');void bar.offsetWidth;bar.classList.add('surge')}
}
function paintVerdict(){
const g=play,q=g?.queue[0],box=$('#screen .trailRound');
if(!box?.querySelectorAll||!g.answer||box.dataset.key!==roundKey(g,q))return false;
box.classList.add(g.answer.good?'solved':'missed');
box.querySelector('.reveal').innerHTML=roundReveal(g,q);
if(q.type==='listen')box.querySelector('.hearStage').outerHTML=hearingView(q,g.answer);
if(q.type==='order')box.querySelector('.replyZone').innerHTML=roundWords(g,q);
else box.querySelectorAll('.choice').forEach((b,i)=>{
const state=choiceState(g,q,q.a[i]);b.classList.add(state);b.disabled=true;
if(state!=='quiet')b.insertAdjacentHTML('beforeend',decision(state==='right'))
});
const foot=box.querySelector('.footZone');
foot.innerHTML=roundFoot(g,q);
moveWay(g);translatePage();
foot.querySelector('.main')?.focus({preventScroll:true});
if(g.answer.good){
const spot=q.type==='order'?box.querySelector('.sentence'):box.querySelector('.choice.right .decision');
cheer([3,5,8].includes(g.combo)?'combo':'correct',spot);
if([3,5,8].includes(g.combo)){box.classList.remove('gleam');void box.offsetWidth;box.classList.add('gleam')}
}
return true
}
function turnRound(){
const g=play,q=g?.queue[0],box=$('#screen .trailRound');
if(!box?.querySelector||!q||q.type==='speak')return false;
const old=box.querySelector('.stageBody');if(!old)return false;
const temp=document.createElement('div');temp.innerHTML=exercise();
const next=temp.querySelector('.trailRound');
if(!next||next.dataset.photo!==box.dataset.photo)return false;
if(!calm()){
const ghost=old.cloneNode(true);ghost.className='stageBody leaving';ghost.setAttribute('aria-hidden','true');ghost.inert=true;
ghost.querySelectorAll('[data-do]').forEach(b=>b.removeAttribute('data-do'));
ghost.style.top=old.offsetTop+'px';ghost.style.height=old.offsetHeight+'px';box.append(ghost);setTimeout(()=>ghost.remove(),260)
}
old.replaceWith(next.querySelector('.stageBody'));
box.querySelector('.footZone').replaceWith(next.querySelector('.footZone'));
box.querySelector('.roundHead').lastElementChild.replaceWith(next.querySelector('.roundHead').lastElementChild);
box.className=next.className;box.dataset.key=next.dataset.key;moveWay(g);
afterDraw();return true
}
function layWord(i,add){
const g=play,q=g?.queue[0];if(!q||q.type!=='order'||g.answer)return;
if(add&&q.order.includes(i)||!add&&!q.order.includes(i))return;
const box=$('#screen .builder'),spots=new Map();
box?.querySelectorAll('.token').forEach(b=>{if(!b.classList.contains('used'))spots.set(b.textContent+b.dataset.do.split(':')[1],b.getBoundingClientRect())});
q.order=add?[...q.order,i]:q.order.filter(x=>x!==i);cue(add?'tile':'tap');
if(!box){draw();return}
box.outerHTML=roundWords(g,q);
const main=$('.footZone .main');main?.classList.toggle('waiting',q.order.length!==q.a.length);
translatePage();
if(calm())return;
const zoom=$('#phone').getBoundingClientRect().width/402||1;
all('#screen .builder .token:not(.used)').forEach(b=>{
const was=spots.get(b.textContent+b.dataset.do.split(':')[1]);if(!was||!b.animate)return;
const now=b.getBoundingClientRect(),dx=(was.x-now.x)/zoom,dy=(was.y-now.y)/zoom;if(Math.abs(dx)+Math.abs(dy)<1)return;
b.animate([{translate:dx+'px '+dy+'px'},{translate:'0 0'}],{duration:Math.abs(dy)>30?300:200,easing:'cubic-bezier(.2,1.15,.35,1)'})
})
}
function noteAnswer(q,good,known){
const g=play,row=historyFor(today(),true);
row.combo=Math.max(row.combo||0,g.combo);
if(q.failedBefore||!findWord(q.id))return;
if(!known){row.fresh=(row.fresh||0)+1;g.fresh=(g.fresh||0)+1}
else if(good&&(known.due<=today()||known.missed)&&known.date!==today()){row.again=(row.again||0)+1}
(g.words??=new Set()).add(q.id)
}
const figure=(n,unit='',more='')=>`<b class="figure" aria-hidden="true" ${more}>${n}${unit?`<small>${unit}</small>`:''}</b>`;
const heightFigure=m=>metres(m).replace(/\s*m$/,'')+'<small>m</small>';
function endLine(g){
if(!g.passed)return 'Sechs auf Anhieb brauchst du';
const words=g.words?.size||0,parts=[];
if(g.fresh)parts.push(g.fresh===1?'1 neues Wort':g.fresh+' neue Wörter');
else if(words)parts.push(words===1?'1 Wort geübt':words+' Wörter geübt');
else if(g.spoken)parts.push(g.spoken+' gesprochen');
if(g.graded)parts.push(g.first===g.graded?'alles auf Anhieb':g.first+' von '+g.graded+' auf Anhieb');
const line=parts.join(', ')||'Runde geschafft';return line[0].toUpperCase()+line.slice(1)
}
const endWarmth=g=>!g.passed?.12:g.graded?.2+.8*Math.pow(g.first/g.graded,1.6):.7;
const endScene=(warm,low=1040)=>peakShot(peak,201,470,low,'open');
function roundEnd(){
const g=play;
if(!g)return home();
if(g.stage==='next')return endTeaser(g);
const done=g.climbed,up=g.meters,line=endLine(g);
const big=up?figure(heightFigure(done?heightAt(g.after):heightAt(g.before))):g.passed?figure('+'+g.xp,'Punkte'):figure(g.first+' von '+g.graded).replace('figure','figure wordy');
const said=up?`Du bist jetzt auf ${metres(heightAt(g.after))}. `:g.passed?`${g.xp} Punkte. `:`${g.first} von ${g.graded} auf Anhieb. `;
return `<section class="night roundEnd ${done?'settled':''}" style="--warm:${done?endWarmth(g).toFixed(2):.04}">${endScene()}
 ${top('','<span class="filler"></span>',round('endDone','close','Schliessen'))}
 <div class="endHead">${big}<p class="endLine" role="status"><span class="srOnly">${said}</span>${line}</p></div>
 <div class="endActions">${primary('endNext','Weiter')}</div></section>`
}
function endTeaser(){return ''}
function endNews(){return ''}
let endRun=0;
function playEnd(){
const g=play,page=$('.roundEnd');if(!g||g.stage==='next'||g.climbed||!page?.querySelector)return;
const run=++endRun,here=()=>run===endRun&&place==='ende'&&!g.climbed,el=page.querySelector('.figure'),warm=endWarmth(g).toFixed(2);
g.settle=()=>{g.climbed=true;endRun++;if(place==='ende'&&g.stage!=='next')draw()};
if(calm()){g.climbed=true;page.classList.add('settled');page.style.setProperty('--warm',warm);if(g.meters)el.innerHTML=heightFigure(heightAt(g.after));cue(!g.passed?'rest':g.meters?'height':'round');return}
const arrive=()=>{
if(!here())return;page.classList.add('arrived');
if(!g.passed)cue('rest');else if(g.meters)cue('height');else buzz('success');
setTimeout(()=>{if(here())g.climbed=true},700)
};
setTimeout(()=>{if(here())page.style.setProperty('--warm',warm)},450);
if(!g.passed){setTimeout(arrive,700);return}
const from=g.meters?heightAt(g.before):0,to=g.meters?heightAt(g.after):g.xp,range=Math.max(1,to-from),ms=clamp(range*150,900,1700),begin=performance.now()+420;
const beats=clamp(range,4,9);let shown=from,beat=0;
const write=v=>{el.innerHTML=g.meters?heightFigure(v):'+'+v+'<small>Punkte</small>'};write(from);
const frame=now=>{
if(!here()||!el.isConnected)return;
const t=clamp((now-begin)/ms,0,1),k=1-Math.pow(1-t,1.7),v=Math.round(from+(to-from)*k),b=Math.floor(k*beats);
if(v!==shown){shown=v;write(v)}
if(b>beat){beat=b;cue('step',{volume:.5+.5*k,rate:.92+.26*k})}
if(t<1)requestAnimationFrame(frame);else arrive()
};
requestAnimationFrame(frame)
}
function endNext(){}
const reviewedPicks=new Map();
const foilOf=()=>'';
const nearMeaning=new Map();
const neverTogether=['g01 g03','g02 g04','g03 g04','g01 g02','g08 g09','t11 t12','g30 s20','g20 g21','e080 e081','g14 g15','g12 g13','g16 g17','f12 f16','n14 n15'].map(s=>s.split(' '));
let luck=()=>Math.random();
function withLuck(seed,build){
let h=2166136261;for(const x of String(seed))h=Math.imul(h^x.charCodeAt(0),16777619);
const before=luck;
luck=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
try{return build()}finally{luck=before}
}
function deal(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(luck()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const levelReady=()=>true;
const openCard=c=>!!c&&(levelReady(grade(c))||!!book().recall[c.id]);
const homeCards=c=>(c.pack?byPack.get(c.pack):byPack.get('intro-'+c.chapter))?.cards||[c];
const plainMeaning=s=>s.toLowerCase().replace(/\([^)]*\)/g,'').replace(/[.,!?«»:;]/g,'').replace(/^(der|die|das) /,'').replace(/\s+/g,' ').trim();
const plainWord=s=>plainMeaning(s).replace(/^(the|an?|les?|la|une?|des|du|il|lo|gli|i|uno|una|un|el|los|las|os?|as?|uma?|një) (?=.)|^(l|un)['’](?=.)/,'');
const fillers=new Set('der die das den dem des ein eine einen einem einer und oder zu zum zur im in am an auf bei beim mit von vom für ist sind es sich so da de dr d s ds en e es i a uf bi mit vo vom für isch si und oder z zum zur'.split(' '));
const numeral=/^(null|eins?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|hundert|\S*(zehn|zig|ssig))$/;
const cardNotes=new Map();
function cardNote(c){
const key=dialect+c.id;let n=cardNotes.get(key);if(n)return n;
const cut=s=>{const all=plainMeaning(s).split(' '),rest=all.filter(w=>!fillers.has(w));return rest.length?rest:all};
const de=german(c),first=de.split(' ')[0],count=de.split(' ').length;
const kind=/\?$/.test(de)?'question':/[.!]$/.test(de)?'sentence':numeral.test(de)?'number':
/^(der|die|das) /.test(de)?(count>2?'group':'noun'):
count===1?/^[A-ZÄÖÜ]/.test(de)?'noun':/(en|ern|eln)$/.test(de)&&!/^(morgen|oben|unten|hinten|gestern|trocken|allein|zwischen|drinnen|draussen|deinetwegen)$/.test(de)?'verb':'word':
/^(in|im|am|an|auf|aufs|bei|beim|bis|mit|ohne|für|fürs|gegen|nach|vor|von|vom|zu|zum|zur|unter|über|aus|seit|um|per|pro|statt|trotz|hinter|neben|während|innert|innerhalb|ab|entlang|laut|durch|ins)$/.test(first)?'place':
/^(ist|sind|hat|haben|habe|wird|werden|werde|würde|würden|kann|können|könnten|könnte|muss|müssen|müssten|soll|sollte|darf|gibt|geht|geben|bleibt|bleiben|passt|liegt|liegen|steht|stehen|kommt|läuft|gilt|zeigt|hält|fehlt|fehlen|war|waren|wäre|wären|möchte|brauche|bekomme|finde|finden|nehme|nehmen|schicke|klemmt|quietscht|pfeift|tropft)$/.test(first)?'tail':
/(en|ern|eln)$/.test(de)?'verb':'group';
const own=c[dialect].toLowerCase().replace(/[.,!?«»:;]/g,'').trim();
n={kind,de:cut(de),own:cut(c[dialect]),term:own,near:nearMeaning.get(plainMeaning(de))||[],seen:plainWord(c.de),size:c[dialect].length};
cardNotes.set(key,n);return n
}
function sameWord(a,b){return a===b||a.length>5&&b.length>5&&a.slice(0,6)===b.slice(0,6)}
function covers(a,b){return a.every(x=>b.some(y=>sameWord(x,y)))}
function clash(a,b){
if(a.id===b.id)return true;
if(exclusions.some(p=>p.includes(a.id)&&p.includes(b.id))||neverTogether.some(p=>p.includes(a.id)&&p.includes(b.id)))return true;
const x=cardNote(a),y=cardNote(b);
if(x.term===y.term||german(a)===german(b)||x.seen===y.seen)return true;
if(x.kind==='number'&&y.kind==='number')return false;
if(x.near.some(n=>y.near.includes(n)))return true;
if(covers(x.de,y.de)||covers(y.de,x.de)||covers(x.own,y.own)||covers(y.own,x.own))return true;
const both=x.de.filter(w=>y.de.some(v=>sameWord(w,v))).length;
return both/(x.de.length+y.de.length-both)>=.5
}
const kindShelves=new Map();
function kindShelf(level,kind){
const key=dialect+level;let m=kindShelves.get(key);
if(!m){m={};for(const c of bank)if(grade(c)===level)(m[c.pack?cardNote(c).kind:'core']??=[]).push(c);kindShelves.set(key,m)}
return m[kind]||[]
}
function foils(card,n=2){
const me=cardNote(card),level=grade(card),home=homeCards(card),shelf=kindShelf(level,card.pack?me.kind:'core');
const far=[];for(let i=0;i<34&&shelf.length;i++)far.push(shelf[Math.floor(luck()*shelf.length)]);
const learned=book().recall,article=german(card).split(' ')[0];
const pool=[...new Set([...home,...far])].filter(c=>c.id!==card.id&&(home.includes(c)||openCard(c)));
const score=new Map(pool.map(c=>{
const it=cardNote(c);
return [c,(home.includes(c)?6:0)+(it.kind===me.kind?10:0)+(learned[c.id]?2:0)+(me.kind==='noun'&&german(c).startsWith(article)?1.5:0)
+4*Math.min(it.size,me.size)/Math.max(it.size,me.size)+luck()*4]
}));
const list=[];
for(const c of pool.sort((a,b)=>score.get(b)-score.get(a))){
if(clash(card,c)||list.some(x=>clash(x,c)))continue;
list.push(c);if(list.length===n)return list
}
for(const c of deal(bank.filter(c=>grade(c)===level&&openCard(c)))){
if(clash(card,c)||list.some(x=>clash(x,c)))continue;
list.push(c);if(list.length===n)break
}
return list
}
const letters=/^[\p{L}\p{M}’']$/u;
const dialectArticle=/^(de|dr|d|s|ds|der|die|das|en|es|e)\s+(?=\S)/i;
function bareTerm(c){return /^(der|die|das) /.test(german(c))?c[dialect].replace(dialectArticle,''):c[dialect]}
const upFirst=s=>s.charAt(0).toUpperCase()+s.slice(1);
const lowArticle=s=>s.replace(/^(De|Dr|D|S|Ds|En|Es|E|Ich|I)(?= )/,x=>x.toLowerCase());
function findTerm(line,term){
const low=line.toLowerCase(),want=term.toLowerCase();let at=-1,hits=0;
for(let i=low.indexOf(want);i>=0;i=low.indexOf(want,i+1)){
if(letters.test(low[i-1]||' ')||letters.test(low[i+want.length]||' '))continue;
hits++;if(at<0)at=i
}
return hits===1?at:-1
}
function gapTask(c){
const line=c.example?.[dialect];if(!line||line.length>92)return null;
let term=c[dialect].replace(/[.!?]$/,''),bare=false,at=findTerm(line,term);
if(at<0&&bareTerm(c)!==c[dialect]){term=bareTerm(c);bare=true;at=findTerm(line,term)}
if(at<0||term.length>34||term.split(' ').length>6)return null;
const before=line.slice(0,at),after=line.slice(at+term.length),yes=line.slice(at,at+term.length);
if((before+after).split(/\s+/).filter(w=>/\p{L}/u.test(w)).length<2)return null;
const opening=!before.trim();
const shape=x=>{const t=(bare?bareTerm(x):x[dialect]).replace(/[.!?]$/,'');return opening?upFirst(t):lowArticle(t)};
const others=foils(c).map(shape);
if(others.length<2||new Set([yes.toLowerCase(),...others.map(x=>x.toLowerCase())]).size<3)return null;
return {type:'gap',id:c.id,title:line,before,after,hint:'Was fehlt?',help:c.example.de||'',sought:c.example.de?'':c.de,yes,a:deal([yes,...others])}
}
const alike=c=>bareTerm(c).toLowerCase()===plainWord(c.de);
function pairsTask(cards,least=4){
const set=[];for(const c of cards)if(!set.some(x=>clash(x,c)))set.push(c);
if(set.length<least)return null;
const use=set.slice(0,5),left=deal(use);let right=deal(use);
for(let i=0;i<8&&right.some((c,j)=>c===left[j])&&right.filter((c,j)=>c===left[j]).length>1;i++)right=deal(use);
return {type:'pairs',ids:use.map(c=>c.id),left:left.map(c=>c.id),right:right.map(c=>c.id),title:'Was gehört zusammen?',hint:'Tippe auf zwei, die zusammengehören.',yes:'Alle Paare',a:['Alle Paare']}
}
function writeTask(c){
if(!book().recall[c.id]||alike(c))return null;
const word=bareTerm(c),prefix=c[dialect].slice(0,c[dialect].length-word.length).trim();
if(!/^\p{L}{3,12}$/u.test(word))return null;
return {type:'write',id:c.id,title:c.de,hint:'Schreib es auf '+longName()+'.',yes:word,prefix,a:[word],draft:'',tiles:null}
}
function readTask(c,pack){
if(!c.example?.de)return null;
const others=[];for(const x of deal((pack||byPack.get(c.pack)).cards.filter((x,i)=>i%2===0&&x.example[dialect]!==c.example[dialect])))if(others.length<2&&![c,...others].some(o=>plainWord(o.example.de)===plainWord(x.example.de)))others.push(x);
return {type:'quiz',skill:'read',id:c.id,title:c.example[dialect],hint:'Was ist gemeint?',yes:c.example.de,a:deal([c.example.de,...others.map(x=>x.example.de)])}
}
function orderTask(c){
if(!c)return null;
const line=c.pack?c.example[dialect]:c[dialect],tokens=line.split(' ');
let a=deal(tokens);if(a.join(' ')===line)a.push(a.shift());
return {type:'order',id:c.id,title:c.pack?c.example.de:c.de,hint:'Bilde den Satz auf '+longName()+'.',yes:line,a,order:[]}
}
function retryTask(q){
const c=findWord(q.id);let next=null;
if(c&&q.type==='write')next={...q,tiles:letterTiles(q.yes),draft:'',answerText:''};
else if(c&&q.type==='order')next=q.title===c.de?choice(c,false):readTask(c);
else if(c&&(q.type==='gap'||q.skill==='read'))next=choice(c,q.type==='gap');
else if(c&&q.type==='truth')next=choice(c,true);
else if(c&&q.type==='listen')next=choice(c,!!q.sound);
else if(c&&q.type==='quiz'&&!q.clip&&q.rev!==undefined)next=q.rev?gapTask(c)||choice(c,false):choice(c,true);
if(!next){q.a=shuffle(q.a);q.order=[];return q}
return Object.assign(next,{failed:true,failedBefore:true,again:true})
}
function letterTiles(word){
const own=[...word.toLowerCase()],more=[...'aeinrstlchgu'].filter(x=>!own.includes(x));
return deal([...own,...deal(more).slice(0,own.length<6?2:1)]).map((x,i)=>({x,i}))
}
const cardIds=q=>q?.ids||(q?.id&&findWord(q.id)?[q.id]:q?.card?[q.card]:[]);
function boardOf(q){return q.board??={pick:null,done:[],bad:[]}}
function tapPair(side,i){
const g=play,q=g?.queue[0];if(q?.type!=='pairs'||g.answer)return;
const b=boardOf(q),id=q[side==='l'?'left':'right'][i];if(!id||b.done.includes(id))return;
if(!b.pick||b.pick.side===side){b.pick=b.pick?.id===id?null:{side,id};cue('tap');paintPairs();return}
const own=side==='l'?id:b.pick.id,fits=b.pick.id===id,other=b.pick;b.pick=null;
if(!fits){
if(!b.bad.includes(own))b.bad.push(own);
q.failed=true;g.combo=0;cue('retry');paintPairs([[side,id],[other.side,other.id]]);return
}
b.done.push(id);
if(b.done.length<q.ids.length){cue('correct',{step:b.done.length});paintPairs();return}
weaveBack(g,q);checkAnswer(q.yes);drillPaint()
}
function trackPairs(q){
if(q.failedBefore)return;
const row=historyFor(today(),true),b=book(),bad=q.board?.bad||[],last=q.board?.done.at(-1);
for(const id of q.ids){
const before=b.recall[id],known=before&&{...before,missed:b.misses.includes(id)},good=!bad.includes(id);
if(!row.seen.includes(id))row.seen.push(id);
noteAnswer({id},good,known);
if(!good){if(!b.misses.includes(id))b.misses.push(id);remember({id},false)}
else if(id!==last||!known){b.misses=b.misses.filter(x=>x!==id);remember({id},true)}
}
q.failedBefore=true;row.attempts++;row.hits+=Number(!bad.length);row.kinds.pairs=(row.kinds.pairs||0)+1
}
function weaveBack(g,q){
for(const id of q.board.bad){
const c=findWord(id),list=g.queue;
if(!c||list.slice(1).some(x=>x.type!=='pairs'&&cardIds(x).includes(id)))continue;
const at=list.findIndex((x,i)=>i>1&&['quiz','truth','gap'].includes(x.type)&&q.ids.includes(x.id)&&!q.board.bad.includes(x.id)&&![i-1,i+1].some(j=>cardIds(list[j]).includes(id)));
if(at>0)list[at]=choice(c,true)
}
}
const writeFold=s=>norm(s).replace(/ck/g,'k').replace(/tz/g,'z').replace(/dt|th/g,'t').replace(/ph|v/g,'f').replace(/y/g,'i').replace(/ei/g,'ai').replace(/ie/g,'i').replace(/(.)\1+/g,'$1');
function stepsApart(a,b){
let row=[...Array(b.length+1).keys()];
for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(row[j]+1,next[j-1]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next}
return row[b.length]
}
function judgeWriting(q,typed){
const low=s=>s.trim().toLowerCase(),t=low(typed),want=low(q.yes);
if(t===want||t===low((q.prefix?q.prefix+' ':'')+q.yes))return 'exact';
const a=writeFold(typed),b=writeFold(q.yes);
if(a!==b&&writeFold(plainMeaning(q.title))===a)return 'german';
if(a===b)return 'close';
if(bank.some(c=>c.id!==q.id&&writeFold(bareTerm(c))===a))return 'no';
return b.length>=5&&stepsApart(a,b)<=(b.length>=9?2:1)?'close':'no'
}
const keyRows=['qwertzuiop','asdfghjkl','yxcvbnm','äöü'];
const draftOf=q=>q.tiles?(q.picked||[]).map(i=>q.tiles[i].x).join(''):q.draft||'';
function typeLetter(x){
const g=play,q=g?.queue[0];if(q?.type!=='write'||g.answer||q.tiles)return;
if(x==='back')q.draft=(q.draft||'').slice(0,-1);else if((q.draft||'').length<16)q.draft=(q.draft||'')+x;
cue('tap');paintWriting()
}
function takeTile(i){
const g=play,q=g?.queue[0];if(q?.type!=='write'||g.answer||!q.tiles)return;
q.picked??=[];
if(i<0)q.picked.pop();else if(q.tiles[i]&&!q.picked.includes(i)&&q.picked.length<16)q.picked.push(i);else return;
cue('tile');paintWriting()
}
function submitWriting(){
const g=play,q=g?.queue[0];if(q?.type!=='write'||g.answer)return;
const typed=draftOf(q);if(!typed){cue('tap');return}
const how=judgeWriting(q,typed);
if(how==='german'){note('Das ist Hochdeutsch. Gesucht ist der Dialekt.');return}
q.typed=typed;q.near=how==='close';checkAnswer(how==='no'?typed:q.yes);drillPaint()
}
const drillTypes=new Set(['gap','truth','pairs','write']);
function drillAsk(g,q){
const a=g.answer,right=t=>dialectWord(t,'b');
if(q.type==='gap'){
const word=a?q.yes:'';
const mate=a&&!a.good?bank.find(c=>[c[dialect],bareTerm(c)].some(x=>x.toLowerCase().replace(/[.!?]$/,'')===a.value.toLowerCase())):null;
return `<p class="roundHint">${esc(q.hint)}</p><h1 ${gsw} class="gapLine" style="font-size:${phraseFit(q.title,{max:46,height:190})}px">${esc(holdSmall(q.before))}<span class="slot${a?a.good?' full':' full off':''}"${a?'':' role="img" aria-label="Lücke"'}>${a?esc(word):''}</span>${esc(q.after)}</h1>
  <p class="gapHelp">${esc(q.help||q.sought)}</p><div class="reveal">${mate&&!alike(mate)?`<div class="mixup"><small>Deine Antwort</small><p>${dialectWord(a.value)}<i>${esc(mate.de)}</i></p></div>`:''}</div>`
}
if(q.type==='truth')return `<p class="roundHint">${esc(q.hint)}</p><h1 ${gsw} style="font-size:${phraseFit(q.title,{max:62,height:170})}px">${esc(holdSmall(q.title))}</h1>
  <p class="truthClaim${a&&q.claim!==q.meaning?' struck':''}">${esc(q.claim)}</p><div class="reveal">${a&&q.claim!==q.meaning?`<b>${esc(q.meaning)}</b>`:''}</div>`;
if(q.type==='pairs')return `<h1 class="pairsTitle">${esc(q.title)}</h1><div class="reveal"></div>`;
const typed=draftOf(q),cells=Math.max(q.yes.length,typed.length),shown=a?[...q.yes]:[...typed];
return `<p class="roundHint">${esc(q.hint)}</p><h1 style="font-size:${phraseFit(q.title,{max:48,height:104})}px">${esc(holdSmall(q.title))}</h1>
 <div class="writeLine${a?a.good?' fits':' off':''}" ${gsw} role="img" aria-label="${esc(shown.join('')||'Noch leer')}" style="--cell:${Math.min(34,Math.floor((350-(q.prefix?q.prefix.length*13+12:0))/(a?q.yes.length:cells))-5)}px">${q.prefix?`<span class="prefix">${esc(q.prefix)}</span>`:''}${Array.from({length:a?q.yes.length:cells},(_,i)=>`<i class="${shown[i]?'has':''}">${esc(!a&&i===0&&/\p{Lu}/u.test(q.yes)?(shown[i]||'').toUpperCase():shown[i]||'')}</i>`).join('')}</div>
 <div class="reveal">${a?a.good?q.near?'<small>So schreiben wir es im Kurs</small>':'':`<div class="mixup"><small>Deine Antwort</small><p>${dialectWord(q.typed||a.value)}</p></div>`:''}</div>`
}
function drillReply(g,q){
const a=g.answer,off=a?' disabled':'';
if(q.type==='pairs'){
const b=q.board||{done:[],bad:[]},tile=(side,id,i)=>{
const c=findWord(id),text=side==='l'?c[dialect]:c.de,done=b.done.includes(id),on=b.pick?.side===side&&b.pick.id===id;
return `<button data-do="pair:${side}:${i}" data-pair="${side+id}" class="pairTile${text.length>24?' long':text.length>14?' mid':''}${done?' done':''}${on?' on':''}" aria-pressed="${on}" ${done||a?'disabled':''} ${side==='l'?gsw:''}>${esc(text)}</button>`};
return `<div class="pairBoard" style="--rows:${q.left.length}">${q.left.map((id,i)=>tile('l',id,i)+tile('r',q.right[i],i)).join('')}</div>`
}
if(q.type==='write'){
if(q.tiles)return `<div class="letterPile${a?' off':''}">${q.tiles.map(({x},i)=>`<button data-do="takeTile:${i}" class="letter${q.picked?.includes(i)?' used':''}" ${a||q.picked?.includes(i)?'disabled':''} ${gsw}>${esc(x)}</button>`).join('')}<button data-do="takeTile:-1" class="letter wipe" aria-label="Löschen"${off}>${backKey}</button></div>`;
return `<div class="keys${a?' off':''}">${a?'':btn('writeTiles','Aus Buchstaben bauen','quietLink')}${keyRows.map((r,n)=>`<div class="keyRow">${[...r].map(x=>`<button data-do="typeKey:${x}" class="key"${off}><span>${x}</span></button>`).join('')}${n===2?`<button data-do="typeKey:back" class="key wide" aria-label="Löschen"${off}><span>${backKey}</span></button>`:''}</div>`).join('')}</div>`
}
const list=q.type==='truth'?['Stimmt nicht','Stimmt']:q.a,says=q.type==='gap',long=Math.max(...list.map(x=>x.length));
return `<div class="choiceList ${q.type==='truth'?'twoWay':long>30?'dense':''}">${list.map(x=>{
const state=choiceState(g,q,x);
return `<button data-do="choose:${q.a.indexOf(x)}" class="choice ${state}"${off}><span ${says?gsw:''}>${esc(x)}</span>${state==='right'||state==='wrong'?decision(state==='right'):''}</button>`}).join('')}</div>`
}
const backKey='<svg aria-hidden="true" viewBox="0 0 28 22" width="26" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h15v16H9L2 11zM13 8l6 6M19 8l-6 6"/></svg>';
function drillFoot(g,q){
if(g.answer||q.type!=='write')return roundFoot(g,q);
return `<div class="footWords" role="status"></div><button data-do="writeCheck" class="main ${draftOf(q)?'':'waiting'}">Prüfen</button>`
}
function drillView(g,q,head){
if(!drillTypes.has(q.type))return null;
const key=roundKey(g,q),quiet=g.shown===key?'':' coming';g.shown=key;
return `<section class="lesson night nightPage trailRound is-${q.type}${g.answer?g.answer.good?' solved':' missed':''}" data-key="${key}" data-photo="${own().name}" style="--warm:${warmth(g.combo)}">${photoShot(own().name,'ask')}${head}
 <div class="stageBody"><div class="askZone${quiet}">${drillAsk(g,q)}</div><div class="replyZone${quiet}">${drillReply(g,q)}</div></div><div class="footZone">${drillFoot(g,q)}</div></section>`
}
function drillPaint(){
const g=play,q=g?.queue[0],box=$('#screen .trailRound');if(!g?.answer||!drillTypes.has(q?.type)||!box?.querySelector)return;
box.querySelector('.askZone').innerHTML=drillAsk(g,q);
if(q.type==='pairs')paintPairs();else if(q.type==='write')box.querySelector('.replyZone').innerHTML=drillReply(g,q);
translatePage()
}
function paintPairs(shake=[]){
const q=play?.queue[0],box=$('#screen .pairBoard');if(!box?.querySelectorAll||q?.type!=='pairs')return;
const b=boardOf(q);
box.querySelectorAll('.pairTile').forEach(t=>{
const side=t.dataset.pair[0],id=t.dataset.pair.slice(1),done=b.done.includes(id),on=b.pick?.side===side&&b.pick.id===id;
t.classList.toggle('done',done);t.classList.toggle('on',on);t.setAttribute('aria-pressed',on);t.disabled=done||!!play.answer;
if(shake.some(([s,x])=>s===side&&x===id)){t.classList.remove('no');void t.offsetWidth;t.classList.add('no')}
})
}
function paintWriting(){
const g=play,q=g?.queue[0],box=$('#screen .is-write');if(!box?.querySelector){return}
const temp=document.createElement('div');temp.innerHTML=drillAsk(g,q);
box.querySelector('.writeLine').replaceWith(temp.querySelector('.writeLine'));
box.querySelector('.footZone .main')?.classList.toggle('waiting',!draftOf(q));
if(q.tiles)box.querySelectorAll('.letter:not(.wipe)').forEach((t,i)=>{const used=!!q.picked?.includes(i);t.classList.toggle('used',used);t.disabled=used})
}
const tongue='de';
const inTongue=t=>t;
function translatePage(){}
const german=c=>c.de;
const drueber=globalThis.parent!==globalThis;
const sag=typ=>{if(drueber)parent.postMessage({probe:typ},location.origin)};
const runden=[
{titel:'Grüezi mitenand',karten:['g02','g12','g09'],baue:()=>[listenTask(findWord('g02')),choice(findWord('g12'),true),pairsTask(byPack.get('intro-0').cards),writeTask(findWord('g09')),dialogueTurn(byPack.get('intro-0'),0)]},
{titel:'Unter Freunden',karten:['g03','g20','f08'],baue:()=>[choice(findWord('g20'),true),listenTask(findWord('g05')),writeTask(findWord('f08')),orderTask(findWord('f16')),dialogueTurn(byPack.get('intro-1'),0)]}
];
let laufend=0;
function karten(){
const r=runden[laufend%runden.length];
flash={ids:[...r.karten],ratings:[],rev:false,source:r.titel,lang:dialect,face:0,more:[]};
place='lernkarten';draw()
}
const flashStill=()=>`<section class="night nightPage flashRoom">${photoShot(own().name,'ask')}</section>`;
function uebung(){
const r=runden[laufend%runden.length];
for(const id of r.karten)book().recall[id]??={stage:0,due:today(),date:today()-1,first:true};
const fragen=withLuck('website'+laufend,r.baue).filter(Boolean);
for(const q of fragen)if(q.type==='write'){q.tiles=withLuck('kacheln'+laufend,()=>letterTiles(q.yes));q.picked=[]}
launch(r.titel,fragen,currentIndex(),laufend%runden.length)
}
const schluss=()=>`<div class="weiter"><h2>Weiter geht’s in der App.</h2>${D.store?`<a class="main" href="${esc(D.store)}" target="_top">Im App Store laden</a>`:'<p>Bald im App Store.</p>'}</div>${btn('nochmal','Noch eine Runde','quietLink')}`;
let gehoert=null;
function mass(){
const w=innerWidth,h=innerHeight,z=Math.min(w/402,h/620),box=$('#case');if(!w||!h)return;
box.classList.toggle('short',h/z<828);box.style.height=h/z+'px';box.style.left=Math.max(0,(w-402*z)/2)+'px';
box.style.setProperty('--zoom',z);box.style.setProperty('--top',(h/z<828?28:55)+'px');box.style.setProperty('--bottom',(h/z<828?12:26)+'px')
}
boot();
})();
