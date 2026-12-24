// EDIT THESE DETAILS BEFORE PUBLISHING YOUR WEBSITE.
const BUSINESS = {
  name: "Intimate Catering",
  phone: "919444010599",
  displayPhone: "+91 94440 10599",
  location: "Chennai, Tamil Nadu"
};

// Combo packages sourced from the provided Intimate Caterers Menu.
const MENU = [
  {name:"Tiffen Combo 1", category:"Veg Tiffen", subtitle:"Classic morning spread", description:"Tea or coffee, Kesari, Idly, Uthappam and more.", items:["Tea / Coffee","Kesari","Idly","Uthappam","Pongal","Idiyappam","Medhu Vada / Masal Vada","Sambar","Thengai Chutney","Kaara Chutney","Kaikari Kurma","Valai Illai","Thaneer Bottle"]},
  {name:"Tiffen Combo 2", category:"Veg Tiffen", subtitle:"Sweet & savoury favourites", description:"Tea or coffee, Gulab Jamun, Poori and a complete tiffen spread.", items:["Tea / Coffee","Gulab Jamun","Idly","Uthappam","Rava Kichadi","Poori","Medhu Vada / Masal Vada","Sambar","Thengai Chutney","Kaara Chutney","Urulai Masala","Valai Illai","Thaneer Bottle","Podi Nei"]},
  {name:"Lunch Combo 1", category:"Veg Lunch", subtitle:"Traditional vegetarian lunch", description:"Juice, Gulab Jamun, Veg Biriyani and a complete banana-leaf menu.", items:["Watermelon / Pineapple Juice","Gulab Jamun","Veg Biriyani","Urulai Masala / Urulai Puttu","Poriyal","Thayir Pachadi","Rice","Sambar","Rasam","Chips","Appalam","Moor","Mangai Urukai","Valai Illai","Water Bottle"]},
  {name:"Lunch Combo 2", category:"Veg Lunch", subtitle:"A grand lunch experience", description:"Juice, sweets, Biriyani, Usili and classic accompaniments.", items:["Watermelon / Pineapple Juice","Kaju Katli / Gulab Jamun","Veg Biriyani","Urulai Masala / Urulai Puttu","Parupu / Beans Usili","Thayir Pachadi","Rice","Sambar","Rasam","Vatha Kulambu","Thayir","Chips","Appalam","Moor Milagai","Mangai Urukai","Valai Illai","Water Bottle"]},
  {name:"Dinner Combo 1", category:"Veg Dinner", subtitle:"Premium evening feast", description:"Juice, desserts, starters, Biriyani and a generous dinner spread.", items:["Kirni / Watermelon Juice","Badam Halwa","Cutlet","Spring Roll","Idly","Uthappam","Parotta","Chappati","Mushroom Biriyani","Urulai Masala","Poriyal","Onion Raitha","Tiffen Sambar","Chutney (2 Varieties)","Kaikari Kurma","Paneer Butter Masala","White Rice","Sambar","Rasam","Moor","Vatha Kulambu","Chips","Appalam","Moor Milagai","Mangai Urukai","Cassata Ice Cream","Valai Illai","Thaneer Bottle"]},
  {name:"Dinner Combo 2", category:"Veg Dinner", subtitle:"Celebration dinner", description:"Cutlet, Idly, Uthappam, Parotta, Biriyani and festive desserts.", items:["Watermelon / Pineapple Juice","Kaju Katli","Cutlet","Idly","Uthappam","Parotta","Veg Biriyani","Urulai Masala","Poriyal","Thayir Pachadi","Tiffen Sambar","Chutney (2 Varieties)","Kaikari Kurma","Sambar Satham","Thayir Satham","White Rice","Rasam","Chips","Appalam","Mangai Urukai","Cassata Ice Cream","Valai Illai","Thaneer Bottle"]},
  {name:"Non-Veg Tiffen", category:"Non-Veg", subtitle:"Hearty tiffen combo", description:"Tea or coffee, Kesari, Idly, Uthappam and chicken favourites.", items:["Tea / Coffee","Kesari","Idly","Uthappam","Idiyappam","Masal Vada","Chicken / Mutton Kolambu","Thengai Chutney","Kaara Chutney","Mutta Poriyal","Valai Illai","Thaneer Bottle"]},
  {name:"Non-Veg Lunch", category:"Non-Veg", subtitle:"Classic chicken menu", description:"Juice, Bread Halwa, Biriyani and chicken specials.", items:["Kirni / Watermelon Juice","Bread Halwa","Parotta","Naan / Idiyappam","Chicken Gravy","Chicken / Mutton Biriyani","Thayir Pachadi","Katharikai Pachadi","Chicken 65","Cassata Ice Cream","Valai Illai","Water Bottle"]},
  {name:"Non-Veg Dinner", category:"Non-Veg", subtitle:"Grand non-veg spread", description:"Juice, Bread Halwa, Biriyani, Chicken 65 and traditional sides.", items:["Watermelon / Pineapple Juice","Bread Halwa","Chicken / Mutton Biriyani","Thayir Pachadi","Katharikai Pachadi","Chicken 65","Rice","Rasam","Mangai Urukai","Valai Illai","Water Bottle"]},
  {name:"Non-Veg Lunch Special", category:"Non-Veg", subtitle:"Authentic festive lunch", description:"Juice, sweets, Poriyal, Chicken or Mutton specials and sides.", items:["Watermelon / Pineapple Juice","Kaju Katli / Gulab Jamun","Urulai Masala","Poriyal","Rice","Chicken / Mutton Kolambu","Chicken / Mutton Thooku","Chicken 65","Rasam","Thayir","Appalam","Mangai Urukai","Valai Illai","Water Bottle"]}
];

