var cart=[];
var finalTotal=0;
var activeCoupon="";
var couponType="";
var couponValue=0;
var couponMinimum=0;
var messageTimer;
var couponRequest=0;

function showMessage(text) {

document.getElementById("message").textContent=text;

document.getElementById("message").style.display="block";

clearTimeout(messageTimer);

messageTimer=setTimeout(function(){

document.getElementById("message").style.display="none";

},3500);

}

function addCart(name,price,originalPrice) {

if(originalPrice==undefined) {
originalPrice=price;
}

var found=false;

for(var i=0;i<cart.length;i++) {

if(cart[i].name==name) {
cart[i].quantity++;
found=true;
}

}

if(found==false) {
cart.push({name:name,price:price,originalPrice:originalPrice,quantity:1});
}

displayCart();

showMessage("A little happiness added to your bag! ♡");

}

function displayCart() {

var rows="";
var count=0;

for(var i=0;i<cart.length;i++) {

rows+="<tr>";

rows+="<td>"+cart[i].name+"</td>";

rows+="<td>AED "+cart[i].price.toFixed(2)+"</td>";

rows+="<td><button onclick='changeQuantity("+i+",-1)'>-</button> "+cart[i].quantity+" <button onclick='changeQuantity("+i+",1)'>+</button></td>";

rows+="<td>AED "+(cart[i].price*cart[i].quantity).toFixed(2)+"</td>";

rows+="<td><button onclick='removeItem("+i+")'>Remove</button></td>";

rows+="</tr>";

count+=cart[i].quantity;

}

if(cart.length==0) {
rows="<tr><td colspan='5'>Your bag is waiting for something sweet. ♡</td></tr>";
}

document.getElementById("cartItems").innerHTML=rows;

document.getElementById("cartCount").innerHTML=count;

calculateTotal();

}

function changeQuantity(index,amount) {

cart[index].quantity+=amount;

if(cart[index].quantity<=0) {
cart.splice(index,1);
}

displayCart();

}

function removeItem(index) {

cart.splice(index,1);

displayCart();

showMessage("Maybe next time, sweet thing. ♡");

}

/* AJAX COUPON VALIDATION */

function selectCoupon(code) {

document.getElementById("couponInput").value=code;

applyCoupon();

window.location.href="#order";

}

function applyCoupon() {

var code=document.getElementById("couponInput").value.trim().toUpperCase();

couponRequest++;

var currentRequest=couponRequest;

activeCoupon="";
couponType="";
couponValue=0;
couponMinimum=0;

calculateTotal();

if(code=="") {

document.getElementById("couponMessage").innerHTML="Please enter your little treat code. ♡";

return;

}

document.getElementById("couponMessage").innerHTML="Checking your little treat code...";

var xhttp=new XMLHttpRequest();

xhttp.onreadystatechange=function() {

if(this.readyState==4 && currentRequest==couponRequest) {

if(this.status==200) {

var lines=this.responseText.trim().split("\n");

var found=false;

for(var i=0;i<lines.length;i++) {

var details=lines[i].trim().split(",");

if(details[0]==code) {

activeCoupon=details[0];

couponType=details[1];

couponValue=Number(details[2]);

couponMinimum=Number(details[3]);

found=true;

break;

}

}

calculateTotal();

if(found==false) {

document.getElementById("couponMessage").innerHTML="Oops! This coupon is not valid. Try another little treat. ♡";

}

}

else {

document.getElementById("couponMessage").innerHTML="Coupons are temporarily unavailable. Please try again.";

}

}

};

xhttp.open("GET","coupons.txt",true);

xhttp.send();

}

function removeCoupon() {

couponRequest++;

activeCoupon="";
couponType="";
couponValue=0;
couponMinimum=0;

document.getElementById("couponInput").value="";

calculateTotal();

document.getElementById("couponMessage").innerHTML="Coupon removed.";

}

/* BILL CALCULATION */

