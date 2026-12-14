// Get HTML elements

const peerIdDisplay = document.getElementById("peerId");

const generateBtn = document.getElementById("generateBtn");

const remotePeerInput =
    document.getElementById("remotePeerId");

const connectBtn =
    document.getElementById("connectBtn");

const statusText =
    document.getElementById("status");

const chatBox =
    document.getElementById("chatBox");

const messageInput =
    document.getElementById("messageInput");

const sendBtn =
    document.getElementById("sendBtn");


// Variables

let myPeerId = "";

let connectedPeer = "";

let isConnected = false;


// Generate Random Peer ID

function generatePeerId() {

    const randomNumber =
        Math.floor(1000 + Math.random() * 9000);

    myPeerId = "PEER-" + randomNumber;

    peerIdDisplay.textContent = myPeerId;

    addSystemMessage(
        "Your Peer ID has been generated."
    );
}


// Connect to another peer

function connectPeer() {

    const peerId =
        remotePeerInput.value.trim();

    if (myPeerId === "") {

        alert("Please generate your Peer ID first.");

        return;
    }


    if (peerId === "") {

        alert("Please enter another Peer ID.");

        return;
    }


    if (peerId === myPeerId) {

        alert("You cannot connect to yourself.");

        return;
    }


    connectedPeer = peerId;

    isConnected = true;


    statusText.textContent =
        "Status: Connected to " + connectedPeer;

    statusText.style.color = "green";


    addSystemMessage(
        "Connected successfully to " +
        connectedPeer
    );
}


// Send Message

function sendMessage() {

    const message =
        messageInput.value.trim();


    if (!isConnected) {

        alert("Connect to a peer first.");

        return;
    }


    if (message === "") {

        return;
    }


    // Display sent message

    addMessage(
        "You: " + message,
        "sent"
    );


    messageInput.value = "";


    // Demo peer reply

    setTimeout(function () {

        addMessage(
            connectedPeer +
            ": Message received!",
            "received"
        );

    }, 700);
}


// Add Chat Message

function addMessage(text, type) {

    const message =
        document.createElement("div");

    message.classList.add(
        "message",
        type
    );

    message.textContent = text;

    chatBox.appendChild(message);


    chatBox.scrollTop =
        chatBox.scrollHeight;
}


// Add System Message

function addSystemMessage(text) {

    const message =
        document.createElement("p");

    message.classList.add(
        "system-message"
    );

    message.textContent = text;

    chatBox.appendChild(message);


    chatBox.scrollTop =
        chatBox.scrollHeight;
}


// Button Events

generateBtn.addEventListener(
    "click",
    generatePeerId
);


connectBtn.addEventListener(
    "click",
    connectPeer
);


sendBtn.addEventListener(
    "click",
    sendMessage
);


// Send using Enter key

messageInput.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            sendMessage();

        }

    }
);