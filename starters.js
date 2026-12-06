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

const region = localStorage.getItem("selectedRegion");

const starterGrid = document.getElementById("starterGrid");
const regionHeading = document.getElementById("regionHeading");
const regionSubtitle = document.getElementById("regionSubtitle");
const selectedStarterText = document.getElementById("selectedStarterText");
const continueBtn = document.getElementById("continueBtn");
const backBtn = document.getElementById("backBtn");

let selectedStarter = null;

// Check selected region
if (!region || !starterPokemon[region]) {
    window.location.href = "index.html";
} else {
    displayStarters();
}

// Display region-specific starter Pokemon
function displayStarters() {
    regionHeading.textContent = `${region} Region`;

    regionSubtitle.textContent =
        `Choose your starter Pokémon from ${region}!`;

    starterGrid.innerHTML = "";

    starterPokemon[region].forEach(pokemon => {
        const card = document.createElement("div");

        card.className = "starter-card";

        const image = document.createElement("img");

        image.src =
            `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

        image.alt = pokemon.name;

        image.onerror = () => {
            image.src =
                `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
        };

        const name = document.createElement("h3");
        name.textContent = pokemon.name;

        const type = document.createElement("p");
        type.textContent = `Type: ${pokemon.type}`;

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(type);

        card.addEventListener("click", () => {
            selectStarter(pokemon, card);
        });

        starterGrid.appendChild(card);
    });
}

// Select starter
function selectStarter(pokemon, selectedCard) {
    document.querySelectorAll(".starter-card").forEach(card => {
        card.classList.remove("selected");
    });

    selectedCard.classList.add("selected");

    selectedStarter = pokemon;

    selectedStarterText.textContent =
        `Your Starter: ${pokemon.name}`;

    continueBtn.disabled = false;
}

// Back to region selection
backBtn.addEventListener("click", () => {
    window.location.href = "index.html";
});

// Continue to next stage
continueBtn.addEventListener("click", () => {
    if (!selectedStarter) return;

    localStorage.setItem(
        "selectedStarter",
        JSON.st