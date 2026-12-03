// Array of shopping item objects.
let shoppingItems = [
    { name: "Milk", bought: false },
    { name: "Tomatoes", bought: false },
    { name: "Pasta", bought: false }
];

// Add an item when the user clicks the button.
document.getElementById("addItemButton").addEventListener("click", function() {
    const itemName = document.getElementById("itemInput").value;
    addShoppingItem(itemName);
});

// Add a new object to the shopping list array.
function addShoppingItem(itemName) {
    if (itemName != "") {
        const newItem = {
            name: itemName,
            bought: false
        };

        shoppingItems.push(newItem);
        document.getElementById("itemInput").value = "";
        displayShoppingList();
    }
}

// Display all items in the array.
function displayShoppingList() {
    const shoppingList = document.getElementById("shoppingItems");
    shoppingList.innerHTML = "";

    for (let i = 0; i < shoppingItems.length; i++) {
        const listItem = document.createElement("li");

        const itemCheckbox = document.createElement("input");
        itemCheckbox.type = "checkbox";
        itemCheckbox.checked = shoppingItems[i].bought;
        itemCheckbox.addEventListener("change", function() {
            shoppingItems[i].bought = itemCheckbox.checked;
            // Fade the item slightly when it is marked as bought.
            $(listItem).stop().animate({ opacity: itemCheckbox.checked ? 0.5 : 1 }, 200);
        });

        const itemText = document.createElement("span");
        itemText.textContent = " " + shoppingItems[i].name + " ";

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-item";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            deleteShoppingItem(i);
        });

        listItem.appendChild(itemCheckbox);
        listItem.appendChild(itemText);
        listItem.appendChild(deleteButton);
        // Use jQuery only for the list item entrance animation.
        $(listItem).hide();
        shoppingList.appendChild(listItem);
        $(listItem).slideDown(300);
    }

    document.getElementById("itemCount").textContent = "Total items: " + shoppingItems.length;
}

// Delete an item from the array using splice.
function deleteShoppingItem(index) {
    shoppingItems.splice(index, 1);
    displayShoppingList();
}

// Display the starting items.
displayShoppingList();
