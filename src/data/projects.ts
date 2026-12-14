import type { Project } from "../types";

export const projectsData: Project[] = [
  // ============ POWER BI DASHBOARD ANALYSIS ============
  {
    id: "p1",
    title: "TrackBoard Spotify Music Analytics",
    category: "Power BI Dashboard",
    summary: "A 26-page analytics report and companion site exploring listening trends through Power BI.",
    description:
      "A full analytics study built from real CSV-derived listening statistics, featuring a Power BI dashboard with custom DAX measures, hand-tuned charts, and a five-page Django project site under the TrackBoard identity.",
    stack: ["Power BI", "DAX", "Python", "Django"],
    year: "2026",
    featured: true,
    links: {
      live: "/project/p1",
    },
    media: [
      {
        id: "p1-photo",
        type: "image",
        label: "Project screenshot",
        src: "/projects/sample-image.svg",
        alt: "TrackBoard screenshot",
      },
      {
        id: "p1-video",
        type: "video",
        label: "Project preview video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        id: "p1-file",
        type: "file",
        label: "Download PBIX file",
        src: "/projects/Spotify_Project.pbix",
      },
    ],
    accent: "from-emerald-400/40 to-amber-500/30",
    logo: "/logos/spotify.svg",
  },
  {
    id: "p2",
    title: "Zomato Restaurant Analysis",
    category: "Power BI Dashboard",
    summary: "An end-to-end restaurant analytics project uncovering customer preferences, sales patterns, and operational insights using Zomato data.",
    description:
      "A comprehensive analysis of real-world Zomato restaurant records featuring interactive dashboards, custom KPIs, and visual storytelling to identify top cuisines, pricing trends, ratings distribution, and location-based performance, enabling data-driven decisions for restaurant growth.",
    stack: ["Power BI", "DAX", "Python", "SQL"],
    year: "2026",
    featured: true,
    links: {
      live: "/project/p2",
    },
    media: [
      {
        id: "p2-photo",
        type: "image",
        label: "Project screenshot",
        src: "/projects/sample-image.svg",
        alt: "Zomato Restaurant Analysis screenshot",
      },
      {
        id: "p2-video",
        type: "video",
        label: "Project preview video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        id: "p2-file",
        type: "file",
        label: "Download PBIX file",
        src: "/projects/zomato_dasborad.pbix",
      },
    ],
    accent: "from-amber-500/40 to-obsidian-700/20",
    logo: "/logos/zomato.png",
  },
  {
    id: "p3",
    title: "Shopify E-commerce Sales Analysis",
    category: "Power BI Dashboard",
    summary: "An interactive Shopify e-commerce sales analytics dashboard providing actionable insights into e-commerce performance and customer behavior.",
    description:
      "A comprehensive analysis of transactional Shopify e-commerce data featuring custom KPIs, dynamic visualizations, and drill-down reports to uncover sales trends, product performance, customer segments, and regional revenue patterns, enabling data-driven business decisions.",
    stack: ["Power BI", "DAX", "Python", "SQL"],
    year: "2026",
    links: {
      live: "/project/p3",
    },
    media: [
      {
        id: "p3-photo",
        type: "image",
        label: "Project screenshot",
        src: "/projects/sample-image.svg",
        alt: "Shopify E-commerce Sales Analysis screenshot",
      },
      {
        id: "p3-video",
        type: "video",
        label: "Project preview video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        id: "p3-file",
        type: "file",
        label: "Download PBIX file",
        src: "/projects/Shopify_project.pbix",
      },
    ],
    accent: "from-obsidian-700/40 to-emerald-400/20",
    logo: "/logos/shopify.svg",
  },
  {
    id: "p4",
    title: "PhonePe Payment Insights Analytics",
    category: "Power BI Dashboard",
    summary: "An interactive PhonePe payment insights analytics dashboard delivering insights into payment performance and user behavior.",
    description:
      "A comprehensive analysis of PhonePe payment data featuring custom KPIs, dynamic visualizations, and drill-down reports to uncover trends in transaction volumes, user engagement, payment methods, and regional payment patterns, enabling data-driven optimization of payment processes and user experience.",
    stack: ["Power BI", "DAX", "Python", "SQL"],
    year: "2026",
    links: {
      live: "/project/p4",
    },
    media: [
      {
        id: "p4-photo",
        type: "image",
        label: "Project screenshot",
        src: "/projects/sample-image.svg",
        alt: "PhonePe payment insights Analytics screenshot",
      },
      {
        id: "p4-video",
        type: "video",
        label: "Project preview video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        id: "p4-file",
        type: "file",
        label: "Download PBIX file",
        src: "/projects/phonepe-data-analysis-powerbi.pbix",
      },
    ],
    accent: "from-amber-400/30 to-emerald-400/30",
    logo: "/logos/PhonePe.svg",
  },
  {
    id: "p5",
    title: "Walmart Superstore Sales Analysis & Dashboard",
    category: "Power BI Dashboard",
    summary: "An interactive sales analytics dashboard providing actionable insights into Walmart superstore performance and customer behavior.",
    description:
      "A comprehensive analysis of Walmart superstore transactional data featuring custom KPIs, dynamic visualizations, and drill-down reports to uncover sales trends, product performance, customer segments, and regional revenue patterns, enabling data-driven business decisions.",
    stack: ["Power BI", "DAX", "Python", "SQL"],
    year: "2026",
    links: {
      live: "/project/p5",
    },
    media: [
      {
        id: "p5-photo",
        type: "image",
        label: "Project screenshot",
        src: "/projects/sample-image.svg",
        alt: "Walmart Superstore Sales Analysis screenshot",
      },
      {
        id: "p5-video",
        type: "video",
        label: "Project preview video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        id: "p5-file",
        type: "file",
        label: "Download PBIX file",
        src: "/projects/WALMART%20SALES%20US%20DATASET.pbix",
      },
    ],
    accent: "from-amber-500/20 to-obsidian-700/30",
    logo: "/logos/walmart.png",
  },
  {
    id: "p6",
    title: "AirBnb Analytics & Dashboard",
    category: "Power BI Dashboard",
    summary: "An interactive Airbnb analytics dashboard uncovering booking trends, pricing patterns, and host performance insights.",
    description:
      "A comprehensive analysis of Airbnb listing and reservation data featuring custom KPIs, dynamic visualizations, and drill-down reports to identify occupancy trends, seasonal demand, neighborhood performance, and guest preferences, enabling data-driven decisions for hosts and property managers.",
    stack: ["Power BI", "DAX", "Python", "SQL"],
    year: "2026",
    links: {
      live: "/project/p6",
    },
    media: [
      {
        id: "p6-photo",
        type: "image",
        label: "Project screenshot",
        src: "/projects/sample-image.svg",
        alt: "Airbnb Analytics screenshot",
      },
      {
        id: "p6-video",
        type: "video",
        label: "Project preview video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        id: "p6-file",
        type: "file",
        label: "Download PBIX file",
        src: "/projects/Airbnb%20Performance%20Dashboard.pbix",
      },
    ],
    accent: "from-obsidian-600/40 to-amber-400/20",
    logo: "/logos/airbnb.svg",
  },
  {
    id: "p7",
    title: "Healthcare Operations Analysis & Dashboard",
    category: "Power BI Dashboard",
    summary: "An interactive healthcare analytics dashboard revealing patient trends and hospital performance metrics.",
    description:
      "A comprehensive analysis of healthcare operations using anonymized patient and facility data, featuring custom KPIs, dynamic visualizations, and drill-down reports to identify admission patterns, treatment outcomes, resource utilization, and departmental efficiency, enabling data-driven improvements in patient care and operational planning.",
    stack: ["Power BI", "DAX", "Python", "SQL"],
    year: "2026",
    links: {
      live: "/project/p7",
    },
    media: [
      {
        id: "p7-photo",
        type: "image",
        label: "Project screenshot",
        src: "/projects/sample-image.svg",
        alt: "Healthcare Operations Analysis screenshot",
      },
      {
        id: "p7-video",
        type: "video",
        label: "Project preview video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      },
      {
        id: "p7-file",
        type: "file",
        label: "Download PBIX file",
        src: "/projects/Healthcare%20Power%20BI.pbix",
      },
    ],
    accent: "from-amber-500/20 to-obsidian-700/30",
    logo: "/logos/healthcare.svg",
  },

  // ============ FULL STACK PROJECTS ============
  {
    id: "p8",
    title: "Quiz App",
    category: "Full Stack",
    summary: "A full-stack quiz application with real-time scoring, category-based questions, and responsive UI.",
    description:
      "A modern quiz platform built with React and Node.js featuring timed questions, multiple categories, instant score calculation, and a clean responsive interface. Includes user authentication, question randomization, and detailed result analytics.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    year: "2026",
    featured: true,
    links: {
      repo: "https://github.com/Manish-51/Quiz-App",
    },
    media: [
      {
        id: "p8-photo",
        type: "image",
        label: "Quiz App screenshot",
        src: "/projects/sample-image.svg",
        alt: "Quiz App screenshot",
      },
    ],
    accent: "from-blue-500/30 to-indigo-500/30",
    logo: "/logos/expense.png",
  },
  {
    id: "p9",
    title: "Expense Tracker",
    category: "Full Stack",
    summary: "A personal finance tracker with income/expense management, category breakdowns, and data visualization.",
    description:
      "A full-stack expense tracking application with transaction CRUD, category-wise spending analysis, monthly budget summaries, and interactive charts. Built with a modern tech stack featuring JWT authentication and responsive design.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Chart.js", "Tailwind CSS"],
    year: "2026",
    featured: true,
    links: {
      repo: "https://github.com/Manish-51/Expense-Tracker",
    },
    media: [
      {
        id: "p9-photo",
        type: "image",
        label: "Expense Tracker screenshot",
        src: "/projects/sample-image.svg",
        alt: "Expense Tracker screenshot",
      },
    ],
    accent: "from-emerald-500/30 to-teal-500/30",
    logo: "/logos/quiz.png",
  },

  // ============ MACHINE LEARNING / AI PROJECTS ============
  {
    id: "p10",
    title: "Student Academic Performance Prediction",
    category: "Machine Learning",
    summary: "An ML model predicting student academic performance using regression and classification algorithms.",
    description:
      "End-to-end machine learning pipeline for predicting student grades based on demographic, social, and academic features. Includes data preprocessing, feature engineering, model training (Linear Regression, Random Forest, XGBoost), hyperparameter tuning, and model evaluation with cross-validation. Achieved 92%+ accuracy on test data.",
    stack: ["Python", "scikit-learn", "XGBoost", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"],
    year: "2026",
    featured: true,
    links: {
      repo: "https://github.com/Manish-51/Student-Academic-Performance-Prediction",
    },
    media: [
      {
        id: "p10-photo",
        type: "image",
        label: "ML Project screenshot",
        src: "/projects/sample-image.svg",
        alt: "Student Academic Performance Prediction screenshot",
      },
    ],
    accent: "from-violet-500/30 to-purple-500/30",
    logo: "/logos/ml.png",
  },
];
