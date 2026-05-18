const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");

menuToggle?.addEventListener("click", () => {
  nav?.classList.toggle("is-open");
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    rootMargin: "0px 0px -12% 0px",
    threshold: 0.08,
  }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".site-nav a")];

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((section) => navObserver.observe(section));

const previews = [
  { src: "img/2.4(실습).jpg", label: "실습 2.4", alt: "자동 리포트 생성기 프로젝트 미리보기" },
  { src: "img/3.3(실습).jpg", label: "실습 3.3", alt: "BYOK AI 멀티모델 콘솔 프로젝트 미리보기" },
  { src: "img/3.4(실습).jpg", label: "실습 3.4", alt: "MyDataInsight App 프로젝트 미리보기" },
];

const projectCards = [...document.querySelectorAll("[data-preview]")];
const projectImage = document.querySelector("[data-project-image]");
const projectLabel = document.querySelector("[data-project-label]");

function setProjectPreview(index) {
  const preview = previews[index];
  if (!preview || !projectImage || !projectLabel) return;
  projectImage.src = preview.src;
  projectImage.alt = preview.alt;
  projectLabel.textContent = preview.label;
  projectCards.forEach((card) => {
    card.classList.toggle("is-active", Number(card.dataset.preview) === index);
  });
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => setProjectPreview(Number(card.dataset.preview)));
});

setProjectPreview(0);

if (window.lucide) {
  window.lucide.createIcons();
}
