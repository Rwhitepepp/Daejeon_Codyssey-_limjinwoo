const html = document.documentElement;
const darkmode = document.querySelector('#darkmode');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    html.setAttribute('data-theme', 'dark');
} else {
    html.setAttribute('data-theme', 'light');
}

darkmode.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';

    html.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
});

const repoList = document.querySelector('#repo-list');

async function loadGithubRepos() {
    repoList.innerHTML = '<p class="status-message">로딩 중...</p>';

    try {
        const response = await fetch('https://api.github.com/users/Rwhitepepp/repos');

        if (!response.ok) {
            throw new Error(`HTTP 오류: ${response.status}`);
        }

        const repos = await response.json();

        if (repos.length === 0) {
            repoList.innerHTML = '<p class="status-message">표시할 프로젝트가 없습니다.</p>';
            return;
        }

        repoList.innerHTML = repos.map(({ name, description, html_url, stargazers_count, language }) => `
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

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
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

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    formSuccess.textContent = '';

    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameInput.value.trim() === '') {
        nameError.textContent = '이름을 입력해 주세요.';
        isValid = false;
    }

    if (emailInput.value.trim() === '') {
        emailError.textContent = '이메일을 입력해 주세요.';
        isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = '이메일이 올바르지 않습니다.';
        isValid = false;
    }

    if (messageInput.value.trim() === '') {
        messageError.textContent = '메시지를 입력해 주세요.';
        isValid = false;
    }

    if (isValid) {
        formSuccess.textContent = '문의가 성공적으로 접수되었습니다.';
        contactForm.reset();
    }
});