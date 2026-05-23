/**
 * Portfolio Carousel - Smooth Infinite Loop
 * - Hiển thị 5 profiles (1 center + 2 bên mỗi side)
 * - 2 profiles bên mờ (fade effect)
 * - Smooth auto-scroll liên tục
 * - Pause on hover
 */

function initPortfolioCarousel() {
  const container = document.getElementById('portfolio-container');
  if (!container || !window.portfolioProfiles) return;

  const profiles = window.portfolioProfiles;
  const CARD_WIDTH = 296.5; // 280px card + 16.5px gap (1.5rem/2)
  const SCROLL_SPEED = 0.5; // pixels per millisecond - adjust for speed
  const PAUSE_DURATION = 2500; // 2.5 seconds pause at each item

  // Tạo carousel HTML
  const carousel = document.createElement('div');
  carousel.className = 'carousel-wrapper';
  carousel.innerHTML = `
    <div class="carousel-container">
      <div class="carousel-track" id="carousel-track"></div>
    </div>
    <div class="carousel-nav">
      <button class="carousel-btn carousel-prev" aria-label="Previous">❮</button>
      <button class="carousel-btn carousel-next" aria-label="Next">❯</button>
    </div>
  `;

  container.appendChild(carousel);

  const track = document.getElementById('carousel-track');
  let currentPosition = 0; // Continuous position in pixels
  let currentIndex = 0; // Logical index
  let isAutoScrolling = false;
  let autoScrollTimer = null;
  let lastTime = Date.now();

  // Render carousel items
  function renderCarousel() {
    track.innerHTML = '';
    
    profiles.forEach((profile, idx) => {
      const card = document.createElement('div');
      card.className = 'carousel-card';
      card.dataset.index = idx;

      card.innerHTML = `
        <div class="carousel-card-inner">
          <div class="port-thumb">
            <img src="${profile.avatar}" alt="${profile.name}" loading="lazy" />
            <div class="port-overlay"></div>
            <span class="port-tag">${profile.followers} followers</span>
          </div>
          <div class="port-body">
            <div>
              <h3 class="port-h">${profile.name}</h3>
              <p class="port-p" style="margin-bottom: 1rem;">
                Tiktok creator với lượng follower chất lượng và engagement cao.
              </p>
            </div>
            <a href="https://www.tiktok.com/@${profile.tiktokId}"
               target="_blank"
               rel="noopener noreferrer"
               class="tiktok-link"
               style="display: inline-flex; align-items: center; gap: 0.5rem; color: var(--c-cyan); text-decoration: none; font-weight: 500; transition: color 0.2s;">
              @${profile.tiktokId}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          </div>
        </div>
      `;

      const link = card.querySelector('.tiktok-link');
      if (link) {
        link.addEventListener('mouseenter', () => link.style.color = 'var(--c-violet)');
        link.addEventListener('mouseleave', () => link.style.color = 'var(--c-cyan)');
      }

      track.appendChild(card);
    });
  }

  // Update carousel visual position
  function updateTrack() {
    track.style.transform = `translateX(${-currentPosition}px)`;
    updateCardOpacity();
  }

  // Update opacity - fade 2 cards ở 2 bên
  function updateCardOpacity() {
    const cards = document.querySelectorAll('.carousel-card');
    const totalCards = profiles.length;
    
    cards.forEach((card, idx) => {
      const centerCardIndex = (currentIndex + 2) % totalCards;
      let distance = Math.abs(idx - centerCardIndex);
      if (distance > totalCards / 2) {
        distance = totalCards - distance;
      }
      
      if (distance === 0) {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      } else if (distance === 1 || distance === 2) {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      } else if (distance === 3 || distance === 4) {
        card.style.opacity = '0.35';
        card.style.transform = 'scale(0.98)';
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
      }
    });
  }

  // Smooth scroll animation loop
  function smoothScroll() {
    const now = Date.now();
    const deltaTime = now - lastTime;
    lastTime = now;

    // Move forward smoothly
    currentPosition += deltaTime * SCROLL_SPEED;

    // Check if we've scrolled past the current card
    const targetPosition = currentIndex * CARD_WIDTH;
    const nextTargetPosition = (currentIndex + 1) * CARD_WIDTH;

    // When reaching next card, pause and move to next
    if (currentPosition >= nextTargetPosition - 5) {
      currentIndex = (currentIndex + 1) % profiles.length;
      currentPosition = currentIndex * CARD_WIDTH;
      
      // Update immediately
      updateTrack();
      
      // Pause before continuing
      clearTimeout(autoScrollTimer);
      autoScrollTimer = setTimeout(() => {
        lastTime = Date.now();
        if (isAutoScrolling) {
          smoothScroll();
        }
      }, PAUSE_DURATION);
      return;
    }

    updateTrack();
    
    if (isAutoScrolling) {
      requestAnimationFrame(smoothScroll);
    }
  }

  // Manual slide
  function goToSlide(index) {
    currentIndex = ((index % profiles.length) + profiles.length) % profiles.length;
    currentPosition = currentIndex * CARD_WIDTH;
    updateTrack();
  }

  // Next slide
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  // Previous slide
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // Auto scroll control
  function startAutoScroll() {
    if (!isAutoScrolling) {
      isAutoScrolling = true;
      lastTime = Date.now();
      clearTimeout(autoScrollTimer);
      requestAnimationFrame(smoothScroll);
    }
  }

  function stopAutoScroll() {
    isAutoScrolling = false;
    clearTimeout(autoScrollTimer);
  }

  // Event listeners
  const nextBtn = document.querySelector('.carousel-next');
  const prevBtn = document.querySelector('.carousel-prev');
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      stopAutoScroll();
      nextSlide();
      startAutoScroll();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      stopAutoScroll();
      prevSlide();
      startAutoScroll();
    });
  }

  // Pause on hover
  carousel.addEventListener('mouseenter', stopAutoScroll);
  carousel.addEventListener('mouseleave', startAutoScroll);

  // Touch support
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;

    if (Math.abs(diffX) > 50) {
      stopAutoScroll();
      if (diffX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      startAutoScroll();
    }
  }, { passive: true });

  // Initialize
  renderCarousel();
  updateTrack();
  startAutoScroll();
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', initPortfolioCarousel);
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  if (window.portfolioProfiles) {
    initPortfolioCarousel();
  } else {
    const checkData = setInterval(() => {
      if (window.portfolioProfiles) {
        clearInterval(checkData);
        initPortfolioCarousel();
      }
    }, 100);
  }
}


