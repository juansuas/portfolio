const profile = {
  email: "tu-email@dominio.com",
  linkedin: "https://www.linkedin.com/in/juansuas/",
  github: "https://github.com/juansuas",
  website: "https://juansuas.github.io/"
};

const tools = [
  "Power BI",
  "Python",
  "JavaScript",
  "HTML/CSS",
  "SQL",
  "Google Apps Script",
  "R",
  "Moodle",
  "GitHub Pages"
];

const categories = [
  {
    id: "indicadores-publicos",
    title: "Visualización pública de indicadores",
    emoji: "📈",
    description: "Portales y tableros pensados para consulta abierta, comparación y lectura pública de información educativa."
  },
  {
    id: "insumos-investigacion",
    title: "Insumos analíticos a medida",
    emoji: "🔎",
    description: "Productos para equipos de investigación que necesitan integrar fuentes, explorar territorios y producir evidencia."
  },
  {
    id: "apps-datos",
    title: "Aplicaciones de análisis de datos",
    emoji: "🗺️",
    description: "Herramientas web y geoespaciales para analizar relaciones territoriales, escenarios y criterios de planificación."
  },
  {
    id: "gestion",
    title: "Herramientas para la gestión",
    emoji: "🏛️",
    description: "Tableros y calculadoras orientadas al monitoreo, la gestión educativa y la planificación de recursos."
  },
  {
    id: "encuestas",
    title: "Encuestas online",
    emoji: "🧾",
    description: "Diseño, procesamiento y visualización de resultados de encuestas jurisdiccionales e institucionales."
  }
];

