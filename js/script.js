const searchInput = document.getElementById("searchInput");
const crops = document.querySelectorAll(".crop-card");

searchInput.addEventListener("keyup", function () {
  const value = this.value.toLowerCase();

  crops.forEach(card => {
    const text = card.innerText.toLowerCase();

    if (text.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});