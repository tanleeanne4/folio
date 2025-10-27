// Smooth scrolling for navigation links
document.querySelectorAll('nav a, .btn').forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        nav.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        nav.style.background = 'white';
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Simulate form submission
        alert(`Thank you for your message, ${name}! This is a demo form, so no message was actually sent.`);
        
        // Reset form
        this.reset();
    });
}

// Add animation on scroll
const animateOnScroll = function() {
    const elements = document.querySelectorAll('.interest-card, .timeline-item, .stat, .about-text p');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = element.classList.contains('interest-card') ? 
                'translateY(0)' : element.classList.contains('stat') ? 
                'translateY(0)' : 'translateX(0)';
        }
    });
};

// Set initial styles for animation
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.interest-card, .timeline-item, .stat, .about-text p');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transition = 'all 0.8s ease';
        
        if (element.classList.contains('interest-card')) {
            element.style.transform = 'translateY(50px)';
        } else if (element.classList.contains('stat')) {
            element.style.transform = 'translateY(30px)';
        } else if (element.classList.contains('timeline-item')) {
            if (element.querySelector('.timeline-content').offsetLeft > 50) {
                element.style.transform = 'translateX(50px)';
            } else {
                element.style.transform = 'translateX(-50px)';
            }
        } else {
            element.style.transform = 'translateY(20px)';
        }
    });
    
    // Run once on load
    animateOnScroll();
});

// Run on scroll
window.addEventListener('scroll', animateOnScroll);

// Update copyright year
document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector('footer p');
    if (footerYear) {
        footerYear.innerHTML = footerYear.innerHTML.replace('2023', currentYear);
    }
});