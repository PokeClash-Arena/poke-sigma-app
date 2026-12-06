
document.addEventListener("DOMContentLoaded", function () {

    // Starter Pokemon for all 8 regions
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

    // Get HTML elements
    const region = localStorage.getItem("selectedRegion");

    const starterGrid = document.getElementById("starterGrid");
    const regionHeading = document.getElementById("regionHeading");
    const regionSubtitle = document.getElementById("regionSubtitle");
    const selectedStarterText = document.getElementById("selectedStarterText");
    const continueBtn = document.getElementById("continueBtn");
    const backBtn = document.getElementById("backBtn");

    let selectedStarter = null;

    // Check that all required HTML elements exist
    if (
        !starterGrid ||
        !regionHeading ||
        !regionSubtitle ||
        !selectedStarterText ||
        !continueBtn ||
        !backBtn
    ) {
        console.error("One or more required HTML elements are missing.");
        return;
    }

    // Back button
    backBtn.addEventListener("click", function () {
        window.location.href = "index.html";
    });

    // Check selected region
    if (!region || !starterPokemon[region]) {
        regionHeading.textContent = "No Region Selected";
        regionSubtitle.textContent =
            "Please go back and select a region first.";
        starterGrid.textContent = "No starter Pokemon available.";
        continueBtn.disabled = true;
        return;
    }

    // Display region heading
    regionHeading.textContent = region + " Region";

    regionSubtitle.textContent =
        "Choose your starter Pokemon from " + region + "!";

    // Display starter Pokemon cards
    starterGrid.innerHTML = "";

    starterPokemon[region].forEach(function (pokemon) {

        const card = document.createElement("div");
        card.className = "starter-card";

        // Pokemon image
        const image = document.createElement("img");

        image.src =
            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" +
            pokemon.id + ".png";

        image.alt = pokemon.name;

        image.onerror = function () {
            this.style.display = "none";
        };

        // Pokemon name
        const name = document.createElement("h3");
        name.textContent = pokemon.name;

        // Pokemon type
        const type = document.createElement("p");
        type.textContent = "Type: " + pokemon.type;

        // Add elements to card
        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(type);

        // Select Pokemon
        card.addEventListener("click", function () {

            document.querySelectorAll(".starter-card").forEach(function (item) {
                item.classList.remove("selected");
            });

            card.classList.add("selected");

            selectedStarter = pokemon;

            selectedStarterText.textContent =
                "Your Starter: " + pokemon.name;

            continueBtn.disabled = false;
        });

        starterGrid.appendChild(card);
    });

    // Continue button
    continueBtn.addEventListener("click", function () {

        if (!selectedStarter) {
            return;
        }

        localStorage.setItem(
            "selectedStarter",
            JSON.stringify(selectedStarter)
        );

        alert(
            "Congratulations! You selected " +
            selectedStarter.name + " from " + region + "!"
        );

    });

});
