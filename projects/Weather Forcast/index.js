// Step 1: Ask for location
navigator.geolocation.getCurrentPosition(success, error);

// Step 2: If location is allowed
function success(position) {
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  fetchweather(lat, lon);
}

// Step 3: If user blocks location
function error() {
  document.getElementById("weatherCard").innerText =
    "Location access denied.";
}

// Step 4: Fetch weather using the coordinates
async function fetchweather(lat, lon) {
  try {
    let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m`);

    let data = await response.json();

    // Convert response to JSON format
    // Extract user details
    
    document.getElementById("weatherCard").innerText =
      "Current temperature: " + data.hourly.temperature_2m[0] + "°C";

  } catch (error) {
    console.log("Error fetching data:", error);
  }
}
