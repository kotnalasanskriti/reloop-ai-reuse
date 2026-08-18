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
  {
    id: "1", slug: "bottle-to-bloom-terrarium", image: c1,
    title: "Bottle-to-Bloom Terrarium", creator: "Aria Mendes", avatar: "AM",
    likes: 2431, category: "Gardening", difficulty: "Easy", time: "20 min", cost: "Free",
    materials: ["Clear PET bottle (1L)", "Small succulent", "Pebbles", "Potting soil", "Activated charcoal"],
    tools: ["Craft knife", "Sandpaper", "Bottle cap"],
    story: "A discarded soda bottle becomes a self-contained ecosystem for a single succulent. Great weekend project with kids and a lovely windowsill piece afterwards.",
    steps: [
      { title: "Clean & cut", body: "Rinse the bottle thoroughly and slice it in half around the widest section with a craft knife. Sand the cut edge smooth." },
      { title: "Layer the base", body: "Add 2 cm of pebbles for drainage, then a thin layer of activated charcoal to keep the soil fresh." },
      { title: "Add soil & plant", body: "Fill with 4 cm of potting soil. Nestle the succulent in gently and firm the soil around the roots." },
      { title: "Close the loop", body: "Invert the top half of the bottle over the base as a humidity dome. Place in bright, indirect light." },
    ],
    tips: ["Mist once a week — not more.", "Rotate quarterly for even growth.", "Swap the succulent for herbs if you'd like a kitchen version."],
    comments: sampleComments,
  },
  {
    id: "2", slug: "vintage-denim-tote", image: c2,
    title: "Vintage Denim Tote", creator: "Noor Khaled", avatar: "NK",
    likes: 1876, category: "Fashion", difficulty: "Medium", time: "1.5 hrs", cost: "$3",
    materials: ["Old pair of jeans", "Cotton lining fabric (40x40cm)", "Sturdy thread"],
    tools: ["Sewing machine", "Scissors", "Pins", "Measuring tape"],
    story: "The sturdiest bag you'll ever own, cut from a pair of jeans that no longer fit. The waistband becomes the perfect finished top edge.",
    steps: [
      { title: "Cut the panels", body: "Cut two 35x35 cm squares from the widest denim area, including the waistband on the top edge if possible." },
      { title: "Prepare the straps", body: "Slice two 60x8 cm strips from the leg. Fold in thirds and top-stitch for a firm handle." },
      { title: "Sew the body", body: "With right sides together, stitch the sides and bottom of the two panels with a 1 cm seam. Reinforce corners." },
      { title: "Attach lining & straps", body: "Sew the lining as a mirror, drop it inside, pin the straps 8 cm from the sides, and top-stitch the whole top edge." },
    ],
    tips: ["Use denim needle #100 to avoid skipped stitches.", "Keep the front pocket for phone-sized storage."],
    comments: sampleComments,
  },
  {
    id: "3", slug: "mason-jar-ambient-set", image: c3,
    title: "Mason Jar Ambient Set", creator: "Luca Rinaldi", avatar: "LR",
    likes: 3204, category: "Home Decor", difficulty: "Easy", time: "30 min", cost: "$4",
    materials: ["3–5 clean glass jars", "Tea lights or LED candles", "Twine or linen ribbon", "Dried eucalyptus"],
    tools: ["Scissors", "Optional: matte spray"],
    story: "Restaurant-grade ambience in half an hour. Ideal for balconies, dinner tables, and small gifts.",
    steps: [
      { title: "Choose your jars", body: "Mix heights and diameters for a layered look. Remove labels with warm soapy water." },
      { title: "Optional frosting", body: "Lightly mist the outside with matte spray for a diffused glow." },
      { title: "Style", body: "Wrap the necks with twine, tuck in a sprig of eucalyptus, and drop a tea light in each." },
    ],
    tips: ["Use LED tea lights inside if outdoors on a windy night.", "Group in odd numbers for the most natural composition."],
    comments: sampleComments,
  },
  {
    id: "4", slug: "crate-side-table", image: c4,
    title: "Crate Side Table", creator: "Isla Bennett", avatar: "IB",
    likes: 4120, category: "Furniture", difficulty: "Medium", time: "3 hrs", cost: "$12",
    materials: ["Wooden crate", "Sandpaper (80 & 220 grit)", "Natural wood oil", "4 caster wheels"],
    tools: ["Screwdriver", "Cloth", "Drill"],
    story: "A neglected shipping crate transforms into a warm, mobile side table with hidden storage.",
    steps: [
      { title: "Sand smooth", body: "Start with 80-grit, finish with 220-grit until every edge is silky." },
      { title: "Oil the wood", body: "Apply two thin coats of natural wood oil, letting each dry for an hour." },
      { title: "Attach wheels", body: "Screw one caster into each bottom corner. Test roll on your floor type." },
      { title: "Style", body: "Stack books flat inside, park a plant on top, tuck a magazine in the side slats." },
    ],
    tips: ["Skip wheels for a bench-height version — flip on its side and stack two.", "Line the interior with linen for a softer look."],
    comments: sampleComments,
  },
  {
    id: "5", slug: "cardboard-castle-playhouse", image: c5,
    title: "Cardboard Castle Playhouse", creator: "Tomás Vega", avatar: "TV",
    likes: 987, category: "Kids Crafts", difficulty: "Advanced", time: "4 hrs", cost: "$8",
    materials: ["4–6 large cardboard boxes", "Non-toxic sage & cream paint", "Hot glue", "Craft paper"],
    tools: ["Utility knife", "Ruler", "Pencil", "Paintbrush"],
    story: "A rainy-weekend castle that will outlast an entire school holiday. Foldable for storage.",
    steps: [
      { title: "Design the footprint", body: "Sketch a rough plan: two towers, a keep, and a battlement. Use the largest box as the keep." },
      { title: "Cut openings", body: "Draft windows and an arched door. Cut with a utility knife on a scrap surface." },
      { title: "Assemble", body: "Hot-glue towers to either side of the keep. Reinforce inside corners with L-shaped scraps." },
      { title: "Paint & detail", body: "Two coats of sage/cream. Roll craft paper into cones for tower tops." },
    ],
    tips: ["Score fold lines with the back of a knife for cleaner folds.", "Let kids paint the interior — the outside stays photogenic."],
    comments: sampleComments,
  },
  {
    id: "6", slug: "tin-can-desk-organizers", image: c6,
    title: "Tin Can Desk Organizers", creator: "Priya Rao", avatar: "PR",
    likes: 1543, category: "Organization", difficulty: "Easy", time: "45 min", cost: "$2",
    materials: ["3–5 clean tin cans", "Chalk paint", "Metallic paint pen", "Felt discs"],
    tools: ["Sandpaper", "Paintbrush", "Scissors"],
    story: "Turn last week's tomato cans into a coordinated desk set — brushes, pens, cables, all sorted.",
    steps: [
      { title: "Prep the cans", body: "File any sharp inner edges. Sand the exterior lightly for paint adhesion." },
      { title: "Paint", body: "Two thin coats of chalk paint. Let dry fully between coats." },
      { title: "Detail", body: "Add a metallic rim with the paint pen and stick felt discs on the base to protect your desk." },
    ],
    tips: ["Group in a low tray for a curated cluster.", "Label with a wax pencil that wipes off cleanly."],
    comments: sampleComments,
  },
];

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  time: string;
  cost: string;
  sustainability: number;
  overview: string;
  materials: string[];
  tools: string[];
  steps: { title: string; body: string }[];
  impact: { co2: string; waste: string; water: string };
}

