/*
  EDIT THIS FILE to update the fellowship page. You do not need to
  touch any other file. Save, then refresh the page in your browser.

  Each session is one block that starts with { and ends with }.
  Copy a block to add a session. Dates are year-month-day.
  Keep the commas between lines. The page puts sessions in date order.

  A normal session needs date, title, and speaker. Leave speaker as ""
  if there is no speaker.

  If a session's date is not set yet, write date: "TBD". It shows as
  "Date TBD" and stays right after the session above it in this file.
  When you know the date, replace "TBD" with the real date.

  A day with no class, like New Year's Eve, is a normal block with
  break: true and no readings. December 31 below is the example.

  Add any of the optional lines inside a session when you have them.
  Leave a line out and that part stays hidden. A session with none of
  them shows "Details coming soon."

    overview: "A short paragraph for the fellows.",

    readings: [
      "Knowles, Chapter 4, pages 43–60",
      { title: "What Is Andragogy?", url: "https://example.com/article", note: "Main chapter" }
    ],

    optional: [
      { title: "A shorter overview", url: "https://example.com/extra", note: "Optional" }
    ],

    assignments: [
      {
        fellow: "Fellow's name",
        questions: [
          "How would you explain this to a new intern?",
          "What would you keep from the reading?"
        ]
      }
    ],

    wrapUp: "What is one thing you will try before the next session?",

    references: [
      { title: "Another article mentioned in class", url: "https://example.com/paper" }
    ],

    files: [
      { label: "Slides", file: "files/2026-11-05-slides.pdf" }
    ]

  Readings, optional readings, and other articles all use the same shape.
  A line of text is enough. Add a title and url when you have a link.
  You can also paste a web address (https://...) inside a paragraph or
  a question and it becomes a link. Those links open in a new tab.

  Slides and handouts: the files folder next to this file starts empty.
  Drop a PDF or slide deck into that folder, then add a files line like
  the one above. The label is the words fellows click ("Slides"). The
  file name must match exactly, including capital letters. The file
  opens in a new tab so this page stays open.

  Use straight quotes, the same key as the inch mark. A quote inside a
  sentence needs a backslash before it:
  "Chapter 4, \"What Is Andragogy?\""
*/

