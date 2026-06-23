const container = document.querySelector("#container");

container.addEventListener('mouseover', (event) => {
    let target = event.target;
    target.setAttribute("style", "background-color: blue;");
});

function makeGridElements (gridSize) {
    for (let i=0; i < gridSize; i++ ) {
        const div = document.createElement("div");
        div.classList.add("grid-element");
        container.appendChild(div);
    };
};

makeGridElements(16*16);