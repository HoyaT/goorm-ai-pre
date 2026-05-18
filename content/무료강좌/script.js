const courses = [
  {
    category: "프로그래밍 기초",
    title: "한 눈에 끝내는 C언어 기초",
    price: null,
    type: "텍스트 / 실습 강의",
    lessons: 114,
    url: "https://edu.goorm.io/lecture/201/한-눈에-끝내는-c언어-기초",
    description:
      "실습환경에서 직접 코드를 작성하고 실행하며 C언어의 기본을 다질 수 있는 프로그래밍 강좌입니다.",
    tags: ["C"],
  },
  {
    category: "프로그래밍 기초",
    title: "한 눈에 끝내는 파이썬3 기초",
    price: 99000,
    type: "텍스트 / 실습 강의",
    lessons: 111,
    url: "https://edu.goorm.io/lecture/3493/한-눈에-끝내는-파이썬3-기초",
    description: "두고두고 꺼내 보는 파이썬3 기초 강좌입니다.",
    tags: ["파이썬"],
  },
  {
    category: "프로그래밍 기초",
    title: "한 눈에 끝내는 루비 기초",
    price: 39000,
    type: "텍스트 / 실습 강의",
    lessons: 45,
    url: "https://edu.goorm.io/lecture/2011/한-눈에-끝내는-루비-기초",
    description: "웹을 빠르고 쉽게 구축하기 위한 루비 기초 강좌입니다.",
    tags: ["루비", "레일즈"],
  },
  {
    category: "프로그래밍 기초",
    title: "한 눈에 끝내는 고랭 기초",
    price: null,
    type: "텍스트 / 실습 강의",
    lessons: 90,
    url: "https://edu.goorm.io/lecture/2010/한-눈에-끝내는-고랭-기초",
    description: "Go lang의 기본을 실습으로 다지는 프로그래밍 강좌입니다.",
    tags: ["Go"],
  },
  {
    category: "프로그래밍 기초",
    title: "한 눈에 끝내는 자바 기초",
    price: 99000,
    type: "텍스트 / 실습 강의",
    lessons: 104,
    url: "https://edu.goorm.io/lecture/12243/한-눈에-끝내는-자바-기초",
    description: "자바를 쉽고 재밌게 배우는 기초 강좌입니다.",
    tags: ["자바"],
  },
  {
    category: "프로그래밍 기초",
    title: "한 눈에 읽는 파이썬3 기초",
    price: null,
    type: "텍스트 / 실습 강의",
    lessons: 89,
    url: "https://edu.goorm.io/lecture/17902/한-눈에-읽는-파이썬3-기초",
    description: "파이썬을 배우고 싶은 누구나 쉽게 읽을 수 있는 구름 오리지널 강좌입니다.",
    tags: ["파이썬"],
  },
  {
    category: "프로그래밍 기초",
    title: "한 눈에 읽는 자바 기초",
    price: null,
    type: "텍스트 / 실습 강의",
    lessons: 97,
    url: "https://edu.goorm.io/lecture/19448/한-눈에-읽는-자바-기초",
    description: "자바를 배우고 싶은 누구나 쉽게 읽을 수 있는 구름 오리지널 강좌입니다.",
    tags: ["자바"],
  },
  {
    category: "프로그래밍 교양",
    title: "실리콘밸리의 개발자",
    price: null,
    type: "영상 / 텍스트 / 실습 강의",
    lessons: 27,
    url: "https://edu.goorm.io/lecture/1490/실리콘밸리의-개발자",
    description: "실리콘밸리와 개발자의 삶, 준비 방법을 하나씩 풀어보는 교양 강좌입니다.",
    tags: ["커리어"],
  },
  {
    category: "인공지능",
    title: "파이썬으로 구현하는 CF 알고리즘",
    price: 39000,
    type: "영상 강의",
    lessons: 14,
    url: "https://edu.goorm.io/lecture/25544/파이썬으로-구현하는-cf-알고리즘",
    description: "Collaborative Filtering 추천 알고리즘의 기본 원리를 배웁니다.",
    tags: ["머신러닝", "파이썬"],
  },
  {
    category: "인공지능",
    title: "핵심토픽 21개로 배우는 ChatGPT 활용 올인원",
    price: 110000,
    type: "영상 / 텍스트 / 실습 강의",
    lessons: 91,
    url: "https://edu.goorm.io/lecture/43650/핵심토픽-21개로-배우는-chatgpt-활용-올인원",
    description: "ChatGPT 기본부터 챗봇 서비스 개발까지 다루는 생성형 AI 입문 강좌입니다.",
    tags: ["ChatGPT", "데이터 분석", "인공지능", "파이썬"],
  },
  {
    category: "인공지능",
    title: "인공지능 실무(파이썬 문법부터 ChatGPT 앱 제작까지)",
    price: 250000,
    type: "영상 강의",
    lessons: 216,
    url: "https://edu.goorm.io/lecture/43195/인공지능-실무-파이썬-문법부터-chatgpt-앱-제작까지",
    description: "파이썬 기초, 데이터 분석, 자연어 처리, ChatGPT App 제작까지 연결합니다.",
    tags: ["딥러닝", "머신러닝", "인공지능", "파이썬"],
  },
  {
    category: "웹 프로그래밍",
    title: "TODO 앱을 직접 만들면서 배우는 node.js / express / bootstrap / jquery",
    price: null,
    type: "텍스트 / 실습 강의",
    lessons: 17,
    url: "https://edu.goorm.io/lecture/332/todo-앱을-직접-만들면서-배우는-node-js-express-bootstrap-jquery",
    description: "Node.js로 간단한 웹 프로그래밍 예제를 실습합니다.",
    tags: ["부트스트랩", "자바스크립트", "jQuery", "node.js"],
  },
  {
    category: "웹 프로그래밍",
    title: "한 눈에 끝내는 Node.js",
    price: 99000,
    type: "텍스트 / 실습 강의",
    lessons: 79,
    url: "https://edu.goorm.io/lecture/557/한-눈에-끝내는-node-js",
    description: "Node.js의 기본과 비동기 프로그래밍 개념을 다지는 강좌입니다.",
    tags: ["자바스크립트", "node.js"],
  },
  {
    category: "웹 프로그래밍",
    title: "초보자를 위한 장고 Django 뿌시기",
    price: 49000,
    type: "영상 / 텍스트 강의",
    lessons: 22,
    url: "https://edu.goorm.io/lecture/16377/초보자를-위한-장고-django-뿌시기",
    description: "서버사이드 웹 개발과 장고 프레임워크를 쉽게 시작하는 강좌입니다.",
    tags: ["장고", "파이썬"],
  },
  {
    category: "웹 프로그래밍",
    title: "한 눈에 끝내는 HTML5/CSS3",
    price: 99000,
    type: "텍스트 / 실습 강의",
    lessons: 105,
    url: "https://edu.goorm.io/lecture/16322/한-눈에-끝내는-html5-css3",
    description: "웹 개발의 시작인 HTML5와 CSS3 기초를 실습으로 익힙니다.",
    tags: ["HTML", "CSS"],
  },
  {
    category: "웹 프로그래밍",
    title: "시선을 사로잡는 웹 - 초급 + 중급",
    price: 158000,
    type: "영상 강의",
    lessons: 76,
    url: "https://edu.goorm.io/lecture/16783/시선을-사로잡는-웹-초급-중급",
    description: "HTML/CSS로 더 매력적인 웹 페이지를 만드는 방법을 배웁니다.",
    tags: ["HTML", "CSS"],
  },
  {
    category: "웹 프로그래밍",
    title: "시선을 사로잡는 웹 - 중급",
    price: 99000,
    type: "영상 강의",
    lessons: 41,
    url: "https://edu.goorm.io/lecture/17901/시선을-사로잡는-웹-중급",
    description: "float와 grid까지 전반적인 HTML/CSS를 다루며 웹 실력을 높입니다.",
    tags: ["HTML", "CSS"],
  },
  {
    category: "웹 프로그래밍",
    title: "시선을 사로잡는 웹 - 초급",
    price: 99000,
    type: "영상 강의",
    lessons: 35,
    url: "https://edu.goorm.io/lecture/18923/시선을-사로잡는-웹-초급",
    description: "HTML/CSS 기초부터 차곡차곡 웹 디자인 감각을 쌓는 강좌입니다.",
    tags: ["HTML", "CSS"],
  },
  {
    category: "웹 프로그래밍",
    title: "프레임워크를 위한 JavaScript ES6",
    price: 49000,
    type: "영상 / 텍스트 강의",
    lessons: 40,
    url: "https://edu.goorm.io/lecture/19879/프레임워크를-위한-javascript-es6",
    description: "웹 프레임워크를 배우기 전 JavaScript ES6 기초를 정리합니다.",
    tags: ["자바스크립트"],
  },
  {
    category: "웹 프로그래밍",
    title: "한 눈에 읽는 루비 온 레일즈",
    price: null,
    type: "영상 / 텍스트 강의",
    lessons: 34,
    url: "https://edu.goorm.io/lecture/16335/한-눈에-읽는-루비-온-레일즈",
    description: "Ruby on Rails로 웹 서비스 구현 기본기를 다지는 강좌입니다.",
    tags: ["루비", "레일즈"],
  },
  {
    category: "웹 프로그래밍",
    title: "한 눈에 끝내는 CSS/JS 애니메이션",
    price: 59000,
    type: "텍스트 / 실습 강의",
    lessons: 44,
    url: "https://edu.goorm.io/lecture/17509/한-눈에-끝내는-css-js-애니메이션",
    description: "CSS와 JS로 동적인 웹 서비스를 만드는 기초 강좌입니다.",
    tags: ["CSS", "자바스크립트"],
  },
  {
    category: "웹 프로그래밍",
    title: "문법책 졸업하자! 만들면서 복습하는 JavaScript",
    price: 49000,
    type: "영상 / 텍스트 강의",
    lessons: 43,
    url: "https://edu.goorm.io/lecture/25046/문법책-졸업하자-만들면서-복습하는-javascript",
    description: "자바스크립트 핵심 지식을 만들면서 복습하는 강좌입니다.",
    tags: ["자바스크립트"],
  },
  {
    category: "웹 프로그래밍",
    title: "따라하며 배우는 리액트 A-Z",
    price: 46750,
    type: "루트",
    lessons: null,
    url: "https://edu.goorm.io/lecture/36787/%EB%94%B0%EB%9D%BC%ED%95%98%EB%A9%B0-%EB%B0%B0%EC%9A%B0%EB%8A%94-%EB%A6%AC%EC%95%A1%ED%8A%B8-a-z",
    description: "React 학습을 단계적으로 따라가며 웹 프론트엔드 감각을 익힙니다.",
    tags: ["React", "자바스크립트"],
  },
  {
    category: "웹 프로그래밍",
    title: "인터랙티브 웹 개발 제대로 시작하기",
    price: 46750,
    type: "루트",
    lessons: null,
    url: "https://edu.goorm.io/teach/lecture/36778/%EC%9D%B8%ED%84%B0%EB%9E%99%ED%8B%B0%EB%B8%8C-%EC%9B%B9-%EA%B0%9C%EB%B0%9C-%EC%A0%9C%EB%8C%80%EB%A1%9C-%EC%8B%9C%EC%9E%91%ED%95%98%EA%B8%B0/",
    description: "사용자와 반응하는 인터랙티브 웹 개발의 출발점을 다룹니다.",
    tags: ["인터랙티브 웹", "자바스크립트"],
  },
  {
    category: "웹 프로그래밍",
    title: "Web3 개발자 되기: 실습으로 배우는 블록체인 기술",
    price: 140000,
    type: "영상 강의",
    lessons: 56,
    url: "https://edu.goorm.io/lecture/58897/web3-개발자-되기-실습으로-배우는-블록체인-기술",
    description: "지갑 설치부터 디앱 출시까지 실습으로 완주하는 Web3 개발자 로드맵입니다.",
    tags: ["블록체인", "Web3", "HTML"],
  },
  {
    category: "알고리즘",
    title: "실전 유형 코딩 테스트 모의고사 3000",
    price: 100000,
    type: "영상 / 텍스트 / 실습 강의",
    lessons: 18,
    url: "https://edu.goorm.io/lecture/23503/실전-유형-코딩-테스트-모의고사-3000",
    description: "실전과 동일한 환경에서 코딩 테스트 유형을 점검하는 모의고사 강좌입니다.",
    tags: ["알고리즘"],
  },
  {
    category: "알고리즘",
    title: "알고리즘 {먼데이} 챌린지 시즌1",
    price: 99000,
    type: "텍스트 / 실습 강의",
    lessons: 68,
    url: "https://edu.goorm.io/lecture/33428/알고리즘-먼데이-챌린지-시즌1",
    description: "구름LEVEL 알고리즘 {먼데이} 챌린지 해설 강좌입니다.",
    tags: ["알고리즘", "파이썬", "C++"],
  },
  {
    category: "알고리즘",
    title: "파이썬 알고리즘 마스터 클래스: 기본 난이도 문제 해결법",
    price: 30000,
    type: "텍스트 / 실습 강의",
    lessons: 60,
    url: "https://edu.goorm.io/lecture/38851/파이썬-알고리즘-마스터-클래스-기본-난이도-문제-해결법",
    description: "기본 난이도 문제를 해결하기 위한 알고리즘 기법을 배웁니다.",
    tags: ["알고리즘", "파이썬"],
  },
  {
    category: "알고리즘",
    title: "구름톤 챌린지 해설 강좌 - Python3",
    price: 30000,
    type: "텍스트 / 실습 강의",
    lessons: 40,
    url: "https://edu.goorm.io/lecture/37543/구름톤-챌린지-해설-강좌-python3",
    description: "구름톤 챌린지 문제를 Python3로 풀이하는 해설 강좌입니다.",
    tags: ["알고리즘", "파이썬"],
  },
  {
    category: "알고리즘",
    title: "구름톤 챌린지 해설 강좌 - C++",
    price: 30000,
    type: "텍스트 / 실습 강의",
    lessons: 40,
    url: "https://edu.goorm.io/lecture/41890/구름톤-챌린지-해설-강좌-c",
    description: "구름톤 챌린지 문제를 C++로 풀이하는 해설 강좌입니다.",
    tags: ["알고리즘", "C++"],
  },
  {
    category: "알고리즘",
    title: "구름톤 챌린지 해설 강좌 - Javascript",
    price: 30000,
    type: "텍스트 / 실습 강의",
    lessons: 40,
    url: "https://edu.goorm.io/lecture/41888/구름톤-챌린지-해설-강좌-javascript",
    description: "구름톤 챌린지 문제를 JavaScript로 풀이하는 해설 강좌입니다.",
    tags: ["알고리즘", "자바스크립트"],
  },
  {
    category: "알고리즘",
    title: "구름톤 챌린지 해설 강좌 - Java",
    price: 30000,
    type: "텍스트 / 실습 강의",
    lessons: 40,
    url: "https://edu.goorm.io/lecture/41889/구름톤-챌린지-해설-강좌-java",
    description: "구름톤 챌린지 문제를 Java로 풀이하는 해설 강좌입니다.",
    tags: ["알고리즘", "자바"],
  },
  {
    category: "디자인 도구",
    title: "실무로 배우는 Figma 디자인: UI/UX 설계부터 협업까지",
    price: 50000,
    type: "영상 강의",
    lessons: 25,
    url: "https://edu.goorm.io/lecture/62862/실무로-배우는-figma-디자인-ui-ux-설계부터-협업까지",
    description: "Figma 핵심 기능부터 오토레이아웃, 컴포넌트, 프로토타이핑, 협업까지 실습합니다.",
    tags: ["피그마", "UI/UX", "디자인"],
  },
  {
    category: "데이터베이스",
    title: "한 눈에 끝내는 SQL",
    price: 99000,
    type: "텍스트 / 실습 강의",
    lessons: 106,
    url: "https://edu.goorm.io/lecture/15413/한-눈에-끝내는-sql",
    description: "데이터베이스를 더 쉽고 간편하게 다루는 SQL 기초 강좌입니다.",
    tags: ["데이터베이스", "SQL"],
  },
  {
    category: "데이터 추출/분석",
    title: "기초부터 차근차근 배우는 파이썬 업무 자동화",
    price: 99000,
    type: "영상 / 텍스트 / 실습 강의",
    lessons: 163,
    url: "https://edu.goorm.io/lecture/43213/기초부터-차근차근-배우는-파이썬-업무-자동화",
    description: "파이썬으로 반복 업무를 자동화하고 업무 프로세스를 개선하는 강좌입니다.",
    tags: ["데이터 분석", "자동화", "파이썬"],
  },
  {
    category: "데이터 추출/분석",
    title: "AI 기초부터 LLM까지: 인공지능 핵심 개념과 실습",
    price: 62500,
    type: "영상 강의",
    lessons: 34,
    url: "https://edu.goorm.io/lecture/59608/ai-기초부터-llm까지-인공지능-핵심-개념과-실습",
    description: "AI의 기초부터 최신 LLM까지 이론과 실습으로 다루는 종합 강좌입니다.",
    tags: ["LLM", "인공지능", "파이썬"],
  },
];

