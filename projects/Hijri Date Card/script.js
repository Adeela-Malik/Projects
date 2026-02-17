async function loadDates() {
  try {
    // Today's Gregorian date
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const monthNames = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];

    // Fetch Hijri date
    const res = await fetch(`https://api.aladhan.com/v1/gToH?date=${day}-${month}-${year}`);
    const data = await res.json();

    const h = data.data.hijri;

    // Hijri on TOP (big)
    document.getElementById("hijriBig").textContent =
      `${h.day} ${h.month.en} ${h.year}`;

    // Gregorian on BOTTOM (small)
    document.getElementById("gregorianSmall").textContent =
      `${day} ${monthNames[month - 1]} ${year}`;

  } catch (error) {
    document.getElementById("hijriBig").textContent = "Hijri date unavailable";
  }
}

loadDates();