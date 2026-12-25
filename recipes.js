// Every recipe on the site lives in this list. To add one, copy a block,
// give it a new id (letters, digits, hyphens) and edit the text.
//   kind:  "food" or "drinks"
//   items: [amount, unit, name]. Amounts are for `serves` people and rescale
//          on the page. Use null for "to taste" items.
//   art:   pot, pan, bowl, fizz, spritz or mug
const RECIPES = [
  {
    id: "chocolate-pots-de-creme", kind: "food", course: "Dessert", art: "pot",
    title: "Chocolate pots de crème",
    intro: "Silky, dark and made entirely ahead. No oven or water bath needed.",
    active: "20 min", total: "4 h 20 min", serves: 6,
    items: [
      [170, "g", "dark chocolate, 60 to 70%, finely chopped"],
      [360, "ml", "35% cream"],
      [120, "ml", "whole milk"],
      [4, "", "large egg yolks"],
      [40, "g", "sugar"],
      [1, "tsp", "vanilla extract"],
      [0.25, "tsp", "fine salt"]
    ],
    steps: [
      "Put the chocolate in a heatproof bowl with a fine sieve set over it.",
      "Whisk the yolks, sugar and salt in a second bowl until smooth.",
      "Heat the cream and milk until steaming, then whisk slowly into the yolks.",
      "Return everything to the pan. Stir over medium-low heat until it coats a spoon, 77 to 79 °C. Do not let it boil.",
      "Strain straight onto the chocolate. Wait one minute, add the vanilla and whisk until glossy.",
      "Divide between small cups and chill for at least 4 hours."
    ],
    tip: "Take the cups out 15 minutes before serving. Finish with flaky salt and softly whipped cream."
  },
  {
    id: "chicken-lemon-olives", kind: "food", course: "Main", art: "pan",
    title: "Braised chicken with lemon and olives",
    intro: "Inexpensive thighs, one pan, and crisp skin over a bright, savoury sauce.",
    active: "25 min", total: "1 h 10 min", serves: 4,
    items: [
      [8, "", "bone-in, skin-on chicken thighs"],
      [1, "tbsp", "olive oil"],
      [2, "", "onions, thinly sliced"],
      [4, "", "garlic cloves, sliced"],
      [1, "tsp", "ground cumin"],
      [1, "tsp", "sweet paprika"],
      [250, "ml", "chicken stock"],
      [100, "g", "green olives"],
      [1, "", "lemon, sliced into rounds"],
      [null, "", "salt, pepper and chopped parsley"]
    ],
    steps: [
      "Heat the oven to 190 °C (375 °F). Pat the chicken very dry and season it well.",
      "Warm the oil in a wide ovenproof pan. Brown the thighs skin side down, 8 to 10 minutes, then set aside.",
      "Pour off all but a tablespoon of fat. Cook the onions until soft and golden, about 8 minutes.",
      "Stir in the garlic, cumin and paprika for one minute. Add the stock, olives and lemon.",
      "Nestle the chicken in, skin up and above the liquid. Bake uncovered for about 35 minutes.",
      "Check the thickest part has passed 74 °C (165 °F). Thighs are most tender near 82 °C. Scatter with parsley."
    ],
    tip: "Serve from the pan with couscous or bread to catch the sauce."
  },
  {
    id: "whipped-feta-tomatoes", kind: "food", course: "Appetizer", art: "bowl",
    title: "Whipped feta with roasted tomatoes",
    intro: "Cool, salty feta under hot, jammy tomatoes. Ten minutes of real work.",
    active: "10 min", total: "35 min", serves: 6,
    items: [
      [500, "g", "cherry tomatoes"],
      [3, "tbsp", "olive oil"],
      [3, "", "garlic cloves, lightly crushed"],
      [4, "", "thyme sprigs"],
      [200, "g", "feta, drained"],
      [120, "g", "plain Greek yogurt"],
      [2, "tsp", "honey"],
      [1, "", "baguette, sliced and toasted"]
    ],
    steps: [
      "Heat the oven to 200 °C (400 °F).",
      "Toss the tomatoes with the oil, garlic and thyme. Roast for about 25 minutes, until they burst.",
      "Blend the feta and yogurt until completely smooth, 2 to 3 minutes.",
      "Spread the feta in a shallow bowl. Spoon over the hot tomatoes and their oil.",
      "Drizzle with honey and serve with the toast."
    ],
    tip: "The feta keeps for 2 days in the fridge. Roast the tomatoes just before guests arrive."
  },
  {
    id: "ginger-lime-fizz", kind: "drinks", course: "Sparkling", art: "fizz",
    title: "Ginger lime fizz",
    intro: "A sharp, fiery cooler built on a quick fresh ginger syrup.",
    active: "10 min", total: "40 min", serves: 4,
    items: [
      [100, "g", "fresh ginger, thinly sliced"],
      [100, "g", "sugar"],
      [120, "ml", "water"],
      [90, "ml", "lime juice, freshly squeezed"],
      [600, "ml", "sparkling water, very cold"],
      [null, "", "ice, mint and lime wheels"]
    ],
    steps: [
      "Simmer the ginger, sugar and water for 5 minutes. Turn off the heat and steep for 25 minutes.",
      "Strain the syrup, pressing hard on the ginger, and let it cool.",
      "Stir the syrup and lime juice together. Divide between tall glasses filled with ice.",
      "Top with sparkling water, stir once and finish with mint and lime."
    ],
    tip: "The syrup keeps for 2 weeks in the fridge, so make a double batch."
  },
  {
    id: "orange-rosemary-spritz", kind: "drinks", course: "Aperitif", art: "spritz",
    title: "Orange and rosemary spritz",
    intro: "Bittersweet and herbal, for the hour before dinner.",
    active: "10 min", total: "30 min", serves: 4,
    items: [
      [50, "g", "honey"],
      [60, "ml", "water"],
      [2, "", "rosemary sprigs, plus more to serve"],
      [300, "ml", "orange juice, freshly squeezed"],
      [2, "tbsp", "lemon juice"],
      [500, "ml", "tonic water, very cold"],
      [null, "", "ice and orange slices"]
    ],
    steps: [
      "Warm the honey, water and rosemary until just simmering. Cover, steep for 20 minutes, then strain.",
      "Mix the syrup with the orange and lemon juice.",
      "Fill large wine glasses with ice and divide the juice between them.",
      "Top with tonic. Add an orange slice and a fresh rosemary sprig."
    ],
    tip: "Use blood oranges in winter for a deep red glass."
  },
  {
    id: "masala-chai", kind: "drinks", course: "Hot", art: "mug",
    title: "Masala chai",
    intro: "Strong black tea simmered with milk, ginger and whole spices.",
    active: "15 min", total: "15 min", serves: 4,
    items: [
      [6, "", "green cardamom pods, crushed"],
      [4, "", "whole cloves"],
      [1, "", "cinnamon stick"],
      [20, "g", "fresh ginger, crushed"],
      [500, "ml", "water"],
      [4, "tsp", "loose strong black tea, such as Assam"],
      [500, "ml", "whole milk"],
      [2, "tbsp", "sugar, or to taste"]
    ],
    steps: [
      "Simmer the spices and ginger in the water for 5 minutes.",
      "Add the tea and simmer for 2 minutes.",
      "Add the milk and sugar. Bring just to a boil, then simmer for 3 minutes, watching that it does not boil over.",
      "Strain into warm cups."
    ],
    tip: "Crush the spices right before using them. It makes more difference than the amount."
  }
];
