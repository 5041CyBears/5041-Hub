// Business and Fundraising. Money, donation and sponsor rules: Program Handbook 2026-27.
window.TRAINING_LESSON = {
  certificateTitle: "Business & Fundraising",
  goals: [
    "Explain what the team spends money on.",
    "Know who can make a promise about money.",
    "Ask a business for support, politely and clearly.",
    "Use a sponsor's money and name properly.",
    "Thank people in a way that they remember."
  ],

  lessons: [
    {
      id: "why", title: "What it takes to run a team", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Build", html: "Robot parts, tools, material, spare parts" },
          { title: "Compete", html: "Registration, travel, food, hotels" },
          { title: "Learn", html: "Training, software, prototypes" },
          { title: "Share", html: "Outreach, printing, shirts" }
        ] },
        { type: "text", html: "<p>The money comes from sponsors, donations, grants and fundraisers. Donations to our team go through the <strong>West Branch Robotics Booster Club</strong>.</p>" },
        { type: "sort", id: "why-1", prompt: "Is it a need that you could explain to a sponsor?", bins: ["Yes, clear", "Too vague"],
          items: [
            { text: "“$600 for a spare set of drive motors”", bin: 0, why: "They can picture it." },
            { text: "“Money for robot stuff”", bin: 1, why: "What stuff, and why?" },
            { text: "“Hotel rooms so that 20 students can compete”", bin: 0, why: "It says who it helps." },
            { text: "“Any amount would be great”", bin: 1, why: "People give more easily when they know what it's for." }
          ], explain: "Tie the money to something that students will do." },
        { type: "text", html: "<h3>What a real year costs</h3><p>In 2025–26 our program spent about <strong>$38,000</strong>. Some of the big pieces:</p>" },
        { type: "cards", items: [
          { title: "Regional events", html: "$6,000 for the Iowa Regional, and $3,000 for a second event" },
          { title: "Hotels for regionals", html: "About $5,500" },
          { title: "One FRC robot", html: "About $7,800 in parts, if you bought it all new" },
          { title: "LEGO League", html: "Registrations, hubs, shirts and a hotel for state" }
        ] },
        { type: "question", id: "why-2", prompt: "Look at that list. Which one surprises most people, and makes a good story for a sponsor?",
          options: [
            { text: "It costs $6,000 just to enter one event", correct: true },
            { text: "Robots need motors", why: "Most people would guess that." },
            { text: "We buy pizza sometimes", why: "It's true, but it won't make them want to help." }
          ], explain: "“Your $500 pays for one-twelfth of our spot at the Iowa Regional.” Now they can picture it." },
        { type: "question", id: "why-3", prompt: "The team has $1,000 left. You could buy a new robot part that would be nice to have, or the spare motors on your risk list. How do you decide?",
          options: [
            { text: "Ask which one the team would miss most at a competition", correct: true },
            { text: "Buy the new part, because it's more fun", why: "A broken robot isn't much fun." },
            { text: "Split it in half", why: "You might not be able to buy either one." }
          ], explain: "A budget is a list of what matters most." }
      ]
    },
    {
      id: "rules", title: "Who can say yes", minutes: 6,
      blocks: [
        { type: "note", warning: true, title: "Students ask. Adults approve.", html: "<p>A mentor or the booster club has to approve any promise about money, taxes or where a logo will go.</p>" },
        { type: "sort", id: "rules-1", prompt: "Can you do it yourself, or do you need an adult's approval first?", bins: ["Do it", "Ask first"],
          items: [
            { text: "Write a first draft of a letter", bin: 0, why: "Have it checked before you send it." },
            { text: "Promise a sponsor the biggest spot on the robot", bin: 1, why: "Logo spots depend on the level and the space." },
            { text: "Tell someone that their gift is tax-deductible", bin: 1, why: "That's a legal claim. Let an adult answer." },
            { text: "Tell a business what our team does", bin: 0, why: "That's your story. Tell it well!" },
            { text: "Take a check home to keep it safe", bin: 1, why: "Money goes to an adult right away." }
          ], explain: "If it's a promise or it's money, get an adult." },
        { type: "question", id: "rules-2", prompt: "A shop owner says, “I'll give you $500 if you put our logo on the front of the robot.” What's the best reply?",
          options: [
            { text: "“Thank you! Let me check with our mentor, and we'll get back to you by Friday.”", correct: true },
            { text: "“Deal!”", why: "At $500, the promise is their name on the pit banner and a large sticker. The spot isn't yours to choose." },
            { text: "“I don't know. You'd have to ask someone else.”", why: "That leaves the work to them. Offer to follow up." }
          ], explain: "Be warm, don't promise, and give a day." },
        { type: "question", id: "rules-3", prompt: "At a sale, you have $80 in cash at the end. What do you do?",
          options: [
            { text: "Count it with an adult, write down the total and hand it over", correct: true },
            { text: "Keep it safe until the next meeting", why: "It could get lost, and then people have to wonder." },
            { text: "Use some of it to buy food for the helpers", why: "It belongs to the team." }
          ], explain: "Two people and a written total protect you, too." },
        { type: "question", id: "rules-4", prompt: "A donor wants to give a used machine. What do you say?",
          options: [
            { text: "“Thank you! Our mentors need to check that we can use it safely.”", correct: true },
            { text: "“Yes, we'll take anything!”", why: "We may not have the space, the power or the guards." },
            { text: "“No thanks, we need money.”", why: "It might be exactly what we need." }
          ], explain: "Gifts of parts and tools also need approval." }
      ]
    },
    {
      id: "ways", title: "How we raise it", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Fall sponsor drive", html: "We send over 100 letters and emails to businesses in West Branch and Tipton." },
          { title: "Honey Den candy", html: "Students sell candy mixes from a local store. In the 2025–26 season we sold over $2,500, and almost half came to us." },
          { title: "Hoover Hometown Days", html: "Our dunk tank raised $988 in 2025. We bring the robot too." },
          { title: "Concessions", html: "We ran the stand at 23 middle school basketball games, and made about $1,000." },
          { title: "Grants", html: "Companies and foundations that support STEM." }
        ] },
        { type: "calc", title: "What will a candy sale bring in?",
          intro: "Our share is close to half. Try some numbers.",
          inputs: [
            { id: "n", label: "Students selling", min: 5, max: 100, step: 1, value: 40, unit: "" },
            { id: "s", label: "Each one sells", min: 5, max: 100, step: 5, value: 30, unit: "$" },
            { id: "p", label: "Our share", min: 10, max: 100, step: 5, value: 50, unit: "%" }
          ],
          outputs: [
            { label: "Total sales", unit: "dollars", calc: (v) => v.n * v.s },
            { label: "For the team", unit: "dollars", calc: (v) => v.n * v.s * v.p / 100 }
          ],
          say: (v) => "That's " + (v.n * v.s * v.p / 100 / 6000 * 100).toFixed(0) + "% of a $6,000 regional.",
          note: "Ask a mentor for this year's exact share." },
        { type: "question", id: "ways-1", prompt: "A candy sale and a sponsor letter take the same evening. Which is better?",
          options: [
            { text: "Both. They reach different people, and one bad year for either won't sink us", correct: true },
            { text: "Candy, because everyone likes candy", why: "It's great, but it can't pay for everything." },
            { text: "Letters, because one “yes” can be $1,000", why: "They can. Most answers are no, though." }
          ], explain: "A team that depends on one big sponsor is one “no” away from trouble." },
        { type: "sort", id: "ways-2", prompt: "What's it best at?", bins: ["Raises money", "Tells our story", "Both"],
          items: [
            { text: "A dunk tank with last year's robot next to it", bin: 2, why: "People pay, then stay and ask questions." },
            { text: "Selling drinks at a basketball game", bin: 0, why: "It's steady money, but few people hear about robots." },
            { text: "Driving the robot at an elementary school", bin: 1, why: "It's free, and future members are watching." },
            { text: "A thank-you visit to a sponsor", bin: 1, why: "They'll remember it next fall." }
          ], explain: "When you plan a fundraiser, ask how it could do both." }
      ]
    },
    {
      id: "ask", title: "How to ask", minutes: 7,
      blocks: [
        { type: "order", id: "ask-1", prompt: "Reach out to a business.",
          steps: [
            "Learn what they do, and why they might care",
            "Pick one clear need",
            "Draft a short message, and have a mentor check it",
            "Send it, or visit at a quiet time",
            "Follow up once after a week or so",
            "Say thank you, whatever the answer is"
          ],
          hint: "Do your homework before you write, and check before you send.", explain: "One good message beats 50 copies of the same one." },
        { type: "cards", items: [
          { title: "Who", html: "“I'm Jo, a sophomore on CyBear Robotics, Team 5041 in West Branch.”" },
          { title: "Why them", html: "“You build machines, and that's what we're learning to do.”" },
          { title: "What", html: "“We're looking for help with the material for our robot's frame.”" },
          { title: "Next step", html: "“Could we show you our robot for 15 minutes next week?”" }
        ] },
        { type: "question", id: "ask-2", prompt: "Which first line works best?",
          options: [
            { text: "“You make parts for farm equipment. Our students are learning to machine parts too.”", correct: true },
            { text: "“Dear Sir or Madam, we are looking for donations.”", why: "It could be for anyone." },
            { text: "“We're the best robotics team in the area.”", why: "It's about us, and we can't prove it." }
          ], explain: "Show that you know who they are." },
        { type: "question", id: "ask-3", prompt: "They say, “Not this year.” What do you do?",
          options: [
            { text: "Thank them, and ask if you can send an update in the spring", correct: true },
            { text: "Explain again why they should give", why: "They've answered. Respect it." },
            { text: "Take them off the list forever", why: "“Not this year” isn't “never.”" }
          ], explain: "How you take a no decides whether there will be a yes." },
        { type: "list", title: "On a visit", items: [
          "Go with an adult, in your team shirt.",
          "Shake hands, smile and say who you are.",
          "Tell one story about what you've learned.",
          "Listen. Ask about their work.",
          "Leave one page with the team's contact details."
        ] }
      ]
    },
    {
      id: "thank", title: "Say thank you, and keep your word", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Our sponsor levels are named after famous robots. Each level gets its own thank-you, <strong>plus everything below it</strong>.</p>" },
        { type: "cards", items: [
          { title: "WALL-E, $1,000 and up", html: "Name announced at a competition" },
          { title: "JARVIS, $500–$999", html: "Name on the pit banner" },
          { title: "DROID, $250–$499", html: "A large sticker on the robot" },
          { title: "JOHNNY-5, $100–$249", html: "A small sticker on the robot" },
          { title: "SIRI, $25–$99", html: "Name on our website" },
          { title: "ROOMBA, up to $25", html: "Name on the back of our team shirt" }
        ] },
        { type: "question", id: "thank-1", prompt: "A family gives $150. What do we owe them?",
          options: [
            { text: "A small sticker on the robot, and their name on the website and the shirt", correct: true },
            { text: "A small sticker on the robot, and nothing else", why: "They also get everything from the levels below." },
            { text: "A large sticker on the robot", why: "That starts at $250." }
          ], explain: "JOHNNY-5, plus SIRI, plus ROOMBA. Write it down on the day it comes in." },
        { type: "cards", items: [
          { title: "Right away", html: "Send a thank-you that says what the gift will do." },
          { title: "In season", html: "Share photos, results and an invitation to come and see the robot." },
          { title: "At the end", html: "Send a letter with what we did and what we learned." }
        ] },
        { type: "question", id: "thank-2", prompt: "Which thank-you will a sponsor remember?",
          options: [
            { text: "“Your gift bought the bearings in our climber. Here's a photo of Mia putting them in.”", correct: true },
            { text: "“Thank you for your generous support!”", why: "It's polite, but it could be for anyone." },
            { text: "“Thanks! Will you give again next year?”", why: "Let them enjoy this one first." }
          ], explain: "Show them what they made possible. Check that you have a photo release." },
        { type: "question", id: "thank-3", prompt: "You're putting a sponsor's logo on a poster. Which file do you use?",
          options: [
            { text: "The one that the sponsor sent", correct: true },
            { text: "One from an image search", why: "It may be old or blurry." },
            { text: "A redrawn one in our red", why: "It's theirs. Don't change it." }
          ], explain: "Ask them, and have an adult approve where it goes." },
        { type: "question", id: "thank-4", prompt: "A sponsor gives money for travel. In April there's some left. Can you spend it on tools?",
          options: [
            { text: "Only if the sponsor and the booster club agree", correct: true },
            { text: "Yes, because it's all for the team", why: "It was given for a reason." },
            { text: "Yes, if nobody asks about it", why: "That would break their trust." }
          ], explain: "Use a gift for what it was given for." },
        { type: "links", title: "Our team", items: [
          { text: "Sponsor levels", url: "https://www.5041cybears.org/sponorship" },
          { text: "Our annual reports", url: "https://www.5041cybears.org/annual-reports" },
          { text: "5041 CyBears website", url: "https://www.5041cybears.org" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "why", prompt: "Who handles donations to our team?",
        options: [
          { text: "The West Branch Robotics Booster Club", correct: true },
          { text: "The student who asked for the money first", why: "Students don't hold the money." },
          { text: "<em>FIRST</em>", why: "<em>FIRST</em> runs the program, not our bank account." }
        ], explain: "Ask a mentor how to give." },
      { id: "f2", lesson: "why", prompt: "What makes a need clear?",
        options: [
          { text: "Saying what it buys, and who it helps", correct: true },
          { text: "Using a very large number to get attention", why: "It needs a reason." },
          { text: "Saying that it's urgent", why: "It may sound like bad planning." }
        ], explain: "They should be able to picture it." },
      { id: "f3", lesson: "rules", prompt: "Who approves a promise to a sponsor?",
        options: [
          { text: "An adult leader", correct: true },
          { text: "Any student in a team shirt", why: "Students can't make promises for the team." },
          { text: "The sponsor", why: "They hear the promise. They don't approve it." }
        ], explain: "Ask, then answer." },
      { id: "f4", lesson: "rules", prompt: "Someone asks whether their gift is tax-deductible. What do you say?",
        options: [
          { text: "“Let me connect you with an adult who can answer that.”", correct: true },
          { text: "“Yes, all donations to school teams are tax-deductible.”", why: "It may not be true for them." },
          { text: "“No.”", why: "You don't know that either." }
        ], explain: "It's a legal question." },
      { id: "f5", lesson: "rules", prompt: "What do you do with cash from a sale?",
        options: [
          { text: "Count it with an adult and write it down", correct: true },
          { text: "Put it in your backpack until Monday", why: "It could get lost." },
          { text: "Pay back your friends first", why: "The money isn't yours to hand out." }
        ], explain: "Hand it over the same day." },
      { id: "f6", lesson: "rules", prompt: "You drafted an email to a company. What next?",
        options: [
          { text: "Have a mentor check it", correct: true },
          { text: "Send it", why: "It speaks for the whole team." },
          { text: "Send it to 40 companies at once", why: "It would read like spam." }
        ], explain: "Then send it, and write down the date." },
      { id: "f7", lesson: "ways", prompt: "About how much of our Honey Den candy sales comes to the team?",
        options: [
          { text: "Almost half", correct: true },
          { text: "All of it", why: "The store has to buy the candy." },
          { text: "About a tenth", why: "It's much more than that." }
        ], explain: "The owner is a generous partner. Say thank you!" },
      { id: "f8", lesson: "ways", prompt: "Why do we use several ways to raise money?",
        options: [
          { text: "If one has a bad year, the others keep us going", correct: true },
          { text: "The rules say that we have to", why: "They don't." },
          { text: "So that nobody knows how much we have", why: "We publish it in our annual report." }
        ], explain: "Don't put all the candy in one basket." },
      { id: "f9", lesson: "thank", prompt: "A business gives $300. Which level is that?",
        options: [
          { text: "DROID", correct: true },
          { text: "JARVIS", why: "That starts at $500." },
          { text: "SIRI", why: "That's $25 to $99." }
        ], explain: "They get a large sticker on the robot, plus all the levels below." },
      { id: "f10", lesson: "ask", prompt: "What should you do before you contact a business?",
        options: [
          { text: "Learn what they do", correct: true },
          { text: "Decide how much they should give", why: "You don't know them yet." },
          { text: "Post about them online", why: "Wait until they've agreed." }
        ], explain: "It's the difference between a letter and spam." },
      { id: "f11", lesson: "ask", prompt: "How many things should you ask for in one message?",
        options: [
          { text: "One clear thing", correct: true },
          { text: "Everything on the list", why: "They won't know where to start." },
          { text: "None. Let them guess", why: "They won't." }
        ], explain: "Make it easy to say yes." },
      { id: "f12", lesson: "ask", prompt: "They haven't answered after a week. What's fair?",
        options: [
          { text: "One polite follow-up", correct: true },
          { text: "A message every day", why: "They'll remember you, but not fondly." },
          { text: "Going to their home", why: "Never do that." }
        ], explain: "People get busy. One reminder is kind." },
      { id: "f13", lesson: "ask", prompt: "Who goes along on a sponsor visit?",
        options: [
          { text: "An adult", correct: true },
          { text: "Nobody, to show that you're independent", why: "An adult should be with you." },
          { text: "The whole team", why: "It's too many for a small shop." }
        ], explain: "Students talk, and an adult is there." },
      { id: "f14", lesson: "thank", prompt: "What makes a great thank-you?",
        options: [
          { text: "It shows what the gift did", correct: true },
          { text: "It's long", why: "Short and real is better." },
          { text: "It asks for more", why: "Save that for later." }
        ], explain: "A photo and one sentence can be enough." },
      { id: "f15", lesson: "thank", prompt: "Can you change a sponsor's logo to match our colors?",
        options: [
          { text: "No", correct: true },
          { text: "Yes, if it looks better", why: "It's their brand." },
          { text: "Yes, if it's small", why: "The size doesn't matter." }
        ], explain: "We don't want anyone to change ours either." },
      { id: "f16", lesson: "thank", prompt: "We promised a sponsor their logo on the robot, but it's been forgotten. What do you do?",
        options: [
          { text: "Tell a mentor, fix it and let the sponsor know", correct: true },
          { text: "Wait to see whether they notice at the next event", why: "They probably will." },
          { text: "Put a bigger one on next year", why: "We promised it for this year." }
        ], explain: "We do what we said we'd do." }
    ]
  }
};