export const scanResult = {
  object: "Old Plastic Bottle",
  material: "PET Plastic",
  condition: "Good",
  reusePotential: "High" as const,
  suggestions: [
    {
      id: "self-watering-planter",
      title: "Self-Watering Planter",
      description: "Cut, invert and wick a cotton string to nurse herbs for weeks unattended.",
      difficulty: "Easy" as Difficulty, time: "20 min", cost: "Free", sustainability: 92,
      overview: "The bottle becomes its own reservoir. A cotton wick draws water up on demand, so herbs stay hydrated for up to two weeks between top-ups.",
      materials: ["1L PET bottle", "Cotton string (30 cm)", "Potting soil", "Herb seedling or cutting"],
      tools: ["Craft knife", "Awl or heated skewer"],
      steps: [
        { title: "Cut in half", body: "Slice the bottle in half around the widest point. Sand the edge smooth." },
        { title: "Thread the wick", body: "Punch a small hole in the cap. Thread the cotton string so half hangs each side." },
        { title: "Invert & fill", body: "Screw the cap back on. Flip the top half upside down into the base. Add soil above, water below." },
        { title: "Plant & top up", body: "Plant your herb, water once from the top to prime the wick, and refill the base as needed." },
      ],
      impact: { co2: "0.12 kg CO₂", waste: "38 g plastic", water: "Saves 2L/wk" },
    },
    {
      id: "bird-feeder",
      title: "Backyard Bird Feeder",
      description: "A few pierce points and a wooden spoon perch — instant garden hospitality.",
      difficulty: "Easy" as Difficulty, time: "15 min", cost: "$1", sustainability: 88,
      overview: "Two wooden spoons through the body of a bottle create feed trays and perches at the same time. Refill with bird-safe seed mix.",
      materials: ["1L PET bottle", "2 wooden spoons", "String (40 cm)", "Bird seed mix"],
      tools: ["Craft knife", "Marker"],
      steps: [
        { title: "Mark the spoons", body: "Draw two opposing slots halfway up the bottle, wide enough for a spoon handle." },
        { title: "Cut & insert", body: "Cut the slots and push each wooden spoon through so the bowl catches seed on the outside." },
        { title: "Fill & hang", body: "Tie a string around the neck. Fill with seed and hang from a sturdy branch." },
      ],
      impact: { co2: "0.10 kg CO₂", waste: "38 g plastic", water: "—" },
    },
    {
      id: "storage-container",
      title: "DIY Storage Container",
      description: "Trim, sand, and stack for pantry or craft-room organization.",
      difficulty: "Easy" as Difficulty, time: "10 min", cost: "Free", sustainability: 80,
      overview: "The lower two-thirds of a bottle becomes a clear, stackable bin for beans, buttons, screws, or craft supplies.",
      materials: ["PET bottle", "Optional label paper"],
      tools: ["Craft knife", "Sandpaper"],
      steps: [
        { title: "Trim", body: "Cut the bottle horizontally at two-thirds height." },
        { title: "Sand smooth", body: "Sand the cut edge until safe to handle." },
        { title: "Label & stack", body: "Add a paper label. Line up on the shelf." },
      ],
      impact: { co2: "0.09 kg CO₂", waste: "38 g plastic", water: "—" },
    },
    {
      id: "donate-workshops",
      title: "Donate to Art Workshops",
      description: "Local schools and studios welcome clean PET bottles for sculpture projects.",
      difficulty: "Easy" as Difficulty, time: "5 min", cost: "Free", sustainability: 95,
      overview: "Community art programs are chronically short of clear, safe plastic for kids' sculpture and STEM projects.",
      materials: ["Clean PET bottles", "Bag or box"],
      tools: [],
      steps: [
        { title: "Rinse & dry", body: "Wash out any residue and remove labels if possible." },
        { title: "Find a partner", body: "Check nearby primary schools, maker spaces, or the ReLoop community board." },
        { title: "Drop off", body: "Arrange a drop-off during their open hours." },
      ],
      impact: { co2: "0.15 kg CO₂", waste: "38 g plastic", water: "—" },
    },
    {
      id: "recycling",
      title: "Curbside Recycling",
      description: "Rinse, remove the cap, and drop into your #1 PET bin.",
      difficulty: "Easy" as Difficulty, time: "2 min", cost: "Free", sustainability: 70,
      overview: "When nothing else works, closed-loop recycling keeps the material in the industrial cycle.",
      materials: ["Clean PET bottle"],
      tools: [],
      steps: [
        { title: "Rinse", body: "A quick rinse prevents contamination at the sorting facility." },
        { title: "Remove cap & label", body: "Different plastics — separate to help the sorter." },
        { title: "Bin it", body: "Drop in your municipal #1 PET stream." },
      ],
      impact: { co2: "0.06 kg CO₂", waste: "38 g plastic", water: "—" },
    },
  ] satisfies Suggestion[],
};

export const impactStats = [
  { label: "Items ReLooped", value: "Sample", trend: "Prototype data" },
  { label: "CO₂ Saved", value: "Sample", trend: "Prototype data" },
  { label: "Waste Diverted", value: "Sample", trend: "Prototype data" },
  { label: "Community Impact", value: "Sample", trend: "Prototype data" },
];

export const badges = [
  { name: "First Loop", desc: "Completed your first project", earned: true },
  { name: "Green Thumb", desc: "5 gardening projects", earned: true },
  { name: "Zero Waste Week", desc: "7 days of reuse in a row", earned: true },
  { name: "Community Voice", desc: "Post reached 1k likes", earned: false },
  { name: "Mentor", desc: "Helped 10 members", earned: false },
];
