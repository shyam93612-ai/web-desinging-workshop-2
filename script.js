function startCountdown() {
  let num = parseInt(document.getElementById("numberInput").value);
  let output = document.getElementById("output");

  output.innerHTML = "";

  if (isNaN(num) || num <= 0) {
    output.innerHTML = "Please enter a valid positive number";
    return;
  }

  let i = num;

  let interval = setInterval(function() {
    if (i >= 1) {
      output.innerHTML = i;
      i--;
    } else {
      clearInterval(interval);
      output.innerHTML = "Done!";
    }
  }, 1000);
}