const clothingSizes = [
  "Extra Small (XS)",
  "Small (S)",
  "Medium (M)",
  "Large (L)",
  "Extra Large (XL)",
  "2X Large (XXL)",
  "3X Large (3XL)",
];
const clothingFits = [
  "Classic Fit",
  "Tailored Smart Fit",
  "Slim Fit",
  "Relaxed Fit",
];

const shoeSizes = Array.from(
  { length: 23 },
  (_, index) => "US " + (4 + index / 2),
);

const catalog = {
  "blank-black-or-any-color-classic-no-print-design-pullover-hoodie": {
    title: "Blank black or any color, classic no print design Pullover Hoodie",
    price: 39.0,
    old: 39.0,
    imgs: [
      "assets/1fdd191b1f-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-4-300x300.png",
      "assets/e28158ddb5-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-14-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank black or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7579</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-black-or-any-color-classic-no-print-design-pullover-blue-hoodie": {
    title: "Blank Blue or any color, classic no print design Pullover Hoodie",
    price: 42.0,
    old: 42.0,
    imgs: [
      "assets/bc0fad4ac0-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-9-300x300.png",
      "assets/34648a2a2f-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-8-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank Blue or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7576</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-blush-or-any-color-classic-no-print-design-pullover-hoodie": {
    title: "Blank blush or any color, classic no print design Pullover Hoodie",
    price: 49.0,
    old: 49.0,
    imgs: [
      "assets/ac703628f2-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-12-300x300.png",
      "assets/3f42f79135-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-13-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank blush or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7582</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-black-or-any-color-classic-no-print-design-pullover-cream-hoodie": {
    title: "Blank Cream or any color, classic no print design Pullover Hoodie",
    price: 39.0,
    old: 39.0,
    imgs: [
      "assets/9537f5931a-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-2-300x300.png",
      "assets/d480b1bd05-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-3-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank Cream or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7573</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-black-or-any-color-classic-no-print-design-pullover-green-hoodie": {
    title: "Blank Green or any color, classic no print design Pullover Hoodie",
    price: 41.0,
    old: 41.0,
    imgs: [
      "assets/44d1a46dd1-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-5-300x300.png",
      "assets/a646e9c392-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-4-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank Green or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7574</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-black-or-any-color-classic-no-print-design-pullover-grey-hoodie": {
    title: "Blank Grey or any color, classic no print design Pullover Hoodie",
    price: 35.0,
    old: 35.0,
    imgs: [
      "assets/560dae4ed9-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie--300x300.png",
      "assets/61d75f364e-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-1-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank Grey or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7551</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-black-or-any-color-classic-no-print-design-pullover-navy-hoodie": {
    title: "Blank Navy or any color, classic no print design Pullover Hoodie",
    price: 40.0,
    old: 40.0,
    imgs: [
      "assets/8fd45620d8-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-6-300x300.png",
      "assets/f3bfccec7f-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-7-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank Navy or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7575</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-red-or-any-color-classic-no-print-design-pullover-hoodie": {
    title: "Blank Red or any color, classic no print design Pullover Hoodie",
    price: 45.0,
    old: 45.0,
    imgs: [
      "assets/b64e2d9094-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-300x300.png",
      "assets/2d1ba7fb75-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank Red or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7581</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-sand-or-any-color-classic-no-print-design-pullover-hoodie": {
    title: "Blank sand or any color, classic no print design Pullover Hoodie",
    price: 43.0,
    old: 43.0,
    imgs: [
      "assets/4b056d2d76-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-10-300x300.png",
      "assets/99652e2be9-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-1-11-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2><em>Blank sand or any color, classic no print design Pullover Hoodie</em></h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7577</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "blank-white-or-any-color-classic-no-print-design-pullover-hoodie": {
    title: "Blank White or any color, classic no print design Pullover Hoodie",
    price: 40.0,
    old: 40.0,
    imgs: [
      "assets/701d0f626d-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-3-300x300.png",
      "assets/dd0ce0e78f-Blank-black-or-any-color-classic-no-print-design-Pullover-Hoodie-2-300x300.png",
    ],
    cat: "hoodies",
    description:
      '<article><h2>Description</h2><h2>Blank White or any color, classic no print design Pullover Hoodie</h2><dl class="facts"><dt>Collection</dt><dd>Hoodies</dd><dt>Product number</dt><dd>7580</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "mens-blue-suit": {
    title: "Mens Blue Suit",
    price: 165.0,
    old: 165.0,
    imgs: [
      "assets/53567ef3d4-Mens-Blue-Suit-2-300x300.jpg",
      "assets/1d1c1f0ec2-Mens-Blue-Suit-1-300x300.jpg",
    ],
    cat: "suits",
    description:
      '<article><h2>Description</h2><h3><strong>Men\u2019s Suit \u2013 Blue</strong></h3>\n<p>Elevate your formal wardrobe with the <strong>Men\u2019s Blue 3-Piece Suit</strong>, designed for a modern and sophisticated look. The deep blue shade adds a touch of elegance while maintaining versatility, making it ideal for weddings, business meetings, and evening events. With a slim-fit cut, matching waistcoat, and tailored trousers, this suit ensures you look sharp and confident on every occasion.</p>\n<p><strong>Key Features:</strong></p>\n<ul>\n<li>\n<p>Premium quality fabric for comfort and durability</p>\n</li>\n<li>\n<p>Slim-fit tailoring with a modern finish</p>\n</li>\n<li>\n<p>Complete set: blazer, waistcoat, and trousers</p>\n</li>\n<li>\n<p>Classic notch lapels with a two-button closure</p>\n</li>\n<li>\n<p>Perfect for weddings, corporate events, and formal gatherings</p>\n</li>\n</ul><dl class="facts"><dt>Collection</dt><dd>Suits</dd><dt>Product number</dt><dd>7642</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "mens-suit-brown": {
    title: "Mens Suit \u2013 Brown",
    price: 160.0,
    old: 160.0,
    imgs: ["assets/708781088d-Mens-Suit-Brown-2.jpg"],
    cat: "suits",
    description:
      '<article>\n\t\t\t\t\t\n\t\t\t\t\t\t\t\t\t\t\t\t\t\n\t<h2>Description</h2>\n\n<h3><strong>Men\u2019s Suit \u2013 Brown</strong></h3>\n<p>Exude timeless sophistication with the <strong>Men\u2019s Brown 3-Piece Suit</strong>, a classic choice for refined style and modern elegance. The rich brown tone adds depth and warmth, making it perfect for weddings, business gatherings, or evening occasions. Tailored in a slim-fit cut with a matching waistcoat and trousers, this suit delivers a confident and polished look every time.</p>\n<p><strong>Key Features:</strong></p>\n<ul>\n<li>\n<p>Premium fabric for durability and comfort</p>\n</li>\n<li>\n<p>Slim-fit tailoring for a sharp silhouette</p>\n</li>\n<li>\n<p>Includes blazer, waistcoat, and trousers</p>\n</li>\n<li>\n<p>Notch lapels with double-button closure</p>\n</li>\n<li>\n<p>Ideal for weddings, office wear, and formal events</p>\n</li>\n</ul>\n\t\t\t\t\t\t\t\t\t\t\t\n\t\t\t\t<dl class="facts"><dt>Collection</dt><dd>Suits</dd><dt>Product number</dt><dd>7641</dd></dl></article>',
    fields: [
      {
        label: "Select Size",
        choices: [
          ...clothingSizes,
          "34",
          "36",
          "38",
          "40",
          "42",
          "44",
          "46",
          "48",
        ],
        type: "text",
      },
      {
        label: "Select Fit",
        choices: ["Classic Fit", "Tailored Smart Fit"],
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "mens-suit-charcoal": {
    title: "Mens Suit \u2013 Charcoal",
    price: 160.0,
    old: 160.0,
    imgs: [
      "assets/cb22e99a91-Mens-Suit-Charcoal-2-300x300.jpg",
      "assets/cd88e49b47-Mens-Suit-Charcoal-1-300x300.jpg",
    ],
    cat: "suits",
    description:
      '<article><h2>Description</h2><h3><strong>Men\u2019s Suit \u2013 Charcoal</strong></h3>\n<p>Make a powerful impression with the <strong>Men\u2019s Charcoal 3-Piece Suit</strong>, crafted for timeless sophistication and modern confidence. The deep charcoal tone offers a versatile balance between classic black and light grey, making it suitable for both corporate settings and formal occasions. With a tailored slim-fit cut, matching waistcoat, and sleek trousers, this suit ensures a polished look that never goes out of style.</p>\n<p><strong>Key Features:</strong></p>\n<ul>\n<li>\n<p>Premium fabric for durability and comfort</p>\n</li>\n<li>\n<p>Slim-fit tailoring for a sharp silhouette</p>\n</li>\n<li>\n<p>Complete 3-piece set: blazer, waistcoat, and trousers</p>\n</li>\n<li>\n<p>Notch lapels with classic two-button closure</p>\n</li>\n<li>\n<p>Perfect for weddings, business events, and evening wear</p>\n</li>\n</ul><dl class="facts"><dt>Collection</dt><dd>Suits</dd><dt>Product number</dt><dd>7639</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "mens-suit-green": {
    title: "Mens Suit \u2013 Green",
    price: 159.0,
    old: 159.0,
    imgs: [
      "assets/efd3d7cb29-Mens-Suit-Green-2-300x300.jpg",
      "assets/ed07e9967a-Mens-Suit-Green-1-300x300.jpg",
    ],
    cat: "suits",
    description:
      '<article><h2>Description</h2><h3><strong>Men\u2019s Suit \u2013 Green</strong></h3>\n<p>Stand out with confidence in the <strong>Men\u2019s Green 3-Piece Suit</strong>, tailored to perfection for a modern and stylish look. The rich green tone brings a fresh, refined edge to classic formalwear, making it ideal for weddings, festive occasions, or evening gatherings. Designed with a slim-fit cut and crafted from premium fabric, this suit delivers both elegance and comfort. Complete with a matching waistcoat and trousers, it\u2019s a bold choice for the gentleman who wants to leave a lasting impression.</p>\n<p><strong>Key Features:</strong></p>\n<ul>\n<li>\n<p>High-quality fabric for all-day comfort</p>\n</li>\n<li>\n<p>Slim-fit tailoring for a sleek profile</p>\n</li>\n<li>\n<p>Complete set: blazer, waistcoat, and trousers</p>\n</li>\n<li>\n<p>Notch lapel design with two-button closure</p>\n</li>\n<li>\n<p>Perfect for weddings, parties, and formal events</p>\n</li>\n</ul><dl class="facts"><dt>Collection</dt><dd>Suits</dd><dt>Product number</dt><dd>7640</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "mens-suit-grey": {
    title: "Mens Suit \u2013 Grey",
    price: 149.0,
    old: 149.0,
    imgs: [
      "assets/411b027a5e-Mens-Suit-Grey-2-300x300.jpg",
      "assets/8cfdd5da28-Mens-Suit-Grey-1-300x300.jpg",
    ],
    cat: "suits",
    description:
      '<article><h2>Description</h2><h3><strong>Men\u2019s Suit \u2013 Grey</strong></h3>\n<p>Elevate your wardrobe with the <strong>Men\u2019s Grey 3-Piece Suit</strong>, designed for timeless sophistication and modern appeal. Crafted from premium quality fabric, this slim-fit suit offers a perfect balance of style and comfort. The versatile grey tone makes it suitable for weddings, formal events, business meetings, or evening gatherings. Complete with a matching waistcoat and tailored trousers, this suit ensures a sharp, confident look every time.</p>\n<p><strong>Key Features:</strong></p>\n<ul>\n<li>\n<p>Premium lightweight fabric for comfort and durability</p>\n</li>\n<li>\n<p>Classic slim-fit tailoring with a modern cut</p>\n</li>\n<li>\n<p>Includes blazer, waistcoat, and trousers</p>\n</li>\n<li>\n<p>Stylish notch lapels with a two-button closure</p>\n</li>\n<li>\n<p>Ideal for weddings, office wear, and special occasions</p>\n</li>\n</ul><dl class="facts"><dt>Collection</dt><dd>Suits</dd><dt>Product number</dt><dd>7615</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "black-hooded-leather-jacket": {
    title: "Black Hooded Leather Jacket",
    price: 189.0,
    old: 250.0,
    imgs: [
      "assets/9dad09af2f-Black-Hooded-Leather-Jacket-1-300x300.webp",
      "assets/56fb0eff5f-Black-Hooded-Leather-Jacket-300x300.webp",
    ],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7681</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "black-leather-bomber-jacket": {
    title: "Black Leather Bomber Jacket",
    price: 180.0,
    old: 250.0,
    imgs: ["assets/04feabe918-Black-Leather-Bomber-Jacket-300x300.webp"],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7678</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "black-leather-jacket": {
    title: "Black Leather Jacket",
    price: 150.0,
    old: 250.0,
    imgs: [
      "assets/439e527870-Black-Leather-Jacket-1-300x300.webp",
      "assets/86e2280530-Black-Leather-Jacket-300x300.webp",
    ],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7687</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "black-leather-jacket-shiny": {
    title: "Black Leather Jacket \u2013 Shiny",
    price: 180.0,
    old: 250.0,
    imgs: ["assets/f4e15929fe-Black-Leather-Jacket-Shiny-300x300.webp"],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7677</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "brown-leather-biker-jacket": {
    title: "Brown Leather Biker Jacket",
    price: 179.0,
    old: 250.0,
    imgs: ["assets/37786f7776-Brown-Leather-Biker-Jacket-Collar-300x300.webp"],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7683</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "brown-leather-biker-jacket-collar": {
    title: "Brown Leather Biker Jacket \u2013 Collar",
    price: 179.0,
    old: 250.0,
    imgs: ["assets/37786f7776-Brown-Leather-Biker-Jacket-Collar-300x300.webp"],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7680</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "brown-leather-jacket": {
    title: "Brown Leather Jacket",
    price: 179.0,
    old: 250.0,
    imgs: [
      "assets/8501e87574-Brown-Leather-Jacket-1-300x300.webp",
      "assets/e16961cb88-Brown-Leather-Jacket-300x300.webp",
    ],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7686</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "button-up-leather-black-jacket": {
    title: "Button Up Leather Black Jacket",
    price: 200.0,
    old: 250.0,
    imgs: [
      "assets/1225c43e00-Button-Up-Leather-Black-Jacket-1-300x300.webp",
      "assets/9389039fd0-Button-Up-Leather-Black-Jacket-300x300.webp",
    ],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7685</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "drakeshire-brown-leather-jacket": {
    title: "Drakeshire Brown Leather Jacket",
    price: 199.0,
    old: 250.0,
    imgs: ["assets/0037bcf2c3-Drakeshire-Brown-Leather-Jacket-300x300.webp"],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7676</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "inferno-black-leather-jacket": {
    title: "Inferno Black Leather Jacket",
    price: 185.0,
    old: 250.0,
    imgs: ["assets/aa8475202b-Inferno-Black-Leather-Jacket-300x300.webp"],
    cat: "jackets",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Jackets</dd><dt>Product number</dt><dd>7660</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "basic-white-plain-sweatpant": {
    title: "basic white plain sweatpant",
    price: 35.0,
    old: 35.0,
    imgs: ["assets/0d224b73a9-basic-white-plain-sweatpant-300x300.webp"],
    cat: "sweatpants",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Sweatpants</dd><dt>Product number</dt><dd>7527</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "black-sweatpants-for-mens": {
    title: "Black Sweatpants For Mens",
    price: 30.0,
    old: 30.0,
    imgs: ["assets/81a7bc9f4a-Black-Sweatpants-For-Mens-300x300.webp"],
    cat: "sweatpants",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Sweatpants</dd><dt>Product number</dt><dd>7531</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "green-forest-sweatpants": {
    title: "Green Forest Sweatpants",
    price: 39.0,
    old: 39.0,
    imgs: ["assets/aa68f1cf41-Green-Forest-Sweatpants-300x300.webp"],
    cat: "sweatpants",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Sweatpants</dd><dt>Product number</dt><dd>7535</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "grey-sweatpants-for-mens": {
    title: "Grey Sweatpants For Mens",
    price: 33.0,
    old: 33.0,
    imgs: ["assets/b32b85cdc1-Grey-Sweatpants-For-Mens-300x300.webp"],
    cat: "sweatpants",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Sweatpants</dd><dt>Product number</dt><dd>7529</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-navy-sweatpant": {
    title: "Plain Navy Sweatpant",
    price: 30.0,
    old: 30.0,
    imgs: ["assets/a1d3a7c5a2-Plain-Navy-Sweatpant-300x300.webp"],
    cat: "sweatpants",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Sweatpants</dd><dt>Product number</dt><dd>7532</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "red-sweatpants-for-mens": {
    title: "Red Sweatpants For Mens",
    price: 38.0,
    old: 38.0,
    imgs: ["assets/7ca545a07f-Red-Sweatpants-For-Mens-300x300.webp"],
    cat: "sweatpants",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Sweatpants</dd><dt>Product number</dt><dd>7533</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "sand-color-sweatpants": {
    title: "sand color sweatpants",
    price: 38.0,
    old: 38.0,
    imgs: ["assets/4f2d525a5c-sand-color-sweatpants-300x300.webp"],
    cat: "sweatpants",
    description:
      '<article><dl class="facts"><dt>Collection</dt><dd>Sweatpants</dd><dt>Product number</dt><dd>7523</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-black-t-shirt": {
    title: "Plain Black T Shirt",
    price: 29.99,
    old: 29.99,
    imgs: ["assets/3d0e088b46-Plain-Black-T-Shirt-300x300.jpeg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain Black T Shirt</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7490</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-blue": {
    title: "Plain T Shirt Blue",
    price: 33.99,
    old: 33.99,
    imgs: ["assets/b0a1c341f9-Plain-T-Shirt-Blue-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Blue</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7510</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-cream": {
    title: "Plain T Shirt Cream",
    price: 32.0,
    old: 32.0,
    imgs: ["assets/c8d58291d9-Plain-T-Shirt-Cream-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Cream</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7511</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-dark-grey": {
    title: "Plain T Shirt Dark Grey",
    price: 29.0,
    old: 29.0,
    imgs: ["assets/17b9177785-Plain-T-Shirt-Dark-Grey-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Dark Grey</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7526</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-denim-heather": {
    title: "Plain T Shirt Denim Heather",
    price: 30.0,
    old: 30.0,
    imgs: ["assets/d3b49802dc-Plain-T-Shirt-Denim-Heather-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Denim Heather</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7508</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-green": {
    title: "Plain T Shirt Green",
    price: 35.0,
    old: 35.0,
    imgs: ["assets/4b21e565f8-Plain-T-Shirt-Green-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Green</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7530</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-heather-grey": {
    title: "Plain T Shirt Heather Grey",
    price: 34.99,
    old: 34.99,
    imgs: ["assets/dfdecf40c3-Plain-T-Shirt-Heather-Grey-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Heather Grey</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7506</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-kiwi": {
    title: "Plain T Shirt Kiwi",
    price: 32.0,
    old: 32.0,
    imgs: ["assets/95f7be8aee-Plain-T-Shirt-Kiwi-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Kiwi</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7528</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-light-blue": {
    title: "Plain T Shirt Light Blue",
    price: 1.0,
    old: 1.0,
    imgs: ["assets/32a727bb73-Plain-T-Shirt-Light-Blue-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Light Blue</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7512</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-navy": {
    title: "Plain T Shirt Navy",
    price: 29.0,
    old: 29.0,
    imgs: ["assets/c222df1536-Plain-T-Shirt-Navy-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Navy</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7509</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "mens-suit-khaki": {
    title: "Mens Suit \u2013 Khaki",
    price: 159.0,
    old: 159.0,
    imgs: [
      "assets/5330b6b748-Mens-Suit-Khaki-2-300x300.jpg",
      "assets/21d4b2c645-Mens-Suit-Khaki-1-300x300.jpg",
    ],
    cat: "suits",
    description:
      '<article><h2>Description</h2><h3><strong>Men\u2019s Suit \u2013 Khaki</strong></h3>\n<p>Redefine elegance with the <strong>Men\u2019s Khaki 3-Piece Suit</strong>, a versatile choice for the modern gentleman. Designed with precision tailoring, this suit delivers a sleek slim-fit silhouette that blends classic sophistication with contemporary style. The soft khaki shade makes it a perfect option for weddings, formal dinners, business events, or festive occasions. Complete with a matching waistcoat and trousers, it\u2019s a refined statement of confidence and class.</p>\n<p><strong>Key Features:</strong></p>\n<ul>\n<li>\n<p>Premium quality fabric with a smooth finish</p>\n</li>\n<li>\n<p>Slim-fit cut for a sharp and modern look</p>\n</li>\n<li>\n<p>Includes blazer, waistcoat, and trousers</p>\n</li>\n<li>\n<p>Notch lapel design with double-button closure</p>\n</li>\n<li>\n<p>Suitable for formal wear, office attire, and special events</p>\n</li>\n</ul><dl class="facts"><dt>Collection</dt><dd>Suits</dd><dt>Product number</dt><dd>7637</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Inseam length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "black-shoes-for-mens": {
    title: "Black Shoes For Mens",
    price: 45.0,
    old: 80.0,
    imgs: ["assets/2a633d292c-Black-Shoes-For-Mens-300x300.webp"],
    cat: "shoes",
    description:
      '<article><h2>Description</h2><p>Black Shoes For Mens</p><dl class="facts"><dt>Collection</dt><dd>Shoes</dd><dt>Product number</dt><dd>7607</dd></dl></article>',
    fields: [
      {
        label: "Shoe size (US)",
        choices: shoeSizes,
        type: "text",
      },
    ],
  },
  "brown-shoes-by-fm": {
    title: "Brown Shoes By Fm",
    price: 45.0,
    old: 80.0,
    imgs: ["assets/cedbcc82c3-Brown-Shoes-By-Fm-300x300.webp"],
    cat: "shoes",
    description:
      '<article><h2>Description</h2><p>Brown Shoes By Fm</p><dl class="facts"><dt>Collection</dt><dd>Shoes</dd><dt>Product number</dt><dd>7603</dd></dl></article>',
    fields: [
      {
        label: "Shoe size (US)",
        choices: shoeSizes,
        type: "text",
      },
    ],
  },
  "white-sneaker-for-womens": {
    title: "White Sneaker For Womens",
    price: 45.0,
    old: 80.0,
    imgs: ["assets/white-sneaker.jpg"],
    cat: "shoes",
    description:
      '<article><h2>Description</h2><p>White Sneaker For Womens</p><dl class="facts"><dt>Collection</dt><dd>Shoes</dd><dt>Product number</dt><dd>7609</dd></dl></article>',
    fields: [
      {
        label: "Shoe size (US)",
        choices: shoeSizes,
        type: "text",
      },
    ],
  },
  "plain-t-shirt-red": {
    title: "Plain T Shirt Red",
    price: 33.0,
    old: 33.0,
    imgs: ["assets/51787509ba-Plain-T-Shirt-Red-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt Red</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7525</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
  "plain-t-shirt-white": {
    title: "Plain T Shirt White",
    price: 33.0,
    old: 33.0,
    imgs: ["assets/c673fdf6fe-Plain-T-Shirt-White-300x300.jpg"],
    cat: "t-shirts",
    description:
      '<article><h2>Description</h2><h2>Plain T Shirt White</h2><dl class="facts"><dt>Collection</dt><dd>T Shirts</dd><dt>Product number</dt><dd>7503</dd></dl></article>',
    fields: [
      {
        label: "Size",
        choices: clothingSizes,
        type: "text",
      },
      {
        label: "Preferred fit",
        choices: clothingFits,
        type: "text",
      },
      {
        label: "Garment length (inches)",
        choices: [],
        type: "number",
      },
    ],
  },
};
