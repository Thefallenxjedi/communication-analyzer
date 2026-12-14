/**
 * Clear Communication course content, sourced from
 * communication_learning_path (lessons.md + lesson markdown files).
 */

export type LessonId =
  | "lesson-01"
  | "lesson-02"
  | "lesson-03"
  | "lesson-04";
export type SublessonId = string;

export type ChoiceOption = {
  id: string;
  label: string;
};

export type Activity =
  | {
      type: "short_answer";
      prompt: string;
      placeholder?: string;
      selfCheck?: string[];
      sampleFeedback?: string;
    }
  | {
      type: "single_choice";
      prompt: string;
      options: ChoiceOption[];
      correctId: string;
      feedbackCorrect: string;
      feedbackWrong: string;
    }
  | {
      type: "rewrite";
      prompt: string;
      originals: string[];
      placeholder?: string;
      sampleFeedback?: string;
    }
  | {
      type: "ordering";
      prompt: string;
      items: { id: string; text: string }[];
      correctOrder: string[];
      feedbackCorrect: string;
      feedbackWrong: string;
    }
  | {
      type: "matching";
      prompt: string;
      pairs: { id: string; left: string; right: string }[];
      feedbackCorrect: string;
      feedbackWrong: string;
    }
  | {
      type: "guided_builder";
      prompt: string;
      scenario: string;
      fields: { id: string; label: string; placeholder: string }[];
      sampleFeedback?: string;
    }
  | {
      type: "checklist";
      prompt: string;
      items: string[];
    }
  | {
      type: "speak_aloud";
      prompt: string;
      seconds: number;
      rubric: string[];
    }
  | {
      type: "reflection";
      prompt: string;
      placeholder?: string;
    };

export type ExamplePair = {
  labelBad?: string;
  bad?: string;
  labelGood?: string;
  good?: string | string[];
  caption?: string;
};

export type Sublesson = {
  id: SublessonId;
  sequence: number;
  title: string;
  estimatedMinutes: number;
  learn: string[];
  /** Primary before/after (kept for older content) */
  see?: ExamplePair;
  /** Extra worked examples shown in Learn */
  examples?: ExamplePair[];
  tips?: string[];
  /** Short worked sample shown above the Try activity */
  tryHint?: string;
  activity: Activity;
  remember?: string;
};

export type Lesson = {
  id: LessonId;
  sequence: number;
  slug: string;
  title: string;
  short: string;
  framework: string;
  description: string;
  estimatedMinutes: number;
  accent: string;
  outcomes: string[];
  takeaway: string;
  introduction: string[];
  sublessons: Sublesson[];
  challenge: Activity;
  reflection: Activity;
};

export const COURSE = {
  id: "clear-communication",
  title: "Clear Communication",
  tagline: "Think Clearly. Speak Simply.",
  description:
    "Four guided lessons for beginners who want clearer explanations, more deliberate delivery, useful answers, and a personal system for stronger expression.",
  totalMinutes: 120,
  lessonCount: 4,
  sublessonCount: 24,
} as const;

