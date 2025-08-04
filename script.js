// script.js
function updateClock() { const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let s='AM'
  if(hours>12)
  {
        hours%=12;
        s='PM'
  }
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  seconds = seconds < 10 ? '0' + seconds : seconds;
  const timeString = `${hours}:${minutes}:${seconds} ${s}`;
  document.getElementById('clock').textContent = timeString;
}
updateClock(); 
setInterval(updateClock, 1000);

