# BananaSmart - Maturity Detection 🍌

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![React](https://img.shields.io/badge/React-19.0-61DAFB.svg) ![Vite](https://img.shields.io/badge/Vite-6.0-646CFF.svg) ![Tailwind](https://img.shields.io/badge/Tailwind-4.0-38B2AC.svg)

**BananaSmart** is a state-of-the-art Computer Vision web application designed to analyze and classify the maturity level of bananas in real-time. Engineered with a focus on performance, aesthetics, and user experience, it utilizes HSV color space logic to provide accurate assessments and culinary recommendations.

## 🌟 Key Features

* **Real-Time Browser Analysis**: Image processing is done entirely on the client-side using HTML5 Canvas API, ensuring privacy and speed.
* **Computer Vision Engine**: Custom algorithm based on HSV (Hue, Saturation, Value) color segmentation to detect green (unripe), yellow (ripe), and brown (overripe) regions.
* **Process Visualization**: "Glass-box" design that visualizes every step of the CV pipeline (Grayscale, Masks, Combined Logic).
* **Premium Dark Mode UI**: A visually stunning, "Modern Elegant" interface featuring glassmorphism, fluid animations (Framer Motion), and a refined dark palette.
* **Smart Recommendations**: Provides tailored culinary advice based on the specific maturity stage of the fruit.

## 🏗️ Architecture

The project follows a **Feature-Based Architecture** to ensure scalability and maintainability:

```text
src/
├── features/banana/       # Domain-specific logic & components
│   ├── logic.js           # Pure function for pixel manipulation (Core CV)
│   ├── formatting.js      # Data presentation & recommendations
│   └── components/        # Specialized UI (Visualizer, Uploader)
├── components/            # Shared Atomic Design System
│   ├── ui/                # Reusable atoms (Card, Button, Badge)
│   └── layout/            # Layout shell (Navbar, Footer)
├── hooks/                 # Business Logic abstraction
│   └── useBananaAnalysis.js # Hook managing web worker/state
└── context/               # Global State (Theme)
```

## 🛠️ Tech Stack

* **Core**: React 19, Vite
* **Styling**: Tailwind CSS v4, clsx, tailwind-merge
* **Animations**: Framer Motion
* **Icons**: Lucide React
* **Font**: Outfit (Google Fonts)

## 🚀 Getting Started

1. **Clone the repository**

    ```bash
    git clone https://github.com/Rageronee/CV-BananaMaturity.git
    cd CV-BananaMaturity
    ```

2. **Install Dependencies**

    ```bash
    npm install
    ```

3. **Run Development Server**

    ```bash
    npm run dev
    ```

4. **Build for Production**

    ```bash
    npm run build
    ```

## 👨‍💻 Author

**Muhammad Afnan Risandi (Kelompok 3)**
*Engineered for Computer Vision Assignment.*

---
*© 2026 BananaSmart. All Rights Reserved.*
