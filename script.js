const container = document.querySelector("#container")
const button = document.querySelector("button")


function start(){
    makeGrid(16)
    makeHover()
}

start()

button.addEventListener("click", () => {
    let size = prompt("What size grid? (enter a number)")
    while (size > 100 || size < 0 || !Number.isInteger(size)){
        size = prompt("Invalid input! Please enter a number between 0 and 100!")
    }
    removeNodes()
    makeGrid(size)
    makeHover()
})

function removeNodes(){
    while(container.firstChild){
        container.removeChild(container.lastChild)
    }
}

function makeGrid(size){
    container.style.setProperty('--n', size)
    for (let i = 0; i < size; i++){
        for (let j = 0; j < size; j++){
            const square = document.createElement("div")
            square.classList.add("square")
            container.appendChild(square)
        }
    }
}
function makeHover(){
    const squares = document.querySelectorAll(".square")
    const squaresArr = [...squares]
    squaresArr.forEach((square) => {
    square.addEventListener("mouseenter" , () => {
        changeColor(square)
    })
})

}

function changeColor(square) {
    square.style.backgroundColor = "black";
}

