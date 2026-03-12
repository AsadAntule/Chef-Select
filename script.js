// NAVBAR AND SCROLL REVEAL
document.addEventListener('DOMContentLoaded', function () {
  let navItems = document.querySelectorAll('.nav-links a');

  navItems.forEach(function (link) {
    link.addEventListener('click', function (e) {
      navItems.forEach(function (item) {
        item.classList.remove('active');
      });
      this.classList.add('active');
    });
  });

  let revealElements = document.querySelectorAll('.scroll-reveal');
  let observer = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(function (el) {
    observer.observe(el);
  });
});

// MENU FILTERING
function filterMenu(category) {
  let buttons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  let clickedButton = event.target;
  clickedButton.classList.add("active");

  let cards = document.querySelectorAll(".cuisine-card");
  for (let i = 0; i < cards.length; i++) {
    let card = cards[i];
    if (category === "all" || card.classList.contains(category)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
}

// MODAL LOGIC 
let currentSelectedPrice = 0;
let currentSelectedTitle = "";
let currentSelectedChef = "";

function openModal(title, price, imageSrc, description, chefName, isSpecial = false) {
  let modal = document.getElementById("cuisineModal");
  let modalTitle = document.getElementById("modalTitle");
  let modalChefName = document.getElementById("modalChefName");
  let modalPrice = document.getElementById("modalPrice");
  let modalImg = document.getElementById("modalImg");
  let modalDesc = document.getElementById("modalDesc");
  let confirmMsg = document.getElementById("confirmMsg");
  let modalBadge = document.getElementById("modalBadge");

  modalTitle.innerText = title;
  if (modalChefName) { modalChefName.innerText = "👨‍🍳 By " + chefName; }
  modalPrice.innerText = "₹" + price;
  modalImg.src = imageSrc;
  modalDesc.innerText = description;

  if (modalBadge) {
    if (isSpecial) {
      modalBadge.classList.remove("hidden");
    } else {
      modalBadge.classList.add("hidden");
    }
  }

  currentSelectedPrice = price;
  currentSelectedTitle = title;
  currentSelectedChef = chefName;

  confirmMsg.classList.add("hidden");
  modal.classList.add("active");
}

function closeModal() {
  let modal = document.getElementById("cuisineModal");
  modal.classList.remove("active");
}

// LOCAL STORAGE
function selectCuisine() {
  localStorage.setItem("chefPricePerHead", currentSelectedPrice);
  localStorage.setItem("chefCuisineName", currentSelectedTitle);
  localStorage.setItem("chefName", currentSelectedChef);

  let confirmMsg = document.getElementById("confirmMsg");
  confirmMsg.classList.remove("hidden");

  setTimeout(function () {
    window.location.href = "booking.html";
  }, 1500);
}

// BOOKING PAGE
function loadBookingData() {
  let priceInput = document.getElementById("pricePerHead");
  let chefInput = document.getElementById("selectedChef");
  let warningMsg = document.getElementById("noCuisineWarning");

  if (priceInput !== null) {
    let savedPrice = localStorage.getItem("chefPricePerHead");
    let savedChef = localStorage.getItem("chefName");

    if (savedPrice !== null) {
      priceInput.value = savedPrice;
      if (savedChef !== null && chefInput !== null) {
        chefInput.value = savedChef;
      }
      warningMsg.classList.add("hidden");
    } else {
      warningMsg.classList.remove("hidden");
    }
  }
}

function liveCalculate() {
  let numGuests = document.getElementById("numGuests").value;
  let pricePerHead = document.getElementById("pricePerHead").value;
  let liveTotalDisplay = document.getElementById("liveTotalDisplay");
  let liveTotal = document.getElementById("liveTotal");

  if (numGuests > 0 && pricePerHead > 0) {
    let total = numGuests * pricePerHead;
    if (liveTotalDisplay) liveTotalDisplay.classList.remove("hidden");
    if (liveTotal) liveTotal.innerText = total;
  } else {
    if (liveTotalDisplay) liveTotalDisplay.classList.add("hidden");
  }
}

function calculateTotal(event) {
  event.preventDefault();

  let numGuests = Number(document.getElementById("numGuests").value);
  let pricePerHead = Number(document.getElementById("pricePerHead").value);
  let totalCost = numGuests * pricePerHead;

  document.getElementById("totalCost").innerText = totalCost;

  let resultBox = document.getElementById("resultBox");
  if (resultBox) resultBox.classList.remove("hidden");

  let form = document.getElementById("bookingForm");
  if (form) form.style.display = "none";
  let header = document.querySelector(".booking-header");
  if (header) header.style.display = "none";

  animateValue("totalCost", 0, totalCost, 1000);
}

// VALUE COUNTER ANIMATION
function animateValue(id, start, end, duration) {
  let obj = document.getElementById(id);
  let range = end - start;
  let minTimer = 50;
  let stepTime = Math.abs(Math.floor(duration / range));
  stepTime = Math.max(stepTime, minTimer);

  let startTime = new Date().getTime();
  let endTime = startTime + duration;
  let timer;

  function run() {
    let now = new Date().getTime();
    let remaining = Math.max((endTime - now) / duration, 0);
    let value = Math.round(end - remaining * range);
    obj.innerHTML = value;
    if (value == end) {
      clearInterval(timer);
    }
  }

  timer = setInterval(run, stepTime);
  run();
}
