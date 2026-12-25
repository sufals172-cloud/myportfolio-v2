/* =========================================================
   SUFAL SAHA — PORTFOLIO v2.0 INTERACTIONS
   Backend-Ready: Configure endpoints below after Feb 2027
========================================================= */

const CONFIG = {
    dataEndpoint: "data.json",
    // Set these after building your Node/Express backend (March 2027+)
    contactEndpoint: "", // e.g. "https://your-api.com/api/contact"
    aiEndpoint: ""       // e.g. "https://your-api.com/api/chat"
};

// Inline fallback so opening index.html directly via file:// still works cleanly
const FALLBACK_DATA = {
    profile: {
        name: "Sufal Saha",
        email: "sufals172@gmail.com",
        location: "Kolkata, West Bengal, India",
        timezone: "Asia/Kolkata",
        github: "https://github.com/sufals172-cloud",
        linkedin: "https://www.linkedin.com/in/sufal-saha-45a661327/",
        roles: [
            "Aspiring MERN Stack Developer",
            "React + Vite Learner",
            "C++ & Java Programmer",
            "Future Full-Stack Engineer"
        ]
    },
    roadmap: [
        {
            phase: "Now — Feb 2027",
            title: "Modern Frontend",
            detail: "Building reusable UIs, hooks, state management, and responsive layouts with React + Vite.",
            state: "active"
        },
        {
            phase: "Mar 2027+",
            title: "Backend & Databases",
            detail: "Diving deep into Node.js, Express.js REST APIs, MongoDB, SQL, auth, and deployment.",
            state: "upcoming"
        },
        {
            phase: "2027 – 2028",
            title: "Full-Stack + AI Integration",
            detail: "Connecting this portfolio's Contact Form & AI Copilot to my own live backend API.",
            state: "planned"
        }
    ],
    education: [
        {
            period: "2024 – 2028",
            degree: "Bachelor's Degree in Computer Science",
            institution: "Swami Vivekananda University",
            status: "Currently Pursuing",
            highlights: [
                "Core focus on Data Structures, C++, Java, DBMS/SQL, and Web Development",
                "Hands-on self-study across modern JavaScript, React + Vite, and the MERN ecosystem"
            ]
        },
        {
            period: "Completed in 2024",
            degree: "Higher Secondary (H.S.)",
            institution: "Kalyangarh Vidyamandir (H.S.)",
            status: "Completed",
            highlights: [
                "Built analytical foundation before transitioning into Computer Science"
            ]
        }
    ],
    skills: [
        { name: "JavaScript", category: "Languages", level: "Core", note: "ES6+, async/await, Fetch API, DOM manipulation, and interactive UI logic." },
        { name: "C++", category: "Languages", level: "Core", note: "Strong programming fundamentals, problem solving, and OOP concepts." },
        { name: "Java", category: "Languages", level: "Core", note: "Object-oriented programming and computer science coursework." },
        { name: "SQL", category: "Languages", level: "Familiar", note: "Relational queries, schema basics, and database fundamentals." },
        { name: "React.js", category: "Frontend", level: "Learning Now", note: "Currently building component-driven interfaces and mastering hooks." },
        { name: "Vite", category: "Frontend", level: "Learning Now", note: "Fast modern dev server and bundling workflow for React apps." },
        { name: "HTML & CSS", category: "Frontend", level: "Core", note: "Semantic markup, responsive CSS Grid/Flexbox, animations, and accessibility." },
        { name: "Next.js", category: "Frontend", level: "Exploring", note: "Part of my full-stack React learning roadmap." },
        { name: "Node.js", category: "Backend", level: "Next (Mar 2027)", note: "Scheduled right after February 2027 to power REST APIs and this portfolio." },
        { name: "Express.js", category: "Backend", level: "Next (Mar 2027)", note: "Routing, middleware, validation, and backend API architecture." },
        { name: "MongoDB", category: "Backend", level: "Next (Mar 2027)", note: "NoSQL document modeling and persistence for full-stack MERN projects." },
        { name: "Git & GitHub", category: "Tools", level: "Core", note: "Version control, branching workflows, and GitHub Pages deployment." }
    ],
    projects: [
        {
            id: "weather-app",
            number: "01",
            title: "Weather App",
            status: "Live",
            summary: "Responsive real-time weather dashboard that fetches current conditions, temperature, and key atmospheric details for any searched city using WeatherAPI.",
            problem: "Users need a fast, clutter-free way to check current weather for any city across desktop and mobile without heavy apps.",
            architecture: "Vanilla HTML, CSS, and modular JavaScript consuming WeatherAPI asynchronously via Fetch API with responsive layouts and error handling.",
            outcome: "Deployed live on GitHub Pages with clean mobile responsiveness and instant city lookup.",
            tags: ["HTML & CSS", "JavaScript", "WeatherAPI", "Responsive UI"],
            liveUrl: "https://sufals172-cloud.github.io/Weather-App/",
            githubUrl: "https://github.com/sufals172-cloud/Weather-App",
            featured: true
        },
        {
            id: "react-vite-project",
            number: "02",
            title: "React + Vite Showcase",
            status: "In Progress",
            summary: "Currently building modular UI components, dynamic state flows, and API-driven views as part of my React + Vite frontend sprint (through February 2027).",
            problem: "Transitioning from vanilla DOM scripting to scalable, component-based architecture with instant HMR and clean state management.",
            architecture: "React.js + Vite with reusable components, hooks, and responsive design tokens.",
            outcome: "Shipping soon on GitHub — this slot is ready to swap with a single entry in data.json.",
            tags: ["React.js", "Vite", "JavaScript", "HTML & CSS"],
            liveUrl: "",
            githubUrl: "https://github.com/sufals172-cloud",
            featured: false
        },
        {
            id: "portfolio-backend-api",
            number: "03",
            title: "Portfolio Backend & AI API",
            status: "Planned · Mar 2027",
            summary: "Planned Node.js + Express + MongoDB backend that will plug directly into this portfolio to persist contact messages and upgrade the AI assistant to a live LLM endpoint.",
            problem: "Static portfolios can't store contact submissions securely or run server-side LLM calls without exposing API keys.",
            architecture: "REST API with Express.js, MongoDB storage, rate limiting, CORS protection, and a serverless/API-backed AI copilot route.",
            outcome: "Frontend hooks are already wired in script.js — ready to connect once backend development begins after February 2027.",
            tags: ["Node.js", "Express.js", "MongoDB", "JavaScript"],
            liveUrl: "",
            githubUrl: "https://github.com/sufals172-cloud/myportfolio",
            featured: false
        }
    ]
};

