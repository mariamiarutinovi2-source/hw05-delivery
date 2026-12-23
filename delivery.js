//delivery.js - Calculates the delivery fee and final order total.
//Rules: Free delivery for members or orders of 50 and above. Otherwise, 3 plus 0.5 per kilometer.
 
//data
const orderTotal = 42
const distanceKm = 6
const isMember = false;

//calculation
const baseFee = 3;
const feePerKm = 0.5
const calculatedFee = baseFee + distanceKm * feePerKm;

//decision
let deliveryFee;
let isFreeDelivery;
 if (isMember || orderTotal >= 50) {
    deliveryFee = 0; 
    isFreeDelivery = true;
 } else {
    deliveryFee = calculatedFee;
    isFreedelivery = false;
 }
    
 const finalTotal = orderTotal + deliveryFee;

 
 // result
if (isFreeDelivery) {
  console.log(`Order: ${orderTotal} GEL | Distance: ${distanceKm} km | Member: ${isMember} | Free delivery! Final total: ${finalTotal} GEL.`);
} else {
  console.log(`Order: ${orderTotal} GEL | Distance: ${distanceKm} km | Member: ${isMember} | Delivery fee: ${deliveryFee} GEL. Final total: ${finalTotal} GEL.`);
}