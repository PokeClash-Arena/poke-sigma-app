import random
import copy

from pokemon_data import POKEMON, MOVES, TYPE_CHART


# ==================================================
# TYPE EFFECTIVENESS
# ==================================================

def get_effectiveness(move_type, defender_types):
    multiplier = 1.0

    for pokemon_type in defender_types:
        multiplier *= TYPE_CHART.get(move_type, {}).get(
            pokemon_type, 1
        )

    return multiplier


# ==================================================
# CREATE POKEMON
# ==================================================

def create_pokemon(pokemon_id):
    pokemon_id = pokemon_id.lower()

    if pokemon_id not in POKEMON:
        raise ValueError(f"Invalid Pokemon: {pokemon_id}")

    pokemon = copy.deepcopy(POKEMON[pokemon_id])

    pokemon["max_hp"] = pokemon["hp"]
    pokemon["current_hp"] = pokemon["hp"]
    pokemon["fainted"] = False

    pokemon["pp"] = {
        move: MOVES[move]["pp"]
        for move in pokemon["moves"]
    }

    return pokemon


# ==================================================
# BATTLE ENGINE CLASS
# ==================================================

class BattleEngine:

    def __init__(self, player_team_ids):

        if not isinstance(player_team_ids, list):
            raise ValueError("Team must be a list.")

        if len(player_team_ids) != 6:
            raise ValueError("Select exactly 6 Pokemon.")

        normalized_ids = [
            pokemon_id.lower()
            for pokemon_id in player_team_ids
            if isinstance(pokemon_id, str)
        ]

        if len(normalized_ids) != 6:
            raise ValueError("Invalid Pokemon selection.")

        if len(set(normalized_ids)) != 6:
            raise ValueError("Select 6 different Pokemon.")

        for pokemon_id in normalized_ids:
            if pokemon_id not in POKEMON:
                raise ValueError(f"Invalid Pokemon: {pokemon_id}")

        self.player_team = [
            create_pokemon(pokemon_id)
            for pokemon_id in normalized_ids
        ]

        bot_ids = random.sample(list(POKEMON.keys()), 6)

        self.bot_team = [
            create_pokemon(pokemon_id)
            for pokemon_id in bot_ids
        ]

        self.player_active = 0
        self.bot_active = 0

        self.logs = ["The Pokemon battle has started!"]

        self.winner = None
        self.battle_over = False

    # ==================================================
    # ACTIVE POKEMON
    # ==================================================

    @property
    def player(self):
        return self.player_team[self.player_active]

    @property
    def bot(self):
        return self.bot_team[self.bot_active]

    # ==================================================
    # BATTLE LOG
    # ==================================================

    def add_log(self, message):
        self.logs.append(message)
        self.logs = self.logs[-50:]

    # ==================================================
    # TEAM STATUS
    # ==================================================

    def team_has_available_pokemon(self, team):
        return any(
            pokemon["current_hp"] > 0
            for pokemon in team
        )

    # ==================================================
    # EFFECTIVENESS MESSAGE
    # ==================================================

    def get_effectiveness_label(self, multiplier):

        if multiplier == 0:
            return "No effect"

        if multiplier >= 2:
            return "Super effective!"

        if multiplier <= 0.5:
            return "Not very effective."

        return "Normal effectiveness."

    # ==================================================
    # MOVE ANALYSIS
    # ==================================================

    def get_move_analysis(self, move_name):

        if move_name not in MOVES:
            return None

        move = MOVES[move_name]

        multiplier = get_effectiveness(
            move["type"],
            self.b