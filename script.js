var totalIncome = 0;
var totalExpense = 0;
var balance = 0;
var serialNumber = 1;

var form = document.getElementById("expense-form");
var tableBody = document.getElementById("table-body");
var incomeDisplay = document.getElementById("income-amount");
var expenseDisplay = document.getElementById("expense-amount");
var balanceDisplay = document.getElementById("balance-amount");

function updateTotals() {
    balance = totalIncome - totalExpense;
    
    incomeDisplay.innerText = totalIncome;
    expenseDisplay.innerText = totalExpense;
    balanceDisplay.innerText = balance;
}

function addRowToTable(type, name, amount) {
    var newRow = document.createElement("tr");

    var cellSno = document.createElement("td");
    cellSno.innerText = serialNumber;
    serialNumber = serialNumber + 1;

    var cellName = document.createElement("td");
    cellName.innerText = name;

    var cellAmount = document.createElement("td");
    cellAmount.innerText = amount;

    var cellType = document.createElement("td");
    if (type === "income") {
        cellType.innerHTML = "<span class='icon-income'>&#8600;</span>";
        totalIncome = totalIncome + amount; 
    } else {
        cellType.innerHTML = "<span class='icon-expense'>&#8599;</span>";
        totalExpense = totalExpense + amount; 
    }

    var cellDelete = document.createElement("td");
    var deleteBtn = document.createElement("button");
    deleteBtn.innerText = "☒";
    deleteBtn.className = "delete-btn";
    
    deleteBtn.onclick = function() {
        newRow.remove();
        
        if (type === "income") {
            totalIncome = totalIncome - amount;
        } else {
            totalExpense = totalExpense - amount;
        }
        
        updateTotals();
    };
    
    cellDelete.appendChild(deleteBtn); 

    newRow.appendChild(cellSno);
    newRow.appendChild(cellName);
    newRow.appendChild(cellAmount);
    newRow.appendChild(cellType);
    newRow.appendChild(cellDelete);

    tableBody.appendChild(newRow);

    updateTotals();
}

form.onsubmit = function(event) {
    event.preventDefault();

    var typeInput = document.getElementById("entry-type").value;
    var nameInput = document.getElementById("entry-name").value;
    var amountInput = document.getElementById("entry-amount").value;

    var amountNumber = parseFloat(amountInput);

    if (nameInput === "") {
        alert("Please enter a name.");
        return;
    }
    if (amountInput === "" || amountNumber <= 0) {
        alert("Please enter a valid amount greater than 0.");
        return;
    }

    addRowToTable(typeInput, nameInput, amountNumber);

    document.getElementById("entry-name").value = "";
    document.getElementById("entry-amount").value = "";
};

addRowToTable("income", "income", 25000);
addRowToTable("expense", "rent", 18000);
