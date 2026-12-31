/* ==========================================================================
   Favour Abaye · portfolio script (shared by index.html and videos.html)
   The two things you'll edit most are right here at the top.
   ========================================================================== */

// Your booking link. Changing it here updates every "Book a call" button on both pages.
const BOOKING_LINK = 'https://cal.com/favourabaye/intro-call';

/* --------------------------------------------------------------------------
   HOW TO ADD A NEW VIDEO
     1. Drop the file into /videos.
     2. Copy the line below into the list and fill it in:

  { date: '2027-01-11', title: 'My new video', file: 'my-new-video.mp4', label: 'AI support', problem: '…', did: '…', skill: '…' },

   That's all. The order, the counts, the "New" tag, the length and the cover (a frame 2 seconds in) sort themselves out.
   - label is one of: AI support · Troubleshooting · Bugs & triage · Customer care
   - date is never shown. It sets the order, and "New" shows on the two newest videos for 21 days.
   - If a text needs an apostrophe, use a curly one (’) so it doesn't end the text early.
   Optional extras, which make a card load a little faster: length: '1:18', cover: 'images/my-new-video-poster.jpg'
   Other options: slug sets the link name (videos.html#slug) if you don't want it made from the title;
   place: 'early' lists it under "Where I started"; place: 'hero' keeps it off the Videos page (for a showreel).
   -------------------------------------------------------------------------- */
const VIDEOS = [
  { date: '2027-01-07', title: 'You asked, we shipped', file: 'Bloomly-You-asked-we-shipped-2026-12-30-00.18.mp4', label: 'Customer care', problem: '48 customers asked for an easier way to start fresh in the new year.', did: 'Put the request on the feedback board, linked all 48 tickets, told each person when it shipped, and updated the help article so the AI agent gives the new answer.', skill: 'Closing the feedback loop', length: '1:18', cover: 'images/you-asked-we-shipped-poster.jpg' },
  { date: '2027-01-04', title: 'Back to 200 tickets', file: 'Bloomly-Back-to-200-tickets-2026-12-25-16.24.mp4', label: 'AI support', problem: 'After the holidays, 200 tickets the AI agent couldn’t answer were waiting.', did: 'Sorted them by urgency, grouped repeat questions and worked the queue down to zero.', skill: 'Triage after a break', length: '1:28', cover: 'images/back-to-200-tickets-poster.jpg' },
  { date: '2026-12-24', title: 'Jane’s year in bloom', file: 'Bloomly-Janes-year-in-bloom-2026-12-19-18.44.mp4', label: 'Customer care', problem: 'A holiday story about one loyal customer.', did: 'Looked back on Jane’s year with Bloomly: a 416-day streak and 3,580 pages read.', skill: 'Seeing the person behind the tickets', length: '1:10', cover: 'images/janes-year-in-bloom-poster.jpg' },
  { date: '2026-12-21', title: 'Read the error, not the panic', file: 'Bloomly-Read-the-error-not-the-panic-2026-12-18-18.32.mp4', label: 'Troubleshooting', problem: 'A customer sees an error code and panics.', did: 'Read what the code really means (401, 403, 404, 429, 500) and turned it into a calm next step.', skill: 'Reading errors and HTTP status codes', length: '1:35', cover: 'images/read-the-error-not-the-panic-poster.jpg' },
  { date: '2026-12-17', title: 'Will the real Jane please stand up?', file: 'Bloomly-Will-the-real-Jane-please-stand-up-2026-12-13-21.23.mp4', label: 'Customer care', problem: 'Someone pretending to be Jane tried to get into her account.', did: 'Checked identity before changing anything and protected the real Jane.', skill: 'Account security', length: '1:35', cover: 'images/will-the-real-jane-please-stand-up-poster.jpg' },
  { date: '2026-12-14', title: 'One bug, 40 tickets', file: 'Bloomly-One-bug-40-tickets-2026-12-13-02.57.mp4', label: 'Bugs & triage', problem: 'One bug sent 40 customers to support at once.', did: 'Spotted the pattern, grouped the tickets, sent engineering one clear report and updated everyone when it was fixed.', skill: 'Incident handling', length: '1:33', cover: 'images/one-bug-40-tickets-poster.jpg' },
  { date: '2026-12-10', title: 'How to say no', file: 'Bloomly-How-to-say-no-2026-12-06-21.49.mp4', label: 'Customer care', problem: 'A customer asked for something Bloomly can’t do.', did: 'Said no clearly and kindly, explained why, and offered the best alternative.', skill: 'Saying no without losing the customer', length: '1:30', cover: 'images/how-to-say-no-poster.jpg' },
  { date: '2026-12-07', title: 'When the AI gets it wrong', file: 'Bloomly-When-the-AI-gets-it-wrong-2026-12-05-16.43.mp4', label: 'AI support', problem: 'Bloomly’s AI agent gave a customer the wrong answer.', did: 'Caught it, put it right for the customer, then fixed the gap in the help content so the AI answers correctly next time.', skill: 'Checking AI answers and closing knowledge gaps', length: '1:20', cover: 'images/when-the-ai-gets-it-wrong-poster.jpg' },
  { date: '2026-11-26', title: 'Bloomly not syncing? Fix it in 4 checks', file: 'not-syncing-4-checks.mp4', label: 'Troubleshooting', problem: 'Habits weren’t syncing between phone and laptop.', did: 'Four checks in the right order, quickest first.', skill: 'Step-by-step troubleshooting', length: '1:16', cover: 'images/not-syncing-4-checks-poster.jpg', slug: 'not-syncing-4-checks' },
  { date: '2026-11-23', title: 'From ticket to fix', file: 'from-ticket-to-fix.mp4', label: 'Bugs & triage', problem: 'A customer reported a bug.', did: 'Reproduced it, wrote a clear report for engineering, followed it to the fix and told the customer.', skill: 'Bug reporting', length: '1:29', cover: 'images/from-ticket-to-fix-poster.jpg' },

  // Where I started
  { title: 'How to reset your password', file: 'reset-password.mp4', line: 'Back into your account in four quick steps.', length: '0:42', cover: 'images/reset-password-poster.jpg', slug: 'reset-password', place: 'early' },
  { title: 'How to update your payment method', file: 'update-payment.mp4', line: 'Switch to a new card in four quick steps.', length: '0:42', cover: 'images/update-payment-poster.jpg', slug: 'update-payment', place: 'early' },
  { title: 'How to track your order', file: 'track-order.mp4', line: 'See where your parcel is in four quick steps.', length: '0:42', cover: 'images/track-order-poster.jpg', slug: 'track-order', place: 'early' }
];

