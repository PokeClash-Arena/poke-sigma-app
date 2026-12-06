const regions = [
    {
        name: "Kanto",
        icon: "🌋",
        description: "The classic Pokémon journey"
    },
    {
        name: "Johto",
        icon: "🏯",
        description: "Discover ancient mysteries"
    },
    {
        name: "Hoenn",
        icon: "🌊",
        description: "Explore land and sea"
    },
    {
        name: "Sinnoh",
        icon: "🏔️",
        description: "Explore legendary mountains"
    },
    {
        name: "Unova",
        icon: "🏙️",
        description: "A modern Pokémon adventure"
    },
    {
        name: "Kalos",
        icon: "🗼",
        description: "Experience elegance and style"
    },
    {
        name: "Alola",
        icon: "🌴",
        description: "Enjoy tropical island adventures"
    },
    {
        name: "Galar",
        icon: "⚔️",
        description: "Enter the championship arena"
    }
];

const regionGrid = document.getElementById("regionGrid");
const selectedRegionText = document.getElementById("selectedRegion");
const continueBtn = document.getElementById("continueBtn");

let selectedRegion = null;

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

    selectedRegionText.textContent =
        `Selected Region: ${selectedRegion}`;

    continueBtn.disabled = false;
}

// Continue to next page
continueBtn.addEventListener("click", () => {
    if (!selectedRegion) return;

    localStorage.setItem("selectedRegion", selectedRegion);

    alert(`Welcome to the ${selectedRegion} Region!`);

    // Next step: Open Pokémon selection page
});

displayRegions();
