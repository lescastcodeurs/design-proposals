/**
 * Shared interactive runtime for the three Les Cast Codeurs redesign proposals.
 * Loads all 346 episodes from ./data/episodes-index.json and lazy-loads full
 * manually written Markdown show notes from ./data/shownotes/<num>.json.
 */
import {
  EPISODES as FALLBACK_EPISODES,
  TEAM,
  SEARCH_CORPUS,
  SEARCH_PRESETS,
  ASK_EXAMPLES,
  TRENDS_YEARS,
  TRENDS_SERIES,
  TRENDS_PRESETS,
  TREND_DRILLDOWN,
  CLIP_SAMPLE,
  formatTime
} from './lcc-data.js';

const sampleChaptersByEp = new Map(
  FALLBACK_EPISODES.filter((ep) => ep.chapters?.length).map((ep) => [ep.number, ep.chapters])
);

const state = {
  view: 'accueil',
  allEpisodes: FALLBACK_EPISODES.slice(),
  shownotesCache: new Map(),
  archiveQuery: '',
  archiveYear: '',
  archiveLimit: 20,
  currentEpisodeNumber: 346,
  sponsorMode: 'sponsor',
  activeTab: 'search',
  activeTrendTerms: ['Java EE / Jakarta EE', 'Spring Boot', 'Quarkus'],
  trendMetric: 'values',
  selectedTrendYear: 2026,
  selectedChapterEpisode: 346,
  showChapterJson: false,
  selectedCueIds: new Set(['c1', 'c2']),
  player: {
    episode: FALLBACK_EPISODES[0],
    time: 0,
    playing: false,
    speed: 1,
    timerId: null,
    audioEl: null,
    usingRealAudio: false,
    pendingSeek: null
  }
};

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getEpisodeByNumber(num) {
  const n = Number(num);
  return state.allEpisodes.find((ep) => ep.number === n) || state.allEpisodes[0] || FALLBACK_EPISODES[0];
}

function hasEpisode(num) {
  const n = Number(num);
  return state.allEpisodes.some((ep) => ep.number === n);
}

function getCssVar(name, fallback) {
  const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return val || fallback;
}

/* ---------------- Data Loading ---------------- */
async function loadEpisodesIndex() {
  try {
    const res = await fetch('./data/episodes-index.json');
    if (!res.ok) return;
    const list = await res.json();
    if (!Array.isArray(list) || !list.length) return;
    state.allEpisodes = list.map((ep) => ({
      ...ep,
      chapters: sampleChaptersByEp.get(ep.number) || []
    }));
  } catch {
    /* keep fallback sample episodes */
  }
}

async function fetchShowNotes(epNum) {
  const key = Number(epNum);
  if (state.shownotesCache.has(key)) {
    return state.shownotesCache.get(key);
  }
  const res = await fetch(`./data/shownotes/${key}.json`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  state.shownotesCache.set(key, data);
  return data;
}

/* ---------------- Header Scroll Separation ---------------- */
function initScrollHeader() {
  const header = document.querySelector('[data-site-header]');
  if (!header) return;
  const sync = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  sync();
  window.addEventListener('scroll', sync, { passive: true });
}

/* ---------------- View Routing (Public Site + Sponsor Space) ---------------- */
function setView(viewName, { updateUrl = true, episodeNum = null } = {}) {
  const valid = ['accueil', 'episodes', 'episode', 'equipe', 'sponsors'];
  const next = valid.includes(viewName) ? viewName : 'accueil';
  state.view = next;

  if (next === 'episode') {
    if (episodeNum) state.currentEpisodeNumber = Number(episodeNum);
    renderEpisodeDetail(state.currentEpisodeNumber);
  }

  document.querySelectorAll('[data-view-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.viewPanel !== next;
  });

  const navHighlight = next === 'episode' ? 'episodes' : next;
  document.querySelectorAll('[data-nav-view]').forEach((link) => {
    const isCurrent = link.dataset.navView === navHighlight;
    if (isCurrent) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  const mobileMenu = document.getElementById('mobile-nav-menu');
  if (mobileMenu && typeof mobileMenu.hidePopover === 'function') {
    try {
      if (mobileMenu.matches(':popover-open')) mobileMenu.hidePopover();
    } catch {
      /* ignore */
    }
  }

  const labelMap = {
    accueil: 'Accueil',
    episodes: 'Épisodes',
    episode: getEpisodeByNumber(state.currentEpisodeNumber).title,
    equipe: 'Équipe',
    sponsors: 'Espace Sponsors'
  };
  const baseTitle = document.body.dataset.proposalTitle || 'Les Cast Codeurs';
  document.title = `${labelMap[next]} · ${baseTitle}`;

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (next === 'accueil') {
      url.searchParams.delete('view');
      url.searchParams.delete('ep');
    } else if (next === 'episode') {
      url.searchParams.set('view', 'episode');
      url.searchParams.set('ep', String(state.currentEpisodeNumber));
    } else {
      url.searchParams.set('view', next);
      url.searchParams.delete('ep');
    }
    window.history.replaceState({}, '', url);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });

  if (next === 'sponsors') {
    if (state.activeTab === 'trends') renderTrendsChart();
    if (state.activeTab === 'clips') drawQuoteCard();
  }
}

function initNavigation() {
  document.addEventListener('click', (event) => {
    const tocLink = event.target.closest('[data-toc-target]');
    if (tocLink) {
      event.preventDefault();
      const targetId = tocLink.dataset.tocTarget;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - 92;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      return;
    }

    const navTrigger = event.target.closest('[data-nav-view]');
    if (navTrigger) {
      event.preventDefault();
      setView(navTrigger.dataset.navView);
      return;
    }

    const openEpisodeTrigger = event.target.closest('[data-open-episode]');
    if (openEpisodeTrigger) {
      event.preventDefault();
      setView('episode', { episodeNum: Number(openEpisodeTrigger.dataset.openEpisode) });
      return;
    }

    const playTrigger = event.target.closest('[data-play-episode]');
    if (playTrigger) {
      event.preventDefault();
      const epNum = Number(playTrigger.dataset.playEpisode);
      const sec = Number(playTrigger.dataset.playSec || 0);
      openPlayer(epNum, sec, true);
      return;
    }

    const openClipTrigger = event.target.closest('[data-open-clip]');
    if (openClipTrigger) {
      event.preventDefault();
      setView('sponsors');
      setSponsorMode('sponsor');
      setExplorerTab('clips');
      return;
    }
  });

  const params = new URLSearchParams(window.location.search);
  const initialView = params.get('view');
  const initialEp = params.get('ep');
  if (initialView) {
    setView(initialView, { updateUrl: false, episodeNum: initialEp ? Number(initialEp) : null });
  } else {
    setView('accueil', { updateUrl: false });
  }
}

