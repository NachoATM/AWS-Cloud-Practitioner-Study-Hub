<p align="center">
  <img src="https://img.shields.io/badge/AWS-CLF--C02-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white" alt="AWS CLF-C02"/>
  <img src="https://img.shields.io/badge/Preguntas-280-3b82f6?style=for-the-badge" alt="280 preguntas"/>
  <img src="https://img.shields.io/badge/Gratuito-100%25-10b981?style=for-the-badge" alt="Gratis"/>
</p>

<h1 align="center">AWS Cloud Practitioner — Study Hub</h1>

<p align="center">
  <strong>Tu plataforma interactiva para preparar y aprobar el examen AWS Certified Cloud Practitioner (CLF-C02).</strong><br>
  280 preguntas de práctica, simulacros cronometrados, teoría por dominios, flashcards y seguimiento de progreso.
</p>

<p align="center">
  <a href="#-empezar"><strong>Empezar</strong></a> · 
  <a href="#-funcionalidades"><strong>Funcionalidades</strong></a> · 
  <a href="#-estructura-del-examen"><strong>Sobre el examen</strong></a>
</p>

---

## Sobre el examen CLF-C02

| Dato | Detalle |
|------|---------|
| **Nombre oficial** | AWS Certified Cloud Practitioner |
| **Codigo** | CLF-C02 |
| **Preguntas** | 65 (50 puntuadas + 15 no puntuadas) |
| **Duracion** | 90 minutos |
| **Aprobado** | 700 / 1000 (~70%) |
| **Formato** | Opcion multiple y respuesta multiple |
| **Precio** | 100 USD |

### Dominios del examen

| Dominio | Peso |
|---------|------|
| 1. Cloud Concepts | 24% |
| 2. Security & Compliance | 30% |
| 3. Cloud Technology & Services | 34% |
| 4. Billing, Pricing & Support | 12% |

---

## Funcionalidades

### Modo Practica
Recorre las **280 preguntas** en orden aleatorio. Cada pregunta se corrige al instante con la respuesta correcta resaltada. Navega con las flechas del teclado o salta a cualquier pregunta.

### Simulacro de Examen
Reproduce el examen real: **65 preguntas aleatorias**, temporizador de **90 minutos**, navegacion libre entre preguntas y posibilidad de marcar preguntas para revisar. Al finalizar ves tu puntuacion, si apruebas o no, y el detalle de cada error.

### Teoria por Dominios
Todo el contenido teorico organizado por los 4 dominios oficiales del CLF-C02. Cada seccion incluye **Exam Tips** que destacan las trampas mas frecuentes del examen.

### Flashcards
Tarjetas interactivas para cada dominio. Haz click para voltear y ver la respuesta. Ideales para repasar conceptos clave antes del examen.

### Referencia Rapida
Tabla de **40+ asociaciones keyword-servicio**: si ves una palabra clave en una pregunta, sabes inmediatamente que servicio AWS es la respuesta.

### Seguimiento de Progreso
- Tasa de acierto global
- Cobertura del banco de preguntas (cuantas has visto)
- Historial de examenes simulados
- Preguntas mas falladas para repaso dirigido
- Todo guardado en tu navegador (localStorage)

---

## Empezar

### Opcion 1 — GitHub Pages (online)
Visita la app desplegada directamente:

> **[nachoatm.github.io/aws-clf-c02-quiz](https://nachoatm.github.io/aws-clf-c02-quiz)**

### Opcion 2 — Local
```bash
git clone https://github.com/NachoATM/aws-clf-c02-quiz.git
cd aws-clf-c02-quiz
open index.html
```
No necesitas servidor, build ni dependencias. Es HTML + CSS + JS puro.

---

## Tecnologia

| | |
|---|---|
| **Frontend** | HTML5 + CSS3 + JavaScript vanilla |
| **Dependencias** | Ninguna |
| **Datos** | 280 preguntas embebidas en JSON |
| **Persistencia** | localStorage del navegador |
| **Deploy** | GitHub Pages (sitio estatico) |

---

## Estructura del proyecto

```
aws-clf-c02-quiz/
  index.html      ← App principal
  style.css       ← Estilos (dark/light mode)
  questions.js    ← 280 preguntas con respuestas
  theory.js       ← Teoria organizada por dominios + flashcards
  app.js          ← Logica de la aplicacion
  README.md
```

---

## Contribuir

Si encuentras un error en alguna pregunta o quieres anadir mas contenido:

1. Haz fork del repo
2. Crea una rama (`git checkout -b fix/pregunta-42`)
3. Haz commit de tus cambios
4. Abre un Pull Request

---

<p align="center">
  <sub>Hecho para estudiantes del Master UNAV — Tecnicas de Big Data</sub><br>
  <sub>El contenido esta basado en material oficial de AWS Academy y recursos de preparacion para el CLF-C02.</sub>
</p>
