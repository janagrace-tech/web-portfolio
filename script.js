const calcBtn = document.getElementById("calcBtn");
const resultBox = document.getElementById("result");
const PHP_RATE = 58; // Approximate USD to PHP exchange rate

calcBtn.addEventListener("click", () => {
  const rate = parseFloat(document.getElementById("hourlyRate").value);
  const hours = parseFloat(document.getElementById("hoursPerWeek").value);

  if (isNaN(rate) || isNaN(hours) || rate <= 0 || hours <= 0) {
    resultBox.style.color = "#f87171";
    resultBox.textContent = "Please enter valid positive numbers.";
    return;
  }

  const monthlyUSD = rate * hours * 4;
  const monthlyPHP = monthlyUSD * PHP_RATE;

  resultBox.style.color = "#4ade80";
  resultBox.innerHTML = `
    Estimated Monthly (4 wks):<br>
    <strong>$${monthlyUSD.toLocaleString()} USD</strong> (~₱${monthlyPHP.toLocaleString()} PHP)
  `;
});
