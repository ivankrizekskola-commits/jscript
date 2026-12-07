// Pohrana zadataka: učitavanje i spremanje u datoteku zadaci.json
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const DATOTEKA = join(process.cwd(), "zadaci.json");

export async function ucitajZadatke() {
    let tekst;
    try {
        tekst = await readFile(DATOTEKA, "utf-8");
    } catch (greska) {
        if (greska.code === "ENOENT") {
            return []; // datoteka ne postoji -> prazan popis
        }
        throw new Error(`Ne mogu pročitati datoteku zadaci.json: ${greska.message}`);
    }

    try {
        const zadaci = JSON.parse(tekst);
        if (!Array.isArray(zadaci)) {
            throw new Error("sadržaj nije polje zadataka");
        }
        return zadaci;
    } catch (greska) {
        throw new Error(`Datoteka zadaci.json nije ispravna: ${greska.message}`);
    }
}

export async function spremiZadatke(zadaci) {
    try {
        await writeFile(DATOTEKA, JSON.stringify(zadaci, null, 2), "utf-8");
    } catch (greska) {
        throw new Error(`Ne mogu spremiti datoteku zadaci.json: ${greska.message}`);
    }
}
