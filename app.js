(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  function el(tag, options) {
    const node = document.createElement(tag);
    if (!options) return node;
    if (options.className) node.className = options.className;
    if (options.text !== undefined) node.textContent = options.text;
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([k, v]) => {
        if (v !== undefined && v !== null) node.setAttribute(k, String(v));
      });
    }
    return node;
  }

  function renderProfile() {
    const { profile } = data;
    document.title = profile.pageTitle || profile.brand;
    document.getElementById("brand-name").textContent = profile.brand;
    document.getElementById("hero-status-text").textContent = profile.status;
    document.getElementById("hero-title").textContent = profile.headline;
    document.getElementById("hero-subtitle").textContent = profile.subtitle;
    document.getElementById("footer-copy").textContent = profile.footerText;

    const ghLink = document.getElementById("hero-github-link");
    if (profile.githubUrl) {
      ghLink.href = profile.githubUrl;
    } else {
      ghLink.hidden = true;
    }

    const avatarWrap = document.getElementById("hero-avatar-wrap");
    const avatarImg = document.getElementById("hero-avatar");
    if (avatarWrap && avatarImg) {
      if (profile.avatar) {
        avatarImg.src = profile.avatar;
        avatarImg.alt = profile.avatarAlt || `${profile.brand} 头像`;
      } else {
        avatarWrap.hidden = true;
      }
    }

    const highlightsEl = document.getElementById("hero-highlights");
    highlightsEl.replaceChildren();
    (profile.highlights || []).forEach((item) => {
      const box = el("div", { className: "highlight-item" });
      box.append(
        el("dt", { text: item.label }),
        el("dd", { text: item.value })
      );
      highlightsEl.appendChild(box);
    });
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    grid.replaceChildren();
    (data.skills || []).forEach((group) => {
      const card = el("article", { className: "skill-card" });
      const title = el("h3", { text: group.category });
      const desc = el("p", { text: group.summary });
      const list = el("ul", { className: "tag-list" });
      (group.items || []).forEach((skill) => {
        list.appendChild(el("li", { className: "tag", text: skill }));
      });
      card.append(title, desc, list);
      grid.appendChild(card);
    });
  }

  function renderProjects(activeTag) {
    const grid = document.getElementById("projects-grid");
    grid.replaceChildren();
    const list = (data.projects || []).filter(
      (p) => activeTag === "全部" || (p.tags || []).includes(activeTag)
    );

    list.forEach((project) => {
      const card = el("article", { className: "project-card" });
      const body = el("div");
      body.append(
        el("h3", { text: project.title }),
        el("p", { text: project.description })
      );

      const tags = el("ul", { className: "tag-list" });
      (project.tags || []).forEach((tag) => {
        tags.appendChild(el("li", { className: "tag", text: tag }));
      });
      body.appendChild(tags);

      const links = el("div", { className: "project-links" });
      if (project.repoUrl) {
        links.appendChild(
          el("a", {
            text: "源码仓库 ↗",
            attrs: {
              href: project.repoUrl,
              target: "_blank",
              rel: "noopener noreferrer",
            },
          })
        );
      }
      if (project.demoUrl) {
        const isAnchor = project.demoUrl.startsWith("#");
        links.appendChild(
          el("a", {
            text: isAnchor ? "合作咨询 →" : "在线演示 ↗",
            attrs: isAnchor
              ? { href: project.demoUrl }
              : {
                  href: project.demoUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                },
          })
        );
      }

      card.append(body, links);
      grid.appendChild(card);
    });
  }

  function initProjectFilters() {
    const bar = document.getElementById("project-filters");
    const tags = new Set(["全部"]);
    (data.projects || []).forEach((p) => {
      (p.tags || []).forEach((t) => tags.add(t));
    });

    let current = "全部";
    const buttons = [];

    tags.forEach((tag) => {
      const btn = el("button", {
        className: "filter-btn",
        text: tag,
        attrs: { type: "button", "aria-pressed": tag === current ? "true" : "false" },
      });
      btn.addEventListener("click", () => {
        current = tag;
        buttons.forEach((b) =>
          b.setAttribute("aria-pressed", b.textContent === current ? "true" : "false")
        );
        renderProjects(current);
      });
      buttons.push(btn);
      bar.appendChild(btn);
    });

    renderProjects(current);
  }

  function renderJourney() {
    const list = document.getElementById("journey-list");
    list.replaceChildren();
    (data.journey || []).forEach((item) => {
      const li = el("li", { className: "timeline-item" });
      li.append(
        el("span", { className: "timeline-period", text: item.period }),
        el("h3", { className: "timeline-title", text: item.title }),
        el("p", { className: "timeline-desc", text: item.description })
      );
      list.appendChild(li);
    });
  }

  function initContact() {
    const copyBtn = document.getElementById("copy-phone-btn");
    const statusEl = document.getElementById("copy-status");
    const phone = data.profile.phone || data.profile.wechat;

    if (!phone) {
      copyBtn.hidden = true;
    } else {
      const defaultLabel = `手机 / 微信：${phone}（点击复制）`;
      copyBtn.textContent = defaultLabel;
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(phone);
          copyBtn.textContent = `已复制 ${phone} ✓`;
          statusEl.textContent = `已复制手机号与微信号 ${phone}`;
        } catch (err) {
          window.location.href = `tel:${phone}`;
          statusEl.textContent = `联系方式 ${phone}`;
        }
        window.setTimeout(() => {
          copyBtn.textContent = defaultLabel;
        }, 2000);
      });
    }

    const socialContainer = document.getElementById("social-links");
    socialContainer.replaceChildren();
    (data.socials || []).forEach((item) => {
      socialContainer.appendChild(
        el("a", {
          className: "btn btn-secondary",
          text: `${item.label} ↗`,
          attrs: {
            href: item.url,
            target: "_blank",
            rel: "noopener noreferrer",
          },
        })
      );
    });
  }

  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    const label = document.getElementById("theme-label");
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    function currentTheme() {
      const explicit = document.documentElement.dataset.theme;
      if (explicit === "light" || explicit === "dark") return explicit;
      return media.matches ? "dark" : "light";
    }

    function syncLabel() {
      const mode = currentTheme();
      label.textContent = mode === "dark" ? "浅色" : "深色";
      btn.setAttribute(
        "aria-label",
        mode === "dark" ? "切换到浅色主题" : "切换到深色主题"
      );
    }

    btn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncLabel();
    });

    media.addEventListener("change", syncLabel);
    syncLabel();
  }

  renderProfile();
  renderSkills();
  initProjectFilters();
  renderJourney();
  initContact();
  initTheme();
})();
