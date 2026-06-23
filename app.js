const container = document.querySelector("#container");

container.addEventListener('mouseover', (event) => {
    let target = event.target;

    if (target.style.opacity > 0) {
        target.style.opacity = parseFloat(target.style.opacity) - 0.1;
    };
});

function makeGridElements (gridSize) {
    for (let i=0; i < gridSize; i++ ) {
        const div = document.createElement("div");
        div.classList.add("grid-element");
        div.style.opacity = 1;
        container.appendChild(div);
    };
};

makeGridElements(16*16);