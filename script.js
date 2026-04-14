// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Connect GSAP ScrollTrigger to Lenis
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

document.addEventListener('mousemove', (e) => {
  // Move dot instantly
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
  
  // Follow with ring smoothly
  cursorRing.style.transform = `translate(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%))`;
});

// Hover states for cursor
const hoverElements = document.querySelectorAll('a, button, .bento-card, .project-card, .process-step');
hoverElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.classList.add('hovering');
    cursorRing.classList.add('hovering');
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.classList.remove('hovering');
    cursorRing.classList.remove('hovering');
  });
});

// Preloader Logic
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  const letters = document.querySelectorAll('.preloader-text span');
  
  const tl = gsap.timeline();
  
  tl.to(letters, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out"
  })
  .to(".preloader-line", {
    opacity: 0,
    duration: 0.3
  })
  .to(".preloader-svg", {
    opacity: 0,
    duration: 0.3
  }, "<")
  .to(letters, {
    y: -40,
    opacity: 0,
    duration: 0.5,
    stagger: 0.05,
    ease: "power3.in"
  }, "+=0.2")
  .to(preloader, {
    yPercent: -100,
    duration: 0.8,
    ease: "power4.inOut"
  })
  .from(".hero-title .word", {
    y: "120%",
    duration: 1,
    stagger: 0.2,
    ease: "power4.out"
  }, "-=0.2");
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  
  if (mobileMenu.classList.contains('active')) {
    // Disable smooth scroll temporarily
    lenis.stop();
  } else {
    lenis.start();
  }
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    lenis.start();
  });
});

// Magnetic Buttons
const magneticBtns = document.querySelectorAll('.btn-magnetic');
magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.4,
      ease: "power2.out"
    });
  });
  
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.3)"
    });
  });
});

// Number Counter Animation
gsap.utils.toArray('.count-up').forEach(counter => {
  ScrollTrigger.create({
    trigger: counter,
    start: "top 80%",
    once: true,
    onEnter: () => {
      const target = parseInt(counter.getAttribute('data-target'));
      let obj = { val: 0 };
      
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          counter.innerText = Math.floor(obj.val) + (target === 50 || target === 5 ? "+" : "");
        }
      });
    }
  });
});

// Scroll Reveal Animations
gsap.utils.toArray('.gs-reveal').forEach(elem => {
  gsap.from(elem, {
    scrollTrigger: {
      trigger: elem,
      start: "top 85%",
    },
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });
});

gsap.utils.toArray('.gs-reveal-left').forEach(elem => {
  gsap.from(elem, {
    scrollTrigger: {
      trigger: elem,
      start: "top 80%",
    },
    x: -40,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });
});

gsap.utils.toArray('.gs-reveal-right').forEach(elem => {
  gsap.from(elem, {
    scrollTrigger: {
      trigger: elem,
      start: "top 80%",
    },
    x: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });
});

// Staggered reveals for grid items
ScrollTrigger.batch('.gs-reveal-up', {
  onEnter: batch => gsap.from(batch, {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out"
  }),
  start: "top 85%"
});

// Process Timeline Animation
const timelineFill = document.querySelector('.timeline-line-fill');
if (timelineFill) {
  gsap.to(timelineFill, {
    scrollTrigger: {
      trigger: ".process-timeline",
      start: "top center",
      end: "bottom center",
      scrub: 1
    },
    height: "100%",
    ease: "none"
  });
}

// Portfolio Horizontal Drag/Scroll
const portfolioTrack = document.querySelector('.portfolio-track');
if (portfolioTrack) {
  let isDown = false;
  let startX;
  let scrollLeft;

  portfolioTrack.addEventListener('mousedown', (e) => {
    isDown = true;
    portfolioTrack.style.cursor = 'grabbing';
    startX = e.pageX - portfolioTrack.offsetLeft;
    scrollLeft = portfolioTrack.scrollLeft;
  });
  
  portfolioTrack.addEventListener('mouseleave', () => {
    isDown = false;
    portfolioTrack.style.cursor = 'grab';
  });
  
  portfolioTrack.addEventListener('mouseup', () => {
    isDown = false;
    portfolioTrack.style.cursor = 'grab';
  });
  
  portfolioTrack.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - portfolioTrack.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    portfolioTrack.scrollLeft = scrollLeft - walk;
  });
}

// Testimonials Carousel
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.testimonial-dots button');
let currentIndex = 0;

function showTestimonial(index) {
  testimonials.forEach(t => t.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  
  testimonials[index].classList.add('active');
  dots[index].classList.add('active');
  
  // Fade in animation
  gsap.fromTo(testimonials[index], 
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
  );
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentIndex = index;
    showTestimonial(currentIndex);
  });
});

// Auto rotate testimonials
setInterval(() => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
}, 6000);

// Form Handle Group Focus Styling
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
formInputs.forEach(input => {
  input.addEventListener('change', () => {
    if(input.value.trim() !== '') {
      input.parentElement.classList.add('has-value');
    } else {
      input.parentElement.classList.remove('has-value');
    }
  });
});

// Form Submission (Simulated)
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('.btn-submit .btn-text');
    const originalText = submitBtn.innerText;
    
    submitBtn.innerText = 'Sending...';
    
    // Simulate network request
    setTimeout(() => {
      contactForm.style.display = 'none';
      formSuccess.classList.add('show');
      
      gsap.from(formSuccess, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out"
      });
    }, 1500);
  });
}
