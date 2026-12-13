const expenseForm = document.getElementById("expenseForm");
const nameInput = document.getElementById("expenseName");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const expenseCount = document.getElementById("expenseCount");
const emptyMessage = document.getElementById("emptyMessage");
const saveStatus = document.getElementById("saveStatus");

let expenses = [];

// Page khulte hi purane expenses wapas laate hain
try {
    const savedExpenses = localStorage.getItem("expenseTracker");
    if (savedExpenses) {
        expenses = JSON.parse(savedExpenses);
    }
} catch (error) {
    saveStatus.textContent = "Could not load expenses";
}

// Yeh function expenses browser mein save karta hai
function saveExpenses() {
    try {
        localStorage.setItem("expenseTracker", JSON.stringify(expenses));
        saveStatus.textContent = "Saved locally";
    } catch (error) {
        saveStatus.textContent = "Changes not saved";
    }
}

// Paise ko rupees mein dikhate hain
function formatAmount(paise) {
    const rupees = paise / 100;
    return "₹" + rupees.toLocaleString("en-IN", { minimumFractionDigits: 2 });
}

// Yeh function saare expenses aur unka total dikhata hai
function showExpenses() {
    expenseList.textContent = "";
    expenseCount.textContent = expenses.length;
    emptyMessage.hidden = expenses.length > 0;
    let total = 0;

    expenses.forEach(function (expense, index) {
        total += expense.paise;

        const item = document.createElement("li");
        const details = document.createElement("div");
        const name = document.createElement("strong");
        const category = document.createElement("small");
        const amount = document.createElement("strong");
        const deleteButton = document.createElement("button");

        name.textContent = expense.name;
        category.textContent = expense.category;
        amount.textContent = formatAmount(expense.paise);
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete " + expense.name);

        // Delete dabane par sirf yahi expense hatega
        deleteButton.addEventListener("click", function () {
            expenses.splice(index, 1);
            saveExpenses();
            showExpenses();
        });

        details.append(name, category);
        item.append(details, amount, deleteButton);
        expenseList.appendChild(item);
    });

    totalAmount.textContent = formatAmount(total);
}

// Form submit hone par naya expense add karte hain
expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    if (name === "") {
        alert("Please enter an expense name.");
        nameInput.focus();
        return;
    }

    // Total sahi rakhne ke liye amount paise mein rakhte hain
    const expense = {
        name: name,
        paise: Math.round(Number(amountInput.value) * 100),
        category: categoryInput.value
    };

    expenses.unshift(expense);
    saveExpenses();
    showExpenses();
    expenseForm.reset();
});

showExpenses();
