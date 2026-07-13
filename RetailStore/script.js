/*script for the product*/
let total = 0;
let count = 0;

function addToCart(price) {
    
    count++;
    total += price;
    
    document.getElementById("count").textContent = count;
    document.getElementById("total").textContent = total.toLocaleString();
}

function checkout() {
    if (count === 0){
        alert("Your Cart is empty.");
    } else{
        alert(
            "checkout successful!\n\n" +
            "Items: " + count +
            "\nTotal: \u{20A6}" + total.toLocaleScale()
        );
    }
}

/*for search products*/
function searchProducts() {
    
    let input = document.getElementById("search").value.toLowerCase();
    let products = document.getElementByClassName("product-item");
    for (let i = 0; i < products.length; i++){
        let name = products[i].getElementByTagName("h3")[0].textContent.toLowerCase();
        if (name.includes(input)){
            products[i].style.display = "block";
    } else {
        products[i].style.display = "none";
        }
    }
}