function calculateTotal() {

var subtotal=0;
var originalTotal=0;
var productDiscount=0;
var couponDiscount=0;
var discount=0;
var couponMessage="";

for(var i=0;i<cart.length;i++) {

subtotal+=cart[i].price*cart[i].quantity;

originalTotal+=cart[i].originalPrice*cart[i].quantity;

}

productDiscount=originalTotal-subtotal;

if(activeCoupon!="") {

if(subtotal==0) {

couponMessage="Add something sweet to your bag to enjoy your coupon. ♡";

}

else if(subtotal<couponMinimum) {

couponMessage="Add AED "+(couponMinimum-subtotal).toFixed(2)+" more to unlock your discount. ♡";

}

else {

if(couponType=="percent") {

couponDiscount=subtotal*couponValue/100;

}

else if(couponType=="fixed") {

couponDiscount=couponValue;

}

couponDiscount=Math.min(subtotal,couponDiscount);

couponDiscount=Math.round(couponDiscount*100)/100;

couponMessage="Yayy! "+activeCoupon+" applied. You saved AED "+couponDiscount.toFixed(2)+" with your coupon! ♡";

}

}

document.getElementById("couponMessage").textContent=couponMessage;

if(document.getElementById("returnJar").checked) {

discount=Math.min(3,subtotal-couponDiscount);

document.getElementById("jarMessage").innerHTML="You're a little eco angel! Thank you for giving your jar a second life. ♡";

}

else {

document.getElementById("jarMessage").innerHTML="";

}

finalTotal=subtotal-couponDiscount-discount;

var totalSavings=productDiscount+couponDiscount+discount;

document.getElementById("originalTotal").innerHTML=originalTotal.toFixed(2);

document.getElementById("productDiscount").innerHTML=productDiscount.toFixed(2);

document.getElementById("subtotal").innerHTML=subtotal.toFixed(2);

document.getElementById("couponDiscount").innerHTML=couponDiscount.toFixed(2);

document.getElementById("discount").innerHTML=discount.toFixed(2);

document.getElementById("total").innerHTML=finalTotal.toFixed(2);

document.getElementById("paymentTotal").innerHTML=finalTotal.toFixed(2);

document.getElementById("totalSavings").innerHTML=totalSavings.toFixed(2);

document.getElementById("paymentSavings").innerHTML=totalSavings.toFixed(2);

if(totalSavings>0) {

document.getElementById("savingsBox").style.display="block";

}

else {

document.getElementById("savingsBox").style.display="none";

}

}

/* SUSTAINABILITY */

function ecoChoice() {

if(document.getElementById("noCutlery").checked) {

document.getElementById("ecoMessage").innerHTML="Aww, thank you! That's very kind of you. A little less plastic, a little more love. ♡";

showMessage("The planet appreciates you, and so do we! ♡");

}

else {

document.getElementById("ecoMessage").innerHTML="";

}

}

/* CATEGORY FILTER */

function filterMenu(category) {

document.getElementById("search").value="";

document.getElementById("searchMessage").innerHTML="";

var products=document.getElementsByClassName("product");

for(var i=0;i<products.length;i++) {
products[i].style.display="block";
}

document.getElementById("signature").style.display="none";

document.getElementById("creations").style.display="none";

document.getElementById("beverages").style.display="none";

if(category=="all") {

document.getElementById("signature").style.display="block";

document.getElementById("creations").style.display="block";

document.getElementById("beverages").style.display="block";

}

else {

document.getElementById(category).style.display="block";

}

}

/* PRODUCT SEARCH */

function searchProducts() {

var search=document.getElementById("search").value.toLowerCase();

var products=document.getElementsByClassName("product");

var count=0;

document.getElementById("signature").style.display="block";

document.getElementById("creations").style.display="block";

document.getElementById("beverages").style.display="block";

for(var i=0;i<products.length;i++) {

var name=products[i].getElementsByTagName("h3")[0].textContent.toLowerCase();

if(name.indexOf(search)>-1) {

products[i].style.display="block";

count++;

}

else {

products[i].style.display="none";

}

}

if(count==0) {

document.getElementById("searchMessage").innerHTML="Oops! No little treats found. ♡";

}

else {

document.getElementById("searchMessage").innerHTML=count+" delicious treats found.";

}

}

/* ORDER CONFIRMATION */

function placeOrder() {

if(cart.length==0) {

alert("Your bag is empty! Add something sweet first. ♡");

return;

}

var name=document.getElementById("customerName").value;

var orderType=document.querySelector('input[name="orderType"]:checked').value;

var payment=document.querySelector('input[name="payment"]:checked').value;

if(orderType=="Delivery" && document.getElementById("address").value.trim()=="") {

alert("Please enter your delivery address.");

return;

}

calculateTotal();

document.getElementById("orderMessage").textContent="Thank you, "+name+"! Your order summary is ready. Order type: "+orderType+". Payment method: "+payment+". Total payable: AED "+finalTotal.toFixed(2)+". ♡";

showMessage("Thank you for choosing IRYS! ♡");

}

/* FEEDBACK */

function sendFeedback() {

document.getElementById("feedbackMessage").innerHTML="Your words are sweeter than tiramisu. Thank you for sharing a little love with IRYS! ♡";

}
