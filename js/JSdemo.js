const projekti = [
    { naziv: "Pharma Storage,", opis: "Pharma Storage je aplikacija koja omogućava praćenje i upravljanje skladištem farmaceutskih proizvoda. Korisnici mogu dodavati, uređivati i brisati proizvode, pratiti zalihe i generisati izveštaje o stanju skladišta.", datum: "01.10.2024 - 10.03.2025" },
    { naziv: "Pharma Storage WEB", opis: "Pharma Storage WEB je promo website sa ciljem promocije istoimene aplikcije", datum:"15.03.2025 - 08.04.2025" },
    { naziv: "NikolaSMMA", opis: "nikolasmma.com je web aplikcija pravljena u timu koja je sadrzala promociju SMM agencije u okviru koje se nalazi kurs o vodjenju iste, sa korisnickim nalozima, payment proccesing...", datum: "xx.08.2023 - xx.03.2024" },
    { naziv: "SnakeScan", opis: "Pyhton aplikacija za skeniranje WiFi mreze, otkrivanje portova, ranjivosti, mana u mrezi i filtirranje svih dobijenih rezultata zajedno sa prikazom u citljivu datoteku", datum:"18.07.2025 - u razvoju.." }
];

let target1 = document.getElementById("projekti2");
target1.addEventListener("click", function () {
    
});

document.querySelectorAll(".projekat").forEach(function (projekat) {
    projekat.addEventListener("mouseover", function () {
        const index = this.getAttribute("data-index");
        console.log(index);
        this.classList.toggle("active");
        const newP = document.createElement("p");
        newP.textContent = projekti[index].opis + "\n" + "datum : " + projekti[index].datum;
        newP.classList.toggle("opisJS");
        this.innerHTML = "";
        this.appendChild(newP);
    });
    projekat.addEventListener("mouseout", function () {
        const index = this.getAttribute("data-index");
        this.classList.toggle("active");
        this.classList.add("projektiNaslov");
        this.innerHTML = projekti[index].naziv;
    });
});
