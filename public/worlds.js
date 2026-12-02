import { rooms } from "./shelter.js";

// A world changes the setting around the questions. Its ID is its public URL.
export const worlds = {
  bakery: {
    mood: "I feel like cooking",
    name: "The Morning Bakery",
    invitation:
      "Plan your app as you would a layer cake, from the first sketch to the finishing touch.",
    intro:
      "Take the whole recipe book or work through your app one ingredient at a time.",
    hero: "morning-bakery.webp",
    starterArt: "bakery-cake-box.webp",
    catalogTitle: "Choose a recipe for your app.",
    roomArt: "bake",
    stylesheet: "bakery.css",
    rooms: [
      [
        "Recipe notebook",
        "Emi",
        "Head baker",
        "Start with one slice. What should someone be able to do on their first visit?",
      ],
      [
        "Order counter",
        "Hana",
        "Shop owner",
        "A customer can collect their own order. Who in your app gets to see or change what?",
      ],
      [
        "Pantry scales",
        "Jun",
        "Pantry keeper",
        "Keep an ingredient list you could reconstruct if the notebook went missing. Which records matter?",
      ],
      [
        "Display window",
        "Rin",
        "Window dresser",
        "Read the label as a first-time visitor would. Who should feel at home here?",
      ],
      [
        "Baking bench",
        "Aki",
        "Oven tender",
        "Choose your tools for this recipe. Which ones do you already know and trust?",
      ],
      [
        "Cake box",
        "May",
        "Finishing baker",
        "Check the order before tying the string. Your agent will use the decisions in this box.",
      ],
    ],
  },
  shelter: {
    mood: "I am a survivor",
    name: "Signal Shelter",
    invitation:
      "Head underground with the coastal station crew and prepare your app for the outside world.",
    intro:
      "Take the complete field kit or let the shelter crew help you make one decision at a time.",
    hero: "dispatch.webp",
    starterArt: "room-5.webp",
    catalogTitle: "Pick your app kit.",
    roomArt: "room",
    portraitArt: "crew",
    rooms,
  },
};
