/**
 * Allen Rei Payumo - Portfolio Website Interactive Script
 * Created with focus on fluid transitions, accessibility, and modern performance.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Theme Configuration (Dark/Light Mode)
  // ==========================================
  const themeBtn = document.getElementById('theme-btn');
  const currentTheme = localStorage.getItem('theme') || 'dark'; // Dark is default from 60-30-10 spec

  // Set initial state
  document.documentElement.setAttribute('data-theme', currentTheme);

  themeBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    let nextTheme = theme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
  });


  // ==========================================
  // 2. Mobile Responsive Menu
  // ==========================================
  const menuBtn = document.getElementById('menu-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mainNav.classList.toggle('active');
  });

  // Close nav on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (mainNav.classList.contains('active') && !mainNav.contains(e.target) && !menuBtn.contains(e.target)) {
      mainNav.classList.remove('active');
    }
  });


  // ==========================================
  // 3. Scroll Reveal & Navigation Dots Tracking
  // ==========================================
  const sections = document.querySelectorAll('section');
  const sidebarDots = document.querySelectorAll('.sidebar-dot-container');
  const headerLinks = document.querySelectorAll('.nav-link');

  // Intersection Observer Options
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -40% 0px', // Center focused viewport trigger
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        
        // Update Sidebar Dots
        sidebarDots.forEach(container => {
          const target = container.getAttribute('data-target');
          if (target === `#${activeId}`) {
            container.classList.add('active');
          } else {
            container.classList.remove('active');
          }
        });

        // Update Header Links
        headerLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${activeId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        // Trigger reveal animations
        entry.target.classList.add('active');

        // Special handling for timeline entrance
        if (activeId === 'experience') {
          const timelineItems = entry.target.querySelectorAll('.timeline-item');
          timelineItems.forEach((item, index) => {
            setTimeout(() => {
              item.classList.add('active-scroll');
            }, index * 200); // Stagger timeline elements
          });
        }
      }
    });
  }, observerOptions);

  // Bind observer to all sections
  sections.forEach(section => {
    sectionObserver.observe(section);
    // Add base reveal class
    section.classList.add('reveal');
  });

  // Sidebar dots navigation click handler
  sidebarDots.forEach(container => {
    container.addEventListener('click', () => {
      const targetSelector = container.getAttribute('data-target');
      const targetElement = document.querySelector(targetSelector);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ==========================================
  // 4. Core Services Interactive Tabs
  // ==========================================
  const tabBtns = document.querySelectorAll('.service-tab-btn');
  const servicePanels = document.querySelectorAll('.service-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Set active button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show active panel
      servicePanels.forEach(panel => {
        if (panel.getAttribute('id') === targetTab) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });



  // ==========================================
  // 6. Testimonials Carousel Slider
  // ==========================================
  const slides = document.querySelectorAll('.testimonial-slide');
  const sliderDots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('prev-testimonial-btn');
  const nextBtn = document.getElementById('next-testimonial-btn');
  let currentSlideIndex = 0;
  let testimonialInterval;

  const showSlide = (index) => {
    // Wrap index range
    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    // Apply active classes
    slides.forEach((slide, idx) => {
      if (idx === currentSlideIndex) {
        slide.classList.add('active');
        slide.style.display = 'flex';
      } else {
        slide.classList.remove('active');
        slide.style.display = 'none';
      }
    });

    // Update navigation dots
    sliderDots.forEach((dot, idx) => {
      if (idx === currentSlideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const nextSlide = () => {
    showSlide(currentSlideIndex + 1);
  };

  const prevSlide = () => {
    showSlide(currentSlideIndex - 1);
  };

  // Autoplay Setup
  const startAutoplay = () => {
    testimonialInterval = setInterval(nextSlide, 8000); // 8 seconds per quote
  };

  const stopAutoplay = () => {
    clearInterval(testimonialInterval);
  };

  // Button Listeners
  nextBtn.addEventListener('click', () => {
    stopAutoplay();
    nextSlide();
    startAutoplay();
  });

  prevBtn.addEventListener('click', () => {
    stopAutoplay();
    prevSlide();
    startAutoplay();
  });

  // Navigation Dots click
  sliderDots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopAutoplay();
      const slideIdx = parseInt(dot.getAttribute('data-slide'), 10);
      showSlide(slideIdx);
      startAutoplay();
    });
  });

  // Initial setup for testimonial display
  showSlide(currentSlideIndex);
  startAutoplay();


  // ==========================================
  // 7. Contact Form Handling
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const originalBtnContent = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span> <svg class="animate-spin" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>`;

      // Get form values
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      // Submit form data via FormSubmit AJAX endpoint
      fetch('https://formsubmit.co/ajax/allenreipayumo@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          subject: subject,
          message: message
        })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success === 'true' || data.success === true) {
          // Success feedback
          submitBtn.innerHTML = `<span>Message Sent Successfully!</span>`;
          submitBtn.style.backgroundColor = '#10b981'; // Green accent
          contactForm.reset();
        } else {
          // Failure feedback
          submitBtn.innerHTML = `<span>Error: ${data.message || 'Submission failed'}</span>`;
          submitBtn.style.backgroundColor = '#ef4444'; // Red accent
        }
        
        // Reset button state
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnContent;
          submitBtn.style.backgroundColor = ''; // Restore original CSS variable values
        }, 3000);
      })
      .catch(error => {
        console.error('Error submitting form:', error);
        submitBtn.innerHTML = `<span>Error Submitting Message</span>`;
        submitBtn.style.backgroundColor = '#ef4444'; // Red accent
        
        // Reset button state
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnContent;
          submitBtn.style.backgroundColor = ''; // Restore original CSS variable values
        }, 3000);
      });
    });
  }

  // ==========================================
  // 8. Gallery Lightbox Modal Logic
  // ==========================================
  const modal = document.getElementById('gallery-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const modalImgContainer = document.getElementById('modal-image-container');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const galleryCards = document.querySelectorAll('.gallery-card');

  galleryCards.forEach(card => {
    // Set pointer cursor to show it's clickable
    card.style.cursor = 'pointer';
    
    card.addEventListener('click', () => {
      const tagText = card.querySelector('.gallery-card-tag').innerText;
      const titleText = card.querySelector('.gallery-card-title').innerText;
      const descText = card.querySelector('.gallery-card-desc').innerText;
      
      // Clone the media container (so we get the image or custom prompt textbox)
      const mediaElement = card.querySelector('.gallery-media').cloneNode(true);
      
      // Clear previous modal content
      modalImgContainer.innerHTML = '';
      
      // Adjust wrapper formatting if it's the prompt text area
      if (mediaElement.classList.contains('prompt-editor-container')) {
        modalImgContainer.classList.add('prompt-active');
      } else {
        modalImgContainer.classList.remove('prompt-active');
      }
      
      // Append cloned content to modal
      modalImgContainer.appendChild(mediaElement);
      
      // Set details
      modalTag.innerText = tagText;
      modalTitle.innerText = titleText;
      modalDesc.innerText = descText;
      
      // Show modal with animation
      modal.classList.add('show');
      document.body.style.overflow = 'hidden'; // Lock background scrolling
    });
  });

  // Close Modal triggers
  const closeModal = () => {
    modal.classList.remove('show');
    document.body.style.overflow = ''; // Restore background scroll
  };

  closeModalBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeModal();
    }
  });

  // ==========================================
  // Interactive Neural Network Particle Background
  // ==========================================
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Responsive configuration
    const isMobile = width < 768;
    const maxParticles = isMobile ? 25 : 55;
    const connectionDist = isMobile ? 80 : 125;

    // Mouse coordinates tracking
    let mouse = { x: null, y: null, radius: 160 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.45; // very slow movements
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce borders
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse attraction/push
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            // Soft attraction pull
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 0.4;
            this.y += (dy / dist) * force * 0.4;
          }
        }
      }

      draw() {
        const theme = document.documentElement.getAttribute('data-theme') || 'dark';
        ctx.fillStyle = theme === 'dark' ? 'rgba(13, 148, 136, 0.45)' : 'rgba(13, 148, 136, 0.22)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      const lineColor = theme === 'dark' ? 'rgba(13, 148, 136, 0.08)' : 'rgba(13, 148, 136, 0.04)';

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.35;
            ctx.strokeStyle = lineColor.replace(/[^,]+(?=\))/, alpha);
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    // Resize handling (throttled)
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        init();
      }, 200);
    });

    // Visibility Observer to stop draw loops when page is inactive
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        animate();
      }
    });

    // Start
    init();
    animate();
  }

  // ==========================================
  // 9. Surprise Me Floating Button & Modal
  // ==========================================
  const surpriseQuotes = [
    "You don't have to see the whole staircase, just take the next step. Every massive achievement is just a string of small, consistent efforts.",
    "The pressure you're feeling right now isn't there to break you; it’s shaping you into something unshakeable. Keep pushing.",
    "A delay or a detour isn't a dead end. It’s just preparation for a much bigger, much better comeback.",
    "Mistakes aren't losses; they are data. You are smarter, sharper, and more experienced today than you were yesterday.",
    "If it were easy, everyone would do it. The fact that you are still showing up, still trying, and still fighting says everything about your character.",
    "Your hard work doesn't go unnoticed. Even on the days when the applause is silent, the foundation you are building is real and lasting.",
    "Be proud of how hard you are working for the things you want. Your dedication is rare, and it will pay off.",
    "You are managing more than people realize, and you are handling it with more grace than you give yourself credit for.",
    "The late nights, the early mornings, and the quiet sacrifices—they are all compounding into your future success. Trust the process.",
    "Look back at where you started. You've already overcome the exact things you thought would stop you. You’ve got this, too.",
    "Great things take time, and you are building something substantial. Don't let a temporary slow day make you forget your big picture vision.",
    "You are capable of handling hard things. Trust your instincts, trust your experience, and remember why you started.",
    "The world needs your specific perspective and energy. Nobody else can build it, say it, or do it quite like you can.",
    "You don't need a perfect plan to move forward; you just need the courage to keep executing. Clarity comes from action.",
    "Your ambition isn't a burden; it's a blueprint. Keep holding yourself to a higher standard.",
    "Rest is part of the strategy, not a sign of weakness. Give yourself permission to pause, reset, and return stronger tomorrow.",
    "Success isn't just about the final destination; it's about honoring the resilience it takes to navigate the journey. You're doing great.",
    "You are more than your productivity, your output, or your business. Take a breath—you are doing an incredible job.",
    "Not every day will yield a massive win, and that is completely okay. Surviving the tough days is a victory in itself.",
    "You've survived 100% of your hardest days so far. Take a moment to appreciate how far you’ve come, then keep moving forward."
  ];

  const surpriseFab = document.getElementById('surprise-fab');
  const surpriseModal = document.getElementById('surprise-modal');
  const closeSurpriseBtn = document.getElementById('close-surprise-modal');
  const surpriseQuoteText = document.getElementById('surprise-quote-text');
  const surpriseNextBtn = document.getElementById('surprise-next-btn');

  let lastQuoteIndex = -1;

  const getRandomQuote = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * surpriseQuotes.length);
    } while (randomIndex === lastQuoteIndex && surpriseQuotes.length > 1);
    
    lastQuoteIndex = randomIndex;
    return surpriseQuotes[randomIndex];
  };

  const showSurpriseModal = () => {
    surpriseQuoteText.innerText = getRandomQuote();
    surpriseModal.classList.add('show');
    document.body.style.overflow = 'hidden';
  };

  const closeSurpriseModal = () => {
    surpriseModal.classList.remove('show');
    const galleryModal = document.getElementById('gallery-modal');
    if (!galleryModal || !galleryModal.classList.contains('show')) {
      document.body.style.overflow = '';
    }
  };

  if (surpriseFab && surpriseModal) {
    surpriseFab.addEventListener('click', showSurpriseModal);
    closeSurpriseBtn.addEventListener('click', closeSurpriseModal);
    
    surpriseNextBtn.addEventListener('click', () => {
      surpriseQuoteText.style.opacity = '0';
      surpriseQuoteText.style.transform = 'scale(0.98)';
      
      setTimeout(() => {
        surpriseQuoteText.innerText = getRandomQuote();
        surpriseQuoteText.style.opacity = '1';
        surpriseQuoteText.style.transform = 'scale(1)';
      }, 200);
    });

    surpriseModal.addEventListener('click', (e) => {
      if (e.target === surpriseModal) {
        closeSurpriseModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && surpriseModal.classList.contains('show')) {
        closeSurpriseModal();
      }
    });
  }

});