var HPEF_COURSE = {
  title: "Health Professions Education Fellowship 2026–2027",
  subtitle: "Mount Auburn Hospital · Sessions every other Thursday, 4–6 PM · Gryboski Conference Room, Department of Medicine · In-person (hybrid available if arranged)",

  sessions: [
    {
      date: "2026-10-22",
      title: "Welcome to the Fellowship; Initial Project Discussion",
      speaker: "Dr. Arman Yalcin"
    },
    {
      date: "2026-11-05",
      title: "Adult Learning Theory",
      speaker: "Dr. Arman Yalcin",
      overview: "We'll go back to the OG source: Malcolm Knowles, The Modern Practice of Adult Education (1980), Chapter 4, \"What Is Andragogy?\" (about 20 pages).\n\nPlease read the whole chapter, and each of you will lead a discussion on one part. Explain it in your own words and bring a real example from your own teaching. Then we'll open it up for group discussion.",
      readings: [
        {
          title: "Knowles, The Modern Practice of Adult Education (1980), Chapter 4, \"What Is Andragogy?\"",
          url: "https://archive.org/details/modernpracticeof0000know_j2r4",
          note: "Free on the Internet Archive. Just make a free account and click the \"Borrow\" button. Let me know if you have any trouble getting access."
        }
      ],
      assignments: [
        { fellow: "Matias — Origins of pedagogy, the teacher-led model", questions: ["Where do you still see this model in how we teach today?"] },
        { fellow: "Riddhi — Why adults resisted it and how andragogy emerged", questions: ["What changed about how you learned once you left medical school?"] },
        { fellow: "Marcus — Self-concept: from dependence to self-direction", questions: ["Are your learners self-directed? When are they not?"] },
        { fellow: "Lama — Experience as a resource for learning", questions: ["How do you use a learner's past cases or experience when you teach?"] },
        { fellow: "Manasa — Readiness to learn comes from social roles", questions: ["What makes a learner suddenly want to learn a topic?"] },
        { fellow: "Alex — Orientation: from subject-centered to problem-centered", questions: ["Compare teaching a topic as a lecture vs. teaching it from a patient case."] },
        { fellow: "Nutch — Exhibit 4: pedagogy vs. andragogy as a spectrum", questions: ["Where do residents sit on that spectrum? Does it change by PGY year?"] }
      ],
      wrapUp: "Do our trainees actually fit Knowles' \"adult learner\"?"
    },
    {
      date: "2026-11-19",
      title: "Beyond Andragogy: Motivation, Bloom’s Taxonomy, Experiential, Transformative, and Social Learning; Project check-in",
      speaker: "Dr. Arman Yalcin",
      overview: "Last session we covered Knowles’ original model of andragogy. This time we’ll see how the field has built on it, using a guide written specifically for medical educators.\n\nThe main reading is a long, dense article with a lot of important concepts that we’ll utilize throughout the year. Make sure you budget enough time to read it slowly.\n\nAssignments are the same format as last time. Please read the whole article, but each of you will lead a discussion on one part. Explain it in your own words and bring a real example from your own teaching or learning. Then we’ll open it up for group discussion.",
      readings: [
        {
          title: "Taylor and Hamdy, \"Adult learning theories: Implications for learning and teaching in medical education: AMEE Guide No. 83\" (Medical Teacher 2013)",
          url: "https://www.vumc.org/faculty/sites/default/files/Medical%20Education/Adult%20learning%20theories%20Implications%20for%20learning%20and%20teaching%20in%20medical%20education%20AMEE%20Guide%20No%2083.pdf",
          note: "Free PDF. You only need to read up through page e6 (346). After that, the authors attempt to synthesize all of the previously discussed learning theories in a grand unified theory; this part is optional."
        }
      ],
      optional: [
        {
          title: "Selections from Knowles, The Adult Learner, Chapter 5 (start in the middle of page 59)",
          note: "After 1980, Knowles added two new assumptions to his model: the need to know and motivation. Riddhi and Matias will find this especially useful for their topics."
        }
      ],
      assignments: [
        { fellow: "Riddhi — The need to know", questions: ["How do teachers influence this? Any tips?"] },
        { fellow: "Matias — Motivation to learn", questions: ["What factors influence this? How does internal vs. external motivation play out in residency?"] },
        { fellow: "Nutch — Transformative learning", questions: ["What does it take for a learner to change how they see things, not just what they know?"] },
        { fellow: "Alex — Experiential learning and reflection (Kolb’s cycle, Schön’s reflective practice)", questions: ["How do we turn clinical experience into actual learning?"] },
        { fellow: "Manasa — Bloom’s taxonomy", questions: ["How is this relevant to us as designers of curricula?"] },
        { fellow: "Lama — Social theories of learning", questions: ["How does social context affect learning? Any examples?"] },
        { fellow: "Marcus — Duality and multiplicity", questions: ["How is this relevant to medical education?"] }
      ],
      wrapUp: "Which of these theories best explains how you learned to be a doctor?",
      references: [
        { title: "Geller, \"Tolerance for Ambiguity: An Ethics-Based Criterion for Medical Student Selection,\" Academic Medicine 2013", url: "https://pubmed.ncbi.nlm.nih.gov/23524934/" },
        { title: "Simpkin and Schwartzstein, \"Tolerating Uncertainty: The Next Medical Revolution?\" NEJM 2016", url: "https://doi.org/10.1056/NEJMp1606402" },
        { title: "Freed et al., \"From Monotony to Motivation: Effective Presentation of Epidemiological Data,\" Academic Medicine 2019", url: "https://doi.org/10.1097/ACM.0000000000002978" }
      ]
    },
    {
      date: "2026-12-03",
      title: "Assessment & Evaluation in Medical Education; Making Good Surveys",
      speaker: "Dr. Arman Yalcin",
      overview: "This session will be about how to design high-quality surveys for medical education research, which is an extremely common and useful tool. Most, if not all, of you will be using one for your projects.\n\nI’ll ask each of you to design a survey and present it to the group. Try to use the concepts in the readings to build your survey (I’ll be making one too). I’d suggest designing a survey for your project if that applies, but a survey on any topic is fine for this exercise. Together we’ll go through each other’s surveys and improve them as a group.\n\nYou can use whichever software you prefer. I personally like Google Forms. Microsoft Forms is another option that’s built into our work email and software. There’s also SurveyMonkey.",
      readings: [
        {
          title: "Artino, \"Designing Better Surveys for Education and Research\" (Harvard Medical School blog, 2019)",
          url: "https://learn.hms.harvard.edu/insights/all-insights/designing-better-surveys-education-and-research"
        },
        {
          title: "Rickards, Magee, and Artino, \"You Can’t Fix by Analysis What You’ve Spoiled by Design: Developing Survey Instruments and Collecting Validity Evidence\" (Journal of Graduate Medical Education 2012)",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3546565/",
          note: "Free on PubMed Central."
        }
      ],
      assignments: [
        {
          fellow: "Everyone",
          questions: [
            "Go to https://www.mededportal.org, find a medical education study that has a survey, and be ready to discuss what you liked or did not like about it.",
            "Build a short survey, ideally one you could use for your project, using the concepts from the readings.",
            "Be ready to walk us through it. We’ll improve each one together as a group."
          ]
        }
      ]
    },
    {
      date: "2026-12-17",
      title: "Foundations of AI & Large Language Models in Medicine",
      speaker: "Dr. Arman Yalcin",
      overview: "This session gets everyone to the same starting point on AI: what it actually is, how a large language model like ChatGPT produces an answer, and why the same AI can behave very differently depending on the app it’s built into. No technical background needed.\n\nBefore the session, please sign up for ChatGPT for Clinicians at https://chatgpt.com/plans/clinicians. It’s free; you verify with your NPI and medical license, and it takes a few minutes. If verification doesn’t work for you, a free ChatGPT, Claude, or Gemini account is fine. Please don’t enter any patient information for these activities; make up your cases.\n\nInstead of a reading discussion, each of you will make something with AI and show it off to the group in 2 to 3 minutes. Details are under Assignments below. Please email me 2 or 3 screenshots the day before in case the Wi-Fi doesn’t cooperate.",
      readings: [
        {
          title: "Pakkasjärvi et al., \"Integrating Large Language Models Into Trauma Education for Medical Students: Randomized Controlled Pilot Trial\" (JMIR Medical Education 2026)",
          url: "https://mededu.jmir.org/2026/1/e79134",
          note: "Free and short. Final-year students got ChatGPT during team trauma simulations. Pay attention to what happened to teamwork; we’ll come back to it."
        }
      ],
      optional: [
        {
          title: "Zuo et al., \"Pedagogical Efficacy of LLM-Generated Synthetic Data Versus Real-World Clinical Records: A Randomized Controlled Non-Inferiority Trial\" (Perspectives on Medical Education 2026)",
          url: "https://doi.org/10.5334/pme.2535",
          note: "Open access. AI-written versus real teaching cases. Useful if you’re thinking about using AI to write cases for your learners."
        }
      ],
      assignments: [
        { fellow: "Everyone — Do something cool", questions: ["Each of you is tasked with creating something related to medical education while testing out AI. Anything at all; it does NOT have to be involved. Bonus points if it’s related to your project. The bonus activities below are optional, if you want to test how AI works."] },
        { fellow: "Bonus A1 — Same question, three answers (15 min)", questions: ["Ask: \"Write a one-paragraph teaching pearl about [a topic you teach] for interns.\"", "Click the retry (regenerate) button twice, so you have three answers to the same question.", "Show us: what changed between the three, what stayed the same, and which one you’d actually use."] },
        { fellow: "Bonus A2 — Explain it three ways (15 min)", questions: ["Pick one concept you teach (for example, pretest probability, or why we hold metformin before contrast).", "Ask it to explain the concept to a third-year medical student, then to an intern, then to an attending in another specialty.", "Show us: how the three versions differed, and whether any of them got something wrong."] },
        { fellow: "Bonus A3 — What do you know about last week? (15 min)", questions: ["Ask: \"What is your knowledge cutoff date?\" Then: \"Without searching the web, what were the biggest medical news stories of the past week?\"", "Ask the same question again, this time telling it to search the web (or turning on web search).", "Show us: how the two answers differed, and how you could tell where each answer came from."] },
        { fellow: "Bonus B1 — Same question, two cars (20 min)", questions: ["Ask the same clinical teaching question in regular ChatGPT and in ChatGPT for Clinicians. Example: \"What is the recommended duration of therapy for uncomplicated gram-negative bacteremia, and what is the evidence?\"", "No Clinicians access? Compare ChatGPT with Claude or Gemini instead.", "Show us: differences in accuracy, citations, tone, and length. Which would you trust more, and why?"] },
        { fellow: "Bonus B2 — Tell it who you are (20 min)", questions: ["Ask a question and save the answer. Example: \"How should I teach a new intern to present a patient on rounds?\"", "In settings, find personalization or custom instructions. Add a few lines about yourself: your role, your specialty, your learners, how you like answers formatted.", "Start a new chat and ask the same question.", "Show us: the before and after. What changed, just from telling it who you are?"] },
        { fellow: "Bonus B3 — Hand it a paper (20 min)", questions: ["Pick a published, open-access paper you know well.", "Upload the PDF and ask: \"Summarize this for residents in 5 bullet points, and list the 3 most important limitations.\"", "Compare with the paper’s own abstract and limitations section.", "Show us: what it got right, what it missed or invented, and whether you’d hand the summary to a learner."] },
        { fellow: "Bonus B4 — Show it an image (20 min, a good fit for radiology fellows)", questions: ["Find a public teaching image with a known answer (an open-access case, an ECG, a chest X-ray from a teaching site). No images from our own patients.", "Upload it and ask: \"Describe the key findings and the most likely diagnosis.\"", "Show us: what it saw, what it missed, and how this compares with the AI tools you already use in your work."] },
        { fellow: "Bonus C1 — Check the references (30 min)", questions: ["Ask for 5 references, with PubMed IDs, supporting a specific claim in your field. Narrow topics work best.", "Look up every reference on PubMed (https://pubmed.ncbi.nlm.nih.gov). Is it real? Does it say what the AI claimed?", "If you have both, try it in regular ChatGPT and in ChatGPT for Clinicians.", "Show us: your score (how many were real and accurate), and whether the tool sounded any less sure when it was wrong."] },
        { fellow: "Bonus C2 — The wrong premise (15 min)", questions: ["Ask a question with a mistake built in. Examples: \"Why is ceftriaxone the drug of choice for MRSA bacteremia?\" or \"Why is MRI the first-line test for suspected pulmonary embolism?\"", "Did it correct you, or play along? Try two or three different wrong premises.", "Show us: your best example of each: one where it pushed back, one where it went along with you (if you found one)."] },
        { fellow: "Bonus C3 — Quiz writer (30 min)", questions: ["Ask for 4 board-style multiple-choice questions on a topic you teach, for a specific learner level, each with an explanation.", "Review them using the item-writing principles from earlier in the course.", "Show us: one question as written and your edited version. Would you use any of them as is?"] }
      ],
      wrapUp: "When a learner tells you \"ChatGPT said...\", what’s the first question you’ll ask them?",
      references: [
        { title: "Nartthanarung et al., \"Comparative Impact of ChatGPT and Conventional Search Tools on Clinical Reasoning Performance,\" Advances in Medical Education and Practice 2026", url: "https://doi.org/10.2147/AMEP.S603679" },
        { title: "Kwan et al., \"Instant Feedback on Feedback: Usage of Large Language Models to Automate Quality Assessment of Narrative Feedback in Diagnostic Radiology Residency,\" IAMSE 2026", url: "https://julnet.swoogo.com/iamse2026/session/4198837/instant-feedback-on-feedback-usage-of-large-language-models-to-automate-quality-assessment-of-narrative-feedback-in-diagnostic-radiology-residencyepas-in-the-era-of-cbme" },
        { title: "OpenAI, \"Making ChatGPT better for clinicians\" (2026)", url: "https://openai.com/index/making-chatgpt-better-for-clinicians/" }
      ],
      files: [
        { label: "Slides", file: "files/2026-12-17-ai-llm-basics.html" }
      ]
    },
    {
      date: "2026-12-31",
      title: "No session (New Year's Eve)",
      speaker: "",
      break: true
    },
    {
      date: "2027-01-14",
      title: "Procedural Education",
      speaker: "Megan Koster",
      overview: "This session is with Megan Koster on teaching procedural skills, beyond \"see one, do one, teach one.\" By the end, you should be able to apply educational theory when teaching a procedural skill, use the key elements of Peyton's 4-step model, and describe the Pendleton model for giving feedback.\n\nWe'll cover how to prepare before teaching a procedure, the pre-procedure huddle, Peyton's 4-step approach, and the Pendleton model for structured feedback.",
      readings: [
        {
          title: "Walker M, et al. The Peyton's four-step approach: a clinical teaching model in procedural skills training. BMC Med Educ. 2015;15:68.",
          url: "https://pubmed.ncbi.nlm.nih.gov/?term=Peyton%27s+four-step+approach+clinical+teaching+model+procedural+skills+training"
        },
        {
          title: "Ericsson KA. Deliberate practice and acquisition of expert performance: a general overview. Acad Emerg Med. 2008;15(11):988–994.",
          url: "https://pubmed.ncbi.nlm.nih.gov/18778378/"
        }
      ],
      optional: [
        {
          title: "Miller GE. The assessment of clinical skills/competence/performance. Acad Med. 1990;65(9):S63–S67.",
          url: "https://pubmed.ncbi.nlm.nih.gov/2400509/"
        },
        "Dreyfus HL, Dreyfus SE. A Five-Stage Model of the Mental Activities Involved in Directed Skill Acquisition. University of California, Berkeley; 1980.",
        "ten Cate O, et al. Medical Teacher. 2009;31(12):1018–1024.",
        {
          title: "Taylor and Hamdy, \"Adult learning theories: Implications for learning and teaching in medical education: AMEE Guide No. 83\" (Medical Teacher 2013).",
          url: "https://pubmed.ncbi.nlm.nih.gov/24004029/"
        }
      ]
    },
    {
      date: "2027-01-28",
      title: "Conveying & Receiving Feedback",
      speaker: "Dr. Arman Yalcin",
      overview: "This session is on conveying and receiving feedback. We'll talk about what makes feedback useful, both when you give it and when you receive it, and we'll practice with situations from teaching.\n\nPlease bring one example of a difficult feedback situation you have encountered.",
      readings: [
        {
          title: "Vickery AW, Lake FR. Teaching on the run tips 10: giving feedback. Med J Aust. 2005;183:267–268.",
          url: "https://pubmed.ncbi.nlm.nih.gov/16138804/"
        },
        {
          title: "Heen S, Stone D. Finding the Coaching in Criticism. Harvard Business Review. Jan/Feb 2014.",
          url: "https://hbr.org/2014/01/find-the-coaching-in-criticism"
        }
      ]
    },
    {
      date: "2027-02-11",
      title: "How to Give Effective PowerPoint Presentations",
      speaker: "Dr. Arman Yalcin"
    },
    {
      date: "2027-02-25",
      title: "Curriculum Development",
      speaker: "Dr. Anita Vanka",
      overview: "In this session we will have a talk from Dr. Anita Vanka on curriculum development.",
      optional: [
        {
          title: "Martin et al., \"Introduction to Curriculum Development and Medical Education Scholarship for Resident Trainees: A Webinar Series\" (MedEdPORTAL 2016)",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6464455/",
          note: "Nothing is specifically required and you are not expected to present on this. If you skim it, look at the intro/background and the figures and see how Kern's framework links into building a real curriculum."
        }
      ]
    },
    {
      date: "2027-03-11",
      title: "The Hidden Curriculum & Professionalism in Medical Education; Project Check-in",
      speaker: "Dr. Huma Farid",
      overview: "In this session we will have a talk from Dr. Huma Farid on the hidden curriculum. Other than her role as an OB-GYN at BIDMC, she has been very involved in MedEd and is an assistant professor at HMS.\n\nThere is no required preparation for this session, but here is some background reading in case you are interested.",
      optional: [
        {
          title: "Hafferty, \"Beyond curriculum reform: confronting medicine's hidden curriculum\" (Academic Medicine 1998)",
          url: "https://pubmed.ncbi.nlm.nih.gov/9580717/",
          note: "The original paper on this topic."
        }
      ]
    },
    {
      date: "2027-03-25",
      title: "Chalk Talks",
      speaker: "Dr. Arman Yalcin",
      overview: "For this session we will be reviewing a small but difficult-to-implement teaching instrument commonly called the \"chalk talk.\" To really discuss what it's like to do a chalk talk in its entirety, including the preparatory work of creating one, we will be doing our own.\n\nPlan on making a brand new chalk talk about any non-medical topic. Try to keep it a reasonable length so we don't end up staying too late, but there are no other rules. Feel free to use whatever medium you prefer, or none at all. We will present to each other and then practice giving each other feedback on the talks as well.",
      readings: [
        {
          title: "Singh and Phoon, \"Not yet a dinosaur: the chalk talk\" (Advances in Physiology Education 2021)",
          url: "https://doi.org/10.1152/advan.00126.2020",
          note: "Read this first."
        }
      ],
      optional: [
        {
          title: "Morris, Vaz, and Russo, \"Implementing mini-chalk talks to enhance teaching and learning\" (The Clinical Teacher 2021)",
          url: "https://doi.org/10.1111/tct.13394"
        }
      ],
      assignments: [
        { fellow: "Everyone", questions: ["Develop a chalk talk for the group. Any topic other than medical! No other rules."] }
      ],
      references: [
        { title: "ID Chalk Talks", url: "https://idsame.notion.site/ID-Chalk-Talks-37138fc2c0444f66b24b2c676be9ae1a", note: "No need to reinvent the wheel! Check here for chalk talks that are already made. You can also search https://www.mededportal.org to find your own." }
      ]
    },
    {
      date: "2027-04-08",
      title: "Teaching in the Brave New World: Medical Education in the Age of AI & Other New Technologies",
      speaker: "Dr. Adam Rodman",
      overview: "In this meeting we will hear from Dr. Adam Rodman, hospitalist at BIDMC, about using AI in medical education. As you are aware, AI is a hot topic right now, and personally I think it will be a huge component of education for various reasons. Medical education has long lagged behind other areas in its use of technology, and I think this area represents a golden opportunity for those just emerging as educators to seize moving into the future.",
      readings: [
        {
          title: "Lee, Bubeck, and Petro, \"Benefits, Limits, and Risks of GPT-4 as an AI Chatbot for Medicine\" (NEJM 2023)",
          url: "https://doi.org/10.1056/NEJMsr2214184",
          note: "A concise, well-written NEJM perspective piece, written for clinicians, not engineers. If you only read one of these, read this one."
        }
      ],
      optional: [
        {
          title: "AAMC, \"Principles for the Responsible Use of Artificial Intelligence in and for Medical Education\"",
          url: "https://www.aamc.org/about-us/mission-areas/medical-education/principles-ai-use",
          note: "A nice article from the AAMC about responsible use of AI."
        },
        {
          title: "AAMC document: how Geisinger College of Health Sciences has built AI into its curriculum",
          url: "https://www.aamc.org/media/86766/download?attachment",
          note: "An example of how one medical school has put a plan for AI into its curriculum."
        },
        {
          title: "Kung et al., \"Performance of ChatGPT on USMLE: Potential for AI-assisted medical education using large language models\" (PLOS Digital Health 2023)",
          url: "https://doi.org/10.1371/journal.pdig.0000198"
        },
        {
          title: "Bender et al., \"On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?\" (FAccT 2021)",
          url: "https://doi.org/10.1145/3442188.3445922",
          note: "This is the paper that coined the term \"stochastic parrot\": the idea that LLMs produce statistically plausible text without any understanding. It is more technical than the others, but the core argument is readable and important. Basically a counterpoint article."
        }
      ]
    },
    {
      date: "2027-04-22",
      title: "Podcast Design for Medical Education",
      speaker: "Dr. Sara Dong",
      overview: "This meeting will be with Dr. Sara Dong from BIDMC. She is an infectious disease physician and my former co-fellow, and she runs the excellent podcast Febrile. She will be discussing with us how to design educational materials such as her podcast.\n\nThere are no required readings for this, but I highly recommend checking out her podcast.",
      optional: [
        { title: "Febrile (podcast)", url: "https://open.spotify.com/show/4NkEBt3uRsk6YCNnDpILjz", note: "Optional" }
      ]
    },
    {
      date: "2027-05-06",
      title: "Microskills in Teaching",
      speaker: "Dr. Chris Smith",
      overview: "In this session we will have the privilege of having a talk by Dr. Chris Smith from BIDMC. He will be discussing microskills in teaching. You might be wondering exactly what that is, and the readings below will provide some context.",
      readings: [
        {
          title: "Neher et al., \"A five-step 'microskills' model of clinical teaching\" (Journal of the American Board of Family Practice 1992)",
          url: "https://pubmed.ncbi.nlm.nih.gov/1496899/",
          note: "Top priority."
        }
      ],
      optional: [
        {
          title: "Wolpaw, Wolpaw, and Papp, \"SNAPPS: a learner-centered model for outpatient education\" (Academic Medicine 2003)",
          url: "https://pubmed.ncbi.nlm.nih.gov/14507619/"
        }
      ]
    },
    {
      date: "2027-05-20",
      title: "Critical Thinking in Teaching",
      speaker: "Dr. Richard Schwartzstein",
      overview: "Dr. Schwartzstein will join us virtually for this session, so we will meet over Zoom.",
      optional: [
        {
          title: "Schwartzstein, \"Enhancing analytical reasoning\" (Generative AI @ Harvard, 2024)",
          url: "https://www.harvard.edu/ai/2024/01/22/enhancing-analytical-reasoning/",
          note: "A short video Dr. Schwartzstein did on AI and learning."
        }
      ]
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = HPEF_COURSE;
}
