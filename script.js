let nav = document.getElementById('nav');
let menu = document.getElementById('menu'); 
let icon = document.querySelector('.icon');
let add = document.getElementById('add-patient');
let submit = document.querySelector('.patient-form');
let form = document.querySelector('form');
let cards = document.getElementById('cards');

icon.addEventListener("click", function () {
    menu.classList.toggle('active');
});

add.addEventListener("click", function () {
    submit.classList.add("active");
});

/* ---------- LOAD FROM LOCALSTORAGE ---------- */
let patients = JSON.parse(localStorage.getItem("patients")) || [];

patients.forEach(data => {
    createCard(data);
});

/* ---------- FORM SUBMIT ---------- */
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let inputs = form.querySelectorAll('input');

    let patientData = {
        name: inputs[0].value,
        age: inputs[1].value,
        gender: inputs[2].value,
        problem: inputs[3].value
    };

    patients.push(patientData);
    localStorage.setItem("patients", JSON.stringify(patients));

    createCard(patientData);
    form.reset();
});

/* ---------- CARD FUNCTION ---------- */
function createCard(data) {
    let card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <p><b>Name:</b> ${data.name}</p>
        <p><b>Age:</b> ${data.age}</p>
        <p><b>Gender:</b> ${data.gender}</p>
        <p><b>Problem:</b> ${data.problem}</p>
    `;

    cards.appendChild(card);
}
