const billsInput = document.getElementById("paid_bill");
const personsInput = document.getElementById("person");
const inputButtons = document.querySelectorAll(".btn");
const outputTotalTips = document.getElementById("total_tips");
const outputTotalPaid = document.getElementById("total-paid");
let inputButtonValue = 0;
// const totalpaidTipsByPerson = document.getElementById("total_tips");
// const totalPaidAmountByPerson = document.getElementById("total-paid");

// Get value of input field and button
inputButtons.forEach((button) => {
  button.addEventListener("click", () => {
    inputButtonValue = button.value;
  });
});
billsInput.addEventListener("focus", () => {
  billsInput.value = "";
});
personsInput.addEventListener("focus", () => {
  personsInput.value = "";
});

// update Dom for input

billsInput.addEventListener("keyup", updateInputfield);
personsInput.addEventListener("keyup", updateInputfield);

function updateInputfield() {
  const paidTotalBills = parseFloat(billsInput.value) || 0;
  const numberOfPerson = parseFloat(personsInput.value) || 0;
  // console.log(paidTotalBills);
  // console.log(numberOfPerson);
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
