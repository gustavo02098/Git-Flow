const formulario = document.getElementById("cadastroForm");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value;
  const telefone = document.getElementById("telefone").value.trim();

  mensagem.className = "";

  if (!nome || !email || !senha || !telefone) {
    mostrarMensagem("Preencha todos os campos.", "erro");
    return;
  }

  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formatoEmail.test(email)) {
    mostrarMensagem("Digite um e-mail válido.", "erro");
    return;
  }

  if (senha.length <  6) {
    mostrarMensagem("A senha precisa ter pelo menos 6 caracteres.", "erro");
    return;
  }

  if (telefone.replace(/\D/g, "").length < 10) {
    mostrarMensagem("Digite um telefone válido com DDD.", "erro");
    return;
  }

  mostrarMensagem(`Cadastro realizado com sucesso, ${nome}!`, "sucesso");
  formulario.reset();
});

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.classList.add(tipo);
}
