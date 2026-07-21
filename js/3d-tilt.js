/**
 * 3D Dynamic Card Tilt & Lighting Physics
 * Udaya Children & Dental Hospital
 */

(function () {
  'use strict';

  function init3DTilt() {
    // Select all cards and 3D interactive elements
    const tiltElements = document.querySelectorAll(
      '.treat-card, .review-card, .about-photo, .timings-card, .info-pill, .hero-copy'
    );

    tiltElements.forEach(el => {
      el.classList.add('tilt-card');

      el.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseleave', handleMouseLeave);
      el.addEventListener('mouseenter', handleMouseEnter);
    });
  }

  function handleMouseMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angles (max 15 deg)
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    // Update CSS custom properties for specular light highlight position
    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${percentX}%`);
    card.style.setProperty('--mouse-y', `${percentY}%`);

    // Apply 3D Transform
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(12px)`;
  }

  function handleMouseEnter(e) {
    const card = e.currentTarget;
    card.style.transition = 'transform 0.1s ease-out, box-shadow 0.3s ease';
  }

  function handleMouseLeave(e) {
    const card = e.currentTarget;
    card.style.transition = 'transform 0.5s ease-in-out, box-shadow 0.5s ease';
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  }

  // Initialize on DOM Ready and observe dynamic elements injected by JS
  window.addEventListener('DOMContentLoaded', () => {
    init3DTilt();

    // Re-initialize after dynamic JS content loads (treatments, reviews)
    setTimeout(init3DTilt, 300);
    setTimeout(init3DTilt, 1000);
  });

  window.init3DTilt = init3DTilt;
})();
