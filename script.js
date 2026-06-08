document.addEventListener("DOMContentLoaded", () => {
    
    // Configuración Inicial de la Contraseña Obligatoria
    const DEFAULT_PASSWORD = "Alejandro123";
    
    // Verificar si ya existe una contraseña guardada en el navegador (localStorage)
    if (!localStorage.getItem("app_password")) {
        localStorage.setItem("app_password", DEFAULT_PASSWORD);
    }

    // Elementos del DOM (Login)
    const loginContainer = document.getElementById("login-container");
    const appContainer = document.getElementById("app-container");
    const passwordInput = document.getElementById("password-input");
    const loginBtn = document.getElementById("login-btn");
    const loginError = document.getElementById("login-error");

    // Elementos del DOM (Navegación Interna)
    const menuButtons = document.querySelectorAll(".menu-btn");
    const sections = document.querySelectorAll(".content-section");
    const logoutBtn = document.getElementById("logout-btn");

    // Elementos de Modificación de Contraseña
    const newPasswordInput = document.getElementById("new-password");
    const savePasswordBtn = document.getElementById("save-password-btn");
    const passwordSuccess = document.getElementById("password-success");


    // --- CONTROL DE ACCESO (LOGIN) ---
    loginBtn.addEventListener("click", () => {
        const inputVal = passwordInput.value;
        const storedPassword = localStorage.getItem("app_password");

        if (inputVal === storedPassword) {
            // Éxito: Ocultar login y mostrar aplicación
            loginContainer.classList.add("hidden");
            appContainer.classList.remove("hidden");
            loginError.textContent = "";
            passwordInput.value = ""; // Limpiar input
        } else {
            loginError.textContent = "Contraseña incorrecta. Inténtalo de nuevo.";
        }
    });

    // Permitir ingresar presionando la tecla 'Enter'
    passwordInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") loginBtn.click();
    });


    // --- NAVEGACIÓN DINÁMICA DE SECCIONES ---
    menuButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remover estado activo de botones previos
            menuButtons.forEach(btn => btn.classList.remove("active"));
            
            // Añadir estado activo al botón actual
            button.classList.add("active");

            // Ocultar todas las secciones
            sections.forEach(sec => sec.classList.add("hidden"));

            // Mostrar la sección correspondiente mediante el dataset
            const targetSectionId = `sec-${button.dataset.section}`;
            const targetSection = document.getElementById(targetSectionId);
            if (targetSection) {
                targetSection.classList.remove("hidden");
            }
        });
    });


    // --- CAMBIAR Y GUARDAR CONTRASEÑA (PERSISTENCIA) ---
    savePasswordBtn.addEventListener("click", () => {
        const newPass = newPasswordInput.value.trim();

        if (newPass.length < 4) {
            passwordSuccess.style.color = "#ff6b6b";
            passwordSuccess.textContent = "La contraseña debe tener al menos 4 caracteres.";
            return;
        }

        // Guardar de manera persistente en cualquier navegador moderno
        localStorage.setItem("app_password", newPass);
        
        passwordSuccess.style.color = "#2ecc71";
        passwordSuccess.textContent = "¡Contraseña actualizada con éxito en el sistema!";
        newPasswordInput.value = "";

        // Limpiar mensaje tras 3 segundos
        setTimeout(() => { passwordSuccess.textContent = ""; }, 3000);
    });


    // --- CERRAR SESIÓN ---
    logoutBtn.addEventListener("click", () => {
        // Regresa a la pantalla de Login protegiendo los datos
        appContainer.classList.add("hidden");
        loginContainer.classList.remove("hidden");
        
        // Volver la vista del menú interno al 'Inicio' por defecto
        menuButtons.forEach(btn => btn.classList.remove("active"));
        menuButtons[0].classList.add("active");
        sections.forEach(sec => sec.classList.add("hidden"));
        document.getElementById("sec-inicio").classList.remove("hidden");
    });
});