// Step 1: Ask for location
navigator.geolocation.getCurrentPosition(success, error);

// Step 2: If location is allowed
function success(position) {
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  fetchCityName(lat, lon);
  fetchtime(lat, lon);
}

// Step 3: If user blocks location
function error() {
  document.getElementById("city").innerText =
    "Location access denied.";
  document.getElementById("sehr").innerText =
    "Location access denied.";
  document.getElementById("iftar").innerText =
    "Location access denied.";
}

// Step 3b: Fetch city name using reverse geocoding
async function fetchCityName(lat, lon) {
  try {
    let response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
    let data = await response.json();
    let city = data.address.city || data.address.town || data.address.village || "Unknown Location";
    document.getElementById("city").innerText = " " + city;
  } catch (error) {
    console.log("Error fetching city:", error);
    document.getElementById("city").innerText = "City: Unable to fetch";
  }
}
// Helper function to convert 24-hour time to 12-hour format
function convertTo12Hour(time) {
  let [hour, minute] = time.split(':');
  hour = parseInt(hour);

  let ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;

  return hour + ':' + minute + ' ' + ampm;
}
// Step 4: Fetch Sehr and iftar times using the coordinates
async function fetchtime(lat, lon) {
  try {
 // Get today's date in DD-MM-YYYY format
    let today = new Date();
    let date = String(today.getDate()).padStart(2, '0') + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + today.getFullYear();
    
    let response = await fetch(`https://api.aladhan.com/v1/timings/${date}?latitude=${lat}&longitude=${lon}&method=1`);

    let data = await response.json();

    // Extract prayer times and convert to 12-hour format
    document.getElementById("sehr").innerText = "Sehr: " + convertTo12Hour(data.data.timings.Fajr);
    document.getElementById("iftar").innerText = "Iftar: " + convertTo12Hour(data.data.timings.Maghrib);


  } catch (error) {
    console.log("Error fetching data:", error);
    document.getElementById("sehr").innerText = "Error fetching sehr time";
    document.getElementById("iftar").innerText = "Error fetching iftar time";
  }
}
