const moodButton = document.getElementById("moodBtn");
const moodText = document.getElementById("moodText");
const clickCountElement = document.getElementById("clickCount");

const moodMessages = [
  "Siandien Palanga kviecia i nuotyki!",
  "Juros ocesys zada tobula poilsio diena.",
  "Saulelydis ant tilto bus tavo dienos akcentas.",
  "Laikas lengvam pasivaiksciojimui Basanaviciaus gatveje.",
  "Palanga siandien pilna gero vasaros ritmo."
];

const STORAGE_KEY = "palangaMoodClicks";

let clickCount = Number(localStorage.getItem(STORAGE_KEY)) || 0;
clickCountElement.textContent = String(clickCount);

moodButton.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * moodMessages.length);
  moodText.textContent = moodMessages[randomIndex];

  clickCount += 1;
  clickCountElement.textContent = String(clickCount);
  localStorage.setItem(STORAGE_KEY, String(clickCount));
});

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -30px 0px"
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});
