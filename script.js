


function gridSize(n){
    let gridContainer= document.createElement("div")
    gridContainer.id="div-container"
    document.body.appendChild(gridContainer)
    for (i=0;i<n*n;i++){
        
        let a =  document.createElement("div")
        a.classList.add("cell")
        a.style.width=`${640/n}px`
        a.style.height=`${640/n}px`
        document.getElementById("div-container").appendChild(a)
        
    }

    let cellQuery = document.querySelectorAll(".cell")
    cellQuery.forEach((el) => {
        el.addEventListener("mouseover",function (){
        el.style.backgroundColor="black" 
    })

})
}




gridSize(64)



let gridButton = document.getElementById("gridSizeButton")
gridButton.addEventListener("click", function () {
    let oldGrid = document.getElementById("div-container")
    oldGrid.remove()
    a = prompt("Preffered grid size:")
    gridSize(a)
    
})