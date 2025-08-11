const container = document.querySelector("#container")
const button = document.querySelector("button")

button.addEventListener("click", () => {
    prompt("What size grid? (enter a number)")
    removeNodes()
})

function removeNodes(){
    while(container.firstChild){
        container.remove(container.lastChild)
    }
}

for (let i = 0; i < 16; i++){
    for (let j = 0; j < 16; j++){
        const square = document.createElement("div")
        square.classList.add("square")
        container.appendChild(square)
    }
}

const squares = document.querySelectorAll(".square")
const squaresArr = [...squares]
function changeColor(square) {
    square.style.backgroundColor = "black";
}
squaresArr.forEach((square) => {
    square.addEventListener("mouseenter" , () => {
        changeColor(square)
    })
})

