// JavaScript to render a Netflix-like grid of movies, include user-added movies from localStorage, and a search filter

const movies = [
  { title: "Dune (2021)", img: "https://m.media-amazon.com/images/M/MV5BODg0YjE0NzItY2M0Mi00ZjYzLWJmMDctZjFjOWM2ZGVmNzNhXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg", year: 2021, url: "https://www.youtube.com/watch?v=n9xhJrPXop4" },
  { title: "The Shawshank Redemption", img: "https://m.media-amazon.com/images/I/51NiGlapXlL._AC_.jpg", year: 1994, url: "https://www.youtube.com/watch?v=6hB3S9bIaco" },
  { title: "Forrest Gump", img: "https://m.media-amazon.com/images/I/61+9Zx2g1WL._AC_SY679_.jpg", year: 1994, url: "https://www.youtube.com/watch?v=bLvqoHBptjg" },
  { title: "The Lion King (2019)", img: "https://m.media-amazon.com/images/I/81Q1W0QbQkL._AC_SL1500_.jpg", year: 2019, url: "https://www.youtube.com/watch?v=7TavVZMewpY" },
  { title: "Parasite", img: "https://m.media-amazon.com/images/I/81nCwV6oFqL._AC_SL1500_.jpg", year: 2019, url: "https://www.youtube.com/watch?v=5xH0HfJHsaY" },
  { title: "Inception", img: "https://m.media-amazon.com/images/I/51k0qa6z6QL._AC_.jpg", year: 2010, url: "https://www.youtube.com/watch?v=YoHD9XEInc0" },
  { title: "Interstellar", img: "https://m.media-amazon.com/images/I/81gja7qQ0wL._AC_SL1500_.jpg", year: 2014, url: "https://www.youtube.com/watch?v=zSWdZVtXT7E" },
  { title: "The Dark Knight", img: "https://m.media-amazon.com/images/I/51EbJjlL2oL._AC_.jpg", year: 2008, url: "https://www.youtube.com/watch?v=EXeTwQWrcwY" },
  { title: "Joker", img: "https://m.media-amazon.com/images/I/71o8Q3v4GfL._AC_SL1188_.jpg", year: 2019, url: "https://www.youtube.com/watch?v=zAGVQLHvwOY" },
  { title: "The Matrix", img: "https://m.media-amazon.com/images/I/51EG732BV3L.jpg", year: 1999, url: "https://www.youtube.com/watch?v=vKQi3bBA1y8" },
  { title: "Jurassic Park", img: "https://m.media-amazon.com/images/I/81r0d5GQEwL._AC_SL1500_.jpg", year: 1993, url: "https://www.youtube.com/watch?v=lc0UehYemQA" },
  { title: "Tenet", img: "https://m.media-amazon.com/images/I/71d1mJbQpGL._AC_SL1200_.jpg", year: 2020, url: "https://www.youtube.com/watch?v=L3pk_TBkihU" },
  { title: "Mad Max: Fury Road", img: "https://m.media-amazon.com/images/I/81U3b3+2UrL._AC_SL1500_.jpg", year: 2015, url: "https://www.youtube.com/watch?v=hEJnMQG9ev8" },
  { title: "Titanic", img: "https://m.media-amazon.com/images/I/51a0c6wK88L._AC_.jpg", year: 1997, url: "https://www.youtube.com/watch?v=kVrqfYjkTdQ" },
  { title: "Avengers: Endgame", img: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_UF894,1000_QL80_.jpg", year: 2019, url: "https://www.youtube.com/watch?v=TcMBFSGVi1c" },
  { title: "Spider-Man: No Way Home", img: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_UF894,1000_QL80_.jpg", year: 2021, url: "https://www.youtube.com/watch?v=JfVOs4VSpmA" },
  { title: "Batman Begins", img: "https://m.media-amazon.com/images/I/91KkWf50SoL._AC_UF894,1000_QL80_.jpg", year: 2005, url: "https://www.youtube.com/watch?v=neY2xVmOfUM" }
];

// load any movies added via the secret add-movie page (stored in localStorage)
const USER_KEY = 'brglobal_user_movies';
const userMovies = (() => {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || '[]'); } catch (e) { return []; }
})();

