const dropDowns = document.querySelectorAll("select");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const exchangeRateText = document.getElementById("exchangeRate");
const getRateBtn = document.getElementById("getRate");

const countryList = {
  "USD": "US",
  "INR": "IN",
  "EUR": "EU",
  "GBP": "GB",
  "JPY": "JP",
  "AUD": "AU",
  "CAD": "CA",
  "CNY": "CN",
  "SAR": "SA",
  "AED": "AE"
};

// Populate dropdowns
for (let select of dropDowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.value = currCode;
    option.text = currCode;
    if (select.name === "from" && currCode === "USD") {
      option.selected = true;
    }
    if (select.name === "to" && currCode === "INR") {
      option.selected = true;
    }
    select.append(option);
  }

  select.addEventListener("change", e => {
    updateFlag(e.target);
  });
}

function updateFlag(element) {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let imgTag = element.parentElement.querySelector("img");
  imgTag.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Fetch and update exchange rate
async function getExchangeRate() {
  let amount = document.getElementById("amount").value;
  if (amount === "" || amount <= 0) {
    amount = 1;
    document.getElementById("amount").value = "1";
  }

  const URL = `https://v6.exchangerate-api.com/v6/6a6ece6e2a9fb04edc51650d/latest/${fromCurrency.value}`;
  const response = await fetch(URL);
  const data = await response.json();

  let rate = data.conversion_rates[toCurrency.value];
  let total = (amount * rate).toFixed(2);
  exchangeRateText.innerText =` ${amount} ${fromCurrency.value} = ${total} ${toCurrency.value}`;
}

getRateBtn.addEventListener("click", e => {
  e.preventDefault();
  getExchangeRate();
});

window.addEventListener("load", () => {
  updateFlag(fromCurrency);
  updateFlag(toCurrency);
  getExchangeRate();
});