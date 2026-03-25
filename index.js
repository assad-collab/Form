 const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
}
function Clear() {
  display.value = "";
}
function Calculator() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "ERROE";
  }
}
