/**
 * Expense Tracker Script
 * ----------------------
 * This script manages a simple expense tracking system.
 * It allows users to:
 *  - Input expenses with a name, category, and amount.
 *  - Automatically format values as Brazilian Real (BRL).
 *  - Display a dynamic list of all added expenses.
 *  - Remove individual expenses from the list.
 *  - Automatically update the total value and quantity of expenses.
 *
 * Main functions:
 *  - formatCurrencyBRL(): Formats numeric values as BRL currency.
 *  - expenseAdd(): Dynamically creates and adds an expense item to the DOM.
 *  - updateTotals(): Calculates and displays total expenses and quantity.
 *  - formClear(): Resets form fields after submission.
 *
 * Dependencies:
 *  - HTML elements: form, ul (expense list), aside (summary)
 *  - Images: category icons and a remove icon
 */

const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

// Select main UI elements for the expense list and totals
const expenseList = document.querySelector("ul");
const expenseQuantity = document.querySelector("aside header p span");
const expenseTotal = document.querySelector("aside header h2");

// Format the currency input as the user types
amount.oninput = () => {
  // Remove all non-numeric characters
  let value = amount.value.replace(/\D/g, "");

  // Convert to cents
  value = Number(value) / 100;

  // Display formatted value
  amount.value = formatCurrencyBRL(value);
};

// Format numbers as Brazilian Real currency
function formatCurrencyBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Handle form submission to create a new expense
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  };

  expenseAdd(newExpense);
});

// Create and insert a new expense item into the list
function expenseAdd(newExpense) {
  try {
    // Create the main list item
    const expenseItem = document.createElement("li");
    expenseItem.classList.add("expense");

    // Create and configure the category icon
    const expenseIcon = document.createElement("img");
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
    expenseIcon.setAttribute("alt", newExpense.category_name);

    // Create the container for name and category
    const expenseInfo = document.createElement("div");
    expenseInfo.classList.add("expense-info");

    // Add expense name
    const expenseName = document.createElement("strong");
    expenseName.textContent = newExpense.expense;

    // Add category name
    const expenseCategory = document.createElement("span");
    expenseCategory.textContent = newExpense.category_name;

    // Add formatted amount
    const expenseAmount = document.createElement("span");
    expenseAmount.classList.add("expense-amount");
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount
      .toUpperCase()
      .replace("R$", "")}`;

    // Create and configure remove icon
    const removeIcon = document.createElement("img");
    removeIcon.classList.add("remove-icon");
    removeIcon.setAttribute("src", "./img/remove.svg");
    removeIcon.setAttribute("alt", "remove");

    // Assemble all parts into the list item
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);
    expenseInfo.append(expenseName, expenseCategory);

    // Append item to the list
    expenseList.append(expenseItem);

    // Clear form and update totals
    formClear();
    updateTotals();
  } catch (error) {
    alert("Error adding expense");
    console.error(error);
  }
}

// Calculate and update total amount and number of expenses
function updateTotals() {
  try {
    const items = expenseList.children;

    // Display total number of expenses
    expenseQuantity.textContent = `${items.length} ${
      items.length > 1 ? "expenses" : "expense"
    }`;

    total = 0;

    // Iterate through all expenses and sum the values
    for (let i = 0; i < items.length; i++) {
      const itemAmount = items[i].querySelector(".expense-amount");

      let value = itemAmount.textContent
        .replace(/[^\d,]/g, "")
        .replace(",", ".");

      value = parseFloat(value);

      if (isNaN(value)) {
        return alert("The value does not seem to be a number");
      }

      total += Number(value);
    }

    // Add currency symbol and formatted total
    const symbolBRL = document.createElement("small");
    symbolBRL.textContent = "R$";

    total = formatCurrencyBRL(total).toUpperCase().replace("R$", "");

    expenseTotal.innerHTML = "";
    expenseTotal.append(symbolBRL, total);
  } catch (error) {
    console.error(error);
    alert("Error updating total value");
  }
}

// Detect clicks on the list and remove an expense if clicked on the remove icon
expenseList.addEventListener("click", (event) => {
  // Check if the click was on a remove icon
  if (event.target.classList.contains("remove-icon")) {
    // Remove the parent list item
    const item = event.target.closest(".expense");
    item.remove();
    updateTotals();
  }
});

// Clear form inputs and reset focus
function formClear() {
  expense.value = "";
  category.value = "";
  amount.value = "";

  expense.focus();
}