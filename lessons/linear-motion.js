// FRC Linear Motion and Elevators. FTC has its own version in ftc-slides.js.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Linear Motion & Elevators",
  goals: [
    "Choose a way to move something in a straight line.",
    "Tell cascade rigging from continuous rigging.",
    "Stop a lift from binding.",
    "Work out how fast a lift moves.",
    "Make it safe to run and safe to repair."
  ],

  lessons: [
    {
      id: "kinds", title: "Moving in a straight line", minutes: 9,
      blocks: [
        { type: "text", html: "<p>Motors only spin. These four mechanisms turn that into a straight line. In each picture, the <strong>red</strong> part slides.</p>" },
        { type: "cards", big: true, items: [
          { title: "Elevator or slides", image: "linear/elevator.jpg", alt: "CAD of Ursula with her elevator raised. A red stage has slid up out of black uprights", html: "Stages that slide out of each other. Tall reach from a short robot. This is Ursula, our 2025 robot." },
          { title: "Rack and pinion", image: "linear/rack.jpg", alt: "A black gear on a motor sits on a red toothed bar", html: "A gear, the pinion, rolls along a toothed bar, the rack. Direct and exact. Good for short pushes and for tilting hoods." },
          { title: "Lead screw", image: "linear/screw.jpg", alt: "A motor turns a long threaded screw, which moves a red block along it", html: "A turning screw moves a nut. Strong and slow, and it often holds its place with the power off." },
          { title: "Belt or chain loop", image: "linear/loop.jpg", alt: "A toothed belt runs around two pulleys, with a red block clamped to the top of the belt", html: "The carriage is clamped to one side of the loop, so it goes back and forth as the motor turns. Fast, and good for long, light moves." }
        ] },
        { type: "sort", id: "kinds-1", prompt: "Which fits best?", bins: ["Elevator", "Rack and pinion", "Lead screw"],
          items: [
            { text: "Reach high, fast, from a robot that starts short", bin: 0, why: "Nested stages do this." },
            { text: "Move a heavy load a short way and hold it there", bin: 2, why: "Slow, strong and hard to push back." },
            { text: "Push an intake out a short way and pull it in quickly", bin: 1, why: "Simple and direct in both directions." }
          ], explain: "Think about distance, speed, load and what happens when the power goes off." },
        { type: "image", src: "5041/ursula-elevator.jpg", alt: "CAD of our 2025 robot with its elevator low and high. A red stage slides up out of black uprights", caption: "Ursula, our 2025 robot, drawn low and high from our CAD. The black uprights stay still, the red stage slides up them, and the gray carriage slides up the red stage." },
        { type: "question", id: "kinds-2", prompt: "Look at the high position. Part of the red stage is still inside the black uprights. Why?",
          options: [
            { text: "The overlap keeps the stage straight and strong", correct: true },
            { text: "The motor wasn't strong enough to lift it all the way", why: "It's a drawing. The overlap is on purpose." },
            { text: "It leaves room for a third stage", why: "It has nothing to do with that." }
          ], explain: "In the CAD, more than 10 inches still overlap. Pull it out too far, and it wobbles and jams." },
        { type: "text", html: "<h3>Two ways to rig stages</h3><p><strong>Rigging</strong> is how the rope, belt or chain runs through the stages. Follow the colored lines from the motor.</p>" },
        { type: "image", wide: true, src: "linear/rigging.svg", alt: "Two elevator riggings with their parts drawn side by side. Continuous has one red line from the motor through the stage to the carriage. Cascade has a red line to the stage, and a blue line from the frame over the stage to the carriage", caption: "Both motors have wound up 12 inches of line. On the left, only the carriage has moved. On the right, the stage is up 12 inches, and the carriage is up 24." },
        { type: "cards", big: true, items: [
          { title: "Continuous", image: "frcdesign/1678-2023-elevator.jpg", alt: "CAD of Team 1678's 2023 two-stage elevator", html: "One long line runs through all the stages. The easiest stage to move usually goes first. The line moves farther, and the load on it is lower. This is Team 1678's 2023 elevator, driven by a cable. Picture: <a href=\"https://www.frcdesign.org/mechanism-examples/elevator/continuous/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>, from Team 1678's CAD." },
          { title: "Cascade", image: "frcdesign/cascade-rigging.jpg", alt: "A three-stage elevator drawn faintly, with the loops of its cascade rigging in black", html: "Each stage pulls the next one, so all the stages move <strong>together</strong>. It's quicker, but the first line carries more load. The black loops show the rigging on a three-stage lift. Picture: <a href=\"https://www.frcdesign.org/learning-course/stage2/2d/introduction/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>." }
        ] },
        { type: "widget", name: "liftLab", title: "Race two lifts" },
        { type: "question", id: "kinds-5", prompt: "In the lab above, wind up 25 inches of line. Why is the cascade carriage twice as high?",
          options: [
            { text: "It rides up with the stage, and climbs the stage at the same time", correct: true },
            { text: "Its motor turns twice as fast as the other motor", why: "Both drums wound the same amount of line." },
            { text: "Its stages are twice as long as the other lift's", why: "The two lifts are the same size." }
          ], explain: "25 from the stage plus 25 along the stage. The price is twice the pull." },
        { type: "question", id: "kinds-3", prompt: "In a cascade lift, the first stage goes up 10 inches. How high in total does the carriage on it go up?",
          options: [
            { text: "About 20 inches in total", correct: true },
            { text: "About 10 inches in total", why: "It moves 10 with the stage, and 10 more along it." },
            { text: "About 5 inches in total", why: "It gains distance. It doesn't lose it." }
          ], explain: "Each stage adds its own travel. The cost is more load on the drive." },
        { type: "question", id: "kinds-4", prompt: "You've found a good rigging diagram online. What do you do before cutting the line?",
          options: [
            { text: "Trace every section, and check that it moves the right way", correct: true },
            { text: "Copy it exactly, since it worked for them", why: "Your stages and pulleys may not match theirs." },
            { text: "Cut it long, and trim it when it's running", why: "Work out the path first, or it may not move at all." }
          ], explain: "Draw it. Mark which end is fixed and which way each stage goes." }
      ]
    },
    {
      id: "bind", title: "Keep it from binding", minutes: 7,
      blocks: [
        { type: "text", html: "<p>When a lift sticks, the cause is usually the <strong>structure</strong>, not the motor. If one side gets ahead of the other, the carriage twists and jams. That's called <strong>racking</strong>, like a drawer that sticks when you pull one side.</p>" },
        { type: "image", wide: true, src: "linear/racking.svg", alt: "Left: a carriage sits square between two rails and both sides are pulled up. Right: only the right side is pulled, so the carriage tilts and two opposite corners dig into the rails", caption: "The corners wedge against the rails. Pull harder, and they wedge tighter. That's why more motor power doesn't fix racking." },
        { type: "list", title: "Prevent it", items: [
          "Keep the rails parallel and the frame square.",
          "Space the bearings far apart along the rail.",
          "Keep enough <strong>overlap</strong> between stages at full height.",
          "Pull from the middle, or drive both sides together.",
          "Don't use a tight line to pull crooked rails into place."
        ] },
        { type: "image", src: "frcdesign/elevator-blocks.jpg", alt: "Two green elevator bearing blocks with black rollers that run on the faces of a tube", caption: "<strong>Bearing blocks</strong> hold a stage on its rails. Rollers on more than one face stop it from twisting. Picture: <a href=\"https://www.frcdesign.org/learning-course/stage2/2d/elevator-blocks/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>." },
        { type: "question", id: "bind-1", prompt: "A lift runs smoothly low down and binds near the top. What do you check first?",
          options: [
            { text: "The overlap and alignment near full height", correct: true },
            { text: "The motor's code settings", why: "More power would only force a crooked lift." },
            { text: "The camera", why: "It has nothing to do with the lift." }
          ], explain: "At full height there's the least overlap, so any twist is worse." },
        { type: "sort", id: "bind-2", prompt: "Does it cause racking or prevent it?", bins: ["Causes it", "Prevents it"],
          items: [
            { text: "The claw hangs 6 inches off to one side", bin: 0, why: "It twists the carriage." },
            { text: "Bearings spread far apart", bin: 1, why: "They resist twisting." },
            { text: "Only the left side is driven", bin: 0, why: "The right side lags behind." },
            { text: "A cross brace between the rails", bin: 1, why: "It keeps them parallel." },
            { text: "Stages nearly pulled apart at full height", bin: 0, why: "There's too little overlap to stay straight." }
          ], explain: "Push the carriage by hand at every height. If your hand feels it stick, the motor does too." }
      ]
    },
    {
      id: "speed", title: "Speed and force", minutes: 5,
      blocks: [
        { type: "text", html: "<p>A <strong>spool</strong>, pulley or sprocket turns rotation into a straight line.</p><p class=\"lesson-chain\">Line speed = π × diameter × RPM ÷ 60</p>" },
        { type: "calc", title: "Size the spool",
          intro: "The load is 10 pounds. The shaft can turn with 15 in·lb of torque.",
          inputs: [
            { id: "d", label: "Spool diameter", min: 0.5, max: 4, step: 0.1, value: 1.5, unit: "in" },
            { id: "r", label: "Spool speed", min: 30, max: 600, step: 10, value: 200, unit: "RPM" }
          ],
          outputs: [
            { label: "Line speed", unit: "in/s", digits: 1, calc: (v) => Math.PI * v.d * v.r / 60 },
            { label: "Pull", unit: "lb", digits: 1, calc: (v) => 15 / (v.d / 2) }
          ],
          say: (v) => 15 / (v.d / 2) > 12 ? "It can lift 10 pounds with some to spare." : "Not enough pull. Friction and acceleration need extra. Use a smaller spool or more gear reduction.",
          note: "In cascade rigging, the drive line carries more than the load itself." },
        { type: "question", id: "speed-1", prompt: "You double the spool's diameter. What happens?",
          options: [
            { text: "It lifts twice as fast with half the pull", correct: true },
            { text: "It lifts twice as fast with the same pull", why: "The torque now acts farther out." },
            { text: "It lifts at the same speed with twice the pull", why: "That's backward." }
          ], explain: "It's the same trade as gears." },
        { type: "question", id: "speed-2", prompt: "The line piles up on the spool in layers. Why does that matter?",
          options: [
            { text: "The spool acts bigger, so the lift speed and height change", correct: true },
            { text: "It looks messy, but nothing changes", why: "The size that matters is where the line sits." },
            { text: "It makes the line stronger", why: "It doesn't." }
          ], explain: "Use a spool that's wide enough for one even layer." }
      ]
    },
    {
      id: "safe", title: "Control it and service it", minutes: 6,
      blocks: [
        { type: "list", title: "Give it limits", items: [
          "<strong>Home it.</strong> Start at a known bottom position each time.",
          "<strong>Soft limits.</strong> The code stops it before each end.",
          "<strong>Hard stops.</strong> The stages can't come apart, even if the code fails.",
          "<strong>Smooth moves.</strong> Ramp the speed up and down."
        ] },
        { type: "note", warning: true, title: "Never trust a raised lift", html: "<p>A motor can't be trusted to hold it. A line can snap. Before hands go near it, lower it or put in a solid block, then unplug the battery.</p>" },
        { type: "text", html: "<h3>Ursula's heights</h3><p>Ursula's code had a name for each height in 2025. The numbers are <strong>motor turns</strong> from the bottom.</p>" },
        { type: "cards", items: [
          { title: "Start and L1", html: "2 turns" },
          { title: "L2", html: "38 turns" },
          { title: "L3", html: "98 turns" },
          { title: "L4", html: "180 turns" }
        ] },
        { type: "question", id: "safe-1", prompt: "Someone turns Ursula on while the elevator is halfway up. The driver presses L4. What can happen?",
          options: [
            { text: "It tries to go too high, because the code thinks that halfway is zero", correct: true },
            { text: "It goes to L4 as usual, since the encoder remembers", why: "A motor's own encoder starts at zero each time." },
            { text: "It stays still, since it's already near L4", why: "It'll do all 180 turns from wherever it is." }
          ], explain: "That's why you home it first. Add a switch at the bottom, and set the count to zero there." },
        { type: "question", id: "safe-2", prompt: "For most heights, Ursula's code moved the <strong>coral arm</strong> first and then the elevator. Why does the order matter?",
          options: [
            { text: "The arm has to be out of the way before the elevator moves", correct: true },
            { text: "The arm's motor needs time to warm up", why: "Motors don't need that." },
            { text: "The elevator can't lift while the arm is down", why: "It can. It might hit something, though." }
          ], explain: "Look closely, and there's a catch: the code <em>started</em> the arm and went straight on. It never checked that the arm had arrived. It's better to wait for it." },
        { type: "order", id: "safe-3", prompt: "Get a new lift ready to run fast.",
          steps: [
            "Slide it by hand through its full range",
            "Check the hard stops and the overlap",
            "Run it slowly, with one person ready to disable",
            "Set the home position and the soft limits",
            "Run it with the real load",
            "Raise the speed, and check the line for wear"
          ],
          hint: "Hands first, then slow power, then limits, then speed.", explain: "If it isn't smooth by hand, power will only break it faster." },
        { type: "question", id: "safe-4", prompt: "A lift's current goes up at the same height every time. What does it tell you?",
          options: [
            { text: "Something is rubbing or binding there", correct: true },
            { text: "The battery is getting low", why: "It would affect every height." },
            { text: "The lift is moving faster there", why: "Friction or a bind is more likely." }
          ], explain: "Log it. It's an early warning, before something breaks." },
        { type: "question", id: "safe-5", prompt: "You need to fix a pulley at the top of a raised lift. What do you do?",
          options: [
            { text: "Block or lower it, then unplug the battery", correct: true },
            { text: "Set the motors to brake mode", why: "They slow it down, but they may not hold it." },
            { text: "Have two people hold it while you work", why: "People slip." }
          ], explain: "A solid block doesn't get tired." },
        { type: "links", title: "Go deeper", items: [
          { text: "FRCDesign.org mechanism examples", url: "https://www.frcdesign.org/mechanism-examples/" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "kinds", prompt: "Why use an elevator with several stages?",
        options: [
          { text: "It reaches high but starts short", correct: true },
          { text: "It weighs less than one long pole", why: "It usually weighs more." },
          { text: "It never needs adjusting", why: "It does." }
        ], explain: "Robots have to fit in a starting size." },
      { id: "f2", lesson: "kinds", prompt: "In cascade rigging, how do the stages move?",
        options: [
          { text: "All together", correct: true },
          { text: "One at a time, from the bottom", why: "That can happen with continuous rigging." },
          { text: "In opposite directions", why: "They all go up." }
        ], explain: "Each stage pulls the next." },
      { id: "f14", lesson: "kinds", prompt: "A cascade lift's first stage rises 15 inches. How high in total does the carriage on it rise?",
        options: [
          { text: "About 30 inches", correct: true },
          { text: "About 15 inches", why: "That's only the stage. The carriage also climbs the stage." },
          { text: "About 45 inches", why: "That would take one more stage." }
        ], explain: "15 with the stage, and 15 more along it." },
      { id: "f3", lesson: "kinds", prompt: "What is a lead screw good at?",
        options: [
          { text: "Strong, slow moves that hold their place", correct: true },
          { text: "Very fast, long moves", why: "It's slow." },
          { text: "Moving in a circle", why: "It moves in a line." }
        ], explain: "It trades speed for force." },
      { id: "f4", lesson: "bind", prompt: "What is racking?",
        options: [
          { text: "One side gets ahead, and the carriage twists and sticks", correct: true },
          { text: "The line comes off the spool while the lift is going down", why: "That's a different problem." },
          { text: "The motor spins with no load", why: "That's free speed." }
        ], explain: "Think of a sticky drawer." },
      { id: "f5", lesson: "bind", prompt: "What helps a carriage resist twisting?",
        options: [
          { text: "Bearings spaced far apart", correct: true },
          { text: "A stronger motor, geared lower", why: "It forces it, but doesn't stop the twist." },
          { text: "A thinner line", why: "It has no effect on twist." }
        ], explain: "A long base is steadier." },
      { id: "f6", lesson: "bind", prompt: "Why keep overlap between stages?",
        options: [
          { text: "So the lift stays stiff at full height", correct: true },
          { text: "To make it lighter", why: "More overlap means more material." },
          { text: "So that it looks better when it's folded", why: "That isn't the reason." }
        ], explain: "Too little, and it wobbles or binds." },
      { id: "f7", lesson: "bind", prompt: "A lift is sticky when you push it by hand. What next?",
        options: [
          { text: "Fix the alignment before you power it", correct: true },
          { text: "Add more motor power", why: "It will wear or break." },
          { text: "Tighten the line until it starts to move better", why: "That can make it worse." }
        ], explain: "Mechanics first." },
      { id: "f8", lesson: "speed", prompt: "What does a smaller spool do?",
        options: [
          { text: "Pulls harder, but moves slower", correct: true },
          { text: "Pulls harder and moves faster", why: "You can't get both." },
          { text: "Nothing, if the motor is the same", why: "It changes both." }
        ], explain: "Less distance for each turn." },
      { id: "f9", lesson: "speed", prompt: "A spool is 2 inches across and turns once. About how much line does it wind?",
        options: [
          { text: "About 6.3 inches", correct: true },
          { text: "2 inches", why: "That's across it, not around it." },
          { text: "About 3.1 inches", why: "That would be a 1-inch spool." }
        ], explain: "π × 2." },
      { id: "f10", lesson: "safe", prompt: "What are soft limits?",
        options: [
          { text: "Stops that are set in the code", correct: true },
          { text: "Rubber bumpers at each end", why: "Those are physical." },
          { text: "Limits that the driver may ignore", why: "The code applies them every time." }
        ], explain: "They act before the hard stops do." },
      { id: "f11", lesson: "safe", prompt: "Why home a lift at the start?",
        options: [
          { text: "So the robot knows where the bottom is", correct: true },
          { text: "So the motor can warm up", why: "It doesn't need to." },
          { text: "So the line gets stretched before the match", why: "You don't want that." }
        ], explain: "Each height is measured from there." },
      { id: "f12", lesson: "safe", prompt: "When is it safe to work under a raised lift?",
        options: [
          { text: "When it's blocked and the battery is unplugged", correct: true },
          { text: "When the driver has let go of the controls and stepped back", why: "It could still fall." },
          { text: "When it's in brake mode", why: "It may slip." }
        ], explain: "Lower it if you can." },
      { id: "f13", lesson: "safe", prompt: "What should you check on the line or belt often?",
        options: [
          { text: "Fraying and wear", correct: true },
          { text: "Its color", why: "It doesn't matter." },
          { text: "Its brand", why: "It doesn't matter once it's on." }
        ], explain: "Change it before it breaks, and carry a spare." }
    ]
  }
};