/* ---------------- Persistent Audio Player Dock (Real MP3 + Timer Fallback) ---------------- */
function findActiveChapter(episode, sec) {
  if (!episode.chapters?.length) return '';
  let current = episode.chapters[0].title || '';
  for (const ch of episode.chapters) {
    if (sec >= ch.startSec) current = ch.title;
  }
  return current;
}

function getEffectiveDuration() {
  const audio = state.player.audioEl;
  if (state.player.usingRealAudio && audio && Number.isFinite(audio.duration) && audio.duration > 0) {
    return audio.duration;
  }
  return state.player.episode.durationSec || 4500;
}

function syncPlayerUI() {
  const dock = document.getElementById('audio-dock');
  if (!dock) return;
  const ep = state.player.episode;
  const dur = getEffectiveDuration();
  const titleEl = dock.querySelector('[data-dock-title]');
  const chapterEl = dock.querySelector('[data-dock-chapter]');
  const timeEl = dock.querySelector('[data-dock-time]');
  const seekEl = dock.querySelector('[data-dock-seek]');
  const toggleBtn = dock.querySelector('[data-dock-toggle]');

  if (titleEl) {
    titleEl.textContent = ep.title;
    titleEl.dataset.openEpisode = String(ep.number);
    titleEl.setAttribute('title', 'Voir les show notes de cet épisode');
  }
  if (chapterEl) {
    const ch = findActiveChapter(ep, state.player.time);
    chapterEl.textContent = ch || ep.hosts?.join(', ') || ep.date || '';
  }
  if (timeEl) timeEl.textContent = `${formatTime(state.player.time)} / ${formatTime(dur)}`;
  if (seekEl) {
    seekEl.max = String(Math.floor(dur));
    seekEl.value = String(Math.floor(Math.min(state.player.time, dur)));
  }
  if (toggleBtn) {
    toggleBtn.textContent = state.player.playing ? 'Pause' : 'Lecture';
    toggleBtn.setAttribute('aria-pressed', String(state.player.playing));
  }
}

function stopTimer() {
  if (state.player.timerId) {
    window.clearInterval(state.player.timerId);
    state.player.timerId = null;
  }
}

function startFallbackTimer() {
  state.player.usingRealAudio = false;
  stopTimer();
  state.player.timerId = window.setInterval(() => {
    if (!state.player.playing) return;
    state.player.time += state.player.speed;
    const dur = getEffectiveDuration();
    if (state.player.time >= dur) {
      state.player.time = dur;
      state.player.playing = false;
      stopTimer();
    }
    syncPlayerUI();
  }, 1000);
}

function seekPlayerTo(sec) {
  const target = Math.max(0, Math.min(sec, getEffectiveDuration()));
  state.player.time = target;
  const audio = state.player.audioEl;
  if (audio && state.player.usingRealAudio) {
    if (audio.readyState >= 1) {
      try { audio.currentTime = target; } catch { /* ignore */ }
    } else {
      state.player.pendingSeek = target;
    }
  }
  syncPlayerUI();
}

function openPlayer(episodeNum, startSec = 0, autoplay = true) {
  const dock = document.getElementById('audio-dock');
  if (!dock) return;
  const ep = getEpisodeByNumber(episodeNum);
  const changedEp = state.player.episode.number !== ep.number;
  state.player.episode = ep;
  state.player.time = Math.max(0, Number(startSec) || 0);
  state.player.playing = autoplay;
  dock.hidden = false;
  document.body.classList.add('has-player');
  syncPlayerUI();

  const audio = state.player.audioEl;
  if (audio && ep.mp3) {
    stopTimer();
    state.player.usingRealAudio = true;
    if (changedEp || !audio.src) {
      state.player.pendingSeek = state.player.time > 0 ? state.player.time : null;
      audio.src = ep.mp3;
      audio.playbackRate = state.player.speed;
    } else if (state.player.time >= 0) {
      try { audio.currentTime = state.player.time; } catch { /* ignore */ }
    }
    if (autoplay) {
      audio.play().catch(() => {
        startFallbackTimer();
      });
    }
  } else if (autoplay) {
    startFallbackTimer();
  }
}

function initAudioDock() {
  const dock = document.getElementById('audio-dock');
  if (!dock) return;

  let audio = document.getElementById('lcc-real-audio');
  if (!audio) {
    audio = document.createElement('audio');
    audio.id = 'lcc-real-audio';
    audio.preload = 'none';
    dock.appendChild(audio);
  }
  state.player.audioEl = audio;

  audio.addEventListener('loadedmetadata', () => {
    if (state.player.pendingSeek !== null) {
      try { audio.currentTime = state.player.pendingSeek; } catch { /* ignore */ }
      state.player.pendingSeek = null;
    }
    syncPlayerUI();
  });

  audio.addEventListener('timeupdate', () => {
    if (!state.player.usingRealAudio) return;
    state.player.time = audio.currentTime;
    syncPlayerUI();
  });

  audio.addEventListener('ended', () => {
    state.player.playing = false;
    syncPlayerUI();
  });

  audio.addEventListener('error', () => {
    if (state.player.playing) {
      startFallbackTimer();
    }
  });

  dock.querySelector('[data-dock-toggle]')?.addEventListener('click', () => {
    state.player.playing = !state.player.playing;
    if (state.player.usingRealAudio && audio.src) {
      if (state.player.playing) {
        audio.play().catch(() => startFallbackTimer());
      } else {
        audio.pause();
      }
    } else {
      if (state.player.playing) startFallbackTimer();
      else stopTimer();
    }
    syncPlayerUI();
  });

  dock.querySelector('[data-dock-rew]')?.addEventListener('click', () => {
    seekPlayerTo(state.player.time - 15);
  });

  dock.querySelector('[data-dock-fwd]')?.addEventListener('click', () => {
    seekPlayerTo(state.player.time + 30);
  });

  dock.querySelector('[data-dock-seek]')?.addEventListener('input', (e) => {
    seekPlayerTo(Number(e.target.value) || 0);
  });

  dock.querySelector('[data-dock-speed]')?.addEventListener('change', (e) => {
    const rate = Number(e.target.value) || 1;
    state.player.speed = rate;
    if (audio) audio.playbackRate = rate;
  });

  dock.querySelector('[data-dock-close]')?.addEventListener('click', () => {
    state.player.playing = false;
    stopTimer();
    if (audio) audio.pause();
    dock.hidden = true;
    document.body.classList.remove('has-player');
  });
}

