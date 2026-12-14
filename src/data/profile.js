// Everything written on the site lives here. Change this file to update the portfolio.

export const profile = {
  name: "Sonam Sikarwar",
  firstName: "Sonam",
  initials: "SS",
  role: "Full Stack Web Developer",
  roles: ["Full Stack Developer", "PHP & MySQL Builder", "React Learner", "C++ Problem Solver"],
  tagline: "I build complete web apps, from the database table to the last animation.",
  intro:
    "I'm a BCA student at PIMR Gwalior who builds real, working web applications with PHP, MySQL and JavaScript. My biggest project is a full school website with online admissions, role-based logins and fee receipts. I also have a strong base in C++ and data structures, and right now I'm learning React.",
  status: "Open to internships",
  email: "sonamsikarwar0711@gmail.com",
  githubUser: "sonam1107",
  github: "https://github.com/sonam1107",
  resume: "Sonam_Sikarwar_Resume.pdf",
};

export const stats = [
  { value: 4, suffix: "", label: "Full projects built" },
  { value: 14, suffix: "", label: "Tables in my biggest database" },
  { value: 3, suffix: "", label: "Certificates earned" },
  { value: 8, suffix: "", label: "CGPA in BCA" },
];

export const skills = [
  { group: "Languages", items: ["C", "C++", "JavaScript", "PHP", "Python", "SQL"] },
  { group: "Frontend", items: ["HTML5", "CSS3", "React", "Tailwind CSS", "Responsive design"] },
  { group: "Backend & DB", items: ["PHP 8", "MySQL", "PDO", "JSON APIs", "Sessions & login"] },
  { group: "Core CS", items: ["Data Structures", "Algorithms", "OOP", "DBMS"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "XAMPP", "Figma", "Canva", "WordPress"] },
];

export const projects = [
  {
    id: "ips",
    title: "Indian Public School Website",
    short: "IPS",
    badge: "Major project",
    year: "2026",
    image: "projects/ips.webp",
    summary:
      "A full school website with online admissions, three kinds of logins, fee receipts, English / Hindi and dark mode.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    highlights: ["14 MySQL tables", "3 user roles", "English + Hindi"],
    features: [
      "4-step online admission form with document upload and tracking by reference number",
      "Parent, staff and admin roles, checked on the server for every page",
      "Admin panel for fees and payments with printable receipts, monthly dues and CSV export",
      "Activity log that records who changed what and when",
      "Prepared statements, CSRF tokens, password hashing and login lockout",
    ],
    learned:
      "How to design a database before writing code, and how to keep every form safe on the server, not just in the browser.",
    github: "https://github.com/sonam1107/ips-school-website",
  },
  {
    id: "grandstay",
    title: "Grand Stay: Hotel Booking & Trip Planner",
    short: "Grand Stay",
    badge: "Full stack",
    year: "2026",
    image: "projects/grandstay.webp",
    summary:
      "A hotel booking system with live room availability, a test-mode payment flow and a map-based trip planner.",
    stack: ["PHP", "MySQL", "JavaScript", "Leaflet", "OpenStreetMap"],
    highlights: ["Live availability", "Test payments", "Interactive map"],
    features: [
      "Room search with live availability and booking for up to 5 rooms",
      "Test-mode payments by UPI and card; rooms are booked only after a successful payment",
      "Day-wise trip planner with the booked hotel shown on a map",
      "Live location with the distance to the hotel",
      "Nearby food, ATMs and hospitals from OpenStreetMap, with cached results",
    ],
    learned:
      "How to work with outside APIs politely, with caching and limits, and how to make a booking safe when two people want the same room.",
    github: null,
  },
  {
    id: "class",
    title: "Class Management System",
    short: "Class Manager",
    badge: "CRUD app",
    year: "2026",
    image: "projects/class-management.webp",
    summary:
      "A college app to add, edit, delete and search departments, courses, classes and faculty.",
    stack: ["PHP", "MySQL", "JavaScript", "CSS"],
    highlights: ["4 linked tables", "Safe deletes", "Dashboard chart"],
    features: [
      "Add, edit, delete and search on four related tables",
      "Foreign keys stop a record from being deleted while others still use it",
      "Form checks in the browser and on the server",
      "Dashboard with totals and a courses-per-department chart",
    ],
    learned: "How relations between tables work in practice, and why the database should protect its own data.",
    github: "https://github.com/sonam1107/class_management",
  },
  {
    id: "spandan",
    title: "Spandan 2K26: College Fest Website",
    short: "Spandan",
    badge: "Frontend",
    year: "2026",
    image: "projects/spandan.webp",
    summary:
      "The website for my college's annual fest, with 16 event pages, live countdowns and poster zoom.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    highlights: ["16 event pages", "Live countdowns", "Responsive"],
    features: [
      "Responsive dark design with event cards and CSS Grid layouts",
      "A live countdown on every event page that switches to a thank-you message",
      "Click a poster to see it full screen, then press Esc to close it",
      "Prize money and tap-to-call coordinator numbers",
    ],
    learned: "How to keep many similar pages consistent, and how small JavaScript touches make a static site feel alive.",
    github: "https://github.com/sonam1107/Spandan_in_PIMRG",
  },
];

export const certificates = [
  {
    title: "The Web Developer Bootcamp 2026",
    issuer: "Udemy",
    date: "In progress",
    hours: "74 hours",
    inProgress: true,
    image: null,
    link: null,
  },
  {
    title: "Namaste JavaScript",
    issuer: "NamasteDev · Akshay Saini",
    date: null,
    hours: null,
    image: "certificates/namastedev-namaste-javascript.webp",
    link: null,
  },
  {
    title: "Beginning C++ Programming: From Beginner to Beyond",
    issuer: "Udemy",
    date: "May 2026",
    hours: "46 hours",
    image: "certificates/udemy-beginning-cpp.webp",
    link: "https://www.udemy.com/certificate/UC-4b849988-6cef-49df-b450-f63d2f45e862/",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "IBM SkillsBuild",
    date: "Mar 2026",
    hours: "1 hour",
    image: "certificates/ibm-intro-to-ai.webp",
    link: null,
  },
];

// Oldest first. The timeline draws itself as you scroll.
export const journey = [
  { date: "2025", title: "Started BCA", text: "Joined Prestige Institute of Management and Research, Gwalior." },
  { date: "Mar 2026", title: "Introduction to AI", text: "Finished IBM SkillsBuild's AI course." },
  { date: "May 2026", title: "Beginning C++", text: "Completed a 46-hour C++ course." },
  { date: "2026", title: "Internal Hackathon 2K26", text: "Built HelpKit, a tool to find solutions to common problems." },
  { date: "Nov 2026", title: "Spandan 2K26 website", text: "Built the website for my college's annual fest." },
  { date: "Nov 2026", title: "Class Management System", text: "My first full PHP and MySQL app with linked tables." },
  { date: "Dec 2026", title: "IPS and Grand Stay", text: "Built my two biggest full stack projects so far." },
  { date: "Now", title: "Learning React", text: "Working through The Web Developer Bootcamp 2026." },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "Prestige Institute of Management and Research, Gwalior",
  years: "2025 – 2028",
  cgpa: "8",
};
