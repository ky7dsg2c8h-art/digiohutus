(function () {
  "use strict";

  const STORAGE_THEME = "digiohutus_theme";
  const STORAGE_MODE = "digiohutus_mode";
  const STORAGE_DONE = "digiohutus_done_lessons";

  // Sections kept visible in student view (numbered "## 1.", "## 3.", "## 4.")
  const STUDENT_SECTION_NUMBERS = new Set(["1", "3", "4"]);

  const state = {
    manifest: null,
    cache: new Map(),
    currentId: "avaleht",
    done: loadDone(),
    mode: localStorage.getItem(STORAGE_MODE) || "student",
    theme: localStorage.getItem(STORAGE_THEME) || "light",
    searchLoaded: false
  };

  const els = {
    html: document.documentElement,
    body: document.body,
    siteTitle: document.getElementById("siteTitle"),
    siteSubtitle: document.getElementById("siteSubtitle"),
    menuToggle: document.getElementById("menuToggle"),
    backdrop: document.getElementById("backdrop"),
    themeToggle: document.getElementById("themeToggle"),
    modeButtons: document.querySelectorAll(".mode-btn"),
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    searchResults: document.getElementById("searchResults"),
    lessonNav: document.getElementById("lessonNav"),
    progressText: document.getElementById("progressText"),
    progressFill: document.getElementById("progressFill"),
    progressBar: document.getElementById("progressBar"),
    resetProgress: document.getElementById("resetProgress"),
    toolbar: document.getElementById("lessonToolbar"),
    lessonBadge: document.getElementById("lessonBadge"),
    lessonDuration: document.getElementById("lessonDuration"),
    modeBadge: document.getElementById("modeBadge"),
    printBtn: document.getElementById("printBtn"),
    editBtn: document.getElementById("editBtn"),
    jumpNav: document.getElementById("jumpNav"),
    article: document.getElementById("article"),
    overviewGridWrap: document.getElementById("overviewGridWrap"),
    lessonGrid: document.getElementById("lessonGrid"),
    lessonFooter: document.getElementById("lessonFooter"),
    completeBtn: document.getElementById("completeBtn"),
    completeBtnText: document.getElementById("completeBtnText"),
    pager: document.getElementById("pager")
  };

  function loadDone() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_DONE) || "[]");
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveDone() {
    localStorage.setItem(STORAGE_DONE, JSON.stringify([...state.done]));
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(rawUrl) {
    const trimmed = String(rawUrl || "").trim();
    if (!trimmed) return "#";
    if (/^(https?:|mailto:|#|\/)/i.test(trimmed)) return trimmed;
    if (!/^[a-z]+:/i.test(trimmed)) return trimmed;
    return "#";
  }

  function slugify(text) {
    return String(text)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "jaotis";
  }

  function parseInline(text) {
    const codes = [];
    let working = String(text).replace(/`([^`]+)`/g, (_, code) => {
      const idx = codes.push(code) - 1;
      return `\u0000CODE${idx}\u0000`;
    });

    working = escapeHtml(working);

    // Markdown links: [label](url)
    working = working.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const cleanUrl = escapeHtml(safeUrl(url));
      const isExternal = /^https?:/i.test(url);
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${cleanUrl}"${attrs}>${label}</a>`;
    });

    // Bold (**text**) and italic (*text*)
    working = working.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    working = working.replace(/(^|[\s(„"'])(\*([^*]+)\*)(?=$|[\s).,;:!?”"'])/g, "$1<em>$3</em>");

    // Restore inline code
    working = working.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => {
      return `<code>${escapeHtml(codes[Number(i)])}</code>`;
    });

    return working;
  }

  function parseList(lines, startIndex) {
    const firstMatch = lines[startIndex].match(/^(\s*)([*\-]|\d+\.)\s+(.*)$/);
    if (!firstMatch) return { html: "", nextIndex: startIndex };

    const baseIndent = firstMatch[1].length;
    const isOrdered = /\d+\./.test(firstMatch[2]);
    const tag = isOrdered ? "ol" : "ul";
    const items = [];
    let i = startIndex;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        // Peek ahead: if next non-empty line is a deeper/same-level list item, stop cleanly
        break;
      }
      const match = line.match(/^(\s*)([*\-]|\d+\.)\s+(.*)$/);
      if (!match) break;

      const indent = match[1].length;
      const itemOrdered = /\d+\./.test(match[2]);

      if (indent < baseIndent) break;
      if (indent === baseIndent && itemOrdered !== isOrdered) break;

      if (indent > baseIndent && items.length > 0) {
        const nested = parseList(lines, i);
        items[items.length - 1] += nested.html;
        i = nested.nextIndex;
        continue;
      }

      if (indent === baseIndent) {
        items.push(parseInline(match[3].trim()));
        i += 1;
      } else {
        break;
      }
    }

    return {
      html: `<${tag}>${items.map((item) => `<li>${item}</li>`).join("")}</${tag}>`,
      nextIndex: i
    };
  }

  function parseTable(lines, startIndex) {
    const splitRow = (line) =>
      line
        .trim()
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((cell) => cell.trim());

    const headers = splitRow(lines[startIndex]);
    let i = startIndex + 2; // Skip separator row
    const rows = [];

    while (i < lines.length && /^\s*\|/.test(lines[i])) {
      rows.push(splitRow(lines[i]));
      i += 1;
    }

    const thead = `<thead><tr>${headers.map((h) => `<th>${parseInline(h)}</th>`).join("")}</tr></thead>`;
    const tbody = `<tbody>${rows
      .map((row) => `<tr>${row.map((cell) => `<td>${parseInline(cell)}</td>`).join("")}</tr>`)
      .join("")}</tbody>`;

    return {
      html: `<div class="table-wrap"><table>${thead}${tbody}</table></div>`,
      nextIndex: i
    };
  }

  function isTableStart(lines, index) {
    if (index + 1 >= lines.length) return false;
    return (
      /^\s*\|.*\|\s*$/.test(lines[index]) &&
      /^\s*\|[\s:\-|]+\|\s*$/.test(lines[index + 1])
    );
  }

  function renderMarkdownBlocks(markdown) {
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (!line.trim()) {
        i += 1;
        continue;
      }

      // Fenced code block
      const fenceMatch = line.match(/^```(\w*)\s*$/);
      if (fenceMatch) {
        const lang = escapeHtml(fenceMatch[1] || "");
        const codeLines = [];
        i += 1;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1;
        const cls = lang ? ` class="language-${lang}"` : "";
        out.push(`<pre><code${cls}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        continue;
      }

      // Horizontal rule
      if (/^\s*---+\s*$/.test(line)) {
        out.push("<hr>");
        i += 1;
        continue;
      }

      // Headings (### / #### / ## / #)
      const headingMatch = line.match(/^(#{1,4})\s+(.*)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const text = headingMatch[2].trim();
        out.push(`<h${level} id="${slugify(text)}">${parseInline(text)}</h${level}>`);
        i += 1;
        continue;
      }

      // Blockquote
      if (/^\s*>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
          i += 1;
        }
        out.push(`<blockquote><p>${parseInline(quoteLines.join(" ").trim())}</p></blockquote>`);
        continue;
      }

      // Table
      if (isTableStart(lines, i)) {
        const table = parseTable(lines, i);
        out.push(table.html);
        i = table.nextIndex;
        continue;
      }

      // List
      if (/^\s*([*\-]|\d+\.)\s+/.test(line)) {
        const list = parseList(lines, i);
        out.push(list.html);
        i = list.nextIndex;
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,4})\s+/.test(lines[i]) &&
        !/^\s*>\s?/.test(lines[i]) &&
        !/^\s*---+\s*$/.test(lines[i]) &&
        !/^\s*([*\-]|\d+\.)\s+/.test(lines[i]) &&
        !/^```/.test(lines[i]) &&
        !isTableStart(lines, i)
      ) {
        paraLines.push(lines[i].trim());
        i += 1;
      }
      out.push(`<p>${parseInline(paraLines.join(" "))}</p>`);
    }

    return out.join("\n");
  }

  function renderLessonDocument(markdown, isLesson) {
    if (!isLesson) {
      return { html: renderMarkdownBlocks(markdown), sections: [] };
    }

    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    const chunks = [];
    let current = { heading: null, num: null, lines: [] };

    for (const line of lines) {
      const h2 = line.match(/^##\s+(.*)$/);
      if (h2) {
        chunks.push(current);
        const headingText = h2[1].trim();
        const numMatch = headingText.match(/^(\d+)\./);
        current = {
          heading: headingText,
          num: numMatch ? numMatch[1] : null,
          lines: []
        };
      } else {
        current.lines.push(line);
      }
    }
    chunks.push(current);

    let html = "";
    const sections = [];

    for (const chunk of chunks) {
      if (!chunk.heading) {
        html += renderMarkdownBlocks(chunk.lines.join("\n"));
        continue;
      }

      const id = slugify(chunk.heading);
      const isTeacherOnly = chunk.num !== null && !STUDENT_SECTION_NUMBERS.has(chunk.num);
      const audience = isTeacherOnly ? "teacher" : "student";
      const kind = chunk.num === "4" ? "practice" : chunk.num === "3" ? "theory" : "general";
      const badge = isTeacherOnly ? ' <span class="teacher-badge">Õpetajale</span>' : "";

      html += `<section class="lesson-section" id="${id}" data-audience="${audience}" data-kind="${kind}">`;
      html += `<h2>${parseInline(chunk.heading)}${badge}</h2>`;
      html += renderMarkdownBlocks(chunk.lines.join("\n"));
      html += `</section>`;

      sections.push({
        id,
        title: chunk.heading.replace(/^\d+\.\s*/, ""),
        num: chunk.num,
        audience
      });
    }

    return { html, sections };
  }

  function getGithubEditUrl(filePath) {
    const configured = (state.manifest && state.manifest.githubRepoUrl || "").trim().replace(/\/+$/, "");
    if (configured) {
      return `${configured}/edit/main/${filePath}`;
    }

    // Automatically detect GitHub Pages URL: https://<user>.github.io/<repo>/
    const hostMatch = window.location.hostname.match(/^([^.]+)\.github\.io$/i);
    if (hostMatch) {
      const user = hostMatch[1];
      const parts = window.location.pathname.split("/").filter(Boolean);
      const repo = parts[0] || `${user}.github.io`;
      return `https://github.com/${user}/${repo}/edit/main/${filePath}`;
    }

    return "";
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    els.html.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORAGE_THEME, state.theme);
  }

  function applyMode(mode) {
    state.mode = mode === "teacher" ? "teacher" : "student";
    els.html.setAttribute("data-mode", state.mode);
    localStorage.setItem(STORAGE_MODE, state.mode);

    els.modeButtons.forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (els.modeBadge) {
      els.modeBadge.hidden = state.mode !== "teacher";
    }

    const currentLesson = getLessonById(state.currentId);
    if (currentLesson && currentLesson.number !== null) {
      renderJumpNav(currentLesson);
    }
  }

  function getLessonById(id) {
    if (!state.manifest) return null;
    return state.manifest.lessons.find((l) => l.id === id) || state.manifest.lessons[0];
  }

  function getRealLessons() {
    if (!state.manifest) return [];
    return state.manifest.lessons.filter((l) => l.number !== null);
  }

  function updateProgressUI() {
    const total = getRealLessons().length;
    const completed = getRealLessons().filter((l) => state.done.has(l.id)).length;
    const pct = total ? Math.round((completed / total) * 100) : 0;

    els.progressText.textContent = `${completed} / ${total}`;
    els.progressFill.style.width = `${pct}%`;
    els.progressBar.setAttribute("aria-valuemax", String(total));
    els.progressBar.setAttribute("aria-valuenow", String(completed));
  }

  function renderNav() {
    if (!state.manifest) return;
    els.lessonNav.innerHTML = state.manifest.lessons
      .map((lesson) => {
        const isActive = lesson.id === state.currentId;
        const isDone = lesson.number !== null && state.done.has(lesson.id);
        const classes = ["nav-item"];
        if (isActive) classes.push("is-active");
        if (isDone) classes.push("is-done");

        const badge =
          lesson.number === null
            ? "⌂"
            : isDone
            ? "✓"
            : String(lesson.number);

        return `
          <a class="${classes.join(" ")}" href="#${lesson.id}">
            <span class="nav-num" aria-hidden="true">${badge}</span>
            <span class="nav-label">${escapeHtml(lesson.shortTitle)}</span>
          </a>`;
      })
      .join("");
  }

  function renderOverviewCards() {
    const lessons = getRealLessons();
    els.lessonGrid.innerHTML = lessons
      .map((lesson) => {
        const isDone = state.done.has(lesson.id);
        return `
          <a class="lesson-card ${isDone ? "is-done" : ""}" href="#${lesson.id}">
            <div class="lesson-card-top">
              <span class="lesson-card-num">${lesson.number}. tund</span>
              <span class="lesson-card-status">${isDone ? "✓ Läbitud" : escapeHtml(lesson.duration)}</span>
            </div>
            <h3>${escapeHtml(lesson.title)}</h3>
            <p>${escapeHtml(lesson.summary)}</p>
            <span class="lesson-card-foot">Ava tund →</span>
          </a>`;
      })
      .join("");
  }

  function renderJumpNav(lesson) {
    const cached = state.cache.get(lesson.id);
    if (!cached || !cached.sections.length) {
      els.jumpNav.hidden = true;
      return;
    }

    const visibleSections = cached.sections.filter(
      (sec) => state.mode === "teacher" || sec.audience === "student"
    );

    els.jumpNav.innerHTML = visibleSections
      .map((sec) => {
        const cls = sec.audience === "teacher" ? "jump-chip is-teacher" : "jump-chip";
        const label = sec.num ? `${sec.num}. ${sec.title}` : sec.title;
        return `<a class="${cls}" href="#${sec.id}" data-jump-target="${sec.id}">${escapeHtml(label)}</a>`;
      })
      .join("");
    els.jumpNav.hidden = visibleSections.length === 0;
  }

  function renderPager(lesson) {
    const list = state.manifest.lessons;
    const idx = list.findIndex((l) => l.id === lesson.id);
    const prev = idx > 0 ? list[idx - 1] : null;
    const next = idx < list.length - 1 ? list[idx + 1] : null;

    let html = "";
    if (prev) {
      html += `
        <a class="pager-link pager-prev" href="#${prev.id}">
          <small>← Eelmine</small>
          <strong>${escapeHtml(prev.shortTitle)}</strong>
        </a>`;
    }
    if (next) {
      html += `
        <a class="pager-link pager-next" href="#${next.id}">
          <small>Järgmine →</small>
          <strong>${escapeHtml(next.shortTitle)}</strong>
        </a>`;
    }
    els.pager.innerHTML = html;
  }

  function updateCompleteButton(lesson) {
    const isDone = state.done.has(lesson.id);
    els.completeBtn.classList.toggle("is-done", isDone);
    els.completeBtnText.textContent = isDone ? "Tund on märgitud läbituks" : "Märgi tund läbituks";
  }

  async function fetchLessonText(lesson) {
    if (state.cache.has(lesson.id)) {
      return state.cache.get(lesson.id);
    }

    const res = await fetch(lesson.file, { cache: "no-cache" });
    if (!res.ok) {
      throw new Error(`Faili "${lesson.file}" laadimine ebaõnnestus (${res.status})`);
    }
    const raw = await res.text();
    const isLesson = lesson.number !== null;
    const rendered = renderLessonDocument(raw, isLesson);
    const entry = {
      raw,
      plain: raw.replace(/[#>*_`|[\]()]/g, " ").replace(/\s+/g, " ").trim(),
      html: rendered.html,
      sections: rendered.sections
    };
    state.cache.set(lesson.id, entry);
    return entry;
  }

  async function showLesson(id) {
    if (!state.manifest) return;
    const lesson = getLessonById(id);
    state.currentId = lesson.id;

    renderNav();
    closeMobileNav();

    const isLesson = lesson.number !== null;
    els.toolbar.hidden = !isLesson;
    els.overviewGridWrap.hidden = isLesson;
    els.lessonFooter.hidden = !isLesson;
    els.jumpNav.hidden = !isLesson;

    if (isLesson) {
      els.lessonBadge.textContent = `${lesson.number}. tund`;
      els.lessonDuration.textContent = lesson.duration;
      els.modeBadge.hidden = state.mode !== "teacher";

      const editUrl = getGithubEditUrl(lesson.file);
      if (editUrl) {
        els.editBtn.href = editUrl;
        els.editBtn.hidden = false;
      } else {
        els.editBtn.hidden = true;
      }
      updateCompleteButton(lesson);
      renderPager(lesson);
    } else {
      renderOverviewCards();
    }

    try {
      const entry = await fetchLessonText(lesson);
      els.article.innerHTML = entry.html;
      if (isLesson) {
        renderJumpNav(lesson);
      }
      document.title = isLesson
        ? `${lesson.number}. tund: ${lesson.title} · Digiohutus`
        : `${state.manifest.siteTitle}`;
      window.scrollTo({ top: 0, behavior: "auto" });
    } catch (err) {
      els.article.innerHTML = `
        <div class="error-box">
          <h2>Õppematerjali laadimine ei õnnestunud</h2>
          <p>${escapeHtml(err.message)}</p>
          <p>Kui avasid faili otse arvutist (<code>file://</code>), käivita kohalik veebiserver (näiteks <code>python3 -m http.server</code>) või ava sait GitHub Pagesi kaudu.</p>
        </div>`;
    }
  }

  async function ensureAllLoadedForSearch() {
    if (state.searchLoaded || !state.manifest) return;
    await Promise.all(
      state.manifest.lessons.map((lesson) => fetchLessonText(lesson).catch(() => null))
    );
    state.searchLoaded = true;
  }

  function makeSnippet(text, query) {
    const lower = text.toLowerCase();
    const pos = lower.indexOf(query.toLowerCase());
    if (pos === -1) return text.slice(0, 90) + "…";
    const start = Math.max(0, pos - 30);
    const end = Math.min(text.length, pos + query.length + 60);
    const prefix = start > 0 ? "…" : "";
    const suffix = end < text.length ? "…" : "";
    return `${prefix}${text.slice(start, end)}${suffix}`;
  }

  async function handleSearch() {
    const query = els.searchInput.value.trim();
    els.searchClear.hidden = !query;

    if (!query || query.length < 2) {
      els.searchResults.hidden = true;
      els.searchResults.innerHTML = "";
      return;
    }

    await ensureAllLoadedForSearch();
    const q = query.toLowerCase();
    const hits = [];

    for (const lesson of state.manifest.lessons) {
      const entry = state.cache.get(lesson.id);
      if (!entry) continue;
      const hay = `${lesson.title} ${lesson.summary} ${entry.plain}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          lesson,
          snippet: makeSnippet(entry.plain, query)
        });
      }
    }

    if (!hits.length) {
      els.searchResults.innerHTML = `<div class="search-empty">Vastet ei leitud otsingule „${escapeHtml(query)}“.</div>`;
    } else {
      els.searchResults.innerHTML = hits
        .slice(0, 6)
        .map(
          ({ lesson, snippet }) => `
            <a class="search-hit" href="#${lesson.id}">
              <strong>${lesson.number !== null ? `${lesson.number}. tund · ` : ""}${escapeHtml(lesson.shortTitle)}</strong>
              <span>${escapeHtml(snippet)}</span>
            </a>`
        )
        .join("");
    }
    els.searchResults.hidden = false;
  }

  function closeMobileNav() {
    els.body.classList.remove("nav-open");
    els.backdrop.hidden = true;
    els.menuToggle.setAttribute("aria-expanded", "false");
  }

  function toggleMobileNav() {
    const open = !els.body.classList.contains("nav-open");
    els.body.classList.toggle("nav-open", open);
    els.backdrop.hidden = !open;
    els.menuToggle.setAttribute("aria-expanded", String(open));
  }

  function bindEvents() {
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyMode(btn.dataset.mode));
    });

    els.menuToggle.addEventListener("click", toggleMobileNav);
    els.backdrop.addEventListener("click", closeMobileNav);

    els.printBtn.addEventListener("click", () => window.print());

    els.completeBtn.addEventListener("click", () => {
      const lesson = getLessonById(state.currentId);
      if (!lesson || lesson.number === null) return;
      if (state.done.has(lesson.id)) {
        state.done.delete(lesson.id);
      } else {
        state.done.add(lesson.id);
      }
      saveDone();
      updateCompleteButton(lesson);
      updateProgressUI();
      renderNav();
    });

    els.resetProgress.addEventListener("click", () => {
      state.done.clear();
      saveDone();
      updateProgressUI();
      renderNav();
      const lesson = getLessonById(state.currentId);
      if (lesson && lesson.number !== null) updateCompleteButton(lesson);
      if (lesson && lesson.number === null) renderOverviewCards();
    });

    els.searchInput.addEventListener("input", handleSearch);
    els.searchClear.addEventListener("click", () => {
      els.searchInput.value = "";
      handleSearch();
      els.searchInput.focus();
    });

    els.searchResults.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (link) {
        els.searchInput.value = "";
        els.searchClear.hidden = true;
        els.searchResults.hidden = true;
      }
    });

    // Smooth-scroll in-page jump chips without overriding lesson hash route
    els.jumpNav.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-jump-target]");
      if (!link) return;
      e.preventDefault();
      const target = document.getElementById(link.dataset.jumpTarget);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    window.addEventListener("hashchange", () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (!hashId) {
        showLesson("avaleht");
        return;
      }
      const match = state.manifest && state.manifest.lessons.find((l) => l.id === hashId);
      if (match) {
        showLesson(match.id);
      }
    });
  }

  async function init() {
    applyTheme(state.theme);
    applyMode(state.mode);
    bindEvents();

    try {
      const res = await fetch("materjalid/index.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`Seadistusfaili lugemine ebaõnnestus (${res.status})`);
      state.manifest = await res.json();

      els.siteTitle.textContent = state.manifest.siteTitle || "Digiohutus · 9. klass";
      els.siteSubtitle.textContent = state.manifest.siteSubtitle || "Informaatika kursus";

      updateProgressUI();

      const initialId = window.location.hash.replace(/^#/, "") || "avaleht";
      await showLesson(initialId);
    } catch (err) {
      els.article.innerHTML = `
        <div class="error-box">
          <h2>Kursuse andmeid ei õnnestunud laadida</h2>
          <p>${escapeHtml(err.message)}</p>
          <p>Kui avasid faili otse arvutist (<code>file://</code>), ei luba brauser turvalisuse tõttu kohalikke faile automaatselt lugeda. GitHub Pagesis töötab veebisait kohe ning kohalikuks eelvaateks käivita kaustas käsk <code>python3 -m http.server</code>.</p>
        </div>`;
    }
  }

  init();
})();
