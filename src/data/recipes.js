const recipes = [
  {
    id: 'chicken-adobo',
    name: 'Chicken Adobo',
    category: 'Main Dish',
    difficulty: 'Easy',
    cookTime: '45 minutes',
    servings: 4,
    image: '/images/chicken-adobo.png',
    description:
      'A classic Filipino dish of chicken braised in soy sauce, vinegar, garlic, and bay leaves—savory, tangy, and comforting.',
    tags: ['chicken', 'stew', 'classic'],
    nutrition: {
      calories: 380,
      protein: 32,
      carbs: 6,
      fat: 24,
    },
    ingredients: [
      '1 kg chicken, bone-in pieces',
      '1/2 cup soy sauce',
      '1/3 cup cane vinegar',
      '1 head garlic, crushed',
      '1 onion, sliced',
      '3 bay leaves',
      '1 tsp whole peppercorns',
      '1 tbsp brown sugar (optional)',
      '1 cup water',
      '2 tbsp cooking oil',
      'Salt to taste'
    ],
    steps: [
      'In a bowl, combine chicken, soy sauce, half of the garlic, and peppercorns. Marinate for at least 30 minutes.',
      'Heat oil in a pot. Sauté remaining garlic and onion until fragrant.',
      'Add marinated chicken (reserve the marinade) and sear until lightly browned.',
      'Pour in the reserved marinade, vinegar, water, and bay leaves. Do not stir until the vinegar boils.',
      'Lower the heat, cover, and simmer for 25–30 minutes or until chicken is tender and sauce is reduced.',
      'Season with sugar and salt to balance the flavors.',
      'Serve hot with steamed rice.'
    ]
  },
  {
    id: 'pork-adobo',
    name: 'Pork Adobo',
    category: 'Main Dish',
    difficulty: 'Easy',
    cookTime: '1 hour',
    servings: 4,
    image: '/images/pork-adobo.png',
    description:
      'Rich and savory pork belly simmered slowly in adobo sauce until tender and flavorful.',
    tags: ['pork', 'comfort food'],
    nutrition: {
      calories: 450,
      protein: 28,
      carbs: 5,
      fat: 34,
    },
    ingredients: [
      '1 kg pork belly, cut into cubes',
      '1/2 cup soy sauce',
      '1/2 cup vinegar',
      '1 head garlic, crushed',
      '1 onion, sliced',
      '2 bay leaves',
      '1 tsp whole peppercorns',
      '1 1/2 cups water',
      '1 tbsp brown sugar (optional)'
    ],
    steps: [
      'Combine pork, soy sauce, garlic, and peppercorns in a bowl. Marinate for 30 minutes.',
      'Place pork and marinade in a pot. Add water and bay leaves. Bring to a boil.',
      'Lower heat and simmer for 30–40 minutes until pork is tender.',
      'Add vinegar and do not stir until it boils.',
      'Simmer for another 10–15 minutes until the sauce thickens.',
      'Season with sugar and adjust taste. Serve with rice.'
    ]
  },
  {
    id: 'pork-sinigang',
    name: 'Pork Sinigang',
    category: 'Main Dish',
    difficulty: 'Medium',
    cookTime: '1 hour',
    servings: 5,
    image: '/images/pork-sinigang.png',
    description:
      'A sour tamarind-based soup loaded with pork, vegetables, and a comforting savory broth.',
    tags: ['soup', 'sour', 'comfort'],
    nutrition: {
      calories: 320,
      protein: 26,
      carbs: 10,
      fat: 18,
    },
    ingredients: [
      '1 kg pork ribs or belly, cut into chunks',
      '2 tomatoes, quartered',
      '1 onion, quartered',
      '1 radish (labanos), sliced',
      '8 okra pieces',
      '1 cup string beans, cut',
      '2 pieces taro (gabi), cubed',
      'Kangkong leaves',
      'Tamarind mix or fresh tamarind to taste',
      'Fish sauce and salt to taste',
      '8 cups water'
    ],
    steps: [
      'In a pot, boil pork with onion and tomatoes until tender, skimming off scum.',
      'Add gabi and cook until soft to naturally thicken the broth.',
      'Add radish, okra, and string beans. Simmer for 5–7 minutes.',
      'Season with tamarind mix or fresh tamarind juice until pleasantly sour.',
      'Add fish sauce and salt to taste.',
      'Add kangkong leaves last and turn off heat. Serve hot with rice.'
    ]
  },
  {
    id: 'beef-kare-kare',
    name: 'Beef Kare-Kare',
    category: 'Main Dish',
    difficulty: 'Challenging',
    cookTime: '2 hours',
    servings: 6,
    image: '/images/beef-kare-kare.png',
    description:
      'A festive peanut-based stew with tender beef, eggplant, banana blossom, and string beans served with bagoong.',
    tags: ['beef', 'peanut stew', 'fiesta'],
    nutrition: {
      calories: 520,
      protein: 32,
      carbs: 18,
      fat: 34,
    },
    ingredients: [
      '1 kg beef shank or oxtail',
      '1 banana blossom, sliced',
      '1 eggplant, sliced',
      '1 bunch string beans, cut',
      '1 small pechay bunch',
      '1/2 cup peanut butter',
      '1/4 cup ground toasted rice',
      '1 onion, chopped',
      '4 cloves garlic, minced',
      'Annatto (atsuete) seeds or powder for color',
      'Fish sauce, salt, and pepper to taste',
      'Bagoong alamang for serving'
    ],
    steps: [
      'Boil beef until tender, saving the broth.',
      'In another pan, sauté garlic and onion, then add annatto for color.',
      'Add peanut butter and some beef broth to create a smooth sauce.',
      'Stir in ground toasted rice to thicken.',
      'Add cooked beef and more broth as needed and simmer.',
      'Blanch vegetables separately until just cooked.',
      'Arrange beef and vegetables on a platter and pour over the peanut sauce.',
      'Serve with bagoong on the side.'
    ]
  },
  {
    id: 'chicken-tinola',
    name: 'Chicken Tinola',
    category: 'Main Dish',
    difficulty: 'Easy',
    cookTime: '45 minutes',
    servings: 4,
    image: '/images/chicken-tinola.png',
    description:
      'A gingery chicken soup with green papaya and malunggay leaves, perfect for rainy days.',
    tags: ['chicken', 'soup', 'comfort'],
    nutrition: {
      calories: 300,
      protein: 26,
      carbs: 8,
      fat: 16,
    },
    ingredients: [
      '1 kg chicken, cut into serving pieces',
      '1 small green papaya or sayote, sliced',
      '1 thumb ginger, sliced',
      '3 cloves garlic, minced',
      '1 onion, sliced',
      'Malunggay or chili leaves',
      'Fish sauce and pepper to taste',
      '6 cups water'
    ],
    steps: [
      'Sauté garlic, onion, and ginger until fragrant.',
      'Add chicken pieces and cook until lightly browned.',
      'Season with fish sauce, then pour in water. Simmer until chicken is tender.',
      'Add papaya or sayote and cook until soft.',
      'Season with pepper and adjust salt.',
      'Add malunggay leaves, simmer for 1 minute, then turn off heat and serve.'
    ]
  },
  {
    id: 'bicol-express',
    name: 'Bicol Express',
    category: 'Main Dish',
    difficulty: 'Medium',
    cookTime: '45 minutes',
    servings: 4,
    image: '/images/bicol-express.png',
    description:
      'Spicy pork cooked in coconut milk with chilies, inspired by the flavors of Bicol.',
    tags: ['spicy', 'coconut milk', 'pork'],
    nutrition: {
      calories: 430,
      protein: 25,
      carbs: 7,
      fat: 34,
    },
    ingredients: [
      '800 g pork belly, sliced',
      '1 onion, chopped',
      '4 cloves garlic, minced',
      '2 cups coconut milk',
      '1 cup coconut cream',
      'Green chilies (siling haba) and red chilies to taste',
      'Fish sauce and pepper to taste'
    ],
    steps: [
      'Sauté garlic and onion in a pan until fragrant.',
      'Add pork and cook until lightly browned and fat renders.',
      'Pour in coconut milk and simmer until pork is tender.',
      'Add chilies and coconut cream. Simmer until the sauce thickens and becomes rich.',
      'Season with fish sauce and pepper. Serve with rice.'
    ]
  },
  {
    id: 'halo-halo',
    name: 'Halo-Halo',
    category: 'Dessert',
    difficulty: 'Easy',
    cookTime: '20 minutes',
    servings: 2,
    image: '/images/halo-halo.png',
    description:
      'A colorful shaved-ice dessert layered with sweet beans, fruits, leche flan, and ice cream.',
    tags: ['cold dessert', 'summer'],
    nutrition: {
      calories: 420,
      protein: 8,
      carbs: 80,
      fat: 10,
    },
    ingredients: [
      'Shaved ice',
      'Evaporated milk',
      'Sweetened bananas, beans, and jackfruit',
      'Nata de coco and kaong',
      'Leche flan slices',
      'Ube halaya',
      'Scoops of ice cream'
    ],
    steps: [
      'In a tall glass, layer sweetened fruits, beans, nata de coco, and kaong.',
      'Fill the glass with shaved ice.',
      'Pour evaporated milk over the ice.',
      'Top with leche flan, ube halaya, and ice cream.',
      'Serve immediately and mix well before eating.'
    ]
  },
  {
    id: 'leche-flan',
    name: 'Leche Flan',
    category: 'Dessert',
    difficulty: 'Medium',
    cookTime: '1 hour',
    servings: 8,
    image: '/images/leche-flan.png',
    description:
      'Silky steamed custard topped with caramel, a Filipino party favorite.',
    tags: ['custard', 'sweet'],
    nutrition: {
      calories: 310,
      protein: 7,
      carbs: 40,
      fat: 14,
    },
    ingredients: [
      '10 egg yolks',
      '1 can (390 g) condensed milk',
      '1 can (370 ml) evaporated milk',
      '1 tsp vanilla extract',
      '1/2 cup sugar for caramel'
    ],
    steps: [
      'Heat sugar in a llanera or round pan over low heat until melted and golden. Swirl to coat the bottom then let cool.',
      'In a bowl, gently whisk egg yolks, condensed milk, evaporated milk, and vanilla. Avoid creating bubbles.',
      'Strain the mixture and pour into the caramel-lined mold.',
      'Cover with foil and steam over low heat for 30–40 minutes or until set.',
      'Cool completely, then chill before unmolding onto a plate.'
    ]
  },
  {
    id: 'turon',
    name: 'Turon (Banana Lumpia)',
    category: 'Street Food',
    difficulty: 'Easy',
    cookTime: '30 minutes',
    servings: 6,
    image: '/images/turon.png',
    description:
      'Crispy fried spring rolls filled with saba banana and jackfruit, coated in caramelized sugar.',
    tags: ['snack', 'fried', 'banana'],
    nutrition: {
      calories: 220,
      protein: 3,
      carbs: 40,
      fat: 6,
    },
    ingredients: [
      '6 saba bananas, sliced lengthwise',
      'Lumpia wrappers',
      'Jackfruit strips (langka)',
      'Brown sugar',
      'Cooking oil for frying'
    ],
    steps: [
      'Roll banana slices in brown sugar.',
      'Place banana and a strip of jackfruit on a lumpia wrapper and roll tightly, sealing the edge with water.',
      'Heat oil in a pan. Sprinkle some sugar into the oil to caramelize.',
      'Fry turon until golden and sugar has coated the wrapper.',
      'Drain excess oil and serve warm.'
    ]
  },
  {
    id: 'banana-cue',
    name: 'Banana Cue',
    category: 'Street Food',
    difficulty: 'Easy',
    cookTime: '20 minutes',
    servings: 4,
    image: '/images/banana-cue.png',
    description:
      'Deep-fried caramelized saba bananas on skewers, a popular Filipino merienda.',
    tags: ['banana', 'snack', 'sweet'],
    nutrition: {
      calories: 260,
      protein: 2,
      carbs: 50,
      fat: 6,
    },
    ingredients: [
      '8 saba bananas, whole and peeled',
      '1 cup brown sugar',
      '2 cups cooking oil',
      'Bamboo skewers'
    ],
    steps: [
      'Heat oil in a deep pan.',
      'Add brown sugar and let it start to dissolve.',
      'Add bananas and fry, turning occasionally, until sugar caramelizes and coats the bananas.',
      'Remove bananas, skewer them, and serve warm.'
    ]
  },
  {
    id: 'kwek-kwek',
    name: 'Kwek-Kwek',
    category: 'Street Food',
    difficulty: 'Easy',
    cookTime: '30 minutes',
    servings: 4,
    image: '/images/kwek-kwek.png',
    description:
      'Orange-battered quail eggs deep-fried until crunchy, served with a sweet and sour dipping sauce.',
    tags: ['fried', 'street food', 'eggs'],
    nutrition: {
      calories: 280,
      protein: 9,
      carbs: 24,
      fat: 16,
    },
    ingredients: [
      '24 quail eggs, boiled and peeled',
      '1 cup flour',
      '1/2 cup cornstarch',
      '1 tsp baking powder',
      '1 tsp annatto powder',
      'Salt and pepper',
      'Water',
      'Oil for frying'
    ],
    steps: [
      'In a bowl, mix flour, cornstarch, baking powder, annatto powder, salt, and pepper.',
      'Add water gradually to form a thick batter.',
      'Coat the quail eggs with batter.',
      'Deep-fry until crispy and orange.',
      'Serve with vinegar or sweet and sour sauce.'
    ]
  },
  {
    id: 'arroz-caldo',
    name: 'Arroz Caldo',
    category: 'Breakfast',
    difficulty: 'Easy',
    cookTime: '1 hour',
    servings: 4,
    image: '/images/arosz-caldo.png',
    description:
      'Comforting rice porridge with chicken and ginger, topped with toasted garlic and egg.',
    tags: ['porridge', 'breakfast'],
    nutrition: {
      calories: 330,
      protein: 20,
      carbs: 40,
      fat: 10,
    },
    ingredients: [
      '1 cup glutinous rice, rinsed',
      '500 g chicken, cut into pieces',
      '1 thumb ginger, julienned',
      '1 onion, chopped',
      '4 cloves garlic, minced',
      '6–7 cups water or broth',
      'Fish sauce, salt, and pepper',
      'Boiled eggs, calamansi, spring onions, and toasted garlic for topping'
    ],
    steps: [
      'Sauté garlic, onion, and ginger until fragrant.',
      'Add chicken and cook until lightly browned.',
      'Add rice and stir to coat with flavors.',
      'Pour in water or broth and bring to a boil.',
      'Lower heat and simmer, stirring occasionally, until rice breaks down and porridge thickens.',
      'Season with fish sauce, salt, and pepper.',
      'Serve hot topped with egg, calamansi, spring onions, and toasted garlic.'
    ]
  },
  {
    id: 'garlic-fried-rice',
    name: 'Garlic Fried Rice (Sinangag)',
    category: 'Breakfast',
    difficulty: 'Easy',
    cookTime: '20 minutes',
    servings: 3,
    image: '/images/garlic fried rice sinangag.png',
    description:
      'Simple garlicky fried rice usually served with tapsilog, longsilog, or any silog combo.',
    tags: ['rice', 'breakfast'],
    nutrition: {
      calories: 260,
      protein: 5,
      carbs: 45,
      fat: 6,
    },
    ingredients: [
      '4 cups day-old cooked rice',
      '1 head garlic, minced',
      '2 tbsp oil',
      'Salt and pepper',
      'Spring onions (optional)'
    ],
    steps: [
      'Break up cold rice to remove clumps.',
      'Heat oil in a wok and sauté garlic until golden and fragrant.',
      'Add rice and toss well, cooking until heated through.',
      'Season with salt and pepper.',
      'Garnish with spring onions if desired and serve.'
    ]
  },
  {
    id: 'bibingka',
    name: 'Bibingka',
    category: 'Dessert',
    difficulty: 'Medium',
    cookTime: '1 hour',
    servings: 6,
    image: '/images/bibingka.png',
    description:
      'Soft rice cake traditionally baked in clay pots, often enjoyed during Christmas season.',
    tags: ['rice cake', 'baked'],
    nutrition: {
      calories: 290,
      protein: 7,
      carbs: 48,
      fat: 8,
    },
    ingredients: [
      '1 cup rice flour',
      '1/2 cup all-purpose flour',
      '1 cup coconut milk',
      '3/4 cup sugar',
      '2 eggs',
      '2 tsp baking powder',
      'Banana leaves, salted egg slices, and cheese for topping'
    ],
    steps: [
      'Preheat oven to 180°C. Line pans with banana leaves.',
      'Whisk eggs and sugar, then add coconut milk.',
      'Sift in flours and baking powder, mixing into a smooth batter.',
      'Pour into prepared pans and top with salted egg and cheese.',
      'Bake for 20–25 minutes or until set and lightly browned.'
    ]
  },
  {
    id: 'buko-pandan',
    name: 'Buko Pandan',
    category: 'Dessert',
    difficulty: 'Easy',
    cookTime: '30 minutes',
    servings: 6,
    image: '/images/buko-pandan.png',
    description:
      'Creamy dessert made with young coconut, pandan-flavored gelatin, and sweetened cream.',
    tags: ['chilled dessert'],
    nutrition: {
      calories: 340,
      protein: 4,
      carbs: 40,
      fat: 18,
    },
    ingredients: [
      '2 cups young coconut strips',
      'Pandan-flavored gelatin, cubed',
      '1 cup all-purpose cream',
      '1 cup condensed milk',
      'Sago pearls (optional)'
    ],
    steps: [
      'Prepare pandan gelatin according to package instructions and cut into cubes.',
      'In a bowl, combine coconut strips, gelatin, cream, condensed milk, and sago.',
      'Chill for at least 1 hour before serving.'
    ]
  },
  {
    id: 'cassava-cake',
    name: 'Cassava Cake',
    category: 'Dessert',
    difficulty: 'Medium',
    cookTime: '1 hour 15 minutes',
    servings: 8,
    image: '/images/cassava-cake.png',
    description:
      'Baked grated cassava with coconut milk and a rich custard topping.',
    tags: ['baked', 'cassava'],
    nutrition: {
      calories: 360,
      protein: 5,
      carbs: 55,
      fat: 14,
    },
    ingredients: [
      '1 kg grated cassava',
      '1 can condensed milk',
      '1 can coconut milk',
      '2 eggs',
      '1/2 cup sugar',
      'Grated cheese for topping'
    ],
    steps: [
      'Preheat oven to 180°C and grease a baking dish.',
      'In a bowl, mix cassava, condensed milk, coconut milk, eggs, and sugar.',
      'Pour into the baking dish and bake for 45 minutes.',
      'Top with cheese and additional condensed milk if desired, then bake until golden.',
      'Cool slightly before slicing.'
    ]
  },
  {
    id: 'pinakbet',
    name: 'Pinakbet',
    category: 'Vegetable',
    difficulty: 'Medium',
    cookTime: '40 minutes',
    servings: 4,
    image: '/images/pinakbet.png',
    description:
      'A medley of sautéed vegetables flavored with bagoong, a Ilocano favorite.',
    tags: ['vegetable', 'healthy'],
    nutrition: {
      calories: 210,
      protein: 10,
      carbs: 18,
      fat: 10,
    },
    ingredients: [
      'Ampalaya (bitter gourd), sliced',
      'Eggplant, sliced',
      'Okra',
      'Squash cubes',
      'String beans',
      'Tomatoes and onion',
      'Pork belly (optional)',
      'Bagoong alamang',
      'Water and pepper'
    ],
    steps: [
      'Sauté garlic, onion, and tomatoes.',
      'Add pork belly and cook until lightly browned.',
      'Add squash and a bit of water, simmering until slightly tender.',
      'Add remaining vegetables and bagoong.',
      'Simmer until vegetables are cooked but not mushy. Adjust seasoning.'
    ]
  },
  {
    id: 'laing',
    name: 'Laing',
    category: 'Vegetable',
    difficulty: 'Medium',
    cookTime: '1 hour',
    servings: 4,
    image: '/images/laing.png',
    description:
      'Dried taro leaves cooked slowly in coconut milk with chilies and dried fish or meat.',
    tags: ['spicy', 'coconut milk', 'vegetable'],
    nutrition: {
      calories: 280,
      protein: 9,
      carbs: 16,
      fat: 20,
    },
    ingredients: [
      'Dried taro leaves',
      '2 cups coconut milk',
      '1 cup coconut cream',
      'Dried fish or pork (optional)',
      'Onion, garlic, and ginger',
      'Chilies',
      'Salt and pepper'
    ],
    steps: [
      'In a pot, arrange taro leaves without stirring once coconut milk is added to avoid itchiness.',
      'Pour coconut milk, add aromatics, meat, and chilies.',
      'Simmer gently without stirring until leaves soften.',
      'Add coconut cream and continue cooking until oil starts to separate.',
      'Season and serve with rice.'
    ]
  },
  {
    id: 'inihaw-na-bangus',
    name: 'Inihaw na Bangus',
    category: 'Seafood',
    difficulty: 'Medium',
    cookTime: '50 minutes',
    servings: 4,
    image: '/images/inihaw-na-bangus.png',
    description:
      'Grilled milkfish stuffed with tomatoes and onions, perfect with dipping sauce.',
    tags: ['grilled', 'fish'],
    nutrition: {
      calories: 330,
      protein: 28,
      carbs: 4,
      fat: 22,
    },
    ingredients: [
      '1 large bangus, cleaned and butterflied',
      'Tomatoes and onions, chopped',
      'Calamansi juice',
      'Salt and pepper',
      'Banana leaves or foil for wrapping'
    ],
    steps: [
      'Season fish with calamansi juice, salt, and pepper.',
      'Stuff cavity with tomatoes and onions.',
      'Wrap in banana leaves or foil.',
      'Grill over medium heat, turning occasionally, until cooked through.',
      'Serve with soy-calamansi dipping sauce.'
    ]
  },
  {
    id: 'adobong-pusit',
    name: 'Adobong Pusit',
    category: 'Seafood',
    difficulty: 'Easy',
    cookTime: '30 minutes',
    servings: 4,
    image: '/images/adobong-pusit.png',
    description:
      'Squid cooked in a tangy adobo-style sauce with its own ink for extra flavor.',
    tags: ['squid', 'stew'],
    nutrition: {
      calories: 260,
      protein: 27,
      carbs: 5,
      fat: 12,
    },
    ingredients: [
      '800 g squid, cleaned and sliced',
      '1/4 cup vinegar',
      '1/4 cup soy sauce',
      '1 onion, sliced',
      '4 cloves garlic, minced',
      'Bay leaves and peppercorns'
    ],
    steps: [
      'Sauté garlic and onion in a pan.',
      'Add squid and cook briefly until it changes color.',
      'Pour in soy sauce, vinegar, and squid ink if available.',
      'Add bay leaves and peppercorns and simmer for 10–15 minutes.',
      'Avoid overcooking to keep squid tender.'
    ]
  },
  {
    id: 'champorado',
    name: 'Champorado',
    category: 'Breakfast',
    difficulty: 'Easy',
    cookTime: '45 minutes',
    servings: 4,
    image: '/images/champorado.png',
    description:
      'Thick chocolate rice porridge usually enjoyed with milk and tuyo.',
    tags: ['chocolate', 'porridge'],
    nutrition: {
      calories: 340,
      protein: 7,
      carbs: 70,
      fat: 5,
    },
    ingredients: [
      '1 cup glutinous rice',
      '4 cups water',
      '1/2 cup tablea or cocoa powder',
      'Sugar to taste',
      'Evaporated or condensed milk for topping'
    ],
    steps: [
      'Cook rice in water until soft and porridge-like.',
      'Dissolve tablea or cocoa in a bit of hot water then add to the pot.',
      'Sweeten with sugar and simmer until thick.',
      'Serve in bowls with milk on top.'
    ]
  }
]

export default recipes