// Merge user-added movies first so newly added appear at top
const allMovies = [...userMovies, ...movies];

const container = document.getElementById('movieContainer');
const searchInput = document.getElementById('search');

function createCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';

  // provide a rating if none present (for nicer UI)
  const rating = movie.rating || (Math.round((6.5 + Math.random() * 3.5) * 10) / 10);
  const shortDesc = movie.overview || movie.description || '';

  // Use a small container for download controls; we'll populate it below depending on single/multi links
  card.innerHTML = `
    <img src="${movie.img}" alt="${escapeHtml(movie.title)} poster" loading="lazy">
    <div class="overlay">
      <div class="overlay-actions">
        <div class="play-btn" title="Play"></div>
        <div class="download-wrap"></div>
      </div>
    </div>
    <div class="card-meta">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <p class="title">${escapeHtml(movie.title)}</p>
        <span class="rating">${rating}</span>
      </div>
      <p class="year">${movie.year || ''}</p>
      <p class="subtle" style="font-size:12px;margin-top:6px;color:#bdbdbd;max-height:36px;overflow:hidden">${escapeHtml(shortDesc)}</p>
    </div>
  `;

  // populate download controls
  const downloadWrap = card.querySelector('.download-wrap');
  if (movie.download) {
    // Case A: legacy single-link (string)
    if (typeof movie.download === 'string') {
      const a = document.createElement('a');
      a.className = 'download-btn';
      a.href = movie.download;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.dataset.download = '1';
      a.textContent = '⤓';
      downloadWrap.appendChild(a);

      // intercept click to gate by premium
      a.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isPremium()) { e.preventDefault(); if (confirm('Downloading is available for Premium users only. Upgrade now?')) location.href = 'premium.html'; }
      });

    // Case B: array of qualities
    } else if (Array.isArray(movie.download)) {
      const btn = document.createElement('button');
      btn.className = 'download-btn multi';
      btn.type = 'button';
      btn.title = 'Download';
      btn.textContent = '⤓';

      const menu = document.createElement('div');
      menu.className = 'download-menu';

      movie.download.forEach(d => {
        // support objects: { url, label, quality } or uploaded: { mediaId, label, quality }
        const label = (d && (d.label || d.quality)) || (typeof d === 'string' ? 'Download' : 'Download');

        if (d && d.mediaId) {
          const a = document.createElement('a');
          a.href = '#';
          a.textContent = label;
          a.addEventListener('click', (ev) => {
            ev.preventDefault(); ev.stopPropagation();
            if (!isPremium()) { if (confirm('Downloading is available for Premium users only. Upgrade now?')) location.href = 'premium.html'; return; }
            downloadMediaById(d.mediaId, `${movie.title || 'movie'}-${d.quality || 'file'}`)
              .catch(() => alert('Failed to download media.'));
          });
          menu.appendChild(a);
          return;
        }

        const a = document.createElement('a');
        a.href = d.url || d; // support object {url,label} or simple string
        a.textContent = label;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (!isPremium()) { ev.preventDefault(); if (confirm('Downloading is available for Premium users only. Upgrade now?')) location.href = 'premium.html'; return; }
          // allow link
        });
        menu.appendChild(a);
      });

      downloadWrap.style.position = 'relative';
      downloadWrap.appendChild(btn);
      downloadWrap.appendChild(menu);

      // toggle menu open/close
      btn.addEventListener('click', (ev) => { ev.stopPropagation(); menu.classList.toggle('open'); });
      // close when clicking outside
      document.addEventListener('click', () => { menu.classList.remove('open'); });
    }
  }

  // Helper to check if current user is premium
  function isPremium() {
    return !!localStorage.getItem('brglobal_is_premium');
  }

  // attach behavior to play button
  const playBtn = card.querySelector('.play-btn');
  if (playBtn) {
    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      // detect if there's a playable source: remote URL, mediaId on the movie, or a download entry with mediaId or a direct video URL
      const hasDownloadMedia = Array.isArray(movie.download) && movie.download.some(d => d && (d.mediaId || (d.url && /\.(mp4|webm|ogg)(\?|$)/i.test(d.url))));
      const hasPlayable = (movie.url && movie.url.length) || movie.mediaId || hasDownloadMedia;
      if (!hasPlayable) return alert(`No playable source available for ${movie.title}.`);

      if (!isPremium()) {
        if (confirm('This is a Premium feature. Would you like to upgrade to Premium?')) location.href = 'premium.html';
        return;
      }

      openPlayer(movie);
    });
  }

  // attach behavior to download button (if present)
  const dl = card.querySelector('[data-download]');
  if (dl) {
    dl.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isPremium()) {
        e.preventDefault();
        if (confirm('Downloading is available for Premium users only. Upgrade now?')) location.href = 'premium.html';
        return;
      }
      // allow default link behavior for premium users (opens download link)
    });
  }

  return card;
}

