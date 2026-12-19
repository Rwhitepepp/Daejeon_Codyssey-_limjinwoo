const STATE = {
    theme: localStorage.getItem('theme') === 'dark' ? 'dark' : 'light',
    isMenuOpen: false,
    repos: [],
    repoStatus: 'loading'
};

const html = document.documentElement;
const darkmode = document.querySelector('#darkmode');

function renderTheme() {
    html.setAttribute('data-theme', STATE.theme);
    darkmode.setAttribute('aria-label', STATE.theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
}

renderTheme();

darkmode.addEventListener('click', () => {
    STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', STATE.theme);
    renderTheme();
});

const repoList = document.querySelector('#repo-list');

async function loadGithubRepos() {
    STATE.repoStatus = 'loading';
    repoList.innerHTML = '<p class="status-message">로딩 중...</p>';

    try {
        const response = await fetch('https://api.github.com/users/Rwhitepepp/repos');

        if (!response.ok) {
            throw new Error(`HTTP 오류: ${response.status}`);
        }

        const repos = await response.json();
        const filteredRepos = repos.filter((repo) => !repo.fork);
        STATE.repos = filteredRepos;

        if (STATE.repos.length === 0) {
            STATE.repoStatus = 'empty';
            repoList.innerHTML = '<p class="status-message">표시할 프로젝트가 없습니다.</p>';
            return;
        }

        STATE.repoStatus = 'success';
        repoList.innerHTML = STATE.repos.map(({ name, description, html_url, stargazers_count, language }) => `
            <li>
                <article class="project-card">
                    <h3>${name}</h3>
                    <p>${description || '설명이 없습니다.'}</p>
                    <div class="project-meta">
                        <span>${language || '기타'}</span>
                        <span>Stars: ${stargazers_count}</span>
                    </div>
                    <a href="${html_url}" target="_blank" rel="noopener noreferrer">GitHub 보기</a>
                </article>
            </li>
        `).join('');
    } catch (error) {
        STATE.repoStatus = 'error';
        console.error('데이터를 불러오지 못함:', error);
        repoList.innerHTML = `
            <div class="status-error">
                <p>프로젝트를 불러올 수 없습니다.</p>
                <button type="button" id="retry-button">다시 시도</button>
            </div>
        `;
        document.querySelector('#retry-button').addEventListener('click', loadGithubRepos);
    }
}

loadGithubRepos();

const menuBtn = document.querySelector('#cheesestick');
const navMenu = document.querySelector('.nav-menu');

function renderMenu() {
    navMenu.classList.toggle('active', STATE.isMenuOpen);
    menuBtn.setAttribute('aria-expanded', String(STATE.isMenuOpen));
}

menuBtn.addEventListener('click', () => {
    STATE.isMenuOpen = !STATE.isMenuOpen;
    renderMenu();
});

navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        STATE.isMenuOpen = false;
        renderMenu();
    });
});

const header = document.querySelector('.header');
const scrollTopBtn = document.querySelector('#scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

sections.forEach((section) => observer.observe(section));

const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const formSuccess = document.querySelector('#form-success');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName() {
    if (nameInput.value.trim() === '') {
        nameError.textContent = '이름을 입력해 주세요.';
        return false;
    }
    nameError.textContent = '';
    return true;
}

function validateEmail() {
    if (emailInput.value.trim() === '') {
        emailError.textContent = '이메일을 입력해 주세요.';
        return false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = '이메일이 올바르지 않습니다.';
        return false;
    }
    emailError.textContent = '';
    return true;
}

function validateMessage() {
    if (messageInput.value.trim() === '') {
        messageError.textContent = '메시지를 입력해 주세요.';
        return false;
    }
    messageError.textContent = '';
    return true;
}

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
messageInput.addEventListener('input', validateMessage);

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.textContent = '';

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isMessageValid) {
        formSuccess.textContent = '문의가 접수되었습니다.';
        contactForm.reset();
    } //이름, 이메일, 메세지 모두 올바른지 확인하도록 함.
});