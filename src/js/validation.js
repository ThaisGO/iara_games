// ==========================================
// VALIDAÇÃO DOS FORMULÁRIOS (cadastro e login)
// ==========================================
// - Cada campo é validado quando a pessoa sai dele, e depois a cada tecla.
//   Assim ninguém vê erro antes de terminar de digitar.
// - Os requisitos da senha são marcados enquanto a pessoa digita.
// - Ao enviar, o foco vai para o primeiro campo com problema.
// - Com tudo certo, uma confirmação substitui o formulário (sem alert).

const forms = document.querySelectorAll(".needs-validation");

// Regras da senha do cadastro
const passwordRules = {
    length: (value) => value.length >= 8,
    letter: (value) => /[A-Za-zÀ-ÿ]/.test(value),
    number: (value) => /\d/.test(value),
};

function updatePasswordRules(input) {
    const list = document.getElementById(input.getAttribute("aria-describedby"));
    let allOk = true;

    Object.entries(passwordRules).forEach(([rule, test]) => {
        const ok = test(input.value);
        list?.querySelector(`[data-rule="${rule}"]`)?.classList.toggle("is-met", ok);
        if (!ok) allOk = false;
    });

    input.setCustomValidity(allOk ? "" : "A senha ainda não cumpre todos os requisitos.");
}

function showFieldState(input) {
    const valid = input.checkValidity();
    input.classList.toggle("is-invalid", !valid);
    input.classList.toggle("is-valid", valid && input.value !== "");
    input.setAttribute("aria-invalid", String(!valid));
}

forms.forEach((form) => {
    const fields = form.querySelectorAll("input");
    const password = form.querySelector("#register-password");
    const passwordConfirmation = form.querySelector("#register-password-confirm");

    // Confirmação de senha
    const validateConfirmation = () => {
        if (!passwordConfirmation) return;
        passwordConfirmation.setCustomValidity(
            passwordConfirmation.value !== password.value ? "As senhas não coincidem." : ""
        );
    };

    if (password) {
        updatePasswordRules(password);
        password.addEventListener("input", () => {
            updatePasswordRules(password);
            validateConfirmation();
            if (passwordConfirmation?.dataset.touched) showFieldState(passwordConfirmation);
        });
    }
    passwordConfirmation?.addEventListener("input", validateConfirmation);

    // Validação por campo: ao sair do campo e, depois disso, a cada tecla
    fields.forEach((input) => {
        input.addEventListener("blur", () => {
            if (input.value === "" && !form.dataset.submitted) return;
            input.dataset.touched = "true";
            showFieldState(input);
        });
        input.addEventListener("input", () => {
            if (input.dataset.touched) showFieldState(input);
        });
    });

    // Envio
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();
        form.dataset.submitted = "true";

        validateConfirmation();
        fields.forEach((input) => {
            input.dataset.touched = "true";
            showFieldState(input);
        });

        if (!form.checkValidity()) {
            form.querySelector(":invalid")?.focus();
            return;
        }

        showSuccess(form);
    });
});

// Confirmação no lugar do formulário
function showSuccess(form) {
    const success = document.querySelector("[data-form-success]");
    if (!success) return;

    const isLogin = form.dataset.form === "login";
    if (isLogin) {
        success.querySelector("[data-success-title]").textContent = "Que bom te ver de novo!";
        success.querySelector("[data-success-text]").textContent =
            "Você entrou na sua conta. Seus favoritos e o carrinho continuam salvos.";
        success.querySelector("[data-success-coupon]").hidden = true;
    }

    document.getElementById("loginTabs")?.setAttribute("hidden", "");
    document.getElementById("loginTabsContent")?.setAttribute("hidden", "");
    success.hidden = false;
    success.focus();
}

// Mostrar / ocultar senha
document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    const input = document.getElementById(button.dataset.togglePassword);
    const icon = button.querySelector(".ui-icon");

    button.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        button.setAttribute("aria-pressed", String(show));
        button.setAttribute("aria-label", show ? "Ocultar senha" : "Mostrar senha");
        icon.classList.toggle("icon-eye", !show);
        icon.classList.toggle("icon-eye-off", show);
    });
});
