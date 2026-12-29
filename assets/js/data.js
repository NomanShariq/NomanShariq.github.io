/* =============================================================
   Portfolio content data
   -------------------------------------------------------------
   Edit this file to add, remove or change projects, skills,
   repositories and social links. All facts below come from the
   public GitHub profile: github.com/NomanShariq
   ============================================================= */

const PROFILE = {
  name: "Syed Noman Shariq",
  title: "Flutter App Developer | Frontend Developer",
  location: "Pakistan",
  avatar: "assets/img/avatar.jpg",
  githubUser: "NomanShariq",
  github: "https://github.com/NomanShariq",
  social: {
    github: "https://github.com/NomanShariq",
    linkedin: "https://linkedin.com/in/noman-shariq-15b490220",
    instagram: "https://instagram.com/nomanshariq._",
    facebook: "https://fb.com/syednoman.shariq"
  },
  stats: [
    { value: "29", label: "Public repositories" },
    { value: "48", label: "Stars earned" },
    { value: "39", label: "Contributions this year" },
    { value: "2021", label: "On GitHub since" }
  ]
};

/* Featured projects.
   - image: local screenshot (assets/img/...)
   - tech: technology tags shown on the card
   - demo: set a URL only when a working live demo exists.
           Leave it out and the Live Demo button is hidden. */
const PROJECTS = [
  {
    title: "YouTube Replica",
    repo: "Youtube-Replica",
    category: "react-native",
    image: "assets/img/og-youtube.png",
    fit: "contain",
    alt: "YouTube Replica repository card on GitHub",
    description:
      "A YouTube-style video app built with React Native and Expo. It runs from one codebase on Android, iOS and web, with a home feed, shorts shelf and community posts.",
    tech: ["React Native", "Expo", "TypeScript"],
    source: "https://github.com/NomanShariq/Youtube-Replica"
  },
  {
    title: "MONARQ",
    repo: "Clothes_app",
    category: "flutter",
    image: "assets/img/clothes-1.jpg",
    alt: "MONARQ fashion app checkout screen on Android",
    description:
      "A premium fashion e-commerce app made with Flutter, backed by a Django REST API. It includes product search, a wishlist, cart, promo codes and an order flow.",
    tech: ["Flutter", "Dart", "Django REST"],
    source: "https://github.com/NomanShariq/Clothes_app"
  },
  {
    title: "REALTAX",
    repo: "CarRentalApp",
    category: "flutter",
    image: "assets/img/car-1.jpg",
    alt: "REALTAX car rental app home screen on Android",
    description:
      "A car rental mobile app built with Flutter and Firebase. Users browse cars by category, search listings, book a car and get pickup-time reminders.",
    tech: ["Flutter", "Dart", "Firebase"],
    source: "https://github.com/NomanShariq/CarRentalApp"
  },
  {
    title: "StudyBuddy",
    repo: "Study-portal",
    category: "python",
    image: "assets/img/study-portal-1.jpg",
    fit: "contain",
    alt: "StudyBuddy study room dashboard in a web browser",
    description:
      "A study platform built with Python where people create and join study rooms, send messages in real time and manage their own profile.",
    tech: ["Python", "Django", "HTML", "CSS"],
    source: "https://github.com/NomanShariq/Study-portal"
  },
  {
    title: "Weather Web App",
    repo: "Weather-Web-App",
    category: "python",
    image: "assets/img/weather-1.jpg",
    fit: "contain",
    alt: "Weather web app showing the forecast for a country",
    description:
      "A beginner-friendly weather app made with Python. Search any country to see temperature, humidity and wind speed in a simple interface.",
    tech: ["Python", "HTML", "CSS"],
    source: "https://github.com/NomanShariq/Weather-Web-App"
  },
  {
    title: "Food Delivery App",
    repo: "Food_DeliveryApp",
    category: "flutter",
    image: "assets/img/food-delivery-1.jpg",
    alt: "Food delivery app home screen with recommended dishes",
    description:
      "A Flutter food delivery app with a location header, featured dish carousel and a recommended list of meals with ratings and delivery time.",
    tech: ["Flutter", "Dart"],
    source: "https://github.com/NomanShariq/Food_DeliveryApp"
  }
];

