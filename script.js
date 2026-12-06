const regions = [
    { name: "Kanto", icon: "🌋", description: "The classic Pokémon journey" },
    { name: "Johto", icon: "🏯", description: "Discover ancient mysteries" },
    { name: "Hoenn", icon: "🌊", description: "Explore land and sea" },
    { name: "Sinnoh", icon: "🏔️", description: "Explore legendary mountains" },
    { name: "Unova", icon: "🏙️", description: "A modern Pokémon adventure" },
    { name: "Kalos", icon: "🗼", description: "Experience elegance and style" },
    { name: "Alola", icon: "🌴", description: "Enjoy tropical island adventures" },
    { name: "Galar", icon: "⚔️", description: "Enter the championship arena" }
];

// Starter Pokemon for each region
const starterPokemon = {
    Kanto: [
        { name: "Bulbasaur", id: 1, type: "Grass / Poison" },
        { name: "Charmander", id: 4, type: "Fire" },
        { name: "Squirtle", id: 7, type: "Water" }
    ],

    Johto: [
        { name: "Chikorita", id: 152, type: "Grass" },
        { name: "Cyndaquil", id: 155, type: "Fire" },
        { name: "Totodile", id: 158, type: "Water" }
    ],

    Hoenn: [
        { name: "Treecko", id: 252, type: "Grass" },
        { name: "Torchic", id: 255, type: "Fire" },
        { name: "Mudkip", id: 258, type: "Water" }
    ],

    Sinnoh: [
        { name: "Turtwig", id: 387, type: "Grass" },
        { name: "Chimchar", id: 390, type: "Fire" },
        { name: "Piplup", id: 393, type: "Water" }
    ],

    Unova: [
        { name: "Snivy", id: 495, type: "Grass" },
        { name: "Tepig", id: 498, type: "Fire" },
        { name: "Oshawott", id: 501, type: "Water" }
    ],

    Kalos: [
        { name: "Chespin", id: 650, type: "Grass" },
        { name: "Fennekin", id: 653, type: "Fire" },
        { name: "Froakie", id: 656, type: "Water" }
    ],

    Alola: [
        { name: "Rowlet", id: 722, type: "Grass / Flying" },
        { name: "Litten", id: 725, type: "Fire" },
        { name: "Popplio", id: 728, type: "Water" }
    ],

    Galar: [
        { name: "Grookey", id: 810, type: "Grass" },
        { name: "Scorbunny", id: 813, type: "Fire" },
        { name: "Sobble", id: 816, type: "Water" }
    ]
};

const regionGrid = document.getElementById("regionGrid");
const selectedRegionText = document.getElementById("selectedRegion");
const continueBtn = document.getElementById("continueBtn");

const starterSection = document.getElementById("starterSection");
const starterGrid = document.getElementById("starterGrid");
const starterSubtitle = document.getElementById("starterSubtitle");

let selectedRegion = null;
let selectedStarter = null;

// Display all regions
function displayRegions() {
    regionGrid.innerHTML = "";

    regions.forEach(region => {
        const card = document.createElement("div");

        card.className = "region-card";

        card.innerHTML = `
            <span class="checkmark">✓</span>
            <div class="region-icon">${region.icon}</div>
            <h3>${region.name}</h3>
            <p>${region.description}</p>
        `;

        card.addEventListener("click", () => {
            selectRegion(region.name, card);
        });

        regionGrid.appendChild(card);
    });
}

// Select a region
function selectRegion(regionName, selectedCard) {
    document.querySelectorAll(".region-card").forEach(card => {
        card.classList.remove("selected");
    });

    selectedCard.classList.add("selected");

    selectedRegion = regionName;
    selectedStarter = null;

    selectedRegionText.textContent =
        `Selected Region: ${selectedRegion}`;

    continueBtn.disabled = true;

    // Show starter Pokemon
    displayStarters(regionName);
}

// Display starters for selected region
function displayStarters(regionName) {
    starterGrid.innerHTML = "";

    starterSubtitle.textContent =
        `Choose your starter from the ${regionName} region!`;

    const starters = starterPokemon[regionName];

    starters.forEach(pokemon => {
        const card = document.createElement("div"
