// What the builder offers. Each seat count lists its roofs. photos lists the real photos there are of each van, by paint color, as img/build/make-seats-roof-number.webp.
// use: no photo of that van yet, so another one stands in, and say tells the visitor. Heights and headroom for Chevrolet, GMC and Ford come from the spec tables on explorervan.com.
window.BUILD = {
 "chevy": {
  "name": "Chevrolet & GMC",
  "car": "Express or Savana",
  "colors": [
   [
    "Onyx Black",
    "#0c0c0e"
   ],
   [
    "Summit White",
    "#f4f4f2"
   ],
   [
    "Silver Ice Metallic",
    "#b9bcc0"
   ],
   [
    "Dark Blue Metallic",
    "#17243f"
   ],
   [
    "Toreador Red Metallic",
    "#7d1420"
   ],
   [
    "Silver Birch Metallic",
    "#a49f97"
   ],
   [
    "Bronze Mist Metallic",
    "#5a5047"
   ]
  ],
  "has": "captain's chairs, a power rear sofa that folds into a bed, and rear climate control",
  "seats": {
   "7": {
    "low": {},
    "raised": {}
   },
   "9": {
    "low": {},
    "raised": {}
   }
  },
  "photos": {
   "7-low": [
    [
     "Onyx Black",
     "#0c0c0e"
    ],
    [
     "Summit White",
     "#f4f4f2"
    ],
    [
     "Silver Ice Metallic",
     "#b9bcc0"
    ],
    [
     "Dark Blue Metallic",
     "#17243f"
    ],
    [
     "Toreador Red Metallic",
     "#7d1420"
    ],
    [
     "Silver Birch Metallic",
     "#a49f97"
    ],
    [
     "Bronze Mist Metallic",
     "#5a5047"
    ]
   ],
   "7-raised": [
    [
     "Onyx Black",
     "#0c0c0e"
    ],
    [
     "Summit White",
     "#f4f4f2"
    ],
    [
     "Silver Ice Metallic",
     "#b9bcc0"
    ],
    [
     "Dark Blue Metallic",
     "#17243f"
    ],
    [
     "Toreador Red Metallic",
     "#7d1420"
    ],
    [
     "Silver Birch Metallic",
     "#a49f97"
    ],
    [
     "Bronze Mist Metallic",
     "#5a5047"
    ]
   ],
   "9-low": [
    [
     "Silver Ice Metallic",
     "#b9bcc0"
    ],
    [
     "Bronze Mist Metallic",
     "#5a5047"
    ]
   ],
   "9-raised": [
    [
     "Onyx Black",
     "#0c0c0e"
    ],
    [
     "Summit White",
     "#f4f4f2"
    ],
    [
     "Silver Ice Metallic",
     "#b9bcc0"
    ],
    [
     "Dark Blue Metallic",
     "#17243f"
    ],
    [
     "Toreador Red Metallic",
     "#7d1420"
    ],
    [
     "Silver Birch Metallic",
     "#a49f97"
    ],
    [
     "Bronze Mist Metallic",
     "#5a5047"
    ]
   ]
  },
  "roofs": {
   "low": [
    "Low top",
    "6 ft 10 in tall, to clear a 7 ft garage door. 4 ft 3 in of headroom."
   ],
   "raised": [
    "Raised roof",
    "7 ft 10 in tall. 5 ft 2 in of headroom."
   ]
  },
  "ups": [
   [
    "Power running boards",
    "A lower first step that folds out for you"
   ],
   [
    "Leather seats",
    "In every row"
   ],
   [
    "Heated front seats",
    "For driver and passenger"
   ],
   [
    "tv",
    ""
   ],
   [
    "20\" chrome wheels",
    "With wide tires"
   ],
   [
    "Ground effects",
    "Painted lower body trim"
   ]
  ]
 },
 "ford": {
  "name": "Ford Transit",
  "make": "Ford",
  "car": "Transit",
  "colors": [
   [
    "Oxford White",
    "#f3f4f3"
   ],
   [
    "Ingot Silver Metallic",
    "#b4b7ba"
   ],
   [
    "Carbonized Gray Metallic",
    "#4a4d50"
   ],
   [
    "Blue Metallic",
    "#1b3462"
   ],
   [
    "Agate Black Metallic",
    "#101114"
   ]
  ],
  "has": "captain's chairs, a three-way rear sofa, and front and rear air conditioning",
  "seats": {
   "7": {
    "low": {},
    "raised": {}
   },
   "9": {
    "low": {},
    "raised": {},
    "factory": {}
   },
   "11": {
    "factory": {
     "text": "Ford's tallest roof, about 9 ft tall. The only roof Ford offers on this van.",
     "use": "9-factory",
     "say": "Photo shows the 9 passenger van"
    }
   }
  },
  "photos": {
   "7-low": [
    [
     "Oxford White",
     "#f3f4f3"
    ],
    [
     "Agate Black Metallic",
     "#101114"
    ]
   ],
   "7-raised": [
    [
     "Oxford White",
     "#f3f4f3"
    ],
    [
     "Ingot Silver Metallic",
     "#b4b7ba"
    ],
    [
     "Carbonized Gray Metallic",
     "#4a4d50"
    ],
    [
     "Blue Metallic",
     "#1b3462"
    ],
    [
     "Agate Black Metallic",
     "#101114"
    ]
   ],
   "9-low": [
    [
     "Avalanche Gray",
     "#c9cfd1"
    ],
    [
     "Agate Black Metallic",
     "#101114"
    ]
   ],
   "9-raised": [
    [
     "Oxford White",
     "#f3f4f3"
    ],
    [
     "Ingot Silver Metallic",
     "#b4b7ba"
    ],
    [
     "Carbonized Gray Metallic",
     "#4a4d50"
    ],
    [
     "Agate Black Metallic",
     "#101114"
    ]
   ],
   "9-factory": [
    [
     "Oxford White",
     "#f3f4f3"
    ],
    [
     "Ingot Silver Metallic",
     "#b4b7ba"
    ],
    [
     "Carbonized Gray Metallic",
     "#4a4d50"
    ],
    [
     "Agate Black Metallic",
     "#101114"
    ]
   ]
  },
  "roofs": {
   "low": [
    "Low top",
    "6 ft 10 in tall, to clear a 7 ft garage door. 4 ft 3 in of headroom."
   ],
   "raised": [
    "Explorer raised roof",
    "7 ft 10 in tall, with side skylights. 5 ft 2 in of headroom."
   ],
   "factory": [
    "Factory raised roof",
    "Ford's own roof, 8 ft 3 in tall. 6 ft of headroom, and taller doors."
   ]
  },
  "ups": [
   [
    "Power running boards",
    "A lower first step that folds out for you"
   ],
   [
    "Leather seats",
    "In every row"
   ],
   [
    "Heated front seats",
    "For driver and passenger"
   ],
   [
    "tv",
    ""
   ],
   [
    "Power sliding sofa",
    "Slides and reclines at a touch"
   ],
   [
    "Premium paint package",
    "Painted trim, mirrors and handles"
   ]
  ]
 },
 "sprinter": {
  "name": "Mercedes-Benz Sprinter",
  "make": "Mercedes-Benz",
  "car": "Sprinter",
  "colors": [
   [
    "Arctic White",
    "#f5f6f6"
   ],
   [
    "Hightech Silver",
    "#c0c3c6"
   ],
   [
    "Selenite Grey Metallic",
    "#5d6063"
   ],
   [
    "Obsidian Black Metallic",
    "#121315"
   ]
  ],
  "more": "The Sprinter comes in 22 colors. Ask us for any other.",
  "has": "leather captain's chairs, a power sofa that folds into a bed, and an air compressor",
  "seats": {
   "7": {
    "low": {},
    "high": {}
   },
   "9": {
    "low": {
     "use": "7-low"
    },
    "high": {}
   },
   "11": {
    "high": {
     "use": "9-high",
     "say": "Photo shows the 9 passenger van"
    }
   }
  },
  "photos": {
   "7-low": [
    [
     "Hightech Silver",
     "#c0c3c6"
    ],
    [
     "Selenite Grey Metallic",
     "#5d6063"
    ],
    [
     "Obsidian Black Metallic",
     "#121315"
    ]
   ],
   "7-high": [
    [
     "Arctic White",
     "#f5f6f6"
    ],
    [
     "Hightech Silver",
     "#c0c3c6"
    ],
    [
     "silver with a grey fade",
     "#7d8488"
    ],
    [
     "Obsidian Black Metallic",
     "#121315"
    ]
   ],
   "9-high": [
    [
     "Hightech Silver",
     "#c0c3c6"
    ]
   ]
  },
  "roofs": {
   "low": [
    "Low roof",
    "About 8 ft tall. Easier to park."
   ],
   "high": [
    "High roof",
    "About 9 ft tall. Room to stand."
   ]
  },
  "ups": [
   [
    "Power running boards",
    "A lower first step that folds out for you"
   ],
   [
    "Power front seats",
    "Six-way, heated, with lumbar"
   ],
   [
    "Diamond-stitch seats",
    "Quilted leather"
   ],
   [
    "tv",
    ""
   ],
   [
    "Wood-look floor",
    "Instead of carpet"
   ],
   [
    "Premium paint package",
    "Painted trim, mirrors and handles"
   ]
  ]
 }
};
