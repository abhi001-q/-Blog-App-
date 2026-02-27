# Blog App 📝

A modern, responsive blog application built with React and Tailwind CSS.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite)

## Features

- Browse and read blog posts
- Featured/intro post highlight on the homepage
- Search posts by keyword
- Filter posts by category (Technology, Programming, UI/UX, Travel)
- Fully responsive design (mobile, tablet, desktop)
- Clean and modern UI with Tailwind CSS

## Tech Stack

| Technology   | Version | Purpose                 |
| ------------ | ------- | ----------------------- |
| React        | 19      | UI library              |
| Tailwind CSS | 4       | Utility-first styling   |
| Vite         | 7       | Build tool & dev server |
| React Router | 7       | Client-side routing     |
| Axios        | 1.x     | HTTP requests           |
| React Icons  | 5       | Icon components         |

## Project Structure

```
src/
├── App.jsx                  # App entry with routes
├── main.jsx                 # React root render
├── index.css                # Global styles (Tailwind import)
├── assets/                  # Images (logo, banner)
├── Components/
│   ├── Header.jsx           # Navigation bar
│   ├── Search.jsx           # Search bar + category tags
│   ├── IntroPost.jsx        # Featured post section
│   ├── Blogs.jsx            # Blog post grid
│   ├── Footer.jsx           # Site footer
│   └── Pages/
│       ├── Home.jsx         # Home page layout
│       └── BlogDetail.jsx   # Single post view
└── Services/
    └── GlobalApi.jsx        # API service layer
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd blog-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at **http://localhost:5173**

### Available Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start dev server with hot reload |
| `npm run build`   | Build for production             |
| `npm run preview` | Preview production build locally |
| `npm run lint`    | Run ESLint checks                |

## Screenshots

> Add screenshots of your app here.

## License

This project is for personal/educational use.
