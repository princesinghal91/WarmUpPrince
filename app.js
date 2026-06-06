// Cooking Planner App Logic

// Recipe Database - Structured for Budget-Friendly Cooking, Substitutions & Quick Prep
const RECIPE_DATABASE = {
    breakfast: [
        {
            id: 'b1',
            name: 'Creamy Banana Oatmeal',
            diet: 'vegan', // vegan, veg, non-veg
            budget: 'thrifty', // thrifty, moderate
            prepTime: 5,
            cookTime: 10,
            costEstimate: '$0.80',
            ingredients: [
                { name: 'Rolled Oats', qty: 0.5, unit: 'cup', category: 'Pantry' },
                { name: 'Banana', qty: 1, unit: 'whole', category: 'Produce' },
                { name: 'Water or Plant Milk', qty: 1, unit: 'cup', category: 'Dairy & Alternatives' },
                { name: 'Brown Sugar or Honey', qty: 1, unit: 'tsp', category: 'Pantry' },
                { name: 'Cinnamon', qty: 0.25, unit: 'tsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Chop Banana', detail: 'Slice the banana into thin rounds.', duration: 60 },
                { title: 'Simmer Oats', detail: 'In a small pot, combine oats, liquid, and half of the banana slices. Bring to a gentle boil.', duration: 180 },
                { title: 'Thicken', detail: 'Reduce heat to low and cook, stirring frequently, until creamy.', duration: 300 },
                { title: 'Serve', detail: 'Pour into a bowl, top with remaining banana slices, brown sugar, and a pinch of cinnamon.', duration: 60 }
            ],
            substitution: {
                targetDiet: 'non-veg',
                replaceWithId: 'b2',
                reason: 'For high-protein eggs option'
            }
        },
        {
            id: 'b2',
            name: 'Classic Scrambled Eggs & Toast',
            diet: 'non-veg',
            budget: 'thrifty',
            prepTime: 3,
            cookTime: 5,
            costEstimate: '$1.00',
            ingredients: [
                { name: 'Eggs', qty: 2, unit: 'large', category: 'Protein' },
                { name: 'Bread Slices', qty: 2, unit: 'slice', category: 'Pantry' },
                { name: 'Butter or Oil', qty: 1, unit: 'tbsp', category: 'Dairy & Alternatives' },
                { name: 'Salt & Pepper', qty: 1, unit: 'pinch', category: 'Pantry' }
            ],
            steps: [
                { title: 'Beat Eggs', detail: 'Whisk eggs in a bowl with a pinch of salt and black pepper.', duration: 60 },
                { title: 'Toast Bread', detail: 'Place bread slices in toaster or toast on a hot pan.', duration: 120 },
                { title: 'Scramble Eggs', detail: 'Melt butter in a pan over medium-low heat. Add eggs and stir slowly until soft curds form.', duration: 180 },
                { title: 'Assemble', detail: 'Serve eggs warm over toast.', duration: 60 }
            ],
            substitution: {
                targetDiet: 'veg',
                replaceWithId: 'b1',
                reason: 'Vegetarian/Vegan Oatmeal substitution'
            }
        },
        {
            id: 'b3',
            name: 'Peanut Butter & Apple Toast',
            diet: 'vegan',
            budget: 'moderate',
            prepTime: 5,
            cookTime: 0,
            costEstimate: '$1.50',
            ingredients: [
                { name: 'Whole Wheat Bread', qty: 2, unit: 'slice', category: 'Pantry' },
                { name: 'Peanut Butter', qty: 2, unit: 'tbsp', category: 'Pantry' },
                { name: 'Apple', qty: 1, unit: 'medium', category: 'Produce' },
                { name: 'Chia Seeds or Flax (Optional)', qty: 1, unit: 'tsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Toast', detail: 'Toast the whole wheat bread slices until golden brown.', duration: 120 },
                { title: 'Prep Fruit', detail: 'Core and thinly slice the apple.', duration: 120 },
                { title: 'Assemble', detail: 'Spread peanut butter evenly over toast. Arrange apple slices on top.', duration: 120 },
                { title: 'Garnish', detail: 'Sprinkle chia or flax seeds if using.', duration: 30 }
            ],
            substitution: {
                targetDiet: 'non-veg',
                replaceWithId: 'b4',
                reason: 'For a warm savory non-veg omelette'
            }
        },
        {
            id: 'b4',
            name: 'Sausage & Egg Skillet',
            diet: 'non-veg',
            budget: 'moderate',
            prepTime: 5,
            cookTime: 12,
            costEstimate: '$2.20',
            ingredients: [
                { name: 'Eggs', qty: 2, unit: 'large', category: 'Protein' },
                { name: 'Breakfast Sausage Link', qty: 1, unit: 'whole', category: 'Protein' },
                { name: 'Onion', qty: 0.25, unit: 'medium', category: 'Produce' },
                { name: 'Bell Pepper', qty: 0.25, unit: 'medium', category: 'Produce' },
                { name: 'Cooking Oil', qty: 1, unit: 'tbsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Chop Veggies & Meat', detail: 'Dice onion and bell pepper. Slice sausage into small pieces.', duration: 180 },
                { title: 'Brown Sausage & Veg', detail: 'Heat oil in skillet. Cook sausage, onion, and bell pepper until sausage is cooked and veg is soft.', duration: 360 },
                { title: 'Scramble', detail: 'Pour beaten eggs into skillet. Stir gently until fully cooked.', duration: 180 }
            ],
            substitution: {
                targetDiet: 'veg',
                replaceWithId: 'b5',
                reason: 'Vegetarian Potato Hash alternative'
            }
        },
        {
            id: 'b5',
            name: 'Crispy Spiced Potato Hash',
            diet: 'veg',
            budget: 'thrifty',
            prepTime: 7,
            cookTime: 15,
            costEstimate: '$0.75',
            ingredients: [
                { name: 'Potatoes', qty: 2, unit: 'medium', category: 'Produce' },
                { name: 'Onion', qty: 0.5, unit: 'medium', category: 'Produce' },
                { name: 'Turmeric Powder', qty: 0.25, unit: 'tsp', category: 'Pantry' },
                { name: 'Garlic Powder', qty: 0.25, unit: 'tsp', category: 'Pantry' },
                { name: 'Cooking Oil', qty: 1.5, unit: 'tbsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Dice Potatoes', detail: 'Wash and dice potatoes into small 1/2-inch cubes. Finely chop the onion.', duration: 240 },
                { title: 'Pan Fry', detail: 'Heat oil in a pan. Add potatoes and onion, and cook undisturbed for a few minutes to get color.', duration: 300 },
                { title: 'Season & Finish', detail: 'Stir in turmeric, garlic powder, salt, and pepper. Cover and cook on medium-low until fork-tender.', duration: 360 }
            ],
            substitution: {
                targetDiet: 'non-veg',
                replaceWithId: 'b2',
                reason: 'Quick protein scrambled eggs option'
            }
        }
    ],
    lunch: [
        {
            id: 'l1',
            name: 'Golden Lentil Soup & Rice',
            diet: 'vegan',
            budget: 'thrifty',
            prepTime: 5,
            cookTime: 20,
            costEstimate: '$1.10',
            ingredients: [
                { name: 'Red Lentils (Dahl)', qty: 0.5, unit: 'cup', category: 'Pantry' },
                { name: 'White Rice', qty: 0.5, unit: 'cup', category: 'Pantry' },
                { name: 'Onion', qty: 0.5, unit: 'medium', category: 'Produce' },
                { name: 'Tomato', qty: 0.5, unit: 'medium', category: 'Produce' },
                { name: 'Garlic Clove', qty: 2, unit: 'whole', category: 'Produce' },
                { name: 'Cumin Powder', qty: 0.5, unit: 'tsp', category: 'Pantry' },
                { name: 'Turmeric Powder', qty: 0.25, unit: 'tsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Cook Rice', detail: 'Rinse rice. Boil in 1 cup of water until soft. Cover and keep warm.', duration: 720 },
                { title: 'Chop Aromatics', detail: 'Dice onion, tomato, and mince garlic.', duration: 180 },
                { title: 'Sauté Base', detail: 'In another pot, heat a splash of oil. Sauté onions and garlic until translucent. Add tomato and spices.', duration: 180 },
                { title: 'Simmer Soup', detail: 'Rinse lentils and add to pot with 1.5 cups of water. Simmer until lentils are completely soft.', duration: 600 },
                { title: 'Combine', detail: 'Season soup with salt. Serve hot over rice.', duration: 60 }
            ],
            substitution: {
                targetDiet: 'non-veg',
                replaceWithId: 'l2',
                reason: 'Swap for quick Egg Fried Rice'
            }
        },
        {
            id: 'l2',
            name: 'Quick Egg Fried Rice',
            diet: 'non-veg',
            budget: 'thrifty',
            prepTime: 5,
            cookTime: 8,
            costEstimate: '$1.20',
            ingredients: [
                { name: 'Leftover or Rice cooked', qty: 1.5, unit: 'cup', category: 'Pantry' },
                { name: 'Eggs', qty: 2, unit: 'large', category: 'Protein' },
                { name: 'Green Peas & Carrots Mix', qty: 0.5, unit: 'cup', category: 'Produce' },
                { name: 'Soy Sauce', qty: 1, unit: 'tbsp', category: 'Pantry' },
                { name: 'Garlic Clove', qty: 1, unit: 'whole', category: 'Produce' },
                { name: 'Cooking Oil', qty: 1, unit: 'tbsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Prep Garlic & Eggs', detail: 'Mince garlic and lightly beat the eggs with a pinch of salt.', duration: 120 },
                { title: 'Scramble Eggs', detail: 'Heat oil in pan. Cook scrambled eggs until barely set, then remove from pan.', duration: 120 },
                { title: 'Stir Fry Rice', detail: 'Add a bit more oil, stir-fry garlic and veggies for 1 min, then add cold rice. Stir-fry high heat.', duration: 180 },
                { title: 'Mix & Finish', detail: 'Drizzle soy sauce, fold in scrambled eggs, and toss everything together.', duration: 120 }
            ],
            substitution: {
                targetDiet: 'veg',
                replaceWithId: 'l1',
                reason: 'Vegetarian Lentil Dahl option'
            }
        },
        {
            id: 'l3',
            name: 'Zesty Chickpea Salad Wrap',
            diet: 'vegan',
            budget: 'moderate',
            prepTime: 8,
            cookTime: 0,
            costEstimate: '$1.60',
            ingredients: [
                { name: 'Canned Chickpeas (Garbanzo)', qty: 0.5, unit: 'can', category: 'Pantry' },
                { name: 'Tortilla Wraps', qty: 2, unit: 'whole', category: 'Pantry' },
                { name: 'Tomato', qty: 0.5, unit: 'medium', category: 'Produce' },
                { name: 'Cucumber', qty: 0.25, unit: 'medium', category: 'Produce' },
                { name: 'Lemon Juice', qty: 1, unit: 'tbsp', category: 'Produce' },
                { name: 'Mayo or Hummus', qty: 1.5, unit: 'tbsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Mash Chickpeas', detail: 'Rinse chickpeas and partially mash them in a bowl with a fork.', duration: 120 },
                { title: 'Dice Veggies', detail: 'Finely dice tomato and cucumber.', duration: 120 },
                { title: 'Mix Filling', detail: 'Combine mashed chickpeas, tomato, cucumber, mayo/hummus, lemon juice, salt, and pepper.', duration: 120 },
                { title: 'Roll Wrap', detail: 'Spread filling on tortillas, roll tightly, and cut in half.', duration: 120 }
            ],
            substitution: {
                targetDiet: 'non-veg',
                replaceWithId: 'l4',
                reason: 'Swap for high-protein Chicken & Rice bowl'
            }
        },
        {
            id: 'l4',
            name: 'Garlic Butter Chicken & Rice Bowl',
            diet: 'non-veg',
            budget: 'moderate',
            prepTime: 10,
            cookTime: 12,
            costEstimate: '$2.50',
            ingredients: [
                { name: 'Chicken Breast or Thighs', qty: 150, unit: 'g', category: 'Protein' },
                { name: 'White Rice', qty: 0.5, unit: 'cup', category: 'Pantry' },
                { name: 'Garlic Clove', qty: 2, unit: 'whole', category: 'Produce' },
                { name: 'Butter', qty: 1, unit: 'tbsp', category: 'Dairy & Alternatives' },
                { name: 'Broccoli florets', qty: 0.5, unit: 'cup', category: 'Produce' }
            ],
            steps: [
                { title: 'Boil Rice', detail: 'Cook white rice in 1 cup of salted water. Keep covered.', duration: 720 },
                { title: 'Prep Chicken & Broccoli', detail: 'Cut chicken breast into bite-sized cubes. Chop broccoli and mince garlic.', duration: 240 },
                { title: 'Sauté Chicken', detail: 'Heat half butter/oil in pan. Season chicken with salt, pepper, garlic. Pan-fry until cooked.', duration: 360 },
                { title: 'Finish with Butter', detail: 'Toss in broccoli and garlic. Stir fry with remaining butter until broccoli is tender.', duration: 180 }
            ],
            substitution: {
                targetDiet: 'veg',
                replaceWithId: 'l3',
                reason: 'Vegetarian Chickpea Salad option'
            }
        }
    ],
    dinner: [
        {
            id: 'd1',
            name: 'Rustic Tomato & Garlic Pasta',
            diet: 'vegan',
            budget: 'thrifty',
            prepTime: 5,
            cookTime: 12,
            costEstimate: '$1.00',
            ingredients: [
                { name: 'Spaghetti or Penne Pasta', qty: 80, unit: 'g', category: 'Pantry' },
                { name: 'Canned Tomato or Fresh Tomatoes', qty: 1, unit: 'cup', category: 'Pantry' },
                { name: 'Garlic Clove', qty: 3, unit: 'whole', category: 'Produce' },
                { name: 'Cooking Oil (Olive preferred)', qty: 1.5, unit: 'tbsp', category: 'Pantry' },
                { name: 'Dried Oregano / Chili flakes', qty: 0.5, unit: 'tsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Boil Pasta', detail: 'Cook pasta in salted boiling water until al dente. Reserve 1/4 cup pasta water.', duration: 600 },
                { title: 'Slice Garlic', detail: 'Thinly slice garlic cloves.', duration: 120 },
                { title: 'Cook Sauce', detail: 'In a pan, cook garlic in oil until fragrant. Add tomatoes, oregano, salt, pepper. Simmer.', duration: 300 },
                { title: 'Toss together', detail: 'Add pasta and reserved water to sauce. Toss on medium heat for 1 minute until sauce coats pasta.', duration: 60 }
            ],
            substitution: {
                targetDiet: 'non-veg',
                replaceWithId: 'd2',
                reason: 'Swap for Canned Tuna Pasta'
            }
        },
        {
            id: 'd2',
            name: 'Thrifty Tuna Pasta Salad',
            diet: 'non-veg',
            budget: 'thrifty',
            prepTime: 5,
            cookTime: 10,
            costEstimate: '$1.30',
            ingredients: [
                { name: 'Pasta (Penne/Fusilli)', qty: 80, unit: 'g', category: 'Pantry' },
                { name: 'Canned Tuna (Drained)', qty: 0.5, unit: 'can', category: 'Protein' },
                { name: 'Mayonnaise', qty: 1.5, unit: 'tbsp', category: 'Pantry' },
                { name: 'Onion', qty: 0.25, unit: 'medium', category: 'Produce' },
                { name: 'Canned Peas or Corn', qty: 0.25, unit: 'cup', category: 'Pantry' }
            ],
            steps: [
                { title: 'Cook Pasta', detail: 'Boil pasta, drain and rinse under cold water to cool.', duration: 600 },
                { title: 'Chop Onion', detail: 'Finely mince the onion.', duration: 120 },
                { title: 'Mix Dressing', detail: 'In a large bowl, whisk mayonnaise with salt, pepper, and onion.', duration: 120 },
                { title: 'Combine', detail: 'Add cooled pasta, drained tuna, and peas/corn to bowl. Mix gently to coat.', duration: 120 }
            ],
            substitution: {
                targetDiet: 'veg',
                replaceWithId: 'd1',
                reason: 'Vegetarian Tomato Pasta option'
            }
        },
        {
            id: 'd3',
            name: 'Quick Paneer/Tofu Masala',
            diet: 'veg',
            budget: 'moderate',
            prepTime: 8,
            cookTime: 15,
            costEstimate: '$2.00',
            ingredients: [
                { name: 'Paneer or Firm Tofu', qty: 120, unit: 'g', category: 'Protein' },
                { name: 'Tomato Paste / Purée', qty: 0.5, unit: 'cup', category: 'Pantry' },
                { name: 'Onion', qty: 0.5, unit: 'medium', category: 'Produce' },
                { name: 'Garlic-Ginger Paste', qty: 1, unit: 'tsp', category: 'Pantry' },
                { name: 'Garam Masala / Curry Powder', qty: 1, unit: 'tsp', category: 'Pantry' },
                { name: 'Milk or Coconut Milk', qty: 0.25, unit: 'cup', category: 'Dairy & Alternatives' }
            ],
            steps: [
                { title: 'Prep Protein', detail: 'Cut paneer/tofu into cubes. Finely chop onion.', duration: 180 },
                { title: 'Sauté Onion & Spices', detail: 'Cook onion in oil until brown. Add ginger-garlic paste and spices; sauté 1 min.', duration: 180 },
                { title: 'Simmer Curry', detail: 'Stir in tomato purée and a little water. Cook for 5 min, then stir in milk/coconut milk.', duration: 300 },
                { title: 'Simmer Protein', detail: 'Add paneer/tofu cubes. Cover and simmer gently for 5 minutes so they absorb the curry flavor.', duration: 300 }
            ],
            substitution: {
                targetDiet: 'non-veg',
                replaceWithId: 'd4',
                reason: 'Swap for Chicken Curry'
            }
        },
        {
            id: 'd4',
            name: 'Budget Chicken Curry & Rice',
            diet: 'non-veg',
            budget: 'moderate',
            prepTime: 10,
            cookTime: 20,
            costEstimate: '$2.40',
            ingredients: [
                { name: 'Chicken Thighs (Bite-size)', qty: 150, unit: 'g', category: 'Protein' },
                { name: 'White Rice', qty: 0.5, unit: 'cup', category: 'Pantry' },
                { name: 'Potato', qty: 1, unit: 'medium', category: 'Produce' },
                { name: 'Onion', qty: 0.5, unit: 'medium', category: 'Produce' },
                { name: 'Curry Powder', qty: 1.5, unit: 'tsp', category: 'Pantry' },
                { name: 'Tomato Purée', qty: 2, unit: 'tbsp', category: 'Pantry' }
            ],
            steps: [
                { title: 'Cook Rice', detail: 'Prepare rice in a pot (1 cup water per 0.5 cup rice). Keep warm.', duration: 720 },
                { title: 'Chop ingredients', detail: 'Dice onions, peel and cube potato, and cut chicken thighs.', duration: 240 },
                { title: 'Sauté Chicken & Onion', detail: 'Brown chicken and onion in a pot with oil for 5 mins.', duration: 300 },
                { title: 'Stew Curry', detail: 'Add curry powder, potato cubes, tomato purée, and 3/4 cup water. Cover and simmer until potato is soft.', duration: 900 }
            ],
            substitution: {
                targetDiet: 'veg',
                replaceWithId: 'd3',
                reason: 'Vegetarian Paneer/Tofu Tikka Masala alternative'
            }
        }
    ]
};

