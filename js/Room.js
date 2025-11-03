class Room {
    exits = [];

    constructor(max_x, max_y, name){
        this.name = name;
        this.max_x = max_x;
        this.max_y = max_y;
        /*
        console.log(max_x, max_y);
        for (let x = 0; x < max_x; x ++){
            this.grid[x] = [];
            for (let y = 0; y < max_y; y ++){
                this.grid[x][y] = null;
            }    
        }
        */
    }

    create_exit (x, y, to, direction, to_x, to_y){
        this.exits.push({ x: x, y: y, to: to, direction: direction, to_x: to_x, to_y: to_y });
    }

    static fetch_exit(x, y, room){
        for (let exit of room.exits){
            if (exit.x == x && exit.y == y){
                
                return exit;
            }
        }
        return null;
    }

    static is_there_an_exit_here(x, y, room){
        for (let exit of room.exits){
            if (exit.x == x && exit.y == y){
                return true;
            }
        }
        return false;
    }

    static is_valid(x, y, room){
        return x >= 0 && x <= room.max_x 
            && y >= 0 && y <= room.max_y;
    }

    static which_npc_is_here(x, y, room){
        let npcs = game.fetch_all_npcs_in_room(room.name);
        let who = null;
        for (let id of npcs){            
            let npc = game.npcs[id];
            if (npc.x == x && npc.y == y){
                            console.log(npc, x, y);

                return npc;
            }
        }
        return who;
    }
}