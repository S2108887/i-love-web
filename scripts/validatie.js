
//Het plaatsen van customValidity moet weer weggehaald worden, want het maakt de input invalid.
const stadFieldset = document.querySelector('fieldset:has(input[name="stad"])')
stadFieldset.addEventListener("input", verwijderCustomValidity)

const stadInputs = document.querySelectorAll('input[name="stad"]')
for (const input of stadInputs) {
    input.addEventListener("invalid", plaatsNogGeenStadBericht)
}

function plaatsNogGeenStadBericht(event) {
    event.target.setCustomValidity("U heeft nog geen stad gekozen.")
}

function verwijderCustomValidity() {
    for (const input of stadInputs) {
        input.setCustomValidity("")
    }
}
