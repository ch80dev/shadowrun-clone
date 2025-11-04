class Game{
	events = new EventSystem();
	input = new Input();
	loop = new Loop();
	map = new GameMap ();
	npcs = [rodney];
	player = new Player();
	constructor(){
		setInterval(this.loop.go(), Config.loop_interval_timing);
	}

	fetch_npc_by_name(name){
		for (let npc of this.npcs){
			if (npc.name == name){
				return npc;
			}
		}
		return null;
	}

	fetch_all_npcs_in_room(room){
		let npcs_in_room = [];
		for (let id in this.npcs){
			let npc = this.npcs[id];
			if (npc.room == room){
				npcs_in_room.push(id);
			}
		}
		return npcs_in_room;
	}
}
