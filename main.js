let state = true;
const stage = document.querySelector('#stage');
const img = document.querySelector('#img');
const quote = document.querySelector('#quote');
import { quotes } from "./quotes.js";

function randInt(max) {
    return Math.floor(Math.random() * (max));
}
export function changeStage() {
    console.log("clicked")
    const grainStyle = document.getElementById('grained-animation-stage');

    if (state) {
        img.style.display = 'none';
        // img.style.opacity = '30%';
        if (grainStyle) {
            grainStyle.disabled = true;
        }

        quote.textContent = quotes[randInt(quotes.length)]
        quote.style.display = 'initial';
        quote.style.position = '50px';
        stage.style.backgroundColor = 'rgba(255,255,255,0.43)';
        stage.style.opacity = '80%';
        state = false;
        console.log("removed img");
    } else {
        quote.style.display = 'none';
        img.style.display = 'initial';
        if (grainStyle) {
            grainStyle.disabled = false;
        }
        state = true;
    }
}

window.changeStage = changeStage;