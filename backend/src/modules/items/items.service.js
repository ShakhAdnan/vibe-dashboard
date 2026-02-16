import Item from "./items.model.js";

// Internal state for the mock database
const items = Item.getInitialData();

/**
 * Service to handle business logic for items
 * Maintains MVC separation by acting as the bridge between Controller and Model
 */

export const getItems = async ({ search, category, page = 1, limit = 6 }) => {
  let filteredItems = [...items];

  // Search logic
  if (search) {
    const searchLower = search.toLowerCase();
    filteredItems = filteredItems.filter(
      (item) =>
        item.name.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower),
    );
  }

  // Filter logic
  if (category && category !== "All") {
    filteredItems = filteredItems.filter((item) => item.category === category);
  }

  // Sort logic (Newest first)
  filteredItems.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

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
  const { name, description, category } = itemData;
  const newItem = new Item(name, description, category);
  items.unshift(newItem); // Add to beginning (latest first)
  return newItem;
};
