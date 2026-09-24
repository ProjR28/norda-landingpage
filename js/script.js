/*
 * NØRDA — Motion system
 */
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
CustomEase.create("hop", "0.9, 0, 0.1, 1");

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => gsap.utils.toArray(sel, ctx);

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (!reduceMotion) {
  lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop(); // liberado ao fim da intro
} else {
  $(".preloader").remove();
}

/* ---------- SplitText helper ---------- */
const split = (target, type) =>
  SplitText.create(target, {
    type,
    [type + "Class"]: type.slice(0, -1),
    mask: type,
  });

/* ---------- Menu mobile + âncoras ---------- */
const menu = $(".menu");
const toggle = $(".nav-toggle");
const toggleLabel = $("span", toggle);
let menuOpen = false;

function openMenu() {
  menuOpen = true;
  lenis?.stop();
  toggle.setAttribute("aria-expanded", "true");
  menu.setAttribute("aria-hidden", "false");
  toggleLabel.textContent = "Close";
  gsap.set(menu, { visibility: "visible" });
  gsap.to(menu, {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    duration: reduceMotion ? 0 : 1,
    ease: "hop",
  });
  gsap.fromTo(
    ".menu-links a, .menu-foot",
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: reduceMotion ? 0 : 1,
      ease: "power3.out",
      stagger: 0.06,
      delay: 0.3,
    },
  );
}

function closeMenu() {
  menuOpen = false;
  lenis?.start();
  toggle.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-hidden", "true");
  toggleLabel.textContent = "Menu";
  gsap.to(menu, {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
    duration: reduceMotion ? 0 : 0.9,
    ease: "hop",
    onComplete: () => gsap.set(menu, { visibility: "hidden" }),
  });
}

toggle.addEventListener("click", () => (menuOpen ? closeMenu() : openMenu()));
window.addEventListener(
  "keydown",
  (e) => e.key === "Escape" && menuOpen && closeMenu(),
);
window.matchMedia("(min-width: 1001px)").addEventListener("change", (e) => {
  if (e.matches && menuOpen) closeMenu();
});

$$("[data-scroll]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = $(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    if (menuOpen) closeMenu();
    if (lenis) {
      lenis.scrollTo(target, {
        duration: 1.8,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      target.scrollIntoView();
    }
  });
});

/* ---------- Animações (só sem reduced-motion) ---------- */
if (!reduceMotion) document.fonts.ready.then(init);

