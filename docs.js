// The "knowledge base" of the demo café. A real client would upload a price list, FAQ and terms instead.
export const DOCS = `
[Opening hours and location]
Open every day 7:00-21:00, kitchen closes at 20:00. The café is a demo, so it has no street address. Parking for scooters is free.

[Drinks]
Espresso $2.50. Cappuccino $3.80. Flat White $3.80. Caffè Mocha $4.20. Cream Cold Brew $4.50. Matcha Latte $4.50. Masala Chai $3.50. Hot Chocolate $4.00.
Oat or almond milk +$0.80. Decaf is available for any espresso drink at no extra charge.

[Food and allergens]
Butter Croissant, $3.00. CONTAINS GLUTEN, dairy.
Banana Bread, $2.80. NO GLUTEN. Contains walnuts.
Choc Chip Cookie, $2.20. CONTAINS GLUTEN, dairy, egg.
Avocado Toast, $6.80. CONTAINS GLUTEN, sesame. Vegan. Can be made on gluten-free bread for +$1.00 (then NO GLUTEN; contains sesame).
Smoothie Bowl, $6.20. NO GLUTEN. Contains nuts. Vegan.
NY Cheesecake, $4.80. CONTAINS GLUTEN, dairy, egg.

[Allergy guide]
Without gluten: Banana Bread, Smoothie Bowl, Avocado Toast on gluten-free bread.
Without nuts: Butter Croissant, Choc Chip Cookie, Avocado Toast, NY Cheesecake.
Without dairy: Banana Bread, Avocado Toast, Smoothie Bowl.
Without egg: Butter Croissant, Banana Bread, Avocado Toast, Smoothie Bowl.
Without gluten and nuts: only Avocado Toast on gluten-free bread.

[Table booking]
Tables for up to 6 people can be booked up to 14 days ahead. A table is held for 15 minutes. Groups of 7 and more: the manager confirms the booking and takes a deposit of $10 per person, which is deducted from the bill.

[Delivery]
Delivery within 5 km, 10:00-19:00. Fee $1.50, free for orders from $25. Usual time 30-45 minutes.

[Payment and refunds]
Cash, cards, Apple Pay and Google Pay. No service charge. If an order is wrong or late by more than 30 minutes, the guest gets a new one or a full refund the same day.

[Other]
Wi-Fi is free, laptops are welcome until 17:00 on weekends. Dogs are welcome on the terrace. Birthday cakes are made to order 2 days ahead, from $35.
`.trim();

// Allergens are filtered in code, not by the model: a wrong answer here could hurt a guest.
export const FOOD = [
  { name: "Butter Croissant ($3.00)", has: ["gluten", "dairy"] },
  { name: "Banana Bread ($2.80)", has: ["nuts"] },
  { name: "Choc Chip Cookie ($2.20)", has: ["gluten", "dairy", "egg"] },
  { name: "Avocado Toast ($6.80)", has: ["gluten", "sesame"] },
  { name: "Avocado Toast on gluten-free bread ($7.80)", has: ["sesame"] },
  { name: "Smoothie Bowl ($6.20)", has: ["nuts"] },
  { name: "NY Cheesecake ($4.80)", has: ["gluten", "dairy", "egg"] },
];
export const ALLERGENS = {
  gluten: /gluten|celiac|coeliac|глютен|целиак/i,
  nuts: /\bnuts?\b|walnut|almond|орех|горіх|nuez|nueces/i,
  dairy: /dairy|lactose|\bmilk allerg|лактоз|молочн|lácteo|lactosa/i,
  egg: /\beggs?\b|яйц|яєц|яйця|huevo/i,
  sesame: /sesame|кунжут|sésamo/i,
};
