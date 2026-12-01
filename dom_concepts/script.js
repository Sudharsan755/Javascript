//script.js

console.log("Page Title: ",document.title);
console.log("Page url: ",document.url);
console.log("Body: ",document.body);
console.log("Head: ",document.head);
console.log("Root: ",document.documentElement);
document.title="Student Dashboard";
document.body.style.backgroundColor="LightYellow";
//dom is document based , works with webpage content
//changing the document title
console.log(document.title);
document.title="My Student Dashboard";
console.log("Body: ",document.body);
document.body.style.backgroundColor="LightBlue";
console.log("Root: ",document.documentElement);
//

console.log("Window +",window);
console.log("Browser environment started");
console.log(window.self);
console.log(window.location.href);
console.log(document.title);
console.log(window.innerHeight);
console.log(window.innerWidth);
document.title="Intern javaScript Practice";
//bom objects- browser based works with browser features like location, history, navigator,screen

//console.log(history.back()); //moves backward to home page
console.log(history.forward());

console.log("Browser:", navigator.userAgent);
console.log("Current URL:", location.href);
console.log("Screen Width:", screen.width);
console.log("Screen Height:", screen.height);


//dom events

let heading=document.getElementById("title");
console.log(heading);
console.log(heading.textContent);
let classname= document.getElementsByClassName("student");
console.log(classname);
console.log(classname[1].textContent);
let paragraphs= document.getElementsByTagName("p");
console.log(paragraphs.length);
console.log(paragraphs[2].textContent);
//query selector only returns the first matching elements
let cssheading= document.querySelector("#title");
let cssstudent=document.querySelector(".student");
console.log(cssheading);
console.log(cssstudent);
//query selectorall returns the all value
let allheading=document.querySelectorAll(".student");
console.log(allheading);

console.log("Browser environment started");
console.log(window.self);
console.log(window.location.href);
console.log(document.title);
console.log(window.innerHeight);
console.log(window.innerWidth);
document.title="Intern javaScript Practice";
console.log(document.title);
console.log(document.URL);
console.log(document.head);
console.log(document.body);
console.log(document.documentElement);
console.log(document.characterSet);
console.log(document.domain);
console.log(document.hidden);
console.log(document.cookie);