/* ---------- i18n ---------- */
const i18n = {
  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.studio": "Studio",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "footer.address": "Architecture / Interiors",
    "footer.location": "São Paulo — Brazil",
    "hero.tag1": "Architecture / Interiors",
    "hero.tag2": "Scroll",
    "manifesto.quote":
      "We create spaces where architecture becomes a quiet expression of how people live.",
    "manifesto.text":
      "NØRDA develops architecture and interiors guided by materiality, proportion and a deep attention to everyday experience.",
    "projects.title": "Selected Projects",
    "project.vale.meta": "Residential Architecture — 2026",
    "project.23.meta": "Interior Design — 2025",
    "project.horizonte.meta": "Residential Architecture — 2025",
    "services.title": "Services",
    "services.approach": "Approach",
    "service.architecture.title": "Architecture",
    "service.architecture.text":
      "Residential architecture focused on proportion, materiality and context.",
    "service.interior.title": "Interior Design",
    "service.interior.text":
      "Interior environments designed around atmosphere, function and detail.",
    "service.spatial.title": "Spatial Direction",
    "service.spatial.text":
      "A broader approach to visual identity, objects and spatial experience.",
    "faq.title": "FAQ",
    "faq.questions": "Questions",
    "faq.q1": "What is the typical timeline for a residential project?",
    "faq.a1":
      "Most residential projects run between 8 and 14 months, from initial concept to the final phase of construction, depending on scope and site conditions.",
    "faq.q2": "Does NØRDA work outside São Paulo?",
    "faq.a2":
      "Yes. We take on select projects across Brazil and internationally, with site visits scheduled around each phase of the work.",
    "faq.q3": "Can NØRDA handle both architecture and interiors?",
    "faq.a3":
      "Yes. Architecture and interior design are developed together whenever possible, so materiality and spatial logic stay consistent from structure to furniture.",
    "faq.q4": "How does the first meeting work?",
    "faq.a4":
      "We start with a conversation about the site, the brief and your expectations, followed by a proposal outlining scope, phases and estimated fees.",
    "form.contact": "Get in touch",
    "form.start-project": "Start a project",
    "form.inquiry-text":
      "Tell us a little about your project. We reply within two business days.",
    "form.name": "Name",
    "form.email": "Email",
    "form.type": "Project type",
    "form.other": "Other",
    "form.message": "Message",
    "form.send": "Send",
    "footer.copyright": "Copyright 2026 NØRDA Studio.",
    "footer.credit": "Created by Rafael Correa",
  },

  "pt-BR": {
    "nav.home": "Início",
    "nav.projects": "Projetos",
    "nav.studio": "Estúdio",
    "nav.faq": "Dúvidas",
    "nav.contact": "Contato",
    "footer.address": "Arquitetura / Interiores",
    "footer.location": "São Paulo — Brasil",
    "hero.tag1": "Arquitetura / Interiores",
    "hero.tag2": "Role",
    "manifesto.quote":
      "Criamos espaços onde a arquitetura se torna uma expressão silenciosa de como as pessoas vivem.",
    "manifesto.text":
      "A NØRDA desenvolve arquitetura e interiores guiados pela materialidade, pela proporção e por uma atenção profunda à experiência do dia a dia.",
    "projects.title": "Projetos selecionados",
    "project.vale.meta": "Arquitetura Residencial — 2026",
    "project.23.meta": "Design de Interiores — 2025",
    "project.horizonte.meta": "Arquitetura Residencial — 2025",
    "services.title": "Serviços",
    "services.approach": "Abordagem",
    "service.architecture.title": "Arquitetura",
    "service.architecture.text":
      "Arquitetura residencial focada em proporção, materialidade e contexto.",
    "service.interior.title": "Design de Interiores",
    "service.interior.text":
      "Ambientes internos projetados em torno de atmosfera, função e detalhe.",
    "service.spatial.title": "Direção Espacial",
    "service.spatial.text":
      "Uma abordagem ampla para identidade visual, objetos e experiência espacial.",
    "faq.title": "Dúvidas",
    "faq.questions": "Perguntas frequentes",
    "faq.q1": "Qual é o prazo habitual de um projeto residencial?",
    "faq.a1":
      "A maioria dos projetos residenciais leva de 8 a 14 meses, desde o conceito inicial até a etapa final da obra, dependendo do escopo e das condições do terreno.",
    "faq.q2": "A NØRDA realiza projetos fora de São Paulo?",
    "faq.a2":
      "Sim. Desenvolvemos projetos selecionados em outras regiões do Brasil e no exterior, com visitas ao local planejadas conforme cada etapa do trabalho.",
    "faq.q3": "A NØRDA pode cuidar da arquitetura e dos interiores?",
    "faq.a3":
      "Sim. Sempre que possível, desenvolvemos a arquitetura e o design de interiores em conjunto, mantendo a coerência dos materiais e dos espaços, da estrutura ao mobiliário.",
    "faq.q4": "Como funciona a primeira reunião?",
    "faq.a4":
      "Começamos com uma conversa sobre o local, as necessidades do projeto e suas expectativas. Depois, apresentamos uma proposta com escopo, etapas e honorários estimados.",
    "form.contact": "Entre em contato",
    "form.start-project": "Comece um projeto",
    "form.inquiry-text":
      "Conte-nos um pouco sobre seu projeto. Respondemos em até dois dias úteis.",
    "form.name": "Nome",
    "form.email": "E-mail",
    "form.type": "Tipo de projeto",
    "form.other": "Outro",
    "form.message": "Mensagem",
    "form.send": "Enviar",
    "footer.copyright": "Copyright 2026 NØRDA Studio.",
    "footer.credit": "Criado por Rafael Correa",
  },

  es: {
    "nav.home": "Inicio",
    "nav.projects": "Proyectos",
    "nav.studio": "Estudio",
    "nav.faq": "Preguntas frecuentes",
    "nav.contact": "Contacto",
    "footer.address": "Arquitectura / Interiores",
    "footer.location": "São Paulo — Brasil",
    "hero.tag1": "Arquitectura / Interiores",
    "hero.tag2": "Desplázate",
    "manifesto.quote":
      "Creamos espacios donde la arquitectura se convierte en una expresión silenciosa de cómo vive la gente.",
    "manifesto.text":
      "NØRDA desarrolla arquitectura e interiores guiados por la materialidad, la proporción y una atención profunda a la experiencia cotidiana.",
    "projects.title": "Proyectos seleccionados",
    "project.vale.meta": "Arquitectura Residencial — 2026",
    "project.23.meta": "Diseño de Interiores — 2025",
    "project.horizonte.meta": "Arquitectura Residencial — 2025",
    "services.title": "Servicios",
    "services.approach": "Enfoque",
    "service.architecture.title": "Arquitectura",
    "service.architecture.text":
      "Arquitectura residencial centrada en la proporción, la materialidad y el contexto.",
    "service.interior.title": "Diseño de Interiores",
    "service.interior.text":
      "Ambientes interiores diseñados en torno a la atmósfera, la función y el detalle.",
    "service.spatial.title": "Dirección Espacial",
    "service.spatial.text":
      "Un enfoque amplio de identidad visual, objetos y experiencia espacial.",
    "faq.title": "Preguntas frecuentes",
    "faq.questions": "Preguntas",
    "faq.q1": "¿Cuánto suele durar un proyecto residencial?",
    "faq.a1":
      "La mayoría de los proyectos residenciales duran entre 8 y 14 meses, desde el concepto inicial hasta la fase final de construcción, según el alcance y las condiciones del terreno.",
    "faq.q2": "¿NØRDA trabaja fuera de São Paulo?",
    "faq.a2":
      "Sí. Realizamos proyectos seleccionados en otras regiones de Brasil y en el extranjero, con visitas al lugar programadas según cada fase del trabajo.",
    "faq.q3":
      "¿NØRDA puede encargarse tanto de la arquitectura como de los interiores?",
    "faq.a3":
      "Sí. Siempre que es posible, desarrollamos la arquitectura y el diseño de interiores de forma conjunta para mantener la coherencia de los materiales y los espacios, desde la estructura hasta el mobiliario.",
    "faq.q4": "¿Cómo funciona la primera reunión?",
    "faq.a4":
      "Comenzamos con una conversación sobre el lugar, las necesidades del proyecto y tus expectativas. Después, presentamos una propuesta con el alcance, las fases y los honorarios estimados.",
    "form.contact": "Ponte en contacto",
    "form.start-project": "Inicia un proyecto",
    "form.inquiry-text":
      "Cuéntanos un poco sobre tu proyecto. Respondemos en un plazo de dos días hábiles.",
    "form.name": "Nombre",
    "form.email": "Correo electrónico",
    "form.type": "Tipo de proyecto",
    "form.other": "Otro",
    "form.message": "Mensaje",
    "form.send": "Enviar",
    "footer.copyright": "Copyright 2026 NØRDA Studio.",
    "footer.credit": "Creado por Rafael Correa",
  },
};

