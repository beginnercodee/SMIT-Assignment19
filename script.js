// 1. Setup basic variables to keep track of our money and row numbers
var totalIncome = 0;
var totalExpense = 0;
var balance = 0;
var serialNumber = 1; // This will go up by 1 every time we add a row

// 2. Get the HTML elements we need to change
var form = document.getElementById("expense-form");
var tableBody = document.getElementById("table-body");
var incomeDisplay = document.getElementById("income-amount");
var expenseDisplay = document.getElementById("expense-amount");
var balanceDisplay = document.getElementById("balance-amount");

// 3. Create a function to update the numbers on the screen
function updateTotals() {
    balance = totalIncome - totalExpense;
    
    // Update the text inside the HTML elements
    incomeDisplay.innerText = totalIncome;
    expenseDisplay.innerText = totalExpense;
    balanceDisplay.innerText = balance;
}

// 4. Create a function to add a single row to our table
function addRowToTable(type, name, amount) {
    // Create a new empty table row (<tr>)
    var newRow = document.createElement("tr");

    // Create the Serial Number cell
    var cellSno = document.createElement("td");
    cellSno.innerText = serialNumber;
    serialNumber = serialNumber + 1; // Increase for the next time

    // Create the Name cell
    var cellName = document.createElement("td");
    cellName.innerText = name;

    // Create the Amount cell
    var cellAmount = document.createElement("td");
    cellAmount.innerText = amount;

    // Create the Type cell (with the arrows)
    var cellType = document.createElement("td");
    if (type === "income") {
        cellType.innerHTML = "<span class='icon-income'>&#8600;</span>";
        totalIncome = totalIncome + amount; // Add to income
    } else {
        cellType.innerHTML = "<span class='icon-expense'>&#8599;</span>";
        totalExpense = totalExpense + amount; // Add to expense
    }

    // Create the Delete button cell
    var cellDelete = document.createElement("td");
    var deleteBtn = document.createElement("button");
    deleteBtn.innerText = "☒";
    deleteBtn.className = "delete-btn";
    
    // Tell the delete button what to do when clicked
    deleteBtn.onclick = function() {
        newRow.remove(); // Remove this row from the screen
        
        // Subtract the amount from our totals
        if (type === "income") {
            totalIncome = totalIncome - amount;
        } else {
            totalExpense = totalExpense - amount;
        }
        
        updateTotals(); // Refresh the numbers on the screen
    };
    
    cellDelete.appendChild(deleteBtn); // Put the button inside the cell

    // Attach all the cells to our new row
    newRow.appendChild(cellSno);
    newRow.appendChild(cellName);
    newRow.appendChild(cellAmount);
    newRow.appendChild(cellType);
    newRow.appendChild(cellDelete);

    // Attach the finished row to the table body
    tableBody.appendChild(newRow);

    // Refresh the numbers on the screen
    updateTotals();
}

// 5. Tell the form what to do when we click "Add Expense"
form.onsubmit = function(event) {
    event.preventDefault(); // Stop the page from reloading

    // Get the values typed into the form
    var typeInput = document.getElementById("entry-type").value;
    var nameInput = document.getElementById("entry-name").value;
    var amountInput = document.getElementById("entry-amount").value;

    // Convert the amount text into a real math number
    var amountNumber = parseFloat(amountInput);

    // Basic Validation: Check if inputs are empty
    if (nameInput === "") {
        alert("Please enter a name.");
        return; // Stop running the function
    }
    if (amountInput === "" || amountNumber <= 0) {
        alert("Please enter a valid amount greater than 0.");
        return; // Stop running the function
    }

    // Use our function to add the new data to the table
    addRowToTable(typeInput, nameInput, amountNumber);

    // Clear the form boxes for next time
    document.getElementById("entry-name").value = "";
    document.getElementById("entry-amount").value = "";
};

// 6. Pre-populate the starting data
addRowToTable("income", "income", 25000);
addRowToTable("expense", "rent", 18000);
addRowToTable("expense", "food", 5000);