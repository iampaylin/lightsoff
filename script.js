const flashlight = document.getElementById('flashlight');
const lamp = document.getElementById('lamp');
let setFlashlightStatus = false;

function checkFlashlight() {
    if (setFlashlightStatus === false) {
        setFlashlightStatus = true
        lamp.classList.replace('isOff', 'isOn')
    } else {
        setFlashlightStatus = false
        lamp.classList.replace('isOn', 'isOff')
    }
}