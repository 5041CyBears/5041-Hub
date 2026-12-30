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
        { type: "note", title: "Dollar amounts here are examples", html: "<p>Ask a mentor for our real budget and sponsor levels before you talk to anyone.</p>" },
        { type: "question", id: "why-2", prompt: "The team has $1,000 left. You could buy a new robot part that would be nice to have, or the spare motors on your risk list. How do you decide?",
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
        { type: "question", id: "rules-2", prompt: "A shop owner says, “I'll give you $500 if you put our name on your shirts.” What's the best reply?",
          options: [
            { text: "“Thank you! Let me check with our mentor, and we'll get back to you by Friday.”", correct: true },
            { text: "“Deal!”", why: "The shirts may already be printed, and it isn't yours to promise." },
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
        { type: "text", html: "<p>Our sponsor levels are named after famous robots: WALL-E, JARVIS, DROID, JOHNNY-5 and SIRI. Each level comes with its own thank-you. <strong>We do what we said we'd do.</strong></p>" },
        { type: "cards", items: [
          { title: "Right away", html: "Send a thank-you that says what the gift will do." },
          { title: "In season", html: "Share photos, results and an invitation to come and see the robot." },
          { title: "At the end", html: "Send a letter with what we did and what we learned." }
        ] },
        { type: "question", id: "thank-1", prompt: "Which thank-you will a sponsor remember?",
          options: [
            { text: "“Your gift bought the bearings in our climber. Here's a photo of Mia putting them in.”", correct: true },
            { text: "“Thank you for your generous support!”", why: "It's polite, but it could be for anyone." },
            { text: "“Thanks! Will you give again next year?”", why: "Let them enjoy this one first." }
          ], explain: "Show them what they made possible. Check that you have a photo release." },
        { type: "question", id: "thank-2", prompt: "You're putting a sponsor's logo on a poster. Which file do you use?",
          options: [
            { text: "The one that the sponsor sent", correct: true },
            { text: "One from an image search", why: "It may be old or blurry." },
            { text: "A redrawn one in our red", why: "It's theirs. Don't change it." }
          ], explain: "Ask them, and have an adult approve where it goes." },
        { type: "question", id: "thank-3", prompt: "A sponsor gives money for travel. In April there's some left. Can you spend it on tools?",
          options: [
            { text: "Only if the sponsor and the booster club agree", correct: true },
            { text: "Yes, because it's all for the team", why: "It was given for a reason." },
            { text: "Yes, if nobody asks about it", why: "That would break their trust." }
          ], explain: "Use a gift for what it was given for." },
        { type: "links", title: "Our team", items: [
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
      { id: "f7", lesson: "ask", prompt: "What should you do before you contact a business?",
        options: [
          { text: "Learn what they do", correct: true },
          { text: "Decide how much they should give", why: "You don't know them yet." },
          { text: "Post about them online", why: "Wait until they've agreed." }
        ], explain: "It's the difference between a letter and spam." },
      { id: "f8", lesson: "ask", prompt: "How many things should you ask for in one message?",
        options: [
          { text: "One clear thing", correct: true },
          { text: "Everything on the list", why: "They won't know where to start." },
          { text: "None. Let them guess", why: "They won't." }
        ], explain: "Make it easy to say yes." },
      { id: "f9", lesson: "ask", prompt: "They haven't answered after a week. What's fair?",
        options: [
          { text: "One polite follow-up", correct: true },
          { text: "A message every day", why: "They'll remember you, but not fondly." },
          { text: "Going to their home", why: "Never do that." }
        ], explain: "People get busy. One reminder is kind." },
      { id: "f10", lesson: "ask", prompt: "Who goes along on a sponsor visit?",
        options: [
          { text: "An adult", correct: true },
          { text: "Nobody, to show that you're independent", why: "An adult should be with you." },
          { text: "The whole team", why: "It's too many for a small shop." }
        ], explain: "Students talk, and an adult is there." },
      { id: "f11", lesson: "thank", prompt: "What makes a great thank-you?",
        options: [
          { text: "It shows what the gift did", correct: true },
          { text: "It's long", why: "Short and real is better." },
          { text: "It asks for more", why: "Save that for later." }
        ], explain: "A photo and one sentence can be enough." },
      { id: "f12", lesson: "thank", prompt: "Can you change a sponsor's logo to match our colors?",
        options: [
          { text: "No", correct: true },
          { text: "Yes, if it looks better", why: "It's their brand." },
          { text: "Yes, if it's small", why: "The size doesn't matter." }
        ], explain: "We don't want anyone to change ours either." },
      { id: "f13", lesson: "thank", prompt: "We promised a sponsor their logo on the robot, but it's been forgotten. What do you do?",
        options: [
          { text: "Tell a mentor, fix it and let the sponsor know", correct: true },
          { text: "Wait to see whether they notice at the next event", why: "They probably will." },
          { text: "Put a bigger one on next year", why: "We promised it for this year." }
        ], explain: "We do what we said we'd do." }
    ]
  }
};
