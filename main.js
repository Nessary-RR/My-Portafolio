const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const url = card.getAttribute('data-url');
    window.open(url, '_blank');
  });
});