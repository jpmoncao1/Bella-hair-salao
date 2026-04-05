const form = document.getElementById("form-agendamento");
const message = document.getElementById("mensagem");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const summaryService = document.getElementById("summary-service");
const summaryDate = document.getElementById("summary-date");
const summaryProfessional = document.getElementById("summary-professional");
const dateField = document.getElementById("data");
const phoneField = document.getElementById("telefone");

const today = new Date();
dateField.min = today.toISOString().split("T")[0];

const fields = {
    service: document.getElementById("servico"),
    date: document.getElementById("data"),
    time: document.getElementById("horario"),
    professional: document.getElementById("profissional")
};

const formatDate = (value) => {
    if (!value) {
        return "Escolha um serviço, uma data e um horário.";
    }

    const [year, month, day] = value.split("-");
    return `${day}/${month}/${year}`;
};

const updateSummary = () => {
    summaryService.textContent = fields.service.value || "Nenhum serviço selecionado";
    summaryDate.textContent = fields.date.value && fields.time.value
        ? `Data: ${formatDate(fields.date.value)} às ${fields.time.value}`
        : "Escolha um serviço, uma data e um horário.";
    summaryProfessional.textContent = `Profissional: ${fields.professional.value || "a definir"}`;
};

const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark", isDark);
    themeIcon.classList.toggle("fa-moon", !isDark);
    themeIcon.classList.toggle("fa-sun", isDark);
    localStorage.setItem("temaBellaHair", theme);
};

themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
});

menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

phoneField.addEventListener("input", (event) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 11);
    event.target.value = digits
        .replace(/^(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
});

Object.values(fields).forEach((field) => {
    field.addEventListener("change", updateSummary);
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const booking = {
        nome: document.getElementById("nome").value.trim(),
        email: document.getElementById("email").value.trim(),
        telefone: phoneField.value.trim(),
        servico: fields.service.value,
        data: fields.date.value,
        horario: fields.time.value,
        profissional: fields.professional.value,
        observacoes: document.getElementById("observacoes").value.trim()
    };

    const agendamentos = JSON.parse(localStorage.getItem("agendamentosBellaHair") || "[]");
    agendamentos.push(booking);
    localStorage.setItem("agendamentosBellaHair", JSON.stringify(agendamentos));

    message.textContent = `${booking.nome}, seu horário para ${booking.servico.toLowerCase()} foi solicitado para ${formatDate(booking.data)} às ${booking.horario}. Em breve entraremos em contato para confirmar.`;

    form.reset();
    updateSummary();
});

applyTheme(localStorage.getItem("temaBellaHair") || "light");
updateSummary();
