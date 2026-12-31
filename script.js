// ============================================================
// PORTFOLIO CONFIGURATION
// Paste your real Google Drive, YouTube, or LinkedIn URLs below.
// ============================================================
const portfolioConfig = {
  googleDrivePortfolioUrl: "https://drive.google.com/file/d/1GXFXOzYydQZ-9wGmHQLBqOkfbhBzh5qh/view?usp=drive_link",
  linkedInUrl: "https://www.linkedin.com/",
  projects: [
    {
      id: "master-showreel",
      category: "showreel",
      aspect: "16:9",
      formatLabel: "SHOWREEL · 16:9",
      title: "Video Editing Showreel & Sample Edits",
      meta: "Premiere Pro · After Effects · DaVinci Resolve",
      description:
        "Master showreel highlighting tight pacing, clean cuts, kinetic typography, speed ramping, masking, cinematic color grading, and beat-matched SFX.",
      tags: ["Tight Pacing", "Kinetic Typography", "Color Grading", "Beat-Matching"],
      specs: ["1920×1080 (16:9)", "H.264 / MP4", "24 FPS", "Audio Mastered"],
      videoUrl: "https://drive.google.com/file/d/1GXFXOzYydQZ-9wGmHQLBqOkfbhBzh5qh/preview",
      driveUrl: "https://drive.google.com/file/d/1GXFXOzYydQZ-9wGmHQLBqOkfbhBzh5qh/view?usp=drive_link"
    },
    {
      id: "insta-last-2023-reel",
      category: "shortform",
      aspect: "9:16",
      formatLabel: "INSTA REEL · 2023",
      title: "INSTA Last 2023 Reel",
      meta: "Cinematography & Editing · Chaithanya Vamsi",
      description:
        "2023 year-end Instagram Reel crafted with dynamic pacing, beat-matched cuts, cinematic color grading, and smooth transitions.",
      tags: ["Instagram Reel", "2023 Recap", "Beat-Matching", "Color Grading"],
      specs: ["Vertical Reel (MP4)", "H.264 Web Optimized", "18 Seconds", "Cinematography & Editing"],
      localVideo: "assets/reels/insta-last-2023-reel.mp4",
      videoUrl: "",
      driveUrl: ""
    },
    {
      id: "short-form-reels",
      category: "shortform",
      aspect: "9:16",
      formatLabel: "REELS & SHORTS · 9:16",
      title: "Instagram Reels & YouTube Shorts",
      meta: "CapCut · After Effects · Premiere Pro",
      description:
        "High-retention vertical (9:16) edits engineered with attention-grabbing 3-second hooks, animated captions, rhythmic transitions, and synced audio.",
      tags: ["9:16 Vertical", "Animated Captions", "Hooks", "Rhythmic Cuts"],
      specs: ["1080×1920 (9:16)", "H.264 / MP4", "60 FPS", "Social Optimized"],
      videoUrl: "",
      driveUrl: "https://drive.google.com/file/d/1GXFXOzYydQZ-9wGmHQLBqOkfbhBzh5qh/view?usp=drive_link"
    },
    {
      id: "long-form-youtube",
      category: "longform",
      aspect: "16:9",
      formatLabel: "LONG-FORM · 16:9",
      title: "YouTube Long-Form Storytelling Edit",
      meta: "Adobe Premiere Pro · DaVinci Resolve",
      description:
        "Structured horizontal (16:9) long-form edit featuring seamless B-roll integration, clean lower thirds, noise reduction, and cohesive narrative flow.",
      tags: ["B-Roll Integration", "Lower Thirds", "Storytelling", "Noise Reduction"],
      specs: ["1920×1080 (16:9)", "H.264 / MP4", "High Bitrate", "Balanced LUFS"],
      videoUrl: "",
      driveUrl: "https://drive.google.com/file/d/1GXFXOzYydQZ-9wGmHQLBqOkfbhBzh5qh/view?usp=drive_link"
    },
    {
      id: "motion-vfx-montage",
      category: "showreel",
      aspect: "16:9",
      formatLabel: "MOTION & VFX · 16:9",
      title: "Motion Graphics & Speed-Ramp Montage",
      meta: "Adobe After Effects · Premiere Pro",
      description:
        "Dynamic visual effects showcase combining custom keyframing, velocity speed ramps, rotoscoping/masking transitions, and beat-synced sound design.",
      tags: ["Speed Ramping", "Masking", "Keyframing", "SFX Sync"],
      specs: ["1920×1080 (16:9)", "After Effects", "Motion Blur", "Beat-Matched"],
      videoUrl: "",
      driveUrl: "https://drive.google.com/file/d/1GXFXOzYydQZ-9wGmHQLBqOkfbhBzh5qh/view?usp=drive_link"
    }
  ]
};

