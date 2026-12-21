// Product catalog migrated from Shopify export 2026-12-21.
// visible=false products (unlisted/archived on Shopify) are hidden from the
// storefront; flip `visible` to true to enable. Prices in cents, server-side
// source of truth for checkout validation.
export type Category = "nice" | "naughty" | "merch";
export interface Product {
  id: string; name: string; description: string; category: Category;
  priceCents: number; sku: string | null; image: string | null;
  status: string; visible: boolean; bundleEligible: boolean;
}
export const PRODUCTS: Product[] = [
  {
    "id": "cookie-making-class",
    "name": "Cookie Making Class",
    "description": "Cookie making class at g's.",
    "category": "naughty",
    "priceCents": 9000,
    "sku": null,
    "image": "/Product%20images/cookie-making-class.jpg",
    "status": "unlisted",
    "visible": false,
    "bundleEligible": false
  },
  {
    "id": "3-032-limited-edition-dot-cake",
    "name": "3.032 limited edition dot cake",
    "description": "TREAT CODE 3 (gf + vegan) .0 (vanilla) 3 (cake, frosting & sprinkles) 1 (flax seed) INGREDIENTS rice flour, oat flour, potato starch, baking powder, baking soda, salt, xanthan gum, coconut sugar, oat milk, vinegar, avocado oil, vanilla, flax seed, shortening, vegan butter, sea salt, sprinkles",
    "category": "nice",
    "priceCents": 1200,
    "sku": null,
    "image": "/Product%20images/3-032-limited-edition-dot-cake.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": false
  },
  {
    "id": "3-210-banana-chocolate-chip",
    "name": "3.210 banana chocolate chip",
    "description": "TREAT CODE 3 (gf + vegan) .2 (banana) 1 (chocolate chunk) 0 (no nuts or seeds) INGREDIENTS vegan butter, banana, coconut sugar, vanilla, oat milk, sorghum flour, tapioca starch, brown rice flour, potato starch, psyllium husk powder, baking soda, baking powder, sea salt, dark chocolate",
    "category": "nice",
    "priceCents": 600,
    "sku": null,
    "image": "/Product%20images/3-210-banana-chocolate-chip.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "lactation-cookies",
    "name": "0.443 lactation cookies",
    "description": "Notes about these cookies: Oats for iron and steady energy, flaxseed for omega-3s and hormone support, brewer\u2019s yeast for B vitamins and traditional lactation support, walnuts for healthy fats and brain-boosting nutrients, eggs for protein and choline, browned butter and coconut oil for calorie-dense energy, molasses for iron and minerals, and dark chocolate for magnesium and mood support. Sold in batches of 3.",
    "category": "naughty",
    "priceCents": 1500,
    "sku": null,
    "image": "/Product%20images/lactation-cookies.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": false
  },
  {
    "id": "3-000-mini-cake",
    "name": "3.000 Mini Cake",
    "description": "",
    "category": "naughty",
    "priceCents": 0,
    "sku": null,
    "image": "/Product%20images/3-000-mini-cake.jpg",
    "status": "unlisted",
    "visible": false,
    "bundleEligible": false
  },
  {
    "id": "3-011-almond-butter-chocolate-chip",
    "name": "3.011 almond butter chocolate chip",
    "description": "TREAT CODE 3 (gf + vegan) .0 (vanilla) 1 (chocolate chunk) 1 (almond) INGREDIENTS vegan butter, coconut sugar, vanilla, oat milk, sorghum flour, tapioca starch, brown rice flour, potato starch, psyllium husk powder, baking soda, baking powder, sea salt, dark chocolate, almond butter",
    "category": "nice",
    "priceCents": 600,
    "sku": null,
    "image": "/Product%20images/3-011-almond-butter-chocolate-chip.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "3-030-sugar-cookie-bar",
    "name": "3.030 sugar cookie bar",
    "description": "TREAT CODE 3 (gf + vegan) .0 (vanilla) 3 (layered with frosting and sprinkles) 0 (no nuts or seeds) INGREDIENTS brown rice flour, sorghum flour, tapioca flour, psyllium husk powder, vegan cream cheese, sea salt, baking powder, baking soda, sugar, vegan butter, vanilla, apple, potato starch, sprinkles, powdered sugar NOTES please note that this product comes in orders of 10 cookie bars. each bar is $3 but cannot be purchased individually.",
    "category": "nice",
    "priceCents": 3000,
    "sku": null,
    "image": "/Product%20images/3-030-sugar-cookie-bar.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": false
  },
  {
    "id": "0-241-pumpkin-caramel",
    "name": "0.330 pumpkin caramel",
    "description": "TREAT CODE 0 (regular) .3 (pumpkin spice) 3 (combo of caramel and chocolate) 0 (no nuts or seeds) INGREDIENTS all-purpose flour, baking powder, baking soda, butter, sugar, molasses, sea salt, egg, cinnamon, nutmeg, cardamom, cloves, vanilla, caramel, milk chocolate",
    "category": "naughty",
    "priceCents": 500,
    "sku": null,
    "image": "/Product%20images/0-241-pumpkin-caramel.jpg",
    "status": "unlisted",
    "visible": false,
    "bundleEligible": true
  },
  {
    "id": "1-320-maple-gingerbread",
    "name": "1.320 maple gingerbread",
    "description": "TREAT CODE 1 (gf) .3 (spice) 2 (filled with Malvi cold brew marshmallow) 0 (no nuts or seeds) INGREDIENTS vegan butter, coconut sugar, vanilla, pure maple syrup, oat milk, sorghum flour, tapioca starch, brown rice flour, psyllium husk powder, baking soda, baking powder, cardamom, ginger, cinnamon, cloves, sea salt, Malvi cold brew marshmallow (bovine gelatin)",
    "category": "nice",
    "priceCents": 600,
    "sku": null,
    "image": "/Product%20images/1-320-maple-gingerbread.jpg",
    "status": "unlisted",
    "visible": false,
    "bundleEligible": true
  },
  {
    "id": "treats-by-g-hat",
    "name": "treats by g hat",
    "description": "embroidered treats by g hat",
    "category": "merch",
    "priceCents": 4000,
    "sku": null,
    "image": "/Product%20images/treats-by-g-hat.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": false
  },
  {
    "id": "nice-treat-box-1",
    "name": "nice treat box",
    "description": "This product is auto-generated by the Easify Box Builder app, grouping box items into one product at cart and checkout. Do not delete to ensure bundling works. Keep Active : Set product status to Active in the Online Store. Visibility : Hidden from collections, store search, and search engines by default. Details : Name and image match the box. Tagged \u201cEasify Box Builder\u201d for admin filtering. No inventory tracking. Accidental Deletion : If deleted, you\u2019ll be guided to recreate it when accessing the associated box. Need Help? Reach out via our in-app 24/7 live chat.",
    "category": "naughty",
    "priceCents": 0,
    "sku": null,
    "image": null,
    "status": "archived",
    "visible": false,
    "bundleEligible": false
  },
  {
    "id": "nice-treat-box-copy",
    "name": "naughty treat box",
    "description": "This product is auto-generated by the Easify Box Builder app, grouping box items into one product at cart and checkout. Do not delete to ensure bundling works. Keep Active : Set product status to Active in the Online Store. Visibility : Hidden from collections, store search, and search engines by default. Details : Name and image match the box. Tagged \u201cEasify Box Builder\u201d for admin filtering. No inventory tracking. Accidental Deletion : If deleted, you\u2019ll be guided to recreate it when accessing the associated box. Need Help? Reach out via our in-app 24/7 live chat.",
    "category": "naughty",
    "priceCents": 0,
    "sku": null,
    "image": null,
    "status": "archived",
    "visible": false,
    "bundleEligible": false
  },
  {
    "id": "nice-treat-box",
    "name": "nice treat box",
    "description": "This product is auto-generated by the Easify Box Builder app, grouping box items into one product at cart and checkout. Do not delete to ensure bundling works. Keep Active : Set product status to Active in the Online Store. Visibility : Hidden from collections, store search, and search engines by default. Details : Name and image match the box. Tagged \u201cEasify Box Builder\u201d for admin filtering. No inventory tracking. Accidental Deletion : If deleted, you\u2019ll be guided to recreate it when accessing the associated box. Need Help? Reach out via our in-app 24/7 live chat.",
    "category": "naughty",
    "priceCents": 0,
    "sku": null,
    "image": null,
    "status": "archived",
    "visible": false,
    "bundleEligible": false
  },
  {
    "id": "banana-tolberone",
    "name": "0.241 banana toblerone",
    "description": "TREAT CODE 0 (regular) .2 (banana) 4 (layered with banana chunks and toblerone) 1 (almond) INGREDIENTS all-purpose flour, baking powder, baking soda, butter, sugar, molasses, sea salt, egg, vanilla, banana, toblerone",
    "category": "naughty",
    "priceCents": 500,
    "sku": null,
    "image": "/Product%20images/banana-tolberone.jpg",
    "status": "unlisted",
    "visible": false,
    "bundleEligible": true
  },
  {
    "id": "gf-vegan-chocolate-cinnamon",
    "name": "3.140 chocolate cinnamon",
    "description": "TREAT CODE 3 (gf + vegan) .1 (cocoa) 4 (rolled in cinnamon sugar) 0 (no nuts or seeds) INGREDIENTS brown rice flour, sorghum flour, tapioca flour, psyllium husk powder, cocoa powder (single origin), sea salt, baking powder, baking soda, coconut sugar, vegan butter, vanilla, oat milk, potato starch, cinnamon",
    "category": "nice",
    "priceCents": 600,
    "sku": null,
    "image": "/Product%20images/gf-vegan-chocolate-cinnamon.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "gf-vegan-chocolate-chip",
    "name": "3.010 chocolate chip",
    "description": "TREAT CODE 3 (gf + vegan) .0 (vanilla) 1 (chocolate chunk) 0 (no nuts or seeds) INGREDIENTS vegan butter, coconut sugar, vanilla, apples, sorghum flour, tapioca starch, brown rice flour, potato starch, psyllium husk powder, baking soda, baking powder, sea salt, dark chocolate",
    "category": "nice",
    "priceCents": 600,
    "sku": null,
    "image": "/Product%20images/gf-vegan-chocolate-chip.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "gf-vegan-snickerdoodle",
    "name": "3.340 snickerdoodle",
    "description": "TREAT CODE 3 (gf + vegan) .3 (spiced) 4 (rolled in cinnamon sugar) 0 (no nuts or seeds) INGREDIENTS vegan butter, coconut sugar, honey, vanilla, apples, sorghum flour, tapioca starch, brown rice flour, potato starch, psyllium husk powder, baking soda, baking powder, sea salt, cinnamon",
    "category": "nice",
    "priceCents": 600,
    "sku": null,
    "image": "/Product%20images/gf-vegan-snickerdoodle.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "cookies-and-cream",
    "name": "0.030 cookies and cream",
    "description": "TREAT CODE 0 (regular) .0 (vanilla) 3 (layered with chocolate cookies and cream) 0 (no nuts or seeds) INGREDIENTS all-purpose flour, baking powder, baking soda, butter, sugar, molasses, sea salt, egg, vanilla, chocolate wafer cookies, cream",
    "category": "naughty",
    "priceCents": 500,
    "sku": null,
    "image": "/Product%20images/cookies-and-cream.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "sugar",
    "name": "0.040 sugar",
    "description": "TREAT CODE 0 (regular) .0 (vanilla) 4 (rolled in sugar) 0 (no nuts or seeds) INGREDIENTS Ingredients: all-purpose flour, baking powder, baking soda, butter, sugar, molasses, sea salt, egg, vanilla",
    "category": "naughty",
    "priceCents": 500,
    "sku": null,
    "image": "/Product%20images/sugar.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "funfetti",
    "name": "0.050 funfetti",
    "description": "TREAT CODE 0 (regular) .0 (vanilla) 5 (speckled with rainbow sprinkles) 0 (no nuts or seeds) INGREDIENTS all-purpose flour, baking powder, baking soda, butter, sugar, molasses, sea salt, egg, vanilla, sugar sprinkles (dye free)",
    "category": "naughty",
    "priceCents": 500,
    "sku": null,
    "image": "/Product%20images/funfetti.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "strawberry-cookie",
    "name": "0.230 strawberry",
    "description": "TREAT CODE 0 (regular) .2 (strawberry) 3 (strawberry chunk) 0 (no nuts or seeds) INGREDIENTS all-purpose flour, baking powder, baking soda, butter, sugar, molasses, sea salt, egg, vanilla, organic strawberries, red food coloring (dye-free)",
    "category": "naughty",
    "priceCents": 500,
    "sku": null,
    "image": "/Product%20images/strawberry-cookie.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "june-drop-nice",
    "name": "3.121 chocolate peanut butter",
    "description": "TREAT CODE 3 (gf + vegan) .1 (cocoa) 2 (swirled with peanut butter) 1 (peanuts) INGREDIENTS brown rice flour, sorghum flour, psyllium husk powder, cocoa powder (single origin), flaky sea salt, baking powder, baking soda, coconut sugar, vegan butter, vanilla, apple, potato starch, peanut butter",
    "category": "nice",
    "priceCents": 600,
    "sku": "SQ5681467",
    "image": "/Product%20images/june-drop-nice.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "brown-butter-chocolate-chip",
    "name": "0.010 chocolate chip",
    "description": "TREAT CODE 0 (regular) .0 (vanilla) 1 (chocolate chunk) 0 (no nuts or seeds) INGREDIENTS all-purpose flour, baking powder, baking soda, butter, sugar, molasses, sea salt, egg, vanilla, chocolate",
    "category": "naughty",
    "priceCents": 500,
    "sku": "SQ4984812",
    "image": "/Product%20images/brown-butter-chocolate-chip.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "honey-sesame",
    "name": "3.042 honey sesame",
    "description": "TREAT CODE 3 (gf + vegan) .0 (vanilla) 4 (rolled in sesame seeds) 2 (sesame seeds) INGREDIENTS vegan butter, coconut sugar, tahini (stone-ground sesame), honey, vanilla, apples, sorghum flour, tapioca starch, brown rice flour, potato starch, psyllium husk powder, baking soda, baking powder, sea salt, sesame seeds",
    "category": "nice",
    "priceCents": 600,
    "sku": "SQ9348263",
    "image": "/Product%20images/honey-sesame.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  },
  {
    "id": "gf-vegan-vanilla-cookie-1",
    "name": "3.040 vanilla",
    "description": "TREAT CODE 3 (gf + vegan) .0 (vanilla) 4 (rolled in coconut sugar) 0 (no nuts or seeds) INGREDIENTS vegan butter, coconut sugar, vanilla, apples, sorghum flour, tapioca starch, brown rice flour, potato starch, psyllium husk powder, baking soda, baking powder, sea salt",
    "category": "nice",
    "priceCents": 600,
    "sku": "SQ9363975",
    "image": "/Product%20images/gf-vegan-vanilla-cookie-1.jpg",
    "status": "active",
    "visible": true,
    "bundleEligible": true
  }
];

export const visibleProducts = PRODUCTS.filter((p) => p.visible);
export const productById = new Map(PRODUCTS.map((p) => [p.id, p]));