// Global App State
let appState = {
    settings: {
        diet: 'veg', // veg, non-veg, vegan
        budget: 'thrifty', // thrifty, moderate
    },
    meals: {
        breakfast: null,
        lunch: null,
        dinner: null
    },
    customMeals: {
        breakfast: null,
        lunch: null,
        dinner: null
    },
    groceryChecked: {},
    cookingChecked: {},
    activeStepIndex: null, // index of active step in recipe instructions
    activeStepMealType: null, // 'breakfast', 'lunch', 'dinner'
    timer: {
        secondsLeft: 0,
        totalSeconds: 0,
        running: false,
        intervalId: null
    },
    customGroceryItems: []
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    loadStateFromStorage();
    setupEventListeners();

    if (appState.meals.breakfast || appState.meals.lunch || appState.meals.dinner) {
        // If state exists, skip wizard directly to dashboard
        showDashboard();
    } else {
        showWizard();
    }
});

// Load state from localStorage
function loadStateFromStorage() {
    const saved = localStorage.getItem('cooking_planner_state');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            // Restore properties selectively to avoid breaking updates
            if (parsed.settings) appState.settings = parsed.settings;
            if (parsed.meals) appState.meals = parsed.meals;
            if (parsed.customMeals) appState.customMeals = parsed.customMeals;
            if (parsed.groceryChecked) appState.groceryChecked = parsed.groceryChecked;
            if (parsed.cookingChecked) appState.cookingChecked = parsed.cookingChecked;
            if (parsed.customGroceryItems) appState.customGroceryItems = parsed.customGroceryItems;
        } catch (e) {
            console.error('Failed to parse saved state:', e);
        }
    }
}

