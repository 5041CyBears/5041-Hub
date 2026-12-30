// FTC Mechanism Design
window.TRAINING_LESSON = {
  certificateTitle: "FTC Mechanism Design",
  goals: [
    "Follow a game piece all the way through the robot.",
    "Compare rollers, claws, arms, slides and guides.",
    "Prototype the riskiest part first.",
    "Measure how reliable it is.",
    "Give drivers a way out of a jam."
  ],

  lessons: [
    {
      id: "path", title: "Follow the game piece", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Don't start with “let's build a claw.” Start with the game piece. Where is it, and where does it need to go?</p><p class=\"lesson-chain\">Pick up → Hold → Move → Place → Let go</p><p>Most robots fail at the arrows, when one part hands the piece to the next.</p>" },
        { type: "image", src: "5041/cad-36378-robot.jpg", alt: "CAD model of Team 36378's robot with a gold ramp, pink roller ends and a purple shooter", caption: "Team 36378's first CAD model. Follow a ball: rollers pull it up the gold ramp, and the purple shooter launches it." },
        { type: "order", id: "path-1", prompt: "Put the design steps in order.",
          steps: [
            "Decide what the robot has to do with the game piece",
            "Sketch its path through the robot",
            "Find the step you're least sure about",
            "Build a quick prototype of that step",
            "Test it with real game pieces, and measure",
            "Join it to the rest of the robot"
          ],
          hint: "Know the whole path before you build one part of it.", explain: "The scariest step goes first, while there's still time to change your mind." },
        { type: "question", id: "path-2", prompt: "You're sure the lift will work. You're not sure the intake can grab the piece. What do you prototype?",
          options: [
            { text: "The intake", correct: true },
            { text: "The lift, to get an easy win", why: "You'd use up time and learn nothing new." },
            { text: "Both at once, attached together", why: "If it fails, you won't know which part did it." }
          ], explain: "Test what you don't know." }
      ]
    },
    {
      id: "types", title: "Ways to grab and move", minutes: 9,
      blocks: [
        { type: "cards", items: [
          { title: "Roller intake", html: "Pulls pieces in as you drive. Fast and forgiving." },
          { title: "Claw", html: "Holds one piece firmly and places it carefully." },
          { title: "Arm", html: "Swings to reach. The weight at the end needs a lot of torque." },
          { title: "Slide", html: "Reaches in a straight line. Must stay lined up." },
          { title: "Funnel or guide", html: "A shape that steers the piece. No motor needed." }
        ] },
        { type: "sort", id: "types-1", prompt: "What would you try first?", bins: ["Roller", "Claw", "Guide"],
          items: [
            { text: "Pick up lots of pieces quickly while driving", bin: 0, why: "Rollers don't have to stop and line up." },
            { text: "Set one piece down exactly upright", bin: 1, why: "A claw controls the angle." },
            { text: "Pieces come in crooked and need to be straight", bin: 2, why: "Walls can straighten them for free." },
            { text: "Grab one piece from between two others", bin: 1, why: "A claw can be narrow and exact." }
          ], explain: "Try a guide before you add another motor. A shape can't break down." },
        { type: "text", html: "<h3>Three teams, one game</h3><p>All three of our FTC teams built roller intakes for BIOBUZZ. They don't look the same.</p>" },
        { type: "cards", items: [
          { title: "36378", image: "5041/ftc-36378-intake.jpg", alt: "Rubber bands stretched between printed discs", html: "Rubber bands between printed discs. Soft, cheap and quick to replace." },
          { title: "36409", image: "5041/ftc-36409-intake.jpg", alt: "Rubber band roller with purple discs, driven by a belt", html: "Rubber bands too, with the motor up high and out of the way." },
          { title: "37123", image: "5041/ftc-37123-intake.jpg", alt: "Gray wheels and rubber tubes on two shafts", html: "Grippy wheels first, then rubber tubes that sweep the balls up." }
        ] },
        { type: "image", src: "5041/cad-36378-roller-end.jpg", alt: "CAD model of a pink disc with hooks around the edge", caption: "One of 36378's discs. The hooks hold the rubber bands." },
        { type: "image", src: "5041/cad-36378-ball-path.jpg", alt: "Side view of Team 36378's CAD, cut in half, with a red line from the floor, up a curved ramp, down a gentle slope, through the shooter and out in a small arc", caption: "36378's robot, cut in half. Rubber-band rollers push each ball up the curved ramp. Then it rolls down a gentle slope to the gate, and the shooter sends it up in a small arc." },
        { type: "question", id: "types-2", prompt: "Why did 36378 use two rollers and not one?",
          options: [
            { text: "The top roller takes over where the bottom one lets go", correct: true },
            { text: "Two rollers spin twice as fast as one", why: "The speed depends on the motor and the gears." },
            { text: "The rules ask for a spare on the robot", why: "They don't." }
          ], explain: "A ball stops wherever nothing is pushing it. Trace the path, and look for gaps between the things that push." },
        { type: "text", html: "<h3>Let gravity do the work</h3><p>The channel behind the ramp slopes down a little, so balls roll to the shooter by themselves. No motor needed! A <strong>servo gate</strong> holds them back until it's time to shoot.</p>" },
        { type: "posters", items: [
          { image: "5041/cad-36378-gate-closed.jpg", alt: "A purple shooter with a red arm across its opening", html: "<strong>Closed.</strong> The red arm blocks the way in." },
          { image: "5041/cad-36378-gate-open.jpg", alt: "The same shooter with the red arm swung down", html: "<strong>Open.</strong> The servo swings the arm down, and a ball rolls in." }
        ] },
        { type: "question", id: "types-3", prompt: "The gate opens, but the balls don't roll. What do you check first?",
          options: [
            { text: "The slope, and anything that a ball could catch on", correct: true },
            { text: "The servo, because it might need more torque", why: "It opened. Its job is done." },
            { text: "The flywheel's speed", why: "The balls haven't reached it yet." }
          ], explain: "Gravity is a gentle push. A screw head or a seam can stop a ball. Try it by hand, with the robot tilted a little each way." },
        { type: "question", id: "types-4", prompt: "Why wait to open the gate until the flywheel is up to speed?",
          options: [
            { text: "A ball that goes in early falls short", correct: true },
            { text: "The gate can't move while the wheel is speeding up", why: "It can. That's why the code has to wait." },
            { text: "The balls roll faster when the wheel is spinning", why: "The wheel doesn't touch them yet." }
          ], explain: "36378 hits the HIVE at about <strong>2,500 RPM</strong>. Spin up, check the speed, then open." },
        { type: "question", id: "types-5", prompt: "A rubber band snaps between matches. Why is that not a big problem for 36378?",
          options: [
            { text: "They unhook it and stretch on a new one", correct: true },
            { text: "The other bands do the work for the rest of the season", why: "They'd wear out faster. Replace it." },
            { text: "Rubber bands can't break in a match", why: "They can, and they do." }
          ], explain: "They designed for the repair. Rubber bands are on their packing list." },
        { type: "calc", title: "How hard is it to hold an arm up?",
          intro: "Change the length, weight and angle.",
          inputs: [
            { id: "w", label: "Weight at the end", min: 0.5, max: 6, step: 0.5, value: 2, unit: "lb" },
            { id: "l", label: "Arm length", min: 4, max: 24, step: 1, value: 14, unit: "in" },
            { id: "g", label: "Angle above level", min: 0, max: 90, step: 5, value: 0, unit: "°" }
          ],
          outputs: [{ label: "Torque to hold it", unit: "in·lb", digits: 1, calc: (v) => v.w * v.l * Math.cos(v.g * Math.PI / 180) }],
          say: (v) => v.g === 0 ? "Level is the hardest position." : v.g === 90 ? "Straight up takes almost nothing." : "It gets easier as the arm goes up.",
          note: "This leaves out the weight of the arm itself." },
        { type: "question", id: "types-6", prompt: "Your arm can't lift its claw. Which change helps the most for the least work?",
          options: [
            { text: "Make the claw lighter", correct: true },
            { text: "Make the arm longer to get more leverage", why: "A longer arm makes it harder." },
            { text: "Paint it to find the weak spot", why: "It won't change the load." }
          ], explain: "Weight at the end counts the most. Move motors closer to the pivot." }
      ]
    },
    {
      id: "test", title: "Prove that it works", minutes: 6,
      blocks: [
        { type: "text", html: "<p>“It works” means nothing until you say how often. Try it 20 times and count.</p>" },
        { type: "code", code: "Version   Pieces centered   Pieces 1 inch off   What we changed\nV1        19 of 20          7 of 20             First try\nV2        20 of 20          16 of 20            Wider opening\nV3        20 of 20          19 of 20            Softer wheels" },
        { type: "question", id: "test-1", prompt: "In the table, what did version 2 teach the team?",
          options: [
            { text: "A wider opening helps when the piece is off center", correct: true },
            { text: "Softer wheels grip better", why: "That was version 3." },
            { text: "Centered pieces are the main problem", why: "Version 1 already got 19 of 20." }
          ], explain: "Test the hard cases. In a match, the piece is almost never centered." },
        { type: "question", id: "test-2", prompt: "The intake jams when a piece comes in crooked. A teammate says, “Add a stronger motor.” What do you say?",
          options: [
            { text: "“Let's try a wider opening first, and count the jams.”", correct: true },
            { text: "“Good idea. Then it can force it through.”", why: "It may crush the piece or break the intake." },
            { text: "“The driver just needs to line up better.”", why: "In a match they won't have time." }
          ], explain: "Change the shape before you add power." },
        { type: "sort", id: "test-3", prompt: "Fair test or not?", bins: ["Fair", "Not fair"],
          items: [
            { text: "20 tries each, with the same battery and the same pieces", bin: 0, why: "Only the design changed." },
            { text: "Version 1 with worn pieces, version 2 with new ones", bin: 1, why: "The pieces may be the difference." },
            { text: "Changing the wheels and the speed at once", bin: 1, why: "You won't know which one helped." },
            { text: "Testing straight, crooked and at the edge", bin: 0, why: "It covers what really happens." }
          ], explain: "Change one thing. Keep the rest the same. Write it down." }
      ]
    },
    {
      id: "recover", title: "When it goes wrong", minutes: 5,
      blocks: [
        { type: "text", html: "<p>It will jam. Plan for it.</p>" },
        { type: "list", items: [
          "Can the driver <strong>reverse</strong> it?",
          "Can you reach the jam with your hand when it's off?",
          "Does a worn part come off with one tool?",
          "Are the wires safe through the whole motion?"
        ] },
        { type: "question", id: "recover-1", prompt: "What's the first control to add to a roller intake, after “in”?",
          options: [
            { text: "“Out”", correct: true },
            { text: "“Faster”", why: "It would only jam harder." },
            { text: "“Dance mode”", why: "Save it for the pit." }
          ], explain: "Reversing clears most jams, and it lets you drop a piece you don't want." },
        { type: "question", id: "recover-2", prompt: "Your mechanism fits perfectly in CAD, but nobody can reach the screws. What went wrong?",
          options: [
            { text: "Nobody planned space for hands and tools", correct: true },
            { text: "The CAD file was wrong", why: "The parts fit. People don't." },
            { text: "The screws are too short", why: "They'd still be out of reach." }
          ], explain: "Leave space for a hand and a wrench, or you'll take the robot apart for each repair." },
        { type: "note", warning: true, title: "Before you clear a jam", html: "<p>Turn the robot off. Fingers and rollers don't mix.</p>" },
        { type: "links", title: "Ideas", items: [
          { text: "Game Manual 0: common mechanisms", url: "https://gm0.org/en/latest/docs/common-mechanisms/index.html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "path", prompt: "What should you think about first?",
        options: [
          { text: "What the game piece has to do", correct: true },
          { text: "Which parts are in the box", why: "Start with the job." },
          { text: "What the winning robot had last year", why: "It was a different game." }
        ], explain: "Follow the piece." },
      { id: "f2", lesson: "path", prompt: "Where do many robots drop the piece?",
        options: [
          { text: "When one part hands it to another", correct: true },
          { text: "While it's sitting still inside the robot", why: "Not usually." },
          { text: "After it has scored", why: "Then it's done." }
        ], explain: "Test the handoffs." },
      { id: "f3", lesson: "path", prompt: "Which part should you prototype first?",
        options: [
          { text: "The one that you're least sure of", correct: true },
          { text: "The easiest one", why: "You already know that it'll work." },
          { text: "The biggest one", why: "Size isn't the risk." }
        ], explain: "Find the bad news early." },
      { id: "f4", lesson: "types", prompt: "What is a funnel good for?",
        options: [
          { text: "Lining pieces up without a motor", correct: true },
          { text: "Throwing pieces farther", why: "It doesn't add energy." },
          { text: "Measuring how many pieces you have", why: "It can't count." }
        ], explain: "The simplest fix is often a shape." },
      { id: "f5", lesson: "types", prompt: "When is an arm hardest to hold?",
        options: [
          { text: "When it's level", correct: true },
          { text: "When it points straight up", why: "That's the easiest." },
          { text: "It's the same at every angle", why: "The leverage changes." }
        ], explain: "The weight is farthest out." },
      { id: "f6", lesson: "types", prompt: "Why put a heavy motor near the pivot?",
        options: [
          { text: "The arm has less weight to lift at the end", correct: true },
          { text: "The wires can be thinner", why: "It doesn't change that." },
          { text: "The motor spins faster there", why: "Its speed is the same anywhere." }
        ], explain: "Weight far out counts more." },
      { id: "f7", lesson: "types", prompt: "What's the main advantage of a roller intake?",
        options: [
          { text: "It's quick and forgiving", correct: true },
          { text: "It places pieces exactly", why: "A claw is better at that." },
          { text: "It never jams", why: "It can." }
        ], explain: "You can grab while you drive." },
      { id: "f8", lesson: "test", prompt: "“It works great!” What should you ask?",
        options: [
          { text: "“How many times out of 20?”", correct: true },
          { text: "“Are you sure?”", why: "They'll say yes." },
          { text: "“How long did it take to build?”", why: "It doesn't tell you whether it works." }
        ], explain: "Count it." },
      { id: "f9", lesson: "test", prompt: "Why test with off-center pieces?",
        options: [
          { text: "That's how they'll be in a match", correct: true },
          { text: "To make the test harder for fun", why: "It has a purpose." },
          { text: "To wear the pieces in", why: "It might, but that isn't why." }
        ], explain: "Practice what really happens." },
      { id: "f10", lesson: "test", prompt: "How many things should you change between tests?",
        options: [
          { text: "One", correct: true },
          { text: "As many as you can, to save time", why: "You won't know what worked." },
          { text: "None", why: "Then nothing gets better." }
        ], explain: "One change, one answer." },
      { id: "f11", lesson: "recover", prompt: "What should every intake be able to do?",
        options: [
          { text: "Run backward", correct: true },
          { text: "Lift the robot", why: "That's a climber." },
          { text: "Change color", why: "It doesn't help." }
        ], explain: "It clears jams." },
      { id: "f12", lesson: "recover", prompt: "What do you do before you reach into a jam?",
        options: [
          { text: "Turn the robot off", correct: true },
          { text: "Ask the driver to be careful", why: "One wrong button could hurt you." },
          { text: "Use a pencil instead of your finger", why: "The robot can still move." }
        ], explain: "Off first, every time." },
      { id: "f13", lesson: "recover", prompt: "How do you make a worn part quick to change?",
        options: [
          { text: "Use few screws, and one kind of tool", correct: true },
          { text: "Glue it in so it can't fall off", why: "You'll have to break it off." },
          { text: "Hide it so it doesn't get dirty", why: "You'll need to reach it." }
        ], explain: "Practice the swap before the event." }
    ]
  }
};
