const copyButton = document.querySelector('#copy-citation');
const copyStatus = document.querySelector('#copy-status');
copyButton.addEventListener('click', async () => {
  const citation = document.querySelector('#bibtex').textContent;
  try {
    await navigator.clipboard.writeText(citation);
    copyStatus.textContent = 'BibTeX copied. Replace the placeholders before citing.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('#bibtex'));
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Citation selected. Press Ctrl+C or Command+C to copy.';
  }
});

const filterButtons = document.querySelectorAll('[data-filter]');
const qualitativeCards = document.querySelectorAll('#qualitative-videos .video-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let count = 0;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    qualitativeCards.forEach(card => {
      card.hidden = category !== 'All' && card.dataset.category !== category;
      if (card.hidden) card.querySelector('video').pause();
      else count += 1;
    });
    document.querySelector('#video-count').textContent = category === 'All'
      ? `Showing all ${count} qualitative examples`
      : `Showing ${count} ${category.toLowerCase()} examples`;
  });
});
// Keep the visitor's chosen video audible and pause other clips.
const videos = document.querySelectorAll('video');
videos.forEach(video => video.addEventListener('play', () => {
  videos.forEach(other => { if (other !== video) other.pause(); });
}));