// Save state to localStorage
function saveStateToStorage() {
    localStorage.setItem('cooking_planner_state', JSON.stringify({
        settings: appState.settings,
        meals: appState.meals,
        customMeals: appState.customMeals,
        groceryChecked: appState.groceryChecked,
        cookingChecked: appState.cookingChecked,
        customGroceryItems: appState.customGroceryItems
    }));
}

// Switch Views
function showWizard() {
    document.getElementById('wizard-screen').classList.remove('hidden');
    document.getElementById('dashboard-screen').classList.add('hidden');
    document.getElementById('loading-screen').classList.add('hidden');
}

function showDashboard() {
    document.getElementById('wizard-screen').classList.add('hidden');
    document.getElementById('dashboard-screen').classList.remove('hidden');
    document.getElementById('loading-screen').classList.add('hidden');
    renderAll();
}

// Event Listeners Setup
function setupEventListeners() {
    // Generate Plan Button (Wizard)
    document.getElementById('btn-generate-plan').addEventListener('click', () => {
        const diet = document.querySelector('input[name="diet"]:checked').value;
        const budget = document.querySelector('input[name="budget"]:checked').value;

        appState.settings.diet = diet;
        appState.settings.budget = budget;
        
        // Clear checkboxes for new generation
        appState.groceryChecked = {};
        appState.cookingChecked = {};
        appState.customGroceryItems = [];
        appState.customMeals = { breakfast: null, lunch: null, dinner: null };

        runGeneratorAnimation(() => {
            generatePlan(diet, budget);
            saveStateToStorage();
            showDashboard();
        });
    });

    // Reset Planner Button (Dashboard)
    document.getElementById('btn-reset-plan').addEventListener('click', () => {
        if (confirm('Are you sure you want to reset your meal flow and settings?')) {
            stopTimer();
            appState.meals = { breakfast: null, lunch: null, dinner: null };
            appState.customMeals = { breakfast: null, lunch: null, dinner: null };
            appState.groceryChecked = {};
            appState.cookingChecked = {};
            appState.customGroceryItems = [];
            saveStateToStorage();
            showWizard();
        }
    });

    // Custom grocery items
    document.getElementById('btn-add-grocery-item').addEventListener('click', addCustomGroceryItem);
    document.getElementById('input-grocery-name').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addCustomGroceryItem();
    });

    // Timer Controls
    document.getElementById('timer-play-pause').addEventListener('click', toggleTimer);
    document.getElementById('timer-stop').addEventListener('click', stopTimer);

    // Dynamic Swapping handlers
    document.getElementById('meal-breakfast-card').addEventListener('click', (e) => handleMealCardClicks(e, 'breakfast'));
    document.getElementById('meal-lunch-card').addEventListener('click', (e) => handleMealCardClicks(e, 'lunch'));
    document.getElementById('meal-dinner-card').addEventListener('click', (e) => handleMealCardClicks(e, 'dinner'));

    // Modal forms
    document.getElementById('modal-close-btn').addEventListener('click', hideCustomMealModal);
    document.getElementById('custom-meal-form').addEventListener('submit', handleCustomMealSubmit);
}

