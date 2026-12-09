const games=[
  ['Neon Rush','Racing','↗','games/racing.html','lime'],['Carrom Clash','Board','●','games/carrom.html','pink'],['UNO Royale','Party','UNO','games/uno.html','blue'],
  ['Street Fighter','Action','拳','','pink'],['Draw & Guess','Party','✎','','lime'],['Quiz Battle','Trivia','?','','blue'],['Ludo Arena','Board','◆','','lime'],['Chess Clash','Board','♛','','pink'],
  ['Tic-Tac-Toe','Board','×','','blue'],['Rock Paper','Party','✊','','lime'],['Snake Royale','Action','~','','pink'],['Word Blitz','Trivia','AZ','','blue'],['Checkers','Board','●','','lime'],['Archery Duel','Action','➶','','pink'],
  ['Bike Blitz','Racing','◉','','blue'],['Drift Kings','Racing','≋','','lime'],['Penalty Shot','Action','⚽','','pink'],['Charades Live','Party','🙂','','blue'],['Memory Match','Trivia','▦','','lime'],['Dice Duel','Board','⚂','','pink'],
  ['Space Battle','Action','▲','','blue'],['Tank Tactics','Action','▣','','lime'],['Balloon Pop','Action','○','','pink'],['Word Finder','Trivia','AB','','blue'],['Pool Masters','Board','8','','lime'],['Air Hockey','Action','—','','pink'],
  ['Rebound','Racing','◀','','blue'],['Trivia Sprint','Trivia','!','','lime'],['Emoji Guess','Party','☺','','pink'],['Stack Attack','Action','▰','','blue'],['Puzzle Dash','Trivia','▦','','lime'],['Dart Master','Action','◎','','pink'],['Speed Tap','Racing','⚡','','blue'],['Color Match','Party','◆','','lime']
];

const grid=document.getElementById('gameGrid');
const searchInput=document.getElementById('searchInput');
let activeCategory='All';

function openGame(name,url){
  const destination=url||`games/solo.html?game=${encodeURIComponent(name)}`;
  window.location.href=new URL(destination,document.baseURI).href;
}
function render(){
  const query=searchInput.value.trim().toLocaleLowerCase();
  const visible=games.filter(([name,category])=>(activeCategory==='All'||category===activeCategory)&&(!query||name.toLocaleLowerCase().includes(query)));
  grid.replaceChildren();
  if(!visible.length){const empty=document.createElement('p');empty.className='empty';empty.textContent='No games found. Try another search or category.';grid.append(empty);return}
  visible.forEach(([name,category,symbol,url,color])=>{
    const card=document.createElement('button');card.className='game-card';card.type='button';card.setAttribute('aria-label',`Play ${name} solo`);
    const top=document.createElement('div');top.className='card-top';top.innerHTML=`<span>${category}</span><span class="solo-tag">SOLO</span>`;
    const icon=document.createElement('div');icon.className=`game-symbol ${color}`;icon.setAttribute('aria-hidden','true');icon.textContent=symbol;
    const bottom=document.createElement('div');bottom.className='game-bottom';
    const info=document.createElement('div');const title=document.createElement('h3');title.textContent=name;const subtitle=document.createElement('span');subtitle.textContent='Beat your score';info.append(title,subtitle);
    const arrow=document.createElement('b');arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';bottom.append(info,arrow);card.append(top,icon,bottom);
    card.addEventListener('click',()=>openGame(name,url));grid.append(card);
  });
}

document.querySelectorAll('.category').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.category').forEach(item=>{item.classList.remove('active');item.setAttribute('aria-pressed','false')});
  button.classList.add('active');button.setAttribute('aria-pressed','true');activeCategory=button.dataset.category;render();
}));
searchInput.addEventListener('input',render);
document.getElementById('quickPlay').addEventListener('click',()=>openGame(games[0][0],games[0][3]));
document.getElementById('surprisePlay').addEventListener('click',()=>{const game=games[Math.floor(Math.random()*games.length)];openGame(game[0],game[3])});

const translations={
  en:{eyebrow:'SOLO ARCADE',title:'ENTER THE<br><em>ARENA.</em>',description:'Instant solo games. Beat your best score.<br>One more round, always.',play:'PLAY SOLO',surprise:'SURPRISE ME',games:'Choose your game',search:'Search games'},
  hi:{eyebrow:'सोलो आर्केड',title:'एरेना में<br><em>प्रवेश करें।</em>',description:'तुरंत सोलो गेम खेलें। अपना सर्वश्रेष्ठ स्कोर तोड़ें।<br>बस एक और राउंड।',play:'अकेले खेलें',surprise:'कोई गेम चुनें',games:'अपना गेम चुनें',search:'गेम खोजें'}
};
let currentLanguage='en';
document.getElementById('languageToggle').addEventListener('click',event=>{
  currentLanguage=currentLanguage==='en'?'hi':'en';const t=translations[currentLanguage];const button=event.currentTarget;
  button.textContent=currentLanguage==='en'?'EN':'हि';button.setAttribute('aria-label',currentLanguage==='en'?'Switch to Hindi':'Switch to English');
  document.querySelector('.eyebrow').innerHTML=`<span class="pulse"></span> ${t.eyebrow}`;
  document.querySelector('.hero-copy h1').innerHTML=t.title;
  document.querySelector('.hero-copy p').innerHTML=t.description;
  document.getElementById('quickPlay').childNodes[0].nodeValue=`${t.play} `;
  document.getElementById('surprisePlay').textContent=t.surprise;
  document.querySelector('.section-heading h2').textContent=t.games;searchInput.placeholder=t.search;
});
render();
