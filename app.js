
const svg=b=>`<svg viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`;
const HB=svg('<rect x="14" y="4" width="36" height="34" rx="16" fill="#8a6bbf"/><path d="M23 12v18M32 10v22M41 12v18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="27" y="36" width="10" height="26" rx="5" fill="#8a6bbf"/>');
const TB=svg('<rect x="4" y="34" width="56" height="10" rx="5" fill="#2f86c9"/><path d="M36 34V20M42 34V20M48 34V20M54 34V20" stroke="#8fd0f5" stroke-width="4" stroke-linecap="round"/><path d="M34 17q6-9 12-2t12-1" fill="none" stroke="#3fbf9f" stroke-width="6" stroke-linecap="round"/>');
const FW=svg('<circle cx="32" cy="34" r="24" fill="#f2c29b"/><path d="M19 30q5 5 10 0M35 30q5 5 10 0M24 45q8 7 16 0" fill="none" stroke="#5a3b2a" stroke-width="3" stroke-linecap="round"/><g fill="#48a9e6"><circle cx="8" cy="14" r="6"/><circle cx="55" cy="12" r="7"/><circle cx="56" cy="52" r="5"/><circle cx="9" cy="50" r="4"/></g>');
const R=(n,c,i,thing,s)=>({n,c,i,thing,s:s.split('|')});
const P=s=>s.map(x=>{const i=x.indexOf(' ');return[x.slice(0,i),x.slice(i+1)]});
const day=[
R('Brush teeth','#4a9fd0',TB,[TB,'Toothbrush'],''),
R('Wash face','#c09a20',FW,['🧼','Soap'],''),
R('Bath time','#2f9dc0','🛁',['🛁','Bathtub'],''),
R('Brush hair','#8a6bbf',HB,[HB,'Hairbrush'],''),
R('Get dressed','#d0607a','👕',['👕','Shirt'],''),
R('Wear socks','#e08a3c','🧦',['🧦','Socks'],''),
R('Wash hands','#2f9d8a','👐',['🚰','Tap'],''),
R('Eat breakfast','#d9902f','🍳',['🥛','Milk'],''),
R('Eat lunch','#5a9a45','🍛',['🥄','Spoon'],''),
R('Eat dinner','#6a70b8','🍲',['🍽️','Plate'],'')];
const steps={
'Brush teeth':[[TB,'Take your brush'],['🧴','Add toothpaste'],['😁','Brush your teeth'],['🚰','Rinse']],
'Wash face':P(['💧 Wet your face','🧼 Use soap','💦 Rinse','🧖 Dry']),
'Bath time':P(['👕 Take off clothes','🚿 Get wet','🧼 Use soap','💦 Rinse','🧖 Dry']),
'Brush hair':[[HB,'Take the brush'],['💇','Brush your hair'],['🗄️','Put it away']],
'Get dressed':P(['🩲 Underwear','👕 Shirt','👖 Pants','🧦 Socks','👟 Shoes']),
'Wear socks':P(['🪑 Sit down','🦶 Toes in','🧦 Pull up']),
'Wash hands':P(['💧 Wet hands','🧼 Use soap','💦 Rinse','🧻 Dry']),
'Eat breakfast':P(['👐 Wash hands','🪑 Sit down','🍳 Eat egg','🥛 Drink milk']),
'Eat lunch':P(['👐 Wash hands','🪑 Sit down','🍛 Eat food','💧 Drink water']),
'Eat dinner':P(['👐 Wash hands','🪑 Sit down','🍲 Eat food','🍽️ Put plate away'])};
day.forEach(a=>a.s=steps[a.n]);
const dot=h=>`<span class="dot" style="background:${h}"></span>`;
const shp=p=>svg(`<g fill="#4a7fd0">${p}</g>`);
const L=(n,c,i,items)=>({n,c,i,items,learn:true});
const learn=[
L('Colours','#d0607a','🎨',[['#e53935','Red'],['#1e66d0','Blue'],['#fdd835','Yellow'],['#2e9e47','Green'],['#f57c00','Orange'],['#8e44ad','Purple'],['#f06ca8','Pink'],['#795548','Brown']].map(([h,n])=>[dot(h),n])),
L('Shapes','#4a7fd0','🔺',[['<circle cx="32" cy="32" r="28"/>','Circle'],['<path d="M6 6h52v52H6z"/>','Square'],['<path d="M32 5l29 54H3z"/>','Triangle'],['<path d="M2 16h60v32H2z"/>','Rectangle'],['<path d="M32 3l8 20 22 2-17 14 5 22-18-12-18 12 5-22L2 25l22-2z"/>','Star'],['<path d="M32 58C-14 28 14-6 32 17 50-6 78 28 32 58z"/>','Heart']].map(([p,n])=>[shp(p),n])),
L('Counting','#5a9a45','🔢',['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'].map((w,i)=>[`<div class="num">${i+1}<small>${'🍎'.repeat(i+1)}</small></div>`,w])),
L('ABC','#8a6bbf','🔤','Apple🍎,Ball⚽,Cat🐱,Dog🐶,Egg🥚,Fish🐟,Grapes🍇,Hat🎩,Ice cream🍦,Juice🧃,Kite🪁,Lion🦁,Moon🌙,Nose👃,Orange🍊,Pen🖊️,Queen👸,Rabbit🐰,Sun☀️,Tree🌳,Umbrella☂️,Van🚐,Watch⌚,X-ray🩻,Yo-yo🪀,Zebra🦓'.split(',').map(x=>{const w=x.match(/^[A-Za-z -]+/)[0];return[`<div class="num">${w[0]}${w[0].toLowerCase()}<small>${x.slice(w.length)}</small></div>`,`${w[0]} for ${w}`]}))];
const all=[...day,...learn],app=document.getElementById('app');
let stars={},sound=true,cur,run=0;
try{stars=JSON.parse(localStorage.getItem('stars'))||{};sound=localStorage.getItem('sound')!=='off'}catch(e){}
let preferences={text:'normal',contrast:'standard',calm:false};
try{preferences={...preferences,...JSON.parse(localStorage.getItem('preferences')||'{}')}}catch(e){}
const applyPreferences=()=>{document.documentElement.dataset.text=preferences.text;document.documentElement.dataset.contrast=preferences.contrast;document.documentElement.dataset.calm=preferences.calm?'on':'off'};
applyPreferences();
const defaultPlan=['Brush teeth','Eat breakfast','Get dressed'];
const readPlan=()=>{try{const saved=JSON.parse(localStorage.getItem('plan'));if(Array.isArray(saved)&&saved.length===3&&saved.every(name=>day.some(a=>a.n===name)))return saved}catch(e){}return [...defaultPlan]};
const save=()=>{try{localStorage.setItem('stars',JSON.stringify(stars));localStorage.setItem('sound',sound?'on':'off')}catch(e){}};
const goMain=()=>location.href=window.ACTIVITY?'../../My Daily Steps.html':'My Daily Steps.html';
if('serviceWorker'in navigator){
 window.addEventListener('load',()=>navigator.serviceWorker.register(window.ACTIVITY?'../../sw.js':'sw.js').catch(error=>console.warn('Offline support could not be enabled.',error)));
}
function say(t){if(!sound||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=.75;speechSynthesis.speak(u)}
const $=q=>app.querySelector(q),each=(q,f)=>app.querySelectorAll(q).forEach(f),shuffle=a=>[...a].sort(()=>Math.random()-.5);
const pic=p=>`<div class="pic" aria-hidden="true">${p}</div>`;
const card=(o,i,cls='')=>`<button class="${cls}" data-o="${i}">${pic(o[0])}${o[1]}</button>`;
function screen(html,back){run++;app.innerHTML=`<header>${back?'<button id="back">⬅ Back</button>':'<span></span>'}<button id="snd">${sound?'🔊 Sound on':'🔇 Sound off'}</button></header>`+html;
 if(back)$('#back').onclick=back;
 $('#snd').onclick=e=>{sound=!sound;save();if(!sound&&window.speechSynthesis)speechSynthesis.cancel();e.target.textContent=sound?'🔊 Sound on':'🔇 Sound off'};scrollTo(0,0);
 app.insertAdjacentHTML('beforeend',deviceFooter());
 each('[data-device]',link=>link.onclick=e=>{e.preventDefault();deviceGuide(link.dataset.device)});
 const heading=app.querySelector('h1,h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
const later=(f,ms=1300)=>{const me=run;setTimeout(()=>me===run&&f(),ms)};
const got=a=>Object.keys(stars[a.n]||{}).length;
const tiles=list=>`<div class="grid">${list.map(a=>`<button class="tile" style="--c:${a.c}" data-a="${all.indexOf(a)}">${pic(a.i)}${a.n}<span class="stars" aria-label="${got(a)} stars">${'★'.repeat(got(a))||'☆'}</span></button>`).join('')}</div>`;
const deviceFooter=()=>`<footer class="device-footer"><h2>Use the same app on your device</h2><nav aria-label="Device install links"><a href="#android" data-device="android">🤖 Android</a><a href="#ios" data-device="ios">🍎 iOS</a><a href="#tablet" data-device="tablet">📱 Tablet</a></nav><p>One app, the same activities and progress on every screen.</p></footer>`;
function deviceGuide(device){
 const guides={
  android:{title:'Android',icon:'🤖',steps:['Open this website in Chrome.','Tap the three-dot menu.','Choose “Install app” or “Add to Home screen”.']},
  ios:{title:'iOS',icon:'🍎',steps:['Open this website in Safari.','Tap the Share button.','Choose “Add to Home Screen”.']},
  tablet:{title:'Tablet',icon:'📱',steps:['Android tablet: open in Chrome, then choose “Install app”.','iPad: open in Safari, tap Share, then choose “Add to Home Screen”.','The app keeps the same layout, activities, and saved progress.']}
 };
 const guide=guides[device]||guides.android;
 screen(`<h1>${guide.icon} ${guide.title}</h1><p class="intro">Add My Daily Steps to your device for quick, full-screen access.</p><div class="device-steps">${guide.steps.map((step,i)=>`<div><span>${i+1}</span><p>${step}</p></div>`).join('')}</div><button id="device-home" class="go">Back to My Daily Steps</button>`,window.ACTIVITY?goMain:home);
 $('#device-home').onclick=window.ACTIVITY?goMain:home;
 history.replaceState(null,'',`#${device}`);
}
function home(){screen(`<h1>My Daily Steps</h1><p class="intro">Choose one activity to play.</p><div class="home-actions"><button id="plan" class="go">📅 My plan</button><button id="talkb">🗣️ Talk & choose</button><button id="progress">⭐ My progress</button><button id="settings">⚙️ Grown-up settings</button></div><h2 class="sec">My day</h2>${tiles(day)}<h2 class="sec">Life skills</h2>${tiles(life)}<h2 class="sec">Learn</h2>${tiles(learn)}`);$('#plan').onclick=visualSchedule;$('#talkb').onclick=()=>{cur=life[0];talkBuilder()};$('#progress').onclick=progressPage;$('#settings').onclick=settingsPage;each('[data-a]',b=>b.onclick=()=>{const target=all[b.dataset.a],slug=target.n.toLowerCase().replace(/\s+/g,'-');say(target.n);location.href=(window.ACTIVITY?`../${slug}/index.html`:`activities/${slug}/index.html`)})}
function menu(){const G=cur.g?cur.g:cur.learn?[['🃏 Cards',cards],['🔍 Find',find],['🤝 Match',match]]:[['👀 Watch',watch],['✋ Do it',doit],['🔢 What next?',order],['🔍 Find',find]];
 screen(`<div class="card big">${pic(cur.i)}<h2>${cur.n}</h2></div><div class="grid" style="margin-top:14px">${G.map((g,i)=>`<button data-g="${i}">${g[0]}</button>`).join('')}</div>`,window.ACTIVITY?goMain:home);each('[data-g]',b=>b.onclick=()=>G[b.dataset.g][1]())}
function win(key){(stars[cur.n]=stars[cur.n]||{})[key]=1;save();if(cur.plan){const today=new Date().toISOString().slice(0,10);let done=[];try{done=JSON.parse(localStorage.getItem('planDone'))||[]}catch(e){}if(done[0]!==today)done=[today];if(!done.includes(cur.n))done.push(cur.n);try{localStorage.setItem('planDone',JSON.stringify(done))}catch(e){}}say('Well done!');
 screen(`<div class="card big pop">${pic('⭐')}<h2>Well done!</h2></div><div class="row"><button id="m" class="go">Play again</button><button id="h">Home</button></div>`,menu);$('#m').onclick=menu;$('#h').onclick=cur.plan?visualSchedule:(window.ACTIVITY?goMain:home)}
function show(list,k,key,again){const [p,t]=list[k];
 screen(`<div class="card big">${pic(p)}<h2>${t}</h2></div><div class="row"><button id="s">🔊 Hear</button><button id="n" class="go">Next</button></div>`,menu);say(t);$('#s').onclick=()=>say(t);$('#n').onclick=()=>k<list.length-1?again(k+1):win(key)}
function watch(k=0){show(cur.s,k,'watch',watch)}
function cards(k=0){show(cur.items,k,'cards',cards)}
function doit(k=0){const [p,t]=cur.s[k];screen(`<h2>${t}</h2><button class="pad big">${pic(p)}</button><p class="note">👆 Tap the picture</p>`,menu);say(t);
 $('.pad').onclick=e=>{e.currentTarget.disabled=true;e.currentTarget.classList.add('hint','pop');$('.note').textContent='✅ Good job!';say('Good job');later(()=>k<cur.s.length-1?doit(k+1):win('do'))}}
function choose(q,opts,ans,next){screen(`<h2>${q}</h2><div class="opts">${opts.map((o,i)=>card(o,i)).join('')}</div><p class="note" aria-live="polite"></p>`,menu);say(q);let lock=false;
 each('[data-o]',b=>b.onclick=()=>{if(lock)return;if(opts[b.dataset.o]===ans){lock=true;b.classList.add('hint','pop');$('.note').textContent='✅ Yes!';say('Yes! '+ans[1]);later(next)}
 else{b.classList.add('done');say('Try the other one');each('[data-o]',x=>opts[x.dataset.o]===ans&&x.classList.add('hint'))}})}
function order(k=0){const ans=cur.s[k],rest=cur.s.slice(k+1);choose(k?'What comes next?':'What comes first?',rest.length?shuffle([ans,shuffle(rest)[0]]):[ans],ans,()=>k<cur.s.length-1?order(k+1):win('order'))}
function find(k=0){const pool=cur.learn?cur.items:day.map(a=>a.thing),ans=cur.learn?shuffle(pool)[0]:cur.thing;
 choose('Find: '+ans[1],shuffle([ans,shuffle(pool.filter(x=>x[1]!==ans[1]))[0]]),ans,()=>k<2?find(k+1):win('find'))}
function match(){const three=shuffle(cur.items).slice(0,3),list=shuffle([...three,...three]);let first=null,n=0;
 screen(`<h2>Find two the same</h2><div class="opts three">${list.map((o,i)=>card(o,i)).join('')}</div>`,menu);say('Find two the same');
 each('[data-o]',b=>b.onclick=()=>{const o=list[b.dataset.o];say(o[1]);if(b===first)return;
  if(!first){first=b;b.classList.add('hint')}else if(list[first.dataset.o]===o){[first,b].forEach(x=>{x.classList.remove('hint');x.classList.add('done');x.disabled=true});first=null;if(++n===3)later(()=>win('match'))}else{first.classList.remove('hint');first=null}})}
const tidy=R('Tidy up','#8a8a3a','🧺',['🧺','Basket'],'');tidy.s=P(['🧸 Pick up toys','🧺 Put in basket','📚 Books on shelf','👕 Dirty clothes away']);day.push(tidy);all.push(tidy);
function talk(){const w=P(['💧 I want water','🍎 I am hungry','🚽 Toilet please','🆘 Help me','⏸️ I need a break','✋ Stop','🙅 No thank you','👍 Yes please','🤕 It hurts','🧸 I want to play']);
 screen(`<h2 id="said" aria-live="polite">Tap to say it</h2><div class="opts">${w.map(card).join('')}</div>`,window.ACTIVITY?menu:home);each('[data-o]',b=>b.onclick=()=>{const t=w[b.dataset.o][1];$('#said').textContent=t;say(t)})}
const sentenceStarts=[
 ['I want','💧 Water','🍎 Food','🧸 Play','🚽 Toilet'],
 ['I feel','😊 Happy','😢 Sad','😠 Angry','😨 Scared'],
 ['I need','🆘 Help','⏸️ A break','🤗 A hug','🧍 Space'],
 ['Can I','💧 Have water','🍎 Have food','🎮 Play','🚽 Go to the toilet']
];
function talkBuilder(startIndex=0,choice=''){
 const [start,...options]=sentenceStarts[startIndex];
 const phrase=choice?`${start} ${choice}`:'Choose a start';
 screen(`<h2>Build a sentence</h2><div class="sentence" aria-live="polite">${phrase}</div><h2 class="sec">1. Choose a start</h2><div class="opts">${sentenceStarts.map((x,i)=>`<button data-start="${i}" class="${i===startIndex?'hint':''}">${x[0]}</button>`).join('')}</div><h2 class="sec">2. Choose a word</h2><div class="opts">${options.map((x,i)=>`<button data-choice="${i}">${x}</button>`).join('')}</div><div class="row"><button id="clear">Clear</button><button id="speak" class="go">🔊 Say it</button></div>`,window.ACTIVITY?menu:home);
 each('[data-start]',b=>b.onclick=()=>talkBuilder(+b.dataset.start));
 each('[data-choice]',b=>b.onclick=()=>talkBuilder(startIndex,options[+b.dataset.choice]));
 $('#clear').onclick=()=>talkBuilder();
 $('#speak').onclick=()=>{if(choice){say(phrase);$('#speak').textContent='✅ Said'}else say('Choose a start and a word')};
}
function visualSchedule(){
 const plan=readPlan();
 const today=new Date().toISOString().slice(0,10);
 let done=[];
 try{done=JSON.parse(localStorage.getItem('planDone'))||[]}catch(e){}
 const key=done[0]===today?done.slice(1):[];
 const items=plan.map(name=>day.find(a=>a.n===name)).filter(Boolean);
 const completed=items.filter(a=>key.includes(a.n)).length;
 screen(`<h1>My plan</h1><p class="intro">${completed} of ${items.length} steps finished</p><div class="schedule">${items.map((a,i)=>`<button class="schedule-item ${key.includes(a.n)?'complete':''}" data-plan="${i}"><span class="schedule-number">${i+1}</span>${pic(a.i)}<span>${i===0?'NOW':i===1?'NEXT':'LATER'} — ${a.n}</span><span class="schedule-status">${key.includes(a.n)?'✅ Done':'Start'}</span></button>`).join('')}</div><div class="row"><button id="reset-plan">Start plan again</button><button id="change-plan" class="go">Change plan</button></div>`,home);
 each('[data-plan]',b=>b.onclick=()=>{const a=items[+b.dataset.plan];if(!a)return;cur=a;cur.plan=true;menu()});
 $('#reset-plan').onclick=()=>{localStorage.setItem('planDone',JSON.stringify([today]));visualSchedule()};
 $('#change-plan').onclick=settingsPage;
}
function progressPage(){
 const entries=Object.entries(stars).map(([name,modes])=>({name,count:Object.keys(modes).length}));
 const total=entries.reduce((sum,x)=>sum+x.count,0);
 screen(`<h1>My progress</h1><div class="progress-total">⭐ ${total} stars</div><p class="intro">Every try helps you learn.</p><div class="progress-list">${entries.length?entries.map(x=>`<div><span>${x.name}</span><b>${'★'.repeat(x.count)}</b></div>`).join(''):'<p>Start an activity to earn your first star.</p>'}</div>`,home);
}
function settingsPage(){
 const plan=readPlan();
 const choices=day.map(a=>a.n);
 const select=(value,i)=>`<label>Step ${i+1}<select data-plan-slot="${i}">${choices.map(n=>`<option${n===value?' selected':''}>${n}</option>`).join('')}</select></label>`;
 screen(`<h1>Grown-up settings</h1><p class="intro">Changes stay on this device.</p><form id="settings-form"><fieldset><legend>My plan</legend>${plan.map((v,i)=>select(v,i)).join('')}</fieldset><fieldset><legend>Look and feel</legend><label>Text size<select id="text-size"><option value="normal">Normal</option><option value="large">Large</option><option value="extra">Extra large</option></select></label><label>Contrast<select id="contrast"><option value="standard">Standard</option><option value="high">High contrast</option></select></label><label><input id="calm" type="checkbox"> Calm mode</label></fieldset><div class="row"><button type="submit" class="go">Save settings</button><button type="button" id="reset-progress">Reset stars</button></div></form><p id="saved" class="note" aria-live="polite"></p>`,home);
 $('#text-size').value=preferences.text;$('#contrast').value=preferences.contrast;$('#calm').checked=preferences.calm;
 $('#settings-form').onsubmit=e=>{e.preventDefault();const nextPlan=[...document.querySelectorAll('[data-plan-slot]')].map(x=>x.value);preferences={text:$('#text-size').value,contrast:$('#contrast').value,calm:$('#calm').checked};try{localStorage.setItem('plan',JSON.stringify(nextPlan));localStorage.setItem('preferences',JSON.stringify(preferences))}catch(err){$('#saved').textContent='Settings could not be saved.';return}applyPreferences();$('#saved').textContent='✅ Settings saved'};
 $('#reset-progress').onclick=()=>{if(confirm('Reset all stars?')){stars={};save();$('#saved').textContent='Stars reset'}};
}
/* each row: question | right answer | other answer */
function quiz(key,rows,k=0){const [q,a,b]=rows[k].split('|'),o=P([a,b]);choose(q,shuffle(o),o[0],()=>k<rows.length-1?quiz(key,rows,k+1):win(key))}
function lesson(key,list,k=0){show(list,k,key,n=>lesson(key,list,n))}
function stopgo(k=0){const go=k%2===0;screen(`<div class="card big">${pic(go?'🟢':'🛑')}<h2>${go?'GO':'STOP'}</h2></div><div class="opts" style="margin-top:12px">${P(['🚶 Walk','🧍 Stand still']).map(card).join('')}</div><p class="note" aria-live="polite"></p>`,menu);say(go?'Go':'Stop');let lock=false;
 each('[data-o]',b=>b.onclick=()=>{if(lock)return;if(+b.dataset.o===(go?0:1)){lock=true;b.classList.add('hint');say('Good');later(()=>k<5?stopgo(k+1):win('stop'))}else say(go?'It says go':'It says stop')})}
function turns(k=0){const mine=k%2===0;screen(`<h2>${mine?'My turn':'Friend’s turn. Wait.'}</h2><button class="pad big">${pic(mine?'🧱':'🐻')}</button><p class="note">${'🧱'.repeat(k)}</p>`,menu);say(mine?'My turn. Tap.':'Friend’s turn. Wait.');let used=false;
 $('.pad').onclick=()=>{if(!mine){say('Wait');return}if(!used){used=true;turns(k+1)}};if(!mine)later(()=>k<5?turns(k+1):win('turns'),2500)}
function breathe(k=0){const inn=k%2===0;screen(`<div class="card big"><div class="pic"><span class="dot" id="bub" style="background:#72c2ae;transition:transform 3.5s;transform:scale(${inn?.8:2})"></span></div><h2>${inn?'Breathe in':'Breathe out'}</h2></div>`,menu);say(inn?'Breathe in':'Breathe out');later(()=>$('#bub').style.transform=`scale(${inn?2:.8})`,50);later(()=>k<7?breathe(k+1):win('breathe'),4000)}
function myid(){let d={};try{d=JSON.parse(localStorage.getItem('myid'))||{}}catch(e){}
 screen(`<div class="card">${pic('📇')}<h2>My name is ${d.n?'<span id="vn"></span>':'…'}</h2><h2>Call my grown-up: <span id="vp">…</span></h2><button id="hear">🔊 Hear</button></div><p class="note">Grown-up: fill this in. It stays on this device.</p><p><input id="n" placeholder="Child’s first name" aria-label="Child’s first name" style="font:inherit;width:100%;padding:10px"></p><p><input id="p" type="tel" placeholder="Grown-up’s phone" aria-label="Grown-up’s phone" style="font:inherit;width:100%;padding:10px"></p><div class="row"><button id="sv">Save</button><button id="ok" class="go">Done</button></div>`,menu);
 if(d.n)$('#vn').textContent=d.n;if(d.p)$('#vp').textContent=d.p;$('#n').value=d.n||'';$('#p').value=d.p||'';
 $('#hear').onclick=()=>say(`My name is ${d.n||''}. Call my grown-up. ${(d.p||'').split('').join(' ')}`);
 $('#sv').onclick=()=>{try{localStorage.setItem('myid',JSON.stringify({n:$('#n').value,p:$('#p').value}))}catch(e){}myid()};$('#ok').onclick=()=>win('id')}
const S=(n,c,i,g)=>({n,c,i,g});
const life=[
S('Talking','#2f86c9','🗣️',[['🗣️ Talk board',talk],['🤔 Choose',()=>quiz('choose',['You are thirsty. What do you need?|💧 Water|👟 Shoe','You are hungry. What do you need?|🍎 Food|🧦 Sock','You do not want it. What do you say?|🙅 No thank you|😶 Say nothing','It is too hard. What do you say?|🆘 Help me|😭 Only cry'])]]),
S('Safety','#c94f4f','🛑',[['🛑 Stop and go',stopgo],['📇 My ID',myid],['🛡️ My body',()=>lesson('body',P(['🧍 My body belongs to me','🩲 Private parts are under my underwear','🩺 A doctor may check, with my grown-up there','🙅 I can say NO to touch I do not like','🏃 Move away','🗣️ Tell a trusted grown-up. No secrets. It is not my fault']))],['💧 Water safety',()=>quiz('water',['You see a pool. What do you do?|✋ Stop and wait for a grown-up|🏊 Jump in','Who must be with you near water?|🧑 A grown-up|🧸 A toy','The road is near. What do you do?|🤝 Hold a hand|🏃 Run'])]]),
S('Feelings','#d9902f','😊',[['😊 Feelings',()=>quiz('feel',['Who is happy?|😊 Happy|😢 Sad','Who is sad?|😢 Sad|😊 Happy','Who is angry?|😠 Angry|😴 Tired','Who is scared?|😨 Scared|😊 Happy'])],['🌬️ Breathe',breathe],['🧸 Calm tools',()=>lesson('calm',P(['🌬️ Take slow breaths','🧸 Hug a soft toy','🎧 Wear headphones','🛋️ Go to a quiet corner','⏸️ Ask for a break']))]]),
S('Play together','#5a9a45','🧱',[['🔁 Take turns',turns],['👉 Look',()=>quiz('look',['👉🐶 Look where I point. What is it?|🐶 Dog|🚗 Car','👉⚽ Look where I point. What is it?|⚽ Ball|🍎 Apple','👉🌙 Look where I point. What is it?|🌙 Moon|🌳 Tree'])],['👂 Follow me',()=>quiz('follow',['Touch the star|⭐ Star|❤️ Heart','Touch the hand that waves|👋 Wave|👏 Clap','Touch what you wear on your feet|👟 Shoes|🎩 Hat'])]]),
S('Changes','#8a6bbf','🔄',[['➡️ First, then',()=>lesson('first',P(['😁 First brush teeth, then story','🧺 First tidy up, then play','🚗 First car ride, then park','📱 Screen time is ending. Next is dinner']))],['🔄 Plan changed',()=>quiz('change',['It is raining. No park today.|🧩 Play inside|😡 Throw things','Your red cup is being washed.|🥤 Use the blue cup|😭 Do not drink','The plan changed and you feel upset.|🌬️ Breathe|👊 Hit'])]])];
all.push(...life);
const requested=window.ACTIVITY,device=location.hash.slice(1);
if(['android','ios','tablet'].includes(device)){deviceGuide(device)}
else if(requested){cur=all.find(a=>a.n===requested);if(cur)menu();else home()}
else home();
