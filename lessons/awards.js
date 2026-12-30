// Submitted Awards (FRC). Deadlines and limits: firstinspires.org, 2027 season.
// Update every date and limit each fall. Conduct rules: Program Handbook, section 9.6.
window.TRAINING_LESSON = {
  certificateTitle: "FRC Submitted Awards",
  goals: [
    "Say which awards are submitted, who they're for and when they're due.",
    "Turn an activity into evidence of impact.",
    "Write short answers that prove a point.",
    "Plan the work so that nothing is late.",
    "Prepare for the Impact interview."
  ],

  lessons: [
    {
      id: "which", title: "Which award is which?", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "FIRST Impact Award", html: "For the <strong>team</strong>. It's the highest honor in FRC. How do you change your community and spread <em>FIRST</em>?" },
          { title: "FIRST Leadership Award", html: "For up to two <strong>students</strong> in 10th or 11th grade. It used to be called Dean's List." },
          { title: "Woodie Flowers Finalist Award", html: "For a <strong>mentor</strong>. Students write it." }
        ] },
        { type: "sort", id: "which-1", prompt: "Who is it for?", bins: ["The team", "A student", "A mentor"],
          items: [
            { text: "Ten years of growing STEM in our community", bin: 0, why: "That's Impact." },
            { text: "A junior who leads and lifts up other people", bin: 1, why: "That's the Leadership Award." },
            { text: "An adult who has taught and inspired students for years", bin: 2, why: "That's Woodie Flowers." }
          ], explain: "Each one has a different story and a different writer." },
        { type: "cards", items: [
          { title: "Leadership and Woodie Flowers", html: "Due <strong>February 4, 2027</strong>, 3:00 p.m. Eastern (2:00 p.m. Iowa time)" },
          { title: "Impact", html: "Due <strong>February 11, 2027</strong>, 3:00 p.m. Eastern (2:00 p.m. Iowa time)" }
        ] },
        { type: "note", title: "These dates are for 2027 only", html: "<p>Check the <em>FIRST</em> website before you plan. Late entries aren't accepted.</p>" },
        { type: "question", id: "which-2", prompt: "The Impact form closes at 3:00 p.m. Eastern. You're in Iowa, and you plan to submit at 2:30. What happens?",
          options: [
            { text: "You're 30 minutes late", correct: true },
            { text: "You have 30 minutes to spare", why: "3:00 Eastern is 2:00 in Iowa." },
            { text: "The form uses your local time", why: "It uses Eastern Time." }
          ], explain: "Plan to submit a day early. Websites get busy at the end." },
        { type: "question", id: "which-3", prompt: "A student wants to nominate the mentor who taught them CAD. Who writes the Woodie Flowers entry?",
          options: [
            { text: "Students do", correct: true },
            { text: "The mentor writes about their own work", why: "It has to be the students' view." },
            { text: "Another mentor, because it's about an adult", why: "Students lead this one." }
          ], explain: "It means the most when it's in your own words." }
      ]
    },
    {
      id: "evidence", title: "Collect the evidence", minutes: 6,
      blocks: [
        { type: "text", html: "<p>You can't write in February about what nobody wrote down in October. Collect it as it happens.</p>" },
        { type: "cards", items: [
          { title: "Activity", html: "What we did. “We ran a robot demo.”" },
          { title: "Output", html: "What we can count. “About 120 people came, and we stayed three hours.”" },
          { title: "Impact", html: "What changed. “Six of them joined a robotics team that fall.”" }
        ] },
        { type: "text", html: "<p>Here's a real one from 5041: our LEGO League program grew from <strong>1 team with 9 students</strong> to <strong>7 teams with 53 students</strong> in about two years. In fall 2026 we also started <strong>3 FTC teams</strong>.</p>" },
        { type: "sort", id: "evidence-1", prompt: "Activity, output or impact? These are all ours.", bins: ["Activity", "Output", "Impact"],
          items: [
            { text: "We ran a robotics badge camp for Girl Scouts", bin: 0, why: "It says what we did." },
            { text: "About 98 students came to our 2025 STEM camps", bin: 1, why: "It's a count." },
            { text: "LEGO League grew from 9 students to 53", bin: 2, why: "Something changed and lasted." },
            { text: "We gave robot demonstrations at the Iowa State Fair", bin: 0, why: "It says what we did, not what changed." },
            { text: "Our school added a robotics class that earns credit", bin: 2, why: "It will still be there after we graduate." }
          ], explain: "Judges remember impact. Outputs make them believe it. You need all three." },
        { type: "list", title: "After each event, write down", items: [
          "the date, the place and who ran it",
          "how many people came, and how you counted",
          "one short story about one person",
          "a photo that you have permission to use",
          "what happened next"
        ] },
        { type: "question", id: "evidence-2", prompt: "You think that about 100 people visited your booth, but nobody counted. What do you write?",
          options: [
            { text: "“About 100, estimated from the handouts we gave away”", correct: true },
            { text: "“150,” since you probably missed some", why: "That's making up a number." },
            { text: "“Hundreds of people”", why: "It isn't true, and it's vague." }
          ], explain: "An honest estimate is fine when you say how you made it." },
        { type: "text", html: "<h3>FIRST has rules for words</h3><p>FIRST publishes a list of <strong>definitions</strong> for words such as Started, Mentored, Hosted, Supported and Reached. A judge will hold you to them.</p>" },
        { type: "sort", id: "evidence-3", prompt: "Which word is safest?", bins: ["Started", "Mentored", "Supported"],
          items: [
            { text: "We helped a LEGO League team every week, all season", bin: 1, why: "It was regular help over time." },
            { text: "Two of us helped all day at another team's event", bin: 2, why: "You helped at something that someone else ran." },
            { text: "We found the coach, got the money and set up a brand-new team", bin: 0, why: "It wouldn't exist without you." }
          ], explain: "Look up the exact wording before you write. Some words count only after the team has competed." },
        { type: "question", id: "evidence-4", prompt: "A nearby team says you “started” their team. You really lent them parts and visited twice. What do you claim?",
          options: [
            { text: "That you supported them, and exactly what you did", correct: true },
            { text: "That you started them, since they said so", why: "<em>FIRST</em> has clear definitions for words like “started” and “mentored.”" },
            { text: "Nothing, because it was small", why: "It's real help. Describe it truthfully." }
          ], explain: "Check the official definitions, and keep the proof." }
      ]
    },
    {
      id: "write", title: "Write it", minutes: 7,
      blocks: [
        { type: "text", html: "<p>The 2027 Impact entry has <strong>three essays</strong> of up to <strong>4,000 characters</strong> each: how you spread the mission of <em>FIRST</em>, how you help the <em>FIRST</em> community, and how you inspire future STEM leaders and make it last.</p><p>A Woodie Flowers essay has up to 3,000 characters, and needs a photo of the mentor. For both, spaces count.</p>" },
        { type: "cards", items: [
          { title: "Say it", html: "One clear claim." },
          { title: "Prove it", html: "A number or a story." },
          { title: "So what?", html: "What changed." }
        ] },
        { type: "cards", items: [
          { title: "Weak", html: "“We are very passionate about outreach and do many amazing events for our community.”" },
          { title: "Strong", html: "“We noticed that no girls had joined in two years. So we started a build night with local Scouts. Of the 18 girls who came, 5 are on the team today.”" }
        ] },
        { type: "note", title: "That example is made up", html: "<p>It shows the shape of a good answer. Use only our own real numbers.</p>" },
        { type: "question", id: "write-1", prompt: "What makes the second one stronger?",
          options: [
            { text: "It has a need, an action and a result", correct: true },
            { text: "It's longer", why: "Long and empty is still empty." },
            { text: "It uses the word “noticed”", why: "One word doesn't do it." }
          ], explain: "You could cut every adjective and it would still work." },
        { type: "question", id: "write-2", prompt: "Your essay says “four troops.” Your summary says “five troops.” What's the problem?",
          options: [
            { text: "A judge who sees both may doubt all of your numbers", correct: true },
            { text: "Nothing. It's only one off", why: "Judges read both, and they notice." },
            { text: "You should use the bigger one", why: "Use the true one." }
          ], explain: "Keep one shared list of numbers. Everyone copies from it, and nobody types a number from memory." },
        { type: "question", id: "write-3", prompt: "Your draft is 5,200 characters. The limit is 4,000. What do you cut first?",
          options: [
            { text: "Repeated ideas, and sentences that prove nothing", correct: true },
            { text: "The numbers, because they're boring", why: "They're the proof." },
            { text: "Every space between words", why: "Nobody could read it." }
          ], explain: "Keep your best three stories. A list of 15 events tells the judges less." },
        { type: "question", id: "write-4", prompt: "You use an AI tool to tidy up an essay, and it adds “reached over 1,000 students.” What do you do?",
          options: [
            { text: "Take it out, and check every other fact", correct: true },
            { text: "Keep it, if it sounds about right", why: "It made that up. You'd be the one to sign it." },
            { text: "Change it to “nearly 1,000”", why: "It's still not a real number." }
          ], explain: "You're responsible for each word." },
        { type: "order", id: "write-5", prompt: "Write an essay.",
          steps: [
            "Read the question and the guidelines",
            "Gather your evidence, and pick the best stories",
            "Write one sentence that answers the question",
            "Write a full draft",
            "Check each fact against your records",
            "Cut it to the limit, and have someone new read it"
          ],
          hint: "Know the question first. Polish it last.", explain: "If a new reader can't say what your main point was, rewrite the start." }
      ]
    },
    {
      id: "plan", title: "Plan it, and tell it", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "September–October", html: "Read the guidelines. Collect last year's evidence." },
          { title: "November", html: "Choose stories. Students and mentors talk about nominations." },
          { title: "December", html: "First drafts." },
          { title: "January", html: "Edit, check facts, approve. Practice talking about it." },
          { title: "Early February", html: "Submit at least one day early." }
        ] },
        { type: "question", id: "plan-1", prompt: "It's January 20. Robot building is behind, and someone wants the award writers in the shop. What do you do?",
          options: [
            { text: "Keep a small writing team on it, with set dates", correct: true },
            { text: "Stop writing, and catch up in the last week", why: "You can't collect evidence and check facts in a week." },
            { text: "Give all of it to one person", why: "They'd be alone with a very big job." }
          ], explain: "The deadline won't move. Plan for build season back in November." },
        { type: "text", html: "<h3>The Impact interview</h3><p>It takes 12 minutes. Up to <strong>three students</strong> present, for no more than 7 minutes including setup. Then judges ask questions. One adult can come, but can't speak.</p>" },
        { type: "question", id: "plan-2", prompt: "In the interview, a judge asks for a number you don't remember. What do you say?",
          options: [
            { text: "“I don't remember the exact number. Here's our summary sheet.”", correct: true },
            { text: "Say a number that's close", why: "If it doesn't match your entry, they may doubt the rest." },
            { text: "Look at your mentor for the answer", why: "They have to stay silent." }
          ], explain: "Bring one page with your key numbers." },
        { type: "sort", id: "plan-3", prompt: "Good interview practice?", bins: ["Yes", "No"],
          items: [
            { text: "Everyone can tell every story", bin: 0, why: "Then anyone can answer." },
            { text: "Setting up a big display for 4 minutes", bin: 1, why: "Setup counts toward your 7." },
            { text: "Practicing with people who don't know the team", bin: 0, why: "They'll ask what judges ask." },
            { text: "A mentor adding a detail", bin: 1, why: "The adult has to stay silent." }
          ], explain: "Leave plenty of time for questions. That's where judges get to know you." },
        { type: "links", title: "Official pages", items: [
          { text: "2027 submitted awards and deadlines", url: "https://www.firstinspires.org/resources/library/frc/submitted-awards" },
          { text: "FIRST Impact Award", url: "https://www.firstinspires.org/resource-library/frc/first-impact-award-resources" }
        ] }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "which", prompt: "Who is the Impact Award for?",
        options: [
          { text: "The whole team", correct: true },
          { text: "One student", why: "That's the Leadership Award." },
          { text: "One mentor", why: "That's Woodie Flowers." }
        ], explain: "It's about what the team does for other people." },
      { id: "f2", lesson: "which", prompt: "Who writes the Woodie Flowers entry?",
        options: [
          { text: "Students", correct: true },
          { text: "The mentor", why: "They're the one being honored." },
          { text: "The school principal", why: "It should come from students." }
        ], explain: "Tell the story only students can tell." },
      { id: "f3", lesson: "which", prompt: "Who can be nominated for the Leadership Award?",
        options: [
          { text: "Students in 10th or 11th grade", correct: true },
          { text: "Any student on the team", why: "It's only for two grades." },
          { text: "Seniors only", why: "They can't be nominated." }
        ], explain: "A team can nominate up to two." },
      { id: "f4", lesson: "which", prompt: "When should you plan to submit?",
        options: [
          { text: "At least a day before the deadline", correct: true },
          { text: "In the last hour, for the most editing time", why: "One problem and you've missed it." },
          { text: "After the first event", why: "It'll be closed." }
        ], explain: "Late entries aren't accepted." },
      { id: "f5", lesson: "evidence", prompt: "Which is impact?",
        options: [
          { text: "“Two of the schools now have their own teams.”", correct: true },
          { text: "“We visited four schools.”", why: "That's an activity." },
          { text: "“210 students came.”", why: "That's an output." }
        ], explain: "Ask: what changed?" },
      { id: "f6", lesson: "evidence", prompt: "When should you write down event numbers?",
        options: [
          { text: "The same day", correct: true },
          { text: "When the essay is due", why: "You'll have forgotten." },
          { text: "Only if it was a big event", why: "Small events make great stories." }
        ], explain: "Five minutes now saves hours later." },
      { id: "f7", lesson: "evidence", prompt: "You don't have an exact count. What's honest?",
        options: [
          { text: "Give an estimate, and say how you got it", correct: true },
          { text: "Round it up a little, since you probably missed some", why: "That's not honest." },
          { text: "Leave it out and say “lots”", why: "It proves nothing." }
        ], explain: "Judges respect careful numbers." },
      { id: "f8", lesson: "write", prompt: "What are the three parts of a strong paragraph?",
        options: [
          { text: "A claim, proof, and why it matters", correct: true },
          { text: "A greeting, a list and a thank-you", why: "There's no proof." },
          { text: "Three different events", why: "Tell one well." }
        ], explain: "Say it, prove it, so what?" },
      { id: "f9", lesson: "write", prompt: "How many characters can each 2027 Impact essay have?",
        options: [
          { text: "4,000", correct: true },
          { text: "10,000", why: "That's much too long." },
          { text: "As many as you need", why: "There's a firm limit." }
        ], explain: "Spaces count too." },
      { id: "f10", lesson: "write", prompt: "Who checks the facts in the essay?",
        options: [
          { text: "The team does, against its records", correct: true },
          { text: "The judges, who look up each number", why: "They may just stop trusting it." },
          { text: "The writing software", why: "It can't know what happened." }
        ], explain: "Mark where each number came from." },
      { id: "f11", lesson: "plan", prompt: "When should you start on Impact?",
        options: [
          { text: "In the fall", correct: true },
          { text: "After kickoff", why: "You'll be busy with the robot." },
          { text: "In the week it's due", why: "There's no time to check facts." }
        ], explain: "Evidence takes months to collect." },
      { id: "f12", lesson: "plan", prompt: "How many students can present in the Impact interview?",
        options: [
          { text: "Up to three", correct: true },
          { text: "The whole team", why: "Only three can go." },
          { text: "Only the captain", why: "You can send up to three." }
        ], explain: "Each should know all of the stories." },
      { id: "f13", lesson: "plan", prompt: "What can the adult do in the interview?",
        options: [
          { text: "Watch silently", correct: true },
          { text: "Answer the hard questions", why: "Students answer." },
          { text: "Run the slides", why: "They can't take part." }
        ], explain: "It's the students' story." }
    ]
  }
};
