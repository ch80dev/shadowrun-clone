class Player {
    constructor(){
        this.x = Config.player.start.x;
        this.y = Config.player.start.y;
        this.room = Config.player.start.room;
    }
    at (x, y){
        return this.x == x && this.y == y;
    }
    exit_to(room, x, y){
        
        this.room = room;
        this.x = x;
        this.y = y;
        console.log(x, y, this.x, this.y);
    }
    look(x, y){
        let room = game.map.fetch_room(this.room);
        let is_exit_here = Room.is_there_an_exit_here(x, y, room);   
        let txt = "";
        let npc_here = Room.which_npc_is_here(x,  y, room);
        if (this.at(x, y)){
            txt += "You are here.";
        }
        if (is_exit_here){
            txt += `A door to ${Room.fetch_exit(x,y, room).to.split('_').join(' ')} is here.`
        }
        
        if (npc_here != null){
            txt += npc_here.description;
        }

        if (txt == ""){
            txt = "There is nothing here.";
        }
        return txt;
    }

    move(direction) {
        let deltas = {
            up: { x: 0, y: -1 },
            left: { x: -1, y: 0 },
            right: { x: 1, y: 0 },
            down: { x: 0, y: 1 },
        }
        let room = game.map.fetch_room(this.room);
        let exit = Room.fetch_exit(this.x, this.y, room);        
        let pos_x = this.x + deltas[direction].x;
        let pos_y = this.y + deltas[direction].y
        if (exit != null && exit.direction == direction){
            this.exit_to(exit.to, exit.to_x, exit.to_y);
            return;
        }
        if (!Room.is_valid(pos_x, pos_y, room)){
            console.log('invalid pos to move to');
            return;
        }
        
        
        this.x = pos_x;
        this.y = pos_y;
    }
}