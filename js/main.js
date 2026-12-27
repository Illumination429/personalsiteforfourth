/*
 * 虫洞 · 页面逻辑
 *
 * 这个文件只负责“把数据画到页面上”，一般不在这里改内容。
 * 要替换角色或随笔，请编辑 js/data.js。
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  const site = (data && data.site) || {};
  const characters = data && Array.isArray(data.characters) ? data.characters : [];
  const essays = data && Array.isArray(data.essays) ? data.essays : [];

  const siteName = site.name || "虫洞";
  const siteTagline = site.tagline || "原创角色与随笔";
  const page = document.body.dataset.page || "";

  // ---------- 小工具 ----------

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  // 把文本里的特殊符号转义，避免破坏 HTML 结构
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function displayText(value) {
    return value == null ? "" : String(value);
  }

  function padTwo(value) {
    return String(value).padStart(2, "0");
  }

  // 拆出 YYYY-MM-DD，避免不同浏览器对日期字符串的解析差异
  function dateParts(value) {
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(displayText(value).trim());
    if (!match) return null;
    return {
      year: match[1],
      month: Number(match[2]),
      day: Number(match[3])
    };
  }

  // 日期统一显示为 YYYY-MM-DD
  function formatDate(value) {
    const parts = dateParts(value);
    if (!parts) return displayText(value);
    return `${parts.year}-${padTwo(parts.month)}-${padTwo(parts.day)}`;
  }

  function getQueryId() {
    return new URLSearchParams(window.location.search).get("id") || "";
  }

  function findIndexById(list, id) {
    return list.findIndex(item => item && displayText(item.id) === displayText(id));
  }

  // 保留正文里的单行换行
  function formatLines(text) {
    return escapeHtml(displayText(text).replace(/\r\n?/g, "\n")).replace(/\n/g, "<br>");
  }

  // 列表为空时的占位块
  function emptyBlock(title, text) {
    return `
      <div class="empty-state">
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(text)}</span>
      </div>`;
  }

  function breadcrumbHtml(listHref, listLabel, currentLabel) {
    const tail = currentLabel
      ? `<span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(currentLabel)}</span>`
      : "";
    return `
      <nav class="breadcrumb" aria-label="面包屑">
        <a href="index.html">首页</a>
        <span aria-hidden="true">/</span>
        <a href="${listHref}">${escapeHtml(listLabel)}</a>
        ${tail}
      </nav>`;
  }

  function notFoundHtml(what, listHref, listLabel, hint) {
    return `
      ${breadcrumbHtml(listHref, listLabel)}
      <section class="not-found" aria-labelledby="not-found-title">
        <h1 id="not-found-title">没有找到${escapeHtml(what)}</h1>
        <p>${escapeHtml(hint)}</p>
        <a class="button" href="${listHref}">返回${escapeHtml(listLabel)}</a>
      </section>`;
  }

  // ---------- 站点信息与导航 ----------

  function applySiteInfo() {
    $$("[data-site-name]").forEach(element => {
      element.textContent = siteName;
    });
    $$("[data-site-tagline]").forEach(element => {
      element.textContent = siteTagline;
    });
    $$("[data-site-quote]").forEach(element => {
      element.textContent = site.quote || "山烟浮野去，江鹭送潮还。";
    });
    $$("[data-site-quote-source]").forEach(element => {
      element.textContent = site.quoteSource || "姚燮《江上送客》";
    });
    $$("[data-year]").forEach(element => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  function applyActiveNav() {
    const navKey = {
      home: "home",
      characters: "characters",
      character: "characters",
      essays: "essays",
      essay: "essays"
    }[page];

    if (!navKey) return;

    $$(".site-nav a").forEach(link => {
      if (link.dataset.nav === navKey) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function applyStaticTitle() {
    const titles = {
      home: `${siteName} · ${siteTagline}`,
      characters: `角色 · ${siteName}`,
      essays: `随笔 · ${siteName}`
    };
    if (titles[page]) document.title = titles[page];
  }

  // ---------- 列表卡片 ----------

  function characterCard(character, headingTag) {
    const name = displayText(character.name) || "未命名角色";
    const image = character.thumbnail || character.image || "";
    const description = displayText(character.summary || character.identity);
    const media = image
      ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(name)}的角色图" decoding="async">`
      : `<span class="card-placeholder" aria-hidden="true">${escapeHtml(name.slice(0, 1))}</span>`;

    return `
      <article class="character-card">
        <a class="character-card-link" href="character.html?id=${encodeURIComponent(displayText(character.id))}" aria-label="查看角色：${escapeHtml(name)}">
          <div class="card-thumb">
            ${media}
          </div>
          <div class="card-copy">
            <${headingTag} class="card-name">${escapeHtml(name)}</${headingTag}>
            ${description ? `<p class="card-summary">${escapeHtml(description)}</p>` : ""}
          </div>
        </a>
      </article>`;
  }

  function essayRow(essay, headingTag) {
    const title = displayText(essay.title) || "未命名随笔";
    const date = displayText(essay.date);
    const href = `essay.html?id=${encodeURIComponent(displayText(essay.id))}`;

    return `
      <article class="essay-item">
        <a class="essay-row" href="${href}">
          <${headingTag} class="essay-title">${escapeHtml(title)}</${headingTag}>
          ${date ? `<time class="essay-date" datetime="${escapeHtml(date)}">${escapeHtml(formatDate(date))}</time>` : ""}
        </a>
      </article>`;
  }

  // ---------- 首页 ----------

  // 首页顶部：实时干支、农历与七十二候
  let homeClockTimer = null;

  function updateHomeClock() {
    const ganzhiElement = $("#home-ganzhi");
    const lunarElement = $("#home-lunar");
    const wuhouElement = $("#home-wuhou");
    if (!ganzhiElement || !lunarElement || !wuhouElement) return;

    try {
      if (!window.Solar) throw new Error("lunar-javascript 没有加载");

      const lunar = window.Solar.fromDate(new Date()).getLunar();
      // 年、月按立春和节气的交接时刻，日按子时（23:00）换日，时取当前时辰
      const ganzhi = [
        `${lunar.getYearInGanZhiExact()}年`,
        `${lunar.getMonthInGanZhiExact()}月`,
        `${lunar.getDayInGanZhiExact()}日`,
        `${lunar.getTimeInGanZhi()}时`
      ].join(" ");

      const lunarMonth = lunar.getMonth();
      const monthPrefix = lunarMonth < 0 ? "闰" : "";
      const lunarDate = `农历 ${monthPrefix}${Math.abs(lunarMonth)} 月 ${lunar.getDay()} 日`;

      ganzhiElement.textContent = ganzhi;
      lunarElement.textContent = lunarDate;
      wuhouElement.textContent = lunar.getWuHou();
    } catch (error) {
      console.error(error);
      ganzhiElement.textContent = "干支历暂不可用";
      lunarElement.textContent = "农历暂不可用";
      wuhouElement.textContent = "物候暂不可用";
      return;
    }

    if (homeClockTimer === null) {
      homeClockTimer = window.setInterval(updateHomeClock, 30000);
    }
  }

  function renderHome() {
    const characterCount = $("#character-count");
    const essayCount = $("#essay-count");
    if (characterCount) characterCount.textContent = String(characters.length);
    if (essayCount) essayCount.textContent = String(essays.length);

    const characterGrid = $("#home-characters");
    if (characterGrid) {
      characterGrid.innerHTML = characters.length
        ? characters.slice(0, 3).map(character => characterCard(character, "h3")).join("")
        : emptyBlock("暂无角色", "当前没有可显示的角色。");
    }

    const essayList = $("#home-essays");
    if (essayList) {
      essayList.innerHTML = essays.length
        ? essays.slice(0, 3).map(essay => essayRow(essay, "h3")).join("")
        : emptyBlock("暂无随笔", "当前没有可显示的随笔。");
    }

    updateHomeClock();
  }

  // ---------- 角色列表 / 详情 ----------

  function renderCharacterList() {
    const list = $("#character-list");
    const total = $("#character-total");

    if (total) total.textContent = `${characters.length} 位`;

    if (list) {
      list.innerHTML = characters.length
        ? characters.map(character => characterCard(character, "h2")).join("")
        : emptyBlock("暂无角色", "当前没有可显示的角色。");
    }
  }

  function renderCharacterDetail() {
    const container = $("#character-detail");
    if (!container) return;

    // 没有 id 时默认显示第一位，方便直接双击打开详情页
    const id = getQueryId();
    const index = id ? findIndexById(characters, id) : (characters.length ? 0 : -1);

    if (index === -1) {
      document.title = `未找到角色 · ${siteName}`;
      container.innerHTML = notFoundHtml(
        "这位角色",
        "characters.html",
        "角色",
        "可能是链接里的 id 写错了，或者这份档案已经被移走。"
      );
      return;
    }

    const character = characters[index];
    const total = characters.length;
    const next = total > 1 ? characters[(index + 1) % total] : null;
    const name = displayText(character.name) || "未命名角色";
    const image = character.image || character.thumbnail || "";
    const identity = displayText(character.identity) || "未填写";
    const summary = displayText(character.summary);

    const introList = Array.isArray(character.intro)
      ? character.intro
      : [character.intro].filter(Boolean);
    const abilities = Array.isArray(character.abilities) ? character.abilities : [];

    const media = image
      ? `<img class="detail-image" src="${escapeHtml(image)}" alt="${escapeHtml(name)}的角色图" decoding="async" fetchpriority="high">`
      : `<div class="detail-image detail-placeholder" role="img" aria-label="${escapeHtml(name)}的立绘暂缺"><span>${escapeHtml(name.slice(0, 1))}</span></div>`;

    const introHtml = introList.length
      ? introList.map(paragraph => `<p>${formatLines(paragraph)}</p>`).join("")
      : `<p class="detail-empty">简介待补充。</p>`;

    const abilitiesHtml = abilities.length
      ? `
        <ul class="ability-list">
          ${abilities.map(ability => `
            <li class="ability">
              <h3>${escapeHtml(displayText(ability && ability.name))}</h3>
              <p>${escapeHtml(displayText(ability && ability.description))}</p>
            </li>`).join("")}
        </ul>`
      : `<p class="detail-empty">能力设定待补充。</p>`;

    const nextLink = next
      ? `<a class="next-link" href="character.html?id=${encodeURIComponent(displayText(next.id))}">
          <span>下一位</span>
          <strong>${escapeHtml(displayText(next.name) || "未命名角色")}</strong>
          <span aria-hidden="true">→</span>
        </a>`
      : "";

    document.title = `${name} · 角色 · ${siteName}`;

    container.innerHTML = `
      ${breadcrumbHtml("characters.html", "角色", name)}
      <article class="detail">
        <div class="detail-media">
          <figure class="detail-figure">${media}</figure>
        </div>

        <div class="detail-body">
          <h1 class="detail-title">${escapeHtml(name)}</h1>
          ${summary && summary !== identity ? `<p class="detail-summary">${escapeHtml(summary)}</p>` : ""}

          <section class="detail-section" aria-labelledby="character-identity-title">
            <h2 id="character-identity-title">身份</h2>
            <p>${escapeHtml(identity)}</p>
          </section>

          <section class="detail-section" aria-labelledby="character-intro-title">
            <h2 id="character-intro-title">简介</h2>
            ${introHtml}
          </section>

          <section class="detail-section" aria-labelledby="character-abilities-title">
            <h2 id="character-abilities-title">能力</h2>
            ${abilitiesHtml}
          </section>

          <nav class="detail-nav" aria-label="角色导航">
            <a class="back-link" href="characters.html"><span aria-hidden="true">←</span> 全部角色</a>
            ${nextLink}
          </nav>
        </div>
      </article>`;
  }

  // ---------- 随笔列表 / 详情 ----------

  function renderEssayList() {
    const list = $("#essay-list");
    const total = $("#essay-total");

    if (total) total.textContent = `${essays.length} 篇`;

    if (list) {
      list.innerHTML = essays.length
        ? essays.map(essay => essayRow(essay, "h2")).join("")
        : emptyBlock("暂无随笔", "当前没有可显示的随笔。");
    }
  }

  // 把普通文本转成正文 HTML：
  // 空行分段，"## 小标题" 变标题，"> 引用" 变引用
  function renderEssayBody(body) {
    const source = displayText(body).replace(/\r\n?/g, "\n").trim();
    if (!source) return "";

    return source
      .split(/\n\s*\n/)
      .map(block => {
        const text = block.trim();
        if (!text) return "";

        if (text.startsWith("## ")) {
          return `<h2>${escapeHtml(text.slice(3).trim())}</h2>`;
        }

        if (text.startsWith(">")) {
          const quote = text.replace(/^>\s?/gm, "");
          return `<blockquote><p>${formatLines(quote)}</p></blockquote>`;
        }

        return `<p>${formatLines(text)}</p>`;
      })
      .filter(Boolean)
      .join("\n");
  }

  function renderEssayDetail() {
    const container = $("#essay-detail");
    if (!container) return;

    // 没有 id 时默认显示第一篇，方便直接双击打开详情页
    const id = getQueryId();
    const index = id ? findIndexById(essays, id) : (essays.length ? 0 : -1);

    if (index === -1) {
      document.title = `未找到随笔 · ${siteName}`;
      container.innerHTML = notFoundHtml(
        "这篇随笔",
        "essays.html",
        "随笔",
        "可能是链接里的 id 写错了，或者这篇随笔已经被移走。"
      );
      return;
    }

    const essay = essays[index];
    const title = displayText(essay.title) || "未命名随笔";
    const date = displayText(essay.date);
    const next = essays.length > 1 ? essays[(index + 1) % essays.length] : null;

    const nextLink = next
      ? `<a class="next-link" href="essay.html?id=${encodeURIComponent(displayText(next.id))}">
          <span>下一篇</span>
          <strong>${escapeHtml(displayText(next.title) || "未命名随笔")}</strong>
          <span aria-hidden="true">→</span>
        </a>`
      : "";

    const bodyHtml = renderEssayBody(essay.body);

    document.title = `${title} · 随笔 · ${siteName}`;

    container.innerHTML = `
      ${breadcrumbHtml("essays.html", "随笔", title)}
      <article class="essay-article">
        <header class="essay-header">
          <h1 class="essay-heading">${escapeHtml(title)}</h1>
          ${date ? `<p class="essay-meta"><time datetime="${escapeHtml(date)}">${escapeHtml(formatDate(date))}</time></p>` : ""}
        </header>

        <div class="essay-body">
          ${bodyHtml || `<p class="detail-empty">这篇随笔还没有正文。</p>`}
        </div>

        <footer class="essay-footer">
          <nav class="essay-nav" aria-label="随笔导航">
            <a class="back-link" href="essays.html"><span aria-hidden="true">←</span> 全部随笔</a>
            ${nextLink}
          </nav>
        </footer>
      </article>`;
  }

  // 数据缺失或写错时，在页面顶部给出提示
  function showDataError() {
    const main = $("#main");
    if (!main) return;

    const wrap = document.createElement("div");
    wrap.className = "container";

    const notice = document.createElement("p");
    notice.className = "data-error";
    notice.setAttribute("role", "alert");
    notice.textContent = "内容没有加载出来。请检查 js/data.js 是否存在，以及括号、引号和逗号是否写对，然后刷新页面。";

    wrap.appendChild(notice);
    main.prepend(wrap);
  }

  // ---------- 启动 ----------

  try {
    applySiteInfo();
    applyActiveNav();
    applyStaticTitle();

    if (!data) {
      showDataError();
      return;
    }

    if (page === "home") {
      renderHome();
    } else if (page === "characters") {
      renderCharacterList();
    } else if (page === "character") {
      renderCharacterDetail();
    } else if (page === "essays") {
      renderEssayList();
    } else if (page === "essay") {
      renderEssayDetail();
    }
  } catch (error) {
    console.error(error);
    showDataError();
  }
})();
