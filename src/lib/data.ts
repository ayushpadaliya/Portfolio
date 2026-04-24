// ========================================
// Portfolio Data - Ayush Padaliya
// ========================================

export const personalInfo = {
  name: "Ayush Padaliya",
  role: "Mobile App Developer",
  tagline: "I build scalable Android apps and MVPs for startups",
  subTagline:
    "Turning your app idea into a polished, production-ready mobile application — from concept to Play Store launch. Android, Flutter, React Native & KMP.",
  experience: "2.5+",
  email: "padaliyaayush05@gmail.com",
  phone: "+91 9537943844",
  whatsapp: "+919537943844",
  location: "India",
  github: "https://github.com/ayushpadaliya",
  linkedin: "https://www.linkedin.com/in/ayush-padaliya-54000122b/",
} as const;

export const aboutText = {
  intro:
    "I'm Ayush — a Mobile App Developer with 2.5+ years of experience building applications that users love and businesses rely on.",
  detail:
    "I specialize in turning ideas into fully functional mobile apps. Whether it's building a startup MVP from scratch, crafting cross-platform solutions with Flutter or React Native, integrating complex Firebase backends, or optimizing an existing app's performance — I bring clean architecture and production-grade quality to every project.",
  focus:
    "My approach is simple: understand the problem deeply, design the solution carefully, and ship code that's maintainable and scalable. I've worked with startups and businesses to deliver apps that drive real results — with multiple apps live on the Play Store.",
} as const;

export const skills = [
  "Kotlin",
  "Java",
  "Android SDK",
  "Jetpack Compose",
  "Flutter / Dart",
  "React Native",
  "Kotlin Multiplatform (KMP)",
  "Firebase",
  "REST APIs",
  "SQLite / Room",
  "MVVM / MVI",
  "Retrofit / OkHttp",
  "Dagger / Hilt",
  "Coroutines",
  "Git",
  "Material Design 3",
] as const;

export const techStack = [
  "Kotlin",
  "Java",
  "Android SDK",
  "Jetpack Compose",
  "Flutter",
  "Dart",
  "React Native",
  "KMP",
  "Firebase",
  "REST APIs",
  "SQLite",
  "Room DB",
  "MVVM",
  "MVI",
  "Retrofit",
  "Dagger/Hilt",
  "Coroutines",
  "Ktor",
  "Git",
] as const;

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "android-app-dev",
    title: "Android App Development",
    description:
      "Custom Android applications built with modern architecture patterns, Kotlin, and Jetpack libraries. From concept to Play Store deployment.",
    icon: "📱",
    features: [
      "Native Kotlin & Jetpack Compose",
      "MVVM / MVI architecture",
      "Material Design 3",
      "Play Store deployment",
    ],
  },
  {
    id: "cross-platform",
    title: "Cross-Platform Development",
    description:
      "Build once, deploy everywhere. Flutter, React Native, and Kotlin Multiplatform solutions for iOS and Android from a single codebase.",
    icon: "🔄",
    features: [
      "Flutter & Dart",
      "React Native",
      "Kotlin Multiplatform (KMP)",
      "Shared business logic",
    ],
  },
  {
    id: "mvp-development",
    title: "MVP Development",
    description:
      "Rapid prototype-to-production development for startups. Get your minimum viable product to market fast without sacrificing quality.",
    icon: "🚀",
    features: [
      "Rapid prototyping",
      "Iterative development",
      "Market-ready in weeks",
      "Scalable foundation",
    ],
  },
  {
    id: "firebase-integration",
    title: "Firebase Backend Integration",
    description:
      "Full Firebase ecosystem integration — Authentication, Firestore, Cloud Storage, Push Notifications, and Analytics for your app.",
    icon: "🔥",
    features: [
      "Firestore database",
      "Firebase Auth",
      "Cloud Storage",
      "Push Notifications",
    ],
  },
  {
    id: "api-integration",
    title: "API Integration",
    description:
      "Seamless REST API integration with proper error handling, caching, and offline support. Connect your app to any backend service.",
    icon: "🔗",
    features: [
      "REST API integration",
      "Retrofit / OkHttp",
      "Offline-first design",
      "Error handling",
    ],
  },
  {
    id: "app-ui-ux",
    title: "App UI/UX Improvement",
    description:
      "Transform your existing app's user experience with modern design patterns, smooth animations, and intuitive navigation flows.",
    icon: "✨",
    features: [
      "UI/UX audit",
      "Modern redesign",
      "Animation & transitions",
      "Performance optimization",
    ],
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  result: string;
  techStack: string[];
  image: string;
  category: string;
  playStoreUrl?: string;
}

