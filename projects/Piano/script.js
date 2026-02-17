// Sound files (you can replace with your own)
const sounds = {
  A: new Audio("/sounds/C.wav"),
  S: new Audio("/sounds/D.wav"),
  D: new Audio("/sounds/E.wav"),
  F: new Audio("/sounds/F.wav"),
  G: new Audio("/sounds/G.wav"),
  H: new Audio("/sounds/A.wav"),
  J: new Audio("/sounds/B.wav"),
};

// Play sound
function playSound(key) {
  if (!sounds[key]) return;

  sounds[key].currentTime = 0;
  sounds[key].play();

  const keyDiv = document.querySelector(`.key[data-key="${key}"]`);
  keyDiv.classList.add("active");

  setTimeout(() => keyDiv.classList.remove("active"), 150);
}

// Click event
document.querySelectorAll(".key").forEach(key => {
  key.addEventListener("click", () => {
    playSound(key.dataset.key);
  });
});

// Keyboard event
document.addEventListener("keydown", (e) => {
  playSound(e.key.toUpperCase());
});