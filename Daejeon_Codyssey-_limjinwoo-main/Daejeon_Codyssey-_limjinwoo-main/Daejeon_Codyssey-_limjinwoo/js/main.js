const html = document.documentElement;
const darkmode = document.querySelector('#darkmode');
const cheesestick = document.querySelector('#cheesestick');
const menu = document.querySelector('.menu');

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

cheesestick.addEventListener('click', () => {
    menu.classList.toggle('active');
});