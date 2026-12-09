const games = [
  ['Neon Rush','Racing','Solo','↗'],['Carrom Clash','Board','Solo','●'],['Street Fighter','Action','Solo','拳'],['UNO Royale','Party','Solo','UNO'],['Draw & Guess','Party','Solo','✎'],['Quiz Battle','Trivia','Solo','?'],['Ludo Arena','Board','Solo','◆'],['Chess Clash','Board','Solo','♛'],['Tic-Tac-Toe','Board','Solo','×'],['Rock Paper','Party','Solo','✊'],['Snake Royale','Action','Solo','~'],['Word Blitz','Trivia','Solo','AZ'],['Checkers','Board','Solo','●'],['Archery Duel','Action','Solo','➶'],['Bike Blitz','Racing','Solo','◉'],['Drift Kings','Racing','Solo','≋'],['Penalty Shot','Action','Solo','⚽'],['Charades Live','Party','Solo','🙂'],['Memory Match','Trivia','Solo','▦'],['Dice Duel','Board','Solo','⚂'],['Space Battle','Action','Solo','▲'],['Tank Tactics','Action','Solo','▣'],['Balloon Pop','Action','Solo','○'],['Word Finder','Trivia','Solo','AB'],['Pool Masters','Board','Solo','8'],['Air Hockey','Action','Solo','—'],['Rebound','Racing','Solo','◀'],['Trivia Sprint','Trivia','Solo','!'],['Emoji Guess','Party','Solo','☺'],['Stack Attack','Action','Solo','▰']
];

const i18n={
  en:{navGames:'Games',navModes:'Categories',navLeaders:'Scores',liveArena:'Solo Arcade',heroTitle:'PLAY YOUR<br><em>WAY.</em>',heroText:'Pick a game, beat your best score, and play at your own pace. No multiplayer or account needed.',quickPlay:'Play Solo',createRoom:'Practice Mode',playersOnline:'single-player games',allGames:'All Games',action:'Action',racing:'Racing',party:'Party',board:'Board',trivia:'Trivia',chooseGame:'Choose your game',searchGames:'Search games',topPlayers:'Your Arcade',matchLobby:'Solo Practice',cancel:'Close'},
  hi:{navGames:'गेम्स',navModes:'श्रेणियाँ',navLeaders:'स्कोर',liveArena:'सोलो आर्केड',heroTitle:'अपने अंदाज़ में<br><em>खेलें.</em>',heroText:'गेम चुनें, अपना स्कोर बेहतर करें और अपनी गति से खेलें। मल्टीप्लेयर या अकाउंट की ज़रूरत नहीं।',quickPlay:'अकेले खेलें',createRoom:'प्रैक्टिस मोड',playersOnline:'सिंगल-प्लेयर गेम्स',allGames:'सभी गेम्स',action:'एक्शन',racing:'रेसिंग',party:'पार्टी',board:'बोर्ड',trivia:'क्विज़',chooseGame:'अपना गेम चुनें',searchGames:'गेम खोजें',topPlayers:'आपका आर्केड',matchLobby:'सोलो प्रैक्टिस',cancel:'बंद करें'}
};
let language='en';
const grid=document.getElementById('gameGrid');
let activeCategory='All';
const destinations={'Neon Rush':'racing.html','Carrom Clash':'carrom.html','UNO Royale':'uno.html'};
function launchGame(name){
  const page=destinations[name]||'solo.html?game='+encodeURIComponent(name);
  window.location.href=page;
}
function render(category='All',search=''){
  grid.innerHTML='';
  games.forEach(([name,cat,players,symbol])=>{
    if(category!=='All'&&cat!==category)return;
    if(search&&!name.toLowerCase().includes(search.toLowerCase()))return;
    const card=document.createElement('button');card.className='game-card';card.type='button';
    card.setAttribute('aria-label',`Play ${name} solo`);
    card.innerHTML=`<div class="card-top"><span class="card-category">${cat}</span><span class="player-count">${players}</span></div><div class="game-symbol">${symbol}</div><div class="game-info"><div><h3>${name}</h3><span>${language==='en'?'Solo play':'अकेले खेलें'}</span></div><span class="play-arrow">↗</span></div>`;
    card.addEventListener('click',()=>launchGame(name));grid.appendChild(card);
  });
}
render();
document.querySelectorAll('.mode').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.mode').forEach(b=>b.classList.remove('active'));button.classList.add('active');activeCategory=button.dataset.category;render(activeCategory,document.getElementById('searchInput').value)}));
document.getElementById('searchInput').addEventListener('input',e=>render(activeCategory,e.target.value));
document.getElementById('quickPlay').addEventListener('click',()=>launchGame('Neon Rush'));
document.getElementById('createRoom').addEventListener('click',()=>launchGame('Carrom Clash'));
const langButton=document.getElementById('languageToggle');
langButton.addEventListener('click',()=>{language=language==='en'?'hi':'en';langButton.textContent=language==='en'?'EN':'हि';document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(i18n[language][key])el.innerHTML=i18n[language][key]});document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>el.placeholder=i18n[language][el.dataset.i18nPlaceholder]);render(activeCategory,document.getElementById('searchInput').value)});
document.querySelector('.live-strip')?.remove();document.getElementById('leaderboard')?.remove();document.getElementById('gameModal')?.remove();
