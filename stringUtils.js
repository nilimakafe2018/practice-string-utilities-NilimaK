//capitalize the first letter of a string
function capitalize(str) {
    if (!str || typeof str !== "string") return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
}

//reserve the character in a string
function reverse(str){
    if (!str || typeof str !== "string") return "";
    return str.split("").reverse().join("");
}

//checkig if substring exists within strings
function contains(str, substr) {
    if (!str || !substr || typeof str !== "string" || typeof substr !== "string") {
        return false;
    }
    return str.includes(substr);
}

//export the function so they can use in app.js
module.exports = {capitalize, reverse, contains}; 