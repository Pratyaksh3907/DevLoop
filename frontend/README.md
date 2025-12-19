# DevLoop Frontend

Beautiful, futuristic UI for the DevLoop AI-Powered Developer Workspace.

## 🎨 Design Features

- **Glassmorphism** - Frosted glass effect with backdrop blur
- **Cyber Theme** - Blue and purple gradient accents
- **Animations** - Smooth Framer Motion transitions
- **Particles** - Animated background on landing page
- **Responsive** - Works on all screen sizes

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Button.jsx        # Button with variants
│   ├── Input.jsx         # Styled input fields
│   ├── Card.jsx          # Glassmorphic card
│   ├── Navbar.jsx        # Navigation bar
│   └── ParticleBackground.jsx  # Animated particles
│
├── pages/            # Application pages
│   ├── Landing.jsx       # Hero section
│   ├── Login.jsx         # Authentication
│   ├── Signup.jsx        # Registration
│   └── Playground.jsx    # Main workspace
│
├── context/          # React Context
│   └── AuthContext.jsx   # Authentication state
│
├── services/         # API integration
│   ├── api.js           # Axios instance
│   └── auth.js          # Auth API calls
│
└── styles/          # Global styles
    └── index.css        # Custom CSS + utilities
```

## 🎨 Component Library

### Button
```jsx
import Button from './components/Button'

<Button variant="primary">Click Me</Button>
<Button variant="gradient" size="lg">Get Started</Button>
```

**Variants**: `primary`, `secondary`, `outline`, `gradient`
**Sizes**: `sm`, `md`, `lg`

### Input
```jsx
import Input from './components/Input'

<Input 
  label="Email" 
  type="email" 
  placeholder="your@email.com" 
/>
```

### Card
```jsx
import Card from './components/Card'

<Card glowBorder hover>
  <h2>Card Content</h2>
</Card>
```

## 🎨 Custom Tailwind Classes

### Glassmorphism
```css
.glass-card        /* Frosted glass card */
.glass-panel       /* Dark glass panel */
```

### Gradients
```css
.bg-gradient-cyber    /* Blue to purple */
.bg-gradient-glow     /* Sky to purple */
```

### Glow Effects
```css
.glow-blue         /* Blue shadow glow */
.glow-purple       /* Purple shadow glow */
.glow-combined     /* Both glows */
```

## 🌈 Color Palette

Access via Tailwind classes:

```jsx
bg-cyber-blue       /* #3B82F6 */
bg-neon-purple      /* #A855F7 */
bg-vivid-sky        /* #0EA5E9 */
bg-slate-dark       /* #0F172A */
bg-gunmetal         /* #1E293B */
bg-ai-glow          /* #00F5A0 */
bg-electric-pink    /* #FF2770 */
```

## 📱 Pages

### Landing Page
- Animated particle background
- Hero section with gradient title
- Feature showcase
- CTA buttons

### Login & Signup
- Glassmorphic forms
- Social login buttons
- Form validation
- Error handling

### Playground
- 2-panel layout
- Task input (left)
- Tabbed editor (right)
- Agent status indicators

## 🔧 Configuration

### Tailwind Config
Custom theme in `tailwind.config.js`:
- Color palette
- Gradient utilities
- Shadow effects
- Font family (Inter)

### Vite Config
Development server on port 3000 with auto-open.

## 🚀 API Integration

The frontend connects to the FastAPI backend at `http://localhost:8000`.

Configure in `src/services/api.js`:
```javascript
baseURL: 'http://localhost:8000'
```

## ✨ Features

- ✅ JWT token management
- ✅ Protected routes
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design
- ✅ Dark theme
- ✅ Animations

## 📝 Environment Setup

No environment variables needed for development. The API URL is configured in the code.

For production, update the `baseURL` in `src/services/api.js`.

---

**Built with React + Vite + TailwindCSS + Framer Motion**
