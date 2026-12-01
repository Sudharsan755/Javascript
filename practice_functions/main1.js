//main1.js
import {displayFood, calculatePrice} from "./food.js";
//multi named import
import payment from "./payment.js";
async function orderFood()
{
    let offer = await import("./offers.js");//dynamic import
    displayFood();
    let price = calculatePrice(150, 2);
    console.log("Original Price: " + price);
    let finalPrice = offer.applyOffer(price);
    console.log("Final Price: " + finalPrice);
    payment(finalPrice);
}
orderFood();
