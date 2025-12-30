// KGL Inventory Processing System (Course 2)
// Part A: Function Implementation 
// 1. Function calculateProcurementCost
function calculateProcurementCost(tonnageInkg, pricePerkg) {
    // Check for invalid input (non-number or negative) 
    if (typeof tonnageInkg !== 'number' || tonnageInkg < 0 ||
        typeof pricePerkg !== 'number' || pricePerkg < 0) {
        return "Invalid input";
    }

    // Calculate and return the total cost 
    return tonnageInkg * pricePerkg;
}

// Test cases
console.log("Cost 1 (Valid):", calculateProcurementCost(1500, 500)); // 750000
console.log("Cost 2 (Invalid Tonnage):", calculateProcurementCost(-10, 500)); // Invalid input
console.log("Cost 3 (Invalid Price Type):", calculateProcurementCost(100, "500")); // Invalid input


const validateBuyerName = (buyerName) => { // Arrow function 
    // Check if name is not empty AND length is 2 or more 
    return buyerName.length >= 2 && buyerName !== "";
};

// Test cases
console.log("Name Valid (John):", validateBuyerName("John")); // true
console.log("Name Invalid (J):", validateBuyerName("J")); // false
console.log("Name Invalid (Empty):", validateBuyerName("")); // false


function checkUserAuthorization(role) {
    // Use a switch statement 
    switch (role) {
        case 'Manager':
            return "procurement_and_sales"; 
        case 'Sales Agent':
            return "sales_only";
        case 'Director':
            return "view_aggregations"; 
        default:
            return "unauthorized";
    }
}

// Test cases
console.log("Auth (Manager):", checkUserAuthorization('Manager')); // procurement_and_sales
console.log("Auth (Agent):", checkUserAuthorization('Sales Agent')); // sales_only
console.log("Auth (Default):", checkUserAuthorization('Clerk')); // unauthorized


// Part B: Object Creation and Manipulation

// 4. function createSalesRecord
/**
 * Creates a sales record object. 
 * @param {string} produceName - Name of the produce.
 * @param {number} tonnage - Tonnage in kgs.
 * @param {string} buyerName - Name of the buyer.
 * @param {number} amountPaid - Amount paid.
 * @returns {object} The sales record object.
 */
function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
    return { // 
        // Generate a random ID between 1000-9999 
        id: Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000,
        produceName: produceName, // 
        tonnageInkgs: tonnage, // 
        buyerName: buyerName, // 
        amountPaid: amountPaid, // 
        saleDate: new Date(), // Current date 
        isCreditSale: false // Default value 
    }; 
}

// 5. Create a record and manipulate it
let salesRecord = createSalesRecord('Grain Maize', 1200, 'Alex K.', 720000);

// Add 'branch' property using dot notation 
salesRecord.branch = "Maganjo";

// Modify 'isCreditSale'
salesRecord.isCreditSale = true;

// Add 'dueDate' property using bracket notation 
salesRecord['dueDate'] = new Date('2026-01-30');

// Get all property names and log them 
const propertyNames = Object.keys(salesRecord);
console.log("Sales Record Property Names:", propertyNames);


// 6. Iterate over the sales record using for...in loop 
console.log("\nSales Record Details:");
for (let prop in salesRecord) {
    // Check if the property belongs to the object itself (good practice)
    if (salesRecord.hasOwnProperty(prop)) {
        console.log(`Property: ${prop}, Value: ${salesRecord[prop]}`);
    }
}


// 7. Calculate total and average tonnage.
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];
let totalTonnage = 0; // Initialize accumulator

// Use a traditional for loop
for (let i = 0; i < weeklyTonnage.length; i++) {
    totalTonnage += weeklyTonnage[i]; // Calculate total tonnage
}

// Calculate the average daily tonnage 
const averageDailyTonnage = totalTonnage / weeklyTonnage.length;

// Log both results
console.log(`\nTotal Tonnage for the week: ${totalTonnage} kgs`);
console.log(`Average Daily Tonnage: ${averageDailyTonnage.toFixed(2)} kgs`);



// 8. Array of sales records and for...of loop 

// Create at least 5 records with varying data
let salesRecordsArray = [
    createSalesRecord('Beans', 500, 'Dealer A', 275000), // isCreditSale: false
    createSalesRecord('Grain Maize', 1500, 'Dealer B', 720000),
    createSalesRecord('Cow peas', 800, 'Dealer C', 480000),
    createSalesRecord('G-nuts', 2000, 'Dealer D', 1440000),
    createSalesRecord('Soybeans', 1000, 'Dealer E', 580000)
];

// Manually set some to credit sales for the check
salesRecordsArray[1].isCreditSale = true; // Credit Sale
salesRecordsArray[3].isCreditSale = true; // Credit Sale
salesRecordsArray[4].isCreditSale = true; // Credit Sale


let creditSalesCount = 0; // Initialize counter

// Use a for...of loop 
for (const record of salesRecordsArray) {
    // Skip non-credit sales using continue
    if (record.isCreditSale !== true) { // Check if not a credit sale
        continue;
    }
    
    // If we reach here, it's a credit sale, so increment the count
    creditSalesCount++;
}

// Log the result
console.log(`Total credit sales: ${creditSalesCount}`);



// 9. Simulate stock check
let inventory = [
    {name: 'Beans', tonnage: 500}, 
    {name: 'Maize', tonnage: 0}, 
    {name: 'G-nuts', tonnage: 300} 
];

// Use a for loop with a break statement
for (let i = 0; i < inventory.length; i++) {
    const item = inventory[i];
    
    // Search for the first item with tonnage === 0
    if (item.tonnage === 0) {
        // Log alert and exit immediately
        console.log(`Manager Alert: ${item.name} is out of stock`);
        break; 
    }
}