/* ---------------- Dynamic Content Renderers (Episodes Archive & Detail) ---------------- */
function getFilteredArchive() {
  const q = state.archiveQuery.trim().toLowerCase();
  const yr = state.archiveYear ? Number(state.archiveYear) : 0;
  return state.allEpisodes.filter((ep) => {
    if (yr && ep.year !== yr) return false;
    if (!q) return true;
    const hay = `${ep.number} ${ep.title} ${ep.summary || ''} ${(ep.hosts || []).join(' ')}`.toLowerCase();
    return q.split(/\s+/).every((tok) => hay.includes(tok));
  });
}

function renderArchiveItems() {
  const listEl = document.querySelector('[data-episodes-list]');
  const countEl = document.querySelector('[data-episodes-count]');
  const moreBtn = document.querySelector('[data-episodes-more]');
  if (!listEl) return;

  const filtered = getFilteredArchive();
  const slice = filtered.slice(0, state.archiveLimit);

  if (countEl) {
    countEl.textContent = `${filtered.length} épisode${filtered.length > 1 ? 's' : ''}`;
  }

  if (!slice.length) {
    listEl.innerHTML = `<p class="muted-meta" style="padding-block:2rem;">Aucun épisode ne correspond à cette recherche.</p>`;
  } else {
    listEl.innerHTML = slice
      .map(
        (ep) => `
        <article class="archive-row">
          <div class="archive-meta">
            <span class="tabular-num">Épisode ${ep.number}</span>
            <span>${escapeHtml(ep.date)}</span>
            ${ep.duration ? `<span class="tabular-num">${escapeHtml(ep.duration)}</span>` : ''}
          </div>
          <div class="archive-body">
            <h3><button type="button" class="title-link-btn" data-open-episode="${ep.number}">${escapeHtml(ep.shortTitle || ep.title)}</button></h3>
            ${ep.summary ? `<p>${escapeHtml(ep.summary)}</p>` : ''}
            <div class="archive-actions">
              <button type="button" class="text-action" data-open-episode="${ep.number}">Lire les show notes</button>
              <button type="button" class="text-action-muted action-btn-reset" data-play-episode="${ep.number}" data-play-sec="0">Écouter</button>
              ${
                ep.youtube
                  ? `<a class="text-action-muted" href="https://www.youtube.com/watch?v=${encodeURIComponent(ep.youtube)}" target="_blank" rel="noopener">YouTube</a>`
                  : ''
              }
              ${ep.hosts?.length ? `<span class="archive-hosts">${escapeHtml(ep.hosts.join(', '))}</span>` : ''}
            </div>
          </div>
        </article>`
      )
      .join('');
  }

  if (moreBtn) {
    const remaining = filtered.length - slice.length;
    moreBtn.hidden = remaining <= 0;
    if (remaining > 0) {
      moreBtn.textContent = `Afficher plus d'épisodes (${remaining} restants)`;
    }
  }
}

function renderPublicEpisodes() {
  const latestChaptersEl = document.querySelector('[data-latest-chapters]');
  if (latestChaptersEl) {
    const ep = getEpisodeByNumber(346);
    latestChaptersEl.innerHTML = (ep.chapters || [])
      .slice(0, 5)
      .map(
        (ch) => `
        <li class="chapter-row">
          <button type="button" class="chapter-jump" data-play-episode="${ep.number}" data-play-sec="${ch.startSec}">
            <span class="tabular-time">${formatTime(ch.startSec)}</span>
            <span class="chapter-name">${escapeHtml(ch.title)}</span>
          </button>
        </li>`
      )
      .join('');
  }

  const archiveWrap = document.querySelector('[data-episodes-archive]');
  if (!archiveWrap) return;

  const years = Array.from(new Set(state.allEpisodes.map((e) => e.year).filter(Boolean))).sort((a, b) => b - a);
  archiveWrap.innerHTML = `
    <div class="episodes-toolbar">
      <label class="visually-hidden" for="archive-search-input">Filtrer les épisodes</label>
      <input id="archive-search-input" type="search" class="field" placeholder="Rechercher un titre, un sujet, un numéro ou un hôte..." value="${escapeHtml(state.archiveQuery)}" data-archive-search>
      <select aria-label="Filtrer par année" data-archive-year>
        <option value="">Toutes les années</option>
        ${years.map((y) => `<option value="${y}" ${String(y) === state.archiveYear ? 'selected' : ''}>${y}</option>`).join('')}
      </select>
      <span class="muted-meta tabular-num" data-episodes-count></span>
    </div>
    <div data-episodes-list></div>
    <div style="padding-top:2rem; text-align:center;">
      <button type="button" class="btn-secondary-outline" data-episodes-more hidden>Afficher plus d'épisodes</button>
    </div>`;

  archiveWrap.querySelector('[data-archive-search]')?.addEventListener('input', (e) => {
    state.archiveQuery = e.target.value;
    state.archiveLimit = 20;
    renderArchiveItems();
  });

  archiveWrap.querySelector('[data-archive-year]')?.addEventListener('change', (e) => {
    state.archiveYear = e.target.value;
    state.archiveLimit = 20;
    renderArchiveItems();
  });

  archiveWrap.querySelector('[data-episodes-more]')?.addEventListener('click', () => {
    state.archiveLimit += 25;
    renderArchiveItems();
  });

  renderArchiveItems();
}

