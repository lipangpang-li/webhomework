const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const navPanel = document.getElementById('nav-panel');

// 主题设置保存在本地，刷新后保持用户选择。
const savedTheme = localStorage.getItem('aiPortfolioTheme');
if (savedTheme === 'dark') root.dataset.theme = 'dark';

function updateThemeButton() {
    themeToggle.textContent = root.dataset.theme === 'dark' ? '浅色模式' : '深色模式';
}

updateThemeButton();
themeToggle.addEventListener('click', () => {
    const isDark = root.dataset.theme === 'dark';
    if (isDark) {
        delete root.dataset.theme;
        localStorage.setItem('aiPortfolioTheme', 'light');
    } else {
        root.dataset.theme = 'dark';
        localStorage.setItem('aiPortfolioTheme', 'dark');
    }
    updateThemeButton();
});

// 移动端导航。
menuToggle.addEventListener('click', () => {
    const isOpen = navPanel.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? '收起导航' : '展开导航');
});
navPanel.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navPanel.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// 技能进度条进入视口后再播放动画。
const skillCards = document.querySelectorAll('.skill-card');
function showSkillLevel(card) {
    card.querySelector('.progress span').style.width = `${card.dataset.level}%`;
}
if ('IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                showSkillLevel(entry.target);
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });
    skillCards.forEach(card => skillObserver.observe(card));
} else {
    skillCards.forEach(showSkillLevel);
}

// 作品分类筛选。
const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        filterButtons.forEach(item => {
            const active = item === button;
            item.classList.toggle('active', active);
            item.setAttribute('aria-pressed', String(active));
        });
        projectCards.forEach(card => {
            card.hidden = filter !== 'all' && card.dataset.category !== filter;
        });
    });
});

// 原生 dialog 实现项目详情和相册灯箱。
const projectDialog = document.getElementById('project-dialog');
document.querySelectorAll('.project-open').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('project-title').textContent = button.dataset.title;
        document.getElementById('project-description').textContent = button.dataset.description;
        document.getElementById('project-tech').textContent = button.dataset.tech;
        document.getElementById('project-link').href = button.dataset.link;
        projectDialog.showModal();
    });
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
document.querySelectorAll('.gallery-item').forEach(button => {
    button.addEventListener('click', () => {
        lightboxImage.src = button.dataset.full;
        lightboxImage.alt = button.querySelector('img').alt;
        lightbox.showModal();
    });
});

document.querySelectorAll('[data-close]').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById(button.dataset.close).close();
    });
});
[projectDialog, lightbox].forEach(dialog => {
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
});

// 联系表单只做本地演示，不伪称已经发送到服务器。
const contactForm = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
contactForm.addEventListener('submit', event => {
    event.preventDefault();
    feedback.classList.remove('show');
    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    let messages = [];
    try {
        messages = JSON.parse(localStorage.getItem('aiPortfolioMessages')) || [];
    } catch {
        messages = [];
    }
    messages.push({
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim(),
        time: new Date().toISOString()
    });
    localStorage.setItem('aiPortfolioMessages', JSON.stringify(messages));
    contactForm.reset();
    feedback.textContent = '留言已保存在当前浏览器，感谢你的反馈。';
    feedback.classList.add('show');
});

// 回到顶部。
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 360);
}, { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
