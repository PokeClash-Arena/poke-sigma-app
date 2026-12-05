from flask import Flask, jsonify, request
from flask_cors import CORS

from pokemon_data import POKEMON
from battle_engine import BattleEngine


app = Flask(__name__)
CORS(app)

battle = None


@app.route("/")
def home():
    return jsonify({
        "message": "Pokémon Battle Arena Backend is running!"
    })


# Get all available Pokémon.
@app.route("/api/pokemon", methods=["GET"])
def get_pokemon():

    pokemon_list = list(POKEMON.values())

    return jsonify({
        "success": True,
        "pokemon": pokemon_list
    })


# Start a new battle.
@app.route("/api/start", methods=["POST"])
def start_battle():
    global battle

    try:
        data = request.get_json(silent=True) or {}

        # Accept the team list sent by the frontend.
        player_team = (
            data.get("team")
            or data.get("pokemon_ids")
            or data.get("player_team")
        )

        if not player_team or not isinstance(player_team, list):
            return jsonify({
                "success": False,
                "error": "Please select your Pokémon team."
            }), 400

        if len(player_team) != 6:
            return jsonify({
                "success": False,
                "error": "You must select exactly 6 Pokémon."
            }), 400

        battle = BattleEngine(player_team)

        return jsonify({
            "success": True,
            "message": "Battle started successfully!",
            "state": battle.get_state()
        })

    except ValueError as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 400

    except Exception as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 500


# Process player commands.
@app.route("/api/command", methods=["POST"])
def execute_command():

    if battle is None:
        return jsonify({
            "success": False,
            "error": "Please start a battle first."
        }), 400

    data = request.get_json(silent=True) or {}
    command = data.get("command", "")

    if not isinstance(command, str):
        return jsonify({
            "success": False,
            "error": "Command must be text."
        }), 400

    message = battle.process_command(command)

    return jsonify({
        "success": True,
        "message": message,
        "state": battle.get_state()
    })


# Get the latest battle state.
@app.route("/api/state", methods=["GET"])
def get_battle_state():

    if battle is None:
        return jsonify({
            "success": False,
            "error": "No active battle."
        }), 400

    return jsonify({
        "success": True,
        "state": battle.get_state()
    })


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )