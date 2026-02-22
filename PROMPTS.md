# Prompts Básicos para Crear el Código Blackjack

## 1. Estructura Base del Juego
**Prompt:**
```
Crea un programa de Blackjack en JavaScript que:
- Sea interactivo en consola
- Tenga 3 rondas
- El jugador y CPU generen números aleatorios del 1 al 10
- Compare los valores y declare un ganador por ronda
- Mantenga puntuación total
- Al final muestre el resultado final
```

## 2. Lógica de Comparación
**Prompt:**
```
Implementa la lógica de comparación usando if, else if y else para:
- Si jugador > CPU: jugador gana la ronda
- Si CPU > jugador: CPU gana la ronda
- Si son iguales: es empate
Actualiza la puntuación según el resultado
```

## 3. Resultado Final con Ternario
**Prompt:**
```
Usa operador ternario anidado para determinar el ganador final:
- Si puntos_Jugador > puntos_CPU: "Ganaste el juego"
- Si puntos_CPU > puntos_Jugador: "La CPU ganó el juego"
- En otro caso: "Empate total"
```

## 4. Hacer Interactivo con Readline
**Prompt:**
```
Hazlo interactivo usando el módulo readline de Node.js:
- El usuario debe presionar ENTER para cada ronda
- Muestra los resultados en la consola
- Usa rl.once('line', callback) para escuchar entrada del usuario
- Cierra la interfaz al terminar el juego
```

## 5. Estructura Recursiva
**Prompt:**
```
Organiza el código en una función recursiva llamada jugar() que:
- Incremente el contador de rondas
- Verifique si ya se jugaron todas las rondas
- Si no, continúe con la siguiente ronda
- Si sí, muestre el resultado final y cierre el programa
```

## 6. Limpiar Comentarios
**Prompt:**
```
Organiza los comentarios del código:
- Elimina comentarios redundantes que repitan lo obvio
- Mantén solo comentarios que expliquen el "por qué"
- Coloca comentarios cerca de las líneas que explican
- Usa comentarios inline para explicaciones breves
```

---

