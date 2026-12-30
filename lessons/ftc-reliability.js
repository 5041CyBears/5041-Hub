// FTC Reliability and Maintainability
window.TRAINING_LESSON = {
  certificateTitle: "FTC Reliability & Maintainability",
  goals: [
    "Tell reliability from maintainability.",
    "Find weak spots before a match does.",
    "Fix the cause, not just the damage.",
    "Design for quick repairs.",
    "Keep records that help you next week."
  ],

  lessons: [
    {
      id: "idea", title: "Works every time, and easy to fix", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Reliable", html: "It does its job, match after match." },
          { title: "Maintainable", html: "When it breaks, you can fix it fast." }
        ] },
        { type: "sort", id: "idea-1", prompt: "Reliable or maintainable?", bins: ["Reliable", "Maintainable"],
          items: [
            { text: "The lift ran 50 times without a problem", bin: 0, why: "It keeps working." },
            { text: "You can change the claw servo in 3 minutes", bin: 1, why: "It's quick to fix." },
            { text: "Every screw on the drivetrain stays tight", bin: 0, why: "It doesn't come loose." },
            { text: "One hex key fits all the covers", bin: 1, why: "It makes repairs simple." },
            { text: "Both ends of each wire are labeled", bin: 1, why: "You can find it fast." }
          ], explain: "You want both. Everything breaks in the end." },
        { type: "question", id: "idea-2", prompt: "Robot A can score 60, but it breaks in every third match. Robot B scores 45 every time. Over nine matches, which one scores more, if A gets 0 when it breaks?",
          options: [
            { text: "Robot B, 405 to 360", correct: true },
            { text: "Robot A, 540 to 405", why: "That's if it never broke." },
            { text: "They're the same", why: "Work it out: 6 × 60, and 9 × 45." }
          ], explain: "And B's partners can count on it." }
      ]
    },
    {
      id: "find", title: "Find the weak spots", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Screws work loose", html: "Use lock nuts or threadlocker. Mark them with a paint pen, so you can see if they turn." },
          { title: "Shafts bend", html: "Support them on both sides." },
          { title: "Wires pull out", html: "Give them slack, and support them near the plug." },
          { title: "Set screws slip", html: "Use clamping hubs, or tighten the screw on a flat spot." },
          { title: "Things get hot", html: "Less load, more gear reduction or a rest." }
        ] },
        { type: "question", id: "find-1", prompt: "Why draw a line across a screw and the plate next to it?",
          options: [
            { text: "You can see at a glance if it has turned", correct: true },
            { text: "It holds the screw in", why: "Paint won't do that." },
            { text: "It shows judges that you're organized", why: "It does, but that's a bonus." }
          ], explain: "Broken line, loose screw. It takes one second to check." },
        { type: "order", id: "find-2", prompt: "Test a mechanism until you trust it.",
          steps: [
            "Move it by hand with the power off",
            "Run it ten times, slowly",
            "Run it at match speed with real game pieces",
            "Run it for full matches, one after another",
            "Check for heat, loose parts and wear"
          ],
          hint: "By hand, slow, fast, long, then look.", explain: "Break it at home. It's cheaper." },
        { type: "question", id: "find-3", prompt: "In a normal week, what's the best way to find problems early?",
          options: [
            { text: "Practice whole matches, then check the robot", correct: true },
            { text: "Test each part on its own", why: "Problems show up when it all runs together." },
            { text: "Wait for the first meet", why: "Then the whole gym finds out with you." }
          ], explain: "Two and a half minutes of real driving shows more than an hour of looking." }
      ]
    },
    {
      id: "cause", title: "Fix the cause", minutes: 7,
      blocks: [
        { type: "text", html: "<p>If you only replace the broken part, it will break again. Ask <strong>why</strong> until you find something that you can change.</p>" },
        { type: "cards", items: [
          { title: "The claw fell off. Why?", html: "The screws came out." },
          { title: "Why?", html: "They shook loose." },
          { title: "Why?", html: "We used plain nuts, and nobody checked them." },
          { title: "Fix", html: "Lock nuts, paint marks, and a line on the pit checklist." }
        ] },
        { type: "question", id: "cause-1", prompt: "The lift string has snapped for the third time. What do you do?",
          options: [
            { text: "Look for where it rubs, then fix that and replace the string", correct: true },
            { text: "Use a thicker string", why: "It'll rub through too, just later." },
            { text: "Bring ten spare strings", why: "Bring some, but it will still fail in a match." }
          ], explain: "A broken end that's fuzzy means it's been rubbing." },
        { type: "question", id: "cause-2", prompt: "The robot stops for a moment in some matches. Someone wants to buy a new Control Hub. What do you ask first?",
          options: [
            { text: "“What do those matches have in common?”", correct: true },
            { text: "“How fast can we get one?”", why: "You don't know that it's the hub." },
            { text: "“Whose fault is it?”", why: "It isn't about blame." }
          ], explain: "Look for the pattern: after a hit, with a low battery, with the arm up." },
        { type: "sort", id: "cause-3", prompt: "Fixes the cause, or only covers it up?", bins: ["Fixes the cause", "Covers it up"],
          items: [
            { text: "A guide that keeps the wire away from the gear", bin: 0, why: "It can't get caught again." },
            { text: "More tape on a wire that keeps getting cut", bin: 1, why: "It'll get cut again." },
            { text: "A support on the other end of a bent shaft", bin: 0, why: "It won't bend the same way." },
            { text: "A new motor each time one burns out", bin: 1, why: "Find out why it's working so hard." }
          ], explain: "Quick fixes are fine to get you to the next match. Write down the real fix, and do it that week." }
      ]
    },
    {
      id: "repair", title: "Fast to fix, easy to remember", minutes: 6,
      blocks: [
        { type: "list", title: "Design it to be fixed", items: [
          "You can reach each screw with a tool.",
          "It uses the same few screw sizes.",
          "Parts that wear come off without taking others apart.",
          "Hands can get in, and it's safe to put them there.",
          "You have a spare, and it's already put together."
        ] },
        { type: "question", id: "repair-1", prompt: "Your claw servo takes 25 minutes to change. You've got 10 between matches. What do you do before the next event?",
          options: [
            { text: "Build a complete spare claw that swaps with a few screws", correct: true },
            { text: "Practice until you're twice as fast", why: "It would still be too slow." },
            { text: "Hope that it doesn't break", why: "It will, at the worst time." }
          ], explain: "Swap the whole thing in the pit. Fix the broken one later." },
        { type: "code", code: "Date   Match  What happened       Cause             Fix                   Check again\n11/14  Q7     Left wheel loose    Set screw slipped Clamping hub          After Q9\n11/14  Q12    Claw won't open     Servo wire cut    New wire, moved path  Every match" },
        { type: "question", id: "repair-2", prompt: "What's the log's most useful column in January?",
          options: [
            { text: "The cause, because it shows what keeps happening", correct: true },
            { text: "The date", why: "It helps, but it doesn't tell you what to change." },
            { text: "The match number", why: "It helps you find the video." }
          ], explain: "Look for the same cause twice. That's your next design change." },
        { type: "sort", id: "repair-3", prompt: "How often would you check it?", bins: ["Every match", "Every meeting", "Once a month"],
          items: [
            { text: "Battery charged and plugged in firmly", bin: 0, why: "You can't play without it." },
            { text: "Paint marks on the drivetrain screws", bin: 0, why: "It takes a glance." },
            { text: "Chain or belt tension", bin: 1, why: "It changes slowly, unless something hits it." },
            { text: "Count and restock the spare screws", bin: 2, why: "You use them up slowly." }
          ], explain: "A short check that you always do beats a long one that you skip." },
        { type: "note", warning: true, title: "Before you put your hands in", html: "<p>Turn off the robot. If the lift is up, lower it or block it.</p>" }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "idea", prompt: "What does maintainable mean?",
        options: [
          { text: "It's quick and simple to fix", correct: true },
          { text: "It never breaks, even in a hard match", why: "That would be reliable." },
          { text: "It's cheap", why: "It may be, but that's something else." }
        ], explain: "Everything breaks at some point." },
      { id: "f2", lesson: "idea", prompt: "Which robot would most partners choose?",
        options: [
          { text: "One that works in every match", correct: true },
          { text: "One that's amazing in one match out of three", why: "It's a gamble." },
          { text: "One with the most parts", why: "More parts, more to break." }
        ], explain: "Trust is worth points." },
      { id: "f3", lesson: "find", prompt: "What stops a nut from shaking loose?",
        options: [
          { text: "A lock nut, or threadlocker", correct: true },
          { text: "Extra paint", why: "It only shows that it moved." },
          { text: "A longer screw with a wide head", why: "It can still come loose." }
        ], explain: "Then mark it, so you can check." },
      { id: "f4", lesson: "find", prompt: "A shaft with a wheel on the end keeps bending. What helps?",
        options: [
          { text: "Support it on both sides", correct: true },
          { text: "A heavier wheel, or a wider one", why: "It'll bend more." },
          { text: "Slower driving", why: "A hit will still bend it." }
        ], explain: "Don't let it hang." },
      { id: "f5", lesson: "find", prompt: "What's the best way to find weak spots?",
        options: [
          { text: "Run full matches in practice", correct: true },
          { text: "Look at the CAD", why: "It can't shake a screw loose." },
          { text: "Ask another team what broke on theirs", why: "They don't know your robot." }
        ], explain: "Then check what moved." },
      { id: "f6", lesson: "cause", prompt: "What does asking “why” several times do?",
        options: [
          { text: "Gets you to something you can change", correct: true },
          { text: "Finds the person who made the mistake", why: "That isn't the point." },
          { text: "Fills in the log", why: "It helps, but that isn't why." }
        ], explain: "Stop when you can fix it for good." },
      { id: "f7", lesson: "cause", prompt: "The same wire has been cut twice. What do you do?",
        options: [
          { text: "Move it, or guard it", correct: true },
          { text: "Replace it a third time", why: "It'll get cut again." },
          { text: "Wrap it in more tape", why: "It's still in the way." }
        ], explain: "Change what's cutting it." },
      { id: "f8", lesson: "cause", prompt: "When is a quick fix all right?",
        options: [
          { text: "To get to the next match, with the real fix written down", correct: true },
          { text: "Always, as long as it holds until the end of the event", why: "It won't hold forever." },
          { text: "Never", why: "Sometimes you've got only five minutes." }
        ], explain: "Then do the real one that week." },
      { id: "f9", lesson: "cause", prompt: "A problem comes and goes. What's your first step?",
        options: [
          { text: "Look for what's the same each time", correct: true },
          { text: "Replace the most expensive part", why: "You're guessing." },
          { text: "Ignore it until it stays", why: "It'll stay in a playoff match." }
        ], explain: "After a hit? Low battery? Arm up?" },
      { id: "f10", lesson: "repair", prompt: "What's the fastest repair in the pit?",
        options: [
          { text: "Swapping in a spare that's ready to go", correct: true },
          { text: "Fixing the broken part on the robot", why: "It takes longer." },
          { text: "Printing a new part", why: "You won't have the time." }
        ], explain: "Swap now, fix later." },
      { id: "f11", lesson: "repair", prompt: "Why use only a few screw sizes?",
        options: [
          { text: "You need fewer tools, and you're faster", correct: true },
          { text: "The rules say so", why: "They don't." },
          { text: "The robot weighs less, so it drives faster", why: "Barely." }
        ], explain: "Less searching, more fixing." },
      { id: "f12", lesson: "repair", prompt: "What should a repair log always include?",
        options: [
          { text: "The cause and the fix", correct: true },
          { text: "Who broke it", why: "It isn't about blame." },
          { text: "The score of the match", why: "It might help you find the video, but that's all." }
        ], explain: "So it doesn't happen again." },
      { id: "f13", lesson: "repair", prompt: "What do you do before reaching into the robot?",
        options: [
          { text: "Turn it off", correct: true },
          { text: "Ask someone to watch the gamepad", why: "It could still move." },
          { text: "Take off your safety glasses, to see better", why: "Keep them on." }
        ], explain: "Off, blocked, then hands." }
    ]
  }
};
