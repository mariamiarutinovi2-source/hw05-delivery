# hw05-delivery

## ტერმინალის შედეგი
    Order: 42 GEL | Distance: 6 km | Member: false | Delivery fee: 6 GEL. Final total: 48 GEL.

## სამი სატესტო შემთხვევა

### 1. წევრი
- მონაცემები: orderTotal = 25, distanceKm = 4, isMember = true
- შედეგი: Order: 25 GEL | Distance: 4 km | Member: true | Free delivery! Final total: 25 GEL.

### 2. დიდი შეკვეთა
- მონაცემები: orderTotal = 65, distanceKm = 10, isMember = false
- შედეგი: Order: 65 GEL | Distance: 10 km | Member: false | Free delivery! Final total: 65 GEL.

### 3. პატარა შეკვეთა შორს
- მონაცემები: orderTotal = 42, distanceKm = 6, isMember = false
- შედეგი: Order: 42 GEL | Distance: 6 km | Member: false | Delivery fee: 6 GEL. Final total: 48 GEL.

## შეცდომა, რომელსაც წავაწყდი
- შეცდომის ტიპი: ReferenceError: isMember is not defined
- მიზეზი: კოდის if (isMember || orderTotal >= 50) ხაზზე გამოყენებული იყო ცვლადი isMember, რომელიც ფაილის ზედა ნაწილში (// data) არ იყო განსაზღვრული.
- როგორ გავასწორე: // data ნაწილში დავამატე const isMember = false; და ფაილი შევინახე, რის შემდეგაც პროგრამამ სწორად იმუშავა.
