// Cards + filters //

const classic = document.querySelector("#classic");
const modern = document.querySelector("#modern");

const price = document.querySelector("#price");

const family = document.querySelector("#family");
const petFriendly = document.querySelector("#pet-friendly");

const nyhavnCard = document.querySelector("#nyhavn-card");
const strandCard = document.querySelector("#strand-card");
const wakeupCard = document.querySelector("#wakeup-card");

const nyhavnPin = document.querySelector("#nyhavn-pin");
const strandPin = document.querySelector("#strand-pin");
const wakeupPin = document.querySelector("#wakeup-pin");


classic.addEventListener("change", classicFilter);
modern.addEventListener("change", modernFilter);
price.addEventListener("input", priceFilter);

family.addEventListener("change", defaultFilter);
petFriendly.addEventListener("change", defaultFilter);

console.log(nyhavnPin);
console.log(strandPin);
console.log(wakeupPin);

function classicFilter() {

    if (classic.checked) {
        modern.checked = false;
        price.value = 1300;

        strandCard.style.display = "grid";
        nyhavnCard.style.display = "none";
        wakeupCard.style.display = "none";

        strandPin.style.display = "flex";
        nyhavnPin.style.display = "none";
        wakeupPin.style.display = "none";


} else {
        strandCard.style.display = "grid";
        nyhavnCard.style.display = "grid";

        strandPin.style.display = "flex";
        nyhavnPin.style.display = "flex";
    }
}
    function modernFilter() {

    if (modern.checked) {
        classic.checked = false;
        price.value = 1300;

        nyhavnCard.style.display = "grid";
        strandCard.style.display = "none";
        wakeupCard.style.display = "none";

        nyhavnPin.style.display = "flex";
        strandPin.style.display = "none";
        wakeupPin.style.display = "none";

    } else {
        nyhavnCard.style.display = "grid";
        strandCard.style.display = "grid";

        nyhavnPin.style.display = "flex";
        strandPin.style.display = "flex";
    }
}

function priceFilter() {

if (price.value <= 1000) {
        nyhavnCard.style.display = "none";
        strandCard.style.display = "none";
        wakeupCard.style.display = "grid";

        nyhavnPin.style.display = "none";
        strandPin.style.display = "none";
        wakeupPin.style.display = "flex";

        classic.checked = false;
        modern.checked = false;
        family.checked = false;
        petFriendly.checked = false;

} else {
        nyhavnCard.style.display = "grid";
        strandCard.style.display = "grid";
        wakeupCard.style.display = "none";

        nyhavnPin.style.display = "flex";
        strandPin.style.display = "flex";
        wakeupPin.style.display = "none";
}
}

function defaultFilter() {

    classic.checked = false;
    modern.checked = false;
    price.value = 1300;
    
    nyhavnCard.style.display = "grid";
    strandCard.style.display = "grid";
    wakeupCard.style.display = "none";

    nyhavnPin.style.display = "flex";
    strandPin.style.display = "flex";
    wakeupPin.style.display = "none";
}