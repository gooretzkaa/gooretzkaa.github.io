const find = selector => document.querySelector(selector);
const drinks = [
  ['Капучино', 250, 270, 'Кофе'],
  ['Латте', 350, 310, 'Кофе'],
  ['Эспрессо', 60, 210, 'Кофе'],
  ['Американо', 250, 230, 'Кофе'],
  ['Раф', 350, 330, 'Кофе'],
  ['Флэт уайт', 250, 290, 'Кофе'],
  ['Бамбл', 450, 390, 'Холодные'],
  ['Какао с маршмеллоу', 350, 300, 'Без кофе'],
  ['Горячий шоколад', 250, 300, 'Без кофе'],
  ['Матча латте зелёный', 350, 300, 'Без кофе'],
  ['Матча латте голубая', 350, 300, 'Без кофе'],
  ['Натуральные замороженные чаи', 350, 250, 'Без кофе'],
  ['Айс латте', 450, 330, 'Холодные']
];
function renderMenu(category) {
  for (const button of find('.filters').children) {
    const active = button.textContent === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  }
  find('.drinks').innerHTML = drinks
    .filter(item => category === 'Все' || item[3] === category)
    .map(([name, volume, price]) => `<div>${name}<small>${volume} мл</small><b>${price} ₽</b></div>`).join('');
}
for (const category of ['Все','Кофе','Холодные','Без кофе']) {
  const button = document.createElement('button');
  button.textContent = category;
  button.onclick = () => renderMenu(category);
  find('.filters').append(button);
}
renderMenu('Все');

function updateHours() {
  const day = new Intl.DateTimeFormat('en-US', {weekday:'short', timeZone:'Europe/Moscow'}).format(new Date());
  const weekend = ['Sat','Sun'].includes(day);
  find('#hours').textContent = 'Сегодня ' + (weekend ? '09' : '08') + ':00–21:00';
}
updateHours();
setInterval(updateHours, 60000);

const slides = [[41,'Латте и круассан'],[1,'Бариста за стойкой'],[34,'Столики в зале'],[7,'Кофе и десерт']];
let current = 0;
function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const [id, label] = slides[current];
  find('#heroPhoto').src = id + '.jpg';
  find('#heroPhoto').alt = label;
  [...find('#dots').children].forEach((dot,i) => dot.classList.toggle('current',i === current));
}
slides.forEach(([,label],i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', label);
  dot.onclick = () => showSlide(i);
  find('#dots').append(dot);
});
showSlide(0);
find('#prev').onclick = () => showSlide(current - 1);
find('#next').onclick = () => showSlide(current + 1);

const cover = find('.cover');
cover.style.touchAction = 'pan-y pinch-zoom';
let swipeStart = null;

cover.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

cover.addEventListener('touchcancel', () => {
  swipeStart = null;
});

cover.addEventListener('touchend', event => {
  if (!swipeStart) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - swipeStart.clientX;
  const dy = end.clientY - swipeStart.clientY;
  swipeStart = null;
  if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
  showSlide(current + (dx < 0 ? 1 : -1));
}, { passive: true });

const photos = [...new Set([8,40,33,34,11,7,19,41,...Array.from({length:45},(_,i)=>i)])];
const dialog = find('dialog');
let photo = 0;
function showPhoto(index) {
  photo = (index + photos.length) % photos.length;
  find('dialog img').src = photos[photo] + '.jpg';
  if (!dialog.open) dialog.showModal();
}
function loadPhotos() {
  const start = find('.gallery').childElementCount;
  photos.slice(start,start+8).forEach((id,i) => {
    const button = document.createElement('button');
    button.innerHTML = `<img loading="lazy" src="${id}.jpg" alt="Coffee Loft Room — фото ${start+i+1}">`;
    button.onclick = () => showPhoto(start+i);
    find('.gallery').append(button);
  });
  if (find('.gallery').childElementCount === photos.length) find('#more').remove();
}
loadPhotos();
find('#more').onclick = loadPhotos;
find('#close').onclick = () => dialog.close();
find('#back').onclick = () => showPhoto(photo-1);
find('#forward').onclick = () => showPhoto(photo+1);
dialog.onkeydown = event => {
  if (event.key === 'ArrowLeft') showPhoto(photo-1);
  if (event.key === 'ArrowRight') showPhoto(photo+1);
};
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};
function toggleNav(open) {
  find('nav').classList.toggle('open',open);
  find('#burger').setAttribute('aria-expanded',open);
  find('#burger').textContent = open ? '×' : '';
}
find('#burger').onclick = () => toggleNav(!find('nav').classList.contains('open'));
find('nav').onclick = () => toggleNav(false);
