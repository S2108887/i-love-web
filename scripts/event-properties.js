const knop = document.querySelector("button")
const muisvak = document.querySelector(".muisvak")
const body = document.querySelector("body")

let toetsen = []

knop.addEventListener("click", (event) => {
    console.log(event.type);      // "click"
    console.log(event.target);    // element clicked
    console.log(event.timeStamp); // when element was created
})

muisvak.addEventListener("mouseover", muisvakActie)
muisvak.addEventListener("mousemove", muisBeweegActie)

body.addEventListener("keypress", toestenbordActie)


function muisvakActie(event) {
    console.log(`screenX: ${event.screenX}`) //Horizontale positie van muis
    console.log(`screenY: ${event.screenY}`) //Verticale positie van muis
    console.log(`shiftKey: ${event.shiftKey}`) //Of de shiftknop is ingedrukt.
    console.log(`altKey: ${event.altKey}`) //Of de altknop is ingedrukt.

    //Het object waar de muis vandaan kwam. Voor andere muis-events is de betekenis anders.
    console.log(event.relatedTarget)
    console.log(event)
}

function muisBeweegActie(event) {
    console.log(`Muis-x: ${event.screenX}`) //Horizontale positie van muis
    console.log(`Muis-y: ${event.screenY}`) //Verticale positie van muis
}

function toestenbordActie(event) {
    if (event.key === "Enter") {
        console.log(toetsen.join(""))//Plak alle letters aan elkaar.
        toetsen = []
    }
    else {
        toetsen.push(event.key)
    }



}

