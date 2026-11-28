const projects = [
  { name: "Truck-Routing-Based-On-Weather", label: "WeatherRoute", category: "web", language: "React + Django", year: "2026", description: "Weather-aware truck routing that compares alternatives using checkpoint forecasts, arrival times, and load-specific risk.", demo: "https://truck-routing-based-on-weather.pages.dev/", video: "https://www.loom.com/share/e4e6a73653ae498cadd6d937e7eee877", source: true },
  { name: "hbl-free-rag", label: "HBL Data Pulse", category: "ai", language: "Python", year: "2026", description: "Local-first RAG and operations dashboard with official-source ingestion, structured fund data, grounded retrieval, and safety-constrained answers." },
  { name: "Aurora", category: "audio", language: "C++", year: "2026", description: "Broadcast processing chain with AGC, multiband dynamics, stereo management, peak shaping, and limiting." },
  { name: "Resamplr", label: "PadFlow", category: "audio", language: "C++", year: "2026", description: "Desktop sampler with waveform editing, recording, chopping, deterministic playback, and project persistence." },
  { name: "DJM--900NXS2-EMULATOR-PLUGIN", label: "QuadBeat FX", category: "audio", language: "C++", year: "2026", description: "Original four-channel mixer and Beat FX application with tempo analysis, routing, MIDI, and fifteen effects." },
  { name: "Auto_Gain_Project", label: "WapDem Saturation", category: "audio", language: "C++", year: "2026", description: "JUCE saturation plugin with four analog-inspired models, oversampling, tone, width, and automatic gain." },
  { name: "Tremolo", category: "audio", language: "CMake", year: "2026", description: "A focused VST tremolo effect and cross-platform audio plugin project." },
  { name: "VST_Harmonica", label: "Harmonica", category: "audio", language: "C++", year: "2026", description: "A JUCE-based virtual instrument exploring expressive harmonica synthesis and plugin workflows." },
  { name: "3-Voices", label: "Three Voice Unison", category: "audio", language: "C++", year: "2026", description: "Three independent modulation voices with per-voice timing, distortion, stereo width, and dry/wet control." },
  { name: "GSheet_Payment_Gateway", label: "GSheet Payment Gateway", category: "web", language: "TypeScript", year: "2026", description: "A TypeScript payment gateway interface with a deployed web experience.", demo: "https://g-sheet-payment-gateway.vercel.app" },
  { name: "Raveland", label: "RaveLand", category: "audio", language: "C++", year: "2026", description: "Cross-platform JUCE instrument with VST3, AU, standalone builds, installers, and signing-ready delivery." },
  { name: "Rocket-Plugin", label: "Rocket Plugin", category: "audio", language: "C++", year: "2026", description: "A native audio plugin project built around real-time processing and cross-platform release workflows." },
  { name: "StarLight", category: "audio", language: "C++", year: "2026", description: "A C++ audio plugin exploring custom DSP, responsive interface work, and host integration." },
  { name: "VST_2_VizBeats", label: "VizBeats VST", category: "audio", language: "C++", year: "2026", description: "A JUCE implementation focused on audio-reactive visual feedback and plugin architecture." },
  { name: "GabberMasterClone", label: "Gabber Master", category: "audio", language: "C++", year: "2026", description: "A mastering-oriented audio effect study built with C++ and JUCE." },
  { name: "The_Instrument_2", label: "The Instrument II", category: "audio", language: "C++", year: "2025", description: "A virtual instrument plugin developed in the JUCE framework." },
  { name: "Soul-Bass", label: "Soul Bass", category: "audio", language: "C++", year: "2025", description: "A bass-focused VST instrument built in C++ for real-time music production." },
  { name: "DynamicSharper", label: "Dynamic Sharper", category: "audio", language: "C++", year: "2025", description: "A dynamics and transient-shaping audio plugin experiment." },
  { name: "Sentiment-Analysis-Backend", label: "Sentiment Analysis API", category: "ai", language: "Python", year: "2024", description: "A Python backend that exposes sentiment-analysis capabilities through a service API." },
  { name: "FastAPISQL", label: "FastAPI SQL", category: "web", language: "Python", year: "2024", description: "CRUD APIs for safely populating relational SQL tables from structured payloads and CSV data." },
  { name: "XRAIL", category: "ai", language: "Jupyter", year: "2023", description: "Deep-learning research for generating clinical-style reports from lung X-ray imagery." },
  { name: "Machine-Learning", label: "Machine Learning Lab", category: "ai", language: "Jupyter", year: "2023", description: "Practical notebooks covering data analysis and model development with pandas, NumPy, and scikit-learn." },
  { name: "Search-Engine-Python", label: "Python Search Engine", category: "web", language: "Python", year: "2023", description: "An information-retrieval and search-engine implementation project in Python." },
  { name: "Todo", label: "Next.js Todo", category: "web", language: "Next.js", year: "2023", description: "A compact task-management application built with Next.js." },
  { name: "Jobify", category: "web", language: "JavaScript", year: "2023", description: "A JavaScript job workflow application focused on practical full-stack patterns." },
  { name: "DogVision", label: "Dog Vision", category: "ai", language: "Jupyter", year: "2023", description: "A computer-vision notebook project for image classification and model experimentation." },
  { name: "DSA_PROJECT", label: "Data Structures Project", category: "games", language: "Python", year: "2022", description: "A substantial Python project applying core data structures and algorithms." },
  { name: "TankTrouble", label: "Tank Trouble", category: "games", language: "JavaScript", year: "2022", description: "A browser game inspired by arcade tank battles, built with HTML, CSS, and JavaScript." },
  { name: "HangMan", label: "Two-player Hangman", category: "games", language: "C++ / SFML", year: "2022", description: "A two-player graphical Hangman game implemented in C++ with SFML." },
  { name: "Shape-Crush", label: "Shape Crush", category: "games", language: "Java", year: "2022", description: "A Java puzzle game with original match-and-crush gameplay logic." },
  { name: "Logic-Run", label: "Logic Run", category: "games", language: "Java", year: "2022", description: "An educational Java game that teaches object-oriented programming through timed logic challenges." },
  { name: "Convex-Hull", label: "Convex Hull Algorithms", category: "games", language: "Java", year: "2022", description: "Implementations and comparison of three classic convex-hull algorithms." },
  { name: "Xombie-Rush", label: "Xombie Rush", category: "games", language: "Assembly", year: "2022", description: "A DOSBox evasion game written in x86 assembly language." }
];

