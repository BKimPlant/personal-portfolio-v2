export function generateMappings(tileType) {
    return {
        0: () => [
            sprite('overworld-tileset'),
            area(),
            body({ isStatic: true }),
            offscreen()
        ],
        1: () => [
            sprite('overworld-tileset', {anim: "tm"}),
            area(),
            body({ isStatic: true }),
            offscreen()
        ],
        2: () => [
            sprite('overworld-tileset', {anim: "tr"}),
            area(),
            body({ isStatic: true }),
            offscreen()
        ],
        3: () => [
            sprite('overworld-tileset', {anim: "ml"}),
            area(),
            body({ isStatic: true }),
            offscreen()
        ],
        4: () => [
            sprite('overworld-tileset', {anim: "mm"}),
            area(),
            body({ isStatic: true }),
            offscreen()
        ],
        5: () => [
            sprite('overworld-tileset', {anim: "mr"}),
            area(),
            body({ isStatic: true }),
            offscreen()
        ],
        6: () => [
            sprite('overworld-tileset', {anim: "bl"}),
            area(),
            body({ isStatic: true }),
            offscreen()
        ],
        7: () => [
            sprite('overworld-tileset', {anim: "bm"}),
            area(),
            body({ isStatic: true }),
            offscreen()
        ],
        8: () => [
            sprite('overworld-tileset', {anim: "br"}),
            area(),
            body({ isStatic: true }),
            offscreen()
        ]
    }
}