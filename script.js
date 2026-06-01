/**
 * JavaScript Interactions for Plombier Maroc
 * Handles: Sticky Header, Mobile Menu (Burger), Scrollspy, Reveal Animations, and Contact Form Simulation.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Header Functionality
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // 2. Mobile Menu Toggle (Burger Menu)
    const burgerMenu = document.getElementById('burger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burgerMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 3. ScrollSpy: Highlight active section in navigation
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 120; // offset for sticky header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // 4. Scroll Reveal Animations (Intersection Observer)
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once it has animated, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // trigger slightly before entering viewport
    });

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // 5. Interactive Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    const formContainer = document.getElementById('form-container');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Collect form data
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const city = document.getElementById('city').value;
            const serviceType = document.getElementById('service-type').value;
            const message = document.getElementById('message').value.trim();

            // Basic validation check
            if (!name || !phone || !city || !serviceType) {
                alert('يرجى ملء جميع الحقول المطلوبة التي تحمل علامة (*)');
                return;
            }

            // Change submit button state to loading
            const submitBtn = document.getElementById('form-submit-btn');
            const originalBtnText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> جاري إرسال طلبك...';

            // Simulate server request delay
            setTimeout(() => {
                // Success message box design
                formContainer.innerHTML = `
                    <div style="text-align: center; padding: 40px 20px; animation: fadeIn 0.5s ease-in-out;">
                        <div style="width: 80px; height: 80px; background-color: #d1fae5; color: #10b981; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; font-size: 40px; box-shadow: 0 4px 10px rgba(16, 185, 129, 0.2);">
                            <i class="fa-solid fa-circle-check"></i>
                        </div>
                        <h3 style="color: var(--primary); font-size: 26px; margin-bottom: 12px;">تم إرسال طلبك بنجاح!</h3>
                        <p style="color: var(--text-muted); font-size: 16px; margin-bottom: 30px; line-height: 1.8;">
                            شكراً لك يا <strong>${name}</strong>. لقد استلمنا تفاصيل طلبك لـ <strong>(${serviceType})</strong> في مدينة <strong>${city}</strong>.
                            <br>سيقوم فريق الدعم الفني لدينا بالاتصال بك على الرقم <strong>${phone}</strong> في غضون 15 دقيقة لتأكيد الموعد.
                        </p>
                        <a href="https://wa.me/212612345678?text=السلام%20عليكم%20أنا%20${encodeURIComponent(name)}%20لقد%20أرسلت%20طلباً%20عبر%20الموقع%20بخصوص%20${encodeURIComponent(serviceType)}" target="_blank" class="btn btn-primary" style="background-color: #25d366; border: none; box-shadow: 0 4px 15px rgba(37, 211, 102, 0.3);">
                            <i class="fa-brands fa-whatsapp"></i> تسريع الطلب عبر واتساب
                        </a>
                    </div>
                `;
            }, 1500);
        });
    }
});
