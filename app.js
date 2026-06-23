const container = document.querySelector("#container");
const gridSizeButton = document.querySelector("#grid-size");

let gridSize = 16;

container.addEventListener('mouseover', (event) => {
    let target = event.target;
    target.style.backgroundColor = `rgb(${getRandomNumber()}, ${getRandomNumber()}, ${getRandomNumber()})`;

    if (target.style.opacity > 0) {
        target.style.opacity = parseFloat(target.style.opacity) - 0.1;
    };
});

gridSizeButton.addEventListener('click', () => {
    do {
        gridSize = parseInt(prompt("Enter a new size for the grid:"));
    } while (gridSize <= 0 || gridSize > 100 || isNaN(gridSize));
    deleteGridElements(container);
    makeGridElements(gridSize);
    console.log(gridSize);
    console.log(calculateGridElementSize(gridSize));
});

function makeGridElements (gridSize) {
    let newGridElementSize = calculateGridElementSize(gridSize);
    for (let i=0; i < gridSize**2; i++ ) {
        const div = document.createElement("div");
        div.classList.add("grid-element");
        div.style.opacity = 1;
        div.style.width = div.style.height = newGridElementSize + "px";
        container.appendChild(div);
    };
};

function deleteGridElements(element){
    element.innerHTML = "";
};

function calculateGridElementSize(gridSize) {
    return 1080 / gridSize;
};

function getRandomNumber() {
  return Math.random() * 255;
}

makeGridElements(gridSize);
console.log(calculateGridElementSize(gridSize));