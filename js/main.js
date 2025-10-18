 
function calcAmount() {
    let price=1000;
    let amountInput = document.querySelector("input[name='a-input']");
    let amount = parseInt(amountInput.value) * price;
    let showAmount = document.querySelector("span.show-a");
    let amountNumber = parseInt(amountInput.value);

    amountNumber = isNaN(amountNumber) ? 0 : amountNumber=0;

    if (amountNumber > 10) {
        alert ("Maximum 10 termék");
        return;
    } else if (amountNumber < 1 ) {
        alert("Minimum 1nek kell lennie");
    } else {;}
showAmount.innerHTML = amount;
    }

let helpText = document.createElement("small");
helpText.className = "form-text text-muted";
helpText.innerHTML = "Adja meg a feltéteket!";
console.log(helpText); 

let parent = document.querySelector("div.form-group:nth-child(1)");
parent.appendChild(helpText);

let sendButton = document.querySelector("form.btn.btn-primary");


let toppings = [
    "szalonna", 
    "hagyma",
    "tojás",
    "libamáj",
    "extra sonka"
];

let toppingSelect = document.querySelector("#topInput");
let j=0;
while (j < toppings.length) {
    let option = document.createElement("option");
    option.value = toppings[j];
    option.innerHTML = toppings[j];
    toppingSelect.appendChild(option);
    j++;
};
