(function () {
  const data = window.QUANTLAB_DATA;
  let lang = localStorage.getItem("ql_site_lang") || "en";
  let activeFilter = "all";

  const copy = {
    en: {
      navCatalog: "Products",
      navWorkflows: "Free → Pro",
      navDirect: "Direct Lab (DLL/AI)",
      navVideos: "Videos",
      navCommunity: "MQL5 Store",
      heroEyebrow: "Pure MQL5 & Quantitative Trading Lab",
      heroTitle: 'Zero-Repaint MT5 Tools built for <span class="accent">Clarity & Execution</span>',
      heroLead:
        "Explore free and pro MetaTrader 5 indicators, bounded grid utilities, and upcoming C++20 DLL + Neural AI engines tested tick-by-tick across Gold, Forex, Indices, and B3.",
      heroBtnPrimary: "Explore MT5 Catalog",
      heroBtnFree: "Start with Free Tools",
      trust1Title: "11 Published",
      trust1Sub: "Live on MQL5 Market",
      trust2Title: "4 Free Tools",
      trust2Sub: "Zero-config entry",
      trust3Title: "Zero Repaint",
      trust3Sub: "Causal bar-close math",
      trust4Title: "Multi-Asset",
      trust4Sub: "XAUUSD, FX, Indices, B3",
      showcaseBadge: "FLAGSHIP INDICATOR • $30",
      showcaseNote: "ATR-scaled Trend Clock + 3-MA Band on closed bars",
      showcaseBtn: "View Details & Demo",
      catalogTitle: "QuantLab MT5 Catalog",
      catalogSub: "Download free standalone tools or test any Pro version in the MT5 Strategy Tester.",
      filterAll: "All (11)",
      filterFree: "Free Tools (4)",
      filterPro: "Pro ($30+)",
      filterIndicator: "Indicators",
      filterUtility: "Utilities",
      btnDetails: "Details & Screens",
      btnGetFree: "Download Free",
      btnBuyDemo: "Test Demo / Buy",
      btnRentDemo: "Rent ($30/mo) / Demo",
      btnGuide: "User Manual",
      pairsPrefix: "Pairs well with:",
      workflowsTitle: "Free → Pro Workflows",
      workflowsSub: "Start with our free MQL5 tools and pair them with specialized Pro engines.",
      freeWorkflowBtn: "Get Free Tool",
      proWorkflowBtn: "See Pro Tool",
      directTitle: "Direct Lab Editions — Exclusive Outside MQL5 Market",
      directSub:
        "Some QuantLab technologies — native C++20 DLL cores, ONNX/LightGBM AI gates, multi-product bundles, and custom trial keys — cannot be sold under MQL5 Market restrictions. Join Telegram for early access and global checkout launch.",
      directBtn: "Join Early Access on Telegram",
      videosTitle: "Live MT5 Execution & Videos",
      videosSub: "Watch real Strategy Tester captures, hub workflows, and pure MQL5 tools in action.",
      footerTitle: "QuantLab Studio",
      footerDesc:
        "Quantitative trading tools engineered for MetaTrader 5. Official MQL5 Seller profile, technical manuals, and direct community support.",
      footerDisclaimer:
        "Risk Disclosure: Trading Forex, Futures, Indices, and CFDs carries substantial risk and is not suitable for every investor. QuantLab tools are analytical and execution utilities and do not guarantee financial returns. Past backtest or live performance does not guarantee future results.",
      modalMql5Free: "Download Free on MQL5",
      modalMql5Pro: "Get Free Demo / Buy ($30)",
      modalMql5Rent: "Rent ($30/mo) / Demo on MQL5",
      modalBlog: "Read Full Manual (MQL5 Blog)",
      modalVideo: "Watch Video on YouTube",
    },
    pt: {
      navCatalog: "Produtos",
      navWorkflows: "Grátis → Pro",
      navDirect: "Exclusivos (DLL/IA)",
      navVideos: "Vídeos",
      navCommunity: "Loja MQL5",
      heroEyebrow: "Laboratório Quantitativo & MQL5 Puro",
      heroTitle: 'Ferramentas MT5 Sem Repintura para <span class="accent">Leitura Limpa e Execução</span>',
      heroLead:
        "Conheça indicadores gratuitos e Pro para MetaTrader 5, utilitários de grade com risco travado e os motores exclusivos em C++20 DLL + IA Neural validados em Ouro, Forex, Índices e B3.",
      heroBtnPrimary: "Ver Catálogo MT5",
      heroBtnFree: "Começar pelos Gratuitos",
      trust1Title: "11 Publicados",
      trust1Sub: "No ar no MQL5 Market",
      trust2Title: "4 Gratuitos",
      trust2Sub: "Prontos para usar",
      trust3Title: "Zero Repintura",
      trust3Sub: "Sinal trava na barra fechada",
      trust4Title: "Multi-Ativo",
      trust4Sub: "XAUUSD, FX, Índices, B3",
      showcaseBadge: "INDICADOR DESTAQUE • $30",
      showcaseNote: "Relógio ATR + Banda de 3 Médias sem repintura",
      showcaseBtn: "Ver Detalhes e Demo",
      catalogTitle: "Catálogo QuantLab MT5",
      catalogSub: "Baixe as ferramentas gratuitas ou teste a Demo de qualquer versão Pro no Strategy Tester.",
      filterAll: "Todos (11)",
      filterFree: "Gratuitos (4)",
      filterPro: "Pro ($30+)",
      filterIndicator: "Indicadores",
      filterUtility: "Utilitários",
      btnDetails: "Detalhes e Fotos",
      btnGetFree: "Baixar Grátis",
      btnBuyDemo: "Testar Demo / Comprar",
      btnRentDemo: "Alugar ($30/mês) / Demo",
      btnGuide: "Manual",
      pairsPrefix: "Combina com:",
      workflowsTitle: "Combinações Grátis → Pro",
      workflowsSub: "Comece pelos indicadores gratuitos e conecte com os motores Pro para leitura completa.",
      freeWorkflowBtn: "Baixar Gratuito",
      proWorkflowBtn: "Ver Versão Pro",
      directTitle: "Exclusivos do Site — O que o MQL5 Market não permite vender",
      directSub:
        "Soluções avançadas com nossa DLL C++20, filtros de IA Neural (.onnx/.gbin/.rbin), pacotes com desconto e licenças de teste por conta MT5 serão vendidos aqui fora das travas da loja.",
      directBtn: "Entrar no Telegram (Acesso Antecipado)",
      videosTitle: "Vídeos e Execução Real no MT5",
      videosSub: "Veja capturas reais do Strategy Tester, fluxos do Hub e indicadores rodando no gráfico.",
      footerTitle: "QuantLab Studio",
      footerDesc:
        "Ferramentas quantitativas criadas para MetaTrader 5. Perfil oficial no MQL5 Market, manuais técnicos e suporte direto na comunidade.",
      footerDisclaimer:
        "Aviso de Risco: Operações em Forex, Futuros, Índices e B3 envolvem alto risco financeiro. As ferramentas QuantLab são auxiliares de análise e execução e não garantem lucro futuro. Resultados passados em backtest ou conta real não garantem resultados futuros.",
      modalMql5Free: "Baixar Grátis no MQL5",
      modalMql5Pro: "Testar Demo / Comprar ($30)",
      modalMql5Rent: "Alugar ($30/mês) / Demo no MQL5",
      modalBlog: "Ler Manual no MQL5 Blog",
      modalVideo: "Assistir no YouTube",
    },
  };

  function t(key) {
    return copy[lang][key] || copy.en[key] || key;
  }

  function applyStaticText() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key in copy[lang]) {
        el.innerHTML = t(key);
      }
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  function matchesFilter(product) {
    if (activeFilter === "all") return true;
    if (activeFilter === "free") return product.tier === "free";
    if (activeFilter === "pro") return product.tier === "pro";
    if (activeFilter === "indicator") return product.category === "indicator";
    if (activeFilter === "utility") return product.category === "utility";
    return true;
  }

  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    const items = data.products.filter(matchesFilter);
    grid.innerHTML = items
      .map((p) => {
        const badge = lang === "pt" ? p.badgePt : p.badgeEn;
        const tagline = lang === "pt" ? p.taglinePt : p.taglineEn;
        const summary = lang === "pt" ? p.summaryPt : p.summaryEn;
        const tierClass = p.tier === "free" ? "tier-free" : "tier-pro";
        const ctaLabel = p.tier === "free" ? t("btnGetFree") : (p.isRentOnly ? t("btnRentDemo") : t("btnBuyDemo"));
        const ctaClass = p.tier === "free" ? "btn-primary" : "btn-gold";
        return `
          <article class="product-card" data-product-id="${p.id}">
            <div class="product-thumb" onclick="openProductModal('${p.id}')">
              <span class="tier-badge ${tierClass}">${badge}</span>
              <img src="${p.shots[0]}" alt="${p.name}" loading="lazy" />
            </div>
            <div class="product-body">
              <div class="product-head">
                <img src="${p.logo}" alt="${p.name} logo" loading="lazy" />
                <div>
                  <h3>${p.name}</h3>
                  <div class="product-tagline">${tagline}</div>
                </div>
              </div>
              <p class="product-summary">${summary}</p>
              <div class="product-pair"><strong>${t("pairsPrefix")}</strong> ${p.pairsWith}</div>
              <div class="product-actions">
                <button type="button" class="btn btn-outline btn-sm" onclick="openProductModal('${p.id}')">${t("btnDetails")}</button>
                <a class="btn ${ctaClass} btn-sm" href="${p.mql5Url}" target="_blank" rel="noopener noreferrer">${ctaLabel}</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderWorkflows() {
    const grid = document.getElementById("workflow-grid");
    grid.innerHTML = data.workflows
      .map((w) => {
        const title = lang === "pt" ? w.titlePt : w.titleEn;
        const desc = lang === "pt" ? w.descPt : w.descEn;
        return `
          <article class="workflow-card">
            <h3>${title}</h3>
            <div class="workflow-step">
              <span class="chip chip-free">${w.freeTool}</span>
              <span class="chip chip-pro">+ ${w.proTool}</span>
            </div>
            <p>${desc}</p>
            <div class="workflow-links">
              <a class="btn btn-outline btn-sm" href="${w.freeUrl}" target="_blank" rel="noopener noreferrer">${t("freeWorkflowBtn")}</a>
              <a class="btn btn-gold btn-sm" href="${w.proUrl}" target="_blank" rel="noopener noreferrer">${t("proWorkflowBtn")}</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderDirectEditions() {
    const grid = document.getElementById("direct-grid");
    grid.innerHTML = data.directEditions
      .map((d) => {
        const badge = lang === "pt" ? d.badgePt : d.badgeEn;
        const title = lang === "pt" ? d.titlePt : d.titleEn;
        const desc = lang === "pt" ? d.descPt : d.descEn;
        const feats = lang === "pt" ? d.featuresPt : d.featuresEn;
        return `
          <article class="direct-card">
            <span class="direct-badge">${badge}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
            <ul class="direct-list">
              ${feats.map((f) => `<li>${f}</li>`).join("")}
            </ul>
          </article>
        `;
      })
      .join("");
  }

  function renderVideos() {
    const grid = document.getElementById("video-grid");
    grid.innerHTML = data.videos
      .map((v) => {
        const tag = lang === "pt" ? v.tagPt : v.tagEn;
        const title = lang === "pt" ? v.titlePt : v.titleEn;
        const thumb = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
        return `
          <article class="video-card">
            <div class="video-frame" onclick="loadYouTubePlayer(this, '${v.id}', '${title.replace(/'/g, "")}')">
              <img src="${thumb}" alt="${title}" loading="lazy" />
              <div class="play-overlay">
                <div class="play-circle">▶</div>
              </div>
            </div>
            <div class="video-meta">
              <small>${tag}</small>
              <h3>${title}</h3>
            </div>
          </article>
        `;
      })
      .join("");
  }

  window.loadYouTubePlayer = function (container, videoId, title) {
    container.onclick = null;
    container.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  };

  window.openProductModal = function (productId) {
    const p = data.products.find((item) => item.id === productId);
    if (!p) return;
    const backdrop = document.getElementById("product-modal-backdrop");
    const mainImg = document.getElementById("modal-main-img");
    const thumbs = document.getElementById("modal-thumbs");
    const bullets = lang === "pt" ? p.bulletsPt : p.bulletsEn;
    const tagline = lang === "pt" ? p.taglinePt : p.taglineEn;
    const summary = lang === "pt" ? p.summaryPt : p.summaryEn;
    const badge = lang === "pt" ? p.badgePt : p.badgeEn;

    document.getElementById("modal-logo").src = p.logo;
    document.getElementById("modal-badge").textContent = badge;
    document.getElementById("modal-badge").className = `chip ${p.tier === "free" ? "chip-free" : "chip-pro"}`;
    document.getElementById("modal-title").textContent = p.name;
    document.getElementById("modal-tagline").textContent = tagline;
    document.getElementById("modal-summary").textContent = summary;
    document.getElementById("modal-bullets").innerHTML = bullets.map((b) => `<li>${b}</li>`).join("");

    const mqlBtn = document.getElementById("modal-mql5-btn");
    mqlBtn.href = p.mql5Url;
    if (p.tier === "free") {
      mqlBtn.textContent = t("modalMql5Free");
    } else if (p.isRentOnly) {
      mqlBtn.textContent = t("modalMql5Rent");
    } else {
      mqlBtn.textContent =
        lang === "pt"
          ? `Testar Demo / Comprar ($${p.priceUsd || 30})`
          : `Get Free Demo / Buy ($${p.priceUsd || 30})`;
    }
    mqlBtn.className = `btn ${p.tier === "free" ? "btn-primary" : "btn-gold"}`;

    const blogBtn = document.getElementById("modal-blog-btn");
    blogBtn.href = p.blogUrl;
    blogBtn.textContent = t("modalBlog");

    const ytBtn = document.getElementById("modal-yt-btn");
    ytBtn.href = `https://youtu.be/${p.youtubeId}`;
    ytBtn.textContent = t("modalVideo");

    mainImg.src = p.shots[0];
    thumbs.innerHTML = p.shots
      .map(
        (s, idx) =>
          `<img src="${s}" alt="${p.name} screenshot ${idx + 1}" class="${idx === 0 ? "active" : ""}" onclick="selectModalThumb('${s}', this)" />`
      )
      .join("");

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  window.selectModalThumb = function (src, el) {
    document.getElementById("modal-main-img").src = src;
    document.querySelectorAll("#modal-thumbs img").forEach((img) => img.classList.remove("active"));
    el.classList.add("active");
  };

  window.closeProductModal = function () {
    document.getElementById("product-modal-backdrop").classList.remove("open");
    document.body.style.overflow = "";
  };

  function renderAll() {
    applyStaticText();
    renderCatalog();
    renderWorkflows();
    renderDirectEditions();
    renderVideos();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        lang = btn.dataset.lang;
        localStorage.setItem("ql_site_lang", lang);
        renderAll();
      });
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCatalog();
      });
    });

    document.getElementById("menu-toggle").addEventListener("click", () => {
      document.getElementById("nav-links").classList.toggle("open");
    });

    document.querySelectorAll("#nav-links a").forEach((a) => {
      a.addEventListener("click", () => {
        document.getElementById("nav-links").classList.remove("open");
      });
    });

    document.getElementById("product-modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "product-modal-backdrop") {
        window.closeProductModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") window.closeProductModal();
    });

    renderAll();
  });
})();
