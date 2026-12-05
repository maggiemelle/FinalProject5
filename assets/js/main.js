// main.js

const audio = document.getElementById('my-audio');
const playBtn = document.getElementById('play-btn');

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = '⏸ Pause';
  } else {
    audio.pause();
    playBtn.textContent = '▶ Play';
  }
});


audio.addEventListener('ended', () => {
  playBtn.textContent = '▶ Play';
});


const container = document.querySelector('.menu-container');
const trigger = document.querySelector('.menu-trigger');

trigger.addEventListener('click', (e) => {
  const isTouchDevice = window.matchMedia('(hover: none)').matches;

  if (isTouchDevice) {
    e.preventDefault(); 
    container.classList.toggle('is-open');
  }
});
document.addEventListener('click', (e) => {
  if (!container.contains(e.target)) {
    container.classList.remove('is-open');
  }
});