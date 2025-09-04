const mainelem=document.querySelector(".main");
const passworelem=document.createElement("input");
passworelem.setAttribute("placeholder","generate password");
passworelem.classList.add("password");
passworelem.addEventListener("keypress", (e)=>{
    e.preventDefault();
})
//buttons
const generatebtn=document.createElement("button");
generatebtn.classList.add("password-btn");
generatebtn.innerText="generate";
generatebtn.addEventListener("click", ()=>{
    let password=generatePassword(15)
passworelem.value=password;
})
// 

//copy
const copyBtn=document.createElement("button");
copyBtn.classList.add("password-btn");
copyBtn.innerText="copy";
copyBtn.addEventListener("click", ()=>{
    navigator.clipboard.writeText(passworelem.value);
});
//
function generatePassword(passwordlength){
    const numC = "0123456789"
    const upperC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const lowerC = "abcdefghijklmnopqrstuvwxyz"
    const symbolC = "!@#$%^&*()_+"

    const allchars=numC+upperC+lowerC+symbolC;
    let randomstr='';

    for(let i=0;i<passwordlength;i++){
        let randomNumber=Math.floor(Math.random()*allchars.length);
        randomstr+=allchars[randomNumber];
    }
    return randomstr;
}


//
mainelem.appendChild(passworelem);
mainelem.appendChild(generatebtn);
mainelem.appendChild(copyBtn);

