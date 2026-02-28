let inputBox=document.querySelector(".input-box");
let buttons=document.querySelectorAll('button');
let exp="";
buttons.forEach(button => {
    button.addEventListener('click',() => {
        const value=button.textContent;
        if(value==="AC") {
            exp="";
            inputBox.value="";
        } else if(value==="DEL") {
            exp=exp.slice(0,-1);
            inputBox.value=exp;
        } else if(value==="=") {
            try {
                exp=eval(exp).toString();
                inputBox.value=exp;
            } catch {
                inputBox.value="Error";
                exp="";
            }
        } else {
            exp+=value;
            inputBox.value=exp;
        }
    });
});