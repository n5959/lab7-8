// PART A:

const results = document.querySelector("#results");

function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}
const myName = "Nicholas";
const myCity = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}`);

function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

const places = ["Library", "Gym", "Cafeteria", "Student Centre", "Bookstore"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(`Place: ${place}`);
}

const menu = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Veggie Wrap", category: "Meals", price: 9 },
  { title: "Iced Tea", category: "Drinks", price: 2 },
];
for (const item of menu) {
  show(`${item.title}: $${item.price}`);
}

function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}
show(`Total price: $${totalPrice(menu)}`);
