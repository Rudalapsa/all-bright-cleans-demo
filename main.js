
lucide.createIcons();


const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}


document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});


gsap.registerPlugin(ScrollTrigger);


const revealElements = document.querySelectorAll('.gs-reveal');
revealElements.forEach((el) => {
    gsap.fromTo(el, 
        { y: 40, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});


const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('shadow-sm');
    } else {
        navbar.classList.remove('shadow-sm');
    }
});


const slider = document.querySelector('.ba-slider');
const afterImage = document.getElementById('ba-after');
const sliderHandle = document.getElementById('ba-handle');

if (slider && afterImage && sliderHandle) {
    let isDragging = false;

    const moveSlider = (e) => {
        if (!isDragging) return;
        
        const rect = slider.getBoundingClientRect();
        let x = (e.clientX || e.touches[0].clientX) - rect.left;
        

        x = Math.max(0, Math.min(x, rect.width));
        
        const percent = (x / rect.width) * 100;
        

        afterImage.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
        sliderHandle.style.left = `${percent}%`;
    };


    sliderHandle.addEventListener('mousedown', () => { isDragging = true; });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', moveSlider);


    sliderHandle.addEventListener('touchstart', () => { isDragging = true; }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });
    window.addEventListener('touchmove', moveSlider, { passive: true });
}
