// Every recipe on the site lives in this list. To add one, copy a block,
// give it a new id (letters, digits, hyphens) and edit the text.
//   kind:     "food" or "drinks"
//   makes:    how many, and of what. Amounts rescale from this number.
//   versions: one or more ways to make it. The page shows a switch if there are several.
//   items:    [amount, unit, name]. Use null for "as needed" items.
//   plan:     [stage, minutes, hands-on?] draws the schedule chart.
//   Optional: photo (src, focus point, alt, by, link, note), facts, tools, guide (choosing ingredients),
//   videos ([YouTube id, title, channel, length]). Without a plan, the page charts
//   the drink by volume; a 1 at the end of an ingredient marks it as alcohol.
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
  },
  {
    id: "baked-brie", kind: "food", course: "Appetizer",
    title: "Baked brie with jam and walnuts",
    intro: "A whole wheel of brie, warmed until molten under jam and toasted walnuts. Five minutes of work, and people gather around it.",
    photo: { src: "img/baked-brie.jpg", focus: "50% 45%", alt: "Wheel of brie topped with walnuts and red pomegranate seeds, with honey running down the side", by: "Compagnons", link: "https://unsplash.com/photos/white-and-red-ice-cream-UJeMYMz6hUM", note: "Pictured with honey and pomegranate in place of jam" },
    facts: [["Time", "25 min"], ["Serves", "6 to 8 as an appetizer"], ["Oven", "175 °C (350 °F)"]],
    makes: [1, "wheel", "wheels"],
    versions: [
      {
        name: "Baked", total: "About 25 min",
        items: [
          [350, "g", "whole brie, with the rind on"],
          [3, "tbsp", "jam, such as fig, raspberry or apricot"],
          [40, "g", "walnuts, roughly chopped"],
          [1, "", "baguette, sliced, or a box of plain crackers"],
          [null, "", "a pinch of flaky salt, to finish"]
        ],
        plan: [["Top the cheese", 5, 1], ["Bake", 15, 0], ["Rest", 5, 0]],
        steps: [
          "Heat the oven to 175 °C (350 °F) with a rack in the middle.",
          "Unwrap the brie completely, including any paper underneath. Leave the rind on, since it holds the melted cheese in.",
          "Set it in a small ovenproof dish, or on a baking sheet lined with parchment. Lightly score the top in a crosshatch so the jam sinks in.",
          "Stir the jam to loosen it and spread it over the top, stopping just short of the edge. Press the walnuts into the jam.",
          "Bake for 10 to 15 minutes. Start checking at 10. It is ready when the sides feel very soft and the walnuts smell toasted.",
          "Toast the baguette slices in the same oven for the last 5 to 8 minutes, if there is room.",
          "Rest for 5 minutes so the cheese thickens slightly. Add the salt, cut one small wedge so it starts to flow, and serve right away."
        ]
      }
    ],
    tools: ["Small ovenproof dish or lined baking sheet", "Sharp knife", "Spoon or cheese knife for serving"],
    guide: [
      ["Brie", "Buy a whole wheel, not a wedge, which would leak out of its cut sides. A mild supermarket brie melts best. For a small 200 g wheel or a camembert, use half the topping and check after 8 minutes."],
      ["Jam", "Fig is the classic. Raspberry or sour cherry cuts through the richness best, and apricot is milder. Choose one that is more fruity than sweet."],
      ["Walnuts", "One wheel takes about ⅓ cup. Taste one first, because old walnuts turn bitter. Pecans or almonds work just as well."],
      ["For dipping", "Toasted baguette holds the most cheese. Sliced apple or pear adds something fresh and crisp."]
    ],
    notes: [
      ["Getting ahead", "Top the brie up to a day before, cover it and keep it in the fridge. Bake it straight from cold and allow about 5 minutes more."],
      ["If it bursts or firms up", "Baking too long splits the rind. If the cheese sets on the table, 3 to 5 minutes back in the oven loosens it."],
      ["Guests and leftovers", "Tell guests it contains nuts and dairy. Health Canada advises avoiding soft cheeses like brie during pregnancy, even pasteurized ones, so have another option ready. Refrigerate leftovers within 2 hours and eat them within 2 days."]
    ],
    videos: [
      ["DhSFaL29VPo", "Baked Brie with Jam and Nuts in 15 Minutes", "The Mediterranean Dish", "4:55"],
      ["40m4_emUrTY", "How to Make Baked Brie", "Preppy Kitchen", "6:29"],
      ["X2FE9PavSsQ", "French Baked Brie with Cranberries, Walnuts and Honey", "Recipe30", "2:53"]
    ]
  },
  {
    id: "espresso-martini", kind: "drinks", course: "After dinner",
    title: "Espresso martini",
    intro: "Vodka, fresh coffee and coffee liqueur, shaken hard until it wears a thick, creamy foam.",
    photo: { src: "img/espresso-martini.jpg", focus: "50% 4%", alt: "Espresso martini with thick pale foam and coffee beans, on a wooden bar", by: "Kike Salazar N", link: "https://unsplash.com/photos/clear-wine-glass-with-black-liquid-sui13fYo_NM" },
    facts: [["Time", "5 min"], ["Glass", "Chilled coupe or martini"], ["Strength", "About 1.5 standard drinks"]],
    makes: [1, "drink", "drinks"],
    versions: [
      {
        name: "With espresso",
        items: [
          [50, "ml", "vodka", 1],
          [30, "ml", "coffee liqueur, such as Kahlúa", 1],
          [30, "ml", "espresso, freshly pulled (1 shot)"],
          [10, "ml", "simple syrup"],
          [null, "", "plenty of large, hard ice cubes"],
          [3, "", "coffee beans, to garnish"]
        ],
        steps: [
          "Put the glass in the freezer for at least 10 minutes, or fill it with ice water.",
          "Measure the vodka, coffee liqueur and syrup into a shaker.",
          "Pull the espresso and use it right away. Its crema helps build the foam.",
          "Fill the shaker two-thirds full with ice. Add the hot espresso last, straight onto the ice, and seal at once.",
          "Shake as hard as you can for 15 to 20 seconds, until the shaker is frosted and painful to hold.",
          "Empty the glass. Strain quickly through the shaker’s strainer and a fine sieve, so the foam goes in with the drink.",
          "Wait 20 seconds for the foam to rise and settle. Lay three coffee beans in the centre."
        ]
      },
      {
        name: "Moka or cold brew",
        items: [
          [50, "ml", "vodka", 1],
          [30, "ml", "coffee liqueur, such as Kahlúa", 1],
          [40, "ml", "strong moka coffee or cold brew concentrate"],
          [10, "ml", "simple syrup"],
          [null, "", "plenty of large, hard ice cubes"],
          [3, "", "coffee beans, to garnish"]
        ],
        steps: [
          "Put the glass in the freezer for at least 10 minutes, or fill it with ice water.",
          "Brew the moka coffee as strong as you can, or measure out undiluted cold brew concentrate.",
          "Measure the coffee, vodka, coffee liqueur and syrup into a shaker.",
          "Shake without ice for 10 seconds. This coffee has no crema, so it needs the extra air.",
          "Fill the shaker two-thirds full with ice and shake very hard for 20 seconds.",
          "Empty the glass. Strain quickly through the shaker’s strainer and a fine sieve.",
          "Wait 20 seconds for the foam to settle. Lay three coffee beans in the centre."
        ]
      }
    ],
    tools: ["Cocktail shaker", "Jigger", "Fine sieve", "Espresso machine, moka pot or cold brew"],
    guide: [
      ["Vodka", "Any clean, neutral 40% vodka works. The coffee covers subtle differences, so there is no need for an expensive bottle."],
      ["Coffee liqueur", "Kahlúa is sweet and round. Mr Black is drier and tastes more of coffee; if you use it, raise the syrup to 15 ml."],
      ["Coffee", "This is the drink’s main flavour. Use a medium or dark roast you enjoy on its own, and brew it just before shaking."],
      ["Simple syrup", "Stir equal weights of sugar and hot water until clear. It keeps for about a month in the fridge."]
    ],
    notes: [
      ["Thin foam", "The usual causes are old coffee, too little ice or a gentle shake. Fresh espresso and a harder shake fix most of it."],
      ["Making several", "Shake no more than two at a time, or the foam suffers. Pre-mix the vodka, liqueur and syrup in a bottle and add fresh coffee per round."],
      ["Serving late", "Each drink carries a full shot of coffee. Decaf espresso foams just as well after dinner."]
    ],
    videos: [
      ["nyRjNfDKQw4", "How to Make an Espresso Martini (Perfect Every Time)", "Steve the Bartender", "2:22"],
      ["q0ebbWwoI10", "Espresso Martini - 2 ways!", "Anders Erickson", "6:50"],
      ["U4WJ7Ljy4K0", "The BEST Espresso Martini Recipe", "Preppy Kitchen", "3:44"]
    ]
  },
  {
    id: "amaretto-sour", kind: "drinks", course: "Sweet and sour",
    title: "Amaretto sour",
    intro: "Almond liqueur sharpened with fresh lemon and strong bourbon, under a silky foam. Based on bartender Jeffrey Morgenthaler’s version.",
    photo: { src: "img/amaretto-sour.jpg", focus: "50% 38%", alt: "Amber sour cocktail with white foam and citrus peel in a cut rocks glass", by: "Poul Hoang", link: "https://unsplash.com/photos/a-close-up-of-a-drink-on-a-table-1Q1XtVgzo0I", note: "Pictured: a whiskey sour, its close relative" },
    facts: [["Time", "5 min"], ["Glass", "Rocks, over fresh ice"], ["Strength", "About 1.5 standard drinks"]],
    makes: [1, "drink", "drinks"],
    versions: [
      {
        name: "With egg white",
        items: [
          [45, "ml", "amaretto", 1],
          [22.5, "ml", "cask-strength bourbon", 1],
          [30, "ml", "lemon juice, freshly squeezed and strained"],
          [5, "ml", "rich simple syrup"],
          [15, "ml", "pasteurized egg white"],
          [null, "", "ice, for shaking and serving"],
          [1, "", "lemon twist and brandied cherry, to garnish"]
        ],
        steps: [
          "Put the amaretto, bourbon, lemon juice, syrup and egg white in a shaker with no ice.",
          "Seal it firmly and shake hard for 15 seconds. This dry shake builds the foam. Hold the lid, since pressure can push it open.",
          "Fill the shaker two-thirds full with ice and shake again for 12 to 15 seconds, until very cold.",
          "Fill a rocks glass with fresh ice, ideally one large cube.",
          "Strain through the shaker’s strainer and a fine sieve, tapping out the last of the foam.",
          "Twist the lemon peel over the glass to spray its oils, then drop it in with the cherry."
        ]
      },
      {
        name: "Egg-free",
        items: [
          [45, "ml", "amaretto", 1],
          [22.5, "ml", "cask-strength bourbon", 1],
          [30, "ml", "lemon juice, freshly squeezed and strained"],
          [5, "ml", "rich simple syrup"],
          [20, "ml", "aquafaba, the liquid from unsalted canned chickpeas"],
          [null, "", "ice, for shaking and serving"],
          [1, "", "lemon twist and brandied cherry, to garnish"]
        ],
        steps: [
          "Put the amaretto, bourbon, lemon juice, syrup and aquafaba in a shaker with no ice.",
          "Seal it firmly and shake hard for 20 seconds. Aquafaba needs a little longer than egg white to foam.",
          "Fill the shaker two-thirds full with ice and shake again for 12 to 15 seconds, until very cold.",
          "Fill a rocks glass with fresh ice, ideally one large cube.",
          "Strain through the shaker’s strainer and a fine sieve, tapping out the last of the foam.",
          "Twist the lemon peel over the glass to spray its oils, then drop it in with the cherry."
        ]
      }
    ],
    tools: ["Cocktail shaker", "Jigger", "Fine sieve", "Citrus juicer", "Vegetable peeler"],
    guide: [
      ["Amaretto", "Disaronno is the easy choice. Luxardo is a little drier with more almond. Most are made from fruit stones or almonds, so check the label if a guest has a nut allergy."],
      ["Bourbon", "A strong bottle, 50% or more, keeps the drink from turning syrupy. With a regular 40% bourbon, use 30 ml."],
      ["Lemon juice", "Squeeze it the same day. Bottled juice and sour mix are what gave this drink its bad name."],
      ["Rich syrup", "Stir two parts sugar into one part hot water by weight until clear. It keeps for about a month in the fridge."],
      ["Egg white", "Carton pasteurized egg white is the safest pick and easy to measure. One large egg white is about 30 ml, enough for two."]
    ],
    notes: [
      ["Too sweet or too sharp", "Amaretto brands vary. Leave out the syrup first and taste, then add it back a little at a time."],
      ["Serving egg white", "Tell guests it is there. Offer the egg-free version to anyone who is pregnant, has an egg allergy or has a weakened immune system."],
      ["Making several", "Mix everything except the egg white and ice a few hours ahead and chill it. Add the egg white per round and shake two at a time."]
    ],
    videos: [
      ["fuatIbQc4Uc", "Amaretto Sour Cocktail Recipe - Jeffrey Morgenthaler's Method", "Steve the Bartender", "3:09"],
      ["_nIr7E-cMOs", "Let's talk about the AMARETTO SOUR", "Anders Erickson", "9:08"],
      ["LJkdoA-qSgE", "Amaretto Sour", "How To Drink", "3:25"]
    ]
  },
  {
    id: "negroni", kind: "drinks", course: "Before dinner",
    title: "Negroni",
    intro: "Equal parts gin, Campari and sweet vermouth. Bitter, bright and strong, with nothing to shake.",
    photo: { src: "img/negroni.jpg", focus: "50% 72%", alt: "Red Negroni with a wide orange peel in a cut-crystal glass on a copper bar cart", by: "Sebastian Coman Photography", link: "https://unsplash.com/photos/clear-drinking-glass-with-orange-juice-on-brown-wooden-table-hVJB7h_IBco" },
    facts: [["Time", "3 min"], ["Glass", "Rocks, one large cube"], ["Strength", "About 1.5 standard drinks"]],
    makes: [1, "drink", "drinks"],
    versions: [
      {
        name: "Stirred",
        items: [
          [30, "ml", "London dry gin", 1],
          [30, "ml", "Campari", 1],
          [30, "ml", "sweet red vermouth", 1],
          [null, "", "ice, for stirring, plus one large cube to serve"],
          [1, "", "wide strip of orange peel, to garnish"]
        ],
        steps: [
          "Chill a rocks glass in the freezer for 10 minutes.",
          "Pour the gin, Campari and vermouth into a mixing glass and fill it with ice.",
          "Stir smoothly for 25 to 30 seconds. The ice chills the drink and adds the water it needs.",
          "Put one large ice cube in the cold glass and strain the drink over it.",
          "Hold the orange peel over the glass, coloured side down, and squeeze to spray its oils on the surface.",
          "Rub the peel around the rim and drop it in."
        ]
      },
      {
        name: "Freezer batch", makes: [6, "drink", "drinks"],
        items: [
          [180, "ml", "London dry gin", 1],
          [180, "ml", "Campari", 1],
          [180, "ml", "sweet red vermouth", 1],
          [100, "ml", "cold filtered water"],
          [null, "", "large ice cubes, to serve"],
          [6, "", "wide strips of orange peel, to garnish"]
        ],
        steps: [
          "Pour the gin, Campari, vermouth and water into a clean 750 ml bottle. The water replaces what melting ice would add.",
          "Seal, turn the bottle a few times to mix, and leave some space at the top.",
          "Freeze overnight. It turns thick and very cold. If it goes slushy, let it stand for a few minutes.",
          "Put a large ice cube in each glass and pour about 105 ml per drink.",
          "Squeeze an orange peel over each glass and drop it in."
        ]
      }
    ],
    tools: ["Mixing glass or large jar", "Long spoon", "Strainer", "Jigger", "Vegetable peeler"],
    guide: [
      ["Gin", "Pick a juniper-led London dry such as Tanqueray or Beefeater. Soft, floral gins get lost behind Campari."],
      ["Campari", "It gives the colour and the bitterness. Aperol makes a lighter, sweeter drink that is no longer quite a Negroni."],
      ["Sweet vermouth", "Cocchi di Torino is rich, Martini Rosso lighter. Vermouth is a wine, so keep it in the fridge once open and finish it within a month or two."],
      ["Orange", "Use a firm, unwaxed orange. Take a wide strip of peel with as little white pith as you can."]
    ],
    notes: [
      ["Too bitter", "Move to 45 ml gin, 22.5 ml Campari and 30 ml vermouth. It keeps the character and softens the edge."],
      ["Variations", "Swap the gin for bourbon to make a Boulevardier, or for sparkling wine, poured last, to make a Sbagliato."],
      ["Better ice", "Freeze water in a silicone mould for large cubes. They melt slowly, so the last sip is as good as the first."]
    ],
    videos: [
      ["JFggu73t9gA", "How To Make a Negroni Cocktail Home | Pro | Expert", "Vlad SlickBartender", "4:01"],
      ["Y4LH0FQlU8Q", "Jamie's Classic Cocktails | The Negroni", "Jamie Oliver", "3:09"],
      ["nh_3suGRbN8", "How to Make a Negroni | Cocktail Recipes", "Howcast", "3:37"]
    ]
  },
  {
    id: "new-york-sour", kind: "drinks", course: "Tart and layered",
    title: "New York sour",
    intro: "A bourbon sour with a band of red wine floating on top. It looks like bar work, but the trick is just a spoon. No egg needed.",
    photo: { src: "img/new-york-sour.jpg", focus: "50% 60%", alt: "Layered amber and red cocktail with foam and a dried citrus slice, in sunlight", by: "mae black", link: "https://unsplash.com/photos/a-small-glass-with-a-orange-slice-in-it-RTjwzhkoJqo", note: "Pictured with egg-white foam, which this recipe leaves out" },
    facts: [["Time", "5 min"], ["Glass", "Rocks, over fresh ice"], ["Strength", "1.5 to 2 standard drinks"]],
    makes: [1, "drink", "drinks"],
    versions: [
      {
        name: "Classic",
        items: [
          [60, "ml", "bourbon", 1],
          [30, "ml", "lemon juice, freshly squeezed and strained"],
          [22.5, "ml", "simple syrup or maple syrup"],
          [15, "ml", "dry red wine, to float", 1],
          [null, "", "ice, for shaking and serving"],
          [1, "", "strip of lemon peel, to garnish"]
        ],
        steps: [
          "Measure the bourbon, lemon juice and syrup into a shaker.",
          "Fill the shaker two-thirds full with ice and shake hard for 15 seconds, until frosted.",
          "Fill a rocks glass with fresh ice and strain the drink in. Leave about 1.5 cm free at the top.",
          "Hold a spoon upside down just above the surface, with its tip touching the inside of the glass.",
          "Pour the wine very slowly over the back of the spoon, so it spreads and settles as a red layer.",
          "Squeeze the lemon peel over the glass to spray its oils, then drop it in. Serve without stirring."
        ]
      }
    ],
    tools: ["Cocktail shaker or large jar with a tight lid", "Jigger or measuring spoons", "Strainer", "Spoon", "Citrus juicer"],
    guide: [
      ["Bourbon", "Any mid-priced bottle works. One around 45% stands up best to the lemon. Rye makes a drier, spicier drink."],
      ["Red wine", "Use a dry, fruity red you would happily drink, such as Malbec, Merlot or Shiraz. You need only a tablespoon, so open the bottle you are serving with dinner."],
      ["Lemon juice", "Squeeze it the same day. One medium lemon gives roughly enough for one or two drinks."],
      ["Syrup", "Stir equal weights of sugar and hot water until clear. Maple syrup works straight from the bottle and suits the bourbon."]
    ],
    notes: [
      ["If the wine sinks", "Pour more slowly and closer to the surface. The layer holds because the sweet drink below is denser than dry wine, so avoid sweet reds."],
      ["Making several", "Mix the bourbon, lemon and syrup a few hours ahead and chill. Shake two at a time with ice, then float the wine in front of your guests."],
      ["Adjusting the taste", "Too sharp? Add 5 ml of syrup. Too sweet? Add 5 ml of lemon. Taste before the wine goes on."]
    ],
    videos: [
      ["Ufj528irxvc", "How to Make a New York Sour - Liquor.com", "Liquor.com", "1:36"],
      ["yDBQxy9Hw1c", "New York Sour Cocktail Recipe", "Steve the Bartender", "3:02"],
      ["D-hCgKtMIAQ", "Making a New York Sour!", "Anders Erickson", "7:24"]
    ]
  },
  {
    id: "old-fashioned", kind: "drinks", course: "Strong and smooth",
    title: "Old fashioned",
    intro: "Bourbon, a touch of sweetness and bitters, stirred cold over one big cube. Maple syrup dissolves instantly and suits the whiskey.",
    photo: { src: "img/old-fashioned.jpg", focus: "50% 22%", alt: "Amber cocktail with ice and a curl of orange peel in a rocks glass on a wooden table", by: "Tomi Saputra", link: "https://unsplash.com/photos/a-dark-amber-cocktail-with-orange-peel-garnish-NFaDWUXM3mU" },
    facts: [["Time", "3 min"], ["Glass", "Rocks, one large cube"], ["Strength", "1.5 to 2 standard drinks"]],
    makes: [1, "drink", "drinks"],
    versions: [
      {
        name: "Maple",
        items: [
          [60, "ml", "bourbon", 1],
          [5, "ml", "maple syrup"],
          [2, "dashes", "Angostura bitters"],
          [null, "", "one large ice cube per glass, or a few regular ones"],
          [1, "", "wide strip of orange peel, to garnish"]
        ],
        steps: [
          "Pour the maple syrup and bitters into a rocks glass. Add the bourbon and stir until blended.",
          "Add the ice and stir gently for 20 to 30 seconds, until the glass feels very cold.",
          "Taste. If it is too strong, stir for another 10 seconds to melt a little more ice.",
          "Hold the orange peel over the glass, coloured side down, and squeeze to spray its oils on the surface.",
          "Rub the peel around the rim and drop it in."
        ]
      },
      {
        name: "Classic sugar",
        items: [
          [60, "ml", "bourbon", 1],
          [5, "g", "sugar, about 1 tsp or 1 cube"],
          [2, "dashes", "Angostura bitters"],
          [5, "ml", "water"],
          [null, "", "one large ice cube per glass, or a few regular ones"],
          [1, "", "wide strip of orange peel, to garnish"]
        ],
        steps: [
          "Put the sugar in a rocks glass. Add the bitters and water, then crush and stir until the sugar has mostly dissolved.",
          "Pour in the bourbon and stir again.",
          "Add the ice and stir gently for 20 to 30 seconds, until the glass feels very cold.",
          "Hold the orange peel over the glass, coloured side down, and squeeze to spray its oils on the surface.",
          "Rub the peel around the rim and drop it in."
        ]
      }
    ],
    tools: ["Rocks glass", "Jigger or measuring spoons", "Long spoon", "Vegetable peeler"],
    guide: [
      ["Bourbon", "This drink is almost all whiskey, so use one you enjoy on its own. Around 45% holds up well as the ice melts. Rye makes it drier and spicier."],
      ["Maple syrup", "Use pure syrup. Dark syrup gives the most flavour. Start with 5 ml, since it is easier to add than to take away."],
      ["Bitters", "Angostura is the standard, sold in most grocery stores. One small bottle lasts for years."],
      ["Orange", "Choose a firm, unwaxed orange and take only the coloured peel. The white pith is bitter."]
    ],
    notes: [
      ["Why stir", "Shaking clouds the drink and waters it down quickly. Stirring keeps it clear, silky and strong."],
      ["For a group", "Mix 480 ml bourbon, 40 ml maple syrup and 16 dashes of bitters for eight. Pour over ice and stir each glass before serving."],
      ["Easy upgrade", "Freeze water in a silicone mould for large cubes. They look better and melt more slowly."]
    ],
    videos: [
      ["pdcrJ5V7YKM", "How I Make an Old Fashioned | the ONE cocktail you must know", "Anders Erickson", "5:32"],
      ["MnEQpNUYhGE", "Old Fashioned Cocktail", "Preppy Kitchen", "4:29"],
      ["9KbmOyGOQVA", "How I Perfected My Old Fashioned (5 Simple Tips)", "Steve the Bartender", "5:55"]
    ]
  },
  {
    id: "gold-rush", kind: "drinks", course: "Honey and lemon",
    title: "Gold rush",
    intro: "A whiskey sour made with honey instead of sugar. Three ingredients, no egg, and a rounder, richer taste. Created by T.J. Siegal at New York’s Milk & Honey bar.",
    photo: { src: "img/gold-rush.jpg", focus: "50% 8%", alt: "Pale gold cocktail in a cut-crystal glass with a lemon twist, on a small wooden board", by: "Jonathan Borba", link: "https://unsplash.com/photos/a-glass-of-lemonade-sitting-on-top-of-a-table-YlAvkvZ-3jc", note: "Pictured: a similar lemon drink" },
    facts: [["Time", "5 min"], ["Glass", "Rocks, over fresh ice"], ["Strength", "1.5 to 2 standard drinks"]],
    makes: [1, "drink", "drinks"],
    versions: [
      {
        name: "Classic",
        items: [
          [60, "ml", "bourbon", 1],
          [22.5, "ml", "lemon juice, freshly squeezed and strained"],
          [22.5, "ml", "honey syrup, 3 parts honey to 1 part hot water"],
          [null, "", "ice, for shaking and serving"],
          [1, "", "strip of lemon peel, to garnish"]
        ],
        steps: [
          "Make the honey syrup: stir 3 tbsp honey with 1 tbsp hot water until loose and smooth, then let it cool. This is enough for two drinks.",
          "Measure the bourbon, lemon juice and honey syrup into a shaker.",
          "Fill the shaker two-thirds full with ice and shake hard for 15 to 20 seconds, until frosted.",
          "Fill a rocks glass with fresh ice and strain the drink in.",
          "Squeeze the lemon peel over the glass to spray its oils, then drop it in."
        ]
      }
    ],
    tools: ["Cocktail shaker or large jar with a tight lid", "Jigger or measuring spoons", "Strainer", "Citrus juicer"],
    guide: [
      ["Bourbon", "Any mid-priced bottle works, including the one you use for a New York sour or an old fashioned."],
      ["Honey", "A mild honey such as clover keeps the drink balanced. Wildflower is stronger and more floral. Buckwheat can take over."],
      ["Honey syrup", "Plain honey seizes up on ice, so always loosen it with hot water first. The syrup keeps for about two weeks in the fridge."],
      ["Lemon juice", "Squeeze it the same day. One medium lemon is usually enough for two drinks."]
    ],
    notes: [
      ["Adjusting the taste", "Lemons and honey vary. Too sharp? Add 5 ml of honey syrup. Too sweet? Add 5 ml of lemon."],
      ["For a group", "Mix the bourbon, lemon and honey syrup a few hours ahead and chill. Shake two drinks at a time with ice."],
      ["Same drink, other bottles", "Use gin instead of bourbon for a Bee’s Knees. A splash of smoky Scotch on top takes it towards a Penicillin."]
    ],
    videos: [
      ["Sd_J_Oky-wU", "GOLD RUSH - Whiskey Sour x Bees Knees (ONLY 3-ingredients!)", "Steve the Bartender", "4:37"],
      ["cw1auKW__v4", "Gold Rush 2 Ways Plus An Easy Hack For Your Sours", "The Educated Barfly", "8:47"],
      ["im0VofhqeZI", "How to Make a Gold Rush Cocktail | Whiskey Guide", "Howcast", "1:48"]
    ]
  }
];
