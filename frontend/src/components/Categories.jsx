import { useState } from "react";
import "./CategoryDetails.css";

export const categories = [
  {
    "name": "Habesha Kemis (የሀበሻ ቀሚስ)",
    "subCategories": [
      "All",
      "Traditional",
      "Modern",
      "Bridal",
      "Kids",
      "Men",
      "Children"
    ],
    "items": [
      {
        "id": 995,
        "name": "Traditional Habesha Kemis",
        "category": "Habesha Kemis (የሀበሻ ቀሚስ)",
        "subCategory": "Traditional",
        "price": 4200,
        "image": "https://modernhabesha.com/cdn/shop/files/Ethiopian-dress-purple-Gold-tilf-zuria_300x300.png?v=1790862858"
      },
      {
        "id": 996,
        "name": "Modern Habesha Kemis",
        "category": "Habesha Kemis (የሀበሻ ቀሚስ)",
        "subCategory": "Modern",
        "price": 4700,
        "image": "https://modernhabesha.com/cdn/shop/products/image_a18d8815-a28d-41b4-af8f-a915d7020aee_2048x2048.jpg?v=1625543034",
        "description": "A contemporary version of the traditional Habesha kemis with a tailored fit and updated style."
      },
      {
        "id": 997,
        "name": "Bridal Habesha Kemis",
        "category": "Habesha Kemis (የሀበሻ ቀሚስ)",
        "subCategory": "Bridal",
        "price": 6500,
        "image": "https://modernhabesha.com/cdn/shop/files/IMG-2196_300x300.jpg?v=1708372698",
        "description": "Statement bridal Habesha kemis designed for weddings, celebrations, and elegant traditional events."
      },
      {
        "id": 998,
        "name": "Kids Habesha Kemis",
        "category": "Habesha Kemis (የሀበሻ ቀሚስ)",
        "subCategory": "Kids",
        "price": 2600,
        "image": "https://modernhabesha.com/cdn/shop/products/image_af0fc790-6538-4b2c-b636-4f4cb6c37c78_300x.jpg?v=1679781994",
        "description": "Bright colorful Ethiopian Habesha kemis for kids, comfortable and beautiful for family occasions."
      },
      {
        "id": 1111,
        "name": "Men's Traditional Habesha Outfit",
        "category": "Habesha Kemis (የሀበሻ ቀሚስ)",
        "subCategory": "Men",
        "price": 2800,
        "image": "https://www.dagmawit.store/cdn/shop/files/wende1.jpg?v=1728293524&width=900",
        "description": "A traditional men's Habesha outfit with Ethiopian-inspired embroidery, suitable for holidays and cultural celebrations."
      },
      {
        "id": 1112,
        "name": "Children's Traditional Habesha Outfit",
        "category": "Habesha Kemis (የሀበሻ ቀሚስ)",
        "subCategory": "Children",
        "price": 2100,
        "image": "https://modernhabesha.com/cdn/shop/products/image_af0fc790-6538-4b2c-b636-4f4cb6c37c78_300x.jpg?v=1679781994",
        "description": "A comfortable traditional Ethiopian outfit for children, made for family celebrations and holidays."
      }
    ]
  },
  {
    "name": "Clothing",
    "subCategories": [
      "All",
      "Men",
      "Women",
      "Child"
    ],
    "items": [
      {
        "id": 1001,
        "name": "Men's Casual Cotton T-Shirt",
        "category": "Clothing",
        "subCategory": "Men",
        "price": 850,
        "image": "data:image/webp;base64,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",
        "description": "Breathable 100% cotton crewneck t-shirt for daily comfort."
      },
      {
        "id": 1002,
        "name": "Men's Classic Slim-Fit Denim Jeans",
        "category": "Clothing",
        "subCategory": "Men",
        "price": 1800,
        "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&auto=format&fit=crop&q=80",
        "description": "Durable stretch denim pants with modern slim fit cut."
      },
      {
        "id": 1003,
        "name": "Men's Heavy Thermal Winter Jacket",
        "category": "Clothing",
        "subCategory": "Men",
        "price": 3400,
        "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTy6tzR3xk7YyMGRe4Gf0rbpK9DxXz0r3RaSMRdKkyGmzUjv-ZP_Qx9dyFG6JQj-f6F_a2t0FE6F-xgqIzdAUABgxzDIlP3z6jiXR7VSmVfDtk2L9FJ79tW1ZVSiBOc&usqp=CAc",
        "description": "Insulated water-resistant jacket designed for cold climates."
      },
      {
        "id": 1004,
        "name": "Men's Streetwear Fleece Hoodie",
        "category": "Clothing",
        "subCategory": "Men",
        "price": 2100,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwAugE3WPSLucjm8QGjexz6JGyT__apySJCPJvPRpt3w&s=10",
        "description": "Soft fleece interior with drawstring hood and front pocket."
      },
      {
        "id": 1005,
        "name": "Men's Traditional Ethiopian Shirt (የሀበሻ ሸሚዝ)",
        "category": "Clothing",
        "subCategory": "Men",
        "price": 2800,
        "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&auto=format&fit=crop&q=80",
        "description": "Hand-embroidered festive Ethiopian men's celebration shirt."
      },
      {
        "id": 1006,
        "name": "Traditional Ethiopian Habesha Kemis (የሀበሻ ቀሚስ)",
        "category": "Clothing",
        "subCategory": "Women",
        "price": 4500,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuJP0OWVRweEsTPXj52Jk3c0oEyN9IpvoWD7DWf4HN1w&s=10",
        "description": "Authentic handwoven Ethiopian dress with intricate embroidery."
      },
      {
        "id": 1007,
        "name": "Women's Floral Summer Maxi Dress",
        "category": "Clothing",
        "subCategory": "Women",
        "price": 2400,
        "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=900&auto=format&fit=crop&q=80",
        "description": "Lightweight, breathable floral dress perfect for gatherings."
      },
      {
        "id": 1008,
        "name": "Women's High-Waist Stretch Skinny Jeans",
        "category": "Clothing",
        "subCategory": "Women",
        "price": 1950,
        "image": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&auto=format&fit=crop&q=80",
        "description": "Comfortable form-fitting high-waisted denim trousers."
      },
      {
        "id": 1009,
        "name": "Women's Knit Autumn Cardigan",
        "category": "Clothing",
        "subCategory": "Women",
        "price": 2200,
        "image": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=900&auto=format&fit=crop&q=80",
        "description": "Warm knit outerwear with front button closure."
      },
      {
        "id": 1010,
        "name": "Women's Casual Cotton Blouse Top",
        "category": "Clothing",
        "subCategory": "Women",
        "price": 1350,
        "image": "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=900&auto=format&fit=crop&q=80",
        "description": "Elegant short-sleeve top suitable for office or casual wear."
      },
      {
        "id": 1011,
        "name": "Boys' Sport T-Shirt & Shorts Two-Piece Set",
        "category": "Clothing",
        "subCategory": "Child",
        "price": 1100,
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900&auto=format&fit=crop&q=80",
        "description": "Comfortable athletic playwear set for active boys."
      },
      {
        "id": 1012,
        "name": "Girls' Ethiopian Traditional Holiday Dress",
        "category": "Clothing",
        "subCategory": "Child",
        "price": 2200,
        "image": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=900&auto=format&fit=crop&q=80",
        "description": "Beautiful cotton cultural dress for girls and holidays."
      },
      {
        "id": 1013,
        "name": "Kids' Warm Fleece Zip Hoodie",
        "category": "Clothing",
        "subCategory": "Child",
        "price": 1450,
        "image": "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=900&auto=format&fit=crop&q=80",
        "description": "Cozy fleece jacket with hood and pockets for school or home."
      },
      {
        "id": 1015,
        "name": "Baby & Toddler Soft Cotton Romper",
        "category": "Clothing",
        "subCategory": "Child",
        "price": 850,
        "image": "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=900&auto=format&fit=crop&q=80",
        "description": "Gentle organic cotton one-piece jumpsuit for infants."
      }
    ]
  },
  {
    "name": "Shoes",
    "subCategories": [
      "All",
      "Men",
      "Women",
      "Child"
    ],
    "items": [
      {
        "id": 1016,
        "name": "Men's Athletic Running Sneakers",
        "category": "Shoes",
        "subCategory": "Men",
        "price": 2400,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcECWHvFueCbiUFpOzel-wFoqVcpHYp7aTSnygPg_lvA&s=10",
        "description": "Shock-absorbing cushion sneakers for running and walking."
      },
      {
        "id": 1017,
        "name": "Men's Casual Canvas Low-Top Shoes",
        "category": "Shoes",
        "subCategory": "Men",
        "price": 1750,
        "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&auto=format&fit=crop&q=80",
        "description": "Lightweight canvas everyday footwear with grip sole."
      },
      {
        "id": 1018,
        "name": "Men's Genuine Leather Formal Oxford Shoes",
        "category": "Shoes",
        "subCategory": "Men",
        "price": 3400,
        "image": "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=900&auto=format&fit=crop&q=80",
        "description": "Premium handcrafted formal leather shoes for office & events."
      },
      {
        "id": 1019,
        "name": "Men's Outdoor Waterproof Hiking Boots",
        "category": "Shoes",
        "subCategory": "Men",
        "price": 3900,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsKgXd7IXWaGKUB02kQsDsJjfr4pNdDLxUR9a2M_cXGw&s=10",
        "description": "Rugged all-weather boots with ankle support."
      },
      {
        "id": 1020,
        "name": "Men's Comfort Leather Slip-On Loafers",
        "category": "Shoes",
        "subCategory": "Men",
        "price": 2200,
        "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=900&auto=format&fit=crop&q=80",
        "description": "Easy slip-on loafers crafted with flexible sole."
      },
      {
        "id": 1021,
        "name": "Women's Lightweight Breathable Sneakers",
        "category": "Shoes",
        "subCategory": "Women",
        "price": 2300,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=80",
        "description": "Stylish sport running sneakers designed for active women."
      },
      {
        "id": 1022,
        "name": "Women's Elegant Leather High Heel Pumps",
        "category": "Shoes",
        "subCategory": "Women",
        "price": 2900,
        "image": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&auto=format&fit=crop&q=80",
        "description": "Classic pointed-toe high heels for formal occasions."
      },
      {
        "id": 1023,
        "name": "Women's Everyday Casual Walking Flats",
        "category": "Shoes",
        "subCategory": "Women",
        "price": 1600,
        "image": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=900&auto=format&fit=crop&q=80",
        "description": "Soft insole comfortable flat shoes for daily errands."
      },
      {
        "id": 1024,
        "name": "Women's Suede Fashion Ankle Boots",
        "category": "Shoes",
        "subCategory": "Women",
        "price": 3100,
        "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=900&auto=format&fit=crop&q=80",
        "description": "Chic autumn & winter side-zip ankle boots."
      },
      {
        "id": 1025,
        "name": "Kids' Lightweight Colorful Sport Sneakers",
        "category": "Shoes",
        "subCategory": "Child",
        "price": 1400,
        "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=900&auto=format&fit=crop&q=80",
        "description": "Durable non-slip running shoes for boys and girls."
      },
      {
        "id": 1026,
        "name": "Children's Classic Black School Shoes",
        "category": "Shoes",
        "subCategory": "Child",
        "price": 1650,
        "image": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&auto=format&fit=crop&q=80",
        "description": "Sturdy polished school shoes with velcro strap."
      },
      {
        "id": 1027,
        "name": "Toddler Non-Slip Soft Sole Booties",
        "category": "Shoes",
        "subCategory": "Child",
        "price": 950,
        "image": "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=900&auto=format&fit=crop&q=80",
        "description": "Protective flexible soft shoes for infants and first steps."
      }
    ]
  },
  {
    "name": "Bags & Accessories",
    "subCategories": [
      "All",
      "Men",
      "Women",
      "Child / School"
    ],
    "items": [
      {
        "id": 1028,
        "name": "Men's Genuine Leather Bifold Wallet",
        "category": "Bags & Accessories",
        "subCategory": "Men",
        "price": 950,
        "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=900&auto=format&fit=crop&q=80",
        "description": "Slim genuine leather wallet with multiple card slots and cash pocket."
      },
      {
        "id": 1029,
        "name": "Men's Luxury Stainless Steel Wristwatch",
        "category": "Bags & Accessories",
        "subCategory": "Men",
        "price": 3500,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsDbtlupj9xFOt2w9e5CqmkzSQaObK8x3J-PSFff_soQ&s=10",
        "description": "Precision quartz movement watch with water-resistant steel band."
      },
      {
        "id": 1030,
        "name": "Men's Weekend Travel Duffel Bag",
        "category": "Bags & Accessories",
        "subCategory": "Men",
        "price": 2600,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=80",
        "description": "Spacious waterproof canvas duffel with comfortable shoulder strap."
      },
      {
        "id": 1031,
        "name": "Women's Elegant Leather Shoulder Bag",
        "category": "Bags & Accessories",
        "subCategory": "Women",
        "price": 1950,
        "image": "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQgnOKoEf9Bpgi1WHmoEjBKTmy94YXZwDspdNHarvDxg72SVL8fKxRyBEf-Dx4qSFn7lKnmUvxRWWPxYC7z3N4uXTnSUnuYt3Tdf14GgYY_Kko6MniwtL1o-A&usqp=CAc",
        "description": "Compact luxury shoulder crossbody bag with gold-tone hardware."
      },
      {
        "id": 1032,
        "name": "Handcrafted Ethiopian Cultural Jewelry Set",
        "category": "Bags & Accessories",
        "subCategory": "Women",
        "price": 2400,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY7wIK0ugo1OvVzRRjI35p4iwFW7nfhLaI2xKjRfyJzA&s=10",
        "description": "Traditional necklace and earrings set crafted for holidays and weddings."
      },
      {
        "id": 1033,
        "name": "Women's Fashion Tote Handbag",
        "category": "Bags & Accessories",
        "subCategory": "Women",
        "price": 2800,
        "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&auto=format&fit=crop&q=80",
        "description": "Roomy everyday tote bag with zipper closure and phone compartment."
      },
      {
        "id": 1034,
        "name": "Durable Ergonomic School Backpack",
        "category": "Bags & Accessories",
        "subCategory": "Child / School",
        "price": 1600,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgcAWJkBM0XnAqsFl69_9ZjEnhGnuGgzF19gRucibKeA&s=10",
        "description": "Padded shoulder straps, laptop compartment, and dual water bottle pockets."
      },
      {
        "id": 1035,
        "name": "Kids' Insulated Lunch Bag & Pouch Set",
        "category": "Bags & Accessories",
        "subCategory": "Child / School",
        "price": 750,
        "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=900&auto=format&fit=crop&q=80",
        "description": "Thermal insulated lunch tote keeping food warm and fresh for school."
      },
      {
        "id": 1036,
        "name": "Children's Colorful Character Book Bag",
        "category": "Bags & Accessories",
        "subCategory": "Child / School",
        "price": 1150,
        "image": "https://images.unsplash.com/photo-1577733966973-d680bffd2e80?w=900&auto=format&fit=crop&q=80",
        "description": "Fun, vibrant lightweight backpack for primary school students."
      }
    ]
  },
  {
    "name": "Electronics",
    "subCategories": [
      "All",
      "Smartphones",
      "Laptops",
      "Audio & Watches",
      "Chargers & Power"
    ],
    "items": [
      {
        "id": 1037,
        "name": "4G/5G Android Smartphone (128GB)",
        "category": "Electronics",
        "subCategory": "Smartphones",
        "price": 19500,
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=80",
        "description": "High-resolution camera, octa-core processor, and long-lasting 5000mAh battery."
      },
      {
        "id": 1038,
        "name": "Ultra-Slim Core i5 Laptop (16GB RAM / 512GB SSD)",
        "category": "Electronics",
        "subCategory": "Laptops",
        "price": 48000,
        "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&auto=format&fit=crop&q=80",
        "description": "Fast productivity laptop ideal for work, coding, and university studies."
      },
      {
        "id": 1039,
        "name": "Wireless ANC Over-Ear Headsets",
        "category": "Electronics",
        "subCategory": "Audio & Watches",
        "price": 3200,
        "image": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&auto=format&fit=crop&q=80",
        "description": "Active noise cancelling with 40-hour playback and crystal clear mic."
      },
      {
        "id": 1040,
        "name": "Smart Fitness Health Watch V3",
        "category": "Electronics",
        "subCategory": "Audio & Watches",
        "price": 4500,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=80",
        "description": "Heart rate monitor, step tracker, notifications, and water resistance."
      },
      {
        "id": 1041,
        "name": "Fast USB-C 65W Wall Charger",
        "category": "Electronics",
        "subCategory": "Chargers & Power",
        "price": 650,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXqSWmk3OU3ODeB4T-QqFijT5OthRi7FjVFDDjQYNh3g&s=10",
        "description": "Dual-port universal rapid charging adapter for phones and laptops."
      }
    ]
  },
  {
    "name": "Food Items",
    "subCategories": [
      "All",
      "Fresh Produce",
      "Bakery & Snacks",
      "Beverages",
      "Meat & Poultry"
    ],
    "items": [
      {
        "id": 1042,
        "name": "Fresh Seasonal Fruits Basket",
        "category": "Food Items",
        "subCategory": "Fresh Produce",
        "price": 450,
        "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=900&auto=format&fit=crop&q=80",
        "description": "Apples, bananas, oranges, and seasonal fruit sourced locally."
      },
      {
        "id": 1043,
        "name": "Farm Fresh Green Vegetables",
        "category": "Food Items",
        "subCategory": "Fresh Produce",
        "price": 380,
        "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&auto=format&fit=crop&q=80",
        "description": "Freshly harvested organic spinach, carrots, cabbage, and tomatoes."
      },
      {
        "id": 1044,
        "name": "Assorted Sweet Tea Biscuits & Cookies",
        "category": "Food Items",
        "subCategory": "Bakery & Snacks",
        "price": 290,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsTUl2kTuTv3MGoiyxRwhGl-AtnZscsX3VadIobuSICQ&s=10",
        "description": "Delicious crispy tea biscuits perfect for afternoon coffee."
      },
      {
        "id": 1045,
        "name": "Refreshing Fruit Drinks & Juices Pack",
        "category": "Food Items",
        "subCategory": "Beverages",
        "price": 220,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbw5k0mA20V8K6UUaA2jTCj0Ws6xRhlvNW_YVQbvRJKg&s=10",
        "description": "Chilled natural juice and carbonated beverages."
      },
      {
        "id": 1046,
        "name": "Fresh Cut Meat & Tender Chicken",
        "category": "Food Items",
        "subCategory": "Meat & Poultry",
        "price": 980,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9wJ05_hxazxrUpasdB99qkxGvcgnbPjGvYA_qbpTLRA&s=10",
        "description": "Clean, hygienic, freshly prepared poultry and beef cuts."
      }
    ]
  },
  {
    "name": "Beauty Cosmetics",
    "subCategories": [
      "All",
      "Makeup",
      "Perfumes",
      "Hair & Nail",
      "Skincare"
    ],
    "items": [
      {
        "id": 1047,
        "name": "Complete Professional Makeup Kit",
        "category": "Beauty Cosmetics",
        "subCategory": "Makeup",
        "price": 1650,
        "image": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSFiGCb11bQ0M_XbyDLH5c4HQg-hnRattzcl9yIHt_F7Z2nvCzd6n0PSIsRACRL8Hp7rZI8kTkEZJahj5d3IZh7rh2y3A_SoJZmPEpeYA3EIhxoXcHii2M7d9q0zaTpyQ&usqp=CAc",
        "description": "Eyeshadow palette, foundation, brushes, and matte lipstick set."
      },
      {
        "id": 1048,
        "name": "Long-Lasting Luxury Eau De Parfum",
        "category": "Beauty Cosmetics",
        "subCategory": "Perfumes",
        "price": 2800,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6PIbCcyHswM9NK_QacRp7s3WShBd1_juixryuWjDSSA&s=10",
        "description": "Exquisite floral & amber scent with 24-hour lasting fragrance."
      },
      {
        "id": 1049,
        "name": "Gel Nail Polish & Manicure Care Set",
        "category": "Beauty Cosmetics",
        "subCategory": "Hair & Nail",
        "price": 550,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyclyaiiuHwyMdcBd8xMEdnEpPOXUcQRWnmCl_2IM8lA&s=10",
        "description": "Vibrant salon-grade nail polish shades with UV topcoat."
      },
      {
        "id": 1050,
        "name": "Hydrating Hair Care Shampoo & Conditioner",
        "category": "Beauty Cosmetics",
        "subCategory": "Hair & Nail",
        "price": 850,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcOd06rsO-5pWufDTx678_jQXzekLeTE899_z76AMLJQ&s=10",
        "description": "Nourishing formula that strengthens roots and restores shine."
      },
      {
        "id": 1051,
        "name": "Moisturizing Shea & Cocoa Body Lotion",
        "category": "Beauty Cosmetics",
        "subCategory": "Skincare",
        "price": 750,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8t5uwSp__lUDEWLd-TKwfOJEWviUrgTUIQxUV5F2WsQ&s=10",
        "description": "Deep hydration lotion keeping skin smooth throughout the day."
      }
    ]
  },
  {
    "name": "Kitchen & Dining",
    "subCategories": [
      "All",
      "Cookware",
      "Tableware",
      "Storage",
      "Cutlery"
    ],
    "items": [
      {
        "id": 1052,
        "name": "Ceramic Coffee & Tea Cups Set",
        "category": "Kitchen & Dining",
        "subCategory": "Tableware",
        "price": 420,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsMSePz4DmIoeTPKm08g3VXZtQILB_GiVCA4p3y1gLCA&s",
        "description": "Set of elegant ceramic mugs suitable for traditional coffee ceremony."
      },
      {
        "id": 1053,
        "name": "Heavy-Gauge Non-Stick Cooking Pot",
        "category": "Kitchen & Dining",
        "subCategory": "Cookware",
        "price": 2200,
        "image": "data:image/webp;base64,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",
        "description": "Even heat distribution pot with tempered glass lid."
      },
      {
        "id": 1054,
        "name": "Modern Countertop Storage Baskets",
        "category": "Kitchen & Dining",
        "subCategory": "Storage",
        "price": 890,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe3_zhXylCKRkyEGipeJPZb9mxg-5oxE8m_-gp1Q_gCQ&s=10",
        "description": "Organize fruits, vegetables, and pantry items in style."
      },
      {
        "id": 1055,
        "name": "Chef's Stainless Steel Kitchen Knife",
        "category": "Kitchen & Dining",
        "subCategory": "Cutlery",
        "price": 650,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt1b6HazqVrYwZscpNZDrBdBMj4eWf6KvTuuyL3tH4BA&s",
        "description": "Ultra-sharp razor edge stainless steel blade for effortless slicing."
      }
    ]
  },
  {
    "name": "Sport Materials",
    "subCategories": [
      "All",
      "Gym Sets",
      "Weights",
      "Bags",
      "Yoga & Boxing"
    ],
    "items": [
      {
        "id": 1056,
        "name": "Full Body Resistance Gym Workout Set",
        "category": "Sport Materials",
        "subCategory": "Gym Sets",
        "price": 5500,
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&auto=format&fit=crop&q=80",
        "description": "Complete home gym training system with bands, bar, and grips."
      },
      {
        "id": 1057,
        "name": "Adjustable Cast Iron Dumbbells (Pair)",
        "category": "Sport Materials",
        "subCategory": "Weights",
        "price": 2800,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjt_iX_EIS8ImBn5o98BVKNf2_MItcUxkK9pQZGhoyRg&s=10",
        "description": "Heavy-duty rubber-coated dumbbells for strength conditioning."
      },
      {
        "id": 1058,
        "name": "Large Sports Fitness Gym Bag",
        "category": "Sport Materials",
        "subCategory": "Bags",
        "price": 1400,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThaZ3hO3QufjB4dIjkk3X6UWCV3MMps3xuYj7lRmeKJw&s",
        "description": "Separate shoe compartment and water-resistant gym gear bag."
      },
      {
        "id": 1059,
        "name": "Extra-Thick Non-Slip Yoga & Exercise Mat",
        "category": "Sport Materials",
        "subCategory": "Yoga & Boxing",
        "price": 1100,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRJeTOMMP_BIKLQZY1Ce1W0GETCtsUaLwdONvbglCJIA&s=10",
        "description": "Cushioned floor mat with carrying strap for pilates and yoga."
      },
      {
        "id": 1060,
        "name": "Professional Leather Boxing Gloves",
        "category": "Sport Materials",
        "subCategory": "Yoga & Boxing",
        "price": 1750,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR95ZZ4DTswXbAf9SKu0lgbdJ5dpsYBems7XAQEL9BIlQ&s=10",
        "description": "Multi-layered foam padding providing maximum wrist support."
      }
    ]
  },
  {
    "name": "Baby Products",
    "subCategories": [
      "All",
      "Blankets",
      "Diapers & Feeding",
      "Toys",
      "Strollers"
    ],
    "items": [
      {
        "id": 1061,
        "name": "Ultra-Soft Warm Fleece Baby Blanket",
        "category": "Baby Products",
        "subCategory": "Blankets",
        "price": 950,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3R12Ik4kmzQkTHoLIuOaHEYIXJfKayHI0SMk5wh5zNQ&s",
        "description": "Hypoallergenic and gentle fabric to keep your infant cozy."
      },
      {
        "id": 1062,
        "name": "Comfort Dry Ultra-Absorbent Diapers Pack",
        "category": "Baby Products",
        "subCategory": "Diapers & Feeding",
        "price": 1200,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7VPPxGZGSJxoSX8KGUxLJJI3_XX9KfebUE5Bcz2fzAQ&s=10",
        "description": "12-hour leak protection with soft breathable waistband."
      },
      {
        "id": 1063,
        "name": "BPA-Free Infant Feeding & Bottle Set",
        "category": "Baby Products",
        "subCategory": "Diapers & Feeding",
        "price": 850,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD0JLnDt-w2XyGsD1bZwzNmQcGUzXawQDfnVwpm7fZ9A&s=10",
        "description": "Includes anti-colic baby bottles, silicone spoons, and training cup."
      },
      {
        "id": 1064,
        "name": "Sensory & Educational Baby Play Toys",
        "category": "Baby Products",
        "subCategory": "Toys",
        "price": 650,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYwyM2y8PNdt1yCqCQjUK88pj-4wsJE49Uq3XgNaUekA&s=10",
        "description": "Colorful rattles and teether toys helping sensory development."
      },
      {
        "id": 1065,
        "name": "Foldable Lightweight Baby Stroller",
        "category": "Baby Products",
        "subCategory": "Strollers",
        "price": 6800,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1kDhWIf_P26g4O0B-S1NouupxsAdukOAqk10BXZwf7g&s=10",
        "description": "One-hand fold system with reclining seat and sun canopy."
      }
    ]
  },
  {
    "name": "Furniture & Decoration",
    "subCategories": [
      "All",
      "Sofas & Living",
      "Curtains & Lighting",
      "Beds",
      "TV Stands"
    ],
    "items": [
      {
        "id": 1066,
        "name": "Modern Living Room Fabric Sectional Sofa",
        "category": "Furniture & Decoration",
        "subCategory": "Sofas & Living",
        "price": 32000,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP7NynYhDKVhgegOWPc5IL7kfqTJ2BbTursJT1ApVMHQ&s=10",
        "description": "Plush cushions with high-density foam and solid wood frame."
      },
      {
        "id": 1067,
        "name": "Luxury Blackout Window Curtains (Pair)",
        "category": "Furniture & Decoration",
        "subCategory": "Curtains & Lighting",
        "price": 2900,
        "image": "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSN2PzMoMYpD5caJ1ShLtWfq205Pc0cRKCQdiAnW8ucP5jR5Z_dEbvmYU0D8u1uSKWk2Q0G5JY5Z3EGjuXrAaLI9_rnH0KGavchCNun6MzP-lzDOYXiHBWc3c7kXfv4&usqp=CAc",
        "description": "Thermal insulated fabric blocking light and reducing room noise."
      },
      {
        "id": 1068,
        "name": "Bedside Ceramic Warm Table Lamp",
        "category": "Furniture & Decoration",
        "subCategory": "Curtains & Lighting",
        "price": 1450,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRccua6J-0ItlPDWfmwDkwFU8oklCTsrFYiJ4dlfYrY4Q&s",
        "description": "Elegant ambient lighting with soft-glow fabric lampshade."
      },
      {
        "id": 1069,
        "name": "Solid Wood King Size Platform Bed",
        "category": "Furniture & Decoration",
        "subCategory": "Beds",
        "price": 28000,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK3utCIhXhkOaXl9unJ4fv0HgJjzcAErcMtwVFRBT8yA&s=10",
        "description": "Sturdy hardwood frame with padded headboard."
      },
      {
        "id": 1070,
        "name": "Modern Minimalist TV Stand & Media Unit",
        "category": "Furniture & Decoration",
        "subCategory": "TV Stands",
        "price": 14500,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzL2MgTwIoCvxEHIOWVROdBRxlEGG1xotQcUm4heWt5A&s=10",
        "description": "Accommodates up to 65-inch TVs with storage drawers and shelves."
      }
    ]
  }
];
const categoryNavCards = [
  {
    "name": "Clothing",
    "icon": "👕",
    "image": "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
    "hasAudience": true,
    "subPills": [
      {
        "id": "Men",
        "label": "👨 Men (5)"
      },
      {
        "id": "Women",
        "label": "👩 Women (5)"
      },
      {
        "id": "Child",
        "label": "🧒 Child (4)"
      }
    ]
  },
  {
    "name": "Shoes",
    "icon": "👟",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    "hasAudience": true,
    "subPills": [
      {
        "id": "Men",
        "label": "👨 Men (5)"
      },
      {
        "id": "Women",
        "label": "👩 Women (4)"
      },
      {
        "id": "Child",
        "label": "🧒 Child (3)"
      }
    ]
  },
  {
    "name": "Bags & Accessories",
    "icon": "👜",
    "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&auto=format&fit=crop&q=80",
    "hasAudience": true,
    "subPills": [
      {
        "id": "Men",
        "label": "👨 Men (3)"
      },
      {
        "id": "Women",
        "label": "👩 Women (3)"
      },
      {
        "id": "Child",
        "label": "🧒 Child (3)"
      }
    ]
  },
  {
    "name": "Electronics",
    "icon": "📱",
    "image": "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80",
    "hasAudience": false
  },
  {
    "name": "Food Items",
    "icon": "🍲",
    "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
    "hasAudience": false
  },
  {
    "name": "Beauty Cosmetics",
    "icon": "💄",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    "hasAudience": false
  },
  {
    "name": "Kitchen & Dining",
    "icon": "🏠",
    "image": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
    "hasAudience": false
  },
  {
    "name": "Sport Materials",
    "icon": "🏋️",
    "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&auto=format&fit=crop&q=80",
    "hasAudience": false
  },
  {
    "name": "Baby Products",
    "icon": "👶",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1kDhWIf_P26g4O0B-S1NouupxsAdukOAqk10BXZwf7g&s=10",
    "hasAudience": false
  },
  {
    "name": "Furniture & Decoration",
    "icon": "🛋️",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP7NynYhDKVhgegOWPc5IL7kfqTJ2BbTursJT1ApVMHQ&s=10",
    "hasAudience": false
  }
];

