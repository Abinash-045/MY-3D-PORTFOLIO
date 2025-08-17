const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 3, suffix: "+", label: "Years of Experience" },
  { value: 100, suffix: "+", label: "Satisfied Clients" },
  { value: 10, suffix: "+", label: "Completed Projects" },
  { value: 90, suffix: "%", label: "Client Retention Rate" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Crafting projects with precision — from clean, efficient code to polished, user-friendly design — ensuring every detail reflects creativity and professionalism.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "You’ll never wonder what’s happening — I keep updates flowing so ideas and progress stay perfectly in sync",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Deadlines aren’t suggestions — I launch on time, every time, without sacrificing performance or polish.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
     name: "Cloud Developer", 
    modelPath: "/models/aws-transformed.glb",
    scale: 0.29,
    rotation: [0, 0, 0],
   
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review: "Abinash consistently delivers innovative, full-stack solutions — from real-time apps to AI-powered platforms — demonstrating both technical mastery and creative problem-solving.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "React Frontend Development Intern — AI Mentor",
    date: "june 2025 – July 2025",
    responsibilities: [
      "Built interactive, responsive React components for AI-driven applications.",
      "Collaborated with backend teams to integrate APIs and optimize UI/UX.",
      "Applied state management and performance optimization techniques for scalable frontend architecture.",
    ],
  },
  {
    review: "Abinash Spotify Clone showcases advanced real-time features and a polished, responsive design. A smooth, engaging experience for music lovers.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Full Stack Developer — Spotify Clone (MERN)",
     date: "2024",
    responsibilities: [
     " Built a real-time music streaming platform from scratch using MERN Stack.",

     "Integrated live chat and “Now Playing” features for interactive listening.",

     "Designed a clean, responsive UI for seamless use across devices."
    ],
  },
  {
    review: "Abitalk is a feature-rich chat & video platform — Abinash demonstrated mastery of real-time tech and user experience design.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "Full Stack Developer — Abitalk Chat & Video Call",
    date: "2025",
    responsibilities: [
      "Developed real-time chat with text, images, threads, replies, and reactions.",
      "Implemented one-on-one video calls with screen sharing, recording, and emoji reactions.",
      "Created a friend system and onboarding with profile customization.",
    ],
  },
  {
    review:"AbinAi feels like a personal JARVIS — Abinash creativity and technical skill shine in this voice-enabled AI assistant.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo4.png",
    title: "Full Stack Developer — AbinAi AI Assistant",
    date: "2025",
    responsibilities: [
      "Implemented voice input/output for hands-free interaction.",
      "Integrated Gemini-powered AI replies for natural conversation.",
      "Added secure login/signup and customization options for the assistant’s look & name.",
    ],
  },
  {
    review:"EdPress is a smart, modern blogging platform with built-in AI — a perfect blend of functionality and innovation.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo5.png",
    title: "Full Stack Developer — EdPress Blogging Platform",
    date: "2025",
    responsibilities: [
      "Added AI-generated blog content creation.",
      "Built admin dashboard, comment system, and rich text editor.",
      "Integrated ImageKit for optimized media uploads.",
    ],
  },
  {
    review:"ChatWard is proof that Abinash can design and deploy reliable real-time chat systems with style and precision.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo6.png",
    title: "Full Stack Developer — ChatWard",
    date: " 2024",
    responsibilities: [
      "Developed real-time messaging with Socket.IO.",
      "Added JWT-based authentication & online status indicators.",
      "Managed state globally with Zustand for smooth performance.",
    ],
  },
  {
    review:"AI-Bazaar combines e-commerce and AI in a slick, scalable package — a final-year project that feels like a startup-ready product.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo7.png",
    title: "Full Stack Developer — AI-Bazaar E-Commerce",
    date: " 2025",
    responsibilities: [
      "Built Google Auth login, Razorpay payments, and AI product recommendations.",
      "Developed full admin dashboard for product & order management.",
      "Designed mobile-first, responsive UI.",
    ],
  },
  {
    review:"EDGRAM reimagines social media with modern features and real-time engagement — a huge undertaking executed with skill.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo8.png",
    title: "Full Stack Developer — EDGRAM Social Media Platform",
    date: " 2025",
    responsibilities: [
      "Created Reels, Stories, and Live Notifications like Instagram.",
      "Built real-time chat with Socket.IO.",
      "Integrated Cloudinary for media uploads and JWT-based security.",
    ],
  },

];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Chandan Kumar Behera",
    mentions: "@sirius69",
    review:
      "Working with Abinash Behera was an amazing experience. He took our complex requirements and built a seamless, fully functional application. His problem-solving skills and knowledge of modern technologies like AWS and full-stack development are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Abinash Mohapatra",
    mentions: "@abinashmohaptra",
    review:
      "Abinash completely transformed our outdated platform into a modern, user-friendly solution. His attention to detail and passion for delivering quality truly set him apart. Highly recommend him for any full-stack or cloud-based projects.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Pritam Priyadarashi Mishra",
    mentions: "@pritammishra",
    review:
      "Collaborating with Abinash Behera was a pleasure. His professionalism, quick response, and dedication to delivering exceptional results stood out throughout our project. His enthusiasm for both frontend and backend development shines through in everything he builds.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Meghajyoti Mohapatra",
    mentions: "@meghajyotimohapatra",
    review:
      "Abinash delivered a fresh, intuitive, and responsive platform for us. The website is modern, easy to navigate, and built with scalability in mind. His work speaks for itself!",
    imgPath: "/images/client4.png",
  },
  {
    name: "JayaJagadish Nayak",
    mentions: "@jagdishnayak",
    review:
      "Abinash’s expertise in full-stack and cloud technologies is remarkable. He delivered a scalable e-commerce solution for us, and our sales have grown significantly since launch. He’s a true professional and innovator.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Biswajit Das",
    mentions: "@biswajitdas",
    review:
      "Abinash understood our requirements perfectly and went beyond expectations. His skills across frontend, backend, and cloud integration make him one of the best developers I’ve worked with.",
    imgPath: "/images/client6.png",
  },
];


const socialImgs = [
  {
    name: "instagram",
    url:"https://www.instagram.com/im._.abinash._.45/",
    imgPath: "/images/insta.png",
  },
  // {
  //   name: "fb",
  //   imgPath: "/images/fb.png",
  // },
  // {
  //   name: "x",
  //   imgPath: "/images/x.png",
  // },
  {
    name: "linkedin",
    url:"https://www.linkedin.com/in/abinash-behera-639694346/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
