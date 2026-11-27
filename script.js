function showSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'flex' 
}

function hideSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'none' 
}

// -----------------------------------------------------------------------------------



const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;

            el.classList.add("animate");

            el.addEventListener("transitionend", () => {
                el.classList.add("animation-done");
            }, { once: true });

            observer.unobserve(el);
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(
    ".header-1, .hero-text-span, .period1, .hero-left p, .hero-cta-wrapper, .hero img, .features h1, .card, .projects h1, .cafe-image, .project1-text h1, .project1-text p, .project1-text a, .cta h1, .cta p, .cta-feature, .cta-btn-animation"
).forEach(el => {
    observer.observe(el);
});