// Mock AI Processing Animation
function runGeneratorAnimation(callback) {
    const loadingScreen = document.getElementById('loading-screen');
    const logsContainer = document.getElementById('loading-logs');
    
    loadingScreen.classList.remove('hidden');
    document.getElementById('wizard-screen').classList.add('hidden');
    
    logsContainer.innerHTML = '';
    const logs = [
        'Connecting to Chef AI Engine...',
        'Analyzing dietary constraints: ' + appState.settings.diet.toUpperCase(),
        'Evaluating budget constraint: ' + appState.settings.budget.toUpperCase(),
        'Searching low-cost database for local recipes...',
        'Calculating nutrient flow & prep timeline...',
        'Optimizing grocery list and groupings...',
        'Assembling personalized cooking checklists...',
        'Plan Ready!'
    ];

    let delay = 0;
    logs.forEach((log, index) => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.className = 'log-line';
            p.innerHTML = `<span class="log-indicator">></span> ${log}`;
            logsContainer.appendChild(p);
            logsContainer.scrollTop = logsContainer.scrollHeight;

            if (index === logs.length - 1) {
                setTimeout(callback, 600);
            }
        }, delay);
        delay += 300 + Math.random() * 200;
    });
}

// Plan Generation Algorithm
function generatePlan(diet, budget) {
    appState.meals.breakfast = selectRandomMeal('breakfast', diet, budget);
    appState.meals.lunch = selectRandomMeal('lunch', diet, budget);
    appState.meals.dinner = selectRandomMeal('dinner', diet, budget);
}

