// Filter buttons for the "More work" grid. Without JavaScript every card stays visible.
(function () {
  var buttons = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('.grid .card');
  var count = document.querySelector('.count');

  function apply(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var tags = (card.getAttribute('data-tags') || '').split(' ');
      var match = filter === 'all' || tags.indexOf(filter) !== -1;
      card.hidden = !match;
      if (match) shown++;
    });
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === filter ? 'true' : 'false');
    });
    count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects';
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
  });
  apply('all');
})();
