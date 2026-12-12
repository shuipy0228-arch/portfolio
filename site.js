const filters = document.querySelector('.filters');
if (filters) {
  const work = document.querySelector('#work');
  const cards = [...work.querySelectorAll('article')];
  const options = [...filters.querySelectorAll('button')];
  function select(group) {
    for (const option of options) {
      option.setAttribute('aria-pressed', String(option.dataset.filter === group));
    }
    work.classList.toggle('filtered', group !== 'all');
    for (const card of cards) card.hidden = group !== 'all' && group !== card.dataset.group;
    work.querySelector('[role=status]').textContent =
      '显示 ' + cards.filter(card => !card.hidden).length + ' 个项目';
  }
  for (const option of options) {
    option.addEventListener('click', () => select(option.dataset.filter));
  }
  filters.hidden = false;
}

const modal = document.querySelector('dialog');
if (modal?.showModal) {
  const player = modal.querySelector('video');
  const original = modal.querySelector('.original');
  const message = modal.querySelector('.player-message');
  player.addEventListener('playing', () => { message.textContent = ''; });
  player.addEventListener('error', () => {
    if (modal.open) message.textContent = '当前浏览器无法播放，请尝试打开原视频。';
  });
  for (const link of document.querySelectorAll('[data-demo]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      modal.querySelector('h2').textContent = link.dataset.demo;
      player.setAttribute('aria-label', link.dataset.demo);
      message.textContent = '';
      original.href = player.src = link.href;
      modal.showModal();
      player.play().catch(error => {
        if (!modal.open || error.name === 'AbortError') return;
        message.textContent = error.name === 'NotAllowedError'
          ? '请点击播放器内的播放按钮。'
          : '当前浏览器无法播放，请尝试打开原视频。';
      });
    });
  }
  modal.querySelector('button').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
  });
}
