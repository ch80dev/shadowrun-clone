class UI{
	constructor(){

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
		this.display_map(room);
	}
}