// Select meal matching constraints
function selectRandomMeal(category, diet, budget, excludeId = null) {
    const pool = RECIPE_DATABASE[category].filter(recipe => {
        // Filter out excluded ID if any
        if (excludeId && recipe.id === excludeId) return false;

        // Diet constraint:
        // 'vegan' is ok for 'vegan', 'veg', 'non-veg'
        // 'veg' is ok for 'veg', 'non-veg', but not 'vegan'
        // 'non-veg' matches only 'non-veg'
        const isDietOk = 
            (diet === 'non-veg') ||
            (diet === 'veg' && (recipe.diet === 'veg' || recipe.diet === 'vegan')) ||
            (diet === 'vegan' && recipe.diet === 'vegan');
            
        // Budget constraint: 'thrifty' option matches any. 'moderate' option only fits if budget setting is moderate.
        const isBudgetOk = 
            (budget === 'moderate') || 
            (budget === 'thrifty' && recipe.budget === 'thrifty');

        return isDietOk && isBudgetOk;
    });

    if (pool.length === 0) {
        // Fallback: if no budget match, return any diet-matching meal
        const fallbackPool = RECIPE_DATABASE[category].filter(recipe => {
            return (diet === 'non-veg') ||
                   (diet === 'veg' && (recipe.diet === 'veg' || recipe.diet === 'vegan')) ||
                   (diet === 'vegan' && recipe.diet === 'vegan');
        });
        return fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
    }

    return pool[Math.floor(Math.random() * pool.length)];
}

// Swapping / Customization Handlers
function handleMealCardClicks(e, mealType) {
    const target = e.target.closest('button');
    if (!target) return;

    const action = target.dataset.action;
    if (action === 'swap-alternative') {
        swapMealAlternative(mealType);
    } else if (action === 'swap-diet') {
        swapDietAlternative(mealType);
    } else if (action === 'edit-meal') {
        openCustomMealModal(mealType);
    }
}

// Switch to a different meal of same constraints
function swapMealAlternative(mealType) {
    const currentMeal = appState.meals[mealType];
    const excludeId = currentMeal ? currentMeal.id : null;
    const dietSetting = appState.settings.diet;
    const budgetSetting = appState.settings.budget;

    // We can swap custom meal back to a database meal
    appState.customMeals[mealType] = null;
    const newMeal = selectRandomMeal(mealType, dietSetting, budgetSetting, excludeId);
    appState.meals[mealType] = newMeal;
    
    // Clear checks for this meal
    clearCookingChecksForMeal(mealType);
    saveStateToStorage();
    renderAll();
}

// Toggle diet option directly on this meal
function swapDietAlternative(mealType) {
    const currentMeal = appState.meals[mealType];
    if (!currentMeal) return;

    appState.customMeals[mealType] = null;
    
    // Find substitution mapping if available in recipe
    if (currentMeal.substitution) {
        const substituteRecipe = RECIPE_DATABASE[mealType].find(r => r.id === currentMeal.substitution.replaceWithId);
        if (substituteRecipe) {
            appState.meals[mealType] = substituteRecipe;
            clearCookingChecksForMeal(mealType);
            saveStateToStorage();
            renderAll();
            return;
        }
    }

    // Otherwise find random match with inverted diet
    const invertedDiet = currentMeal.diet === 'non-veg' ? 'veg' : 'non-veg';
    const newMeal = selectRandomMeal(mealType, invertedDiet, appState.settings.budget);
    appState.meals[mealType] = newMeal;
    
    clearCookingChecksForMeal(mealType);
    saveStateToStorage();
    renderAll();
}

// Clear cooking checks when recipe changes
function clearCookingChecksForMeal(mealType) {
    Object.keys(appState.cookingChecked).forEach(key => {
        if (key.startsWith(mealType + '-')) {
            delete appState.cookingChecked[key];
        }
    });
}

