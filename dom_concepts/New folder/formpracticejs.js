function validate() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const url = document.getElementById("url").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const course = document.getElementById("Courses").value;
    const message = document.getElementById("message").value.trim();
    const resume = document.getElementById("resume").value;
    const terms = document.getElementById("terms").checked;
    const nameField = document.getElementById("name");

    nameField.addEventListener("focus", function () {
        console.log("Name field is focused");
    });

    nameField.addEventListener("blur", function () {
        console.log("Name field lost focus");
    });


    const emailField = document.getElementById("email");

    emailField.addEventListener("copy", function () {
        console.log("Text copied");
    });

    emailField.addEventListener("cut", function () {
        console.log("Text cut");
    });

    emailField.addEventListener("paste", function () {
        console.log("Text pasted");
    });
    let isValid = true;

    // Clear all previous errors
    clearError("nameError");
    clearError("emailError");
    clearError("phoneError");
    clearError("passwordError");
    clearError("urlError");
    clearError("dobError");
    clearError("genderError");
    clearError("courseError");
    clearError("messageError");
    clearError("fileError");
    clearError("termsError");

    if (name === "") {
        showError("nameError", "Name is required.");
        isValid = false;
    } else if (name.length < 3) {
        showError("nameError", "Name must be at least 3 characters.");
        isValid = false;
    }

    if (email === "") {
        showError("emailError", "Email is required.");
        isValid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
        showError("emailError", "Enter a valid email address.");
        isValid = false;
    }

    if (phone === "") {
        showError("phoneError", "Phone number is required.");
        isValid = false;
    } else if (!/^[0-9]{10}$/.test(phone)) {
        showError("phoneError", "Phone number must be exactly 10 digits.");
        isValid = false;
    }

    if (password === "") {
        showError("passwordError", "Password is required.");
        isValid = false;
    } else if (password.length < 8) {
        showError("passwordError", "Password must be at least 8 characters.");
        isValid = false;
    }

    if (url === "") {
        showError("urlError", "URL is required.");
        isValid = false;
    } else if (!url.startsWith("http://") && !url.startsWith("https://")) {
        showError("urlError", "URL must start with http:// or https://");
        isValid = false;
    }

    if (dob === "") {
        showError("dobError", "Date of birth is required.");
        isValid = false;
    }

    if (!gender) {
        showError("genderError", "Please select your gender.");
        isValid = false;
    }

    if (course === "") {
        showError("courseError", "Please choose a course.");
        isValid = false;
    }

    if (message === "") {
        showError("messageError", "Please write about yourself.");
        isValid = false;
    }

    if (resume === "") {
        showError("fileError", "Please upload your resume.");
        isValid = false;
    }

    if (!terms) {
        showError("termsError", "You must agree to the terms and conditions.");
        isValid = false;
    }

    return isValid;
}
function showError(id, message) {
    document.getElementById(id).textContent = message;
}
function clearError(id) {
    document.getElementById(id).textContent = "";
}
const form = document.getElementById("form1");

form.addEventListener("submit", function (event) {
    const isValid = validate();

    if (!isValid) {
        event.preventDefault(); // stay on the same page and show errors
    }
});