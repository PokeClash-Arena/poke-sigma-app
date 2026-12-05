$("playerImage").onerror = function () {
    this.src = imageURL(gameState.player.id);
};

$("botImage").onerror = function () {
    this.src = imageURL(gameState.bot.id);
};