// ============================================================
// GALLERIES & PHOTOGRAPHY CONFIGURATION
// ============================================================
const galleries = {
  "mad-808": [
    { src: "assets/mad_808_shortfilm/poster.jpeg", caption: "MAD × 808 — Official Poster (In Cinemas 20.10.2024)" },
    { src: "assets/mad_808_shortfilm/credits-poster.jpeg", caption: "MAD × 808 — Credits Poster (Team Skibidi Squad)" },
    { src: "assets/mad_808_shortfilm/award-stage.jpeg", caption: "MAD × 808 — 1st Prize Trophy Ceremony on Stage" },
    { src: "assets/mad_808_shortfilm/award-team.jpeg", caption: "MAD × 808 — Team Celebration with 1st Prize Trophy" }
  ],
  destiny: [
    { src: "assets/destiny_short_film/poster.jpeg", caption: "The Destiny — Official Poster (Cinematography & Editing: Chaithanya Vamsi)" },
    { src: "assets/destiny_short_film/winners-banner.jpeg", caption: "Hyperlink Odyssey Winners — 1st Paradise · 2nd Godsay · 3rd Destiny" },
    { src: "assets/destiny_short_film/event-info.jpeg", caption: "Samgatha × Vashisht — @cinematicsclubiiitdm Official Announcement" }
  ],
  photography: Array.from({ length: 17 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      src: `assets/photography/photo-${num}.jpeg`,
      caption: `Photography — Frame ${num} / 17`
    };
  })
};

// ============================================================
// DOM INITIALIZATION
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  initLiveTimecode();
  initMobileDrawer();
  initLinks();
  renderProjects("all");
  initFilterTabs();
  renderPhotographyGrid();
  initLightbox();
  initColorCompareSlider();
  initCopyEmail();
  initModal();
});

function initLiveTimecode() {
  const el = document.getElementById("live-timecode");
  if (!el) return;
  let frames = 0;
  setInterval(() => {
    frames = (frames + 1) % (24 * 3600);
    const hrs = String(Math.floor(frames / (24 * 3600))).padStart(2, "0");
    const mins = String(Math.floor((frames / (24 * 60)) % 60)).padStart(2, "0");
    const secs = String(Math.floor((frames / 24) % 60)).padStart(2, "0");
    const frm = String(frames % 24).padStart(2, "0");
    el.textContent = `${hrs}:${mins}:${secs}:${frm}`;
  }, 1000 / 24);
}

function initMobileDrawer() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  btn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
    });
  });
}

function initLinks() {
  const driveBtn = document.getElementById("drive-portfolio-link");
  const linkedInBtn = document.getElementById("linkedin-link");
  if (driveBtn) driveBtn.href = portfolioConfig.googleDrivePortfolioUrl;
  if (linkedInBtn) linkedInBtn.href = portfolioConfig.linkedInUrl;
}

function renderProjects(filter) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const items =
    filter === "all"
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((p) => p.category === filter);

  grid.innerHTML = items
    .map((project) => {
      const isVertical = project.aspect === "9:16";
      const thumbInner = project.localVideo
        ? `<video class="card-thumb-video" src="${project.localVideo}" muted playsinline preload="metadata"></video><div class="card-play">${playIconSvg()}</div>`
        : isVertical
        ? `<div class="vertical-frame"><div class="card-play">${playIconSvg()}</div></div>`
        : `<div class="card-play">${playIconSvg()}</div>`;

      return `
        <article class="project-card" data-project-id="${project.id}" tabindex="0" role="button" aria-label="Preview ${project.title}">
          <div class="project-thumb ${isVertical ? "vertical-preview" : ""}">
            <span class="aspect-badge">${project.formatLabel}</span>
            ${thumbInner}
          </div>
          <div class="project-body">
            <span class="project-meta">${project.meta}</span>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <div class="project-tags">
              ${project.tags.map((t) => `<span class="project-tag">${t}</span>`).join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function playIconSvg() {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
}

function initFilterTabs() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });
}

function initColorCompareSlider() {
  const range = document.getElementById("compare-range");
  const before = document.getElementById("compare-before");
  const divider = document.getElementById("compare-divider");
  if (!range || !before || !divider) return;

  const update = (val) => {
    before.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    divider.style.left = `${val}%`;
  };

  range.addEventListener("input", (e) => update(e.target.value));
  update(range.value);
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const prev = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1800);
    } catch {
      btn.textContent = "Copy failed";
    }
  });
}

function initModal() {
  const modal = document.getElementById("video-modal");
  const closeBtn = document.getElementById("modal-close");
  const showreelBtn = document.getElementById("open-showreel-btn");
  const heroMonitor = document.getElementById("hero-monitor-trigger");

  if (!modal || !closeBtn) return;

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.getElementById("modal-player").innerHTML = "";
  };

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  if (showreelBtn) {
    showreelBtn.addEventListener("click", () => openProjectModal("master-showreel"));
  }
  if (heroMonitor) {
    heroMonitor.addEventListener("click", () => openProjectModal("master-showreel"));
    heroMonitor.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal("master-showreel");
      }
    });
  }
}

function openProjectModal(projectId) {
  const project = portfolioConfig.projects.find((p) => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("video-modal");
  const player = document.getElementById("modal-player");
  document.getElementById("modal-category").textContent = project.formatLabel;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-desc").textContent = project.description;
  document.getElementById("modal-specs").innerHTML = project.specs
    .map((s) => `<span class="skill-pill">${s}</span>`)
    .join("");
  const externalLink = document.getElementById("modal-external-link");
  if (project.localVideo) {
    player.innerHTML = `<video src="${project.localVideo}" controls autoplay playsinline></video>`;
    externalLink.textContent = "Open Video File ↗";
    externalLink.href = project.localVideo;
  } else if (project.videoUrl) {
    player.innerHTML = `<iframe src="${project.videoUrl}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    externalLink.textContent = "Open on Google Drive ↗";
    externalLink.href = project.driveUrl || portfolioConfig.googleDrivePortfolioUrl;
  } else {
    player.innerHTML = `
      <div class="modal-placeholder">
        <span class="tag-mono">READY FOR VIDEO EMBED</span>
        <h4>${project.title}</h4>
        <p>Click "Open on Google Drive" below to view the full edit, or paste a Google Drive / YouTube embed URL in <code>script.js</code> under <code>videoUrl</code>.</p>
      </div>
    `;
    externalLink.textContent = "Open on Google Drive ↗";
    externalLink.href = project.driveUrl || portfolioConfig.googleDrivePortfolioUrl;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

// ============================================================
// PHOTOGRAPHY MASONRY & IMAGE LIGHTBOX
// ============================================================
function renderPhotographyGrid() {
  const grid = document.getElementById("photography-grid");
  if (!grid) return;

  grid.innerHTML = galleries.photography
    .map(
      (item, index) => `
        <button
          type="button"
          class="photo-item lightbox-trigger"
          data-gallery="photography"
          data-index="${index}"
          aria-label="Open ${item.caption}"
        >
          <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        </button>
      `
    )
    .join("");
}

function initLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!modal || !img || !caption || !closeBtn || !prevBtn || !nextBtn) return;

  let activeGallery = [];
  let activeIndex = 0;

  const render = () => {
    const entry = activeGallery[activeIndex];
    if (!entry) return;
    img.src = entry.src;
    img.alt = entry.caption;
    caption.textContent = `${entry.caption}  (${activeIndex + 1} / ${activeGallery.length})`;
  };

  const open = (galleryKey, index) => {
    const items = galleries[galleryKey];
    if (!items || !items.length) return;
    activeGallery = items;
    activeIndex = Number(index) || 0;
    render();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    img.src = "";
  };

  const step = (delta) => {
    if (!activeGallery.length) return;
    activeIndex = (activeIndex + delta + activeGallery.length) % activeGallery.length;
    render();
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".lightbox-trigger");
    if (!trigger) return;
    open(trigger.dataset.gallery, trigger.dataset.index);
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
}
