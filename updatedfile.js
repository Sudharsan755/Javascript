
"use strict";

// ======================================
// 1. SYNCHRONOUS PROGRAMMING
// ======================================

console.log("Synchronous programming");
console.log("Start");
console.log("Processing");
console.log("Completed");


// ======================================
// 2. ASYNCHRONOUS EXECUTION
// ======================================

console.log("\nAsynchronous execution");

console.log("Order placed");

setTimeout(() => {
    console.log("Food prepared");
}, 2000);

console.log("Customer can do other work");


// ======================================
// 3. STUDENT DETAILS
// ======================================

console.log("\nStudent details requested");

setTimeout(() => {
    console.log("Student details received");
}, 3000);

console.log("Other operations can continue");


// ======================================
// 4. setInterval AND clearInterval
// ======================================

let timer1 = setInterval(() => {
    console.log("Running");
}, 3000);

setTimeout(() => {
    clearInterval(timer1);
    console.log("Process completed");
}, 4000);


// ======================================
// 5. ONLINE SHOPPING ORDER
// ======================================

console.log("\nOrder placed");

setTimeout(() => {
    console.log("Payment successful");
}, 2000);

setTimeout(() => {
    console.log("Order shipped");
}, 4000);

console.log("User can browse other products");


// ======================================
// 6. REPEATED EXECUTION AND STOPPING
// ======================================

const task6 = setInterval(() => {
    console.log("Checking server");
}, 2000);

setTimeout(() => {
    clearInterval(task6);
    console.log("Server checking stopped");
}, 5000);


// ======================================
// 7. CALLBACK FUNCTION
// ======================================

function greet(callback) {
    callback();
}

function displayGreeting() {
    console.log("Hello student");
}

greet(displayGreeting);


// ======================================
// 8. STUDENT MARKS CALCULATOR
// ======================================

function calculateMarks(a, b, callback) {
    let total = a + b;
    callback(total);
}

function displayTotal(result) {
    console.log("Total marks:", result);
}

calculateMarks(56, 70, displayTotal);


// ======================================
// 9. ANONYMOUS CALLBACK
// ======================================

function processAnonymous(callback) {
    callback();
}

processAnonymous(function () {
    console.log("Hello");
});


// ======================================
// 10. ARROW FUNCTION CALLBACK
// ======================================

function processArrow(callback) {
    callback();
}

processArrow(() => {
    console.log("Hello world");
});


// ======================================
// 11. MULTIPLE CALLBACK OPERATIONS
// ======================================

function calculateStudentMarks(a, b, c, sumCallback, averageCallback) {
    let total = a + b + c;
    let average = total / 3;

    sumCallback(total);
    averageCallback(average);
}

function displaySum(result) {
    console.log("Total:", result);
}

function displayAverage(result) {
    console.log("Average:", result);
}

calculateStudentMarks(95, 85, 90, displaySum, displayAverage);


// ======================================
// 12. WELCOME CALLBACK
// ======================================

function welcome(callback) {
    callback();
}

welcome(() => {
    console.log("Welcome to JavaScript internship");
});


// ======================================
// 13. ASYNCHRONOUS CALLBACK
// ======================================

function greetUser(callback) {
    console.log("Greeting started");

    setTimeout(() => {
        callback();
    }, 2000);
}

function displayWelcome() {
    console.log("Welcome user");
}

greetUser(displayWelcome);


// ======================================
// 14. EMPLOYEE INFORMATION
// ======================================

function getEmployee(callback) {
    setTimeout(() => {
        let details = {
            id: 21,
            name: "Ram",
            salary: 67000
        };

        callback(details);
    }, 3000);
}

function displayEmployee(data) {
    console.log(data);
}

getEmployee(displayEmployee);


// ======================================
// 15. MULTIPLE PROCESSES
// ======================================

function processOrder(callback) {
    console.log("Order received");

    setTimeout(() => {
        callback();
    }, 2000);

    console.log("User can continue shopping");
}

function displayOrder() {
    console.log("Order processed");
}

processOrder(displayOrder);


// ======================================
// 16. CALLBACK HELL
// ======================================

function placeOrder(callback) {
    setTimeout(() => {
        console.log("Order placed");
        callback();
    }, 1000);
}

function makePayment(callback) {
    setTimeout(() => {
        console.log("Payment successful");
        callback();
    }, 1000);
}

function shipOrder(callback) {
    setTimeout(() => {
        console.log("Shipping completed");
        callback();
    }, 1000);
}

placeOrder(() => {
    makePayment(() => {
        shipOrder(() => {
            console.log("Order completed");
        });
    });
});


// ======================================
// 17. LOGIN, PROFILE, DASHBOARD
// ======================================

function login(callback) {
    setTimeout(() => {
        console.log("Login successful");
        callback();
    }, 1000);
}

function getProfile(callback) {
    setTimeout(() => {
        console.log("Profile loaded");
        callback();
    }, 1000);
}

function displayDashboard() {
    setTimeout(() => {
        console.log("Dashboard displayed");
    }, 1000);
}

login(() => {
    getProfile(() => {
        displayDashboard();
    });
});


// ======================================
// 18. PROMISE - LOGIN
// ======================================

let loginPromise = new Promise((resolve, reject) => {
    let loginStatus = true;

    if (loginStatus) {
        resolve("Login successful");
    } else {
        reject("Login failed");
    }
});

