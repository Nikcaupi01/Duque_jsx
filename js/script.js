// script.js

// Função para validar formulários
function validarFormulario(formId) {
  const form = document.getElementById(formId);

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valido = true;
    const inputs = form.querySelectorAll("input[required], textarea[required]");

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        valido = false;
        input.style.borderColor = "red";
      } else {
        input.style.borderColor = "#d1d5db"; // volta ao normal
      }
    });

    if (valido) {
      alert("✅ Formulário enviado com sucesso!");
      form.reset();
    } else {
      alert("⚠️ Por favor, preencha todos os campos obrigatórios.");
    }
  });
}

// Ativar validação nos dois formulários de contato
validarFormulario("form-grafica");
validarFormulario("form-informatica");

// Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Exemplo de menu mobile (se quiser usar)
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });
}
