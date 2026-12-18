// 1. Typing effect
const words = ["Frontend Developer", "React Learner", "Website Builder"];
let wordIndex = 0;
let letterIndex = 0;
const typing = document.getElementById("typing");

function type() {
  const currentWord = words[wordIndex];
  typing.textContent = currentWord.slice(0, letterIndex + 1);
  letterIndex++;

  if (letterIndex === currentWord.length) {
    setTimeout(() => {
      letterIndex = 0;
      wordIndex = (wordIndex + 1) % words.length;
      type();
    }, 1500);
  } else {
    setTimeout(type, 100);
  }
}
type();

// 2. Dark mode button
const darkBtn = document.getElementById("darkBtn");
darkBtn.onclick = function() {
  document.body.classList.toggle("dark");
  darkBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

// 3. Contact form
const form = document.getElementById("contactForm");
form.onsubmit = function(e) {
  e.preventDefault();
  const name = document.getElementById("nameInput").value;
  document.getElementById("msg").textContent = "Thanks " + name + "! Your message was received ✅";
  form.reset();
};