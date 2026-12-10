import type { LearnTopic, LearnTopicMeta } from "@/content/learn";

// Eight more Learn guides (2026-12-10), after the nine in learn-extra.ts. Same rules: plain English, nothing about a specific year's
// card (it changes every year), and anything that varies between groups is said to vary. The prices in the cost guide are summaries of
// the sessions listed on this site on 2026-12-10, not quotes.
export const MORE_META: LearnTopicMeta[] = [
  {
    slug: "american-mahjong-tiles-explained",
    title: "The Tiles, Explained",
    seoTitle: "American Mahjong Tiles Explained: Names, Suits and Jokers",
    description: "Every kind of tile in an American Mahjong set, what it is called and how to recognize it.",
    seoDescription:
      "American Mahjong tiles explained: Bams, Craks and Dots, Winds, Dragons, Flowers and jokers, what Soap is, how the 152 tiles add up and how to tell them apart.",
  },
  {
    slug: "nmjl-card-sections-explained",
    title: "The Card's Sections, Explained",
    seoTitle: "NMJL Card Sections Explained: 2468, Quints, 369 and More",
    description: "What each section of the National Mah Jongg League card asks for, and how beginners can use it.",
    seoDescription:
      "The sections of the NMJL card explained: 2468, Like Numbers, Quints, Consecutive Run, 13579, Winds-Dragons, 369, Singles and Pairs, and the year hands.",
  },
  {
    slug: "american-mahjong-lesson-costs",
    title: "What Lessons and Play Cost",
    seoTitle: "How Much Do American Mahjong Lessons and Open Play Cost?",
    description: "Typical prices for a class, an open play night, a league and a tournament, from the sessions we list.",
    seoDescription:
      "What American Mahjong costs: typical prices for a beginner class, an open play night, a league and a tournament, from sessions listed here, and what is free.",
  },
  {
    slug: "how-to-find-a-mahjong-group",
    title: "How to Find a Group",
    seoTitle: "How to Find an American Mahjong Group Near You",
    description: "Where groups meet, how to search for them and what to do if there is none nearby.",
    seoDescription:
      "How to find an American Mahjong group near you: the places that host play, how to search, which questions to ask, and what to do if nothing meets in your area.",
  },
  {
    slug: "practice-american-mahjong-at-home",
    title: "Practicing at Home",
    seoTitle: "How to Practice American Mahjong at Home, Alone or Online",
    description: "Short exercises that help between classes, with or without a set.",
    seoDescription:
      "How to practice American Mahjong at home: tile drills, reading the card, solo practice hands, playing online and a simple weekly routine for beginners.",
  },
  {
    slug: "american-mahjong-strategy-tips",
    title: "Strategy Tips",
    seoTitle: "American Mahjong Strategy Tips for Beginners and Improvers",
    description: "Habits that win more hands: staying flexible, reading the table and defending.",
    seoDescription:
      "American Mahjong strategy tips: choose flexible hands, use the Charleston well, read discards and exposures, defend when someone is close and keep your jokers.",
  },
  {
    slug: "calling-and-exposures-explained",
    title: "Calling and Exposures",
    seoTitle: "Calling a Discard in American Mahjong: Exposures Explained",
    description: "When you may call a discard, what an exposure is and how joker exchanges work.",
    seoDescription:
      "Calling a discard in American Mahjong explained: what an exposure is, what you may call for, what happens when two players call, and how to exchange a joker.",
  },
  {
    slug: "american-mahjong-leagues-and-tournaments",
    title: "Leagues and Tournaments",
    seoTitle: "American Mahjong Leagues and Tournaments: What to Expect",
    description: "How leagues and one-day tournaments work, and how to join your first one.",
    seoDescription:
      "How American Mahjong leagues and tournaments work: weekly league nights, one-day events, fees, skill levels, what to bring and how to prepare for your first.",
  },
];

