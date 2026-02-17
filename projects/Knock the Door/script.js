
    function playSound()
    {
        let audio = new Audio("sound/knocking.wav");
        let audio2 = new Audio("sound/open.wav");
        audio.play();
        audio.onended = function() {
    audio2.play();
    // audio2.onended =changeImage;
    changeImage();
    }
}
    function changeImage() 
    {
        let img = document.getElementById("doorImg");
        img.src = "images/openDoor.jpg";
        style = "padding-top: 2%; "
         
    }
