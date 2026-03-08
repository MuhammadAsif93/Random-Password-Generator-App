const btne1 = document.querySelector(".btn")
const inputEle = document.getElementById("input")
const copyiconEle = document.querySelector(".fa-copy")
const alertContainerEle = document.querySelector(".alert-container")

btne1.addEventListener("click", ()=>{
    createPassword()
})

copyiconEle.addEventListener("click", ()=>{
    copyPassword();
    if (inputEle.value) {
        alertContainerEle.classList.remove("active");
    setTimeout(()=>{
        alertContainerEle.classList.add("active");
    }, 2000); 
    }
    
})

function createPassword(){
    const char = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+{}[]<>?ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const passwordLength = 14;
    let password = ""

    for(let index = 0; index < passwordLength; index++){
        const randomNum = Math.floor(Math.random() * char.length);
        password += char.substring(randomNum, randomNum + 1);
    }  
    inputEle.value = password;
    alertContainerEle.innerText = password + "Copied!";
}

function copyPassword() {
  inputEle.select();
  inputEle.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(inputEle.value);
}