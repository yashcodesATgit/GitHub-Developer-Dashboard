# 🚀 GitHub Developer Dashboard   [https://githubdevdash.netlify.app/]

A modern and responsive GitHub analytics dashboard that provides real-time insights into any GitHub profile. Built with React, TanStack Query, Zustand, Tailwind CSS, and Material UI, this project showcases modern frontend development practices, state management, API integration, caching, and data visualization.

![GitHub Dashboard Preview](./public/preview.png)

## ✨ Features

### 👤 Profile Analytics
- GitHub user profile information
- Avatar, bio, location, company, blog
- Followers and following statistics
- Public repository count

### 📊 Developer Insights
- Custom Developer Score calculation
- Skill level categorization
- Account age tracking
- Performance metrics overview

### 📁 Repository Analytics
- Repository listing with details
- Star count and fork count
- Programming language information
- Last updated timestamps
- Top repositories highlight

### 📈 Language Statistics
- Language distribution analysis
- Interactive charts and progress bars
- Repository language breakdown

### ⚡ Performance Optimizations
- TanStack Query caching
- Background refetching
- Lazy loaded components
- Optimized re-renders
- Skeleton loading states

### 🎨 Modern UI/UX
- Dark mode dashboard
- Responsive design
- Smooth Framer Motion animations
- Glassmorphism-inspired cards
- Professional SaaS dashboard aesthetic

---

## 🛠️ Tech Stack

### Frontend
- React 18+
- Vite

### Styling
- Tailwind CSS
- Material UI
- Framer Motion

### State Management
- Zustand

### Data Fetching
- TanStack Query
- Axios

### Testing
- Vitest
- React Testing Library

### API
- GitHub REST API

---

## 📂 Project Structure

```bash
src/
│
├── api/
│   └── githubApi.js
│
├── components/
│   ├── SearchBar.jsx
│   ├── UserCard.jsx
│   ├── StatsCards.jsx
│   ├── RepoList.jsx
│   ├── RepoCard.jsx
│   ├── DeveloperScore.jsx
│   ├── LanguageChart.jsx
│   ├── ActivitySummary.jsx
│   ├── LoadingSkeleton.jsx
│   └── ErrorState.jsx
│
├── hooks/
│   ├── useGithubUser.js
│   └── useGithubRepos.js
│
├── store/
│   └── githubStore.js
│
├── utils/
│   ├── calculateScore.js
│   ├── languageStats.js
│   └── dateUtils.js
│
├── pages/
│   └── Home.jsx
│
├── layouts/
│   └── DashboardLayout.jsx
│
├── App.jsx
├── main.jsx
└── index.css
