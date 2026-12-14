document.querySelector("#booking-form").addEventListener("submit", submitForm);

function submitForm(event) {
    event.preventDefault();

const room = document.querySelector('input[name="room"]:checked');

let total = 1045;

if (room.value == "superior") {
    document.querySelector("#summary-room").textContent = "Superior Room";
    
    total = 1245;
} else {
    document.querySelector("#summary-room").textContent = "Standard Room"
}

document.querySelector("#summary-room").textContent = room.value;

document.querySelector("#summary-name").textContent = 
document.querySelector("#first-name").value;

document.querySelector("#summary-surname").textContent =
document.querySelector("#last-name").value;

document.querySelector("#summary-email").textContent =
document.querySelector("#email").value;

document.querySelector("#summary-phone").textContent =
document.querySelector("#phone").value;


let extras = "";

if (document.querySelector("#breakfast").checked) {
    extras = extras + "breakfast ";
    total = total + 390;
}

if (document.querySelector("#late-checkout").checked) {
    extras = extras + "Late check-out ";
    total = total + 300;
}

if (extras == "") {
    extras = "None";
}

document.querySelector("#summary-extras").textContent = extras;

if (document.querySelector("#refundable-rate").checked) {
    document.querySelector("#summary-rate").textContent = "Refundable";
    total = total + 150;

} else {
    document.querySelector("#summary-rate").textContent = "Non refundable";
}

document.querySelector("#summary-total").textContent = "DKK " + total;

}