async function renderEpisodeDetail(epNum) {
  const container = document.querySelector('[data-episode-detail]');
  const headerContainer = document.querySelector('[data-episode-detail-header]');
  if (!container) return;

  const idx = state.allEpisodes.findIndex((item) => item.number === Number(epNum));
  const ep = idx >= 0 ? state.allEpisodes[idx] : state.allEpisodes[0];
  const newerEp = idx > 0 ? state.allEpisodes[idx - 1] : null;
  const olderEp = idx >= 0 && idx < state.allEpisodes.length - 1 ? state.allEpisodes[idx + 1] : null;

  const metaParts = [`Épisode ${ep.number}`];
  if (ep.date) metaParts.push(`Publié le ${ep.date}`);
  if (ep.recorded) metaParts.push(`Enregistré le ${ep.recorded}`);
  if (ep.duration) metaParts.push(ep.duration);

  const headerHtml = `
    <div class="episode-detail-header">
      <button type="button" class="back-link" data-nav-view="episodes">← Tous les épisodes (${state.allEpisodes.length})</button>
      <p class="episode-detail-meta tabular-num">${escapeHtml(metaParts.join(' · '))}</p>
      <h1>${escapeHtml(ep.shortTitle || ep.title)}</h1>
      ${ep.hosts?.length ? `<p class="episode-detail-hosts">Avec ${escapeHtml(ep.hosts.join(', '))}</p>` : ''}
      ${ep.summary ? `<p class="episode-detail-summary">${escapeHtml(ep.summary)}</p>` : ''}
      <div class="episode-detail-actions">
        <button type="button" class="btn-primary" data-play-episode="${ep.number}" data-play-sec="0">Écouter l'épisode</button>
        ${
          ep.youtube
            ? `<a class="episode-detail-link" href="https://www.youtube.com/watch?v=${encodeURIComponent(ep.youtube)}" target="_blank" rel="noopener">Regarder sur YouTube</a>`
            : ''
        }
        <a class="episode-detail-link" href="${ep.mp3}" target="_blank" rel="noopener">Télécharger le MP3</a>
        ${
          ep.sourceUrl
            ? `<a class="episode-detail-link" href="${ep.sourceUrl}" target="_blank" rel="noopener">Source Markdown sur GitHub</a>`
            : ''
        }
      </div>
    </div>`;

  if (headerContainer) headerContainer.innerHTML = headerHtml;

  const chaptersHtml = ep.chapters?.length
    ? `
      <div class="aside-block">
        <h3>Chapitres horodatés</h3>
        <p class="muted-meta" style="margin-top:0.3rem; margin-bottom:0.85rem;">Cliquez sur un repère pour lancer la lecture au bon moment.</p>
        <ol class="chapter-list">
          ${ep.chapters
            .map(
              (ch) => `
              <li class="chapter-row">
                <button type="button" class="chapter-jump" data-play-episode="${ep.number}" data-play-sec="${ch.startSec}">
                  <span class="tabular-time">${formatTime(ch.startSec)}</span>
                  <span class="chapter-name">${escapeHtml(ch.title)}</span>
                </button>
              </li>`
            )
            .join('')}
        </ol>
      </div>`
    : '';

  const pagerHtml = `
    <nav class="episode-pager" aria-label="Navigation entre épisodes">
      <div>
        ${
          olderEp
            ? `<button type="button" class="pager-btn" data-open-episode="${olderEp.number}">
                <span class="pager-dir">Épisode précédent</span>
                <strong>${escapeHtml(olderEp.title)}</strong>
              </button>`
            : ''
        }
      </div>
      <div class="pager-next">
        ${
          newerEp
            ? `<button type="button" class="pager-btn" data-open-episode="${newerEp.number}">
                <span class="pager-dir">Épisode suivant</span>
                <strong>${escapeHtml(newerEp.title)}</strong>
              </button>`
            : ''
        }
      </div>
    </nav>`;

  container.innerHTML = `
    ${headerContainer ? '' : headerHtml}
    <div class="episode-detail-grid">
      <div class="shownotes-column">
        <div class="shownotes-prose" data-shownotes-body>
          <p class="muted-meta">Chargement des show notes complètes...</p>
        </div>
      </div>
      <aside class="episode-chapters-aside">
        ${chaptersHtml}
        <div class="aside-block" data-shownotes-toc hidden></div>
        <div class="episode-sponsor-note">
          <p class="muted-meta">Besoin de rechercher un sujet ou un mot exact dans les transcriptions ?</p>
          <button type="button" class="text-action" data-nav-view="sponsors">Ouvrir la recherche Sponsors</button>
        </div>
      </aside>
    </div>
    ${pagerHtml}`;

  try {
    const data = await fetchShowNotes(ep.number);
    // Avoid overwriting if user already switched to another episode
    if (state.currentEpisodeNumber !== ep.number) return;
    const bodyEl = container.querySelector('[data-shownotes-body]');
    if (bodyEl) bodyEl.innerHTML = data.html;

    const tocEl = container.querySelector('[data-shownotes-toc]');
    if (tocEl && data.sections?.length) {
      tocEl.hidden = false;
      tocEl.innerHTML = `
        <h3>Sommaire des show notes</h3>
        <ul class="toc-list">
          ${data.sections
            .map(
              (sec) => `
              <li class="${sec.level === 3 ? 'toc-sub' : 'toc-top'}">
                <a href="#${escapeHtml(sec.id)}" data-toc-target="${escapeHtml(sec.id)}">${escapeHtml(sec.text)}</a>
              </li>`
            )
            .join('')}
        </ul>`;
    }
  } catch {
    const bodyEl = container.querySelector('[data-shownotes-body]');
    if (bodyEl) {
      bodyEl.innerHTML = `<p class="muted-meta">Impossible de charger les show notes locales. ${
        ep.sourceUrl ? `<a href="${ep.sourceUrl}" target="_blank" rel="noopener">Ouvrir le fichier sur GitHub</a>` : ''
      }</p>`;
    }
  }
}

