// What is FIRST Tech Challenge?
// Season dates are for 2026-27 (BIOBUZZ) in Iowa. Check ftc-iowa and FIRST each fall.
window.TRAINING_LESSON = {
  certificateTitle: "What Is FIRST Tech Challenge?",
  goals: [
    "Explain what FTC is and who does what on a team.",
    "Describe what happens in a match and at an event.",
    "Follow Iowa's season from kickoff to championship.",
    "Use the <em>FIRST</em> Core Values to make a decision."
  ],

  lessons: [
    {
      id: "what", title: "What FTC is", minutes: 5,
      blocks: [
        { type: "text", html: "<p>In <strong><em>FIRST</em> Tech Challenge</strong> (FTC), teams design, build and program a robot for a new game each year. Robots play in alliances of <strong>two against two</strong>. The 2026–27 game is <strong>BIOBUZZ</strong>.</p><p>A match starts with an <strong>autonomous</strong> period, when the robot runs only on code. Then students drive it in the <strong>driver-controlled</strong> period, often called TeleOp.</p>" },
        { type: "cards", items: [
          { title: "Build", html: "Design, prototype, assemble and repair." },
          { title: "Code", html: "Driver controls, autonomous and sensors." },
          { title: "Share", html: "Portfolio, judging, outreach and media." },
          { title: "Run the team", html: "Planning, budget, safety and strategy." }
        ] },
        { type: "note", title: "You'll do more than one job", html: "<p>FTC teams are small, so everyone learns several parts. <strong>Everyone has a place here</strong>, including you, and including on your first day.</p>" },
        { type: "question", id: "what-1", prompt: "A new teammate likes to draw but has never built anything. What's a good first job?",
          options: [
            { text: "Sketch intake ideas with a builder, then help make one from cardboard", correct: true },
            { text: "Decorate the pit sign until they've learned to build", why: "It keeps them away from the engineering." },
            { text: "Watch building videos before touching any parts", why: "They'll learn faster by doing it with someone." }
          ], explain: "Start with what they like, and connect it to something real." },
        { type: "sort", id: "what-2", prompt: "Autonomous or driver-controlled?", bins: ["Autonomous", "Driver-controlled"],
          items: [
            { text: "The robot follows code with nobody touching a gamepad", bin: 0, why: "That's what autonomous means." },
            { text: "Two students steer and score", bin: 1, why: "They're using gamepads." },
            { text: "A sensor decides when to turn, and nobody can step in", bin: 0, why: "The code makes the decisions." },
            { text: "A driver changes the plan when the other team blocks the way", bin: 1, why: "People can adapt on the spot." }
          ], explain: "Good teams practice both." }
      ]
    },
    {
      id: "event", title: "At an event", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "Inspection", html: "Volunteers check that the robot follows the rules. You have to pass before you play." },
          { title: "Judging", html: "You tell judges about your robot and your team in an interview of at least 10 minutes." },
          { title: "Qualification matches", html: "You play with a different partner each time." },
          { title: "Playoffs", html: "Top teams pick alliance partners and play for the win." },
          { title: "Awards", html: "For the robot, for the engineering process and for the team." }
        ] },
        { type: "sort", id: "event-1", prompt: "Where does it happen?", bins: ["Pit", "Field", "Judging"],
          items: [
            { text: "Charging batteries", bin: 0, why: "Batteries and tools stay in your pit." },
            { text: "Talking about your portfolio", bin: 2, why: "Judges use it to learn about your process." },
            { text: "Working with an alliance partner to score", bin: 1, why: "That's a match." },
            { text: "Fixing a loose wheel between matches", bin: 0, why: "Repairs happen in the pit." },
            { text: "Explaining what you learned from a failure", bin: 2, why: "It's a great story for judges." }
          ], explain: "If you have free time, spend it in the pit or watching matches." },
        { type: "question", id: "event-2", prompt: "You have a match in 15 minutes with a partner you've never met. What do you do first?",
          options: [
            { text: "Find them, and ask what their robot does well", correct: true },
            { text: "Practice your own plan, and tell them on the field", why: "You may both go for the same thing." },
            { text: "Look up their score, and plan around it", why: "A two-minute talk tells you much more." }
          ], explain: "A simple shared plan beats two good separate ones." },
        { type: "question", id: "event-3", prompt: "Your alliance partner's wheel falls off before a match, and you have a spare that fits. What do you do?",
          options: [
            { text: "Offer it, and help while your teammates get your robot ready", correct: true },
            { text: "Offer it if they'll follow your strategy", why: "Help with a price on it isn't Coopertition." },
            { text: "Wish them luck, and plan to play alone", why: "They're your partner. You both lose if they can't move." }
          ], explain: "Helping them helps you, and it's also just right." }
      ]
    },
    {
      id: "season", title: "The Iowa season", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Fall kickoff", html: "The game is revealed. BIOBUZZ kicked off on September 12, 2026." },
          { title: "League meets", html: "Several short events from October to January. You play, learn and improve." },
          { title: "League tournament", html: "A full event with judging, matches, playoffs and awards." },
          { title: "Iowa Championship", html: "February 26–27, 2027, in Coralville, for teams that qualify." }
        ] },
        { type: "note", title: "Dates change", html: "<p>Check FTC Iowa before you plan anything.</p>" },
        { type: "order", id: "season-1", prompt: "Put the season in order.",
          steps: [
            "Learn tools and set up team roles",
            "Watch the game reveal and read the manual",
            "Prototype and build the first robot",
            "Play in league meets, and improve after each one",
            "Go to the league tournament with judging and awards",
            "Qualify for the Iowa Championship"
          ],
          hint: "Meets come before the tournament. Everything starts with the game reveal.", explain: "You don't need a perfect robot at the first meet. You need one that moves." },
        { type: "question", id: "season-2", prompt: "Your robot can only drive at the first league meet. Should you go?",
          options: [
            { text: "Yes. You'll learn a lot, and you can help your partners", correct: true },
            { text: "No. Wait until it can score", why: "You'd lose matches, practice and ideas." },
            { text: "Only if you can borrow a scoring mechanism", why: "It's not needed. Driving well is already useful." }
          ], explain: "Meets are made for learning." }
      ]
    },
    {
      id: "values", title: "FIRST Core Values", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Discovery", html: "We explore new skills and ideas." },
          { title: "Innovation", html: "We use creativity and persistence to solve problems." },
          { title: "Impact", html: "We apply what we learn to improve our world." },
          { title: "Inclusion", html: "We respect each other and embrace our differences." },
          { title: "Teamwork", html: "We are stronger when we work together." },
          { title: "Fun", html: "We enjoy and celebrate what we do!" }
        ] },
        { type: "sort", id: "values-1", prompt: "Which Core Value fits best?", bins: ["Innovation", "Impact", "Inclusion", "Teamwork"],
          items: [
            { text: "Trying a sixth version after five failed", bin: 0, why: "That's persistence." },
            { text: "Making sure that the quietest person picks a design too", bin: 2, why: "Everyone's ideas count." },
            { text: "Building a reacher for a neighbor who can't bend down", bin: 1, why: "You used your skills to help someone." },
            { text: "Swapping jobs so that the programmer can go home on time", bin: 3, why: "You covered for each other." }
          ], explain: "Most good moments fit more than one." },
        { type: "text", html: "<h3>Gracious Professionalism and Coopertition</h3><p>Do high-quality work and treat people well. Compete hard, and help your opponents anyway.</p>" },
        { type: "question", id: "values-2", prompt: "You lose because your partner's robot stopped moving. What do you say?",
          options: [
            { text: "“Good try. Want help figuring out what happened?”", correct: true },
            { text: "“It's okay. We'd have won with a different partner.”", why: "That's blame with a smile." },
            { text: "Nothing. It's better to stay quiet when you're upset", why: "They probably feel awful. One kind sentence helps." }
          ], explain: "You may be partners again in an hour." },
        { type: "links", title: "Next steps", items: [
          { text: "FTC game and season materials", url: "https://ftc-resources.firstinspires.org/ftc/game" },
          { text: "FTC documentation", url: "https://ftc-docs.firstinspires.org/" },
          { text: "FTC Iowa videos", url: "https://www.youtube.com/@FTCIowa" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "what", prompt: "How many robots are on one FTC alliance?",
        options: [
          { text: "Two", correct: true },
          { text: "Three", why: "That's FRC." },
          { text: "Four", why: "That's how many are on the whole field." }
        ], explain: "Two against two." },
      { id: "f2", lesson: "what", prompt: "What controls the robot in autonomous?",
        options: [
          { text: "Its own code", correct: true },
          { text: "One driver, instead of two", why: "Nobody drives in autonomous." },
          { text: "The referee's computer", why: "It keeps time. It doesn't drive." }
        ], explain: "Hands off the gamepads." },
      { id: "f3", lesson: "what", prompt: "Who can be on an FTC team?",
        options: [
          { text: "Students who want to learn, with or without experience", correct: true },
          { text: "Students who have already done a few years of LEGO League", why: "It helps, but it isn't required." },
          { text: "Students who can already code", why: "You'll learn here." }
        ], explain: "Nobody starts as an expert." },
      { id: "f4", lesson: "event", prompt: "What do you have to pass before you can play?",
        options: [
          { text: "Inspection", correct: true },
          { text: "The judging interview", why: "You don't pass or fail an interview." },
          { text: "A driving test", why: "There isn't one." }
        ], explain: "Check your robot against the list at home first." },
      { id: "f5", lesson: "event", prompt: "What's special about qualification matches?",
        options: [
          { text: "Your alliance partner changes each time", correct: true },
          { text: "You play alone", why: "You always have a partner." },
          { text: "Only the top-ranked teams get to play them", why: "Everyone plays them." }
        ], explain: "So make friends quickly." },
      { id: "f6", lesson: "event", prompt: "How long is an FTC judging interview?",
        options: [
          { text: "At least 10 minutes", correct: true },
          { text: "About 1 minute", why: "You get much more time than that." },
          { text: "As long as you want", why: "The time is set, and it's the same for everyone." }
        ], explain: "There's a whole module on it." },
      { id: "f7", lesson: "event", prompt: "You're between matches. What's the most useful thing to do?",
        options: [
          { text: "Check the robot and change the battery", correct: true },
          { text: "Rebuild the arm", why: "Save big changes for home." },
          { text: "Leave the pit empty", why: "Judges may visit." }
        ], explain: "Check, charge, then watch some matches." },
      { id: "f8", lesson: "season", prompt: "When does the FTC game come out?",
        options: [
          { text: "In the fall", correct: true },
          { text: "In January", why: "That's FRC." },
          { text: "At the first meet", why: "Teams need time to build first." }
        ], explain: "FTC starts in September." },
      { id: "f9", lesson: "season", prompt: "What are league meets for?",
        options: [
          { text: "Playing, learning and improving during the season", correct: true },
          { text: "Picking the state champion", why: "That comes later." },
          { text: "Practicing in matches where nobody keeps the score", why: "Matches count toward your standing." }
        ], explain: "Fix one thing after each meet." },
      { id: "f10", lesson: "season", prompt: "Where do you check for the latest event dates?",
        options: [
          { text: "FTC Iowa and <em>FIRST</em>", correct: true },
          { text: "Last year's team calendar", why: "Dates change every year." },
          { text: "A video by another team", why: "It may be out of date or from another state." }
        ], explain: "Go to the source." },
      { id: "f11", lesson: "values", prompt: "What does Inclusion mean on our team?",
        options: [
          { text: "Everyone is respected and has real work to do", correct: true },
          { text: "Everyone does exactly the same job", why: "People can do different things and still belong." },
          { text: "New students watch until they've learned enough to help", why: "That leaves them out." }
        ], explain: "Everyone has a place here." },
      { id: "f12", lesson: "values", prompt: "Which one shows Coopertition?",
        options: [
          { text: "Lending a tool to a team you play next", correct: true },
          { text: "Playing easier against a new team", why: "Do your best, and help them afterward." },
          { text: "Agreeing on who will win", why: "That isn't fair to anyone." }
        ], explain: "Compete and help." },
      { id: "f13", lesson: "values", prompt: "You made a mistake that broke the arm. What do you do?",
        options: [
          { text: "Say so, and help fix it", correct: true },
          { text: "Wait to see whether anyone notices", why: "It costs time, and trust." },
          { text: "Say that the part was weak", why: "Even if it was, start with what you know." }
        ], explain: "Mistakes are how we learn, but only if we talk about them." }
    ]
  }
};