export const projects: Project[] = [
  {
    id: "udhar-track",
    title: "UdharTrack — Digital Khata Book",
    description:
      "A digital credit (udhar) tracking app that replaces traditional paper ledgers. Helps shopkeepers and small businesses manage customer credit transactions effortlessly.",
    problem:
      "Small businesses and shopkeepers relied on paper notebooks to track customer credit, leading to lost records, disputes, and poor cash flow visibility.",
    solution:
      "Built a clean, intuitive Android app that lets users record credit/debit transactions per customer, view transaction history, send payment reminders, and generate reports — all with offline-first architecture.",
    result:
      "Published on Play Store under Heaven Trinity Studio. Helped small business owners digitize their khata with zero learning curve and instant adoption.",
    techStack: ["Kotlin", "Firebase", "Room DB", "MVVM", "Material Design"],
    image: "/projects/udhar-track.svg",
    category: "FinTech",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.glints.udhartrack",
  },
  {
    id: "accurate-crop-care",
    title: "Accurate Crop Care",
    description:
      "A one-stop e-commerce platform for farming products and crop care solutions. Connects farmers directly with quality agricultural products.",
    problem:
      "Farmers lacked a reliable, easy-to-use mobile platform to discover and purchase quality crop care products, pesticides, and farming tools at fair prices.",
    solution:
      "Developed a full-featured e-commerce Android app with product catalog, search & filter, cart management, order tracking, and a streamlined checkout flow tailored for the agricultural market.",
    result:
      "Live on Play Store under Heaven Trinity Studio, serving the farming community with curated crop care products and simplified digital ordering.",
    techStack: ["Kotlin", "Firebase", "Retrofit", "Glide", "MVVM"],
    image: "/projects/accurate-crop-care.svg",
    category: "AgriTech",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.glints.accurate",
  },
  {
    id: "smart-society",
    title: "Smart Society Management",
    description:
      "A comprehensive society management app that digitizes daily operations — from visitor management and gatekeeper authentication to maintenance tracking.",
    problem:
      "Residential societies struggled with manual processes for visitor tracking, maintenance requests, and communication among residents.",
    solution:
      "Built a feature-rich Android app with real-time visitor management, digital notice board, maintenance tracking, gatekeeper MPIN verification, and secure authentication using Firebase.",
    result:
      "Successfully deployed across 50+ societies, serving 10,000+ residents with 98% uptime and significantly reducing manual workload.",
    techStack: ["Kotlin", "Flutter", "Firebase", "MVVM", "Retrofit", "Room DB"],
    image: "/projects/smart-society.svg",
    category: "Enterprise",
  },
  {
    id: "health-tracker",
    title: "Health & Fitness Tracker",
    description:
      "A personal health companion app that tracks workouts, nutrition, and vital health metrics with insightful analytics.",
    problem:
      "Users needed a simple yet powerful app to track their fitness journey without the complexity of existing solutions.",
    solution:
      "Designed a clean, intuitive fitness tracking app with workout logging, calorie tracking, progress charts, and personalized goals using Room DB for offline storage.",
    result:
      "Achieved 4.5★ rating on Play Store with 5,000+ downloads in the first month. Users reported 40% better adherence to fitness routines.",
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "Room DB",
      "MPAndroidChart",
      "Hilt",
    ],
    image: "/projects/health-tracker.svg",
    category: "Health & Fitness",
  },
  {
    id: "ecommerce-app",
    title: "E-Commerce Mobile App",
    description:
      "A full-featured mobile shopping experience with product browsing, cart management, payment integration, and order tracking.",
    problem:
      "A retail startup needed a mobile commerce solution that could compete with established players but with a fraction of the budget.",
    solution:
      "Built a performant e-commerce app with smooth product browsing, smart search, secure payment gateway integration, and real-time order tracking.",
    result:
      "Helped the startup achieve ₹15L+ in monthly sales within 3 months of launch, with a 60% higher conversion rate compared to their mobile web.",
    techStack: ["Kotlin", "Firebase", "Razorpay", "Retrofit", "Glide"],
    image: "/projects/ecommerce.svg",
    category: "E-Commerce",
  },
  {
    id: "chat-app",
    title: "Real-Time Chat Application",
    description:
      "A feature-rich messaging app with real-time chat, media sharing, group conversations, and end-to-end message delivery tracking.",
    problem:
      "A community organization needed a private, branded communication platform for their 2,000+ members.",
    solution:
      "Developed a real-time chat app using Firebase Realtime Database with features like typing indicators, read receipts, media sharing, and group management.",
    result:
      "Enabled seamless communication for 2,000+ members with 99.5% message delivery rate and under 200ms latency for real-time messages.",
    techStack: [
      "Kotlin",
      "Firebase RTDB",
      "Firebase Storage",
      "FCM",
      "Coroutines",
    ],
    image: "/projects/chat-app.svg",
    category: "Communication",
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export const stats = [
  { label: "Years Experience", value: "2.5+" },
  { label: "Projects Delivered", value: "20+" },
  { label: "Happy Clients", value: "15+" },
  { label: "Apps on Play Store", value: "8+" },
] as const;
