$(document).on('click', '', function(e){

})

$(document).on('keydown', 'body', function(e){
	game.input.input_key(e.key);
	ui.refresh();
})

$(document).on('mouseenter', '.room', function(e){
	let x = Number(e.currentTarget.id.split('-')[1]);
	let y = Number(e.currentTarget.id.split('-')[2]);
	ui.look(game.player.look(x, y));
})

$(document).on('click', 'button', function(e){
	ui.refresh()
})
