// What the builder offers. Each seat count lists its roofs, with [picture length, overall length].
// Lengths, heights and headroom for Chevrolet, GMC and Ford come from the spec tables on explorervan.com, except the 11 passenger Transit, which is the 2026 Ford long extended high roof van; Sprinter sizes are Mercedes cargo van figures from iSeeCars.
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
    "low": [
     "135",
     "18 ft 8 in"
    ],
    "raised": [
     "135",
     "18 ft 8 in"
    ]
   },
   "9": {
    "low": [
     "155",
     "20 ft 4 in"
    ],
    "raised": [
     "155",
     "20 ft 4 in"
    ]
   }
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
    "low": [
     "130",
     "18 ft 4 in"
    ],
    "raised": [
     "130",
     "18 ft 4 in"
    ]
   },
   "9": {
    "low": [
     "148",
     "19 ft 10 in"
    ],
    "raised": [
     "148",
     "19 ft 10 in"
    ],
    "factory": [
     "148",
     "19 ft 8 in"
    ]
   },
   "11": {
    "factory": [
     "148x",
     "22 ft",
     "Ford's tallest roof, about 9 ft tall. The only roof Ford offers at this length."
    ]
   }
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
   ],
   [
    "Cavansite Blue Metallic",
    "#1c2c47"
   ],
   [
    "Jupiter Red",
    "#b5121b"
   ]
  ],
  "more": "The Sprinter comes in 22 colors. Ask us for any other.",
  "has": "leather captain's chairs, a power sofa that folds into a bed, and an air compressor",
  "seats": {
   "7": {
    "low": [
     "144",
     "19 ft 6 in"
    ],
    "high": [
     "144",
     "19 ft 6 in"
    ]
   },
   "9": {
    "low": [
     "144",
     "19 ft 6 in"
    ],
    "high": [
     "170",
     "22 ft 10 in"
    ]
   },
   "11": {
    "high": [
     "170x",
     "24 ft 2 in"
    ]
   }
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
