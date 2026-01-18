const characters = ["A", "B", "C", "D", "E", "F","G","H","I","J", "K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","0","1","2","3","4","5",
    "6","7","8","9","~","'","!","@","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
    "/"
];

let passwordElementOne = document.getElementById("passwordOne")
let passwordElementTwo = document.getElementById("passwordTwo")


function getRandomNumberOne(){
    let randomNumber = Math.floor(Math.random()* characters.length)
    return characters[randomNumber]
}

function getRandomNumberTwo(){
    let randomNumber = Math.floor(Math.random()* characters.length)
    return characters[randomNumber]
}

hasGenerated = false

function getPasswords(){
    for (i=0; i < 17; i++){
        passwordElementOne.textContent += getRandomNumberOne()
        passwordElementTwo.textContent += getRandomNumberTwo()
        hasGenerated=true
    }
}

function generatePasswords(){
    if (hasGenerated === false){
        getPasswords()
    }
}




