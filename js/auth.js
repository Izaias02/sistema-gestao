function somenteNumeros(campo) {
    campo.value = campo.value.replace(/\D/g, '');
}

document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => somenteNumeros(input));
});

function loginAdmin() {
    if (login.value.length !== 5 || senha.value.length !== 6) {
        alert("Login ou senha inválidos");
        return;
    }
    // Futuro: chamada API
    window.location.href = "admin/dashboard.html";
}

function loginAssessor() {
    if (registro.value.length !== 6 || senha.value.length !== 6) {
        alert("Registro ou senha inválidos");
        return;
    }
    window.location.href = "assessor/dashboard.html";
}
