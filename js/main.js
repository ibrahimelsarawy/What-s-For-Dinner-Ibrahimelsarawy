const meals = [
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "images/meal1.avif",
    rating: 4.5,
    reviews: 156,
    prep: "20 min",
    cook: "35 min",
    servings: "2 People",
    badge: "Easy",
    badge1: "Mediterranean",
    nutrition: {
      calories: "450 kcal",
      protein: "18g",
      carbs: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg",
    },
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
    ],
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "images/meal13.avif",
    rating: 4.7,
    reviews: 312,
    prep: "15 min",
    cook: "25 min",
    servings: "4 people",
    badge: "Intermediate",
    badge1: "Asian",
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "22g",
      fat: "26g",
      fiber: "5g",
      sodium: "890mg",
    },
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Heat curry paste for 1 minute.",
      "Add half the coconut milk and mix.",
      "Add chicken and cook 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and sugar.",
      "Simmer 15–20 minutes.",
      "Stir in Thai basil and serve.",
    ],
    tips: [
      "Adjust spice level with curry paste",
      "Add vegetables in stages",
      "Thai basil is essential for flavor",
      "Use full-fat coconut milk for creamy texture",
    ],
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "images/meal12.avif",
    rating: 4.6,
    reviews: 421,
    prep: "15 min",
    cook: "20 min",
    servings: "4 people",
    badge: "Easy",
    badge1: "American",
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg",
    },
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments",
    ],
    instructions: [
      "Form beef into 4 patties.",
      "Season generously with salt and pepper.",
      "Cook patties 4–5 minutes per side.",
      "Add cheese and melt.",
      "Toast burger buns.",
      "Assemble with lettuce, tomato, onion, pickles, and sauce.",
    ],
    tips: [
      "Don't press patties while cooking",
      "Indent center to keep shape",
      "Let patties rest before serving",
      "Toast buns for better texture",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    image: "images/meal7.avif",
    rating: 4.7,
    reviews: 389,
    prep: "20 min",
    cook: "30 min",
    servings: "4 people",
    badge: "Intermediate",
    badge1: "Asian",
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      carbs: "24g",
      fat: "22g",
      fiber: "4g",
      sodium: "760mg",
    },
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in yogurt and 1 tbsp tikka paste for 30 minutes.",
      "Cook chicken in a pan until browned, then set aside.",
      "Sauté onion until soft, then add garlic and ginger.",
      "Add remaining tikka paste and tomatoes, simmer 10 minutes.",
      "Add coconut cream and remaining yogurt, then return chicken.",
      "Simmer 15 minutes until sauce thickens. Garnish with cilantro.",
    ],
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice by increasing or reducing tikka paste",
      "Serve with naan and basmati rice",
    ],
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    image: "images/meal14.avif",
    rating: 4.9,
    reviews: 512,
    prep: "90 min",
    cook: "12 min",
    servings: "2 people",
    badge: "Intermediate",
    badge1: "Italian",
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbs: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg",
    },
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "images/meal10.avif",
    rating: 4.8,
    reviews: 234,
    prep: "15 min",
    cook: "20 min",
    servings: "4 people",
    badge: "Easy",
    badge1: "Italian",
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg",
    },
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Cook spaghetti in salted boiling water until al dente.",
      "Crisp pancetta in a skillet for 5–7 minutes.",
      "Whisk eggs, Pecorino, Parmesan, and black pepper.",
      "Reserve 1 cup of pasta water and drain spaghetti.",
      "Remove skillet from heat, add pasta, then pour egg mixture and toss quickly.",
      "Adjust creaminess with pasta water. Serve with extra cheese and pepper.",
    ],
    tips: [
      "Use room-temperature eggs for smoother sauce",
      "Toss quickly to avoid scrambling the eggs",
      "Pasta water is key for creaminess",
      "Always use freshly grated cheese",
      "Authentic carbonara never uses cream",
    ],
  },
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "images/salaedmeal.avif",
    rating: 4.4,
    reviews: 198,
    prep: "15 min",
    cook: "0 min",
    servings: "2 people",
    badge: "Easy",
    badge1: "Mediterranean",

    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbs: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },

    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],

    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper.",
    ],

    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve",
    ],
  },
  {
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    image: "images/Beef Tacos.avif",
    rating: 4.6,
    reviews: 278,
    prep: "15 min",
    cook: "20 min",
    servings: "4 people",
    badge: "Easy",
    badge1: "American",

    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "32g",
      fat: "20g",
      fiber: "4g",
      sodium: "780mg",
    },

    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],

    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],

    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    image: "images/Shrimp Scampi.avif",
    rating: 4.8,
    reviews: 356,
    prep: "10 min",
    cook: "15 min",
    servings: "2 people",
    badge: "Easy",
    badge1: "Seafood",

    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbs: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg",
    },

    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],

    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately.",
    ],

    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    image: "images/vegtables curry.avif",
    rating: 4.6,
    reviews: 289,
    prep: "20 min",
    cook: "30 min",
    servings: "4 people",
    badge: "Easy",
    badge1: "Asian",

    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbs: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg",
    },

    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],

    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],

    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
  },
  {
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "images/Lasagna Bolognese.avif",
    rating: 4.9,
    reviews: 478,
    prep: "30 min",
    cook: "90 min",
    servings: "4 People",
    badge: "Intermediate",
    badge1: "Italian",

    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbs: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg",
    },

    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],

    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "Layer meat sauce, lasagna sheets, and béchamel in a baking dish. Repeat 3–4 times.",
      "Top with béchamel, mozzarella, and parmesan.",
      "Bake for 45 minutes until golden and bubbly. Rest 10 minutes before serving.",
    ],

    tips: [
      "Make bolognese a day ahead for richer flavor.",
      "Don't skip resting time after baking.",
      "Use fresh pasta sheets for best texture.",
      "Freeze leftovers in individual portions.",
    ],
  },
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    image: "images/Honey Garlic Salmon.avif",
    rating: 4.9,
    reviews: 187,
    prep: "10 min",
    cook: "15 min",
    servings: "2 People",
    badge: "Easy",
    badge1: "Seafood",

    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbs: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg",
    },

    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced",
    ],

    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "Whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a skillet over medium-high heat.",
      "Place salmon skin-side up and cook 4–5 minutes.",
      "Flip salmon, pour sauce, cook another 4–5 minutes.",
      "Garnish with sesame seeds and green onions.",
    ],

    tips: [
      "Don't overcook salmon — keep center slightly pink.",
      "Use wild-caught salmon for best flavor.",
      "Let the sauce caramelize slightly.",
      "Serve with broccoli or asparagus.",
    ],
  },
  {
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    image: "images/Caprese Sandwich.avif",
    rating: 4.5,
    reviews: 189,
    prep: "10 min",
    cook: "5 min",
    servings: "2 people",
    badge: "Easy",
    badge1: "Italian",

    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbs: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },

    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],

    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],

    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
];

