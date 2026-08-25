/**
 * ============================================================================
 * ECONEST – SUSTAINABLE LIVING
 * Interactive JavaScript Engine (script.js)
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DYNAMIC YEAR
  // --------------------------------------------------------------------------
  const currentYearEl = document.getElementById('current-year');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // 2. STICKY NAVBAR & SCROLL SHADOW
  // --------------------------------------------------------------------------
  const siteHeader = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  const handleScroll = () => {
    const scrollY = window.scrollY;
    
    // Header shadow on scroll
    if (scrollY > 20) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollY > 380) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. MOBILE DRAWER NAVIGATION
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta-btn');

  const openMobileMenu = () => {
    hamburgerBtn.classList.add('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    drawerOverlay.classList.add('is-open');
    drawerOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    hamburgerBtn.classList.remove('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    drawerOverlay.classList.remove('is-open');
    drawerOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeMobileMenu);
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeMobileMenu);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ESC key to close mobile drawer or modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        closeMobileMenu();
      }
      closeModal();
    }
  });

  // --------------------------------------------------------------------------
  // 4. ACTIVE SECTION SCROLL SPY (IntersectionObserver)
  // --------------------------------------------------------------------------
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -65% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${currentId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });

          // Sync mobile links too
          mobileNavLinks.forEach(link => {
            if (link.getAttribute('href') === `#${currentId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));
  }

  // --------------------------------------------------------------------------
  // 5. ANIMATED IMPACT COUNTER
  // --------------------------------------------------------------------------
  const counterElements = document.querySelectorAll('.counter-number');
  let countersAnimated = false;

  const animateCounters = () => {
    counterElements.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const divisor = parseInt(el.getAttribute('data-divisor'), 10) || 1;
      const duration = 1800; // ms
      const frameRate = 1000 / 60;
      const totalFrames = Math.round(duration / frameRate);
      let frame = 0;

      const counterInterval = setInterval(() => {
        frame++;
        // Ease-out cubic calculation
        const progress = frame / totalFrames;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.round(target * easeOut);

        if (divisor > 1) {
          const displayVal = Math.round(currentCount / divisor);
          el.textContent = `${displayVal}${suffix}`;
        } else {
          el.textContent = `${currentCount}${suffix}`;
        }

        if (frame >= totalFrames) {
          clearInterval(counterInterval);
          if (divisor > 1) {
            el.textContent = `${Math.round(target / divisor)}${suffix}`;
          } else {
            el.textContent = `${target}${suffix}`;
          }
        }
      }, frameRate);
    });
  };

  const impactSection = document.getElementById('impact');
  if (impactSection && 'IntersectionObserver' in window) {
    const impactObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          impactObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    impactObserver.observe(impactSection);
  }

  // --------------------------------------------------------------------------
  // 6. FAQ ACCORDION
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answerPanel = item.querySelector('.faq-answer');

    if (!questionBtn || !answerPanel) return;

    questionBtn.addEventListener('click', () => {
      const isExpanded = questionBtn.getAttribute('aria-expanded') === 'true';

      // Close other open accordion items for clean accordion UX
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          const otherBtn = otherItem.querySelector('.faq-question');
          const otherPanel = otherItem.querySelector('.faq-answer');
          if (otherBtn && otherPanel && otherBtn.getAttribute('aria-expanded') === 'true') {
            otherBtn.setAttribute('aria-expanded', 'false');
            otherItem.classList.remove('is-active');
            otherPanel.style.maxHeight = '0px';
          }
        }
      });

      // Toggle current item
      if (isExpanded) {
        questionBtn.setAttribute('aria-expanded', 'false');
        item.classList.remove('is-active');
        answerPanel.style.maxHeight = '0px';
      } else {
        questionBtn.setAttribute('aria-expanded', 'true');
        item.classList.add('is-active');
        answerPanel.style.maxHeight = answerPanel.scrollHeight + 'px';
      }
    });
  });

  // Re-adjust max-height on window resize for active FAQ items
  window.addEventListener('resize', () => {
    faqItems.forEach(item => {
      if (item.classList.contains('is-active')) {
        const answerPanel = item.querySelector('.faq-answer');
        if (answerPanel) {
          answerPanel.style.maxHeight = answerPanel.scrollHeight + 'px';
        }
      }
    });
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 7. SUSTAINABILITY TIPS CATEGORY FILTER
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.tips-filter-bar .filter-btn');
  const tipCards = document.querySelectorAll('.tips-grid .tip-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      tipCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 8. INTERACTIVE PLEDGE ACTION BUTTONS & TOASTS
  // --------------------------------------------------------------------------
  const pledgeButtons = document.querySelectorAll('.btn-pledge-action');

  pledgeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const isPledged = btn.classList.contains('pledged');
      const cardTitle = btn.closest('.tip-card').querySelector('.tip-title').textContent.trim();

      if (isPledged) {
        btn.classList.remove('pledged');
        btn.innerHTML = `<span class="pledge-icon">🌱</span><span class="pledge-text">I'll Try This</span>`;
        showToast(`Action removed: "${cardTitle}"`, 'info');
      } else {
        btn.classList.add('pledged');
        btn.innerHTML = `<span class="pledge-icon">✅</span><span class="pledge-text">Pledged!</span>`;
        showToast(`🌱 Great job! You pledged to: "${cardTitle}"`, 'success');
      }
    });
  });

  // --------------------------------------------------------------------------
  // 9. TOAST NOTIFICATION SYSTEM
  // --------------------------------------------------------------------------
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, type = 'success') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = '🌱';
    if (type === 'info') icon = 'ℹ️';
    if (type === 'error') icon = '⚠️';

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-msg">${message}</span>
    `;

    toastContainer.appendChild(toast);

    // Trigger enter transition
    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });

    // Auto dismiss after 3.8s
    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => {
        if (toastContainer.contains(toast)) {
          toastContainer.removeChild(toast);
        }
      }, 300);
    }, 3800);
  }

  // --------------------------------------------------------------------------
  // 10. MODAL POPUP SYSTEM (Solution Details & Starter Eco Pledge)
  // --------------------------------------------------------------------------
  const modalBackdrop = document.getElementById('generic-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBodyContent = document.getElementById('modal-body-content');
  const solutionModalBtns = document.querySelectorAll('.open-solution-modal-btn');
  const ctaStartModalBtn = document.getElementById('cta-start-modal-btn');

  const solutionDetailsData = {
    home: {
      badge: 'Home & Energy Guide',
      title: 'Sustainable Home Architecture & Habits',
      desc: 'Creating an eco-friendly living space doesn’t require costly full renovations. Small alterations to temperature habits, lighting, and non-toxic materials yield substantial long-term gains.',
      steps: [
        'Eliminate phantom power loads by switching entertainment appliances to smart power strips.',
        'Replace chemical cleaners with effective DIY solutions using vinegar, baking soda, and essential oils.',
        'Install inexpensive aerators on kitchen and bathroom taps to reduce water flow by 30% without losing pressure.'
      ],
      impact: 'Reduces up to 450 kg of CO2e annually per household.'
    },
    travel: {
      badge: 'Green Mobility Guide',
      title: 'Eco-Friendly Transportation Solutions',
      desc: 'Transportation accounts for nearly 27% of greenhouse gas emissions. Rethinking your daily commute creates immediate environmental and health improvements.',
      steps: [
        'Adopt the "Active 2-Mile" rule: Walk, jog, or cycle for any errands under two miles.',
        'Organize weekly office carpools or combine multiple errand drives into a single consolidated trip.',
        'Maintain proper tire pressure and smooth acceleration habits to boost fuel efficiency by 10-15%.'
      ],
      impact: 'Saves an average of 1.2 tons of carbon emissions each year.'
    },
    consumption: {
      badge: 'Mindful Consumerism Guide',
      title: 'Responsible Consumption & Circular Fashion',
      desc: 'Conscious buying prioritizes durability, ethical supply chains, and mindful needs assessment over transient impulse purchases.',
      steps: [
        'Implement the 30-Day Rule before buying non-essential items to avoid impulsive consumer waste.',
        'Prioritize thrift stores, local clothing swap events, and garment repair workshops.',
        'Choose items made with natural, biodegradable, or easily recyclable mono-materials.'
      ],
      impact: 'Diverts over 30 kg of textile and packaging waste from local landfills.'
    },
    waste: {
      badge: 'Zero Waste Framework',
      title: 'Practical Waste Reduction & Composting',
      desc: 'A zero-waste mindset focuses on refusal, reduction, and creative reuse before relying on recycling as a final recourse.',
      steps: [
        'Start an odor-free indoor countertop compost bucket for fruit peels, coffee grounds, and food scraps.',
        'Swap single-use plastic wrap with reusable beeswax wraps, silicone bowl lids, or glass jars.',
        'Shop at zero-packaging bulk dispensaries using your own cloth produce bags.'
      ],
      impact: 'Cuts household landfill contribution by up to 50% within 3 months.'
    }
  };

  const openModal = (contentHtml) => {
    if (!modalBackdrop || !modalBodyContent) return;
    modalBodyContent.innerHTML = contentHtml;
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  // Bind Solution "Learn More" buttons
  solutionModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-solution-type');
      const data = solutionDetailsData[type];
      if (!data) return;

      const html = `
        <span class="modal-badge">${data.badge}</span>
        <h3 class="modal-title">${data.title}</h3>
        <p class="modal-desc">${data.desc}</p>
        
        <div class="modal-step-list">
          ${data.steps.map((step, idx) => `
            <div class="modal-step-item">
              <span class="modal-step-icon">0${idx + 1}.</span>
              <span>${step}</span>
            </div>
          `).join('')}
        </div>

        <div style="background-color: var(--primary-tint); padding: 14px 18px; border-radius: var(--radius-md); font-size: 0.9rem; font-weight: 600; color: var(--primary-dark); margin-bottom: 24px;">
          📊 Estimated Environmental Impact: ${data.impact}
        </div>

        <button class="btn btn-primary btn-block" id="modal-ask-btn">
          Ask a Question on this Topic
        </button>
      `;

      openModal(html);

      // Event listener for the generated question button
      setTimeout(() => {
        const askBtn = document.getElementById('modal-ask-btn');
        if (askBtn) {
          askBtn.addEventListener('click', () => {
            closeModal();
            const contactSec = document.getElementById('contact');
            if (contactSec) {
              contactSec.scrollIntoView({ behavior: 'smooth' });
            }
            const subjectSelect = document.getElementById('contact-subject');
            if (subjectSelect) {
              subjectSelect.value = 'solutions';
            }
          });
        }
      }, 50);
    });
  });

  // Bind CTA "Get Started" button
  if (ctaStartModalBtn) {
    ctaStartModalBtn.addEventListener('click', () => {
      const html = `
        <span class="modal-badge">🌿 Quick Start Pledge</span>
        <h3 class="modal-title">Your 7-Day Eco Starter Checklist</h3>
        <p class="modal-desc">Select 2 or more micro-actions to begin your sustainable journey this week:</p>
        
        <div class="modal-step-list" id="modal-checklist">
          <label class="modal-step-item" style="cursor: pointer;">
            <input type="checkbox" style="width: 18px; height: 18px; accent-color: var(--primary); margin-top: 2px;" checked />
            <span>Carry a reusable water bottle & tote bag every day.</span>
          </label>
          <label class="modal-step-item" style="cursor: pointer;">
            <input type="checkbox" style="width: 18px; height: 18px; accent-color: var(--primary); margin-top: 2px;" checked />
            <span>Switch off taps while brushing teeth & wash laundry on cold.</span>
          </label>
          <label class="modal-step-item" style="cursor: pointer;">
            <input type="checkbox" style="width: 18px; height: 18px; accent-color: var(--primary); margin-top: 2px;" />
            <span>Dedicate one weekday to meatless / plant-forward meals.</span>
          </label>
          <label class="modal-step-item" style="cursor: pointer;">
            <input type="checkbox" style="width: 18px; height: 18px; accent-color: var(--primary); margin-top: 2px;" />
            <span>Unplug unused chargers and idle electronics before sleeping.</span>
          </label>
        </div>

        <button class="btn btn-primary btn-block" id="modal-save-pledge-btn">
          Confirm My Starter Habits
        </button>
      `;

      openModal(html);

      // Event listener for the generated button
      setTimeout(() => {
        const saveBtn = document.getElementById('modal-save-pledge-btn');
        if (saveBtn) {
          saveBtn.addEventListener('click', () => {
            closeModal();
            showToast('🎉 Congratulations! Your 7-day sustainable living pledge is set!', 'success');
          });
        }
      }, 50);
    });
  }

  // --------------------------------------------------------------------------
  // 11. CONTACT FORM VALIDATION & INTERACTIVE FEEDBACK
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const statusBanner = document.getElementById('form-status-banner');
  const charCounter = document.getElementById('char-counter');
  const messageInput = document.getElementById('contact-message');
  const submitBtn = document.getElementById('form-submit-btn');

  // Character counter for message textarea
  if (messageInput && charCounter) {
    messageInput.addEventListener('input', () => {
      const currentLength = messageInput.value.length;
      charCounter.textContent = `${currentLength} / 500`;
      if (currentLength >= 480) {
        charCounter.style.color = 'var(--accent-coral)';
      } else {
        charCounter.style.color = 'var(--text-muted)';
      }
    });
  }

  // Email regex validator helper
  const isValidEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase().trim());
  };

  const validateField = (input, condition, errorMsg) => {
    const group = input.closest('.form-group');
    if (!group) return true;

    if (!condition) {
      group.classList.add('has-error');
      const errEl = group.querySelector('.form-error-msg');
      if (errEl && errorMsg) errEl.textContent = errorMsg;
      return false;
    } else {
      group.classList.remove('has-error');
      return true;
    }
  };

  if (contactForm) {
    // Realtime field error clearing on input
    const inputs = contactForm.querySelectorAll('.form-input, .form-select, .form-textarea');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (group && group.classList.contains('has-error')) {
          group.classList.remove('has-error');
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');

      const isNameValid = validateField(
        nameInput,
        nameInput.value.trim().length >= 2,
        'Please enter your full name (minimum 2 characters).'
      );

      const isEmailValid = validateField(
        emailInput,
        isValidEmail(emailInput.value),
        'Please enter a valid email address (e.g. name@domain.com).'
      );

      const isSubjectValid = validateField(
        subjectInput,
        subjectInput.value.trim() !== '',
        'Please select an inquiry topic from the dropdown.'
      );

      const isMessageValid = validateField(
        messageInput,
        messageInput.value.trim().length >= 10,
        'Please write a message with at least 10 characters.'
      );

      const isFormValid = isNameValid && isEmailValid && isSubjectValid && isMessageValid;

      if (!isFormValid) {
        statusBanner.className = 'form-status-banner error';
        statusBanner.removeAttribute('hidden');
        statusBanner.textContent = 'Please correct the highlighted fields before submitting.';

        // Focus first invalid element for accessibility
        if (!isNameValid) nameInput.focus();
        else if (!isEmailValid) emailInput.focus();
        else if (!isSubjectValid) subjectInput.focus();
        else if (!isMessageValid) messageInput.focus();
        return;
      }

      // Simulated Async Form Submission
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
      statusBanner.setAttribute('hidden', '');

      setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        statusBanner.className = 'form-status-banner success';
        statusBanner.removeAttribute('hidden');
        statusBanner.innerHTML = `<strong>Thank you, ${nameInput.value.trim()}!</strong> Your message has been received (demo submission). We'll respond to <em>${emailInput.value.trim()}</em> soon.`;

        // Reset form fields & error states
        contactForm.reset();
        contactForm.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('has-error'));
        if (charCounter) {
          charCounter.textContent = '0 / 500';
          charCounter.style.color = 'var(--text-muted)';
        }

        showToast('✉️ Message sent successfully! (Demo submission)', 'success');
      }, 1100);
    });
  }

  // --------------------------------------------------------------------------
  // 12. FOOTER NEWSLETTER FORM
  // --------------------------------------------------------------------------
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterInput = document.getElementById('newsletter-email');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  if (newsletterForm && newsletterInput && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterInput.value.trim();

      if (!isValidEmail(email)) {
        newsletterFeedback.className = 'newsletter-feedback error';
        newsletterFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      newsletterFeedback.className = 'newsletter-feedback success';
      newsletterFeedback.textContent = '✓ Subscribed to demo newsletter updates!';
      newsletterInput.value = '';
      showToast('📬 Subscribed to EcoNest tips digest!', 'success');

      setTimeout(() => {
        newsletterFeedback.textContent = '';
      }, 4000);
    });
  }

});