/* ==========================================================================
   THE BOOKSHELF (Off the clock). One line per book, in shelf order.
   Put the cover in /images/books, and give its real width and height in "size".
   Leave "cover" out and a plain cover with the title and author is shown instead.
   The spine: "lettering" is script, hand, roman, serif or deco, whichever is closest to the cover.
   Colours come from the cover: "colour" (the spine), "ink" (title), "ink2" (author), "band" (the stripes).
   ========================================================================== */
const BOOKS = [
  { title: 'Courting Morrow Little', author: 'Laura Frantz', cover: 'images/books/courting-morrow-little.jpg', size: [500, 773], lettering: 'script', colour: '#7B1F2D', ink: '#F7E9CF', ink2: '#EBC784', band: '#B98A45' },
  { title: 'The Winter Sea', author: 'Susanna Kearsley', cover: 'images/books/the-winter-sea.jpg', size: [648, 1000], lettering: 'roman', colour: '#1C3B40', ink: '#F2E6C8', ink2: '#E9D3A2', band: '#7E1D17' },
  { title: 'A Voice in the Wind', author: 'Francine Rivers', cover: 'images/books/a-voice-in-the-wind.jpg', size: [333, 500], lettering: 'roman', colour: '#5A3A26', ink: '#F3DDA6', ink2: '#F3DDA6', band: '#8E2A26' },
  { title: 'From Sand and Ash', author: 'Amy Harmon', cover: 'images/books/from-sand-and-ash.jpg', size: [333, 500], lettering: 'serif', colour: '#3F3A28', ink: '#F4EBCF', ink2: '#E3C777', band: '#7A1E24' },
  { title: 'A Hundred Summers', author: 'Beatriz Williams', cover: 'images/books/a-hundred-summers.jpg', size: [252, 380], lettering: 'deco', colour: '#1B7377', ink: '#FFFFFF', ink2: '#F6E9BE', band: '#E3D5A5' },
  { title: 'Spinning the Moon', author: 'Karen White', cover: 'images/books/spinning-the-moon.jpg', size: [467, 700], lettering: 'script', colour: '#17332E', ink: '#F0CC62', ink2: '#F0CC62', band: '#4B3B7C' },
  { title: 'The Wood’s Edge', author: 'Lori Benton', cover: 'images/books/the-woods-edge.jpg', size: [326, 500], lettering: 'serif', colour: '#96482A', ink: '#FBEFD9', ink2: '#FBEFD9', band: '#86AAB8', oneLine: true },
  { title: 'Where Hope Begins', author: 'Catherine West', cover: 'images/books/where-hope-begins.jpg', size: [480, 732], lettering: 'hand', colour: '#34508F', ink: '#FFFFFF', ink2: '#DCE6FA', band: '#E6D9A6' },
  { title: 'A Walk Along the Beach', author: 'Debbie Macomber', cover: 'images/books/a-walk-along-the-beach.jpg', size: [329, 500], lettering: 'roman', colour: '#5C62A8', ink: '#FFFFFF', ink2: '#FFFFFF', band: '#E0C08F' },
  { title: 'Every Storm', author: 'Lori Wick', cover: 'images/books/every-storm.jpg', size: [307, 475], lettering: 'hand', colour: '#DDB2AE', ink: '#86192F', ink2: '#202F58', band: '#B96A72', oneLine: true },
];

