/* Small interactive parts of the site. Each part first checks that its
   elements are on the page, so this one file serves every page. */
(function () {
  'use strict';

  function all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  // Email button: the address is put together here, so it never appears as
  // plain text in the HTML that address-harvesting bots read.
  all('a[data-user][data-host]').forEach(function (a) {
    var addr = a.getAttribute('data-user') + '@' + a.getAttribute('data-host');
    a.href = 'mailto:' + addr;
    a.title = addr;
    if (a.hasAttribute('data-show')) a.textContent = addr;
  });

  // "Show earlier news" (home page)
  var newsList = document.getElementById('newslist');
  var moreNews = document.getElementById('morenews');
  if (newsList && moreNews) {
    moreNews.addEventListener('click', function () {
      var open = newsList.classList.toggle('all');
      moreNews.textContent = open ? 'Show fewer' : 'Show earlier news';
      moreNews.setAttribute('aria-expanded', String(open));
    });
  }

  // Selected / All and topic filters (Publications page)
  var filters = document.getElementById('pub-filters');
  if (filters) {
    var pubs = all('#pubs .pub');
    var modeButtons = all('[data-mode]', filters);
    var topicButtons = all('[data-topic]', filters);
    var empty = document.getElementById('pubs-empty');
    var count = document.getElementById('pubs-count');
    var mode = 'all';
    var topic = '*';

    var render = function () {
      var shown = 0;
      pubs.forEach(function (p) {
        var topics = (p.getAttribute('data-topics') || '').split(/\s+/);
        var ok = (mode === 'all' || p.getAttribute('data-selected') === 'true') &&
                 (topic === '*' || topics.indexOf(topic) !== -1);
        p.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      if (count) count.textContent = shown + (shown === 1 ? ' paper' : ' papers');
      modeButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === mode)); });
      topicButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-topic') === topic)); });
    };

    modeButtons.forEach(function (b) {
      b.addEventListener('click', function () { mode = b.getAttribute('data-mode'); render(); });
    });
    topicButtons.forEach(function (b) {
      b.addEventListener('click', function () { topic = b.getAttribute('data-topic'); render(); });
    });
    filters.hidden = false;
    render();
  }

  // BibTeX: show/hide, and copy to the clipboard
  all('[data-bib]').forEach(function (button) {
    var box = document.getElementById(button.getAttribute('aria-controls'));
    if (!box) return;
    button.addEventListener('click', function () {
      box.hidden = !box.hidden;
      button.setAttribute('aria-expanded', String(!box.hidden));
    });
  });
  all('.bib .copy').forEach(function (button) {
    var pre = button.parentNode.querySelector('pre');
    var say = function (text) {
      button.textContent = text;
      setTimeout(function () { button.textContent = 'Copy'; }, 1600);
    };
    var selectText = function () {
      var range = document.createRange();
      range.selectNodeContents(pre);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      say('Selected');
    };
    button.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(pre.textContent).then(function () { say('Copied'); }, selectText);
      } else {
        selectText();
      }
    });
  });

  // Highlight the sidebar link of the section being read: the last section
  // whose top has passed 30% of the window height (or the last one once the
  // page is scrolled to the bottom). Only <section> elements count, so a
  // heading such as "## News" inside a blog post does not.
  var navLinks = all('.nav a[data-section]');
  var sections = navLinks
    .map(function (l) { return document.getElementById(l.getAttribute('data-section')); })
    .filter(function (s) { return s && s.tagName === 'SECTION'; })
    .sort(function (a, b) { return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1; });
  if (sections.length) {
    var queued = false;
    var highlight = function () {
      queued = false;
      var line = window.innerHeight * 0.3;
      var current = sections[0];
      sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) current = s; });
      var root = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        current = sections[sections.length - 1];
      }
      navLinks.forEach(function (l) {
        l.classList.toggle('on', l.getAttribute('data-section') === current.id);
      });
    };
    var queue = function () {
      if (!queued) { queued = true; window.requestAnimationFrame(highlight); }
    };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    highlight();
  }

  // On phones the sidebar links form a row that scrolls sideways: bring the
  // current page's link into view, and fade the edge while more links are hidden.
  var nav = document.querySelector('.nav');
  if (nav) {
    var here = nav.querySelector('[aria-current]');
    if (here && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft += here.getBoundingClientRect().left - nav.getBoundingClientRect().left - 12;
    }
    var fade = function () {
      nav.classList.toggle('fade', nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 4);
    };
    nav.addEventListener('scroll', fade, { passive: true });
    window.addEventListener('resize', fade);
    fade();
  }

  // Local time under the sidebar
  var clock = document.querySelector('.clock[data-tz]');
  if (clock && window.Intl) {
    var out = clock.querySelector('span');
    try {
      var fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: clock.getAttribute('data-tz'), hour: 'numeric', minute: '2-digit'
      });
      var tick = function () { out.textContent = ' · ' + fmt.format(new Date()) + ' local time'; };
      tick();
      setInterval(tick, 30000);
    } catch (err) {
      // Unknown time zone name in _config.yml: keep just the place name.
    }
  }
})();
