
var expenses = JSON.parse(localStorage.getItem("expenses")) || [];

var list = document.getElementById("list");
var totalText = document.getElementById("total");
var errorText = document.getElementById("error");


function saveData() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}


function addExpense() {
  var title = document.getElementById("title").value.trim();
  var amount = document.getElementById("amount").value;
  var category = document.getElementById("category").value;

  
  if (title == "" || amount == "") {
    errorText.textContent = "Please enter expense name and amount.";
    return;
  }

  if (Number(amount) <= 0) {
    errorText.textContent = "Amount must be greater than 0.";
    return;
  }

  errorText.textContent = "";

  var expense = {
    id: Date.now() + "-" + Math.floor(Math.random() * 100000),
    title: title,
    amount: Number(amount),
    category: category
  };

  expenses.push(expense);
  saveData();
  showExpenses();

  
  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
}


function deleteExpense(id) {
  expenses = expenses.filter(function (e) {
    return e.id != id;
  });
  saveData();
  showExpenses();
}


function showExpenses() {
  list.innerHTML = "";
  var total = 0;

  if (expenses.length == 0) {
    list.innerHTML = "<p class='empty'>No expenses added yet.</p>";
  }

  for (var i = 0; i < expenses.length; i++) {
    var e = expenses[i];
    total = total + e.amount;

    var li = document.createElement("li");

    
    var info = document.createElement("div");
    info.className = "info";
    info.textContent = e.title;
    var cat = document.createElement("span");
    cat.textContent = e.category;
    info.appendChild(cat);

    
    var right = document.createElement("div");
    right.className = "right";
    var amt = document.createElement("div");
    amt.textContent = "₹ " + e.amount;

    var btn = document.createElement("button");
    btn.className = "delete-btn";
    btn.textContent = "Delete";
    btn.setAttribute("data-id", e.id);
    btn.onclick = function () {
      deleteExpense(this.getAttribute("data-id"));
    };

    right.appendChild(amt);
    right.appendChild(btn);
    li.appendChild(info);
    li.appendChild(right);
    list.appendChild(li);
  }

  totalText.textContent = total;
}


showExpenses();
