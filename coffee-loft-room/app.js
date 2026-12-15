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
  const hero = find('#heroPhoto');
  hero.src = id + '.jpg';
  hero.dataset.frame = id;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.animate([{opacity: 0.65}, {opacity: 1}], {duration: 300});
  }
  hero.alt = label;
  [...find('#dots').children].forEach((dot,i) => dot.classList.toggle('current',i === current));
}
slides.forEach(([id,label],i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', label);
  dot.innerHTML = `<img alt="" src="${id}.jpg">`;
  dot.onclick = () => showSlide(i);
  find('#dots').append(dot);
});
showSlide(0);
find('#prev').onclick = () => showSlide(current - 1);
find('#next').onclick = () => showSlide(current + 1);

function enableSwipe(element, move) {
  let start = null;
  element.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  element.addEventListener('touchcancel', () => {
    start = null;
  });
  element.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    const button = event.target.closest('button');
    if (button && Math.hypot(dx, dy) < 10 && event.cancelable) {
      event.preventDefault();
      button.click();
      return;
    }
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    move(dx < 0 ? 1 : -1);
  }, { passive: false });
}
enableSwipe(find('.hero'), step => showSlide(current + step));

const photos = [...new Set([8,40,33,34,11,7,19,41,...Array.from({length:45},(_,i)=>i)])];
const dialog = find('dialog');
const gallery = find('.gallery');
const mobileGallery = matchMedia('(max-width: 740px), (pointer: coarse)');
const posters = find('.promos').querySelectorAll('.poster');
let photo = 0;
const thumbnails = gallery.children;
let collection = thumbnails;
function openViewer(source, index) {
  collection = source;
  dialog.classList.toggle('posters', source === posters);
  showPhoto(index);
}
posters.forEach((button, index) => {
  button.onclick = () => openViewer(posters, index);
});
enableSwipe(dialog, step => showPhoto(photo + step));
function showPhoto(index) {
  photo = (index + collection.length) % collection.length;
  const thumbnail = collection[photo].querySelector('img');
  const enlarged = dialog.querySelector('img');
  enlarged.src = thumbnail.src;
  enlarged.alt = thumbnail.alt;
  if (!dialog.open) dialog.showModal();
}
photos.forEach((id, index) => {
  const button = document.createElement('button');
  button.innerHTML = `<img loading="lazy" src="${id}.jpg" alt="Coffee Loft Room — фото ${index+1}">`;
  button.onclick = () => openViewer(thumbnails, index);
  gallery.append(button);
});
let visiblePhotos = 8;
function updateGallery() {
  gallery.classList.toggle('carousel', mobileGallery.matches);
  [...gallery.children].forEach((button, index) => {
    button.hidden = !mobileGallery.matches && index >= visiblePhotos;
  });
  find('#more').hidden = mobileGallery.matches || visiblePhotos >= photos.length;
}
updateGallery();
mobileGallery.addEventListener('change', updateGallery);
find('#more').onclick = () => {
  visiblePhotos += 8;
  updateGallery();
};
dialog.onclose = () => {
  if (collection === thumbnails && mobileGallery.matches) {
    gallery.scrollLeft = thumbnails[photo].offsetLeft;
  }
};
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
