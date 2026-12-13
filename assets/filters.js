
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-cat]')];
  const status = document.querySelector('#filter-status');
  filters.forEach(button => {
    button.addEventListener('click', () => {
      filters.forEach(filter => {
        filter.classList.toggle('active', filter === button);
        filter.setAttribute('aria-pressed', String(filter === button));
      });
      const category = button.dataset.filter;
      cards.forEach(card => {
        card.hidden = category !== 'all' && card.dataset.cat !== category;
      });
      const visible = cards.filter(card => !card.hidden).length;
      status.textContent = visible + (visible === 1 ? ' item shown' : ' items shown');
    });
  });
  document.querySelector('.filters').hidden = false;