// Custom Meal Modal Management
let currentEditingMealType = null;
function openCustomMealModal(mealType) {
    currentEditingMealType = mealType;
    const modal = document.getElementById('custom-meal-modal');
    modal.classList.remove('hidden');
    
    // Autofill with current if it is custom, or base info
    const current = appState.customMeals[mealType] || appState.meals[mealType];
    document.getElementById('custom-title').value = current ? current.name : '';
    document.getElementById('custom-prep').value = current ? current.prepTime : 5;
    document.getElementById('custom-cook').value = current ? current.cookTime : 10;
    
    // Format ingredients for text box
    let ingredientLines = '';
    if (current && current.ingredients) {
        ingredientLines = current.ingredients.map(ing => `${ing.qty} ${ing.unit} ${ing.name} [${ing.category}]`).join('\n');
    }
    document.getElementById('custom-ingredients-text').value = ingredientLines;

    // Format steps for text box
    let stepLines = '';
    if (current && current.steps) {
        stepLines = current.steps.map(s => `${s.title}: ${s.detail} (${s.duration}s)`).join('\n');
    }
    document.getElementById('custom-steps-text').value = stepLines;
}

function hideCustomMealModal() {
    document.getElementById('custom-meal-modal').classList.add('hidden');
}

function handleCustomMealSubmit(e) {
    e.preventDefault();
    if (!currentEditingMealType) return;

    const name = document.getElementById('custom-title').value.trim() || 'Custom Meal';
    const prep = parseInt(document.getElementById('custom-prep').value) || 5;
    const cook = parseInt(document.getElementById('custom-cook').value) || 10;
    
    // Parse ingredients from lines e.g. "2 cup Milk [Dairy]"
    const ingText = document.getElementById('custom-ingredients-text').value;
    const ingredients = [];
    ingText.split('\n').forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) return;
        
        // Regex to parse quantity unit name [category]
        // E.g., "1.5 tbsp Peanut Butter [Pantry]"
        // E.g., "2 whole Eggs [Protein]"
        const match = trimmed.match(/^([\d\/\.]+)\s+(\w+)\s+(.+?)(?:\s+\[(.+)\])?$/);
        if (match) {
            ingredients.push({
                name: match[3],
                qty: evalQuantity(match[1]),
                unit: match[2],
                category: match[4] || 'Pantry'
            });
        } else {
            // Simple fallback
            ingredients.push({
                name: trimmed,
                qty: 1,
                unit: 'item',
                category: 'Pantry'
            });
        }
    });

    // Parse steps
    const stepsText = document.getElementById('custom-steps-text').value;
    const steps = [];
    stepsText.split('\n').forEach((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return;

        // Format: "Step Title: Step detail text (120s)"
        const match = trimmed.match(/^(.+?):\s*(.+?)(?:\s*\((\d+)\s*s?\))?$/);
        if (match) {
            steps.push({
                title: match[1],
                detail: match[2],
                duration: parseInt(match[3]) || 120
            });
        } else {
            steps.push({
                title: `Step ${index + 1}`,
                detail: trimmed,
                duration: 60
            });
        }
    });

    // Setup custom meal structure
    const customRecipe = {
        id: 'custom-' + Date.now(),
        name: name,
        diet: 'custom',
        budget: 'custom',
        prepTime: prep,
        cookTime: cook,
        costEstimate: '$2.00*',
        ingredients: ingredients,
        steps: steps.length > 0 ? steps : [{ title: 'Cook', detail: 'Prepare meal custom steps.', duration: cook * 60 }]
    };

    appState.customMeals[currentEditingMealType] = customRecipe;
    appState.meals[currentEditingMealType] = customRecipe;
    
    clearCookingChecksForMeal(currentEditingMealType);
    hideCustomMealModal();
    saveStateToStorage();
    renderAll();
}

function evalQuantity(val) {
    try {
        if (val.includes('/')) {
            const parts = val.split('/');
            return parseFloat(parts[0]) / parseFloat(parts[1]);
        }
        return parseFloat(val);
    } catch {
        return 1;
    }
}

// Rendering Logic
function renderAll() {
    renderMealFlow();
    renderGroceryList();
    renderCookingTodoList();
}

function renderMealFlow() {
    const types = ['breakfast', 'lunch', 'dinner'];
    types.forEach(type => {
        const meal = appState.meals[type];
        const card = document.getElementById(`meal-${type}-card`);
        
        if (!meal) {
            card.innerHTML = `<div class="p-6 text-center text-gray-500">No meal planned</div>`;
            return;
        }

        const costLabel = meal.budget === 'thrifty' ? 'Thrifty & Affordable' : 'Moderate Cost';
        const dietLabel = meal.diet.toUpperCase();
        let dietClass = 'diet-veg';
        if (meal.diet === 'non-veg') dietClass = 'diet-nonveg';
        else if (meal.diet === 'vegan') dietClass = 'diet-vegan';

        card.innerHTML = `
            <div class="card-header flex justify-between items-start mb-4">
                <div>
                    <span class="badge ${dietClass}">${dietLabel}</span>
                    <span class="badge budget-badge ml-2">${costLabel}</span>
                </div>
                <div class="meal-meta text-xs text-slate-400">
                    <span>⏱ ${meal.prepTime + meal.cookTime}m total</span>
                </div>
            </div>
            <h3 class="text-xl font-bold text-slate-100 mb-2">${meal.name}</h3>
            <p class="text-sm text-slate-400 mb-4">${costLabel} meal option with ${meal.ingredients.length} ingredients.</p>
            <div class="flex gap-2 flex-wrap">
                <button data-action="swap-alternative" class="btn btn-secondary text-xs py-1 px-3 flex items-center gap-1">
                    🔄 Swap Meal
                </button>
                <button data-action="swap-diet" class="btn btn-secondary text-xs py-1 px-3 flex items-center gap-1">
                    🥗 Swap diet
                </button>
                <button data-action="edit-meal" class="btn btn-secondary text-xs py-1 px-3 flex items-center gap-1">
                    ✏️ Edit / Customize
                </button>
            </div>
        `;
    });
}

