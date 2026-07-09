import c1 from "@/assets/community-1.jpg";
import c2 from "@/assets/community-2.jpg";
import c3 from "@/assets/community-3.jpg";
import c4 from "@/assets/community-4.jpg";
import c5 from "@/assets/community-5.jpg";
import c6 from "@/assets/community-6.jpg";

export const categories = [
  "Home Decor",
  "Gardening",
  "Furniture",
  "Fashion",
  "Kids Crafts",
  "Storage",
  "Art",
  "Organization",
] as const;

export type Difficulty = "Easy" | "Medium" | "Advanced";

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  time: string;
  body: string;
}

export interface CommunityPost {
  id: string;
  slug: string;
  image: string;
  title: string;
  creator: string;
  avatar: string;
  likes: number;
  category: (typeof categories)[number];
  difficulty: Difficulty;
  time: string;
  cost: string;
  materials: string[];
  tools: string[];
  story: string;
  steps: { title: string; body: string }[];
  tips: string[];
  comments: Comment[];
  saved?: boolean;
}

const sampleComments: Comment[] = [
  { id: "c1", author: "Maya Osei", avatar: "MO", time: "2 days ago", body: "Just made this with my daughter — she's watering it every morning now. Thank you!" },
  { id: "c2", author: "Ben Larsen", avatar: "BL", time: "1 week ago", body: "Any tips for keeping the wick from rotting? Mine started smelling after a month." },
  { id: "c3", author: "Chiara Rossi", avatar: "CR", time: "3 weeks ago", body: "Gorgeous. Would love a version for larger 2L bottles." },
];

export const communityPosts: CommunityPost[] = [
  { id: "1", image: c1, title: "Bottle-to-Bloom Terrarium", creator: "Aria Mendes", avatar: "AM", likes: 2431, category: "Gardening", difficulty: "Easy", time: "20 min" },
  { id: "2", image: c2, title: "Vintage Denim Tote", creator: "Noor Khaled", avatar: "NK", likes: 1876, category: "Fashion", difficulty: "Medium", time: "1.5 hrs" },
  { id: "3", image: c3, title: "Mason Jar Ambient Set", creator: "Luca Rinaldi", avatar: "LR", likes: 3204, category: "Home Decor", difficulty: "Easy", time: "30 min" },
  { id: "4", image: c4, title: "Crate Side Table", creator: "Isla Bennett", avatar: "IB", likes: 4120, category: "Furniture", difficulty: "Medium", time: "3 hrs" },
  { id: "5", image: c5, title: "Cardboard Castle Playhouse", creator: "Tomás Vega", avatar: "TV", likes: 987, category: "Kids Crafts", difficulty: "Advanced", time: "4 hrs" },
  { id: "6", image: c6, title: "Tin Can Desk Organizers", creator: "Priya Rao", avatar: "PR", likes: 1543, category: "Organization", difficulty: "Easy", time: "45 min" },
];

export interface Suggestion {
  title: string;
  description: string;
  difficulty: Difficulty;
  time: string;
  cost: string;
  sustainability: number; // 0-100
}

export const scanResult = {
  object: "Old Plastic Bottle",
  material: "PET Plastic",
  condition: "Good",
  reusePotential: "High" as const,
  suggestions: [
    { title: "Self-Watering Planter", description: "Cut, invert and wick a cotton string to nurse herbs for weeks unattended.", difficulty: "Easy" as Difficulty, time: "20 min", cost: "Free", sustainability: 92 },
    { title: "Backyard Bird Feeder", description: "A few pierce points and a wooden spoon perch — instant garden hospitality.", difficulty: "Easy" as Difficulty, time: "15 min", cost: "$1", sustainability: 88 },
    { title: "DIY Storage Container", description: "Trim, sand, and stack for pantry or craft-room organization.", difficulty: "Easy" as Difficulty, time: "10 min", cost: "Free", sustainability: 80 },
    { title: "Donate to Art Workshops", description: "Local schools and studios welcome clean PET bottles for sculpture projects.", difficulty: "Easy" as Difficulty, time: "5 min", cost: "Free", sustainability: 95 },
    { title: "Curbside Recycling", description: "Rinse, remove the cap, and drop into your #1 PET bin.", difficulty: "Easy" as Difficulty, time: "2 min", cost: "Free", sustainability: 70 },
  ] satisfies Suggestion[],
};

export const impactStats = [
  { label: "Items ReLooped", value: "47", trend: "+6 this week" },
  { label: "CO₂ Saved", value: "128 kg", trend: "+14 kg this week" },
  { label: "Waste Diverted", value: "22 kg", trend: "+3 kg this week" },
  { label: "Community Impact", value: "312", trend: "people inspired" },
];

export const badges = [
  { name: "First Loop", desc: "Completed your first project", earned: true },
  { name: "Green Thumb", desc: "5 gardening projects", earned: true },
  { name: "Zero Waste Week", desc: "7 days of reuse in a row", earned: true },
  { name: "Community Voice", desc: "Post reached 1k likes", earned: false },
  { name: "Mentor", desc: "Helped 10 members", earned: false },
];