document.addEventListener("DOMContentLoaded", async () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const data = await loadPortfolioData();

    initYear();
    initTheme();
    initMobileMenu();
    initScrollEffects();
    initSpotlightCards();
    initLiveClock(data.profile.timezone || "Asia/Kolkata");
    initTypingEffect(data.profile.roles || FALLBACK_DATA.profile.roles, prefersReducedMotion);

    renderRoadmap(data.roadmap);
    renderEducation(data.education);
    renderProjects(data.projects);
    initSkills(data.skills, data.projects);
    initCopyEmail(data.profile.email);
    initContactForm(data.profile.email);

    const caseModal = initProjectModal(data.projects);
    const aiAssistant = initAiAssistant(data);
    initCommandPalette(data, aiAssistant, caseModal);
    initRevealObserver(prefersReducedMotion);
});

/* =========================================================
   DATA LOADER
========================================================= */

async function loadPortfolioData() {
    try {
        const res = await fetch(CONFIG.dataEndpoint, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to load data.json");
        return await res.json();
    } catch {
        return FALLBACK_DATA;
    }
}

/* =========================================================
   HELPERS & TOASTS
========================================================= */

function escapeHtml(value = "") {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function statusChipClass(status = "") {
    const lower = status.toLowerCase();
    if (lower.includes("live") || lower.includes("pursuing")) return "chip chip--live";
    if (lower.includes("progress")) return "chip chip--warn";
    if (lower.includes("planned")) return "chip chip--ai";
    return "chip";
}

function showToast(message, type = "info") {
    const region = document.getElementById("toastRegion");
    if (!region) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type === "success" ? "toast--success" : ""}`;
    const icon = type === "success" ? "fa-circle-check" : "fa-circle-info";
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHtml(message)}</span>`;
    region.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-6px)";
        toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
        setTimeout(() => toast.remove(), 220);
    }, 2800);
}

