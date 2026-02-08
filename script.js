/* ================= MUSIC ================= */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let started = false;

document.body.addEventListener("click", () => {
  if (!started) {
    music.volume = 0.6;
    music.play().catch(()=>{});
    started = true;
  }
});

musicBtn.onclick = () => {
  if (music.paused) music.play();
  else music.pause();
};


/* ================= TYPEWRITER ================= */

document.querySelectorAll(".type").forEach(el => {
  const text = el.dataset.text;
  let i = 0;

  const type = () => {
    if (i < text.length) {
      el.innerHTML += text[i++];
      setTimeout(type, 30);
    }
  };

  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) type();
  }).observe(el);
});


/* ================= SCROLL CINEMATIC ================= */

const scenes = document.querySelectorAll(".scene");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.25 });

scenes.forEach(s => observer.observe(s));


/* ================= STARS + MOON ================= */

const sky = document.getElementById("sky");
const sctx = sky.getContext("2d");

function resizeSky() {
  sky.width = window.innerWidth;
  sky.height = window.innerHeight;
}
resizeSky();

let stars = [];
for (let i = 0; i < 120; i++) {
  stars.push({
    x: Math.random() * sky.width,
    y: Math.random() * sky.height,
    r: Math.random() * 1.5,
    d: Math.random() * 0.5
  });
}

function drawSky() {
  sctx.clearRect(0, 0, sky.width, sky.height);

  // stars
  sctx.fillStyle = "white";
  stars.forEach(star => {
    sctx.beginPath();
    sctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    sctx.fill();
    star.y += star.d;
    if (star.y > sky.height) star.y = 0;
  });

  // moon
  sctx.beginPath();
  sctx.arc(sky.width - 120, 120, 45, 0, Math.PI * 2);
  sctx.fillStyle = "#f5f3ce";
  sctx.fill();

  requestAnimationFrame(drawSky);
}
drawSky();


/* ================= FLOATING HEARTS ================= */

const heartCanvas = document.getElementById("hearts");
const hctx = heartCanvas.getContext("2d");

function resizeHearts() {
  heartCanvas.width = window.innerWidth;
  heartCanvas.height = window.innerHeight;
}
resizeHearts();

let hearts = [];
for (let i = 0; i < 35; i++) {
  hearts.push({
    x: Math.random() * heartCanvas.width,
    y: Math.random() * heartCanvas.height,
    s: Math.random() * 10 + 6,
    v: Math.random() * 0.6 + 0.2
  });
}

function drawHeart(x, y, s) {
  hctx.beginPath();
  hctx.moveTo(x, y);
  hctx.bezierCurveTo(x, y - s/2, x - s, y - s/2, x - s, y);
  hctx.bezierCurveTo(x - s, y + s/2, x, y + s, x, y + s*1.4);
  hctx.bezierCurveTo(x, y + s, x + s, y + s/2, x + s, y);
  hctx.bezierCurveTo(x + s, y - s/2, x, y - s/2, x, y);
  hctx.fill();
}

function animateHearts() {
  hctx.clearRect(0,0,heartCanvas.width,heartCanvas.height);
  hctx.fillStyle = "rgba(255,80,120,0.8)";

  hearts.forEach(h => {
    drawHeart(h.x, h.y, h.s);
    h.y -= h.v;
    if (h.y < -20) {
      h.y = heartCanvas.height + 20;
      h.x = Math.random() * heartCanvas.width;
    }
  });

  requestAnimationFrame(animateHearts);
}
animateHearts();


/* ================= HEART EXPLOSION ================= */

document.getElementById("yesBtn").onclick = () => {
  document.getElementById("answer").innerText =
    "You just made me the happiest man alive ❤️ I love you Rahoma 🤍";

  for (let i = 0; i < 120; i++) {
    hearts.push({
      x: heartCanvas.width / 2,
      y: heartCanvas.height / 2,
      s: Math.random() * 14 + 6,
      v: -(Math.random() * 2 + 1)
    });
  }
};


/* ================= RESIZE ================= */

window.addEventListener("resize", () => {
  resizeSky();
  resizeHearts();
});
