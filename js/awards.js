(function () {
  var awards = window.SF_AWARDS;
  var featuredContainer = document.querySelector('[data-awards-featured]');
  var galleryContainer = document.querySelector('[data-certificate-gallery]');
  var filterContainer = document.querySelector('[data-award-filters]');
  var archiveContainer = document.querySelector('[data-award-archive]');
  var archiveToggle = document.querySelector('[data-award-toggle]');
  var lightbox = document.querySelector('[data-certificate-lightbox]');

  if (!Array.isArray(awards) || !featuredContainer || !galleryContainer || !filterContainer || !archiveContainer || !archiveToggle || !lightbox) {
    throw new Error('Honors section could not be initialized: required data or markup is missing.');
  }

  var archiveLimit = 6;
  var selectedCategory = 'All';
  var archiveExpanded = false;
  var galleryAwards = awards
    .filter(function (award) { return award.gallery && award.certificateId && award.certificateUrl; })
    .sort(function (a, b) { return b.date.localeCompare(a.date); });
  var currentGalleryIndex = -1;
  var lastPreviewButton = null;
  var fullPreviewUrl = '';

  var lightboxTitle = lightbox.querySelector('[data-lightbox-title]');
  var lightboxImage = lightbox.querySelector('[data-lightbox-image]');
  var lightboxFallback = lightbox.querySelector('[data-lightbox-fallback]');
  var lightboxMeta = lightbox.querySelector('[data-lightbox-meta]');
  var lightboxLink = lightbox.querySelector('[data-lightbox-link]');
  var closeButton = lightbox.querySelector('[data-lightbox-close]');
  var previousButton = lightbox.querySelector('[data-lightbox-previous]');
  var nextButton = lightbox.querySelector('[data-lightbox-next]');

  function byNewest(a, b) {
    return b.date.localeCompare(a.date);
  }

  function formatDate(value) {
    var parts = value.split('-');
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return new Intl.DateTimeFormat('en', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  }

  function createElement(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function createCertificateLink(award, className) {
    if (!award.certificateUrl) {
      return createElement('span', 'certificate-unavailable', 'Certificate link unavailable');
    }

    var link = createElement('a', className || 'certificate-drive-link', 'View Certificate');
    link.href = award.certificateUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function createUnavailablePreview(text) {
    var fallback = createElement('span', 'certificate-fallback', text || 'Preview unavailable');
    fallback.setAttribute('role', 'status');
    return fallback;
  }

  function createPreviewButton(award, galleryIndex, className) {
    var button = createElement('button', className, '');
    button.type = 'button';
    button.setAttribute('aria-label', 'Open certificate preview: ' + award.title);

    if (!award.previewUrl) {
      button.disabled = true;
      button.appendChild(createUnavailablePreview('Preview unavailable'));
      return button;
    }

    var image = document.createElement('img');
    image.src = award.previewUrl;
    image.alt = 'Certificate preview: ' + award.title;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', function () {
      image.replaceWith(createUnavailablePreview('Preview unavailable'));
    });
    button.appendChild(image);
    button.appendChild(createElement('span', 'certificate-preview-label', 'View Certificate'));
    button.addEventListener('click', function () {
      openLightbox(galleryIndex, button);
    });
    return button;
  }

  function createFeaturedCard(award, index) {
    var card = createElement('article', 'award-featured-card' + (index === 0 ? ' award-featured-card--lead' : ''));
    var galleryIndex = galleryAwards.findIndex(function (item) { return item.id === award.id; });

    if (galleryIndex >= 0) {
      card.appendChild(createPreviewButton(award, galleryIndex, 'award-featured-preview'));
    } else {
      card.appendChild(createUnavailablePreview('Certificate preview unavailable'));
    }

    var content = createElement('div', 'award-featured-content');
    content.appendChild(createElement('p', 'award-category', award.category));
    content.appendChild(createElement('h3', 'award-title', award.title));
    content.appendChild(createElement('p', 'award-issuer', award.issuer));

    var date = createElement('time', 'award-date', formatDate(award.date));
    date.dateTime = award.date;
    content.appendChild(date);

    if (award.description) {
      content.appendChild(createElement('p', 'award-description', award.description));
    }

    content.appendChild(createCertificateLink(award));
    card.appendChild(content);
    return card;
  }

  function createGalleryItem(award, index) {
    var figure = createElement('figure', 'certificate-gallery-item');
    figure.appendChild(createPreviewButton(award, index, 'certificate-gallery-preview'));

    var caption = createElement('figcaption', 'certificate-gallery-caption');
    caption.appendChild(createElement('span', 'certificate-gallery-title', award.title));
    caption.appendChild(createCertificateLink(award));
    figure.appendChild(caption);
    return figure;
  }

  function renderFeatured() {
    awards.filter(function (award) { return award.featured; })
      .sort(byNewest)
      .forEach(function (award, index) {
        featuredContainer.appendChild(createFeaturedCard(award, index));
      });
  }

  function renderGallery() {
    galleryAwards.forEach(function (award, index) {
      galleryContainer.appendChild(createGalleryItem(award, index));
    });
  }

  function renderFilters() {
    var requiredCategories = [
      'Scholarships',
      'Competitions',
      'Academic Recognition',
      'Leadership',
      'Community & Volunteering'
    ];
    var categories = requiredCategories.slice();

    awards.forEach(function (award) {
      if (categories.indexOf(award.category) === -1) categories.push(award.category);
    });

    ['All'].concat(categories).forEach(function (category, index) {
      var button = createElement('button', 'honors-filter', category);
      button.type = 'button';
      button.dataset.category = category;
      button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
      button.addEventListener('click', function () {
        selectedCategory = category;
        archiveExpanded = false;
        filterContainer.querySelectorAll('.honors-filter').forEach(function (filter) {
          filter.setAttribute('aria-pressed', filter === button ? 'true' : 'false');
        });
        renderArchive();
      });
      filterContainer.appendChild(button);
    });
  }

  function createArchiveEntry(award) {
    var item = createElement('li', 'honors-archive-entry');
    var date = createElement('time', 'honors-archive-date', formatDate(award.date));
    date.dateTime = award.date;
    item.appendChild(date);

    var details = createElement('div', 'honors-archive-details');
    details.appendChild(createElement('h4', 'honors-archive-title', award.title));
    details.appendChild(createElement('p', 'honors-archive-issuer', award.issuer));
    item.appendChild(details);

    var meta = createElement('div', 'honors-archive-meta');
    meta.appendChild(createElement('span', 'award-category', award.category));
    meta.appendChild(createCertificateLink(award));
    item.appendChild(meta);
    return item;
  }

  function renderArchive() {
    var matchingAwards = awards
      .filter(function (award) {
        return selectedCategory === 'All' || award.category === selectedCategory;
      })
      .sort(byNewest);
    var visibleAwards = archiveExpanded ? matchingAwards : matchingAwards.slice(0, archiveLimit);

    archiveContainer.replaceChildren();
    visibleAwards.forEach(function (award) {
      archiveContainer.appendChild(createArchiveEntry(award));
    });

    archiveToggle.hidden = matchingAwards.length <= archiveLimit;
    archiveToggle.textContent = archiveExpanded ? 'Show Less' : 'View All Honors';
    archiveToggle.setAttribute('aria-expanded', archiveExpanded ? 'true' : 'false');
  }

  function updateLightbox() {
    var award = galleryAwards[currentGalleryIndex];
    if (!award) return;

    lightboxTitle.textContent = award.title;
    lightboxMeta.textContent = award.issuer + ' · ' + formatDate(award.date) + ' · ' + award.category;
    lightboxLink.href = award.certificateUrl;
    lightboxImage.hidden = false;
    lightboxFallback.hidden = true;
    fullPreviewUrl = 'https://drive.google.com/thumbnail?id=' + award.certificateId + '&sz=w2400';
    lightboxImage.src = fullPreviewUrl;
    lightboxImage.alt = 'Full certificate preview: ' + award.title;
    previousButton.disabled = galleryAwards.length < 2;
    nextButton.disabled = galleryAwards.length < 2;
  }

  function openLightbox(index, trigger) {
    if (index < 0 || !galleryAwards[index]) return;
    currentGalleryIndex = index;
    lastPreviewButton = trigger;
    updateLightbox();
    lightbox.showModal();
    closeButton.focus();
  }

  function moveLightbox(direction) {
    currentGalleryIndex = (currentGalleryIndex + direction + galleryAwards.length) % galleryAwards.length;
    updateLightbox();
  }

  lightboxImage.addEventListener('error', function () {
    lightboxImage.hidden = true;
    lightboxFallback.hidden = false;
  });
  closeButton.addEventListener('click', function () { lightbox.close(); });
  previousButton.addEventListener('click', function () { moveLightbox(-1); });
  nextButton.addEventListener('click', function () { moveLightbox(1); });
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', function () {
    if (lastPreviewButton && document.contains(lastPreviewButton)) lastPreviewButton.focus();
  });
  lightbox.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      lightbox.close();
    }
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  });
  archiveToggle.addEventListener('click', function () {
    archiveExpanded = !archiveExpanded;
    renderArchive();
  });

  renderFeatured();
  renderGallery();
  renderFilters();
  renderArchive();
})();
