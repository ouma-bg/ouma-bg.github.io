// Project descriptions aligned with inspected repository sources.
const portfolioProjects = [
  {
    "id": "trustguard",
    "name": "TrustGuard",
    "category": "IA & Data",
    "description": "Détecter la fraude financière en croisant transactions, chèques et identité. La plateforme vérifie aussi les signatures et déclenche des alertes. Ses modules IA sont reliés par une API FastAPI.",
    "image": "assets/project-covers/trustguard.png",
    "technologies": [
      "XGBoost",
      "PyTorch",
      "FaceNet",
      "OCR/ELA",
      "FastAPI",
      "React Native",
      "Docker",
      "CI/CD"
    ],
    "github": "https://github.com/wijdanelamsaadi-commits/FraudShield",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/eNy6EKmF"
  },
  {
    "id": "aurelia",
    "name": "Aurélia",
    "category": "Web",
    "description": "Une vitrine de joaillerie avec collections, fiches produits, filtres et panier côté client. Le dépôt contient une interface Next.js et TypeScript ; aucun backend Spring Boot n’y est inclus.",
    "image": "assets/project-covers/aurelia.png",
    "technologies": [
      "Next.js 14",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Framer Motion"
    ],
    "github": "https://github.com/ouma-bg/aurelia-jewelry",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/e-zD4RaH"
  },
  {
    "id": "chatbot",
    "name": "Chatbot IA ENSA",
    "category": "IA & Data",
    "description": "Un assistant dédié aux étudiants de l’ENSA El Jadida. Il répond à partir de documents officiels, grâce à une recherche RAG et un modèle de langage local, dans une interface Streamlit.",
    "image": "assets/project-covers/ensaj-ai-assistant-pro.png",
    "technologies": [
      "Python",
      "Streamlit",
      "RAG",
      "LLM",
      "Agentic AI"
    ],
    "github": "https://github.com/ouma-bg/ensaj-chatbot-streamlit",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/eejJvd4Y",
    "sourceVisibility": "private"
  },
  {
    "id": "attendance",
    "name": "AttendanceApp",
    "category": "IA & Data",
    "description": "Simplifier le pointage et le suivi des présences. L’application combine reconnaissance faciale et vérification GPS. Firebase et TensorFlow Lite complètent les technologies de ce projet biométrique.",
    "image": "assets/project-covers/smart-attendance.png",
    "technologies": [
      "FaceNet",
      "GPS",
      "Firebase",
      "TensorFlow Lite"
    ],
    "github": "https://github.com/ouma-bg/AttendanceApp",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/eD5X9YAc",
    "sourceVisibility": "private"
  },
  {
    "id": "cineai",
    "name": "CineAI",
    "category": "IA & Data",
    "description": "Une application Android pour explorer des films, filtrer par genre et retrouver sa liste de visionnage. Un assistant propose des suggestions. Développée en Java et XML, elle utilise des données locales et RecyclerView.",
    "image": "assets/project-covers/cineai.png",
    "technologies": [
      "Java",
      "Android",
      "XML",
      "Material Components",
      "AndroidX RecyclerView"
    ],
    "github": "https://github.com/wijdanelamsaadi-commits/MovieApp_CineAI",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/exM6SzMS",
    "technologyVerification": "Java, XML et dépendances AndroidX/Material confirmés dans le README fourni par Oumaima. Données locales ; aucun LLM connecté confirmé.",
    "categories": [
      "Mobile",
      "IA & Data"
    ]
  },
  {
    "id": "pneumonia",
    "name": "Détection de pneumonie",
    "category": "IA & Data",
    "description": "Analyser une radiographie thoracique pour distinguer les classes NORMAL et PNEUMONIA. Le projet utilise le transfert d’apprentissage avec TensorFlow/Keras, une API FastAPI et une interface Streamlit.",
    "image": "assets/project-covers/detection-pneumonie-ia.png",
    "technologies": [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "Transfer Learning",
      "FastAPI"
    ],
    "github": "https://github.com/ouma-bg/pneumonia-detection-fastapi",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/eR6MHS2N",
    "sourceVisibility": "private"
  },
  {
    "id": "quiz",
    "name": "QuizApp",
    "category": "Mobile",
    "description": "Application Android de quiz avec tableaux de bord, profils et vidéos pédagogiques. Le code disponible utilise Java, des vues XML, Firebase et Media3.",
    "image": "assets/project-covers/driveiq.png",
    "technologies": [
      "Java",
      "Android",
      "XML",
      "Firebase",
      "Media3"
    ],
    "github": "https://github.com/ouma-bg/QuizApp_isic2_oumaima2-",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/epTyMZQM",
    "sourceVisibility": "private"
  },
  {
    "id": "vaccination",
    "name": "Vaccination Reminder",
    "category": "Mobile",
    "description": "Application Flutter avec profils enfants, calendrier vaccinal, notifications locales et suivi de croissance. Cette version utilise Provider et SQLite ; son code source est privé.",
    "image": "assets/project-covers/vaccination-reminder.png",
    "technologies": [
      "Flutter",
      "Dart",
      "Provider",
      "SQLite"
    ],
    "github": "https://github.com/ouma-bg/vaccination_reminder_app_version_modifi-",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/eYgVCSUe",
    "sourceVisibility": "private"
  },
  {
    "id": "waqt",
    "name": "Waqt Al Khayr",
    "category": "Mobile",
    "description": "Une application mobile de coordination avec géolocalisation et échanges en temps réel. L’interface utilise React Native et Expo, pour réunir ces fonctionnalités dans une expérience mobile.",
    "image": "assets/project-covers/waqt-al-khayr.png",
    "technologies": [
      "React Native",
      "Expo",
      "Géolocalisation"
    ],
    "github": "https://github.com/ouma-bg/waqt-al-khayr-backend",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/echRi25t",
    "sourceVisibility": "private"
  },
  {
    "id": "events",
    "name": "Plateforme de gestion d’événements ENSA",
    "category": "Web",
    "description": "Centraliser les événements de l’ENSA : consultation, inscriptions et gestion des participants. Un scanner QR valide les entrées. La plateforme associe PHP, MySQL et une interface Bootstrap.",
    "image": "assets/project-covers/ensaj-event.png",
    "technologies": [
      "PHP",
      "MySQL",
      "Bootstrap"
    ],
    "github": "https://github.com/ikram244/app_ensaj_events",
    "source": "https://ouma-bg.github.io/",
    "linkedinPostUrl": "https://lnkd.in/p/eugPctaq"
  },
  {
    "id": "talents-associate",
    "name": "Talents Associate",
    "category": "Web",
    "categories": [
      "Web",
      "IA & Data"
    ],
    "description": "Centraliser les candidatures et extraire les informations des CV avec un LLM. Le matching sémantique et le suivi des entretiens assistent les recruteurs. La plateforme associe FastAPI, React et PostgreSQL.",
    "image": "assets/project-covers/talents-associate.png",
    "technologies": [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    "github": "https://github.com/ouma-bg/talents-associate-ai-recruitment",
    "source": "https://github.com/ouma-bg/talents-associate-ai-recruitment",
    "linkedinPostUrl": "https://lnkd.in/p/eXwDq4Qw"
  }
];
