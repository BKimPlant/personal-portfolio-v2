import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";
import { load } from "./utils/loader.js"
import { uiManager } from "./utils/UIManager.js"
import { Level } from "./utils/level.js"
import { level1Layout, level1Mappings } from "./content/overworld/overworldLayout.js"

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