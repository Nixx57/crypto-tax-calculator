// Donation button script
// Generates a unique BTC amount between 0.001 and 0.002 BTC
function generateUniqueAmount(){
  const min = 0.001;
  const max = 0.002;
  const amount = (Math.random() * (max - min) + min).toFixed(6);
  const el = document.getElementById('unique-amount');
  if(el) el.textContent = amount;
}
function copyAmount(){
  const amount = document.getElementById('unique-amount').textContent;
  if(amount){
    navigator.clipboard.writeText(amount).then(()=>{
      alert(`Montant ${amount} BTC copié dans le presse-papiers.`);
    });
  }
}
window.addEventListener('load', generateUniqueAmount);