document.querySelectorAll("[data-business-name]").forEach(el => el.textContent = BUSINESS.name);
document.querySelectorAll("[data-phone]").forEach(el => el.textContent = BUSINESS.displayPhone);
document.querySelectorAll("[data-location]").forEach(el => el.textContent = BUSINESS.location);
document.getElementById("year").textContent = new Date().getFullYear();

const filters = ["All", ...new Set(MENU.map(item => item.category))];
const filterContainer = document.getElementById("menuFilters");
const grid = document.getElementById("menuGrid");

function renderMenu(category = "All") {
  grid.innerHTML = MENU.filter(item => category === "All" || item.category === category).map(item => `
    <article class="menu-card reveal">
      <div class="package-header">
        <span class="package-number">${String(MENU.indexOf(item) + 1).padStart(2, "0")}</span>
        <div>
          <p>${item.category}</p>
          <h3>${item.name}</h3>
        </div>
      </div>
      <div class="package-body">
        <span class="package-subtitle">${item.subtitle}</span>
        <p class="package-description">${item.description}</p>
        <button class="package-toggle" type="button" aria-expanded="false">
          View menu <span>+</span>
        </button>
        <ul class="package-items">${item.items.map(dish => `<li>${dish}</li>`).join("")}</ul>
      </div>
    </article>`).join("");

  document.querySelectorAll(".package-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".menu-card");
      const open = card.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.innerHTML = `${open ? "Hide menu" : "View menu"} <span>${open ? "−" : "+"}</span>`;
    });
  });
}
filters.forEach((category, index) => {
  const button = document.createElement("button");
  button.className = `filter-btn ${index === 0 ? "active" : ""}`;
  button.textContent = category;
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    renderMenu(category);
  });
  filterContainer.appendChild(button);
});
renderMenu();

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const type = document.getElementById("eventType").value;
  const guests = document.getElementById("guestCount").value || "Not specified";
  const message = document.getElementById("message").value.trim() || "Please contact me with details.";
  const text = `Hello ${BUSINESS.name}, I would like to enquire about catering.\\nName: ${name}\\nEvent: ${type}\\nGuests: ${guests}\\nDetails: ${message}`;
  window.open(`https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(text)}`, "_blank");
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll("#navLinks a").forEach(link => link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open")));
