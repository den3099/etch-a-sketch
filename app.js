const container = document.querySelector("#container");

function makeGridElements (gridSize) {
    for (let i=0; i < gridSize; i++ ) {
        const div = document.createElement("div");
        container.appendChild(div);
    };
};

makeGridElements(16*16);