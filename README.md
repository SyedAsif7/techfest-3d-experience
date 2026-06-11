# Techfest 3D Interactive Website

An immersive 3D interactive experience for Techfest, IIT Bombay - Asia's largest science and technology festival.

## Features

- **Immersive 3D Scroll Experience**: Smooth scroll-controlled animations using React Three Fiber & Drei
- **Interactive 3D Objects**: Rotating Cyber-Core with orbital elements, floating geometry, and dynamic 3D text
- **Modern UI/UX**: Glass-morphism design, Framer Motion animations, and elegant hover effects
- **Comprehensive Content**:
  - Techfest history timeline
  - Distinguished Lectures
  - International Robowars
  - Global Competitions
  - Ed-Conclave
  - Social Initiatives
  - Global Partners

## Tech Stack

- **React 18.3** - UI framework
- **React Three Fiber & Drei** - 3D rendering
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/SyedAsif7/techfest-3d-experience.git
   cd techfest-3d-experience
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be created in the `dist/` directory.

## Project Structure

```
techfest-3d-experience/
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
└── tailwind.config.js
```

## Author

**Syed Asif**
- GitHub: [https://github.com/SyedAsif7](https://github.com/SyedAsif7)
- LinkedIn: [https://www.linkedin.com/in/the-syed-asif](https://www.linkedin.com/in/the-syed-asif)

Built with ❤️ for Techfest, IIT Bombay
