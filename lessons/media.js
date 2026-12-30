// Media Creation. Brand rules: 5041 Style Guide (2/11/2024). Privacy: Program Handbook, section 9.5.
window.TRAINING_LESSON = {
  certificateTitle: "Media Creation",
  goals: [
    "Use the 5041 colors, fonts and logo correctly.",
    "Plan photos and video before an event starts.",
    "Protect people's privacy and safety.",
    "Write posts that are clear, accurate and easy for everyone to read.",
    "Save files so that the team can find them next year."
  ],

  lessons: [
    {
      id: "brand", title: "The 5041 look", minutes: 6,
      blocks: [
        { type: "text", html: "<p>When people see our posters, robot and posts, they should know right away that it's us.</p>" },
        { type: "cards", items: [
          { title: "Red Berry #980000", html: "An accent for headings, shapes and important things." },
          { title: "Black #000000", html: "An accent, along with Red Berry." },
          { title: "Dark Gray 3 #666666", html: "Extra accents and some text." },
          { title: "Light Gray 3 #F3F3F3 and white", html: "Backgrounds that make the red stand out." }
        ] },
        { type: "cards", items: [
          { title: "Audiowide", html: "Titles and the team name." },
          { title: "Droid Sans, bold", html: "Section headings and labels." },
          { title: "Droid Serif", html: "Paragraphs." }
        ] },
        { type: "text", html: "<p>Use <strong>sharp edges</strong>, not curves. Divide spaces with “loading bar” lines, triangles and trapezoids. Don't outline a shape in a different color.</p>" },
        { type: "posters", items: [
          { image: "media/logos-wrong.png", alt: "Examples of incorrect uses of the 5041 logo", html: "These are all wrong. Don't recolor, stretch, rotate or add a shadow to the logo. Always include the team name and number or the gears with the bear." }
        ] },
        { type: "sort", id: "brand-1", prompt: "Does it follow the style guide?", bins: ["Yes", "No"],
          items: [
            { text: "The logo made wider to fill a banner", bin: 1, why: "Never change its proportions." },
            { text: "A Red Berry heading on a white background", bin: 0, why: "It's an accent on a light background." },
            { text: "A black-and-white logo as a watermark", bin: 0, why: "That's the right version for a watermark." },
            { text: "The bear on its own, with no name, number or gears", bin: 1, why: "One of them always goes with the bear." },
            { text: "A paragraph of text in Audiowide", bin: 1, why: "Audiowide is for titles. Use Droid Serif." },
            { text: "A trapezoid behind a section title", bin: 0, why: "Triangles and trapezoids are our shapes." }
          ], explain: "When you start from a template, copy it first, then edit the copy." },
        { type: "question", id: "brand-2", prompt: "You need the <em>FIRST</em> Tech Challenge logo for a flyer. Where do you get it?",
          options: [
            { text: "From the official <em>FIRST</em> brand page", correct: true },
            { text: "From an image search", why: "It may be old, altered or low quality." },
            { text: "Make a close copy with a similar font", why: "It's their logo. Use the real one." }
          ], explain: "Keep both logos clear and undistorted." }
      ]
    },
    {
      id: "people", title: "Safety and privacy", minutes: 5,
      blocks: [
        { type: "note", warning: true, title: "No photo is worth an injury", html: "<p>Wear safety glasses. Don't block walkways, tools or the drive team to get a shot.</p>" },
        { type: "list", title: "Before you post a photo of someone", items: [
          "Is there a photo release for them?",
          "Would they be happy to see it?",
          "Does it give away a full name, a school schedule or a location?",
          "If you aren't sure, ask a mentor."
        ] },
        { type: "text", html: "<p>Never post medical events, ROAR reports, discipline or hotel rooms.</p>" },
        { type: "question", id: "people-1", prompt: "You took a great close-up of a young camper. The caption has her full name and her troop number. What do you do?",
          options: [
            { text: "Check for a release, and take out the details that identify her", correct: true },
            { text: "Post it, because her family will love it", why: "That's for her family to decide, not you." },
            { text: "Post it, but blur the background", why: "Her name and troop are still there." }
          ], explain: "“A camper programs her first robot” tells the story just as well." },
        { type: "sort", id: "people-2", prompt: "Post it, or ask first?", bins: ["Post it", "Ask first"],
          items: [
            { text: "The robot scoring in a match", bin: 0, why: "It's public, and it's about the robot." },
            { text: "A student crying after a loss", bin: 1, why: "It's a private moment, even in a public place." },
            { text: "A sponsor's logo next to “proudly recommends 5041”", bin: 1, why: "You're speaking for them. Get their approval." },
            { text: "Hands wiring a control board", bin: 0, why: "There's nobody to identify." },
            { text: "A group photo with a student who doesn't have a release", bin: 1, why: "One missing release is enough to stop." }
          ], explain: "If it could embarrass someone or speak for someone, ask." }
      ]
    },
    {
      id: "plan", title: "Plan it, shoot it", minutes: 5,
      blocks: [
        { type: "cards", items: [
          { title: "Before", html: "Decide the goal, a shot list, who does what and which sponsors to mention." },
          { title: "During", html: "Get people, process and results, not only the robot." },
          { title: "After", html: "Choose the best, check permissions, post, save and say thanks." }
        ] },
        { type: "list", title: "A good shot list", items: [
          "<strong>People:</strong> students teaching, asking, laughing, solving.",
          "<strong>Process:</strong> prototypes, CAD, wiring, testing.",
          "<strong>Impact:</strong> camps, younger teams, community events.",
          "<strong>Results:</strong> matches, awards, what we learned."
        ] },
        { type: "order", id: "plan-1", prompt: "Cover an outreach event.",
          steps: [
            "Decide what the photos are for",
            "Make a shot list and share the jobs",
            "Take photos and write down names and numbers",
            "Pick the best, and check permissions",
            "Post with a caption that thanks people",
            "Save the files in the season folder"
          ],
          hint: "You can't pick the best photo before you've taken it, or know what's best until you know the goal.", explain: "The notes you take on the day are what make the caption and the award entry easy." },
        { type: "question", id: "plan-2", prompt: "You have 60 photos from an event, and all of them show the robot. What's missing?",
          options: [
            { text: "People learning, teaching and working together", correct: true },
            { text: "More angles of the robot", why: "You have plenty." },
            { text: "A photo of the trophy table", why: "It's nice to have, but it isn't the story." }
          ], explain: "Our story is about students. The robot is how we tell it." }
      ]
    },
    {
      id: "write", title: "Write it so people get it", minutes: 6,
      blocks: [
        { type: "cards", items: [
          { title: "First draft", html: "“Robotics thing went good today. Thanks everyone!!!”" },
          { title: "Better", html: "“5041 students helped local Girl Scouts build and program robots at a STEM camp. Thank you to our student mentors and families for making it happen.”" }
        ] },
        { type: "text", html: "<p>The better one says <strong>who, what and why it matters</strong>, and thanks someone by name.</p>" },
        { type: "question", id: "write-1", prompt: "Which sponsor post is best?",
          options: [
            { text: "“Thank you, [Sponsor]. Your support bought the material for this year's climber.”", correct: true },
            { text: "“Shoutout to all of our amazing sponsors!”", why: "It's friendly, but nobody feels thanked." },
            { text: "“[Sponsor] is the best machine shop in Iowa.”", why: "That's a claim we can't back up, or make for them." }
          ], explain: "Name them, and say what they made possible." },
        { type: "list", title: "Make it work for everyone", items: [
          "Add alt text to every image.",
          "Caption every video.",
          "Don't put important information only in a picture. Type the date and place too.",
          "Use strong contrast and big enough text."
        ] },
        { type: "sort", id: "write-2", prompt: "Can everyone use it?", bins: ["Yes", "Needs work"],
          items: [
            { text: "A flyer image, with the date and place typed in the post", bin: 0, why: "A screen reader can read the typed text." },
            { text: "Gray text on a Red Berry background", bin: 1, why: "It's hard to read. Use white." },
            { text: "A video interview with no captions", bin: 1, why: "Many people watch with the sound off, and some can't hear it." },
            { text: "“Three students lift the robot onto a cart” as alt text", bin: 0, why: "It says what the picture shows." }
          ], explain: "Accessible posts reach more people, and it takes about a minute." },
        { type: "text", html: "<h3>Save it so we can find it</h3><p>Name folders with the date and event: <code>2027-03-20_regional</code>. Name files for what they show: <code>drive-team-match-42.jpg</code>. Award writers will thank you.</p>" },
        { type: "question", id: "write-3", prompt: "Which file name helps the awards team in February?",
          options: [
            { text: "<code>2026-10-05_scout-camp_students-teaching.jpg</code>", correct: true },
            { text: "<code>IMG_2291_final_FINAL.jpg</code>", why: "Nobody will know what it is." },
            { text: "<code>good one.jpg</code>", why: "Good for what?" }
          ], explain: "Date, event and subject. Then it sorts itself." }
      ]
    }
  ],

  finalCheck: {
    ask: 10,
    questions: [
      { id: "f1", lesson: "brand", prompt: "Which red is ours?",
        options: [
          { text: "#980000", correct: true },
          { text: "#FF0000", why: "That's much brighter." },
          { text: "Any dark red", why: "Use the exact code, so that everything matches." }
        ], explain: "Copy the code. Don't match it by eye." },
      { id: "f2", lesson: "brand", prompt: "What is Audiowide for?",
        options: [
          { text: "Titles and the team name", correct: true },
          { text: "Paragraphs", why: "It's hard to read in long blocks." },
          { text: "Everything, to be consistent", why: "Droid Sans and Droid Serif have jobs too." }
        ], explain: "A little goes a long way." },
      { id: "f3", lesson: "brand", prompt: "The logo doesn't fit the space. What do you do?",
        options: [
          { text: "Make it smaller, and keep its proportions", correct: true },
          { text: "Stretch it a little, so that it fills the space", why: "Never change its shape." },
          { text: "Turn it sideways", why: "It has to stay horizontal." }
        ], explain: "Change the layout, not the logo." },
      { id: "f4", lesson: "brand", prompt: "Which shapes fit our style?",
        options: [
          { text: "Sharp-edged triangles and trapezoids", correct: true },
          { text: "Soft rounded boxes", why: "The guide says to avoid curves." },
          { text: "Shapes with bright outlines", why: "Don't outline in a different color." }
        ], explain: "Think sharp and mechanical." },
      { id: "f5", lesson: "people", prompt: "Whose job is it to check permission before posting?",
        options: [
          { text: "The person who is posting it", correct: true },
          { text: "The person in the photo", why: "They may not know it's going up." },
          { text: "Nobody, if it was a public event", why: "You still need to follow our photo rules." }
        ], explain: "If you aren't sure, ask a mentor." },
      { id: "f6", lesson: "people", prompt: "Which of these should never be posted?",
        options: [
          { text: "A photo of a student getting first aid", correct: true },
          { text: "A photo of the pit", why: "That's fine." },
          { text: "A photo of the drive team after a win", why: "That's fine, with releases." }
        ], explain: "Medical events are private." },
      { id: "f7", lesson: "people", prompt: "You're filming near the drill press. What comes first?",
        options: [
          { text: "Safety glasses, and staying out of the way", correct: true },
          { text: "Getting close enough for good sound", why: "Keep your distance." },
          { text: "Asking them to look at the camera", why: "Never distract someone using a tool." }
        ], explain: "Use the zoom." },
      { id: "f8", lesson: "plan", prompt: "Why make a shot list?",
        options: [
          { text: "So you don't miss the photos that you need", correct: true },
          { text: "So you take as many photos as possible", why: "It helps you take fewer, better ones." },
          { text: "Because the event requires it", why: "It's for you." }
        ], explain: "Ten planned photos beat 200 random ones." },
      { id: "f9", lesson: "plan", prompt: "What makes the strongest outreach photo?",
        options: [
          { text: "Students teaching someone", correct: true },
          { text: "Everyone lined up and smiling", why: "It's a nice keepsake, but it doesn't show what you did." },
          { text: "The sign at the door", why: "It shows where, not what." }
        ], explain: "Show the action." },
      { id: "f10", lesson: "plan", prompt: "What should you write down at an event?",
        options: [
          { text: "Who was there, what happened and how many people came", correct: true },
          { text: "Only the match scores", why: "Awards and posts need more than that." },
          { text: "Nothing, because the photos will remind you of all of it", why: "You'll forget the numbers by February." }
        ], explain: "Notes turn photos into evidence." },
      { id: "f11", lesson: "write", prompt: "What should a post say first?",
        options: [
          { text: "What happened, and why it matters", correct: true },
          { text: "“Sorry we haven't posted in a while”", why: "Nobody needs that." },
          { text: "A list of hashtags", why: "Put those at the end, if you use them." }
        ], explain: "Lead with the news." },
      { id: "f12", lesson: "write", prompt: "What is alt text for?",
        options: [
          { text: "Describing the image for people who can't see it", correct: true },
          { text: "Hiding a joke or a hashtag behind the image", why: "It should be useful." },
          { text: "Adding more hashtags", why: "It isn't for search tricks." }
        ], explain: "Say what's in the picture, briefly." },
      { id: "f13", lesson: "write", prompt: "A flyer has the date only inside the image. What's wrong?",
        options: [
          { text: "Some people can't read it", correct: true },
          { text: "Nothing, if the image is clear", why: "A screen reader can't read text inside a picture." },
          { text: "The image will load too slowly", why: "That isn't the main problem." }
        ], explain: "Type the key facts in the post as well." }
    ]
  }
};
