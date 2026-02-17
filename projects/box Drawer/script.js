function createBox() {
    let w = document.getElementById("widthInput").value;
    let h = document.getElementById("heightInput").value;

    let box = document.getElementById("box");
    box.style.width = w + "vw";
    box.style.height = h + "vh";
}

