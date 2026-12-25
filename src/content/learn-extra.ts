import type { LearnTopic, LearnTopicMeta } from "@/content/learn";

// More Learn guides, added 2026-12-01 for the questions people type into a search box before they find a club. Same rules as the
// first eight guides: plain English, no claim about a rule that differs between house rules without saying so, and nothing about a
// specific year's card (the card changes every year). Appended to the guide index after the first eight.
export const EXTRA_META: LearnTopicMeta[] = [
  {
    slug: "how-to-read-the-nmjl-card",
    title: "How to Read the NMJL Card",
    seoTitle: "How to Read the American Mahjong (NMJL) Card",
    description: "What the annual National Mah Jongg League card shows, and how to read a hand on it.",
    seoDescription:
      "How to read the National Mah Jongg League card used in American Mahjong: the sections, the colors, the letters and numbers, concealed hands and point values.",
  },
  {
    slug: "american-vs-chinese-and-riichi-mahjong",
    title: "American vs Chinese and Riichi",
    seoTitle: "American vs Chinese vs Japanese Riichi Mahjong",
    description: "How American Mahjong differs from the Chinese and Japanese Riichi games.",
    seoDescription:
      "American, Chinese and Japanese Riichi mahjong compared: tiles, the yearly card, jokers, the Charleston, calling and scoring, and how to tell which is played.",
  },
  {
    slug: "buying-a-mahjong-set",
    title: "Buying a Mahjong Set",
    seoTitle: "Buying an American Mahjong Set: What to Look For",
    description: "What belongs in an American Mahjong set, and what to check before you buy one.",
    seoDescription:
      "What to look for when buying an American Mahjong set: the 152 tiles, jokers, racks, pushers and tile size, what else you need, and why to wait for a class.",
  },
  {
    slug: "your-first-class-or-open-play",
    title: "Your First Class or Open Play",
    seoTitle: "Your First American Mahjong Class or Open Play",
    description: "What to bring, what to ask, and what to expect at your first class or open play.",
    seoDescription:
      "What to expect at your first American Mahjong class or open play: what to bring, what to ask first, how a table runs and how to be a welcome beginner.",
  },
  {
    slug: "hosting-a-mahjong-night",
    title: "Hosting a Mahjong Night",
    seoTitle: "How to Host an American Mahjong Night at Home",
    description: "How to set up a mahjong night: tables, sets, house rules, food and a mix of players.",
    seoDescription:
      "How to host an American Mahjong night: players and tables, what to have on hand, house rules to agree on, snacks that are kind to tiles and a relaxed pace.",
  },
  {
    slug: "common-beginner-mistakes",
    title: "Common Beginner Mistakes",
    seoTitle: "American Mahjong Beginner Mistakes and How to Avoid Them",
    description: "The mistakes new players make most, and the habits that prevent them.",
    seoDescription:
      "The most common American Mahjong beginner mistakes, from the wrong card to calling for a pair or passing a joker in the Charleston, and how to avoid them.",
  },
  {
    slug: "charleston-strategy-for-beginners",
    title: "Charleston Strategy",
    seoTitle: "Charleston Strategy in American Mahjong for Beginners",
    description: "What to pass, what to keep and how to think about your first Charleston.",
    seoDescription:
      "A beginner's Charleston strategy for American Mahjong: how to pick the three tiles to pass, what to keep, the blind pass, the courtesy pass and round two.",
  },
  {
    slug: "history-of-american-mahjong",
    title: "History of American Mahjong",
    seoTitle: "A Short History of American Mahjong and the NMJL",
    description: "How a Chinese game became American Mahjong, and what the National Mah Jongg League does.",
    seoDescription:
      "A short history of American Mahjong: how the game reached the United States, why players wanted standard rules, and how the NMJL's yearly card came about.",
  },
  {
    slug: "american-mahjong-faq",
    title: "Frequently Asked Questions",
    seoTitle: "American Mahjong FAQ: Answers to Common Questions",
    description: "Short answers to the questions new players ask most.",
    seoDescription:
      "Short answers to common American Mahjong questions: tile and joker counts, how many players, whether you need the card, how long a game takes, how hard it is.",
  },
];

