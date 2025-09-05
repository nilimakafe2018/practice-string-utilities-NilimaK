//import functions from stringUtils.js

const {capitalize, reverse, contains} = require("./stringUtils");

    //testing capitalize
    console.log(capitalize("modules"));
    console.log(capitalize(""));
    console.log(capitalize(undefined));
    console.log(capitalize("Practicing string utilities"));


    //testing reverse
    console.log(reverse("launchcode"));
    console.log(reverse("JavaScript"));
    console.log(reverse(""));
    console.log(reverse("esrever"));
    console.log(reverse(undefined));


    //testing contains
    console.log(contains("hello world", "world"));
    console.log(contains("hello world", "moon"));
    console.log(contains("", "test"));
    console.log(contains("LauncnCode Software Development", "JavaScript"));



