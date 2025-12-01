const startButton = document.getElementById("startBtn");
const message = document.getElementById("message");
const timerDisplay = document.getElementById("timer");

let countdown; // for stopping the timer later

startButton.addEventListener("click", () => {
  clearInterval(countdown); // clear old timers if user clicks again

  message.textContent = "🎉 Session started! Take a 5-min break every 30 mins.";
  let timeLeft = 30; // 30 seconds for testing (change to 1800 for 30 minutes)

  countdown = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `⏳ Next stretch in: ${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(countdown);
      message.textContent = "🧘 Time to stretch! Stand up and move!";
      timerDisplay.textContent = "";
    }
  }, 1000); // update every 1 second
});