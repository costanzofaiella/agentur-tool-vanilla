const angebotsFormular = document.getElementById("angebotsFormular");

const kundenName = document.getElementById("kundenName");

const paketAuswahl = document.getElementById("paketAuswahl");

const extraTexte = document.getElementById("extraTexte");

const extraUnterseite = document.getElementById("extraUnterseite");

const ergebnisBox = document.getElementById("ergebnisBox");

const aufgabenTitel = document.getElementById("aufgabenTitel");

const aufgabenListe = document.getElementById("aufgabenListe");


angebotsFormular.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = kundenName.value;
    const grundPreis = Number(paketAuswahl.value);
    const hatTexte = extraTexte.checked;
    const hatUnterseite = extraUnterseite.checked;
    let einmalKosten = 0;

    if (logoDesign) {
        einmalKosten = einmalKosten + 49;
    }

    if (hatTexte) {
        einmalKosten = einmalKosten + 39;
    }
    if (hatUnterseite) {
        einmalKosten = einmalKosten + 59;
    }

    const gesamtMonat1 = grundPreis + einmalKosten;
    const steuerMonat1 = (grundPreis + einmalKosten) * 0.25;
    const steuerLaufend = grundPreis * 0.25;
    aufgabenTitel.textContent = "Checkliste für diesen Auftrag";
    ergebnisBox.innerHTML = `
    <h2>${name}</h2>
    <p>${gesamtMonat1}€ Monat 1 (inkl. ${einmalKosten}€ einmalkosten)</p>
    <p>Ab 2 Monat ${grundPreis}€/Monat</p>
    <p>Steuer-Rücklage: ${steuerMonat1.toFixed(2)}€ Erster Monat & ${steuerLaufend.toFixed(2)}€ Laufender Monat</p>`

    const aufgaben = [];

    aufgaben.push("Basis-Seite bauen & live schalten");

    if (grundPreis === 79) {
        aufgaben.push("Terminbuchung einrichten & testen");
    }

    if (hatTexte) {
        aufgaben.push("Text schreiben & freigeben lassen");
    }

    if (logoDesign) {
        aufgaben.push("Firmenlogo erstellen & als PNG/JPG liefern");
    }

    if (hatUnterseite) {
        aufgaben.push("Unterseite bauen & im Menü verlinken");
    }

    aufgabenListe.innerHTML =

        aufgaben.map((aufgabe) => `<li>${aufgabe}</li>`).join("");
});

