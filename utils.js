function formatDate(date) {
  return date.toLocaleDateString();
}

function capitalise(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function addNumbers(a, b) {
  return a + b;
}

function isEven(num) {
  return num % 2 === 0;
}

module.exports = { formatDate, capitalise, addNumbers, isEven };
