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

const originals = {
  6: '6.jpg 1350w, https://avatars.mds.yandex.net/get-altay/13063086/2a00000193ac57506e8ba84105cd535e826e/orig 3024w',
  7: '7.jpg 1350w, https://avatars.mds.yandex.net/get-altay/13941727/2a00000193abcd84eaef2bfbe747f15589bc/orig 3024w',
  8: '8.jpg 1350w, https://avatars.mds.yandex.net/get-altay/14190752/2a000001922e82c3d7bb270a335600e253ce/orig 3024w',
  11: '11.jpg 1350w, https://avatars.mds.yandex.net/get-altay/14396200/2a00000193ac58093ec254ebb142f5a2e870/orig 3024w',
  12: '12.jpg 1136w, https://avatars.mds.yandex.net/get-altay/13294935/2a00000193abc235bb9efc593c9cf7747dbe/orig 2336w',
  13: '13.jpg 1350w, https://avatars.mds.yandex.net/get-altay/13797017/2a000001922e826a6644f8eef0177f80299f/orig 3024w',
  14: '14.jpg 1382w, https://avatars.mds.yandex.net/get-altay/13322921/2a00000193abc236a74d17916c80e3597be1/orig 3024w',
  15: '15.jpg 1350w, https://avatars.mds.yandex.net/get-altay/10242164/2a00000193abc4b7ce08810d8f2ff5a1bf44/orig 3024w',
  18: '18.jpg 1350w, https://avatars.mds.yandex.net/get-altay/14021521/2a00000193abc4b723132530d1b4da314e9f/orig 3024w',
  20: '20.jpg 1350w, https://avatars.mds.yandex.net/get-altay/14090612/2a00000193abcd84f8431aa5539bbba0d360/orig 3024w',
  21: '21.jpg 976w, https://avatars.mds.yandex.net/get-altay/14097168/2a00000193abc4b7659824e3c47a67fe735e/orig 2185w',
  22: '22.jpg 1350w, https://avatars.mds.yandex.net/get-altay/10373230/2a000001923de8f5c8cd207f3845284ef841/orig 3000w',
  23: '23.jpg 1350w, https://avatars.mds.yandex.net/get-altay/15265650/2a0000019485db436c4bc458d89ea07147c0/orig 3024w',
  24: '24.jpg 1012w, https://avatars.mds.yandex.net/get-altay/13525210/2a00000194827a805dd94b2f19d1e725a827/orig 1080w',
  25: '25.jpg 1350w, https://avatars.mds.yandex.net/get-altay/13951679/2a00000194328d76ede63637b235b7279acc/orig 3024w',
  26: '26.jpg 1350w, https://avatars.mds.yandex.net/get-altay/13947802/2a00000194033ab8cdb3505f9e23f618f457/orig 2316w',
  27: '27.jpg 1355w, https://avatars.mds.yandex.net/get-altay/14110197/2a00000193d3d91c60120dc5f7c740e567d1/orig 3072w',
  39: '39.jpg 1350w, https://avatars.mds.yandex.net/get-altay/13719877/2a00000192c018f04cd5a860ac65ca8bdd2b/orig 3024w',
  40: '40.jpg 1350w, https://avatars.mds.yandex.net/get-altay/13052575/2a00000192c018c2f8718a97c2ed00b672d2/orig 3024w',
  43: '43.jpg 1350w, https://avatars.mds.yandex.net/get-altay/14307348/2a00000192a5466f469460ff508e74715c43/orig 5712w',
  44: '44.jpg 1350w, https://avatars.mds.yandex.net/get-altay/13052575/2a00000192a54626e645f198a71bbc4f6a64/orig 5712w'
};
function setPhoto(image, id, displaySize) {
  image.onerror = null;
  image.removeAttribute('srcset');
  image.src = id + '.jpg';
  if (!originals[id]) return;
  image.sizes = displaySize;
  image.onerror = () => {
    image.onerror = null;
    image.removeAttribute('srcset');
    image.src = id + '.jpg';
  };
  image.srcset = originals[id];
}

const slides = [[41,'Латте и круассан'],[1,'Бариста за стойкой'],[34,'Столики в зале'],[7,'Кофе и десерт']];
let current = 0;
function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const [id, label] = slides[current];
  const hero = find('#heroPhoto');
  setPhoto(hero, id, '(max-width:740px) 100vw, 56vw');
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
  if (collection === thumbnails) setPhoto(enlarged, photos[photo], '88vw');
  else {
    enlarged.onerror = null;
    enlarged.removeAttribute('srcset');
    enlarged.src = thumbnail.src;
  }
  enlarged.alt = thumbnail.alt;
  if (!dialog.open) dialog.showModal();
}
photos.forEach((id, index) => {
  const button = document.createElement('button');
  button.innerHTML = `<img loading="lazy" src="${id}.jpg" alt="Coffee Loft Room — фото ${index+1}">`;
  setPhoto(button.querySelector('img'), id, '(max-width:740px) 82vw, 44vw');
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

const reviewList = find('#guest-list');
const [previousReview, nextReview] = document.querySelectorAll('.review-controls button');
function updateReviewButtons() {
  previousReview.disabled = reviewList.scrollLeft <= 1;
  nextReview.disabled = reviewList.scrollLeft + reviewList.clientWidth >= reviewList.scrollWidth - 1;
}
function scrollReviews(direction) {
  const [first, second] = reviewList.children;
  reviewList.scrollBy({
    left: direction * (second.offsetLeft - first.offsetLeft),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
}
previousReview.onclick = () => scrollReviews(-1);
nextReview.onclick = () => scrollReviews(1);
reviewList.addEventListener('scroll', updateReviewButtons);
new ResizeObserver(updateReviewButtons).observe(reviewList);
updateReviewButtons();
