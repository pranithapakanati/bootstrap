// ================== GALLERY / LIGHTBOX ==================
const images = document.querySelectorAll(".gallery-img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let currentIndex = 0;

// Open lightbox
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

// Close
document.querySelector(".close").onclick = () => {
  lightbox.style.display = "none";
};

// Next
document.querySelector(".next").onclick = () => {
  currentIndex = (currentIndex + 1) % images.length;
  lightboxImg.src = images[currentIndex].src;
};

// Prev
document.querySelector(".prev").onclick = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentIndex].src;
};



// ================== ACCORDION ==================
const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
  header.addEventListener("click", () => {

    const content = header.nextElementSibling;

    header.classList.toggle("active");

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      content.classList.remove("open");
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      content.classList.add("open");
    }

  });
});



// ================== BOOKING CARD ==================
const prices = [94, 84, 20]; // Adult, Youth, Child
const plusBtns = document.querySelectorAll(".plus");
const minusBtns = document.querySelectorAll(".minus");
const counts = document.querySelectorAll(".count");
const extras = document.querySelectorAll(".extra");
const totalPrice = document.getElementById("totalPrice");

let values = [0, 0, 0];

// Update total
function updateTotal() {
  let total = 0;

  // Ticket calculation
  values.forEach((val, i) => {
    total += val * prices[i];
  });

  // Extras
  extras.forEach(extra => {
    if (extra.checked) {
      total += Number(extra.value);
    }
  });

  totalPrice.innerText = "$" + total.toFixed(2);
}

// Plus button
plusBtns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    values[i]++;
    counts[i].innerText = values[i];
    updateTotal();
  });
});

// Minus button
minusBtns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    if (values[i] > 0) {
      values[i]--;
      counts[i].innerText = values[i];
      updateTotal();
    }
  });
});

// Extras checkbox
extras.forEach(extra => {
  extra.addEventListener("change", updateTotal);
});
