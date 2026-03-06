// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Simple entrance animations (Observer pattern for performance)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-delay, .reveal-delay-2, .service-card').forEach(el => {
    observer.observe(el);
});

// Add CSS classes for animations via JS for simplicity
const style = document.createElement('style');
style.textContent = `
    .reveal, .reveal-delay, .reveal-delay-2 {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
    }
    .reveal-delay { transition-delay: 0.2s; }
    .reveal-delay-2 { transition-delay: 0.4s; }
    
    .in-view {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
