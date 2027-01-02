// Belts, Chains and Custom Pulleys (FRC)
window.TRAINING_LESSON = {
  certificateTitle: "FRC Belts, Chains & Pulleys",
  goals: [
    "Choose between a belt and a chain, and say why.",
    "Match pitch, width and tooth profile.",
    "Plan center distance, tension and alignment before you cut.",
    "Know when a 3D-printed pulley is a good idea.",
    "Diagnose skipping, walking and derailing."
  ],

  lessons: [
    {
      id: "how", title: "How they move power", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Belts and chains carry rotation from one shaft to another. They're useful when the motor needs to sit somewhere safer than the mechanism.</p>" },
        { type: "cards", items: [
          { title: "Belt + pulley", html: "A flexible loop with teeth. Quiet, light and clean." },
          { title: "Chain + sprocket", html: "Metal links. Strong, adjustable and easy to repair." }
        ] },
        { type: "text", html: "<p>The ratio works just like gears: <strong>driven teeth ÷ driver teeth</strong>. A 25-tooth pulley driving a 50-tooth pulley is 2:1, so the output has half the speed and about twice the torque. Unlike a gear pair, both shafts turn the <strong>same way</strong>.</p>" },
        { type: "image", src: "belts-chains/ratio-examples.png", alt: "Examples of belt and chain ratios" },
        { type: "text", html: "<h3>Read the belt</h3><p>Most belts tell you what they are. This one, on the intake of 37123, one of our <strong>FTC</strong> robots, says <strong>HTD 425-5M-9</strong> and <strong>85T</strong>.</p>" },
        { type: "image", src: "5041/ftc-37123-belt.jpg", alt: "A black timing belt with the printed label HTD 425-5M-9 on the intake of FTC Team 37123", caption: "425 mm around, 5 mm pitch, 9 mm wide, 85 teeth." },
        { type: "question", id: "how-1", prompt: "You need a spare for that belt. Which one do you order?",
          options: [
            { text: "HTD, 5 mm pitch, 85 teeth, 9 mm wide", correct: true },
            { text: "HTD, 5 mm pitch, 9 mm wide, any length", why: "A belt is a closed loop. The length has to match too." },
            { text: "GT2, 5 mm pitch, 85 teeth, 9 mm wide", why: "The tooth shape is different, so it won't fit the pulley well." }
          ], explain: "Check: 85 teeth × 5 mm = 425 mm. Four things have to match: tooth shape, pitch, length and width." },
        { type: "cards", items: [
          { title: "Pitch", html: "The distance between teeth or chain pins. Parts only work together if it matches." },
          { title: "Center distance", html: "How far apart the shafts are." },
          { title: "Wrap", html: "How many teeth are touching. More wrap means less skipping." }
        ] },
        { type: "question", id: "how-2", prompt: "An 18-tooth sprocket drives a 54-tooth sprocket. What happens at the output?",
          options: [
            { text: "One-third of the speed, about three times the torque", correct: true },
            { text: "Three times the speed, one-third of the torque", why: "That's a big sprocket driving a small one." },
            { text: "The same speed, but in the opposite direction", why: "Chain keeps the direction the same, and the ratio isn't 1:1." }
          ], explain: "54 ÷ 18 = 3." },
        { type: "question", id: "how-3", prompt: "A tiny pulley drives a big one that is very close to it. The belt skips on the small pulley. Why there?",
          options: [
            { text: "Few teeth are touching, so each one carries more load", correct: true },
            { text: "The small pulley turns faster, so the belt can't keep up", why: "Speed isn't the problem. Contact is." },
            { text: "The belt is longer than it needs to be", why: "That's loose tension, which would show up in other ways too." }
          ], explain: "More wrap helps. Use a bigger small pulley, more distance or an idler." }
      ]
    },
    {
      id: "choose", title: "Belt or chain?", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "3 mm belt", html: "Small rollers, sensors and light conveyors. Not for drivetrains, climbers or heavy arms." },
          { title: "5 mm HTD belt", html: "Most FRC belt jobs. 9 mm wide for medium loads, 15 mm for heavy ones." },
          { title: "#25 chain", html: "Light to medium loads: intakes, elevators, many arms. Needs good alignment." },
          { title: "#35 chain", html: "Heavy loads and shock: climbers, big arms. Bigger, heavier and more forgiving." }
        ] },
        { type: "sort", id: "choose-1", prompt: "What would you reach for first?", bins: ["3 mm belt", "5 mm HTD belt", "#25 chain", "#35 chain"],
          items: [
            { text: "A light roller that feeds a sensor", bin: 0, why: "It's a small load in a small space." },
            { text: "A shooter wheel that must run smoothly", bin: 1, why: "Belts are smooth and quiet at speed." },
            { text: "A medium arm that you may need to adjust at an event", bin: 2, why: "You can shorten chain in the pit." },
            { text: "A climber that lifts the whole robot", bin: 3, why: "It takes a big load, with shock." }
          ], explain: "There's often more than one right answer. Be ready to explain your trade-off." },
        { type: "sort", id: "choose-2", prompt: "Is it a strength of belts or chain?", bins: ["Belt", "Chain"],
          items: [
            { text: "Doesn't need lubrication", bin: 0, why: "Belts run clean and dry." },
            { text: "Can be shortened with a hand tool", bin: 1, why: "Remove links and reconnect it." },
            { text: "Handles a design change to the spacing", bin: 1, why: "Add or remove links." },
            { text: "Runs quietly", bin: 0, why: "Rubber teeth make less noise than metal." },
            { text: "Has to be bought in a fixed length", bin: 0, why: "This is the belt's trade-off. Plan the spacing around it." }
          ], explain: "Belts reward good planning. Chain forgives changes." },
        { type: "question", id: "choose-3", prompt: "You have 3 mm belts in the bin, and the robot has 5 mm pulleys. Can you use them tonight?",
          options: [
            { text: "No. The pitch has to match", correct: true },
            { text: "Yes, if you tighten the belt more", why: "It would ride on top of the teeth and skip." },
            { text: "Yes, for light loads only", why: "The teeth don't line up at any load." }
          ], explain: "Check pitch, profile and width before you start." }
      ]
    },
    {
      id: "design", title: "Designing the run", minutes: 6,
      blocks: [
        { type: "list", title: "Before you cut metal", items: [
          "<strong>Match</strong> pitch, width, tooth profile and shaft size.",
          "<strong>Plan the tension.</strong> Use slots, an idler or an exact center distance for a belt.",
          "<strong>Line it up.</strong> The pulleys are in line with each other, and the pulleys and shafts are parallel.",
          "<strong>Support</strong> loaded shafts on both sides.",
          "<strong>Clear the path.</strong> Nothing should rub on the frame, wires or bumpers.",
          "<strong>Pack spares:</strong> belts, chain, master links and tools."
        ] },
        { type: "note", warning: true, title: "Fingers and moving belts don't mix", html: "<p>Disable the robot and unplug the battery before you touch a belt or chain. They can pull a finger in faster than you can let go.</p>" },
        { type: "order", id: "design-1", prompt: "Put the design steps in order.",
          steps: [
            "Work out the load and speed",
            "Choose the belt or chain size",
            "Pick the pulleys or sprockets for the ratio",
            "Set the center distance and a way to adjust tension",
            "Check alignment and clearance in CAD",
            "Test it under a real load"
          ],
          hint: "The load tells you the size. The size tells you which parts exist.", explain: "A belt's length and the center distance have to be chosen together." },
        { type: "question", id: "design-2", prompt: "You're using a belt with fixed-position shafts. What do you have to get right in CAD?",
          options: [
            { text: "The exact center distance for a belt length that you can buy", correct: true },
            { text: "The color and brand of the belt", why: "It doesn't affect the fit." },
            { text: "A bit of extra space, to fix later by cutting the belt", why: "You can't cut a belt loop shorter." }
          ], explain: "Use a belt calculator, and pick the belt before the plates are cut." }
      ]
    },
    {
      id: "fix", title: "Printed pulleys and fixing problems", minutes: 5,
      blocks: [
        { type: "text", html: "<p>A <strong>3D-printed pulley</strong> gives you any tooth count or shape overnight. It's great for prototypes and light rollers.</p>" },
        { type: "image", src: "5041/pulleys-12-24-36.jpg", alt: "Three pulleys side by side: black with 12 teeth, red with 24 and gray with 36", caption: "From our 5 mm Pulley Generator in Onshape: 12, 24 and 36 teeth. We have finished models from 10 to 36 teeth, for goBILDA's 8 mm REX shaft." },
        { type: "question", id: "fix-1", prompt: "All three fit the same 5 mm belt. Why is the 36-tooth pulley so much bigger?",
          options: [
            { text: "Every tooth takes 5 mm of the edge, so more teeth need a longer edge", correct: true },
            { text: "Its teeth are bigger, to carry more load", why: "Then the belt wouldn't fit." },
            { text: "It has the same edge, but thicker walls", why: "Look at the grooves. There are three times as many." }
          ], explain: "36 × 5 mm = 180 mm around. 12 × 5 mm = 60 mm. Three times the teeth, three times around." },
        { type: "question", id: "fix-2", prompt: "The motor drives the 12-tooth pulley, and the belt goes to the 36. What do you get?",
          options: [
            { text: "One-third of the speed, and about three times the torque", correct: true },
            { text: "Three times the speed, and one-third of the torque", why: "That's the 36 driving the 12." },
            { text: "The same speed, because the belt is the same", why: "The belt moves at one speed, but the bigger pulley needs more belt for each turn." }
          ], explain: "36 ÷ 12 = 3. Same math as gears." },
        { type: "image", src: "5041/kuruk-belts.jpg", alt: "Two black 3D-printed pulleys joined by timing belts on our 2026 robot", caption: "Pulleys that we printed for Kuruk. We make our own in both 3 mm and 5 mm pitch." },
        { type: "image", src: "5041/ftc-36378-intake.jpg", alt: "The intake of FTC Team 36378 with a purple printed pulley and a pink one marked 28", caption: "Team 36378, one of our FTC teams, prints the <strong>tooth count</strong> on each pulley. That saves a lot of counting." },
        { type: "question", id: "fix-3", prompt: "FTC Team 36378 has printed 26-tooth and 28-tooth pulleys. They swap the 26 on the roller for the 28. What changes?",
          options: [
            { text: "The roller turns a little slower and stronger", correct: true },
            { text: "The roller turns a little faster", why: "A bigger driven pulley slows it down." },
            { text: "Nothing, because two teeth is too little to matter", why: "It's about 8%. You'd also need to check the belt's tension." }
          ], explain: "Printing makes small changes cheap. Try both, and count the jams." },
        { type: "list", title: "Make it last", items: [
          "Use the right tooth profile. “Close enough” will skip.",
          "When the load may be more, bolt it to a metal hub or use a metal insert, so that plastic isn't gripping the shaft. A light roller can often run on a printed hole.",
          "Add flanges if the belt can walk sideways.",
          "Test it under a real load, and print spares."
        ] },
        { type: "image", src: "frcdesign/printed-pulley-insert.jpg", alt: "A black 3D-printed pulley with a toothed metal insert that has a hex hole", caption: "A printed pulley with a metal insert. The metal grips the hex shaft and spreads the force into the plastic. Picture: <a href=\"https://www.frcdesign.org/design-handbook/structure/design-for-3d-printing/\" target=\"_blank\" rel=\"noopener\">FRCDesign.org</a>." },
        { type: "question", id: "fix-4", multi: true, prompt: "You want to use a printed pulley on the intake at competition. What should you do?",
          options: [
            { text: "Test it with a real game piece and a full-speed motor", correct: true },
            { text: "Bolt it to a metal hub when the load may be more", correct: true },
            { text: "Bring spares", correct: true },
            { text: "Use whichever tooth shape is quickest to print", why: "The wrong profile will skip and wear." }
          ], explain: "Printed parts are fine when you've proven them and can replace them." },
        { type: "sort", id: "fix-5", prompt: "What's the likely cause?", bins: ["Loose", "Out of line", "Overloaded"],
          items: [
            { text: "The belt slowly walks off the edge of the pulley", bin: 1, why: "The pulleys aren't aligned and parallel." },
            { text: "The chain sags and slaps the frame", bin: 0, why: "It needs more tension." },
            { text: "Teeth shear off a tight, straight belt", bin: 2, why: "It needs a wider belt or a bigger pulley." },
            { text: "The chain climbs off one sprocket", bin: 1, why: "The sprockets aren't in the same plane." }
          ], explain: "Check tension, then alignment, then load. It's usually one of the first two." },
        { type: "question", id: "fix-6", prompt: "The intake belt skips when it grabs a game piece. What do you try first?",
          options: [
            { text: "Check the tension, alignment and wrap", correct: true },
            { text: "Raise the motor power to push through", why: "More torque makes it skip more." },
            { text: "Swap in any belt from the pit", why: "If it doesn't match, it will be worse." }
          ], explain: "Fix what's simple before you redesign." },
        { type: "links", title: "Useful references", items: [
          { text: "ReCalc belt and chain calculators", url: "https://www.reca.lc/" },
          { text: "WestCoast Products documentation", url: "https://docs.wcproducts.com/" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "how", prompt: "How do you find a belt or chain ratio?",
        options: [
          { text: "Driven teeth ÷ driver teeth", correct: true },
          { text: "Belt length ÷ center distance", why: "That doesn't give a ratio." },
          { text: "Driver teeth ÷ driven teeth", why: "That's upside down." }
        ], explain: "It's the same as for gears." },
      { id: "f2", lesson: "how", prompt: "What does pitch mean?",
        options: [
          { text: "The spacing between teeth or pins", correct: true },
          { text: "The angle that the belt runs at", why: "That isn't what pitch means here." },
          { text: "The width of the belt", why: "Width is a separate number." }
        ], explain: "If the pitch doesn't match, nothing else matters." },
      { id: "f3", lesson: "how", prompt: "How does a belt differ from a pair of gears?",
        options: [
          { text: "Both shafts turn the same way", correct: true },
          { text: "It can't change speed", why: "It can, with different pulley sizes." },
          { text: "It doesn't need to be lined up", why: "It does. Belts walk off if they aren't." }
        ], explain: "Two meshed gears turn in opposite directions." },
      { id: "f4", lesson: "choose", prompt: "Which is best for a heavy climber?",
        options: [
          { text: "#35 chain", correct: true },
          { text: "3 mm belt", why: "It's far too light." },
          { text: "A printed pulley and a 9 mm belt", why: "That's risky with the robot's full weight." }
        ], explain: "Heavy load and shock call for #35." },
      { id: "f5", lesson: "choose", prompt: "Which is easiest to shorten at an event?",
        options: [
          { text: "Chain", correct: true },
          { text: "Belt", why: "A belt is a fixed loop." },
          { text: "Neither one", why: "You can take links out of chain." }
        ], explain: "Bring a chain tool and spare links." },
      { id: "f6", lesson: "choose", prompt: "Why would you pick a belt for a shooter?",
        options: [
          { text: "It's smooth and quiet at high speed", correct: true },
          { text: "It can take more shock than #35 chain", why: "Chain is better for shock." },
          { text: "It never needs tension", why: "It does need it." }
        ], explain: "Smooth motion means steadier shots." },
      { id: "f7", lesson: "choose", prompt: "A 9 mm belt keeps shearing teeth under a heavy load. What's a sensible change?",
        options: [
          { text: "A 15 mm belt", correct: true },
          { text: "A 3 mm belt", why: "That's smaller and weaker." },
          { text: "Less tension", why: "It would skip as well." }
        ], explain: "Width shares the load across more rubber." },
      { id: "f8", lesson: "design", prompt: "What do belts need that chain is more forgiving about?",
        options: [
          { text: "The right center distance", correct: true },
          { text: "Matching pitch", why: "Both need that." },
          { text: "Shaft support", why: "Both need that." }
        ], explain: "You can't add a link to a belt." },
      { id: "f9", lesson: "design", prompt: "What does an idler do for a belt or chain?",
        options: [
          { text: "Adds tension or wrap", correct: true },
          { text: "Changes the ratio", why: "Only the driver and driven teeth do that." },
          { text: "Makes the motor stronger", why: "It doesn't add power." }
        ], explain: "It's a simple way to fix a loose run." },
      { id: "f10", lesson: "design", prompt: "What do you do before adjusting a chain on the robot?",
        options: [
          { text: "Disable it and unplug the battery", correct: true },
          { text: "Ask the driver to hold still", why: "A slip of the thumb could start the motor." },
          { text: "Put on thick gloves and go slowly", why: "A glove can get pulled in too." }
        ], explain: "Take the power away first." },
      { id: "f11", lesson: "fix", prompt: "A printed pulley will run somewhere that the load may be more, like an arm. How should it connect to the shaft?",
        options: [
          { text: "Through a metal hub or insert", correct: true },
          { text: "With glue around the shaft", why: "It will let go under load." },
          { text: "With a hole printed to fit tightly", why: "That can work for a light roller. With more load, the plastic rounds out." }
        ], explain: "Metal grips the shaft, and plastic carries the belt. A light load may not need it." },
      { id: "f12", lesson: "fix", prompt: "A belt keeps walking to one side. What do you check?",
        options: [
          { text: "Whether the pulleys are aligned and parallel", correct: true },
          { text: "Whether the motor is too fast", why: "Speed doesn't push it sideways." },
          { text: "Whether the belt is too wide", why: "A wide belt still runs straight if it's lined up." }
        ], explain: "Parallel shafts aren't enough. A pulley can sit too far along its shaft, or wobble on it. Flanges help, but fix the alignment first." },
      { id: "f13", lesson: "fix", prompt: "A printed pulley worked once on the bench. Is it ready for a match?",
        options: [
          { text: "Not until it's tested under a real load, with spares made", correct: true },
          { text: "Yes, because it worked", why: "One easy run doesn't prove much." },
          { text: "No, because printed parts aren't allowed", why: "Printed parts are common in FRC." }
        ], explain: "Prove it, then print two more." }
    ]
  }
};
