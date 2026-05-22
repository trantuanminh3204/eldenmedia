/**
 * Portfolio Renderer
 * Render creator profiles from portfolio-data.js
 */

function renderPortfolio() {
  const container = document.getElementById('portfolio-container');
  if (!container || !window.portfolioProfiles) return;

  container.innerHTML = '';

  portfolioProfiles.forEach(profile => {
    const card = document.createElement('article');
    card.className = 'portfolio-card';

    card.innerHTML = `
      <div class="port-thumb">
        <img src="${profile.avatar}" alt="${profile.name}" loading="lazy" />
        <div class="port-overlay"></div>
        <span class="port-tag">${profile.followers} followers</span>
      </div>
      <div class="port-body">
        <h3 class="port-h">${profile.name}</h3>
        <p class="port-p" style="margin-bottom: 1rem;">
          Tiktok creator với lượng follower chất lượng và engagement cao.
        </p>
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
    `;

    // Hover effect cho link
    const link = card.querySelector('.tiktok-link');
    link.addEventListener('mouseenter', () => link.style.color = 'var(--c-violet)');
    link.addEventListener('mouseleave', () => link.style.color = 'var(--c-cyan)');

    container.appendChild(card);
  });

  // Re-trigger scroll animations nếu GSAP có sẵn
  if (window.gsap && window.ScrollTrigger) {
    gsap.utils.toArray('.portfolio-card').forEach(function (card) {
      gsap.fromTo(card,
        { opacity: 0, y: 36, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          }
        }
      );
    });
  }
}

// Chạy khi DOM sẵn sàng
document.addEventListener('DOMContentLoaded', renderPortfolio);

// Hoặc chạy ngay nếu script được load muộn
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  renderPortfolio();
}
