import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";
import { load } from "./utils/loader.js"
import { uiManager } from "./utils/UIManager.js"
import { Level } from "./utils/level.js"
import { level1Layout, level1Mappings } from "./content/overworld/overworldLayout.js"
import { Player } from "./entities/player.js";

kaplay({
    width: innerWidth,
    height: innerHeight,
    letterbox: true,
});

load.fonts()
load.sounds()
load.assets()

const scenes = {
    menu: () => {
        uiManager.displayMainMenu()
    },
    main: () => {
        const overworld = new Level()
        overworld.drawBackground("bgplaceholder")
        overworld.drawMapLayout(level1Layout, level1Mappings)

        const player = new Player(
            1500, 
            100,
            400,
            650,
            1
        )

        const camera = new Camera()
        camera.attach(player.gameObj, 0, -200)
    },
    aboutme: () => {

    },
    projects: () => {

    },
    socials: () => {

    }
}

for (const key in scenes) {
    scene(key, scenes[key])
}

go("menu")