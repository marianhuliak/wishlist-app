# 🎁 WishList App

A modern CRUD React application for managing your wishlist. Built with React, TypeScript, Tailwind CSS, and json-server.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-blue?logo=tailwindcss)

## ✨ Features

- **CRUD Operations**: Create, Read, Update, and Delete wishes
- **Filtering & Sorting**: Sort by date (newest/oldest) and price (high to low/low to high)
- **Responsive Design**: Works on all devices (min 320px)
- **Modern UI**: Clean, eye-friendly design with smooth animations
- **Pagination**: Grid view with pagination support
- **Form Validation**: Client-side validation for all inputs
- **Snackbar Notifications**: Success/error feedback for all API operations
- **Confirmation Modals**: Confirm before deleting items

## 🛠️ Tech Stack

- **React 19** - Latest version with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **json-server** - Fake REST API
- **Vite** - Fast build tool
- **Lucide React** - Beautiful icons

## 📦 Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components (Button, Modal, Input, etc.)
│   └── wish/         # Wish-specific components (WishCard, WishForm, etc.)
├── context/          # React Context for state management
├── hooks/            # Custom hooks (useApi)
├── pages/            # Page components (Dashboard, WishDetails)
├── types/            # TypeScript type definitions
├── App.tsx           # Main application component
├── main.tsx          # Application entry point
└── index.css         # Global styles with Tailwind
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/wishlist-app.git
   cd wishlist-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   This will start both the Vite dev server and json-server concurrently.

4. **Open your browser**
   - Frontend: http://localhost:5173/wishlist-app
   - API: http://localhost:3001

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with json-server |
| `npm run server` | Start only json-server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Deploy to GitHub Pages |

## 📱 Usage

### Dashboard
- View all your wishes in a responsive grid
- Filter by date (newest/oldest) and price
- Add new wishes using the "Add Wish" button
- Edit, delete, or view details for each wish

### Wish Details Page
- View full wish information
- Beautiful hero image display
- Edit or delete the wish
- Navigate back to dashboard

## 🔧 API Endpoints

The app uses json-server with the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/wishes` | Get all wishes |
| GET | `/wishes/:id` | Get a single wish |
| POST | `/wishes` | Create a new wish |
| PUT | `/wishes/:id` | Update a wish |
| DELETE | `/wishes/:id` | Delete a wish |

## 🌐 Deployment

### GitHub Pages

1. Update `homepage` in `package.json` with your GitHub username
2. Update `base` in `vite.config.ts` if needed
3. Run:
   ```bash
   npm run deploy
   ```

**Note**: For GitHub Pages deployment, the app uses static data since json-server requires a backend. For full functionality, run locally with `npm run dev`.

## 📝 License

MIT License

## 👨‍💻 Author

Built with ❤️ for bits orchestra technical assessment
