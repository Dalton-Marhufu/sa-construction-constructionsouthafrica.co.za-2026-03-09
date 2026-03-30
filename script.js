document.getElementById('searchForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  document.getElementById('searchResult').textContent = 'Better UX: show a shortlist, not a wall of undifferentiated listings.';
});

document.getElementById('quoteForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  document.getElementById('quoteResult').textContent = 'Request captured. A human would expect fast confirmation and clear next steps here.';
});
