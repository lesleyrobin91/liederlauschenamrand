// Hamburger nav: mobiles Vollbild-Menü öffnen und schließen
var menuButton = document.querySelector('.hamburger-button');
var mobileMenu = document.querySelector('.mobile-menu');

function setMenu(open) {
  mobileMenu.classList.toggle('is-open', open);
  menuButton.classList.toggle('active', open);
  document.body.classList.toggle('menu-open', open);
  menuButton.innerHTML = open ? '&#10005;' : '&#9776;';
  menuButton.setAttribute('aria-expanded', open);
}

if (menuButton && mobileMenu) {
  // Klick auf ☰ bzw. ✕
  menuButton.addEventListener('click', function () {
    setMenu(!mobileMenu.classList.contains('is-open'));
  });

  // Klick auf einen Menüpunkt schließt das Menü
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  // Escape-Taste schließt das Menü
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenu(false);
  });
}

// Pop-up-Galerie (Lightbox): nur starten, wenn es die Galerie auf der Seite gibt
['lightgallery', 'lightgallery-2'].forEach(function (id) {
  var gallery = document.getElementById(id);
  if (gallery) {
    lightGallery(gallery, {
      download: false,
      speed: 500
    });
  }
});


// Tagesfilter im Programm (Alle Tage / Freitag / Samstag / Sonntag)
var filter = document.getElementById('portfolio-filter');

if (filter) {
  filter.querySelectorAll('span').forEach(function (span) {
    span.addEventListener('click', function () {

      // Markierung vom bisher aktiven Tag entfernen und den geklickten Tag markieren
      var active = filter.querySelector('.active');
      if (active) active.classList.remove('active');
      span.classList.add('active');

      // Text des Tages in einen Klassennamen umwandeln: "Alle Tage" -> "alle-tage"
      var filterVal = span.textContent.trim().replace(/\s+/g, '-').toLowerCase();

      // Jede Kachel zeigen oder verstecken
      document.querySelectorAll('#filterable-gallery .gallery-item').forEach(function (item) {
        var show = filterVal === 'alle-tage' || item.classList.contains(filterVal);
        item.classList.toggle('hidden', !show);
      });
    });
  });
}

// Sticky Header: Header bleibt beim Scrollen oben am Bildschirm
var header = document.getElementById('myHeader');

if (header) {
  var stickyStart = header.offsetTop;
  var ticking = false;

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      header.classList.toggle('sticky', window.pageYOffset > stickyStart);
      ticking = false;
    });
  }, { passive: true });
}