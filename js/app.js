(function () {
  'use strict';

  var C = window.INVITE;
  var MENUS = window.MENUS;
  var GROUPS = window.MENU_GROUPS;
  var SITE_URL = 'https://aswinram007.github.io/priyaswin/';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasBackend = typeof C.backendUrl === 'string' && /^https:\/\//.test(C.backendUrl);

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function icon(id, cls) {
    var ns = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(ns, 'svg');
    if (cls) s.setAttribute('class', cls);
    s.setAttribute('aria-hidden', 'true');
    var u = document.createElementNS(ns, 'use');
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  }
  function getPath(obj, path) {
    return path.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, obj);
  }
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  function request(method, payload, query) {
    var url = C.backendUrl + (query ? '?' + query : '');
    var opts = { method: method, redirect: 'follow' };
    // text/plain keeps this a "simple" request, so Google Apps Script needs no CORS preflight
    if (payload) opts.body = JSON.stringify(payload);
    var ctrl = window.AbortController ? new AbortController() : null;
    if (ctrl) { opts.signal = ctrl.signal; setTimeout(function () { ctrl.abort(); }, 15000); }
    return fetch(url, opts).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  /* ---------- fill simple text ---------- */
  document.querySelectorAll('[data-bind]').forEach(function (n) {
    var v = getPath(C, n.getAttribute('data-bind'));
    if (v != null) n.textContent = v;
  });

  /* ---------- music ---------- */
  var audio = $('#bgm');
  var musicBtn = $('#btn-music');
  var TARGET_VOLUME = 0.28;
  var actx = null, gain = null, musicOn = false, resumeOnShow = false;

  function buildAudioGraph() {
    if (actx) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      actx = new AC();
      var src = actx.createMediaElementSource(audio);
      gain = actx.createGain();
      gain.gain.value = 0;
      src.connect(gain);
      gain.connect(actx.destination);
    } catch (e) { actx = null; gain = null; }
  }
  function fadeTo(v, secs) {
    if (gain) {
      var t = actx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(gain.gain.value, t);
      gain.gain.linearRampToValueAtTime(v, t + secs);
      return;
    }
    var start = audio.volume, t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / (secs * 1000));
      try { audio.volume = start + (v - start) * k; } catch (e) { /* iOS: volume is fixed */ }
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  function setMusicBtn() {
    musicBtn.textContent = musicOn ? 'Pause Music' : 'Play Music';
    musicBtn.setAttribute('aria-pressed', musicOn ? 'true' : 'false');
  }
  function startMusic() {
    buildAudioGraph();
    if (actx && actx.state === 'suspended') actx.resume();
    if (!gain) { try { audio.volume = 0; } catch (e) { /* ignore */ } }
    var p = audio.play();
    musicOn = true;
    setMusicBtn();
    if (p && p.then) {
      p.then(function () { fadeTo(TARGET_VOLUME, 2.5); })
       .catch(function () { musicOn = false; setMusicBtn(); });
    } else {
      fadeTo(TARGET_VOLUME, 2.5);
    }
  }
  function stopMusic() {
    musicOn = false;
    setMusicBtn();
    fadeTo(0, 0.5);
    setTimeout(function () { if (!musicOn) audio.pause(); }, 550);
  }
  musicBtn.addEventListener('click', function () { if (musicOn) stopMusic(); else startMusic(); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && musicOn) { resumeOnShow = true; audio.pause(); }
    else if (!document.hidden && resumeOnShow) { resumeOnShow = false; if (musicOn) audio.play().catch(function () {}); }
  });

  /* ---------- landing / envelope ---------- */
  var landing = $('#landing');
  var invite = $('#invite');
  var opening = false;

  function openInvite() {
    if (opening) return;
    opening = true;
    startMusic();
    landing.classList.add('opening');
    setTimeout(function () {
      document.body.classList.remove('is-sealed');
      invite.removeAttribute('aria-hidden');
    }, reduceMotion ? 0 : 550);
    setTimeout(function () {
      landing.hidden = true;
      landing.classList.remove('opening');
      opening = false;
      var b = $('#btn-bless'); if (b) b.focus({ preventScroll: true });
    }, reduceMotion ? 30 : 1250);
  }
  $('#seal').addEventListener('click', openInvite);
  $('#btn-envelope').addEventListener('click', function () {
    landing.hidden = false;
    landing.scrollTop = 0;
    document.body.classList.add('is-sealed');
    invite.setAttribute('aria-hidden', 'true');
    $('#seal').focus({ preventScroll: true });
  });

  /* ---------- blessings & petals ---------- */
  var blessings = null;
  var blessBtn = $('#btn-bless');
  function renderBlessings() {
    var n = $('#bless-count');
    if (blessings == null) { n.textContent = ''; return; }
    if (blessings === 0) n.textContent = 'Be the first to shower blessings';
    else if (blessings === 1) n.textContent = '1 blessing showered by loved ones';
    else n.textContent = blessings.toLocaleString('en-IN') + ' blessings showered by loved ones';
  }
  function petals() {
    if (reduceMotion) return;
    var colours = ['#C6353A', '#E9A209', '#2E8A63', '#D96A8A', '#F7CE72'];
    for (var i = 0; i < 28; i++) {
      var p = el('div', 'petal');
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.background = colours[i % colours.length];
      p.style.animationDuration = (3 + Math.random() * 2.5) + 's';
      p.style.animationDelay = (Math.random() * 0.8) + 's';
      document.body.appendChild(p);
      (function (node) { setTimeout(function () { node.remove(); }, 7000); })(p);
    }
  }
  blessBtn.addEventListener('click', function () {
    blessings = (blessings || 0) + 1;
    renderBlessings();
    $('#bless-toast').hidden = false;
    petals();
    blessBtn.disabled = true;
    setTimeout(function () { blessBtn.disabled = false; }, 1600);
    if (hasBackend) {
      request('POST', { type: 'bless' }).then(function (res) {
        if (res && res.ok && typeof res.blessings === 'number' && res.blessings >= blessings) {
          blessings = res.blessings; renderBlessings();
        }
      }).catch(function () { /* count stays local */ });
    }
  });

  /* ---------- countdown ---------- */
  var target = new Date(C.countdownTo).getTime();
  var cd = {};
  ['d', 'h', 'm', 's'].forEach(function (k) { cd[k] = document.querySelector('[data-cd="' + k + '"]'); });
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function tick() {
    var s = Math.floor((target - Date.now()) / 1000);
    if (isNaN(s)) return;
    if (s <= 0) {
      $('#countdown').hidden = true;
      $('#countdown-done').hidden = false;
      return;
    }
    cd.d.textContent = Math.floor(s / 86400);
    cd.h.textContent = pad(Math.floor((s % 86400) / 3600));
    cd.m.textContent = pad(Math.floor((s % 3600) / 60));
    cd.s.textContent = pad(s % 60);
    setTimeout(tick, 1000 - (Date.now() % 1000));
  }
  tick();

  /* ---------- modals ---------- */
  var lastFocus = null;
  function openModal(m) {
    lastFocus = document.activeElement;
    m.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    var f = m.querySelector('[data-close].icon-btn, .cal-opt, button, a[href]');
    if (f) f.focus({ preventScroll: true });
  }
  function closeModal(m) {
    m.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.querySelectorAll('.modal').forEach(function (m) {
    m.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeModal(m);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal:not([hidden])').forEach(closeModal);
  });

  /* ---------- menu pop-up ---------- */
  var menuModal = $('#menu-modal');
  var currentMenu = null, currentMeal = null;

  function dishNode(d) {
    var row = el('div', 'dish');
    row.appendChild(el('span', 'ta', d[0]));
    row.appendChild(el('span', 'sl', '/'));
    row.appendChild(el('span', 'en', d[1]));
    return row;
  }
  function renderMenu() {
    var m = MENUS[currentMenu];
    $('#menu-sub').textContent = m.sub;
    $('#menu-title').textContent = m.title;
    var tabs = $('#meal-tabs');
    tabs.textContent = '';
    Object.keys(m.meals).forEach(function (name) {
      var b = el('button', 'meal-tab', name);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', name === currentMeal ? 'true' : 'false');
      b.addEventListener('click', function () {
        currentMeal = name; renderMenu();
        $('.menu-scroll', menuModal).scrollTop = 0;
      });
      tabs.appendChild(b);
    });
    $('#meal-name').textContent = currentMeal;
    var list = $('#dish-list');
    list.textContent = '';
    var meal = m.meals[currentMeal];
    var grouped = typeof meal[0][0] === 'string' && GROUPS[meal[0][0]] && Array.isArray(meal[0][1]);
    if (grouped) {
      meal.forEach(function (g) {
        var h = GROUPS[g[0]];
        var box = el('div', 'grp');
        var head = el('div', 'gh');
        head.appendChild(el('span', 'ght', h[0]));
        head.appendChild(el('span', 'ghe', '/ ' + h[1].toUpperCase()));
        head.appendChild(el('span', 'ln'));
        box.appendChild(head);
        g[1].forEach(function (d) { box.appendChild(dishNode(d)); });
        list.appendChild(box);
      });
    } else {
      meal.forEach(function (d) { list.appendChild(dishNode(d)); });
    }
  }
  function openMenu(key) {
    if (!MENUS[key]) return;
    currentMenu = key;
    currentMeal = MENUS[key].defaultMeal && MENUS[key].meals[MENUS[key].defaultMeal] ? MENUS[key].defaultMeal : Object.keys(MENUS[key].meals)[0];
    renderMenu();
    $('.menu-scroll', menuModal).scrollTop = 0;
    openModal(menuModal);
  }

  /* ---------- calendar ---------- */
  var calModal = $('#cal-modal');
  var calVenue = null;

  function istParts(s) { // "2027-02-24T10:00"
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(s);
    return { y: +m[1], mo: +m[2], d: +m[3], h: +m[4], mi: +m[5] };
  }
  function utcStamp(s) {
    var p = istParts(s);
    var t = new Date(Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi) - 330 * 60000);
    return t.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }
  function localStamp(s) { var p = istParts(s); return '' + p.y + pad(p.mo) + pad(p.d) + 'T' + pad(p.h) + pad(p.mi) + '00'; }
  function allEvents(v) {
    var out = [];
    v.days.forEach(function (d) { d.events.forEach(function (e) { out.push(e); }); });
    return out;
  }
  function dayName(s) {
    var p = istParts(s);
    var dt = new Date(Date.UTC(p.y, p.mo - 1, p.d));
    return dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  }
  function scheduleText(v) {
    return allEvents(v).map(function (e) { return e.title + ' · ' + dayName(e.start) + ', ' + e.time; }).join('\n');
  }
  function googleUrl(v) {
    var evs = allEvents(v);
    var dates, extra = '';
    if (v.calendar.allDay) {
      dates = v.calendar.allDay.start.replace(/-/g, '') + '/' + v.calendar.allDay.endExclusive.replace(/-/g, '');
    } else {
      dates = localStamp(evs[0].start) + '/' + localStamp(evs[evs.length - 1].end);
      extra = '&ctz=Asia%2FKolkata';
    }
    var details = scheduleText(v) + '\n\nMaps: ' + v.mapUrl + '\nInvitation: ' + SITE_URL;
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(v.calendar.title) +
      '&dates=' + dates + extra +
      '&location=' + encodeURIComponent(v.name + ', ' + v.region) +
      '&details=' + encodeURIComponent(details);
  }
  function icsEscape(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  function icsFile(v) {
    var now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PriyasWin//Invite//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    allEvents(v).forEach(function (e, i) {
      lines.push('BEGIN:VEVENT',
        'UID:priyaswin-' + v.id + '-' + i + '@aswinram007.github.io',
        'DTSTAMP:' + now,
        'DTSTART:' + utcStamp(e.start),
        'DTEND:' + utcStamp(e.end),
        'SUMMARY:' + icsEscape(e.title + ' · Shanmu & Aswin'),
        'LOCATION:' + icsEscape(v.name + ', ' + v.region),
        'DESCRIPTION:' + icsEscape(e.attire + '\nMaps: ' + v.mapUrl + '\nInvitation: ' + SITE_URL),
        'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape(e.title), 'END:VALARM',
        'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }
  function openCalendar(v) {
    calVenue = v;
    var evs = allEvents(v);
    $('#cal-sub').textContent = v.name + ' · ' + (evs.length > 1 ? evs.length + ' events' : evs[0].time);
    $('#cal-google').href = googleUrl(v);
    openModal(calModal);
  }
  $('#cal-ics').addEventListener('click', function () {
    if (!calVenue) return;
    var blob = new Blob([icsFile(calVenue)], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'shanmu-aswin-' + calVenue.id + '.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    closeModal(calModal);
  });
  $('#cal-google').addEventListener('click', function () { setTimeout(function () { closeModal(calModal); }, 300); });

  /* ---------- venues ---------- */
  function buildEvent(e) {
    var card = el('div', 'event' + (e.main ? ' main' : ''));
    var body = el('div');
    body.style.flex = '1';
    if (e.kicker) body.appendChild(el('div', 'event-kicker', e.kicker));
    body.appendChild(el('h3', 'event-title', e.title));
    var r1 = el('div', 'event-row');
    r1.appendChild(icon('i-clock'));
    r1.appendChild(el('span', null, e.time));
    body.appendChild(r1);
    if (e.attire) {
      var r2 = el('div', 'event-row');
      r2.appendChild(icon('i-attire'));
      r2.appendChild(el('span', null, e.attire));
      body.appendChild(r2);
    }
    card.appendChild(body);
    card.appendChild(icon('i-beat', 'event-icon'));
    return card;
  }
  function buildVenue(v) {
    var wrap = el('div', 'venue');
    var banner = el('div', 'banner');
    var bn = el('div', 'banner-name');
    bn.appendChild(icon('i-pin'));
    bn.appendChild(el('span', null, v.bannerName));
    banner.appendChild(bn);
    banner.appendChild(el('div', 'banner-date', v.bannerDate));
    wrap.appendChild(banner);

    v.days.forEach(function (d) {
      wrap.appendChild(el('div', 'day-label', d.label));
      d.events.forEach(function (e) { wrap.appendChild(buildEvent(e)); });
    });

    var dark = el('div', 'dark');
    var hl = el('div', 'dark-label'); hl.appendChild(icon('i-cutlery')); hl.appendChild(el('span', null, 'HOSPITALITY'));
    dark.appendChild(hl);
    dark.appendChild(el('div', 'dark-text', v.hospitality));
    if (v.menus && v.menus.length) {
      var mr = el('div', 'btn-row');
      mr.style.marginTop = '10px';
      v.menus.forEach(function (m) {
        var b = el('button', 'btn-outline', m.label);
        b.type = 'button';
        b.addEventListener('click', function () { openMenu(m.menu); });
        mr.appendChild(b);
      });
      dark.appendChild(mr);
    }
    dark.appendChild(el('div', 'dark-sep'));
    var vl = el('div', 'dark-label'); vl.appendChild(icon('i-pin')); vl.appendChild(el('span', null, 'VENUE'));
    dark.appendChild(vl);
    dark.appendChild(el('div', 'venue-name', v.name));
    dark.appendChild(el('div', 'venue-region', v.region));
    var br = el('div', 'btn-row');
    var maps = el('a', 'btn-gold', 'Google Maps');
    maps.href = v.mapUrl; maps.target = '_blank'; maps.rel = 'noopener';
    br.appendChild(maps);
    var cal = el('button', 'btn-outline', 'Add To Calendar');
    cal.type = 'button';
    cal.addEventListener('click', function () { openCalendar(v); });
    br.appendChild(cal);
    dark.appendChild(br);
    wrap.appendChild(dark);

    if (v.streams && v.streams.links && v.streams.links.length) {
      var st = el('div', 'streams');
      var sh = el('div', 'streams-head');
      sh.appendChild(el('span', 'live', 'LIVE'));
      sh.appendChild(el('span', null, v.streams.title));
      st.appendChild(sh);
      var links = el('div', 'stream-links');
      v.streams.links.forEach(function (l) {
        if (l.url) {
          var a = el('a', 'stream-live', 'Watch ' + l.label.replace(/ stream$/i, ''));
          a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
          links.appendChild(a);
        } else {
          links.appendChild(el('div', 'pending', l.label + ' · link pending'));
        }
      });
      st.appendChild(links);
      wrap.appendChild(st);
    }
    return wrap;
  }
  var venuesBox = $('#venues');
  C.venues.forEach(function (v, i) {
    if (i > 0) {
      var sep = el('div', 'venue-sep');
      sep.appendChild(el('div', 'ln'));
      var ns = 'http://www.w3.org/2000/svg';
      var s = document.createElementNS(ns, 'svg');
      s.setAttribute('viewBox', '0 0 40 14'); s.setAttribute('aria-hidden', 'true');
      s.innerHTML = '<path d="M20 2 L26 7 L20 12 L14 7 Z" fill="none" stroke="#A31545" stroke-width="1.1"/><circle cx="6" cy="7" r="2" fill="#E9A209"/><circle cx="34" cy="7" r="2" fill="#E9A209"/>';
      sep.appendChild(s);
      sep.appendChild(el('div', 'ln'));
      venuesBox.appendChild(sep);
    }
    venuesBox.appendChild(buildVenue(v));
  });

  /* ---------- contacts ---------- */
  function contactCard(p) {
    var c = el('div', 'contact');
    c.appendChild(el('div', 'contact-name', p.name));
    if (p.relation) c.appendChild(el('div', 'contact-rel', p.relation));
    c.appendChild(el('div', 'contact-phone', p.display || p.phone));
    var acts = el('div', 'contact-actions');
    var call = el('a', null, 'Call'); call.href = 'tel:' + p.phone;
    var wa = el('a', null, 'WhatsApp'); wa.href = 'https://wa.me/' + p.phone.replace(/\D/g, ''); wa.target = '_blank'; wa.rel = 'noopener';
    acts.appendChild(call); acts.appendChild(wa);
    c.appendChild(acts);
    return c;
  }
  var cgroups = C.contacts && C.contacts.enabled ? (C.contacts.groups || (C.contacts.people ? [{ people: C.contacts.people }] : [])) : [];
  if (cgroups.length) {
    var cbox = $('#contact-grid');
    cbox.className = 'contact-groups';
    cgroups.forEach(function (g) {
      var wrap = el('div', 'contact-group');
      if (g.title) {
        var head = el('div', 'cg-head');
        var t = el('div', 'cg-title');
        t.appendChild(icon('i-pin'));
        t.appendChild(el('span', null, g.title.toUpperCase()));
        head.appendChild(t);
        if (g.note) head.appendChild(el('div', 'cg-note', g.note));
        wrap.appendChild(head);
      }
      var grid = el('div', 'contact-grid');
      g.people.forEach(function (p) { grid.appendChild(contactCard(p)); });
      wrap.appendChild(grid);
      cbox.appendChild(wrap);
    });
    $('#contacts').hidden = false;
  }

  /* ---------- wishes ---------- */
  var wishesBox = $('#wishes');
  var tagFor = {};
  C.rsvp.options.forEach(function (o) { tagFor[o.value] = o.tag; });
  var allWishes = [], shown = 12;

  function wishNode(w) {
    var card = el('div', 'wish');
    var top = el('div', 'wish-top');
    top.appendChild(el('div', 'wish-name', w.name));
    if (tagFor[w.attending]) top.appendChild(el('div', 'wish-tag', tagFor[w.attending]));
    card.appendChild(top);
    card.appendChild(el('div', 'wish-text', w.wish));
    return card;
  }
  function renderWishes() {
    wishesBox.textContent = '';
    allWishes.slice(0, shown).forEach(function (w) { wishesBox.appendChild(wishNode(w)); });
    $('#wishes-empty').hidden = allWishes.length > 0;
    var more = $('#wishes-more');
    if (allWishes.length > shown) {
      if (!more) {
        more = el('button', 'wishes-more', 'Show more wishes');
        more.id = 'wishes-more'; more.type = 'button';
        more.addEventListener('click', function () { shown += 12; renderWishes(); });
        wishesBox.after(more);
      }
    } else if (more) { more.remove(); }
  }

  if (hasBackend) {
    request('GET', null, 'action=summary').then(function (res) {
      if (!res || !res.ok) throw new Error('bad response');
      if (typeof res.blessings === 'number') { blessings = Math.max(res.blessings, blessings || 0); renderBlessings(); }
      if (Array.isArray(res.wishes)) {
        var mine = allWishes; // anything posted before the load finished
        allWishes = mine.concat(res.wishes.filter(function (w) {
          return !mine.some(function (m) { return m.name === w.name && m.wish === w.wish; });
        }));
        renderWishes();
      }
    }).catch(function () {
      if (blessings == null) { blessings = 0; renderBlessings(); }
    });
  } else {
    blessings = 0;
    renderBlessings();
    $('#preview-note').hidden = false;
  }
  renderWishes();

  /* ---------- RSVP ---------- */
  var form = $('#rsvp');
  var nameIn = $('#f-name'), attendIn = $('#f-attend'), wishIn = $('#f-wish');
  var guestsField = $('#guests-field');

  C.rsvp.options.forEach(function (o) {
    var opt = el('option', null, o.label);
    opt.value = o.value;
    attendIn.appendChild(opt);
  });
  function setErr(id, msg, input) {
    $('#' + id).textContent = msg || '';
    if (input) input.classList.toggle('invalid', !!msg);
  }
  function selectedGuests() {
    var r = form.querySelector('input[name="guests"]:checked');
    return r ? r.value : '';
  }
  attendIn.addEventListener('change', function () {
    setErr('e-attend', '', attendIn);
    var afar = attendIn.value === 'afar';
    guestsField.hidden = afar;
    if (afar) { form.querySelectorAll('input[name="guests"]').forEach(function (r) { r.checked = false; }); setErr('e-guests', ''); }
  });
  nameIn.addEventListener('input', function () { setErr('e-name', '', nameIn); });
  form.querySelectorAll('input[name="guests"]').forEach(function (r) {
    r.addEventListener('change', function () { setErr('e-guests', ''); });
  });

  function validate() {
    var ok = true, first = null;
    var name = nameIn.value.trim();
    if (name.length < 2) { setErr('e-name', 'Please enter your name', nameIn); ok = false; first = first || nameIn; }
    if (!attendIn.value) { setErr('e-attend', 'Please choose which functions', attendIn); ok = false; first = first || attendIn; }
    if (attendIn.value && attendIn.value !== 'afar' && !selectedGuests()) {
      setErr('e-guests', 'Please tell us how many of you are coming'); ok = false; first = first || form.querySelector('input[name="guests"]');
    }
    if (first) first.focus();
    return ok;
  }
  function firstName(n) {
    var parts = n.replace(/[&,]/g, ' ').split(/\s+/).filter(Boolean);
    while (parts.length > 1 && /^(dr|mr|mrs|ms|miss|prof|sri|shri|smt|thiru|tmt)\.?$/i.test(parts[0])) parts.shift();
    return parts[0] || n;
  }
  function showThanks(entry) {
    var attending = entry.attending;
    var msg = attending === 'afar'
      ? 'We\'ll feel your blessings from wherever you are.'
      : 'We can\'t wait to see you there.';
    Array.prototype.forEach.call(form.children, function (ch) { ch.hidden = true; });
    var box = el('div', 'thanks');
    box.appendChild(el('div', 'script-title script-light', 'Thank you, ' + firstName(entry.name) + '!'));
    box.appendChild(el('p', null, msg));
    if (!hasBackend) box.appendChild(el('p', null, '(Preview mode: this response was not saved.)'));
    var again = el('button', null, 'Send Another Response');
    again.type = 'button';
    again.addEventListener('click', function () {
      box.remove();
      form.reset();
      guestsField.hidden = false;
      Array.prototype.forEach.call(form.children, function (ch) {
        ch.hidden = (ch.id === 'preview-note' && hasBackend);
      });
      $('#form-msg').textContent = '';
      nameIn.focus();
    });
    box.appendChild(again);
    form.appendChild(box);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = $('#form-msg');
    msg.textContent = ''; msg.classList.remove('error');
    if (!validate()) return;
    var entry = {
      type: 'rsvp',
      name: nameIn.value.trim().slice(0, 80),
      attending: attendIn.value,
      guests: attendIn.value === 'afar' ? '' : selectedGuests(),
      wish: wishIn.value.trim().slice(0, 500),
      website: form.website.value
    };
    var done = function () {
      if (entry.wish) { allWishes.unshift({ name: entry.name, attending: entry.attending, wish: entry.wish }); renderWishes(); }
      store.set('priyaswin-rsvp', '1');
      showThanks(entry);
    };
    if (entry.website) { showThanks(entry); return; } // bot
    if (!hasBackend) { done(); return; }
    var btn = $('#rsvp-submit');
    btn.disabled = true; btn.textContent = 'Sending…';
    request('POST', entry).then(function (res) {
      if (!res || !res.ok) throw new Error((res && res.error) || 'failed');
      done();
    }).catch(function () {
      msg.textContent = 'Sorry, that didn\'t go through. Please check your connection and try again.';
      msg.classList.add('error');
    }).then(function () {
      btn.disabled = false; btn.textContent = 'Submit RSVP & Wish';
    });
  });
})();
