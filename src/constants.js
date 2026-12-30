import { moreApps } from "./add-here";

// ---- Links used in more than one place ----
export const CV_URL = "https://drive.google.com/file/d/1i0oz2ESry5knevMzYW9q1n5ppz8AJMGV/view?usp=drive_link";
// Size of your photo at the top of the page, in pixels. Bigger number = bigger photo.
export const PHOTO_SIZE = 280;

export const LINKEDIN_URL = "https://www.linkedin.com/in/dheeraj-kumar-84843126a/";
export const GITHUB_URL = "https://github.com/dheerajkumar95";
// Fill these in to show the Email and WhatsApp buttons in the Contact section.
export const EMAIL = ""; // e.g. "you@example.com"
export const WHATSAPP = "919304719585"; // country code and number, digits only
export const WHATSAPP_GREETING = "Hello! Have a project in mind? Let's chat."; // shown beside the button
export const WHATSAPP_MESSAGE = "Hello Dheeraj, I saw your portfolio and want to talk."; // typed for the visitor
export const WHATSAPP_URL =
  WHATSAPP && `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const PLAY_STORE_URL = "https://play.google.com/store/apps/developer?id=PyTech+Digital";
export const APP_STORE_URL =
  "https://apps.apple.com/in/developer/pytech-digital-private-limited/id6774567225";

// Screenshots for the three featured apps
import fnjeeDashboard from "./assets/app_screens/fnjee-dashboard.jpg";
import fnjeeResult from "./assets/app_screens/fnjee-result.jpg";
import gobnbHome from "./assets/app_screens/gobnb-home.jpg";
import gobnbStay from "./assets/app_screens/gobnb-stay.jpg";
import tonyogaHome from "./assets/app_screens/tonyoga-home.jpg";
import tonyogaSeries from "./assets/app_screens/tonyoga-series.jpg";
import shivanshiLogo from "./assets/company_logo/sk.png";
import wyreflowLogo from "./assets/company_logo/wyreflowlogo.png";
// Live app icons
import fnjeeIcon from "./assets/app_icons/fnjee.png";
import gobnbIcon from "./assets/app_icons/gobnb.png";
import farmerfoodsIcon from "./assets/app_icons/farmerfoods.png";
import moonlightIcon from "./assets/app_icons/moonlight.png";
import tonyogaIcon from "./assets/app_icons/tonyoga.png";
import swansetuIcon from "./assets/app_icons/swansetu.png";
import gorepairIcon from "./assets/app_icons/gorepair.png";
import neksathiIcon from "./assets/app_icons/neksathi.png";
import pytalkIcon from "./assets/app_icons/pytalk.png";
import clientdeskIcon from "./assets/app_icons/clientdesk.png";
import aleeclubIcon from "./assets/app_icons/aleeclub.png";
import dhanvantriIcon from "./assets/app_icons/dhanvantri.png";
import wafaIcon from "./assets/app_icons/wafa.png";
import socraquestIcon from "./assets/app_icons/socraquest.png";
// Project Section Logo's
import food from "./assets/work_logo/food.jpg";
import whatsApp from "./assets/work_logo/whatsapp.png";
import exam from "./assets/work_logo/examTestPortal.jpg";
import dShare from "./assets/work_logo/dShare.jpg";

export const skills = [
  {
    title: "Frontend",
    icon: "screen",
    color: "#0A84FF",
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Material UI", "Bootstrap", "Sass"],
  },
  {
    title: "Backend",
    icon: "database",
    color: "#28A745",
    items: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs", "Socket.io"],
  },
  {
    title: "Mobile",
    icon: "phone",
    color: "#E0592A",
    items: ["React Native", "Expo", "Android", "iOS", "Play Console", "App Store Connect", "TestFlight"],
  },
  {
    title: "Hosting and domains",
    icon: "cloud",
    color: "#5E5CE6",
    items: ["Hostinger", "Domains and DNS", "Server updates", "Render", "Vercel", "Netlify"],
  },
  { title: "AI tools", icon: "spark", color: "#B8429B", items: ["Claude", "ChatGPT"] },
  {
    title: "Languages and tools",
    icon: "tool",
    color: "#6B7794",
    items: ["C", "C++", "Java", "Git", "GitHub", "VS Code", "Postman", "MongoDB Compass"],
  },
];

// Newest first. `points` and `links` are optional.
export const experiences = [
  {
    id: 2,
    role: "Full Stack Developer",
    company: "PyTech Digital Private Limited",
    color: "#2647C8",
    date: "December 2025 - Present",
    desc: "I build websites, mobile apps and business software, and take them from development to live servers, Google Play and the App Store.",
    points: [
      {
        icon: "code",
        title: "Full-stack builds",
        text: "Frontends, REST APIs, authentication and databases on the MERN stack",
      },
      {
        icon: "server",
        title: "Live servers",
        text: "Deploying and maintaining web apps on Hostinger, staging to production",
      },
      { icon: "globe", title: "Domains and DNS", text: "Custom domains, subdomains and DNS records" },
      {
        icon: "store",
        title: "Store releases",
        text: "Publishing on Google Play and the App Store, through review",
      },
      {
        icon: "test",
        title: "TestFlight testing",
        text: "Inviting testers, collecting feedback and fixing issues",
      },
      { icon: "update", title: "Version updates", text: "Shipping new versions on both stores after launch" },
    ],
    links: [
      { label: "Google Play", url: PLAY_STORE_URL },
      { label: "App Store", url: APP_STORE_URL },
    ],
    skills: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Hostinger",
      "DNS",
      "Play Console",
      "App Store Connect",
      "TestFlight",
    ],
  },
  {
    id: 1,
    role: "MERN Stack Developer Intern",
    company: "Shivanshi Technology",
    logo: shivanshiLogo,
    color: "#6D2FB5",
    date: "May 2025 - October 2025",
    desc: "Built a CRM application with React, Tailwind CSS, Node.js, Express and MongoDB. Developed responsive UI components and connected them to REST APIs.",
    skills: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: 0,
    role: "Frontend Developer Intern",
    company: "Wyreflow Technology",
    logo: wyreflowLogo,
    color: "#0F6E74",
    date: "December 2024 - April 2025",
    desc: "Developed an online exam portal, with responsive layouts for mobile and desktop.",
    skills: ["HTML", "CSS", "JavaScript"],
  },
];

const pytechApps = [
  {
    name: "FNJEE",
    color: "#1D4FD7",
    category: "Education",
    icon: fnjeeIcon,
    desc: "JEE and NEET mock tests in a timed exam format, with chapter tests, instant scoring and an AI tutor.",
    web: "https://fnjee.com",
    android: "https://play.google.com/store/apps/details?id=com.fnjee.app",
    ios: "https://apps.apple.com/in/app/fnjee-jee-neet-mock-tests/id6841083579",
  },
  {
    name: "GoBnB",
    color: "#B4460F",
    category: "Travel",
    icon: gobnbIcon,
    desc: "Booking app for homestays, villas and resorts in India, with separate guest and host modes.",
    web: "https://gobnb.co.in",
    android: "https://play.google.com/store/apps/details?id=com.gobnb.app",
    ios: "https://apps.apple.com/in/app/gobnb-stays-in-india/id6846188631",
  },
  {
    name: "Farmer Foods",
    color: "#3F6B1F",
    category: "Food & Drink",
    icon: farmerfoodsIcon,
    desc: "Food delivery for ghee, atta, vegetables and tiffin, with flexible subscriptions and OTP login.",
    web: "https://farmerfoods.in",
    android: "https://play.google.com/store/apps/details?id=in.farmerfoods.app",
    ios: "https://apps.apple.com/in/app/farmer-foods/id6846402862",
  },
  {
    name: "Moonlight Neurocare",
    color: "#12474A",
    short: "Moonlight",
    category: "Child development",
    icon: moonlightIcon,
    desc: "Parents manage sessions, home practice and payments. Centre staff manage schedules and attendance.",
    web: "https://moonlightneurocare.com",
    android: "https://play.google.com/store/apps/details?id=com.moonlightneurocare.app",
    ios: "https://apps.apple.com/in/app/moonlight-neurocare/id6826497974",
  },
  {
    name: "TonYoga",
    color: "#5B4038",
    category: "Health & Fitness",
    icon: tonyogaIcon,
    desc: "Yoga programs, workshops, private-session scheduling and progress tracking.",
    web: "https://tonyoga.com",
    android: "https://play.google.com/store/apps/details?id=com.tonyoga.app",
    ios: "https://apps.apple.com/in/app/tonyoga/id6812641836",
  },
  {
    name: "Swansetu",
    color: "#1E3A78",
    category: "Medical",
    icon: swansetuIcon,
    desc: "Home lab-test booking and medicine delivery, with live tracking, reports and separate partner logins.",
    web: "https://swansetu.com",
    android: "https://play.google.com/store/apps/details?id=com.pytechdigital.swansetu",
  },
  {
    name: "GO Repair",
    color: "#B23F0C",
    category: "House & Home",
    icon: gorepairIcon,
    desc: "Home appliance repair booking with upfront visit prices, technician tracking and written quotes.",
    web: "https://gorepairs.co.in",
    android: "https://play.google.com/store/apps/details?id=in.co.gorepairs.app",
  },
  {
    name: "NekSathi",
    color: "#A11D26",
    category: "Safety",
    icon: neksathiIcon,
    desc: "Personal and vehicle safety app with SOS alerts, live location, Smart QR codes and in-app calls.",
    web: "https://neksathi.in",
    android: "https://play.google.com/store/apps/details?id=com.neksathi.app",
  },
  {
    name: "PyTalk",
    color: "#4B2A7B",
    category: "Business",
    icon: pytalkIcon,
    desc: "AI chat and voice assistant for websites, with a live visitor view and handover to a person.",
    web: "https://pytalk.io",
    android: "https://play.google.com/store/apps/details?id=io.pytalk.app",
  },
  {
    name: "Pytech ClientDesk",
    color: "#4338CA",
    short: "ClientDesk",
    category: "Business",
    icon: clientdeskIcon,
    desc: "Client desk for projects, payments, GST invoices, deadlines and renewals, with role-based access.",
    android: "https://play.google.com/store/apps/details?id=com.pytech.clientdesk",
  },
  {
    name: "Alee Club",
    color: "#1565B8",
    category: "Events",
    icon: aleeclubIcon,
    desc: "Pageant and talent auditions: apply with photos, pay the entry fee and track the application.",
    web: "https://www.aleeclub.net",
    android: "https://play.google.com/store/apps/details?id=net.aleeclub.app",
  },
  {
    name: "Dhanvantri Grand Rise",
    color: "#1F5B34",
    short: "Dhanvantri",
    category: "Business",
    icon: dhanvantriIcon,
    desc: "Direct-seller app with product orders, team view, KYC, wallet and income statements in nine languages.",
    web: "https://dhanvantrigrandrise.com",
    android: "https://play.google.com/store/apps/details?id=com.dhanvantriglobalrise.app",
  },
  {
    name: "WAFA Globle Services",
    color: "#7A5410",
    short: "WAFA",
    category: "Travel",
    icon: wafaIcon,
    desc: "Preview release for Umrah, holidays, Gulf jobs and document attestation, in four languages.",
    android: "https://play.google.com/store/apps/details?id=com.wafagloble.app",
  },
  {
    name: "SocraQuest",
    color: "#0B6B66",
    category: "Education",
    icon: socraquestIcon,
    desc: "Ten short assessments a day, with AI explanations, streaks and leaderboards.",
    web: "https://socraquest.sk",
    ios: "https://apps.apple.com/in/app/socraquest/id6829298325",
  },
];

// Apps added in add-here.js join the same list.
export const liveApps = [...pytechApps, ...moreApps];

export const education = {
  degree: "B.Tech in Computer Science",
  school: "Technocrats Institute of Technology (Excellence), Bhopal",
  date: "2022 - 2026",
  grade: "First Division",
};

// The large panels at the top of the Apps section. `name` must match an app in liveApps.
export const featuredApps = [
  {
    name: "FNJEE",
    title: "Mock tests that feel like the real exam",
    text: "Students take timed JEE and NEET papers with a question palette and negative marking, then see their score, accuracy and predicted percentile. An AI tutor explains the questions they got wrong.",
    color: "#1D4FD7",
    shots: [
      { src: fnjeeDashboard, alt: "FNJEE student dashboard with streak, accuracy and rank" },
      { src: fnjeeResult, alt: "FNJEE result screen showing a 65% score" },
    ],
  },
  {
    name: "GoBnB",
    title: "Stays across India, for guests and hosts",
    text: "Guests search and pay for homestays, villas and resorts. Hosts manage listings, prices and bookings in the same app.",
    color: "#B4460F",
    shots: [
      { src: gobnbHome, alt: "GoBnB home screen with search and destinations" },
      { src: gobnbStay, alt: "GoBnB page for a heritage stay in Jaipur" },
    ],
  },
  {
    name: "TonYoga",
    title: "A yoga studio in your pocket",
    text: "Members follow course videos, book private sessions and workshops, and track their practice streak.",
    color: "#5B4038",
    shots: [
      { src: tonyogaHome, alt: "TonYoga home screen with today's schedule" },
      { src: tonyogaSeries, alt: "TonYoga on-demand course series" },
    ],
  },
];

export const projects = [
  {
    id: 0,
    title: "Food Ordering Platform",
    description:
      "A Food ordering platform where users can search and select multiple foods, view them in the cart, and place orders. Additional features include creating a new account, login, adding addresses, and notifications for newly added food items.",
    image: food, // yaha apna project ka logo ya default image
    tags: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Dheerajkumar95/newd",
    webapp: "https://restaurants-pbd2.onrender.com",
  },
  {
    id: 1,
    title: "WhatsApp Clone",
    description:
      "A real-time chat application inspired by WhatsApp, featuring secure login, one-to-one messaging, media and text message support, and a chat UI built with React. User data and messages are stored in MongoDB for persistence.",
    image: whatsApp,
    tags: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Dheerajkumar95/chatnew",
    webapp: "https://chatnew-bnsz.onrender.com",
  },
  {
    id: 2,
    title: "Exam Test Portal",
    description:
      "A web-based platform for conducting online quizzes and tests with real-time evaluation. Features include user authentication, section-wise questions with timers, sidebar navigation, tab-switch detection, fullscreen enforcement, cheating prevention, result calculation, and leaderboard ranking.",
    image: exam, // yaha apna project ka logo ya default image
    tags: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Dheerajkumar95/TestPortal",
    webapp: null, // no live site yet: the "View Live" button stays hidden
  },
  {
    id: 3,
    title: "DShare",
    description:
      "A full-stack mobile chat application built with React Native and Expo. Users can write and post custom messages in real-time, with authentication, secure storage, and real-time communication implemented using Node.js, Express.js, MongoDB, Socket.io, and JWT.",
    image: dShare, // yaha apna project ka logo ya default image
    tags: ["React Native", "JavaScript", "HTML", "CSS", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Dheerajkumar95/share",
    webapp: null, // dshare.expo.dev returns "Subdomain not found"; add a working link here
  },
];
