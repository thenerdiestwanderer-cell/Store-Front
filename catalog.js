// Snapshot of the public storefront. Prices are in US cents.
// Collection lists use local product IDs. The Shopify handle and variant link back to the live shop.
const collections = {
  "animal-adventures": {
    "title": "Animal Adventures",
    "description": "<p>Take a favorite creature along for the ride. Animal Adventures features animal luggage and bag ID tags, from llamas and an alpaca to a polar bear, blue whale, tree frog and raccoon.</p><h2>Clip-on animal companions for your bags</h2><p>Bird lovers can choose Hummingbird, Parrot Patrol, Albatross or Flamingo Joe. Clip your favorite onto a suitcase, backpack, carry-on or golf bag for an animal-inspired detail that helps you recognize your bag.</p><p>Use it as a bag tag, or write your contact information on the back to make it a luggage ID tag. A playful gift for animal lovers and travelers alike.</p>",
    "products": [
      "albatross",
      "bearly-frozen",
      "flamingo-joe",
      "trash-panda",
      "blue-whale",
      "tree-frog",
      "parrot-patrol",
      "hummingbird"
    ],
    "image": "images/animal-adventures.jpg"
  },
  "occupation-bag-charms": {
    "title": "Full Throttle",
    "description": "<p>By land, sea or sky, give your bag a little extra drive. Full Throttle features vehicle luggage and bag ID tags in Fire Truck, Police Car, Jet, Humvee and Boat designs.</p><h2>Plane, boat and vehicle bag tags</h2><p>Choose a jet ready for takeoff, a boat for a nautical touch, or a road-going favorite with Fire Truck, Police Car and Humvee. Clip your chosen ride onto a suitcase, backpack or golf bag.</p><p>Use it as a decorative bag tag, or write your contact information on the back to make it a luggage ID tag. A playful small gift for vehicle enthusiasts and travelers who like their accessories with a little drive.</p>",
    "products": [
      "fire-truck",
      "jet",
      "police-car",
      "humvee",
      "motor-boatin"
    ],
    "image": "images/occupation-bag-charms.jpg"
  },
  "lucky-casino": {
    "title": "Lucky & Casino",
    "description": "<p>Deal your travel gear a little personality. Lucky &amp; Casino brings together poker-inspired bag tags and lucky-themed luggage ID tags in Pocket Aces, Dead Man’s Hand, Jackpot, Fortune Kitty and Leprechaun designs.</p><h2>Poker bag tags and lucky travel companions</h2><p>Pick a card-inspired accessory for a casino getaway, or choose a favorite good-luck motif for everyday adventures. These clip-on tags attach to suitcases, backpacks, carry-ons and golf bags.</p><p>Use yours as a decorative bag tag, or write your contact information on the back to make it a luggage ID tag. A playful small gift for poker fans and travelers who enjoy a lucky theme.</p>",
    "products": [
      "pocket-aces",
      "fortune-kitty",
      "leprechaun",
      "jackpot",
      "dead-man-s-hand"
    ],
    "image": "images/lucky-casino.jpg"
  },
  "myths-legends": {
    "title": "Myths & Legends",
    "description": "<p>Believers welcome. Myths &amp; Legends brings together Bigfoot, Yeti and unicorn luggage and bag ID tags, featuring Squatch Watch, Yeti, Cute Unicorn and Sassy Unicorn.</p><h2>Cryptid and unicorn bag tags</h2><p>Choose a mysterious travel companion or a little unicorn attitude for your suitcase, carry-on, backpack or golf bag. Each design clips on to add a distinctive detail to your everyday carry.</p><p>Write your contact information on the back to use it as a luggage ID tag, or wear it as a decorative bag tag. Find a small gift for a Bigfoot believer, cryptid enthusiast or unicorn fan.</p>",
    "products": [
      "cute-unicorn",
      "sassy-unicorn",
      "zero-chill"
    ],
    "image": "images/myths-legends.jpg"
  },
  "nautical-ocean": {
    "title": "Nautical & Ocean",
    "description": "<p>Bring the water with you, wherever you wander. Nautical &amp; Ocean features nautical bag tags and ocean-themed luggage ID tags, including Boat, Crab Trap, Deep Dive and Large Mouth Bass.</p><h2>Sea life and nautical bag tags</h2><p>Choose an ocean companion with Octopus, Great White Shark, Shark Boy, Blue Whale or Salty Turtle. The collection pairs boating, fishing and diving-inspired designs with sea-life favorites.</p><p>Clip one onto your luggage, backpack or golf bag, and add contact information to the writable back if you want an ID tag as well as a bag tag. A small gift for boaters, divers, anglers and ocean lovers.</p>",
    "products": [
      "octopus",
      "great-white-shark",
      "deep-dive",
      "salty-turtle",
      "shark-boy",
      "crab-trap",
      "large-mouth-bass",
      "blue-whale",
      "motor-boatin"
    ],
    "image": "images/nautical-ocean.jpg"
  },
  "out-of-this-world": {
    "title": "Out of This World",
    "description": "<p>Give your travel gear a cosmic companion. Out of This World features space luggage and bag ID tags in Astronaut Walker, Alien Caddy, UFO and Saturn Out designs.</p><h2>Astronaut, alien and planet bag tags</h2><p>Bring a love of space to your suitcase, carry-on, backpack or golf bag. Each design clips on for a playful detail, whether your next stop is the airport, the course or your everyday commute.</p><p>Write your contact information on the back to use yours as a luggage ID tag, or clip it on just for the look. A small gift for space fans and travelers with their heads in the stars.</p>",
    "products": [
      "saturn-out",
      "ufo",
      "astronaut-walker",
      "alien-caddy"
    ],
    "image": "images/out-of-this-world.jpg"
  },
  "snack-attack": {
    "title": "Snack Attack",
    "description": "<p>Serve up a little travel personality with Snack Attack, our food and drink luggage and bag ID tags. Choose tacos, donuts, chocolate, ice cream and fruit, or bring vacation spirit with a cocktail-inspired design.</p><h2>Food bag tags for snack-loving travelers</h2><p>From Taco Tuesday and Ballpark Combo to Coconut Cocktail and Piña Colada, these clip-on accessories bring your favorite flavors to suitcases, backpacks and golf bags.</p><p>Wear one as a playful bag tag, or add your contact information to the writable back for a practical luggage ID tag. Pick a small gift for a foodie or a treat for your own travel gear.</p>",
    "products": [
      "coconut-cocktail",
      "ballpark-combo",
      "taco-tuesday",
      "just-peachy",
      "old-fashioned",
      "pina-colada",
      "tequila"
    ],
    "image": "images/snack-attack.jpg"
  },
  "golffing": {
    "title": "Tee Time",
    "description": "<p>Give your golf bag a personality of its own. Tee Time brings together clip-on golf bag tags and golf bag ID tags, with Breakfast Ball and Alien Caddy alongside animal, ocean and space-inspired designs.</p><h2>Golf bag tags with personality</h2><p>Choose a playful golfing design or a favorite travel companion, from Polar Bear and Raccoon to Astronaut Walker and UFO. Each clips onto golf bags, backpacks and luggage, with a writable back for your contact information.</p><p>Pick a small gift for a golfer or add a recognizable detail to your own bag for days on the course and golf trips away.</p>",
    "products": [
      "toucan-companion",
      "deep-dive",
      "breakfast-ball",
      "fortune-kitty",
      "elephant",
      "ufo",
      "crab-trap",
      "trash-panda",
      "bearly-frozen",
      "astronaut-walker",
      "alien-caddy"
    ],
    "image": "images/golffing.jpg"
  },
  "beach-tropical": {
    "title": "Tropical Vacation",
    "description": "<p>Pack a little island time with Tropical Vacation, our beach and tropical luggage and bag ID tags. Explore flamingos, a beach chair, beach ball, tiki totem, hula girl and island drink designs.</p><h2>Beach bag tags for sunny getaways</h2><p>Choose Coconut Cocktail or Piña Colada for poolside personality, or bring along Salty Turtle, Toucan Companion or Parrot Patrol. Shaka and Fairway Palms add even more vacation spirit to the mix.</p><p>Clip your favorite onto a suitcase, backpack or golf bag. Use it as a decorative bag tag or write your contact information on the back as a luggage ID tag for your next beach trip, cruise or island escape.</p>",
    "products": [
      "flamingo-floatie",
      "coconut-cocktail",
      "beach-ball",
      "beach-chair",
      "toucan-companion",
      "shaka",
      "pina-colada",
      "fairway-palms",
      "salty-turtle",
      "hula-girl",
      "tiki-totem",
      "flamingo-joe",
      "parrot-patrol"
    ],
    "image": "images/beach-tropical.jpg"
  },
  "frontpage": {
    "title": "Home page",
    "description": "<p>Add personality to your travels with clip-on luggage and bag ID tags. Explore the Boat design for a nautical touch on your suitcase, backpack or golf bag.</p><h2>A little personality, a practical ID tag</h2><p>Clip it on as a decorative bag tag, or write your contact information on the back to use it as a bag ID tag.</p>",
    "products": [
      "motor-boatin"
    ]
  },
  "luggage": {
    "title": "Luggage",
    "description": "",
    "products": []
  }
};