function displayMeal(meal) {
  document.getElementById("recipe").innerHTML = `
            <div class="container h-100">
                <div class="row g-0 h-100">
                    <!-- IMAGE SIDE -->
                    <div class="col-lg-4 position-relative">
                        <img class="recipe-image h-100 rounded-2 w-100 object-fit-cover" 
                            src="${meal.image}" alt="${meal.name}">
                        <div class="position-absolute top-0 start-0 m-3 bg-white rounded-pill px-3 py-2 shadow-sm">
                            <div class="d-flex align-items-center gap-2">
                                <i class="fa-solid fa-star text-warning"></i>
                                <span class="rating-average">${
                                  meal.rating
                                }</span>
                                <span class="rating-count">(${
                                  meal.reviews
                                } reviews)</span>
                            </div>
                        </div>
                        <div class="position-absolute bottom-0 start-0 end-0 m-3 bg-white p-3 shadow rounded-4">
                            <div class="row text-center">
                                <div class="col">
                                    <i class="fa-solid fa-clock text-warning fs-4 mb-2"></i>
                                    <p class="text-muted small m-0">Prep Time</p>
                                    <p class="fw-bold m-0 prep-time">${
                                      meal.prep
                                    }</p>
                                </div>
                                <div class="col">
                                    <i class="fa-solid fa-fire-burner text-danger fs-4 mb-2"></i>
                                    <p class="text-muted small m-0">Cook Time</p>
                                    <p class="fw-bold m-0 cook-time">${
                                      meal.cook
                                    }</p>
                                </div>
                                <div class="col">
                                    <i class="fa-solid fa-users text-primary fs-4 mb-2"></i>
                                    <p class="text-muted small m-0">Servings</p>
                                    <p class="fw-bold m-0 servings">${
                                      meal.servings
                                    }</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- CONTENT SIDE -->
                    <div class="col-lg-8 px-5 border pt-5 bg-white rounded-2 py-5 overflow-auto">
                        <div class="d-flex justify-content-between align-items-start flex-column flex-md-row mb-4">
                            <div>
                                <div class="d-flex gap-2 mb-2">
                                    <span class="badge bg-badge badge-text">${
                                      meal.badge
                                    }</span>
                                    <span class="badge bg-badge1 badge1-text">${
                                      meal.badge1
                                    }</span>

                                </div>
                                <h3 class="recipe-name">${meal.name}</h3>
                                <p class="recipe-description">${
                                  meal.description
                                }</p>

                                </div>
                            <div class="d-flex gap-2 mt-3 mt-md-0">
                                <button class="btn btn-light border-0 rounded-3 p-2">
                                    <i class="fa-solid fa-bookmark btn-i"></i>
                                </button>
                                <button class="btn btn-light border-0 rounded-3 p-2">
                                    <i class="fa-solid fa-share-nodes btn-i"></i>
                                </button>
                            </div>
                        </div>

 ${
   parseInt(meal.prep) > 45
     ? `
            <div id="time-warning" class="time-warning mb-4">
              <div class="d-flex align-items-center">
                <i class="fa-solid fa-triangle-exclamation warning-icon me-3"></i>
                <div>
                  <p class="warning-title mb-1">Extended Preparation Time</p>
                  <p class="warning-text m-0">
                    This recipe requires more than 45 minutes to prepare. Plan accordingly!
                  </p>
                </div>
              </div>
            </div>
          `
     : ""
 }
  ${
    parseInt(meal.cook) > 30
      ? `
            <div id="time-warning" class="time-warning mb-4">
              <div class="d-flex align-items-center">
                <i class="fa-solid fa-triangle-exclamation warning-icon me-3"></i>
                <div>
                  <p class="warning-title mb-1">Extended Preparation Time</p>
                  <p class="warning-text m-0">
                    This recipe requires more than 45 minutes to prepare. Plan accordingly!
                  </p>
                </div>
              </div>
            </div>
          `
      : ""
  }
                        <!-- Tabs -->
                        <ul class="nav nav-tabs mb-4" id="recipeTabs" role="tablist">
                            <li class="nav-item">
                                <button class="nav-link text-muted active fw-semibold" data-bs-toggle="tab" data-bs-target="#ingredientsTab">
                                    <i class="fa-solid fa-list-check"></i> Ingredients
                                </button>
                            </li>
                            <li class="nav-item">
                                <button class="nav-link text-muted" data-bs-toggle="tab" data-bs-target="#instructionsTab">
                                    <i class="fa-solid fa-book-open"></i> Instructions
                                </button>
                            </li>
                            <li class="nav-item">
                                <button class="nav-link text-muted" data-bs-toggle="tab" data-bs-target="#nutritionTab">
                                    <i class="fa-solid fa-chart-pie"></i> Nutrition
                                </button>
                            </li>
                            <li class="nav-item">
                                <button class="nav-link text-muted" data-bs-toggle="tab" data-bs-target="#tipsTab">
                                    <i class="fa-solid fa-lightbulb"></i> Chef's Tips
                                </button>
                            </li>
                        </ul>
<hr>
                        <!-- Tabs Content -->
                        <div class="tab-content  ">
                            <!-- Ingredients -->
                           <div class="tab-pane fade show active bg-beag" id="ingredientsTab">
    <ul class="list-unstyled ingredients-list">
        ${(function () {
          let html = "";
          for (let i = 0; i < meal.ingredients.length; i++) {
            html += `
                    <li class="ingredient-item d-flex align-items-start  mb-2">
                        <div class="number-circle">${i + 1}</div>
                        <span>${meal.ingredients[i]}</span>
                    </li>
                `;
          }
          return html;
        })()}
    </ul>
</div>
<!-- Instructions -->

                       <div class="tab-pane fade " id="instructionsTab">
    ${(function () {
      var html = "";
      for (var i = 0; i < meal.instructions.length; i++) {
        html += `
                <div class="d-flex align-items-start mb-3">
                    <div class="step-number">${i + 1}</div>
                    <p class="instruction-text flex-grow-1 pt-2">${
                      meal.instructions[i]
                    }</p>
                </div>
            `;
      }
      return html;
    })()}
</div>
<!-- Nutrition -->
<div class="tab-pane fade" id="nutritionTab">
    <div class="row g-3">
       <!-- Calories -->
<div class="col-12 col-md-6">
  <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-4">
    <div class="d-flex align-items-center">
      <div class="d-flex align-items-center justify-content-center nutrition-icon   bg-orange-light  rounded me-3">
        <i class="fa-solid fa-fire fire "></i>
      </div>
      <span class="text-secondary fw-medium">Calories</span>
    </div>
    <span class="fw-bold fs-5 text-dark">${meal.nutrition.calories}</span>
</div>
</div>

<!-- Protein -->
<div class="col-12 col-md-6">
  <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-4">
    <div class="d-flex align-items-center">
      <div class="d-flex align-items-center justify-content-center bg-Protein-subtle rounded me-3 nutrition-icon bg-orange-light ">
        <i class="fa-solid fa-dumbbell text-primary"></i>
      </div>
      <span class="text-secondary fw-medium">Protein</span>
    </div>
    <span class="fw-bold fs-5 text-dark">${meal.nutrition.protein}</span>
</div>
</div>

<!-- Carbs -->
<div class="col-12 col-md-6">
  <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-4">
    <div class="d-flex align-items-center">
      <div class="d-flex align-items-center justify-content-center bg-warning-subtle rounded me-3 nutrition-icon">
        <i class="fa-solid fa-wheat-awn "></i>
      </div>
      <span class="text-secondary fw-medium">Carbohydrates</span>
    </div>
    <span class="fw-bold fs-5 text-dark">${meal.nutrition.carbs}</span>
</div>
</div>

<!-- Fat -->
<div class="col-12 col-md-6">
  <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-4">
    <div class="d-flex align-items-center">
      <div class="d-flex align-items-center justify-content-center bg-danger-subtle rounded me-3 nutrition-icon">
        <i class="fa-solid fa-droplet droplet"></i>
      </div>
      <span class="text-secondary fw-medium">Fat</span>
    </div>
    <span class="fw-bold fs-5 text-dark">${meal.nutrition.fat}</span>
</div>
</div>

<!-- Fiber -->
<div class="col-12 col-md-6">
  <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-4">
    <div class="d-flex align-items-center">
      <div class="d-flex align-items-center justify-content-center bg-Fiber-subtle rounded me-3 nutrition-icon">
        <i class="fa-solid fa-seedling text-success"></i>
      </div>
      <span class="text-secondary fw-medium">Fiber</span>
    </div>
    <span class="fw-bold fs-5 text-dark">${meal.nutrition.fiber}</span>
</div>
</div>

<!-- Sodium -->
<div class="col-12 col-md-6">
  <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-4">
    <div class="d-flex align-items-center">
      <div class="d-flex align-items-center justify-content-center bg-Sodium-subtle rounded me-3  nutrition-icon">
        <i class="fa-solid fa-cube text-pink"></i>
      </div>
      <span class="text-secondary fw-medium">Sodium</span>
    </div>
    <span class="fw-bold fs-5 text-dark">${meal.nutrition.sodium}</span>
</div>
</div>

    </div>
</div>

<!-- Tips -->
<div class="tab-pane fade" id="tipsTab">
    ${(function () {
      var html = "";
      for (var i = 0; i < meal.tips.length; i++) {
        html += `
                <div class="tip-box">
                    <i class="fas fa-circle-check"></i>
                    <p>${meal.tips[i]}</p>
                </div>
            `;
      }
      return html;
    })()}
</div>
                    </div>
                    <div class="d-flex align-items-center mt-4 pt-3 border-top">
  <button id="try-another-btn" onclick="randomMeal()" class="btn-recipe d-flex align-items-center">
    <i class="fas fa-rotate me-2"></i>
    Try Another Recipe
  </button>
</div>
                </div>
            </div>
            `;
}
let lastMealIndex = -1;
function randomMeal() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * meals.length);
  } while (randomIndex === lastMealIndex);

  lastMealIndex = randomIndex;

  displayMeal(meals[randomIndex]);
}
document.addEventListener("DOMContentLoaded", randomMeal);