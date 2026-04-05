const formCadastro = document.getElementById("cadastro-form");
const cadastroMessage = document.getElementById("cadastro-message");

formCadastro.addEventListener("submit", (event) => {
    event.preventDefault();

    const usuario = {
        nome: document.getElementById("nome").value.trim(),
        email: document.getElementById("email").value.trim(),
        senha: document.getElementById("senha").value
    };

    localStorage.setItem("usuarioBellaHair", JSON.stringify(usuario));
    localStorage.setItem("usuario", JSON.stringify(usuario));
    cadastroMessage.textContent = "Conta criada com sucesso. Você será redirecionada para o login.";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 900);
});