export const LESSONS: Lesson[] = [
  {
    id: "lesson-01",
    sequence: 1,
    slug: "the-spear-framework",
    title: "Make Complex Ideas Simple",
    short: "The Spear Framework",
    framework: "Point → Picture → Proof → Push",
    description:
      "Turn a complicated or scattered idea into a clear explanation using Point, Picture, Proof and Push.",
    estimatedMinutes: 30,
    accent: "#5B8DEF",
    outcomes: [
      "Find the main point of an idea.",
      "Explain it with a picture people can imagine.",
      "Support it with one useful piece of proof.",
      "End with a clear next step.",
    ],
    takeaway:
      "Do not hand someone the whole pile of your thoughts. Give them one clear point, help them picture it, support it and show them what happens next.",
    introduction: [
      "Have you ever had a clear idea in your head, but struggled to explain it to someone else?",
      "You begin with the background, add context, explain the details and remember a few more things. By the time you finish, the main point is difficult to find.",
      "This lesson teaches you to organise your message like a spear. A spear has one clear point and moves in one direction. Your explanation should do the same.",
    ],
    sublessons: [
      {
        id: "lesson-01-sub-01",
        sequence: 1,
        title: "Why ideas become complicated",
        estimatedMinutes: 4,
        learn: [
          "A common communication problem is trying to share every thought at once. The speaker gives background, history, details and exceptions before explaining what the listener needs to understand.",
          "Think of this as a pile of sticks. There are many pieces, but no clear direction.",
          "A clear explanation is like a spear. It has one main point and every supporting sentence helps the listener understand that point.",
          'The listener is often trying to answer one question: "What do you want me to understand or decide?"',
        ],
        see: {
          labelBad: "Pile version",
          bad: "We have been discussing this for a while, and there are a lot of things to consider. The team has different opinions, the timeline is changing and we have also been looking at a few other options.",
          labelGood: "Clearer version",
          good: "The main issue is that nobody owns the final decision.",
        },
        examples: [
          {
            labelBad: "Pile version",
            bad: "I just feel like lately there's been so much going on, everything moves fast, I'm behind and overthinking and not finding meaningful direction...",
            labelGood: "Spear tip",
            good: "I'm overwhelmed because I'm carrying too many open loops.",
            caption: "Same feeling: one clear tip instead of a dump.",
          },
          {
            labelBad: "Pile version",
            bad: "So about the launch, we talked last week, and marketing had notes, and engineering is still finishing a few things, and also legal...",
            labelGood: "Clearer version",
            good: "We should delay the launch by one week so QA can finish.",
          },
        ],
        tryHint:
          "Look at the clearer versions above. Notice how Sentence 1 answers: \"What do you want me to understand?\"",
        activity: {
          type: "single_choice",
          prompt: "Which explanation makes the main point easier to find?",
          options: [
            { id: "a", label: "The one that gives all the background first." },
            { id: "b", label: "The one that states the main point clearly." },
          ],
          correctId: "b",
          feedbackCorrect:
            "Your main point is easy to understand when it comes first. Background only helps after the listener knows what matters.",
          feedbackWrong:
            "You have useful information here. Try moving your main point to the first sentence. Keep only the background that helps explain it.",
        },
        remember: "Start with what matters. Add background only when it helps.",
      },
      {
        id: "lesson-01-sub-02",
        sequence: 2,
        title: "The Point",
        estimatedMinutes: 5,
        learn: [
          "The Point is the sharp end of the spear. It is the main message you want the listener to remember.",
          "A good point is direct, specific, easy to understand, and usually one sentence, max one comma.",
          'Avoid starting with several layers of hesitation, such as "I kind of think that maybe..." when you already know what you want to say.',
        ],
        tips: [
          "The bottom line is...",
          "The real issue is...",
          "This comes down to one thing...",
          "Here's what I recommend...",
        ],
        see: {
          labelBad: "Weak",
          bad: "I think there are a lot of things happening, and perhaps we should look at the process again.",
          labelGood: "Clear",
          good: "The real issue is that our process has too many approval steps.",
        },
        examples: [
          {
            labelBad: "Weak",
            bad: "Kind of feels like maybe we should rethink how we prioritise, you know?",
            labelGood: "Clear",
            good: "The bottom line is we are saying yes to too many projects.",
          },
          {
            labelBad: "Weak",
            bad: "There are a few things we might want to think about regarding the client.",
            labelGood: "Clear",
            good: "Here's what I recommend: send the proposal tomorrow with one pricing option.",
          },
        ],
        tryHint:
          "Borrow a starter phrase. Then stop after one sentence. If you need a second idea, it belongs later, not in the Point.",
        activity: {
          type: "short_answer",
          prompt:
            "Scenario: Your team keeps missing deadlines because tasks do not have clear owners. Write one sentence that states the main issue.",
          placeholder: "The real issue is...",
          selfCheck: [
            "Did I state one main idea?",
            "Can someone understand it without extra background?",
            "Did I avoid adding a second point?",
          ],
          sampleFeedback:
            "Your main point is easy to understand. Keep it to one sentence and avoid a second idea.",
        },
        remember: "One idea. One sentence. No buried tip.",
      },
      {
        id: "lesson-01-sub-03",
        sequence: 3,
        title: "The Picture",
        estimatedMinutes: 5,
        learn: [
          "The Picture helps the listener see what you mean. Instead of explaining an abstract idea with more abstract words, connect it to a familiar scene.",
          "Anchor abstract ideas to everyday scenes: browser tabs, checkout lanes, a boat with one oar, a game of telephone.",
          "A useful picture makes the point easier to understand. It should clarify the idea, not distract from it.",
        ],
        tips: [
          "Identify the feeling behind your point.",
          "Ask where you have experienced a similar feeling.",
          "Find a simple scene that captures it.",
          "Explain the connection in one sentence.",
        ],
        see: {
          labelBad: "Point only",
          bad: "Our team is trying to do too many things at once.",
          labelGood: "With a picture",
          good: "It's like trying to drive in four directions at the same time.",
        },
        examples: [
          {
            labelBad: "Abstract",
            bad: "I'm overwhelmed.",
            labelGood: "Image cue",
            good: "It feels like having 27 Chrome tabs open in my brain.",
          },
          {
            labelBad: "Jargon",
            bad: "Our approval workflow is creating operational bottlenecks.",
            labelGood: "Image cue",
            good: "It's like one checkout lane open at Costco.",
          },
          {
            labelBad: "Vague",
            bad: "We're wasting effort.",
            labelGood: "Image cue",
            good: "We're rowing with one oar.",
          },
        ],
        tryHint:
          "Start with \"It's like…\" or \"Imagine…\". If a stranger couldn't picture it in two seconds, pick a more everyday scene.",
        activity: {
          type: "short_answer",
          prompt:
            'Choose one: "I have too much work," "The instructions are confusing," or "Our team is not aligned." Create one comparison that a friend could easily imagine.',
          placeholder: "It's like...",
          selfCheck: [
            "Is the image familiar?",
            "Does it explain the point?",
            "Can the listener picture it quickly?",
          ],
          sampleFeedback:
            "The comparison is useful when it directly reflects the feeling or problem. One strong picture beats several unrelated ones.",
        },
        remember:
          "One strong picture is usually more useful than several unrelated comparisons.",
      },
      {
        id: "lesson-01-sub-04",
        sequence: 4,
        title: "The Proof",
        estimatedMinutes: 5,
        learn: [
          "Proof is one concrete detail that supports your point and picture.",
          "It could be a number, a specific moment, an example, or a repeated pattern you have noticed.",
          "You do not need to share every piece of evidence immediately. Choose the strongest relevant detail. Never dump five proofs when one will do.",
        ],
        see: {
          labelBad: "Point + Picture only",
          bad: "Our approval process is slowing down launches. It is like a relay race where every runner has to stop and wait before passing the baton.",
          labelGood: "Add one proof",
          good: "The last three launches were each delayed after the final approval.",
        },
        examples: [
          {
            labelBad: "Soft proof",
            bad: "People seem frustrated with the process.",
            labelGood: "Hard proof",
            good: "In the last 30 days, four tickets sat in review for more than a week.",
          },
          {
            labelBad: "Soft proof",
            bad: "Evenings feel busy.",
            labelGood: "Hard proof",
            good: "Even on free days, I can't relax because I feel guilty about unfinished tasks.",
          },
        ],
        tryHint:
          "Prefer a number, a named moment, or a repeated pattern. Feelings alone rarely persuade.",
        activity: {
          type: "single_choice",
          prompt:
            'Point: "Our meetings are taking too long." Which proof is most useful?',
          options: [
            { id: "a", label: "I feel like meetings are not great." },
            {
              id: "b",
              label:
                "Our last four meetings ran at least 20 minutes over the planned time.",
            },
            {
              id: "c",
              label: "People have different opinions about meetings.",
            },
          ],
          correctId: "b",
          feedbackCorrect:
            "Specific numbers and patterns make the point easier to trust.",
          feedbackWrong:
            "Try adding one specific moment, number or repeated pattern. That will make your point easier to trust.",
        },
        remember: "One concrete detail. Save the rest for follow-up questions.",
      },
      {
        id: "lesson-01-sub-05",
        sequence: 5,
        title: "The Push",
        estimatedMinutes: 5,
        learn: [
          "The Push gives the message direction. It tells the listener what should happen next.",
          "A Push can be a recommendation, a request, a decision, a next step, or a lesson you have learned.",
          "Without a Push, even a clear Point leaves the listener hanging.",
        ],
        tips: [
          "So the move is...",
          "What I recommend is...",
          "The next step is...",
          "What I need is...",
          "What I learned from this is...",
        ],
        see: {
          labelGood: "Full spear",
          good: [
            "Point: Our project is delayed because ownership is unclear.",
            "Picture: It is like a relay race where nobody knows who should carry the baton.",
            "Proof: Three tasks were left incomplete because each person thought someone else owned them.",
            "Push: Let's assign one owner and one deadline to every task.",
          ],
        },
        examples: [
          {
            labelGood: "Overwhelm → Push",
            good: [
              "Point: I'm overwhelmed because I'm carrying too many open loops.",
              "Picture: It feels like having 27 Chrome tabs open in my brain.",
              "Proof: Even on free days, I can't relax because I feel guilty.",
              "Push: Tonight, I'm writing one list, picking one task, and closing the rest for the week.",
            ],
          },
          {
            labelBad: "No push",
            bad: "The campaign underperformed and the creative felt scattered.",
            labelGood: "With push",
            good: "So the move is: cut to two creatives and review results Friday.",
          },
        ],
        tryHint:
          "A good Push names who does what by when, or the decision you need from the listener.",
        activity: {
          type: "short_answer",
          prompt:
            'Write a Push for this situation: "You are overwhelmed because you have too many unfinished tasks." What is one practical next step?',
          placeholder: "So the move is...",
          selfCheck: [
            "Does the listener know what should happen next?",
            "Is the action specific?",
            "Is it realistic?",
          ],
          sampleFeedback:
            "Your explanation tells the listener what is happening. Add one sentence that says what should happen next.",
        },
        remember: "Every clear explanation needs a next step.",
      },
      {
        id: "lesson-01-sub-06",
        sequence: 6,
        title: "Build your Spear",
        estimatedMinutes: 5,
        learn: [
          "Now combine the four parts: Point, Picture, Proof and Push.",
          "The Picture and Proof can swap order when the situation calls for it, but practise the full structure until it becomes familiar.",
          "Read a finished spear aloud. If any sentence does not support the Point, cut it.",
        ],
        examples: [
          {
            labelGood: "Worked example",
            good: [
              "Point: I'm overwhelmed because I'm carrying too many open loops.",
              "Picture: It feels like having 27 Chrome tabs open in my brain.",
              "Proof: Even on free days, I can't relax because I feel guilty.",
              "Push: Tonight, I'm writing one list, picking one task, and closing the rest for the week.",
            ],
            caption: "Use this shape. Swap in your own facts.",
          },
        ],
        tryHint:
          "Fill every field in plain language first. Assemble second. Fancy wording is optional.",
        activity: {
          type: "guided_builder",
          prompt: "Complete each field, then assemble your spear.",
          scenario:
            "You are struggling to focus because you keep switching between tasks.",
          fields: [
            {
              id: "point",
              label: "Point",
              placeholder: "What is the real issue?",
            },
            {
              id: "picture",
              label: "Picture",
              placeholder: "What does the situation feel like?",
            },
            {
              id: "proof",
              label: "Proof",
              placeholder: "What specific moment or pattern shows this?",
            },
            {
              id: "push",
              label: "Push",
              placeholder: "What will you do next?",
            },
          ],
          sampleFeedback:
            "Your main point is easy to understand. The supporting example connects well to it. Keep the next step just as specific.",
        },
        remember: "Point. Picture. Proof. Push.",
      },
    ],
    challenge: {
      type: "speak_aloud",
      prompt:
        "Turn your four Spear answers into a short explanation. Say it aloud in 20 to 30 seconds.",
      seconds: 30,
      rubric: [
        "My point is clear.",
        "My picture is easy to imagine.",
        "My proof is concrete.",
        "My push gives a next step.",
        "Every sentence supports the same idea.",
      ],
    },
    reflection: {
      type: "reflection",
      prompt:
        "Which part was hardest: Point, Picture, Proof or Push? What will you practise in your next conversation?",
      placeholder: "The hardest part was...",
    },
  },
  {
    id: "lesson-02",
    sequence: 2,
    slug: "powerful-speaking",
    title: "Speak with Confidence and Impact",
    short: "Powerful Speaking",
    framework: "Clean endings · Mental period · Rhythm · Imagery",
    description:
      "Make your speech more deliberate and memorable without trying to sound artificial.",
    estimatedMinutes: 30,
    accent: "#E07A5F",
    outcomes: [
      "Notice phrases that weaken a sentence ending.",
      "Use a mental pause to finish one thought before starting another.",
      "Practise speaking smoothly on the exhale.",
      "Use concrete images instead of vague language.",
    ],
    takeaway:
      "Strong speech is not about adding dramatic words. It is about choosing meaningful words, ending sentences cleanly and helping the listener picture what you mean.",
    introduction: [
      "Some sentences stay with us. They sound clear, deliberate and easy to remember.",
      "This lesson explores four qualities behind memorable statements: confidence, every word has a purpose, rhythm, and strong imagery.",
      "The goal is not to sound dramatic. The goal is to make your words deliberate and understandable.",
    ],
    sublessons: [
      {
        id: "lesson-02-sub-01",
        sequence: 1,
        title: "What makes a statement memorable?",
        estimatedMinutes: 4,
        learn: [
          "A memorable statement often has four qualities: the speaker sounds certain, the words are economical, the sentence has rhythm, and the listener can picture what is being described.",
        ],
        see: {
          labelBad: "Less memorable",
          bad: "I think there are a lot of different things that could possibly be affecting the situation.",
          labelGood: "More memorable",
          good: "We are losing time because the decision has no owner.",
        },
        examples: [
          {
            labelBad: "Soft",
            bad: "Maybe we should kind of look at pausing Channel A at some point.",
            labelGood: "Sharp",
            good: "We should pause Channel A for two weeks. Channel B produced 70% of our qualified calls.",
          },
        ],
        tryHint: "Say both lines out loud. The memorable one usually needs fewer breaths.",
        activity: {
          type: "short_answer",
          prompt:
            "Read both statements aloud. Which one is easier to understand and remember? Write one reason.",
          placeholder: "The clearer one is easier because...",
          sampleFeedback:
            "Direct sentences with a clear idea stick. Extra hedging and vague wording fade quickly.",
        },
        remember:
          "Certainty, economy, rhythm and imagery make statements stick.",
      },
      {
        id: "lesson-02-sub-02",
        sequence: 2,
        title: "Remove erosion tags",
        estimatedMinutes: 5,
        learn: [
          "An erosion tag is a weak phrase added to the end of a statement that reduces its impact.",
          'Examples: "And yeah, that\'s my opinion." "So that\'s kind of what I think." "But I could be wrong, I guess."',
          "These phrases are not always wrong. The problem is adding them automatically when the sentence is already complete.",
        ],
        see: {
          labelBad: "With erosion tag",
          bad: "The team needs one clear owner for this project, I think. So yeah, that's my opinion.",
          labelGood: "Without erosion tag",
          good: "The team needs one clear owner for this project.",
        },
        examples: [
          {
            labelBad: "Tagged",
            bad: "I kind of think we should maybe pause Channel A for two weeks, like, because Channel B is doing better, and yeah, that's just my thought.",
            labelGood: "Clean",
            good: "We should pause Channel A for two weeks. Channel B produced 70% of our qualified calls.",
          },
          {
            labelBad: "Tagged",
            bad: "The real problem is unclear ownership, so yeah.",
            labelGood: "Clean",
            good: "The real problem is unclear ownership.",
          },
        ],
        tryHint: "Cut anything after the thought is complete. If the ending adds no new fact, delete it.",
        activity: {
          type: "rewrite",
          prompt: "Rewrite these endings so each sentence finishes cleanly.",
          originals: [
            "We should launch this on Friday, I guess.",
            "The real problem is unclear ownership, so yeah.",
            "I recommend that we reduce the number of steps, that's just what I think.",
          ],
          placeholder: "Write the cleaned versions...",
          sampleFeedback:
            "If the sentence already communicates a complete thought, stop. Do not add an automatic soft landing.",
        },
        remember: "Finish the thought. Close the mouth.",
      },
      {
        id: "lesson-02-sub-03",
        sequence: 3,
        title: "Use the mental period",
        estimatedMinutes: 5,
        learn: [
          'The mental period is a simple habit: after finishing a sentence, mentally say "period" and allow a brief pause before continuing.',
          "This helps you avoid automatically adding filler phrases. It also gives the listener time to process the point.",
        ],
        see: {
          labelBad: "Without a mental period",
          bad: "We need one clear owner, you know, because otherwise the work gets delayed...",
          labelGood: "With a mental period",
          good: "We need one clear owner. [Pause] Otherwise, the work gets delayed.",
        },
        activity: {
          type: "single_choice",
          prompt: "What is the purpose of the mental period?",
          options: [
            { id: "a", label: "To make every sentence longer." },
            {
              id: "b",
              label:
                "To create a clear ending and prevent unnecessary add-ons.",
            },
            { id: "c", label: "To speak as quickly as possible." },
          ],
          correctId: "b",
          feedbackCorrect:
            "A clear ending gives the listener time to process and stops automatic filler.",
          feedbackWrong:
            "The mental period creates a clear ending and prevents unnecessary add-ons, not longer or faster speech.",
        },
        remember: 'Mentally say "period." Pause. Then continue.',
      },
      {
        id: "lesson-02-sub-04",
        sequence: 4,
        title: "Build rhythm with your voice",
        estimatedMinutes: 5,
        learn: [
          "Rhythm is the way your speech flows. It includes pace, pauses, sentence length and changes in tone.",
          "Exhale explain: Speak while breathing out naturally. Let your words flow on the breath rather than forcing them.",
          "Vocal tracing: Read a strong line aloud, paying attention to its rhythm and allowing your tone to lower naturally at the end of a sentence.",
          "The goal is controlled, comfortable delivery. Do not force your voice lower or hold your breath.",
        ],
        activity: {
          type: "speak_aloud",
          prompt:
            'Take a natural breath. On the exhale say: "The next step is simple. We need one clear decision." Then read "Clear thinking creates clear communication" three times: normal, with a pause, then with a natural downward finish.',
          seconds: 45,
          rubric: [
            "I spoke comfortably.",
            "I avoided rushing.",
            "I finished the sentence clearly.",
          ],
        },
        remember: "Words ride the breath. Finish downward, not upward.",
      },
      {
        id: "lesson-02-sub-05",
        sequence: 5,
        title: "Use evocative language",
        estimatedMinutes: 5,
        learn: [
          "Evocative language helps a listener imagine what you are saying.",
          'Compare abstract "We need to improve our performance" with concrete "We need to sharpen the process."',
          "Concrete words create texture. Physical things people recognise, such as bread, wind, stone and water, stick in memory.",
        ],
        see: {
          labelBad: "Abstract",
          bad: "The team needs to become more resilient.",
          labelGood: "More visual",
          good: "The team needs to build a stronger foundation.",
        },
        activity: {
          type: "short_answer",
          prompt:
            "Turn each abstract idea into a concrete image: Growth, Precision, Confusion, Progress, Pressure. Example: Growth → A seed breaking through the soil.",
          placeholder: "Growth → ...\nPrecision → ...",
          selfCheck: [
            "Is the image concrete?",
            "Does it fit the meaning?",
            "Would another person understand the connection?",
          ],
          sampleFeedback:
            "Concrete images give the listener something to picture. Keep the connection obvious.",
        },
        remember: "Swap vague words for scenes the listener can see.",
      },
      {
        id: "lesson-02-sub-06",
        sequence: 6,
        title: "Build your image cue bank",
        estimatedMinutes: 5,
        learn: [
          "An image cue is a word or abstract concept connected to a clear mental image.",
          "Reviewing your image cues helps you recall useful comparisons when speaking.",
        ],
        tips: [
          "Growth → A seed breaking through soil",
          "Loud → A hammer striking metal",
          "Precise → A sharp razor",
          "Overwhelm → Too many open browser tabs",
          "Team alignment → People rowing in the same direction",
        ],
        activity: {
          type: "short_answer",
          prompt:
            "Add three pairings of your own: Abstract idea → My concrete image.",
          placeholder: "1. ___ → ___\n2. ___ → ___\n3. ___ → ___",
          sampleFeedback:
            "Keep these somewhere you can reuse them. Strong image cues travel with you into real conversations.",
        },
        remember: "Build a bank. Reuse what works.",
      },
    ],
    challenge: {
      type: "speak_aloud",
      prompt:
        "Choose one idea you often explain. Deliver it in 15 to 20 seconds using one clear sentence, no unnecessary ending phrase, one concrete image, and a deliberate pause.",
      seconds: 20,
      rubric: [
        "I can identify erosion tags.",
        "I can use a mental period.",
        "I can speak comfortably on the exhale.",
        "I can use concrete imagery.",
        "I have created at least three image cues.",
      ],
    },
    reflection: {
      type: "reflection",
      prompt:
        "Which change made the biggest difference to your delivery: cleaner endings, pauses, rhythm or imagery?",
      placeholder: "The biggest difference came from...",
    },
  },
  {
    id: "lesson-03",
    sequence: 3,
    slug: "value-per-minute",
    title: "Make Every Minute Valuable",
    short: "Value Per Minute",
    framework: "Discern → Payload early → Cut noise",
    description:
      "Respond to the listener's actual need, deliver the useful answer early and remove unnecessary detail.",
    estimatedMinutes: 30,
    accent: "#3D9B7A",
    outcomes: [
      "Identify what the other person really needs.",
      "Give the main answer early.",
      "Support the answer with a short reason.",
      "End with a useful next step.",
      "Remove details that do not change the outcome.",
    ],
    takeaway:
      "Before speaking, ask what would make this minute valuable to the person in front of you.",
    introduction: [
      "A good communicator does not simply speak more. They make each minute more useful to the listener.",
      "Value Per Minute (VPM) is the amount of useful clarity delivered per minute of speaking.",
      "A useful response helps the listener understand what you mean, what matters, what you want, and what to do next.",
    ],
    sublessons: [
      {
        id: "lesson-03-sub-01",
        sequence: 1,
        title: "Understand Value Per Minute",
        estimatedMinutes: 4,
        learn: [
          "VPM means delivering more useful clarity in the time you have.",
          "VPM = (Relevance × Clarity) ÷ Noise",
          "Relevance: Does this answer address what the listener needs? Clarity: Can the listener understand it? Noise: How much unnecessary information is included?",
          "The formula is a teaching model, not a scientific measurement.",
        ],
        see: {
          labelBad: "Response A",
          bad: "Well, I've been thinking about it, and there are a lot of factors. It depends on what we did before and what the team thinks.",
          labelGood: "Response B",
          good: "My recommendation is to launch this week. It gives us time to learn before the next cycle.",
        },
        examples: [
          {
            labelBad: "Noise-heavy",
            bad: "Before I answer, let me walk through the history of how we got here and the five options we considered...",
            labelGood: "High VPM",
            good: "Recommendation first: go with Option B. It cuts cost 18% and we can reverse it in two weeks if needed.",
          },
        ],
        tryHint: "High VPM puts the useful answer early and keeps only the support that changes the decision.",
        activity: {
          type: "single_choice",
          prompt: "What does VPM focus on?",
          options: [
            { id: "a", label: "Speaking for as long as possible." },
            {
              id: "b",
              label: "Delivering useful clarity in the time available.",
            },
            { id: "c", label: "Using advanced vocabulary." },
          ],
          correctId: "b",
          feedbackCorrect:
            "VPM is about useful clarity per minute, not length or fancy words.",
          feedbackWrong:
            "VPM focuses on delivering useful clarity in the time available.",
        },
        remember: "More useful clarity. Not more words.",
      },
      {
        id: "lesson-03-sub-02",
        sequence: 2,
        title: "Discern the ask",
        estimatedMinutes: 5,
        learn: [
          'Before answering, silently ask: "What would make this minute valuable to the person in front of me?"',
          "People may be looking for a decision, a recommendation, reassurance, alignment, a next step, or clarity.",
          "Do not assume every question needs a long explanation. First identify what the person wants.",
        ],
        see: {
          labelBad: "Unfocused response",
          bad: 'Question: "What do you think of this idea?" → "Well, there are a lot of things to consider, and I can see both sides."',
          labelGood: "More useful response",
          good: "Do you want my honest reaction or would you like help improving it?",
        },
        activity: {
          type: "matching",
          prompt: "Match each question to the likely need.",
          pairs: [
            {
              id: "1",
              left: "Which option should we choose?",
              right: "Decision or recommendation",
            },
            {
              id: "2",
              left: "Can you tell me what happens next?",
              right: "Next step",
            },
            {
              id: "3",
              left: "Do you think this is going to be okay?",
              right: "Reassurance",
            },
            {
              id: "4",
              left: "Are we all aligned on the plan?",
              right: "Alignment",
            },
          ],
          feedbackCorrect:
            "Naming the ask first keeps your answer relevant to what the listener actually needs.",
          feedbackWrong:
            "Try again. Match each question to the need behind it: decision, next step, reassurance or alignment.",
        },
        remember: "Name the need before you answer.",
      },
      {
        id: "lesson-03-sub-03",
        sequence: 3,
        title: "Deliver the payload early",
        estimatedMinutes: 5,
        learn: [
          "Once you understand the ask, give the useful answer early.",
          "A simple structure is: Answer → Reason → Next step.",
          "This is similar to Point, Proof and Push, but designed for quick responses.",
        ],
        see: {
          labelBad: "Delayed answer",
          bad: "I've been looking at the numbers and there are a lot of factors. Last quarter was unusual, and we have also been considering a few other options...",
          labelGood: "Payload early",
          good: "Yes, we should move ahead. It is the fastest route to testing the idea. I'll share the plan by 3 p.m.",
        },
        activity: {
          type: "ordering",
          prompt: "Put these sentences in the best Answer → Reason → Next step order.",
          items: [
            {
              id: "next",
              text: "I'll send the revised version by tomorrow.",
            },
            {
              id: "answer",
              text: "We should simplify the presentation.",
            },
            {
              id: "reason",
              text: "The current version has too much detail for a 10-minute meeting.",
            },
          ],
          correctOrder: ["answer", "reason", "next"],
          feedbackCorrect:
            "Answer first, then the useful reason, then what happens next.",
          feedbackWrong:
            "Lead with the answer, then the reason, then the next step.",
        },
        remember: "Answer. Reason. Next step.",
      },
      {
        id: "lesson-03-sub-04",
        sequence: 4,
        title: "Cut the noise",
        estimatedMinutes: 5,
        learn: [
          "Noise is information that does not help the listener understand, decide or act.",
          "Common noise: long stories that do not affect the answer, repeating the same point, hedge phrases, over-apologising, over-explaining, every possible exception.",
          "If it does not change the decision, remove it. Keep information that materially affects the answer.",
        ],
        see: {
          labelBad: "Wordy",
          bad: "I'm not completely sure, and there are a few things we could possibly consider, but one option might be to do this at the end of the month.",
          labelGood: "Clearer",
          good: "My recommendation is to do this at the end of the month. The timing gives us room to prepare.",
        },
        activity: {
          type: "rewrite",
          prompt: "Edit this response into a shorter version that keeps the useful meaning.",
          originals: [
            "Yeah, so I was thinking that maybe we could perhaps move the meeting because I know there are a lot of things happening and people are busy, and I just feel like it might be better.",
          ],
          placeholder: "Shorter version...",
          sampleFeedback:
            "Your response contains the main answer, but it is surrounded by extra detail. Keep the answer, one useful reason and the next step.",
        },
        remember: "If it does not change the decision, remove it.",
      },
      {
        id: "lesson-03-sub-05",
        sequence: 5,
        title: "Practise the VPM response",
        estimatedMinutes: 5,
        learn: [
          "Use the three levels together: Discern the ask. Deliver the payload early. Cut the noise.",
        ],
        activity: {
          type: "short_answer",
          prompt:
            'Pick one scenario and write a VPM response.\n\nA) "Can you look at my presentation?" Clarify what kind of help they want.\nB) Manager: "What\'s the status of the project?" Status, one risk, next step.\nC) "Are you upset?" Clear state + what you need next.',
          placeholder: "My response...",
          selfCheck: [
            "Relevant to the actual ask",
            "Clear and direct",
            "Supported by only the necessary detail",
            "Finished with a next step when appropriate",
          ],
          sampleFeedback:
            "Relevant, clear, lean support, and a next step when it helps. That is high VPM.",
        },
        remember: "Discern. Deliver. Cut.",
      },
      {
        id: "lesson-03-sub-06",
        sequence: 6,
        title: "Your VPM challenge",
        estimatedMinutes: 5,
        learn: [
          "You have 30 seconds. Build a response that discerns the ask, answers early, gives one reason, states a next step, and cuts noise.",
        ],
        activity: {
          type: "guided_builder",
          prompt: "Build your 30-second response.",
          scenario:
            "Your team has missed two deadlines. Your manager asks what is happening and what you recommend.",
          fields: [
            {
              id: "ask",
              label: "Discern the ask",
              placeholder: "What does the manager need to know?",
            },
            {
              id: "answer",
              label: "Answer",
              placeholder: "What is the clearest truthful status?",
            },
            {
              id: "reason",
              label: "Reason",
              placeholder: "Most important cause or evidence?",
            },
            {
              id: "next",
              label: "Next step",
              placeholder: "What action will you take?",
            },
          ],
          sampleFeedback:
            "Keep only what helps the manager understand, decide or act. Then say it aloud in 30 seconds.",
        },
        remember: "Useful clarity in the time you have.",
      },
    ],
    challenge: {
      type: "speak_aloud",
      prompt:
        "Say your VPM response aloud in 30 seconds or less. Manager asks what is happening and what you recommend after two missed deadlines.",
      seconds: 30,
      rubric: [
        "I identified the listener's need.",
        "I gave the answer early.",
        "I included a useful reason.",
        "I stated a next step.",
        "I removed unnecessary information.",
        "I kept important context and risks.",
      ],
    },
    reflection: {
      type: "reflection",
      prompt:
        "What do you tend to do when answering questions: give too much background, hesitate, repeat yourself or avoid giving a clear next step? Choose one habit to practise this week.",
      placeholder: "This week I will practise...",
    },
  },
  {
    id: "lesson-04",
    sequence: 4,
    slug: "personal-vocabulary-system",
    title: "Build Your Personal Vocabulary System",
    short: "Personal Vocabulary System",
    framework: "Capture → Process → Install",
    description:
      "Identify expressions that miss your meaning, capture them as UVEs, refine them, and practise stronger versions until they are easier to use.",
    estimatedMinutes: 30,
    accent: "#8B6B4A",
    outcomes: [
      "Explain what a Commonplace Book is and why it is useful.",
      "Notice moments when language does not match your intended meaning.",
      "Capture those moments as Unprocessed Vehicles of Expression (UVEs).",
      "Rewrite a sentence several ways and choose the strongest version.",
      "Practise improved expressions so they become available when speaking.",
      "Build a repeatable personal language-improvement habit.",
    ],
    takeaway:
      "Treat moments when your words fall short as useful training data. Capture the expression, process it and install a better version.",
    introduction: [
      "Have you ever finished a conversation and suddenly thought of a much better way to express what you meant?",
      "Instead of memorising hundreds of new words, build a personal collection of expressions you actually need.",
      "Capture sentences that did not work, improve them, and practise the improved versions until they become easier to use.",
    ],
    sublessons: [
      {
        id: "lesson-04-sub-01",
        sequence: 1,
        title: "Why We Struggle to Find the Right Words",
        estimatedMinutes: 4,
        learn: [
          "Sometimes you know exactly what you want to say, but the right words do not arrive in the moment.",
          "Afterwards you notice: it sounded vague, used too many words, or did not sound like you.",
          "Those moments are useful. They show where your current language is not expressing your thoughts clearly.",
          "Skip brute-force vocabulary memorisation. Start with language you already use, notice where it falls short, then improve that exact expression.",
        ],
        see: {
          labelBad: "Too general",
          bad: "I think people sometimes have trouble saying exactly what they mean.",
          labelGood: "What this moment shows",
          good: "The idea was more precise than the words. That gap is material to improve, not a personal failure.",
        },
        examples: [
          {
            labelBad: "Broad",
            bad: "Our team has some issues with communication.",
            labelGood: "Why improve it",
            good: "It may be too broad to communicate the exact problem.",
          },
        ],
        activity: {
          type: "single_choice",
          prompt:
            'Why might you want to improve: "Our team has some issues with communication."?',
          options: [
            { id: "a", label: "It is already specific enough for every situation." },
            {
              id: "b",
              label: "It may be too broad to communicate the exact problem.",
            },
            { id: "c", label: "It needs more complicated vocabulary." },
          ],
          correctId: "b",
          feedbackCorrect:
            "Broad language hides the real problem. Specificity is the improvement target.",
          feedbackWrong:
            "The issue is breadth, not sophistication. Make the exact problem clearer.",
        },
        remember:
          "Do not treat an imperfect sentence as a failure. Treat it as a clue about what to practise next.",
      },
      {
        id: "lesson-04-sub-02",
        sequence: 2,
        title: "Build Your Commonplace Book",
        estimatedMinutes: 5,
        learn: [
          "A Commonplace Book is a personal collection of useful words, phrases and expressions.",
          "It is not a dictionary of impressive vocabulary. It records phrases you want to improve and better ways to say ideas you actually need.",
          "Build it around your own communication needs: work, meetings and everyday life.",
          "Keep it wherever you will use it: notebook, notes app, document or learning platform.",
        ],
        see: {
          labelBad: "Original phrase",
          bad: "There are some problems with the process.",
          labelGood: "Improved phrase",
          good: "The process is slowing down because it has too many approval steps.",
          caption: "What I meant: too many approval steps · Where: project meetings",
        },
        activity: {
          type: "guided_builder",
          prompt: "Create your first Commonplace Book entry.",
          scenario:
            "Capture one recent expression that did not say what you meant.",
          fields: [
            {
              id: "original",
              label: "Original phrase",
              placeholder: "What did you say?",
            },
            {
              id: "meant",
              label: "What I wanted to communicate",
              placeholder: "What was the actual idea?",
            },
            {
              id: "where",
              label: "Where did I use it?",
              placeholder: "Meeting, conversation, presentation…",
            },
            {
              id: "improved",
              label: "Possible improved version",
              placeholder: "What might you say next time?",
            },
          ],
          sampleFeedback:
            "Your Commonplace Book should become a personal library of expressions you can actually use.",
        },
        remember:
          "Your Commonplace Book should become a personal library of expressions you can actually use.",
      },
      {
        id: "lesson-04-sub-03",
        sequence: 3,
        title: "Identify Your UVEs",
        estimatedMinutes: 5,
        learn: [
          "A UVE (Unprocessed Vehicle of Expression) is a raw expression that does not fully communicate what you intended.",
          "You may have found one when a sentence sounded vague, used too many words, or did not feel natural or authentic.",
          "The first step is simply to notice and capture it. Do not judge yourself. You are collecting material to work on.",
          "You cannot improve an expression you never notice. Capture first. Improve it later.",
        ],
        see: {
          labelBad: "UVE",
          bad: "I think people sometimes have trouble saying exactly what they mean.",
          labelGood: "What feels weak",
          good: "Understandable, but broad. It does not name the gap between thoughts and words.",
        },
        examples: [
          {
            labelBad: "Likely UVEs",
            bad: "Things are not going very well. / I think there are a lot of different things happening.",
            labelGood: "Clearer already",
            good: "The launch was delayed because the final approval was not completed.",
          },
        ],
        activity: {
          type: "short_answer",
          prompt:
            "Write two expressions you have used recently that you would like to improve. For each, note what felt wrong.",
          placeholder:
            "1. Original… / What felt wrong…\n2. Original… / What felt wrong…",
          selfCheck: [
            "I captured two real expressions I actually used",
            "I named what felt vague, wordy or inauthentic",
          ],
          sampleFeedback:
            "Capture first. Improve later. Two UVEs is enough to start the habit.",
        },
        remember: "Capture first. Improve it later.",
      },
      {
        id: "lesson-04-sub-04",
        sequence: 4,
        title: "Process and Refine Your Language",
        estimatedMinutes: 6,
        learn: [
          "Capturing a UVE is only the first step. Next you process it: refine raw language into a clearer, tighter version.",
          "Method 1: Use a thesaurus or vocabulary guide. Choose accuracy and natural tone, not sophistication.",
          "Method 2: Say the same idea in several different ways before choosing the final sentence.",
          "Method 3: Use AI as a refinement assistant. Give original, intended meaning, tone, and ask for alternatives. Always review so the final line still sounds like you.",
        ],
        see: {
          labelBad: "Original",
          bad: "I think people sometimes have trouble saying exactly what they mean.",
          labelGood: "Stronger versions",
          good: [
            "People sometimes struggle to express their thoughts.",
            "People have a gap between what they think and what they say.",
            "Most people experience a gap between the precision of their thoughts and the precision of their words.",
          ],
        },
        activity: {
          type: "short_answer",
          prompt:
            'Take this UVE: "Our team is not doing things properly." Write what you actually mean, then rewrite it five ways. Choose the strongest version.',
          placeholder:
            "What I mean…\n1. …\n2. …\n3. …\n4. …\n5. …\nStrongest: …",
          selfCheck: [
            "Meaning is accurate",
            "Sentence is clear and concise",
            "Sounds natural when spoken",
            "Listener would understand without extra explanation",
          ],
          sampleFeedback:
            "The objective is not to sound complicated. It is to express your intended meaning more precisely.",
        },
        remember:
          "The objective is not to sound complicated. It is to express your intended meaning more precisely.",
      },
      {
        id: "lesson-04-sub-05",
        sequence: 5,
        title: "Install Better Expressions",
        estimatedMinutes: 5,
        learn: [
          "Installing means practising the improved expression aloud so it becomes easier to access when you need it.",
          "Writing a better sentence does not automatically make it part of your speaking habits.",
          "Repeat until the expression feels familiar, not to sound robotic, but so it is available under pressure.",
          "Read silently, say it slowly, say it at natural pace, then use it in a new example of your own.",
        ],
        see: {
          labelGood: "Practice line",
          good: "Most people experience a gap between the precision of their thoughts and the precision of their words.",
          caption:
            "Read → say slowly → natural pace → without looking → use in a new sentence.",
        },
        activity: {
          type: "speak_aloud",
          prompt:
            "Choose your strongest refined expression. Say it aloud five times, then once without looking, then use it in a new sentence.",
          seconds: 60,
          rubric: [
            "I can say it without reading",
            "It sounds natural",
            "I understand exactly what it means",
            "I can use it in a different situation",
          ],
        },
        remember:
          "The goal is to make better language available when you need it, not to recite a memorised line.",
      },
      {
        id: "lesson-04-sub-06",
        sequence: 6,
        title: "Build Your Personal Language System",
        estimatedMinutes: 5,
        learn: [
          "Capture: Notice a sentence that did not express your meaning well.",
          "Process: Rewrite it, explore alternatives and choose the strongest expression.",
          "Install: Practise the improved version aloud until it becomes more familiar.",
          "Start a 30-expression collection over time. Capture whenever you notice gaps; process and install a few each week.",
        ],
        activity: {
          type: "guided_builder",
          prompt: "Complete one full personal language entry.",
          scenario:
            "Run Capture → Process → Install on one real expression from your week.",
          fields: [
            {
              id: "said",
              label: "What did I say?",
              placeholder: "Original expression…",
            },
            {
              id: "meant",
              label: "What did I actually mean?",
              placeholder: "Intended meaning…",
            },
            {
              id: "versions",
              label: "Three alternative versions",
              placeholder: "1. … 2. … 3. …",
            },
            {
              id: "chosen",
              label: "Strongest version + why",
              placeholder: "I chose this because…",
            },
          ],
          sampleFeedback:
            "Every imperfect expression gives you something to work on. Capture → Process → Install.",
        },
        remember: "Capture → Process → Install.",
      },
    ],
    challenge: {
      type: "checklist",
      prompt:
        "Complete this checklist for your personal vocabulary system. Tick what you have done in this lesson.",
      items: [
        "I understand what a Commonplace Book is.",
        "I can identify a UVE.",
        "I have captured at least two expressions.",
        "I have rewritten one expression in at least three ways.",
        "I have selected my strongest version.",
        "I have practised saying it aloud.",
        "I have created my first personal language entry.",
      ],
    },
    reflection: {
      type: "reflection",
      prompt:
        'What is one phrase you regularly use that you would now like to improve? What will you do the next time you think, "I could have said that better"?',
      placeholder: "One phrase I will improve is… Next time I will…",
    },
  },
];