// Two shared sets of bullet points, selected by each product's features index.
const features = [
  [
    "Durable, sturdy clip-on bag tag from Logie Joe’s",
    "Includes a clip for luggage, backpacks, golf bags and everyday carry",
    "Write your contact information on the back to use it as a luggage ID tag",
    "Clip it on as a bag tag for the course, airport or everyday adventures"
  ],
  [
    "Clips onto backpacks, suitcases, carry-ons and golf bags",
    "Write your contact info on the back, or clip it on just for the looks",
    "Spot your bag at baggage claim in half a second"
  ]
];

const products = [
  {
    "id": "orangutan",
    "title": "Orangutan Bag Tag",
    "handle": "orangutan-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 51015288946880,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 1,
    "created": "2026-11-26T08:29:18-05:00",
    "description": [
      "The Orangutan Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Bring a little jungle energy along for the ride."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/orangutan-front.jpg",
        "alt": "Orangutan luggage tag showing a cartoon orangutan in a pink golf shirt with a cigar and golf ball"
      },
      {
        "file": "images/tags/orangutan-back.jpg",
        "alt": "Back of the Orangutan Bag Tag"
      }
    ]
  },
  {
    "id": "cherry-bomb",
    "title": "Cherry Bomb Bag Tag",
    "handle": "cherry-bomb-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 51015288914112,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 2,
    "created": "2026-11-26T08:29:18-05:00",
    "description": [
      "The Cherry Bomb Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Give your everyday carry a burst of personality."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/cherry-bomb-front.jpg",
        "alt": "Cherry Bomb luggage tag shaped like two red cherries with a green leaf"
      },
      {
        "file": "images/tags/cherry-bomb-back.jpg",
        "alt": "Back of the Cherry Bomb Bag Tag"
      }
    ]
  },
  {
    "id": "water-ball",
    "title": "Water Ball Bag Tag",
    "handle": "water-ball-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 51015288881344,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 3,
    "created": "2026-11-26T08:29:17-05:00",
    "description": [
      "The Water Ball Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Make a splash on your next trip, without getting your bag wet."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/water-ball-front.jpg",
        "alt": "Water Ball luggage tag showing a white golf ball splashing into blue water"
      },
      {
        "file": "images/tags/water-ball-back.jpg",
        "alt": "Back of the Water Ball Bag Tag"
      }
    ]
  },
  {
    "id": "hello-my-name-is",
    "title": "Hello My Name Is Bag Tag",
    "handle": "hello-my-name-is-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 51015288848576,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 4,
    "created": "2026-11-26T08:29:17-05:00",
    "description": [
      "The Hello My Name Is Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Introductions made easy, even at baggage claim."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/hello-my-name-is-front.jpg",
        "alt": "Hello My Name Is luggage tag designed like a red and white name badge"
      },
      {
        "file": "images/tags/hello-my-name-is-back.jpg",
        "alt": "Back of the Hello My Name Is Bag Tag"
      }
    ]
  },
  {
    "id": "sand-castle",
    "title": "Sand Castle Bag Tag",
    "handle": "sand-castle-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 51015288783040,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 5,
    "created": "2026-11-26T08:29:17-05:00",
    "description": [
      "The Sand Castle Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Build a little beach-day feeling into every getaway."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/sand-castle-front.jpg",
        "alt": "Sand Castle luggage tag showing a yellow sand castle with a red flag, bucket and shovel"
      },
      {
        "file": "images/tags/sand-castle-back.jpg",
        "alt": "Back of the Sand Castle Bag Tag"
      }
    ]
  },
  {
    "id": "eight-ball-eddie",
    "title": "Eight Ball Eddie Bag Tag",
    "handle": "eight-ball-eddie-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 51015288815808,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 6,
    "created": "2026-11-26T08:29:17-05:00",
    "description": [
      "The Eight Ball Eddie Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Rack up some personality wherever your travels take you."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/eight-ball-eddie-front.jpg",
        "alt": "Eight Ball Eddie luggage tag showing a cartoon black eight ball in sunglasses holding a pool cue"
      },
      {
        "file": "images/tags/eight-ball-eddie-back.jpg",
        "alt": "Back of the Eight Ball Eddie Bag Tag"
      }
    ]
  },
  {
    "id": "shark-bite",
    "title": "Shark Bite Bag Tag",
    "handle": "shark-bite-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory-surf-board",
    "variant": 51015288684736,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 7,
    "created": "2026-11-26T08:29:17-05:00",
    "description": [
      "The Shark Bite Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Catch a wave of personality with this surfboard-inspired travel companion."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/shark-bite-front.jpg",
        "alt": "Shark Bite luggage tag shaped like a teal surfboard with fins and a jagged bite taken out"
      },
      {
        "file": "images/tags/shark-bite-back.jpg",
        "alt": "Back of the Shark Bite Bag Tag"
      }
    ]
  },
  {
    "id": "giddy-up-cart-girl",
    "title": "Giddy Up Cart Girl Bag Tag",
    "handle": "giddy-up-cart-girl-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 51015288750272,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 8,
    "created": "2026-11-26T08:29:17-05:00",
    "description": [
      "The Giddy Up Cart Girl Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Giddy up and take your golf-bag personality on the road."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/giddy-up-cart-girl-front.jpg",
        "alt": "Giddy Up Cart Girl luggage tag showing a cartoon cowgirl in a white hat, pink top and pink boots"
      },
      {
        "file": "images/tags/giddy-up-cart-girl-back.jpg",
        "alt": "Back of the Giddy Up Cart Girl Bag Tag"
      }
    ]
  },
  {
    "id": "fire-truck",
    "title": "Fire Truck Bag Tag",
    "handle": "fire-truck-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 51015288717504,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 9,
    "created": "2026-11-26T08:29:17-05:00",
    "description": [
      "The Fire Truck Luggage & Bag ID Tag adds personality to suitcases, backpacks and golf bags, with a writable back for your contact information.",
      "Bring a little first-responder spirit to your everyday carry."
    ],
    "features": 0,
    "images": [
      {
        "file": "images/tags/fire-truck-front.jpg",
        "alt": "Fire Truck luggage tag shaped like a red and white fire engine, with a black strap"
      },
      {
        "file": "images/tags/fire-truck-back.jpg",
        "alt": "Back of the Fire Truck Bag Tag"
      }
    ]
  },
  {
    "id": "fossil",
    "title": "Fossil Bag Tag",
    "handle": "fossil-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993866178752,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 10,
    "created": "2026-11-25T08:48:23-05:00",
    "description": [
      "Add personality to your travel gear with the Fossil Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Old school, really old school. This fossil tag digs up some prehistoric cool for every bag you carry."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/fossil-front.jpg",
        "alt": "Fossil Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/fossil-back.jpg",
        "alt": "Back of the Fossil Bag Tag"
      }
    ]
  },
  {
    "id": "jet",
    "title": "Jet Bag Tag",
    "handle": "jet-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993865949376,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 11,
    "created": "2026-11-25T08:48:20-05:00",
    "description": [
      "Add personality to your travel gear with the Jet Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Wheels up. This jet tag is for frequent flyers who live for the takeoff and want their bag to keep up."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/jet-front.jpg",
        "alt": "Jet Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/jet-back.jpg",
        "alt": "Back of the Jet Bag Tag"
      }
    ]
  },
  {
    "id": "flamingo-floatie",
    "title": "Flamingo Floatie Bag Tag",
    "handle": "flamingo-floatie-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993865588928,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 12,
    "created": "2026-11-25T08:48:17-05:00",
    "description": [
      "Add personality to your travel gear with the Flamingo Floatie Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Float on. This flamingo floatie is for pool-party pros who pack their swimsuit before anything else."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/flamingo-floatie-front.jpg",
        "alt": "Flamingo Floatie Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/flamingo-floatie-back.jpg",
        "alt": "Back of the Flamingo Floatie Bag Tag"
      }
    ]
  },
  {
    "id": "coconut-cocktail",
    "title": "Coconut Cocktail Bag Tag",
    "handle": "coconut-cocktail-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993865228480,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 13,
    "created": "2026-11-25T08:48:14-05:00",
    "description": [
      "Add personality to your travel gear with the Coconut Cocktail Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Sip, sip, hooray. This coconut cocktail brings island happy hour to every bag you carry."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/coconut-cocktail-front.jpg",
        "alt": "Coconut Cocktail Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/coconut-cocktail-back.jpg",
        "alt": "Back of the Coconut Cocktail Bag Tag"
      }
    ]
  },
  {
    "id": "police-car",
    "title": "Police Car Bag Tag",
    "handle": "police-car-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993865064640,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 14,
    "created": "2026-11-25T08:48:13-05:00",
    "description": [
      "Add personality to your travel gear with the Police Car Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Lights on, sirens ready. This police car keeps your bag on patrol and easy to spot at baggage claim."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/police-car-front.jpg",
        "alt": "Police Car Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/police-car-back.jpg",
        "alt": "Back of the Police Car Bag Tag"
      }
    ]
  },
  {
    "id": "beach-ball",
    "title": "Beach Ball Bag Tag",
    "handle": "beach-ball-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993864474816,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 15,
    "created": "2026-11-25T08:48:12-05:00",
    "description": [
      "Add personality to your travel gear with the Beach Ball Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Bounce into vacation mode. This beach ball brings summer fun to every bag, no pump required."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/beach-ball-front.jpg",
        "alt": "Beach Ball Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/beach-ball-back.jpg",
        "alt": "Back of the Beach Ball Bag Tag"
      }
    ]
  },
  {
    "id": "ballpark-combo",
    "title": "Ballpark Combo Bag Tag",
    "handle": "ballpark-combo-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993864245440,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 16,
    "created": "2026-11-25T08:48:10-05:00",
    "description": [
      "Add personality to your travel gear with the Ballpark Combo Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Hot dog, soda, seventh-inning stretch. This ballpark combo is for fans who travel for the game and stay for the snacks."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/ballpark-combo-front.jpg",
        "alt": "Ballpark Combo Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/ballpark-combo-back.jpg",
        "alt": "Back of the Ballpark Combo Bag Tag"
      }
    ]
  },
  {
    "id": "octopus",
    "title": "Octopus Bag Tag",
    "handle": "octopus-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993864114368,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 17,
    "created": "2026-11-25T08:48:09-05:00",
    "description": [
      "Add personality to your travel gear with the Octopus Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Eight arms, zero lost bags. This octopus hugs your luggage tight and keeps it standing out on every trip."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/octopus-front.jpg",
        "alt": "Octopus Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/octopus-back.jpg",
        "alt": "Back of the Octopus Bag Tag"
      }
    ]
  },
  {
    "id": "taco-tuesday",
    "title": "Taco Tuesday Bag Tag",
    "handle": "taco-tuesday-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993863622848,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 18,
    "created": "2026-11-25T08:48:06-05:00",
    "description": [
      "Add personality to your travel gear with the Taco Tuesday Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Every day is Taco Tuesday when this tag is on your bag. Crunchy, cheesy and ready for a road trip."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/taco-tuesday-front.jpg",
        "alt": "Taco Tuesday Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/taco-tuesday-back.jpg",
        "alt": "Back of the Taco Tuesday Bag Tag"
      }
    ]
  },
  {
    "id": "beach-chair",
    "title": "Beach Chair Bag Tag",
    "handle": "beach-chair-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993863426240,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 19,
    "created": "2026-11-25T08:48:05-05:00",
    "description": [
      "Add personality to your travel gear with the Beach Chair Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Kick back, toes in the sand. This beach chair is for travelers whose only plan is a good seat and a better view."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/beach-chair-front.jpg",
        "alt": "Beach Chair Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/beach-chair-back.jpg",
        "alt": "Back of the Beach Chair Bag Tag"
      }
    ]
  },
  {
    "id": "great-white-shark",
    "title": "Great White Shark Bag Tag",
    "handle": "great-white-shark-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993863262400,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 20,
    "created": "2026-11-25T08:48:05-05:00",
    "description": [
      "Add personality to your travel gear with the Great White Shark Luggage Tag, a clip-on bag tag with a writable back for your contact details.",
      "Duh-dun. Duh-dun. This great white rules the deep end of baggage claim and makes sure your bag never gets lost at sea."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/great-white-shark-front.jpg",
        "alt": "Great White Shark Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/great-white-shark-back.jpg",
        "alt": "Back of the Great White Shark Bag Tag"
      }
    ]
  },
  {
    "id": "just-peachy",
    "title": "Just Peachy Bag Tag",
    "handle": "just-peachy-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993677762752,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 21,
    "created": "2026-11-25T08:43:18-05:00",
    "description": [
      "The Just Peachy Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Everything's just peachy. This sweet peach keeps your bag looking fresh and your travel mood even sweeter."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/just-peachy-front.jpg",
        "alt": "Just Peachy Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/just-peachy-back.jpg",
        "alt": "Back of the Just Peachy Bag Tag"
      }
    ]
  },
  {
    "id": "toucan-companion",
    "title": "Toucan Companion Bag Tag",
    "handle": "toucan-companion-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993676812480,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 22,
    "created": "2026-11-25T08:43:14-05:00",
    "description": [
      "The Toucan Companion Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Two can travel better than one. This toucan is the colorful companion your bag has been missing."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/toucan-companion-front.jpg",
        "alt": "Toucan Companion Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/toucan-companion-back.jpg",
        "alt": "Back of the Toucan Companion Bag Tag"
      }
    ]
  },
  {
    "id": "rooster",
    "title": "Rooster Bag Tag",
    "handle": "rooster-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993675468992,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 23,
    "created": "2026-11-25T08:43:10-05:00",
    "description": [
      "The Rooster Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Rise and shine, it's travel time. This rooster wakes up every bag with barnyard attitude and a whole lot of strut."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/rooster-front.jpg",
        "alt": "Rooster Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/rooster-back.jpg",
        "alt": "Back of the Rooster Bag Tag"
      }
    ]
  },
  {
    "id": "deep-dive",
    "title": "Deep Dive Bag Tag",
    "handle": "deep-dive-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993674780864,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 24,
    "created": "2026-11-25T08:43:06-05:00",
    "description": [
      "The Deep Dive Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Take the plunge. This deep dive tag is for scuba fans and ocean lovers who'd rather be 60 feet under than stuck in line."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/deep-dive-front.jpg",
        "alt": "Deep Dive Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/deep-dive-back.jpg",
        "alt": "Back of the Deep Dive Bag Tag"
      }
    ]
  },
  {
    "id": "rt-66",
    "title": "RT 66 Bag Tag",
    "handle": "rt-66-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993674125504,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 25,
    "created": "2026-11-25T08:43:01-05:00",
    "description": [
      "The RT 66 Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Get your kicks. This Route 66 tag brings classic road trip spirit to every bag, wherever the highway takes you."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/rt-66-front.jpg",
        "alt": "RT 66 Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/rt-66-back.jpg",
        "alt": "Back of the RT 66 Bag Tag"
      }
    ]
  },
  {
    "id": "sand-bag",
    "title": "Sand Bag Bag Tag",
    "handle": "sand-bag-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993673470144,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 26,
    "created": "2026-11-25T08:42:57-05:00",
    "description": [
      "The Sand Bag Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Stuck in the bunker again? Own it. This sand bag tag is for golfers who spend a little too much time at the beach, on the course."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/sand-bag-front.jpg",
        "alt": "Sand Bag Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/sand-bag-back.jpg",
        "alt": "Back of the Sand Bag Bag Tag"
      }
    ]
  },
  {
    "id": "shaka",
    "title": "Shaka Bag Tag",
    "handle": "shaka-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993673273536,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 27,
    "created": "2026-11-25T08:42:54-05:00",
    "description": [
      "The Shaka Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Hang loose. This shaka sends good vibes from the beach to baggage claim and keeps your travel mood totally chill."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/shaka-front.jpg",
        "alt": "Shaka Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/shaka-back.jpg",
        "alt": "Back of the Shaka Bag Tag"
      }
    ]
  },
  {
    "id": "the-longhorn",
    "title": "The Longhorn Bag Tag",
    "handle": "the-longhorn-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993672945856,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 28,
    "created": "2026-11-25T08:42:48-05:00",
    "description": [
      "The Longhorn Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Big horns, bigger attitude. This Longhorn brings Texas-sized swagger to every bag you carry."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/the-longhorn-front.jpg",
        "alt": "The Longhorn Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/the-longhorn-back.jpg",
        "alt": "Back of the The Longhorn Bag Tag"
      }
    ]
  },
  {
    "id": "saturn-out",
    "title": "Saturn Out Bag Tag",
    "handle": "saturn-out-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993672519872,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 29,
    "created": "2026-11-25T08:42:44-05:00",
    "description": [
      "The Saturn Out Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Out of this world and ringed in style. This Saturn tag gives your bag some cosmic cool on every orbit around the airport."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/saturn-out-front.jpg",
        "alt": "Saturn Out Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/saturn-out-back.jpg",
        "alt": "Back of the Saturn Out Bag Tag"
      }
    ]
  },
  {
    "id": "pocket-aces",
    "title": "Pocket Aces Bag Tag",
    "handle": "pocket-aces-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993496686784,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 30,
    "created": "2026-11-25T08:36:51-05:00",
    "description": [
      "The Pocket Aces Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Pocket aces, every time. This tag is for card sharks and high rollers who like their luggage holding the winning hand."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/pocket-aces-front.jpg",
        "alt": "Pocket Aces Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/pocket-aces-back.jpg",
        "alt": "Back of the Pocket Aces Bag Tag"
      }
    ]
  },
  {
    "id": "cute-unicorn",
    "title": "Cute Unicorn Bag Tag",
    "handle": "cute-unicorn-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993494982848,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 31,
    "created": "2026-11-25T08:36:49-05:00",
    "description": [
      "The Cute Unicorn Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Pure sparkle, zero sass. This sweet unicorn brings a little rainbow magic to every bag and makes yours impossible to miss."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/cute-unicorn-front.jpg",
        "alt": "Cute Unicorn Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/cute-unicorn-back.jpg",
        "alt": "Back of the Cute Unicorn Bag Tag"
      }
    ]
  },
  {
    "id": "freedom-flight",
    "title": "Freedom Flight Eagle Bag Tag",
    "handle": "freedom-flight-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory-eagle",
    "variant": 50993069129920,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 32,
    "created": "2026-11-25T08:26:58-05:00",
    "description": [
      "The Freedom Flight Eagle Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Soar high and fly free. This bald eagle brings red, white and blue spirit to every bag, wherever your travels take you."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/freedom-flight-front.jpg",
        "alt": "Freedom Flight Eagle Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/freedom-flight-back.jpg",
        "alt": "Back of the Freedom Flight Eagle Bag Tag"
      }
    ]
  },
  {
    "id": "fairway-pin-up",
    "title": "Fairway Pin-Up Bag Tag",
    "handle": "fairway-pin-up-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993068671168,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 33,
    "created": "2026-11-25T08:26:57-05:00",
    "description": [
      "The Fairway Pin-Up Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Retro glam meets the golf course. This pin-up girl brings vintage swagger to your bag, from the first tee to the baggage carousel."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/fairway-pin-up-front.jpg",
        "alt": "Fairway Pin-Up Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/fairway-pin-up-back.jpg",
        "alt": "Back of the Fairway Pin-Up Bag Tag"
      }
    ]
  },
  {
    "id": "breakfast-ball",
    "title": "Breakfast Ball Bag Tag",
    "handle": "breakfast-ball-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993067196608,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 34,
    "created": "2026-11-25T08:26:53-05:00",
    "description": [
      "The Breakfast Ball Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Shanked the first one? Take a breakfast ball. This tag is for golfers who believe every round deserves a do-over and a strong cup of coffee."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/breakfast-ball-front.jpg",
        "alt": "Breakfast Ball Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/breakfast-ball-back.jpg",
        "alt": "Back of the Breakfast Ball Bag Tag"
      }
    ]
  },
  {
    "id": "old-fashioned",
    "title": "Old-Fashioned Bag Tag",
    "handle": "old-fashioned-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993066737856,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 35,
    "created": "2026-11-25T08:26:51-05:00",
    "description": [
      "The Old-Fashioned Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Classic, smooth and always in style. This Old-Fashioned is for travelers who appreciate the good stuff, from the cocktail lounge to the 19th hole."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/old-fashioned-front.jpg",
        "alt": "Old-Fashioned Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/old-fashioned-back.jpg",
        "alt": "Back of the Old-Fashioned Bag Tag"
      }
    ]
  },
  {
    "id": "pina-colada",
    "title": "Piña Colada Bag Tag",
    "handle": "pina-colada-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993066672320,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 36,
    "created": "2026-11-25T08:26:50-05:00",
    "description": [
      "The Piña Colada Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "If you like piña coladas, you'll love this tag. It's a vacation in a glass, minus the brain freeze, clipped right onto your bag."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/pina-colada-front.jpg",
        "alt": "Piña Colada Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/pina-colada-back.jpg",
        "alt": "Back of the Piña Colada Bag Tag"
      }
    ]
  },
  {
    "id": "fairway-palms",
    "title": "Fairway Palms Bag Tag",
    "handle": "fairway-palms-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993066246336,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 37,
    "created": "2026-11-25T08:26:47-05:00",
    "description": [
      "The Fairway Palms Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Tee times and palm trees. This tag is for golfers who play their best rounds somewhere warm, and want their bag to say so."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/fairway-palms-front.jpg",
        "alt": "Fairway Palms Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/fairway-palms-back.jpg",
        "alt": "Back of the Fairway Palms Bag Tag"
      }
    ]
  },
  {
    "id": "humvee",
    "title": "Humvee Bag Tag",
    "handle": "humvee-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993064542400,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 38,
    "created": "2026-11-25T08:26:46-05:00",
    "description": [
      "The Humvee Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Built tough and ready for any terrain. This Humvee rolls with off-road attitude, whether you're heading to the backcountry or just the next terminal."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/humvee-front.jpg",
        "alt": "Humvee Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/humvee-back.jpg",
        "alt": "Back of the Humvee Bag Tag"
      }
    ]
  },
  {
    "id": "fortune-kitty",
    "title": "Fortune Kitty Bag Tag",
    "handle": "fortune-kitty-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993063231680,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 39,
    "created": "2026-11-25T08:26:44-05:00",
    "description": [
      "The Fortune Kitty Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "One wave for luck, two for lost-bag prevention. This fortune kitty brings good fortune to every trip you take."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/fortune-kitty-front.jpg",
        "alt": "Fortune Kitty Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/fortune-kitty-back.jpg",
        "alt": "Back of the Fortune Kitty Bag Tag"
      }
    ]
  },
  {
    "id": "salty-turtle",
    "title": "Salty Turtle Bag Tag",
    "handle": "salty-turtle-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993062412480,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 40,
    "created": "2026-11-25T08:26:43-05:00",
    "description": [
      "The Salty Turtle Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Slow travel, salty attitude. This sea turtle cruises through every trip with beach-bum calm and a little sass to spare."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/salty-turtle-front.jpg",
        "alt": "Salty Turtle Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/salty-turtle-back.jpg",
        "alt": "Back of the Salty Turtle Bag Tag"
      }
    ]
  },
  {
    "id": "shark-boy",
    "title": "Shark Boy Bag Tag",
    "handle": "shark-boy-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993060970688,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 41,
    "created": "2026-11-25T08:26:40-05:00",
    "description": [
      "The Shark Boy Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Fin-tastic and a little bit fierce. Shark Boy circles your bag and keeps it standing out in the deep end of baggage claim."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/shark-boy-front.jpg",
        "alt": "Shark Boy Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/shark-boy-back.jpg",
        "alt": "Back of the Shark Boy Bag Tag"
      }
    ]
  },
  {
    "id": "elephant",
    "title": "Elephant Bag Tag",
    "handle": "elephant-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993060446400,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 42,
    "created": "2026-11-25T08:26:37-05:00",
    "description": [
      "The Elephant Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Big, bold and never forgets. This elephant makes sure your bag gets remembered, and found, every single trip."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/elephant-front.jpg",
        "alt": "Elephant Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/elephant-back.jpg",
        "alt": "Back of the Elephant Bag Tag"
      }
    ]
  },
  {
    "id": "banana-hammock",
    "title": "Banana Hammock Bag Tag",
    "handle": "banana-hammock-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993060413632,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 43,
    "created": "2026-11-25T08:26:35-05:00",
    "description": [
      "The Banana Hammock Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Cheeky, sunny and impossible to miss. This banana hammock tag is for travelers who pack a sense of humor in every bag."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/banana-hammock-front.jpg",
        "alt": "Banana Hammock Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/banana-hammock-back.jpg",
        "alt": "Back of the Banana Hammock Bag Tag"
      }
    ]
  },
  {
    "id": "ufo",
    "title": "UFO Bag Tag",
    "handle": "ufo-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993059528896,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 44,
    "created": "2026-11-25T08:26:31-05:00",
    "description": [
      "The UFO Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Unidentified? Not your bag. This flying saucer beams your luggage out of the sea of black suitcases and into its own galaxy."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/ufo-front.jpg",
        "alt": "UFO Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/ufo-back.jpg",
        "alt": "Back of the UFO Bag Tag"
      }
    ]
  },
  {
    "id": "crab-trap",
    "title": "Crab Trap Bag Tag",
    "handle": "crab-trap-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50993056383168,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 45,
    "created": "2026-11-25T08:26:27-05:00",
    "description": [
      "The Crab Trap Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Snap to it. This crab trap tag is for the dockside crew who'd rather be pulling pots than waiting at baggage claim."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/crab-trap-front.jpg",
        "alt": "Crab Trap Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/crab-trap-back.jpg",
        "alt": "Back of the Crab Trap Bag Tag"
      }
    ]
  },
  {
    "id": "large-mouth-bass",
    "title": "Large Mouth Bass Bag Tag",
    "handle": "large-mouth-bass-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50992892707008,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 46,
    "created": "2026-11-25T08:21:24-05:00",
    "description": [
      "The Large Mouth Bass Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "The one that didn't get away. This largemouth bass is a trophy catch for anglers who want their gear to brag a little at the dock, the airport and everywhere in between."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/large-mouth-bass-front.jpg",
        "alt": "Large Mouth Bass Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/large-mouth-bass-back.jpg",
        "alt": "Back of the Large Mouth Bass Bag Tag"
      }
    ]
  },
  {
    "id": "tequila",
    "title": "Tequila Bag Tag",
    "handle": "tequila-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50992889069760,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 47,
    "created": "2026-11-25T08:21:20-05:00",
    "description": [
      "The Tequila Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "One tequila, two tequila, three tequila... bag. This tag is for travelers who pack the lime and leave the worries behind."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/tequila-front.jpg",
        "alt": "Tequila Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/tequila-back.jpg",
        "alt": "Back of the Tequila Bag Tag"
      }
    ]
  },
  {
    "id": "hula-girl",
    "title": "Hula Girl Bag Tag",
    "handle": "hula-girl-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50992881139904,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 48,
    "created": "2026-11-25T08:21:08-05:00",
    "description": [
      "The Hula Girl Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Swaying hips, sunny skies, zero stress. This hula girl turns any bag into a ticket to the islands, even if you're just headed to the office."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/hula-girl-front.jpg",
        "alt": "Hula Girl Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/hula-girl-back.jpg",
        "alt": "Back of the Hula Girl Bag Tag"
      }
    ]
  },
  {
    "id": "leprechaun",
    "title": "Leprechaun Bag Tag",
    "handle": "leprechaun-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50992880451776,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 49,
    "created": "2026-11-25T08:21:07-05:00",
    "description": [
      "The Leprechaun Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Feeling lucky? Your bag will be. This little leprechaun brings pot-of-gold energy to every trip, and he's way easier to find than a four-leaf clover."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/leprechaun-front.jpg",
        "alt": "Leprechaun Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/leprechaun-back.jpg",
        "alt": "Back of the Leprechaun Bag Tag"
      }
    ]
  },
  {
    "id": "tiki-totem",
    "title": "Tiki Totem Bag Tag",
    "handle": "tiki-totem-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50992878059712,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 50,
    "created": "2026-11-25T08:21:03-05:00",
    "description": [
      "The Tiki Totem Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Carved for good vibes and island time. This tiki totem stands guard over your bag and keeps the luau spirit going from gate to gate."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/tiki-totem-front.jpg",
        "alt": "Tiki Totem Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/tiki-totem-back.jpg",
        "alt": "Back of the Tiki Totem Bag Tag"
      }
    ]
  },
  {
    "id": "pinata",
    "title": "Piñata Bag Tag",
    "handle": "pinata-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50992876486848,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 51,
    "created": "2026-11-25T08:20:59-05:00",
    "description": [
      "The Piñata Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Whack it? Never. Show it off? Always. This piñata packs all the fiesta with none of the candy cleanup, so your bag shows up ready to celebrate."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/pinata-front.jpg",
        "alt": "Piñata Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/pinata-back.jpg",
        "alt": "Back of the Piñata Bag Tag"
      }
    ]
  },
  {
    "id": "blue-sugar-skull",
    "title": "Blue Sugar Skull Bag Tag",
    "handle": "blue-sugar-skull-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50992875765952,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 52,
    "created": "2026-11-25T08:20:58-05:00",
    "description": [
      "The Blue Sugar Skull Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Bright, bold and dressed for the party that never ends. This sugar skull brings Día de los Muertos color to every bag you own. Clip it on and let your luggage live a little."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/blue-sugar-skull-front.jpg",
        "alt": "Blue Sugar Skull Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/blue-sugar-skull-back.jpg",
        "alt": "Back of the Blue Sugar Skull Bag Tag"
      }
    ]
  },
  {
    "id": "flamingo-joe",
    "title": "Flamingo Joe Bag Tag",
    "handle": "flamingo-joe-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978837070016,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 56,
    "created": "2026-11-24T16:15:19-05:00",
    "description": [
      "The Flamingo Joe Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Meet Joe. Joe is pink, Joe stands on one leg, and Joe is always on vacation. Clip him on and bring that sunshine energy wherever you roam."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/flamingo-joe-front.jpg",
        "alt": "Flamingo Joe Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/flamingo-joe-back.jpg",
        "alt": "Back of the Flamingo Joe Bag Tag"
      }
    ]
  },
  {
    "id": "jackpot",
    "title": "Jackpot Bag Tag",
    "handle": "jackpot-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978836152512,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 57,
    "created": "2026-11-24T16:15:16-05:00",
    "description": [
      "The Jackpot Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Triple sevens, baby. This lucky tag turns your bag into a winner before you even hit the casino floor. Vegas-ready and good for every trip after."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/jackpot-front.jpg",
        "alt": "Jackpot Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/jackpot-back.jpg",
        "alt": "Back of the Jackpot Bag Tag"
      }
    ]
  },
  {
    "id": "trash-panda",
    "title": "Raccoon Bag Tag",
    "handle": "trash-panda-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978834481344,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 59,
    "created": "2026-11-24T16:15:11-05:00",
    "description": [
      "The Raccoon Luggage & Bag ID Tag is a clip-on raccoon tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Masked bandit. Midnight snacker. Professional mischief-maker. This raccoon brings a little chaos and a lot of charm to every trip."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/trash-panda-front.jpg",
        "alt": "Trash Panda Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/trash-panda-back.jpg",
        "alt": "Back of the Raccoon Bag Tag"
      }
    ]
  },
  {
    "id": "zero-chill",
    "title": "Yeti Bag Tag",
    "handle": "zero-chill-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory-yeti",
    "variant": 50975756648640,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 65,
    "created": "2026-11-24T13:58:18-05:00",
    "description": [
      "The Yeti Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Rarely seen. Instantly recognized. This Yeti keeps his cool through layovers, lost reservations and the longest baggage claim lines on the planet."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/zero-chill-front.jpg",
        "alt": "Yeti Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/zero-chill-back.jpg",
        "alt": "Back of the Yeti Bag Tag"
      }
    ]
  },
  {
    "id": "parrot-patrol",
    "title": "Parrot Patrol Bag Tag",
    "handle": "parrot-patrol-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50975756550336,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 66,
    "created": "2026-11-24T13:58:15-05:00",
    "description": [
      "The Parrot Patrol Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Squawk squawk, it's vacation o'clock. Parrot Patrol is on duty, keeping your bag beach-bound and totally unbothered from the first flight to the last margarita."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/parrot-patrol-front.jpg",
        "alt": "Parrot Patrol Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/parrot-patrol-back.jpg",
        "alt": "Back of the Parrot Patrol Bag Tag"
      }
    ]
  },
  {
    "id": "alien-caddy",
    "title": "Alien Caddy Bag Tag",
    "handle": "alien-caddy-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50975756320960,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 68,
    "created": "2026-11-24T13:58:08-05:00",
    "description": [
      "The Alien Caddy Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "He came from a galaxy far away for one reason: to carry your clubs. The Alien Caddy is the most out-of-this-world golf companion you'll ever tee off with. Abduction of your bag not included."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/alien-caddy-front.jpg",
        "alt": "Alien Caddy Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/alien-caddy-back.jpg",
        "alt": "Back of the Alien Caddy Bag Tag"
      }
    ]
  },
  {
    "id": "dead-man-s-hand",
    "title": "Dead Man’s Hand Bag Tag",
    "handle": "dead-man-s-hand-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978830647488,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 63,
    "created": "2026-11-24T16:15:01-05:00",
    "description": [
      "The Dead Man’s Hand Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Aces and eights, the most legendary hand in the game. For card sharks, poker nights and anyone who likes to travel with a little Wild West swagger."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/dead-man-s-hand-front.jpg",
        "alt": "Dead Man’s Hand Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/dead-man-s-hand-back.jpg",
        "alt": "Back of the Dead Man’s Hand Bag Tag"
      }
    ]
  },
  {
    "id": "tree-frog",
    "title": "Tree Frog Bag Tag",
    "handle": "tree-frog-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978814820544,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 64,
    "created": "2026-11-24T16:14:44-05:00",
    "description": [
      "The Tree Frog Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Leap into your next trip with a little green buddy along for the ride. This tree frog sticks to your bag like it sticks to a branch, and it hops off the carousel looking great."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/tree-frog-front.jpg",
        "alt": "Tree Frog Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/tree-frog-back.jpg",
        "alt": "Back of the Tree Frog Bag Tag"
      }
    ]
  },
  {
    "id": "motor-boatin",
    "title": "Boat Bag Tag",
    "handle": "motor-boatin-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50975756026048,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 69,
    "created": "2026-11-24T13:58:02-05:00",
    "description": [
      "The Boat Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Full throttle, zero wake. This boat tag is for the folks who'd rather be on the water, and want every bag they own to say so. Anchor it to your gear and cruise through baggage claim like you own the marina."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/motor-boatin-front.jpg",
        "alt": "Boat Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/motor-boatin-back.jpg",
        "alt": "Back of the Boat Bag Tag"
      }
    ]
  },
  {
    "id": "astronaut-walker",
    "title": "Astronaut Walker Bag Tag",
    "handle": "astronaut-walker-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978841100480,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 53,
    "created": "2026-11-24T16:15:33-05:00",
    "description": [
      "The Astronaut Walker Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "One small step for your bag, one giant leap for your travel style. This astronaut takes every trip like a moonwalk: weightless, fearless and totally cool."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/astronaut-walker-front.jpg",
        "alt": "Astronaut Walker Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/astronaut-walker-back.jpg",
        "alt": "Back of the Astronaut Walker Bag Tag"
      }
    ]
  },
  {
    "id": "dino-chicken-nugget",
    "title": "Dino Chicken Nugget Bag Tag",
    "handle": "dino-chicken-nugget-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978839134400,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 54,
    "created": "2026-11-24T16:15:24-05:00",
    "description": [
      "The Dino Chicken Nugget Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Rawr-some and crispy. The snack every kid loved, now riding on your bag. Nostalgic, ridiculous and guaranteed to make strangers smile at baggage claim."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/dino-chicken-nugget-front.jpg",
        "alt": "Dino Chicken Nugget Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/dino-chicken-nugget-back.jpg",
        "alt": "Back of the Dino Chicken Nugget Bag Tag"
      }
    ]
  },
  {
    "id": "bearly-frozen",
    "title": "Polar Bear Bag Tag",
    "handle": "bearly-frozen-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978837528768,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 55,
    "created": "2026-11-24T16:15:21-05:00",
    "description": [
      "The Polar Bear Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Chill vibes only. This polar bear keeps it frosty through flight delays, crowded terminals and heat waves. The coolest travel buddy around, literally."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/bearly-frozen-front.jpg",
        "alt": "Polar Bear Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/bearly-frozen-back.jpg",
        "alt": "Back of the Polar Bear Bag Tag"
      }
    ]
  },
  {
    "id": "water-hazard",
    "title": "Water Hazard Bag Tag",
    "handle": "water-hazard-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978835923136,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 58,
    "created": "2026-11-24T16:15:15-05:00",
    "description": [
      "The Water Hazard Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "You've found every pond on the course, so you might as well own it. A tag for golfers who laugh off the splash and keep swinging."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/water-hazard-front.jpg",
        "alt": "Water Hazard Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/water-hazard-back.jpg",
        "alt": "Back of the Water Hazard Bag Tag"
      }
    ]
  },
  {
    "id": "blue-whale",
    "title": "Blue Whale Bag Tag",
    "handle": "blue-whale-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978833301696,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 60,
    "created": "2026-11-24T16:15:08-05:00",
    "description": [
      "The Blue Whale Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Go big or stay home. The largest animal on Earth is now riding shotgun on your bag, ready to make a splash from the dock to the departure gate."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/blue-whale-front.jpg",
        "alt": "Blue Whale Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/blue-whale-back.jpg",
        "alt": "Back of the Blue Whale Bag Tag"
      }
    ]
  },
  {
    "id": "sassy-unicorn",
    "title": "Sassy Unicorn Bag Tag",
    "handle": "sassy-unicorn-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978832810176,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 61,
    "created": "2026-11-24T16:15:06-05:00",
    "description": [
      "The Sassy Unicorn Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Magical? Yes. Polite? Not always. This unicorn has opinions, attitude and a mane that won't quit. Clip it on and let your bag strut its stuff."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/sassy-unicorn-front.jpg",
        "alt": "Sassy Unicorn Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/sassy-unicorn-back.jpg",
        "alt": "Back of the Sassy Unicorn Bag Tag"
      }
    ]
  },
  {
    "id": "albatross",
    "title": "Albatross Bag Tag",
    "handle": "albatross-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50978832515264,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 62,
    "created": "2026-11-24T16:15:05-05:00",
    "description": [
      "The Albatross Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "An albatross is the rarest score in golf, and now it rides on your bag. Strike fear into your foursome and soar through the airport in style."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/albatross-front.jpg",
        "alt": "Albatross Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/albatross-back.jpg",
        "alt": "Back of the Albatross Bag Tag"
      }
    ]
  },
  {
    "id": "hummingbird",
    "title": "Hummingbird Bag Tag",
    "handle": "hummingbird-clip-on-tag-multi-use-bag-tag-travel-tag-golf-accessory",
    "variant": 50975756386496,
    "available": false,
    "price": 1080,
    "regularPrice": 1200,
    "bestSelling": 67,
    "created": "2026-11-24T13:58:09-05:00",
    "description": [
      "The Hummingbird Luggage Tag is a clip-on bag tag for suitcases, backpacks, carry-ons and golf bags, with space on the back for your contact information.",
      "Small, bright and always on the move, just like you. This hummingbird zips onto any bag and adds a flash of color that's impossible to miss on the carousel."
    ],
    "features": 1,
    "images": [
      {
        "file": "images/tags/hummingbird-front.jpg",
        "alt": "Hummingbird Luggage Tag, front of the clip-on bag tag with strap"
      },
      {
        "file": "images/tags/hummingbird-back.jpg",
        "alt": "Back of the Hummingbird Bag Tag"
      }
    ]
  }
];
