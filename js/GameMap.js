class GameMap {
    grid = [];
    rooms = {};
    constructor(max_x, max_y){
        for (let x = 0; x < Config.max_x; x ++){
            this.grid[x] = [];
            for (let y = 0; y < Config.max_y; y ++){
                this.grid[x][y] = null;            
            }    
        }
        this.rooms = world;

    }
    at (x, y){
        return this.grid[x][y];
    }

    fetch_room(which){
        return this.rooms[which];
    }

    is (x, y, what){
        this.grid[x][y] = what;
    }
}