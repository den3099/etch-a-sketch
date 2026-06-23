const container = document.querySelector("#container");
const gridSizeButton = document.querySelector("#grid-size");

let gridSize = 256;

container.addEventListener('mouseover', (event) => {
    let target = event.target;

    if (target.style.opacity > 0) {
        target.style.opacity = parseFloat(target.style.opacity) - 0.1;
    };
});

gridSizeButton.addEventListener('click', () => {
    do {
        gridSize = parseInt(prompt("Enter a new size for the grid:"));
    } while (gridSize <= 0 || gridSize > 100 || isNaN(gridSize));
    deleteGridElements(container);
    makeGridElements(gridSize*gridSize);
    console.log(gridSize);
});

function makeGridElements (gridSize) {
    for (let i=0; i < gridSize; i++ ) {
        const div = document.createElement("div");
        div.classList.add("grid-element");
        div.style.opacity = 1;
        container.appendChild(div);
    };
};

function deleteGridElements(element){
    element.innerHTML = "";
};

makeGridElements(gridSize);