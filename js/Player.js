class Player {
    keywords = [
        "money", "rodney", "help"
    ]
    state = 'moving';
    talking = { about: null, to: null};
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
        //console.log(x, y, this.x, this.y);
    }

    interact(what, context){
        if (what == 'npc'){
            this.talk(context);
            return;
        }
        console.log('interact', what, context);
    }

    learn_keyword(what){
        if (this.keywords.includes(what)){
            return;
        }
        this.keywords.push(what);
    }

    look(x, y){
        let room = game.map.fetch_room(this.room);
        let is_exit_here = Room.is_there_an_exit_here(x, y, room);   
        let disabled = "";
        if (fetch_distance(this.x, this.y, x, y) >= 2){
            disabled = " disabled ";
        }        
        let npc_here = Room.which_npc_is_here(x,  y, room);
        let txt = "";
        if (this.at(x, y)){
            txt += "You are here.";
        }
        if (is_exit_here){
            txt += `A <button id='interact-door-${this.room}' class='interact'>door</button> to 
                ${Room.fetch_exit(x,y, room).to.split('_').join(' ')} is here.`
        }
        
        if (npc_here != null){
            txt += `<button id='interact-npc-${npc_here.name}' class='interact' ${disabled}>${npc_here.description}</button>`;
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

    talk(name, about){
        let npc = game.fetch_npc_by_name(name);
        if (npc == null || fetch_distance(this.x, this.y, npc.x, npc.y) >= 2){
            return;
        }
        this.state = 'talking';
        this.talking.to = name;
        this.talking.about = about;
        if (npc.wants_to_talk_about != null){
            this.talking.about = npc.wants_to_talk_about;            
            this.learn_keyword(npc.wants_to_talk_about);
            npc.wants_to_talk_about = null;
        }
    }

}