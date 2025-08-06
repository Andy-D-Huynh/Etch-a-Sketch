const container = document.querySelector("#container")

for (let i = 0; i < 16; i++){
    for (let j = 0; j < 16; j++){
        const square = document.createElement("div")
        square.classList.add("square")
        container.appendChild(square)
    }
}

const squares = document.querySelectorAll(".square")
const squaresArr = [...squares]
// function changeColor(square) {
//     square.style.backgroundColor =
// }
// squaresArr.forEach((square) => {
//     square.addEventListener("mouseenter" , () => {
//         square.addEventListener("mouseleave", () => {
//             square.
//         })
//     })
// })

