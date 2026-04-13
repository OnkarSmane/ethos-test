function formatCurrency(amount) {
  return 'Rs. ' + amount.toLocaleString('en-IN');
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

module.exports = { formatCurrency, truncateText, getInitials };