// Elementos que já foram divididos por SplitText (registrados pelo helper `split`)
// precisam ser revertidos e re-divididos quando o texto muda, ou a máscara quebra.
const splitRegistry = [];
const originalSplit = split;
function trackedSplit(target, type) {
  const instance = originalSplit(target, type);
  splitRegistry.push({ target, type, instance });
  return instance;
}

function setLanguage(lang) {
  const dict = i18n[lang] || i18n.en;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  // Reverte e re-divide apenas os elementos afetados, mantendo o estado "revelado"
  splitRegistry.forEach(({ target, type, instance }) => {
    instance.revert();
    const fresh = split(target, type);
    gsap.set(type === "chars" ? fresh.chars : fresh.lines, {
      yPercent: 0,
      opacity: 1,
    });
  });

  document.documentElement.lang = lang;
  localStorage.setItem("norda-lang", lang);

  $$(".lang-current").forEach(
    (el) =>
      (el.textContent = lang === "en" ? "EN" : lang === "es" ? "ES" : "PT"),
  );
  $$(".lang-menu button").forEach((btn) =>
    btn.setAttribute(
      "aria-current",
      btn.dataset.lang === lang ? "true" : "false",
    ),
  );

  ScrollTrigger.refresh(); // alturas de texto mudam entre idiomas
}

