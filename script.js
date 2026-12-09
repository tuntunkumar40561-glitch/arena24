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
  if(url){window.location.href=url;return}
  window.location.href='games/solo.html?game='+encodeURIComponent(name);
}

function render(){
  const query=searchInput.value.trim().toLowerCase();
  grid.innerHTML='';
  const items=games.filter(([name,category])=>(activeCategory==='All'||category===activeCategory)&&(!query||name.toLowerCase().includes(query)));
  if(!items.length){grid.innerHTML='<p class="empty">No games found</p>';return}
  items.forEach(([name,category,symbol,url,color])=>{
    const card=document.createElement('button');
    card.className='game-card';card.type='button';
    card.innerHTML=`<div class="card-top"><span>${category}</span><span class="solo-tag">SOLO</span></div><div class="game-symbol ${color}">${symbol}</div><div class="game-bottom"><div><h3>${name}</h3><span>Beat your score</span></div><b>↗</b></div>`;
    card.addEventListener('click',()=>openGame(name,url));
    grid.appendChild(card);
  });
}

document.querySelectorAll('.category').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.category').forEach(b=>b.classList.remove('active'));button.classList.add('active');activeCategory=button.dataset.category;render();
}));
searchInput.addEventListener('input',render);
document.getElementById('quickPlay').addEventListener('click',()=>openGame(games[0][0],games[0][3]));
document.getElementById('surprisePlay').addEventListener('click',()=>{const game=games[Math.floor(Math.random()*games.length)];openGame(game[0],game[3])});

const languageToggle=document.getElementById('languageToggle');
languageToggle.addEventListener('click',()=>{
  const hi=languageToggle.textContent.trim()==='EN';languageToggle.textContent=hi?'हि':'EN';
  if(hi){document.querySelector('.hero-copy p').innerHTML='तुरंत सोलो गेम्स खेलें। अपना सर्वश्रेष्ठ स्कोर तोड़ें।<br>हर बार एक नया राउंड।';document.querySelector('.hero-copy h1').innerHTML='एरेना में<br><em>प्रवेश.</em>';document.querySelector('#quickPlay').childNodes[0].nodeValue='अकेले खेलें ';document.querySelector('#surprisePlay').textContent='रैंडम गेम';document.querySelector('.eyebrow').innerHTML='<span class="pulse"></span> सोलो आर्केड';searchInput.placeholder='गेम खोजें'}
  else{location.reload()}
});
render();
