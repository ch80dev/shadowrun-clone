class Input {
    input_key(key_pressed){
        let move_keys = ['w', 'a', 's', 'd'];
        if (Config.move_keys.includes(key_pressed)){
            game.player.move(Config.move_key_directions[key_pressed]);
        }
    }
}