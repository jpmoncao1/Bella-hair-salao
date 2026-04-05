const form = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = form.querySelector("input[type='email']").value.trim();
    const senha = form.querySelector("input[type='password']").value;
    const usuarioSalvo = JSON.parse(
        localStorage.getItem("usuarioBellaHair") ||
        localStorage.getItem("usuario") ||
        "null"
    );

    if (usuarioSalvo && email === usuarioSalvo.email && senha === usuarioSalvo.senha) {
        localStorage.setItem("logadoBellaHair", "true");
        localStorage.setItem("logado", "true");
        loginMessage.textContent = "Login realizado com sucesso. Redirecionando...";
        setTimeout(() => {
            window.location.href = "perfil.html";
        }, 700);
        return;
    }

    loginMessage.textContent = "E-mail ou senha incorretos. Verifique os dados e tente novamente.";
});