function initYear() {
    const el = document.getElementById("currentYear");
    if (el) el.textContent = new Date().getFullYear();
}

/* =========================================================
   THEME TOGGLE
========================================================= */

function initTheme() {
    const root = document.documentElement;
    const toggle = document.getElementById("themeToggle");
    const icon = document.getElementById("themeIcon");
    const saved = localStorage.getItem("sufal-theme");

    const applyTheme = (theme) => {
        root.setAttribute("data-theme", theme);
        if (icon) {
            icon.className = theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
        }
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", theme === "light" ? "#f8fafc" : "#07090e");
    };

    const initial = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    applyTheme(initial);

    if (toggle) {
        toggle.addEventListener("click", () => {
            const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(next);
            localStorage.setItem("sufal-theme", next);
            showToast(`Switched to ${next} mode`);
        });
    }
}

/* =========================================================
   MOBILE MENU & SCROLL EFFECTS
========================================================= */

function initMobileMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (!menuToggle || !navLinks) return;

    const closeMenu = () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });
}

function initScrollEffects() {
    const progress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    const onScroll = () => {
        const scrollTop = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

        if (progress) {
            progress.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
        }

        if (backToTop) {
            backToTop.hidden = scrollTop < 380;
        }

        // Scroll-spy active section (force last section when at bottom of page)
        const atBottom = window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40;
        let currentId = sections[0]?.id || "about";
        if (atBottom && sections.length) {
            currentId = sections[sections.length - 1].id;
        } else {
            for (const sec of sections) {
                if (scrollTop >= sec.offsetTop - 160) {
                    currentId = sec.id;
                }
            }
        }
        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
}

/* =========================================================
   SPOTLIGHT HOVER & REVEAL ANIMATIONS
========================================================= */

function initSpotlightCards() {
    document.addEventListener("pointermove", (event) => {
        const card = event.target.closest(".spotlight-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }, { passive: true });
}

function initRevealObserver(prefersReducedMotion) {
    const items = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        items.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
}

/* =========================================================
   LIVE CLOCK & TYPING EFFECT
========================================================= */

function initLiveClock(timeZone) {
    const timeEl = document.getElementById("liveClock");
    const dateEl = document.getElementById("liveDate");
    if (!timeEl || !dateEl) return;

    const update = () => {
        const now = new Date();
        try {
            timeEl.textContent = new Intl.DateTimeFormat("en-IN", {
                timeZone,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true
            }).format(now);
            dateEl.textContent = `${new Intl.DateTimeFormat("en-IN", {
                timeZone,
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric"
            }).format(now)} · Kolkata`;
        } catch {
            timeEl.textContent = now.toLocaleTimeString();
        }
    };

    update();
    setInterval(update, 1000);
}

function initTypingEffect(roles, prefersReducedMotion) {
    const el = document.getElementById("typing");
    if (!el || !roles.length) return;

    if (prefersReducedMotion) {
        el.textContent = roles[0];
        return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    const tick = () => {
        const current = roles[roleIndex];
        charIndex += deleting ? -1 : 1;
        el.textContent = current.slice(0, charIndex);

        let delay = deleting ? 42 : 85;
        if (!deleting && charIndex === current.length) {
            deleting = true;
            delay = 1800;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 360;
        }

        setTimeout(tick, delay);
    };

    setTimeout(tick, 1800);
}

/* =========================================================
   RENDER: ROADMAP, EDUCATION & PROJECTS
========================================================= */

function renderRoadmap(roadmap = []) {
    const container = document.getElementById("roadmapList");
    if (!container) return;

    container.innerHTML = roadmap.map((item) => `
        <div class="roadmap-step ${item.state === "active" ? "active" : ""}">
            <span class="roadmap-phase">${escapeHtml(item.phase)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.detail)}</p>
        </div>
    `).join("");
}

function renderEducation(education = []) {
    const container = document.getElementById("educationTimeline");
    if (!container) return;

    container.innerHTML = education.map((edu) => `
        <article class="timeline-item reveal">
            <span class="timeline-dot" aria-hidden="true"></span>
            <div class="timeline-card spotlight-card">
                <div class="timeline-meta">
                    <span class="timeline-period">${escapeHtml(edu.period)}</span>
                    <span class="${statusChipClass(edu.status)}">${escapeHtml(edu.status)}</span>
                </div>
                <h3>${escapeHtml(edu.degree)}</h3>
                <p class="timeline-inst">${escapeHtml(edu.institution)}</p>
                <ul class="timeline-points">
                    ${(edu.highlights || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
                </ul>
            </div>
        </article>
    `).join("");
}

function renderProjects(projects = []) {
    const container = document.getElementById("projectsGrid");
    if (!container) return;

    container.innerHTML = projects.map((project) => {
        const featuredClass = project.featured ? "project-card--featured" : "";
        const tags = (project.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

        return `
            <article class="project-card spotlight-card ${featuredClass} reveal" data-project-id="${escapeHtml(project.id)}" data-tags="${escapeHtml((project.tags || []).join("|").toLowerCase())}">
                <div class="project-meta">
                    <span class="project-num">${escapeHtml(project.number)} // PROJECT</span>
                    <span class="${statusChipClass(project.status)}">${escapeHtml(project.status)}</span>
                </div>
                <h3>${escapeHtml(project.title)}</h3>
                <p>${escapeHtml(project.summary)}</p>
                <div class="tag-row">${tags}</div>
                <div class="project-actions">
                    ${project.liveUrl ? `
                        <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                            <span>Live Demo</span>
                            <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i>
                        </a>
                    ` : ""}
                    <button type="button" class="btn btn-secondary btn-sm" data-open-case="${escapeHtml(project.id)}">
                        <i class="fa-regular fa-file-lines"></i>
                        <span>Case Study</span>
                    </button>
                    ${project.githubUrl ? `
                        <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                            <i class="fa-brands fa-github"></i>
                            <span>Source</span>
                        </a>
                    ` : ""}
                </div>
            </article>
        `;
    }).join("");
}

/* =========================================================
   INTERACTIVE SKILLS (REPLACES alert())
========================================================= */

function initSkills(skills = [], projects = []) {
    const grid = document.getElementById("skillsGrid");
    const filterBar = document.getElementById("skillFilters");
    const inspector = document.getElementById("skillInspector");
    const inspectorName = document.getElementById("inspectorName");
    const inspectorLevel = document.getElementById("inspectorLevel");
    const inspectorNote = document.getElementById("inspectorNote");
    const inspectorClose = document.getElementById("inspectorClose");

    if (!grid || !filterBar) return;

    let activeCategory = "All";
    let selectedSkill = null;

    const clearProjectHighlight = () => {
        document.querySelectorAll(".project-card").forEach((card) => {
            card.classList.remove("is-highlighted", "is-dimmed");
        });
    };

    const highlightProjectsFor = (skillName) => {
        const needle = skillName.toLowerCase().replace(".js", "").trim();
        const cards = Array.from(document.querySelectorAll(".project-card"));
        let matchCount = 0;

        cards.forEach((card) => {
            const tags = card.dataset.tags || "";
            const matched = tags.includes(needle) || (needle === "html & css" && tags.includes("html"));
            card.classList.toggle("is-highlighted", matched);
            card.classList.toggle("is-dimmed", !matched);
            if (matched) matchCount++;
        });

        if (matchCount === 0) clearProjectHighlight();
        return matchCount;
    };

    const renderSkills = () => {
        const filtered = activeCategory === "All"
            ? skills
            : skills.filter((s) => s.category === activeCategory);

        grid.innerHTML = filtered.map((skill) => `
            <button type="button" class="skill-card ${selectedSkill === skill.name ? "active" : ""}" data-skill="${escapeHtml(skill.name)}">
                <strong>${escapeHtml(skill.name)}</strong>
                <span>${escapeHtml(skill.level)}</span>
            </button>
        `).join("");

        grid.querySelectorAll(".skill-card").forEach((btn) => {
            btn.addEventListener("click", () => {
                const skill = skills.find((s) => s.name === btn.dataset.skill);
                if (!skill) return;

                if (selectedSkill === skill.name) {
                    selectedSkill = null;
                    inspector.hidden = true;
                    clearProjectHighlight();
                    renderSkills();
                    return;
                }

                selectedSkill = skill.name;
                const matches = highlightProjectsFor(skill.name);
                inspectorName.textContent = skill.name;
                inspectorLevel.textContent = skill.level;
                inspectorLevel.className = statusChipClass(skill.level);
                inspectorNote.textContent = matches > 0
                    ? `${skill.note} (${matches} matching project${matches > 1 ? "s" : ""} highlighted below.)`
                    : `${skill.note}`;
                inspector.hidden = false;
                renderSkills();
            });
        });
    };

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            activeCategory = btn.dataset.category;
            filterBar.querySelectorAll(".filter-btn").forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle("active", isActive);
                b.setAttribute("aria-selected", String(isActive));
            });
            renderSkills();
        });
    });

    if (inspectorClose) {
        inspectorClose.addEventListener("click", () => {
            selectedSkill = null;
            inspector.hidden = true;
            clearProjectHighlight();
            renderSkills();
        });
    }

    // Keep project cards highlighted only when a skill is selected
    void projects;
    renderSkills();
}

