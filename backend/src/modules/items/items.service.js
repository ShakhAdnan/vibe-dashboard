const items = [
  {
    _id: "1",
    name: "Quantum Core",
    description: "Advanced energy source for cyberpunk cities.",
    category: "Technology",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "2",
    name: "Neon Shades",
    description: "Stylish eyewear with built-in HUD.",
    category: "Fashion",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "3",
    name: "Synth Pop Vinyl",
    description: "Classic vibes on a modern medium.",
    category: "Music",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "4",
    name: "Plasma Blade",
    description: "Elegant weapon for a more civilized age.",
    category: "Gear",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "5",
    name: "Holo-Projector",
    description: "Portable high-definition holographic display.",
    category: "Technology",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "6",
    name: "Cybernetic Link",
    description: "High-speed neural interface for data transfers.",
    category: "Technology",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "7",
    name: "Glass Tower Model",
    description: "Miniature architecture for urban planning.",
    category: "Art",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "8",
    name: "Vibe Synth",
    description: "Professional grade synthesizer for electronic music.",
    category: "Music",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "9",
    name: "Midnight Jacket",
    description: "Reflective jacket with integrated heating.",
    category: "Fashion",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "10",
    name: "Sonic Disruptor",
    description: "Non-lethal sonic defense system.",
    category: "Gear",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "11",
    name: "Ethereal Canvas",
    description: "Digital painting that reacts to user mood.",
    category: "Art",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "12",
    name: "Logic Processor v9",
    description: "The fastest Al processor on the market.",
    category: "Technology",
    createdAt: new Date().toISOString(),
  },
];

export const getItems = async ({ search, category, page = 1, limit = 6 }) => {
  let filteredItems = [...items];

  if (search) {
    const searchLower = search.toLowerCase();
    filteredItems = filteredItems.filter(
      (item) =>
        item.name.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower),
    );
  }

  if (category && category !== "All") {
    filteredItems = filteredItems.filter((item) => item.category === category);
  }

  // Sort by name for consistency
  filteredItems.sort((a, b) => a.name.localeCompare(b.name));

  const total = filteredItems.length;
  const skip = (page - 1) * limit;
  const paginatedItems = filteredItems.slice(skip, skip + Number(limit));

  return {
    items: paginatedItems,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const createItem = async (itemData) => {
  const newItem = {
    _id: Math.random().toString(36).substr(2, 9),
    ...itemData,
    createdAt: new Date().toISOString(),
  };
  items.push(newItem);
  return newItem;
};
