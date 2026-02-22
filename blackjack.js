// Mini Blackjack de 3 rondas
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
//require('readline'): importa el módulo readline de Node.js,
// Este módulo sirve para leer datos que el usuario escribe en la consola.
//createInterface(): crea una interfaz para comunicarse con el usuario.
//input: process.stdin  indica que el programa recibirá datos desde el teclado.
//output: process.stdout  indica que el programa mostrará datos en la consola.

let rondas = 3;
let puntos_Jugador = 0;
let puntos_CPU = 0;
let ronda_Actual = 0;

function jugar() {
    ronda_Actual++;
    
    if (ronda_Actual > rondas) {
        // Resultado final con ternario
        let resultado_Final = (puntos_Jugador > puntos_CPU) 
            ? "Ganaste el juego" : (puntos_CPU > puntos_Jugador) 
                ? "La CPU ganó el juego"
                : "Empate total";

        console.log("\nPuntos Jugador: " + puntos_Jugador);
        console.log("Puntos CPU: " + puntos_CPU);
        console.log(resultado_Final);
        rl.close(); // Cierra la interfaz de lectura
        return; // Termina la función
    }

    console.log("\nPresiona ENTER para Ronda " + ronda_Actual);
    
    rl.once('line', () => {
        // Valores aleatorios del 1 al 10
        let jugador = Math.floor(Math.random() * 10) + 1;
        let cpu = Math.floor(Math.random() * 10) + 1;

        console.log("Ronda " + ronda_Actual);
        console.log("Jugador sacó: " + jugador);
        console.log("CPU sacó: " + cpu);

        // Determinar ganador de la ronda
        if (jugador > cpu) {
            console.log("Ganaste la ronda");
            puntos_Jugador++;
        } else if (cpu > jugador) {
            console.log("CPU gana la ronda");
            puntos_CPU++;
        } else {
            console.log("Empate en esta ronda");
        }

        console.log("-------------------");
        jugar();
    });
}

jugar();