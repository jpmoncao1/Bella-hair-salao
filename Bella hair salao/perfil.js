const usuario = JSON.parse(
    localStorage.getItem("usuarioBellaHair") ||
    localStorage.getItem("usuario") ||
    "null"
);
const logado = localStorage.getItem("logadoBellaHair") || localStorage.getItem("logado");

if (!logado || !usuario) {
    window.location.href = "login.html";
}

document.getElementById("nomeUsuario").textContent = usuario.nome;
document.getElementById("emailUsuario").textContent = usuario.email;

function logout() {
    localStorage.removeItem("logadoBellaHair");
    localStorage.removeItem("logado");
    window.location.href = "login.html";
}
