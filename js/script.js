const leftElement = document.getElementById("text-1");
const rightElement = document.getElementById("text-2");
const button = document.getElementById("compare");

[leftElement, rightElement].forEach((el) => {
  el.addEventListener("input", () => {
    if (leftElement.innerText.trim() && rightElement.innerText.trim()) {
      button.style.backgroundColor = "#007AFF";
    }
  });
});

button.addEventListener("click", () => {
  const leftText = leftElement.innerText.split(/\s+/);
  const rightText = rightElement.innerText.split(/\s+/);

  let leftHTML = leftText
    .map((word, i) => {
      return word !== rightText[i]
        ? `<span class="diff-word">${word}</span>`
        : word;
    })
    .join(" ");

  const leftChars = leftElement.innerText.split("");
  const rightChars = rightElement.innerText.split("");

  let rightHTML = rightChars
    .map((char, i) => {
      return char !== leftChars[i]
        ? `<span class="diff-char">${char}</span>`
        : char;
    })
    .join("");

  leftElement.innerHTML = leftHTML;
  rightElement.innerHTML = rightHTML;
});
