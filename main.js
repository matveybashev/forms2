// Получаем элементы по id
let id = (id) => document.getElementById(id);
let classes = (classes) => document.getElementsByClassName(classes);

let username = id("username"),
    email = id("email"),
    password = id("password"),
    confirmPassword = id("confirmPassword"),
    form = id("form"),
    errorMsg = classes("error"),
    successIcon = classes("success-icon"),
    failureIcon = classes("failure-icon");

// Слушатель отправки формы
form.addEventListener("submit", (e) => {
    e.preventDefault();

    engine(username, 0, "Username cannot be blank");
    engine(email, 1, "Email cannot be blank");
    checkPassword();
    checkConfirmPassword();

    // Если всё валидно — сохраняем в localStorage и переходим на result.html (задание 4)
    if (isFormValid()) {
        localStorage.setItem("username", username.value.trim());
        localStorage.setItem("email", email.value.trim());
        localStorage.setItem("password", password.value.trim());
        window.location.href = "result.html";
    }
});

// Базовая проверка на пустоту
let engine = (id, serial, message) => {
    if (id.value.trim() === "") {
        errorMsg[serial].innerHTML = message;
        id.style.border = "2px solid red";
        failureIcon[serial].style.opacity = "1";
        successIcon[serial].style.opacity = "0";
    } else {
        errorMsg[serial].innerHTML = "";
        id.style.border = "2px solid green";
        failureIcon[serial].style.opacity = "0";
        successIcon[serial].style.opacity = "1";
    }
};

// ЗАДАНИЕ 1: Проверка пароля на сложность
password.addEventListener("input", () => {
    let value = password.value;

    let hasLowerCase = /[a-z]/.test(value);
    let hasUpperCase = /[A-Z]/.test(value);
    let hasNumber = /[0-9]/.test(value);
    let isLongEnough = value.length >= 8;

    toggleRule("rule-lower", hasLowerCase);
    toggleRule("rule-upper", hasUpperCase);
    toggleRule("rule-number", hasNumber);
    toggleRule("rule-length", isLongEnough);
});

function toggleRule(id, isValid) {
    let el = document.getElementById(id);
    if (isValid) {
        el.classList.remove("invalid");
        el.classList.add("valid");
        el.textContent = "✓ " + el.textContent.slice(2);
    } else {
        el.classList.remove("valid");
        el.classList.add("invalid");
        el.textContent = "✗ " + el.textContent.slice(2);
    }
}

// Полная проверка пароля при сабмите
function checkPassword() {
    let value = password.value.trim();
    let errorDiv = errorMsg[2];

    if (value === "") {
        errorDiv.innerHTML = "Password cannot be blank";
        password.style.border = "2px solid red";
        failureIcon[2].style.opacity = "1";
        successIcon[2].style.opacity = "0";
        return;
    }

    if (value.length < 3) {
        errorDiv.innerHTML = "Password must be at 3 char long";
        password.style.border = "2px solid red";
        failureIcon[2].style.opacity = "1";
        successIcon[2].style.opacity = "0";
        return;
    }

    let valid =
        /[a-z]/.test(value) &&
        /[A-Z]/.test(value) &&
        /[0-9]/.test(value) &&
        value.length >= 8;

    if (!valid) {
        errorDiv.innerHTML = "Password is too weak";
        password.style.border = "2px solid red";
        failureIcon[2].style.opacity = "1";
        successIcon[2].style.opacity = "0";
    } else {
        errorDiv.innerHTML = "";
        password.style.border = "2px solid green";
        failureIcon[2].style.opacity = "0";
        successIcon[2].style.opacity = "1";
    }
}

// ЗАДАНИЕ 2: Подтверждение пароля
function checkConfirmPassword() {
    let value = confirmPassword.value.trim();
    let errorDiv = errorMsg[3]; // 4-й .error (индекс 3)

    if (value === "") {
        errorDiv.innerHTML = "Confirm password cannot be blank";
        confirmPassword.style.border = "2px solid red";
        failureIcon[3].style.opacity = "1";
        successIcon[3].style.opacity = "0";
        return;
    }

    if (value !== password.value.trim()) {
        errorDiv.innerHTML = "Passwords does not match";
        confirmPassword.style.border = "2px solid red";
        failureIcon[3].style.opacity = "1";
        successIcon[3].style.opacity = "0";
    } else {
        errorDiv.innerHTML = "";
        confirmPassword.style.border = "2px solid green";
        failureIcon[3].style.opacity = "0";
        successIcon[3].style.opacity = "1";
    }
}

// Проверка всей формы перед переходом
function isFormValid() {
    let p = password.value.trim();
    let cp = confirmPassword.value.trim();

    return (
        username.value.trim() !== "" &&
        email.value.trim() !== "" &&
        p.length >= 8 &&
        /[a-z]/.test(p) &&
        /[A-Z]/.test(p) &&
        /[0-9]/.test(p) &&
        cp === p
    );
}

// ЗАДАНИЕ 3: Отправка на почту через mailto
function sendMail() {
    let body = "Username: " + username.value + "\nEmail: " + email.value;
    window.location.href =
        "mailto:rfunn2021@gmail.com?subject=Happy New Year&body=" +
        encodeURIComponent(body);
}