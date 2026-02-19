const CurrencyFirstEl = document.getElementById("currency-first");
const CurrencySecondEl = document.getElementById("currency-second");
const ExchangeRate = document.getElementById("exchange-rate");
const WorthFirstEl = document.getElementById("worth-first");
const WorthSecondEl = document.getElementById("worth-second");

function updateRate() {
    const currency1 = CurrencyFirstEl.value;
    const currency2 = CurrencySecondEl.value;

    fetch(`https://v6.exchangerate-api.com/v6/acaf7ce0bd9ee746d0909e8f/latest/${currency1}`)
        .then((res) => res.json())
        .then((data) => {
            const rate = data.conversion_rates[currency2];

            ExchangeRate.innerText = `1 ${currency1} = ${rate} ${currency2}`;

            const amount1 = WorthFirstEl.value;
            WorthSecondEl.value = (amount1 * rate).toFixed(2);
        });
}

CurrencyFirstEl.addEventListener("change", updateRate);
CurrencySecondEl.addEventListener("change", updateRate);
WorthFirstEl.addEventListener("input", updateRate);