const categoryOrder = [
  "전체",
  "프로그래밍 기초",
  "웹 프로그래밍",
  "알고리즘",
  "인공지능",
  "데이터 추출/분석",
  "데이터베이스",
  "디자인 도구",
  "프로그래밍 교양",
];

let activeCategory = "전체";

const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const searchInput = document.querySelector("[data-search]");
const filters = document.querySelector("[data-filters]");
const courseGrid = document.querySelector("[data-course-grid]");
const courseSummary = document.querySelector("[data-course-summary]");

const numberFormat = new Intl.NumberFormat("ko-KR");

function initIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function formatPrice(price) {
  if (!price) return "정가 무료";
  return `정가 ${numberFormat.format(price)}원`;
}

function getSearchText(course) {
  return [course.category, course.title, course.type, course.description, ...course.tags]
    .join(" ")
    .toLowerCase();
}

function renderFilters() {
  filters.innerHTML = categoryOrder
    .map((category) => {
      const count =
        category === "전체" ? courses.length : courses.filter((course) => course.category === category).length;
      return `<button class="filter-button${category === activeCategory ? " is-active" : ""}" type="button" data-category="${category}">${category} ${count}</button>`;
    })
    .join("");
}

function renderCourses() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleCourses = courses.filter((course) => {
    const categoryMatch = activeCategory === "전체" || course.category === activeCategory;
    const searchMatch = !query || getSearchText(course).includes(query);
    return categoryMatch && searchMatch;
  });

  const lessonCount = visibleCourses.reduce((sum, course) => sum + (course.lessons || 0), 0);
  courseSummary.textContent = `${visibleCourses.length}개 강좌 · ${numberFormat.format(lessonCount)}개 강의`;

  courseGrid.innerHTML = visibleCourses
    .map(
      (course) => `
        <article class="course-card reveal is-visible">
          <div class="course-thumb" aria-label="${course.title} 이미지 영역">
            <div>
              <span class="course-category">${course.category}</span>
              <span class="course-type">${course.type}</span>
            </div>
            <span class="lesson-pill">${course.lessons ? `${numberFormat.format(course.lessons)}강` : "로드맵"}</span>
          </div>
          <div class="course-body">
            <h3>${course.title}</h3>
            <p class="course-description">${course.description}</p>
            <div class="tag-list" aria-label="${course.title} 태그">
              ${course.tags.slice(0, 4).map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            <div class="course-meta">
              <div class="price-block">
                <strong>무료 제공</strong>
                <span>${formatPrice(course.price)}</span>
              </div>
              <a class="course-link" href="${course.url}" target="_blank" rel="noopener">
                보기
                <i data-lucide="arrow-up-right"></i>
              </a>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  initIcons();
}

menuToggle?.addEventListener("click", () => {
  nav?.classList.toggle("is-open");
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
  }
});

filters?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderCourses();
});

searchInput?.addEventListener("input", renderCourses);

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

renderFilters();
renderCourses();
initIcons();
