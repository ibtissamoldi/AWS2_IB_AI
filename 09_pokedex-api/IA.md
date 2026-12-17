# Activitat 9 · Revisió amb IA

## 1. Abans d'obrir el xat
Escriu dos punts febles que creus que té el teu codi:

- La lista de favoritos se guarda solo en memoria, así que cuando se reinicia el servidor se pierden todos los Pokémon guardados
- No sé si el código gestiona correctamente todos los posibles errores que pueden ocurrir al consultar la PokéAPI

## 2. Prompt
Estoy haciendo una actividad en la que tengo que desarrollar una API de Pokémon con Node.js y Express, quiero comprobar si mi código tiene algún fallo que se me haya pasado por alto

Te paso mi archivo `rutes/preferits.js`:

[]
La aplicación utiliza PokéAPI para buscar los Pokémon y tiene un sistema de gestión de errores centralizado

revisa mi implementación y encontra situaciones en las que el código podría fallar o no comportarse como se espera, Me gustaría que explicaras cada caso con un ejemplo de lo que podría ocurrir y qué tendría que cambiar para evitarlo

no quiero que me escribas el archivo entero de nuevo

## 3. Propostes i decisions

| # | Què proposa la IA | Fitxer | Decisió (accepto / modifico / rebutjo) | Motiu |
|---|-------------------|--------|----------------------------------------|-------|
| 1 | Comprobar que express.json() esté configurado antes de las rutas| app.js| Rechazo| Ya lo tengo implementado y está colocado antes de las rutas. No hace falta hacer ningún cambio|
| 2 |Comprobar que los errores de PokéAPI se gestionen correctamente y que un Pokémon inexistente devuelva un error 404 |pokeapi.js |Rechazo |Ya está implementado con obtenir(), que transforma el error 404 de PokéAPI en un error propio del proyecto |
| 3 |Añadir una validación para limitar la longitud del nombre del Pokémon |rutes/preferits.js | Rechazo| Es una mejora opcional|

## 4. Reflexió
- Quina proposta has aplicat i com has comprovat que funciona?

Después de revisar las propuestas, he comprobado que las dos primeras ya estaban implementadas en el proyecto, por eso, no ha sido necesario modificar el código
- Hi ha alguna proposta que fos incorrecta o que no encaixés amb el projecte?
Sí, algunas propuestas eran mejoras opcionales que no eran necesarias para esta actividad. Por ejemplo, añadir una base de datos para conservar los favoritos o limitar la longitud del nombre...
