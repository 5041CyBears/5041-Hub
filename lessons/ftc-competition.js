// FTC Competition Readiness
window.TRAINING_LESSON = {
  certificateTitle: "FTC Competition Readiness",
  goals: [
    "Pack so that you aren't borrowing the basics.",
    "Pass inspection the first time.",
    "Run a calm pit between matches.",
    "Prepare for your next match in a set order.",
    "Keep each other safe and rested."
  ],

  lessons: [
    {
      id: "before", title: "The week before", minutes: 5,
      blocks: [
        { type: "order", id: "before-1", prompt: "Get ready for an event.",
          steps: [
            "Stop big changes to the robot and the code",
            "Check the robot against the inspection list",
            "Practice full matches with your drive team",
            "Charge the batteries, the Driver Hub and the gamepads",
            "Pack from a list, and check it off",
            "Go over the schedule, the jobs and the ride"
          ],
          hint: "Freeze first. You can't practice with a robot that keeps changing.", explain: "Leave the last day for packing and sleep." },
        { type: "cards", items: [
          { title: "Robot", html: "Robot, batteries, chargers, Driver Station, gamepads, spare cables" },
          { title: "Fix-it", html: "Tools, screws, spare motors and servos, tape, zip ties, wire" },
          { title: "Paper", html: "Rosters and forms, portfolio, port map, checklists" },
          { title: "People", html: "Safety glasses, water, food, layers, medicine from home" }
        ] },
        { type: "text", html: "<h3>Our checklists</h3><p>You don't have to remember it all. Print our packing list and match day checklist, and tick things off.</p>" },
        { type: "links", title: "Print these", items: [
          { text: "FTC packing list and match day checklist", file: "pdfs/ftc-event-checklists.pdf" }
        ] },
        { type: "question", id: "before-2", prompt: "You have room for one more box. What goes in?",
          options: [
            { text: "Spare motors, servos and cables", correct: true },
            { text: "More decorations for the pit", why: "They're fun, but they won't fix a robot." },
            { text: "A second robot frame", why: "You won't have time to swap it." }
          ], explain: "Pack for what has broken before. Look at your repair notes." },
        { type: "question", id: "before-3", prompt: "It's two nights before the event. A teammate wants to rebuild the intake to make it faster. What do you say?",
          options: [
            { text: "“Let's write it down and do it right after this event.”", correct: true },
            { text: "“Go for it. We have two nights.”", why: "You'd have no time to test it or practice with it." },
            { text: "“Never. It's good enough.”", why: "It might be a good idea, but at the wrong time." }
          ], explain: "A tested robot beats a better idea." }
      ]
    },
    {
      id: "inspect", title: "Pass inspection", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Volunteers check that your robot is safe and follows the rules. You can't play until you've passed. Use <em>FIRST</em>'s own checklist at home first.</p>" },
        { type: "sort", id: "inspect-1", prompt: "What does the inspector want?", bins: ["Fix it now", "It's fine"],
          items: [
            { text: "The robot is slightly too big at the start", bin: 0, why: "It has to fit the size limit." },
            { text: "The power switch is hidden under a plate", bin: 0, why: "People must be able to reach it." },
            { text: "The team number is clear on the robot", bin: 1, why: "That's what they look for." },
            { text: "There's a sharp metal corner by the handle", bin: 0, why: "File it down or cover it." },
            { text: "The wires are neat and tied down", bin: 1, why: "It's a good sign." }
          ], explain: "Better to find it in your shop than in the line." },
        { type: "question", id: "inspect-2", prompt: "The inspector says a part isn't allowed. You're sure that it is. What do you do?",
          options: [
            { text: "Politely show them the rule in the manual, and ask", correct: true },
            { text: "Tell them that they're wrong", why: "Be kind. They're a volunteer." },
            { text: "Take it off without asking", why: "You may be right. Ask first." }
          ], explain: "Bring the manual. If you still can't agree, ask for the lead inspector." },
        { type: "question", id: "inspect-3", prompt: "After you pass, you add a new mechanism. What do you have to do?",
          options: [
            { text: "Get inspected again", correct: true },
            { text: "Nothing, since you've passed", why: "They checked the robot without it." },
            { text: "Tell your alliance partner", why: "That's nice, but it isn't enough." }
          ], explain: "Any big change means going back." }
      ]
    },
    {
      id: "pit", title: "A calm pit", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Robot lead", html: "Decides what gets fixed" },
          { title: "Battery", html: "Charges, checks, swaps" },
          { title: "Drive team", html: "Watches matches, talks with partners" },
          { title: "Pit host", html: "Welcomes judges and visitors" },
          { title: "Schedule", html: "Knows when and where you're next" }
        ] },
        { type: "order", id: "pit-1", prompt: "You've just come off the field. What's the order?",
          steps: [
            "Turn off the robot",
            "Ask the drivers what they noticed",
            "Look for damage and loose parts",
            "Fix the most important thing",
            "Put in a fresh battery",
            "Turn it on, and test each mechanism"
          ],
          hint: "Safe first, then listen, then look, then fix, then prove it.", explain: "Do it the same way after each match, even when all went well." },
        { type: "question", id: "pit-2", prompt: "Your next match is in 8 minutes. The arm is loose, and the claw could be a bit faster. What do you do?",
          options: [
            { text: "Tighten the arm, test it and go", correct: true },
            { text: "Do both, quickly", why: "You might not finish either." },
            { text: "Speed up the claw, since it scores", why: "A loose arm may fall off." }
          ], explain: "Fix what could stop you. Improve things later." },
        { type: "question", id: "pit-3", prompt: "A judge walks up while everyone is under the robot. Who talks to them?",
          options: [
            { text: "The pit host, or whoever is free, right away", correct: true },
            { text: "They can wait until the robot is fixed", why: "They may not come back." },
            { text: "A mentor", why: "It should be a student." }
          ], explain: "Everyone should know how to say, “Hi! Would you like to hear about our robot?”" },
        { type: "note", warning: true, title: "Safety glasses on, always", html: "<p>Wear them in the pit, even if you're only watching. Keep the walkway clear. Say “robot coming through!” when you move it.</p>" }
      ]
    },
    {
      id: "people", title: "Matches and people", minutes: 6,
      blocks: [
        { type: "text", html: "<p>These steps are on our match day checklist. Do them the same way every time.</p>" },
        { type: "list", title: "Before each match", items: [
          "Talk to our alliance partner: who starts where?",
          "Fresh battery plugged in <strong>and strapped down</strong>.",
          "Right color number signs on.",
          "Drivers and coach have their badges or buttons.",
          "Game pieces loaded, if the game allows it.",
          "Gamepads connected to the right driver."
        ] },
        { type: "list", title: "Before you press INIT", items: [
          "Right autonomous chosen.",
          "Right alliance color chosen, if the code asks.",
          "Every mechanism in its starting position.",
          "Wires clear of moving parts."
        ] },
        { type: "question", id: "people-1", prompt: "Your robot has a turret that counts from where it starts. Which of those would be the worst to forget?",
          options: [
            { text: "Putting the turret in its starting position before INIT", correct: true },
            { text: "Putting on the right color number signs", why: "You'd be told to fix it, but the robot would still work." },
            { text: "Loading the game pieces", why: "You'd lose a few points, but the rest still works." }
          ], explain: "Everything after it depends on it: the aim is wrong all match, and a cable could be pulled out. Know which step matters most on your robot." },
        { type: "order", id: "people-2", prompt: "You're up in two matches. Put it in order.",
          steps: [
            "Find your alliance partner and make a plan",
            "Check the battery and the selected autonomous",
            "Line up early",
            "Place the robot carefully, using your mark",
            "Connect, and check that the sticks work",
            "Listen for the start"
          ],
          hint: "Talk, check, go, place, connect, listen.", explain: "Say your plan in one sentence: “You start left, we start right.”" },
        { type: "question", id: "people-3", prompt: "You lose a match because of a driving mistake. What helps most?",
          options: [
            { text: "“What did you see? What do we try next time?”", correct: true },
            { text: "“It's fine. Don't think about it.”", why: "It's kind, but you miss the lesson." },
            { text: "“We practiced that!”", why: "They know. It only adds pressure." }
          ], explain: "Keep it short, kind and about the next match." },
        { type: "question", id: "people-4", prompt: "Your drivers haven't had lunch, and it's 2:00. What do you do?",
          options: [
            { text: "Trade off, so that they can eat and rest", correct: true },
            { text: "Let them wait until after the playoffs", why: "Tired, hungry drivers make mistakes." },
            { text: "Give them candy", why: "It works for a few minutes." }
          ], explain: "People need charging too." },
        { type: "list", title: "Before you go home", items: [
          "Clean up your pit, and leave it better than you found it.",
          "Thank the volunteers.",
          "Count the tools.",
          "Write down the top three things to fix.",
          "Celebrate something."
        ] },
        { type: "question", id: "people-5", prompt: "When's the best time to write down what to fix?",
          options: [
            { text: "Before you leave, while you remember", correct: true },
            { text: "At the next meeting", why: "You'll have forgotten the details." },
            { text: "Only if you lost", why: "You can learn from wins too." }
          ], explain: "Keep, fix, drop. Three lists, five minutes." },
        { type: "links", title: "Official pages", items: [
          { text: "Competition Manual and checklists", url: "https://ftc-resources.firstinspires.org/ftc/game" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "before", prompt: "When should you stop making big changes?",
        options: [
          { text: "Several days before the event", correct: true },
          { text: "When you get to the event and unpack", why: "There's no time to test." },
          { text: "Never", why: "At some point, you need to practice." }
        ], explain: "Test it, freeze it, practice it." },
      { id: "f2", lesson: "before", prompt: "How do you decide which spares to bring?",
        options: [
          { text: "Look at what has broken before", correct: true },
          { text: "Bring what's new", why: "New things may not be what breaks." },
          { text: "Bring everything in the shop", why: "You'd never find anything." }
        ], explain: "Your repair notes are the packing list." },
      { id: "f3", lesson: "before", prompt: "What's the best way to pack?",
        options: [
          { text: "From a written list, checked off", correct: true },
          { text: "From memory", why: "Something will stay home." },
          { text: "Each person packs their own things", why: "Everyone will think someone else has the charger." }
        ], explain: "Two people check it." },
      { id: "f4", lesson: "inspect", prompt: "When should you use the inspection checklist?",
        options: [
          { text: "At home, before the event", correct: true },
          { text: "In the line at the event", why: "It's too late for a big fix." },
          { text: "After you fail", why: "Save yourself the stress." }
        ], explain: "No surprises." },
      { id: "f5", lesson: "inspect", prompt: "What must people be able to reach easily?",
        options: [
          { text: "The main power switch", correct: true },
          { text: "The camera", why: "It doesn't need to be reached fast." },
          { text: "The Control Hub's label", why: "It isn't urgent." }
        ], explain: "For safety." },
      { id: "f6", lesson: "inspect", prompt: "You've changed the robot in a big way after passing. What next?",
        options: [
          { text: "Go back to inspection", correct: true },
          { text: "Play, and tell them later", why: "You need to be checked first." },
          { text: "Hide the change", why: "Never do that." }
        ], explain: "Ask if you aren't sure whether it's big enough." },
      { id: "f7", lesson: "pit", prompt: "What comes first when the robot is back in the pit?",
        options: [
          { text: "Turn it off", correct: true },
          { text: "Change the battery", why: "Turn it off first." },
          { text: "Start fixing", why: "It might move." }
        ], explain: "Off, then hands." },
      { id: "f8", lesson: "pit", prompt: "What do you fix first?",
        options: [
          { text: "What could keep you from playing", correct: true },
          { text: "What's easiest to finish in time", why: "It might not matter." },
          { text: "What looks bad", why: "The judges won't mind." }
        ], explain: "Must, should, could." },
      { id: "f9", lesson: "pit", prompt: "Who can talk to judges?",
        options: [
          { text: "Any student", correct: true },
          { text: "Only the captain", why: "They may be on the field." },
          { text: "Only the person who's done the most", why: "Everybody has something to say." }
        ], explain: "Practice your hello." },
      { id: "f10", lesson: "people", prompt: "What should you do before a match with a new partner?",
        options: [
          { text: "Agree on a simple plan", correct: true },
          { text: "Hope for the best", why: "You might crash into each other." },
          { text: "Tell them what to do", why: "Ask what they do well." }
        ], explain: "One sentence each." },
      { id: "f11", lesson: "people", prompt: "How should you talk about a lost match?",
        options: [
          { text: "Kindly, briefly and about what's next", correct: true },
          { text: "In detail, right away, with everyone", why: "Not in the heat of the moment." },
          { text: "Not at all", why: "You'd miss the lesson." }
        ], explain: "Then get ready for the next one." },
      { id: "f12", lesson: "people", prompt: "What's the best battery for a tired driver?",
        options: [
          { text: "Food, water and a break", correct: true },
          { text: "More practice", why: "They're worn out." },
          { text: "A louder cheer from the team", why: "It helps, but not enough." }
        ], explain: "Take turns." },
      { id: "f13", lesson: "people", prompt: "You see an unsafe charger in the next pit. What do you do?",
        options: [
          { text: "Tell them kindly, and get help if they need it", correct: true },
          { text: "Leave it alone, since it isn't your pit or your job", why: "A fire would be everyone's problem." },
          { text: "Unplug it yourself without asking", why: "Talk to them first, unless there's danger right now." }
        ], explain: "Safety belongs to everyone." }
    ]
  }
};
