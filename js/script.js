const form = document.getElementById("mdoForm");
const copOption = document.getElementById("copOption");
const copInputDiv = document.getElementById("copInputDiv");
const copInput = document.getElementById("cop");

copOption.addEventListener("change", () => {
  if (copOption.value === "si") {
    copInputDiv.classList.remove("hidden");
    copInput.required = true;
  } else {
    copInputDiv.classList.add("hidden");
    copInput.required = false;
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Registro exitoso. Gracias por matricularte en MDO Dental Training Center.");
  form.reset();
  copInputDiv.classList.add("hidden");
});
