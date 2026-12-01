//iterators and generator

function* display()
{
    console.log("Start");

    yield 10;

    console.log("Middle");

    yield 20;

    console.log("End");

    yield 30;
}

let result = display();
console.log(result.next());
console.log(result.next());
console.log(result.next());
console.log(result.next());

//functions

// proxy is used to validate the object before change to prevent of error 
//Proxy is used to intercept and customize object operations such as reading, writing and deleting properties. 
//It helps implement validation and access control.
let product = {
    price: 100
};

let handler = {
    set(target, property, value)
    {
        if(value < 0)
        {
            console.log("Invalid price");
            return false;
        }

        target[property] = value;
        return true;
    }
};

let proxy = new Proxy(product, handler);

proxy.price = 500;
console.log(product.price);

proxy.price = -500;
console.log(product.price);

//reflect is used to normal perform object 
//Reflect provides built-in methods to perform standard object operations. 
//It is especially useful with Proxy handlers to perform the original operation after validation.
let product = { price: 100 };

Reflect.set(product, "price", 500);

console.log(Reflect.get(product, "price"));