class UI{
	constructor(){

	}
	
	display_context(npc_name, what){
		if (game.player.talking.to == null){
			console.log("talking to failed");
			return;
		}
		console.log(npc_name, what);
		let npc = game.fetch_npc_by_name(npc_name);
		let txt = `<div id='npc_name'>${npc.description}</div>`;
		txt += `<div id='say-${npc.name}-${what}' class='npc_context'>${npc.context[what]} </div>`;
		$("#map").html(txt)
	}
	display_dialogue(){
		if (game.player.talking.to == null){
			console.log("talking to failed");
			return;
		}		
		let npc = game.fetch_npc_by_name(game.player.talking.to);		
		let txt = "";
		for (let keyword of game.player.keywords){
			let disabled = '';
			if (keyword == game.player.talking.about){
				disabled = ' disabled ';
			}
			txt += `<button id='talk_about-${npc.name}-${keyword}' 
				class='talk_about' ${disabled}>${keyword}</button>`;
		}
		$("#status").html(txt);
		this.display_says(npc.name, game.player.talking.about);
	}

	display_says(name, keyword){
		let npc = game.fetch_npc_by_name(name);		
		let txt = `<div id='npc_name'>${npc.description}</div>`;
		console.log(name, keyword);			
		txt += `<div id='context-${game.player.talking.to}-${keyword}' 
			class='npc_says '>"${npc.keywords[keyword]}"</div>`
	
		$("#map").html(txt);
	}

	display_map(room){		
		let txt = '';
		for (let y = 0; y < Config.max_y; y ++){
			txt += "<div class='row'>";
			for (let x = 0; x < Config.max_x; x ++){
				let classes = "";
				let txt_in_cell = "";
				let npc_here = Room.which_npc_is_here(x, y, room);
				if (x < room.max_x && y < room.max_y){
					classes += " room ";
				}
				if (Room.is_there_an_exit_here(x, y, room)){
					classes += " exit ";
				}
				if (x == game.player.x && y == game.player.y){
					txt_in_cell = "N";
				} else if (npc_here != null ){
					txt_in_cell = npc_here.name.substring(0, 1);
				}
				txt += `<div id='cell-${x}-${y}' class='cell ${classes} '>${txt_in_cell}</div>`

			}	
			txt += "</div>"
		}
		$("#map").html(txt);
	}

	log(msg){
		$("#log").html(msg);
	}

	look(msg){
		$("#status").html(msg);
	}

	refresh(){
		let room = game.map.fetch_room(game.player.room);
		console.log(game.player.state);
		if (game.player.state == 'moving'){
			this.display_map(room);
		} else if (game.player.state == 'talking'){
			this.display_dialogue();
		}
		
	}
}
