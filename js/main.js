/* --- Main Application Logic --- */

// 1. Data
const portfolioData = [
    {
        title: "FinTech Dashboard",
        desc: "Real-time financial data visualization using D3.js with WebSocket integration for live updates.",
        tags: ["React", "D3.js", "Node", "Socket.io"]
    },
    {
        title: "E-Commerce API",
        desc: "Scalable RESTful API architecture with Redis caching strategies and Docker containerization.",
        tags: ["Node", "Express", "Redis", "Docker"]
    },
    {
        title: "Task Manager",
        desc: "Drag-and-drop productivity tool with local storage and PWA offline capabilities.",
        tags: ["Vanilla JS", "CSS Grid", "PWA"]
    },
    {
        title: "AI Chat Interface",
        desc: "Responsive chat UI with streaming response support and markdown rendering.",
        tags: ["Vue.js", "Tailwind", "OpenAI API"]
    }
];

// 2. Typewriter Effect
class TypeWriter {
    constructor(el, toRotate, period) {
        this.toRotate = toRotate;
        this.el = el;
        this.loopNum = 0;
        this.period = parseInt(period, 10) || 2000;
        this.txt = '';
        this.tick();
        this.isDeleting = false;
    }

    tick() {
        let i = this.loopNum % this.toRotate.length;
        let fullTxt = this.toRotate[i];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.el.innerHTML = `<span class="wrap">${this.txt}</span>`;

        let that = this;
        let delta = 200 - Math.random() * 100;

        if (this.isDeleting) { delta /= 2; }

        if (!this.isDeleting && this.txt === fullTxt) {
            delta = this.period;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.loopNum++;
            delta = 500;
        }

        setTimeout(function () {
            that.tick();
        }, delta);
    }
}

// 3. Render Projects
function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = portfolioData.map((project, index) => `
    <article class="project-card reveal" style="transition-delay: ${index * 100}ms">
        <div class="project-card__content">
            <h3 class="project-card__title">${project.title}</h3>
            <p class="project-card__desc">${project.desc}</p>
        </div>
        <div class="project-card__tags">
            ${project.tags.map(tag => `<span class="project-card__tag">#${tag}</span>`).join('')}
        </div>
    </article>
  `).join('');
}

// 4. Scroll Animation
function handleScrollAnimation() {
    const reveals = document.querySelectorAll('.reveal');

    const checkReveal = () => {
        const triggerBottom = window.innerHeight * 0.8;

        reveals.forEach(box => {
            const boxTop = box.getBoundingClientRect().top;
            if (boxTop < triggerBottom) {
                box.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Check on load
}

// 5. Form Validation
function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const showError = (input, message) => {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.form__error') || document.createElement('span');
        errorDisplay.className = 'form__error';
        errorDisplay.innerText = message;
        errorDisplay.style.color = '#ef4444';
        errorDisplay.style.fontSize = '0.8rem';
        errorDisplay.style.marginTop = '0.5rem';
        errorDisplay.style.display = 'block';

        if (!formGroup.querySelector('.form__error')) {
            formGroup.appendChild(errorDisplay);
        }

        input.style.borderColor = '#ef4444';
    };

    const clearError = (input) => {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.form__error');
        if (errorDisplay) {
            errorDisplay.innerText = '';
            errorDisplay.style.display = 'none';
        }
        input.style.borderColor = 'rgba(255, 255, 255, 0.08)';
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');

        if (name.value.trim() === '') {
            showError(name, 'Name is required');
            isValid = false;
        } else {
            clearError(name);
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            showError(email, 'Valid email is required');
            isValid = false;
        } else {
            clearError(email);
        }

        if (message.value.trim().length < 10) {
            showError(message, 'Message must be at least 10 characters');
            isValid = false;
        } else {
            clearError(message);
        }

        if (isValid) {
            // Here you would typically send the data
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Sent!';
            btn.style.background = 'var(--clr-primary)';
            btn.style.color = '#000';

            setTimeout(() => {
                form.reset();
                btn.innerText = originalText;
                btn.style.background = ''; // reset
                btn.style.color = '';
            }, 3000);
        }
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    // Typewriter
    const typeElements = document.getElementsByClassName('typewrite');
    for (let i = 0; i < typeElements.length; i++) {
        const toRotate = typeElements[i].getAttribute('data-type');
        const period = typeElements[i].getAttribute('data-period');
        if (toRotate) {
            new TypeWriter(typeElements[i], JSON.parse(toRotate), period);
        }
    }

    renderProjects();
    handleScrollAnimation();
    initForm();
});
