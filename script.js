// FORZA RESET AL CARICAMENTO
if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
window.onbeforeunload = () => window.scrollTo(0, 0);
window.scrollTo(0, 0);

// CUSTOM CURSOR
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, .glass-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

// PROGRESS BAR
window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalScroll) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';
});

// MATH HELPER
function getScrollProgress(scrollY, startY, endY) {
    return Math.max(0, Math.min((scrollY - startY) / (endY - startY), 1));
}

// TYPING EFFECT - NUOVO TESTO PROFESSIONALE
const typingText = document.getElementById('typing-text');
const phrases = ["Enrico Jacopo Fracasso.", "Systems Developer.", "Logic & Automation."];
let pIndex = 0; let cIndex = 0; let isDeleting = false;
const blinkHtml = '<span class="cursor-blink">|</span>';

typingText.innerHTML = blinkHtml;

function type() {
    const currentPhrase = phrases[pIndex];
    if (isDeleting) cIndex--; else cIndex++;
    
    typingText.innerHTML = currentPhrase.substring(0, cIndex) + blinkHtml;
    
    let speed = isDeleting ? 30 : 70;
    if (!isDeleting && cIndex === currentPhrase.length) {
        speed = 2500; isDeleting = true;
    } else if (isDeleting && cIndex === 0) {
        isDeleting = false; pIndex = (pIndex + 1) % phrases.length; speed = 500;
    }
    setTimeout(type, speed);
}
setTimeout(type, 500);

// SCROLL ENGINE ROBUSTO
window.addEventListener('scroll', () => {
    const scroll = window.scrollY;
    const vh = window.innerHeight;

    // 1. Hero Fade
    const heroSticky = document.querySelector('.hero .sticky-wrapper');
    const heroProgress = getScrollProgress(scroll, 0, vh);
    heroSticky.style.opacity = 1 - heroProgress;
    heroSticky.style.transform = `scale(${1 - (heroProgress * 0.1)})`;

    // 2. Vision Reveal 
    const vision = document.querySelector('.vision');
    const vStart = vision.offsetTop;
    const vProgress = getScrollProgress(scroll, vStart, vStart + vh);
    
    document.querySelectorAll('.text-reveal span').forEach((span, index) => {
        const delay = index * 0.2; 
        const lineProgress = Math.max(0, Math.min((vProgress - delay) * 2.5, 1));
        span.style.color = `rgba(255, 255, 255, ${0.05 + (lineProgress * 0.95)})`;
        span.style.filter = `blur(${(1 - lineProgress) * 4}px)`;
        if (lineProgress > 0.8) span.style.textShadow = "0 0 20px rgba(255,255,255,0.3)";
        else span.style.textShadow = "none";
    });

    // 3. Architecture Holograms
    const arch = document.querySelector('.architecture');
    const aStart = arch.offsetTop;
    const aProgress = getScrollProgress(scroll, aStart, aStart + vh);
    
    document.querySelectorAll('.stat-hologram').forEach((holo, index) => {
        const delay = index * 0.2;
        const holoProgress = Math.max(0, Math.min((aProgress - delay) * 3, 1));
        holo.style.opacity = holoProgress;
        holo.style.transform = `translateX(${(1 - holoProgress) * 50}px)`;
    });
});

// INTERSECTION OBSERVER PER LA SEZIONE PROCESS
const observerOptions = { threshold: 0.2 };
const processObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.step-reveal').forEach(step => {
    processObserver.observe(step);
});

// 3D BENTO TILT
document.querySelectorAll('.bento-item.glass-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        if (window.innerWidth <= 900) return; 
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const multiplier = 15;
        const xRotate = (-y / rect.height) * multiplier;
        const yRotate = (x / rect.width) * multiplier;
        
        card.style.transform = `perspective(1000px) rotateX(${xRotate}deg) rotateY(${yRotate}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.zIndex = "20";
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        card.style.zIndex = "1";
    });
});