function renderTeam() {
  const activeGrid = document.querySelector('[data-team-active]');
  if (activeGrid) {
    activeGrid.innerHTML = TEAM.filter((m) => !m.alumni)
      .map(
        (m) => `
        <article class="team-card">
          <img class="team-avatar" src="https://www.gravatar.com/avatar/${m.gravatar}?s=160&d=mp" alt="${escapeHtml(m.name)}" loading="lazy" width="72" height="72">
          <div class="team-info">
            <h3>${escapeHtml(m.name)}</h3>
            <p class="team-role">${escapeHtml(m.role)} · ${escapeHtml(m.org)}</p>
            <p>${escapeHtml(m.bio)}</p>
            ${
              m.links.length
                ? `<div class="team-links">${m.links
                    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`)
                    .join('')}</div>`
                : ''
            }
          </div>
        </article>`
      )
      .join('');
  }

  const alumniGrid = document.querySelector('[data-team-alumni]');
  if (alumniGrid) {
    alumniGrid.innerHTML = TEAM.filter((m) => m.alumni)
      .map(
        (m) => `
        <article class="team-card team-card-compact">
          <img class="team-avatar" src="https://www.gravatar.com/avatar/${m.gravatar}?s=120&d=mp" alt="${escapeHtml(m.name)}" loading="lazy" width="56" height="56">
          <div class="team-info">
            <h3>${escapeHtml(m.name)}</h3>
            <p class="team-role">${escapeHtml(m.org)}</p>
            <p>${escapeHtml(m.bio)}</p>
          </div>
        </article>`
      )
      .join('');
  }
}

/* ---------------- Sponsor Mode Toggle ---------------- */
function setSponsorMode(mode) {
  state.sponsorMode = mode === 'visitor' ? 'visitor' : 'sponsor';
  document.querySelectorAll('[data-sponsor-mode]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.sponsorMode === state.sponsorMode));
  });
  const unlocked = document.querySelector('[data-sponsor-unlocked]');
  const locked = document.querySelector('[data-sponsor-locked]');
  if (unlocked) unlocked.hidden = state.sponsorMode !== 'sponsor';
  if (locked) locked.hidden = state.sponsorMode !== 'visitor';

  if (state.sponsorMode === 'sponsor') {
    if (state.activeTab === 'trends') renderTrendsChart();
    if (state.activeTab === 'clips') drawQuoteCard();
  }
}

/* ---------------- Accessible Explorer Tablist ---------------- */
function setExplorerTab(tabName) {
  state.activeTab = tabName;
  const tabs = Array.from(document.querySelectorAll('[data-explorer-tab]'));
  tabs.forEach((tab) => {
    const selected = tab.dataset.explorerTab === tabName;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected) {
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  });

  document.querySelectorAll('[data-explorer-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.explorerPanel !== tabName;
  });

  if (tabName === 'trends') renderTrendsChart();
  if (tabName === 'clips') drawQuoteCard();
}

function initExplorerTabs() {
  const tablist = document.querySelector('[data-explorer-tablist]');
  if (!tablist) return;
  const tabs = Array.from(tablist.querySelectorAll('[data-explorer-tab]'));

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => setExplorerTab(tab.dataset.explorerTab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        tabs[nextIdx].focus();
        setExplorerTab(tabs[nextIdx].dataset.explorerTab);
      }
    });
  });
}

/* ---------------- Tab 1: Hybrid Search ---------------- */
function renderSearchResults() {
  const root = document.querySelector('[data-search-results]');
  const countEl = document.querySelector('[data-search-count]');
  const input = document.querySelector('[data-search-input]');
  const modeSel = document.querySelector('[data-search-mode]');
  const yearSel = document.querySelector('[data-search-year]');
  const formatSel = document.querySelector('[data-search-format]');
  if (!root) return;

  const q = (input?.value || '').trim().toLowerCase();
  const mode = modeSel?.value || 'hybrid';
  const yearMin = Number(yearSel?.value || 0);
  const format = formatSel?.value || 'all';

  const matches = SEARCH_CORPUS.filter((item) => {
    if (!item.modes.includes(mode)) return false;
    if (yearMin && item.year < yearMin) return false;
    if (format !== 'all' && item.format !== format) return false;
    if (!q) return true;
    const hay = `${item.title} ${item.excerpt} ${item.speaker} ${item.terms.join(' ')}`.toLowerCase();
    return q.split(/\s+/).every((token) => hay.includes(token));
  });

  if (countEl) {
    countEl.textContent = `${matches.length} extrait${matches.length > 1 ? 's' : ''} trouvé${matches.length > 1 ? 's' : ''} sur 346 épisodes`;
  }

  if (!matches.length) {
    root.innerHTML = `<p class="empty-msg">Aucun extrait ne correspond à cette combinaison de filtres. Essayez « Quarkus 4 », « Rust » ou « Virtual Threads ».</p>`;
    return;
  }

  root.innerHTML = matches
    .map(
      (item) => `
      <article class="result-row">
        <div class="result-header">
          <div class="result-meta">
            <span class="tabular-num">${escapeHtml(item.title)}</span>
            <span>${escapeHtml(item.date)}</span>
            <span>${escapeHtml(item.speaker)}</span>
          </div>
          <span class="result-score tabular-num">${escapeHtml(item.score)}</span>
        </div>
        <p class="result-excerpt">${escapeHtml(item.excerpt)}</p>
        <div class="result-actions">
          <button type="button" class="text-action" data-play-episode="${item.episode}" data-play-sec="${item.startSec}">
            Écouter à ${formatTime(item.startSec)}
          </button>
          ${
            hasEpisode(item.episode)
              ? `<button type="button" class="text-action-muted action-btn-reset" data-open-episode="${item.episode}">Voir les show notes</button>`
              : ''
          }
          <span class="result-scope">${escapeHtml(item.scope)}</span>
        </div>
      </article>`
    )
    .join('');
}

function initSearch() {
  const form = document.querySelector('[data-search-form]');
  const input = document.querySelector('[data-search-input]');
  const presets = document.querySelector('[data-search-presets]');

  if (presets) {
    presets.innerHTML = SEARCH_PRESETS.map(
      (p) => `<button type="button" class="preset-link" data-preset-query="${escapeHtml(p.query)}">${escapeHtml(p.label)}</button>`
    ).join('');
    presets.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset-query]');
      if (!btn || !input) return;
      input.value = btn.dataset.presetQuery;
      renderSearchResults();
    });
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    renderSearchResults();
  });

  ['input', 'change'].forEach((ev) => {
    form?.addEventListener(ev, () => renderSearchResults());
  });

  renderSearchResults();
}

/* ---------------- Tab 2: Ask LCC (RAG) ---------------- */
function renderAskAnswer(exampleIdOrQuery) {
  const out = document.querySelector('[data-ask-output]');
  if (!out) return;

  const lower = String(exampleIdOrQuery || '').toLowerCase();
  let ex = ASK_EXAMPLES.find((item) => item.id === exampleIdOrQuery);
  if (!ex) {
    if (lower.includes('loom') || lower.includes('virtual') || lower.includes('thread')) ex = ASK_EXAMPLES[1];
    else if (lower.includes('ia') || lower.includes('agent') || lower.includes('llm') || lower.includes('mcp')) ex = ASK_EXAMPLES[2];
    else ex = ASK_EXAMPLES[0];
  }

  out.innerHTML = `
    <div class="ask-answer-grid">
      <article class="ask-synthesis">
        <div class="ask-synthesis-head">
          <h3>Synthèse sourcée</h3>
          <span class="muted-meta">${escapeHtml(ex.model)}</span>
        </div>
        <p>${escapeHtml(ex.summary)}</p>
        <div class="ask-points">
          ${ex.points
            .map(
              (pt) => `
              <div class="ask-point">
                <h4>${escapeHtml(pt.heading)}</h4>
                <p>
                  ${escapeHtml(pt.body)}
                  <button type="button" class="citation-link" data-play-episode="${pt.cite.episode}" data-play-sec="${pt.cite.startSec}">
                    [${escapeHtml(pt.cite.label)}]
                  </button>
                </p>
              </div>`
            )
            .join('')}
        </div>
      </article>
      <aside class="ask-sources">
        <h3>Sources audio</h3>
        <div class="ask-source-list">
          ${ex.sources
            .map(
              (src) => `
              <div class="ask-source-item">
                <div style="display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center;">
                  <button type="button" class="text-action" data-play-episode="${src.episode}" data-play-sec="${src.startSec}">
                    Ep #${src.episode} à ${formatTime(src.startSec)}
                  </button>
                  ${
                    hasEpisode(src.episode)
                      ? `<button type="button" class="text-action-muted action-btn-reset" data-open-episode="${src.episode}">Show notes</button>`
                      : ''
                  }
                </div>
                <span class="muted-meta">${escapeHtml(src.speaker)}</span>
                <p>« ${escapeHtml(src.quote)} »</p>
              </div>`
            )
            .join('')}
        </div>
      </aside>
    </div>`;
}

function initAsk() {
  const form = document.querySelector('[data-ask-form]');
  const input = document.querySelector('[data-ask-input]');
  const presets = document.querySelector('[data-ask-presets]');

  if (presets) {
    presets.innerHTML = ASK_EXAMPLES.map(
      (ex) => `<button type="button" class="preset-link" data-ask-preset="${ex.id}">${escapeHtml(ex.prompt)}</button>`
    ).join('');
    presets.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ask-preset]');
      if (!btn) return;
      const ex = ASK_EXAMPLES.find((a) => a.id === btn.dataset.askPreset);
      if (ex && input) input.value = ex.prompt;
      renderAskAnswer(btn.dataset.askPreset);
    });
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    renderAskAnswer(input?.value || 'rust');
  });

  renderAskAnswer('rust');
}

/* ---------------- Tab 3: 2009-2026 Trends SVG Chart ---------------- */
function renderTrendsChart() {
  const chartBox = document.querySelector('[data-trends-chart]');
  const legendBox = document.querySelector('[data-trends-legend]');
  const drillBox = document.querySelector('[data-trends-drilldown]');
  if (!chartBox) return;

  const palette = [
    getCssVar('--chart-1', '#f47b1a'),
    getCssVar('--chart-2', '#2d9d8a'),
    getCssVar('--chart-3', '#4f7cac'),
    getCssVar('--chart-4', '#a855f7')
  ];
  const ink = getCssVar('--ink', '#111827');
  const muted = getCssVar('--muted', '#64748b');
  const rule = getCssVar('--rule', '#cbd5e1');

  const W = 760;
  const H = 290;
  const pad = { top: 20, right: 20, bottom: 38, left: 42 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const activeNames = state.activeTrendTerms.filter((t) => TRENDS_SERIES[t]);
  let maxVal = 5;
  activeNames.forEach((name) => {
    TRENDS_SERIES[name][state.trendMetric].forEach((v) => {
      if (v > maxVal) maxVal = v;
    });
  });
  maxVal = Math.ceil(maxVal / 5) * 5;

  const xPos = (idx) => pad.left + (idx / (TRENDS_YEARS.length - 1)) * plotW;
  const yPos = (val) => pad.top + plotH - (val / maxVal) * plotH;

  const gridLines = [0, 0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = pad.top + plotH * (1 - f);
      return `
        <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" stroke="${rule}" stroke-width="1" />
        <text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" fill="${muted}" font-size="12" text-anchor="end">${Math.round(maxVal * f)}</text>`;
    })
    .join('');

  const xLabels = TRENDS_YEARS.filter((_, i) => i % 2 === 0 || i === TRENDS_YEARS.length - 1)
    .map((yr) => {
      const idx = TRENDS_YEARS.indexOf(yr);
      const isSelected = yr === state.selectedTrendYear;
      return `<text x="${xPos(idx).toFixed(1)}" y="${H - 12}" fill="${isSelected ? ink : muted}" font-weight="${isSelected ? 700 : 400}" font-size="12" text-anchor="middle">${yr}</text>`;
    })
    .join('');

  const selIdx = TRENDS_YEARS.indexOf(state.selectedTrendYear);
  const activeGuide =
    selIdx >= 0
      ? `<line x1="${xPos(selIdx).toFixed(1)}" y1="${pad.top}" x2="${xPos(selIdx).toFixed(1)}" y2="${pad.top + plotH}" stroke="${palette[0]}" stroke-width="1" stroke-dasharray="4 4" />`
      : '';

  const lines = activeNames
    .map((name, sIdx) => {
      const vals = TRENDS_SERIES[name][state.trendMetric];
      const color = palette[sIdx % palette.length];
      const pts = vals.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
      const activeDot =
        selIdx >= 0
          ? `<circle cx="${xPos(selIdx).toFixed(1)}" cy="${yPos(vals[selIdx]).toFixed(1)}" r="4.5" fill="${color}" />`
          : '';
      return `<polyline fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${pts}" />${activeDot}`;
    })
    .join('');

  const hitTargets = TRENDS_YEARS.map((yr, i) => {
    const colW = plotW / TRENDS_YEARS.length;
    const x = xPos(i) - colW / 2;
    return `<rect x="${x.toFixed(1)}" y="${pad.top}" width="${colW.toFixed(1)}" height="${plotH + 28}" fill="transparent" style="cursor:pointer" data-year-pick="${yr}"><title>${yr}</title></rect>`;
  }).join('');

  chartBox.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Évolution des sujets de 2009 à 2026 dans Les Cast Codeurs">
      ${gridLines}
      ${activeGuide}
      ${lines}
      ${xLabels}
      ${hitTargets}
    </svg>`;

  if (legendBox) {
    legendBox.innerHTML = activeNames
      .map((name, sIdx) => {
        const val = TRENDS_SERIES[name][state.trendMetric][selIdx] ?? 0;
        const color = palette[sIdx % palette.length];
        return `
          <div class="legend-item">
            <span class="legend-swatch" style="background:${color}" aria-hidden="true"></span>
            <span>${escapeHtml(name)}</span>
            <strong class="tabular-num">${val}</strong>
          </div>`;
      })
      .join('');
  }

  if (drillBox) {
    const yr = state.selectedTrendYear;
    const hits = TREND_DRILLDOWN[yr] || TREND_DRILLDOWN[2026];
    const heading = TREND_DRILLDOWN[yr]
      ? `Épisodes marquants en ${yr}`
      : `Aperçu des archives (${yr} sélectionné, extraits de référence affichés)`;
    drillBox.innerHTML = `
      <p class="drill-heading">${escapeHtml(heading)}</p>
      <div class="drill-list">
        ${hits
          .map(
            (h) => `
            <div class="drill-row">
              <div style="display:flex; flex-wrap:wrap; gap:0.85rem; align-items:center;">
                <button type="button" class="text-action" data-play-episode="${h.episode}" data-play-sec="${h.startSec}">
                  ${escapeHtml(h.title)} (${formatTime(h.startSec)})
                </button>
                ${
                  hasEpisode(h.episode)
                    ? `<button type="button" class="text-action-muted action-btn-reset" data-open-episode="${h.episode}">Show notes</button>`
                    : ''
                }
              </div>
              <p>${escapeHtml(h.note)}</p>
            </div>`
          )
          .join('')}
      </div>`;
  }
}

function initTrends() {
  const presets = document.querySelector('[data-trends-presets]');
  const metricSel = document.querySelector('[data-trends-metric]');
  const chartBox = document.querySelector('[data-trends-chart]');

  if (presets) {
    presets.innerHTML = TRENDS_PRESETS.map(
      (p, i) => `<button type="button" class="preset-link" data-trend-preset="${i}">${escapeHtml(p.label)}</button>`
    ).join('');
    presets.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-trend-preset]');
      if (!btn) return;
      state.activeTrendTerms = TRENDS_PRESETS[Number(btn.dataset.trendPreset)].terms;
      renderTrendsChart();
    });
  }

  metricSel?.addEventListener('change', (e) => {
    state.trendMetric = e.target.value;
    renderTrendsChart();
  });

  chartBox?.addEventListener('click', (e) => {
    const target = e.target.closest('[data-year-pick]');
    if (!target) return;
    state.selectedTrendYear = Number(target.dataset.yearPick);
    renderTrendsChart();
  });

  renderTrendsChart();
}

/* ---------------- Tab 4: Chapters & Podcasting 2.0 JSON ---------------- */
function renderChaptersPane() {
  const listEl = document.querySelector('[data-chapters-ep-list]');
  const detailEl = document.querySelector('[data-chapters-detail]');
  if (!listEl || !detailEl) return;

  const chapterEpisodes = FALLBACK_EPISODES.filter((ep) => ep.chapters?.length);
  listEl.innerHTML = chapterEpisodes
    .slice(0, 5)
    .map(
      (ep) => `
      <button type="button" class="ep-select-row ${ep.number === state.selectedChapterEpisode ? 'is-selected' : ''}" data-pick-chapter-ep="${ep.number}">
        <span class="tabular-num">Épisode ${ep.number} · ${escapeHtml(ep.date)}</span>
        <strong>${escapeHtml(ep.shortTitle)}</strong>
      </button>`
    )
    .join('');

  const ep = getEpisodeByNumber(state.selectedChapterEpisode);
  const chapters = ep.chapters?.length ? ep.chapters : sampleChaptersByEp.get(346) || [];
  const jsonPayload = {
    version: '1.2.0',
    title: ep.title,
    chapters: chapters.map((ch) => ({ startTime: ch.startSec, title: ch.title }))
  };

  detailEl.innerHTML = `
    <div class="chapters-detail-head">
      <div>
        <h3>${escapeHtml(ep.title)}</h3>
        <p class="muted-meta">${escapeHtml(ep.date)}${ep.duration ? ` · ${escapeHtml(ep.duration)}` : ''}${ep.hosts?.length ? ` · ${escapeHtml(ep.hosts.join(', '))}` : ''}</p>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:1rem; align-items:center;">
        <button type="button" class="text-action" data-open-episode="${ep.number}">Voir les show notes</button>
        <button type="button" class="preset-link" data-toggle-chapter-json>
          ${state.showChapterJson ? 'Voir la timeline' : 'Voir le JSON Podcasting 2.0'}
        </button>
      </div>
    </div>
    ${
      state.showChapterJson
        ? `<pre class="json-preview">${escapeHtml(JSON.stringify(jsonPayload, null, 2))}</pre>`
        : `<ol class="chapters-timeline">
            ${chapters
              .map(
                (ch) => `
                <li>
                  <button type="button" class="chapter-jump" data-play-episode="${ep.number}" data-play-sec="${ch.startSec}">
                    <span class="tabular-time">${formatTime(ch.startSec)}</span>
                    <span class="chapter-name">${escapeHtml(ch.title)}</span>
                  </button>
                </li>`
              )
              .join('')}
          </ol>`
    }`;
}

function initChapters() {
  const listEl = document.querySelector('[data-chapters-ep-list]');
  const detailEl = document.querySelector('[data-chapters-detail]');

  listEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pick-chapter-ep]');
    if (!btn) return;
    state.selectedChapterEpisode = Number(btn.dataset.pickChapterEp);
    state.showChapterJson = false;
    renderChaptersPane();
  });

  detailEl?.addEventListener('click', (e) => {
    if (e.target.closest('[data-toggle-chapter-json]')) {
      state.showChapterJson = !state.showChapterJson;
      renderChaptersPane();
    }
  });

  renderChaptersPane();
}

/* ---------------- Tab 5: Clips & Quote Card Canvas ---------------- */
let cachedMascotImage = null;
function loadMascotImage() {
  if (cachedMascotImage) return cachedMascotImage;
  const img = new Image();
  img.src = './assets/modern-lcc-logo.svg';
  img.onload = () => drawQuoteCard();
  cachedMascotImage = img;
  return img;
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawQuoteCard() {
  const canvas = document.getElementById('quote-card-canvas');
  const editor = document.querySelector('[data-clip-editor]');
  if (!canvas || !editor) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const stylePreset = document.querySelector('[data-clip-palette]')?.value || 'theme';
  let bg = getCssVar('--card-bg', '#1b1512');
  let fg = getCssVar('--ink', '#f4efea');
  let muted = getCssVar('--muted', '#aba198');
  let accent = getCssVar('--accent', '#f47b1a');

  if (stylePreset === 'light') {
    bg = '#ffffff';
    fg = '#0f172a';
    muted = '#475569';
    accent = '#c2410c';
  } else if (stylePreset === 'marine') {
    bg = '#0d1b2a';
    fg = '#f8fafc';
    muted = '#94a3b8';
    accent = '#e86314';
  } else if (stylePreset === 'dark') {
    bg = '#120e0c';
    fg = '#f4efea';
    muted = '#aba198';
    accent = '#f47b1a';
  }

  const W = canvas.width;
  const H = canvas.height;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 14, H);

  const mascot = loadMascotImage();
  if (mascot.complete && mascot.naturalWidth > 0) {
    ctx.drawImage(mascot, W - 260, H - 270, 220, 220);
  }

  const quote = editor.value.trim() || CLIP_SAMPLE.cues[0].text;
  const headingFont = getCssVar('--font-display', 'sans-serif');
  const bodyFont = getCssVar('--font-body', 'sans-serif');

  ctx.fillStyle = accent;
  ctx.font = `700 22px ${bodyFont}`;
  ctx.fillText(`LES CAST CODEURS  ·  ÉPISODE ${CLIP_SAMPLE.episode}`, 76, 98);

  ctx.fillStyle = fg;
  ctx.font = `600 42px ${headingFont}`;
  const lines = wrapCanvasText(ctx, `« ${quote} »`, W - 360).slice(0, 6);
  lines.forEach((line, i) => {
    ctx.fillText(line, 76, 185 + i * 56);
  });

  ctx.fillStyle = muted;
  ctx.font = `500 22px ${bodyFont}`;
  ctx.fillText(CLIP_SAMPLE.title, 76, H - 96);
  ctx.fillText('lescastcodeurs.com', 76, H - 62);
}

function initClips() {
  const cuesBox = document.querySelector('[data-clip-cues]');
  const editor = document.querySelector('[data-clip-editor]');
  const paletteSel = document.querySelector('[data-clip-palette]');
  const dlBtn = document.querySelector('[data-clip-download]');

  if (cuesBox) {
    cuesBox.innerHTML = CLIP_SAMPLE.cues
      .map(
        (c) => `
        <label class="cue-option">
          <input type="checkbox" value="${c.id}" ${state.selectedCueIds.has(c.id) ? 'checked' : ''}>
          <span><strong class="tabular-time">${c.time}</strong> · ${escapeHtml(c.speaker)} : ${escapeHtml(c.text)}</span>
        </label>`
      )
      .join('');

    const syncFromCues = () => {
      if (!editor) return;
      const joined = CLIP_SAMPLE.cues
        .filter((c) => state.selectedCueIds.has(c.id))
        .map((c) => c.text)
        .join(' ');
      editor.value = joined || CLIP_SAMPLE.cues[0].text;
      drawQuoteCard();
    };

    cuesBox.addEventListener('change', (e) => {
      const cb = e.target;
      if (cb.checked) state.selectedCueIds.add(cb.value);
      else state.selectedCueIds.delete(cb.value);
      syncFromCues();
    });
    syncFromCues();
  }

  editor?.addEventListener('input', () => drawQuoteCard());
  paletteSel?.addEventListener('change', () => drawQuoteCard());
  dlBtn?.addEventListener('click', () => {
    const canvas = document.getElementById('quote-card-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `lescastcodeurs-ep${CLIP_SAMPLE.episode}-citation.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  });
}

