# Responsive Quiz Application with Live Countdown Engine

A sleek, state-driven, single-page quiz application built completely from scratch using semantic HTML5, utility-focused modern CSS layout strategies, and vanilla JavaScript. 

The application dynamically manages data rendering, input validation states, and a synchronized asynchronous countdown clock to deliver an engaging, high-stakes user experience.

## 🚀 Live Demo
* [View Live Project](https://nimraaltaf.github.io/The-Quiz-Application/)


![Quiz App Preview](screenshot.PNG)
---

## 🚀 Features

* **Dynamic UI Architecture:** Completely handles view management (Welcome Screen, Active Quiz Screen, and Celebrate/Score Screen) dynamically inside a single HTML file using a modular state architecture.
* **2x2 Option Grid Layout:** Leverages modern CSS Grid and Flexbox layers to create a highly responsive, clean dashboard aesthetic that scales across all screen devices.
* **Live Asynchronous Countdown Engine:** Features a precise 15-second timer per question utilizing background system interval handling that automatically freezes user inputs and skips forward if time runs out.
* **Strict Validation & UI Locking:** Instantly applies visual conditional feedback (Success Green / Error Red) on user selection and automatically locks down the user interface to prevent option double-clicking or point-farming.
* **Seamless Game Loop State Reset:** Features a full memory reset function that wipes states, counters, intervals, and indexes back to factory defaults to allow instant game loop restarts.

---

## 🛠️ Tech Stack & Concepts Applied

* **HTML5:** Semantic architecture (`<main>`, `<section>`, `<div>`) ensuring accessible, structure-first page ecosystems.
* **CSS3:** Custom properties (CSS variables) for streamlined theme control, Flexbox alignment, CSS Grid tracks, and smooth hardware-accelerated transition animations (`ease-in-out`).
* **Vanilla JavaScript (ES6+):**
    * **DOM Manipulation:** Creating, classes toggling (`.add()`, `.remove()`), text injecting (`.textContent`), and dynamic element appending (`.appendChild()`) on the fly.
    * **Data Structures:** Parsing complex JavaScript arrays of objects containing multi-dimensional string indices.
    * **Event Architecture:** Managing clean communication loops between interactive nodes via independent callback references (`.addEventListener`).
    * **Asynchronous Operations:** Implementing memory-safe, predictable background timers via `setInterval` and absolute garbage collection using `clearInterval`.

---