// Miniaturas: guardá las capturas en assets/img/projects/ usando los nombres sugeridos en image.
// Si una imagen no existe todavía, la tarjeta muestra automáticamente las iniciales del proyecto.
const projects = [
  {
    title: "SITEAL - Indicadores educativos",
    category: "indicadores-publicos",
    type: "Portal / visualización pública de indicadores",
    description: "Plataforma de consulta y visualización de indicadores educativos comparados para América Latina.",
    technologies: ["Visualización web", "Indicadores", "Datos educativos"],
    url: "https://siteal.iiep.unesco.org/indicadores",
    repository: "",
    image: "assets/img/projects/siteal-indicadores-educativos.png",
    tags: ["Educación", "Indicadores", "América Latina"]
  },
  {
    title: "FLACSO - Oferta de tecnicaturas en CABA",
    category: "indicadores-publicos",
    type: "Tablero Power BI",
    description: "Visualización interactiva de oferta formativa de tecnicaturas en la Ciudad Autónoma de Buenos Aires.",
    technologies: ["Power BI", "Modelado de datos", "Visualización"],
    url: "https://app.powerbi.com/view?r=eyJrIjoiNmRiN2FiZmItOTI0Zi00NTc4LThiNmItZjg1ZTlhZWIzZTFlIiwidCI6ImE1YmEzMDQ2LTNmMzQtNDI0Mi1iZjc4LTk5NDY1ODk2MGI4MCJ9",
    repository: "",
    image: "assets/img/projects/flacso-tecnicaturas-caba.png",
    tags: ["Educación técnica", "CABA", "Oferta formativa"]
  },
  {
    title: "Mapeo de políticas de transformación de la educación secundaria",
    category: "indicadores-publicos",
    type: "Tablero Power BI",
    description: "Mapeo interactivo de políticas vinculadas con la transformación de la educación secundaria.",
    technologies: ["Power BI", "Datos comparados", "Mapeo"],
    url: "https://app.powerbi.com/view?r=eyJrIjoiYWQ5NzcyNzctNmQxZS00ZmE3LTkzMmMtZTYxZDE2NzU2ZTY5IiwidCI6ImE1YmEzMDQ2LTNmMzQtNDI0Mi1iZjc4LTk5NDY1ODk2MGI4MCJ9",
    repository: "",
    image: "assets/img/projects/mapeo-politicas-secundaria.png",
    tags: ["Políticas públicas", "Secundaria", "Transformación educativa"]
  },
  {
    title: "Población indígena en la provincia de Buenos Aires - Censo 2022",
    category: "insumos-investigacion",
    type: "Tablero Power BI",
    description: "Visualización y análisis territorial de población indígena en la provincia de Buenos Aires a partir de datos del Censo 2022.",
    technologies: ["Power BI", "Censo 2022", "Análisis territorial"],
    url: "https://app.powerbi.com/view?r=eyJrIjoiYTYyM2E0ZTQtMjA0OS00MTU4LWJhMWEtNDI0MzFmMjQ2NTY0IiwidCI6ImE1YmEzMDQ2LTNmMzQtNDI0Mi1iZjc4LTk5NDY1ODk2MGI4MCJ9",
    repository: "",
    image: "assets/img/projects/poblacion-indigena-pba-censo-2022.png",
    tags: ["Censo", "Territorio", "PBA"]
  },
  {
    title: "Información censal y educativa - Selección de distritos",
    category: "insumos-investigacion",
    type: "Tablero Power BI",
    description: "Integración y visualización de información censal y educativa orientada al análisis territorial de distritos. Proyecto PICTO REDES - Nodo UNICEN.",
    technologies: ["Power BI", "Integración de fuentes", "Indicadores"],
    url: "https://app.powerbi.com/view?r=eyJrIjoiYzczMThmZTQtN2ZhZi00NWZlLTlhYjMtOWUwODQ1YWNkMmY3IiwidCI6ImE1YmEzMDQ2LTNmMzQtNDI0Mi1iZjc4LTk5NDY1ODk2MGI4MCJ9",
    repository: "",
    image: "assets/img/projects/informacion-censal-educativa-distritos.png",
    tags: ["Censo", "Educación", "Distritos"]
  },
  {
    title: "ESI en Aprender",
    category: "insumos-investigacion",
    type: "Tablero Power BI",
    description: "Análisis exploratorio de información vinculada con ESI a partir de datos de Aprender.",
    technologies: ["Power BI", "Aprender", "Análisis exploratorio"],
    url: "https://app.powerbi.com/view?r=eyJrIjoiZGRiMjc2NmItYjMxNC00MTVkLThiOGUtZDk5MDEwYTc0ZGQyIiwidCI6ImE1YmEzMDQ2LTNmMzQtNDI0Mi1iZjc4LTk5NDY1ODk2MGI4MCJ9",
    repository: "",
    image: "assets/img/projects/esi-en-aprender.png",
    tags: ["ESI", "Evaluación", "Aprender"]
  },
  {
    title: "Encuesta Nacional de Uso del Tiempo",
    category: "insumos-investigacion",
    type: "Tablero Power BI",
    description: "Visualización y análisis de datos de uso del tiempo.",
    technologies: ["Power BI", "Encuestas", "Visualización"],
    url: "https://app.powerbi.com/view?r=eyJrIjoiZmRiZTQ1MzUtYTJiYy00MGJjLThiODUtMGEzYjlhZDc0M2NmIiwidCI6ImE1YmEzMDQ2LTNmMzQtNDI0Mi1iZjc4LTk5NDY1ODk2MGI4MCJ9",
    repository: "",
    image: "assets/img/projects/encuesta-nacional-uso-tiempo.png",
    tags: ["Encuestas", "Uso del tiempo", "Indicadores sociales"]
  },
  {
    title: "Pequeñas apps para grandes usos - Voronoi/Thiessen",
    category: "apps-datos",
    type: "Aplicación web geoespacial",
    description: "Herramienta online para generación y análisis de polígonos de Voronoi.",
    technologies: ["JavaScript", "Geoanálisis", "Web mapping"],
    url: "https://geoserver.fch.unicen.edu.ar/app/",
    repository: "",
    image: "assets/img/projects/voronoi-thiessen.png",
    tags: ["Geoespacial", "Voronoi", "Territorio"]
  },
  {
    title: "Regionalizaciones educativas PBA",
    category: "apps-datos",
    type: "Aplicación web geoespacial",
    description: "Aplicación para explorar criterios de regionalización educativa en la provincia de Buenos Aires.",
    technologies: ["JavaScript", "Mapas", "Datos territoriales"],
    url: "https://geoserver.fch.unicen.edu.ar/app/00_SHARE/99_REGPBA/",
    repository: "",
    image: "assets/img/projects/regionalizaciones-educativas-pba.png",
    tags: ["PBA", "Regionalización", "Educación"]
  },
  {
    title: "SANTI - Sistema de Análisis Territorial Inteligente",
    category: "apps-datos",
    type: "Aplicación web geoespacial",
    description: "Herramienta para analizar dinámicas comerciales y su relación con procesos de planificación territorial.",
    technologies: ["JavaScript", "Análisis territorial", "Mapas"],
    url: "https://geoserver.fch.unicen.edu.ar/app/01/",
    repository: "",
    image: "assets/img/projects/santi-analisis-territorial.png",
    tags: ["Territorio", "Comercio", "Planificación"]
  },
  {
    title: "Plataforma de Datos para la Gestión Educativa - Provincia de Buenos Aires",
    category: "gestion",
    type: "Tablero Power BI",
    description: "Plataforma de visualización de información para apoyar procesos de gestión educativa.",
    technologies: ["Power BI", "Gestión educativa", "Monitoreo"],
    url: "https://app.powerbi.com/view?r=eyJrIjoiN2Y4N2YzNDktYTVkZS00OGFmLWJkNTQtYWU3ODY1NmI4ZWZhIiwidCI6ImE1YmEzMDQ2LTNmMzQtNDI0Mi1iZjc4LTk5NDY1ODk2MGI4MCJ9",
    repository: "",
    image: "assets/img/projects/plataforma-datos-gestion-educativa-pba.png",
    tags: ["Gestión", "PBA", "Monitoreo"]
  },
  {
    title: "Calculadora de Costos",
    category: "gestion",
    type: "Aplicación web / calculadora",
    description: "Herramienta para estimar costos asociados a programas de formación docente continua.",
    technologies: ["JavaScript", "HTML/CSS", "GitHub Pages"],
    url: "https://juansuas.github.io/IDRC/",
    repository: "",
    image: "assets/img/projects/calculadora-costos-formacion-docente.png",
    tags: ["Formación docente", "Costos", "Herramienta web"]
  },
  {
    title: "ETP CHUBUT",
    category: "encuestas",
    type: "Tablero Looker Studio / encuesta online",
    description: "Visualización de resultados de encuesta vinculada con educación técnico-profesional.",
    technologies: ["Looker Studio", "Encuestas online", "Visualización"],
    url: "https://datastudio.google.com/s/v8XJupFJljQ",
    repository: "",
    image: "assets/img/projects/etp-chubut.png",
    tags: ["ETP", "Chubut", "Encuestas"]
  },
  {
    title: "Misiones - Resultados de encuesta jurisdiccional",
    category: "encuestas",
    type: "Tablero Looker Studio / encuesta online",
    description: "Visualización de resultados de encuesta jurisdiccional.",
    technologies: ["Looker Studio", "Encuestas online", "Visualización"],
    url: "https://datastudio.google.com/s/kZmuFGvVtIU",
    repository: "",
    image: "assets/img/projects/misiones-encuesta-jurisdiccional.png",
    tags: ["Misiones", "Encuestas", "Gestión"]
  }
];

