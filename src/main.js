import Player from './player.js';
import RasterBars from './effects/rasterBars.js';
import Plasma from './effects/plasma.js';
import Starfield from './effects/starfield.js';
import Scroller from './effects/scroller.js';
import Tunnel from './effects/tunnel.js';

const canvas = document.getElementById('screen');
const player = new Player(canvas);

// register effects (third-parties can add more by calling player.register)
player.register('Raster Bars', RasterBars);
player.register('Plasma', Plasma);
player.register('Starfield', Starfield);
player.register('Sine Scroller', Scroller);
player.register('Sine Tunnel', Tunnel);

// UI bindings
const playBtn = document.getElementById('play');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const autoplayChk = document.getElementById('autoplay');
const effectsList = document.getElementById('effectsList');
const fpsRange = document.getElementById('fps');
const fpsVal = document.getElementById('fpsVal');

function populateList(){
  effectsList.innerHTML = '';
  player.registry.forEach((e,i)=>{
    const li = document.createElement('li');
    li.textContent = e.name;
    li.onclick = ()=>{ player.play(i); updateUI(); };
    li.dataset.index = i;
    effectsList.appendChild(li);
  });
  highlightList();
}
function highlightList(){
  [...effectsList.children].forEach(li => li.classList.remove('active'));
  const idx = player.currentIndex;
  const sel = effectsList.querySelector(`[data-index='${idx}']`);
  if(sel) sel.classList.add('active');
}

playBtn.addEventListener('click', ()=>{
  if(player.playing){ player.stop(); playBtn.textContent = 'Play'; }
  else { player.play(player.currentIndex >=0 ? player.currentIndex : 0); playBtn.textContent = 'Stop'; }
  updateUI();
});
nextBtn.addEventListener('click', ()=>{ player.next(); updateUI(); });
prevBtn.addEventListener('click', ()=>{ player.prev(); updateUI(); });

function updateUI(){
  highlightList();
}

// start
populateList();
player.resize();
player.play(0);
playBtn.textContent = 'Stop';

window.addEventListener('resize', ()=> player.resize());

// expose for debug
window.megademo = { player };
