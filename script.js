const mobileButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileButton && mobileMenu) {
  mobileButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
}

const revealItems = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
revealItems.forEach(item => revealObserver.observe(item));

const canvas = document.getElementById('hero-canvas');
if (canvas instanceof HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  const particles = [];
  const colors = ['rgba(96, 165, 250, 0.18)', 'rgba(168, 85, 247, 0.16)', 'rgba(59, 130, 246, 0.14)'];
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  const createParticle = () => {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 10 + 4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  };
  const init = () => {
    resize();
    for (let i = 0; i < 40; i += 1) particles.push(createParticle());
  };
  const draw = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < -50) particle.x = canvas.width + 50;
      if (particle.x > canvas.width + 50) particle.x = -50;
      if (particle.y < -50) particle.y = canvas.height + 50;
      if (particle.y > canvas.height + 50) particle.y = -50;
      ctx.beginPath();
      const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.r);
      gradient.addColorStop(0, particle.color);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  window.addEventListener('resize', resize);
  init();
  draw();
}

// Skills Tab Switching Logic
const tabButtons = document.querySelectorAll('.tab-btn');
const skillGrids = document.querySelectorAll('.skill-grid');

const activeClasses = {
  'btn-frontend': 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg hover-lift animate-pulse-glow',
  'btn-backend': 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg hover-lift animate-pulse-glow',
  'btn-tools': 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover-lift animate-pulse-glow',
  'btn-languages': 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover-lift animate-pulse-glow'
};

const inactiveClasses = 'glass-card-light text-slate-700';

if (tabButtons.length > 0 && skillGrids.length > 0) {
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Deactivate all buttons
      tabButtons.forEach(btn => {
        btn.className = `flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${inactiveClasses} tab-btn`;
      });
      // Activate clicked button with specific gradient
      const activeClass = activeClasses[button.id] || activeClasses['btn-frontend'];
      button.className = `flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeClass} tab-btn`;

      // Hide all grids
      skillGrids.forEach(grid => {
        grid.classList.add('hidden');
      });

      // Show target grid
      const targetId = button.id.replace('btn-', 'skills-');
      const targetGrid = document.getElementById(targetId);
      if (targetGrid) {
        targetGrid.classList.remove('hidden');
      }
    });
  });
}