/* =========================================================
   COPY EMAIL (PRESERVES ICON) & BACKEND-READY CONTACT FORM
========================================================= */

function initCopyEmail(email) {
    const btn = document.getElementById("copyEmailBtn");
    const label = document.getElementById("copyEmailLabel");
    if (!btn || !label) return;

    btn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(email);
            label.textContent = "Copied!";
            btn.disabled = true;
            showToast("Email copied to clipboard", "success");

            setTimeout(() => {
                label.textContent = "Copy Email";
                btn.disabled = false;
            }, 2000);
        } catch {
            showToast(`Copy manually: ${email}`);
        }
    });
}

function initContactForm(targetEmail) {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    const modeChip = document.getElementById("formModeChip");
    const submitBtn = document.getElementById("submitFormBtn");
    if (!form || !status || !submitBtn) return;

    if (CONFIG.contactEndpoint && modeChip) {
        modeChip.textContent = "API Connected";
        modeChip.className = "chip chip--live";
        status.textContent = "Messages are delivered directly via backend API.";
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const payload = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            subject: form.subject.value.trim() || "Portfolio Inquiry",
            message: form.message.value.trim(),
            submittedAt: new Date().toISOString()
        };

        if (!payload.name || !payload.email || !payload.message) {
            showToast("Please fill in your name, email, and message.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
            showToast("Please enter a valid email address.");
            return;
        }

        // Live Backend Mode (post-February 2027)
        if (CONFIG.contactEndpoint) {
            submitBtn.disabled = true;
            status.textContent = "Sending message...";

            try {
                const res = await fetch(CONFIG.contactEndpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) throw new Error("Request failed");

                form.reset();
                status.textContent = "Message sent! Thanks for reaching out.";
                showToast("Message delivered successfully!", "success");
            } catch {
                status.textContent = "Could not reach backend API. Please email directly.";
                showToast("Backend error — please try emailing directly.");
            } finally {
                submitBtn.disabled = false;
            }
            return;
        }

        // Static Frontend Mode (opens prefilled email draft)
        const mailSubject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
        const mailBody = encodeURIComponent(
            `Hi Sufal,\n\n${payload.message}\n\n— ${payload.name} (${payload.email})`
        );
        status.textContent = "Opening your email client with the message pre-filled...";
        showToast("Draft ready in your email app!", "success");
        window.location.href = `mailto:${targetEmail}?subject=${mailSubject}&body=${mailBody}`;
    });
}

