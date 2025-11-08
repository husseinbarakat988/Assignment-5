let clickCount = 0;

const greetBtn = document.getElementById("greetBtn");
const nameInput = document.getElementById("nameInput");
const outputDiv = document.getElementById("output");

greetBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  clickCount++;

  if (name === "") {
    outputDiv.innerHTML = "⚠️ Please enter your name first!";
    outputDiv.style.color = "red";
  } else {
    outputDiv.innerHTML = `👋 Hello ${name}!<br>You have clicked ${clickCount} times.`;
    outputDiv.style.color = "#333";
  }

  // Bonus: toggle background color
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "rgb(240, 244, 248)"
      ? "#e8f6ff"
      : "#f0f4f8";
});
