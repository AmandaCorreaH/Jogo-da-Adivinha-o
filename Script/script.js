const result = document.getElementById("result")

let random = Math.floor(Math.random() * 10 + 1)

let value = null

function guessNumber(){
    const inputValue = document.getElementById("numberValue").value
    value = Number(inputValue)
    
    if(value < 1 || value > 10){
        result.textContent = ""
        return
    }
    
    try {
         if(value === random){
            result.textContent = "Voce Acertou: " + value
         } else if (value > random){
            result.textContent = "alto !"
         } else{
            result.textContent = "baixo !"
         }
    } catch (error) {
        console.log(error)
    }
}