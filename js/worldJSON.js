const world = {
    "highgarden_apartments_at_room_451":{
        "name": "highgarden_apartments_at_room_451", "max_x": 7, "max_y": 7, 
        "exits": [
            {"x": 6, "y": 3, 
            "to": "highgarden_apartments_at_floor_4", "direction": "right", "to_x": 0, "to_y": 0}
        ]
    },
    "highgarden_apartments_at_floor_4": {
        "name": "highgarden_apartments_at_floor_4", "max_x": 3, "max_y": 25, "exits" : [
            {"x": 0, "y": 0, 
            "to": "highgarden_apartments_at_room_451", "direction": "left", "to_x": 6, "to_y": 3}
        ]
    }
};

/*
    "NAME": {
        "max_x": null, "max_y": null, 
        "exits": [{"x": null, "y": null, 
            "to": "", "direction": "", "to_x": null, "to_y": null}]
    }

*/