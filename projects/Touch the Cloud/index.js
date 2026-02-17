
const img = document.querySelector(".img-fluid")
img.style.cursor = "pointer";
const video2 = document.getElementById("cloudySky")
video2.style.cursor = "pointer";
const video = document.getElementById("rainVideo");

// ------------
img.addEventListener("click", () => {
  img.style.display = "none";
  video2.style.display = "block";  // show cloudy sky video
  video2.muted = true;             // required for autoplay
  video2.autoplay = true;
  video2.play();
});

video2.addEventListener("click", () => {
  video2.style.display = "none";
  video.style.display = "block";  // show rain video
  video.muted = true;             // required for autoplay
  video.autoplay = true;
  video.play();
});