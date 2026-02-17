let scale = 1; // initial zoom level
const img = document.getElementById("zoomImage");

document.getElementById("zoomIn").addEventListener("click", () => {
  scale += 0.1;
  img.style.transform = `scale(${scale})`;
});

document.getElementById("zoomOut").addEventListener("click", () => {
  if (scale > 0.2) {
    scale -= 0.1;
    img.style.transform = `scale(${scale})`;
  }
});