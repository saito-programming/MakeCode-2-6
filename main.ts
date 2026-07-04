input.onButtonPressed(Button.A, function () {
    if (数 < 10) {
        数 += 1
    }
    basic.showNumber(数)
})
input.onButtonPressed(Button.B, function () {
    if (数 > 0) {
        数 += -1
    }
    basic.showNumber(数)
})
let 数 = 0
数 = 0
