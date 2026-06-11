# Techfest 3D Interactive Website

An immersive 3D interactive experience for Techfest, IIT Bombay - Asia's largest science and technology festival.

## Features

- **Immersive 3D Scroll Experience**: Smooth scroll-controlled animations using React Three Fiber & Drei
- **Interactive 3D Objects**: Rotating Cyber-Core with orbital elements, floating geometry, and dynamic text
- **Modern UI/UX**: Glassmorphism design, Framer Motion animations, and elegant hover effects
- **Comprehensive Content**:
  - Techfest history timeline
  - International Robowars section
  - Global competitions arena
  - Innovation & TechExpo highlights
  - Technoholix entertainment & social initiatives
  - Virtual Ed-Conclave & global partners

## Tech Stack

- **React 18.3** - UI framework
- **React Three Fiber & Drei** - 3D rendering
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Build_in_3D
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be created in the `dist/` directory.

## Project Structure

```
Build_in_3D/
├── src/
│   ├── components/
│   │   ├── three/          # 3D scene components
│   │   │   ├── CyberRing.jsx
│   │   │   ├── FloatingObject.jsx
│   │   │   ├── Hero3D.jsx
│   │   │   └── TechGrid.jsx
│   │   └── ui/             # UI section components
│   │       └── UIContent.jsx
│   ├── data/               # Centralized data constants
│   │   └── constants.js
│   ├── App.jsx             # Main app entry
│   ├── Navbar.jsx          # Navigation bar
│   ├── main.jsx            # React mount point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Submission

This project is ready for submission! You can:

1. **Screen Recording**: Record the live website at `http://localhost:5173/` and share on Google Drive
2. **GitHub Repo**: Push the code to GitHub and share the link

---

Built with ❤️ for Techfest, IIT Bombay
