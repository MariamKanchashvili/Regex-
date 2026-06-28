
// 1. მხოლოდ რიცხვები

const numberInput = document.getElementById("numberInput")
const numberMsg = document.getElementById("numberMsg")

numberInput.addEventListener("keypress", (e) => {
    if (!/[0-9]/.test(e.key)) {
        e.preventDefault()
    }
})

numberInput.addEventListener("keyup", () => {
    const value = numberInput.value

    if (value === "") {
        numberMsg.textContent = ""
        numberInput.className = ""
        return
    }

    if (/^\d+$/.test(value)) {
        numberMsg.textContent = "✅ სწორია"
        numberMsg.className = "ok"
        numberInput.className = "valid"
    } else {
        numberMsg.textContent = "❌ მხოლოდ ციფრები"
        numberMsg.className = "err"
        numberInput.className = "invalid"
    }
})

// 2. Username Validation

const usernameInput = document.getElementById("usernameInput")
const usernameMsg = document.getElementById("usernameMsg")

usernameInput.addEventListener("keypress", (e) => {
    if (!/[a-zA-Z0-9_]/.test(e.key)) {
        e.preventDefault()
    }
})

usernameInput.addEventListener("keyup", () => {
    const value = usernameInput.value

    if (value === "") {
        usernameMsg.textContent = ""
        usernameInput.className = ""
        return
    }

    if (/^[a-zA-Z0-9_]{5,15}$/.test(value)) {
        usernameMsg.textContent = "✅ სწორია"
        usernameMsg.className = "ok"
        usernameInput.className = "valid"
    } else {
        usernameMsg.textContent = "❌ 5-15 სიმბოლო, მხოლოდ ასოები, ციფრები და _"
        usernameMsg.className = "err"
        usernameInput.className = "invalid"
    }
})

// 3. Email Validation

const emailInput = document.getElementById("emailInput")
const emailMsg = document.getElementById("emailMsg")

emailInput.addEventListener("keyup", () => {
    const value = emailInput.value

    if (value === "") {
        emailMsg.textContent = ""
        emailInput.className = ""
        return
    }

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        emailMsg.textContent = "✅ სწორი ფორმატი"
        emailMsg.className = "ok"
        emailInput.className = "valid"
    } else {
        emailMsg.textContent = "❌ არასწორი ფორმატი, მაგ: user@gmail.com"
        emailMsg.className = "err"
        emailInput.className = "invalid"
    }
})

// 4. Password Validation

const passwordInput = document.getElementById("passwordInput")
const passwordMsg = document.getElementById("passwordMsg")

passwordInput.addEventListener("keyup", () => {
    const value = passwordInput.value

    if (value === "") {
        passwordMsg.textContent = ""
        passwordInput.className = ""
        return
    }

    const hasUpperCase = /[A-Z]/.test(value)
    const hasLowerCase = /[a-z]/.test(value)
    const hasNumber = /[0-9]/.test(value)
    const hasMinLength = value.length >= 8

    if (hasUpperCase && hasLowerCase && hasNumber && hasMinLength) {
        passwordMsg.textContent = "✅ ძლიერი პაროლი"
        passwordMsg.className = "ok"
        passwordInput.className = "valid"
    } else {
        passwordMsg.textContent = "❌ მინ. 8 სიმბოლო, დიდი ასო, პატარა ასო, ციფრი"
        passwordMsg.className = "err"
        passwordInput.className = "invalid"
    }
})


// 5. ტელეფონის ნომერი

const phoneInput = document.getElementById("phoneInput")
const phoneMsg = document.getElementById("phoneMsg")

phoneInput.addEventListener("keypress", (e) => {
    if (!/[0-9]/.test(e.key)) {
        e.preventDefault()
    }
})

phoneInput.addEventListener("keyup", () => {
    const value = phoneInput.value

    if (value === "") {
        phoneMsg.textContent = ""
        phoneInput.className = ""
        return
    }

    if (/^5\d{8}$/.test(value)) {
        phoneMsg.textContent = "✅ სწორი ნომერი"
        phoneMsg.className = "ok"
        phoneInput.className = "valid"
    } else {
        phoneMsg.textContent = "❌ უნდა იწყებოდეს 5-ით და იყოს 9 ციფრი"
        phoneMsg.className = "err"
        phoneInput.className = "invalid"
    }
})

// 6. Live Search

const searchInput = document.getElementById("searchInput")
const productList = document.getElementById("productList")
const allProducts = Array.from(productList.querySelectorAll("li"))

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.trim()
    const regex = new RegExp(value, "i")

    allProducts.forEach(item => {
        if (regex.test(item.textContent)) {
            item.style.display = "block"
        } else {
            item.style.display = "none"
        }
    })
})


// 7. სრული სახელი

const fullNameInput = document.getElementById("fullNameInput")
const fullNameMsg = document.getElementById("fullNameMsg")

