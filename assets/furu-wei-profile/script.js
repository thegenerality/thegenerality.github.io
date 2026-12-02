(() => {
  "use strict";

  document.documentElement.classList.replace("no-js", "js");

  const chinese = {
    skip: "跳转到正文",
    navigation: "主要导航",
    language: "页面语言",
    navProfile: "个人简介",
    navLeadership: "领导职责",
    navResearch: "研究成果",
    navRecognition: "荣誉",
    navContact: "联系",
    menuOpen: "展开导航",
    menuClose: "收起导航",
    name: "韦福如",
    nameSecondary: "Furu Wei · Ph.D.",
    heroRole: "微软杰出科学家、副总裁",
    heroAppointment: "微软亚洲研究院首席科学家",
    heroMission: "推进人工智能研究前沿，构建下一代人工智能模型、系统与体验。",
    heroProfile: "个人简介",
    heroResearch: "探索研究",
    heroDisciplines: "推进智能前沿",
    heroOrganization: "微软亚洲研究院",
    portraitAlt: "韦福如，微软研究院官方肖像",
    profileLabel: "个人简介",
    profileLead: "韦福如博士现任微软杰出科学家、副总裁，担任微软亚洲研究院首席科学家。",
    profileBody: "他领导通用人工智能研究组，并负责微软亚洲研究院新加坡实验室。他的研究涵盖基础模型、语言、语音、视觉与多模态人工智能，将基础研究与实际应用紧密连接。韦博士已在顶级会议和期刊发表 300 余篇研究论文，引用超过 100,000 次，H 指数为 137。韦博士还担任西安交通大学和中国科技大学兼职博士生导师，以及香港中文大学教育部-微软重点实验室联合主任。",
    profileBackground: "韦福如博士分别于 2004 年和 2009 年获得武汉大学计算机科学学士和博士学位。2017 年，他因在自然语言处理领域的贡献，入选《麻省理工科技评论》年度中国 35 岁以下科技创新者榜单（MIT TR35 China）。",
    metricPapers: "研究论文",
    metricCitations: "论文引用",
    metricHindex: "H 指数",
    university: "武汉大学",
    education: "计算机科学 · 学士 2004 · 博士 2009",
    leadershipLabel: "领导职责",
    genaiOverline: "研究团队",
    genaiTitle: "通用人工智能研究组",
    genaiBody: "引领人工智能基础与前沿研究，构建下一代人工智能模型、系统与体验。",
    genaiLink: "GenAI 研究组",
    singaporeOverline: "研究实验室",
    singaporeTitle: "微软亚洲研究院新加坡实验室",
    singaporeBody: "负责新加坡实验室，持续推进微软亚洲研究院在人工智能前沿的研究与创新。",
    singaporeLink: "新加坡实验室",
    researchLabel: "研究",
    researchArchive: "全部研究",
    monthJan: "1 月",
    monthFeb: "2 月",
    monthMar: "3 月",
    monthApr: "4 月",
    monthMay: "5 月",
    monthJun: "6 月",
    monthJul: "7 月",
    monthAug: "8 月",
    monthSep: "9 月",
    monthOct: "10 月",
    monthDec: "12 月",
    allPublications: "全部研究论文",
    recognitionLabel: "荣誉",
    honor2025: "IEEE 信号处理学会（SPS）最佳论文奖",
    honor2025Detail: "WavLM",
    honor2024: "前沿科学奖，国际基础科学大会",
    honor2024Detail: "LayoutLM",
    honor2021: "杰出论文奖提名",
    honor2021Detail: "AAAI 国际人工智能会议",
    honor2020: "北京市劳动模范",
    honor2019: "世界互联网大会领先科技成果奖",
    honor2019Detail: "统一自然语言预训练模型与机器阅读理解",
    honor2018: "最佳学生论文奖",
    honor2018Detail: "ACM SIGKDD 国际会议",
    honor2018RisingStar: "技术新锐奖",
    honor2018RisingStarDetail: "中国 AI 英雄风云榜",
    honor2017: "中国 35 岁以下科技创新者",
    honor2017Detail: "《麻省理工科技评论》· 自然语言处理",
    contactLabel: "联系",
    hiringBody: "欢迎基础模型、通用人工智能、自然语言处理、语音和多模态人工智能领域的研究员与实习生加入。",
    hiringLink: "加入团队",
    footerMission: "科学。领导力。影响力。",
    backTop: "返回顶部",
    languageChanged: "已切换为中文",
    description: "韦福如，微软杰出科学家、副总裁、微软亚洲研究院首席科学家。引领基础模型与通用人工智能研究。",
  };

  const english = {
    menuClose: "Close navigation",
    languageChanged: "Language: English",
    description: document.querySelector('meta[name="description"]').content,
  };

  const translationAttributes = [
    ["data-i18n", null],
    ["data-i18n-aria", "aria-label"],
    ["data-i18n-alt", "alt"],
    ["data-i18n-tooltip", "data-tooltip"],
  ];

  for (const [marker, attribute] of translationAttributes) {
    document.querySelectorAll(`[${marker}]`).forEach((element) => {
      english[element.getAttribute(marker)] = attribute
        ? element.getAttribute(attribute)
        : element.textContent;
    });
  }

  let language = "en";
  let toastTimer;
  let scrollQueued = false;
  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  const toast = document.querySelector("#status-message");
  const languageButtons = document.querySelectorAll("[data-language]");
  const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
  const sections = sectionLinks.map((link) => document.querySelector(link.hash));
  const contact = document.querySelector("#contact");

  function text(key) {
    return (language === "zh" ? chinese[key] : english[key]) ?? english[key] ?? key;
  }

  function renderIcons() {
    if (window.lucide) {
      window.lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
    }
  }

  function showStatus(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      toast.textContent = "";
    }, 2800);
  }

  function updateMenuButton() {
    const open = document.body.classList.contains("menu-open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", text(open ? "menuClose" : "menuOpen"));
    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", open ? "x" : "menu");
    icon.setAttribute("aria-hidden", "true");
    menuButton.replaceChildren(icon);
    renderIcons();
  }

  function setMenu(open) {
    if (document.body.classList.contains("menu-open") === open) return;
    document.body.classList.toggle("menu-open", open);
    updateMenuButton();
  }

  function applyLanguage(nextLanguage, announce = false) {
    language = nextLanguage === "zh" ? "zh" : "en";
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = language === "zh"
      ? "韦福如 Furu Wei | 微软研究院"
      : "Furu Wei | Microsoft Research";

    for (const [marker, attribute] of translationAttributes) {
      document.querySelectorAll(`[${marker}]`).forEach((element) => {
        const value = text(element.getAttribute(marker));
        if (attribute) element.setAttribute(attribute, value);
        else element.textContent = value;
      });
    }

    document.querySelector(".name-secondary").lang = language === "zh" ? "en" : "zh-CN";
    document.querySelector('meta[name="description"]').content = text("description");
    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    // File previews may not expose storage; language switching still works.
    try {
      localStorage.setItem("furu-wei-language", language);
    } catch {
      // Preferences are optional.
    }

    updateMenuButton();
    if (announce) showStatus(text("languageChanged"));
  }

  function updateCurrentSection() {
    scrollQueued = false;
    const threshold = header.getBoundingClientRect().bottom + 140;
    let active = null;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= threshold) active = sectionLinks[index];
    });
    if (contact.getBoundingClientRect().top <= threshold) active = null;
    sectionLinks.forEach((link) => {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language, true));
  });

  menuButton.addEventListener("click", () => {
    setMenu(!document.body.classList.contains("menu-open"));
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("click", (event) => {
    const clickedPath = event.composedPath();
    if (!clickedPath.includes(header)) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (document.body.classList.contains("menu-open")) {
      setMenu(false);
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setMenu(false);
    updateCurrentSection();
  });

  window.addEventListener("scroll", () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(updateCurrentSection);
    }
  }, { passive: true });

  document.querySelectorAll(".research-year").forEach((year) => {
    year.addEventListener("toggle", updateCurrentSection);
  });

  let savedLanguage = "en";
  try {
    savedLanguage = localStorage.getItem("furu-wei-language") || "en";
  } catch {
    // The default English page is complete without storage.
  }
  applyLanguage(savedLanguage);
  updateCurrentSection();
})();
