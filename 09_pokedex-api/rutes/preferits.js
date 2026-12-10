import { Router } from "express";
import { error } from "../errors.js";
import { obtenir } from "../pokeapi.js";

export const rutesPreferits = Router();
const preferits = [];

rutesPreferits.get("/", (req, res) => {
  res.json({ total: preferits.length, preferits });
});

rutesPreferits.post("/", async (req, res) => {
  const nom = req.body?.nom;

  if (typeof nom !== "string" || !nom.trim()) {
    throw error(400, "Cal el nom del Pokémon");
  }

  const pokemon = await obtenir(nom.trim());

  if (preferits.some((p) => p.id === pokemon.id)) {
    throw error(409, `${pokemon.nom} ja és als preferits`);
  }

  const nou = {
    id: pokemon.id,
    nom: pokemon.nom,
    tipus: pokemon.tipus,
    imatge: pokemon.imatge,
    afegit: new Date().toISOString(),
  };

  preferits.push(nou);
  req.log.info({ pokemon: nou.nom }, "preferit afegit");

  res.status(201).json(nou);
});


// TODO Pas 4: una llista en memòria (es buida cada cop que reinicies el servidor)
// TODO Pas 4: GET /preferits → { total, preferits }
// TODO Pas 4: POST /preferits amb { "nom": "pikachu" }
//   201 amb { id, nom, tipus, imatge, afegit }
//   400 si no hi ha nom · 404 si no existeix · 409 si ja hi és
// Recorda muntar aquest router a app.js i afegir express.json()