/* ==========================================================================
   Everything below runs the site. You shouldn't need to change it.
   ========================================================================== */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => motion.matches;
  const EASE = 'cubic-bezier(.22,.7,.3,1)';
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  // Fill in what the list leaves out, and sort by date, newest first.
  VIDEOS.forEach((v) => {
    v.slug = v.slug || v.title.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    v.src = 'videos/' + encodeURIComponent(v.file);
  });
  const mainVideos = VIDEOS.filter((v) => !v.place).sort((a, b) => (a.date < b.date ? 1 : -1));
  const NEW_DAYS = 21;
  const isNew = (v) => mainVideos.indexOf(v) < 2 && !v.place && Date.now() - new Date(v.date + 'T00:00:00') < (NEW_DAYS + 1) * 864e5;
  const earlyVideos = VIDEOS.filter((v) => v.place === 'early');
  const isVideosPage = !!$('#video-grid');

  $$('[data-link="booking"]').forEach((a) => { a.href = BOOKING_LINK; });
  $$('[data-count="main"]').forEach((el) => { el.textContent = mainVideos.length; });
  $$('[data-count="all"]').forEach((el) => { el.textContent = mainVideos.length + earlyVideos.length; });

  $$('[data-count="products"]').forEach((el) => { el.textContent = $$('.sticker').length; });

  /* ---------- Phone menu ---------- */
  const menuBtn = $('.menu-btn'), nav = $('#nav');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', open);
    nav.classList.toggle('is-open', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.site-header')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Videos page: build the cards from the list ---------- */
  const TAGS = { 'AI support': 'tag-ai', 'Troubleshooting': 'tag-fix', 'Bugs & triage': 'tag-bug', 'Customer care': '' };
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const card = (v) => `
    <article class="vcard" id="card-${v.slug}" data-label="${esc(v.label || '')}" data-reveal>
      <div class="cover">
        ${v.cover ? `<img src="${v.cover}" alt="" width="960" height="540" loading="lazy">` : ''}
        <span class="play">${icon('play')}</span>
        <span class="stamp" aria-hidden="true">Resolved ✓</span>
        <span class="length"><span class="sr-only">Length </span><span data-length>${v.length || ''}</span></span>
      </div>
      <div class="vcard-body">
        ${v.label ? `<div class="vcard-tags"><span class="tag ${TAGS[v.label] || ''}">${esc(v.label)}</span>${isNew(v) ? '<span class="sticky">New</span>' : ''}</div>` : ''}
        <h3><button type="button" data-video="${v.slug}" aria-haspopup="dialog">${esc(v.title)}</button></h3>
        <p>${esc(v.line || v.problem)}</p>
      </div>
    </article>`;

  if (isVideosPage) {
    const grid = $('#video-grid'), live = $('#filter-status');
    grid.innerHTML = mainVideos.map(card).join('');
    $('#early-grid').innerHTML = earlyVideos.map(card).join('');

    // No cover or length in the list? Read them from the video itself, once its card is near the screen.
    const lookUp = new IntersectionObserver((entries) => entries.filter((en) => en.isIntersecting).forEach((en) => {
      lookUp.unobserve(en.target);
      const v = VIDEOS.find((x) => 'card-' + x.slug === en.target.id), video = document.createElement('video');
      video.muted = video.playsInline = true;
      video.preload = 'metadata';
      video.tabIndex = -1;
      video.addEventListener('loadedmetadata', () => {
        const s = Math.round(video.duration);
        v.length = v.length || `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        $('[data-length]', en.target).textContent = v.length;
      });
      video.src = v.src + '#t=2';
      if (!v.cover) $('.cover', en.target).prepend(video);
    }), { rootMargin: '300px' });
    [...mainVideos, ...earlyVideos].filter((v) => !v.cover || !v.length).forEach((v) => lookUp.observe(document.getElementById('card-' + v.slug)));

    // Filter chips: cards that stay slide to their new place, cards that return fade in.
    $('.filters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter');
      if (!btn) return;
      const label = btn.dataset.filter, cards = $$('.vcard', grid);
      $$('.filter').forEach((b) => b.setAttribute('aria-pressed', b === btn));
      const before = new Map(cards.filter((c) => !c.hidden).map((c) => [c, c.getBoundingClientRect()]));
      cards.forEach((c) => {
        c.getAnimations().forEach((a) => a.cancel());
        c.classList.remove('is-waiting', 'is-arriving');
        c.hidden = label !== 'All' && c.dataset.label !== label;
      });
      const shown = cards.filter((c) => !c.hidden);
      if (!still()) {
        shown.forEach((c) => {
          const from = before.get(c), to = c.getBoundingClientRect();
          const frames = from
            ? [{ transform: `translate(${from.left - to.left}px,${from.top - to.top}px)` }, { transform: 'none' }]
            : [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }];
          c.animate(frames, { duration: 380, easing: EASE });
        });
      }
      live.textContent = `Showing ${shown.length} ${shown.length === 1 ? 'video' : 'videos'}`;
    });
  }

  /* ---------- Pop-up player ---------- */
  document.body.insertAdjacentHTML('beforeend', `
    <dialog class="player" aria-labelledby="player-title">
      <div class="player-panel">
        <div class="player-head">
          <h2 class="player-title" id="player-title"></h2>
          <button type="button" class="player-btn" id="player-copy" aria-label="Copy link">${icon('link')}<span class="copy-word">Copy link</span></button>
          <button type="button" class="player-btn" id="player-close" aria-label="Close video">${icon('close')}</button>
        </div>
        <div class="player-stage"></div>
        <dl class="player-notes">
          <div><dt>The problem</dt><dd data-note="problem"></dd></div>
          <div><dt>What support did</dt><dd data-note="did"></dd></div>
          <div><dt>Skill shown</dt><dd data-note="skill"></dd></div>
        </dl>
        <p class="sr-only" role="status" id="player-status"></p>
      </div>
    </dialog>`);
  const player = $('.player'), panel = $('.player-panel'), stage = $('.player-stage');
  const copyBtn = $('#player-copy'), copyWord = $('.copy-word'), status = $('#player-status');
  let current = null, opener = null, copyTimer;

  // The transform that puts the panel exactly over the card it came from.
  const overOpener = () => {
    const box = opener && (opener.closest('.vcard, .feature, .row, .attach') || opener);
    if (!box || !box.isConnected) return null;
    const from = box.getBoundingClientRect(), to = panel.getBoundingClientRect();
    if (!from.width || from.bottom < 0 || from.top > innerHeight) return null;
    const x = from.left + from.width / 2 - to.left - to.width / 2;
    const y = from.top + from.height / 2 - to.top - to.height / 2;
    return `translate(${x}px,${y}px) scale(${from.width / to.width},${from.height / to.height})`;
  };

  function openVideo(slug, from) {
    const v = VIDEOS.find((x) => x.slug === slug);
    if (!v || player.open) return false;
    current = v;
    opener = from;
    $('#player-title').textContent = v.title;
    $('.player-notes').hidden = !v.problem;
    $$('[data-note]').forEach((dd) => { dd.textContent = v[dd.dataset.note] || ''; });
    resetCopy();

    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    if (v.cover) video.poster = v.cover;
    video.src = v.src;
    video.setAttribute('aria-label', v.title);
    stage.replaceChildren(video);

    root.classList.add('is-locked');
    player.showModal();
    player.scrollTop = 0;
    $('#player-close').focus({ focusVisible: false });
    if (!still()) {
      const start = overOpener() || 'translateY(16px)';
      panel.animate([{ transform: start, opacity: 0.3 }, { opacity: 1, offset: 0.5 }, { transform: 'none', opacity: 1 }], { duration: 340, easing: EASE });
    }
    // Opened from a shared link, browsers wait for a tap before playing sound: the cover and play button show.
    video.play().catch(() => {});
    if (isVideosPage) history.replaceState(null, '', '#' + slug);
    if (from && from.classList.contains('row')) from.classList.add('is-read');
    return true;
  }

  async function closePlayer() {
    if (!player.open || player.classList.contains('is-closing')) return;
    const video = $('video', stage);
    if (video) video.pause();
    if (!still()) {
      player.classList.add('is-closing');
      const end = overOpener() || 'translateY(16px)';
      await panel.animate([{ transform: 'none', opacity: 1 }, { transform: end, opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {});
    }
    player.close();
  }

  // Runs however the player is closed. Stops the download and puts focus back on the card.
  player.addEventListener('close', () => {
    const video = $('video', stage);
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
    stage.replaceChildren();
    panel.getAnimations().forEach((a) => a.cancel());
    player.classList.remove('is-closing');
    root.classList.remove('is-locked');
    if (isVideosPage) history.replaceState(null, '', location.pathname + location.search);
    if (opener) opener.focus({ preventScroll: true });
    current = opener = null;
  });
  player.addEventListener('cancel', (e) => { e.preventDefault(); closePlayer(); });
  player.addEventListener('click', (e) => { if (e.target === player) closePlayer(); });
  $('#player-close').addEventListener('click', closePlayer);

  function resetCopy() {
    clearTimeout(copyTimer);
    copyWord.textContent = 'Copy link';
    status.textContent = '';
  }
  copyBtn.addEventListener('click', async () => {
    const link = new URL('videos.html#' + current.slug, location.href).href;
    try {
      await navigator.clipboard.writeText(link);
      copyWord.textContent = 'Link copied';
      status.textContent = 'Link copied';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(resetCopy, 2500);
    } catch (e) {
      window.prompt('Copy this link:', link);
    }
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-video]');
    if (!trigger || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (openVideo(trigger.dataset.video, trigger)) e.preventDefault();
  });

  // videos.html#slug opens that video straight away.
  if (isVideosPage) {
    const fromHash = () => {
      const slug = decodeURIComponent(location.hash.slice(1));
      const cardEl = slug && document.getElementById('card-' + slug);
      if (!cardEl || player.open) return;
      cardEl.scrollIntoView({ block: 'center', behavior: 'instant' });
      openVideo(slug, $('button', cardEl));
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  /* ---------- Written samples ---------- */
  const samples = $('.samples');
  if (samples) {
    const phone = window.matchMedia('(max-width: 760px)');
    const show = (id) => {
      $$('.msg', samples).forEach((m) => m.classList.toggle('is-open', m.id === id));
      $$('.sample-row', samples).forEach((r) => r.setAttribute('aria-current', r.dataset.open === id));
    };
    samples.classList.add('is-ready');
    show($('.sample-row', samples).dataset.open);
    samples.addEventListener('click', (e) => {
      const row = e.target.closest('.sample-row');
      if (row) {
        show(row.dataset.open);
        samples.classList.add('show-message');
        document.getElementById(row.dataset.open).focus({ preventScroll: true });
        if (phone.matches) samples.scrollIntoView({ block: 'start' });
      } else if (e.target.closest('.back')) {
        samples.classList.remove('show-message');
        samples.scrollIntoView({ block: 'start' });
        $('.sample-row[aria-current="true"]', samples).focus({ preventScroll: true });
      }
    });
  }

  // Help article: switch between the raw Markdown and the finished article.
  $$('.toggle').forEach((toggle) => {
    const article = toggle.closest('.msg');
    const showView = (view) => {
      $$('[data-view]', toggle).forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view));
      $$('[data-panel]', article).forEach((p) => { p.hidden = p.dataset.panel !== view; });
    };
    toggle.addEventListener('click', (e) => { const b = e.target.closest('[data-view]'); if (b) showView(b.dataset.view); });
    showView('raw');
  });

  /* ---------- Contact form ---------- */
  const form = $('#contact-form');
  if (form) {
    const btn = $('#contact-submit'), btnText = $('span', btn), note = $('#form-status');
    const say = (ok, text) => {
      note.hidden = false;
      note.classList.toggle('is-error', !ok);
      note.textContent = text;
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      for (const name of ['name', 'subject', 'message']) {
        const f = form.elements[name];
        if (!f.value.trim()) { f.value = ''; f.reportValidity(); return; }
      }
      btn.disabled = true;
      btnText.textContent = 'Sending…';
      note.hidden = true;
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (res.ok) {
          form.reset();
          say(true, 'Thank you! Your message has been sent. I’ll reply within 24 hours.');
        } else {
          const data = await res.json().catch(() => ({}));
          const why = data.errors ? ` (${data.errors.map((x) => x.message).join(' ')})` : '';
          say(false, `Sorry, your message couldn’t be sent${why}. Please try again or email me directly.`);
        }
      } catch (err) {
        say(false, 'Sorry, your message couldn’t be sent. Please check your connection and try again, or email me directly.');
      }
      btn.disabled = false;
      btnText.textContent = 'Send';
    });
  }

  /* ---------- Footer year: always the visitor's current year (the year in the HTML is the backup) ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- My current time, in the inbox bar ---------- */
  const clock = $('#inbox-time');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Lagos' });
    const tick = () => { clock.textContent = ` · ${fmt.format(new Date())} in Nigeria`; };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------- Live clock in the Off the clock window: my time in Nigeria, with the seconds counting ---------- */
  const clockNote = $('#clock-note');
  if (clockNote) {
    const date = $('#clock-date'), time = $('#clock-time'), zone = $('#clock-zone');
    const parts = (now, opts) => Object.fromEntries(new Intl.DateTimeFormat('en-GB', opts).formatToParts(now).map((p) => [p.type, p.value]));
    const set = (el, text) => { if (el.textContent !== text) el.textContent = text; };
    const clockTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: 'Africa/Lagos' });
    const tickNote = () => {
      const now = new Date(), same = now.getTimezoneOffset() === -60; // Nigeria is always UTC+1
      const day = parts(now, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Lagos' });
      set(date, `${day.weekday}, ${day.day} ${day.month}`);
      set(time, clockTime.format(now));
      if (same) set(zone, 'We’re in the same time zone!');
      else {
        const d = parts(now, { weekday: 'short', day: 'numeric', month: 'short' });
        set(zone, `That’s my time. Yours: ${d.weekday}, ${d.day} ${d.month} · ${new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(now)}`);
      }
      setTimeout(tickNote, 1000 - (Date.now() % 1000)); // on the second
    };
    tickNote();
    clockNote.hidden = false;
    // On laptop the clock sits centred above the "Asian dramas" tag, wherever that tag lands.
    const tags = $('.otc'), under = $('#otc-dramas');
    const above = new ResizeObserver(() => {
      clockNote.style.setProperty('--x', `${under.offsetLeft + under.offsetWidth / 2 - clockNote.parentElement.offsetLeft}px`);
    });
    [tags, ...tags.children].forEach((el) => above.observe(el)); // also when the fonts arrive and the tags change width
  }

  /* ---------- Bookshelf: a click slides a book out and turns it to show its cover ---------- */
  const shelf = $('.shelf-area');
  if (shelf) {
    const rows = $$('.shelf-row', shelf), HEIGHTS = [282, 296, 274, 290, 270, 286, 300, 276, 294, 272], WIDTHS = [1, .92, 1.08, .94, 1.02, .96, .9, 1, 1.1, .86];
    const spineStyle = (b) => `--c:${b.colour || '#3A4A6B'};--ink:${b.ink || '#F8F3E8'};--ink2:${b.ink2 || b.ink || '#F8F3E8'};--band:${b.band || b.colour || '#3A4A6B'}`;
    const spineClass = (b) => `spine is-${b.lettering || 'serif'}${b.oneLine ? ' is-one-line' : ''}`;
    const spine = (b) => `<span class="spine-title">${b.title}</span><span class="spine-author">${b.author}</span>`;
    // Phones show two shelves: a few more books on the first, because the cake shares the second.
    const split = Math.ceil(BOOKS.length * .6);
    BOOKS.forEach((b, i) => {
      const li = document.createElement('li');
      li.style.cssText = `--w:${WIDTHS[i % 10]};--h:${HEIGHTS[i % 10]}px`;
      if (i === BOOKS.length - 1) li.className = 'is-leaning'; // the last book leans on the cake
      li.innerHTML = `<button type="button" class="book ${spineClass(b)}" style="${spineStyle(b)}" aria-haspopup="dialog">${spine(b)}</button>`;
      li.firstChild.addEventListener('click', () => openBook(b, li.firstChild));
      rows[i < split ? 0 : 1].append(li);
    });
    shelf.hidden = false;

    // Spine lettering: only the letters these books need are downloaded, so it stays small.
    const letters = [...new Set(BOOKS.map((b) => b.title + b.author).join('').replace(/./g, (c) => c + c.toUpperCase() + c.toLowerCase()))].sort().join('');
    const fonts = document.createElement('link');
    fonts.rel = 'stylesheet';
    fonts.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Dancing+Script:wght@600&family=Great+Vibes&family=Josefin+Sans:wght@600&family=Playfair+Display:wght@600&display=swap&text=' + encodeURIComponent(letters);
    document.head.append(fonts);

    document.body.insertAdjacentHTML('beforeend', `
      <dialog class="bookview" aria-labelledby="book-title">
        <div class="book-panel">
          <button type="button" class="player-btn book-close" aria-label="Put the book back">${icon('close')}</button>
          <div class="book-stage"></div>
          <div class="book-info">
            <h2 id="book-title"></h2>
            <p id="book-author"></p>
            <a id="book-link" target="_blank" rel="noopener">See the book <span aria-hidden="true">↗</span><span class="sr-only"> on Goodreads (opens in a new tab)</span></a>
          </div>
        </div>
      </dialog>`);
    const view = $('.bookview'), bookStage = $('.book-stage');
    let from = null, book3d = null, moving = null;

    // Where the book starts: standing on the shelf, spine towards you.
    const shelved = (up = 0) => {
      const r = from.getBoundingClientRect(), to = bookStage.getBoundingClientRect();
      const s = from.offsetHeight / bookStage.offsetHeight, depth = from.offsetWidth;
      const x = r.left + r.width / 2 + depth / 2 - to.left, y = r.top + r.height / 2 - (to.top + to.height / 2) - up;
      return `translate(${x}px,${y}px) rotate(${from.parentElement.classList.contains('is-leaning') ? 8 : 0}deg) perspective(1400px) scale(${s}) rotateY(90deg)`;
    };
    const HOME = 'translate(0px,0px) rotate(0deg) perspective(1400px) scale(1) rotateY(0deg)';

    function openBook(b, button) {
      if (view.open) return;
      from = button;
      const [w, h] = b.size || [320, 500];
      $('#book-title').textContent = b.title;
      $('#book-author').textContent = b.author;
      $('#book-link').href = 'https://www.goodreads.com/search?q=' + encodeURIComponent(`${b.title} ${b.author}`.replace(/’/g, "'"));
      bookStage.style.setProperty('--ratio', w / h);
      bookStage.innerHTML = `<div class="book3d" style="${spineStyle(b)}"><div class="book-face"><span class="plain-title">${b.title}</span><span>${b.author}</span></div><div class="book-side ${spineClass(b)}" aria-hidden="true">${spine(b)}</div></div>`;
      book3d = bookStage.firstChild;
      if (b.cover) {
        // The cover is only downloaded now. If it can't load, the plain cover stays.
        const img = new Image(w, h);
        img.alt = `Cover of ${b.title} by ${b.author}`;
        img.onload = () => { $('.book-face', book3d).replaceChildren(img); };
        img.src = b.cover;
      }
      view.showModal();
      $('.book-close').focus({ focusVisible: false });
      if (still()) return;
      const s = from.offsetHeight / bookStage.offsetHeight;
      book3d.style.setProperty('--d', `${from.offsetWidth / s}px`);
      book3d.style.setProperty('--em', `${parseFloat(getComputedStyle(from).fontSize) / s}px`); // so the spine matches the one on the shelf
      from.classList.add('is-out');
      moving = book3d.animate([{ transform: shelved(), easing: 'ease-out' }, { transform: shelved(46), offset: .28, easing: 'cubic-bezier(.4,0,.2,1)' }, { transform: HOME }], { duration: 800 });
    }

    function closeBook() {
      if (!view.open || view.classList.contains('is-closing')) return;
      if (still()) { view.close(); return; }
      view.classList.add('is-closing');
      const start = moving && moving.playState === 'running' ? getComputedStyle(book3d).transform : HOME;
      if (moving) moving.cancel();
      moving = book3d.animate([{ transform: start, easing: 'cubic-bezier(.4,0,.2,1)' }, { transform: shelved(46), offset: .72, easing: 'ease-in' }, { transform: shelved() }], { duration: 560, fill: 'forwards' });
      moving.onfinish = () => view.close();
    }
    view.addEventListener('close', () => {
      view.classList.remove('is-closing');
      from.classList.remove('is-out');
      bookStage.replaceChildren();
      from.focus({ preventScroll: true });
    });
    view.addEventListener('cancel', (e) => { e.preventDefault(); closeBook(); });
    view.addEventListener('click', (e) => { if (e.target === view) closeBook(); });
    $('.book-close').addEventListener('click', closeBook);

    // The cake lights on hover and focus (styles.css). This adds tapping.
    const cake = $('.cake');
    cake.addEventListener('click', () => cake.classList.add('is-lit'));
    document.addEventListener('click', (e) => { if (!cake.contains(e.target)) cake.classList.remove('is-lit'); });
    cake.addEventListener('blur', () => cake.classList.remove('is-lit'));
    cake.addEventListener('mouseleave', () => cake.classList.remove('is-lit'));
  }

  /* ---------- Scroll animations (each plays once; none with reduced motion) ---------- */
  function countUp(el) {
    const end = Number(el.textContent), t0 = performance.now(), ms = 700;
    const frame = (t) => {
      const p = Math.min((t - t0) / ms, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // About: messages arrive in order as you reach them, with three typing dots before each of mine.
  async function chatInOrder() {
    const items = $$('.said'), pause = (ms) => new Promise((r) => setTimeout(r, ms));
    if (!items.length) return;
    const status = $('#chat-status'), about = status.textContent; // the line under my name shows "typing…" with the dots
    const reached = new Map(items.map((el) => { let go; const p = new Promise((r) => { go = r; }); p.go = go; return [el, p]; }));
    const io = new IntersectionObserver((entries) => entries.filter((en) => en.isIntersecting).forEach((en) => {
      io.unobserve(en.target);
      reached.get(en.target).go();
    }), { rootMargin: '99999px 0px -50px 0px' }); // anything above the screen counts as reached
    items.forEach((el) => { el.classList.add('is-unsent'); io.observe(el); });
    for (const el of items) {
      await reached.get(el);
      const passed = el.getBoundingClientRect().bottom < 0;
      if (!passed && !still() && el.classList.contains('me')) {
        const dots = document.createElement('span');
        dots.className = 'typing';
        dots.setAttribute('aria-hidden', 'true');
        dots.innerHTML = '<i></i><i></i><i></i>';
        el.append(dots);
        el.classList.add('is-typing');
        status.textContent = 'typing…';
        await pause(750);
        status.textContent = about;
        dots.remove();
        el.classList.remove('is-typing');
      }
      el.classList.remove('is-unsent');
      if (!passed && !still()) await pause(el.classList.contains('you') ? 450 : 300);
    }
  }

  // The eyes by "start here": they follow a mouse; on touch screens they glance around and blink.
  let eyesOn = false;
  function eyes() {
    const box = $('.eyes');
    if (!box || eyesOn) return;
    eyesOn = true;
    const pupils = $$('.pupil', box), REACH = { x: 2.8, y: 6.5 }; // how far a pupil can go and stay inside its eye
    const look = (pupil, x, y) => { pupil.style.transform = `translate(${x * REACH.x}px,${y * REACH.y}px)`; };
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let mouse = null;
      const follow = () => {
        const { x: mx, y: my } = mouse;
        mouse = null;
        if (still()) { pupils.forEach((p) => look(p, 0, 0)); return; }
        pupils.forEach((p) => {
          const eye = p.previousElementSibling.getBoundingClientRect();
          const dx = mx - eye.x - eye.width / 2, dy = my - eye.y - eye.height / 2, far = Math.hypot(dx, dy) || 1, pull = Math.min(far / 60, 1);
          look(p, dx / far * pull, dy / far * pull);
        });
      };
      document.addEventListener('mousemove', (e) => {
        if (!mouse) requestAnimationFrame(follow);
        mouse = { x: e.clientX, y: e.clientY };
      }, { passive: true });
      return;
    }
    const glances = [[-1, 0], [1, 0], [0, -1], [0, 0]];
    let i = 0;
    const act = () => {
      if (still()) { pupils.forEach((p) => look(p, 0, 0)); return; }
      const [x, y] = glances[i++ % glances.length];
      pupils.forEach((p) => look(p, x, y));
      if (i % 3 === 0) $$('.eye', box).forEach((e) => e.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.08)' }, { transform: 'scaleY(1)' }], { duration: 220, easing: 'ease-in-out' }));
    };
    setInterval(() => { if (!document.hidden) act(); }, 2600);
  }

  function startAnimations() {
    if (still()) return;

    // Fade up: only things below the screen are hidden first, so nothing visible ever flickers.
    const reveal = new IntersectionObserver((entries) => {
      entries.filter((en) => en.isIntersecting).forEach((en, i) => {
        reveal.unobserve(en.target);
        const wait = i * 60;
        en.target.style.transitionDelay = `${wait}ms`;
        en.target.classList.add('is-arriving');
        en.target.classList.remove('is-waiting');
        setTimeout(() => { en.target.classList.remove('is-arriving'); en.target.style.transitionDelay = ''; }, 500 + wait);
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    $$('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('is-waiting');
      reveal.observe(el);
    });

    const counter = new IntersectionObserver((entries) => {
      entries.filter((en) => en.isIntersecting).forEach((en) => { counter.unobserve(en.target); countUp(en.target); });
    });
    $$('[data-countup]').forEach((el) => counter.observe(el));

    chatInOrder();
    eyes();

    // The "How I work" line draws down to a point 70% of the way down the screen, and never goes back up.
    const thread = $('.thread');
    if (thread) {
      const steps = $$('.step', thread), drawn = steps.map(() => 0);
      thread.classList.add('is-live');
      let queued = false;
      const draw = () => {
        queued = false;
        const point = innerHeight * 0.7, tops = steps.map((s) => s.getBoundingClientRect().top + 30);
        steps.forEach((s, i) => {
          if (point >= tops[i]) s.classList.add('is-reached');
          const gap = (tops[i + 1] || tops[i] + 1) - tops[i];
          drawn[i] = Math.max(drawn[i], Math.min(Math.max((point - tops[i]) / gap, 0), 1));
          s.style.setProperty('--p', drawn[i]);
        });
        if (steps[steps.length - 1].classList.contains('is-reached')) window.removeEventListener('scroll', queue);
      };
      const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
      window.addEventListener('scroll', queue, { passive: true });
      draw();
    }
  }

  /* ---------- Envelope intro: the animation is in styles.css, this handles skipping, tidying up and replaying ---------- */
  const intro = $('.intro-stage'), again = $('#env-again');
  function playIntro(done) {
    let timer;
    const finish = () => {
      clearTimeout(timer);
      root.classList.remove('intro');
      intro.classList.remove('is-skipped');
      intro.removeEventListener('click', skip);
      intro.removeEventListener('animationend', onEnd);
      document.removeEventListener('keydown', onKey);
      done();
    };
    const skip = () => { clearTimeout(timer); intro.classList.add('is-skipped'); timer = setTimeout(finish, 200); };
    const onKey = (e) => { if (e.key === 'Escape') skip(); };
    const onEnd = (e) => { if (e.target === intro) finish(); };
    intro.addEventListener('click', skip);
    intro.addEventListener('animationend', onEnd);
    document.addEventListener('keydown', onKey);
    timer = setTimeout(finish, 7500); // safety net
  }
  if (intro && root.classList.contains('intro')) playIntro(startAnimations);
  else startAnimations();

  if (again) {
    const replay = (e) => {
      e.preventDefault();
      if (still()) return;
      window.scrollTo({ top: 0, behavior: 'instant' });
      root.classList.add('intro');
      playIntro(() => $('.brand').focus({ preventScroll: true, focusVisible: false }));
    };
    again.addEventListener('click', replay);
    again.addEventListener('keydown', (e) => { if (e.key === ' ') replay(e); });
  }
})();
