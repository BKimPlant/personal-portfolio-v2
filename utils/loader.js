export const load = {
    fonts: () => {
        loadFont("Body", "./assets/Jersey10-Regular.ttf")
    },
    assets: () => {
        loadSprite("bgplaceholder", "./assets/bgplaceholder.png")
        loadSprite("logo", "./assets/name.png")
        loadSprite("overworld-tileset", "./assets/tileset.png", {
            sliceX: 3,
            sliceY: 3,
            anims: {
                tl: 0,
                tm: 1,
                tr: 2,
                ml: 3,
                mm: 4,
                mr: 5,
                bl: 6,
                bm: 7,
                br: 8,
            }
        })
        loadSprite("player", "./assets/spritesheet.png"), {
            sliceX: 4,
            sliceY: 2,
            anims: {
                idle: {
                    from: 0,
                    to: 3,
                    loop: true,
                },
                run: {
                    from: 4,
                    to: 7,
                    loop:true,
                },
            },
        }
    },
    sounds: () => {
        loadSound("start", "./sounds/start.mp3")
    }
}