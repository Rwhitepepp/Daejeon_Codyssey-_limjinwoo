const html = document.documentElement;
const themeButton = document.querySelector('#site-theme-button');
const hamburgerButton = document.querySelector('#hamburger-btn');
const navMenu = document.querySelector('#nav-menu');
const header = document.querySelector('header');
const scrollTopButton = document.querySelector('#scroll-top-btn');
const projectContainer = document.querySelector('#projects-container');
const projectStatus = document.querySelector('#projects-status');
const retryButton = document.querySelector('#projects-retry');
const inquiryForm = document.querySelector('#inquiry-form');
const formSuccess = document.querySelector('#form-success');

// 저장된 테마를 먼저 복원하고, 이후에는 버튼 클릭마다 저장한다.
try {
  if (localStorage.getItem('darkMode') === 'true') {
    html.classList.add('dark-mode');
  }
} catch (error) {
  console.warn('저장된 테마를 불러올 수 없습니다.', error);
}

function updateThemeButton() {
  const isDark = html.classList.contains('dark-mode');
  themeButton.textContent = isDark ? '라이트 모드' : '다크 모드';
  themeButton.setAttribute('aria-pressed', String(isDark));
}

updateThemeButton();
themeButton.addEventListener('click', () => {
  const isDark = html.classList.toggle('dark-mode');
  updateThemeButton();
  try {
    localStorage.setItem('darkMode', String(isDark));
  } catch (error) {
    console.warn('테마 설정을 저장할 수 없습니다.', error);
  }
});

function closeMenu() {
  navMenu.classList.remove('active');
  hamburgerButton.setAttribute('aria-expanded', 'false');
}

hamburgerButton.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburgerButton.setAttribute('aria-expanded', String(isOpen));
});

// 대상이 실제로 있는 페이지 내부 링크만 부드럽게 이동한다.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    closeMenu();
  });
});

function updateScrollState() {
  header.classList.toggle('scrolled', window.scrollY >= 60);
  scrollTopButton.classList.toggle('visible', window.scrollY >= 300);
}

window.addEventListener('scroll', updateScrollState, { passive: true });
scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
updateScrollState();

// 관찰 기능이 없거나 움직임 줄이기 설정이 켜져 있으면 내용을 숨기지 않는다.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = new Map();
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const item = revealTargets.get(entry.target);
        item.classList.remove('is-hidden');
        item.classList.add('visible');
        currentObserver.unobserve(entry.target);
        revealTargets.delete(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealItems.forEach((item) => {
    // 긴 섹션도 관찰할 수 있도록 섹션 대신 짧은 제목을 기준으로 삼는다.
    const target = item.querySelector('h2') || item;
    const bounds = item.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      item.classList.add('visible');
      return;
    }
    item.classList.add('is-hidden');
    revealTargets.set(target, item);
    observer.observe(target);
  });
}

// 필드별 검증 결과를 해당 입력란과 연결된 메시지에 표시한다.
const fields = [
  { id: 'name', message: '이름을 입력해 주세요.' },
  { id: 'email', message: '이메일을 입력해 주세요.' },
  { id: 'message', message: '메시지를 입력해 주세요.' }
];

function validateField({ id, message }) {
  const input = document.getElementById(id);
  const errorElement = document.getElementById(`${id}-error`);
  const value = input.value.trim();
  let error = '';

  if (!value) {
    error = message;
  } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = '올바른 이메일 주소를 입력해 주세요.';
  }

  errorElement.textContent = error;
  input.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
}

fields.forEach((field) => {
  document.getElementById(field.id).addEventListener('input', () => {
    validateField(field);
    formSuccess.textContent = '';
  });
});

inquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const results = fields.map(validateField);
  if (results.every(Boolean)) {
    formSuccess.textContent = '입력 내용을 확인했습니다. 이 폼은 실제 메시지를 전송하지 않습니다.';
  } else {
    formSuccess.textContent = '';
    const firstInvalid = document.getElementById(fields[results.indexOf(false)].id);
    firstInvalid.focus();
  }
});

// API 문자열을 카드 HTML에 넣기 전에 특수 문자를 이스케이프한다.
function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}

function renderProjects(repositories) {
  const cards = repositories.map(({ name, description, language, stargazers_count }) => {
    const url = `https://github.com/Rwhitepepp/${encodeURIComponent(name)}`;
    return `<article class="project-card">
      <h3><a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}</a></h3>
      <p>${escapeHtml(description || '설명이 없습니다.')}</p>
      <p>언어: ${escapeHtml(language || '미지정')} · 별: ${escapeHtml(stargazers_count)}</p>
    </article>`;
  });

  projectContainer.innerHTML = cards.join('');
}

async function loadProjects() {
  projectContainer.replaceChildren();
  projectStatus.textContent = '프로젝트를 불러오는 중...';
  retryButton.hidden = true;

  try {
    const repositories = [];
    let page = 1;
    let batch;

    // 페이지당 최대 100개를 요청하고, 다음 페이지가 있으면 이어서 가져온다.
    do {
      const response = await fetch(`https://api.github.com/users/Rwhitepepp/repos?per_page=100&page=${page}`);
      if (!response.ok) throw new Error(`GitHub API 오류: ${response.status}`);
      batch = await response.json();
      if (!Array.isArray(batch)) throw new Error('예상하지 못한 API 응답입니다.');
      repositories.push(...batch);
      page += 1;
    } while (batch.length === 100);

    if (repositories.length === 0) {
      projectStatus.textContent = '표시할 프로젝트가 없습니다.';
      return;
    }

    renderProjects(repositories);
    projectStatus.textContent = '';
  } catch (error) {
    console.error('프로젝트를 불러올 수 없습니다.', error);
    projectStatus.textContent = '프로젝트를 불러올 수 없습니다. 다시 시도해 주세요.';
    retryButton.hidden = false;
  }
}

retryButton.addEventListener('click', loadProjects);
loadProjects();
