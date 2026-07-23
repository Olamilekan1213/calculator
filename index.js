let values = document.getElementById("displayVal");
let answerDisplay = document.getElementById("displayAns");
function showval(num) {
  console.log(num);
  values.value += num;
}

function clearinp() {
  values.value = "";
}

function calculateVal(cal) {
  console.log(cal);

  if (cal.includes("*")) {
    let number = cal.split("*");
    console.log(number);
    let multiple = number[0] * number[1];
    console.log(multiple);
    values.value = multiple;

    // answerDisplay.innerText = multiple;
  }
}
function calculateVal(cal) {
  console.log(cal);

  if (cal.includes("+")) {
    let number = cal.split("+");
    console.log(number);
    let addition = Number(number[0]) + Number(number[1]);
    console.log(addition);

    // answerDisplay.innerHTML = Addition;
    values.value = addition;
  } else if (cal.includes("-")) {
    let number = cal.split("-");
    console.log(number);
    let subtraction = Number(number[0]) - Number(number[1]);
    console.log(subtraction);

    // answerDisplay.innerHTML = subtraction;
    values.value = subtraction;
  } else if (cal.includes("/")) {
    let number = cal.split("/");
    console.log(number);
    let Division = Number(number[0]) / Number(number[1]);
    console.log(Division);

    values.value = Division;
  } else if (cal.includes("*")) {
    let number = cal.split("*");
    console.log(number);
    let multiply = Number(number[0]) * Number(number[1]);
    console.log(multiply);

    values.value = multiply;
  }
}
