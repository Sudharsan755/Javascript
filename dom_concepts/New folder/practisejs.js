let heading= document.querySelector("h1");
//parent
console.log(heading.parentElement);
console.log(heading.parentElement.children);
console.log(heading.nextElementSibling);
console.log(heading.previousElementSibling);
console.log(document.body.firstElementChild);
console.log(heading.children);

//search a Dom for manipulation
let title = document.getElementById("heading");
let first = document.querySelector(".message");
let all = document.querySelectorAll(".message");

console.log(title.textContent);
console.log(first.textContent);
console.log(all.length);

//Node properties

let box= document.querySelector("#box");
console.log(box.nodeType);
console.log(box.tagName);
console.log(box.textcontent);
console.log(box.innerHTML);
let input = document.querySelector("#name");

console.log(input.getAttribute("value")); // "Alex"
console.log(input.value);                 // Current value

let heading2 = document.querySelector("h2");

// Change text
heading2.textContent = "Node properties";
// Change HTML
heading2.innerHTML = "<strong>Welcome!</strong>";


//eventlistener
let parent = document.querySelector("#parent");

parent.addEventListener("click", function(event) {
  console.log(event.target);
  console.log(event.currentTarget);
});
//event listener

let btn = document.getElementById("child");

btn.addEventListener("dblclick",function()
{
    alert("double Button clicked");
});


let uname= document.getElementById("Username");
let message= document.getElementById("data");
uname.addEventListener("focus",function()
{
    message.textContent="enter u name";
});
uname.addEventListener("input",function()
{
    message.textContent="Typing: "+uname.value;
});
uname.addEventListener("blur",function()
{
    message.textContent="You left the username field";
});

document.addEventListener("keydown", (event) => {
  console.log("Key pressed:", event.key);
});

document.addEventListener("keyup", (event) => {
  console.log("Key released:", event.key);
});