/* =========================================================
   PROJECT CASE STUDY MODAL
========================================================= */

function initProjectModal(projects = []) {
    const backdrop = document.getElementById("projectModalBackdrop");
    const closeBtn = document.getElementById("caseClose");
    const caseNumber = document.getElementById("caseNumber");
    const caseTitle = document.getElementById("caseTitle");
    const caseStatus = document.getElementById("caseStatus");
    const caseSummary = document.getElementById("caseSummary");
    const caseProblem = document.getElementById("caseProblem");
    const caseArchitecture = document.getElementById("caseArchitecture");
    const caseOutcome = document.getElementById("caseOutcome");
    const caseTags = document.getElementById("caseTags");
    const caseLinks = document.getElementById("caseLinks");

    const open = (projectId) => {
        const project = projects.find((p) => p.id === projectId);
        if (!project || !backdrop) return;

        caseNumber.textContent = `${project.number} // CASE STUDY`;
        caseTitle.textContent = project.title;
        caseStatus.textContent = project.status;
        caseStatus.className = statusChipClass(project.status);
        caseSummary.textContent = project.summary;
        caseProblem.textContent = project.problem;
        caseArchitecture.textContent = project.architecture;
        caseOutcome.textContent = project.outcome;
        caseTags.innerHTML = (project.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

        caseLinks.innerHTML = `
            ${project.liveUrl ? `
                <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                    <span>Open Live Demo</span>
                    <i class="fa-solid fa-arrow-up-right-from-square fa-xs"></i>
                </a>
            ` : ""}
            ${project.githubUrl ? `
                <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                    <i class="fa-brands fa-github"></i>
                    <span>View GitHub</span>
                </a>
            ` : ""}
        `;

        backdrop.hidden = false;
        document.body.style.overflow = "hidden";
    };

    const close = () => {
        if (!backdrop) return;
        backdrop.hidden = true;
        document.body.style.overflow = "";
    };

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-open-case]");
        if (trigger) open(trigger.dataset.openCase);
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (backdrop) {
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) close();
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && backdrop && !backdrop.hidden) close();
    });

    return { open, close };
}

