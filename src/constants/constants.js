// CLASSIC COFFEES 
// - Latte
// - Mocha
// - Americano 
// - Cappuccino 

// SPECIALTY COFFEES
// - Vanilla 
// - Fog breaker 
// - Coconut 
// - Blueberry 
// - Maple cinnamon 
// - French toast
// - Caramel
// - Cinnamon bun
// - Butterbeer 
// - Cookie butter 

// OTHER DRINKS 
// - Hot chocolate 
// - Thai iced tea (maybe)
const ESPRESSO = ["1 shot", "2 shots"];
const TYPE = ["iced", "hot"];
const COLD_FOAM = [
	"None",
	"Vanilla", 
	"Ube", 
	"Maple Cinnamon", 
	"Caramel", 
	"Sweet Cream"
];
const MILK = ["oat", "2%", "whole"];


export const CLASSIC_COFFEES = [
  { 
		label: "latte", 
		ingredients: "Espresso, Milk", 
		options: {
			espresso: ESPRESSO, 
			type: TYPE, 
			milk: MILK
		},
		type: "classic coffees"
	}, 
  { 
		label: "mocha", 
		ingredients: "Espresso, Milk, Chocolate",
		options: {
			espresso: ESPRESSO, 
			type: TYPE, 
			milk: MILK
		},
		type: "classic coffees"
	}, 
  { 
		label: "americano", 
		ingredients: "Espresso, Water", 
		options: {
			espresso: ESPRESSO
		},
		type: "classic coffees"
	}, 
  { 
		label: "cappuccino", 
		ingredients: "Espresso, Milk", 
		options: {
			espresso: ESPRESSO
		},
		type: "classic coffees"
	}
]

export const SPECIALTY_COFFEES = [
    { 
			label: "vanilla", 
			ingredients: "Torani Vanilla Syrup, Bourbon Vanilla Bean Paste", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				coldFoam: COLD_FOAM, 
				milk: MILK
			},
			type: "specialty coffees"
		}, 
    { 
			label: "caramel", 
			ingredients: "Ghirardelli Caramel Syrup", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				coldFoam: COLD_FOAM, 
				milk: MILK
			},
			type: "specialty coffees"
		},
    { 
			label: "coconut",
			ingredients: "Homemade Coconut Syrup", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				coldFoam: COLD_FOAM, 
				milk: MILK
			},
			type: "specialty coffees"
		}, 
    { 
			label: "blueberry", 
			ingredients: "Blueberry Cold Foam, Catalina Crunch Blueberry Muffin Cereal Milk", 
			options: {
				espresso: ESPRESSO
			},
			type: "specialty coffees"
		},
    { 
			label: "french toast", 
			ingredients: "Brown Sugar, Cinnamon, Maple Syrup", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				coldFoam: COLD_FOAM, 
				milk: MILK
			},
			type: "specialty coffees"
		}, 
    { 
			label: "dulce de leche", 
			ingredients: "Nestlé Dulce De Leche", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				coldFoam: COLD_FOAM, 
				milk: MILK
			},
			type: "specialty coffees"
		},
    { 
			label: "cookie butter", 
			ingredients: "Biscoff Creamy Cookie Butter, Brown Sugar", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				coldFoam: COLD_FOAM, 
				milk: MILK
			},
			type: "specialty coffees"
		}, 
    { 
			label: "maple cinnamon", 
			ingredients: "Maple Syrup, Cinnamon", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				coldFoam: COLD_FOAM, 
				milk: MILK
			},
			type: "specialty coffees"
		}, 
    { 
			label: "cinnamon bun", 
			ingredients: "Trader Joe's Cinnamon Bun Spread, Brown Sugar, Cinnamon", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				milk: MILK
			},
			type: "specialty coffees"
		}, 
    { 
			label: "fog breaker", 
			ingredients: "Honey, Torani Vanilla Syrup, Cinnamon", 
			options: {
				espresso: ESPRESSO, 
				type: TYPE, 
				coldFoam: COLD_FOAM, 
				milk: MILK
			},
			type: "specialty coffees"
		},
    { 
			label: "butterbeer", 
			ingredients: "Coffee Mate Harry Potter Butterbeer Cold Foam, Caramel", 
			options: {
				espresso: ESPRESSO, 
				milk: MILK
			},
			type: "specialty coffees"
		}, 
];

export const OTHER_DRINKS = [
    { 
			label: "hot chocolate", 
			ingredients: "Fairlife Chocolate Milk Steamed", 
			options: {}, 
			type: "other drinks"
		}
]


// MENU CUSTOMIZE 
export const CUSTOMIZE = [
	{ label: "espresso", options: ["1 shot", "2 shots"]}, 
	{ label: "type", options: ["iced", "hot"]}, 
	{ label: "cold foam", options: ["vanilla", "ube", "maple cinnamon", "caramel"]}, 
	{ label: "milk", options: ["oat", "2%", "whole"]}
]

