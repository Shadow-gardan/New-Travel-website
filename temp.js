document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY > 100;
  header.style.background = scrolled ? "rgba(43, 61, 43, 0.95)" : "rgba(41, 66, 41, 0.85)";
  header.style.boxShadow = scrolled ? "0 4px 20px rgba(0,0,0,0.3)" : "none";
});

const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "↑";
scrollBtn.id = "scrollTopBtn";
scrollBtn.setAttribute("aria-label", "Scroll to top");
document.body.appendChild(scrollBtn);

Object.assign(scrollBtn.style, {
  position: "fixed",
  bottom: "35px",
  right: "35px",
  background: "#2b3d2b",
  color: "#fff",
  fontSize: "20px",
  border: "none",
  borderRadius: "50%",
  width: "45px",
  height: "45px",
  cursor: "pointer",
  display: "none",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  zIndex: "999",
  transition: "0.3s ease",
});
scrollBtn.addEventListener("mouseenter", () => scrollBtn.style.background = "#4b7d4b");
scrollBtn.addEventListener("mouseleave", () => scrollBtn.style.background = "#2b3d2b");

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 400 ? "flex" : "none";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const fadeElements = document.querySelectorAll(".intro, .place-intro, .contact-us, footer");
const fadeInOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.9;
  fadeElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    el.style.opacity = boxTop < triggerBottom ? "1" : "0";
    el.style.transform = boxTop < triggerBottom ? "translateY(0)" : "translateY(40px)";
    el.style.transition = "all 1s ease";
  });
};
window.addEventListener("scroll", fadeInOnScroll);
fadeInOnScroll(); // initial check

const heroText = document.querySelector(".text");
if (heroText) {
  const words = heroText.textContent.trim().split(" ");
  heroText.textContent = "";
  words.forEach((word, i) => {
    const span = document.createElement("span");
    span.textContent = word + " ";
    span.style.opacity = "0";
    span.style.transition = `opacity 0.5s ease ${i * 0.2}s`;
    heroText.appendChild(span);
  });
  setTimeout(() => {
    document.querySelectorAll(".text span").forEach(span => span.style.opacity = "1");
  }, 300);
}

const bookingForm = document.querySelector(".message form, form.message");
const subscribeButton = document.querySelector(".button button");
const emailInput = document.querySelector('.button input[type="email"]');

if (bookingForm) {
  bookingForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you for booking your adventure with Escapes!");
    bookingForm.reset();
  });
}

if (subscribeButton && emailInput) {
  subscribeButton.addEventListener("click", () => {
    const email = emailInput.value.trim();
    if (email) {
      alert("Thank you for subscribing! 🌿");
      emailInput.value = "";
    } else {
      alert("Please enter a valid email to subscribe.");
    }
  });
}

// Fetch and display hotels dynamically
async function loadHotels() {
  const container = document.querySelector(".hotel-container");
  if (!container) return;

  const res = await fetch("http://localhost:5000/api/hotels");
  const json = await res.json();
  
  container.innerHTML = "";
  json.data.forEach(hotel => {
    const card = document.createElement("div");
    card.className = "hotel-card";
    card.innerHTML = `
      <img src="${hotel.imageUrl}" alt="${hotel.name}">
      <div class="hotel-info">
        <h2>${hotel.name}</h2>
        <p>${hotel.description}</p>
        <p class="price">₹${hotel.price} / night</p>
        <button class="book-btn">Book Now</button>
      </div>
    `;
    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", loadHotels);
