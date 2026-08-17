// Select Elements

const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const friends = document.querySelectorAll(".friend");
const searchBox = document.querySelector(".search-box");

// Get Current Time

function getTime(){

    const now = new Date();

    return now.toLocaleTimeString([],{

        hour:"2-digit",
        minute:"2-digit"

    });

}

// Send Message

function sendMessage(){

    const text = input.value.trim();

    if(text==="") return;

    const div = document.createElement("div");

    div.className="message sent";

    div.innerHTML=`
        ${text}
        <span class="time">${getTime()}</span>
    `;

    messages.appendChild(div);

    input.value="";

    messages.scrollTop=messages.scrollHeight;

}

// Button Click

sendBtn.addEventListener("click",sendMessage);

// Press Enter

input.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});

// Friend Search

searchBox.addEventListener("keyup",function(){

    const value=this.value.toLowerCase();

    friends.forEach(friend=>{

        friend.style.display=
            friend.textContent.toLowerCase().includes(value)
            ? "block"
            : "none";

    });

});