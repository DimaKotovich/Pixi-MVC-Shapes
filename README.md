# DIGICODE – PIXI Shapes Test Task

<img width="1918" height="928" alt="Знімок екрана 2025-12-18 160037" src="https://github.com/user-attachments/assets/8aa15f3d-0833-4b34-bdb6-719d9d3f3318" />

Test task implemented using **PIXI.js**, **TypeScript**, **OOP**, and **MVC architecture**.

The application renders a rectangular area where different geometric shapes are generated, animated with gravity, and controlled via mouse and HTML UI.

---

## Tech Stack

- **PIXI.js**
- **TypeScript**
- **HTML / CSS**
- **MVC architecture**
- **Vite** (build & dev server)

---

## Features

### Shapes
- Triangle (3 sides)
- Square (4 sides)
- Pentagon (5 sides)
- Hexagon (6 sides)
- Circle
- Ellipse
- Random polygon (3–8 sides)

Each shape:
- Has a random color
- Falls down under gravity
- Is removed when leaving the bottom boundary

---

### Interactions

- **Left click on rectangle**  
  Spawn a random shape at mouse position

- **Left click on shape**  
  Remove this shape

- **Right click on shape**  
  Change color of **all shapes of the same type**

---

### UI (HTML)

**Top**
- Number of shapes currently inside the rectangle
- Total surface area occupied by shapes (px²)

**Bottom controls**
- `+ / -` spawn rate (shapes per second)
- `+ / -` gravity value

---

