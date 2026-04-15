const nome = document.getElementById("nome");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const confirmar = document.getElementById("confirmar");
const form = document.getElementById("form");

function validarCampo(campo, condicao, erroElemento, mensagem) {
    if (condicao) {
        campo.classList.add("valido");
        campo.classList.remove("invalido");
        erroElemento.textContent = "";
    } else {
        campo.classList.add("invalido");
        campo.classList.remove("valido");
        erroElemento.textContent = mensagem;
    }
}

// Nome
nome.addEventListener("input", () => {
    validarCampo(
        nome,
        nome.value.trim().length >= 3,
        document.getElementById("erroNome"),
        "Nome deve ter pelo menos 3 caracteres"
    );
});

// Email
email.addEventListener("input", () => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    validarCampo(
        email,
        regex.test(email.value),
        document.getElementById("erroEmail"),
        "Email inválido"
    );
});

// Senha
senha.addEventListener("input", () => {
    validarCampo(
        senha,
        senha.value.length >= 6,
        document.getElementById("erroSenha"),
        "Mínimo 6 caracteres"
    );
});

// Confirmar senha
confirmar.addEventListener("input", () => {
    validarCampo(
        confirmar,
        confirmar.value === senha.value && confirmar.value !== "",
        document.getElementById("erroConfirmar"),
        "Senhas não coincidem"
    );
});

// Impede envio se tiver erro
form.addEventListener("submit", (e) => {
    if (
        nome.classList.contains("invalido") ||
        email.classList.contains("invalido") ||
        senha.classList.contains("invalido") ||
        confirmar.classList.contains("invalido")
    ) {
        e.preventDefault();
        alert("Preencha corretamente antes de enviar!");
    }
});