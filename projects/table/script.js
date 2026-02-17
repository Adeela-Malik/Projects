function generateTable() {
    const num = document.getElementById("numInput").value;
    const result = document.getElementById("result");

    if (num === "") {
        result.innerHTML = "<p>Please enter a number.</p>";
        return;
    }

    let tableHTML = `<h2>Table of ${num}</h2>`;
    for (let i = 1; i <= 10; i++) {
        tableHTML += `<p>${num} × ${i} = ${num * i}</p>`;
    }

    result.innerHTML = tableHTML;
}