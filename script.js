document.addEventListener('DOMContentLoaded', function() {

    // Animate on Scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                // Animate skill bars when they become visible
                if (entry.target.classList.contains('skill-item')) {
                    const skillLevel = entry.target.querySelector('.skill-level');
                    skillLevel.style.width = skillLevel.parentElement.dataset.level || skillLevel.style.width;
                }
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });

    // For Skill bars, the width must be set directly for the animation to work correctly.
    // The previous observer only adds the class. Let's trigger the width change here.
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const skillBars = entry.target.querySelectorAll('.skill-level');
                skillBars.forEach(bar => {
                    bar.style.width = bar.getAttribute('style').split(':')[1].trim();
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const skillsSection = document.querySelector('#skills');
    if(skillsSection) {
        skillObserver.observe(skillsSection);
    }


    // Navbar scroll effect
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop && scrollTop > navbar.offsetHeight) {
            // Scroll Down
            navbar.style.top = '-80px'; // Hide navbar
        } else {
            // Scroll Up
            navbar.style.top = '0';
        }
        lastScrollTop = scrollTop;
    });

});