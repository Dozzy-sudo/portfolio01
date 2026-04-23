// Mock data for Aditya Biswas — One Piece themed portfolio
// NOTE: This is frontend-only mock data. Backend integration can later replace this.

export const profile = {
  name: "Aditya Biswas",
  alias: "Captain of the Data Seas",
  tagline: "Data Science • Learning • Building",
  bounty: "50,000,000",
  crew: "Crew of the Binary Current",
  bio: "I'm a second-year Data Science student with a strong interest in data, technology, and problem-solving. I enjoy working with data and learning how to turn it into meaningful insights. I'm constantly exploring new tools and improving my skills to grow in the field of data science.",
  origin: "East Blue — Data Science Academy",
  dream: "To chart the unknown oceans of data and uncover insights no one has seen before.",
  avatarInitials: "AB",
};

export const skills = [
  {
    id: "s1",
    name: "Python",
    weapon: "The Straw Hat Blade",
    description: "Primary weapon. Forged for data manipulation, scripting and ML.",
    level: 85,
    rank: "S",
  },
  {
    id: "s2",
    name: "SQL",
    weapon: "Log Pose of Databases",
    description: "Navigates oceans of rows and tables. Joins islands of information.",
    level: 78,
    rank: "A",
  },
  {
    id: "s3",
    name: "Excel",
    weapon: "The Grand Ledger",
    description: "The navigator's map. Pivot tables, formulas, dashboards.",
    level: 80,
    rank: "A",
  },
  {
    id: "s4",
    name: "Machine Learning",
    weapon: "Devil Fruit: Prediction-Prediction",
    description: "Awakened power. Regression, classification, and forecasting voyages.",
    level: 70,
    rank: "A",
  },
];

export const projects = [
  {
    id: "p1",
    code: "BNT-001",
    title: "Student Performance Analysis",
    subtitle: "The Academy Mystery",
    description:
      "Analyzed student data to uncover hidden patterns affecting academic performance. Found correlations between study hours, attendance, and scores.",
    tools: ["Python", "Pandas", "Matplotlib"],
    bounty: "18,000,000",
    status: "WANTED",
    image:
      "https://images.pexels.com/photos/5102219/pexels-photo-5102219.jpeg",
  },
  {
    id: "p2",
    code: "BNT-002",
    title: "Sales Data Dashboard",
    subtitle: "The Merchant's Treasure",
    description:
      "Built an interactive dashboard to visualize sales trends, top products and regional insights — turning raw numbers into gold.",
    tools: ["Excel", "Python"],
    bounty: "22,500,000",
    status: "WANTED",
    image:
      "https://images.unsplash.com/photo-1711107762183-d99536fb7d6e",
  },
];

export const journey = [
  {
    id: "j1",
    island: "East Blue",
    chapter: "Chapter 01",
    title: "The Beginning",
    detail: "Set sail into the world of code and curiosity.",
  },
  {
    id: "j2",
    island: "Grand Line",
    chapter: "Chapter 02",
    title: "The Training",
    detail: "Sharpening skills in Python, SQL and data storytelling.",
  },
  {
    id: "j3",
    island: "New World",
    chapter: "Chapter 03",
    title: "The Voyage",
    detail: "Building real projects and deciphering hidden insights.",
  },
  {
    id: "j4",
    island: "Raftel",
    chapter: "Chapter 04",
    title: "The Dream",
    detail: "Becoming a data scientist who finds what others miss.",
  },
];

export const education = [
  {
    id: "e1",
    title: "Data Science — 2nd Year",
    place: "Academy of the East Blue",
    period: "Present",
    note: "Learning the arts of statistics, algorithms and storytelling with data.",
  },
];

export const contact = {
  email: "aditya@example.com",
  github: "https://github.com/Dozzy-sudo",
  instagram: "https://www.instagram.com/ay3.adi",
  location: "Somewhere on the Grand Line",
};

export const navLinks = [
  { label: "Start", href: "#hero" },
  { label: "Journey", href: "#journey" },
  { label: "Arsenal", href: "#skills" },
  { label: "Bounties", href: "#projects" },
  { label: "Set Sail", href: "#contact" },
];
