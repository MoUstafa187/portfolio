// Anti-Gravity Portfolio – script.js

document.addEventListener("DOMContentLoaded", () => {

  // --- Mobile / Desktop Physics Detection ---
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0);

  // --- 1. Initial Timeline Reveal ---
  const tl = gsap.timeline();

  tl.to(".nav-fade", { opacity: 1, duration: 1, ease: "power2.out" })
    .to(".hero-stagger", {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.2,
      stagger: 0.15,
      ease: "power3.out"
    }, "-=0.6");

  // --- 2. Scroll Observers ---
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        gsap.to(entry.target, { y: 0, opacity: 1, duration: 1, ease: "power3.out" });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  document.querySelectorAll('.section-reveal, .skill-pill').forEach(el => revealObserver.observe(el));

  // Project cards staggered reveal
  const projectObserver = new IntersectionObserver((entries, observer) => {
    const visible = entries.filter(e => e.isIntersecting).map(e => e.target);
    if (visible.length > 0) {
      gsap.to(visible, { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power3.out" });
      visible.forEach(el => observer.unobserve(el));
    }
  }, { threshold: 0.1 });

  document.querySelectorAll('.project-card').forEach(el => projectObserver.observe(el));

  // --- 3. Anti-Gravity Floating Engine ---
  gsap.utils.toArray('.anti-gravity-item').forEach((item, i) => {
    const speed = parseFloat(item.dataset.speed || 0.5);
    const driftIntensity = isTouchDevice ? (speed * 4) : (speed * 12);
    const animDuration = 3 + Math.random() * 3;
    const dir = i % 2 === 0 ? 1 : -1;

    gsap.to(item, {
      y: `-=${driftIntensity}`,
      rotation: isTouchDevice ? 0 : dir * speed * 2,
      duration: animDuration,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      delay: i * 0.1
    });
  });

  // --- 4. Modal Logic ---
  const btnOpen   = document.getElementById('contactBtn');
  const btnClose  = document.getElementById('closeModal');
  const modal     = document.getElementById('contactModal');
  const backdrop  = document.getElementById('modalBackdrop');
  const content   = document.getElementById('modalContent');
  const form      = document.getElementById('contact-form');

  const openModal = () => {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    gsap.to(content, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.5)" });
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    gsap.to(content, {
      scale: 0.95, opacity: 0, duration: 0.2, ease: "power2.inOut",
      onComplete: () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = "auto";
      }
    });
  };

  btnOpen.addEventListener('click', openModal);
  btnClose.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  // --- 5. WhatsApp Redirect on Form Submit ---
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    // Construct a pre-filled WhatsApp message
    const text = encodeURIComponent(
      `*New Portfolio Inquiry*\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${message}`
    );

    const whatsappUrl = `https://wa.me/201279437917?text=${text}`;

    // Close modal with animation, then open WhatsApp in new tab
    closeModal();
    form.reset();

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 350); // delay matches closeModal animation duration
  });
});