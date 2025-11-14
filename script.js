const startBudget = document.getElementById("startBudget");
const userNameElement = document.getElementById("userName");
const userIncome = document.getElementById("income");
const numOfExpensesElement = document.getElementById("numExpenses");
const expenseInput = document.getElementsByClassName("expenseValue");
const calculateBudget = document.getElementById("calculateBudget");
const clearBudget = document.getElementById("clearBudget");
const budgetResult = document.getElementById("budgetResult");

startBudget.addEventListener("click", getExpense);
calculateBudget.addEventListener("click", startCalculateBudget);
clearBudget.addEventListener("click", clearBudgetData);

userNameElement.addEventListener("input", validationForm);
userIncome.addEventListener("input", validationForm);
numOfExpensesElement.addEventListener("input", validationForm);

startBudget.disabled = true;

function validationForm(){
    const userNameValid = userNameElement.value.trim().length > 0;
    const incomeValid = parseFloat(userIncome.value) > 0;
    const numOfExpensesValid = parseInt(numOfExpensesElement.value) > 0;

    startBudget.disabled = !userNameValid || !incomeValid || !numOfExpensesValid;
    
}

function saveBudgetToLocal(userBudget){
  localStorage.setItem("UserBudget", JSON.stringify(userBudget))
}
function getBudgetFromLocal(){
  const savedBudget = localStorage.getItem("UserBudget")
  return savedBudget ? JSON.parse(savedBudget) : null
}
function clearBudgetFromLocal(){
  localStorage.removeItem("UserBudget")
  alert("Budget data cleared from local storage");
  
}


function getExpense() {
  const userName = userNameElement.value.trim();
  const income = parseFloat(userIncome.value);
  const numOfExpenses = parseInt(numOfExpensesElement.value);
  const expenseInputDiv = document.getElementById("expenseInput");
  expenseInputDiv.innerHTML = "";

  if (!userName || isNaN(income) || income <= 0) {
    alert("🚫 Please enter a valid name and income before continuing.");
    return;
  }

  if (isNaN(numOfExpenses) || numOfExpenses <= 0) {
    alert("🚫 Invalid input. Please enter a valid number of expenses.");
    return;
  }

  for (let i = 1; i <= numOfExpenses; i++) {
    let expenseLabel = document.createElement("label");
    expenseLabel.textContent = `Enter expense ${i}: `;

    let expenseInput = document.createElement("input");
    expenseInput.type = "number";
    expenseInput.classList.add("expenseValue");
    expenseInput.placeholder = `Expense ${i} amount`;
    expenseInput.min = "0";
    expenseInput.required = true;

    expenseInputDiv.appendChild(expenseLabel);
    expenseInputDiv.appendChild(expenseInput);
    expenseInputDiv.appendChild(document.createElement("br"));
  }

  document.getElementById("calculateBudget").style.display = "inline-block";
  clearBudget.style.display = "inline-block";
}

function clearBudgetData(){
    clearBudgetFromLocal()
    budgetResult.innerHTML = "";
}

function startCalculateBudget() {
  let userBudget = {
    userName: userNameElement.value.trim(),
    income: parseFloat(userIncome.value),
    expenses: [],
    numOfExpenses: parseInt(numOfExpensesElement.value),
    totalExpense: 0,
    tax: 0,
    netIncome: 0,
    balance: 0,
    savings: 0,
    finalStatus: "",
  };

  if (!userBudget.userName || isNaN(userBudget.income) || userBudget.income <= 0) {
    alert("🚫 Invalid input. Please enter a valid name and income.");
    return;
  }

  for (let i = 0; i < expenseInput.length; i++) {
    let expense = parseFloat(expenseInput[i].value);
    userBudget.expenses.push(isNaN(expense) || expense < 0 ? 0 : expense);
  }

  calculateBudgetAll(userBudget);
  saveBudgetToLocal(userBudget)
  displayResult(userBudget);
}

function calculateTotalExpense(expenses) {
  let totalExpense = 0;
  for (let i = 0; i < expenses.length; i++) {
    totalExpense += expenses[i];
  }
  return totalExpense;
}

function calculateTax(income, taxRate) {
  return income * taxRate;
}

function calculateNetIncome(income, tax) {
  return income - tax;
}

function calculateBalance(netIncome, totalExpense) {
  return netIncome - totalExpense;
}

function calculateSavings(balance, savingRate) {
  return balance * savingRate;
}

function getFinancialStatus(savings) {
  if (savings >= 1000) return "💰 Your savings are Excellent!";
  else if (savings >= 500) return "👍 Your savings are Good.";
  else if (savings >= 200) return "⚠️ Your savings need Improvement.";
  else return "🚨 Your savings are Critical!";
}

function calculateBudgetAll(userBudget) {
  userBudget.totalExpense = calculateTotalExpense(userBudget.expenses);
  userBudget.tax = calculateTax(userBudget.income, 0.1);
  userBudget.netIncome = calculateNetIncome(userBudget.income, userBudget.tax);
  userBudget.balance = calculateBalance(userBudget.netIncome, userBudget.totalExpense);
  userBudget.savings = calculateSavings(userBudget.balance, 0.5);
  userBudget.finalStatus = getFinancialStatus(userBudget.savings);
}

function displayResult(userBudget) {
  budgetResult.innerHTML = `
    <p><strong>Name:</strong> ${userBudget.userName}</p>
    <p><strong>Income:</strong> ${userBudget.income}</p>
    <p><strong>Total Expenses:</strong> ${userBudget.totalExpense}</p>
    <p><strong>Tax (10%):</strong> ${userBudget.tax}</p>
    <p><strong>Net Income (after tax):</strong> ${userBudget.netIncome}</p>
    <p><strong>Balance (after expenses):</strong> ${userBudget.balance}</p>
    <p><strong>Savings (50% of balance):</strong> ${userBudget.savings}</p>
    <p><strong>Status:</strong> ${userBudget.finalStatus}</p>
  `;
}