let form = document.querySelector("form");
let submit = document.querySelector(".btn");
let username = document.querySelector(".username");
let password = document.querySelector(".password");

form.addEventListener("submit",function(e){
    if(username.value.trim()===""){
        alert("Fill username");
        e.preventDefault();
    }
    if(username.value.trim().length<3){
        alert("username should be greater than 2 words");
        e.preventDefault();
    }
    if(password.value.trim().length<4){
        alert("password should be stronger more than 8 words");
        e.preventDefault();
    }
    
});

username.addEventListener("input",function(){
    if(username.value.trim().length>20){
        alert("username should be smaller than 20 words and bigger than 3 words");
    }
})

password.addEventListener("input",function(){
    if(password.value.trim().length>20){
        alert("password should be less than 20 words");
    }
})