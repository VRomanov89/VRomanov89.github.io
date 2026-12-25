// Every recipe on the site lives in this list. To add one, copy a block,
// give it a new id (letters, digits, hyphens) and edit the text.
//   kind:     "food" or "drinks"
//   makes:    how many, and of what. Amounts rescale from this number.
//   versions: one or more ways to make it. The page shows a switch if there are several.
//   items:    [amount, unit, name]. Use null for "as needed" items.
//   plan:     [stage, minutes, hands-on?] draws the schedule chart.
const RECIPES = [
  {
    id: "pizza-dough", kind: "food", course: "Dough",
    title: "Pizza dough",
    intro: "A simple yeasted dough at 65% hydration. Make it this afternoon, or give it a night in the fridge for more flavour.",
    makes: [4, "pizza", "pizzas"],
    versions: [
      {
        name: "Same day", total: "About 3 h",
        items: [
          [600, "g", "bread flour or tipo 00 flour"],
          [390, "g", "lukewarm water, about 35 °C"],
          [7, "g", "instant dry yeast"],
          [15, "g", "fine salt"],
          [15, "g", "olive oil"],
          [null, "", "extra flour or semolina, for shaping"]
        ],
        plan: [["Mix and knead", 20, 1], ["First rise", 90, 0], ["Divide and shape", 10, 1], ["Second rise", 45, 0], ["Stretch and bake each pizza", 15, 1]],
        steps: [
          "Mix the flour and yeast in a large bowl. Add the water and stir until no dry flour is left.",
          "Add the salt and oil. Knead for 8 to 10 minutes, until smooth and elastic.",
          "Cover and leave at room temperature until doubled, about 1½ hours.",
          "Divide into equal balls of about 255 g. Tuck the edges underneath so the tops are tight.",
          "Cover and rest for 45 minutes. Meanwhile, heat the oven as hot as it goes, at least 260 °C (500 °F), with a stone, steel or upturned baking sheet inside.",
          "Press each ball out from the centre with your fingertips, leaving a thicker rim, then stretch to about 28 cm.",
          "Top lightly and bake one at a time for 7 to 9 minutes, until the rim is well browned."
        ]
      },
      {
        name: "Overnight", total: "1 to 3 days",
        items: [
          [600, "g", "bread flour or tipo 00 flour"],
          [390, "g", "cool water"],
          [2, "g", "instant dry yeast, about ⅔ tsp for 4 pizzas"],
          [15, "g", "fine salt"],
          [15, "g", "olive oil"],
          [null, "", "extra flour or semolina, for shaping"]
        ],
        plan: [["Mix and knead", 20, 1], ["Rest at room temperature", 60, 0], ["Rise in the fridge", 1440, 0], ["Divide and shape", 10, 1], ["Second rise", 150, 0], ["Stretch and bake each pizza", 15, 1]],
        steps: [
          "Mix the flour and yeast in a large bowl. Add the water and stir until no dry flour is left.",
          "Add the salt and oil. Knead for 8 to 10 minutes, until smooth and elastic.",
          "Cover and rest at room temperature for 1 hour.",
          "Move to an oiled, covered container and refrigerate for 24 to 72 hours.",
          "Divide into equal balls of about 255 g. Tuck the edges underneath so the tops are tight. Cover and leave at room temperature for 2 to 3 hours.",
          "For the last 45 minutes, heat the oven as hot as it goes, at least 260 °C (500 °F), with a stone, steel or upturned baking sheet inside.",
          "Press each ball out from the centre with your fingertips, leaving a thicker rim, then stretch to about 28 cm.",
          "Top lightly and bake one at a time for 7 to 9 minutes, until the rim is well browned."
        ]
      }
    ],
    notes: [
      ["Using active dry yeast", "Stir it into the water, lukewarm, and wait 10 minutes until foamy. Use the same amount for the same-day dough and 2.5 g for the overnight dough."],
      ["If the dough springs back", "Cover it, wait 10 minutes and try again. The gluten needs time to relax."],
      ["Freezing", "Freeze the balls right after shaping. Thaw overnight in the fridge, then let them rise at room temperature before stretching."]
    ]
  }
];
