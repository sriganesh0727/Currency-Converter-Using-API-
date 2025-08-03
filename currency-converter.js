const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amountInput = document.getElementById("amount");
const resultDisplay = document.getElementById("result");

const apiURL = "https://api.exchangerate-api.com/v4/latest/";

async function populateCurrencies(base = "USD") {
  try {
    const res = await fetch(`${apiURL}${base}`);
    const data = await res.json();

    fromCurrency.innerHTML = "";
    toCurrency.innerHTML = "";

    for (const code in data.rates) {
      const option1 = document.createElement("option");
      option1.value = code;
      option1.text = code;
      fromCurrency.appendChild(option1);

      const option2 = document.createElement("option");
      option2.value = code;
      option2.text = code;
      toCurrency.appendChild(option2);
    }

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
  } catch (err) {
    resultDisplay.textContent = "Failed to load currencies.";
    console.error(err);
  }
}

async function convertCurrency() {
  const amount = parseFloat(amountInput.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (isNaN(amount) || amount <= 0) {
    resultDisplay.textContent = "Enter a valid amount.";
    return;
  }

  try {
    const res = await fetch(`${apiURL}${from}`);
    const data = await res.json();
    const rate = data.rates[to];
    const result = (amount * rate).toFixed(2);

    resultDisplay.textContent = `${amount} ${from} = ${result} ${to}`;
  } catch (err) {
    resultDisplay.textContent = "Conversion failed.";
    console.error(err);
  }
}

// Initial load
populateCurrencies();
