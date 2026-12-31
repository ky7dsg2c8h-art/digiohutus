/* Digiohutus · 6. klass — kahevaateline (Õpilase / Õpetaja vaade) õpikeskkond */
(function () {
  "use strict";

  const DATA = window.DIGIOHUTUS_DATA;
  if (!DATA || !Array.isArray(DATA.lessons)) {
    document.getElementById("mainContent").innerHTML =
      '<div class="notice warn">Viga: õppematerjalide fail <code>lessons-data.js</code> ei laadinud.</div>';
    return;
  }

  /* ===== State & Storage ===== */
  const STORE = {
    theme: "digiohutus_theme",
    view: "digiohutus_view",
    answers: "digiohutus_answers",
    quiz: "digiohutus_quiz",
    done: "digiohutus_done"
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore quota errors */
    }
  }

  let state = {
    theme: localStorage.getItem(STORE.theme) || "light",
    view: localStorage.getItem(STORE.view) || "student",
    route: "avaleht",
    answers: loadJson(STORE.answers, {}),
    quiz: loadJson(STORE.quiz, {}),
    done: loadJson(STORE.done, {})
  };

  /* ===== Icons ===== */
  const ICONS = {
    fingerprint: '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    shield: '<path d="M12 2.8 4.5 6v5.4c0 4.9 3.2 9.4 7.5 10.8 4.3-1.4 7.5-5.9 7.5-10.8V6L12 2.8Z"/><path d="m9.2 12.2 1.9 1.9 3.8-4.1"/>',
    bell: '<path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><line x1="2" y1="2" x2="22" y2="22"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    lifebuoy: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'
  };

  function svgIcon(name, size) {
    const s = size || 21;
    const inner = ICONS[name] || ICONS.shield;
    return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  /* ===== Safe HTML & Inline Markdown ===== */
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveHref(rawUrl) {
    const url = rawUrl.trim();
    if (url === "./09-abi-ja-kontaktid.md" || url === "09-abi-ja-kontaktid.md") {
      return { href: "#abi", external: false };
    }
    const mLesson = url.match(/^\.\/0([1-8])-[^/]+\.md$/);
    if (mLesson) {
      return { href: `#tund-${mLesson[1]}`, external: false };
    }
    if (/^https?:\/\//i.test(url)) {
      return { href: url, external: true };
    }
    if (url.startsWith("./pildid/")) {
      return { href: "tunnid/" + url.slice(2), external: false };
    }
    return { href: url, external: false };
  }

  /**
   * Pitfall-proof inline formatter:
   * 1. Tokenize inline `code`
   * 2. Tokenize [label](url) links (so * inside URL query strings like RaRa's _gl=1*... is untouched!)
   * 3. Tokenize safe <br> markers
   * 4. Escape remaining HTML
   * 5. Parse **bold** and *italic*
   * 6. Restore tokens
   */
  function formatInline(raw) {
    const tokens = [];
    const addToken = (html) => {
      const id = `\x00TOK_${tokens.length}\x00`;
      tokens.push(html);
      return id;
    };

    let s = String(raw);

    // 1. Inline code
    s = s.replace(/`([^`\n]+)`/g, (_, code) => addToken(`<code>${escHtml(code)}</code>`));

    // 2. Markdown links [label](url) — supports balanced parens not expected in URLs
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const resolved = resolveHref(url);
      let attrs = resolved.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      if (!resolved.external && /\.(jpe?g|png)$/i.test(resolved.href)) {
        const fname = resolved.href.split("/").pop();
        attrs += ` download="${escHtml(fname)}"`;
      }
      const safeHref = escHtml(resolved.href);
      // Format bold/italic inside label safely
      const innerLabel = formatBasicEmphasis(escHtml(label));
      return addToken(`<a href="${safeHref}"${attrs}>${innerLabel}</a>`);
    });

    // 3. Explicit <br> inside table cells
    s = s.replace(/<br\s*\/?>/gi, () => addToken("<br>"));

    // 4. Escape remaining raw HTML
    s = escHtml(s);

    // 5. Bold and italic
    s = formatBasicEmphasis(s);

    // 6. Restore tokens (may contain nested tokens? No, tokens only hold escaped HTML)
    s = s.replace(/\x00TOK_(\d+)\x00/g, (_, idx) => tokens[Number(idx)] || "");
    return s;
  }

  function formatBasicEmphasis(escaped) {
    let out = escaped.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[^*\w])\*([^*\n]+?)\*(?=$|[^*\w])/g, "$1<em>$2</em>");
    return out;
  }

  function stripMarkdownPlain(md) {
    return String(md)
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/[*_#>|]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* ===== Block Markdown Parser ===== */
  function parseTableLines(lines) {
    const splitRow = (line) => {
      let row = line.trim();
      if (row.startsWith("|")) row = row.slice(1);
      if (row.endsWith("|")) row = row.slice(0, -1);
      return row.split("|").map((c) => c.trim());
    };
    const headers = splitRow(lines[0]);
    const rows = [];
    for (let i = 2; i < lines.length; i++) {
      if (!lines[i].trim().startsWith("|")) break;
      rows.push(splitRow(lines[i]));
    }
    return { headers, rows };
  }

  function renderStaticTable(table) {
    const thead = "<thead><tr>" + table.headers.map((h) => `<th>${formatInline(h)}</th>`).join("") + "</tr></thead>";
    const tbody =
      "<tbody>" +
      table.rows
        .map((row) => "<tr>" + row.map((cell) => `<td>${formatInline(cell)}</td>`).join("") + "</tr>")
        .join("") +
      "</tbody>";
    return `<div class="table-wrap"><table>${thead}${tbody}</table></div>`;
  }

  function renderCompareBlock(rawHtml) {
    // Parse our known two-column flex <div><div><strong>Title</strong><ul><li>...</li></ul></div>...</div>
    const cols = [];
    const divRe = /<div>\s*<strong>([\s\S]*?)<\/strong>\s*<ul>([\s\S]*?)<\/ul>\s*<\/div>/gi;
    let m;
    while ((m = divRe.exec(rawHtml)) !== null) {
      const items = [];
      const liRe = /<li>([\s\S]*?)<\/li>/gi;
      let lm;
      while ((lm = liRe.exec(m[2])) !== null) {
        items.push(lm[1].trim());
      }
      cols.push({ title: m[1].trim(), items });
    }
    if (!cols.length) return "";
    return (
      '<div class="compare-grid">' +
      cols
        .map(
          (c) =>
            `<div class="compare-card"><strong>${c.title}</strong><ul>${c.items
              .map((it) => `<li>${it}</li>`)
              .join("")}</ul></div>`
        )
        .join("") +
      "</div>"
    );
  }

  function renderMarkdownBlocks(md, opts) {
    const options = opts || {};
    const lines = String(md).replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Two-column HTML compare block
      if (trimmed.startsWith('<div style="display:flex')) {
        let block = line;
        let depth = 1;
        i++;
        while (i < lines.length && depth > 0) {
          const l = lines[i];
          const opens = (l.match(/<div\b/gi) || []).length;
          const closes = (l.match(/<\/div>/gi) || []).length;
          depth += opens - closes;
          block += "\n" + l;
          i++;
        }
        out.push(renderCompareBlock(block));
        continue;
      }

      // Horizontal rule
      if (/^---+$/.test(trimmed)) {
        out.push('<hr style="border:0;border-top:1px solid var(--line);margin:26px 0;" />');
        i++;
        continue;
      }

      // Image ![alt](src) — attach optional italic caption line right after
      const mImg = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (mImg) {
        const alt = mImg[1];
        const src = resolveHref(mImg[2]).href;
        let caption = "";
        let j = i + 1;
        while (j < lines.length && !lines[j].trim()) j++;
        if (j < lines.length && /^\*[^*].*\*$/.test(lines[j].trim())) {
          caption = lines[j].trim().slice(1, -1);
          i = j + 1;
        } else {
          i++;
        }
        out.push(
          `<figure class="lesson-figure"><img src="${escHtml(src)}" alt="${escHtml(alt)}" loading="lazy" />` +
            (caption ? `<figcaption>${formatInline(caption)}</figcaption>` : "") +
            `</figure>`
        );
        continue;
      }

      // Headings
      const mH = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (mH) {
        const level = mH[1].length;
        out.push(`<h${level}>${formatInline(mH[2])}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote (supports Sinu vastus or NB! or callouts)
      if (trimmed.startsWith(">")) {
        const qLines = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        const qText = qLines.join("\n").trim();
        if (options.onBlockquote) {
          const custom = options.onBlockquote(qText);
          if (custom !== null) {
            out.push(custom);
            continue;
          }
        }
        const isWarn = qText.startsWith("**NB!**");
        const paras = qText
          .split(/\n{2,}/)
          .map((p) => `<p>${formatInline(p.replace(/\n/g, " "))}</p>`)
          .join("");
        out.push(`<div class="notice${isWarn ? " warn" : ""}">${paras}</div>`);
        continue;
      }

      // Table
      if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|\s*:?-{2,}/.test(lines[i + 1].trim())) {
        const tLines = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          tLines.push(lines[i]);
          i++;
        }
        const table = parseTableLines(tLines);
        if (options.onTable) {
          const custom = options.onTable(table);
          if (custom !== null) {
            out.push(custom);
            continue;
          }
        }
        out.push(renderStaticTable(table));
        continue;
      }

      // Ordered list (with optional nested bullets)
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          const mainText = lines[i].trim().replace(/^\d+\.\s+/, "");
          const sub = [];
          i++;
          while (i < lines.length && /^\s{2,}\*\s+/.test(lines[i])) {
            sub.push(lines[i].trim().replace(/^\*\s+/, ""));
            i++;
          }
          items.push({ mainText, sub });
        }
        const html = items
          .map((it) => {
            const subHtml = it.sub.length
              ? "<ul>" + it.sub.map((s) => `<li>${formatInline(s)}</li>`).join("") + "</ul>"
              : "";
            return `<li>${formatInline(it.mainText)}${subHtml}</li>`;
          })
          .join("");
        out.push(`<ol>${html}</ol>`);
        continue;
      }

      // Unordered list (supports checkboxes [ ] / [x])
      if (/^\*\s+/.test(trimmed)) {
        const rawItems = [];
        while (i < lines.length && /^\*\s+/.test(lines[i].trim())) {
          const itemText = lines[i].trim().replace(/^\*\s+/, "");
          const sub = [];
          i++;
          while (i < lines.length && /^\s{2,}\*\s+/.test(lines[i])) {
            sub.push(lines[i].trim().replace(/^\*\s+/, ""));
            i++;
          }
          rawItems.push({ itemText, sub });
        }
        if (options.onList) {
          const custom = options.onList(rawItems);
          if (custom !== null) {
            out.push(custom);
            continue;
          }
        }
        const html = rawItems
          .map((it) => {
            const subHtml = it.sub.length
              ? "<ul>" + it.sub.map((s) => `<li>${formatInline(s)}</li>`).join("") + "</ul>"
              : "";
            return `<li>${formatInline(it.itemText)}${subHtml}</li>`;
          })
          .join("");
        out.push(`<ul>${html}</ul>`);
        continue;
      }

      // Standalone bold subheading line followed by paragraph/table
      if (/^\*\*[^*]+\*\*$/.test(trimmed)) {
        out.push(`<h3>${formatInline(trimmed.slice(2, -2))}</h3>`);
        i++;
        continue;
      }

      // Paragraph (collect consecutive non-special lines)
      const pLines = [];
      while (i < lines.length) {
        const l = lines[i];
        const t = l.trim();
        if (
          !t ||
          t.startsWith("#") ||
          t.startsWith(">") ||
          t.startsWith("|") ||
          t.startsWith("<div") ||
          /^!\[/.test(t) ||
          /^\*\s+/.test(t) ||
          /^\d+\.\s+/.test(t) ||
          /^---+$/.test(t)
        ) {
          break;
        }
        // Single bold heading line inside paragraph group
        const mLead = t.match(/^\*\*([^*]+)\*\*\s*(\*\(Allikas:.*\)\*)?$/);
        if (mLead && pLines.length === 0) {
          out.push(
            `<h3>${formatInline(mLead[1])}</h3>` +
              (mLead[2] ? `<p style="font-size:13.5px;color:var(--muted);margin-top:-4px;">${formatInline(mLead[2])}</p>` : "")
          );
          i++;
          break;
        }
        pLines.push(t);
        i++;
      }
      if (pLines.length) {
        out.push(`<p>${formatInline(pLines.join(" "))}</p>`);
      }
    }

    return out.join("\n");
  }

  /* ===== Lesson Section Parsing ===== */
  function splitH3Sections(md) {
    const sections = {};
    const order = [];
    const lines = String(md).replace(/\r\n/g, "\n").split("\n");
    let current = "_intro";
    sections[current] = [];
    for (const line of lines) {
      const m = line.match(/^###\s+(.+)$/);
      if (m) {
        current = m[1].trim();
        sections[current] = [];
        order.push(current);
      } else {
        sections[current].push(line);
      }
    }
    const res = {};
    for (const k of Object.keys(sections)) {
      res[k] = sections[k].join("\n").trim();
    }
    res._order = order;
    return res;
  }

  function parseQuizQuestions(md) {
    const lines = String(md).replace(/\r\n/g, "\n").split("\n");
    const questions = [];
    let cur = null;
    for (const line of lines) {
      const mQ = line.match(/^\d+\.\s+\*\*(.+?)\*\*(.*)$/);
      if (mQ) {
        cur = {
          text: mQ[1].trim(),
          note: (mQ[2] || "").replace(/^\s*\*/, "").replace(/\*\s*$/, "").trim(),
          options: []
        };
        questions.push(cur);
        continue;
      }
      const mO = line.match(/^\s*\*\s+\[([ x])\]\s+(.+)$/);
      if (mO && cur) {
        cur.options.push({
          text: mO[2].trim(),
          correct: mO[1] === "x"
        });
      }
    }
    questions.forEach((q) => {
      q.multi = q.options.filter((o) => o.correct).length > 1;
    });
    return questions;
  }

  function parseTeacherData(teacherMd) {
    const secs = splitH3Sections(teacherMd);
    const intro = secs["_intro"] || "";
    const meta = {};
    for (const line of intro.split("\n")) {
      const m = line.match(/^\*\s+\*\*(.+?):\*\*\s*(.+)$/);
      if (m) meta[m[1].trim()] = m[2].trim();
    }
    const lifeSection = secs["Kuidas õpitu aitab õppijat päriselus?"] || "";
    let lifeText = lifeSection;
    let sources = "";
    let grading = "";
    const mSrc = lifeSection.match(/\*\*Kasutatud algallikad:\*\*\s*(.+)/);
    if (mSrc) sources = mSrc[1].trim();
    const mGr = lifeSection.match(/\*\*Hindamine:\*\*\s*([\s\S]+)$/);
    if (mGr) grading = mGr[1].trim();
    lifeText = lifeSection
      .replace(/\*\*Kasutatud algallikad:\*\*[\s\S]*$/m, "")
      .replace(/\*\*Hindamine:\*\*[\s\S]*$/m, "")
      .trim();

    const answersRaw = secs["Õiged vastused"] || "";
    let taskAnswersMd = answersRaw;
    let quizKeyMd = "";
    const qIdx = answersRaw.indexOf("**Tunnikontroll**");
    if (qIdx !== -1) {
      taskAnswersMd = answersRaw.slice(0, qIdx).trim();
      quizKeyMd = answersRaw.slice(qIdx + "**Tunnikontroll**".length).trim();
    }

    return {
      meta,
      outcomesMd: secs["Õpieesmärk ja õpitulemused"] || "",
      lifeText,
      sources,
      grading,
      taskAnswersMd,
      quizKey: parseQuizQuestions(quizKeyMd)
    };
  }

  function parseTasks(practiceMd) {
    const lines = String(practiceMd).replace(/\r\n/g, "\n").split("\n");
    const tasks = [];
    let cur = null;
    for (const line of lines) {
      const m = line.match(/^\*\*(\d+)\.\s+Ülesanne:?(.+?)\*\*$/);
      if (m) {
        cur = {
          num: Number(m[1]),
          title: `${m[1]}. ülesanne${m[2].trim() ? ": " + m[2].trim().replace(/^:\s*/, "") : ""}`,
          rawHeading: line.trim(),
          lines: []
        };
        tasks.push(cur);
      } else if (cur) {
        cur.lines.push(line);
      }
    }
    tasks.forEach((t) => (t.md = t.lines.join("\n").trim()));
    return tasks;
  }

  // Pre-parse all lessons once
  const PARSED = DATA.lessons.map((lesson) => {
    const st = splitH3Sections(lesson.studentMd);
    const te = parseTeacherData(lesson.teacherMd);
    const studentQuiz = parseQuizQuestions(st["Tunnikontroll"] || "");
    // Attach correct flags from teacher key
    studentQuiz.forEach((q, qi) => {
      const keyQ = te.quizKey[qi];
      if (keyQ) {
        q.multi = keyQ.multi;
        q.options.forEach((opt, oi) => {
          opt.correct = Boolean(keyQ.options[oi] && keyQ.options[oi].correct);
        });
      }
    });
    return {
      ...lesson,
      theoryMd: st["Teooria osa"] || "",
      glossaryMd: st["Mõisted"] || "",
      tasks: parseTasks(st["Praktiline osa"] || ""),
      quiz: studentQuiz,
      extraMd: st["Lisalugemist"] || "",
      teacher: te
    };
  });

  /* ===== UI Helpers ===== */
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORE.theme, state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#101b23" : "#122d3a");
  }

  function applyView(view) {
    state.view = view === "teacher" ? "teacher" : "student";
    document.documentElement.setAttribute("data-view", state.view);
    localStorage.setItem(STORE.view, state.view);
    document.querySelectorAll(".view-btn").forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.getElementById("teacherBanner").hidden = state.view !== "teacher";
    renderRoute();
  }

  function getAnswer(key) {
    return state.answers[key] || "";
  }

  function setAnswer(key, val) {
    state.answers[key] = val;
    saveJson(STORE.answers, state.answers);
    const status = document.getElementById("saveStatus");
    if (status) status.textContent = "Salvestatud selles brauseris";
  }

  function completedCount() {
    return PARSED.filter((l) => Boolean(state.done[l.id])).length;
  }

  /* ===== Sidebar & TOC ===== */
  function renderSidebar() {
    const nav = document.getElementById("sidebarNav");
    const homeActive = state.route === "avaleht" ? " active" : "";
    const abiActive = state.route === "abi" ? " active" : "";
    const lessonLinks = PARSED.map((l) => {
      const active = state.route === l.id ? " active" : "";
      const done = state.done[l.id] ? '<span class="nav-done" title="Tunnikontroll läbitud"></span>' : "";
      return `<a href="#${l.id}" class="nav-link${active}">
        <span class="nav-num">${l.num}</span>
        <span class="nav-link-label">${escHtml(l.title)}</span>
        ${done}
      </a>`;
    }).join("");

    nav.innerHTML = `
      <div class="nav-group">
        <div class="nav-group-title">Kursus</div>
        <a href="#avaleht" class="nav-link${homeActive}">
          <span class="nav-num">${svgIcon("home", 13)}</span>
          <span class="nav-link-label">Avaleht</span>
        </a>
      </div>
      <div class="nav-group">
        <div class="nav-group-title">8 tundi</div>
        ${lessonLinks}
      </div>
      <div class="nav-group">
        <div class="nav-group-title">Tugi</div>
        <a href="#abi" class="nav-link${abiActive}">
          <span class="nav-num">${svgIcon("lifebuoy", 13)}</span>
          <span class="nav-link-label">Abi ja kontaktid</span>
        </a>
      </div>
    `;
  }

  function setToc(items) {
    const toc = document.getElementById("tocInner");
    const aside = document.getElementById("pageToc");
    if (!items || !items.length) {
      toc.innerHTML = "";
      aside.style.visibility = "hidden";
      return;
    }
    aside.style.visibility = "visible";
    toc.innerHTML =
      '<div class="toc-title">Sellel lehel</div>' +
      items
        .map(
          (it) =>
            `<a href="#${escHtml(it.id)}" class="toc-link${it.sub ? " toc-sub" : ""}" data-toc="${escHtml(it.id)}">${escHtml(
              it.label
            )}</a>`
        )
        .join("");
  }

  /* ===== Render Home ===== */
  function renderHome() {
    const main = document.getElementById("mainContent");
    main.classList.add("is-home");
    const done = completedCount();

    const cardsHtml = PARSED.map((l) => {
      const doneBadge = state.done[l.id] ? '<span class="badge-done">Läbitud</span>' : "";
      return `<a href="#${l.id}" class="topic-card">
        <div class="topic-icon ${l.badgeClass}">${svgIcon(l.iconName, 22)}</div>
        <div class="topic-card-body">
          <div class="topic-card-meta"><span>${l.num}. tund · ${escHtml(l.tag)}</span>${doneBadge}</div>
          <h3>${escHtml(l.title)}</h3>
          <p>${escHtml(stripMarkdownPlain(l.summary))}</p>
        </div>
      </a>`;
    }).join("");

    const teacherOverviewHtml =
      state.view === "teacher"
        ? `<section class="lesson-section" id="opetaja-ulevaade">
            <div class="teacher-panel">
              <div class="teacher-panel-header">
                <span class="teacher-pill">Õpetajale</span>
                <h2>Kursuse ülevaade ja rütm</h2>
              </div>
              <div class="teacher-block prose">
                ${renderMarkdownBlocks(DATA.overviewMd.replace(/^#\s*.+\n+/, ""))}
              </div>
            </div>
          </section>`
        : "";

    main.innerHTML = `
      <section class="hero">
        <div class="hero-copy">
          <div class="hero-kicker">6. klass · Digiohutus · 8 × 45 min</div>
          <h1>Ole netis <em>tark</em> ja hoia oma andmed kaitstud.</h1>
          <p class="hero-description">
            Praktilised tunnid lühikeste videote, päriselu näidete ja käed-külge ülesannetega — mängunimedest ja privaatsusest kuni tehisaru ja uneni.
          </p>
          <div class="hero-actions">
            <a href="#tund-1" class="button primary">Alusta 1. tunniga →</a>
            <a href="#abi" class="button ghost">Abi ja kontaktid</a>
          </div>
          <div class="hero-meta">
            <span>20 min teooria</span>
            <span>·</span>
            <span>20 min praktika</span>
            <span>·</span>
            <span>5 min tunnikontroll</span>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="orbit orbit-1"></div>
          <div class="orbit orbit-2"></div>
          <div class="orbit orbit-3"></div>
          <svg class="orbit-compass" viewBox="0 0 180 180" width="180" height="180" fill="none" stroke="currentColor" stroke-width="0.8">
            <circle cx="90" cy="90" r="68"/>
            <path d="M90 14v152M14 90h152"/>
            <path d="M90 42 104 90 90 138 76 90Z"/>
          </svg>
          <div class="visual-note visual-note-1">
            <div class="note-symbol">2FA</div>
            <div><strong>Tugev kaitse</strong><span>Paroolifraas + lisakinnitus</span></div>
          </div>
          <div class="visual-note visual-note-2">
            <div class="note-symbol">EXIF</div>
            <div><strong>Peidetud info</strong><span>Vaata, mida foto paljastab</span></div>
          </div>
          <div class="visual-note visual-note-3">
            <div class="note-symbol">AI?</div>
            <div><strong>Kontrolli fakte</strong><span>Kas juturobot räägib tõtt?</span></div>
          </div>
        </div>
      </section>

      <div class="section-heading" id="tunnid">
        <div>
          <div class="eyebrow">Õppekava</div>
          <h2>Vali tund</h2>
        </div>
        <span class="progress-chip">${done} / 8 tunnikontrolli tehtud</span>
      </div>

      <div class="topic-grid">${cardsHtml}</div>

      ${teacherOverviewHtml}

      <div class="practice-banner" id="abi-banner">
        <div class="banner-emblem">${svgIcon("lifebuoy", 28)}</div>
        <div class="banner-copy">
          <h3>Sattusid internetis hätta?</h3>
          <p>Siit leiad 4 lihtsat sammu ja Eesti tasuta abikanalid (Lasteabi 116 111, Veebipolitseinikud, Vihjeliin).</p>
        </div>
        <a href="#abi" class="button secondary">Ava abileht</a>
      </div>

      <footer class="home-ai-note">
        Veebisaidi ja õppematerjalide koostamisel on abivahendina kasutatud tehisaru (Google Gemini / Antigravity).
      </footer>
    `;

    const tocItems = [{ id: "tunnid", label: "Vali tund" }];
    if (state.view === "teacher") tocItems.push({ id: "opetaja-ulevaade", label: "Kursuse ülevaade" });
    tocItems.push({ id: "abi-banner", label: "Abi ja kontaktid" });
    setToc(tocItems);
  }

  /* ===== Render Help Page ===== */
  function renderHelp() {
    const main = document.getElementById("mainContent");
    main.classList.remove("is-home");
    const bodyMd = DATA.helpMd.replace(/^#\s*.+\n+/, "");
    main.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-header-top">
          <div class="topic-icon mint">${svgIcon("lifebuoy", 22)}</div>
          <span class="eyebrow" style="margin:0;">Tugi ja kontaktid</span>
        </div>
        <h1>Kui sattusid internetis hätta</h1>
        <div class="lesson-meta-row">
          <span class="meta-pill accent">Lasteabi: 116 111 (24/7, tasuta)</span>
          <span class="meta-pill">Hädaabi: 112</span>
        </div>
      </header>
      <div class="prose">${renderMarkdownBlocks(bodyMd)}</div>
      <div class="lesson-pager">
        <a href="#avaleht" class="pager-link"><span>Tagasi</span><strong>← Avaleht</strong></a>
        <a href="#tund-1" class="pager-link next"><span>Alusta õppimist</span><strong>1. tund: Digitaalne identiteet →</strong></a>
      </div>
    `;
    setToc([{ id: "mainContent", label: "Abi ja kontaktid" }]);
  }

  /* ===== Lesson Components ===== */
  function renderTheory(md) {
    const lines = String(md).replace(/\r\n/g, "\n").split("\n");
    const mediaCards = [];
    let bodyStart = 0;

    // Extract leading **Vaata ja loe:** / **Vaata:** bullet list into crisp media cards
    if (lines[0] && /^\*\*Vaata/.test(lines[0].trim())) {
      let i = 1;
      while (i < lines.length && lines[i].trim().startsWith("* ")) {
        const item = lines[i].trim().replace(/^\*\s+/, "");
        const m = item.match(/^\*\*(.+?):\*\*\s*\[([^\]]+)\]\(([^)\s]+)\)(.*)$/);
        if (m) {
          const kind = m[1].trim();
          const isVideo = /video/i.test(kind);
          const resolved = resolveHref(m[3]);
          const noteRaw = (m[4] || "").trim().replace(/^\*\(/, "").replace(/\)\*$/, "");
          mediaCards.push(`
            <div class="media-card">
              <span class="media-pill${isVideo ? " is-video" : ""}">${escHtml(kind)}</span>
              <div class="media-body">
                <a href="${escHtml(resolved.href)}"${resolved.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${formatInline(m[2])} ↗</a>
                ${noteRaw ? `<span class="media-note">${formatInline(noteRaw)}</span>` : ""}
              </div>
            </div>
          `);
        }
        i++;
      }
      bodyStart = i;
    }

    const mediaHtml = mediaCards.length ? `<div class="media-list">${mediaCards.join("")}</div>` : "";
    const restMd = lines.slice(bodyStart).join("\n").trim();
    return mediaHtml + `<div class="prose">${renderMarkdownBlocks(restMd)}</div>`;
  }

  function renderGlossary(md) {
    if (!md) return "";
    const items = [];
    for (const line of md.split("\n")) {
      const m = line.match(/^\*\s+\*\*(.+?)\*\*\s*[–—-]\s*(.+)$/);
      if (m) items.push({ term: m[1].trim(), def: m[2].trim() });
    }
    if (!items.length) return `<div class="prose">${renderMarkdownBlocks(md)}</div>`;
    return (
      '<dl class="glossary-grid">' +
      items.map((it) => `<div class="glossary-card"><dt>${formatInline(it.term)}</dt><dd>${formatInline(it.def)}</dd></div>`).join("") +
      "</dl>"
    );
  }

  function renderHabitTable(lessonId, taskNum, table) {
    const scale = [
      { label: "Ei", val: 0 },
      { label: "Mõnikord", val: 1 },
      { label: "Sageli", val: 2 }
    ];
    const rowsHtml = table.rows
      .map((row, ri) => {
        const key = `${lessonId}-t${taskNum}-habit-${ri}`;
        const cur = getAnswer(key);
        const btns = scale
          .map(
            (s) =>
              `<button type="button" class="scale-btn${cur === String(s.val) ? " active" : ""}" data-habit-key="${key}" data-habit-val="${s.val}">${s.label}</button>`
          )
          .join("");
        return `<tr><td>${escHtml(row[0] || "")}</td><td>${formatInline(row[1] || "")}</td><td><div class="scale-pills">${btns}</div></td></tr>`;
      })
      .join("");
    return `<div class="table-wrap"><table><thead><tr>${table.headers
      .map((h) => `<th>${escHtml(h)}</th>`)
      .join("")}</tr></thead><tbody>${rowsHtml}</tbody></table></div><div class="habit-feedback" id="habitFeedback"></div>`;
  }

  function updateHabitFeedback(lessonId, taskNum) {
    const box = document.getElementById("habitFeedback");
    if (!box) return;
    let answered = 0;
    let score = 0;
    for (let i = 0; i < 10; i++) {
      const v = getAnswer(`${lessonId}-t${taskNum}-habit-${i}`);
      if (v !== "") {
        answered++;
        score += Number(v);
      }
    }
    if (answered === 0) {
      box.textContent = "Vali iga väite juures Ei, Mõnikord või Sageli — saad kohe privaatse tagasiside (see jääb ainult sinu seadmesse).";
      return;
    }
    if (answered < 10) {
      box.textContent = `Vastatud: ${answered} / 10 väidet. Praegune punktisumma: ${score}.`;
      return;
    }
    let msg = "";
    if (score <= 6) msg = "Tasakaalus harjumused!";
    else if (score <= 13) msg = "Mõned harjumused võtavad palju tähelepanu — vali 1 väike asi (nt telefon voodist eemale), mida nädal aega katsetada.";
    else msg = "Digiseadmed võivad päris palju tähelepanu ja und röövida — alusta väikestest sammudest (öövalgus, fookusrežiim) ja vajadusel räägi vanema, õpetaja või Peaasi.ee spetsialistiga.";
    box.innerHTML = `<strong>Sinu privaatne tulemus: ${score} / 20 punkti.</strong> ${msg}`;
  }

  function renderInteractiveTask(lesson, task) {
    const isHabitTest = lesson.num === 8 && task.num === 1;
    let tableIdx = 0;
    let boxIdx = 0;
    let checkIdx = 0;

    const bodyHtml = renderMarkdownBlocks(task.md, {
      onBlockquote: (qText) => {
        if (qText.includes("**Sinu vastus:**")) {
          const hint = qText
            .replace(/\*\*Sinu vastus:\*\*\s*/i, "")
            .replace(/^\*\(|\)\*$/g, "")
            .trim();
          const key = `${lesson.id}-t${task.num}-box-${boxIdx++}`;
          return `<div class="answer-box">
            <label for="${key}">Sinu vastus</label>
            <textarea class="answer-textarea" id="${key}" data-answer-key="${key}" placeholder="${escHtml(hint || "Kirjuta oma vastus siia…")}">${escHtml(
            getAnswer(key)
          )}</textarea>
          </div>`;
        }
        return null;
      },
      onTable: (table) => {
        if (isHabitTest) return renderHabitTable(lesson.id, task.num, table);
        const tId = tableIdx++;
        const thead = "<thead><tr>" + table.headers.map((h) => `<th>${formatInline(h)}</th>`).join("") + "</tr></thead>";
        const tbody =
          "<tbody>" +
          table.rows
            .map((row, ri) => {
              const cells = table.headers.map((_, ci) => {
                const rawCell = (row[ci] || "").trim();
                if (rawCell !== "") return `<td>${formatInline(rawCell)}</td>`;
                const key = `${lesson.id}-t${task.num}-tbl-${tId}-${ri}-${ci}`;
                return `<td><textarea class="cell-input" rows="2" data-answer-key="${key}" placeholder="Kirjuta…">${escHtml(
                  getAnswer(key)
                )}</textarea></td>`;
              });
              return `<tr>${cells.join("")}</tr>`;
            })
            .join("") +
          "</tbody>";
        return `<div class="table-wrap"><table>${thead}${tbody}</table></div>`;
      },
      onList: (items) => {
        const allCheckboxes = items.length > 0 && items.every((it) => /^\[[ x]\]\s+/.test(it.itemText));
        if (!allCheckboxes) return null;
        return (
          '<ul class="checklist">' +
          items
            .map((it) => {
              const txt = it.itemText.replace(/^\[[ x]\]\s+/, "");
              const key = `${lesson.id}-t${task.num}-chk-${checkIdx++}`;
              const checked = getAnswer(key) === "1";
              return `<li><label class="checklist-item${checked ? " checked" : ""}"><input type="checkbox" data-check-key="${key}"${
                checked ? " checked" : ""
              } /><span>${formatInline(txt)}</span></label></li>`;
            })
            .join("") +
          "</ul>"
        );
      }
    });

    return `<article class="task-card" id="ulesanne-${task.num}">
      <h3>${formatInline(task.title)}</h3>
      ${bodyHtml}
    </article>`;
  }

  function renderStudentQuiz(lesson) {
    const saved = state.quiz[lesson.id] || { sel: {}, checked: false };
    const cards = lesson.quiz
      .map((q, qi) => {
        const selectedArr = saved.sel[qi] || [];
        const inputType = q.multi ? "checkbox" : "radio";
        let cardCls = "quiz-card";
        if (saved.checked) {
          const allMatch = q.options.every((o, oi) => o.correct === selectedArr.includes(oi));
          cardCls += allMatch ? " is-correct" : " is-wrong";
        }
        const optsHtml = q.options
          .map((opt, oi) => {
            const isSel = selectedArr.includes(oi);
            let cls = "quiz-option";
            if (saved.checked) {
              if (opt.correct && isSel) cls += " opt-correct";
              else if (!opt.correct && isSel) cls += " opt-wrong";
              else if (opt.correct && !isSel) cls += " opt-missed";
            }
            return `<label class="${cls}">
              <input type="${inputType}" name="${lesson.id}-q-${qi}" data-qi="${qi}" data-oi="${oi}"${isSel ? " checked" : ""}${
              saved.checked ? " disabled" : ""
            } />
              <span>${formatInline(opt.text)}</span>
            </label>`;
          })
          .join("");
        return `<div class="${cardCls}">
          <div class="quiz-q-head">
            <div class="quiz-q-title">${qi + 1}. ${formatInline(q.text)}</div>
            <span class="quiz-mode-pill">${q.multi ? "Vali kõik õiged" : "Üks õige vastus"}</span>
          </div>
          <div class="quiz-options">${optsHtml}</div>
        </div>`;
      })
      .join("");

    let resultHtml = "";
    if (saved.checked) {
      let ok = 0;
      lesson.quiz.forEach((q, qi) => {
        const selectedArr = saved.sel[qi] || [];
        if (q.options.every((o, oi) => o.correct === selectedArr.includes(oi))) ok++;
      });
      resultHtml = `<div class="quiz-result">Tulemus: ${ok} / ${lesson.quiz.length} küsimust täielikult õigesti.${
        ok === lesson.quiz.length
          ? " Väga hea töö!"
          : " Kollasega on märgitud puudujäänud õiged variandid, punasega valed valikud."
      }</div>`;
    }

    return `<div class="quiz-list" id="quizList">${cards}</div>
      <div class="quiz-actions">
        <button type="button" class="button accent" id="quizCheckBtn"${saved.checked ? " hidden" : ""}>Kontrolli vastuseid</button>
        <button type="button" class="button outline" id="quizResetBtn">Proovi uuesti</button>
      </div>
      ${resultHtml}`;
  }

  function renderTeacherPanel(lesson) {
    const t = lesson.teacher;
    const metaCards = Object.entries(t.meta)
      .map(([k, v]) => `<div class="teacher-meta-card"><span>${escHtml(k)}</span>${formatInline(v)}</div>`)
      .join("");

    const keyCards = t.quizKey
      .map((q, qi) => {
        const optsHtml = q.options
          .map(
            (opt) =>
              `<div class="quiz-option${opt.correct ? " key-ok" : ""}">
                <span>${opt.correct ? "☑" : "☐"}</span>
                <span>${formatInline(opt.text)}</span>
              </div>`
          )
          .join("");
        return `<div class="quiz-card">
          <div class="quiz-q-head">
            <div class="quiz-q-title">${qi + 1}. ${formatInline(q.text)}</div>
            <span class="quiz-mode-pill">${q.multi ? "Mitu õiget" : "Üks õige"}</span>
          </div>
          <div class="quiz-options">${optsHtml}</div>
        </div>`;
      })
      .join("");

    return `
      <section class="lesson-section" id="opetaja-juhend">
        <div class="teacher-panel">
          <div class="teacher-panel-header">
            <span class="teacher-pill">Õpetaja vaade</span>
            <h2>Tunnikava ja hindamisjuhis</h2>
          </div>
          <div class="teacher-meta-grid">${metaCards}</div>
          ${t.outcomesMd ? `<div class="teacher-block"><h3>Õpieesmärk ja õpitulemused</h3>${renderMarkdownBlocks(t.outcomesMd)}</div>` : ""}
          ${t.lifeText ? `<div class="teacher-block"><h3>Kuidas õpitu aitab õppijat päriselus?</h3>${renderMarkdownBlocks(t.lifeText)}</div>` : ""}
          ${t.sources ? `<div class="teacher-block"><h3>Kasutatud algallikad</h3><p>${formatInline(t.sources)}</p></div>` : ""}
          ${t.grading ? `<div class="teacher-block"><h3>Hindamine</h3>${renderMarkdownBlocks(t.grading)}</div>` : ""}
        </div>
      </section>

      <section class="lesson-section teacher-quiz-key" id="oiged-vastused">
        <div class="section-bar">
          <h2>Õiged vastused ja tunnikontrolli võti</h2>
          <span class="section-tag">Ainult õpetajale</span>
        </div>
        ${t.taskAnswersMd ? `<div class="prose">${renderMarkdownBlocks(t.taskAnswersMd)}</div>` : ""}
        <h3 style="margin:24px 0 12px;font-size:19px;">Tunnikontrolli õiged vastused</h3>
        <div class="quiz-list">${keyCards}</div>
      </section>

      <div class="teacher-answers-divider">Õpilase tunnimaterjal eelvaateks</div>
    `;
  }

  function renderExtraLinks(md) {
    if (!md) return "";
    const links = [];
    for (const line of md.split("\n")) {
      const t = line.trim();
      if (t.startsWith("* ")) links.push(`<li>${formatInline(t.slice(2))}</li>`);
    }
    return `<ul class="extra-links">${links.join("")}</ul>`;
  }

  /* ===== Render Lesson Page ===== */
  function renderLesson(lesson) {
    const main = document.getElementById("mainContent");
    main.classList.remove("is-home");
    const idx = PARSED.findIndex((l) => l.id === lesson.id);
    const prev = idx > 0 ? PARSED[idx - 1] : null;
    const next = idx < PARSED.length - 1 ? PARSED[idx + 1] : null;

    const teacherHtml = state.view === "teacher" ? renderTeacherPanel(lesson) : "";
    const glossarySection = lesson.glossaryMd
      ? `<section class="lesson-section" id="moisted">
          <div class="section-bar"><h2>Mõisted</h2></div>
          ${renderGlossary(lesson.glossaryMd)}
        </section>`
      : "";

    const tasksHtml = lesson.tasks.map((t) => renderInteractiveTask(lesson, t)).join("");
    const pagerHtml = `<div class="lesson-pager">
      ${
        prev
          ? `<a href="#${prev.id}" class="pager-link"><span>Eelmine tund</span><strong>← ${prev.num}. ${escHtml(prev.title)}</strong></a>`
          : `<a href="#avaleht" class="pager-link"><span>Tagasi</span><strong>← Avaleht</strong></a>`
      }
      ${
        next
          ? `<a href="#${next.id}" class="pager-link next"><span>Järgmine tund</span><strong>${next.num}. ${escHtml(next.title)} →</strong></a>`
          : `<a href="#abi" class="pager-link next"><span>Kokkuvõte ja tugi</span><strong>Abi ja kontaktid →</strong></a>`
      }
    </div>`;

    main.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-header-top">
          <div class="topic-icon ${lesson.badgeClass}">${svgIcon(lesson.iconName, 22)}</div>
          <span class="eyebrow" style="margin:0;">${lesson.num}. tund · ${escHtml(lesson.tag)}</span>
        </div>
        <h1>${lesson.num}. tund: ${escHtml(lesson.title)}</h1>
        <div class="lesson-meta-row">
          <span class="meta-pill accent">45 minutit</span>
          <span class="meta-pill">20 min teooria</span>
          <span class="meta-pill">20 min praktika</span>
          <span class="meta-pill">5 min tunnikontroll</span>
        </div>
        <div class="notice"><strong>Tunni eesmärk:</strong> ${formatInline(lesson.summary)}</div>
      </header>

      ${teacherHtml}

      <section class="lesson-section" id="teooria">
        <div class="section-bar">
          <h2>Teooria osa</h2>
          <span class="section-tag">~20 min</span>
        </div>
        ${renderTheory(lesson.theoryMd)}
      </section>

      ${glossarySection}

      <section class="lesson-section" id="praktika">
        <div class="section-bar">
          <h2>Praktiline osa</h2>
          <span class="section-tag">~20 min</span>
        </div>
        ${tasksHtml}
        <div class="task-toolbar">
          <span class="save-status" id="saveStatus">Vastused salvestuvad automaatselt selles brauseris</span>
          <div class="task-toolbar-actions">
            <button type="button" class="button outline" id="copyAnswersBtn">Kopeeri vastused</button>
            <button type="button" class="button outline" id="downloadAnswersBtn">Laadi alla (.txt)</button>
            <button type="button" class="button outline" id="clearAnswersBtn">Tühjenda</button>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="tunnikontroll">
        <div class="section-bar">
          <h2>Tunnikontroll</h2>
          <span class="section-tag">~5 min</span>
        </div>
        ${renderStudentQuiz(lesson)}
      </section>

      <section class="lesson-section" id="lisalugemist">
        <div class="section-bar"><h2>Lisalugemist</h2></div>
        ${renderExtraLinks(lesson.extraMd)}
      </section>

      ${pagerHtml}
    `;

    // Right TOC
    const toc = [];
    if (state.view === "teacher") {
      toc.push({ id: "opetaja-juhend", label: "Õpetaja juhend" });
      toc.push({ id: "oiged-vastused", label: "Õiged vastused" });
    }
    toc.push({ id: "teooria", label: "Teooria osa" });
    if (lesson.glossaryMd) toc.push({ id: "moisted", label: "Mõisted" });
    toc.push({ id: "praktika", label: "Praktiline osa" });
    lesson.tasks.forEach((t) => toc.push({ id: `ulesanne-${t.num}`, label: `${t.num}. ülesanne`, sub: true }));
    toc.push({ id: "tunnikontroll", label: "Tunnikontroll" });
    toc.push({ id: "lisalugemist", label: "Lisalugemist" });
    setToc(toc);

    bindLessonEvents(lesson);
  }

  /* ===== Lesson Event Binding ===== */
  function collectLessonAnswersText(lesson) {
    const out = [`${lesson.num}. tund: ${lesson.title}`, "=".repeat(40), ""];
    lesson.tasks.forEach((task) => {
      out.push(task.title);
      const prefix = `${lesson.id}-t${task.num}-`;
      const keys = Object.keys(state.answers)
        .filter((k) => k.startsWith(prefix) && state.answers[k] !== "")
        .sort();
      if (!keys.length) {
        out.push("(Vastamata)");
      } else {
        keys.forEach((k) => {
          const val = state.answers[k];
          if (k.includes("-habit-")) {
            const label = val === "0" ? "Ei" : val === "1" ? "Mõnikord" : "Sageli";
            const num = Number(k.split("-").pop()) + 1;
            out.push(`  Väide ${num}: ${label}`);
          } else if (k.includes("-chk-")) {
            if (val === "1") out.push(`  [x] Punkt ${Number(k.split("-").pop()) + 1}`);
          } else {
            out.push(`  ${val}`);
          }
        });
      }
      out.push("");
    });
    return out.join("\n");
  }

  function bindLessonEvents(lesson) {
    const main = document.getElementById("mainContent");

    // Auto-save textareas
    main.querySelectorAll("[data-answer-key]").forEach((el) => {
      el.addEventListener("input", () => setAnswer(el.dataset.answerKey, el.value));
    });

    // Checklists
    main.querySelectorAll("[data-check-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        setAnswer(cb.dataset.checkKey, cb.checked ? "1" : "0");
        cb.closest(".checklist-item").classList.toggle("checked", cb.checked);
      });
    });

    // Lesson 8 habit pills
    if (lesson.num === 8) {
      main.querySelectorAll("[data-habit-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.habitKey;
          const val = btn.dataset.habitVal;
          setAnswer(key, val);
          btn.parentElement.querySelectorAll(".scale-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          updateHabitFeedback(lesson.id, 1);
        });
      });
      updateHabitFeedback(lesson.id, 1);
    }

    // Export / clear toolbar
    const copyBtn = document.getElementById("copyAnswersBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = collectLessonAnswersText(lesson);
        try {
          await navigator.clipboard.writeText(text);
          showToast("Vastused kopeeritud lõikelauale!");
        } catch {
          showToast("Kopeerimine ei õnnestunud — kasuta allalaadimist.");
        }
      });
    }

    const dlBtn = document.getElementById("downloadAnswersBtn");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const text = collectLessonAnswersText(lesson);
        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `digiohutus-tund-${lesson.num}-vastused.txt`;
        a.click();
        URL.revokeObjectURL(a.href);
        showToast("Fail alla laaditud!");
      });
    }

    const clearBtn = document.getElementById("clearAnswersBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (!window.confirm("Kas kustutada kõik selle tunni salvestatud vastused?")) return;
        const prefix = `${lesson.id}-`;
        Object.keys(state.answers).forEach((k) => {
          if (k.startsWith(prefix)) delete state.answers[k];
        });
        saveJson(STORE.answers, state.answers);
        renderLesson(lesson);
        showToast("Tunni vastused tühjendatud.");
      });
    }

    // Quiz interaction
    const quizList = document.getElementById("quizList");
    if (quizList) {
      quizList.querySelectorAll("input[data-qi]").forEach((inp) => {
        inp.addEventListener("change", () => {
          const qi = Number(inp.dataset.qi);
          const oi = Number(inp.dataset.oi);
          if (!state.quiz[lesson.id]) state.quiz[lesson.id] = { sel: {}, checked: false };
          const cur = state.quiz[lesson.id];
          if (inp.type === "radio") {
            cur.sel[qi] = [oi];
          } else {
            const set = new Set(cur.sel[qi] || []);
            if (inp.checked) set.add(oi);
            else set.delete(oi);
            cur.sel[qi] = Array.from(set).sort();
          }
          saveJson(STORE.quiz, state.quiz);
        });
      });
    }

    const checkBtn = document.getElementById("quizCheckBtn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        if (!state.quiz[lesson.id]) state.quiz[lesson.id] = { sel: {}, checked: false };
        state.quiz[lesson.id].checked = true;
        saveJson(STORE.quiz, state.quiz);
        state.done[lesson.id] = true;
        saveJson(STORE.done, state.done);
        renderSidebar();
        renderLesson(lesson);
        document.getElementById("tunnikontroll").scrollIntoView({ behavior: "smooth" });
      });
    }

    const resetBtn = document.getElementById("quizResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.quiz[lesson.id] = { sel: {}, checked: false };
        saveJson(STORE.quiz, state.quiz);
        renderLesson(lesson);
      });
    }
  }

  /* ===== Search Index & Dialog ===== */
  const SEARCH_INDEX = [];
  PARSED.forEach((l) => {
    SEARCH_INDEX.push({
      route: l.id,
      eyebrow: `${l.num}. tund`,
      title: l.title,
      text: stripMarkdownPlain(l.summary + " " + l.theoryMd + " " + l.glossaryMd + " " + l.tasks.map((t) => t.title + " " + t.md).join(" "))
    });
  });
  SEARCH_INDEX.push({
    route: "abi",
    eyebrow: "Tugi",
    title: "Abi ja kontaktid (Lasteabi 116 111)",
    text: stripMarkdownPlain(DATA.helpMd)
  });

  function renderSearchResults(query) {
    const box = document.getElementById("searchResults");
    const q = query.trim().toLowerCase();
    if (!q) {
      box.innerHTML = SEARCH_INDEX.map(
        (item) => `<a href="#${item.route}" class="search-result" data-close-search="1">
          <div class="eyebrow">${escHtml(item.eyebrow)}</div>
          <strong>${escHtml(item.title)}</strong>
          <p>${escHtml(item.text.slice(0, 120))}…</p>
        </a>`
      ).join("");
      return;
    }
    const matches = SEARCH_INDEX.filter(
      (it) => it.title.toLowerCase().includes(q) || it.text.toLowerCase().includes(q)
    );
    if (!matches.length) {
      box.innerHTML = `<div class="search-empty">Ei leidnud vastet otsingule „${escHtml(query)}“.</div>`;
      return;
    }
    box.innerHTML = matches
      .map((item) => {
        const idx = item.text.toLowerCase().indexOf(q);
        const start = Math.max(0, idx - 45);
        const snippet = (start > 0 ? "…" : "") + item.text.slice(start, start + 145) + "…";
        return `<a href="#${item.route}" class="search-result" data-close-search="1">
          <div class="eyebrow">${escHtml(item.eyebrow)}</div>
          <strong>${escHtml(item.title)}</strong>
          <p>${escHtml(snippet)}</p>
        </a>`;
      })
      .join("");
  }

  /* ===== Router ===== */
  function parseRouteFromHash() {
    const h = (window.location.hash || "").replace(/^#/, "").trim();
    if (!h || h === "avaleht" || h === "tunnid") return "avaleht";
    if (h === "abi") return "abi";
    const found = PARSED.find((l) => l.id === h);
    return found ? found.id : "avaleht";
  }

  function renderRoute() {
    state.route = parseRouteFromHash();
    renderSidebar();
    closeMobileSidebar();
    if (state.route === "avaleht") {
      renderHome();
      document.title = "Digiohutus · 6. klass";
    } else if (state.route === "abi") {
      renderHelp();
      document.title = "Abi ja kontaktid · Digiohutus";
    } else {
      const lesson = PARSED.find((l) => l.id === state.route);
      renderLesson(lesson);
      document.title = `${lesson.num}. ${lesson.title} · Digiohutus`;
    }
  }

  /* ===== Mobile Sidebar ===== */
  function closeMobileSidebar() {
    const sb = document.getElementById("sidebar");
    const bd = document.getElementById("sidebarBackdrop");
    const btn = document.getElementById("mobileMenuBtn");
    sb.classList.remove("open");
    bd.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }

  function init() {
    applyTheme(state.theme);
    document.documentElement.setAttribute("data-view", state.view);
    document.querySelectorAll(".view-btn").forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
      btn.addEventListener("click", () => applyView(btn.dataset.view));
    });
    document.getElementById("teacherBanner").hidden = state.view !== "teacher";

    document.getElementById("themeToggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    const menuBtn = document.getElementById("mobileMenuBtn");
    const backdrop = document.getElementById("sidebarBackdrop");
    menuBtn.addEventListener("click", () => {
      const open = document.getElementById("sidebar").classList.toggle("open");
      backdrop.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    backdrop.addEventListener("click", closeMobileSidebar);

    // Search dialog
    const dialog = document.getElementById("searchDialog");
    const input = document.getElementById("searchInput");
    const openSearch = () => {
      renderSearchResults(input.value);
      if (typeof dialog.showModal === "function") dialog.showModal();
      input.focus();
    };
    document.getElementById("searchTrigger").addEventListener("click", openSearch);
    document.getElementById("searchCloseBtn").addEventListener("click", () => dialog.close());
    input.addEventListener("input", () => renderSearchResults(input.value));
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close-search]")) dialog.close();
    });
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    });

    window.addEventListener("hashchange", () => {
      renderRoute();
      window.scrollTo({ top: 0, behavior: "instant" });
    });

    renderRoute();
  }

  init();
})();
