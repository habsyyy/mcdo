function computeBurgers() {
    let bigMac = 220 * Number(document.getElementById("bigMacQty").value);
    let chicken = 115 * Number(document.getElementById("chickenQty").value);
    let spaghetti = 75 * Number(document.getElementById("spagQty").value);
    let qp = 190 * Number(document.getElementById("qpQty").value);
    let cheeseDeluxe = 110 * Number(document.getElementById("cheeseDeluxeQty").value);
    let nuggets = 150 * Number(document.getElementById("nuggetsQty").value);
    let filetFish = 165 * Number(document.getElementById("fishQty").value);

    let total = bigMac + chicken + spaghetti + qp + cheeseDeluxe + nuggets + filetFish;
    
    document.getElementById("totalBurgers").innerText = total;
}

function computeDrinks() {
    let coke = 45 * Number(document.getElementById("cokeQty").value);
    let tea = 55 * Number(document.getElementById("teaQty").value);
    let oj = 60 * Number(document.getElementById("ojQty").value);

    let total = coke + tea + oj;
    document.getElementById("totalDrinks").innerText = total;
}

function computeDesserts() {
    let mcflurry = 60 * Number(document.getElementById("mcflurryQty").value);
    let pie = 45 * Number(document.getElementById("pieQty").value);
    let sundae = 50 * Number(document.getElementById("sundaeQty").value);

    let total = mcflurry + pie + sundae;
    document.getElementById("totalDesserts").innerText = total;
}