loginPromise
    .then(success => console.log(success))
    .catch(error => console.log(error));


// ======================================
// 19. ELECTRICITY BILL PAYMENT
// ======================================

let electricityBill = new Promise((resolve, reject) => {
    let paymentAmount = 500;

    if (paymentAmount > 0) {
        resolve("Bill paid successfully");
    } else {
        reject("Invalid payment");
    }
});

electricityBill
    .then(success => console.log(success))
    .catch(error => console.log(error));


// ======================================
// 20. FOOD ORDER PROMISE
// ======================================

let foodOrder = new Promise((resolve, reject) => {
    let foodAvailable = true;

    if (foodAvailable) {
        resolve("Food order confirmed");
    } else {
        reject("Food unavailable");
    }
});

foodOrder
    .then(success => console.log(success))
    .catch(error => console.log(error))
    .finally(() => console.log("Order checking completed"));


// ======================================
// 21. PROMISE CHAINING
// ======================================

console.log("\nPromise chaining");

let marksProcess = new Promise((resolve, reject) => {
    let number = 80;

    if (number > 0) {
        resolve(number);
    } else {
        reject("Invalid number");
    }
});

marksProcess
    .then(value => {
        console.log(value);
        return value + 10;
    })
    .then(value => {
        console.log(value);
        return value * 2;
    })
    .then(value => {
        console.log(value);
    })
    .catch(error => {
        console.log(error);
    });


// ======================================
// 22. ASYNC FUNCTION
// ======================================

async function getStudentName() {
    return "Ram";
}

getStudentName().then(value => {
    console.log(value);
});


// ======================================
// 23. AWAIT
// ======================================

function getStudentMarksPromise() {
    return Promise.resolve(90);
}

async function displayStudentMarks() {
    let result = await getStudentMarksPromise();
    console.log("Marks:", result);
}

displayStudentMarks();


// ======================================
// 24. GET CITY
// ======================================

function getCity() {
    return Promise.resolve("Coimbatore");
}

async function displayCity() {
    let output = await getCity();
    console.log("City:", output);
}

displayCity();


// ======================================
// 25. STUDENT MARKS
// ======================================

function getMarksPromise() {
    return Promise.resolve(95);
}

async function displayMarks() {
    let mark = await getMarksPromise();
    console.log("Student marks:", mark);
}

displayMarks();


// ======================================
// 26. SIMULATED API DELAY
// ======================================

function getStudentDetails() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Student details loaded");
        }, 3000);
    });
}

async function displayStudentDetails() {
    console.log("Loading student");

    let result = await getStudentDetails();

    console.log(result);
    console.log("Completed");
}

displayStudentDetails();


// ======================================
// 27. PAYMENT - TRY, CATCH, FINALLY
// ======================================

function checkPayment() {
    return new Promise((resolve, reject) => {
        let paid = false;

        if (paid) {
            resolve("Payment successful");
        } else {
            reject("Payment failed");
        }
    });
}

async function displayPayment() {
    try {
        let success = await checkPayment();
        console.log(success);
    } catch (error) {
        console.log(error);
    } finally {
        console.log("Payment status updated");
    }
}

displayPayment();


// ======================================
// 28. LOGIN ERROR HANDLING
// ======================================

function loginStudent() {
    return new Promise((resolve, reject) => {
        let name = "Arun";

        if (name === "Arun") {
            resolve("Login successful");
        } else {
            reject("Invalid username");
        }
    });
}

async function displayLogin() {
    try {
        let checking = await loginStudent();
        console.log(checking);
    } catch (error) {
        console.log(error);
    } finally {
        console.log("Login process completed");
    }
}

displayLogin();


// ======================================
// 29. STUDENT RESULT CHECKING
// ======================================

function getStudentResult() {
    return new Promise((resolve, reject) => {
        let marks = 85;

        if (marks >= 50) {
            resolve("Student passed");
        } else {
            reject("Student failed");
        }
    });
}

async function displayResult() {
    try {
        let result = await getStudentResult();
        console.log(result);
    } catch (error) {
        console.log(error);
    } finally {
        console.log("Result checking completed");
    }
}

displayResult();


// ======================================
// 30. PROMISE WITH THEN/CATCH/FINALLY
// ======================================

function getStudentResult2() {
    return new Promise((resolve, reject) => {
        let marks = 85;

        if (marks >= 50) {
            resolve("Student passed");
        } else {
            reject("Student failed");
        }
    });
}

function displayResult2() {
    getStudentResult2()
        .then(result => console.log(result))
        .catch(error => console.log(error))
        .finally(() => console.log("Result checking completed"));
}

displayResult2();


// ======================================
// 31. PARALLEL EXECUTION - PROMISE.ALL
// ======================================

function getUserName() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Arun");
        }, 2000);
    });
}

function getUserAge() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(20);
        }, 2000);
    });
}

async function displayUserData() {
    let output = await Promise.all([
        getUserName(),
        getUserAge()
    ]);

    console.log(output);
}

displayUserData();


// ======================================
// 32. FETCH API
// ======================================

fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
        if (!response.ok) {
            throw new Error("API request failed");
        }

        return response.json();
    })
    .then(data => {
        console.log("Name:", data.name);
        console.log("Email:", data.email);
        console.log("Username:", data.username);
    })
    .catch(error => {
        console.log("Error:", error.message);
    });
