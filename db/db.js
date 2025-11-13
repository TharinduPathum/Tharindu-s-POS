// db/DB.js
import { Customer } from "../model/Customer.js";
import { Item } from "../model/Item.js";
import { Order } from "../model/Order.js";

// sample data
export let customers = [
    new Customer("C001", "Janaka", "Kahatagasdigiliya", "0718080900"),
    new Customer("C002", "Priyantha", "Dehiattakandiya", "0781003044"),
    new Customer("C003", "Kumara", "Nochchiyagama", "0755277527"),
    new Customer("C004", "Nimal", "Medawachchiya", "0778866009"),
    new Customer("C005", "Sunil", "Girandurukotte", "0767676677"),
];

export let items = [
    new Item("I001", "Rice 5kg", 1100, 10),
new Item("I002", "Sugar 1kg", 280, 25),
new Item("I003", "Flour 1kg", 220, 30),
new Item("I004", "Dhal 1kg", 450, 15),
new Item("I005", "Milk Powder 400g", 980, 20),
new Item("I006", "Coconut Oil 1L", 950, 18),
new Item("I007", "Soap Bar 100g", 160, 40),
new Item("I008", "Shampoo 200ml", 600, 12),
new Item("I009", "Toothpaste 120g", 350, 25),
new Item("I010", "Tea 200g", 780, 16),
new Item("I011", "Coffee 100g", 520, 20),
new Item("I012", "Salt 1kg", 130, 50),
new Item("I013", "Biscuit Packet", 420, 35),
new Item("I014", "Noodles Packet", 180, 45),
new Item("I015", "Tomato Sauce 500ml", 650, 10),
new Item("I016", "Soy Sauce 300ml", 480, 8),
new Item("I017", "Vinegar 500ml", 400, 10),
new Item("I018", "Ketchup 500ml", 720, 12),
new Item("I019", "Margarine 250g", 540, 10),
new Item("I020", "Butter 250g", 880, 15),
new Item("I021", "Yoghurt Cup", 150, 40),
new Item("I022", "Ice Cream 1L", 1250, 5),
new Item("I023", "Soft Drink 1.5L", 650, 20),
new Item("I024", "Water Bottle 1L", 180, 35),
new Item("I025", "Bread Loaf", 200, 25),
new Item("I026", "Eggs 1 Dozen", 720, 10),
new Item("I027", "Chicken 1kg", 1250, 15),
new Item("I028", "Fish 1kg", 1450, 12),
new Item("I029", "Beef 1kg", 1650, 10),
new Item("I030", "Mutton 1kg", 2100, 6),
new Item("I031", "Rice 10kg", 2200, 8),
new Item("I032", "Soap Powder 1kg", 750, 20),
new Item("I033", "Toilet Cleaner 500ml", 560, 10),
new Item("I034", "Dish Wash Liquid 500ml", 480, 18),
new Item("I035", "Tissue Roll", 150, 40),
new Item("I036", "Detergent Liquid 1L", 980, 10),
new Item("I037", "Hand Sanitizer 100ml", 350, 25),
new Item("I038", "Face Mask Box (50pcs)", 1100, 10),
new Item("I039", "Toothbrush", 180, 25),
new Item("I040", "Shaving Cream 100ml", 520, 8),
new Item("I041", "Razor Pack", 450, 12),
new Item("I042", "Hair Gel 200ml", 680, 10),
new Item("I043", "Body Lotion 400ml", 950, 6),
new Item("I044", "Perfume 100ml", 1850, 5),
new Item("I045", "Rice Flour 1kg", 250, 30),
new Item("I046", "Chilli Powder 200g", 380, 18),
new Item("I047", "Turmeric Powder 200g", 320, 20),
new Item("I048", "Curry Powder 200g", 360, 15),
new Item("I049", "Pepper Powder 100g", 420, 10),
new Item("I050", "Mustard Seeds 100g", 200, 25)


];

export let orders = JSON.parse(localStorage.getItem("orders")) || [];
