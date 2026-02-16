/**
 * Item Model (Mock)
 * In a real app, this would be a Mongoose or Sequelize model.
 * We're using a class-based approach to maintain MVC structure.
 */

class Item {
  constructor(name, description, category) {
    this._id = Math.random().toString(36).substr(2, 9);
    this.name = name;
    this.description = description;
    this.category = category;
    this.createdAt = new Date().toISOString();
  }

  // Static method to simulate finding records
  static getInitialData() {
    return [
      new Item(
        "Quantum Core",
        "Advanced energy source for cyberpunk cities.",
        "Technology",
      ),
      new Item("Neon Shades", "Stylish eyewear with built-in HUD.", "Fashion"),
      new Item("Synth Pop Vinyl", "Classic vibes on a modern medium.", "Music"),
      new Item(
        "Plasma Blade",
        "Elegant weapon for a more civilized age.",
        "Gear",
      ),
      new Item(
        "Holo-Projector",
        "Portable high-definition holographic display.",
        "Technology",
      ),
      new Item(
        "Cybernetic Link",
        "High-speed neural interface for data transfers.",
        "Technology",
      ),
      new Item(
        "Glass Tower Model",
        "Miniature architecture for urban planning.",
        "Art",
      ),
      new Item(
        "Vibe Synth",
        "Professional grade synthesizer for electronic music.",
        "Music",
      ),
      new Item(
        "Midnight Jacket",
        "Reflective jacket with integrated heating.",
        "Fashion",
      ),
      new Item("Sonic Disruptor", "Non-lethal sonic defense system.", "Gear"),
      new Item(
        "Ethereal Canvas",
        "Digital painting that reacts to user mood.",
        "Art",
      ),
      new Item(
        "Logic Processor v9",
        "The fastest Al processor on the market.",
        "Technology",
      ),
    ];
  }
}

export default Item;
