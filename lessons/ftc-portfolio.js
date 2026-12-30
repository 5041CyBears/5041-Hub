// FTC Engineering Portfolio. Rules: 2026-27 FTC Competition Manual, section 6. Check each fall.
window.TRAINING_LESSON = {
  certificateTitle: "FTC Engineering Portfolio",
  goals: [
    "Explain what the portfolio is for.",
    "Follow this season's rules.",
    "Turn notes into short evidence of good engineering.",
    "Lay out a page that a judge can read quickly.",
    "Plan it so it isn't written the night before."
  ],

  lessons: [
    {
      id: "what", title: "What it is", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Portfolio", html: "A short summary for judges. No more than 15 pages, plus a cover." },
          { title: "Notebook", html: "Your own notes, sketches and data all season. Judges don't need it, but you do." }
        ] },
        { type: "text", html: "<p>You need a portfolio to be considered for <strong>Inspire</strong>, <strong>Think</strong> and <strong>Control</strong>.</p>" },
        { type: "sort", id: "what-1", prompt: "Does it follow the 2026–27 rules?", bins: ["Yes", "No"],
          items: [
            { text: "A cover and 15 pages", bin: 0, why: "The cover doesn't count toward the 15." },
            { text: "8-point text, to fit more in", bin: 1, why: "Text must be at least 10 points." },
            { text: "A link to a video of the robot", bin: 1, why: "Judges don't look at links or videos." },
            { text: "“Emma R.”", bin: 0, why: "Use first names and a last initial." },
            { text: "Work from two seasons ago", bin: 1, why: "Only work since January 1, 2026 counts this season." },
            { text: "US Letter-size pages", bin: 0, why: "Letter and A4 are both fine." }
          ], explain: "Read the manual's portfolio section yourself. It's short." },
        { type: "question", id: "what-2", prompt: "You used an AI tool to help fix the grammar. What do you do?",
          options: [
            { text: "Say so in the portfolio", correct: true },
            { text: "Nothing, because it was only grammar", why: "The rules ask you to give credit." },
            { text: "Rewrite it all by hand", why: "You can use it. You have to be open about it." }
          ], explain: "Credit AI, outside help and pictures that you didn't make." },
        { type: "question", id: "what-3", prompt: "Judges have only a few minutes for each portfolio. What does that mean for you?",
          options: [
            { text: "The main point of each page should be clear in seconds", correct: true },
            { text: "Use every bit of space, so nothing is missed", why: "They'll miss everything." },
            { text: "Put the best part at the end", why: "They may not get there." }
          ], explain: "Write headings that say the point. “Our claw jams less because it's wider,” not “Claw.”" }
      ]
    },
    {
      id: "story", title: "Show your thinking", minutes: 7,
      blocks: [
        { type: "cards", items: [
          { title: "Problem", html: "What had to be better?" },
          { title: "Options", html: "What did you consider?" },
          { title: "Test", html: "What did you measure?" },
          { title: "Decision", html: "What did you choose, and why?" },
          { title: "Next", html: "What will you improve?" }
        ] },
        { type: "cards", items: [
          { title: "Just the news", html: "“We built a claw. Then we built a better claw. It works great.”" },
          { title: "Real evidence", html: "“Claw 1 dropped 8 of 20 pieces. We added soft pads and tried again: 2 of 20. We kept the pads. Next, we'll make it close faster.”" }
        ] },
        { type: "question", id: "story-1", prompt: "What makes the second one stronger?",
          options: [
            { text: "It shows a problem, a test and a decision", correct: true },
            { text: "It uses more words", why: "Length isn't the point." },
            { text: "The claw is better", why: "A bad claw with good testing makes a great page." }
          ], explain: "Judges are looking at how you think." },
        { type: "sort", id: "story-2", prompt: "Strong evidence or weak?", bins: ["Strong", "Weak"],
          items: [
            { text: "“Cycle time went from 14 to 9 seconds.”", bin: 0, why: "It has before and after." },
            { text: "“Everyone worked really hard.”", bin: 1, why: "True, but it shows nothing." },
            { text: "A photo with arrows that show what changed", bin: 0, why: "You see it at once." },
            { text: "“We used the engineering design process.”", bin: 1, why: "Show it. Don't just say it." },
            { text: "A chart comparing three ideas, with scores", bin: 0, why: "It shows how you chose." }
          ], explain: "If a judge could ask “How do you know?”, add the answer." },
        { type: "question", id: "story-3", prompt: "Your first arm failed completely. Should it go in the portfolio?",
          options: [
            { text: "Yes, with what you learned and changed", correct: true },
            { text: "No. It makes the team look bad", why: "Failing and learning is engineering." },
            { text: "Yes, but say that it was a success", why: "That isn't true, and judges may ask about it." }
          ], explain: "Often it's the best page in there." }
      ]
    },
    {
      id: "team", title: "Show your team", minutes: 5,
      blocks: [
        { type: "text", html: "<p>Half of the story is people: how you learn, plan, share and last.</p>" },
        { type: "cards", items: [
          { title: "Plan", html: "Goals, roles, budget, risks" },
          { title: "Learn", html: "Skills that students gained, and who taught them" },
          { title: "Connect", html: "Engineers and other experts you've learned from" },
          { title: "Reach", html: "People you've brought to <em>FIRST</em> and STEM" }
        ] },
        { type: "sort", id: "team-1", prompt: "Which award does it help most?", bins: ["Connect", "Reach", "Sustain"],
          items: [
            { text: "An engineer reviewed our CAD, and we changed two parts", bin: 0, why: "We learned from a professional." },
            { text: "We helped start a LEGO League team", bin: 1, why: "We brought in new people." },
            { text: "Eighth graders train the sixth graders on each job", bin: 2, why: "The team will last." }
          ], explain: "Say what changed because of it, not only that it happened." },
        { type: "question", id: "team-2", prompt: "“We went to an event with 200 people.” How do you make it better?",
          options: [
            { text: "Say what you did there, and what happened because of it", correct: true },
            { text: "Change it to 300", why: "That's not true." },
            { text: "Add more exclamation marks", why: "They don't add information." }
          ], explain: "“We let 60 kids drive the robot. Four came to our open house.” Only if it's true!" }
      ]
    },
    {
      id: "make", title: "Make it readable, on time", minutes: 6,
      blocks: [
        { type: "list", title: "A page that works", items: [
          "The heading says the main point.",
          "One big picture, with labels.",
          "Short text, 10 points or larger.",
          "One number that matters.",
          "Plenty of empty space."
        ] },
        { type: "order", id: "make-1", prompt: "Build the portfolio.",
          steps: [
            "Collect photos, tests and notes each week",
            "Choose your strongest stories",
            "Give each page one main point",
            "Draft the pages and check the rules",
            "Ask someone new to read it for two minutes",
            "Fix it, export it and check the file"
          ],
          hint: "Collect all season. Export last.", explain: "Ask your reader what they remember. If it isn't your main point, change the heading." },
        { type: "question", id: "make-2", prompt: "It's the night before, and you have 19 pages. What do you do?",
          options: [
            { text: "Cut the four weakest", correct: true },
            { text: "Shrink everything to fit onto 15", why: "Nobody can read it, and the text may be too small." },
            { text: "Hand in 19, and hope", why: "Pages past the limit may not be read, and it breaks a rule." }
          ], explain: "Fewer strong pages win." },
        { type: "question", id: "make-3", prompt: "How do you keep from writing it all at the end?",
          options: [
            { text: "Take ten minutes after each meeting to save a photo and three sentences", correct: true },
            { text: "Choose one person to remember everything", why: "They can't, and they may be sick." },
            { text: "Wait until the robot is finished", why: "It never is." }
          ], explain: "What did we try? What happened? What's next?" },
        { type: "links", title: "Official pages", items: [
          { text: "FTC game and season materials", url: "https://ftc-resources.firstinspires.org/ftc/game" },
          { text: "2026–27 Competition Manual (see section 6)", url: "https://ftc-resources.firstinspires.org/ftc/game/cm-html" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "what", prompt: "How many pages can the portfolio have?",
        options: [
          { text: "15, plus a cover", correct: true },
          { text: "As many as you like", why: "There's a limit." },
          { text: "15, with the cover included", why: "The cover is extra." }
        ], explain: "Use fewer if fewer tell the story." },
      { id: "f2", lesson: "what", prompt: "Which award needs a portfolio?",
        options: [
          { text: "Think", correct: true },
          { text: "Reach", why: "It isn't required for that." },
          { text: "Design", why: "It isn't required for that." }
        ], explain: "So do Inspire and Control." },
      { id: "f3", lesson: "what", prompt: "How do you write names?",
        options: [
          { text: "First name and last initial", correct: true },
          { text: "Full names", why: "Protect people's privacy." },
          { text: "No names at all", why: "First name and initial is fine." }
        ], explain: "“Emma R.”" },
      { id: "f4", lesson: "what", prompt: "Can you link to a video?",
        options: [
          { text: "Judges won't look at it", correct: true },
          { text: "Yes, and they'll watch it all", why: "They only look at the pages." },
          { text: "Only if it's short", why: "The length doesn't matter." }
        ], explain: "Use a series of photos instead." },
      { id: "f5", lesson: "story", prompt: "What should a design page show?",
        options: [
          { text: "Why you made your choice", correct: true },
          { text: "Every part number", why: "Save that for your parts list." },
          { text: "Only the final robot, looking its best", why: "They want to see how you got there." }
        ], explain: "Problem, options, test, decision." },
      { id: "f6", lesson: "story", prompt: "Which one is evidence?",
        options: [
          { text: "“It dropped 2 of 20.”", correct: true },
          { text: "“It hardly ever drops them.”", why: "How often?" },
          { text: "“We think it's great.”", why: "That's an opinion." }
        ], explain: "Count it." },
      { id: "f7", lesson: "story", prompt: "What do you do with a failure?",
        options: [
          { text: "Say what you learned from it", correct: true },
          { text: "Hide it", why: "You'd lose a great story." },
          { text: "Blame a part", why: "Show what you did about it." }
        ], explain: "Failure plus learning is engineering." },
      { id: "f8", lesson: "story", prompt: "What makes a good heading?",
        options: [
          { text: "It tells the main point", correct: true },
          { text: "It's one word, such as “Intake”", why: "It doesn't say anything about it." },
          { text: "It's a joke", why: "A judge may not get it." }
        ], explain: "“A wider intake cut jams in half.”" },
      { id: "f9", lesson: "team", prompt: "What does Connect look for?",
        options: [
          { text: "Learning from STEM professionals", correct: true },
          { text: "The number of followers you have", why: "That isn't it." },
          { text: "How well the wires are connected", why: "Funny, but no." }
        ], explain: "Say who, what you learned and what you changed." },
      { id: "f10", lesson: "team", prompt: "How should you write about outreach?",
        options: [
          { text: "What you did, who it reached and what changed", correct: true },
          { text: "The biggest number you can defend", why: "Judges want to know what happened." },
          { text: "As a list of dates", why: "It has no story." }
        ], explain: "Tell one well." },
      { id: "f11", lesson: "make", prompt: "What's the smallest text you can use?",
        options: [
          { text: "10 points", correct: true },
          { text: "6 points", why: "Too small to read, and against the rules." },
          { text: "Any size", why: "There's a minimum." }
        ], explain: "Bigger is better." },
      { id: "f12", lesson: "make", prompt: "When should you collect photos and test results?",
        options: [
          { text: "All season", correct: true },
          { text: "The week before the event", why: "You'll have forgotten what they show." },
          { text: "After the season", why: "It's too late." }
        ], explain: "Ten minutes at each meeting." },
      { id: "f13", lesson: "make", prompt: "How do you test a page?",
        options: [
          { text: "Have someone new read it, and ask what they remember", correct: true },
          { text: "Read it yourself again, slowly, from start to end", why: "You already know what it means." },
          { text: "Count the words", why: "It doesn't tell you whether it's clear." }
        ], explain: "If they remember your main point, it works." }
    ]
  }
};
