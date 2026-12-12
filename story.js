
const steps=[
['The North Star','A goal or a direction?','Do you know the role you want, or do you know how you want your working life to feel? Start with what’s clear.'],
['Me, In My Own Way','What might you be protecting?','Think of a conversation you keep postponing. What does avoiding it protect you from, and what does it cost you?'],
['The Grit Scale','What’s worth the effort?','Consider what you’re willing to keep working towards when progress is slow.'],
['The Hats I Wear','Which role takes most of you?','Look at the roles you carry at work and at home. Which one quietly takes over? Which deserves more time?'],
['The Stories I Carry','Which story have you outgrown?','“I’m always the reliable one.” What decisions would you make if you could put that expectation down?'],
['The Body Knows','What do you notice in your body?','Picture saying yes to the opportunity. Notice your breath and shoulders. What changes when you imagine saying no?'],
['Fire and Fences','What fuels you?','Name the work that gives you energy and the boundary you’re unwilling to cross to do it.'],
['Connecting the Dots','What keeps coming up?','Look back at the patterns in your choices, values and reactions. How do they fit together?'],
['Who Are You?','Who are you becoming?','Compare the person you want to become with the choices you made this week. Where do they line up?'],
['Action & Way Forward','What will you do next?','What can you accept about what you’ve found? What still feels unresolved? Choose one action and decide when you’ll take it.']
],$=s=>document.querySelector(s),panels=[...document.querySelectorAll('section')],canvas=$('canvas'),ctx=canvas.getContext('2d'),mobile=matchMedia('(max-width:699px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const counts=[144,126,162,97,47,63,63,54,63,63,63,63,54,54,121,201];
let at=0,selected=-1,requestedFrame=0,current=null;
const form=$('form'),contact=$('#contact'),links=[...document.querySelectorAll('nav button')];
const clips=new Map(),poster=new Image(),small=mobile.matches||navigator.connection?.saveData;
poster.onload=()=>{if(!current)paint(poster)};poster.src='office.webp';
function paint(source,opacity=1){
const w=canvas.width,h=canvas.height,r=Math.max(w/1280,h/720);
ctx.imageSmoothingQuality="high";ctx.globalAlpha=opacity;ctx.drawImage(source,(w-1280*r)/2,(h-720*r)/2,1280*r,720*r);ctx.globalAlpha=1
}
function clip(i){
if(clips.has(i))return clips.get(i);
const v=document.createElement('video');clips.set(i,v);
v.muted=true;v.playsInline=true;v.preload='auto';
v.onloadeddata=v.onseeked=()=>{if(i===selected)render()};
v.src='scene'+i+'.mp4';return v
}
function render(){
if(selected<0)return;
if(!selected&&!requestedFrame){current=null;if(poster.naturalWidth)paint(poster);return}
const v=clip(selected);
if(v.readyState<2||v.seeking)return;
const time=(requestedFrame+.25)/30;
if(Math.abs(time-v.currentTime)>.012){
if(current===v||v.currentTime>0||requestedFrame<6)paint(v);
v.currentTime=time;return
}
current=v;paint(v)
}
function seek(i,k){
if(selected!==i){
selected=i;
for(const [id,v] of clips)if(Math.abs(id-i)>1){v.onerror=v.onloadeddata=v.onseeked=null;v.removeAttribute('src');v.load();clips.delete(id)}
}
requestedFrame=k;render();
if(!reduce.matches&&!navigator.connection?.saveData&&k>counts[i]*.28&&i<15&&!clips.has(i+1))clip(i+1)
}

function prime(){if(selected===0&&!reduce.matches&&!navigator.connection?.saveData)clip(0)}
for(const key of ['wheel','touchstart','keydown'])addEventListener(key,prime,{once:true,passive:true});

function resize(){const d=Math.min(devicePixelRatio,Math.max(1,Math.min(1920/canvas.clientWidth,1080/canvas.clientHeight)));canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;render()}
const cards=steps.map(([name],i)=>{let b=document.createElement('button');b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b>'+name;b.onclick=()=>go(i+6);$('#list').append(b);return b});
function stack(k){$('#journeyBox').style.setProperty('--step',(k+1)/10);
cards.forEach((b,i)=>{let d=k-i,show=d>=0&&d<(mobile.matches?1:3);b.classList.toggle('sel',d===0);b.inert=!show;b.setAttribute('aria-current',d===0?'step':'false');b.style.opacity=show?1-d*.13:0;b.style.transform='translateY('+(-d*75)+'px)'})}
const stops=[0,1.65,3,4.25,5.25,6.25,7.3];for(let i=0;i<9;i++)stops.push(stops.at(-1)+.68);stops.push(stops.at(-1)+1.55);
document.body.style.height=(1+stops.at(-1))*100+'svh';
const max=()=>document.documentElement.scrollHeight-innerHeight;
const groups=panels.map(p=>[p.querySelector('article'),...p.querySelectorAll('aside>*,.questions div')].filter(Boolean));
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
let pos=0,target=0,raf=0,active=-1,requested;
function go(n){closeForm();scrollTo({top:max()*stops[n]/stops.at(-1),behavior:'instant'});sync(true)}
const modal=$('#modal'),home=$('#hero');
function closeForm(){if(modal.open)modal.close()}
modal.onclose=()=>{home.append(form);form.style.opacity=at===0?home.querySelector('article').style.opacity:0};
$('#dismiss').onclick=closeForm;
modal.onclick=e=>{if(e.target===modal)closeForm()};
function reveal(el,a){el.style.opacity=a;el.style.translate='0 '+(1-a)*22+'px';el.inert=a<.08}
function draw(){
document.documentElement.style.setProperty('--read',pos/stops.at(-1));

let i=0;while(i<15&&pos>=stops[i+1])i++;
let t=Math.min(1,(pos-stops[i])/(stops[i+1]-stops[i])),walk=i>=6&&i<15;
let n=i+(t>=.38?1:0),p=n<6?n:n<16?6:7;
if(active!==n){
active=at=n;document.body.dataset.scene=n;

panels.forEach((el,k)=>{el.classList.toggle('on',p===k);el.inert=p!==k});
links.forEach((b,k)=>b.setAttribute('aria-current',String(k===0?n>=1&&n<6:k===1?n>=6&&n<16:n===16)));
if(p===6){let k=n-6;stack(k);$('#counter').textContent='10-step framework / '+String(k+1).padStart(2,'0')+' of 10';$('#question').textContent=steps[k][1];$('#detail').textContent=steps[k][2]}

}
let entering=n!==i,out=1-ease((t-.08)/.29);
let list=groups[p];list.forEach((el,j)=>{
let a=entering?ease((t-.385-j*.43/(list.length-1))/.17):out;
if(walk&&j===0)a=1;
reveal(el,a)});
panels[p].style.translate='0 '+(entering?0:-36*(1-out)*(walk?0:1))+'px';
if(!modal.open){form.style.opacity=n===0?out:0;form.inert=n===0&&out<.08}

let f=reduce.matches?(t>.38?1:0):ease(t/.9);
seek(i,Math.round((counts[i]-1)*f))
}
function tick(){raf=0;pos=reduce.matches?target:pos+.24*(target-pos);if(Math.abs(target-pos)<.0004)pos=target;else raf=requestAnimationFrame(tick);draw()}
function sync(jump=false){target=Math.max(0,Math.min(1,scrollY/max()))*stops.at(-1);if(jump===true||reduce.matches)pos=target;if(!raf)tick()}
onscroll=()=>sync();onresize=()=>{resize();active=-1;sync(true)};
links.forEach((b,i)=>b.onclick=()=>go([1,6,16][i]));$('.logo').onclick=()=>go(0);
contact.onclick=()=>{
toggleMenu(false);
if(!mobile.matches&&pos<.08){$('input').focus({preventScroll:true});return}
form.inert=false;form.style.opacity=1;modal.append(form);modal.showModal();$('input').focus({preventScroll:true})
};
$('#talk').onclick=()=>contact.click();onkeydown=e=>{if(e.key==='Escape')closeForm()};
resize();sync(true)

const menu=$('#menu'),nav=$('#links');
function toggleMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')}
menu.onclick=e=>{closeForm();toggleMenu(!nav.classList.contains('open'));if(!e.detail&&nav.classList.contains('open'))links[0].focus({preventScroll:true})};
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))toggleMenu(false)});
window.addEventListener('scroll',()=>{if(nav.classList.contains('open'))toggleMenu(false)});
window.addEventListener('resize',()=>{toggleMenu(false);if(!mobile.matches&&modal.open&&pos===0)closeForm()});
