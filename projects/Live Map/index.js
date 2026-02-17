navigator.geolocation.getCurrentPosition(success, error);

function success(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  // Initialize map
  const map = L.map('map').setView([lat, lon], 13);

  // Add map tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
  }).addTo(map);

  // Add marker
  L.marker([lat, lon]).addTo(map)
    .bindPopup("You are here")
    .openPopup();
}

function error() {
  alert("Unable to retrieve your location");
}