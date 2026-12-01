import { Course } from '../types';

export const courseFakeIntelligence: Course = {
  id: 'fake-intelligence',
  batchNumber: 'BATCH 03',
  title: 'FAKE INTELLIGENCE',
  subtitle: 'IQ Ka Software Update',
  shortDescription: 'Recognise fake expertise, debunk viral misinformation, and stop mistaking loud confidence for actual truth.',
  detailedDescription: 'A satire-based media-literacy course about overconfidence, rumours, fake experts, AI-generated claims and responsible fact-checking.',
  facultyName: 'Er. Forward Kumar Verma',
  facultyTitle: 'Director of WhatsApp University & Viral Mythbuster',
  facultyBio: 'Has forwarded over 450,000 unverified messages with "NASA ne confirm kiya hai". Now on a mission of redemption to teach rigorous source-checking.',
  facultyAvatar: '🤖',
  bannerGradient: 'from-zinc-900 via-zinc-800 to-black',
  thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
  languageBadge: 'HINGLISH',
  price: '₹∞',
  originalPrice: '₹99,999',
  discountBadge: '100% CONFIDENCE',
  tags: ['Media Literacy', 'Fact Checking', 'AI Verification', 'WhatsApp University'],
  sections: [
    {
      id: 'fi-confidence-knowledge',
      title: 'Section 1: Confidence and Knowledge',
      subtitle: 'Why sounding certain is very different from knowing',
      chapters: [
        {
          id: 'ch-3-1',
          chapterNumber: 1,
          numberFormatted: 'CH - 01',
          title: 'The Confidence Trap',
          subtitle: 'Recognise the difference between sounding certain and having verifiable evidence',
          sectionId: 'fi-confidence-knowledge',
          lectures: [
            {
              id: 'lec-3-1-1',
              videoId: 'i4YD2ZJ9Iaw',
              chapterId: 'ch-3-1',
              title: 'The Confidence Trap : Loud Voice vs Real Evidence',
              lectureNumber: 1,
              duration: '5m 23s',
              facultyName: 'Er. Forward Kumar Verma',
              facultyAvatar: '🤖',
              videoUrl: 'https://www.youtube.com/embed/i4YD2ZJ9Iaw',
              thumbnail: 'https://i.ytimg.com/vi/i4YD2ZJ9Iaw/hqdefault.jpg',
              notesUrl: '/3/Chapter_3.1_Notes.pdf',
              facultyRoast: 'Loud voice se fact prove nahi hota. Expert woh hai jo source bata sake.',
              transcriptSnippet: 'Claim says something; evidence supports it; reasoning connects evidence to claim. Saying "I do not know yet, let me verify" is a badge of intellect!'
            }
          ],
          dpp: {
            id: 'dpp-3-1',
            title: 'DPP 01: Claims, Evidence, and Reasoning',
            chapterId: 'ch-3-1',
            totalQuestions: 2,
            pdfUrl: '/3/Chapter_3.1_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q3-1-1',
                question: 'What is the Dunning-Kruger Effect in student terminology?',
                options: [
                  'When Freddy Krueger helps you study in your dreams',
                  'When people with low knowledge in a topic exhibit the highest overconfidence',
                  'When you get 100/100 by accident',
                  'A new gaming mouse from Logitech'
                ],
                correctIndex: 1,
                explanation: 'The Dunning-Kruger cognitive bias shows that initial small exposure leads to an illusion of mastery before true complexity is understood.',
                memeRoast: 'Ek chapter padhke apne aap ko Einstein samajhne walo, sambhal jao!'
              },
              {
                id: 'q3-1-2',
                question: 'Why is saying "I do not know yet; let me check" superior to fabricating a confident lie?',
                options: [
                  'It prevents compounding misinformation and demonstrates intellectual honesty',
                  'It allows you to escape the viva room faster',
                  'Teachers always give full marks for silence',
                  'It makes you look mysterious'
                ],
                correctIndex: 0,
                explanation: 'Intellectual humility is the foundation of scientific learning and prevents spreading false claims.',
                memeRoast: 'Confidence se galat bolne se viva mein zero hi milta hai!'
              }
            ]
          },
          notes: {
            id: 'notes-3-1',
            chapterId: 'ch-3-1',
            title: 'The Confidence Trap — Epistemology Primer',
            pdfUrl: '/3/Chapter_3.1_Notes.pdf',
            keyPoints: [
              'Claim: An assertion of fact.',
              'Evidence: Objective data supporting the assertion.',
              'Reasoning: Logical rationale connecting data to the claim.'
            ],
            terms: [
              { term: 'Epistemic Humility', definition: 'The willingness to acknowledge the limitations of one’s own knowledge.' }
            ],
            workedExample: {
              problem: 'Friend states: "Eating raw garlic prevents 100% of flu infections because an uncle said so."',
              solution: 'Categorized as anecdotal assertion without peer-reviewed epidemiological evidence.'
            },
            mythsVsReality: [
              { myth: 'Confident debaters are always right.', reality: 'Charismatic presentation frequently masks faulty premise structure.' }
            ],
            recap: 'Separate tone from substance; demand empirical evidence.'
          }
        },
        {
          id: 'ch-3-2',
          chapterNumber: 2,
          numberFormatted: 'CH - 02',
          title: 'Source Ki Checking',
          subtitle: 'Evaluate provenance, dates, author credentials, and context',
          sectionId: 'fi-confidence-knowledge',
          lectures: [
            {
              id: 'lec-3-2-1',
              videoId: 'qHeqPpJKnMY',
              chapterId: 'ch-3-2',
              title: 'Source Ki Checking : The Digital Forensic Toolkit',
              lectureNumber: 1,
              duration: '6m 25s',
              facultyName: 'Er. Forward Kumar Verma',
              facultyAvatar: '🤖',
              videoUrl: 'https://www.youtube.com/embed/qHeqPpJKnMY',
              thumbnail: 'https://i.ytimg.com/vi/qHeqPpJKnMY/hqdefault.jpg',
              notesUrl: '/3/Chapter_3.2_Notes.pdf',
              facultyRoast: 'WhatsApp forward ka font bold hai; iska matlab research PhD nahi hai.',
              transcriptSnippet: 'Teach a simple source check: Who published it? When? What primary evidence is linked? Can the original document be verified?'
            }
          ],
          dpp: {
            id: 'dpp-3-2',
            title: 'DPP 02: Verification Triangulation',
            chapterId: 'ch-3-2',
            totalQuestions: 2,
            pdfUrl: '/3/Chapter_3.2_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q3-2-1',
                question: 'Why is an out-of-context screenshot of a news headline considered weak evidence?',
                options: [
                  'Screenshots are low resolution',
                  'Headlines can be manipulated via "Inspect Element", cropped, or dated from 8 years ago',
                  'News companies don’t like screenshots',
                  'Screenshots take up too much phone memory'
                ],
                correctIndex: 1,
                explanation: 'DOM editing and missing context make cropped screenshots one of the most common vectors for fake news.',
                memeRoast: 'Inspect Element karke bill mein discount lene wale shant rahein!'
              },
              {
                id: 'q3-2-2',
                question: 'What is lateral reading in online source-checking?',
                options: [
                  'Reading while lying on your side on the bed',
                  'Opening multiple tabs to investigate who the author and publishing organization are',
                  'Reading from right to left',
                  'Turning your monitor 90 degrees'
                ],
                correctIndex: 1,
                explanation: 'Lateral reading involves leaving the target site to see what independent sources say about that site.',
                memeRoast: 'Bed pe let ke lateral reading nahi hoti, computer pe hoti hai!'
              }
            ]
          },
          notes: {
            id: 'notes-3-2',
            chapterId: 'ch-3-2',
            title: 'Source Ki Checking — Verification Standards',
            pdfUrl: '/3/Chapter_3.2_Notes.pdf',
            keyPoints: [
              'Identify author credentials and potential conflicts of interest.',
              'Check publication timestamp to avoid recycled crises.',
              'Find primary source links rather than aggregator commentary.'
            ],
            terms: [
              { term: 'Lateral Reading', definition: 'Fact-checking by searching external sources rather than staying within the article itself.' }
            ],
            workedExample: {
              problem: 'A viral graphic claims UNESCO voted the Indian National Anthem as best in the universe.',
              solution: 'Search official UNESCO press portal. No such vote or category ever existed.'
            },
            mythsVsReality: [
              { myth: 'If it has a blue tick or verified badge, it is guaranteed 100% true.', reality: 'Verified badges often only indicate paid identity confirmation, not factual veracity.' }
            ],
            recap: 'Cross-check independently; never trust a lone screenshot.'
          }
        }
      ]
    },
    {
      id: 'fi-fact-checking',
      title: 'Section 2: Fact Checking',
      subtitle: 'Rumour contagion and AI co-pilots',
      chapters: [
        {
          id: 'ch-3-3',
          chapterNumber: 3,
          numberFormatted: 'CH - 03',
          title: 'Rumour Factory',
          subtitle: 'Understand psychological contagion, rage bait, and algorithmic outrage',
          sectionId: 'fi-fact-checking',
          lectures: [
            {
              id: 'lec-3-3-1',
              videoId: 'q_RBuSA_70w',
              chapterId: 'ch-3-3',
              title: 'Rumour Factory : Anatomy of Viral Panic',
              lectureNumber: 1,
              duration: '6m 12s',
              facultyName: 'Er. Forward Kumar Verma',
              facultyAvatar: '🤖',
              videoUrl: 'https://www.youtube.com/embed/q_RBuSA_70w',
              thumbnail: 'https://i.ytimg.com/vi/q_RBuSA_70w/hqdefault.jpg',
              notesUrl: '/3/Chapter_3.3_Notes.pdf',
              facultyRoast: 'Forward karne se pehle verify karo. Tum news channel nahi, human notification ho.',
              transcriptSnippet: 'Urgency, outrage and fear push people to share without thinking. The golden rule is: Pause, Check, Decide!'
            }
          ],
          dpp: {
            id: 'dpp-3-3',
            title: 'DPP 03: Emotional Triggers & Virality',
            chapterId: 'ch-3-3',
            totalQuestions: 2,
            pdfUrl: '/3/Chapter_3.3_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q3-3-1',
                question: 'Which emotions are statistically most likely to trigger immediate thoughtless sharing?',
                options: [
                  'Mild curiosity and calm satisfaction',
                  'Righteous outrage, intense fear, and false urgency ("FORWARD TO 10 GROUPS NOW")',
                  'Boredom and tiredness',
                  'Desire to do homework'
                ],
                correctIndex: 1,
                explanation: 'Viral content hacks evolutionary emotional triggers to bypass prefrontal cortical verification.',
                memeRoast: '"Sabhi dosto ko bhejo varna shani lag jayega" walo, shanti se raho!'
              },
              {
                id: 'q3-3-2',
                question: 'What is the optimal first action when receiving an urgent, shocking school cancellation forward?',
                options: [
                  'Forward to 40 classmate groups with siren emojis',
                  'Check the official school website or verified portal directly',
                  'Pack your bags and go to Goa',
                  'Celebrate and sleep for 12 hours'
                ],
                correctIndex: 1,
                explanation: 'Always verify claims through official, primary communication channels before reacting.',
                memeRoast: 'Goa ke sapne dekhne se pehle school ki website khol lo!'
              }
            ]
          },
          notes: {
            id: 'notes-3-3',
            chapterId: 'ch-3-3',
            title: 'Rumour Factory — Viral Mechanics',
            pdfUrl: '/3/Chapter_3.3_Notes.pdf',
            keyPoints: [
              'Outrage acts as algorithmic fuel.',
              'The three-step brake: 1. Notice elevated heart rate, 2. Search primary source, 3. Refuse transmission.'
            ],
            terms: [
              { term: 'Ragebait', definition: 'Content engineered to provoke anger so users boost engagement metrics.' }
            ],
            workedExample: {
              problem: 'Message: "Exam cancelled across India tomorrow due to solar flare!"',
              solution: 'Examine official board website notifications. Official notices are absent; claim is counterfeit.'
            },
            mythsVsReality: [
              { myth: 'If my close relative sent it, they must have verified it.', reality: 'Relatives are just as vulnerable to emotional manipulation and false forwards.' }
            ],
            recap: 'Urgency + Outrage = Pause immediately.'
          }
        },
        {
          id: 'ch-3-4',
          chapterNumber: 4,
          numberFormatted: 'CH - 04',
          title: 'AI: Assistant, Not Bhagwan',
          subtitle: 'Leverage LLMs constructively while auditing hallucinations and errors',
          sectionId: 'fi-fact-checking',
          lectures: [
            {
              id: 'lec-3-4-1',
              videoId: 'IcfsMW9md20',
              chapterId: 'ch-3-4',
              title: 'AI: Assistant, Not Bhagwan : Hallucination Audits',
              lectureNumber: 1,
              duration: '5m 17s',
              facultyName: 'Er. Forward Kumar Verma',
              facultyAvatar: '🤖',
              videoUrl: 'https://www.youtube.com/embed/IcfsMW9md20',
              thumbnail: 'https://i.ytimg.com/vi/IcfsMW9md20/hqdefault.jpg',
              notesUrl: '/3/Chapter_3.4_Notes.pdf',
              facultyRoast: 'AI ne confident answer diya? Achha. Ab uska viva lo.',
              transcriptSnippet: 'AI predicts next tokens based on probabilistic mathematical patterns. It can invent plausible citations and wrong math effortlessly. Treat AI as a brilliant junior assistant, never an omniscient deity!'
            }
          ],
          dpp: {
            id: 'dpp-3-4',
            title: 'DPP 04: AI Hallucinations & Critical Verification',
            chapterId: 'ch-3-4',
            totalQuestions: 2,
            pdfUrl: '',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q3-4-1',
                question: 'What is an "AI hallucination"?',
                options: [
                  'When your phone starts seeing psychedelic colors',
                  'When a language model generates syntactically confident but completely false statements or fake citations',
                  'When the AI gets tired and goes to sleep',
                  'When AI starts singing Bollywood songs'
                ],
                correctIndex: 1,
                explanation: 'LLMs generate text probabilistically and can invent realistic-sounding books, page numbers, and research papers from thin air.',
                memeRoast: 'AI ne fake citation diya aur tumne viva mein bol diya? Congratulations on zero!'
              },
              {
                id: 'q3-4-2',
                question: 'What is the recommended student workflow when using AI for research?',
                options: [
                  'Copy paste entire output into homework without reading a single word',
                  'Use AI to summarize and explain concepts, verify cited facts independently, and rewrite in your own words',
                  'Ask AI to write a love letter to your teacher',
                  'Submit the raw JSON response'
                ],
                correctIndex: 1,
                explanation: 'Synthesis, validation, and reformulation ensure you actually learn the underlying material.',
                memeRoast: 'Ctrl+C, Ctrl+V se degree nahi, sirf regret milta hai!'
              }
            ]
          },
          notes: {
            id: 'notes-3-4',
            chapterId: 'ch-3-4',
            title: 'AI: Assistant, Not Bhagwan — Critical AI Literacy',
            pdfUrl: '/3/Chapter_3.4_Notes.pdf',
            keyPoints: [
              'AI models are probabilistic text predictors, not conscious database lookups.',
              'Never paste sensitive personal information or passwords into external AI prompts.',
              'Always cross-check mathematical proofs and citations generated by LLMs.'
            ],
            terms: [
              { term: 'Hallucination', definition: 'Plausible-sounding but factually incorrect generated assertions.' }
            ],
            workedExample: {
              problem: 'Asking AI for historical events in 1842 and receiving a made-up treaty.',
              solution: 'Cross-reference the treaty name with academic encyclopedias.'
            },
            mythsVsReality: [
              { myth: 'AI is always 100% accurate because it is a computer.', reality: 'AI regularly hallucinates errors while sounding 100% confident.' }
            ],
            recap: 'Draft with AI, verify with primary sources, edit with human judgment.'
          }
        }
      ]
    },
    {
      id: 'fi-media-literacy',
      title: 'Section 3: Media Literacy',
      subtitle: 'Distinguishing satire, opinion, and verifiable facts',
      chapters: [
        {
          id: 'ch-3-5',
          chapterNumber: 5,
          numberFormatted: 'CH - 05',
          title: 'Opinion, Fact, Satire',
          subtitle: 'Categorize statements accurately and appreciate comedy without confusion',
          sectionId: 'fi-media-literacy',
          lectures: [
            {
              id: 'lec-3-5-1',
              videoId: '4mpkhc30lEg',
              chapterId: 'ch-3-5',
              title: 'Opinion, Fact, Satire : The Categorization Matrix',
              lectureNumber: 1,
              duration: '5m 15s',
              facultyName: 'Er. Forward Kumar Verma',
              facultyAvatar: '🤖',
              videoUrl: 'https://www.youtube.com/embed/4mpkhc30lEg',
              thumbnail: 'https://i.ytimg.com/vi/4mpkhc30lEg/hqdefault.jpg',
              notesUrl: '/3/Chapter_3.5_Notes.pdf',
              facultyRoast: 'Water freezes at 0°C is a fact. Blue notebook looks better is an opinion. My alarm filed a police case against me is satire!',
              transcriptSnippet: 'Anpadh Wallah intentionally uses absurd satire. Always distinguish between literal truth and comic hyperbole.'
            }
          ],
          dpp: {
            id: 'dpp-3-5',
            title: 'DPP 05: Satire Detection & Critical Reading',
            chapterId: 'ch-3-5',
            totalQuestions: 2,
            pdfUrl: '/3/Chapter_3.5_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q3-5-1',
                question: 'Which of the following is a clear satirical parody statement?',
                options: [
                  'Water boils at 100°C under 1 atmosphere pressure',
                  'Anpadh Wallah course fee is ₹∞ (Infinity Rupees) payable in pure confidence',
                  'The capital of India is New Delhi',
                  'Photosynthesis requires sunlight'
                ],
                correctIndex: 1,
                explanation: '₹∞ fee and "confidence currency" are obvious comedic exaggerations designed for parody.',
                memeRoast: 'Agar sach mein Infinity Rupees dhundhne nikle toh bank manager ro padega!'
              },
              {
                id: 'q3-5-2',
                question: 'Why do responsible satire platforms label jokes and parodies clearly?',
                options: [
                  'To prevent audience misinterpreting hyperbole as literal real-world advice',
                  'Because comedy is not allowed on the internet',
                  'To increase server ping time',
                  'Because robots don’t like jokes'
                ],
                correctIndex: 0,
                explanation: 'Clear context prevents parody from morphing into accidental misinformation.',
                memeRoast: 'Mazaak ko mazaak ki tarah lo, danga mat shuru karo!'
              }
            ]
          },
          notes: {
            id: 'notes-3-5',
            chapterId: 'ch-3-5',
            title: 'Opinion, Fact, Satire — Media Classification Guide',
            pdfUrl: '/3/Chapter_3.5_Notes.pdf',
            keyPoints: [
              'Fact: Empirically verifiable proposition.',
              'Opinion: Value judgment or aesthetic preference.',
              'Satire: Exaggerated irony used to illuminate human folly.'
            ],
            terms: [
              { term: 'Poe’s Law', definition: 'Without a clear indicator of the author’s intent, parody is often mistaken for sincere belief.' }
            ],
            workedExample: {
              problem: 'Headline: "Local student breaks laws of physics by studying 26 hours in a single 24-hour day."',
              solution: 'Classified as humorous hyperbole (Satire).'
            },
            mythsVsReality: [
              { myth: 'If something is written in formal English, it is definitely a factual report.', reality: 'Formal vocabulary can be used to dress up satire or pure propaganda.' }
            ],
            recap: 'Classify before you amplify: Fact, Opinion, or Satire.'
          }
        },
        {
          id: 'ch-3-6',
          chapterNumber: 6,
          numberFormatted: 'CH - 06',
          title: 'Fake Intelligence Final Viva',
          subtitle: 'Demonstrate responsible digital citizenship and evidence evaluation',
          sectionId: 'fi-media-literacy',
          lectures: [
            {
              id: 'lec-3-6-1',
              videoId: 'ss_QIMHmFNA',
              chapterId: 'ch-3-6',
              title: 'Fake Intelligence Final Viva : The Master Audit',
              lectureNumber: 1,
              duration: '5m 30s',
              facultyName: 'Er. Forward Kumar Verma',
              facultyAvatar: '🤖',
              videoUrl: 'https://www.youtube.com/embed/ss_QIMHmFNA',
              thumbnail: 'https://i.ytimg.com/vi/ss_QIMHmFNA/hqdefault.jpg',
              notesUrl: '/3/Chapter_3.6_Notes.pdf',
              facultyRoast: 'Smart woh nahi jo har baat jaanta hai. Smart woh jo galat hone par update hota hai.',
              transcriptSnippet: 'Admitting a past misconception is a sign of high intelligence. Today we demonstrate complete mastery of evidence evaluation and digital defense!'
            }
          ],
          dpp: {
            id: 'dpp-3-6',
            title: 'DPP 06: Final Viva Examination',
            chapterId: 'ch-3-6',
            totalQuestions: 2,
            pdfUrl: '/3/Chapter_3.6_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q3-6-1',
                question: 'What is the mature, intelligent reaction when you discover a claim you previously shared was fake?',
                options: [
                  'Delete your account and move to the Himalayas',
                  'Transparently post a polite correction and learn how the error slipped past your checks',
                  'Argue aggressively that it was technically true in an alternate dimension',
                  'Blame your 5G network'
                ],
                correctIndex: 1,
                explanation: 'Updating beliefs when presented with new reliable evidence is the core definition of the scientific mindset.',
                memeRoast: 'Galti maan lene se koi chhota nahi ho jaata, smart banta hai!'
              },
              {
                id: 'q3-6-2',
                question: 'What is the primary motto of the Fake Intelligence batch?',
                options: [
                  'Forward everything instantly to win points',
                  'Sounding smart is easy; checking facts is the actual superpower',
                  'AI will do all my exams forever',
                  'Believe everything on Reddit'
                ],
                correctIndex: 1,
                explanation: 'Critical evaluation separates true intellect from performative overconfidence.',
                memeRoast: 'Asli gyaan verification mein hai!'
              }
            ]
          },
          notes: {
            id: 'notes-3-6',
            chapterId: 'ch-3-6',
            title: 'Fake Intelligence Final Viva — Master Summary',
            pdfUrl: '/3/Chapter_3.6_Notes.pdf',
            keyPoints: [
              'Fact-checking is an ongoing hygiene habit, not a one-time event.',
              'Differentiate between correlation, causation, and algorithmic bait.',
              'Promote truthful, compassionate correction in community discussions.'
            ],
            terms: [
              { term: 'Cognitive Update', definition: 'The intentional revision of an internal belief model upon receiving verified counter-evidence.' }
            ],
            workedExample: {
              problem: 'Realizing you shared an edited photo of an exam schedule.',
              solution: 'Immediately pin a public correction with the verified link to save classmates from missing the test.'
            },
            mythsVsReality: [
              { myth: 'Changing your mind means you are weak.', reality: 'Changing your mind in response to real evidence is the ultimate intellectual strength.' }
            ],
            recap: 'Verify the source, question the outrage, update transparently.'
          }
        }
      ]
    }
  ]
};
