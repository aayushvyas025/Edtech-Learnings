document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM Content loaded");
  const form = document.querySelector("form");

  const emailInput = document.getElementById("user-email");
  emailInput.addEventListener("focus", () => {
    emailInput.style.backgroundColor = "#FF8A8A";
  });

  emailInput.addEventListener("blur", () => {
    emailInput.style.backgroundColor = "#8A8AFF";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully !!!");
    emailInput.value = "";
  });

  emailInput.addEventListener("select", () => {
    alert(`${emailInput.value} value selected`);
  });
});
