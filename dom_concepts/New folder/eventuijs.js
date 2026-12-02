/*eventuijs.js*/
//clicking abutton
const button = document.getElementById("clickBtn");

button.addEventListener("click", function() {
    console.log("Single click works");
});

button.addEventListener("dblclick", function() {
    console.log("Double click works");
});


// input, change, focus and blur events


const nameinput=document.getElementById("nameInput");
const nameresult= document.getElementById("nameresult");
nameinput.addEventListener("input",function(event)
{
    nameresult.textContent= event.target.value;
});
nameinput.addEventListener("blur",function()
{
    console.log("Input lost focus");
});
nameinput.addEventListener("focus",function()
{
    console.log("input focused");
});
nameinput.addEventListener("change", function() {
    console.log("Input value changed");
});

//mouse events used first created button
button.addEventListener("mouseup", function() {
    console.log("Mouse button released");
});

button.addEventListener("mousemove", function() {
    console.log("Mouse moving over button");
});

button.addEventListener("mouseenter", function() {
    console.log("Mouse entered button");
});

button.addEventListener("mouseleave", function() {
    console.log("Mouse left button");
});

button.addEventListener("mouseover", function() {
    console.log("Mouse over button");
});

button.addEventListener("mouseout", function() {
    console.log("Mouse out of button");
});

//Bubbling and capturing

//capturing: parent to child
const parent= document.getElementById("parent");
parent.addEventListener("click", function() {
    console.log("Parent capturing phase");
}, true);

// Bubbling: child to parent
parent.addEventListener("click", function() {
    console.log("Parent bubbling phase");
});


// prevent default browser action
const form= document.getElementById("myForm");
form.addEventListener("submit", function(event) {

    event.preventDefault();

    console.log("Form submission prevented");
});

//add dynamic elements
const addBtn= document.getElementById("addBtn");
addBtn.addEventListener("click",function()
{
    const newItem=document.createElement("list");
    newItem.textContent="New Item"; 
    itemList.appendChild(newItem);
    console.log("New item added");

})

// KEYBOARD EVENTS
const keyInput= document.getElementById("keyInput");
keyInput.addEventListener("keydown", function(event) {
    console.log("Key pressed: " + event.key);
    if (event.key === "Enter") {
        console.log("Enter key pressed");
    }
});
keyInput.addEventListener("keyup", function(event) {
    console.log("Key released: " + event.key);
});

// UI EVENTS: DOMCONTENTLOADED AND LOAD

document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML document is ready");
});

window.addEventListener("load", function() {
    console.log("Page and resources are loaded");
});
// SCROLL EVENT
const scrollResult = document.getElementById("scrollResult");
window.addEventListener("scroll", function() {
    scrollResult.textContent =
        "Scroll position: " + window.scrollY;

});


// RESIZE EVENT

window.addEventListener("resize", function() {
    console.log("Window size changed");
});


// EVENT OBJECT: TARGET AND CURRENTTARGET

parent.addEventListener("click", function(event) {
    console.log("Target:", event.target);
    console.log("Current target:", event.currentTarget);

});
