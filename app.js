/* WorldBite recipes and interactions */
(() => {
  "use strict";

  const recipes = [
    {
      id: 1, category: "Main", tag: "طبق رئيسي", tagEn: "Main dish",
      name: "باستا بالطماطم والريحان", nameEn: "Tomato & Basil Pasta",
      description: "معكرونة إيطالية بسيطة بصلصة الطماطم الطازجة والريحان.",
      descriptionEn: "A simple Italian pasta with fresh tomato sauce and basil.",
      image: "hero-pasta.jpg", time: "25 دقيقة", timeEn: "25 min", servings: "2",
      ingredients: ["200 غرام معكرونة", "2 حبة طماطم", "فص ثوم", "ملعقة زيت زيتون", "أوراق ريحان", "ملح وفلفل"],
      ingredientsEn: ["200 g pasta", "2 tomatoes", "1 garlic clove", "1 tbsp olive oil", "Fresh basil", "Salt and pepper"],
      steps: ["اسلق المعكرونة في ماء مملح حتى تنضج.", "قطّع الطماطم واطبخها مع الثوم وزيت الزيتون.", "أضف المعكرونة إلى الصلصة وقلّب جيداً.", "زيّن بالريحان وقدّمها ساخنة."],
      stepsEn: ["Boil the pasta in salted water until tender.", "Cook chopped tomatoes with garlic and olive oil.", "Add the pasta to the sauce and toss well.", "Garnish with basil and serve warm."]
    },
    {
      id: 2, category: "Main", tag: "طبق رئيسي", tagEn: "Main dish",
      name: "بيتزا منزلية", nameEn: "Homemade Pizza",
      description: "بيتزا بعجينة طرية وصلصة غنية وجبن ذائب.",
      descriptionEn: "Soft-crust pizza with rich tomato sauce and melted cheese.",
      image: "pizza.jpg", time: "40 دقيقة", timeEn: "40 min", servings: "4",
      ingredients: ["عجينة بيتزا", "نصف كوب صلصة طماطم", "كوب جبن موزاريلا", "زيتون", "فلفل حلو"],
      ingredientsEn: ["Pizza dough", "1/2 cup tomato sauce", "1 cup mozzarella", "Olives", "Sweet pepper"],
      steps: ["افرد العجينة في صينية.", "وزّع صلصة الطماطم والجبن والإضافات.", "اخبز في فرن ساخن حتى تتحمر الأطراف ويذوب الجبن."],
      stepsEn: ["Spread the dough on a baking tray.", "Add tomato sauce, cheese and toppings.", "Bake in a hot oven until the crust is golden and the cheese melts."]
    },
    {
      id: 3, category: "Main", tag: "طبق رئيسي", tagEn: "Main dish",
      name: "كاري الخضروات", nameEn: "Vegetable Curry",
      description: "خضروات مطهوة بتوابل عطرية وصلصة كريمية.",
      descriptionEn: "Vegetables simmered in fragrant spices and a creamy sauce.",
      image: "curry.jpg", time: "35 دقيقة", timeEn: "35 min", servings: "3",
      ingredients: ["بطاطس مقطعة", "جزر", "بازلاء", "بصل", "حليب جوز الهند", "مسحوق الكاري"],
      ingredientsEn: ["Diced potatoes", "Carrots", "Peas", "Onion", "Coconut milk", "Curry powder"],
      steps: ["شوّح البصل ثم أضف التوابل.", "أضف الخضروات وقلّب لدقائق.", "اسكب حليب جوز الهند واترك الخليط حتى تنضج الخضروات."],
      stepsEn: ["Sauté the onion and add the spices.", "Add the vegetables and stir for a few minutes.", "Pour in coconut milk and simmer until the vegetables are tender."]
    },
    {
      id: 4, category: "Dessert", tag: "حلوى", tagEn: "Dessert",
      name: "كيكة الفانيليا", nameEn: "Vanilla Cake",
      description: "كيكة خفيفة وهشة مناسبة للتقديم مع الشاي.",
      descriptionEn: "A light, fluffy cake, perfect with tea.",
      image: "cake.jpg", time: "50 دقيقة", timeEn: "50 min", servings: "6",
      ingredients: ["2 كوب دقيق", "3 بيضات", "كوب سكر", "نصف كوب زيت", "كوب حليب", "ملعقة فانيليا", "ملعقة بيكنج باودر"],
      ingredientsEn: ["2 cups flour", "3 eggs", "1 cup sugar", "1/2 cup oil", "1 cup milk", "1 tsp vanilla", "1 tbsp baking powder"],
      steps: ["اخفق البيض والسكر والفانيليا.", "أضف الزيت والحليب ثم الدقيق والبيكنج باودر.", "اسكب الخليط في قالب مدهون.", "اخبز حتى تنضج الكيكة ويخرج العود نظيفاً."],
      stepsEn: ["Beat the eggs, sugar and vanilla.", "Mix in oil and milk, then flour and baking powder.", "Pour into a greased cake tin.", "Bake until a skewer comes out clean."]
    },
    {
      id: 5, category: "Vegetarian", tag: "نباتي", tagEn: "Vegetarian",
      name: "سلطة متوسطية", nameEn: "Mediterranean Salad",
      description: "سلطة منعشة بالخيار والطماطم والزيتون والجبن.",
      descriptionEn: "A refreshing salad with cucumber, tomato, olives and cheese.",
      image: "world-banner.jpg", time: "15 دقيقة", timeEn: "15 min", servings: "2",
      ingredients: ["خيار", "طماطم", "زيتون", "جبن أبيض", "زيت زيتون", "عصير ليمون"],
      ingredientsEn: ["Cucumber", "Tomatoes", "Olives", "Feta-style cheese", "Olive oil", "Lemon juice"],
      steps: ["قطّع الخضروات والجبن.", "أضف الزيتون.", "اخلط زيت الزيتون والليمون ثم اسكبهما على السلطة."],
      stepsEn: ["Chop the vegetables and cheese.", "Add the olives.", "Mix olive oil with lemon juice and toss through the salad."]
    },
    {
      id: 6, category: "Breakfast", tag: "فطور", tagEn: "Breakfast",
      name: "توست الأفوكادو", nameEn: "Avocado Toast",
      description: "فطور سريع مع الأفوكادو والليمون والخبز المحمص.",
      descriptionEn: "A quick breakfast with avocado, lemon and toasted bread.",
      image: "hero-pasta.jpg", time: "10 دقائق", timeEn: "10 min", servings: "1",
      ingredients: ["شريحتا خبز", "حبة أفوكادو", "عصير ليمون", "ملح", "فلفل"],
      ingredientsEn: ["2 slices of bread", "1 avocado", "Lemon juice", "Salt", "Pepper"],
      steps: ["حمّص الخبز.", "اهرِس الأفوكادو مع الليمون والملح والفلفل.", "وزّع الخليط على الخبز وقدّم فوراً."],
      stepsEn: ["Toast the bread.", "Mash avocado with lemon, salt and pepper.", "Spread over the toast and serve."]
    },
    {
      id: 7, category: "Main", tag: "طبق رئيسي", tagEn: "Main dish",
      name: "أرز بالخضروات", nameEn: "Vegetable Rice",
      description: "أرز مفلفل مع خضروات ملونة وتوابل خفيفة.",
      descriptionEn: "Fluffy rice with colourful vegetables and gentle spices.",
      image: "curry.jpg", time: "30 دقيقة", timeEn: "30 min", servings: "3",
      ingredients: ["كوب أرز", "جزر", "بازلاء", "ذرة", "بصل", "مرق خضار"],
      ingredientsEn: ["1 cup rice", "Carrot", "Peas", "Corn", "Onion", "Vegetable stock"],
      steps: ["اغسل الأرز وصفّه.", "شوّح البصل والخضروات.", "أضف الأرز والمرق واطهه على نار هادئة حتى ينضج."],
      stepsEn: ["Rinse and drain the rice.", "Sauté the onion and vegetables.", "Add rice and stock; cook gently until tender."]
    },
    {
      id: 8, category: "Dessert", tag: "حلوى", tagEn: "Dessert",
      name: "كيك الشوكولاتة", nameEn: "Chocolate Cake",
      description: "حلوى غنية بالشوكولاتة بقوام ناعم.",
      descriptionEn: "A rich chocolate treat with a soft crumb.",
      image: "cake.jpg", time: "45 دقيقة", timeEn: "45 min", servings: "6",
      ingredients: ["دقيق", "سكر", "كاكاو", "بيض", "حليب", "زيت", "بيكنج باودر"],
      ingredientsEn: ["Flour", "Sugar", "Cocoa", "Eggs", "Milk", "Oil", "Baking powder"],
      steps: ["اخلط المكونات الجافة.", "أضف البيض والحليب والزيت وامزج.", "اخبز في قالب مناسب حتى ينضج."],
      stepsEn: ["Combine the dry ingredients.", "Add eggs, milk and oil and mix.", "Bake in a suitable tin until cooked through."]
    }
  ];

  const $ = (id) => document.getElementById(id);
  const grid = $("recipeGrid");
  const search = $("searchInput");
  const empty = $("emptyState");
  const modal = $("recipeModal");
  let currentCategory = "All";
  let english = false;

  function imagePath(file) {
    // Images in this repository are stored beside index.html.
    return file;
  }

  function render() {
    if (!grid) return;
    const term = (search?.value || "").trim().toLocaleLowerCase();
    const shown = recipes.filter((r) => {
      const categoryMatch = currentCategory === "All" || r.category === currentCategory;
      const text = [r.name, r.nameEn, r.description, r.descriptionEn, r.tag, r.tagEn].join(" ").toLocaleLowerCase();
      return categoryMatch && (!term || text.includes(term));
    });

    grid.innerHTML = shown.map((r) => `
      <article class="recipe-card" data-id="${r.id}" tabindex="0" role="button" aria-label="${english ? r.nameEn : r.name}">
        <div class="recipe-card-image">
          <img src="${imagePath(r.image)}" alt="${english ? r.nameEn : r.name}" loading="lazy"
               onerror="this.onerror=null;this.src='hero-pasta.jpg'">
          <span class="recipe-tag">${english ? r.tagEn : r.tag}</span>
        </div>
        <h3>${english ? r.nameEn : r.name}</h3>
        <p>${english ? r.descriptionEn : r.description}</p>
        <div class="card-meta"><span>⏱ ${english ? r.timeEn : r.time}</span><span>👥 ${r.servings}</span></div>
      </article>
    `).join("");

    if (empty) empty.hidden = shown.length !== 0;
    grid.querySelectorAll(".recipe-card").forEach((card) => {
      const open = () => openRecipe(Number(card.dataset.id));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });
  }

  function openRecipe(id) {
    const r = recipes.find((item) => item.id === id);
    if (!r || !modal) return;
    $("modalImage").src = imagePath(r.image);
    $("modalImage").alt = english ? r.nameEn : r.name;
    $("modalMeta").textContent = `${english ? r.tagEn : r.tag} · ${english ? r.timeEn : r.time} · ${r.servings} ${english ? "servings" : "حصص"}`;
    $("modalTitle").textContent = english ? r.nameEn : r.name;
    $("modalDescription").textContent = english ? r.descriptionEn : r.description;
    $("modalIngredients").innerHTML = (english ? r.ingredientsEn : r.ingredients).map(x => `<li>${x}</li>`).join("");
    $("modalSteps").innerHTML = (english ? r.stepsEn : r.steps).map(x => `<li>${x}</li>`).join("");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }

  $("modalClose")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  search?.addEventListener("input", render);

  $("categoryList")?.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      currentCategory = button.dataset.category || "All";
      $("categoryList").querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
      render();
      // Keep the visitor at the recipe list instead of jumping to the top.
      $("discover")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  $("languageToggle")?.addEventListener("click", () => {
    english = !english;
    document.documentElement.lang = english ? "en" : "ar";
    document.documentElement.dir = english ? "ltr" : "rtl";
    $("languageToggle").textContent = english ? "العربية" : "English";
    document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
      el.textContent = english ? el.dataset.en : el.dataset.ar;
    });
    if (search) search.placeholder = english ? "Search for a delicious recipe..." : "ابحث عن وصفة لذيذة...";
    render();
  });

  // Sidebar cuisine links filter the recipe list without navigating to the top.
  document.querySelectorAll(".sidebar > a").forEach((link, index) => {
    if (index >= 5) return;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      currentCategory = index === 0 ? "Main" : "All";
      $("categoryList")?.querySelectorAll(".category-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.category === currentCategory);
      });
      render();
      $("discover")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  render();
})();
