const billsInput = document.getElementById("paid_bill");
const personsInput = document.getElementById("person");
const inputButtons = document.querySelectorAll(".btn");
const outputTotalTips = document.getElementById("total_tips");
const outputTotalPaid = document.getElementById("total-paid");
const customButton = document.getElementById("custom");
const resetButton = document.getElementById("reset");
let errors = document.getElementById("errors");
let inputButtonValue = 0;
// const totalpaidTipsByPerson = document.getElementById("total_tips");
// const totalPaidAmountByPerson = document.getElementById("total-paid");

// Get value of input field and button
inputButtons.forEach((button) => {
  button.addEventListener("click", () => {
    inputButtonValue = button.value;
    inputButtons.forEach((btn) => {
      btn.classList.remove("active");
    });
    button.classList.add("active");
  });
});
billsInput.addEventListener("focus", () => {
  billsInput.value = "";
});
personsInput.addEventListener("focus", () => {
  personsInput.value = "";
  errors.style.display = "none";
});

// update Dom for input

billsInput.addEventListener("keyup", updateInputfield);
personsInput.addEventListener("keyup", updateInputfield);

function updateInputfield() {
  const paidTotalBills = parseFloat(billsInput.value) || 0;
  numberOfPerson = parseFloat(personsInput.value) || 0;
  if (personsInput.value >= 1 || personsInput.value == " ") {
    console.log("error display none");
    errors.style.display = "none";
  } else {
    errors.style.display = "block";
    console.log("error display block");
  }
  if (paidTotalBills != "" && numberOfPerson != "" && inputButtonValue != "") {
    updateCalculation(paidTotalBills, numberOfPerson, inputButtonValue);
  }
}

function updateCalculation(paidTotalBills, numberOfPerson, inputButtons) {
  console.log(numberOfPerson);

  const totalTipsByPerson =
    (paidTotalBills * (inputButtonValue / 100)) / numberOfPerson;
  outputTotalTips.innerText = totalTipsByPerson.toFixed(2);

  const totalAmountpaidByPerson =
    paidTotalBills / numberOfPerson + totalTipsByPerson;
  outputTotalPaid.innerText = totalAmountpaidByPerson.toFixed(2);
}

resetButton.addEventListener("click", resetFunction);
function resetFunction() {
  billsInput.value = "";
  personsInput.value = "";
  totalTipsByPerson.innerText = "0";
  totalAmountpaidByPerson.innerText = "0";
}
