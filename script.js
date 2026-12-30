/* ==========================================
   1. GET HTML ELEMENTS
========================================== */

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const resetButton = document.getElementById("resetButton");
const searchResults = document.getElementById("searchResults");

/* ==========================================
   2. STORE RECOMMENDATIONS
========================================== */

let recommendations = [];

/* ==========================================
   3. FETCH DATA FROM JSON FILE
========================================== */

async function fetchRecommendations() {
  try {
    const response = await fetch("./travel_recommendation_api.json");

    if (!response.ok) {
      throw new Error("Failed to fetch travel recommendations.");
    }

    const data = await response.json();

    // Clear the recommendations array
    recommendations = [];

    // Extract cities from countries
    data.countries.forEach((country) => {
      country.cities.forEach((city) => {
        recommendations.push({
          name: city.name,

          country: country.name,

          imageUrl: city.imageUrl,

          description: city.description,

          category: "country",
        });
      });
    });

    // Extract temple recommendations
    data.temples.forEach((temple) => {
      recommendations.push({
        name: temple.name,

        imageUrl: temple.imageUrl,

        description: temple.description,

        category: "temple",
      });
    });

    // Extract beach recommendations
    data.beaches.forEach((beach) => {
      recommendations.push({
        name: beach.name,

        imageUrl: beach.imageUrl,

        description: beach.description,

        category: "beach",
      });
    });

    console.log("Travel recommendations loaded successfully!");

    console.log(recommendations);
  } catch (error) {
    console.error("Error fetching recommendations:", error);

    searchResults.textContent =
      "Unable to load recommendations. Please try again later.";
  }
}

/* ==========================================
   4. DISPLAY RECOMMENDATIONS
========================================== */

function displayRecommendations(results) {
  // Clear previous results
  searchResults.innerHTML = "";

  // Check whether matching results exist
  if (results.length === 0) {
    searchResults.textContent =
      "No recommendations found. Please try another search.";

    return;
  }

  // Create heading
  const heading = document.createElement("h2");

  heading.textContent = "Our Travel Recommendations";

  searchResults.appendChild(heading);

  // Create results container
  const resultsContainer = document.createElement("div");

  resultsContainer.classList.add("results-container");

  // Loop through the recommendations
  results.forEach((place) => {
    // Create recommendation card
    const card = document.createElement("div");

    card.classList.add("recommendation-card");

    // Create image
    const image = document.createElement("img");

    image.src = place.imageUrl;

    image.alt = place.name;

    // Hide image if it cannot be loaded
    image.onerror = function () {
      image.style.display = "none";
    };

    // Create destination name
    const name = document.createElement("h3");

    name.textContent = place.name;

    // Create description
    const description = document.createElement("p");

    description.textContent = place.description;

    // Create category label
    const category = document.createElement("span");

    category.textContent = place.country
      ? "Country: " + place.country
      : "Category: " + place.category;

    // Add elements to recommendation card
    card.appendChild(image);

    card.appendChild(name);

    card.appendChild(description);

    card.appendChild(category);

    // Add card to results container
    resultsContainer.appendChild(card);
  });

  // Display results on the webpage
  searchResults.appendChild(resultsContainer);
}

/* ==========================================
   5. SEARCH RECOMMENDATIONS
========================================== */

searchForm.addEventListener("submit", function (event) {
  // Prevent default form submission
  event.preventDefault();

  // Get search input and convert to lowercase
  const searchTerm = searchInput.value.trim().toLowerCase();

  // Validate search input
  if (searchTerm === "") {
    searchResults.textContent = "Please enter a search keyword.";

    return;
  }

  // Define keyword variations
  const keywordVariations = {
    beach: ["beach", "beaches"],

    temple: ["temple", "temples"],

    country: ["country", "countries"],
  };

  // Identify the selected category
  let selectedCategory = "";

  for (const category in keywordVariations) {
    if (keywordVariations[category].includes(searchTerm)) {
      selectedCategory = category;

      break;
    }
  }

  // Filter recommendations
  const filteredResults = recommendations.filter((place) => {
    // If a category keyword was entered
    if (selectedCategory !== "") {
      return place.category === selectedCategory;
    }

    // Search destination name, country and description
    const searchableText = (
      place.name +
      " " +
      (place.country || "") +
      " " +
      place.description
    ).toLowerCase();

    return searchableText.includes(searchTerm);
  });

  // Display matching recommendations
  displayRecommendations(filteredResults);
});

/* ==========================================
   6. RESET SEARCH
========================================== */

resetButton.addEventListener("click", function () {
  // Clear search input
  searchInput.value = "";

  // Clear displayed recommendations
  searchResults.innerHTML = "";
});

/* ==========================================
   7. LOAD RECOMMENDATIONS
========================================== */

fetchRecommendations();