const categoryCards = document.querySelector("#categoryCards");
const projectSections = document.querySelector("#projectSections");
const toolList = document.querySelector("#toolList");
const contactLinks = document.querySelector("#contactLinks");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getInitials(title) {
  return title
    .split(/\s+/)
    .filter((word) => word.length > 2)
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function getProjectsByCategory(categoryId) {
  return projects.filter((project) => project.category === categoryId);
}

function renderCategoryCards() {
  categoryCards.innerHTML = categories.map((category) => {
    const count = getProjectsByCategory(category.id).length;
    return `
      <a class="category-card reveal" href="#${category.id}">
        <span class="category-emoji" aria-hidden="true">${category.emoji}</span>
        <strong>${category.title}</strong>
        <span>${category.description}</span>
        <em>${count} proyecto${count === 1 ? "" : "s"}</em>
      </a>
    `;
  }).join("");
}

function renderProjectCard(project) {
  const initials = getInitials(project.title);
  const media = `
    <div class="project-media" aria-hidden="${project.image ? "false" : "true"}">
      <span>${initials}</span>
      ${project.image ? `<img src="${project.image}" alt="Miniatura de ${project.title}" onerror="this.remove();">` : ""}
    </div>
  `;

  const repositoryLink = project.repository
    ? `<a href="${project.repository}" target="_blank" rel="noopener">Repositorio</a>`
    : "";

  return `
    <article class="project-card reveal" id="project-${slugify(project.title)}">
      ${media}
      <div class="project-body">
        <span class="project-type">${project.type}</span>
        <h3>${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <ul class="tech-list" aria-label="Tecnologías">
          ${project.technologies.map((tech) => `<li>${tech}</li>`).join("")}
        </ul>
        <ul class="tag-list" aria-label="Etiquetas">
          ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
        </ul>
        <div class="project-links">
          <a href="${project.url}" target="_blank" rel="noopener">Abrir proyecto</a>
          ${repositoryLink}
        </div>
      </div>
    </article>
  `;
}

function renderProjectSections() {
  projectSections.innerHTML = categories.map((category) => {
    const categoryProjects = getProjectsByCategory(category.id);
    return `
      <section class="project-category reveal" id="${category.id}">
        <div class="category-heading">
          <div>
            <p class="eyebrow">${category.emoji} ${categoryProjects.length} proyecto${categoryProjects.length === 1 ? "" : "s"}</p>
            <h3>${category.title}</h3>
          </div>
          <p>${category.description}</p>
        </div>
        <div class="projects-grid">
          ${categoryProjects.map(renderProjectCard).join("")}
        </div>
      </section>
    `;
  }).join("");
}

function renderTools() {
  toolList.innerHTML = tools.map((tool) => `<span class="tool-pill">${tool}</span>`).join("");
}

function renderContact() {
  const links = [
    ["Email", `mailto:${profile.email}`, profile.email],
    ["LinkedIn", profile.linkedin, "linkedin.com/in/juansuas"],
    ["GitHub", profile.github, "github.com/juansuas"],
    ["Web", profile.website, "Sitio personal"]
  ];

  contactLinks.innerHTML = links.map(([label, href, text]) => `
    <div class="contact-link">
      <span>${label}</span>
      <a href="${href}" target="_blank" rel="noopener">${text}</a>
    </div>
  `).join("");
}

function observeReveal() {
  const items = document.querySelectorAll(".reveal:not(.visible)");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach((item) => observer.observe(item));
}

function setupNavigation() {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

function init() {
  document.querySelector("#currentYear").textContent = new Date().getFullYear();
  setupNavigation();
  renderCategoryCards();
  renderProjectSections();
  renderTools();
  renderContact();
  observeReveal();
}

init();