export function getLesson(id: LessonId): Lesson {
  return LESSONS.find((l) => l.id === id)!;
}

export function getSublesson(
  lessonId: LessonId,
  sublessonId: SublessonId,
): Sublesson | undefined {
  return getLesson(lessonId).sublessons.find((s) => s.id === sublessonId);
}

export function lessonProgressLabel(
  completedCount: number,
  total: number,
): "Not started" | "In progress" | "Completed" {
  if (completedCount <= 0) return "Not started";
  if (completedCount >= total) return "Completed";
  return "In progress";
}

/** Sublessons must be finished in order within a lesson. */
export function isSublessonUnlocked(
  lessonId: LessonId,
  sublessonId: SublessonId,
  completedSublessons: string[],
): boolean {
  const lesson = getLesson(lessonId);
  const idx = lesson.sublessons.findIndex((s) => s.id === sublessonId);
  if (idx <= 0) return true;
  return completedSublessons.includes(lesson.sublessons[idx - 1]!.id);
}

export function areAllSublessonsDone(
  lessonId: LessonId,
  completedSublessons: string[],
): boolean {
  return getLesson(lessonId).sublessons.every((s) =>
    completedSublessons.includes(s.id),
  );
}

export function isLessonFullyDone(
  lessonId: LessonId,
  completedSublessons: string[],
  completedChallenges: LessonId[],
): boolean {
  return (
    areAllSublessonsDone(lessonId, completedSublessons) &&
    completedChallenges.includes(lessonId)
  );
}

/** Next lesson unlocks only after the previous lesson is fully complete. */
export function isLessonUnlocked(
  lessonId: LessonId,
  completedSublessons: string[],
  completedChallenges: LessonId[],
): boolean {
  const lesson = getLesson(lessonId);
  if (lesson.sequence <= 1) return true;
  const prev = LESSONS.find((l) => l.sequence === lesson.sequence - 1);
  if (!prev) return true;
  return isLessonFullyDone(prev.id, completedSublessons, completedChallenges);
}

export function exampleList(sub: Sublesson): ExamplePair[] {
  const list: ExamplePair[] = [];
  if (sub.see) list.push(sub.see);
  if (sub.examples?.length) list.push(...sub.examples);
  return list;
}
