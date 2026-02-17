function findLargest() {
    let input = document.getElementById("numbersInput").value;

    if (input.trim() === "") {
        document.getElementById("result").innerText = "Please enter some numbers!";
        return;
    }

    let numbers = input.split(",").map(num => Number(num.trim()));

    if (numbers.some(isNaN)) {
        document.getElementById("result").innerText = "Invalid input! Use only numbers.";
        return;
    }

    let largest = Math.max(...numbers);

    document.getElementById("result").innerText = "Largest Number: " + largest;
}