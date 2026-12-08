
// 1. AUTOMATIC WELCOME POP-UP
window.onload = function() {
    alert("Welcome to Husnina's World! 🎀\n\nA little website made with love, just for you! ♡");
};


// 2. SURPRISE MESSAGE
function showMessage() {
    const message = document.getElementById("demo");

    if (message) {
        message.innerHTML =
            "You are one of a kind! Never forget how special you are. Love you lots! ♡";
    }
};


// 3. BACK TO TOP
function backToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};


// 4. CHANGE BACKGROUND
function changeBackground() {
    document.body.style.backgroundColor = "#ffe4ef";
};


// 5. SHOW DATE
function showDate() {
    const today = new Date();
    alert("Today's date is: " + today.toDateString());
};
