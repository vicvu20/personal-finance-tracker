const txForm = document.getElementById('txForm');
const txList = document.getElementById('txList');
const incomeEl = document.getElementById('income');
const expensesEl = document.getElementById('expenses');
const balanceEl = document.getElementById('balance');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function formatMoney(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

function updateUI() {
  txList.innerHTML = '';
  let income = 0;
  let expenses = 0;

  transactions.forEach(tx => {
    const li = document.createElement('li');
    li.textContent = `${tx.date} - ${tx.type.toUpperCase()} - ${tx.category}: ${formatMoney(tx.amount)}`;
    txList.appendChild(li);

    if (tx.type === 'income') income += tx.amount;
    else expenses += tx.amount;
  });

  incomeEl.textContent = formatMoney(income);
  expensesEl.textContent = formatMoney(expenses);
  balanceEl.textContent = formatMoney(income - expenses);

  localStorage.setItem('transactions', JSON.stringify(transactions));
}

txForm.addEventListener('submit', e => {
  e.preventDefault();

  const type = document.getElementById('txType').value;
  const amount = parseFloat(document.getElementById('txAmount').value);
  const category = document.getElementById('txCategory').value;
  const date = document.getElementById('txDate').value;

  transactions.push({ type, amount, category, date });
  txForm.reset();
  updateUI();
});

updateUI();
