// Game content: all 5 notorious decks, 50 sneakily hidden objects, cheeky adult rock-cruise humor!
// Deanna appears ONLY on Deck 10 (Steve & Deanna's deck).
window.GAME_DATA = {
  decks: [
    { room: 1, deck: 10, name: "Top Ten Speed", where: "Deck 10 · cabin corridors (Steve & Deanna's deck)", tease: "Steve & Deanna's home turf — upside-down pineapple magnets, 3 AM mystery keycards, Josh jogging over luggage, and Deanna eyeing Travis's Black Beauty.", gags: "Josh jogging · Deanna & the Black Beauty · upside-down cruise humor · spilled hurricane", playable: true },
    { room: 2, deck: 6, name: "Casino Cosmica & the Open Bar", where: "Deck 6 · Jewel Club Casino, Maltings & Open Bar", tease: "Where 'unlimited drink package' becomes a competitive sport, poker faces dissolve by round four, and the mermaid slot reels pay out in questionable decisions.", gags: "Open-bar math · spilled cocktails · high-roller guitar chip · mermaid slots", playable: true },
    { room: 3, deck: 12, name: "Pool Deck Palooza & the Morning-After Buffet", where: "Deck 12 · Sapphire Pools & Garden Café Buffet", tease: "Midnight pool-deck riffs followed by sunglasses-at-1-AM buffet raids and a Bloody Mary recovery bar that counts as both breakfast and life support.", gags: "Pool deck show · 2 AM waffle raids · Hair-of-the-Dog bar · Josh splashing laps", playable: true },
    { room: 4, deck: 13, name: "Josh's Jogging Speedway", where: "Deck 13 · jogging track, shuffleboard & Pit Stop bar", tease: "The 6 AM danger zone where Josh Eppard turns the jogging track into a demolition derby while hungover COTF dive headfirst into shuffleboard courts.", gags: "Josh Eppard morning jog · Pit Stop shots · flying deck chairs", playable: true },
    { room: 5, deck: 14, name: "The Unheavenly Sun Deck: Beyond the Black Rainbow", where: "Deck 14 · adults-only Freestyle Sun Deck & 2027 Mermaid Finale", tease: "The notorious adults-only 'Tan Lines Optional' sun deck — strategically placed towels, guitar-shaped censor bars, cabana secrets, and the 2027 Mermaid toast!", gags: "Tan Lines Optional · cabana innuendo · Black Beauty returned · 2027 Mermaid", playable: true }
  ],

  rooms: {
    // ================= ROOM 1: DECK 10 — TOP TEN SPEED =================
    // Scaled down ~30% and blended into shadows/garlands/corners for genuine hidden-object challenge!
    1: {
      room: 1, deck: 10, name: "Top Ten Speed", bg: "assets/img/room1.webp", w: 1280, h: 720,
      items: [
        { id: "guitar", name: "Black Beauty", x: 1185, y: 618, h: 102, rot: -14, fx: "brightness(.86) contrast(1.08) saturate(.9)",
          clue: "Travis's Gibson is hiding in the shadows by the right porthole stand.",
          hint: "Psst — look low in the dark corner by the far-right guitar stand. Grab Travis's Black Beauty before Deanna does!" },
        { id: "cocktail", name: "Spilled Drink", x: 104, y: 416, h: 42, rot: 22, fx: "brightness(.88) saturate(.92)",
          clue: "Somebody's third hurricane cocktail didn't survive the walk back to cabin 10042.",
          hint: "Check the dark wooden ledge under the far-left porthole — a sneaky hurricane cocktail!" },
        { id: "duck", name: "Cruise Duck", x: 318, y: 628, h: 36, rot: -6, fx: "brightness(.84) saturate(.88)",
          clue: "A shady little cruise duck in sunglasses is hiding by the bike tire.",
          hint: "Cruise duck alert! Look down in the shadows beside the Ten Speed's front wheel." },
        { id: "bikebell", name: "Bike Bell", x: 386, y: 392, h: 24, rot: 8, fx: "brightness(.82) contrast(1.1)",
          clue: "Ding ding! The tiny brass bell is camouflaged on the Ten Speed's handlebars.",
          hint: "Squint at the Ten Speed bike's handlebars on the left — tiny brass bell!" },
        { id: "santahat", name: "Santa Hat", x: 1018, y: 576, h: 38, rot: -18, fx: "brightness(.82) saturate(.86)",
          clue: "Someone lost their Santa hat during a very questionable hallway sprint.",
          hint: "Look low in the shadow between Zach's sneakers on the right — a dropped Santa hat!" },
        { id: "dragonfly", name: "Dragonfly", x: 54, y: 142, h: 42, rot: 26, fx: "brightness(.88) saturate(.88)",
          clue: "A golden dragonfly is blending right into the brass trim of the left porthole.",
          hint: "Check the upper-left brass porthole frame — a golden dragonfly is camouflaged there!" },
        { id: "keycard", name: "Keywork Card", x: 602, y: 658, h: 34, rot: -28, fx: "brightness(.82) saturate(.85)",
          clue: "A 3 AM mystery cabin keycard fell flat onto the patterned carpet. No questions asked.",
          hint: "Look near the bottom-center of the teal carpet — somebody dropped their cabin keycard!" },
        { id: "drumsticks", name: "Drumsticks", x: 688, y: 472, h: 50, rot: 14, fx: "brightness(.84) saturate(.85)",
          clue: "Josh dropped a pair of drumsticks right behind the rolling suitcase.",
          hint: "Check the carpet shadow between the two black suitcases near Josh's ankles!" },
        { id: "shipbell", name: "Ship Bell", x: 638, y: 138, h: 32, rot: 0, fx: "brightness(.86) contrast(1.06)",
          clue: "A tiny brass ship's bell is tucked up near the hallway ceiling lights.",
          hint: "Look way up the ceiling corridor, right above the star on the Christmas tree!" },
        { id: "candycane", name: "Candy Cane", x: 958, y: 108, h: 42, rot: 18, fx: "brightness(.84) saturate(.88)",
          clue: "A candy cane is tucked deep inside the upper-right Christmas garland.",
          hint: "Peek into the top-right pine garland above Deanna's doorway — a sneaky candy cane!" }
      ],
      characters: [
        { id: "claudio", name: "Claudio", x: 260, y: 310, r: 90, lines: [
          "Deck 10 — Top Ten Speed! Half the doors have Christmas wreaths, the other half have upside-down pineapples.",
          "If anybody finds my dignity, I left it somewhere between open bar #3 and soundcheck.",
          "Merry Christmas, COTF! Drink water… or at least put ice in your rum."
        ]},
        { id: "travis", name: "Travis", x: 525, y: 325, r: 85, lines: [
          "I turned around for ONE tequila shot and Deanna's already eyeing my Black Beauty!",
          "Why does cabin 10042 have a sign that says 'Free Guitar Inspection'?!",
          "Seriously, somebody hide my Gibson before I have to explain this to my tech!"
        ]},
        { id: "josh", name: "Josh", x: 755, y: 340, r: 85, lines: [
          "ON YOUR LEFT!! 6 AM CARDIO DOESN'T CARE HOW MANY SHOTS YOU DID AT 3 AM!!",
          "Sorry about your suitcase — and your hangover — I'm chasing a PR!",
          "Catch me on Deck 13 if your liver lets you out of bed!"
        ]},
        { id: "deanna", name: "Deanna", x: 905, y: 320, r: 75, lines: [
          "Travis's Black Beauty? Never heard of her. Definitely not tucked under Steve's pillow.",
          "Steve and I run Deck 10 — bring a cocktail or pay the guitar toll! Merry Christmas!",
          "Don't worry, I'm staying on Deck 10 with the drink cart — the boys are on their own after this!"
        ]},
        { id: "zach", name: "Zach", x: 1065, y: 360, r: 90, lines: [
          "Fun cruise math: if you never stop drinking, you technically never get a hangover.",
          "Somebody slipped a rubber duck and a mystery keycard under my door. Respect.",
          "Meet me at the Deck 6 open bar — we're stress-testing the drink package!"
        ]}
      ],
      completeJokes: [
        "Deanna swears she was only 'warming up the tubes' on Travis's Black Beauty. Sure, Jan.",
        "Josh lapped Deck 10 twice while you searched — three hangovers and two suitcases didn't make it.",
        "Sixthman Heather just confirmed: Deck 10 cleared with zero noise complaints (mostly because everyone's awake)!"
      ]
    },

    // ================= ROOM 2: DECK 6 — CASINO COSMICA & OPEN BAR =================
    2: {
      room: 2, deck: 6, name: "Casino Cosmica & the Open Bar", bg: "assets/img/room2.webp", w: 1280, h: 720,
      items: [
        { id: "r2_chip", name: "Guitar Chip", x: 404, y: 472, h: 36, rot: -24, fx: "brightness(.86) contrast(1.06)",
          clue: "A sneaky guitar-shaped high-roller chip is tucked on the poker table rim.",
          hint: "Check the left wooden edge of the green-felt poker table — a tiny Guitar Chip!" },
        { id: "r2_umbrella", name: "Drink Umbrella", x: 98, y: 238, h: 38, rot: 28, fx: "brightness(.84) saturate(.88)",
          clue: "A pink cocktail umbrella landed way up on the dark liquor shelf.",
          hint: "Look high on the far-left backlit bottle shelf behind the bartender!" },
        { id: "r2_token", name: "Mermaid Token", x: 1114, y: 512, h: 34, rot: -10, fx: "brightness(.82) contrast(1.08)",
          clue: "A bronze mermaid VIP slot token is wedged in the brass coin tray.",
          hint: "Check the lower brass tray of the glowing mermaid slot machine on the right!" },
        { id: "r2_wristband", name: "Open Bar Band", x: 326, y: 604, h: 32, rot: 16, fx: "brightness(.80) saturate(.85)",
          clue: "Someone partied clean out of their purple VIP open-bar wristband.",
          hint: "Look low on the patterned red carpet between Zach's sneakers and the poker table!" },
        { id: "r2_card", name: "Ace of Hearts", x: 706, y: 538, h: 38, rot: 24, fx: "brightness(.82) saturate(.86)",
          clue: "An Ace of Hearts slipped off the felt onto the dark wood cashbox.",
          hint: "Check the shadowed wooden cashbox ledge on the right side of the poker table!" },
        { id: "r2_martini", name: "Cosmopolitan", x: 52, y: 446, h: 44, rot: -4, fx: "brightness(.84) saturate(.90)",
          clue: "An abandoned ruby-red Cosmo is hiding at the dark far-left end of the bar.",
          hint: "Far left edge of the mahogany bar counter — a glowing red Cosmopolitan!" },
        { id: "r2_dice", name: "Lucky Dice", x: 562, y: 626, h: 32, rot: 14, fx: "brightness(.78) contrast(1.08)",
          clue: "Snake eyes! A pair of ruby dice rolled into the dark shadow under the poker table.",
          hint: "Look way down on the carpet under the heavy poker table pedestal!" },
        { id: "r2_bib", name: "Lobster Bib", x: 378, y: 248, h: 40, rot: -8, fx: "brightness(.82) saturate(.85)",
          clue: "Somebody wandered straight from lobster night to the slots still wearing their bib.",
          hint: "Check the dim background slot machine just to the left of Travis's shoulder!" },
        { id: "r2_cork", name: "Champagne Cork", x: 882, y: 634, h: 34, rot: 32, fx: "brightness(.78) saturate(.84)",
          clue: "Pop! A champagne cork bounced into the dark carpet by Claudio's boots.",
          hint: "Look low on the dark red carpet just left of Claudio's sneakers!" },
        { id: "r2_tipjar", name: "Tip Jar", x: 162, y: 388, h: 44, rot: 0, fx: "brightness(.84) saturate(.88)",
          clue: "The bartender's overstuffed tip jar is tucked beside the cocktail shakers.",
          hint: "Check the shadowed mahogany bar counter right in front of the bartender!" }
      ],
      characters: [
        { id: "zach", name: "Zach", x: 265, y: 310, r: 90, lines: [
          "The drink package tops out at 15 a day — which sounds like a challenge, not a limit.",
          "Two hands, two tropical bombs. This is what peak maritime athleticism looks like.",
          "Tip the bartender heavy — he's the only one keeping us honest on Deck 6!"
        ]},
        { id: "travis", name: "Travis", x: 505, y: 335, r: 85, lines: [
          "How did a guitar-shaped casino chip end up in the pot?! I don't even remember buying in!",
          "My poker face is 90% tequila and 10% sheer panic.",
          "If I lose this hand I'm paying my bar tab in guitar picks and bad decisions."
        ]},
        { id: "claudio", name: "Claudio", x: 965, y: 270, r: 95, lines: [
          "TRIPLE MERMAIDS!! Somebody tell the captain we're buying the next round for the whole Fence!",
          "Deck 6 rule: whatever you win at 2 AM automatically converts into regrettable shots by 2:15.",
          "Wait — why does this slot machine only dispense drink umbrellas and cruise ducks?!"
        ]},
        { id: "josh", name: "Josh", x: 1205, y: 320, r: 80, lines: [
          "Relax, it's just pineapple juice… mostly. Gotta carb-load for my 6 AM deck rampage!",
          "Every time Claudio hits a jackpot, I do ten burpees. My quads are screaming.",
          "Don't get too comfortable at the bar — I'm lapping the pool deck next!"
        ]}
      ],
      completeJokes: [
        "Zach's open-bar math officially crashed the Norwegian Jewel's point-of-sale system.",
        "Claudio's triple-mermaid jackpot paid out 400 drink umbrellas and one very confused bartender.",
        "Travis folded a winning hand just to go double-check that his guitar case was still locked."
      ]
    },

    // ================= ROOM 3: DECK 12 — POOL DECK PALOOZA & BUFFET =================
    3: {
      room: 3, deck: 12, name: "Pool Deck Palooza & the Morning-After Buffet", bg: "assets/img/room3.webp", w: 1280, h: 720,
      items: [
        { id: "r3_bloodymary", name: "Bloody Mary", x: 912, y: 542, h: 44, rot: -6, fx: "brightness(.86) saturate(.90)",
          clue: "A spicy 'Hair of the Dog' Bloody Mary is tucked by the folded towel animals.",
          hint: "Check the wooden buffet counter just left of the white towel animals!" },
        { id: "r3_shades", name: "Midnight Shades", x: 224, y: 616, h: 30, rot: 18, fx: "brightness(.80) contrast(1.08)",
          clue: "Emergency hangover sunglasses were dropped on the wet deck planks.",
          hint: "Look low on the wooden deck near Claudio's boots on the bottom left!" },
        { id: "r3_towelswan", name: "Towel Swan", x: 1208, y: 632, h: 44, rot: 0, fx: "brightness(.86) saturate(.88)",
          clue: "A tiny rock-and-roll towel swan is hiding at the bottom-right counter edge.",
          hint: "Check the far bottom-right corner of the buffet counter beside the folded towels!" },
        { id: "r3_floatie", name: "Pool Floatie", x: 252, y: 414, h: 44, rot: -14, fx: "brightness(.86) saturate(.90)",
          clue: "A pink flamingo floatie is bobbing quietly in the pool's shadow.",
          hint: "Look in the glowing turquoise pool water between Claudio's guitar and Josh!" },
        { id: "r3_mic", name: "Stage Mic", x: 84, y: 174, h: 42, rot: 22, fx: "brightness(.82) contrast(1.08)",
          clue: "A chrome vocal mic is blending right into the dark stage truss.",
          hint: "Look high up on the far-left pool stage under the blue concert lights!" },
        { id: "r3_sunscreen", name: "Sunscreen", x: 604, y: 582, h: 38, rot: -12, fx: "brightness(.80) saturate(.86)",
          clue: "Optimistic SPF 50 sunscreen — abandoned under the wooden lounge chair at midnight.",
          hint: "Look in the dark shadow under the wooden lounge chair in the center of the deck!" },
        { id: "r3_plate", name: "Buffet Plate", x: 874, y: 376, h: 40, rot: 0, fx: "brightness(.88) saturate(.92)",
          clue: "A 2 AM emergency plate of waffles and bacon is hiding inside the glass buffet case.",
          hint: "Peek right inside the lit Garden Café glass display case on the middle shelf!" },
        { id: "r3_flipflop", name: "Flip-Flop", x: 486, y: 636, h: 36, rot: 28, fx: "brightness(.82) saturate(.86)",
          clue: "One lone flip-flop — the classic sign of a truly legendary pool-deck night.",
          hint: "Check the wet dark planks near the bottom center, just below Josh's splash!" },
        { id: "r3_glowstick", name: "Glow Stick", x: 676, y: 186, h: 34, rot: -20, fx: "brightness(.88) saturate(.92)",
          clue: "A neon concert glow bracelet got tangled up in the Christmas string lights.",
          hint: "Look high in the night sky along the middle holiday string lights above the pool!" },
        { id: "r3_lei", name: "Party Lei", x: 1034, y: 176, h: 40, rot: 10, fx: "brightness(.86) saturate(.90)",
          clue: "Somebody hung their party lei right off the Morning-After Recovery Bar sign.",
          hint: "Look high on the right, tucked against the corner of the Recovery Bar sign!" }
      ],
      characters: [
        { id: "claudio", name: "Claudio", x: 135, y: 360, r: 95, lines: [
          "Midnight pool-deck jam! If anyone drops a rum runner in the hot tub, it's officially punch.",
          "Josh just hydroplaned past my pedalboard — someone hand me a towel and a shot!",
          "Nothing bonds the Children of the Fence like questionable karaoke under Christmas lights!"
        ]},
        { id: "josh", name: "Josh", x: 430, y: 375, r: 90, lines: [
          "POOL DECK LAPS!! IF YOU'RE NOT DODGING ME AT 1 AM, ARE YOU EVEN ON A CRUISE?!",
          "Sorry lifeguard! Tell the captain I'm sweating out three decks' worth of open bar!",
          "Wait till Deck 13 — I'm going full turbo!"
        ]},
        { id: "zach", name: "Zach", x: 770, y: 360, r: 85, lines: [
          "Sunglasses at 2 AM aren't a fashion statement, they're a witness protection program.",
          "If you haven't eaten three waffles with bacon at midnight, you're wasting your cruise fare.",
          "Even the towel animals look like they had a wilder night than me."
        ]},
        { id: "travis", name: "Travis", x: 1125, y: 340, r: 95, lines: [
          "Double Bloody Marys at the Recovery Bar — technically it's a vegetable smoothie with vodka!",
          "Rule #1 of the morning after: don't ask whose cabin you woke up near, just hydrate.",
          "Cheers to surviving last night, COTF! Hair of the dog is officially in session!"
        ]}
      ],
      completeJokes: [
        "Zach's 2 AM buffet plate required its own structural engineer and two napkins.",
        "Morning-After Recovery Bar report: 100% of Bloody Marys consumed, 0% of memories recovered!",
        "The Deck 12 lifeguard just asked Sixthman Heather if he can install speed bumps around the pool."
      ]
    },

    // ================= ROOM 4: DECK 13 — JOSH'S JOGGING SPEEDWAY =================
    4: {
      room: 4, deck: 13, name: "Josh's Jogging Speedway", bg: "assets/img/room4.webp", w: 1280, h: 720,
      items: [
        { id: "r4_shoe", name: "Running Shoe", x: 642, y: 642, h: 38, rot: -16, fx: "brightness(.82) saturate(.86)",
          clue: "Somebody sprinted clean out of a running shoe on the shuffleboard lane.",
          hint: "Look low near the bottom center of the wooden shuffleboard court!" },
        { id: "r4_headband", name: "Sweatband", x: 882, y: 518, h: 30, rot: 14, fx: "brightness(.82) saturate(.84)",
          clue: "A striped sweatband got flung against the base of the Deck 13 signpost.",
          hint: "Check the dark planks right at the bottom of the 'DECK 13' wooden post!" },
        { id: "r4_tape", name: "Caution Tape", x: 356, y: 596, h: 36, rot: -10, fx: "brightness(.82) saturate(.88)",
          clue: "A spare roll of caution tape tumbled into the shadows of the left track lane.",
          hint: "Look low on the left curved jogging lane below Josh's sneakers!" },
        { id: "r4_puck", name: "Shuffle Puck", x: 538, y: 562, h: 30, rot: 0, fx: "brightness(.84) contrast(1.06)",
          clue: "A red shuffleboard puck is sliding right across the painted court lines.",
          hint: "Check the wooden shuffleboard lines in the lower center, below the flying chair!" },
        { id: "r4_bottle", name: "Water Bottle", x: 274, y: 492, h: 42, rot: 12, fx: "brightness(.80) saturate(.86)",
          clue: "A blue sports bottle (definitely 'water'… wink) sits by the Pit Stop bar base.",
          hint: "Look along the dark wooden base of the Pit Stop bar on the lower left!" },
        { id: "r4_stopwatch", name: "Stopwatch", x: 988, y: 586, h: 36, rot: -18, fx: "brightness(.82) contrast(1.08)",
          clue: "Claudio dropped his backup brass stopwatch on the right side of the track.",
          hint: "Check the shadowed wooden deck planks just left of Claudio's sneakers!" },
        { id: "r4_whistle", name: "Ref Whistle", x: 938, y: 124, h: 36, rot: 24, fx: "brightness(.86) contrast(1.06)",
          clue: "A silver referee whistle is hooked onto the corner of the Deck 13 sign.",
          hint: "Look high on the right — hanging off the upper-right corner of the 'DECK 13' sign!" },
        { id: "r4_coaster", name: "Pit Stop Coaster", x: 92, y: 444, h: 32, rot: 0, fx: "brightness(.84) saturate(.88)",
          clue: "A red-and-gold Pit Stop coaster is hiding right on the bar counter.",
          hint: "Check the far-left Pit Stop wooden bar top right next to the pink cocktail!" },
        { id: "r4_energy", name: "Sports Drink", x: 28, y: 266, h: 38, rot: -6, fx: "brightness(.78) saturate(.86)",
          clue: "An emergency orange hangover-cure bottle is tucked on the far-left bar shelf.",
          hint: "Look far left on the dim upper bottle shelf behind Travis at the Pit Stop bar!" },
        { id: "r4_cone", name: "Traffic Cone", x: 758, y: 604, h: 42, rot: 8, fx: "brightness(.82) saturate(.88)",
          clue: "One tiny orange safety cone somehow survived Josh's wake on the right lane.",
          hint: "Look low on the right side of the track, directly beneath the diving passengers!" }
      ],
      characters: [
        { id: "travis", name: "Travis", x: 155, y: 295, r: 90, lines: [
          "Holding my Black Beauty with one hand and a Pit Stop margarita with the other — peak cruise skill.",
          "Josh just broke the sound barrier and knocked two olives clean out of my martini!",
          "Bartender, pour another round — nobody's safe until he hits mile five!"
        ]},
        { id: "josh", name: "Josh", x: 515, y: 325, r: 95, lines: [
          "NEW SHIP RECORD!! OUT OF THE WAY, HUNGOVER SHUFFLEBOARD LEAGUE!!",
          "Caution tape?! I thought Sixthman Heather put up a finish-line ribbon for me!!",
          "If you can't handle 6 AM cardio after a 4 AM tequila bar, stay on Deck 10!"
        ]},
        { id: "passengers", name: "Diving COTF", x: 795, y: 370, r: 85, lines: [
          "HIT THE DECK!! HE'S COMING AROUND FOR LAP SEVEN AND WE STILL HAVE MIMOSAS!!",
          "We only came up here for 'fresh air' and almost got flattened by a drummer at Mach 2!",
          "10/10 cruise experience — would dive into a shuffleboard court again!"
        ]},
        { id: "claudio", name: "Claudio", x: 1095, y: 300, r: 95, lines: [
          "Four minutes flat around the entire ship! Meanwhile I got winded walking to the Pit Stop bar.",
          "Pro tip: stay on THIS side of the railing unless you've signed a maritime waiver.",
          "One deck left — let's head up to the adults-only Sun Deck before Josh laps us again!"
        ]}
      ],
      completeJokes: [
        "Josh officially clocked 1.21 gigawatts on Deck 13. Three deck chairs and a mimosa entered low Earth orbit.",
        "The Deck 13 Pit Stop bar just named a triple-shot cocktail 'The Josh Eppard Slipstream.'",
        "Sixthman Heather awarded you the Golden Shin-Guard Medal for surviving Josh's Jogging Speedway!"
      ]
    },

    // ================= ROOM 5: DECK 14 — UNHEAVENLY SUN DECK GRAND FINALE =================
    5: {
      room: 5, deck: 14, name: "The Unheavenly Sun Deck: Beyond the Black Rainbow", bg: "assets/img/room5.webp", w: 1280, h: 720,
      items: [
        { id: "r5_censor", name: "Guitar Censor", x: 244, y: 266, h: 36, rot: -18, fx: "brightness(.86) contrast(1.08)",
          clue: "A cheeky guitar-shaped censor bar is perched along the sunset railing.",
          hint: "Look along the left sunset deck railing, right above Claudio's champagne flute!" },
        { id: "r5_towel", name: "Beach Towel", x: 1036, y: 264, h: 38, rot: 12, fx: "brightness(.84) saturate(.88)",
          clue: "A strategically rolled luxury towel is tucked onto the right cabana ledge.",
          hint: "Check the wooden ledge under the glowing right-side Haven cabana!" },
        { id: "r5_sunhat", name: "Sun Hat", x: 74, y: 604, h: 40, rot: -14, fx: "brightness(.82) saturate(.86)",
          clue: "A wide-brimmed sun hat is hiding in the shadows by the bottom-left lounge chair.",
          hint: "Look down in the dark bottom-left corner next to Claudio's wooden chair!" },
        { id: "r5_flute", name: "Champagne", x: 32, y: 508, h: 44, rot: 4, fx: "brightness(.86) saturate(.90)",
          clue: "A sparkling champagne flute waits quietly on the tiny far-left side table.",
          hint: "Check the far-left edge on the small round wooden table beside Claudio!" },
        { id: "r5_pendant", name: "Mermaid Locket", x: 528, y: 244, h: 38, rot: -10, fx: "brightness(.88) contrast(1.06)",
          clue: "A sapphire mermaid locket glints inside the giant figurehead's holiday garlands.",
          hint: "Look up on the left shoulder of the giant teal 2027 mermaid statue!" },
        { id: "r5_sign", name: "Tan Lines Sign", x: 1218, y: 246, h: 40, rot: 8, fx: "brightness(.84) saturate(.88)",
          clue: "A cheeky 'Tan Lines Optional' sun sign hangs on the far-right cabana post.",
          hint: "Check the far-right Haven cabana pillar right under the red Christmas bow!" },
        { id: "r5_shell", name: "Sea Shell", x: 386, y: 642, h: 36, rot: 18, fx: "brightness(.82) saturate(.86)",
          clue: "A pearl conch shell rests in the shadow left of the Deck 14 wooden sign.",
          hint: "Look low on the wooden deck planks just to the left of the big Deck 14 sign!" },
        { id: "r5_bowtie", name: "Gift Bow", x: 892, y: 642, h: 38, rot: -12, fx: "brightness(.84) saturate(.88)",
          clue: "A crimson Christmas bow fell off the guitar onto the deck right of the sign.",
          hint: "Look low on the wooden deck planks just to the right of the big Deck 14 sign!" },
        { id: "r5_guitar", name: "Black Beauty", x: 988, y: 162, h: 52, rot: 24, fx: "brightness(.80) contrast(1.08)",
          clue: "WAIT — there's a backup bow-wrapped Black Beauty hidden up in the right cabana!",
          hint: "Look high up inside the glowing upper-right Haven cabana behind the curtains!" },
        { id: "r5_ornament", name: "Keywork Bauble", x: 112, y: 168, h: 38, rot: 0, fx: "brightness(.86) saturate(.90)",
          clue: "A celestial Keywork bauble is camouflaged in the upper-left cabana garland.",
          hint: "Look high in the upper-left cabana, hanging right from the Christmas garland!" }
      ],
      characters: [
        { id: "claudio", name: "Claudio", x: 165, y: 375, r: 95, lines: [
          "Welcome to Deck 14: Tan Lines Optional, Strategic Towels Mandatory!",
          "What happens behind the Haven cabana curtains stays in international waters.",
          "Merry Christmas, COTF — raise a glass to S.S. Neverender 2027!"
        ]},
        { id: "travis", name: "Travis", x: 655, y: 390, r: 90, lines: [
          "GOT MY BLACK BEAUTY BACK — complete with a Christmas bow and zero explanations!",
          "Honestly, lounging on the Freestyle Sun Deck with a Gibson is the ultimate censor bar.",
          "Merry Christmas, Steve & Deanna — next round of rum is on me!"
        ]},
        { id: "josh", name: "Josh", x: 905, y: 380, r: 85, lines: [
          "VICTORY LAP COMPLETE! Even I stop jogging once we hit the clothing-optional deck… mostly.",
          "Somebody pass the champagne — my Fitbit says I burned off six tropical cocktails!",
          "Merry Christmas, Children of the Fence! See you on the high seas!"
        ]},
        { id: "zach", name: "Zach", x: 1150, y: 410, r: 90, lines: [
          "Santa hat, sunset martini, strategic towel — I'm officially retiring on Deck 14.",
          "Pro tip: if you forget your swimsuit, just claim you're committing to the Freestyle Sun Deck.",
          "Merry Christmas everyone! Let's make 2027 the wildest voyage yet!"
        ]},
        { id: "mermaid", name: "2027 Mermaid", x: 640, y: 175, r: 100, lines: [
          "Welcome to the top deck of the S.S. Neverender 2027: Beyond the Black Rainbow!",
          "Clear all five notorious decks and I'll raise a sparkling glass to you myself!",
          "Fair winds, strong drinks, and a very Merry Christmas to all the COTF!"
        ]}
      ],
      completeJokes: [
        "Travis finally got his Black Beauty back with a red Christmas bow — and never asked what happened on Deck 10.",
        "Deck 14 officially set the maritime record for most strategically placed striped towels.",
        "The 2027 S.S. Neverender Mermaid raises her glass: all five notorious decks conquered!"
      ]
    }
  },

  completeJokes: [
    "Sixthman Heather just radioed the bridge: deck officially cleared without spilling a single drink!"
  ]
};
