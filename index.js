const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function generatePasswords(){
let inputValue = document.querySelector("input").value
    let generatedPasswordFirst = ""
    let generatedPasswordSecond = ""
for (let i = 0 ; i < inputValue;i+=1){
    let random = Math.floor(Math.random() * characters.length)
    generatedPasswordFirst += characters[random]
}
for (let i = 0 ; i < inputValue;i+=1){
    let random = Math.floor(Math.random() * characters.length)
    generatedPasswordSecond += characters[random]
}
document.getElementById("password-first").textContent = generatedPasswordFirst
document.getElementById("password-second").textContent = generatedPasswordSecond
}


