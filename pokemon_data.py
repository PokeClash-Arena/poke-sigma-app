POKEMON = {
    "charizard": {
        "id": "charizard",
        "name": "Charizard",
        "types": ["Fire", "Flying"],
        "hp": 150,
        "attack": 84,
        "defense": 78,
        "speed": 100,
        "moves": ["Flamethrower", "Air Slash", "Dragon Claw", "Fire Blast"]
    },
    "pikachu": {
        "id": "pikachu",
        "name": "Pikachu",
        "types": ["Electric"],
        "hp": 110,
        "attack": 55,
        "defense": 40,
        "speed": 110,
        "moves": ["Thunderbolt", "Quick Attack", "Iron Tail", "Double Team"]
    },
    "blastoise": {
        "id": "blastoise",
        "name": "Blastoise",
        "types": ["Water"],
        "hp": 155,
        "attack": 83,
        "defense": 100,
        "speed": 78,
        "moves": ["Surf", "Ice Beam", "Water Pulse", "Rapid Spin"]
    },
    "venusaur": {
        "id": "venusaur",
        "name": "Venusaur",
        "types": ["Grass", "Poison"],
        "hp": 155,
        "attack": 82,
        "defense": 83,
        "speed": 80,
        "moves": ["Solar Beam", "Sludge Bomb", "Razor Leaf", "Double Team"]
    },
    "gengar": {
        "id": "gengar",
        "name": "Gengar",
        "types": ["Ghost", "Poison"],
        "hp": 125,
        "attack": 65,
        "defense": 60,
        "speed": 110,
        "moves": ["Shadow Ball", "Sludge Bomb", "Hypnosis", "Dark Pulse"]
    },
    "dragonite": {
        "id": "dragonite",
        "name": "Dragonite",
        "types": ["Dragon", "Flying"],
        "hp": 170,
        "attack": 134,
        "defense": 95,
        "speed": 80,
        "moves": ["Dragon Claw", "Hurricane", "Fire Blast", "Extreme Speed"]
    },
    "lucario": {
        "id": "lucario",
        "name": "Lucario",
        "types": ["Fighting", "Steel"],
        "hp": 140,
        "attack": 110,
        "defense": 70,
        "speed": 90,
        "moves": ["Aura Sphere", "Close Combat", "Flash Cannon", "Extreme Speed"]
    },
    "garchomp": {
        "id": "garchomp",
        "name": "Garchomp",
        "types": ["Dragon", "Ground"],
        "hp": 170,
        "attack": 130,
        "defense": 95,
        "speed": 102,
        "moves": ["Earthquake", "Dragon Claw", "Rock Slide", "Fire Fang"]
    },
    "greninja": {
        "id": "greninja",
        "name": "Greninja",
        "types": ["Water", "Dark"],
        "hp": 140,
        "attack": 95,
        "defense": 67,
        "speed": 122,
        "moves": ["Water Shuriken", "Night Slash", "Ice Beam", "Surf"]
    },
    "snorlax": {
        "id": "snorlax",
        "name": "Snorlax",
        "types": ["Normal"],
        "hp": 190,
        "attack": 110,
        "defense": 65,
        "speed": 30,
        "moves": ["Body Slam", "Crunch", "Rest", "Earthquake"]
    }
}


MOVES = {
    "Flamethrower": {"type": "Fire", "power": 90, "pp": 15},
    "Air Slash": {"type": "Flying", "power": 75, "pp": 15},
    "Dragon Claw": {"type": "Dragon", "power": 80, "pp": 15},
    "Fire Blast": {"type": "Fire", "power": 110, "pp": 5},
    "Thunderbolt": {"type": "Electric", "power": 90, "pp": 15},
    "Quick Attack": {"type": "Normal", "power": 40, "pp": 30},
    "Iron Tail": {"type": "Steel", "power": 100, "pp": 10},
    "Double Team": {"type": "Normal", "power": 0, "pp": 15},
    "Surf": {"type": "Water", "power": 90, "pp": 15},
    "Ice Beam": {"type": "Ice", "power": 90, "pp": 10},
    "Water Pulse": {"type": "Water", "power": 60, "pp": 20},
    "Rapid Spin": {"type": "Normal", "power": 50, "pp": 20},
    "Solar Beam": {"type": "Grass", "power": 120, "pp": 5},
    "Sludge Bomb": {"type": "Poison", "power": 90, "pp": 10},
    "Razor Leaf": {"type": "Grass", "power": 55, "pp": 25},
    "Shadow Ball": {"type": "Ghost", "power": 80, "pp": 15},
    "Hypnosis": {"type": "Psychic", "power": 0, "pp": 10},
    "Dark Pulse": {"type": "Dark", "power": 80, "pp": 15},
    "Hurricane": {"type": "Flying", "power": 110, "pp": 5},
    "Extreme Speed": {"type": "Normal", "power": 80, "pp": 5},
    "Aura Sphere": {"type": "Fig