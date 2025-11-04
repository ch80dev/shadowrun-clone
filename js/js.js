game = new Game()
ui = new UI()
ui.refresh(game)
		ui.log("Someone's knocking on the door.");

function fetch_distance(x1, y1, x2, y2){
	const dx = x2 - x1;
  	const dy = y2 - y1;
  	return Math.sqrt(dx * dx + dy * dy);
}

function fetch_rand(min, max) {
	return Math.round(Math.random() * (max - min) + min);
}