function copyAmount() {
  const amount = document.getElementById('unique-amount').innerText;
  navigator.clipboard.writeText(amount).then(() => {
    alert('Montant copié : ' + amount + ' BTC');
  }, () => {
    alert('Impossible de copier le montant');
  });
}
