/* Copyright (c) 2020 MTHS All rights reserved
*
* Created by: Matheus and Michael
* Created on: Jan 2026
* This program will send a signal to your phone to take a picture
*/

// setup

basic.clearScreen()
basic.showString('A = photo B = front-rear (front camera)')

input.onButtonPressed(Button.A, function () {
    devices.tellCameraTo(MesCameraEvent.TakePhoto)
    basic.showIcon(IconNames.Yes)
})

input.onButtonPressed(Button.A, function () {
    devices.tellCameraTo(MesCameraEvent.ToggleFrontRear)
    basic.showIcon(IconNames.Duck)
})
