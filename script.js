const button = document.querySelector('#heartButton');
const secret = document.querySelector('#secret');
const hearts = document.querySelector('#hearts');

const messages = [
  'ты — моё самое тёплое чудо ♡',
  'обнимаю крепко-крепко, даже на расстоянии',
  'пусть у тебя сегодня будет миллион поводов улыбнуться',
  'ты невероятно дорога мне, кисунь ✿'
];
let messageIndex = 0;

function makeHeart() {
  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  heart.textContent = ['♡', '♥', '✿'][Math.floor(Math.random() * 3)];
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${16 + Math.random() * 24}px`;
  heart.style.animationDuration = `${2.6 + Math.random() * 1.8}s`;
  hearts.appendChild(heart);
  heart.addEventListener('animationend', () => heart.remove());
}

button.addEventListener('click', () => {
  secret.textContent = messages[messageIndex % messages.length];
  messageIndex++;
  secret.classList.add('show');
  for (let i = 0; i < 9; i++) setTimeout(makeHeart, i * 85);
});
