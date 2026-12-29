// ---- Снег на canvas ----
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
let snowflakes = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function createFlake() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    speed: Math.random() * 1 + 0.5,
    drift: Math.random() * 0.5 - 0.25,
    opacity: Math.random() * 0.6 + 0.4
  };
}

for (let i = 0; i < 120; i++) snowflakes.push(createFlake());

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  snowflakes.forEach(f => {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
    ctx.fill();

    f.y += f.speed;
    f.x += f.drift;

    if (f.y > canvas.height) {
      f.y = -5;
      f.x = Math.random() * canvas.width;
    }
    if (f.x > canvas.width) f.x = 0;
    if (f.x < 0) f.x = canvas.width;
  });
  requestAnimationFrame(drawSnow);
}
drawSnow();

// ---- Салют по кнопке ----
const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#a8e6cf', '#ff8fab', '#c77dff'];

function createFirework(x, y) {
  const count = 40;
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '6px';
    particle.style.height = '6px';
    particle.style.borderRadius = '50%';
    particle.style.background = color;
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '10';
    particle.style.boxShadow = `0 0 10px ${color}`;
    document.body.appendChild(particle);

    const angle = (Math.PI * 2 * i) / count;
    const velocity = Math.random() * 4 + 2;

    particle.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      {
        transform: `translate(${Math.cos(angle) * velocity * 40}px, ${Math.sin(angle) * velocity * 40}px) scale(0)`,
        opacity: 0
      }
    ], {
      duration: 1000 + Math.random() * 500,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }).onfinish = () => particle.remove();
  }
}

document.getElementById('fireworks').addEventListener('click', () => {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      createFirework(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.7
      );
    }, i * 200);
  }
});