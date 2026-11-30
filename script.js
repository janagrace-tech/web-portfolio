const calcBtn = document.getElementById("calcBtn");
const resultBox = document.getElementById("result");

calcBtn.addEventListener("click", async () => {
  const rate = parseFloat(document.getElementById("hourlyRate").value);
  const hours = parseFloat(document.getElementById("hoursPerWeek").value);

  if (isNaN(rate) || isNaN(hours) || rate <= 0 || hours <= 0) {
    resultBox.style.color = "#f87171";
    resultBox.textContent = "Please enter valid positive numbers.";
    return;
  }

  resultBox.style.color = "#94a3b8";
  resultBox.textContent = "Fetching live USD-to-PHP rate...";

  try {
    const response = await fetch("https://er-api.com");
    const data = await response.json();
    const livePhpRate = data.rates.PHP;

    const monthlyUSD = rate * hours * 4;
    const monthlyPHP = monthlyUSD * livePhpRate;

    resultBox.style.color = "#4ade80";
    resultBox.innerHTML = `
      Estimated Monthly (4 wks):<br>
      <strong>$${monthlyUSD.toLocaleString()} USD</strong> (~₱${monthlyPHP.toLocaleString(undefined, { maximumFractionDigits: 2 })} PHP)<br>
      <small style="color: #94a3b8;">Live rate: $1 = ₱${livePhpRate.toFixed(2)}</small>
    `;
  } catch (error) {
    resultBox.style.color = "#f87171";
    resultBox.textContent = "Could not fetch live rate. Check your internet connection.";
  }
});