/* =========================================================
   ASK SUFAL AI ASSISTANT (LOCAL RAG-LITE + API HOOK)
========================================================= */

function initAiAssistant(data) {
    const drawer = document.getElementById("aiDrawer");
    const launcher = document.getElementById("aiLauncher");
    const heroBtn = document.getElementById("heroAiBtn");
    const closeBtn = document.getElementById("aiClose");
    const messages = document.getElementById("aiMessages");
    const form = document.getElementById("aiForm");
    const input = document.getElementById("aiInput");
    const modeLabel = document.getElementById("aiModeLabel");

    if (!drawer || !messages || !form || !input) {
        return { open: () => {}, ask: () => {} };
    }

    if (CONFIG.aiEndpoint && modeLabel) {
        modeLabel.textContent = "Live LLM Backend";
    }

    let greeted = false;

    const appendMsg = (text, sender = "bot") => {
        const bubble = document.createElement("div");
        bubble.className = `ai-msg ai-msg--${sender}`;
        bubble.textContent = text;
        messages.appendChild(bubble);
        messages.scrollTop = messages.scrollHeight;
        return bubble;
    };

    const streamBotReply = (text) => {
        const bubble = appendMsg("", "bot");
        const words = text.split(" ");
        let idx = 0;

        const timer = setInterval(() => {
            bubble.textContent += (idx === 0 ? "" : " ") + words[idx];
            idx++;
            messages.scrollTop = messages.scrollHeight;
            if (idx >= words.length) clearInterval(timer);
        }, 28);
    };

    const answerLocally = (query) => {
        const q = query.toLowerCase();

        if (/(stack|skill|tech|language|framework|tool)/.test(q)) {
            const list = (data.skills || []).map((s) => `${s.name} (${s.level})`).join(", ");
            return `Sufal's stack & roadmap:\n${list}.\n\nRight now his primary focus is React + Vite, before diving into Node/Express/MongoDB after February 2027.`;
        }

        if (/(learning|now|current|react|vite|sprint)/.test(q)) {
            return "Sufal is currently focused on React + Vite (component design, hooks, state management, and modern frontend polish). Right after February 2027, he transitions into Backend development (Node.js, Express, MongoDB).";
        }

        if (/(backend|api|march|february|node|express|mongo|database)/.test(q)) {
            return "This portfolio is already architected to be backend-ready! In March 2027, Sufal plans to build a Node.js + Express + MongoDB backend and plug it straight into CONFIG.contactEndpoint and CONFIG.aiEndpoint inside script.js.";
        }

        if (/(weather|project|work|build|portfolio|app)/.test(q)) {
            const summary = (data.projects || []).map((p) => `• ${p.title} (${p.status})`).join("\n");
            return `Here are Sufal's projects:\n${summary}\n\nClick "Case Study" on any card to read the problem, architecture, and outcome.`;
        }

        if (/(education|college|university|degree|study|school|2028)/.test(q)) {
            return "Sufal is pursuing a Bachelor's Degree in Computer Science at Swami Vivekananda University (2024–2028). He completed Higher Secondary at Kalyangarh Vidyamandir (H.S.) in 2024.";
        }

        if (/(contact|email|hire|intern|reach|github|linkedin|location|kolkata)/.test(q)) {
            return `You can reach Sufal at ${data.profile.email}. He's based in Kolkata, West Bengal (IST) and open to internships and collaborations! You can also jump to the Contact section or press Ctrl+K.`;
        }

        return "I'm running in local knowledge mode right now! Try asking about Sufal's tech stack, what he's learning now, his Weather App project, education, backend timeline, or contact details.";
    };

    const ask = async (question) => {
        const clean = question.trim();
        if (!clean) return;

        open();
        appendMsg(clean, "user");

        if (CONFIG.aiEndpoint) {
            const placeholder = appendMsg("Thinking...", "bot");
            try {
                const res = await fetch(CONFIG.aiEndpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ question: clean })
                });
                if (!res.ok) throw new Error("API error");
                const json = await res.json();
                placeholder.textContent = json.reply || answerLocally(clean);
            } catch {
                placeholder.textContent = answerLocally(clean);
            }
            return;
        }

        setTimeout(() => streamBotReply(answerLocally(clean)), 180);
    };

    const open = () => {
        drawer.hidden = false;
        launcher?.setAttribute("aria-expanded", "true");
        if (!greeted) {
            greeted = true;
            appendMsg("Hey! I'm Sufal AI. Ask me about Sufal's skills, React + Vite sprint, projects, or backend roadmap.");
        }
        input.focus();
    };

    const close = () => {
        drawer.hidden = true;
        launcher?.setAttribute("aria-expanded", "false");
    };

    launcher?.addEventListener("click", () => (drawer.hidden ? open() : close()));
    heroBtn?.addEventListener("click", open);
    closeBtn?.addEventListener("click", close);

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = "";
        ask(val);
    });

    document.querySelectorAll(".ai-chip").forEach((chip) => {
        chip.addEventListener("click", () => ask(chip.dataset.q || chip.textContent));
    });

    document.querySelectorAll(".prompt-pill").forEach((pill) => {
        pill.addEventListener("click", () => ask(pill.dataset.prompt || pill.textContent));
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !drawer.hidden) close();
    });

    return { open, close, ask };
}

