// script.js (fixed)

// Elements
const surpriseBtn = document.getElementById("surpriseBtn");
const butterfliesContainer = document.querySelector(".butterflies");
const bgMusic = document.getElementById("bgMusic");
const loveLetter = document.querySelector(".love-letter");
const letterText = document.getElementById("letterText");
const popupPhoto = document.querySelector(".popup-photo");

// -- Butterfly + play music on click --
surpriseBtn.addEventListener("click", () => {
  // try play music (if already playing this will be a no-op)
  bgMusic.play().catch(() => {});

  // create butterflies
  for (let i = 0; i < 15; i++) {
    createButterfly();
  }

  // reveal love letter and start typing after a short delay
  setTimeout(() => {
    if (loveLetter) {
      loveLetter.classList.remove("hidden");
      loveLetter.classList.add("show");
    }
    typeLetter(); // start the typing animation
  }, 1200);
});

function createButterfly() {
  const butterfly = document.createElement("span");
  butterfly.innerHTML = "🦋";
  butterfly.style.left = Math.random() * 100 + "vw";
  butterfly.style.fontSize = 1.5 + Math.random() * 1.5 + "rem";
  butterfly.style.animationDuration = 6 + Math.random() * 5 + "s";
  butterfly.style.opacity = 0.8 + Math.random() * 0.2;
  butterfliesContainer.appendChild(butterfly);

  setTimeout(() => butterfly.remove(), 11000);
}


// Optional autoplay attempt on load (may be blocked)
window.addEventListener("load", () => {
  bgMusic.play().catch(() => {});
});

// --- Love Letter Typing Animation ---
// Your message lines (edit these however you want)
const message = [
  "I have been thinking a lot about what to give you in your birthday…",
  "I know gifts are great which I will obviously give or have already given you 🤭",
  "But gifts are not special, I should be giving you more...",
  "It's your first birthday with me, and I want you to remember this...",
  "I want you to know how much I'm madly in love with you...",
  "I am just a crazy guy who is just in love with this amazing lady who is just amazing for me!",
  "I hope you love the gifts and 22 things I will give you after Mid-terms!",
  "Happy Birthday, my Jaan Pakhi, my shonapakhi! I love you Shahnaz! 😚🥺💜"
];

function typeLetter() {
  // safety: ensure letterText exists
  if (!letterText) return;

  let line = 0;
  let char = 0;
  letterText.innerHTML = "";

  function type() {
    // if still lines remaining
    if (line < message.length) {
      const currentLine = message[line];
      if (char < currentLine.length) {
        letterText.innerHTML += currentLine.charAt(char);
        char++;
        setTimeout(type, 45); // typing speed (ms per char)
      } else {
        // finished a line -> add a break and pause, then go next line
        letterText.innerHTML += "<br><br>";
        line++;
        char = 0;
        setTimeout(type, 600); // pause between lines
      }
    } else {
      // finished all lines -> show photo
      if (popupPhoto) {
        // remove hidden then add show for animation
        popupPhoto.classList.remove("hidden");
        // small delay for nicer timing
        setTimeout(() => popupPhoto.classList.add("show"), 200);
      }
    }
  }

  type();
}