function renderGroceryList() {
    const listContainer = document.getElementById('grocery-list-items');
    listContainer.innerHTML = '';

    // Aggregate ingredients across all planned meals
    const ingredientGroups = {};
    const types = ['breakfast', 'lunch', 'dinner'];
    let totalCostEst = 0;

    types.forEach(type => {
        const meal = appState.meals[type];
        if (!meal) return;

        // Parse standard cost estimates to accumulate
        const costMatch = meal.costEstimate.replace('$', '').replace('*', '');
        totalCostEst += parseFloat(costMatch) || 0;

        meal.ingredients.forEach(ing => {
            const key = ing.name.toLowerCase().trim();
            if (!ingredientGroups[key]) {
                ingredientGroups[key] = {
                    name: ing.name,
                    qty: 0,
                    unit: ing.unit,
                    category: ing.category,
                    meals: [meal.name]
                };
            } else {
                // If units match, we can aggregate quantities
                if (ingredientGroups[key].unit === ing.unit) {
                    ingredientGroups[key].qty += ing.qty;
                }
                if (!ingredientGroups[key].meals.includes(meal.name)) {
                    ingredientGroups[key].meals.push(meal.name);
                }
            }
        });
    });

    // Update total estimated cost label
    document.getElementById('grocery-cost-estimate').innerText = `$${totalCostEst.toFixed(2)}`;

    // Group aggregate ingredients by Category
    const categorized = {};
    Object.values(ingredientGroups).forEach(ing => {
        if (!categorized[ing.category]) {
            categorized[ing.category] = [];
        }
        categorized[ing.category].push(ing);
    });

    // Include custom grocery items in categorized
    appState.customGroceryItems.forEach(item => {
        const cat = item.category || 'Custom Items';
        if (!categorized[cat]) {
            categorized[cat] = [];
        }
        // Avoid duplicate in custom render
        categorized[cat].push({
            name: item.name,
            qty: item.qty,
            unit: item.unit,
            isCustom: true,
            id: item.id
        });
    });

    if (Object.keys(categorized).length === 0) {
        listContainer.innerHTML = `<div class="p-6 text-center text-slate-500">No meals planned. Select preferences to generate shopping list.</div>`;
        return;
    }

    // Render categorized panels
    Object.keys(categorized).forEach(category => {
        const catSection = document.createElement('div');
        catSection.className = 'mb-6';
        catSection.innerHTML = `<h4 class="text-sm font-semibold text-indigo-400 border-b border-slate-700/50 pb-2 mb-3">${category}</h4>`;

        const ul = document.createElement('ul');
        ul.className = 'space-y-2.5';

        categorized[category].forEach(item => {
            const li = document.createElement('li');
            li.className = 'flex items-center justify-between group';

            const itemKey = item.isCustom ? `custom-${item.id}` : item.name.toLowerCase().trim();
            const checked = appState.groceryChecked[itemKey] ? 'checked' : '';

            // Quantity formatting
            let qtyStr = '';
            if (item.qty > 0) {
                qtyStr = `<span class="text-xs text-slate-400 ml-2 font-mono">(${item.qty} ${item.unit})</span>`;
            }

            li.innerHTML = `
                <label class="checkbox-container flex items-center cursor-pointer text-slate-200 select-none text-sm flex-1">
                    <input type="checkbox" ${checked} data-key="${itemKey}">
                    <span class="checkmark mr-3"></span>
                    <span class="item-name ${checked ? 'line-through text-slate-500' : ''}">${item.name}</span>
                    ${qtyStr}
                </label>
                ${item.isCustom ? `
                    <button class="delete-custom-item opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-rose-400 text-xs px-2" data-id="${item.id}">
                        🗑️
                    </button>
                ` : ''}
            `;

            // Setup change event for checkbox
            li.querySelector('input').addEventListener('change', (e) => {
                const checkedState = e.target.checked;
                appState.groceryChecked[itemKey] = checkedState;
                const labelName = li.querySelector('.item-name');
                if (checkedState) {
                    labelName.classList.add('line-through', 'text-slate-500');
                } else {
                    labelName.classList.remove('line-through', 'text-slate-500');
                }
                saveStateToStorage();
            });

            // Setup delete action for custom item
            if (item.isCustom) {
                li.querySelector('.delete-custom-item').addEventListener('click', () => {
                    deleteCustomGroceryItem(item.id);
                });
            }

            ul.appendChild(li);
        });

        catSection.appendChild(ul);
        listContainer.appendChild(catSection);
    });
}

function addCustomGroceryItem() {
    const input = document.getElementById('input-grocery-name');
    const name = input.value.trim();
    if (!name) return;

    const customItem = {
        id: Date.now(),
        name: name,
        qty: 1,
        unit: 'item',
        category: 'Custom Items'
    };

    appState.customGroceryItems.push(customItem);
    input.value = '';
    saveStateToStorage();
    renderGroceryList();
}

function deleteCustomGroceryItem(id) {
    appState.customGroceryItems = appState.customGroceryItems.filter(item => item.id !== id);
    delete appState.groceryChecked[`custom-${id}`];
    saveStateToStorage();
    renderGroceryList();
}

