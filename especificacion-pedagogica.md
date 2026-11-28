# Especificación Pedagógica y Curricular — Código en Misión

**Plataforma Educativa:** «Código en Misión: Transformación de Sistemas Numéricos»  
**Institución:** Unidad Educativa Fiscomisional «Bernabé de Larraúl» (Fundada en 1988, Fe y Alegría Ecuador)  
**Destinatarios:** Estudiantes de 1.º de Bachillerato Técnico en Desarrollo de Software (16 años)

---

## 1. Justificación Pedagógica y Enfoque Curricular
En el desarrollo de software, la comprensión de bajo nivel de cómo los computadores codifican, almacenan y procesan la información es un pilar fundamental. Este módulo no aborda la historia de la informática de forma enciclopédica; se centra en el **pensamiento computacional aplicado**, la **descomposición algorítmica** y la **manipulación directa de sistemas de numeración posicionales**.

### Objetivos de Aprendizaje:
1. Comprender la notación posicional y los pesos ponderados en potencias de base ($b^i$).
2. Ejecutar de forma algorítmica la conversión entre el sistema decimal y las bases binaria, octal y hexadecimal mediante divisiones sucesivas.
3. Dominar la conversión directa entre bases que son potencias exactas de 2 ($2^1=2$, $2^3=8$, $2^4=16$) mediante la agrupación y desagrupación de bits (tríos y nibbles), prescindiendo del paso intermedio por la base decimal.
4. Aplicar estos conocimientos en contextos prácticos de desarrollo de software: máscaras de permisos (chmod en Linux/octal), códigos de color web (#HEX en CSS), direccionamiento de memoria RAM y tramas de comunicación binarias.

---

## 2. Mapa Curricular de Misiones

### Misión 1: El Lenguaje del Silicio (Binario $\leftrightarrow$ Decimal)
- **Concepto clave:** El bit como unidad elemental. Pesos ponderados $128, 64, 32, 16, 8, 4, 2, 1$.
- **Conversión Decimal a Binario:** Algoritmo de división por 2 con recolección de residuos LIFO (último residuo a la izquierda).
- **Conversión Binario a Decimal:** Algoritmo de multiplicación del bit por su potencia posicional y suma ponderada.
- **Contexto técnico:** Lectura de estados en sensores lógicos y banderas (*flags*) de configuración.

### Misión 2: Condensación en Base 8 (Octal $\leftrightarrow$ Binario & Decimal)
- **Concepto clave:** Cada dígito octal ($0-7$) equivale exactamente a un trío de 3 bits ($2^3 = 8$).
- **Conversión Binario a Octal:** Agrupación de la cadena binaria en bloques de 3 bits desde el LSB (derecha a izquierda), añadiendo ceros a la izquierda si es necesario.
- **Conversión Octal a Binario:** Desglose directo de cada dígito octal en sus 3 bits equivalentes ($000$ a $111$).
- **Conversión Octal a Decimal y viceversa:** Algoritmo de divisiones sucesivas por 8 y suma de potencias de 8 ($8^0, 8^1, 8^2$).
- **Contexto técnico:** Permisos en sistemas tipo UNIX (`chmod 755`, `chmod 644`).

### Misión 3: El Estándar Hexadecimal (Hexadecimal $\leftrightarrow$ Binario & Decimal)
- **Concepto clave:** Cada símbolo hexadecimal ($0-9, A-F$) representa exactamente un cuarteto / *nibble* de 4 bits ($2^4 = 16$). Símbolos alfanuméricos: $A=10, B=11, C=12, D=13, E=14, F=15$.
- **Conversión Binario a Hexadecimal:** Agrupación en bloques de 4 bits de derecha a izquierda y traducción directa.
- **Conversión Hexadecimal a Binario:** Expansión de cada símbolo hexadecimal en 4 bits exactos.
- **Conversión Hexadecimal $\leftrightarrow$ Decimal:** Multiplicación por potencias de 16 ($16^0, 16^1, 16^2$) y divisiones sucesivas por 16.
- **Contexto técnico:** Colores RGB en hojas de estilo CSS (`#3498DB`, `#FF5733`) y direcciones de memoria física.

### Misión 4: El Hiper-Puente de Potencias de 2 (Octal $\leftrightarrow$ Hexadecimal Directo)
- **Concepto clave:** Como $8 = 2^3$ y $16 = 2^4$, la conversión más rápida y algorítmica no pasa por la base 10, sino por el puente binario común.
- **Flujo algorítmico Octal a Hexadecimal:**
  $$\text{Octal} \xrightarrow{\text{Expandir en tríos (3 bits)}} \text{Cadena Binaria} \xrightarrow{\text{Reagrupar en cuartetos (4 bits)}} \text{Hexadecimal}$$
- **Flujo algorítmico Hexadecimal a Octal:**
  $$\text{Hexadecimal} \xrightarrow{\text{Expandir en cuartetos (4 bits)}} \text{Cadena Binaria} \xrightarrow{\text{Reagrupar en tríos (3 bits)}} \text{Octal}$$
- **Contexto técnico:** Depuración de volcados de memoria (*hexdumps*) e ingeniería inversa de paquetes de red.

---

## 3. Estructura Pedagógica de Cada Reto
1. **Presentación del desafío técnico:** Trama o valor que requiere transformación.
2. **Andamiaje interactivo:** El estudiante dispone de un visualizador donde puede probar o activar bits antes de ingresar su respuesta.
3. **Pistas graduadas:**
   - *Pista 1 (Conceptual):* Recuerda el principio de la base o el tamaño de la agrupación.
   - *Pista 2 (Visual/Algorítmica):* Muestra la tabla de equivalencias o los grupos coloreados.
4. **Retroalimentación inmediata no punitiva:**
   - Si acierta: explicación clara de por qué su procedimiento fue eficiente y suma de XP.
   - Si no coincide: explicación del desajuste común (por ejemplo, haber agrupado de izquierda a derecha o haber omitido el residuo 0) sin restar puntos.
