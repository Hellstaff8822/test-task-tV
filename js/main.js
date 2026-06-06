document.addEventListener('DOMContentLoaded', () => {
  let visibleCount = 8; 

  const feedContainer = document.getElementById('feed-container');
  const postCards = Array.from(document.querySelectorAll('.post-card'));
  const loadMoreBtn = document.getElementById('load-more-btn');
  const gridLayoutBtn = document.getElementById('layout-grid-btn');
  const listLayoutBtn = document.getElementById('layout-list-btn');
  const startBtn = document.getElementById('start-date-btn');

  const flatpickrFrom = flatpickr("#date-from-wrapper", {
    wrap: true,
    dateFormat: "d-m-Y",
    allowInput: false,
    onChange: function(selectedDates, dateStr) {
      toggleClearBtn('date-from-wrapper', dateStr);
      flatpickrTo.set('minDate', dateStr || null);
      filterAndRender();
    }
  });

  const flatpickrTo = flatpickr("#date-to-wrapper", {
    wrap: true,
    dateFormat: "d-m-Y",
    allowInput: false,
    onChange: function(selectedDates, dateStr) {
      toggleClearBtn('date-to-wrapper', dateStr);
      flatpickrFrom.set('maxDate', dateStr || null);
      filterAndRender();
    }
  });

  // Toggle clear (X) button inside date inputs
  function toggleClearBtn(wrapperId, dateStr) {
    const wrapper = document.getElementById(wrapperId);
    const clearBtn = wrapper.querySelector('.clear-date-btn');
    if (dateStr) {
      clearBtn.style.display = 'flex';
    } else {
      clearBtn.style.display = 'none';
    }
  }

  function parseDate(dateStr) {
    if (!dateStr) return null;
    const parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
  }

  function filterAndRender() {
    const fromDateStr = document.getElementById('date-from').value;
    const toDateStr = document.getElementById('date-to').value;
    
    const fromDate = parseDate(fromDateStr);
    const toDate = parseDate(toDateStr);

    if (toDate) {
      toDate.setHours(23, 59, 59, 999);
    }

    let matchingCount = 0;
    let visibleRendered = 0;

    postCards.forEach(card => {
      const cardDate = parseDate(card.getAttribute('data-date'));
      let matches = true;

      if (cardDate) {
        if (fromDate && cardDate < fromDate) matches = false;
        if (toDate && cardDate > toDate) matches = false;
      }

      if (matches) {
        matchingCount++;
        if (visibleRendered < visibleCount) {
          card.style.display = '';
          visibleRendered++;
        } else {
          card.style.display = 'none'; 
        }
      } else {
        card.style.display = 'none'; 
      }
    });

    if (visibleRendered < matchingCount) {
      loadMoreBtn.style.display = 'block';
    } else {
      loadMoreBtn.style.display = 'none';
    }
  }

  loadMoreBtn.addEventListener('click', () => {
    visibleCount += 4; 
    filterAndRender();
  });

  gridLayoutBtn.addEventListener('click', () => {
    if (!feedContainer.classList.contains('feed-grid-mode')) {
      feedContainer.classList.add('feed-grid-mode');
      feedContainer.classList.remove('feed-list-mode');
      gridLayoutBtn.classList.add('active');
      listLayoutBtn.classList.remove('active');
    }
  });

  listLayoutBtn.addEventListener('click', () => {
    if (!feedContainer.classList.contains('feed-list-mode')) {
      feedContainer.classList.add('feed-list-mode');
      feedContainer.classList.remove('feed-grid-mode');
      listLayoutBtn.classList.add('active');
      gridLayoutBtn.classList.remove('active');
    }
  });

  startBtn.addEventListener('click', (e) => {
    e.preventDefault();
    flatpickrFrom.setDate("17-02-2016", true);
  });
  filterAndRender();
});
