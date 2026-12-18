
const userId = document.getElementById("userId");
const password = document.getElementById("password");

const submitBtn = document.getElementById("submitBtn");
const loginForm = document.getElementById("loginForm");

const togglePassword = document.getElementById("togglePassword");
const eyeIcon = document.getElementById("eyeIcon");
const errorMessage = document.getElementById("errorMessage");

const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");

// Demo login ma'lumotlari
const correctId = "Ibrohim";
const correctPassword = "2010";

// LocalStorage dan ID ni olish
userId.value = localStorage.getItem("demoUserId") || "";

// Inputlarni tekshirish
function checkInputs() {
    const idFilled = userId.value.trim() !== "";
    const passwordFilled = password.value.trim() !== "";

    submitBtn.disabled = !(idFilled && passwordFilled);
}

// ID yozilganda LocalStorage ga saqlash
userId.addEventListener("input", () => {
    localStorage.setItem("demoUserId", userId.value);

    errorMessage.classList.remove("show");

    checkInputs();
});

// Password yozilganda
password.addEventListener("input", () => {
    errorMessage.classList.remove("show");

    checkInputs();
});

// Passwordni ko'rsatish va yashirish
togglePassword.addEventListener("click", () => {

    if (password.type === "password") {
        password.type = "text";

        eyeIcon.innerHTML = `
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
            <circle cx="12" cy="12" r="3"/>
            <path d="M3 3L21 21"/>
        `;
    } else {
        password.type = "password";

        eyeIcon.innerHTML = `
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
            <circle cx="12" cy="12" r="3"/>
        `;
    }

});

// Login tugmasi bosilganda
loginForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const enteredId = userId.value.trim();
    const enteredPassword = password.value;

    // Login tekshirish
    if (
        enteredId === correctId &&
        enteredPassword === correctPassword
    ) {

        errorMessage.classList.remove("show");

        loginPage.classList.add("hidden");
        dashboardPage.classList.remove("hidden");

        document.body.classList.add("dashboard");

        password.value = "";

        window.scrollTo(0, 0);

    } else {

        errorMessage.textContent =
            "ID yoki Password noto'g'ri terildi!";

        errorMessage.classList.add("show");

        password.value = "";
        password.focus();

    }

});

// Dastlabki holat
checkInputs();