function initLangSwitch() {
  const saved = localStorage.getItem("norda-lang");
  if (saved && saved !== "en") setLanguage(saved);

  $$(".lang-switch").forEach((box) => {
    const toggle = $(".lang-toggle", box);
    toggle?.addEventListener("click", () => {
      const isOpen = box.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  });

  $$("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
      $$(".lang-switch").forEach((box) => {
        box.classList.remove("is-open");
        $(".lang-toggle", box)?.setAttribute("aria-expanded", "false");
      });
    });
  });

  document.addEventListener("click", (e) => {
    $$(".lang-switch.is-open").forEach((box) => {
      if (!box.contains(e.target)) {
        box.classList.remove("is-open");
        $(".lang-toggle", box)?.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function init() {
  initLangSwitch();
  /* Estados iniciais (a cortina cobre tudo até a intro terminar) */
  const preChars = trackedSplit(".pre-mark", "chars").chars;
  const heroChars = trackedSplit(".hero-title", "chars").chars;
  const heroMeta = $$(".hero-meta > *");

  gsap.set(preChars, { yPercent: (i) => (i % 2 ? 100 : -100) });
  gsap.set(heroChars, { yPercent: 110 });
  gsap.set(heroMeta, { y: 20, opacity: 0 });
  gsap.set(".hero-media img", { scale: 1.25 });
  gsap.set(".nav", { autoAlpha: 0 });

  /* ---------- Intro ---------- */
  gsap
    .timeline({
      delay: 0.2,
      onComplete: () => {
        $(".preloader").style.display = "none";
        lenis?.start();
        ScrollTrigger.refresh();
      },
    })
    .to(".progress", { scaleX: 1, duration: 1.8, ease: "power3.inOut" })
    .to(preChars, { yPercent: 0, duration: 1, ease: "hop", stagger: 0.05 }, 0.1)
    .set(".progress", { transformOrigin: "right" })
    .to(".progress", { scaleX: 0, duration: 0.6, ease: "power3.in" })
    .to(
      preChars,
      {
        yPercent: (i) => (i % 2 ? -100 : 100),
        duration: 0.9,
        ease: "hop",
        stagger: 0.04,
      },
      "-=0.1",
    )
    .to(
      ".preloader",
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1.4,
        ease: "hop",
      },
      "-=0.5",
    )
    .to(".hero-media img", { scale: 1, duration: 2, ease: "hop" }, "<")
    .to(
      heroChars,
      { yPercent: 0, duration: 1.2, ease: "hop", stagger: 0.06 },
      "-=0.9",
    )
    .to(
      heroMeta,
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.1 },
      "-=0.7",
    )
    .to(".nav", { autoAlpha: 1, duration: 0.8 }, "-=0.6");

  /* ---------- Hero: saída com scroll (Template A, via scrub) ---------- */
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(".hero-media", { yPercent: 8, ease: "none" }, 0)
    .to(".hero-inner", { yPercent: -12, ease: "none" }, 0)
    .to(".hero-overlay", { opacity: 0.75, ease: "none" }, 0);

  /* ---------- Manifesto ---------- */
  const quoteWords = SplitText.create(".manifesto-quote p", {
    type: "words",
    wordsClass: "word",
  }).words;
  gsap.set(quoteWords, { opacity: 0.12 });
  gsap.to(quoteWords, {
    opacity: 1,
    ease: "none",
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".manifesto-quote",
      start: "top 85%",
      end: "bottom 50%",
      scrub: true,
    },
  });

  const manifestoLines = trackedSplit(".manifesto-text", "lines").lines;
  gsap.set(manifestoLines, { yPercent: 110 });
  ScrollTrigger.create({
    trigger: ".manifesto-text",
    start: "top 88%",
    once: true,
    onEnter: () =>
      gsap.to(manifestoLines, {
        yPercent: 0,
        duration: 1.3,
        ease: "power4.out",
        stagger: 0.08,
      }),
  });

  /* ---------- Projects ---------- */
  const mm = gsap.matchMedia();

  $$(".project").forEach((project) => {
    const media = $(".p-media", project);
    const img = $("img", media);
    const info = $$(".p-info > *", project);

    gsap.set(media, { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(info, { y: 24, opacity: 0 });

    gsap
      .timeline({
        scrollTrigger: { trigger: project, start: "top 82%", once: true },
      })
      .to(media, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "hop" })
      .fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "hop" }, 0)
      .to(
        info,
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.08 },
        0.5,
      );

    // Parallax interno sutil (menor no mobile)
    mm.add(
      { wide: "(min-width: 801px)", narrow: "(max-width: 800px)" },
      (ctx) => {
        const amount = ctx.conditions.wide ? 8 : 5;
        gsap.fromTo(
          img,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: media,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      },
    );

    // Touch: o "hover" vira estado ativo quando o projeto ocupa o centro da viewport
    mm.add("(hover: none)", () => {
      ScrollTrigger.create({
        trigger: project,
        start: "top 60%",
        end: "bottom 40%",
        toggleClass: { targets: project, className: "is-active" },
      });
    });
  });

  // Deslocamento sutil do texto do manifesto (só desktop)
  mm.add("(min-width: 1001px)", () => {
    gsap.fromTo(
      ".manifesto-side",
      { yPercent: 14 },
      {
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: ".manifesto",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });

  /* ---------- Section head divider ---------- */
  gsap.set(".section-head", { "--x": 0 });
  const headLine = document.createElement("div");
  headLine.className = "divider";
  $(".section-head").prepend(headLine);
  gsap.set(headLine, { scaleX: 0 });
  ScrollTrigger.create({
    trigger: ".section-head",
    start: "top 90%",
    once: true,
    onEnter: () => gsap.to(headLine, { scaleX: 1, duration: 1.4, ease: "hop" }),
  });

  /* ---------- Services ---------- */
  $$(".service").forEach((service) => {
    const line = $(".divider", service);
    const num = $(".s-num", service);
    const title = trackedSplit($("h3", service), "lines").lines;
    const text = trackedSplit($("p", service), "lines").lines;

    gsap.set(line, { scaleX: 0 });
    gsap.set(num, { opacity: 0 });
    gsap.set([...title, ...text], { yPercent: 110 });

    gsap
      .timeline({
        scrollTrigger: { trigger: service, start: "top 85%", once: true },
      })
      .to(line, { scaleX: 1, duration: 1.4, ease: "hop" })
      .to(num, { opacity: 1, duration: 0.8 }, 0.2)
      .to(
        title,
        { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.08 },
        0.2,
      )
      .to(
        text,
        { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.06 },
        0.35,
      );
  });

  /* ---------- FAQ (accordion) ---------- */
  $$(".faq-item").forEach((item) => {
    const btn = $(".faq-q", item);
    const answer = $(".faq-a", item);

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      $$(".faq-item.is-open").forEach((open) => {
        if (open !== item) closeFaq(open);
      });

      isOpen ? closeFaq(item) : openFaq(item);
    });

    function openFaq(el) {
      el.classList.add("is-open");
      $(".faq-q", el).setAttribute("aria-expanded", "true");
      gsap.to($(".faq-a", el), { height: "auto", duration: 0.6, ease: "hop" });
    }
    function closeFaq(el) {
      el.classList.remove("is-open");
      $(".faq-q", el).setAttribute("aria-expanded", "false");
      gsap.to($(".faq-a", el), { height: 0, duration: 0.5, ease: "hop" });
    }
  });

  /* Reveal simples ao entrar na viewport (FAQ + form) */
  [".faq-head", ".faq-list", ".inquiry-head", ".inquiry-form"].forEach(
    (sel) => {
      const el = $(sel);
      if (!el) return;
      gsap.set(el, { y: 24, opacity: 0 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () =>
          gsap.to(el, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }),
      });
    },
  );

  /* ---------- Form (validação simples, sem backend) ---------- */
  const form = $("#inquiryForm");
  if (form) {
    const status = $(".inquiry-status", form);
    const submitBtn = $(".inquiry-submit", form);

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let valid = true;
      $$(".field", form).forEach((field) => {
        const input = field.querySelector("input, select, textarea");
        const ok = input.checkValidity();
        field.classList.toggle("is-invalid", !ok);
        if (!ok) valid = false;
      });

      if (!valid) {
        status.textContent = "Please check the highlighted fields.";
        status.classList.add("is-error");
        return;
      }

      // Sem backend real: troque por fetch("/api/inquiry", { method: "POST", body: ... })
      submitBtn.disabled = true;
      status.classList.remove("is-error");
      status.textContent = "Sending…";

      setTimeout(() => {
        status.textContent = "Message sent. We'll be in touch shortly.";
        submitBtn.disabled = false;
        form.reset();
        $$(".field", form).forEach((f) => f.classList.remove("is-invalid"));
      }, 900);
    });
  }

  /* ---------- Footer: cortina (inverso da saída da hero, Template A) ---------- */
  const footerChars = split(".footer-mark", "chars").chars;
  gsap.set(footerChars, { yPercent: 110 });
  gsap.set(".footer-inner", { yPercent: -20 });

  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".footer",
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    })
    .to(".footer-inner", { yPercent: 0, ease: "none" }, 0)
    .to(".footer-overlay", { opacity: 0, ease: "none" }, 0);

  ScrollTrigger.create({
    trigger: ".footer",
    start: "top 45%",
    once: true,
    onEnter: () =>
      gsap.to(footerChars, {
        yPercent: 0,
        duration: 1.2,
        ease: "hop",
        stagger: 0.05,
      }),
  });

  /* ---------- Project modal (adaptado do template de galeria editorial) ---------- */
  const projectsData = [
    {
      title: "Casa Vale",
      meta: "Residential Architecture — 2026",
      desc: "A single-story house set into a sloped site, organized around a central courtyard that filters light through the day.",
      img: "images/project-01-norda.jpeg",
    },
    {
      title: "Apartamento 23",
      meta: "Interior Design — 2025",
      desc: "A full interior renovation that opens the living areas toward the view while preserving the building's original proportions.",
      img: "images/project-02-norda.jpeg",
    },
    {
      title: "Casa Horizonte",
      meta: "Residential Architecture — 2025",
      desc: "A long, low volume that follows the horizon line of the terrain, with materials chosen to weather naturally over time.",
      img: "images/project-03-norda.jpeg",
    },
  ];

  const modal = $("#projectModal");
  const modalMedia = $(".p-modal-media img", modal);
  const modalIndex = $(".p-modal-index", modal);
  const modalTitle = $(".p-modal-title", modal);
  const modalMeta = $(".p-modal-meta", modal);
  const modalDesc = $(".p-modal-desc", modal);
  const modalCur = $(".p-modal-cur", modal);

  let activeProject = 0;
  let modalOpen = false;
  let modalAnimating = false;
  let lastTrigger = null;

  function paintProject(i) {
    const p = projectsData[i];
    modalMedia.src = p.img;
    modalMedia.alt = p.title;
    modalIndex.textContent = String(i + 1).padStart(2, "0");
    modalTitle.textContent = p.title;
    modalMeta.textContent = p.meta;
    modalDesc.textContent = p.desc;
    modalCur.textContent = String(i + 1).padStart(2, "0");
  }

  function openModal(index, trigger) {
    activeProject = index;
    lastTrigger = trigger || null;
    modalOpen = true;
    lenis?.stop();
    paintProject(activeProject);

    gsap.set(modal, { visibility: "visible" });
    gsap.set(".p-modal-media, .p-modal-info > *", { opacity: 0 });
    gsap.set(".p-modal-media", { y: 24 });
    gsap.set(".p-modal-info > *", { y: 16 });

    gsap
      .timeline()
      .to(modal, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1,
        ease: "hop",
      })
      .to(
        ".p-modal-media",
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4",
      )
      .to(
        ".p-modal-info > *",
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.06 },
        "-=0.5",
      );

    modal.setAttribute("aria-hidden", "false");
    $(".p-modal-close", modal).focus();
  }

  function closeModal() {
    modalOpen = false;
    lenis?.start();
    modal.setAttribute("aria-hidden", "true");

    gsap.to(modal, {
      clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      duration: 0.9,
      ease: "hop",
      onComplete: () => gsap.set(modal, { visibility: "hidden" }),
    });

    lastTrigger?.focus();
  }

  // Troca entre projetos: crossfade + scale, igual ao goToSlide do template de galeria
  function switchProject(nextIndex) {
    if (modalAnimating || nextIndex === activeProject) return;
    modalAnimating = true;

    gsap
      .timeline({ onComplete: () => (modalAnimating = false) })
      .to([".p-modal-media", ".p-modal-info"], {
        opacity: 0,
        scale: 0.97,
        duration: 0.35,
        ease: "power2.in",
      })
      .call(() => {
        activeProject = nextIndex;
        paintProject(activeProject);
      })
      .fromTo(
        [".p-modal-media", ".p-modal-info"],
        { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
      );
  }

  function nextProject() {
    switchProject((activeProject + 1) % projectsData.length);
  }
  function prevProject() {
    switchProject(
      (activeProject - 1 + projectsData.length) % projectsData.length,
    );
  }

  $$(".p-link").forEach((link, i) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(i, link);
    });
  });

  $(".p-modal-close", modal).addEventListener("click", closeModal);
  $(".p-modal-next", modal).addEventListener("click", nextProject);
  $(".p-modal-prev", modal).addEventListener("click", prevProject);

  window.addEventListener("keydown", (e) => {
    if (!modalOpen) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") nextProject();
    if (e.key === "ArrowLeft") prevProject();
  });

  // Focus trap simples
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const focusables = modal.querySelectorAll("button");
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}
