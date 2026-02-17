document.getElementById("speakBtn").addEventListener("click", () => {
  const text = document.getElementById("textInput").value.trim();

  if (text === "") {
    alert("Please type something first");
    return;
  }

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US"; // you can change language if needed

  window.speechSynthesis.speak(speech);
});
