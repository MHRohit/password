const passwordBox = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lenValue = document.getElementById("lenValue");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

lenValue.textContent = lengthSlider.value;

lengthSlider.addEventListener("input", () => {
    lenValue.textContent = lengthSlider.value;
});

generateBtn.addEventListener("click", () => {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let password = "";

    for (let i = 0; i < lengthSlider.value; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }

    passwordBox.value = password;
});

copyBtn.addEventListener("click", () => {
    if (passwordBox.value !== "") {
        navigator.clipboard.writeText(passwordBox.value);
        copyBtn.textContent = "Copied!";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
    }
});

