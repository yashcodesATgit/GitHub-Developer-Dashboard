# GitHub Developer Dashboard

## Project Overview

GitHub Developer Dashboard is a modern React application that analyzes GitHub profiles and visualizes developer statistics using the GitHub REST API.

The project was built to learn and practice:

* React
* TanStack Query
* Zustand
* API Integration
* Data Visualization
* Component Architecture
* Dashboard UI Design
* Tailwind CSS

---

# Tech Stack

Frontend:

* React
* Vite

State Management:

* Zustand

Server State:

* TanStack Query

Styling:

* Tailwind CSS

Charts:

* Recharts

API:

* GitHub REST API

Icons:

* Lucide React

---

# Project Architecture

src/

api/

* github.js

hooks/

* useGithubUser.js
* useGithubRepos.js

components/

* UserCard.jsx
* DeveloperScore.jsx
* StatsCards.jsx
* LanguageChart.jsx
* RepoList.jsx
* SearchHistory.jsx

store/

* searchStore.js

pages/

* Home.jsx

---

# Data Flow

User enters GitHub username

↓

Search button clicked

↓

TanStack Query fetches user data

↓

TanStack Query fetches repository data

↓

Data passed to components

↓

Dashboard renders analytics

---

# Features Implemented

## Profile Search

Search any GitHub username.

Examples:

* vercel
* torvalds
* gaearon
* shadcn

---

## User Profile Card

Displays:

* Avatar
* Name
* Username
* Bio
* Followers
* Following
* Repository Count
* Join Date

---

## Developer Score

Custom score calculated using:

* Repository Count
* Total Stars

Formula:

score = repositories + stars

Maximum score capped at 100.

Purpose:

Demonstrates custom data processing and visualization.

---

## Statistics Cards

Displays:

* Total Stars
* Total Forks
* Repository Count
* Top Repository
* Top Language

---

## Language Analytics

Built using Recharts.

Shows:

* Donut Chart
* Progress Bars
* Language Percentages

Logic:

1. Count languages from repositories
2. Group remaining languages into "Other"
3. Calculate percentages
4. Render chart

---

## Repository Section

Displays:

* Repository Name
* Description
* Stars
* Forks
* Language
* Updated Date

Supports:

* Top 5 repositories
* View All repositories toggle

Repositories are sorted by star count.

---

## Zustand Implementation

Store:

searchStore.js

Purpose:

Persist search history.

Features:

* Add searched usernames
* Persist data in localStorage
* Access history globally

Learning Goal:

Understand client-side global state management.

---

## TanStack Query Implementation

Used for:

* GitHub User API
* GitHub Repositories API

Benefits:

* Automatic caching
* Loading states
* Error states
* Refetching
* Cleaner data fetching

Hooks:

useGithubUser()

useGithubRepos()

---

# Key Concepts Learned

React:

* Props
* Components
* State
* Conditional Rendering

TanStack Query:

* QueryClient
* QueryClientProvider
* useQuery
* queryKey
* queryFn

Zustand:

* create()
* persist()
* global state

Tailwind:

* Layout
* Flexbox
* Grid
* Responsive Design

Charts:

* PieChart
* Pie
* Cell
* Tooltip
* ResponsiveContainer

---

# Future Improvements

Phase 2

* GitHub Contribution Heatmap
* Recent Activity Feed
* Repository Filtering
* Sorting Options
* Dark / Light Theme
* Export Analytics
* Compare Two Developers
* GitHub Organization Analytics

---

# Portfolio Value

This project demonstrates:

* API Consumption
* State Management
* Server State Management
* Data Visualization
* Dashboard Design
* Component Architecture
* Modern React Practices

Difficulty Level:
Intermediate

Estimated Build Time:
8-12 Hours

Primary Learning Focus:
TanStack Query + Zustand
