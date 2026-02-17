// const toggleBtn = document.getElementById("toggleBtn");

// // Load saved theme
// if (localStorage.getItem("theme") === "dark") {
//   document.body.classList.add("dark");
// }

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Save theme
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});