/* ---------------- Optional Theme Switcher (Revue Technique) ---------------- */
function initThemeControl() {
  const control = document.querySelector('[data-theme-control]');
  if (!control) return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  const apply = (val) => {
    if (meta) meta.setAttribute('content', val);
    control.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setTheme === val));
    });
    try {
      if (val === 'light dark') localStorage.removeItem('lcc-theme');
      else localStorage.setItem('lcc-theme', val);
    } catch {
      /* ignore */
    }
    window.requestAnimationFrame(() => {
      renderTrendsChart();
      drawQuoteCard();
    });
  };

  let initial = 'light dark';
  try {
    initial = localStorage.getItem('lcc-theme') || 'light dark';
  } catch {
    /* ignore */
  }
  apply(initial);

  control.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-set-theme]');
    if (!btn) return;
    apply(btn.dataset.setTheme);
  });
}

/* ---------------- Boot ---------------- */
export async function bootProposal() {
  initScrollHeader();
  initAudioDock();
  initExplorerTabs();
  initSearch();
  initAsk();
  initTrends();
  initChapters();
  initClips();
  initThemeControl();
  renderTeam();

  document.querySelectorAll('[data-sponsor-mode]').forEach((btn) => {
    btn.addEventListener('click', () => setSponsorMode(btn.dataset.sponsorMode));
  });
  setSponsorMode('sponsor');
  setExplorerTab('search');

  await loadEpisodesIndex();
  renderPublicEpisodes();
  renderSearchResults();
  renderAskAnswer('rust');
  renderTrendsChart();
  initNavigation();
}
