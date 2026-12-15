
// GET ELEMENTS

const form = document.getElementById("studentForm");

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const satisfaction = document.getElementById("satisfaction");
const rangeValue = document.getElementById("rangeValue");

const normalButton = document.getElementById("normalButton");


// PASSWORD SHOW / HIDE

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "◎";
    } else {
        password.type = "password";
        togglePassword.textContent = "◉";
    }

});


// RANGE SLIDER VALUE

satisfaction.addEventListener("input", function () {

    rangeValue.textContent = satisfaction.value + " / 10";

});


// SUBMIT FORM

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // GET FORM VALUES

    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const age = document.getElementById("age").value;

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    ).value;

    const skills = document.querySelectorAll(
        'input[name="skills"]:checked'
    );

    let selectedSkills = [];

    skills.forEach(function (skill) {
        selectedSkills.push(skill.value);
    });

    // DISPLAY SUBMISSION

    alert(
        "Form Submitted Successfully!\n\n" +
        "Name: " + fullname + "\n" +
        "Email: " + email + "\n" +
        "Age: " + (age || "Not provided") + "\n" +
        "Gender: " + gender + "\n" +
        "Skills: " + (selectedSkills.join(", ") || "None") + "\n" +
        "Satisfaction: " + satisfaction.value + "/10"
    );

});


// RESET FORM

form.addEventListener("reset", function () {

    setTimeout(function () {

        rangeValue.textContent = satisfaction.value + " / 10";

        password.type = "password";
        togglePassword.textContent = "◉";

    }, 0);

});


// NORMAL BUTTON

normalButton.addEventListener("click", function () {

    alert("Hello! This is your normal button.");

});