const PROJECT_FILTERS = [
  { id: "all", label: "All work" },
  { id: "flutter", label: "Flutter" },
  { id: "react-native", label: "React Native" },
  { id: "python", label: "Python & Web" }
];

/* Repositories shown in the GitHub section (real repository data). */
const REPOS = [
  {
    name: "Youtube-Replica",
    description:
      "YouTube replica built with React Native (Expo) for web and mobile. Browse, search and watch videos.",
    language: "TypeScript",
    color: "#3178c6",
    stars: 1,
    updated: "Nov 2026"
  },
  {
    name: "Clothes_app",
    description: "Luxury fashion e-commerce app built with Flutter and a Django REST API.",
    language: "Dart",
    color: "#00b4ab",
    stars: 4,
    updated: "Aug 2026"
  },
  {
    name: "CarRentalApp",
    description:
      "A modern car rental app UI offering dynamic browsing of featured vehicles with an editable user profile.",
    language: "HTML",
    color: "#e34c26",
    stars: 1,
    updated: "Aug 2026"
  },
  {
    name: "Study-portal",
    description:
      "StudyBuddy: a Python-based platform with study rooms, real-time messaging and user profiles.",
    language: "HTML",
    color: "#e34c26",
    stars: 2,
    updated: "Jan 2024"
  },
  {
    name: "Food_DeliveryApp",
    description: "A Flutter food delivery app with a home feed, featured dishes and recommendations.",
    language: "Dart",
    color: "#00b4ab",
    stars: 3,
    updated: "Oct 2024"
  },
  {
    name: "Weather-Web-App",
    description:
      "Instant weather updates by country in a beginner-friendly Python weather web app.",
    language: "Python",
    color: "#3776ab",
    stars: 1,
    updated: "Dec 2023"
  }
];

/* Language mix of the public repositories (non-fork). */
const LANGUAGES = [
  { name: "Dart", count: 10, percent: 38, color: "#00b4ab" },
  { name: "HTML", count: 6, percent: 23, color: "#e34c26" },
  { name: "Python", count: 3, percent: 12, color: "#3776ab" },
  { name: "C++", count: 3, percent: 12, color: "#00599c" },
  { name: "JavaScript", count: 2, percent: 8, color: "#f1e05a" },
  { name: "TypeScript", count: 1, percent: 4, color: "#3178c6" },
  { name: "Java", count: 1, percent: 3, color: "#b07219" }
];

/* The current project section. */
const CURRENT_PROJECT = {
  name: "YouTube Replica Web-App",
  status: "In development",
  summary:
    "I am building a YouTube replica that runs as a web app and a mobile app from the same React Native codebase. I am also spending most of my coding time in React Native right now.",
  features: [
    "Home feed with muted auto-play videos",
    "Category chips and a shorts shelf",
    "Community post with like, share and comments",
    "Header search and notification badge",
    "Bottom navigation for Home, Shorts, Create and You"
  ],
  stack: ["React Native", "Expo", "TypeScript", "Expo Router"],
  source: "https://github.com/NomanShariq/Youtube-Replica"
};

const SOCIALS = [
  {
    name: "GitHub",
    handle: "@NomanShariq",
    url: "https://github.com/NomanShariq",
    icon: "github"
  },
  {
    name: "LinkedIn",
    handle: "noman-shariq",
    url: "https://linkedin.com/in/noman-shariq-15b490220",
    icon: "linkedin"
  },
  {
    name: "Instagram",
    handle: "@nomanshariq._",
    url: "https://instagram.com/nomanshariq._",
    icon: "instagram"
  },
  {
    name: "Facebook",
    handle: "syednoman.shariq",
    url: "https://fb.com/syednoman.shariq",
    icon: "facebook"
  }
];