function renderCookingTodoList() {
    const listContainer = document.getElementById('cooking-steps-flow');
    listContainer.innerHTML = '';

    const types = ['breakfast', 'lunch', 'dinner'];
    let stepNumber = 1;

    types.forEach(type => {
        const meal = appState.meals[type];
        if (!meal) return;

        // Render meal block header
        const mealHeader = document.createElement('div');
        mealHeader.className = 'mt-6 mb-3 flex items-center justify-between border-l-4 border-indigo-500 pl-3 py-1 bg-indigo-950/20';
        mealHeader.innerHTML = `
            <div>
                <h4 class="text-sm font-bold text-indigo-300 capitalize">${type} Prep</h4>
                <p class="text-xs text-slate-400 font-semibold">${meal.name}</p>
            </div>
            <span class="text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded font-mono">${meal.cookTime + meal.prepTime} mins</span>
        `;
        listContainer.appendChild(mealHeader);

        meal.steps.forEach((step, idx) => {
            const stepId = `${type}-${idx}`;
            const stepChecked = appState.cookingChecked[stepId] ? 'checked' : '';

            const stepCard = document.createElement('div');
            stepCard.className = `todo-step-card flex items-start p-3 rounded-lg border border-slate-800 bg-slate-900/40 hover:bg-slate-900/80 transition-all mb-2 ${stepChecked ? 'opacity-60 border-indigo-950' : ''}`;
            
            // Format timer display
            const durationFormatted = formatDuration(step.duration);

            stepCard.innerHTML = `
                <div class="mr-3 mt-0.5">
                    <label class="checkbox-container">
                        <input type="checkbox" ${stepChecked} data-step-id="${stepId}">
                        <span class="checkmark"></span>
                    </label>
                </div>
                <div class="flex-1">
                    <div class="flex justify-between items-start">
                        <span class="text-xs text-slate-500 font-bold tracking-wide uppercase">Step ${stepNumber}</span>
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-mono text-indigo-400 font-bold bg-indigo-950/60 px-1.5 py-0.5 rounded">⏱ ${durationFormatted}</span>
                            <button class="btn-step-timer text-xs px-2 py-0.5 rounded bg-slate-800 hover:bg-indigo-600 text-slate-200 transition-colors" data-duration="${step.duration}" data-meal="${type}" data-step="${idx}">
                                ⏱ Start Timer
                            </button>
                        </div>
                    </div>
                    <h5 class="text-sm font-semibold text-slate-200 mt-1 ${stepChecked ? 'line-through text-slate-500' : ''}">${step.title}</h5>
                    <p class="text-xs text-slate-400 mt-1 leading-relaxed ${stepChecked ? 'line-through text-slate-600' : ''}">${step.detail}</p>
                </div>
            `;

            // Change event for checkbox
            stepCard.querySelector('input').addEventListener('change', (e) => {
                const isChecked = e.target.checked;
                appState.cookingChecked[stepId] = isChecked;
                if (isChecked) {
                    stepCard.classList.add('opacity-60', 'border-indigo-950');
                    stepCard.querySelector('h5').classList.add('line-through', 'text-slate-500');
                    stepCard.querySelector('p').classList.add('line-through', 'text-slate-600');
                } else {
                    stepCard.classList.remove('opacity-60', 'border-indigo-950');
                    stepCard.querySelector('h5').classList.remove('line-through', 'text-slate-500');
                    stepCard.querySelector('p').classList.remove('line-through', 'text-slate-600');
                }
                saveStateToStorage();
            });

            // Start timer handler
            stepCard.querySelector('.btn-step-timer').addEventListener('click', (e) => {
                const btn = e.target;
                const duration = parseInt(btn.dataset.duration);
                const meal = btn.dataset.meal;
                const stepIdx = parseInt(btn.dataset.step);
                startCookingTimer(duration, meal, stepIdx);
            });

            listContainer.appendChild(stepCard);
            stepNumber++;
        });
    });
}

function formatDuration(sec) {
    if (sec < 60) return `${sec}s`;
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return secs === 0 ? `${mins}m` : `${mins}m ${secs}s`;
}

// Timer Engine
function startCookingTimer(seconds, mealType, stepIndex) {
    stopTimer();

    const meal = appState.customMeals[mealType] || appState.meals[mealType];
    const step = meal.steps[stepIndex];

    appState.timer.secondsLeft = seconds;
    appState.timer.totalSeconds = seconds;
    appState.timer.running = true;
    appState.activeStepMealType = mealType;
    appState.activeStepIndex = stepIndex;

    // Show floating timer bar
    document.getElementById('floating-timer-bar').classList.remove('hidden');
    document.getElementById('timer-step-title').innerText = `${meal.name} - ${step.title}`;
    
    updateTimerDisplay();

    appState.timer.intervalId = setInterval(() => {
        appState.timer.secondsLeft--;
        updateTimerDisplay();

        if (appState.timer.secondsLeft <= 0) {
            playAlarmSound();
            alert(`Timer finished for step: ${step.title}!`);
            stopTimer();
        }
    }, 1000);
    
    document.getElementById('timer-play-pause').innerText = '⏸ Pause';
}

function toggleTimer() {
    if (appState.timer.running) {
        clearInterval(appState.timer.intervalId);
        appState.timer.running = false;
        document.getElementById('timer-play-pause').innerText = '▶ Resume';
    } else {
        appState.timer.running = true;
        document.getElementById('timer-play-pause').innerText = '⏸ Pause';
        
        appState.timer.intervalId = setInterval(() => {
            appState.timer.secondsLeft--;
            updateTimerDisplay();

            if (appState.timer.secondsLeft <= 0) {
                playAlarmSound();
                alert(`Timer finished!`);
                stopTimer();
            }
        }, 1000);
    }
}

function stopTimer() {
    if (appState.timer.intervalId) {
        clearInterval(appState.timer.intervalId);
        appState.timer.intervalId = null;
    }
    appState.timer.running = false;
    appState.timer.secondsLeft = 0;
    appState.timer.totalSeconds = 0;
    document.getElementById('floating-timer-bar').classList.add('hidden');
}

function updateTimerDisplay() {
    const mins = Math.floor(appState.timer.secondsLeft / 60);
    const secs = appState.timer.secondsLeft % 60;
    const timeText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    document.getElementById('timer-countdown').innerText = timeText;

    // Progress bar calculate
    const percentage = ((appState.timer.totalSeconds - appState.timer.secondsLeft) / appState.timer.totalSeconds) * 100;
    document.getElementById('timer-progress-fill').style.width = `${percentage}%`;
}

// Retro synth beeps for browser notifications without file dependency
function playAlarmSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Sound pattern (multiple beeps)
        let time = audioCtx.currentTime;
        
        for (let i = 0; i < 3; i++) {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, time); // A5 note
            
            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(0.5, time + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start(time);
            osc.stop(time + 0.3);
            
            time += 0.4; // Interval between beeps
        }
    } catch (e) {
        console.error('Audio synthesis failed:', e);
    }
}
