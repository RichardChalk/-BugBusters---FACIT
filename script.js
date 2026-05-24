const buttons = document.querySelectorAll(".buy-btn");

/* BUG 4 FIXED: It said "i <= buttons.length", which made the loop go one step too far. */
for (let i = 0; i < buttons.length; i++) {
  /* BUG 5 FIXED: Because the old loop went too far, buttons[i] became undefined and crashed here. */
  buttons[i].addEventListener("click", function () {
    alert("Game added to cart!");
  });
}

/* BUG 6 FIXED: It said "herobutton", but the HTML id is "hero-btn". */
const heroButton = document.getElementById("hero-btn");

/* BUG 7 FIXED: Because the old id was wrong, heroButton was null and addEventListener crashed. */
heroButton.addEventListener("click", function () {
  window.scrollTo({
    top: 700,
    behavior: "smooth",
  });
});

const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
  card.addEventListener("mouseover", function () {
    card.style.backgroundColor = "#ffcc80";
  });

  card.addEventListener("mouseout", function () {
    /* BUG 8 FIXED: It said "backgroundcolor" instead of "backgroundColor", so the color did not reset. */
    card.style.backgroundColor = "#ffd8a8";
  });
});

const prices = document.querySelectorAll(".price");

prices.forEach(function (price) {
  let value = Number(price.innerText.replace("$", ""));

  if (value > 50) {
    price.style.color = "#8a4b00";
  }
});

console.log("Game shop loaded successfully");
