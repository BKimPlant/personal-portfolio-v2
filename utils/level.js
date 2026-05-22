export class Level {

    drawMapLayout(levelLayout, mappings) {
        const layerSettings = {
            tileWidth: 32,
            tileHeight: 32,
            tiles: mappings
        }

        this.map = []
        for (const layerLayout of levelLayout) {
            this.map.push(addLevel(layerLayout, layerSettings))
        }

        for (const layer of this.map) {
            layer.use(scale(0.32)) 
        }
    }

    drawBackground(bgplaceholder) {
        add([sprite(bgplaceholder), fixed(), scale(0.32)])
    }
}