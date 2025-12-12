const inputPassword = document.getElementById("input-pw");
const buttonToggle = document.getElementById("btn-show-pw");
const imageEyes = document.getElementById("img-show-pw");
const btnSubmit = document.getElementById("btn-submit")

buttonToggle.addEventListener('click', () => {
    if(inputPassword.type === "password") {
        inputPassword.type = "text";
        imageEyes.setAttribute("src", "/image/hide-eyes.png")
    }else {
        inputPassword.type = "password";
        imageEyes.setAttribute("src", "/image/show-eyes.png")
    }
})

btnSubmit.addEventListener("click", () => {
    const inputValuePassword = document.getElementById("input-pw").value;
    alert(`Password yang anda masukkan : ${inputValuePassword}`)
})