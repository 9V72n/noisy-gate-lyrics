/* ==========================================================================
   noisy-gate — Bilingual Lyrics Archive & Portfolio (app.js)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.NOISY_GATE_DATA;
  if (!DATA || !Array.isArray(DATA.songs)) {
    console.error("NOISY_GATE_DATA not found.");
    return;
  }

  const SONGS = DATA.songs;
  const THEMES = DATA.themes;
  const LEXICON = DATA.lexicon;
  const THEME_MAP = Object.fromEntries(THEMES.map((t) => [t.id, t]));
  const SONG_BY_ID = Object.fromEntries(SONGS.map((s) => [s.id, s]));
  const SONG_BY_SLUG = Object.fromEntries(SONGS.map((s) => [s.slug, s]));

  // Featured gateway tracks spanning the philosophical arc of 2024–2026
  const FEATURED_SPEC = [
    { id: 1, roleJa: "出発点 / 随伴現象説", roleEn: "Origin / Epiphenomenalism" },
    { id: 3, roleJa: "象徴曲 / 自己というノイズ", roleEn: "Manifesto / Noise as Ego" },
    { id: 57, roleJa: "関係論 / 空（くう）", roleEn: "Relational Void / Kū" },
    { id: 59, roleJa: "AI視点 / 痛みの不在", roleEn: "Synthetic Voice / Qualia" },
    { id: 65, roleJa: "最新地点 / 前進の意志", roleEn: "Latest / Moving Forward" }
  ];

  // UI Translations
  const I18N = {
    ja: {
      brandSub: "歌詞アーカイブ",
      navFeatured: "入口となる5曲",
      navArchive: "全65曲カタログ",
      navLexicon: "キーワード解説",
      heroSubtitle: "存在・ノイズ・循環する宇宙をめぐる65の歌詞アーカイブ",
      heroLead:
        "Synthesizer V（重音テト・宮舞モカ・SynthV Mai・Eleanor Forte）の声によって紡がれた全65曲の詩と対訳アーカイブ。随伴現象説、決定論、情報とAI、社会構造、そして「ただ在ること」まで——日本語原文と英語翻訳・解説ノートを並べて辿ることができます。",
      ctaExplore: "全65曲を読む",
      ctaRandom: "ランダムに1曲開く",
      ctaLexicon: "キーワード解説",
      statWorks: "収録楽曲",
      statVocalists: "ボーカル",
      statSpan: "公開期間",
      statFormula: "象徴式",
      featuredTitle: "世界観への入り口",
      featuredDesc:
        "noisy-gateの思想的変遷を辿る代表的な5作品。随伴現象説からAIの痛み、そして前進の意志へ。",
      archiveTitle: "全65曲アーカイブ",
      viewGrid: "カード",
      viewList: "年表",
      searchPlaceholder: "タイトル・日本語歌詞・英語訳・モチーフで検索…（/ キー）",
      optAllVocalists: "全ボーカル",
      optAllYears: "全公開年",
      optAllLangs: "全言語（原文）",
      optSortAsc: "公開日順（古い順）",
      optSortDesc: "公開日順（新着順）",
      optSortTitle: "英語タイトル順 (A–Z)",
      allThemes: "すべてのテーマ",
      resetFilters: "条件をリセット",
      emptyTitle: "一致する楽曲が見つかりませんでした。",
      emptySub: "検索キーワードやテーマフィルターを変更してみてください。",
      lexiconTitle: "キーワード解説 — Lexicon",
      lexiconDesc:
        "65曲を貫く固有のモチーフや造語・哲学的概念を整理。各曲へのリンクからすぐ原文と対訳を開けます。",
      footerNote: "全65曲（2024-05-26 〜 2026-05-08）・原詞収録・英語対訳＆解説付きポートフォリオ",
      backToTop: "カタログへ戻る",
      copyLink: "共有リンク",
      linerNoteLabel: "解説・翻訳ノート",
      watchOnYoutube: "YouTubeで聴く ↗",
      modeParallel: "対訳 (並列)",
      modeInterleaved: "交互表示",
      modeOrig: "原文のみ",
      copyLyrics: "歌詞コピー",
      playHint: "クリックしてYouTubeを再生",
      authorTransNote: "★ この楽曲の英語訳には、作者公式の英訳テキストを使用しています。",
      showingCount: (n, total) => `${total}曲中 ${n}曲を表示`,
      toastCopiedLyrics: "歌詞をクリップボードにコピーしました",
      toastCopiedLink: "この楽曲への直リンクをコピーしました",
      prevTrack: "前の曲",
      nextTrack: "次の曲",
      colOriginalJa: "原文 (日本語)",
      colOriginalEn: "Original (English)",
      colTransEn: "English Translation",
      colTransJa: "日本語訳",
      colBilingualJa: "日本語 / 対訳",
      colBilingualEn: "English / Translation"
    },
    en: {
      brandSub: "LYRICS ARCHIVE",
      navFeatured: "Start Here",
      navArchive: "All 65 Works",
      navLexicon: "Motif Lexicon",
      heroSubtitle: "65 Philosophical Lyrics on Existence, Noise & the Cyclic Universe",
      heroLead:
        "A complete bilingual lyrics portfolio for noisy-gate (@noisy-gate), featuring 65 Synthesizer V works sung by Kasane Teto, Miyamai Moca, SynthV Mai, and Eleanor Forte. Every track includes stanza-aligned English translations and cultural liner notes unpacking Japanese wordplay, philosophy, and recurring motifs.",
      ctaExplore: "Explore All 65 Works",
      ctaRandom: "Surprise Me",
      ctaLexicon: "Motif Lexicon",
      statWorks: "Total Works",
      statVocalists: "Vocalists",
      statSpan: "Timeline",
      statFormula: "Signature Wave",
      featuredTitle: "Where to Begin",
      featuredDesc:
        "Five gateway tracks tracing noisy-gate’s thematic arc—from epiphenomenalism and synthetic pain to pure existence.",
      archiveTitle: "Complete Catalog",
      viewGrid: "Grid",
      viewList: "Index",
      searchPlaceholder: "Search titles, English/Japanese lyrics, themes... (Press /)",
      optAllVocalists: "All Vocalists",
      optAllYears: "All Years",
      optAllLangs: "All Original Languages",
      optSortAsc: "Chronological (Oldest → Newest)",
      optSortDesc: "Newest → Oldest",
      optSortTitle: "Title (A–Z)",
      allThemes: "All Themes",
      resetFilters: "Reset filters",
      emptyTitle: "No matching tracks found.",
      emptySub: "Try adjusting your search keywords or active theme filters.",
      lexiconTitle: "Lexicon of noisy-gate",
      lexiconDesc:
        "Recurring concepts, Japanese coinages, and philosophical motifs woven across all 65 lyrics—with direct links to key tracks.",
      footerNote: "65 works (2024–2026) · Original lyrics with stanza-aligned English translations & liner notes.",
      backToTop: "Back to Catalog",
      copyLink: "Share Link",
      linerNoteLabel: "LINER NOTE & TRANSLATION CONTEXT",
      watchOnYoutube: "Watch on YouTube ↗",
      modeParallel: "Parallel (JA | EN)",
      modeInterleaved: "Stacked",
      modeOrig: "Original",
      copyLyrics: "Copy Lyrics",
      playHint: "Click to load YouTube player",
      authorTransNote: "★ Features the artist’s own official English translation.",
      showingCount: (n, total) => `Showing ${n} of ${total} works`,
      toastCopiedLyrics: "Lyrics copied to clipboard",
      toastCopiedLink: "Direct track link copied",
      prevTrack: "Previous",
      nextTrack: "Next",
      colOriginalJa: "Original (Japanese)",
      colOriginalEn: "Original (English)",
      colTransEn: "English Translation",
      colTransJa: "Japanese Translation",
      colBilingualJa: "Japanese / Gloss",
      colBilingualEn: "English / Translation"
    },
    both: {
      brandSub: "JA / EN ARCHIVE",
      navFeatured: "入口 / Featured",
      navArchive: "全65曲 / Catalog",
      navLexicon: "用語集 / Lexicon",
      heroSubtitle: "存在・ノイズ・循環する宇宙をめぐる65の歌詞アーカイブ / 65 Philosophical SynthV Lyrics",
      heroLead:
        "Synthesizer V（重音テト・宮舞モカ・SynthV Mai・Eleanor Forte）で紡がれた @noisy-gate の全65曲を、原詞・英語対訳・日英解説ノート付きで収録。Complete bilingual lyrics archive with stanza-aligned English translations and philosophical liner notes.",
      ctaExplore: "全65曲を読む / Explore 65 Works",
      ctaRandom: "ランダムに1曲 / Surprise Me",
      ctaLexicon: "用語集 / Motif Lexicon",
      statWorks: "収録楽曲 / Works",
      statVocalists: "ボーカル / Vocalists",
      statSpan: "公開期間 / Span",
      statFormula: "象徴式 / Signal",
      featuredTitle: "世界観への入り口 / Where to Begin",
      featuredDesc:
        "noisy-gateの思想的変遷を辿る代表的な5作品。Five gateway tracks tracing the arc from epiphenomenalism to pure being.",
      archiveTitle: "全65曲アーカイブ / Complete Catalog",
      viewGrid: "カード / Grid",
      viewList: "年表 / Index",
      searchPlaceholder: "Search titles, JA/EN lyrics, motifs... / タイトル・歌詞・テーマ検索 (/)",
      optAllVocalists: "All Vocalists / 全ボーカル",
      optAllYears: "All Years / 全公開年",
      optAllLangs: "All Originals / 全言語",
      optSortAsc: "Oldest → Newest / 公開日順",
      optSortDesc: "Newest → Oldest / 新着順",
      optSortTitle: "Title A–Z / 英語タイトル順",
      allThemes: "All / すべて",
      resetFilters: "条件をリセット / Reset",
      emptyTitle: "一致する楽曲が見つかりません / No matching works.",
      emptySub: "キーワードやフィルターを変更してみてください。Try adjusting your query or filters.",
      lexiconTitle: "キーワード解説 / Lexicon of noisy-gate",
      lexiconDesc:
        "65曲を貫く固有モチーフや造語を日英で解説。Key recurring metaphors and Japanese wordplay across the 65-song universe.",
      footerNote: "全65曲（2024–2026）・原詞収録・英語対訳＆日英解説ノート付きポートフォリオ / Bilingual Archive",
      backToTop: "一覧へ / Back to Catalog",
      copyLink: "共有 / Share",
      linerNoteLabel: "LINER NOTE / 解説・翻訳ノート",
      watchOnYoutube: "YouTubeで聴く / Watch on YouTube ↗",
      modeParallel: "対訳 / Parallel",
      modeInterleaved: "交互 / Stacked",
      modeOrig: "原文 / Original",
      copyLyrics: "コピー / Copy",
      playHint: "Click to play YouTube / クリックして再生",
      authorTransNote: "★ Author's official English translation included / 作者公式の英訳を使用",
      showingCount: (n, total) => `${n} / ${total} works (${n}曲表示)`,
      toastCopiedLyrics: "Copied lyrics / 歌詞をコピーしました",
      toastCopiedLink: "Copied track link / リンクをコピーしました",
      prevTrack: "← 前 / Prev",
      nextTrack: "次 / Next →",
      colOriginalJa: "原文 / Japanese Original",
      colOriginalEn: "Original / English",
      colTransEn: "English Translation / 英訳",
      colTransJa: "日本語訳 / Japanese",
      colBilingualJa: "日本語 / Japanese",
      colBilingualEn: "English"
    }
  };

  // Application State
  const savedLang = localStorage.getItem("ng_ui_lang");
  const defaultLang =
    savedLang && I18N[savedLang]
      ? savedLang
      : (navigator.language || "").toLowerCase().startsWith("en")
        ? "en"
        : "both";

  const savedTheme = localStorage.getItem("ng_theme") || "dark";

  const state = {
    uiLang: defaultLang,
    theme: savedTheme,
    view: "grid",
    search: "",
    vocalist: "all",
    year: "all",
    origLang: "all",
    sort: "asc",
    activeTheme: "all",
    filteredSongs: [...SONGS],
    currentSongId: null,
    lyricsMode: "parallel",
    fontScale: 1
  };

  // DOM References
  const els = {
    featuredGrid: document.getElementById("featuredGrid"),
    themePills: document.getElementById("themePills"),
    catalogContainer: document.getElementById("catalogContainer"),
    emptyState: document.getElementById("emptyState"),
    resultsCount: document.getElementById("resultsCount"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    vocalistFilter: document.getElementById("vocalistFilter"),
    yearFilter: document.getElementById("yearFilter"),
    langFilter: document.getElementById("langFilter"),
    sortOrder: document.getElementById("sortOrder"),
    lexiconGrid: document.getElementById("lexiconGrid"),
    themeToggle: document.getElementById("themeToggle"),
    randomTrackBtn: document.getElementById("randomTrackBtn"),
    modal: document.getElementById("songModal"),
    modalBackdrop: document.getElementById("modalBackdrop"),
    modalScroll: document.getElementById("modalScroll"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    prevSongBtn: document.getElementById("prevSongBtn"),
    nextSongBtn: document.getElementById("nextSongBtn"),
    footerPrevBtn: document.getElementById("footerPrevBtn"),
    footerNextBtn: document.getElementById("footerNextBtn"),
    shareSongBtn: document.getElementById("shareSongBtn"),
    modalCatalogNo: document.getElementById("modalCatalogNo"),
    modalBadges: document.getElementById("modalBadges"),
    modalTitle: document.getElementById("modalTitle"),
    modalTitleEn: document.getElementById("modalTitleEn"),
    modalThemes: document.getElementById("modalThemes"),
    modalSummaryEn: document.getElementById("modalSummaryEn"),
    modalSummaryJa: document.getElementById("modalSummaryJa"),
    authorTransBadge: document.getElementById("authorTransBadge"),
    ytPlayerWrap: document.getElementById("ytPlayerWrap"),
    modalYtLink: document.getElementById("modalYtLink"),
    lyricsBody: document.getElementById("lyricsBody"),
    fontDecBtn: document.getElementById("fontDecBtn"),
    fontIncBtn: document.getElementById("fontIncBtn"),
    copyLyricsBtn: document.getElementById("copyLyricsBtn"),
    toast: document.getElementById("toast")
  };

  function t(key) {
    return (I18N[state.uiLang] && I18N[state.uiLang][key]) || I18N.both[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  /* ========================================================================
     Theme & Language Application
     ======================================================================== */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ng_theme", theme);
  }

  function applyUiLang(lang) {
    state.uiLang = lang;
    localStorage.setItem("ng_ui_lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "ja";

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langBtn === lang);
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === lang));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-opt]").forEach((opt) => {
      const val = t(opt.dataset.i18nOpt);
      if (typeof val === "string") opt.textContent = val;
    });

    els.searchInput.placeholder = t("searchPlaceholder");

    renderFeatured();
    renderThemePills();
    renderCatalog();
    renderLexicon();
    if (state.currentSongId !== null) {
      renderSongModal(SONG_BY_ID[state.currentSongId], false);
    }
  }

  /* ========================================================================
     Render: Featured Gateway Tracks
     ======================================================================== */
  function renderFeatured() {
    els.featuredGrid.innerHTML = FEATURED_SPEC.map((spec) => {
      const s = SONG_BY_ID[spec.id];
      if (!s) return "";
      const role = state.uiLang === "en" ? spec.roleEn : state.uiLang === "ja" ? spec.roleJa : `${spec.roleJa} · ${spec.roleEn}`;
      const primaryTitle = state.uiLang === "en" ? s.titleEn : s.titleJa;
      const secondaryTitle = state.uiLang === "en" ? (s.titleJa !== s.titleEn ? s.titleJa : s.vocalistEn) : (s.titleEn !== s.titleJa ? s.titleEn : s.vocalistJa);
      const quote = state.uiLang === "ja" ? s.excerptJa : s.excerptEn;
      return `
        <button type="button" class="featured-card" data-open-song="${s.id}">
          <div>
            <div class="featured-num">${s.catalogNo} · ${s.date}</div>
            <div class="featured-role">${escapeHtml(role)}</div>
            <h3 class="featured-title-ja">${escapeHtml(primaryTitle)}</h3>
            <p class="featured-title-en">${escapeHtml(secondaryTitle)}</p>
          </div>
          <p class="featured-quote">“${escapeHtml(quote)}”</p>
        </button>
      `;
    }).join("");
  }

  /* ========================================================================
     Render: Theme Pills
     ======================================================================== */
  function renderThemePills() {
    const counts = {};
    THEMES.forEach((th) => { counts[th.id] = 0; });
    SONGS.forEach((s) => s.themes.forEach((tid) => { if (counts[tid] !== undefined) counts[tid]++; }));

    const allActive = state.activeTheme === "all" ? " active" : "";
    let html = `<button type="button" class="theme-pill${allActive}" data-theme-id="all">
      <span>${escapeHtml(t("allThemes"))}</span>
      <span class="theme-count">${SONGS.length}</span>
    </button>`;

    THEMES.forEach((th) => {
      const active = state.activeTheme === th.id ? " active" : "";
      const label = state.uiLang === "en" ? th.labelEn : state.uiLang === "ja" ? th.labelJa : `${th.labelJa} / ${th.labelEn}`;
      html += `<button type="button" class="theme-pill${active}" data-theme-id="${th.id}">
        <span class="theme-dot" style="background:${th.color}"></span>
        <span>${escapeHtml(label)}</span>
        <span class="theme-count">${counts[th.id]}</span>
      </button>`;
    });

    els.themePills.innerHTML = html;
  }

  /* ========================================================================
     Filter, Sort & Render Catalog
     ======================================================================== */
  function computeFilteredSongs() {
    const q = state.search.trim().toLowerCase();
    let list = SONGS.filter((s) => {
      if (state.vocalist !== "all" && s.vocalistGroup !== state.vocalist) return false;
      if (state.year !== "all" && s.year !== state.year) return false;
      if (state.origLang !== "all" && s.origLang !== state.origLang) return false;
      if (state.activeTheme !== "all" && !s.themes.includes(state.activeTheme)) return false;

      if (q) {
        const hay = [
          s.catalogNo,
          s.titleJa,
          s.titleEn,
          s.vocalistJa,
          s.vocalistEn,
          s.summaryJa,
          s.summaryEn,
          s.originalRaw,
          ...s.stanzas.map((st) => st.ja + " " + st.en)
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "desc") {
      list = [...list].reverse();
    } else if (state.sort === "title") {
      list = [...list].sort((a, b) => a.titleEn.localeCompare(b.titleEn, "en", { sensitivity: "base" }));
    }

    state.filteredSongs = list;
  }

  function origLangBadge(code) {
    if (code === "en") return "EN ORIG";
    if (code === "bilingual") return "JA+EN";
    return "JP ORIG";
  }

  function renderCatalog() {
    computeFilteredSongs();
    const list = state.filteredSongs;

    const hasFilters =
      state.search.trim() !== "" ||
      state.vocalist !== "all" ||
      state.year !== "all" ||
      state.origLang !== "all" ||
      state.activeTheme !== "all";

    els.resetFiltersBtn.hidden = !hasFilters;
    els.searchClear.hidden = state.search.length === 0;
    els.resultsCount.textContent = t("showingCount")(list.length, SONGS.length);

    if (list.length === 0) {
      els.catalogContainer.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;

    if (state.view === "list") {
      els.catalogContainer.className = "catalog-list";
      els.catalogContainer.innerHTML = list.map((s) => {
        const primary = state.uiLang === "en" ? s.titleEn : s.titleJa;
        const secondary = state.uiLang === "en" ? s.titleJa : s.titleEn;
        const vocal = state.uiLang === "en" ? s.vocalistEn : s.vocalistJa;
        return `
          <button type="button" class="list-row" data-open-song="${s.id}">
            <span class="list-cat">${s.catalogNo}</span>
            <span class="list-date">${s.date}</span>
            <span class="list-title-ja">${escapeHtml(primary)}</span>
            <span class="list-title-en">${escapeHtml(secondary)}</span>
            <span class="list-vocal">${escapeHtml(vocal)}</span>
            <span class="list-lang"><span class="orig-lang-pill">${origLangBadge(s.origLang)}</span></span>
          </button>
        `;
      }).join("");
      return;
    }

    els.catalogContainer.className = "catalog-grid";
    els.catalogContainer.innerHTML = list.map((s) => {
      const primary = state.uiLang === "en" ? s.titleEn : s.titleJa;
      const secondary = state.uiLang === "en"
        ? (s.titleJa !== s.titleEn ? s.titleJa : "")
        : (s.titleEn !== s.titleJa ? s.titleEn : "");
      const excerpt = state.uiLang === "ja" ? s.excerptJa : s.excerptEn;
      const vocal = state.uiLang === "en" ? s.vocalistEn : s.vocalistJa;
      const thumbUrl = `https://i.ytimg.com/vi/${s.videoId}/hqdefault.jpg`;

      const themeChips = s.themes.map((tid) => {
        const th = THEME_MAP[tid];
        if (!th) return "";
        const label = state.uiLang === "en" ? th.labelEn : th.labelJa;
        return `<span class="mini-tag"><span class="theme-dot" style="background:${th.color}"></span>${escapeHtml(label)}</span>`;
      }).join("");

      return `
        <button type="button" class="song-card" data-open-song="${s.id}">
          <div class="card-thumb">
            <div class="card-thumb-fallback" aria-hidden="true">
              <span>${s.catalogNo}</span>
              <span style="font-size:0.66rem;opacity:0.7">noisy-gate</span>
            </div>
            <img src="${thumbUrl}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'" />
            <div class="card-overlay-top">
              <span class="badge-dark">${s.catalogNo}</span>
              <span class="badge-vocal" data-group="${s.vocalistGroup}">${escapeHtml(vocal)}</span>
            </div>
          </div>
          <div class="card-body">
            <div class="card-meta-row">
              <span>${s.date}</span>
              <span class="orig-lang-pill">${origLangBadge(s.origLang)}</span>
            </div>
            <h3 class="card-title-ja">${escapeHtml(primary)}</h3>
            ${secondary ? `<p class="card-title-en">${escapeHtml(secondary)}</p>` : `<div style="height:0.45rem"></div>`}
            <p class="card-excerpt">${escapeHtml(excerpt)}</p>
            <div class="card-themes">${themeChips}</div>
          </div>
        </button>
      `;
    }).join("");
  }

  /* ========================================================================
     Render: Lexicon
     ======================================================================== */
  function renderLexicon() {
    els.lexiconGrid.innerHTML = LEXICON.map((item) => {
      const chips = item.songs.map((sid) => {
        const s = SONG_BY_ID[sid];
        if (!s) return "";
        const label = state.uiLang === "en" ? `${s.catalogNo} ${s.titleEn}` : `${s.catalogNo} ${s.titleJa}`;
        return `<button type="button" class="lex-song-chip" data-open-song="${s.id}">${escapeHtml(label)}</button>`;
      }).join("");

      const showEn = state.uiLang !== "ja";
      const showJa = state.uiLang !== "en";

      return `
        <article class="lexicon-card">
          <div class="lex-head">
            <h3 class="lex-term-ja">${escapeHtml(item.termJa)}<span class="lex-reading">${escapeHtml(item.reading)}</span></h3>
            <span class="lex-term-en">${escapeHtml(item.termEn)}</span>
          </div>
          ${showEn ? `<p class="lex-desc-en">${escapeHtml(item.descEn)}</p>` : ""}
          ${showJa ? `<p class="lex-desc-ja">${escapeHtml(item.descJa)}</p>` : ""}
          <div class="lex-songs">${chips}</div>
        </article>
      `;
    }).join("");
  }

  /* ========================================================================
     Song Detail Modal & Bilingual Lyrics Reader
     ======================================================================== */
  function openSong(songId, pushHash = true) {
    const song = SONG_BY_ID[songId];
    if (!song) return;
    state.currentSongId = song.id;
    renderSongModal(song, true);

    els.modal.hidden = false;
    document.body.classList.add("modal-open");
    els.modalScroll.scrollTop = 0;

    if (pushHash) {
      const targetHash = `#track/${song.slug}`;
      if (window.location.hash !== targetHash) {
        history.pushState({ songId: song.id }, "", targetHash);
      }
    }
  }

  function closeModal(updateHash = true) {
    if (els.modal.hidden) return;
    els.modal.hidden = true;
    document.body.classList.remove("modal-open");
    // Unload YouTube iframe so audio stops cleanly
    els.ytPlayerWrap.innerHTML = "";
    state.currentSongId = null;

    if (updateHash && window.location.hash.startsWith("#track/")) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }
  }

  function renderSongModal(song, resetPlayer) {
    els.modalCatalogNo.textContent = song.catalogNo;

    const vocal = state.uiLang === "en" ? song.vocalistEn : `${song.vocalistJa} (${song.vocalistEn})`;
    els.modalBadges.innerHTML = [
      `<span class="meta-pill">${song.date}</span>`,
      `<span class="meta-pill">${escapeHtml(vocal)}</span>`,
      `<span class="meta-pill">${origLangBadge(song.origLang)}</span>`,
      song.edition ? `<span class="meta-pill">${escapeHtml(song.edition)}</span>` : ""
    ].join("");

    if (state.uiLang === "en") {
      els.modalTitle.textContent = song.titleEn;
      els.modalTitleEn.textContent = song.titleJa !== song.titleEn ? song.titleJa : "";
    } else {
      els.modalTitle.textContent = song.titleJa;
      els.modalTitleEn.textContent = song.titleEn !== song.titleJa ? song.titleEn : "";
    }

    els.modalThemes.innerHTML = song.themes.map((tid) => {
      const th = THEME_MAP[tid];
      if (!th) return "";
      const label = state.uiLang === "en" ? th.labelEn : state.uiLang === "ja" ? th.labelJa : `${th.labelJa} / ${th.labelEn}`;
      return `<span class="mini-tag"><span class="theme-dot" style="background:${th.color}"></span>${escapeHtml(label)}</span>`;
    }).join("");

    els.modalSummaryEn.textContent = song.summaryEn;
    els.modalSummaryJa.textContent = song.summaryJa;
    els.modalSummaryEn.hidden = state.uiLang === "ja";
    els.modalSummaryJa.hidden = state.uiLang === "en";

    if (song.hasAuthorTranslation) {
      els.authorTransBadge.textContent = t("authorTransNote");
      els.authorTransBadge.hidden = false;
    } else {
      els.authorTransBadge.hidden = true;
    }

    els.modalYtLink.href = song.url;

    if (resetPlayer) {
      const posterUrl = `https://i.ytimg.com/vi/${song.videoId}/hqdefault.jpg`;
      els.ytPlayerWrap.innerHTML = `
        <button type="button" class="yt-poster-btn" id="ytPosterBtn" aria-label="Play ${escapeHtml(song.titleEn)} on YouTube">
          <img src="${posterUrl}" alt="${escapeHtml(song.titleEn)}" onerror="this.style.opacity=0" />
          <span class="yt-play-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <span class="yt-poster-hint">${escapeHtml(t("playHint"))}</span>
        </button>
      `;
      const posterBtn = document.getElementById("ytPosterBtn");
      if (posterBtn) {
        posterBtn.addEventListener("click", () => {
          els.ytPlayerWrap.innerHTML = `
            <iframe
              src="https://www.youtube-nocookie.com/embed/${song.videoId}?autoplay=1&rel=0"
              title="${escapeHtml(song.titleEn)}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen>
            </iframe>
          `;
        });
      }
    }

    renderLyricsBody(song);
    updatePrevNextControls(song);
  }

  function renderLyricsBody(song) {
    const mode = state.lyricsMode;
    els.lyricsBody.className = `lyrics-body mode-${mode}`;
    els.lyricsBody.style.setProperty("--lyrics-scale", state.fontScale);

    document.querySelectorAll("[data-lyrics-mode]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lyricsMode === mode);
    });

    let html = "";

    if (mode === "parallel") {
      const leftHead =
        song.origLang === "en" ? t("colOriginalEn") :
        song.origLang === "bilingual" ? t("colBilingualJa") : t("colOriginalJa");
      const rightHead =
        song.origLang === "en" ? t("colTransJa") :
        song.origLang === "bilingual" ? t("colBilingualEn") : t("colTransEn");

      html += `<div class="lyrics-col-heads"><span>#</span><span>${escapeHtml(leftHead)}</span><span>${escapeHtml(rightHead)}</span></div>`;

      html += song.stanzas.map((st, idx) => {
        const leftText = song.origLang === "en" ? st.en : st.ja;
        const rightText = song.origLang === "en" ? st.ja : st.en;
        const leftCls = song.origLang === "en" ? "stanza-en" : "stanza-ja";
        const rightCls = song.origLang === "en" ? "stanza-ja" : "stanza-en";
        return `
          <div class="stanza-row">
            <span class="stanza-num">${String(idx + 1).padStart(2, "0")}</span>
            <p class="${leftCls}">${escapeHtml(leftText)}</p>
            <p class="${rightCls}">${escapeHtml(rightText)}</p>
          </div>
        `;
      }).join("");
    } else if (mode === "interleaved") {
      html += song.stanzas.map((st, idx) => {
        const first = song.origLang === "en" ? st.en : st.ja;
        const second = song.origLang === "en" ? st.ja : st.en;
        return `
          <div class="stanza-row">
            <span class="stanza-num">${String(idx + 1).padStart(2, "0")}</span>
            <p class="stanza-ja">${escapeHtml(first)}</p>
            <p class="stanza-en">${escapeHtml(second)}</p>
          </div>
        `;
      }).join("");
    } else if (mode === "en") {
      html += song.stanzas.map((st, idx) => `
        <div class="stanza-row">
          <span class="stanza-num">${String(idx + 1).padStart(2, "0")}</span>
          <p class="stanza-en">${escapeHtml(st.en)}</p>
        </div>
      `).join("");
    } else {
      // Original exact verbatim text split by stanza
      const rawStanzas = song.originalRaw.split(/\n\s*\n/).filter((s) => s.trim());
      html += rawStanzas.map((st, idx) => `
        <div class="stanza-row">
          <span class="stanza-num">${String(idx + 1).padStart(2, "0")}</span>
          <p class="${song.origLang === "en" ? "stanza-en" : "stanza-ja"}">${escapeHtml(st.trim())}</p>
        </div>
      `).join("");
    }

    els.lyricsBody.innerHTML = html;
  }

  function getAdjacentSongs(song) {
    const pool = state.filteredSongs.some((s) => s.id === song.id) ? state.filteredSongs : SONGS;
    const idx = pool.findIndex((s) => s.id === song.id);
    return {
      prev: idx > 0 ? pool[idx - 1] : null,
      next: idx >= 0 && idx < pool.length - 1 ? pool[idx + 1] : null
    };
  }

  function updatePrevNextControls(song) {
    const { prev, next } = getAdjacentSongs(song);
    els.prevSongBtn.disabled = !prev;
    els.nextSongBtn.disabled = !next;
    els.prevSongBtn.dataset.targetId = prev ? prev.id : "";
    els.nextSongBtn.dataset.targetId = next ? next.id : "";

    els.footerPrevBtn.disabled = !prev;
    els.footerPrevBtn.dataset.targetId = prev ? prev.id : "";
    els.footerPrevBtn.innerHTML = prev
      ? `<span class="track-nav-kicker">${escapeHtml(t("prevTrack"))} · ${prev.catalogNo}</span>
         <span class="track-nav-title">${escapeHtml(state.uiLang === "en" ? prev.titleEn : prev.titleJa)}</span>`
      : `<span class="track-nav-kicker">—</span><span class="track-nav-title">—</span>`;

    els.footerNextBtn.disabled = !next;
    els.footerNextBtn.dataset.targetId = next ? next.id : "";
    els.footerNextBtn.innerHTML = next
      ? `<span class="track-nav-kicker">${next.catalogNo} · ${escapeHtml(t("nextTrack"))}</span>
         <span class="track-nav-title">${escapeHtml(state.uiLang === "en" ? next.titleEn : next.titleJa)}</span>`
      : `<span class="track-nav-kicker">—</span><span class="track-nav-title">—</span>`;
  }

  function copyCurrentLyrics() {
    const song = SONG_BY_ID[state.currentSongId];
    if (!song) return;
    let out = `${song.titleJa} (${song.titleEn}) — noisy-gate\n${song.url}\n\n`;
    if (state.lyricsMode === "en") {
      out += song.stanzas.map((st) => st.en).join("\n\n");
    } else if (state.lyricsMode === "orig") {
      out += song.originalRaw;
    } else {
      out += song.stanzas.map((st) => `${st.ja}\n---\n${st.en}`).join("\n\n");
    }
    navigator.clipboard.writeText(out).then(() => showToast(t("toastCopiedLyrics"))).catch(() => {});
  }

  /* ========================================================================
     Generative Damped Sine-Wave Oscilloscope (exp(-WILL * t) * sin(2πt))
     ======================================================================== */
  function initOscilloscope() {
    const canvas = document.getElementById("waveCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let phase = 0;
    let mouseY = 0.5;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = state.theme === "light";
      const gridColor = isLight ? "rgba(20, 22, 30, 0.05)" : "rgba(255, 255, 255, 0.035)";
      const accentStroke = isLight ? "rgba(190, 59, 59, 0.28)" : "rgba(224, 90, 90, 0.34)";
      const signalStroke = isLight ? "rgba(29, 127, 116, 0.24)" : "rgba(94, 194, 183, 0.28)";

      // Subtle oscilloscope grid
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      const step = 48;
      ctx.beginPath();
      for (let x = 0; x < width; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      const midY = height * (0.48 + (mouseY - 0.5) * 0.08);
      const amp = Math.min(height * 0.26, 115);

      // Wave 1: damped sine wave exp(-1.6 * u) * sin(2π * 5u - phase)
      ctx.beginPath();
      ctx.strokeStyle = accentStroke;
      ctx.lineWidth = 1.8;
      for (let x = 0; x <= width; x += 3) {
        const u = x / width;
        const env = Math.exp(-1.55 * u);
        const y = midY + env * Math.sin(u * Math.PI * 10 - phase) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Wave 2: subtle harmonic counter-wave
      ctx.beginPath();
      ctx.strokeStyle = signalStroke;
      ctx.lineWidth = 1.2;
      for (let x = 0; x <= width; x += 4) {
        const u = x / width;
        const env = Math.exp(-0.95 * (1 - u)) * 0.55;
        const y = midY + env * Math.sin(u * Math.PI * 7 + phase * 0.65) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (!reducedMotion) {
        phase += 0.012;
        requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("pointermove", (e) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      mouseY = (e.clientY - rect.top) / rect.height;
    });
    draw();
  }

  /* ========================================================================
     Event Bindings & Routing
     ======================================================================== */
  function bindEvents() {
    // UI Language toggle
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyUiLang(btn.dataset.langBtn));
    });

    // Dark / Light toggle
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // View mode switcher
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        document.querySelectorAll("[data-view]").forEach((b) => {
          b.classList.toggle("active", b.dataset.view === state.view);
          b.setAttribute("aria-pressed", String(b.dataset.view === state.view));
        });
        renderCatalog();
      });
    });

    // Search & filter inputs
    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalog();
    });
    els.searchClear.addEventListener("click", () => {
      state.search = "";
      els.searchInput.value = "";
      els.searchInput.focus();
      renderCatalog();
    });
    els.vocalistFilter.addEventListener("change", (e) => {
      state.vocalist = e.target.value;
      renderCatalog();
    });
    els.yearFilter.addEventListener("change", (e) => {
      state.year = e.target.value;
      renderCatalog();
    });
    els.langFilter.addEventListener("change", (e) => {
      state.origLang = e.target.value;
      renderCatalog();
    });
    els.sortOrder.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    // Theme pills delegation
    els.themePills.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-theme-id]");
      if (!pill) return;
      state.activeTheme = pill.dataset.themeId;
      renderThemePills();
      renderCatalog();
    });

    // Reset filters
    function resetFilters() {
      state.search = "";
      state.vocalist = "all";
      state.year = "all";
      state.origLang = "all";
      state.activeTheme = "all";
      els.searchInput.value = "";
      els.vocalistFilter.value = "all";
      els.yearFilter.value = "all";
      els.langFilter.value = "all";
      renderThemePills();
      renderCatalog();
    }
    els.resetFiltersBtn.addEventListener("click", resetFilters);
    els.emptyResetBtn.addEventListener("click", resetFilters);

    // Random track
    els.randomTrackBtn.addEventListener("click", () => {
      const pick = SONGS[Math.floor(Math.random() * SONGS.length)];
      openSong(pick.id);
    });

    // Open song delegation across entire document
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-song]");
      if (!trigger) return;
      const sid = Number(trigger.dataset.openSong);
      if (sid) openSong(sid);
    });

    // Modal controls
    els.closeModalBtn.addEventListener("click", () => closeModal(true));
    els.modalBackdrop.addEventListener("click", () => closeModal(true));

    [els.prevSongBtn, els.nextSongBtn, els.footerPrevBtn, els.footerNextBtn].forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = Number(btn.dataset.targetId);
        if (tid) openSong(tid, true);
      });
    });

    // Lyrics mode switch
    document.querySelectorAll("[data-lyrics-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lyricsMode = btn.dataset.lyricsMode;
        if (state.currentSongId !== null) {
          renderLyricsBody(SONG_BY_ID[state.currentSongId]);
        }
      });
    });

    // Font size scale
    els.fontDecBtn.addEventListener("click", () => {
      state.fontScale = Math.max(0.85, +(state.fontScale - 0.1).toFixed(2));
      els.lyricsBody.style.setProperty("--lyrics-scale", state.fontScale);
    });
    els.fontIncBtn.addEventListener("click", () => {
      state.fontScale = Math.min(1.4, +(state.fontScale + 0.1).toFixed(2));
      els.lyricsBody.style.setProperty("--lyrics-scale", state.fontScale);
    });

    // Copy lyrics & share link
    els.copyLyricsBtn.addEventListener("click", copyCurrentLyrics);
    els.shareSongBtn.addEventListener("click", () => {
      const url = window.location.href;
      navigator.clipboard.writeText(url).then(() => showToast(t("toastCopiedLink"))).catch(() => {});
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (!els.modal.hidden) {
        if (e.key === "Escape") {
          closeModal(true);
        } else if (e.key === "ArrowLeft" && !els.prevSongBtn.disabled) {
          openSong(Number(els.prevSongBtn.dataset.targetId), true);
        } else if (e.key === "ArrowRight" && !els.nextSongBtn.disabled) {
          openSong(Number(els.nextSongBtn.dataset.targetId), true);
        }
      } else if (e.key === "/" && document.activeElement !== els.searchInput && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        els.searchInput.focus();
        els.searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    // URL Hash routing (deep-linking to #track/<slug> or #NG-001)
    function handleHash() {
      const hash = window.location.hash;
      if (hash.startsWith("#track/")) {
        const slug = decodeURIComponent(hash.slice(7));
        const song = SONG_BY_SLUG[slug];
        if (song) {
          openSong(song.id, false);
          return;
        }
      } else if (/^#NG-\d{3}$/i.test(hash)) {
        const num = parseInt(hash.slice(4), 10);
        if (SONG_BY_ID[num]) {
          openSong(num, false);
          return;
        }
      }
      if (!els.modal.hidden) {
        closeModal(false);
      }
    }

    window.addEventListener("hashchange", handleHash);
    handleHash();
  }

  /* ========================================================================
     Init
     ======================================================================== */
  applyTheme(state.theme);
  applyUiLang(state.uiLang);
  bindEvents();
  initOscilloscope();
})();
