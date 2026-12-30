const photos = document.querySelectorAll('.days button');
const snapshot = document.querySelector('figure img');
const caption = document.querySelector('figcaption');

for (const button of photos) {
  button.addEventListener('click', () => {
    for (const item of photos) item.setAttribute('aria-pressed', String(item === button));
    const photo = button.querySelector('img');
    snapshot.src = photo.src;
    snapshot.alt = photo.alt;
    const day = document.createElement('span');
    day.textContent = '6월 ' + button.querySelector('span').textContent + '일';
    caption.replaceChildren(day, photo.alt);
  });
}
