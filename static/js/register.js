const password=document.getElementById("password");
const bar=document.getElementById("strength-bar");

password.addEventListener("keyup",()=>{

let strength=password.value.length;

if(strength<5){

bar.style.width="30%";
bar.style.background="red";

}

else if(strength<8){

bar.style.width="60%";
bar.style.background="orange";

}

else{

bar.style.width="100%";
bar.style.background="green";

}

});

function togglePassword(id){

let field=document.getElementById(id);

field.type=field.type==="password"?"text":"password";

}

document.getElementById("photo").onchange=function(e){

const reader=new FileReader();

reader.onload=function(){

document.getElementById("preview").src=reader.result;

}

reader.readAsDataURL(e.target.files[0]);

}