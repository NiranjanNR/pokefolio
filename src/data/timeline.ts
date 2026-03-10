export interface PhotoSlide {
  label: string;
  src?: string;
  gradient?: string;
}

export interface Checkpoint {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  worldX: number;
  type: "education" | "project" | "job" | "personal" | "achievement";
  icon: string;
  image?: string;
  photoCount?: number;           // drop 1.jpg, 2.jpg … N.jpg in public/images/{id}/
  photoPlaceholder?: string;     // custom text shown when no photos exist yet
  photos?: PhotoSlide[];         // fallback manual slides (used if photoCount not set)
  links?: { label: string; url: string }[];
  achievements?: string[];
}

export const SCENE_WIDTH = 6100;
export const CHARACTER_SCREEN_X = 220;

export const checkpoints: Checkpoint[] = [
  {
    id: "born",
    year: "27 Sept 2002",
    title: "Level 1 Unlocked",
    subtitle: "Born in India",
    description: "The adventure begins. Born on 27th September 2002 — I entered the game. A blank slate, full of potential, ready to explore the world.",
    tags: ["India", "Origin", "Day 1"],
    worldX: 620,
    type: "personal",
    icon: "👶",
    photoCount: 10,
  },
  {
    id: "gems",
    year: "~2007 – 2012",
    title: "Dubai",
    subtitle: "Where the Journey Began",
    description: "Spent my foundational years at GEMS Education in Dubai, completing grades 1–4. Early years full of curiosity, building the mindset that would drive everything after.",
    tags: ["Dubai", "Early Life", "GEMS Education", "Foundation"],
    worldX: 800,
    type: "education",
    icon: "🏫",
    photoCount: 7,
  },
  {
    id: "highschool",
    year: "~2012 – 2020",
    title: "Back to India",
    subtitle: "High School & First Code",
    description: "Returned to India for high school. Discovered the power of programming through C++(first time the computer responded to the code i wrote), building desktop applications and falling deep into the rabbit hole of software engineering. THE MAIN THING IT DID WAS, MAKE ME VERY INTO TINKERING!",
    tags: ["C++", "Self-Learning", "India", "First Apps"],
    worldX: 1500,
    type: "personal",
    icon: "✈️",
    photoCount: 4,
  },
  {
    id: "college",
    year: "2020 – 2024",
    title: "Amrita Vishwa Vidyapeetham",
    subtitle: "B.Tech CSE · CGPA 9.26",
    description: "Where Everything Began. Joined Amrita Vishwa Vidyapeetham, Amritapuri, Kerala. Four incredible years of deep learning (literally), research, and friendships that will last a lifetime.",
    tags: ["B.Tech CSE", "CGPA 9.26", "Kerala", "Amritapuri"],
    worldX: 2200,
    type: "education",
    icon: "🎓",
    achievements: ["CGPA: 9.26 / 10"],
    photoCount: 7,
  },
  {
    id: "fos",
    year: "2023 · 4th Semester",
    title: "FOS",
    subtitle: "Automated Smart Lighting",
    description: "Built an automated lighting solution powered by TFLite and MediaPipe. The system detects what task you're performing in real-time and intelligently adjusts room lighting to match — reading, working, relaxing.",
    tags: ["TFLite", "MediaPipe", "Computer Vision", "IoT", "Python"],
    worldX: 2600,
    type: "project",
    icon: "💡",
  },
  {
    id: "fetal",
    year: "2023 – 2024",
    title: "Fetal Ventriculomegaly",
    subtitle: "Clinical AI + Published Research",
    description: "Designed and trained deep learning models (CNNs, ResNet, EfficientNet, VGG16) for medical image classification and segmentation. Applied Explainable AI — SHAP, LIME, GradCAM — for clinical validation. Published in ScienceDirect in collaboration with Amrita Institute of Medical Sciences (AIMS), Kochi.",
    tags: ["PyTorch", "ResNet", "EfficientNet", "GradCAM", "SHAP", "LIME", "ScienceDirect"],
    worldX: 2850,
    type: "project",
    icon: "🧠",
    achievements: [
      "Published: ML-based Fetal Ventriculomegaly Classification & Segmentation",
      "Published: Classification using Machine Learning from Segmented Data",
    ],
  },
  {
    id: "samsung",
    year: "Jan 2024 – Jan 2026",
    title: "Samsung Electro Mechanics",
    subtitle: "Deep Learning Engineer · Bengaluru",
    description: "Built production-scale AI services using Python FastAPI and C#. Developed CNN-based object detection pipelines, managed model lifecycle with OTA deployment, built real-time monitoring dashboards, and contributed to CI/CD workflows.",
    tags: ["FastAPI", "C#", "CNNs", "Docker", "GCP", "CI/CD", "OTA Deployment"],
    worldX: 3500,
    type: "job",
    icon: "🏢",
    achievements: ["4th Place — Samsung IT Innovation Awards 2024"],
    photoCount: 1,
  },
  {
    id: "askconstitution",
    year: "2024",
    title: "AskConstitution",
    subtitle: "Legal Query Platform",
    description: "Built a full-stack legal query platform with scalable REST APIs, SQL Server backend with normalized schema, and structured CI/CD workflows. Making constitutional knowledge accessible to everyone.",
    tags: ["ReactJS", "ExpressJS", "SQL Server", "Node.js", "REST APIs"],
    worldX: 3900,
    type: "project",
    icon: "⚖️",
    links: [{ label: "GitHub", url: "https://github.com/NiranjanNR" }],
  },
  {
    id: "idrive",
    year: "Feb 2026 – Present",
    title: "IDrive Software",
    subtitle: "AI & Backend Engineer · Bengaluru",
    description: "Leading architecture and phase planning for AI-enabled enterprise platforms. Designing scalable computer vision systems for production, deploying microservices with Docker, implementing CI/CD pipelines, and driving ML-driven features with extreme ownership.",
    tags: ["Computer Vision", "Docker", "Microservices", "CI/CD", "MLOps", "Current Role"],
    worldX: 4450,
    type: "job",
    icon: "🚀",
    photoPlaceholder: "photos yet to be taken, memories waiting to be made",
  },
  {
    id: "contact",
    year: "Now",
    title: "Let's Connect",
    subtitle: "N R Niranjan",
    description: "AI Engineer passionate about Computer Vision, Deep Learning, and building production-scale systems that actually work. Always up for interesting problems.",
    tags: ["GitHub", "LinkedIn", "Email", "Open to Opportunities"],
    worldX: 4900,
    type: "personal",
    icon: "📡",
    links: [
      { label: "GitHub", url: "https://github.com/NiranjanNR" },
      { label: "LinkedIn", url: "https://linkedin.com/in/n-r-niranjan-7a87b8258" },
      { label: "Email", url: "mailto:ni.nr272002@gmail.com" },
    ],
  },
];

export const SKILLS = {
  "Deep Learning": ["CNN", "SSD", "ResNet", "EfficientNet", "VGG16", "UNET", "DeepLabV3+", "Transfer Learning"],
  "Frameworks": ["PyTorch", "TensorFlow", "Keras", "FastAPI", "OpenCV", "Azure Custom Vision"],
  "Computer Vision": ["Image Classification", "Object Detection", "Segmentation", "GradCAM", "SHAP", "LIME"],
  "MLOps & Cloud": ["Docker", "GCP", "CI/CD", "Git", "REST APIs", "Model Versioning", "OTA Deployment"],
  "Languages": ["Python", "Go", "C#", "JavaScript", "TypeScript"],
};