fullNameInput.addEventListener("keyup", () => {
    const value = fullNameInput.value

    if (value === "") {
        fullNameMsg.textContent = ""
        fullNameInput.className = ""
        return
    }

    if (/^[A-Z][a-z]+ [A-Z][a-z]+$/.test(value)) {
        fullNameMsg.textContent = "✅ სწორი ფორმატი"
        fullNameMsg.className = "ok"
        fullNameInput.className = "valid"
    } else {
        fullNameMsg.textContent = "❌ ფორმატი: Name Surname (ორივე დიდი ასოთი)"
        fullNameMsg.className = "err"
        fullNameInput.className = "invalid"
    }
})


// 8. საბანკო ბარათი

const cardInput = document.getElementById("cardInput")
const cardMsg = document.getElementById("cardMsg")

cardInput.addEventListener("keypress", (e) => {
    if (!/[0-9-]/.test(e.key)) {
        e.preventDefault()
    }
})

cardInput.addEventListener("keyup", () => {
    const value = cardInput.value

    if (value === "") {
        cardMsg.textContent = ""
        cardInput.className = ""
        return
    }

    if (/^\d{4}-\d{4}-\d{4}-\d{4}$/.test(value)) {
        cardMsg.textContent = "✅ სწორი ფორმატი"
        cardMsg.className = "ok"
        cardInput.className = "valid"
    } else {
        cardMsg.textContent = "❌ ფორმატი: 1234-5678-9012-3456"
        cardMsg.className = "err"
        cardInput.className = "invalid"
    }
})

// 9. აკრძალული სიმბოლოები

const forbiddenInput = document.getElementById("forbiddenInput")
const forbiddenMsg = document.getElementById("forbiddenMsg")

forbiddenInput.addEventListener("keypress", (e) => {
    if (/[@#$%&]/.test(e.key)) {
        e.preventDefault()
    }
})

forbiddenInput.addEventListener("keyup", () => {
    const value = forbiddenInput.value

    if (value === "") {
        forbiddenMsg.textContent = ""
        forbiddenInput.className = ""
        return
    }

    if (/[@#$%&]/.test(value)) {
        forbiddenMsg.textContent = "❌ @ # $ % & აკრძალულია"
        forbiddenMsg.className = "err"
        forbiddenInput.className = "invalid"
    } else {
        forbiddenMsg.textContent = "✅ სწორია"
        forbiddenMsg.className = "ok"
        forbiddenInput.className = "valid"
    }
})


// 10. რეგისტრაციის ფორმა

const regUsername = document.getElementById("regUsername")
const regUsernameMsg = document.getElementById("regUsernameMsg")
const regEmail = document.getElementById("regEmail")
const regEmailMsg = document.getElementById("regEmailMsg")
const regPassword = document.getElementById("regPassword")
const regPasswordMsg = document.getElementById("regPasswordMsg")
const submitBtn = document.getElementById("submitBtn")

let isUsernameValid = false
let isEmailValid = false
let isPasswordValid = false

function checkSubmitBtn() {
    if (isUsernameValid && isEmailValid && isPasswordValid) {
        submitBtn.disabled = false
    } else {
        submitBtn.disabled = true
    }
}

regUsername.addEventListener("keypress", (e) => {
    if (!/[a-zA-Z0-9_]/.test(e.key)) {
        e.preventDefault()
    }
})

regUsername.addEventListener("keyup", () => {
    const value = regUsername.value

    if (/^[a-zA-Z0-9_]{5,15}$/.test(value)) {
        regUsernameMsg.textContent = "✅ სწორია"
        regUsernameMsg.className = "ok"
        regUsername.className = "valid"
        isUsernameValid = true
    } else {
        regUsernameMsg.textContent = "❌ 5-15 სიმბოლო, ასოები ციფრები და _"
        regUsernameMsg.className = "err"
        regUsername.className = "invalid"
        isUsernameValid = false
    }
    checkSubmitBtn()
})

regEmail.addEventListener("keyup", () => {
    const value = regEmail.value

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        regEmailMsg.textContent = "✅ სწორია"
        regEmailMsg.className = "ok"
        regEmail.className = "valid"
        isEmailValid = true
    } else {
        regEmailMsg.textContent = "❌ არასწორი ფორმატი"
        regEmailMsg.className = "err"
        regEmail.className = "invalid"
        isEmailValid = false
    }
    checkSubmitBtn()
})

regPassword.addEventListener("keyup", () => {
    const value = regPassword.value

    if (/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/.test(value)) {
        regPasswordMsg.textContent = "✅ ძლიერი პაროლი"
        regPasswordMsg.className = "ok"
        regPassword.className = "valid"
        isPasswordValid = true
    } else {
        regPasswordMsg.textContent = "❌ მინ. 8 სიმბოლო, დიდი ასო, პატარა ასო, ციფრი"
        regPasswordMsg.className = "err"
        regPassword.className = "invalid"
        isPasswordValid = false
    }
    checkSubmitBtn()
})

document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault()
    alert("რეგისტრაცია წარმატებულია! ✅")
})