(function () {
  const SCREENS = [
    {
      src: "assets/screens/01-discover.jpg",
      category: "discover",
      title: "全国定位、天气日落与 GPS 信号状态",
      desc: "极简顶栏默认全国自动定位与大区城市切换，环境条集成温度、湿度、能见度、日落进度与实时 GPS 信号强弱和卫星类型。"
    },
    {
      src: "assets/screens/02-catalog.jpg",
      category: "routes",
      title: "全国路线库与快捷野线入口",
      desc: "收录全国经典古道、小众秘境与野线，顶部直达「野线」开拓与「新建规划」。"
    },
    {
      src: "assets/screens/03-wild-launch.jpg",
      category: "routes",
      title: "开拓野线 · 边走边标与打卡",
      desc: "无需预先制作轨迹，全国任意山野即可实时记录 GPS、一键标记岔路水源与打卡。"
    },
    {
      src: "assets/screens/04-detail.jpg",
      category: "hike",
      title: "清晰路书与日照余量参考",
      desc: "里程、爬升、耗时、最高海拔与日落时间一目了然，内置路书离线可读。"
    },
    {
      src: "assets/screens/05-prep.jpg",
      category: "hike",
      title: "极简行前准备 · 单一出发入口",
      desc: "核对起点停车与装备清单，底部唯一「开始徒步」主按钮，分享与 GPX 收纳至顶栏菜单。"
    },
    {
      src: "assets/screens/06-hike.jpg",
      category: "hike",
      title: "导航级徒步层级与右上角实时轨迹圆钮",
      desc: "顶部优先聚焦距下一打卡点距离或野线罗盘方向，右上角圆形按钮实时展示里程并随休息即时切换为休息计时，标记打卡内嵌拍照。"
    },
    {
      src: "assets/screens/07-keepsake-top.jpg",
      category: "share",
      title: "纯净山野纪念卡 · 状态栏与真实地图",
      desc: "去除冗余底部文字与输入框，顶部集成里程爬升、起止日落与天气温度，完整呈现真实地图轨迹。"
    },
    {
      src: "assets/screens/08-keepsake-map.jpg",
      category: "share",
      title: "实测海拔爬升图与路线复用",
      desc: "自动绘制海拔爬升与距离推进曲线，一键将本次徒步或野线沉淀为可复用的新路线。"
    },
    {
      src: "assets/screens/09-social-share.jpg",
      category: "share",
      title: "3:4 多页社区分享卡片",
      desc: "告别冗长长图，优雅拆分为封面、地图海拔与沿途影像多页，一键分享至小红书、微信与微博。"
    }
  ];

  // Fallback embedded data in case index.html is opened directly via file:// without a local HTTP server
  const FALLBACK_DATA = {
    app: {
      latestVersion: "v1.2.0",
      updatedAt: "2026-12-27"
    },
    releases: [
      {
        version: "v1.2.0",
        date: "2026-12-27",
        tag: "最新版本",
        headline: "全国路线与蜂窝地图、开拓野线、多页社区分享全面升级",
        summary: "从区域古道扩展至全国可用，重构山野纪念卡与徒步记录体验，让每一段自走野线都能清晰留存并优雅分享。",
        changes: [
          { type: "新增", text: "全国可用：支持全国 30+ 热门徒步城市、GPS 自动定位与任意山峰/地点搜索，蜂窝与 Wi-Fi 均可实时加载底图与天气预警。" },
          { type: "新增", text: "开拓野线模式：支持边走边一键点选标记岔路/水源/险段、随时沿途打卡，结束后可将实测轨迹与标记一键存为专属「我的野线」。" },
          { type: "新增", text: "3:4 多页社区分享卡片：自动拆分为「封面总览」「地图与海拔」「沿途影像志」多页卡片，适配小红书、微信朋友圈与微博一键多图分享。" },
          { type: "优化", text: "全新全屏中文徒步相机：全屏取景不裁切，支持点击对焦、变焦、闪光灯与实时中文地名海拔水印。" },
          { type: "优化", text: "极简「标记此地」与全 App 去坐标系：默认展示常用类型与快捷标签按钮点选，全 App 位置优先以中文地名呈现。" },
          { type: "优化", text: "行前准备页收拢为底部唯一主入口「开始徒步」。" },
          { type: "修复", text: "修复纪念卡地图缩略图缺少底图信息问题；重构顶部核心状态栏，统一呈现起止时间、日落、天气温度与里程休息数据。" }
        ],
        screenshots: [
          "assets/screens/01-discover.jpg",
          "assets/screens/07-keepsake-top.jpg",
          "assets/screens/09-social-share.jpg"
        ]
      }
    ]
  };

  let currentCategory = "all";

  function renderGallery() {
    const grid = document.getElementById("screens-grid");
    if (!grid) return;
    const filtered = currentCategory === "all"
      ? SCREENS
      : SCREENS.filter((s) => s.category === currentCategory);

    grid.innerHTML = filtered
      .map(
        (item) => `
      <article class="screen-card" data-src="${item.src}" data-caption="${item.title} — ${item.desc}">
        <div class="screen-shot-wrap">
          <img src="${item.src}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="screen-meta">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".screen-card").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(card.dataset.src, card.dataset.caption);
      });
    });
  }

  function tagClass(type) {
    if (type === "新增") return "tag-add";
    if (type === "修复") return "tag-fix";
    return "tag-opt";
  }

  function renderReleases(data) {
    const app = data.app || {};
    const releases = data.releases || [];

    const verEl = document.getElementById("latest-version-text");
    if (verEl && app.latestVersion) {
      verEl.textContent = `${app.latestVersion} · ${app.updatedAt || ""}`;
    }

    const heroVerEl = document.getElementById("hero-version-value");
    if (heroVerEl && app.latestVersion) {
      heroVerEl.textContent = app.latestVersion;
    }

    const listEl = document.getElementById("release-list");
    if (!listEl) return;

    listEl.innerHTML = releases
      .map((rel, idx) => {
        const changesHtml = (rel.changes || [])
          .map(
            (c) => `
          <li class="change-item">
            <span class="change-tag ${tagClass(c.type)}">${c.type}</span>
            <span>${c.text}</span>
          </li>`
          )
          .join("");

        const thumbsHtml =
          rel.screenshots && rel.screenshots.length
            ? `<div class="release-thumbs">${rel.screenshots
                .map(
                  (src) =>
                    `<img src="${src}" alt="${rel.version} 界面预览" loading="lazy" data-src="${src}" data-caption="${rel.version} · ${rel.headline}" />`
                )
                .join("")}</div>`
            : "";

        const isNewYearWish = (rel.summary || "").includes("2027年元旦");
        const summaryHtml = isNewYearWish
          ? `<div class="release-wish-banner"><span class="wish-badge">✨ 2027 元旦寄语</span><p class="release-wish-text">${rel.summary}</p></div>`
          : `<p class="release-summary">${rel.summary}</p>`;

        return `
        <article class="release-card ${idx === 0 ? "is-latest" : ""}">
          <div class="release-top">
            <div class="release-ver-group">
              <span class="release-ver">${rel.version}</span>
              <span class="release-badge">${rel.tag || (idx === 0 ? "最新版本" : "历史版本")}</span>
            </div>
            <span class="release-date">发布于 ${rel.date}</span>
          </div>
          <h3 class="release-headline">${rel.headline}</h3>
          ${summaryHtml}
          <ul class="change-list">${changesHtml}</ul>
          ${thumbsHtml}
        </article>`;
      })
      .join("");

    listEl.querySelectorAll(".release-thumbs img").forEach((img) => {
      img.addEventListener("click", () => {
        openLightbox(img.dataset.src, img.dataset.caption);
      });
    });
  }

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Hero clickable mockups
  document.querySelectorAll("[data-preview-src]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.dataset.previewSrc, el.dataset.previewCaption);
    });
  });

  // Category tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category || "all";
      renderGallery();
    });
  });

  // Init
  renderGallery();

  fetch(`data/releases.json?t=${Date.now()}`, { cache: "no-store" })
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load releases.json");
      return res.json();
    })
    .then((data) => renderReleases(data))
    .catch(() => renderReleases(FALLBACK_DATA));
})();
