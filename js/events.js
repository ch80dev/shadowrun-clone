$(document).on('click', '.room', function(e){
	let x = Number(e.currentTarget.id.split('-')[1]);
	let y = Number(e.currentTarget.id.split('-')[2]);
	ui.look(game.player.look(x, y));
})

$(document).on('click', '', function(e){

})

$(document).on('keydown', 'body', function(e){
	game.input.input_key(e.key);
	ui.refresh();
})


$(document).on('click', '.interact', function(e){
	let what = e.currentTarget.id.split('-')[1];
	let context = e.currentTarget.id.split('-')[2];
	game.player.interact(what, context);
})

$(document).on('click', '.npc_context', function(e){
	let name = e.currentTarget.id.split('-')[1];	
	let keyword = e.currentTarget.id.split('-')[2];	
	ui.display_says(name, keyword);
})

$(document).on('click', '.npc_says', function(e){
	let name = e.currentTarget.id.split('-')[1];
	let npc_keyword = e.currentTarget.id.split('-')[2];
	ui.display_context(name, npc_keyword);
})

$(document).on('click', '.talk_about', function(e){
	let name = e.currentTarget.id.split('-')[1];
	let npc_keyword = e.currentTarget.id.split('-')[2];
	game.player.talk(name, npc_keyword);
})


$(document).on('click', 'button', function(e){
	ui.refresh()
})
