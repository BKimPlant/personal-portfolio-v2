class UIManager {
    displayMainMenu() {

       /* displayBlinkingUIMessage(content, position); {
            const message = add([
                text(content, { size: 20, font: "Body" }),
                area(),
                anchor("center"),
                pos(position),
                opacity(),
                state("flash-up", ["flash-up", "flash-down"]),
            ])

            message.onStateEnter("flash-up", async () => {
                await tween(
                    message.opacity,
                    0,
                    0.5,
                    (nextOpacityValue) => message.opacity = nextOpacityValue,
                    easings.linear
                )
                message.enterState("flash-down")
            })

            message.onStateEnter("flash-down", async () => {
                await tween(
                    message.opacity,
                    1,
                    0.5,
                    (nextOpacityValue) => message.opacity = nextOpacityValue,
                    easings.linear
                )
                message.enterState("flash-up")
            })
        }*/

        add([
            sprite("bgplaceholder"),
            scale(0.32)
        ])
        add([
            sprite("logo"),
            area(),
            anchor("center"),
            pos(center()),
            scale(1)
        ])
        /*this.displayBlinkingUIMessage(
            "Press 'Enter' to start game!",
            vec2(center().x, center(),y + 100)
        )*/
        onKeyPress("enter", () => {
        play("start", { speed: 1.5 })
        go("main")
        })
    }
}

export const uiManager = new UIManager()