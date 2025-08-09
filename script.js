// const nameList = document.getElementById("nameList");
// const total = document.getElementById("total");
// const discountotal = document.getElementById("discountTotal");
// let totalPrice = 0 ;
// const handleClick = (data) => {
//     const name = data.childNodes[3].childNodes[3].innerText;
//     const priceWithTk = data.childNodes[3].childNodes[5].innerText;
//     const price = priceWithTk.split("")[0];
//     const priceNumber = parseInt(price);
//     totalPrice = totalPrice + priceNumber;
//     total.innerText = totalPrice ;
//     discountTotal = totalPrice;
//     const li = document.createElement("li");
//     li.innerText=name;
//     nameList.appendchild(li);


// 


// function handleClick(cardElement) {
//     // কার্ডের নাম ও দাম বের করা
//     const name = cardElement.querySelector("h1").innerText;
//     const priceText = cardElement.querySelector("p").innerText;
    
//     // দাম থেকে শুধু সংখ্যা বের করা
//     const price = parseFloat(priceText);

//     // ডান পাশে লিস্টে নাম যোগ করা
//     const nameList = document.getElementById("nameList");
//     const li = document.createElement("li");
//     li.innerText = `${name} - ${price} TK`;
//     nameList.appendChild(li);

//     // মোট দাম আপডেট করা
//     const totalEl = document.getElementById("total");
//     let currentTotal = parseFloat(totalEl.innerText);
//     if (isNaN(currentTotal)) {
//         currentTotal = 0;
//     }
//     const newTotal = currentTotal + price;
//     totalEl.innerText = `${newTotal.toFixed(2)} TK`;
// }




function handleClick(cardElement) {

    const name = cardElement.querySelector("h1").innerText;
    const priceText = cardElement.querySelector("p").innerText;
    const price = parseFloat(priceText);

    
    const nameList = document.getElementById("nameList");
    const li = document.createElement("li");
    li.innerText = name;
    nameList.appendChild(li);

    const totalEl = document.getElementById("total");
    let currentTotal = parseFloat(totalEl.innerText);
    if (isNaN(currentTotal)) {
        currentTotal = 0;
    }
    const newTotal = currentTotal + price;
    totalEl.innerText = `${newTotal.toFixed(2)} TK`;

   
    const discountTotalEl = document.getElementById("discountTotal");
    discountTotalEl.innerText = `${newTotal.toFixed(2)} TK`;
}
