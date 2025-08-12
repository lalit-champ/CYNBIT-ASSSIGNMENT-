const quotes = [
  "Believe in yourself!",
  "Keep pushing forward.",
  "Stay hungry, stay foolish.",
  "Every day is a fresh start.",
  "You can do hard things."
];
const colors = ["#FF5733", "#33C1FF", "#4CAF50", "#FFC300", "#6A1B9A"];

function getContrast(hex) {
  // Remove leading # if present
  hex = hex.replace("#", "");
  // y = 0.299 R + 0.587 G + 0.114 B
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const y = 0.299 * r + 0.587 * g + 0.114 * b;
  return y > 186 ? "#000000" : "#FFFFFF";  // threshold ≈ 186
}

function showQuote() {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const contrastText = getContrast(randomColor);


  const box = document.getElementById("container");
  document.getElementById("quote").innerText = randomQuote;

   box.style.backgroundColor = randomColor;   // fill inside
  box.style.borderColor     = randomColor;   // border outline
  box.style.color           = contrastText;  // text (h1 + button inherits)
  
  
}
