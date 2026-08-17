const socket = io();

function sendMessage(){

    const input = document.getElementById("message");

    if(input.value=="") return;

    socket.emit("message", input.value);

    input.value="";
}

socket.on("message", function(msg){

    const box=document.getElementById("messages");

    box.innerHTML+=`
    <div class="message">
        ${msg}
    </div>
    `;

    box.scrollTop=box.scrollHeight;

});