function render(list) {
  if (!container) return;
  container.innerHTML = '';
  list.forEach(m => container.appendChild(createCard(m)));
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[s]);
}

// initial render (use combined list)
render(allMovies);

// small helper for global premium checks
function isPremiumUser() {
  return !!localStorage.getItem('brglobal_is_premium');
}

// FEATURED HERO: rotate top movies into the hero area for a more app-like experience
(function setupFeatured() {
  try {
    const featuredList = allMovies.slice(0, 6);
    if (!featuredList.length) return;
    const heroEl = document.getElementById('hero');
    const heroTitle = document.getElementById('heroTitle');
    const heroDesc = document.getElementById('heroDesc');
    const heroPlay = document.getElementById('heroPlay');
    const heroMore = document.getElementById('heroMore');
    let idx = 0;

    function setFeatured(i) {
      const m = featuredList[i];
      if (!m || !heroEl) return;
      // background image with gentle gradient overlay
      heroEl.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.85)), url('${m.img}')`;
      if (heroTitle) heroTitle.textContent = m.title;
      if (heroDesc) heroDesc.textContent = m.overview || m.description || (`Watch ${m.title} ${m.year ? '(' + m.year + ')' : ''}`);

      // hero play button behavior
      if (heroPlay) {
        heroPlay.onclick = function () {
          if (isPremiumUser()) {
            openPlayer(m);
          } else {
            if (confirm('This is a Premium feature. Would you like to upgrade?')) location.href = 'premium.html';
          }
        };
      }

      // more info goes to the movie URL (if available)
      if (heroMore) heroMore.href = m.url || '#';
    }

    // initial featured
    setFeatured(0);
    // auto rotate
    setInterval(() => {
      idx = (idx + 1) % featuredList.length;
      setFeatured(idx);
    }, 6000);
  } catch (e) {
    /* ignore feature setup errors */
  }
})();

// search filter (searches the merged movie list)
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) return render(allMovies);
    const filtered = allMovies.filter(m => (m.title || '').toLowerCase().includes(q));
    render(filtered);
  });
}

// Player modal logic
const playerModal = document.getElementById('playerModal');
const playerContent = document.getElementById('playerContent');
const playerClose = document.getElementById('playerClose');
const playerBackdrop = document.getElementById('playerBackdrop');

function closePlayer() {
  if (!playerModal) return;
  playerModal.classList.remove('active');
  // remove any child content (iframe or video)
  playerContent.innerHTML = '';
  playerModal.setAttribute('aria-hidden', 'true');
}

function openPlayer(movie) {
  if (!playerModal) return;
  // Determine type: YouTube link vs direct video
  const url = (movie.url || '').trim();
  if (!url) {
    // if there's a local media attached (mediaId or download with mediaId), use that
    if (movie.mediaId) {
      getMediaObjectUrl(movie.mediaId).then(obj => {
        if (!obj) return alert('Media not available.');
        const video = document.createElement('video');
        video.src = obj;
        video.controls = true;
        video.autoplay = true;
        playerContent.innerHTML = '';
        playerContent.appendChild(video);
        playerModal.classList.add('active');
        playerModal.setAttribute('aria-hidden', 'false');
      });
      return;
    }
    // check download array for first mediaId
    if (Array.isArray(movie.download)) {
      const m = movie.download.find(d => d.mediaId);
      if (m && m.mediaId) {
        getMediaObjectUrl(m.mediaId).then(obj => {
          if (!obj) return alert('Media not available.');
          const video = document.createElement('video');
          video.src = obj;
          video.controls = true;
          video.autoplay = true;
          playerContent.innerHTML = '';
          playerContent.appendChild(video);
          playerModal.classList.add('active');
          playerModal.setAttribute('aria-hidden', 'false');
        });
        return;
      }
    }
    alert('No playback URL available for this movie.');
    return;
  }

  // YouTube detection
  const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/i);
  if (ytMatch) {
    const id = ytMatch[1];
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube.com/embed/' + id + '?rel=0&autoplay=1';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    playerContent.innerHTML = '';
    playerContent.appendChild(iframe);
    playerModal.classList.add('active');
    playerModal.setAttribute('aria-hidden', 'false');
    if (playerClose) try { playerClose.focus(); } catch(e){}
    return;
  }

  // MP4 or direct video link (simple handling)
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(url) || url.startsWith('http')) {
    const video = document.createElement('video');
    video.src = url;
    video.controls = true;
    video.autoplay = true;
    playerContent.innerHTML = '';
    playerContent.appendChild(video);
    playerModal.classList.add('active');
    playerModal.setAttribute('aria-hidden', 'false');
    return;
  }

  // fallback: open in new tab
  window.open(url, '_blank');
}

if (playerClose) playerClose.addEventListener('click', closePlayer);
if (playerBackdrop) playerBackdrop.addEventListener('click', closePlayer);
  // keyboard close (Escape)
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closePlayer();
  });

// Show premium badge in header if user is premium
function showPremiumBadge() {
  try {
    const isPremium = !!localStorage.getItem('brglobal_is_premium');
    const hasBadge = !!localStorage.getItem('brglobal_premium_badge');
    const logo = document.querySelector('.site-header .left .logo');
    if (!logo) return;
    // avoid duplicating badge
    if (logo.querySelector('.premium-badge')) return;
    if (isPremium) {
      const span = document.createElement('span');
      span.className = 'premium-badge';
      span.textContent = hasBadge ? ' PREMIUM ★' : ' PREMIUM';
      logo.appendChild(span);
    }
  } catch (e) { /* ignore */ }
}

// run on load
showPremiumBadge();

// Input: array of YouTube URLs
// Output: array of { thumbnail, video } in same order

function extractYouTubeId(url) {
  // supports youtu.be, youtube.com/watch?v=, embed/, and with extra query params
  const patterns = [
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /v=([A-Za-z0-9_-]{11})/,
    /\/embed\/([A-Za-z0-9_-]{11})/,
    /\/v\/([A-Za-z0-9_-]{11})/
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  // fallback: try last path segment of length 11
  try {
    const u = new URL(url);
    const seg = u.pathname.split('/').pop();
    if (seg && seg.length === 11) return seg;
  } catch (e) {}
  return null;
}

function youtubeUrlsToSequence(urls) {
  return urls.map(url => {
    const id = extractYouTubeId(url);
    if (!id) return { thumbnail: null, video: url, error: 'id-not-found' };
    return {
      thumbnail: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
      // fallback to hqdefault if maxres isn't available in your UI — browsers will show broken image otherwise
      thumbnail_fallback: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      video: `https://www.youtube.com/watch?v=${id}`,
      id
    };
  });
}

// IndexedDB helpers for media blobs (shared by index page)
const mediaDBPromise = (function openMediaDB() {
  return new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open('brglobal_media', 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('media')) db.createObjectStore('media', { keyPath: 'id', autoIncrement: true });
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = (e) => reject(e.target.error);
    } catch (err) { reject(err); }
  });
})();

function getMediaBlob(id) {
  return mediaDBPromise.then(db => new Promise((resolve, reject) => {
    const tx = db.transaction('media', 'readonly');
    const store = tx.objectStore('media');
    const req = store.get(Number(id));
    req.onsuccess = () => resolve(req.result ? req.result.blob : null);
    req.onerror = () => reject(req.error);
  }));
}

function getMediaObjectUrl(id) {
  return getMediaBlob(id).then(blob => blob ? URL.createObjectURL(blob) : null);
}

// helper to download blob by id (used when clicking quality links)
function downloadMediaById(id, filename) {
  return getMediaBlob(id).then(blob => {
    if (!blob) throw new Error('media-not-found');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'movie';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  });
}

/* Example/demo content removed — helper functions `extractYouTubeId` and `youtubeUrlsToSequence` above are available for processing YouTube URLs. */

