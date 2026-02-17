document.getElementById("searchBtn").addEventListener("click", loadCountry);

async function loadCountry() {
  const country = document.getElementById("countryInput").value.trim();

  if (country === "") {
    alert("Please enter a country name");
    return;
  }

  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
    const data = await res.json();

    const info = data[0];

    // Extract currency name
    const currencyKey = Object.keys(info.currencies)[0];
    const currencyName = info.currencies[currencyKey].name;

    // Fill card
    document.getElementById("flag").src = info.flags.png;
    document.getElementById("name").textContent = info.name.common;
    document.getElementById("capital").textContent = info.capital?.[0] || "N/A";
    document.getElementById("region").textContent = info.region;
    document.getElementById("population").textContent = info.population.toLocaleString();
    document.getElementById("currency").textContent = currencyName;

    document.getElementById("countryCard").style.display = "block";

  } catch (error) {
    alert("Country not found");
  }
}