/* =========================================================
   COMMAND PALETTE (CTRL + K / CMD + K)
========================================================= */

function initCommandPalette(data, aiAssistant, caseModal) {
    const backdrop = document.getElementById("cmdBackdrop");
    const trigger = document.getElementById("cmdTrigger");
    const input = document.getElementById("cmdInput");
    const list = document.getElementById("cmdList");
    if (!backdrop || !input || !list) return;

    const goTo = (selector) => {
        const el = document.querySelector(selector);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const actions = [
        { label: "Go to About / Hero", hint: "Section", icon: "fa-user", run: () => goTo("#about") },
        { label: "Go to Now & Roadmap", hint: "Section", icon: "fa-route", run: () => goTo("#overview") },
        { label: "Go to Education", hint: "Section", icon: "fa-graduation-cap", run: () => goTo("#education") },
        { label: "Go to Technical Skills", hint: "Section", icon: "fa-code", run: () => goTo("#skills") },
        { label: "Go to Projects", hint: "Section", icon: "fa-layer-group", run: () => goTo("#projects") },
        { label: "Go to Contact Form", hint: "Section", icon: "fa-envelope", run: () => goTo("#contact") },
        { label: "Ask Sufal AI Assistant", hint: "AI", icon: "fa-wand-magic-sparkles", run: () => aiAssistant.open() },
        { label: "Open Weather App Case Study", hint: "Project", icon: "fa-cloud-sun", run: () => caseModal.open("weather-app") },
        {
            label: "Copy Email Address",
            hint: "Action",
            icon: "fa-copy",
            run: async () => {
                try {
                    await navigator.clipboard.writeText(data.profile.email);
                    showToast("Email copied to clipboard", "success");
                } catch {
                    showToast(data.profile.email);
                }
            }
        },
        {
            label: "Toggle Dark / Light Theme",
            hint: "Theme",
            icon: "fa-circle-half-stroke",
            run: () => document.getElementById("themeToggle")?.click()
        },
        {
            label: "Open GitHub Profile",
            hint: "External",
            icon: "fa-brands fa-github",
            run: () => window.open(data.profile.github, "_blank", "noopener,noreferrer")
        },
        {
            label: "Open LinkedIn Profile",
            hint: "External",
            icon: "fa-brands fa-linkedin-in",
            run: () => window.open(data.profile.linkedin, "_blank", "noopener,noreferrer")
        }
    ];

    let filtered = actions;
    let activeIndex = 0;

    const renderList = () => {
        if (!filtered.length) {
            list.innerHTML = `<li class="cmd-item"><span class="cmd-item-left"><i class="fa-solid fa-circle-info"></i> No matching commands</span></li>`;
            return;
        }
        list.innerHTML = filtered.map((action, idx) => {
            const iconClass = action.icon.startsWith("fa-brands") ? action.icon : `fa-solid ${action.icon}`;
            return `
                <li class="cmd-item ${idx === activeIndex ? "selected" : ""}" role="option" data-cmd-idx="${idx}">
                    <span class="cmd-item-left">
                        <i class="${iconClass}"></i>
                        <span>${escapeHtml(action.label)}</span>
                    </span>
                    <kbd>${escapeHtml(action.hint)}</kbd>
                </li>
            `;
        }).join("");

        list.querySelectorAll("[data-cmd-idx]").forEach((item) => {
            item.addEventListener("click", () => {
                const chosen = filtered[Number(item.dataset.cmdIdx)];
                close();
                chosen?.run();
            });
        });
    };

    const open = () => {
        backdrop.hidden = false;
        input.value = "";
        filtered = actions;
        activeIndex = 0;
        renderList();
        document.body.style.overflow = "hidden";
        setTimeout(() => input.focus(), 10);
    };

    const close = () => {
        backdrop.hidden = true;
        document.body.style.overflow = "";
    };

    trigger?.addEventListener("click", open);
    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) close();
    });

    input.addEventListener("input", () => {
        const q = input.value.toLowerCase().trim();
        filtered = actions.filter((a) => `${a.label} ${a.hint}`.toLowerCase().includes(q));
        activeIndex = 0;
        renderList();
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            activeIndex = (activeIndex + 1) % Math.max(1, filtered.length);
            renderList();
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            activeIndex = (activeIndex - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length);
            renderList();
        } else if (e.key === "Enter" && filtered[activeIndex]) {
            e.preventDefault();
            const chosen = filtered[activeIndex];
            close();
            chosen.run();
        }
    });

    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            backdrop.hidden ? open() : close();
        } else if (e.key === "Escape" && !backdrop.hidden) {
            close();
        }
    });
}
