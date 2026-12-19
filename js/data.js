// Game content: all 5 notorious decks, 50 hidden objects, band cameos & speech bubbles, Heather hints.
window.GAME_DATA = {
  decks: [
    { room: 1, deck: 10, name: "Top Ten Speed", where: "Deck 10 · cabin corridors (Steve & Deanna's deck)", tease: "A festively lit corridor where the band hangs out, Josh is mid-jog, Deanna peeks out eyeing Travis's Black Beauty, and a Ten Speed bike leans by the wall.", gags: "Josh jogging · Deanna & the Black Beauty · Ten Speed bike · cruise duck · spilled cocktail", playable: true },
    { room: 2, deck: 6, name: "Casino Cosmica & the Open Bar", where: "Deck 6 · Jewel Club Casino, Maltings & Open Bar", tease: "Slot machines, poker faces, and Maltings — where the drink package is flowing faster than the ocean and Deanna is cashing out a suspiciously guitar-shaped chip.", gags: "Open bar & spilled cocktails · Deanna's guitar chip · mermaid slot reels", playable: true },
    { room: 3, deck: 12, name: "Pool Deck Palooza & the Morning-After Buffet", where: "Deck 12 · Sapphire Pools & Garden Café Buffet", tease: "Rock out beneath the stars at the Pool Deck stage, then raid the late-night buffet in midnight sunglasses before hitting the Bloody Mary recovery bar.", gags: "Pool deck show · late-night buffet · Bloody Mary recovery · Josh splashing laps", playable: true },
    { room: 4, deck: 13, name: "Josh's Jogging Speedway", where: "Deck 13 · jogging track, shuffleboard & Pit Stop bar", tease: "The morning track where Josh Eppard runs straight through anyone in his way. Caution tape, flying deck chairs, and passengers diving into shuffleboard courts.", gags: "Josh Eppard morning jog · Pit Stop bar · shuffleboard chaos", playable: true },
    { room: 5, deck: 14, name: "The Unheavenly Sun Deck: Beyond the Black Rainbow", where: "Deck 14 · adults-only Sun Deck & Haven Grand Finale", tease: "The cheeky adults-only 'Tan Lines Optional' sun deck — strategically placed towels, guitar censor bars, the Black Beauty heist finale, and the 2027 mermaid!", gags: "Tan Lines Optional comedy · Black Beauty returned (?) · 2027 Mermaid Finale", playable: true }
  ],

  rooms: {
    // ================= ROOM 1: DECK 10 — TOP TEN SPEED =================
    1: {
      room: 1, deck: 10, name: "Top Ten Speed", bg: "assets/img/room1.webp", w: 1280, h: 720,
      items: [
        { id: "guitar", name: "Black Beauty", x: 1170, y: 600, h: 150, rot: -12,
          clue: "Travis's Gibson is leaning on its stand by the right porthole. For now.",
          hint: "Psst — Travis's Black Beauty is leaning on the guitar stand at the far right. Grab it before Deanna does!" },
        { id: "cocktail", name: "Spilled Drink", x: 118, y: 400, h: 62, rot: 18,
          clue: "Somebody's hurricane cocktail is making a break for it on the left ledge.",
          hint: "Check the ledge by the left porthole — a rainbow hurricane cocktail is spilling its guts." },
        { id: "duck", name: "Cruise Duck", x: 296, y: 612, h: 52, rot: 0,
          clue: "A sunglass-wearing cruise duck is chilling by the bicycle wheel.",
          hint: "Cruise duck alert! Look low, by the front wheel of the Ten Speed bike." },
        { id: "bikebell", name: "Bike Bell", x: 392, y: 318, h: 30, rot: 0,
          clue: "Ding ding! The Ten Speed's brass bell is on the handlebars.",
          hint: "Ding ding! The brass bell is up on the Ten Speed's handlebars, left side." },
        { id: "santahat", name: "Santa Hat", x: 1045, y: 540, h: 56, rot: -15,
          clue: "Zach dropped his Santa hat… somewhere around his knees.",
          hint: "Zach lost his Santa hat — it's down by his legs on the right." },
        { id: "dragonfly", name: "Dragonfly", x: 62, y: 150, h: 60, rot: 20,
          clue: "A golden dragonfly is resting on the frame of the far-left porthole.",
          hint: "Look high on the far-left brass porthole — a golden dragonfly is perched there!" },
        { id: "keycard", name: "Keywork Card", x: 635, y: 642, h: 48, rot: -22,
          clue: "Somebody dropped their stateroom keycard right in the middle of the carpet.",
          hint: "Right down the center of the carpet! Someone's Keywork cabin keycard fell out." },
        { id: "drumsticks", name: "Drumsticks", x: 750, y: 500, h: 72, rot: 8,
          clue: "Josh left a pair of crossed drumsticks behind in his slipstream.",
          hint: "Check between Josh's jogging path and the tipped suitcase — crossed drumsticks!" },
        { id: "shipbell", name: "Ship Bell", x: 640, y: 150, h: 46, rot: 0,
          clue: "A tiny brass ship's bell is hanging high above the Christmas tree.",
          hint: "Look way up in the ceiling, right above the star on the Christmas tree!" },
        { id: "candycane", name: "Candy Cane", x: 960, y: 118, h: 60, rot: 14,
          clue: "A festive candy cane is tucked into the upper-right holiday garland.",
          hint: "Check the top-right Christmas garland — there's a candy cane tucked into the pine!" }
      ],
      characters: [
        { id: "claudio", name: "Claudio", x: 260, y: 310, r: 90, lines: [
          "Welcome home to Deck 10 — Top Ten Speed! Watch the garlands, they bite.",
          "If anybody sees my voice, I left it at the Pool Deck soundcheck.",
          "Merry Christmas, Children of the Fence! Save me a spot at the buffet."
        ]},
        { id: "travis", name: "Travis", x: 525, y: 325, r: 85, lines: [
          "Has anyone seen my Black Beauty? I set it down for TWO seconds…",
          "Wait — why is Deanna smiling like that from cabin 10042?!",
          "If this guitar ends up on Deck 14 I'm telling Sixthman Heather!"
        ]},
        { id: "josh", name: "Josh", x: 755, y: 340, r: 85, lines: [
          "ON YOUR LEFT!! COMING THROUGH!! 6:00 AM CARDIO DOESN'T STOP FOR LUGGAGE!",
          "Sorry about your suitcase, buddy — I'm trying to beat my Deck 13 lap record!",
          "Catch me on Deck 13 if you dare — bring shin guards!"
        ]},
        { id: "deanna", name: "Deanna", x: 905, y: 320, r: 75, lines: [
          "A Black Beauty? Never heard of it. Definitely not under my bed.",
          "Steve and I live on Deck 10 — Top Ten Speed is OUR turf! Merry Christmas!",
          "Tell Travis his guitar is just getting a little 'holiday setup'…"
        ]},
        { id: "zach", name: "Zach", x: 1065, y: 360, r: 90, lines: [
          "Hold my bass, I'm pretty sure the drink package counts eggnog.",
          "Somebody left a rubber duck by the porthole. I respect the cruise code.",
          "See you at the open bar on Deck 6 — first round's on the Fence!"
        ]}
      ],
      completeJokes: [
        "Deanna swears she was only 'tuning' Travis's Black Beauty. Nobody believes her.",
        "Josh just lapped Deck 10 twice while you were finding those. Two suitcases did not survive.",
        "Sixthman Heather just radioed the bridge: Deck 10 officially cleared without spilling a single drink!"
      ]
    },

    // ================= ROOM 2: DECK 6 — CASINO COSMICA & OPEN BAR =================
    2: {
      room: 2, deck: 6, name: "Casino Cosmica & the Open Bar", bg: "assets/img/room2.webp", w: 1280, h: 720,
      items: [
        { id: "r2_chip", name: "Guitar Chip", x: 415, y: 468, h: 52, rot: -20,
          clue: "A suspiciously guitar-shaped casino chip is sitting on the poker table.",
          hint: "Check the left side of the green-felt poker table — a shiny gold Guitar Chip!" },
        { id: "r2_umbrella", name: "Drink Umbrella", x: 118, y: 260, h: 54, rot: 25,
          clue: "A pink paper cocktail umbrella blew onto the top bar shelf.",
          hint: "Look up behind the bartender on the left shelf — a bright pink drink umbrella!" },
        { id: "r2_token", name: "Mermaid Token", x: 1105, y: 495, h: 48, rot: -8,
          clue: "A mermaid-stamped VIP slot token is sitting in the jackpot tray.",
          hint: "Right on the brass mermaid slot machine on the right — check the coin tray!" },
        { id: "r2_wristband", name: "Open Bar Band", x: 350, y: 580, h: 46, rot: 14,
          clue: "Someone's purple VIP drink-package wristband fell onto the casino carpet.",
          hint: "Look low on the red carpet between Zach and the poker table for a purple wristband!" },
        { id: "r2_card", name: "Ace of Hearts", x: 685, y: 520, h: 54, rot: 18,
          clue: "An Ace of Hearts slipped off the felt near the brass cashbox.",
          hint: "Check the right edge of the poker table by the wooden counter — an Ace of Hearts!" },
        { id: "r2_martini", name: "Cosmopolitan", x: 78, y: 438, h: 64, rot: -4,
          clue: "A ruby-red Cosmo is waiting unattended at the far-left end of the bar.",
          hint: "Far left on the mahogany bar counter — a glowing red Cosmopolitan!" },
        { id: "r2_dice", name: "Lucky Dice", x: 575, y: 590, h: 46, rot: 10,
          clue: "A pair of ruby casino dice rolled right under the poker table.",
          hint: "Look down on the carpet under the center poker table for a pair of red dice!" },
        { id: "r2_bib", name: "Lobster Bib", x: 392, y: 265, h: 58, rot: -6,
          clue: "Someone wandered in from the main dining room still wearing a lobster bib.",
          hint: "Check behind Travis near the left background slot machine — a white lobster bib!" },
        { id: "r2_cork", name: "Champagne Cork", x: 910, y: 615, h: 48, rot: 28,
          clue: "Pop! A champagne cork landed on the carpet near Claudio's shoes.",
          hint: "Look down on the carpet near Claudio's sneakers on the right — a popped cork!" },
        { id: "r2_tipjar", name: "Tip Jar", x: 185, y: 422, h: 64, rot: 0,
          clue: "The bartender's tip jar is overflowing with gold coins on the bar.",
          hint: "Right on the open bar counter in front of the bartender — a glowing gold Tip Jar!" }
      ],
      characters: [
        { id: "zach", name: "Zach", x: 265, y: 310, r: 90, lines: [
          "The bartender said 'unlimited drink package' and I took that personally.",
          "Two hands, two cocktails — that's just basic bass-player symmetry.",
          "Cheers to the COTF! Don't forget to tip the open bar crew!"
        ]},
        { id: "travis", name: "Travis", x: 505, y: 335, r: 85, lines: [
          "Wait a minute… Deanna, where did you get a Gibson-shaped $10,000 casino chip?!",
          "I'm holding a pair of twos and sweating through my flannel.",
          "Never play poker with someone who already knows your cabin number!"
        ]},
        { id: "deanna", name: "Deanna", x: 785, y: 325, r: 85, lines: [
          "All in! What? It's totally a regulation guitar-shaped high-roller chip!",
          "Steve said if I win this hand, we're buying the whole deck a round!",
          "Relax Travis, I'll let you buy it back on Deck 14…"
        ]},
        { id: "claudio", name: "Claudio", x: 985, y: 270, r: 95, lines: [
          "TRIPLE MERMAIDS!! Does this machine pay out in Keywork tokens or rum?",
          "Deck 6 is where bad decisions turn into legendary cruise stories.",
          "Somebody grab a bucket — this slot machine won't stop ringing!"
        ]},
        { id: "josh", name: "Josh", x: 1215, y: 320, r: 80, lines: [
          "Just grabbing one pineapple hydration drink before tomorrow's 5:30 AM sprint!",
          "Hey, if I run around the roulette wheel fast enough, does it count as cardio?",
          "See you on the Pool Deck — don't slip!"
        ]}
      ],
      completeJokes: [
        "Claudio's triple-mermaid jackpot paid out entirely in drink umbrellas and cruise ducks.",
        "Deanna officially traded her guitar-shaped casino chip for VIP drinks for the entire table!",
        "Zach tried to order a drink called 'The Willing Well' and the bartender invented one on the spot."
      ]
    },

    // ================= ROOM 3: DECK 12 — POOL DECK PALOOZA & BUFFET =================
    3: {
      room: 3, deck: 12, name: "Pool Deck Palooza & the Morning-After Buffet", bg: "assets/img/room3.webp", w: 1280, h: 720,
      items: [
        { id: "r3_bloodymary", name: "Bloody Mary", x: 935, y: 525, h: 64, rot: -5,
          clue: "A spicy Morning-After Bloody Mary is waiting on the buffet counter.",
          hint: "Check the wooden counter right in front of the Garden Café — a tall red Bloody Mary!" },
        { id: "r3_shades", name: "Midnight Shades", x: 248, y: 590, h: 42, rot: 15,
          clue: "Cool midnight sunglasses were dropped on the deck near Claudio's boots.",
          hint: "Look low on the wooden deck planks right beside Claudio's feet on the left!" },
        { id: "r3_towelswan", name: "Towel Swan", x: 1175, y: 615, h: 64, rot: 0,
          clue: "A rock-and-roll towel swan is hiding at the far-right end of the counter.",
          hint: "Check the bottom-right corner of the recovery bar counter for a tiny Towel Swan!" },
        { id: "r3_floatie", name: "Pool Floatie", x: 270, y: 395, h: 66, rot: -12,
          clue: "A bright pink flamingo floatie is bobbing right in the Sapphire Pool.",
          hint: "Look in the glowing turquoise pool water between Claudio and Josh!" },
        { id: "r3_mic", name: "Stage Mic", x: 92, y: 185, h: 62, rot: 20,
          clue: "A chrome rock vocal mic is up on the Pool Deck concert stage.",
          hint: "Look up on the far-left concert stage under the spotlights — a chrome Stage Mic!" },
        { id: "r3_sunscreen", name: "Sunscreen", x: 612, y: 560, h: 56, rot: -10,
          clue: "An orange bottle of SPF 50 sunscreen is sitting under the pool chair.",
          hint: "Check near the base of the wooden pool chair in the middle of the deck!" },
        { id: "r3_plate", name: "Buffet Plate", x: 878, y: 375, h: 58, rot: 0,
          clue: "A glorious midnight plate of waffles and bacon is glowing in the buffet case.",
          hint: "Look right inside the lit Garden Café glass display case for a stacked Buffet Plate!" },
        { id: "r3_flipflop", name: "Flip-Flop", x: 495, y: 618, h: 52, rot: 24,
          clue: "One lone coral flip-flop was launched across the wet deck by Josh's wake.",
          hint: "Check the wet wooden deck near the bottom center, just below Josh's splashing foot!" },
        { id: "r3_glowstick", name: "Glow Stick", x: 680, y: 195, h: 48, rot: -18,
          clue: "A neon concert glow bracelet is hanging from the overhead string lights.",
          hint: "Look up in the starry sky along the middle holiday string lights — a glowing bracelet!" },
        { id: "r3_lei", name: "Party Lei", x: 1030, y: 190, h: 56, rot: 8,
          clue: "A bright tropical flower lei is draped near the Recovery Bar sign.",
          hint: "Look high on the right, just beside the 'Morning-After Recovery Bar' sign!" }
      ],
      characters: [
        { id: "claudio", name: "Claudio", x: 135, y: 360, r: 95, lines: [
          "Nothing beats a midnight Pool Deck riff under Christmas garlands!",
          "Hey Josh, watch the pedalboard — that splash almost shorted out my amp!",
          "Raise your glasses, COTF! This is what vacation sounds like!"
        ]},
        { id: "josh", name: "Josh", x: 430, y: 375, r: 90, lines: [
          "POOL DECK LAPS! WET WOOD JUST BUILDS ANKLE STRENGTH!",
          "Sorry lifeguard! Tell the captain I'm only doing 14 more laps!",
          "Wait till you see Deck 13 — I brought cones AND caution tape!"
        ]},
        { id: "zach", name: "Zach", x: 770, y: 360, r: 85, lines: [
          "Sunglasses at midnight? Strictly medicinal. Also, these waffles are incredible.",
          "The towel animals got their own Garden Café shirts and honestly I'm jealous.",
          "Rule #1 of the cruise: never skip the 1:00 AM buffet raid."
        ]},
        { id: "travis", name: "Travis", x: 1085, y: 330, r: 85, lines: [
          "A Bloody Mary with an entire salad sticking out of it counts as breakfast, right?",
          "Deanna just offered to buy me a recovery drink… why am I nervous?",
          "At least my guitar is safely locked in my cabin. Wait… IS it?!"
        ]},
        { id: "deanna", name: "Deanna", x: 1215, y: 370, r: 75, lines: [
          "Cheers Travis! Drink up — you're gonna need your strength for Deck 14!",
          "I told Steve we're hitting the Bloody Mary bar before noon. Cruise rules!",
          "Look how cute those towel animals are — I'm smuggling one home."
        ]}
      ],
      completeJokes: [
        "Zach's midnight buffet plate officially broke the Norwegian Jewel structural weight record.",
        "The lifeguard on Deck 12 has filed a formal request for speed bumps around the pool.",
        "Morning-After Recovery Bar status: 10/10 Bloody Marys served, zero regrets detected!"
      ]
    },

    // ================= ROOM 4: DECK 13 — JOSH'S JOGGING SPEEDWAY =================
    4: {
      room: 4, deck: 13, name: "Josh's Jogging Speedway", bg: "assets/img/room4.webp", w: 1280, h: 720,
      items: [
        { id: "r4_shoe", name: "Running Shoe", x: 645, y: 625, h: 54, rot: -14,
          clue: "Somebody jogged clean out of a flashy blue-and-red running shoe.",
          hint: "Look right down on the center wooden shuffleboard court near the bottom!" },
        { id: "r4_headband", name: "Sweatband", x: 878, y: 505, h: 42, rot: 12,
          clue: "A striped athletic sweatband was flung beside the Deck 13 signpost.",
          hint: "Check the wooden deck at the base of the 'DECK 13' signpost on the right!" },
        { id: "r4_tape", name: "Caution Tape", x: 370, y: 575, h: 52, rot: -8,
          clue: "A spare roll of yellow-and-black caution tape rolled onto the left lane.",
          hint: "Look low on the left curved jogging lane below Josh's sneakers!" },
        { id: "r4_puck", name: "Shuffle Puck", x: 545, y: 550, h: 44, rot: 0,
          clue: "A shiny red shuffleboard puck is sliding right down the court.",
          hint: "Right on the center shuffleboard lines, just below the toppled chair!" },
        { id: "r4_bottle", name: "Water Bottle", x: 290, y: 475, h: 60, rot: 10,
          clue: "A metallic blue water bottle sits by the base of the Pit Stop bar.",
          hint: "Look near the bottom edge of the Pit Stop bar on the left!" },
        { id: "r4_stopwatch", name: "Stopwatch", x: 980, y: 565, h: 52, rot: -16,
          clue: "Claudio dropped his backup brass stopwatch on the right side of the track.",
          hint: "Check the wooden deck on the right, just left of Claudio's shoes!" },
        { id: "r4_whistle", name: "Ref Whistle", x: 925, y: 125, h: 52, rot: 22,
          clue: "A silver referee whistle is hanging right off the Deck 13 sign.",
          hint: "Look high on the right — hooked onto the top corner of the 'DECK 13' wooden sign!" },
        { id: "r4_coaster", name: "Pit Stop Coaster", x: 95, y: 442, h: 46, rot: 0,
          clue: "A red-and-gold Pit Stop coaster is sitting on the bar counter.",
          hint: "Check the far-left Pit Stop wooden bar counter beside the pink cocktail!" },
        { id: "r4_energy", name: "Sports Drink", x: 30, y: 270, h: 56, rot: -6,
          clue: "An orange lightning sports drink is hiding on the Pit Stop back shelf.",
          hint: "Look far left on the Pit Stop bar's upper bottle shelf behind Travis!" },
        { id: "r4_cone", name: "Traffic Cone", x: 755, y: 585, h: 60, rot: 6,
          clue: "A tiny orange safety cone somehow survived Josh's sprint on the right lane.",
          hint: "Look low on the right side of the track, below the diving passengers!" }
      ],
      characters: [
        { id: "travis", name: "Travis", x: 155, y: 295, r: 90, lines: [
          "I'm NOT letting go of my Black Beauty up here — the wind from Josh's sprint almost took my hat!",
          "Somebody put a radar gun on Deck 13, he just broke the ship's knot speed!",
          "Pit Stop bartender, make mine a double — my nerves are shot!"
        ]},
        { id: "josh", name: "Josh", x: 515, y: 325, r: 95, lines: [
          "NEW PERSONAL RECORD!! MOVE IT OR LOSE IT, SHUFFLEBOARD TEAM!!",
          "Caution tape?! I thought that was the finish line ribbon!!",
          "Deck chairs are just portable hurdles if you believe in yourself!"
        ]},
        { id: "passengers", name: "Diving COTF", x: 795, y: 370, r: 85, lines: [
          "HIT THE DECK!! HE'S COMING AROUND FOR LAP SEVEN!!",
          "We were just trying to play shuffleboard and suddenly it's a monster truck rally!",
          "Worth it though — Josh gave us a thumbs-up at 18 miles per hour!"
        ]},
        { id: "claudio", name: "Claudio", x: 1090, y: 300, r: 90, lines: [
          "Four minutes flat around the entire ship! Honestly I'm impressed and terrified.",
          "Note to self: stay on THIS side of the railing whenever Josh wears running shoes.",
          "Sixthman Heather is gonna need a bigger roll of caution tape!"
        ]},
        { id: "deanna", name: "Deanna", x: 1215, y: 345, r: 75, lines: [
          "Best morning entertainment at sea — and I didn't even spill my Pit Stop cocktail!",
          "Go Josh!! Watch out for the shuffleboard pucks!!",
          "One deck left — meet me up on Deck 14 for the grand finale!"
        ]}
      ],
      completeJokes: [
        "Josh officially clocked 1.21 gigawatts on the Deck 13 jogging track. Four deck chairs entered orbit.",
        "The shuffleboard tournament has been rescheduled to 'whenever Josh stops stretching.'",
        "Sixthman Heather awarded you the Golden Shin-Guard Medal for surviving Deck 13!"
      ]
    },

    // ================= ROOM 5: DECK 14 — UNHEAVENLY SUN DECK GRAND FINALE =================
    5: {
      room: 5, deck: 14, name: "The Unheavenly Sun Deck: Beyond the Black Rainbow", bg: "assets/img/room5.webp", w: 1280, h: 720,
      items: [
        { id: "r5_censor", name: "Guitar Censor", x: 245, y: 270, h: 52, rot: -15,
          clue: "A cheeky black-and-gold guitar censor bar is perched on the sunset railing.",
          hint: "Look along the left sunset deck railing, right above Claudio's champagne glass!" },
        { id: "r5_towel", name: "Beach Towel", x: 1040, y: 268, h: 54, rot: 10,
          clue: "A rolled striped beach towel is tucked onto the right cabana railing.",
          hint: "Check the wooden ledge under the glowing right-side Haven cabana!" },
        { id: "r5_sunhat", name: "Sun Hat", x: 82, y: 590, h: 56, rot: -12,
          clue: "A wide-brimmed woven sun hat is resting on the deck in the bottom-left.",
          hint: "Look down in the bottom-left corner next to Claudio's wooden lounge chair!" },
        { id: "r5_flute", name: "Champagne", x: 35, y: 510, h: 62, rot: 4,
          clue: "A sparkling champagne flute with a red bow waits on the tiny left side table.",
          hint: "Check the far-left edge on the little round wooden table beside Claudio!" },
        { id: "r5_pendant", name: "Mermaid Locket", x: 530, y: 245, h: 54, rot: -8,
          clue: "An ornate gold-and-sapphire mermaid locket glints in the figurehead's garlands.",
          hint: "Look up on the left shoulder of the giant teal 2027 mermaid statue!" },
        { id: "r5_sign", name: "Tan Lines Sign", x: 1215, y: 255, h: 58, rot: 8,
          clue: "A cheeky little 'Tan Lines Optional' sun sign hangs on the far-right cabana.",
          hint: "Check the far-right cabana pillar under the red Christmas bow!" },
        { id: "r5_shell", name: "Sea Shell", x: 382, y: 635, h: 52, rot: 16,
          clue: "An iridescent pink conch seashell sits on the deck left of the Deck 14 sign.",
          hint: "Look low on the wooden deck planks just to the left of the big Deck 14 sign!" },
        { id: "r5_bowtie", name: "Gift Bow", x: 890, y: 635, h: 54, rot: -10,
          clue: "A glossy red Christmas gift bow landed on the deck right of the Deck 14 sign.",
          hint: "Look low on the wooden deck planks just to the right of the big Deck 14 sign!" },
        { id: "r5_guitar", name: "Black Beauty", x: 985, y: 165, h: 74, rot: 22,
          clue: "WAIT A SECOND — there's a SECOND gift-wrapped Black Beauty up in the right cabana?!",
          hint: "Look high up inside the glowing upper-right Haven cabana — a bow-wrapped Black Beauty!" },
        { id: "r5_ornament", name: "Keywork Bauble", x: 118, y: 170, h: 56, rot: 0,
          clue: "A celestial blue-and-gold Keywork ornament hangs from the left cabana garland.",
          hint: "Look high in the upper-left cabana, hanging from the glowing Christmas garland!" }
      ],
      characters: [
        { id: "claudio", name: "Claudio", x: 165, y: 375, r: 95, lines: [
          "To the top deck! Tan lines optional, Christmas cheer mandatory!",
          "Nothing beats a starry sunset with the Fence and a glass of bubbly.",
          "Merry Christmas everyone — see you on the Norwegian Jewel in 2027!"
        ]},
        { id: "deanna", name: "Deanna", x: 445, y: 375, r: 90, lines: [
          "Ta-da!! Merry Christmas Travis — I wrapped your Black Beauty with a big red bow!",
          "Okay fine, I kept it safe from Deck 10 all the way to Deck 14. You're welcome!",
          "Love you all, COTF! Steve and I can't wait to clink glasses with you on board!"
        ]},
        { id: "travis", name: "Travis", x: 685, y: 390, r: 85, lines: [
          "SHE BROUGHT IT BACK!! Wait… why do I suddenly have TWO Black Beauties?!",
          "Honestly, the giant red bow looks pretty badass on a Gibson.",
          "Merry Christmas, Steve & Deanna — I'm still sleeping with my guitar case locked!"
        ]},
        { id: "josh", name: "Josh", x: 905, y: 380, r: 85, lines: [
          "VICTORY LAP COMPLETE! Now hand me a towel and a holiday cocktail!",
          "Don't worry, Deck 14 is strictly a no-jogging zone. Probably.",
          "Merry Christmas, Children of the Fence! Let's rock the Caribbean!"
        ]},
        { id: "zach", name: "Zach", x: 1150, y: 410, r: 90, lines: [
          "Santa hat, sunset cocktail, ocean breeze — I'm never getting off this ship.",
          "Cheers to the Freestyle Sun Deck! Keep those towels strategically placed, folks.",
          "Merry Christmas! First round at the sail-away party is on us!"
        ]},
        { id: "mermaid", name: "2027 Mermaid", x: 640, y: 175, r: 100, lines: [
          "Welcome aboard the S.S. Neverender 2027: Beyond the Black Rainbow!",
          "Clear all five notorious decks and I'll raise a sparkling glass to you myself!",
          "Fair winds, full glasses, and a very Merry Christmas to all the COTF!"
        ]}
      ],
      completeJokes: [
        "Deanna returned the Black Beauty with a giant Christmas bow — and somehow Travis ended up with an extra one!",
        "The Freestyle Sun Deck officially broke the record for most strategically placed striped towels.",
        "The 2027 S.S. Neverender Mermaid raises her glass: all five notorious decks conquered!"
      ]
    }
  },

  completeJokes: [
    "Deanna swears she was only 'tuning' Travis's Black Beauty. Nobody believes her.",
    "Josh just lapped the entire ship twice while you were finding those.",
    "Sixthman Heather just radioed the bridge: deck officially cleared without spilling a single drink!"
  ]
};
