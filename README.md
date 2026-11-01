# Clicker V2

A clean, responsive **incremental web clicker game** built entirely with vanilla JavaScript, HTML5, and CSS3. Click to earn coins, invest them in powerful passive and active upgrades, and save your progress to build your ultimate currency empire!

## 🚀 Features

* **Dual Upgrade Paths:** Choose between boosting your manual click power or purchasing automated machinery to passive-generate income.
* **Dynamic Theme Switcher:** Fully operational **Light** and **Dark** interface options configurable directly from the settings drawer.
* **Persistent Auto-Save:** The game automatically exports your level progression, coin balances, and settings states to `localStorage` every 10 seconds. You can also force manual saves.
* **Modular Clean Code:** Engineered using modern ES6 JavaScript modules for structural division of state tracking and storage tasks.

---

## 🛠️ Upgrades Catalog

| Upgrade Title | Type | Description | Base Price |
| :--- | :--- | :--- | :--- |
| **Starter Pack** | Active | Adds +2 coins per click | 15 C |
| **Automation as work** | Passive | Generates 1 coin per second | 51 C |
| **Go in gym** | Active | Adds +7 coins per click | 238 C |
| **You connect AI??** | Passive | Generates 6 coins per second | 383 C |
| **Wow you are realy cool !** | Active | Adds +21 coins per click | 1027 C |
| **Hey can I join to team?** | Passive | Generates 14 coins per second | 2791 C |
| **Don't punch your mouse** | Active | Adds +31 coins per click | 5262 C |
| **Fastest fingeres in city** | Passive | Generates 19 coins per second | 7105 C |

---

## 💻 Tech Stack

* **Structure:** HTML5 Semantic Layout
* **Styling:** CSS3 Transitions, Flexbox Architecture, Localized Themes
* **Logic:** ES6+ JavaScript, Native Web API Modules, `localStorage` API

---

## ⚡ Getting Started / Installation

Because this game relies on native ECMAScript Modules (`type="module"`), launching the index directly through the file system will trigger a CORS policy restriction. You must run it through a local development server.

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd clicker-v2
   ```

2. **Launch with Python HTTP Server:**
   ```bash
   python -m http.server 8000
   ```

3. **Play the game:**
   Open your browser and navigate to **[http://localhost:8000](http://localhost:8000)**.
