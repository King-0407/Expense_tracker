let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let editIndex = null;

document.getElementById('addBtn').onclick = addOrUpdateExpense;

function addOrUpdateExpense() {
  const desc = document.getElementById('desc').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const date = document.getElementById('date').value;
  const category = document.getElementById('category').value;

  if (!desc || !amount || !date) {
    alert('Fill all fields');
    return;
  }

  if (editIndex !== null) {
    expenses[editIndex] = { desc, amount, date, category };
    editIndex = null;
    document.getElementById('addBtn').innerText = 'Add Expense';
  } else {
    expenses.push({ desc, amount, date, category });
  }

  saveExpenses();
  renderExpenses();
  clearInputs();
}

function editExpense(index) {
  const exp = expenses[index];
  document.getElementById('desc').value = exp.desc;
  document.getElementById('amount').value = exp.amount;
  document.getElementById('date').value = exp.date;
  document.getElementById('category').value = exp.category;
  editIndex = index;
  document.getElementById('addBtn').innerText = 'Update Expense';
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveExpenses();
  renderExpenses();
}

function saveExpenses() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function clearInputs() {
  document.getElementById('desc').value = '';
  document.getElementById('amount').value = '';
  document.getElementById('date').value = '';
  document.getElementById('category').selectedIndex = 0;
}

function renderExpenses() {
  const tbody = document.getElementById('expenseTable');
  tbody.innerHTML = '';
  let total = 0;
  expenses.forEach((exp, i) => {
    total += exp.amount;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${exp.desc}</td>
      <td>Rs${exp.amount.toFixed(2)}</td>
      <td>${exp.category}</td>
      <td>${exp.date}</td>
      <td>
        <button class="edit-btn" onclick="editExpense(${i})">Edit</button>
        <button class="delete-btn" onclick="deleteExpense(${i})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  document.getElementById('totalExpense').innerHTML = `<strong>Total: Rs${total.toFixed(2)}</strong>`;
}

renderExpenses();
