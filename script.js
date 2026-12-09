const games = [
  ['Neon Rush','Racing','3/4','↗'],['Carrom Clash','Board','2/4','●'],['Street Fighter','Action','1/2','拳'],['UNO Royale','Party','3/8','UNO'],['Draw & Guess','Party','5/8','✎'],['Quiz Battle','Trivia','2/6','?'],['Ludo Arena','Board','2/4','◆'],['Chess Clash','Board','1/2','♛'],['Tic-Tac-Toe','Board','1/2','×'],['Rock Paper','Party','2/2','✊'],['Snake Royale','Action','8/8','~'],['Word Blitz','Trivia','3/6','AZ'],['Checkers','Board','1/2','●'],['Archery Duel','Action','1/2','➶'],['Bike Blitz','Racing','2/6','◉'],['Drift Kings','Racing','3/4','≋'],['Penalty Shot','Action','1/2','⚽'],['Charades Live','Party','5/10','🙂'],['Memory Match','Trivia','2/4','▦'],['Dice Duel','Board','1/2','⚂'],['Space Battle','Action','3/6','▲'],['Tank Tactics','Action','2/4','▣'],['Balloon Pop','Action','4/8','○'],['Word Finder','Trivia','2/4','AB'],['Pool Masters','Board','1/2','8'],['Air Hockey','Action','1/2','—'],['Rebound','Racing','2/4','◀'],['Trivia Sprint','Trivia','4/8','!'],['Emoji Guess','Party','5/10','☺'],['Stack Attack','Action','2/6','▰']
];

const i18n={
  en:{navGames:'Games',navModes:'Modes',navLeaders:'Leaders',liveArena:'Live Arena',heroTitle:'ENTER THE<br><em>ARENA.</em>',heroText:'Instant multiplayer games. Real-time competition. One more round, always.',quickPlay:'Quick Play',createRoom:'Create Room',playersOnline:'players online',allGames:'All Games',action:'Action',racing:'Racing',party:'Party',board:'Board',trivia:'Trivia',chooseGame:'Choose your game',searchGames:'Search games',topPlayers:'Top Players',matchLobby:'Match Lobby',cancel:'Cancel'},
  hi:{navGames:'गेम्स',navModes:'मोड्स',navLeaders:'लीडर्स',liveArena:'लाइव एरिना',heroTitle:'एरिना में<br><em>प्रवेश करें.</em>',heroText:'इंस्टेंट मल्टीप्लेयर गेम्स। रीयल-टाइम मुकाबला। एक और राउंड हमेशा।',quickPlay:'क्विक प्ले',createRoom:'रूम बनाएं',playersOnline:'खिलाड़ी ऑनलाइन',allGames:'सभी गेम्स',action:'एक्शन',racing:'रेसिंग',party:'पार्टी',board:'बोर्ड',trivia:'क्विज़',chooseGame:'अपना गेम चुनें',searchGames:'गेम खोजें',topPlayers:'टॉप खिलाड़ी',matchLobby:'मैच लॉबी',cancel:'रद्द करें'}
};
let language='en';
const grid=document.getElementById('gameGrid');
function render(category='All',search=''){
  grid.innerHTML='';
  games.forEach(([name,cat,players,symbol])=>{
    if(category!==''&&category!=='All'&&cat!==category)return;
    if(search&&!name.toLowerCase().includes(search.toLowerCase()))return;
    const card=document.createElement('button');card.className='game-card';
    card.innerHTML=`<div class="card-top"><span class="card-category">${cat}</span><span class="player-count">● ${players}</span></div><div class="game-symbol">${symbol}</div><div class="game-info"><div><h3>${name}</h3><span>Multiplayer</span></div><span class="play-arrow">↗</span></div>`;
    card.addEventListener('click',()=>openMatch(name));grid.appendChild(card);
  });
}
render();
let activeCategory='All';
document.querySelectorAll('.mode').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.mode').forEach(b=>b.classList.remove('active'));button.classList.add('active');activeCategory=button.dataset.category;render(activeCategory,document.getElementById('searchInput').value)}));
document.getElementById('searchInput').addEventListener('input',e=>render(activeCategory,e.target.value));

const modal=document.getElementById('gameModal');
const modalTitle=document.getElementById('modalTitle');
const modalText=document.getElementById('modalText');
function openMatch(name='Quick Match'){
  modalTitle.textContent=name;modalText.textContent=language==='en'?'Finding worthy opponents...':'उपयुक्त खिलाड़ी खोजे जा रहे हैं...';modal.classList.add('open');modal.setAttribute('aria-hidden','false');
  let count=1;const counter=document.getElementById('matchCount');counter.textContent='1/4';
  clearInterval(window.matchTimer);window.matchTimer=setInterval(()=>{count=Math.min(count+1,4);counter.textContent=`${count}/4`;if(count===4){clearInterval(window.matchTimer);modalText.textContent=language==='en'?'Arena ready — lobby created!':'एरिना तैयार है — लॉबी बनी!'}},900);
}
document.getElementById('quickPlay').addEventListener('click',()=>openMatch());
document.getElementById('createRoom').addEventListener('click',()=>openMatch(language==='en'?'Private Room':'प्राइवेट रूम'));
document.getElementById('modalClose').addEventListener('click',closeModal);document.getElementById('modalAction').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
function closeModal(){clearInterval(window.matchTimer);modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}

const langButton=document.getElementById('languageToggle');
langButton.addEventListener('click',()=>{language=language==='en'?'hi':'en';langButton.textContent=language==='en'?'EN':'हि';document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(i18n[language][key])el.innerHTML=i18n[language][key]});document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>el.placeholder=i18n[language][el.dataset.i18nPlaceholder])});
setInterval(()=>{const el=document.getElementById('onlineCount');const n=12847+Math.floor(Math.random()*80);el.textContent=n.toLocaleString('en-IN')},4000);
