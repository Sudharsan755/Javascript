//pracScript.js for practise session
console.log(document.title);
console.log(location.href);


/*console.log(window.document);
console.log(document);*/
//console.log(navigator.userAgent);


/*console.log(screen.width);
document.title="Welcome to Student Dashboard SUdharsan";
window.alert("Welcome Student");
document.querySelector("h1").textContent="Welcome to Studnet Dashboard";
console.log(document.title);*/

//practice-2

/*let heading = document.querySelector("h1");

console.log(heading.parentElement);
console.log(heading.nextElementSibling);

let student= document.getElementById("student");
console.log("children : ",student.children);
console.log("childNodes : ", student.childNodes);
console.log("firstElementChild: ",student.firstElementChild);
console.log("lastElementChild : ",student.lastElementChild);
console.log("ChildElementCount: ",student.childElementCount);
console.log("firstChild: ",student.firstChild);
console.log("lastChild : ",student.lastChild);*/

//

// Display document information
console.log("Document Title:", document.title);
console.log("Document URL:", document.URL);
console.log("Document Head:", document.head);
console.log("Document Body:", document.body);
console.log("Root Element:", document.documentElement);
// Change the webpage title
document.title = "Intern Dashboard";
// Create a new paragraph
let message = document.createElement("p");
message.textContent = "Document topic completed!";
// Add paragraph to webpage
document.body.append(message);


