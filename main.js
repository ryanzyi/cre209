let state = true;
const stage = document.querySelector('#stage');
const img = document.querySelector('#img');
const quote = document.querySelector('#quote');
import { quotes } from "./quotes.js";

function randInt(max) {
    return Math.floor(Math.random() * (max));
}

//
// stage.addEventListener('onclick', () => {
//
//
// });

// stage.addEventListener('mouseup', () => {
//     element.style.visibility = 'visible';
// });
//
// stage.addEventListener('mouseleave', () => {
//     element.style.visibility = 'visible';
// });
export function changeStage() {
    console.log("clicked")
    // document.getElementById("img").style.visibility = 'hidden';
    // document.getElementById("div").style.backgroundColor = "yellow";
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
        stage.style.backgroundColor = '#8ACE00';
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
// let img;
//
// function preload() {
//     // Your correctly named image file goes here
//     img = loadImage('img.jpg');
// }
//
// function setup() {
//     createCanvas(img.width, img.height);
//
//     // Load the image pixels into memory once
//     img.loadPixels();
//
//     // Set a good frame rate for smooth motion
//     frameRate(10);
// }
//
// function draw() {
//     // A time variable to make the noise flow
//     let time = frameCount * 0.02;
//
//     loadPixels();
//
//     for (let x = 0; x < width; x++) {
//         for (let y = 0; y < height; y++) {
//
//             // 1. Calculate a noise value for X and Y separately.
//             // We add an arbitrary large number (like 1000) to the Y noise calculation
//             // so the X and Y distortions don't look identical (which would just make it move diagonally).
//             let noiseX = noise(x * 0.01, y * 0.01, time);
//             let noiseY = noise(x * 0.01 + 1000, y * 0.01 + 1000, time);
//
//             // 2. Map the noise (which is normally 0 to 1) into a pixel offset.
//             // Here, it shifts pixels anywhere from -20 to 20 pixels away from their original spot.
//             let offsetX = map(noiseX, 0, 1, -20, 20);
//             let offsetY = map(noiseY, 0, 1, -20, 20);
//
//             // 3. Figure out which pixel from the original image we want to grab.
//             // We use floor() to get whole numbers, and constrain() to make sure
//             // we don't accidentally try to grab a pixel outside the image boundaries!
//             let sourceX = floor(constrain(x + offsetX, 0, width - 1));
//             let sourceY = floor(constrain(y + offsetY, 0, height - 1));
//
//             // 4. Calculate the 1D array index for both the SOURCE (original image)
//             // and DESTINATION (the canvas)
//             let sourceIndex = (sourceX + sourceY * width) * 4;
//             let destIndex = (x + y * width) * 4;
//
//             // 5. Copy the exact Red, Green, and Blue values from the shifted source pixel
//             pixels[destIndex] = img.pixels[sourceIndex];         // Red
//             pixels[destIndex + 1] = img.pixels[sourceIndex + 1]; // Green
//             pixels[destIndex + 2] = img.pixels[sourceIndex + 2]; // Blue
//             pixels[destIndex + 3] = 255;                         // Alpha (Fully opaque)
//         }
//     }
//
//     // Update the canvas with our newly arranged colored pixels
//     updatePixels();
// }