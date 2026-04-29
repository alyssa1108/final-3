function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "JoashManicum" && pass === "07/10/02") {

    // hide login, show site
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("app").style.display = "block";

    // 🎵 MUSIC FIX (reliable autoplay)
    const music = document.getElementById("music");

    music.load();

    // Try to play immediately from user click
    const playPromise = music.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log("Music started successfully 💚");
        })
        .catch(() => {
          console.log("Autoplay blocked — enabling fallback click trigger");

          // fallback: unlock audio on first interaction
          const unlockAudio = () => {
            music.play();
            document.removeEventListener("click", unlockAudio);
          };

          document.addEventListener("click", unlockAudio);
        });
    }

    startEmojis();

  } else {
    alert("Wrong login 💔");
  }
}

/* 📖 PAGE NAVIGATION */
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
