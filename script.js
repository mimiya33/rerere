// GSAP Animations for StartHub Website
document.addEventListener('DOMContentLoaded', function() {
    
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP is not loaded');
        return;
    }
    
    console.log('GSAP loaded successfully');
    
    // main section entrance animation !!!!hero를 main으로 바꿈!!!!
    const mainTimeline = gsap.timeline({ delay: 0.5 });
    
    mainTimeline
        .from('.badge', { opacity: 0, y: 30, duration: 0.8, ease: "power2.out" })
        .from('.main-subtitle', { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" }, "-=0.5")
        .from('.main-title', { opacity: 0, y: 40, duration: 1, ease: "power2.out" }, "-=0.4")
        .from('.main-description', { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" }, "-=0.6")
        .from('.main-buttons', { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" }, "-=0.4")
        .from('.main-image', { opacity: 0, scale: 0.9, duration: 1, ease: "power2.out" }, "-=0.8");
    
    // // Person illustration animation
    // gsap.from('.person-illustration', {
    //     opacity: 0,
    //     y: 50,
    //     duration: 1.2,
    //     ease: "bounce.out",
    //     delay: 1.5
    // });
    
    //로티애니
    lottie.loadAnimation({
      container: document.getElementById('lottie-container'), // 애니메이션이 들어갈 div
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'lottie/women.json' // json 파일 경로
    });

    // Floating icons animation
    gsap.from('.icon', {
        opacity: 0,
        scale: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: "back.out(1.7)",
        delay: 2
    });
    
    // Simple scroll-based animations using timeouts for better compatibility
    const animateOnScroll = () => {
        // Companies logos animation
        setTimeout(() => {
            const companiesSection = document.querySelector('.companies-section-outside');
            if (companiesSection) {
                gsap.from('.companies-section-outside .logo-item', {
                    opacity: 0,
                    y: 30,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power2.out"
                });
            }
        }, 3000);
        
        // Stats counter animation
        setTimeout(() => {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                if (target) {
                    gsap.to(stat, {
                        textContent: target,
                        duration: 2,
                        ease: "power2.out",
                        snap: { textContent: 1 }
                    });
                }
            });
        }, 4000);
        
        // Feature cards animation
        setTimeout(() => {
            gsap.from('.feature-item', {
                opacity: 0,
                y: 50,
                duration: 1,
                stagger: 0.3,
                ease: "power2.out"
            });
        }, 5000);
        
        // Work items animation -   카드 안보이게 되는 애니메이션
        // setTimeout(() => {
        //     gsap.from('.work-item', {
        //         opacity: 0,
        //         scale: 0.8,
        //         duration: 1,
        //         stagger: 0.2,
        //         ease: "back.out(1.7)"
        //     });
        // }, 6000);
        
        // Testimonials animation
        // setTimeout(() => {
        //     gsap.from('.testimonial-item', {
        //         opacity: 0,
        //         y: 30,
        //         duration: 0.8,
        //         stagger: 0.2,
        //         ease: "power2.out"
        //     });
        // }, 7000);
        
        // Section titles animation

        
        
        // 타이틀 애니메이션
        setTimeout(() => {
            gsap.from('.section-title, .success-title, .brand-title, .process-title, .works-title, .testimonials-title, .cta-title', {
                opacity: 0,
                y: 40,
                duration: 1,
                stagger: 0.3,
                ease: "power2.out"
            });
        }, 2000);
    };
    
    // Hover animations for buttons
    const setupButtonHovers = () => {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                gsap.to(this, { scale: 1.05, duration: 0.3, ease: "power2.out" });
            });
            
            button.addEventListener('mouseleave', function() {
                gsap.to(this, { scale: 1, duration: 0.3, ease: "power2.out" });
            });
        });
    };
    
    // Hover animations for cards - 퍼블리싱, 디자인 카드
    const setupCardHovers = () => {
        const cards = document.querySelectorAll('.work-item, .testimonial-item');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                gsap.to(this, { y: -10, duration: 0.3, ease: "power2.out" });
            });
            
            card.addEventListener('mouseleave', function() {
                gsap.to(this, { y: 0, duration: 0.3, ease: "power2.out" });
            });
        });
    };
    
    // Tag hover animations
    const setupTagHovers = () => {
        const tags = document.querySelectorAll('.tag, .service-tag');
        tags.forEach(tag => {
            tag.addEventListener('mouseenter', function() {
                gsap.to(this, { scale: 1.1, duration: 0.2, ease: "power2.out" });
            });
            
            tag.addEventListener('mouseleave', function() {
                gsap.to(this, { scale: 1, duration: 0.2, ease: "power2.out" });
            });
        });
    };
    
    // Logo hover effect - 완
    const setupLogoHover = () => {
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.addEventListener('mouseenter', function() {
                gsap.to('.grid-icon', { rotation: 180, duration: 0.3, ease: "power2.out" });
            });
            
            logo.addEventListener('mouseleave', function() {
                gsap.to('.grid-icon', { rotation: 0, duration: 0.3, ease: "power2.out" });
            });
        }
    };
    
    // Social icons hover effect
    const setupSocialHovers = () => {
        const socialIcons = document.querySelectorAll('.social-icon');
        socialIcons.forEach(icon => {
            icon.addEventListener('mouseenter', function() {
                gsap.to(this, { scale: 1.2, duration: 0.2, ease: "power2.out" });
            });
            
            icon.addEventListener('mouseleave', function() {
                gsap.to(this, { scale: 1, duration: 0.2, ease: "power2.out" });
            });
        });
    };
    
    // Navbar scroll effect
    const setupNavbarScroll = () => {
        let lastScroll = 0;
        const navbar = document.querySelector('.header');
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                if (currentScroll > lastScroll && currentScroll > 200) {
                    // Scrolling down
                    gsap.to(navbar, { y: -100, duration: 0.3, ease: "power2.out" });
                } else {
                    // Scrolling up
                    gsap.to(navbar, { y: 0, duration: 0.3, ease: "power2.out" });
                }
            }
            
            lastScroll = currentScroll;
        });
    };
    
    // Smooth scrolling for navigation links
    const setupSmoothScroll = () => {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    };
    
    // Initialize all animations and interactions
    animateOnScroll();
    setupButtonHovers();
    setupCardHovers();
    setupTagHovers();
    setupLogoHover();
    setupSocialHovers();
    setupNavbarScroll();
    setupSmoothScroll();
    
    // Body fade in
    gsap.to('body', { opacity: 1, duration: 0.5, ease: "power2.out" });
    
    console.log('StartHub GSAP animations initialized successfully!');
});