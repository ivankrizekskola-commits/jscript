// Čitanje argumenata naredbenog retka i izvršavanje naredbi
import { ucitajZadatke, spremiZadatke } from "./pohrana.js";

const UPUTE = 'Korištenje: node glavni.js dodaj "naslov" | popis | gotovo <id>';

function prekini(poruka) {
    console.error(poruka);
    process.exit(1);
}

const [naredba, argument] = process.argv.slice(2);

let zadaci;
try {
    zadaci = await ucitajZadatke();
} catch (greska) {
    prekini(greska.message);
}

try {
    switch (naredba) {
        case "dodaj": {
            const naslov = argument?.trim();
            if (!naslov) {
                prekini('Nedostaje naslov zadatka. Primjer: node glavni.js dodaj "Napisati izvještaj"');
            }
            const noviId = zadaci.reduce((max, z) => Math.max(max, z.id), 0) + 1;
            zadaci.push({ id: noviId, naslov, gotovo: false });
            await spremiZadatke(zadaci);
            console.log(`Dodan zadatak ${noviId}: ${naslov}`);
            break;
        }

        case "popis": {
            if (zadaci.length === 0) {
                console.log("Nema zadataka.");
            }
            for (const z of zadaci) {
                console.log(`${z.id}. [${z.gotovo ? "x" : " "}] ${z.naslov}`);
            }
            break;
        }

        case "gotovo": {
            if (argument === undefined) {
                prekini("Nedostaje broj zadatka. Primjer: node glavni.js gotovo 2");
            }
            const id = Number(argument);
            if (!Number.isInteger(id)) {
                prekini(`"${argument}" nije ispravan broj zadatka.`);
            }
            const zadatak = zadaci.find((z) => z.id === id);
            if (!zadatak) {
                prekini(`Zadatak s brojem ${id} ne postoji.`);
            }
            zadatak.gotovo = true;
            await spremiZadatke(zadaci);
            console.log(`Zadatak ${id} označen kao gotov: ${zadatak.naslov}`);
            break;
        }

        default:
            prekini(naredba === undefined ? UPUTE : `Nepoznata naredba "${naredba}". ${UPUTE}`);
    }
} catch (greska) {
    prekini(greska.message);
}