export const MORE_TOPICS: Record<string, LearnTopic> = {
  "american-mahjong-tiles-explained": {
    slug: "american-mahjong-tiles-explained",
    title: "The Tiles, Explained",
    description: "Every kind of tile in an American Mahjong set, what it is called and how to recognize it.",
    intro:
      "A first look at an American Mahjong set can be confusing: some tiles show numbers, some show pictures, some seem to show nothing at all. Once you know the names, the set is simple. This guide goes through every kind of tile, so that the card and the table talk make sense.",
    sections: [
      {
        type: "paragraphs",
        heading: "The numbers: three suits",
        paragraphs: [
          "There are three suits, each numbered 1 to 9, with four copies of every number. That makes 36 tiles in each suit and 108 in all.",
          "Bams (short for Bamboos) show bamboo sticks, and you count the sticks to read the number. The 1 Bam is a special case: it shows a bird instead of a single stick. Craks (short for Characters) show a Chinese character for 'ten thousand' with a number above it, and the number is usually the part you read first. Dots, also called Circles, show round discs, and you count them.",
          "Some sets add Western numerals to the Craks and Dots to make them easier to read, but sets differ, so give yourself a few games before you expect to read every tile at a glance.",
        ],
      },
      {
        type: "paragraphs",
        heading: "The Winds",
        paragraphs: [
          "There are four Winds: North, East, West and South, with four copies of each, for 16 tiles. They are marked with a letter or a character, depending on the set. On the card they are written as N, E, W and S.",
        ],
      },
      {
        type: "paragraphs",
        heading: "The Dragons and 'Soap'",
        paragraphs: [
          "There are three Dragons: Red, Green and White, four of each, for 12 tiles. The Red Dragon is usually drawn in red and the Green Dragon in green. The White Dragon is the odd one: in many sets it is a blank tile with a frame, and players call it Soap because it looks like a bar of soap. On the card it often appears as a zero.",
          "The Dragons are linked with the suits by color, and the card uses the link in some hands. Red goes with Craks, Green with Bams, and White, or Soap, with Dots. If you are unsure which Dragon belongs where, a beginner class will drill it until it is automatic.",
        ],
      },
      {
        type: "paragraphs",
        heading: "The Flowers",
        paragraphs: [
          "An American set has eight Flower tiles, usually with pictures of flowers or plants. In the American game, all the Flowers are interchangeable: any Flower counts as any other. On the card they are written as F. Some hands ask for a pair of Flowers and some for a group of four.",
        ],
      },
      {
        type: "paragraphs",
        heading: "The jokers",
        paragraphs: [
          "There are eight jokers, marked with the word 'Joker' or a picture. A joker can stand for any tile in a group of three or more identical tiles, which makes it the most useful tile in the game. It cannot be used in a pair or as a single tile, and it cannot be passed in the Charleston. You will learn more about how they behave in the jokers guide.",
        ],
      },
      {
        type: "list",
        heading: "How the 152 tiles add up",
        items: [
          "Bams, Craks and Dots: 108 tiles",
          "Winds: 16 tiles",
          "Dragons: 12 tiles",
          "Flowers: 8 tiles",
          "Jokers: 8 tiles",
          "Total: 152 tiles",
        ],
      },
      {
        type: "paragraphs",
        heading: "How to learn them faster",
        paragraphs: [
          "Sort a set into piles by kind and say the names aloud: 'three Bam, five Crak, Soap.' Then deal yourself 14 tiles and sort them the way you would on a rack, with the suits together and the Winds and Dragons at one end. After two or three practice sessions the tiles stop looking like symbols and start looking like a hand.",
        ],
      },
    ],
  },
  "nmjl-card-sections-explained": {
    slug: "nmjl-card-sections-explained",
    title: "The Card's Sections, Explained",
    description: "What each section of the National Mah Jongg League card asks for, and how beginners can use it.",
    intro:
      "The National Mah Jongg League card is divided into sections, and each section is a family of hands that share an idea. The hands change from year to year, but most of the sections come back under the same names. This guide explains what each one usually asks for, so that you can find your way around a new card in a few minutes.",
    sections: [
      {
        type: "paragraphs",
        heading: "How to use this guide",
        paragraphs: [
          "Think of each section as a theme. Once you know the theme, you can look at your rack after the Charleston and see which sections fit. The details of any one hand, including its value and whether it can be exposed, are on the card itself, and the card for your year is the only authority. If you have not read it yet, start with the guide on how to read the card.",
        ],
      },
      {
        type: "glossary",
        heading: "The sections, one by one",
        terms: [
          {
            term: "The year hands",
            definition:
              "Most cards have a section built around the year, using its digits, with the White Dragon standing for a zero. The pattern changes with the card, so it is worth reading these hands closely each January even if you played the last year's version for months.",
          },
          {
            term: "2468",
            definition:
              "Hands made from even numbers: 2s, 4s, 6s and 8s, in groups of pairs, pungs and kongs, often in one suit or in several. If your rack is full of even numbers after the Charleston, this is the place to look.",
          },
          {
            term: "Any Like Numbers",
            definition:
              "Hands that repeat the same number across the three suits, for example the same number in a group in each suit, plus other groups. They suit a rack that has the same number in different suits.",
          },
          {
            term: "Quints",
            definition:
              "Hands that include five identical tiles, a group called a quint. Because there are only four of each tile, a quint always needs at least one joker. These hands are worth a lot, and they rely on you holding jokers.",
          },
          {
            term: "Consecutive Run",
            definition:
              "Hands built from numbers in order, such as a run of five numbers in a row, in one suit or in several. Pay attention to which numbers must match and which can change.",
          },
          {
            term: "13579",
            definition: "Hands made from odd numbers: 1s, 3s, 5s, 7s and 9s, arranged in various groups and suits.",
          },
          {
            term: "Winds-Dragons",
            definition:
              "Hands that use the Winds and Dragons, often along with a few numbers. A rack with several Winds or Dragons after the Charleston points here.",
          },
          {
            term: "369",
            definition: "Hands made from the numbers 3, 6 and 9, in different arrangements across the suits.",
          },
          {
            term: "Singles and Pairs",
            definition:
              "Hands built from pairs and single tiles, not from groups of three or more. They are usually concealed and worth more, and since jokers cannot stand in for a pair or a single, they are among the hardest to complete.",
          },
        ],
      },
      {
        type: "paragraphs",
        heading: "Where beginners usually start",
        paragraphs: [
          "Look for hands that need groups of three or more, because jokers can fill gaps in those groups. Hands marked as exposed are easier for a beginner, because calling a discard to complete a group moves you along faster. Leave the concealed hands and the Singles and Pairs section for later, once you are comfortable with the Charleston and with counting your tiles.",
          "Also keep two or three possible hands in mind at the start, not one. A rack that fits two sections gives you more ways to improve with every draw.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Learning a new card each year",
        paragraphs: [
          "When a new card arrives, read it section by section, and mark the hands that look easy for you. Play a few games with the card in front of you before you try to play from memory. Most groups hold a short session to go over the new card together, and players are glad to share what they have noticed.",
        ],
      },
    ],
  },
  "american-mahjong-lesson-costs": {
    slug: "american-mahjong-lesson-costs",
    title: "What Lessons and Play Cost",
    description: "Typical prices for a class, an open play night, a league and a tournament, from the sessions we list.",
    intro:
      "Cost is one of the first questions new players ask, and the honest answer is that it varies a lot: libraries and community centers may charge nothing, a private lesson in a studio costs more, and a one-night event at a brewery or a restaurant falls in between. To give you a realistic picture, we looked at the prices listed on the sessions on this site.",
    sections: [
      {
        type: "paragraphs",
        heading: "The short answer",
        paragraphs: [
          "Based on the sessions listed on this site in December 2026, a beginner lesson that has a price listed usually costs between about $40 and $70 per person per session, with a middle value around $50. Open play nights that have a price usually cost between about $10 and $25, with a middle value near $18. Tournaments are higher, with a middle value near $65. These are summaries of the prices people have posted, not offers, so check the listing for the one you want.",
          "Many sessions list no price at all, and a number of library, senior center and community center programs are free or cost only a small registration fee.",
        ],
      },
      {
        type: "list",
        heading: "What you may pay for",
        items: [
          "A class or a series. Beginner series are often sold as a set of weeks, so the price for the whole series is higher than the price of a single session. Some include the card and the use of a set.",
          "Open play. A drop-in game may be free in a library or community center, or have a small fee at a studio, a restaurant or a shop. Some JCCs charge members less than non-members.",
          "A league. A league runs for several weeks, with a fee for the season, and sometimes prizes. League fees are usually higher than a single night of open play.",
          "A tournament. A one-day event costs more and may include lunch or a prize. Some are fundraisers, where part of the fee goes to charity.",
          "The card. The National Mah Jongg League sells a new card every year. Many classes include one in the fee, and others ask you to buy your own.",
          "A set, if you decide to buy one. Most classes and open play groups provide sets, so you do not need one to start.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Ways to spend less",
        paragraphs: [
          "Start with a free or low-cost program. Public libraries, senior centers and parks and recreation departments often run beginner classes or open play for little or nothing. Ask about member rates at a JCC or a community center. Look for a series that includes the card and the use of a set. And wait to buy a set until you have played a few times and know what you like.",
          "Be wary of a price that seems very high for what is offered, and read the description to see what is included: the number of sessions, the length of each one, the card and the equipment.",
        ],
      },
      {
        type: "paragraphs",
        heading: "How to compare listings",
        paragraphs: [
          "Divide the price of a series by the number of sessions to compare it with a single class. Check whether the fee is per person or per table. And check the date: prices change from season to season, so a listing from an earlier year is only a rough guide. The listings on this site show each group's own price when the group publishes one, with a link to its page.",
        ],
      },
    ],
  },
  "how-to-find-a-mahjong-group": {
    slug: "how-to-find-a-mahjong-group",
    title: "How to Find a Group",
    description: "Where groups meet, how to search for them and what to do if there is none nearby.",
    intro:
      "American Mahjong groups are everywhere, but they do not always advertise themselves well. Many meet in libraries, community centers or the back room of a shop and are known mostly by word of mouth. Here is how to find one, and what to do if there is none close to you.",
    sections: [
      {
        type: "list",
        heading: "Where groups meet",
        items: [
          "Public libraries, which often host open play or a beginner class and list it on their event calendar.",
          "Jewish community centers (JCCs), which run classes and drop-in play, often open to non-members too, sometimes at a different price.",
          "Senior centers and parks and recreation departments, which offer classes and weekly play.",
          "Synagogues, churches and other community groups, which run social groups and classes.",
          "Shops, studios, cafes, restaurants and breweries, which host lessons and open play on a set night.",
          "Private clubs and leagues, which may be open to new members after a lesson or a trial night.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Search in this order",
        paragraphs: [
          "Start with the cities and states on this site: each listing says what the group offers, where and when it meets, and links to its own page. Look at the city nearest you and at the nearby towns, since many groups draw players from several towns.",
          "Then search the calendar of your local library, JCC and recreation department for 'mahjong' or 'mah jongg'. Search an event site such as Eventbrite or Meetup for your town. Ask at a local game shop or a gift shop that sells sets. And ask friends: someone you know probably plays, or knows someone who does.",
        ],
      },
      {
        type: "list",
        heading: "Questions to ask before you go",
        items: [
          "Do you play American Mahjong with the National Mah Jongg League card?",
          "Is there a beginner class, or do players need to know the game already?",
          "Do you provide sets and cards, or should I bring my own?",
          "What does it cost, and do I need to register?",
          "How many players usually come, and is there a regular time?",
        ],
      },
      {
        type: "paragraphs",
        heading: "If there is no group near you",
        paragraphs: [
          "Try a group in a neighboring town, or an online game, to learn the basics. Then think about starting your own: ask a library or a community center for a room, post a notice, and invite a few friends. The guide to hosting a mahjong night walks through the details. A table of four is all you need to start.",
          "If you start a group, give it a page of its own, even a simple one with the day, the place and the style of play: groups with a page we can check can be added to the listings.",
        ],
      },
    ],
  },
  "practice-american-mahjong-at-home": {
    slug: "practice-american-mahjong-at-home",
    title: "Practicing at Home",
    description: "Short exercises that help between classes, with or without a set.",
    intro:
      "A class or an open play night is where you learn the game, but a little practice between sessions makes a big difference. Reading the card and recognizing tiles are skills, and skills improve with short, regular repetition. Here are exercises you can do at home, with a set or without.",
    sections: [
      {
        type: "list",
        heading: "Without a set",
        items: [
          "Read the card. Pick three hands and say aloud what each one asks for: how many groups, which suits and numbers, whether it can be exposed.",
          "Learn the notation. Write out three hands in your own words, then check them against the card.",
          "Review the guides on terms, the Charleston and jokers until the words feel natural.",
          "Play online. There are websites and apps for American Mahjong, and some groups play over video. You still need the card, and the rules are the same as at a table.",
        ],
      },
      {
        type: "list",
        heading: "With a set",
        items: [
          "Sort and name. Spread the tiles out, sort them by kind and say each name aloud. Do it until you stop having to think.",
          "Build a hand. Choose a line on the card and lay out the tiles for it, using jokers where they are allowed. Notice which tiles are the same and which are different.",
          "Deal yourself a hand. Deal 14 tiles and sort them. Find the two or three card lines that fit best and decide which tiles you would pass in the Charleston.",
          "Draw and discard. Play a solo round: draw a tile, decide what to discard, and keep going for ten turns. Ask yourself why you kept or threw each tile.",
        ],
      },
      {
        type: "paragraphs",
        heading: "A simple weekly routine",
        paragraphs: [
          "Ten minutes a day is enough. Spend two days on the tiles and the notation, two days on building hands, two days on dealing and Charleston practice, and one day off. After a month you will notice that you find card lines faster and count your tiles without thinking about it.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Practice with other people",
        paragraphs: [
          "Practice is useful, but nothing replaces playing with other people. Take your notes to your next class and ask about the hands that confused you. Most players like to explain a hand, and what you learn that way sticks.",
        ],
      },
    ],
  },
  "american-mahjong-strategy-tips": {
    slug: "american-mahjong-strategy-tips",
    title: "Strategy Tips",
    description: "Habits that win more hands: staying flexible, reading the table and defending.",
    intro:
      "Once you know the rules, the next step is to play better, and the best players share a few habits. None of these tips is a rule; they are ways of thinking that improve your chances of completing a hand and of avoiding giving away one for someone else.",
    sections: [
      {
        type: "list",
        heading: "Build your hand",
        ordered: true,
        items: [
          "Keep options open. Start with two or three card lines that fit your rack, and let the draws decide. Do not commit after the first pass of the Charleston.",
          "Value the tiles that fit several lines. A pair or a pung that works in more than one hand is worth more than a single that works in one.",
          "Keep your jokers. They are the most flexible tiles and cannot be passed. Use them to complete groups, not to fill in tiles you could draw naturally.",
          "Think about what you need and how many are left. Count the tiles you can see in discards and exposures, and give up on a hand when the tiles you need are gone.",
          "Use the Charleston well. Pass the tiles that fit your plans least, and watch what you receive for clues about what others are not building.",
          "Be careful with exposures. Calling a discard speeds up your hand but tells the table what you are building and limits your choices.",
        ],
      },
      {
        type: "list",
        heading: "Read the table",
        items: [
          "Watch the discards. A player who throws a tile has probably not been building a hand that needs it.",
          "Watch the exposures. An exposed group shows which sections the player might be in, and which tiles they may want.",
          "Notice who is close. A player who has exposed several groups, or who has stopped discarding quickly, may be one tile from winning.",
          "Pay attention to the wall. When few tiles are left, the chance of a draw rises, and your choices should change.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Defend when you must",
        paragraphs: [
          "If another player looks close to winning and your own hand is far from finished, switch to defense. Do not discard a tile that would complete a visible exposure, and throw tiles that have already been discarded or that fit no exposed group. A defensive discard costs you a little speed, and it can save you a lot.",
          "In many groups the player who discards the winning tile pays extra, so it is worth the effort to avoid being that player.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Play at a good pace",
        paragraphs: [
          "Decide on your discard while the previous player is thinking, and be ready to call quickly when you want a tile. A smooth pace keeps the game enjoyable and helps you think more clearly, since you are used to deciding fast. When you are new, ask the table for patience, and expect to speed up with practice.",
        ],
      },
    ],
  },
  "calling-and-exposures-explained": {
    slug: "calling-and-exposures-explained",
    title: "Calling and Exposures",
    description: "When you may call a discard, what an exposure is and how joker exchanges work.",
    intro:
      "Calling a discard is one of the most important moves in American Mahjong, and one of the easiest to get wrong. This guide explains what an exposure is, what you may call a discard for, what happens when two players want the same tile, and how a joker can be exchanged. House rules differ on small points, so use this as a guide, and ask your group how it handles them.",
    sections: [
      {
        type: "paragraphs",
        heading: "What an exposure is",
        paragraphs: [
          "An exposure is a group of identical tiles, such as a pung of three, a kong of four or a quint of five, laid face up on your rack's ledge. You make an exposure by calling a discard that completes the group, or by exposing tiles you already hold. Exposed tiles are visible to everyone and cannot be taken back, so they tell the table what you are building.",
          "A hand marked as concealed on the card cannot have any exposures until you win, apart from the final tile you take to go out.",
        ],
      },
      {
        type: "list",
        heading: "What you may call a discard for",
        items: [
          "To complete a group of three or more identical tiles, which you then expose, using jokers where the hand allows them.",
          "To win, which means completing your whole hand with the discarded tile. This is allowed even for a concealed hand.",
          "You may not call a discard for a pair or a single tile unless that tile wins the game, and you may not call one to form a sequence of consecutive numbers as you might in other mahjong games.",
        ],
      },
      {
        type: "paragraphs",
        heading: "When to call",
        paragraphs: [
          "Call as soon as the tile is discarded, before the next player draws, and say clearly what you are calling: 'Call' or 'Mah Jongg.' After you call, you show the group you are completing, take the tile, expose the group, and then discard to bring your hand back to the right number of tiles.",
          "A call that you cannot support, such as calling for a pair, is a mistake. Many groups treat it as a dead hand, so be sure before you call.",
        ],
      },
      {
        type: "paragraphs",
        heading: "When two players call at once",
        paragraphs: [
          "If one player calls to win and another calls to expose, the player calling Mah Jongg takes the tile. If two players call to expose the same tile, the player who would come first in turn takes it. Groups apply the details slightly differently, so check the rules your table follows.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Jokers and exposures",
        paragraphs: [
          "A discarded joker cannot be called: once a joker is discarded, it stays out of play. A joker in an exposure, however, can be exchanged. If you hold the natural tile that the joker stands for, you may take the joker from the exposure on your turn and put your tile in its place. The joker is then yours to use. This is one of the main reasons to watch exposures: a joker on the table may be yours for the taking.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Common mistakes",
        paragraphs: [
          "The most common mistakes are calling for a tile you cannot use, calling too late, exposing a group that fits no hand on the card, and forgetting to discard after a call. If you are not sure about any of these, ask before you play the tile. Most tables are patient with beginners.",
        ],
      },
    ],
  },
  "american-mahjong-leagues-and-tournaments": {
    slug: "american-mahjong-leagues-and-tournaments",
    title: "Leagues and Tournaments",
    description: "How leagues and one-day tournaments work, and how to join your first one.",
    intro:
      "When you are comfortable at an open table, a league or a tournament is a good next step. Both add a little structure and some friendly competition to a game you already enjoy. This guide explains how each one works and how to prepare.",
    sections: [
      {
        type: "paragraphs",
        heading: "Leagues",
        paragraphs: [
          "A league is a series of games played over several weeks, usually on the same night at the same place. Players keep their scores from week to week, and the person with the best total at the end may win a prize. Many leagues meet at a restaurant, a brewery or a studio, and some are run by a club or a community center. The fee covers the whole season, and some leagues are for players who already know the game.",
          "Some leagues have levels for newer and more experienced players, which makes them a good way to meet regular partners at your own pace.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Tournaments",
        paragraphs: [
          "A tournament is usually a one-day event with several rounds of play. Players move between tables, and the scores are added up at the end. Many tournaments are fundraisers for a school, a synagogue or a charity, and they often include lunch and a raffle. They are social events as much as contests. Fees are higher than for open play: based on the sessions we list, the middle value is around $65, and the range is wide.",
        ],
      },
      {
        type: "list",
        heading: "How to prepare",
        items: [
          "Read the description for the level, the format and the rules. Some events follow the National Mah Jongg League's rules closely, and others use house rules.",
          "Bring the current card, and a set only if the event asks for one.",
          "Arrive early to register and find your table.",
          "Practice the pace of play. Tournament tables expect decisions to be made promptly.",
          "Take it lightly. Scores matter less than meeting people and learning from better players.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Finding one",
        paragraphs: [
          "Leagues and tournaments appear in the listings on this site when a group publishes them: look for the word 'league' or 'tournament' in a group's schedule or in its events. Ask the clubs near you what they run, and subscribe to the newsletters of the libraries, JCCs and shops that host play. If you cannot find one, ask a host whether they would run one: a few weeks of league nights are not hard to organize.",
        ],
      },
    ],
  },
};
