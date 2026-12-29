document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav__link");
  const sections = document.querySelectorAll("main section[id]");

  /* ---------- Menu mobile ---------- */
  const closeMenu = () => {
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
    document.body.classList.remove("no-scroll");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("no-scroll", isOpen);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });

  /* ---------- Rolagem suave com compensação do header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length < 2) return;

      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      closeMenu();

      const offset = id === "#inicio" ? 0 : target.offsetTop - header.offsetHeight + 1;
      window.scrollTo({ top: offset, behavior: "smooth" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- Sombra no header + link ativo ---------- */
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);

    const position = window.scrollY + header.offsetHeight + window.innerHeight * 0.25;
    let current = "";

    sections.forEach((section) => {
      if (position >= section.offsetTop) current = section.id;
    });

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
      current = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Animação de entrada discreta ---------- */
  const revealItems = document.querySelectorAll(
    ".section__header, .about__grid, .stack__subtitle, .stack-cloud, .portfolio-row, .contact__intro, .contact__list"
  );

  if ("IntersectionObserver" in window) {
    revealItems.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  /* ---------- Ano no rodapé ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Alternador de Tema (Modo Escuro / Claro) ---------- */
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const newTheme = currentTheme === "dark" ? "light" : "dark";

      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);
    });
  }

  /* ---------- Dicionário e Suporte Bilíngue (PT / EN) ---------- */
  const translations = {
    pt: {
      page_title: "Henrique Moura Bering",
      meta_description: "Henrique Bering — Ciência de Dados & Machine Learning. Portfólio, projetos e contato.",
      nav_about: "Sobre",
      nav_skills: "Stack",
      nav_projects: "Projetos",
      nav_contact: "Contato",
      hero_eyebrow: "Disponível para estágio",
      hero_subtitle: "Ciência de Dados & Machine Learning",
      hero_text: "Python, SQL, FastAPI, Power BI e análise de dados aplicados a problemas reais: automação de processos, APIs REST, análise exploratória e criação de dashboards.",
      contact_email: "E-mail",
      contact_whatsapp: "WhatsApp",
      contact_github: "GitHub",
      contact_linkedin: "LinkedIn",
      resume_pt: "Currículo - PT",
      resume_en: "Currículo - EN",
      about_title: "Sobre",
      about_text: "Estudante do 2º semestre de Ciência de Dados & Machine Learning no UniCEUB, com base sólida em Python, análise de dados e criação de projetos práticos. Busco oportunidade de estágio para aplicar habilidades técnicas na geração de insights orientados a dados e no desenvolvimento de aplicações em Python.",
      fact_education_label: "Formação",
      fact_education_val: "Ciência de Dados & Machine Learning — UniCEUB",
      fact_term_label: "Período",
      fact_term_val: "2º semestre · Previsão de formação: Jun/2029",
      fact_model_label: "Modalidade",
      fact_model_val: "Presencial, híbrido ou remoto",
      fact_location_label: "Localização",
      fact_location_val: "Brasília — DF",
      skills_title: "Stack",
      stack_subtitle: "Ferramentas que utilizo",
      badge_oop: "POO",
      projects_title: "Projetos",
      project_1_title: "Integração e Automação de Processos",
      project_1_text: "Extração de dados no Supabase (PostgreSQL) via HTTP REST integrada à Z-API para disparo dinâmico de mensagens no WhatsApp, com logging nativo, isolamento de credenciais e versionamento com Conventional Commits.",
      project_2_title: "API REST de Gestão Clínica (PetCare)",
      project_2_text: "Backend em FastAPI e MySQL para gestão de tutores e pets, com autenticação por token (bcrypt), validação via Pydantic, SQL parametrizado contra SQL Injection e tratamento padronizado de erros HTTP.",
      project_3_title: "Controle Térmico de Satélites",
      project_3_text: "Simulação térmica para satélites em órbita baixa (LEO), com geração e análise de dados de temperatura, criação de gráficos e relatório técnico.",
      project_4_title: "Análise de Crédito e Cancelamento",
      project_4_text: "Análise exploratória com foco financeiro para identificar padrões e motivos de cancelamento de serviços (Churn) a partir da estruturação dos dados.",
      tag_data_analysis: "Análise de Dados",
      contact_title: "Vamos conversar",
      contact_text: "Estou aberto a oportunidades de contratação ou apenas para trocar uma ideia sobre programação e dados.",
      contact_phone_label: "Telefone / WhatsApp",
      back_to_top: "Voltar ao topo ↑",
      theme_toggle_label: "Alternar modo escuro e claro",
      nav_toggle_open: "Abrir menu",
      nav_toggle_close: "Fechar menu",
      footer_location: "Brasília, DF",
      github_btn: "VER NO GITHUB"
    },
    en: {
      page_title: "Henrique Moura Bering | Portfolio",
      meta_description: "Henrique Bering — Data Science & Machine Learning. Portfolio, projects, and contact.",
      nav_about: "About",
      nav_skills: "Stack",
      nav_projects: "Projects",
      nav_contact: "Contact",
      hero_eyebrow: "Available for internship",
      hero_subtitle: "Data Science & Machine Learning",
      hero_text: "Python, SQL, FastAPI, Power BI, and data analysis applied to real-world challenges: process automation, REST APIs, exploratory analysis, and dashboard design.",
      contact_email: "Email",
      contact_whatsapp: "WhatsApp",
      contact_github: "GitHub",
      contact_linkedin: "LinkedIn",
      resume_pt: "Resume - PT",
      resume_en: "Resume - EN",
      about_title: "About",
      about_text: "2nd-semester Data Science & Machine Learning student at UniCEUB with a solid foundation in Python, data analysis, and hands-on project development. Seeking an internship opportunity to apply technical skills in generating data-driven insights and developing Python applications.",
      fact_education_label: "Education",
      fact_education_val: "Data Science & Machine Learning — UniCEUB",
      fact_term_label: "Term",
      fact_term_val: "2nd semester · Expected graduation: Jun/2029",
      fact_model_label: "Work Model",
      fact_model_val: "On-site, hybrid, or remote",
      fact_location_label: "Location",
      fact_location_val: "Brasília, Brazil",
      skills_title: "Stack",
      stack_subtitle: "Tools I work with",
      badge_oop: "OOP",
      projects_title: "Projects",
      project_1_title: "Process Integration and Automation",
      project_1_text: "Data extraction from Supabase (PostgreSQL) via HTTP REST integrated with Z-API for dynamic WhatsApp messaging, featuring native logging, credential isolation, and version control using Conventional Commits.",
      project_2_title: "Clinic Management REST API (PetCare)",
      project_2_text: "Backend built with FastAPI and MySQL for pet and owner management, featuring token-based authentication (bcrypt), Pydantic validation, parameterized SQL queries against SQL Injection, and standardized HTTP error handling.",
      project_3_title: "Satellite Thermal Control",
      project_3_text: "Thermal simulation for Low Earth Orbit (LEO) satellites, including generation and analysis of temperature data, charts, and a technical report.",
      project_4_title: "Credit and Churn Analysis",
      project_4_text: "Financial-focused exploratory data analysis to identify patterns and reasons for service cancellation (Churn) through data structuring.",
      tag_data_analysis: "Data Analysis",
      contact_title: "Let's talk",
      contact_text: "I'm open to hiring opportunities or simply chatting about programming and data.",
      contact_phone_label: "Phone / WhatsApp",
      back_to_top: "Back to top ↑",
      theme_toggle_label: "Toggle dark and light mode",
      nav_toggle_open: "Open menu",
      nav_toggle_close: "Close menu",
      footer_location: "Brasília, Brazil",
      github_btn: "VIEW ON GITHUB"
    }
  };

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.pt;

    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

    if (dict.page_title) document.title = dict.page_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta_description) metaDesc.setAttribute("content", dict.meta_description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    const langToggleBtn = document.getElementById("langToggle");
    if (langToggleBtn) {
      const nextLang = lang === "pt" ? "en" : "pt";
      langToggleBtn.textContent = nextLang.toUpperCase();
      const label = lang === "pt" ? "Mudar para inglês / Switch to English" : "Mudar para português / Switch to Portuguese";
      langToggleBtn.setAttribute("aria-label", label);
      langToggleBtn.setAttribute("title", label);
    }

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn && dict.theme_toggle_label) {
      themeBtn.setAttribute("aria-label", dict.theme_toggle_label);
      themeBtn.setAttribute("title", dict.theme_toggle_label);
    }

    if (navToggle) {
      const isOpen = navMenu.classList.contains("is-open");
      navToggle.setAttribute("aria-label", isOpen ? dict.nav_toggle_close : dict.nav_toggle_open);
    }

    localStorage.setItem("lang", lang);
  };

  const langToggleBtn = document.getElementById("langToggle");
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const currentLang = localStorage.getItem("lang") || (document.documentElement.lang.startsWith("pt") ? "pt" : "en");
      const nextLang = currentLang === "pt" ? "en" : "pt";
      applyLanguage(nextLang);
    });
  }

  const initialLang = localStorage.getItem("lang") || "pt";
  applyLanguage(initialLang);
});

