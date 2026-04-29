function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "JoashManicum" && pass === "07/10/02") {

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("app").style.display = "block";

    // 🎵 MUSIC FIX (reliable playback)
    const music = document.getElementById("music");

    music.volume = 0.6; // optional: softer romantic volume

    const playPromise = music.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        console.log("Autoplay blocked — waiting for user interaction");
      });
    }

    startEmojis();

  } else {
    alert("Wrong login 💔");
  }
}

/* 📖 PAGE SWITCHING */
function nextPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

/* ✨ FALLING EMOJIS */
function startEmojis() {
  const emojis = ["💚", "💛", "❤️", "✨"];

  setInterval(() => {
    const e = document.createElement("div");
    e.classList.add("emoji");
    e.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    e.style.left = Math.random() * 100 + "vw";
    e.style.animationDuration = (2 + Math.random() * 3) + "s";

    document.body.appendChild(e);

    setTimeout(() => e.remove(), 5000);
  }, 200);
}