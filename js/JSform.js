
const ime = document.getElementById('name');
const prezime = document.getElementById('surname');
const naslov = document.getElementById('messageTitle');
const textPoruke = document.getElementById('message');
const tipPoruke = document.getElementById('messageType');
const broj = document.getElementById('number');
const errorEle = document.getElementById('errorElement');

function isValidName(name) {
    return !/\d/.test(name) && name.trim().split(' ').length === 1;
}
function isValidPhone(phone) {
    return /^\+?\d+$/.test(phone);
}

const form = document.getElementById('contactForm');

form.addEventListener('submit', (event) => {
    let messages = []

    if (ime.value === '' || ime.value == null) {
        messages.push("Molimo unesite pravilno ime.");
    } else if (!isValidName(ime.value)) {
        messages.push("Molimo unesite ime bez brojeva i praznih mesta.");
    }
    if (prezime.value === '' || prezime.value == null) {
        messages.push("Molimo unesite prezime.");
    }else if (!isValidName(prezime.value)) {
        messages.push("Molimo unesite prezime bez brojeva i praznih mesta.");
    }
    if (naslov.value === '' || naslov.value == null) {
        messages.push("Molimo unesite naslov poruke.");
    }
    if (tipPoruke.value === '' || tipPoruke.value == null) {
        messages.push("Molimo odaberite tip poruke.");
    }
    console.log(tipPoruke.value)
    if (textPoruke.value === '' || textPoruke.value == null) {
        messages.push("Molimo unesite tekst poruke.");
    } else if (textPoruke.value.length < 10) {
        messages.push("Text poruke mora imati vise od 10 karaktera")
    } else if (textPoruke.length > 250) {
        messages.push("Text poruke ne sme imati vise od 250 karaktera")
    }
    if (broj.value === '' || broj.value == null) {
        messages.push("Molimo unesite broj telefona.");
    } else if (!isValidPhone(broj.value)) {
        messages.push("Broj telefona mora sadrzati samo brojeve i + na pocetku")
    }
    if (messages.length > 0) {
        event.preventDefault();
        errorEle.style.display = 'block';
        errorEle.innerText = messages.join(", ");
    } else {
        event.preventDefault();
        errorEle.innerText = "";

        document.getElementById('imeValue').innerText = ime.value;
        document.getElementById('prezimeValue').innerText = prezime.value;
        document.getElementById('naslovValue').innerText = naslov.value;
        document.getElementById('tipValue').innerText = tipPoruke.value;
        document.getElementById('porukaValue').innerText = textPoruke.value;
        document.getElementById('brojValue').innerText = broj.value;
    }
});