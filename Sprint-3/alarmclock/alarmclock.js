let timer = null;
let remainingSeconds = 0;

function setAlarm() {
  const input = document.getElementById("alarmSet");
  remainingSeconds = Number(input.value);

  if (isNaN(remainingSeconds) || remainingSeconds < 0) {
    return;
  }

  if (timer) {
    clearInterval(timer);
  }

  updateHeading(remainingSeconds);

  timer = setInterval(() => {
    remainingSeconds--;
    updateHeading(remainingSeconds);

    if (remainingSeconds <= 0) {
      clearInterval(timer);
      playAlarm();
    }
  }, 1000);
}

function updateHeading(seconds) {
  const heading = document.getElementById("timeRemaining");

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const mm = String(mins).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");

  heading.innerText = `Time Remaining: ${mm}:${ss}`;
}// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