export const EXTRA_TOPICS: Record<string, LearnTopic> = {
  "how-to-read-the-nmjl-card": {
    slug: "how-to-read-the-nmjl-card",
    title: "How to Read the NMJL Card",
    description: "What the annual National Mah Jongg League card shows, and how to read a hand on it.",
    intro:
      "The card is the heart of American Mahjong. Every year the National Mah Jongg League (NMJL) prints a card of valid hands, and in a game you may only win with a hand that is on it. It looks like a wall of numbers and colors the first time you open it. This guide shows you how to read it one line at a time.",
    sections: [
      {
        type: "paragraphs",
        heading: "What the card is",
        paragraphs: [
          "The NMJL publishes a new card every year, usually in the spring, and most players buy the new one as soon as it comes out. Large-print versions are made for players who find the standard print hard to read. Because the hands change from year to year, a card from an earlier year will not match the one your group is using, so always ask which year your table plays.",
          "A hand on the card is a pattern, not a specific set of tiles. A line might say 'a pung of one number, a pung of the next number, and so on, in the same suit.' You choose which suit and which numbers fit your tiles. That is why two players can both win with the same card line and hold completely different tiles.",
        ],
      },
      {
        type: "paragraphs",
        heading: "The sections",
        paragraphs: [
          "The hands are grouped into sections, and the names of the sections tell you what kind of pattern to look for. The exact list changes a little from year to year, but you will usually see sections such as 2468 (hands built from even numbers), Any Like Numbers (the same number across all three suits), Quints (five of the same tile, which needs jokers), Consecutive Run (a run of numbers in order), 13579 (odd numbers), Winds and Dragons, 369, and Singles and Pairs. Most cards also have a section named for the year.",
          "Beginners usually start in a section whose name is easy to picture. If you have a lot of even numbers on your rack after the Charleston, look at 2468. If you are holding several of the same number in different suits, look at Any Like Numbers. The sections are a map, not a rule: use them to find the line that suits the tiles you already have.",
        ],
      },
      {
        type: "list",
        heading: "The letters, numbers and colors",
        items: [
          "Numbers (1 to 9) stand for tiles in a suit: Bams, Craks or Dots. The card does not fix which suit; that is up to you, as long as you follow the pattern.",
          "Colors (usually printed red, green and blue) show which numbers must be in the same suit and which must be in different suits. Two groups printed in the same color belong to the same suit; groups in different colors belong to different suits. The color itself is not a particular suit.",
          "F stands for Flowers. FF is a pair of Flowers, and FFFF is four of them.",
          "N, E, W and S stand for the four Winds (North, East, West and South), and D stands for a Dragon: red, green or white. The line will tell you which Dragons go where.",
          "0 (zero) stands for the White Dragon, which players often call Soap. You will see it on hands that use the year as part of the pattern.",
          "A group of identical tiles is shown by repeating the symbol: 111 is a pung, 1111 is a kong and 11111 is a quint.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Exposed or concealed",
        paragraphs: [
          "At the right of each line you will see a letter and a number. The number is the value of the hand, which is what the winner collects. The letter tells you how the hand may be made: an X means the hand can be made with exposed tiles (tiles you called from a discard and laid face up on your rack), while a C means the hand is concealed and must be made without calling any discard until you win.",
          "Concealed hands are worth more because they are harder to complete. As a beginner you will usually find it easier to play lines marked X, since calling a discard to complete a set lets you build your hand faster.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Jokers on the card",
        paragraphs: [
          "Jokers can stand in for a tile in any group of three or more identical tiles: a pung, a kong, a quint or a larger set. They cannot be used in a pair or as a single tile, and some lines are 'jokerless', where the pattern asks for natural tiles only. When a line has a pair or a single, those tiles have to be the real ones.",
          "This is why a hand with only pairs and singles, such as the Singles and Pairs section, is harder to complete even though it asks for few matching tiles: jokers cannot help you.",
        ],
      },
      {
        type: "paragraphs",
        heading: "How to practice",
        paragraphs: [
          "Sit down with a card and a set of tiles and try to match a few lines by hand. Pick a line, lay out the tiles that would complete it, and notice which tiles are the same and which are different. After three or four lines, the notation stops looking strange.",
          "Most beginner classes spend their first hour on exactly this. If you would like help reading the card with other people, look for a beginner class near you.",
        ],
      },
    ],
  },
  "american-vs-chinese-and-riichi-mahjong": {
    slug: "american-vs-chinese-and-riichi-mahjong",
    title: "American vs Chinese and Riichi",
    description: "How American Mahjong differs from the Chinese and Japanese Riichi games.",
    intro:
      "Mahjong is a family of games, and 'mahjong' can mean quite different things depending on who invites you to play. If you sign up for a class and find the table playing a different game from the one you expected, it helps to know the main differences. This guide compares the three styles you are most likely to meet in the United States.",
    sections: [
      {
        type: "paragraphs",
        heading: "The short version",
        paragraphs: [
          "American Mahjong is played with an official card of hands, with jokers, and with a tile-passing phase called the Charleston. Chinese mahjong has many regional versions and lets you build a hand from sets and a pair in many ways. Japanese Riichi mahjong is a fast, closed-hand game with its own tile set, a declaration called riichi, and a points system built around bonus tiles. All three share the same idea: draw and discard tiles to complete a winning hand.",
        ],
      },
      {
        type: "list",
        heading: "The main differences",
        items: [
          "Tiles. An American set has 152 tiles, including eight Flowers and eight jokers. Riichi sets have 136 tiles with no Flowers and no jokers, and many Chinese sets have 136 or 144 tiles with Flowers but no jokers.",
          "The winning hand. American players win only with a hand printed on that year's NMJL card. Chinese and Riichi players build a hand from four sets and a pair, with Riichi requiring that the hand have at least one scoring feature, called a yaku.",
          "Jokers. Only the American game uses jokers as standard. They stand in for tiles in sets of three or more, and their presence is a big part of how American hands are built.",
          "The Charleston. American Mahjong begins with players passing tiles to each other in a fixed order before play starts. Chinese and Riichi go straight into drawing and discarding.",
          "Calling a discard. In Chinese and Riichi, you may often take a discard to complete a sequence of three consecutive numbers, usually from the player to your left. In American Mahjong you cannot call a discard for a sequence. You call only to complete a set of identical tiles or to win.",
          "Scoring. American hands have fixed values printed on the card. Chinese games count points called faan, and Riichi counts han and fu, with bonus tiles and point sticks.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Which one should you learn?",
        paragraphs: [
          "That depends on who you will play with. In most American classes, libraries, community centers and social clubs, 'mahjong' means American Mahjong, and the National Mah Jongg League card is the thing to bring. Riichi has a separate community built around clubs and tournaments, and Chinese mahjong is more common in families and in some cities with large Chinese communities.",
          "If you are not sure, ask before you go: 'Do you play American Mahjong with the NMJL card?' A group will usually tell you straight away, and some will gladly tell you where to find a table that plays the style you want.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Can you switch between them?",
        paragraphs: [
          "Yes. The basic motions are the same: you handle the same kinds of tiles, take turns drawing and discarding, and read the table for what other players need. Players who learn one style usually find the second easier, but the habits that matter most, such as when to call and how to pass tiles, do not transfer, so plan to take a class in each style.",
          "This site lists American Mahjong only. Every group in our listings is checked against its own page for American or NMJL play.",
        ],
      },
    ],
  },
  "buying-a-mahjong-set": {
    slug: "buying-a-mahjong-set",
    title: "Buying a Mahjong Set",
    description: "What belongs in an American Mahjong set, and what to check before you buy one.",
    intro:
      "A mahjong set is a big purchase for a game you may not have played yet. The good news is that you do not need to buy one before your first class. When you are ready, this guide tells you what belongs in a set for American Mahjong, what to check, and what else you will need.",
    sections: [
      {
        type: "paragraphs",
        heading: "Wait until after a class",
        paragraphs: [
          "Almost every beginner class and open play supplies sets for the table, so you do not need your own to start. Playing a few times first shows you what you like: tile size, how the tiles feel, and whether you prefer a set that is easy to carry or one for a home table.",
          "If someone in your group has a set you enjoy using, ask where they bought it.",
        ],
      },
      {
        type: "list",
        heading: "What belongs in an American set",
        items: [
          "152 tiles in total.",
          "Three suits of 36 tiles each: Bams, Craks and Dots, numbered 1 to 9 with four of each number (108 tiles).",
          "16 Winds: four each of North, East, West and South.",
          "12 Dragons: four each of Red, Green and White (the White Dragon is often called Soap).",
          "8 Flowers.",
          "8 jokers.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Check before you buy",
        paragraphs: [
          "The most common mistake is buying a set made for another style of mahjong. A Riichi set has 136 tiles and no jokers or Flowers, and a Chinese set may have a different count too. For American Mahjong, check that the listing says 152 tiles and includes eight jokers, and count the Flowers.",
          "Look at the tile size. Larger tiles are easier to read and to handle, and most players find them more comfortable, but they take more space on the rack and the table. Check that the numbers and symbols are clear and easy to tell apart, and ask whether the engraving is deep enough to last.",
        ],
      },
      {
        type: "list",
        heading: "What else you will need",
        items: [
          "Racks, one for each player, to hold the tiles on edge so that others cannot see them. Many sets include them. Some racks have a built-in pusher.",
          "Pushers, which are small sticks that help move the tiles in the wall into place. Check that your set has four.",
          "A mat or a soft cloth under the tiles, to quiet the noise and protect the table.",
          "The current NMJL card, one for each player. The card is sold separately by the National Mah Jongg League.",
          "A case or a bag for carrying. A set is heavy, so choose something with a strong handle if you plan to carry it to class.",
        ],
      },
      {
        type: "paragraphs",
        heading: "New or used?",
        paragraphs: [
          "Used sets can be a good value, and older sets often have more weight and a nice sound. Before you buy, count the tiles, check that all eight jokers are there, and make sure the tiles are the American style with Flowers. Some vintage sets have no jokers and would need a replacement.",
          "Whatever you buy, you will still need an official card for the year you play, since the hands change each year.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need to buy a mahjong set before my first American Mahjong class?",
        a: "No. Almost every beginner class and open play supplies sets for the table, so you can wait until you have played a few times. This suits anyone who has not tried the game yet and does not want to buy first.",
      },
      {
        q: "How many tiles should an American Mahjong set have?",
        a: "152 tiles: 108 suited tiles (Bams, Craks and Dots, numbered 1 to 9, four of each), 16 Winds, 12 Dragons, 8 Flowers and 8 jokers. This is the count to check for anyone ordering a set online.",
      },
      {
        q: "Can I use a Riichi or Chinese mahjong set to play American Mahjong?",
        a: "Usually not. A Riichi set has 136 tiles with no jokers or Flowers, and a Chinese set may have a different count and no jokers. This matters for anyone who already owns a set from another style and wants to join an American class.",
      },
      {
        q: "What should I look for when buying an American Mahjong set as a gift for a beginner?",
        a: "Check that the listing says 152 tiles and includes eight jokers, then look at tile size and whether racks and pushers are included. This suits someone buying for a friend or relative who is new to the game; the player will still need the current NMJL card, which is sold separately.",
      },
      {
        q: "What else do I need besides the tiles to play American Mahjong at home?",
        a: "A rack for each player, four pushers, a mat or soft cloth, the current NMJL card for each player, and a case or bag for carrying. This suits anyone setting up a home table; many sets include racks.",
      },
      {
        q: "Are bigger tiles better for an American Mahjong set?",
        a: "Larger tiles are easier to read and to handle, and most players find them more comfortable, but they take more space on the rack and the table. This suits players who want tiles that are easy to read; check that the numbers and symbols are clear.",
      },
      {
        q: "Is a used or vintage mahjong set okay for American Mahjong?",
        a: "Yes, if you count it first: it needs all 152 tiles, including eight jokers and the Flowers. This suits a buyer looking for good value; some vintage sets have no jokers and would need replacements.",
      },
      {
        q: "Do I need a new NMJL card every year?",
        a: "Yes, because the hands change each year, so you need the card for the year your group uses. The National Mah Jongg League sells a new card every year, and many classes include one in the fee or ask you to buy your own.",
      },
    ],
  },
  "your-first-class-or-open-play": {
    slug: "your-first-class-or-open-play",
    title: "Your First Class or Open Play",
    description: "What to bring, what to ask, and what to expect at your first class or open play.",
    intro:
      "Walking into a room of people who already know a game is a little nerve-wracking, even for confident people. American Mahjong groups are used to beginners, and most are glad to see someone new. Here is what to expect, what to bring and what to ask so your first visit goes well.",
    sections: [
      {
        type: "paragraphs",
        heading: "Class or open play?",
        paragraphs: [
          "A class is organized: a teacher walks you through the tiles, the card and a practice game, and you usually register ahead of time. Open play is a table where people already know the game and simply play. Both are good, but if you have never played, begin with a class. Many open play groups ask that you already know the basics.",
          "Some groups offer 'guided play', which sits in between: experienced players help a table of newer players through real games.",
        ],
      },
      {
        type: "list",
        heading: "Before you go",
        items: [
          "Read the listing. Check the date, the time, the place and whether registration or a fee is required.",
          "Ask whether the group plays American Mahjong with the NMJL card. Some groups play other styles.",
          "Ask which year's card they use, and whether they provide cards for beginners.",
          "Ask whether sets are provided. Most classes bring them, and open play groups often do too, but some ask players to bring their own.",
          "If it is a class, ask whether there is a prerequisite or a series of weeks, and whether you can drop in for a single session.",
        ],
      },
      {
        type: "list",
        heading: "What to bring",
        items: [
          "The current NMJL card, if the group asks you to bring one. Many classes sell or lend a card.",
          "A set, only if the listing asks for one.",
          "A pen or pencil, and something to take notes on.",
          "Cash or a card for any fee. Some programs charge for the class and the card.",
          "Your patience. Everyone remembers their first game.",
        ],
      },
      {
        type: "paragraphs",
        heading: "What happens at the table",
        paragraphs: [
          "Most tables seat four. The group will go through the tiles first, then the layout of the card and then a practice round with the tiles face up so everyone can see each other's moves. In your first game you will probably play slowly, with other players explaining each step.",
          "Do not worry about winning. The goal of a first session is to understand how a turn works, how the Charleston goes and what the card is telling you.",
        ],
      },
      {
        type: "paragraphs",
        heading: "How to be a welcome beginner",
        paragraphs: [
          "Be on time, tell the host you are new and ask questions as they come up. Watch other players for a minute before you jump in at an open table. Follow the group's house rules, and if you are not sure whether a rule is a house rule, ask. Thank the people who explained things to you. That small courtesy is a good way to get invited back.",
          "When you are ready to find a group, you can browse clubs and classes by city.",
        ],
      },
    ],
  },
  "hosting-a-mahjong-night": {
    slug: "hosting-a-mahjong-night",
    title: "Hosting a Mahjong Night",
    description: "How to set up a mahjong night: tables, sets, house rules, food and a mix of players.",
    intro:
      "Once you have learned the game, hosting is one of the nicest ways to keep playing. A mahjong night needs only a few people, a table and a set. These tips make the evening easy for you and welcoming for your guests.",
    sections: [
      {
        type: "paragraphs",
        heading: "How many players",
        paragraphs: [
          "A table takes four players. If you have eight guests you can run two tables, and ten or twelve is workable with a third table or players taking turns to sit out. Invite a mix of experience levels so that newer players can sit with someone who can answer questions.",
          "Plan for one set per table. If you have only one set, a second table can play a different game while the first one plays mahjong.",
        ],
      },
      {
        type: "list",
        heading: "What to have on hand",
        items: [
          "One set per table, with racks and pushers, and a mat or cloth for each table.",
          "Current NMJL cards, with a few extras for guests who forgot theirs.",
          "Good light, since the tiles and the card are small.",
          "Comfortable chairs. A game can last a couple of hours, and people play better when they are comfortable.",
          "A clean surface and a tray or side table for drinks, away from the tiles.",
        ],
      },
      {
        type: "paragraphs",
        heading: "House rules",
        paragraphs: [
          "Groups differ on small points, such as how to handle a misplaced tile, whether a player may change a call, how to settle a dead hand, and how to pay out when someone wins on a discard. Say your house rules before the first game, and write them on a card that stays on the table. A guest from another group will appreciate knowing the rules before they play.",
          "When two groups' rules clash, the host decides. Keep it friendly. You can always check the official rules for the year when a question comes up.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Food and drink",
        paragraphs: [
          "Choose snacks that do not leave anything on the tiles: dry, easy-to-handle foods such as nuts, fruit, crackers and cheese cubes are better than anything greasy or sticky. Keep drinks on a side table, with lids if you can, and have napkins close by. Serve the main meal before or after the games rather than during them.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Keeping it relaxed",
        paragraphs: [
          "Set a start time and a rough end time so guests know what to expect. Let people rotate between tables if they like, and let a beginner take their time. A host who plays slowly and explains clearly sets the tone for the whole night.",
          "If you are not sure about a rule, look it up after the game rather than argue over it. And if your guests enjoy themselves, they will ask when the next night is. Many hosts start a regular day of the week.",
        ],
      },
    ],
  },
  "common-beginner-mistakes": {
    slug: "common-beginner-mistakes",
    title: "Common Beginner Mistakes",
    description: "The mistakes new players make most, and the habits that prevent them.",
    intro:
      "Every player makes the same handful of mistakes in the first few weeks. None of them is a disaster, and experienced players have seen them all. Knowing them in advance saves you from the worst of them.",
    sections: [
      {
        type: "list",
        heading: "Mistakes to avoid",
        ordered: true,
        items: [
          "Using the wrong card. Hands change every year, so a card from an earlier year will not match your table's. Check the year before you sit down.",
          "Passing a joker in the Charleston. Jokers cannot be passed. If you are not sure, look at each tile before you place it in the pass.",
          "Calling a discard for a pair or a single tile. You may call a discard only to complete a set of identical tiles, or to win. A call for anything else is a mistake, and some groups will count it as a dead hand.",
          "Exposing too early. Calling a tile to lay a set face up tells every player what you are building and limits your options. If you are unsure which line to play, keep your hand hidden a little longer.",
          "Using a joker where it is not allowed. Jokers can stand in only for sets of three or more identical tiles. They cannot be part of a pair or a single, and some hands on the card are jokerless.",
          "Playing a hand that is not on the card, or mixing up two lines. If you have to check the card after every draw, you are not yet familiar with it. Keep it beside you and read it between turns.",
          "Holding too many tiles or too few. Your rack has 13 tiles (14 for the dealer, before the first discard). If the count looks wrong, stop and count again before you draw. A wrong count can make your hand dead.",
          "Forgetting to declare Mah Jongg, or declaring it before you are sure. Check your hand against the card line by line before you announce. A false call can also make your hand dead.",
          "Slow play. New players take their time, which is fine in class, but at open play it helps to decide on a discard while the previous player is still choosing theirs.",
          "Not asking. Questions are welcome at almost every table. Players would rather answer a question than watch you guess.",
        ],
      },
      {
        type: "paragraphs",
        heading: "What is a dead hand?",
        paragraphs: [
          "A dead hand is a hand that can no longer win, usually because of a mistake such as the wrong number of tiles, an exposure that matches no hand on the card or a false Mah Jongg call. The player with a dead hand usually keeps drawing and discarding but cannot win. House rules about dead hands and about payments differ, so ask your group how it handles them.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Habits that help",
        paragraphs: [
          "Count your tiles after the Charleston and after every call. Keep a pencil handy to mark the lines you are considering. Watch what other players discard and what they have exposed: it tells you which tiles are safe to throw and which tiles to hold. Most of all, play regularly. The card makes sense after a few sessions, and a table of friendly players is the best teacher there is.",
        ],
      },
    ],
  },
  "charleston-strategy-for-beginners": {
    slug: "charleston-strategy-for-beginners",
    title: "Charleston Strategy",
    description: "What to pass, what to keep and how to think about your first Charleston.",
    intro:
      "The Charleston is the tile-passing phase at the start of an American Mahjong game, and it is where many hands are won or lost. If you have read the Charleston guide, you know the order of the passes. This guide is about the choices: which three tiles to pass, and what to keep.",
    sections: [
      {
        type: "paragraphs",
        heading: "A quick reminder of the passes",
        paragraphs: [
          "The first Charleston has three passes: right, across and left, with three tiles each time. A second Charleston, which is optional and happens only if all four players agree, goes left, across and right. After that comes the courtesy pass across the table, where each player may pass up to three tiles by agreement with their partner across. Jokers cannot be passed in any of these.",
          "On the last pass of each Charleston, a player may do a blind pass, passing tiles they have just received without looking at them, in order to get rid of tiles they do not want. Check how your group handles the blind pass, since house rules differ.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Start with an open mind",
        paragraphs: [
          "Before you pass anything, look at your rack for what you already have in numbers and suits. The goal of the first pass is not to choose a hand. It is to give away the tiles that fit the fewest possible hands and keep the ones that fit the most.",
          "A pair, or three of a kind, is almost always worth keeping, because it is a start on many lines. A single tile that matches nothing else on your rack is usually a safe tile to pass.",
        ],
      },
      {
        type: "list",
        heading: "What to keep",
        items: [
          "Jokers, which you cannot pass anyway, and which are the most useful tiles in the game.",
          "Pairs and three of a kind in the same number.",
          "Tiles that appear in several sections of the card, such as numbers that work in more than one line.",
          "Flowers, if you hold more than one, since several hands use them.",
          "Dragons and Winds, if you hold a pair or more.",
        ],
      },
      {
        type: "list",
        heading: "What to pass",
        items: [
          "Single tiles of a number or suit that your other tiles do not support.",
          "Tiles from a suit where you hold only one or two tiles.",
          "A lone Wind or Dragon, unless you are building a hand that uses them.",
          "Tiles from the sections of the card that your rack gives you no reason to pursue.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Stay flexible",
        paragraphs: [
          "It is tempting to commit to a hand after the first pass. Resist that until the end of the Charleston, because the tiles coming back to you change your options. If you pass tiles that fit one line and get tiles back that fit another, you have lost nothing.",
          "Watch what you receive. The tiles other players pass tell you a little about what they are not building. Do not read too much into a single tile, but a pattern across two or three passes is a useful clue.",
        ],
      },
      {
        type: "paragraphs",
        heading: "The optional second Charleston",
        paragraphs: [
          "The second Charleston is a chance to improve a hand that is almost there, and a chance to give away tiles you no longer need. Agree to it when your hand still has several tiles that do not belong, and decline when your hand is already close. Beginners often find the second Charleston helpful because it adds more chances to correct a poor start.",
        ],
      },
    ],
  },
  "history-of-american-mahjong": {
    slug: "history-of-american-mahjong",
    title: "History of American Mahjong",
    description: "How a Chinese game became American Mahjong, and what the National Mah Jongg League does.",
    intro:
      "American Mahjong has a story of its own. The game came to the United States in the early twentieth century, grew into a craze in the 1920s, and settled into the form that players know today with the work of the National Mah Jongg League. Here is a short outline of how that happened.",
    sections: [
      {
        type: "paragraphs",
        heading: "From China to the United States",
        paragraphs: [
          "Mahjong is a Chinese game, and it spread widely in China in the nineteenth century. It reached the United States in the early 1920s, when sets were imported and sold, and rule books began to appear. For a few years the game was a fashion, played in homes and clubs across the country.",
          "At that time there was no single set of rules. Different books and different groups played in different ways, and a player from one town could find the game at another table quite different.",
        ],
      },
      {
        type: "paragraphs",
        heading: "The need for standard rules",
        paragraphs: [
          "As the game spread, players wanted a common set of rules so that they could play together. In 1937 a group of players in New York formed the National Mah Jongg League to standardize the game. The League has worked on that task ever since.",
          "The spelling 'Mah Jongg' is the one the League uses, and you will see it on the card and in many club names. 'Mahjong' and 'mah-jongg' are spellings used by other groups and publishers.",
        ],
      },
      {
        type: "paragraphs",
        heading: "The annual card",
        paragraphs: [
          "The League's best-known contribution is the yearly card of hands. Instead of letting players build any hand they like, the card lists the hands that count in a given year, and the list changes every year. That is why American Mahjong keeps its character: players can never rely on last year's habits. It is also why the card is sold each spring and why groups ask which year's card you use.",
          "The League also publishes its rules, and many groups turn to them when they disagree about a play.",
        ],
      },
      {
        type: "paragraphs",
        heading: "A game for gathering",
        paragraphs: [
          "Over the decades American Mahjong became a social game. It has been played in homes, at synagogues and Jewish community centers, in senior centers and at libraries, and in recent years it has found a new audience among younger players, who play at cafes, breweries and in open play groups.",
          "Today you will find classes, open play and leagues in cities all over the country. If you would like to try it, you can find a group near you.",
        ],
      },
    ],
  },
  "american-mahjong-faq": {
    slug: "american-mahjong-faq",
    title: "Frequently Asked Questions",
    description: "Short answers to the questions new players ask most.",
    intro:
      "Here are quick answers to the questions that new players ask most often. Each answer is short, and the longer guides in this section go into more detail.",
    sections: [
      {
        type: "paragraphs",
        heading: "How many tiles are in an American Mahjong set?",
        paragraphs: [
          "There are 152 tiles: 108 suited tiles (Bams, Craks and Dots, numbered 1 to 9, four of each), 16 Winds, 12 Dragons, 8 Flowers and 8 jokers.",
        ],
      },
      {
        type: "paragraphs",
        heading: "How many people play?",
        paragraphs: [
          "Four players sit at a table. Some groups play with three when a fourth cannot come, using house rules, but the standard game is for four.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Do I need the card?",
        paragraphs: [
          "Yes. The card lists the hands you can win with, and you cannot play a real game without one. Most classes provide cards or tell you where to buy one. Make sure it is the card for the year your group is using.",
        ],
      },
      {
        type: "paragraphs",
        heading: "How long does a game take?",
        paragraphs: [
          "A game among experienced players often takes from twenty minutes to an hour, depending on how quickly the hand comes together. Beginners play more slowly, and a class game may take longer because players explain each step.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Is American Mahjong hard to learn?",
        paragraphs: [
          "It takes a few sessions to feel comfortable. The tiles are simple, but the card has many hands, and the Charleston is a new idea. Most people find that playing a few times with a friendly group is enough to get started, and that the game is enjoyable long before they have mastered it.",
        ],
      },
      {
        type: "paragraphs",
        heading: "What is the Charleston?",
        paragraphs: [
          "The Charleston is the tile-passing phase at the start of the game. Each player passes three tiles to the right, across the table and to the left, and may continue with a second Charleston and a courtesy pass. It lets you shape your hand before play begins.",
        ],
      },
      {
        type: "paragraphs",
        heading: "What do jokers do?",
        paragraphs: [
          "A joker can stand in for any tile in a set of three or more identical tiles. It cannot be used in a pair or a single tile, and it cannot be passed in the Charleston. Some hands on the card are jokerless.",
        ],
      },
      {
        type: "paragraphs",
        heading: "What is the NMJL?",
        paragraphs: [
          "The National Mah Jongg League is the organization that publishes the annual card of hands, and whose rules most American groups follow. It was founded in New York in 1937.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Can I play American Mahjong online?",
        paragraphs: [
          "Yes. There are websites and apps that let you play, and some groups play over video calls. The rules are the same, and you still need the card. Playing at a table with other people is the best way to learn, but online games are useful for practice.",
        ],
      },
      {
        type: "paragraphs",
        heading: "How is it different from Chinese or Japanese mahjong?",
        paragraphs: [
          "American Mahjong uses a yearly card, jokers and the Charleston, and you cannot call a discard for a sequence. Chinese and Riichi mahjong have different tile sets, different winning hands and different scoring. The guide on the differences explains each one.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Do I need to bring my own set?",
        paragraphs: [
          "Usually not. Classes and most open play groups provide sets. If a listing asks you to bring one, it will say so. You do not need to buy a set before you have played a few times.",
        ],
      },
      {
        type: "paragraphs",
        heading: "How do I find a group near me?",
        paragraphs: [
          "Browse the cities and states on this site for clubs, classes and open play, and read each listing for the schedule and how to join. Many groups welcome beginners, and many classes run in series, so check the dates.",
        ],
      },
      {
        type: "paragraphs",
        heading: "What should a beginner do first?",
        paragraphs: [
          "Read the beginner guide, then find a beginner class near you. Learn the tiles and the card with a teacher, play a practice game, and then try open play.",
        ],
      },
    ],
  },
};