const categoryLabels = { audio: "Audio", web: "Web & APIs", ai: "AI & Data", games: "Games & CS" };
const grid = document.querySelector("#project-grid");
const count = document.querySelector("#project-count");

function projectUrl(project) {
  return `https://github.com/aliammar-byte/${project.name}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]);
}

function renderProjects(filter = "all") {
  const visible = filter === "all" ? projects : projects.filter(project => project.category === filter);
  grid.innerHTML = visible.map(project => {
    const label = project.label || project.name.replaceAll("_", " ");
    const primaryUrl = project.demo || projectUrl(project);
    const extraLinks = project.demo && project.source
      ? `<div class="project-card-links"><a href="${project.demo}" target="_blank" rel="noreferrer">Live demo</a>${project.video ? `<a href="${project.video}" target="_blank" rel="noreferrer">Video</a>` : ""}<a href="${projectUrl(project)}" target="_blank" rel="noreferrer">Source</a></div>`
      : "";

    return `
      <article class="project-card">
        <div class="project-card-top"><span class="project-icon">${escapeHtml(label.slice(0, 2).toUpperCase())}</span><span>${categoryLabels[project.category]}</span></div>
        <h3><a href="${primaryUrl}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a></h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="project-card-bottom"><strong>${escapeHtml(project.language)}</strong><span>${escapeHtml(project.year)}</span></div>
        ${extraLinks}
      </article>`;
  }).join("");

  const label = filter === "all" ? "public repositories" : `${categoryLabels[filter].toLowerCase()} projects`;
  count.textContent = `Showing ${visible.length} ${label}`;
}

renderProjects();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

document.querySelectorAll("[data-accordion] .accordion-item button").forEach(button => {
  button.addEventListener("click", () => {
    const accordion = button.closest("[data-accordion]");
    accordion.querySelectorAll(".accordion-item").forEach(item => {
      const itemButton = item.querySelector("button");
      const panel = item.querySelector(".accordion-panel");
      const active = itemButton === button;
      item.classList.toggle("active", active);
      itemButton.setAttribute("aria-expanded", String(active));
      panel.hidden = !active;
    });
  });
});

const experienceToggle = document.querySelector('[aria-controls="experience-details"]');
experienceToggle?.addEventListener("click", () => {
  const details = document.querySelector("#experience-details");
  const expanded = experienceToggle.getAttribute("aria-expanded") === "true";
  experienceToggle.setAttribute("aria-expanded", String(!expanded));
  experienceToggle.textContent = expanded ? "⌄" : "⌃";
  details.hidden = expanded;
});

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    const rail = button.closest(".shell").querySelector("[data-rail]");
    const amount = Math.min(540, rail.clientWidth * 0.88);
    rail.scrollBy({ left: button.dataset.scroll === "left" ? -amount : amount, behavior: "smooth" });
  });
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!open));
  navLinks.classList.toggle("open", !open);
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}));

const observer = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08, rootMargin: "0px 0px -35px" })
  : null;

document.querySelectorAll(".reveal").forEach(element => {
  if (observer) observer.observe(element);
  else element.classList.add("visible");
});

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