// Strict audience checker function to ensure exact matching
function matchAudienceStrict(item, audience) {
  if (!item.subCategory || audience === "All") return true;
  const s = item.subCategory.trim().toLowerCase();
  const a = audience.trim().toLowerCase();

  if (a === "men") {
    // Exact match for 'men' only (never match 'women')
    return s === "men";
  }
  if (a === "women") {
    // Exact match for 'women'
    return s === "women";
  }
  if (a === "child") {
    // Match child or school
    return s === "child" || s.includes("child") || s.includes("school");
  }
  return s === a;
}

function Categories({ onAdd }) {
  const [selectedAudience, setSelectedAudience] = useState("All");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleAudienceClick = (audience) => {
    setSelectedAudience(audience);
    const el = document.getElementById("catalog-products-view");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDepartmentClick = (dept, audience = null) => {
    setSelectedDepartment(dept);
    if (audience) {
      setSelectedAudience(audience);
    }
    const el = document.getElementById(dept) || document.getElementById("catalog-products-view");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleClearFilters = () => {
    setSelectedAudience("All");
    setSelectedDepartment("All");
    setSearchQuery("");
  };

  // Determine which categories to show
  let targetCategories = categories;

  if (selectedDepartment !== "All") {
    targetCategories = categories.filter((c) => c.name === selectedDepartment);
  }

  // If audience filter is active, only show relevant departments (Clothing, Shoes, Bags)
  if (selectedAudience !== "All") {
    const audienceDepts = ["Clothing", "Shoes", "Bags & Accessories"];
    if (selectedDepartment === "All") {
      targetCategories = targetCategories.filter((c) =>
        audienceDepts.includes(c.name)
      );
    }
  }

  // Search keyword matcher with word boundary
  const matchesSearch = (item) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.trim().toLowerCase();

    // If query is specifically "men", strictly match Men only
    if (query === "men") {
      return (item.subCategory || "").toLowerCase() === "men";
    }
    // If query is specifically "women", strictly match Women only
    if (query === "women") {
      return (item.subCategory || "").toLowerCase() === "women";
    }
    // If query is specifically "child" or "kids"
    if (query === "child" || query === "kids" || query === "kid") {
      const s = (item.subCategory || "").toLowerCase();
      return s.includes("child") || s.includes("school");
    }

    return (
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      (item.subCategory && item.subCategory.toLowerCase().includes(query)) ||
      (item.description && item.description.toLowerCase().includes(query))
    );
  };

  return (
    <div className="categories-page-view">
      {/* Top Banner */}
      <section className="section categories-section">
        <div className="section-heading">
          <p className="eyebrow">ETHIO GEBEYA CATEGORIES & SUB-DIVISIONS</p>
          <h2>Categories Directory</h2>
          <p>
            Filter specifically by Men, Women, or Child to view exact matching products and images.
          </p>
        </div>

        {/* Live Search Bar for Categories */}
        <div className="category-search-box">
          <span className="search-box-icon">🔍</span>
          <input
            type="text"
            placeholder="Search within categories (e.g., 'men', 'women', 'child', 'dress', 'sneakers')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchQuery("")}
            >
              ✕
            </button>
          )}
        </div>

        {/* Master Audience Bar: Click Exactly Filters Men, Women, Child */}
        <div className="master-audience-bar">
          <button
            type="button"
            className={`audience-tab-btn ${selectedAudience === "All" && selectedDepartment === "All" && !searchQuery ? "active" : ""}`}
            onClick={handleClearFilters}
          >
            🌟 All Collections
          </button>
          <button
            type="button"
            className={`audience-tab-btn ${selectedAudience === "Men" ? "active" : ""}`}
            onClick={() => handleAudienceClick("Men")}
          >
            👨 Men's Only (13 Items)
          </button>
          <button
            type="button"
            className={`audience-tab-btn ${selectedAudience === "Women" ? "active" : ""}`}
            onClick={() => handleAudienceClick("Women")}
          >
            👩 Women's Only (12 Items)
          </button>
          <button
            type="button"
            className={`audience-tab-btn ${selectedAudience === "Child" ? "active" : ""}`}
            onClick={() => handleAudienceClick("Child")}
          >
            🧒 Child & Kids' Only (10 Items)
          </button>
        </div>

        {/* Category Navigation Cards: Full Single Image on Each Card */}
        <div className="category-image-nav-grid">
          {categoryNavCards.map((cat) => (
            <div
              key={cat.name}
              className={`cat-nav-card ${selectedDepartment === cat.name ? "active" : ""}`}
            >
              <div
                className="cat-card-image-box"
                onClick={() => handleDepartmentClick(cat.name)}
                style={{ cursor: "pointer" }}
                title={`View ${cat.name}`}
              >
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <span className="cat-card-badge">{cat.icon} {cat.name}</span>
              </div>

              <div className="cat-card-info">
                <h3>{cat.name}</h3>

                {cat.hasAudience ? (
                  <div className="cat-audience-buttons">
                    <span className="sub-hint">Click Sub-Division:</span>
                    <div className="sub-btn-group">
                      {cat.subPills.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          className={`pill-filter-btn ${selectedAudience === sub.id && selectedDepartment === cat.name ? "active" : ""}`}
                          onClick={() => handleDepartmentClick(cat.name, sub.id)}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="explore-cat-btn"
                    onClick={() => handleDepartmentClick(cat.name)}
                  >
                    View Department Products →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          CATALOG PRODUCTS VIEW WITH STRICT EXACT AUDIENCE MATCHING
          ======================================================== */}
      <section className="category-details" id="catalog-products-view">
        <div className="categories-heading">
          <span>CATALOG RESULTS</span>
          <h2>
            {selectedAudience !== "All"
              ? `${selectedAudience === "Men" ? "👨 Men's" : selectedAudience === "Women" ? "👩 Women's" : "🧒 Child & Kids'"} Collection`
              : selectedDepartment !== "All"
              ? `${selectedDepartment} Department`
              : "All Store Products & Collections"}
          </h2>
          <p>
            {selectedAudience !== "All"
              ? `Showing exclusively ${selectedAudience} items with verified matching images.`
              : "Explore authentic items with prices in ETB and doorstep delivery."}
          </p>
        </div>

        {/* Active Filter Indicator */}
        {(selectedAudience !== "All" || selectedDepartment !== "All" || searchQuery) && (
          <div className="active-filter-indicator">
            <span>
              Active Filter:{" "}
              <strong>
                {selectedAudience !== "All" && `Audience: ${selectedAudience}`}
                {selectedAudience !== "All" && selectedDepartment !== "All" && " | "}
                {selectedDepartment !== "All" && `Department: ${selectedDepartment}`}
                {searchQuery && ` | Search: "${searchQuery}"`}
              </strong>
            </span>
            <button
              type="button"
              className="clear-filter-link"
              onClick={handleClearFilters}
            >
              Reset All Filters ✕
            </button>
          </div>
        )}

        {/* Render Filtered Category Sections */}
        {targetCategories.map((category) => {
          // Strictly filter items
          let items = category.items;

          // 1. Strict audience filtering: Men gets ONLY Men, Women gets ONLY Women, Child gets ONLY Child
          if (selectedAudience !== "All") {
            if (["Clothing", "Shoes", "Bags & Accessories"].includes(category.name)) {
              items = items.filter((item) => matchAudienceStrict(item, selectedAudience));
            }
          }

          // 2. Search query filtering
          if (searchQuery.trim()) {
            items = items.filter(matchesSearch);
          }

          // If no items match in this category, don't show an empty header when filtering
          if (items.length === 0 && (selectedAudience !== "All" || searchQuery.trim())) {
            return null;
          }

          return (
            <div className="product-type-section" key={category.name} id={category.name}>
              <div className="category-header-flex">
                <h2>
                  {category.name}
                  {selectedAudience !== "All" && ` — ${selectedAudience}'s`}
                </h2>
                <span className="category-item-count">
                  {items.length} {items.length === 1 ? "Item" : "Items"}
                </span>
              </div>

              {/* Sub-division Pills: Men, Women, Child */}
              {category.subCategories && category.subCategories.length > 1 && (
                <div className="subcategory-pills-bar">
                  <span className="subcat-label">Show Only:</span>
                  <button
                    type="button"
                    className={`subcat-pill-btn ${selectedAudience === "All" ? "active" : ""}`}
                    onClick={() => setSelectedAudience("All")}
                  >
                    🌟 All {category.name}
                  </button>
                  {["Men", "Women", "Child"].map((aud) => (
                    <button
                      key={aud}
                      type="button"
                      className={`subcat-pill-btn ${selectedAudience === aud ? "active" : ""}`}
                      onClick={() => handleAudienceClick(aud)}
                    >
                      {aud === "Men" && "👨 Men"}
                      {aud === "Women" && "👩 Women"}
                      {aud === "Child" && "🧒 Child"}
                    </button>
                  ))}
                </div>
              )}

              {/* Product Cards Grid: Full Clean Images */}
              <div className="product-image-grid">
                {items.map((item) => (
                  <article className="product-image-card" key={item.id}>
                    <div className="product-image-wrapper">
                      <img src={item.image} alt={item.name} loading="lazy" />
                      {item.subCategory && (
                        <span className="product-audience-badge">
                          {item.subCategory}
                        </span>
                      )}
                    </div>

                    <div className="product-card-content">
                      <span className="product-card-tag">{item.category}</span>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>

                      <div className="product-card-bottom">
                        <div>
                          <span className="price-label">Price</span>
                          <strong>{item.price.toLocaleString()} ETB</strong>
                        </div>

                        {onAdd && (
                          <button
                            type="button"
                            className="add-btn"
                            onClick={() => onAdd(item)}
                            aria-label={`Add ${item.name} to cart`}
                          >
                            + Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default Categories;
