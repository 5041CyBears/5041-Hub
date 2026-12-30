// General Robot Design (FRC), built on the 5041 Design Process poster.
window.TRAINING_LESSON = {
  certificateTitle: "FRC General Robot Design",
  goals: [
    "Use the 5041 Design Process from objectives to a finished part.",
    "Turn “make it good” into criteria that you can test.",
    "Trace where a hit goes through a frame.",
    "Tell strength from stiffness, and know which one you need.",
    "Keep weight low and centered.",
    "Design parts that you can fix in five minutes."
  ],

  lessons: [
    {
      id: "process", title: "The 5041 Design Process", minutes: 7,
      blocks: [
        { type: "posters", items: [
          { image: "5041-design-process.jpg", alt: "5041 Design Process poster with six steps, and a loop between steps 4 and 5", html: "Six steps. Notice the loop: steps 4 and 5 repeat until the prototype works." }
        ] },
        { type: "cards", items: [
          { title: "1. Set clear objectives", html: "Study the rules, choose a strategy and decide what matters most." },
          { title: "2. List criteria and constraints", html: "What must it do? What limits it? Think size, weight, reach and time." },
          { title: "3. Brainstorm and rapid prototype", html: "Foam board, cardboard, scrap wood. Quick and ugly is fine." },
          { title: "4. Develop the best prototype", html: "Rebuild the winner in something sturdier, such as hardwood, and test the moving parts." },
          { title: "5. Test and review", html: "Test it against your criteria. Find the flaws and go back to step 4." },
          { title: "6. Finalize and implement", html: "Make it from metal, plastic or another durable material, and put it on the robot." }
        ] },
        { type: "order", id: "process-1", prompt: "Put the design process in order.",
          steps: [
            "Set clear objectives",
            "List criteria and constraints",
            "Brainstorm and rapid prototype",
            "Develop the best prototype",
            "Test and review the prototype",
            "Finalize the design and put it on the robot"
          ],
          hint: "You can't judge an idea until you know what it has to do.", explain: "Cheap material first, expensive material last." },
        { type: "sort", id: "process-2", prompt: "Is this a criterion that you can test?", bins: ["Testable", "Too vague"],
          items: [
            { text: "Picks up the game piece in under 1 second", bin: 0, why: "You can time it." },
            { text: "Works really well", bin: 1, why: "How would you know? Say what “well” means." },
            { text: "Fits inside the frame when folded", bin: 0, why: "You can measure it." },
            { text: "Is strong", bin: 1, why: "Strong enough for what? Name the load." },
            { text: "Comes off with four bolts and one tool", bin: 0, why: "You can count them." },
            { text: "Holds the arm level for 10 seconds", bin: 0, why: "You can test it with a stopwatch." }
          ], explain: "If two people could disagree about whether it passed, add a number." },
        { type: "question", id: "process-3", prompt: "Your cardboard intake grabs the game piece on 9 of 10 tries. What's next?",
          options: [
            { text: "Build a sturdier version and test it against the criteria", correct: true },
            { text: "Cut the final version out of aluminum", why: "A design that is still changing is expensive in metal." },
            { text: "Start over, because it missed one time", why: "One miss is useful data. Find out why it happened." }
          ], explain: "That's step 4. Wood is still easy to change." },
        { type: "text", html: "<h3>What it looked like in 2026</h3>" },
        { type: "image", src: "5041/strategy-board.jpg", alt: "Whiteboard titled Game Strategy, with priorities and the words Short, Light, Fast", caption: "Our strategy board for Kuruk. “Climbing” is written as the <strong>last</strong> priority." },
        { type: "question", id: "process-4", prompt: "In week four, someone has a great idea for a climber. The board says “climbing last priority.” What do you do?",
          options: [
            { text: "Ask whether shooting and collecting work well yet", correct: true },
            { text: "Start on it, since it's a good idea", why: "It takes time away from what the team chose." },
            { text: "Take it off the board so nobody asks again", why: "It may still be worth doing later." }
          ], explain: "Kuruk did a few things well: floor intake, two shooters and room for about 30 balls. A clear strategy makes it easier to say “not yet.”" }
      ]
    },
    {
      id: "cad", title: "CAD answers questions", minutes: 5,
      blocks: [
        { type: "text", html: "<p><strong>CAD</strong> (computer-aided design) is an accurate digital model. We use <strong>Onshape</strong>, which runs in a browser, so a school computer or Chromebook works. CAD isn't a picture of the robot. It's how you answer questions before you cut anything:</p>" },
        { type: "list", items: [
          "Does it fit inside the frame and height limits?",
          "How far does the elevator have to travel?",
          "What does the arm hit on the way up?",
          "Where do the battery, wires and bumpers go?"
        ] },
        { type: "cards", items: [
          { title: "High position", image: "ursula-coral-high.jpg", alt: "CAD drawing of 5041's 2025 robot Ursula reaching a high scoring position", html: "In 2025 we used CAD to find how high Ursula's elevator had to lift." },
          { title: "Low position", image: "ursula-coral-low.jpg", alt: "CAD drawing of Ursula reaching a lower scoring position", html: "The same mechanism at a lower level needed a different arm angle." }
        ] },
        { type: "image", src: "hookiteration.png", alt: "Several versions of a climber hook in CAD", caption: "Our 2024 robot Bearthoven's climber hook went through several versions as we tested its shape and how it met the chain." },
        { type: "question", id: "cad-1", prompt: "You want to know whether the arm hits the bumper as it swings. What's the cheapest way to find out?",
          options: [
            { text: "Move the arm through its full range in CAD", correct: true },
            { text: "Build the arm and watch what happens", why: "It works, but it costs a day and maybe an arm." },
            { text: "Measure the arm when it's fully raised", why: "The problem may be halfway through the swing." }
          ], explain: "Check the whole path, not just the two ends." },
        { type: "links", title: "Start learning CAD", items: [
          { text: "Onshape for FIRST teams", url: "https://www.onshape.com/en/education/first-robotics" },
          { text: "FRCDesign.org guided course", url: "https://www.frcdesign.org/" }
        ] },
        { type: "text", html: "<h3>One intake, three versions</h3><p>This is how Ursula's coral intake changed in CAD in 2025.</p>" },
        { type: "cards", items: [
          { title: "Version 1", image: "5041/coral-intake-v1.jpg", alt: "A simple bent polycarbonate box on two arms", html: "A bent polycarbonate box on two arms." },
          { title: "Version 2", image: "5041/coral-intake-v2.jpg", alt: "The box with a stiff frame, two red cross bars and a gearbox plate", html: "A stiffer frame, cross bars, and a plate for a motor." },
          { title: "Final", image: "5041/coral-intake-final.jpg", alt: "An open intake with a black wheel, a red shaft and curved sides", html: "Open and curved, with a wheel that grips." }
        ] },
        { type: "question", id: "cad-2", prompt: "What's the best reason to keep the old versions?",
          options: [
            { text: "You can see what you tried, and why you changed it", correct: true },
            { text: "You can go back to version 1 if the final one looks strange", why: "Looks aren't a reason to go back." },
            { text: "Onshape charges you for deleting files", why: "It doesn't." }
          ], explain: "It also gives you real evidence for judges: “We made three versions, and here's what each one taught us.”" },
        { type: "text", html: "<h3>How we make parts</h3>" },
        { type: "cards", items: [
          { title: "3D printing", image: "5041/printers.jpg", alt: "Our row of Bambu Lab 3D printers", html: "Curved or odd shapes: pulleys, hoods, brackets, camera holders." },
          { title: "CNC cutting", image: "5041/cnc-cutting.jpg", alt: "Our X-Carve CNC cutting polycarbonate", html: "Flat plates of polycarbonate or aluminum: side panels, gearbox plates." }
        ] },
        { type: "sort", id: "cad-3", prompt: "Print it or cut it?", bins: ["3D print", "CNC cut"],
          items: [
            { text: "A curved hood for the shooter", bin: 0, why: "It isn't flat." },
            { text: "A side panel, 20 inches long and ¼ inch thick", bin: 1, why: "It's big and flat." },
            { text: "A pulley with 56 teeth", bin: 0, why: "It has fine teeth and flanges." },
            { text: "A plate that holds two bearings an exact distance apart", bin: 1, why: "Flat, stiff and accurate." }
          ], explain: "Flat and big goes to the X-Carve. Small and shaped goes to the printers." },
        { type: "image", src: "5041/cad-intake-panel.jpg", alt: "CAD drawing of an intake side panel with rows of triangular holes", caption: "Kuruk's intake panel, before we cut it. A DXF file from Onshape goes to the X-Carve's software." },
        { type: "question", id: "cad-4", prompt: "Why does the panel have triangles cut out of it?",
          options: [
            { text: "It gets much lighter, and stays stiff", correct: true },
            { text: "It's easier to see through", why: "It's clear plastic already." },
            { text: "It takes less time to cut", why: "It takes longer." }
          ], explain: "The strips between the holes work like a truss. Keep solid material around bearings and bolts." }
      ]
    },
    {
      id: "frame", title: "Frames, loads and stiffness", minutes: 7,
      blocks: [
        { type: "text", html: "<p>FRC robots hit things at full speed. For every part, ask: <strong>when it gets hit, where does the force go?</strong> That route is the <strong>load path</strong>. It should run through long, strong frame members, not through one small bracket.</p>" },
        { type: "cards", items: [
          { title: "Spreads the load", image: "fromfrontimpact.gif", alt: "Animation of a front hit spreading into several long frame members", html: "A front hit travels into several long members." },
          { title: "Bends the frame", image: "fromsideimpact.gif", alt: "Animation of a side hit pushing on fewer frame members", html: "A side hit pushes on fewer members, so the frame bends or twists more." }
        ] },
        { type: "text", html: "<h3>Strength isn't stiffness</h3><p><strong>Strength</strong> means that it doesn't break. <strong>Stiffness</strong> means that it doesn't flex. A part can survive every match and still flex enough to miss every shot.</p>" },
        { type: "image", src: "beam-deflection.png", alt: "A beam bending under a load", caption: "This beam hasn't broken, but it has moved." },
        { type: "list", title: "Make it stiffer without adding much weight", items: [
          "Shorten the unsupported span.",
          "Add a triangle: a gusset or a diagonal brace.",
          "Use tube instead of flat plate.",
          "Support shafts on both sides."
        ] },
        { type: "sort", id: "frame-1", prompt: "Which problem is it?", bins: ["Not strong enough", "Not stiff enough"],
          items: [
            { text: "The shooter wobbles, so shots land in different places", bin: 1, why: "Nothing broke. It moves too much." },
            { text: "A bracket snapped in a collision", bin: 0, why: "It broke, so it wasn't strong enough." },
            { text: "The elevator binds when it's fully extended", bin: 1, why: "The rails flex out of line." },
            { text: "The camera shakes and loses the target", bin: 1, why: "The mount flexes." },
            { text: "An axle is permanently bent after a hit", bin: 0, why: "A permanent bend means it was overloaded." }
          ], explain: "Flexing and springing back is stiffness. Bent for good or broken is strength." },
        { type: "question", id: "frame-2", prompt: "A corner of the frame flexes when you lean on it. What do you try first?",
          options: [
            { text: "Add a gusset to make a triangle", correct: true },
            { text: "Swap all the tube for a thicker wall", why: "That adds weight everywhere to fix one corner." },
            { text: "Tighten the bolts until it stops", why: "If the bolts are already tight, the shape is the problem." }
          ], explain: "A square can fold. A triangle can't." }
      ]
    },
    {
      id: "weight", title: "Weight, repair and the design review", minutes: 6,
      blocks: [
        { type: "text", html: "<p>Keep heavy things <strong>low and near the middle</strong>. A robot with its weight up high can tip when it stops or turns. A robot that is heavy on one side drives unevenly.</p>" },
        { type: "calc", title: "Will it tip?",
          intro: "Raise the center of mass and see how hard the robot can brake before it tips.",
          inputs: [
            { id: "h", label: "Center of mass height", min: 4, max: 36, step: 1, value: 12, unit: "in" },
            { id: "w", label: "Wheelbase", min: 18, max: 32, step: 1, value: 24, unit: "in" }
          ],
          outputs: [{ label: "Tips when braking harder than", unit: "g", digits: 2, calc: (v) => (v.w / 2) / v.h }],
          say: (v) => (v.w / 2) / v.h < 1 ? "Rubber wheels can grip at about 1 g, so this robot could tip in a hard stop." : "The wheels should slip before the robot tips.",
          note: "This assumes that the weight is centered front to back." },
        { type: "question", id: "weight-1", prompt: "Your robot tips when it stops quickly with the arm up. Which change helps most?",
          options: [
            { text: "Move heavy parts lower, and drive slower when the arm is up", correct: true },
            { text: "Add weight to the top to balance the arm", why: "That raises the center of mass and makes it worse." },
            { text: "Use wheels with more grip", why: "More grip stops it harder, so it tips more easily." }
          ], explain: "Lower mass and gentler stops both help." },
        { type: "text", html: "<h3>Design for the repair</h3><p>Everything outside the frame should be <strong>strong, flexible or easy to replace</strong>. In the design review, ask: <em>Can we fix this in five minutes between matches?</em></p>" },
        { type: "list", title: "Design review questions", items: [
          "Does it meet the size and weight rules?",
          "Where do the loads go?",
          "Can we make it with our tools and material?",
          "Are electronics protected, and can we still reach them?",
          "Where do the wires and bumpers go?",
          "Which parts will break first, and do we have spares?"
        ] },
        { type: "question", id: "weight-2", prompt: "The intake sticks out past the bumpers and will get hit. Which design is best?",
          options: [
            { text: "Plastic plates that flex and come off with four bolts", correct: true },
            { text: "Thick steel plates that will never bend", why: "The force has to go somewhere. It may break the part they're bolted to." },
            { text: "Thin 3D-printed plates with a sensor on the end", why: "They'll break on the first hit and take the sensor with them." }
          ], explain: "It flexes, and when it does break, you can swap it quickly." }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "process", prompt: "What comes right after setting objectives?",
        options: [
          { text: "Listing criteria and constraints", correct: true },
          { text: "Building a rapid prototype", why: "You need to know what success looks like first." },
          { text: "Choosing motors", why: "That comes once you know what the mechanism must do." }
        ], explain: "Criteria let you compare ideas fairly." },
      { id: "f2", lesson: "process", prompt: "Why prototype in cardboard or foam board?",
        options: [
          { text: "It's quick and cheap to change", correct: true },
          { text: "It's strong enough for testing at full speed", why: "It isn't. You use it to test the idea." },
          { text: "The rules require a prototype", why: "They don't. It's just smart." }
        ], explain: "Learn while mistakes are cheap." },
      { id: "f3", lesson: "process", prompt: "Your prototype fails a test. What does the process say to do?",
        options: [
          { text: "Improve it, then test it again", correct: true },
          { text: "Move on, and fix it on the final robot", why: "Fixing metal takes much longer." },
          { text: "Drop the idea and pick another", why: "One failed test usually means a change, not a new idea." }
        ], explain: "Steps 4 and 5 are a loop." },
      { id: "f4", lesson: "process", prompt: "Which is a constraint?",
        options: [
          { text: "It has to fit inside the frame perimeter", correct: true },
          { text: "We want to score as many points as we can", why: "That's an objective." },
          { text: "We'll try a claw and a roller", why: "Those are ideas." }
        ], explain: "A constraint is a limit that you can't cross." },
      { id: "f5", lesson: "cad", prompt: "What is the main reason to model a mechanism in CAD first?",
        options: [
          { text: "To answer fit and motion questions before cutting", correct: true },
          { text: "To have a nice picture for the judges", why: "That's a bonus." },
          { text: "To avoid building a prototype", why: "CAD can't show how a game piece really behaves." }
        ], explain: "CAD and prototypes answer different questions." },
      { id: "f6", lesson: "cad", prompt: "What can a prototype show you that CAD usually can't?",
        options: [
          { text: "How a real game piece squishes and rolls", correct: true },
          { text: "Whether the arm clears the frame", why: "CAD is good at that." },
          { text: "How far apart two shafts are", why: "CAD gives that exactly." }
        ], explain: "Real contact is hard to model." },
      { id: "f7", lesson: "frame", prompt: "What is a load path?",
        options: [
          { text: "The route a force takes through the structure", correct: true },
          { text: "The path that the robot drives on the field", why: "That's a drive path." },
          { text: "The order that parts are bolted together", why: "That's the assembly order." }
        ], explain: "Follow the force from the hit to the frame." },
      { id: "f8", lesson: "frame", prompt: "A shooter flexes and springs back. Which one does it lack?",
        options: [
          { text: "Stiffness", correct: true },
          { text: "Strength", why: "It isn't breaking or staying bent." },
          { text: "Weight", why: "Weight may help by accident, but it isn't the cause." }
        ], explain: "It moves too much under load." },
      { id: "f9", lesson: "frame", prompt: "Why do gussets help a frame corner?",
        options: [
          { text: "They form a triangle, which can't fold easily", correct: true },
          { text: "They add weight, which keeps the corner down", why: "The shape helps, not the weight." },
          { text: "They hide gaps in a crooked cut", why: "They may, but that doesn't make it stiff." }
        ], explain: "Triangles hold their shape." },
      { id: "f10", lesson: "frame", prompt: "Why support a shaft on both sides?",
        options: [
          { text: "So it doesn't bend under load", correct: true },
          { text: "So it spins faster", why: "It may lose less to friction, but that isn't the goal." },
          { text: "So the bolts can be smaller", why: "That isn't the reason." }
        ], explain: "A shaft held at one end acts like a diving board." },
      { id: "f11", lesson: "weight", prompt: "Where should the battery usually go?",
        options: [
          { text: "Low and near the center", correct: true },
          { text: "High, so it's easy to reach", why: "You want easy access, but not at that cost." },
          { text: "At the front, to help the robot push", why: "Uneven weight makes it harder to control." }
        ], explain: "It's one of the heaviest single parts." },
      { id: "f12", lesson: "weight", prompt: "When should you start tracking weight?",
        options: [
          { text: "From the first design", correct: true },
          { text: "When the robot is assembled", why: "By then, removing weight means rebuilding." },
          { text: "At inspection", why: "That's too late." }
        ], explain: "Keep a running list as parts are added." },
      { id: "f13", lesson: "weight", prompt: "What is the best plan for a part that will get hit?",
        options: [
          { text: "Let it flex, or make it quick to swap", correct: true },
          { text: "Make it thick enough that it can never fail", why: "Something else will fail, and it may be harder to fix." },
          { text: "Hope the drivers can avoid contact", why: "They can't always." }
        ], explain: "Plan for the hit." },
      { id: "f14", lesson: "weight", prompt: "Which question belongs in a design review?",
        options: [
          { text: "“Can we fix this in five minutes?”", correct: true },
          { text: "“Does this look better than last year's?”", why: "Looks don't keep it running." },
          { text: "“Who came up with this idea?”", why: "Review the design, not the person." }
        ], explain: "Think about the pit while you're still in CAD." }
    ]
  }
};
