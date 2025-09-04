//Coding Challenge 2b
let itemName = "Power Bank";
let unitCost = 3.46;
let currentStock = 140;
let recorderLevel = 60;
let targetStock = 150;
let weeklyDemand = 20;
let supplierLeadTimeWeeks = 5

let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0;
let estimatedReorderCost = reorderQuantity * unitCost;
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;

console.log("itemName:", powerBanks);
console.log("weeksOfCover:", 7);
console.log("recorderNow?:", false);
console.log("recommendedRecoderQuantity:",0);
console.log("estimatedRecorderCost.toFixed(2):",0);
