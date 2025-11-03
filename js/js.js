game = new Game()
ui = new UI()
ui.refresh(game)
		ui.log("Someone's knocking on the door.");

function fetch_rand(min, max) {
	return Math.round(Math.random() * (max - min) + min);
}