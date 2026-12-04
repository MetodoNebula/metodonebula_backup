const e=`---
title: "MATLAB y FFT para Ingeniería: frecuencia, resolución y análisis de una señal"
seoTitle: "MATLAB FFT: frecuencia y análisis de señales"
date: "2026-12-03"
updated: "2026-12-03"
description: "Tutorial de MATLAB para analizar señales con FFT: frecuencia de muestreo, eje de frecuencias, amplitud de un solo lado, resolución espectral y aliasing."
tag: "MATLAB"
category: "Física y Química"
relatedService: "/clases-particulares/ingenieria/"
relatedPosts: "matlab-ode45-oscilador-amortiguado-ingenieria,matlab-fzero-integral-trapz-ingenieria,circuitos-rlc-fasores-resonancia-ingenieria"
image: "/favicon.svg"
---

Aplicar \`fft\` a un vector no garantiza que el gráfico represente frecuencias correctamente. Para interpretar un espectro hacen falta cuatro decisiones explícitas: frecuencia de muestreo, número de muestras, normalización de amplitud y selección del semiespectro cuando la señal es real.

> **Objetivo.** Crear en MATLAB un espectro de amplitud de una señal real, localizar sus componentes y explicar qué resolución y límites físicos tiene el resultado.

## La señal de ejemplo y sus unidades

Construimos una señal con dos componentes conocidas, a 50 Hz y 120 Hz, muestreada a 1.000 Hz durante un segundo:

\`\`\`matlab
Fs = 1000;              % muestras por segundo (Hz)
T = 1/Fs;               % periodo de muestreo (s)
L = 1000;               % número de muestras
t = (0:L-1)*T;          % vector de tiempo (s)

x = 1.2*sin(2*pi*50*t) + 0.7*cos(2*pi*120*t);
\`\`\`

\`Fs\` no es una etiqueta para el eje: determina qué frecuencias pueden distinguirse y cuál es el límite de Nyquist. Con $F_s=1000$ Hz, una señal por encima de 500 Hz no puede representarse sin riesgo de aliasing si no se ha filtrado antes.

## La FFT y la normalización correcta

La transformada discreta se calcula así:

\`\`\`matlab
Y = fft(x);
P2 = abs(Y/L);
P1 = P2(1:L/2+1);
P1(2:end-1) = 2*P1(2:end-1);

f = Fs*(0:(L/2))/L;
plot(f,P1,'LineWidth',1.3)
grid on
xlabel('Frecuencia (Hz)')
ylabel('Amplitud')
title('Espectro de amplitud de un solo lado')
\`\`\`

\`P2\` representa el espectro de dos lados. Como $x$ es real, las frecuencias positivas y negativas contienen información simétrica. Al conservar solo las positivas, las componentes internas se multiplican por dos. No dupliques el componente de continua ni el de Nyquist cuando exista: no tienen pareja distinta dentro del semiespectro.

Con la señal construida, el gráfico debe mostrar picos próximos a 50 Hz de amplitud 1,2 y a 120 Hz de amplitud 0,7. Si aparecen cerca de 0,6 y 0,35, probablemente has olvidado el factor dos de \`P1(2:end-1)\`.

## Resolución no es frecuencia máxima

Hay dos cantidades que se confunden:

$$
f_{\\mathrm{Nyquist}}=\\frac{F_s}{2},
\\qquad
\\Delta f=\\frac{F_s}{L}.
$$

La primera es la frecuencia máxima sin aliasing ideal; la segunda es la separación entre bins de la FFT. En el ejemplo:

$$
f_{\\mathrm{Nyquist}}=500\\ \\mathrm{Hz},
\\qquad
\\Delta f=1\\ \\mathrm{Hz}.
$$

Si grabas durante dos segundos a la misma frecuencia de muestreo, $L$ se duplica y la resolución pasa a 0,5 Hz. No aumentas la frecuencia máxima; mejoras la capacidad de separar frecuencias próximas.

## Fuga espectral: por qué un pico se reparte

Modifica la señal a 50,5 Hz con una ventana de exactamente un segundo. Esa frecuencia no coincide con un bin entero de 1 Hz, por lo que su energía se reparte entre varios bins. Se llama fuga espectral.

Una ventana, por ejemplo Hann, reduce los lóbulos laterales:

\`\`\`matlab
w = hann(L)';
xw = x .* w;
Yw = fft(xw);
\`\`\`

Pero una ventana cambia la amplitud medida. Para comparar amplitudes debes normalizar con la ganancia coherente de la ventana, no asumir que el pico mantiene el mismo valor que con la señal rectangular. La ventana mejora una propiedad a costa de otra; no es un botón de “arreglar FFT”.

## Aliasing: una frecuencia que se disfraza de otra

Si se muestrea una senoide de 620 Hz a 1.000 Hz, su frecuencia se refleja dentro del rango observable: aparece como una componente de 380 Hz. El programa no está detectando una vibración real de 380 Hz; está recibiendo muestras incapaces de distinguir ambas señales.

La solución se decide antes de \`fft\`: elegir una frecuencia de muestreo adecuada y, en una adquisición física, usar un filtro antialias analógico. Interpolar después no recupera información que nunca se midió.

## Encontrar un pico sin confundirlo con ruido

Para localizar el mayor bin fuera de continua:

\`\`\`matlab
[amplitud, idx] = max(P1(2:end));
idx = idx + 1;
frecuenciaPico = f(idx);
\`\`\`

Esto devuelve el bin de máxima amplitud, no necesariamente la frecuencia exacta de una señal real. Si la frecuencia cae entre bins, hay fuga; si hay ruido o varios modos cercanos, una decisión seria puede requerir ventana, más duración, promediado o interpolación de pico con sus supuestos explícitos.

## Lista de comprobación para una práctica

- Indica $F_s$, duración, $L$ y unidades de la señal.
- Dibuja el eje hasta Nyquist, no hasta $F_s$ para un espectro de un solo lado.
- Explica la normalización y el factor dos.
- Distingue resolución $\\Delta f$ de límite de Nyquist.
- Justifica ventana y corrección de amplitud si la usas.
- No atribuyas causalidad física a un pico sin revisar la adquisición y el modelo.

Para resolver el modelo de una vibración antes de analizar su señal, consulta [MATLAB ode45 para oscilador amortiguado](/blog/matlab-ode45-oscilador-amortiguado-ingenieria/). En problemas de corriente alterna, [circuitos RLC y resonancia](/blog/circuitos-rlc-fasores-resonancia-ingenieria/) aporta el puente entre frecuencia, respuesta y medición.

La sintaxis de \`fft\` y de la ventana \`hann\` se ha contrastado con la [documentación oficial de FFT](https://www.mathworks.com/help/matlab/ref/fft.html) y la [referencia de \`hann\`](https://www.mathworks.com/help/signal/ref/hann.html). La normalización y la interpretación física del espectro siguen siendo responsabilidad del análisis, no de una función de MATLAB.
`;export{e as default};
