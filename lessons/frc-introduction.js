// What is FIRST Robotics Competition?
// Sources: firstinspires.org, 5041 Program Handbook 2026-27, 5041cybears.org.
// Dates and event details change every season. Check them each fall.
window.TRAINING_LESSON = {
  certificateTitle: "What Is FIRST Robotics Competition?",
  goals: [
    "Explain what FRC is and what makes it more than a robot contest.",
    "Describe a season from kickoff to the off-season.",
    "Know what happens in the pit, on the field and in the stands.",
    "Use Gracious Professionalism and Coopertition in real situations.",
    "Pick two ways that you could help 5041 this year."
  ],

  lessons: [
    {
      id: "what", title: "What FRC is", minutes: 5,
      blocks: [
        { type: "image", src: "frc-logo.png", alt: "FIRST Robotics Competition logo" },
        { type: "text", html: "<p>In <strong><em>FIRST</em> Robotics Competition</strong> (FRC), high school teams design, build and program an industrial-size robot to play a brand-new game each year. Robots play in alliances of three against three. Each match starts with an <strong>autonomous</strong> period, when the robot runs on its own code. Then student drivers take over.</p><p>5041 has done this since 2014. We're based in West Branch, Iowa, and we also support <em>FIRST</em> Tech Challenge and <em>FIRST</em> LEGO League teams.</p>" },
        { type: "text", html: "<h3>It takes more than builders</h3>" },
        { type: "cards", items: [
          { title: "Build", html: "CAD, fabrication, drivetrains, mechanisms and repairs." },
          { title: "Electrical", html: "Wiring, sensors, batteries and troubleshooting." },
          { title: "Programming", html: "Driver controls, autonomous, vision and data." },
          { title: "Business and media", html: "Sponsors, fundraising, photos, website and awards." },
          { title: "Outreach", html: "Camps, demonstrations and mentoring younger teams." },
          { title: "Safety, scouting and drive team", html: "Keeping people safe, tracking match data and running the robot on the field." }
        ] },
        { type: "note", title: "You don't need experience", html: "<p>You can try several areas and change your mind. <strong>Everyone has a place here</strong> means that new students get real work, with someone to learn from.</p>" },
        { type: "question", id: "what-1", prompt: "A friend says, “I can't join robotics. I'm not good at building.” What's the most accurate reply?",
          options: [
            { text: "“We need writers, artists, planners and coders too, and we teach the building.”", correct: true },
            { text: "“You could come and watch until you feel ready to help.”", why: "Watching from the side isn't having a place. Offer something real to do." },
            { text: "“You'd have to learn CAD first, but after that it gets easier.”", why: "CAD is one path. It isn't a requirement for joining." }
          ], explain: "A team needs many kinds of people, and nobody starts out knowing how." },
        { type: "sort", id: "what-2", prompt: "Which part of the team would you find doing this?", bins: ["Technical", "Business and outreach"],
          items: [
            { text: "Testing how a roller grabs a game piece", bin: 0, why: "That's prototyping, a mechanical job." },
            { text: "Writing a thank-you note to a sponsor", bin: 1, why: "Business students keep those relationships going." },
            { text: "Finding out why a sensor reads zero", bin: 0, why: "That's electrical and programming work." },
            { text: "Teaching a robot activity at a STEM camp", bin: 1, why: "That's outreach." },
            { text: "Taking photos of students soldering", bin: 1, why: "Media tells the team's story." },
            { text: "Writing code for the autonomous period", bin: 0, why: "That's programming." }
          ], explain: "Plenty of students do both. A programmer can teach at a camp, and a writer can learn to wire." }
      ]
    },
    {
      id: "season", title: "The season", minutes: 5,
      blocks: [
        { type: "text", html: "<p>FRC runs all year, but it changes speed in January.</p>" },
        { type: "cards", items: [
          { title: "Fall", html: "Training, off-season robot work, outreach and sponsor contact." },
          { title: "January: Kickoff", html: "<em>FIRST</em> reveals the game. We read the manual and choose a strategy <strong>before</strong> we design anything." },
          { title: "Build season", html: "Prototype, CAD, build, wire, program and test." },
          { title: "Spring: competition", html: "Regional events, with matches, judging and repairs." },
          { title: "After the season", html: "Review, document, recruit and improve." }
        ] },
        { type: "order", id: "season-1", prompt: "Put these in the order that they happen.",
          steps: [
            "Train new students and get the shop ready",
            "Watch the game reveal and read the manual",
            "Prototype ideas and pick the best one",
            "Finish the robot and practice driving",
            "Compete at a regional event",
            "Review what to improve next year"
          ],
          hint: "The game is a secret until January, so design can't start before then.", explain: "Everything before Kickoff is preparation, so that January can go quickly." },
        { type: "question", id: "season-2", prompt: "It's Kickoff day. What should the team do first?",
          options: [
            { text: "Read the manual and agree on a strategy", correct: true },
            { text: "Start building the drivetrain to save time", why: "It may save a day, or cost a week if the game needs something else." },
            { text: "Copy last year's robot and adjust it later", why: "A new game can need a completely different robot." }
          ], explain: "Strategy decides what the robot has to do. The robot comes after that." },
        { type: "text", html: "<h3>Two house rules</h3><p>Routine 5041 meetings aren't held on Sundays, and on Wednesdays they end by <strong>6:00 p.m.</strong>, with cleanup finished by then. Those limits protect your time, even in build season. We also only meet when an approved adult is there.</p>" },
        { type: "question", id: "season-3", prompt: "It's 5:50 on a Wednesday and you're one bolt away from finishing. What do you do?",
          options: [
            { text: "Label it, clean up and leave by 6:00", correct: true },
            { text: "Stay late, since it only takes ten minutes", why: "“One last thing” is exactly what the rule is there to stop." },
            { text: "Ask a team captain for permission to stay", why: "Student leaders can't extend a meeting." }
          ], explain: "The robot will still be there tomorrow. A clear note helps the next person finish it." }
      ]
    },
    {
      id: "event", title: "At a regional", minutes: 6,
      blocks: [
        { type: "text", html: "<p>A regional is part sports event, part engineering fair. The Iowa Regional has been held at the University of Northern Iowa in Cedar Falls.</p>" },
        { type: "cards", items: [
          { title: "Pit", html: "Our workspace. We repair the robot, charge batteries and talk with judges and visitors." },
          { title: "Inspection", html: "Volunteers check that the robot follows the rules. You can't play until you pass." },
          { title: "Queue", html: "Where robots line up before a match." },
          { title: "Field", html: "Where alliances play. Only the drive team goes here." },
          { title: "Stands", html: "Where scouts collect data, and where everyone cheers." }
        ] },
        { type: "sort", id: "event-1", prompt: "Where does it happen?", bins: ["Pit", "Field", "Stands"],
          items: [
            { text: "Changing a battery between matches", bin: 0, why: "Batteries and repairs live in the pit." },
            { text: "Showing judges how the intake works", bin: 0, why: "Judges visit teams in the pit." },
            { text: "Running the autonomous routine", bin: 1, why: "Matches happen on the field." },
            { text: "Recording how often a robot scores", bin: 2, why: "Scouts need to see the whole field." },
            { text: "Working out strategy with the drivers in the match", bin: 1, why: "The drive team talks during the match." }
          ], explain: "If you're lost, head for the pit. Someone there will know what's next." },
        { type: "question", id: "event-2", prompt: "Your robot just finished a match and plays again in 40 minutes. What comes first in the pit?",
          options: [
            { text: "Inspect it for damage and change the battery", correct: true },
            { text: "Add the improvement you thought of last night", why: "A new part right before a match is a new way to fail." },
            { text: "Leave it alone, since it worked in that match", why: "A loose bolt or a frayed wire won't fix itself." }
          ], explain: "Check, repair, recharge. Improvements wait for a longer break." },
        { type: "list", title: "Be the team people remember for the right reasons", items: [
          "Thank the volunteers. They're there on their day off.",
          "Wear safety glasses in the pit and near the field.",
          "Stay with your buddy group, and don't leave the venue without an adult's permission.",
          "Take rule questions to the right adult or student representative. Don't argue with officials."
        ] }
      ]
    },
    {
      id: "values", title: "How we compete", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Gracious Professionalism", html: "Do high-quality work, compete hard, and treat everyone with respect while you do it." },
          { title: "Coopertition", html: "Help other teams even while you compete with them. Today's opponent may be your alliance partner in the next match." }
        ] },
        { type: "question", id: "values-1", prompt: "Before a playoff match, the team next door asks to borrow a tool. You're also making a repair. What's the best response?",
          options: [
            { text: "Lend it if you can do so safely, or help them find one", correct: true },
            { text: "Say no, because you may face them in the finals", why: "Winning because they couldn't fix a bolt isn't much of a win." },
            { text: "Lend it if they agree to pick you for their alliance", why: "Help that comes with a price isn't Coopertition." }
          ], explain: "You can protect your own repair and still help. Often it takes one minute." },
        { type: "question", id: "values-2", prompt: "A referee's call costs you the match, and you think it was wrong. What do you do?",
          options: [
            { text: "Tell your coach, so it goes through the question process", correct: true },
            { text: "Explain to the referee what they missed", why: "Students crowding a referee doesn't change calls, and it hurts how people see the team." },
            { text: "Post the video so other people can judge the call", why: "That embarrasses a volunteer and solves nothing." }
          ], explain: "Every event has an official way to ask. Use it, and stay kind." },
        { type: "links", title: "Next steps", items: [
          { text: "5041 CyBear Robotics website", url: "https://www.5041cybears.org" },
          { text: "FIRST Robotics Competition", url: "https://www.firstinspires.org/programs/frc" },
          { text: "The Blue Alliance: teams, matches and video", url: "https://www.thebluealliance.com" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "what", prompt: "How many robots are on one alliance in a match?",
        options: [
          { text: "Three", correct: true },
          { text: "Two", why: "That's FTC. FRC alliances have three." },
          { text: "One", why: "FRC robots never play alone." }
        ], explain: "Three against three." },
      { id: "f2", lesson: "what", prompt: "What happens in the autonomous period?",
        options: [
          { text: "The robot runs on code, with no driver control", correct: true },
          { text: "Drivers practice, and points don't count yet", why: "Autonomous points count." },
          { text: "One driver controls all three robots", why: "Nobody is driving during autonomous." }
        ], explain: "The code has to do it alone." },
      { id: "f3", lesson: "what", prompt: "How often does the FRC game change?",
        options: [
          { text: "Every year", correct: true },
          { text: "Every four years", why: "You may be thinking of the Olympics." },
          { text: "Only when a new robot controller comes out", why: "The game is new each season either way." }
        ], explain: "A new game means a new strategy and a new robot." },
      { id: "f4", lesson: "what", prompt: "Which student has a real role on an FRC team?",
        options: [
          { text: "All of them: a coder, a writer and a welder", correct: true },
          { text: "The welder and the coder, but not the writer", why: "Awards, sponsors and media all need good writing." },
          { text: "Only students who have taken an engineering class", why: "We teach what you need." }
        ], explain: "Technical and non-technical work both build the team." },
      { id: "f5", lesson: "season", prompt: "When is the FRC game revealed?",
        options: [
          { text: "At Kickoff in January", correct: true },
          { text: "At the start of the school year", why: "That's when FTC reveals its game." },
          { text: "At the first regional", why: "Teams need weeks to build for it first." }
        ], explain: "Build season starts at Kickoff." },
      { id: "f6", lesson: "season", prompt: "Why read the manual before designing?",
        options: [
          { text: "The rules and scoring decide what the robot must do", correct: true },
          { text: "The manual includes plans for a good robot", why: "It has rules, not a finished design." },
          { text: "Teams are quizzed on it at inspection", why: "Inspectors check the robot, not your memory." }
        ], explain: "A great robot for the wrong job doesn't score." },
      { id: "f7", lesson: "season", prompt: "When do routine 5041 meetings end on Wednesdays?",
        options: [
          { text: "By 6:00 p.m.", correct: true },
          { text: "By 8:30 p.m.", why: "Wednesdays end earlier than that." },
          { text: "Whenever the current task is done", why: "The limit doesn't move for unfinished work." }
        ], explain: "That includes cleanup." },
      { id: "f8", lesson: "season", prompt: "What's a good use of the off-season?",
        options: [
          { text: "Training, outreach and trying new ideas", correct: true },
          { text: "Waiting for the next game to come out", why: "Teams that train in the fall are ready in January." },
          { text: "Building next year's robot early", why: "You can't, because the game isn't known." }
        ], explain: "The off-season is where skills grow." },
      { id: "f9", lesson: "event", prompt: "What must a robot do before it can play?",
        options: [
          { text: "Pass inspection", correct: true },
          { text: "Win a practice match", why: "Practice matches don't clear you to play." },
          { text: "Be shown to the judges", why: "Judging and inspection are separate." }
        ], explain: "Inspectors check size, weight, wiring and safety." },
      { id: "f10", lesson: "event", prompt: "Why do scouts watch from the stands?",
        options: [
          { text: "To collect data for strategy and alliance selection", correct: true },
          { text: "To find out which teams break the rules", why: "That's the referees' job." },
          { text: "To record video for the team's social media", why: "That's useful, but it's media work." }
        ], explain: "Good data helps us choose partners and plan matches." },
      { id: "f11", lesson: "event", prompt: "You want to leave the venue to get food. What do you need?",
        options: [
          { text: "An adult's permission, and your group", correct: true },
          { text: "A text to a friend who's on the team", why: "Friends can't approve it." },
          { text: "A break in the match schedule", why: "Free time isn't permission." }
        ], explain: "Mentors need to know where everyone is." },
      { id: "f12", lesson: "values", prompt: "What does Coopertition mean?",
        options: [
          { text: "Competing hard while helping each other", correct: true },
          { text: "Letting weaker teams win sometimes", why: "You still try your best." },
          { text: "Sharing your strategy with everyone", why: "You can help without giving that away." }
        ], explain: "Good competition makes everyone better." },
      { id: "f13", lesson: "values", prompt: "Another team's robot won't connect, and your programmer has fixed that before. What fits our values?",
        options: [
          { text: "Offer to help while your own team keeps working", correct: true },
          { text: "Wait and see whether they ask you", why: "They may not know that you can help. Offer." },
          { text: "Tell your friends, so you can plan around it", why: "That uses their problem instead of helping with it." }
        ], explain: "Offering costs a few minutes." },
      { id: "f14", lesson: "values", prompt: "Which is Gracious Professionalism?",
        options: [
          { text: "Owning a mistake and fixing it well", correct: true },
          { text: "Being polite and hiding a problem with the robot", why: "Being nice doesn't replace honest, careful work." },
          { text: "Winning without breaking any rules", why: "It's also about how you treat people." }
        ], explain: "It means high-quality work and respect, together." }
    ]
  }
};
