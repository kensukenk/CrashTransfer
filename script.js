const data = JSON.parse(document.querySelector('#video-data').textContent);
const qualitative = data.filter(item => item.group === 'qualitative');
const references = data.filter(item => item.group === 'conditioning');
let category = 'Cut-in';
let sampleIndex = 0;
const player = document.querySelector('#qualitative-player');
const strip = document.querySelector('#sample-strip');
const speed = document.querySelector('#playback-speed');
const categoryButtons = document.querySelectorAll('[data-category]');
function changeVideo(video, item) {
  video.pause();
  video.poster = item.poster;
  video.querySelector('source').src = item.file;
  video.setAttribute('aria-label', item.title);
  video.load();
}
function renderExample() {
  const samples = qualitative.filter(item => item.category === category);
  const item = samples[sampleIndex];
  changeVideo(player, item);
  player.playbackRate = Number(speed.value);
  document.querySelector('#example-title').textContent = item.title;
  document.querySelector('#example-index').textContent = `Example ${sampleIndex + 1} of ${samples.length}`;
  document.querySelector('#gallery-status').textContent = `${item.title}, example ${sampleIndex + 1} of ${samples.length}`;
  strip.setAttribute('aria-label', `Choose a ${category.toLowerCase()} example`);
  // Preserve the focused thumbnail when moving between examples.
  if (strip.dataset.category !== category) {
    strip.replaceChildren(...samples.map((sample, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'sample';
      button.dataset.sample = index;
      const image = document.createElement('img');
      image.src = sample.poster;
      image.alt = '';
      image.loading = 'lazy';
      const label = document.createElement('span');
      label.textContent = sample.title.split(' · ')[0];
      button.append(image, label);
      button.addEventListener('click', () => { sampleIndex = index; renderExample(); });
      return button;
    }));
    strip.dataset.category = category;
    strip.scrollLeft = 0;
  }
  strip.querySelectorAll('button').forEach((button, index) => {
    const selected = index === sampleIndex;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}
categoryButtons.forEach(button => button.addEventListener('click', () => {
  category = button.dataset.category;
  sampleIndex = 0;
  categoryButtons.forEach(other => {
    const selected = other === button;
    other.classList.toggle('selected', selected);
    other.setAttribute('aria-pressed', String(selected));
  });
  renderExample();
}));
document.querySelector('#previous-example').addEventListener('click', () => {
  const count = qualitative.filter(item => item.category === category).length;
  sampleIndex = (sampleIndex + count - 1) % count;
  renderExample();
});
document.querySelector('#next-example').addEventListener('click', () => {
  const count = qualitative.filter(item => item.category === category).length;
  sampleIndex = (sampleIndex + 1) % count;
  renderExample();
});
speed.addEventListener('change', () => { player.playbackRate = Number(speed.value); });
player.addEventListener('loadedmetadata', () => { player.playbackRate = Number(speed.value); });
document.querySelectorAll('[data-reference]').forEach(button => button.addEventListener('click', () => {
  const item = references[Number(button.dataset.reference)];
  changeVideo(document.querySelector('#conditioning-player'), item);
  document.querySelector('#conditioning-caption').textContent = `TC084 · seed 14 · ${item.title} reference`;
  document.querySelectorAll('[data-reference]').forEach(other => {
    other.classList.toggle('selected', other === button);
    other.setAttribute('aria-pressed', String(other === button));
  });
}));
const videos = document.querySelectorAll('video');
videos.forEach(video => video.addEventListener('play', () => {
  videos.forEach(other => { if (other !== video) other.pause(); });
}));
document.querySelector('.more-videos').addEventListener('toggle', event => {
  if (!event.target.open) event.target.querySelectorAll('video').forEach(video => video.pause());
});
document.querySelector('#copy-citation').addEventListener('click', async () => {
  const code = document.querySelector('#bibtex');
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(code.textContent);
    status.textContent = 'BibTeX copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Press Ctrl+C or Command+C to copy.';
  }
});
renderExample();
