import { Course } from '../types';

export const courseProcrastination: Course = {
  id: 'procrastination-engineering',
  batchNumber: 'BATCH 04',
  title: 'PROCRASTINATION ENGINEERING',
  subtitle: 'Kal Se Karunga Technology',
  shortDescription: 'Understand the mechanics of task avoidance and build an unstoppable start-now system from small actions.',
  detailedDescription: 'A practical comedy course about why people delay tasks and how to make starting easier without relying on motivation alone.',
  facultyName: 'Acharya Kalpesh "Kal Se" Tiwari',
  facultyTitle: 'Founder, Institute of 11th-Hour Miracle Studies',
  facultyBio: 'World record holder for saying "Bas 5 minute mein shuru karta hoon" continuously for 17 consecutive years. Specialist in converting panic into momentum.',
  facultyAvatar: '⏳',
  bannerGradient: 'from-zinc-900 via-zinc-800 to-black',
  thumbnail: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&auto=format&fit=crop&q=80',
  languageBadge: 'HINGLISH',
  price: '₹∞',
  originalPrice: '₹99,999',
  discountBadge: '100% CONFIDENCE',
  tags: ['Overcoming Inertia', 'Micro-Starts', 'Dopamine Traps', 'Timetable Realism'],
  sections: [
    {
      id: 'pe-understanding',
      title: 'Section 1: Understanding Procrastination',
      subtitle: 'Why your brain treats homework like a dangerous predator',
      chapters: [
        {
          id: 'ch-4-1',
          chapterNumber: 1,
          numberFormatted: 'CH - 01',
          title: 'Kal Se Syndrome',
          subtitle: 'Recognise the psychological triggers behind task delay and avoidance',
          sectionId: 'pe-understanding',
          lectures: [
            {
              id: 'lec-4-1-1',
              videoId: 'n7WmI-vo-0Q',
              chapterId: 'ch-4-1',
              title: 'Kal Se Syndrome : The National Anthem of Delay',
              lectureNumber: 1,
              duration: '6m 12s',
              facultyName: 'Acharya Kalpesh Tiwari',
              facultyAvatar: '⏳',
              videoUrl: 'https://www.youtube.com/embed/n7WmI-vo-0Q',
              thumbnail: 'https://i.ytimg.com/vi/n7WmI-vo-0Q/hqdefault.jpg',
              notesUrl: '/4/Chapter_4.1_Notes.pdf',
              facultyRoast: 'Kal se padhunga is the national anthem of unfinished plans.',
              transcriptSnippet: 'Faculty: Tasks feel too large, unclear or uncomfortable. Distractions offer immediate dopamine rewards. Naming the specific obstacle makes it solvable!'
            }
          ],
          dpp: {
            id: 'dpp-4-1',
            title: 'DPP 01: Avoidance Triggers & Emotional Roots',
            chapterId: 'ch-4-1',
            totalQuestions: 2,
            pdfUrl: '/4/Chapter_4.1_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q4-1-1',
                question: 'What is the true psychological root of most procrastination?',
                options: [
                  'Incurable laziness of the human species',
                  'Emotional regulation difficulty: fear of failure, task ambiguity, or perfectionism',
                  'Planets aligning in a hostile constellation',
                  'Your pen running out of ink in the spirit world'
                ],
                correctIndex: 1,
                explanation: 'Procrastination is rarely about time management; it is an emotional coping mechanism to avoid discomfort or fear of inadequacy.',
                memeRoast: 'Aalsi bolke khud ko kosna band karo, darr ka samna karo!'
              },
              {
                id: 'q4-1-2',
                question: 'Why is "Study Organic Chemistry" a guaranteed recipe for procrastination?',
                options: [
                  'Because carbon atoms are evil',
                  'It is too broad, vague, and overwhelming without a concrete immediate first action',
                  'Because chemistry is only for scientists',
                  'Because books are too heavy'
                ],
                correctIndex: 1,
                explanation: 'Vague goals paralyze the executive center of the brain. "Read 2 pages of IUPAC nomenclature" is actionable.',
                memeRoast: '"Study Chemistry" to-do list mein likh ke so jaate ho!'
              }
            ]
          },
          notes: {
            id: 'notes-4-1',
            chapterId: 'ch-4-1',
            title: 'Kal Se Syndrome — Psychological Foundations',
            pdfUrl: '/4/Chapter_4.1_Notes.pdf',
            keyPoints: [
              'Procrastination is emotional avoidance, not moral failure.',
              'Perfectionism often manifests as chronic delay: "If I cannot do it perfectly today, I will start tomorrow."',
              'The brain prioritizes immediate mood repair over future rewards.'
            ],
            terms: [
              { term: 'Affective Avoidance', definition: 'Delaying a task to avoid unpleasant feelings associated with attempting it.' }
            ],
            workedExample: {
              problem: 'Staring at a blank screen for 3 hours avoiding an essay.',
              solution: 'Give yourself permission to write a deliberately terrible first draft for 5 minutes.'
            },
            mythsVsReality: [
              { myth: 'I work best under pressure at the last minute.', reality: 'Panic creates adrenaline that forces focus, but error rates and health costs skyrocket.' }
            ],
            recap: 'Name the obstacle, forgive the delay, define the micro-step.'
          }
        },
        {
          id: 'ch-4-2',
          chapterNumber: 2,
          numberFormatted: 'CH - 02',
          title: 'The Two-Minute Launch',
          subtitle: 'Radically reduce friction to overcome kinetic inertia',
          sectionId: 'pe-understanding',
          lectures: [
            {
              id: 'lec-4-2-1',
              videoId: '6ldkLQ2BFzw',
              chapterId: 'ch-4-2',
              title: 'The Two-Minute Launch : Overcoming Static Friction',
              lectureNumber: 1,
              duration: '5m 03s',
              facultyName: 'Acharya Kalpesh Tiwari',
              facultyAvatar: '⏳',
              videoUrl: 'https://www.youtube.com/embed/6ldkLQ2BFzw',
              thumbnail: 'https://i.ytimg.com/vi/6ldkLQ2BFzw/hqdefault.jpg',
              notesUrl: '/4/Chapter_4.2_Notes.pdf',
              facultyRoast: 'Book kholna achievement nahi, lekin book kholne se pehle 40-minute study desk setup karna bhi zaroori nahi.',
              transcriptSnippet: 'Choose a ridiculous micro-step: open the book, write the date, read 2 lines. Starting is not finishing, but starting breaks static inertia forever!'
            }
          ],
          dpp: {
            id: 'dpp-4-2',
            title: 'DPP 02: Micro-Inertia & The Launchpad',
            chapterId: 'ch-4-2',
            totalQuestions: 2,
            pdfUrl: '/4/Chapter_4.2_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q4-2-1',
                question: 'What is the goal of the "Two-Minute Launch" rule?',
                options: [
                  'Finish the entire 400-page book in 120 seconds',
                  'Lower the activation energy barrier so the brain begins the task without alarm',
                  'Send a rocket to the moon',
                  'Brew instant noodles while watching reels'
                ],
                correctIndex: 1,
                explanation: 'Just like physics, static friction is much higher than kinetic friction. The 2-minute rule gets you rolling.',
                memeRoast: 'Newton ka first law study table pe bhi lagta hai!'
              },
              {
                id: 'q4-2-2',
                question: 'Give an example of an authentic 2-minute launch step for mathematics revision:',
                options: [
                  'Master all calculus theorems from 1700 to present day',
                  'Open notebook, write Chapter Title, and copy Question #1 onto the page',
                  'Rearrange all highlighters by color spectrum',
                  'Watch a 3-hour motivational documentary on Steve Jobs'
                ],
                correctIndex: 1,
                explanation: 'A microscopic, physical, concrete action triggers momentum.',
                memeRoast: 'Highlighter align karne se rank nahi aati!'
              }
            ]
          },
          notes: {
            id: 'notes-4-2',
            chapterId: 'ch-4-2',
            title: 'The Two-Minute Launch — Mechanics of Momentum',
            pdfUrl: '/4/Chapter_4.2_Notes.pdf',
            keyPoints: [
              'Inertia is psychological: starting is 80% of the cognitive resistance.',
              'Scale down the initial expectation until resistance disappears.',
              'Once in motion, continuation requires a fraction of the willpower.'
            ],
            terms: [
              { term: 'Activation Energy', definition: 'The threshold mental energy required to initiate an action.' }
            ],
            workedExample: {
              problem: 'Dreading solving 50 physics problems.',
              solution: 'Commit to only reading problem #1 and drawing the free-body diagram. Most students continue past problem 1 easily.'
            },
            mythsVsReality: [
              { myth: 'You must feel motivated before you can start.', reality: 'Action precedes motivation; motivation follows the initial feeling of competence.' }
            ],
            recap: 'Make the first action ridiculously tiny.'
          }
        }
      ]
    },
    {
      id: 'pe-techniques',
      title: 'Section 2: Productivity Techniques',
      subtitle: 'Breaking behemoths and eliminating digital temptations',
      chapters: [
        {
          id: 'ch-4-3',
          chapterNumber: 3,
          numberFormatted: 'CH - 03',
          title: 'Task Ko Tukdo Mein Todo',
          subtitle: 'Deconstruct overwhelming projects into bite-sized, sequential actions',
          sectionId: 'pe-techniques',
          lectures: [
            {
              id: 'lec-4-3-1',
              videoId: 'Hq_Ets9jihQ',
              chapterId: 'ch-4-3',
              title: 'Task Ko Tukdo Mein Todo : Chunking Strategy',
              lectureNumber: 1,
              duration: '5m 30s',
              facultyName: 'Acharya Kalpesh Tiwari',
              facultyAvatar: '⏳',
              videoUrl: 'https://www.youtube.com/embed/Hq_Ets9jihQ',
              thumbnail: 'https://i.ytimg.com/vi/Hq_Ets9jihQ/hqdefault.jpg',
              notesUrl: '/4/Chapter_4.3_Notes.pdf',
              facultyRoast: 'To-do list itni lambi mat banao ki usko dekhkar hi retirement le lo.',
              transcriptSnippet: 'Turn "prepare for physics test" into: 1. List formulas, 2. Revise 1 concept, 3. Solve 5 questions, 4. Recap mistakes. Actionable checklists keep morale high!'
            }
          ],
          dpp: {
            id: 'dpp-4-3',
            title: 'DPP 03: Task Chunking & Deconstruction',
            chapterId: 'ch-4-3',
            totalQuestions: 2,
            pdfUrl: '/4/Chapter_4.3_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q4-3-1',
                question: 'What happens when a student writes 24 giant multi-hour tasks on their daily to-do list?',
                options: [
                  'They conquer the world before lunch',
                  'Cognitive overload sets in, leading to paralysis and watching 4 hours of YouTube cat videos in guilt',
                  'Their printer runs out of paper',
                  'The list turns into gold'
                ],
                correctIndex: 1,
                explanation: 'An overloaded list acts as a threat stimulus. Limiting priorities to 3 key items per day delivers real completion.',
                memeRoast: 'Cat videos dekh ke rone se accha tha 2 question solve kar lete!'
              },
              {
                id: 'q4-3-2',
                question: 'What makes an item on your checklist truly "actionable"?',
                options: [
                  'It begins with an active physical verb and specifies a clear boundary (e.g., "Write outline for section 2")',
                  'It has 14 exclamation marks',
                  'It is written in red glitter pen',
                  'It is very dramatic'
                ],
                correctIndex: 0,
                explanation: 'Clarity eliminates the subconscious decision fatigue that triggers task avoidance.',
                memeRoast: 'Glitter pen se rank nahi aati, action lene se aati hai!'
              }
            ]
          },
          notes: {
            id: 'notes-4-3',
            chapterId: 'ch-4-3',
            title: 'Task Ko Tukdo Mein Todo — Chunking Manual',
            pdfUrl: '/4/Chapter_4.3_Notes.pdf',
            keyPoints: [
              'Maximum 3 essential priority tasks per day.',
              'Every item must describe an outcome with clear boundaries.',
              'Crossing off small items provides healthy dopaminergic reinforcement.'
            ],
            terms: [
              { term: 'Chunking', definition: 'The process of grouping individual pieces of information into larger, meaningful, manageable units.' }
            ],
            workedExample: {
              problem: 'Goal: "Complete Botany Syllabus."',
              solution: 'Chunk 1: Plant Kingdom morphology diagram. Chunk 2: Solve 10 PYQs on gymnosperms.'
            },
            mythsVsReality: [
              { myth: 'Busy people have 50 items on their list every day.', reality: 'Effective people focus on the top 20% of levers that generate 80% of real outcomes.' }
            ],
            recap: 'Shorten the list, clarify the verb, finish the chunk.'
          }
        },
        {
          id: 'ch-4-4',
          chapterNumber: 4,
          numberFormatted: 'CH - 04',
          title: 'Distraction Ka Jugaad',
          subtitle: 'Engineer an environment that makes deep focus automatic and temptation difficult',
          sectionId: 'pe-techniques',
          lectures: [
            {
              id: 'lec-4-4-1',
              videoId: 'g8jpJnRBGFs',
              chapterId: 'ch-4-4',
              title: 'Distraction Ka Jugaad : Environmental Architecture',
              lectureNumber: 1,
              duration: '6m 40s',
              facultyName: 'Acharya Kalpesh Tiwari',
              facultyAvatar: '⏳',
              videoUrl: 'https://www.youtube.com/embed/g8jpJnRBGFs',
              thumbnail: 'https://i.ytimg.com/vi/g8jpJnRBGFs/hqdefault.jpg',
              notesUrl: '/4/Chapter_4.4_Notes.pdf',
              facultyRoast: 'Phone saamne rakh ke bolte ho "mera willpower bohot strong hai". Bhai kisko bewakoof bana rahe ho?',
              transcriptSnippet: 'Notice what interrupts you: notifications, 27 open tabs, clutter or noise. Increase friction for distractions and decrease friction for study!'
            }
          ],
          dpp: {
            id: 'dpp-4-4',
            title: 'DPP 04: Friction Architecture & Focus Environment',
            chapterId: 'ch-4-4',
            totalQuestions: 2,
            pdfUrl: '/4/Chapter_4.4_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q4-4-1',
                question: 'What is "choice architecture" or "friction hacking" in study space design?',
                options: [
                  'Hiring an interior decorator for ₹2 Lakhs',
                  'Making bad habits difficult to access (phone in another room) and good habits easy to start (books already open on desk)',
                  'Buying an expensive ergonomic gaming chair',
                  'Putting posters of toppers on the ceiling'
                ],
                correctIndex: 1,
                explanation: 'Environment shapes behavior far more reliably than volatile willpower.',
                memeRoast: 'Gaming chair pe baith ke reels dekhne se engineer nahi banoge!'
              },
              {
                id: 'q4-4-2',
                question: 'When an unavoidable interruption breaks your study session, what is the best protocol?',
                options: [
                  'Declare the entire day ruined and start over next month',
                  'Acknowledge the interruption calmly, take a breath, and immediately trigger a fresh 2-minute launch',
                  'Break your phone',
                  'Write a 5-page complaint letter'
                ],
                correctIndex: 1,
                explanation: 'Resilience is about recovery speed after an inevitable interruption, not expecting perfection.',
                memeRoast: 'Drama kam karo, kitab wapas kholo!'
              }
            ]
          },
          notes: {
            id: 'notes-4-4',
            chapterId: 'ch-4-4',
            title: 'Distraction Ka Jugaad — Environmental Engineering',
            pdfUrl: '/4/Chapter_4.4_Notes.pdf',
            keyPoints: [
              'Do not rely on willpower; rely on friction.',
              'Keep only one active tab open during video lectures.',
              'Keep water, notebook, and pen ready before sitting down.'
            ],
            terms: [
              { term: 'Friction Hacking', definition: 'Adding physical steps between yourself and high-dopamine distractions.' }
            ],
            workedExample: {
              problem: 'Reaching for phone every 4 minutes during math exercises.',
              solution: 'Place phone in a drawer in the adjoining room on silent mode.'
            },
            mythsVsReality: [
              { myth: 'I can multitask while listening to a lecture.', reality: 'Multitasking is rapid task-switching that degrades comprehension by up to 50%.' }
            ],
            recap: 'Hide the phone, prep the desk, restart after interruptions.'
          }
        }
      ]
    },
    {
      id: 'pe-timemanagement',
      title: 'Section 3: Time Management',
      subtitle: 'Realistic timetables without theatrical drama',
      chapters: [
        {
          id: 'ch-4-5',
          chapterNumber: 5,
          numberFormatted: 'CH - 05',
          title: 'Timetable Without Drama',
          subtitle: 'Design human-friendly daily schedules with buffers and honest rest',
          sectionId: 'pe-timemanagement',
          lectures: [
            {
              id: 'lec-4-5-1',
              videoId: 'PSPhrWfBan8',
              chapterId: 'ch-4-5',
              title: 'Timetable Without Drama : The Buffer Principle',
              lectureNumber: 1,
              duration: '7m 16s',
              facultyName: 'Acharya Kalpesh Tiwari',
              facultyAvatar: '⏳',
              videoUrl: 'https://www.youtube.com/embed/PSPhrWfBan8',
              thumbnail: 'https://i.ytimg.com/vi/PSPhrWfBan8/hqdefault.jpg',
              notesUrl: '/4/Chapter_4.5_Notes.pdf',
              facultyRoast: 'Google Calendar mein 18 ghante bhar diye. Ab insaan banne ka time kab hai?',
              transcriptSnippet: 'Distinguish between an ideal timetable and a usable timetable. A usable plan includes meals, unexpected family errands, rest, and buffer zones!'
            }
          ],
          dpp: {
            id: 'dpp-4-5',
            title: 'DPP 05: Schedule Resilience & Priority Matrix',
            chapterId: 'ch-4-5',
            totalQuestions: 2,
            pdfUrl: '/4/Chapter_4.5_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q4-5-1',
                question: 'Why must every realistic timetable contain at least 20-30% unscheduled "buffer time"?',
                options: [
                  'Because real life has travel delays, unexpected tiredness, household errands, and tech glitches',
                  'To sleep through alarms guilt-free',
                  'Because empty calendar slots look artistic',
                  'Because clocks skip seconds on hot days'
                ],
                correctIndex: 0,
                explanation: 'Buffers prevent a single 15-minute delay from causing a domino collapse across your entire day.',
                memeRoast: 'Buffer nahi rakhoge toh pehla traffic jam aate hi timetable kachre mein jayega!'
              },
              {
                id: 'q4-5-2',
                question: 'How should daily tasks be categorized in the AW Priority System?',
                options: [
                  'Must-do (Non-negotiable core), Should-do (High value), and Optional (If time permits)',
                  'Panic now, Panic later, Cry at night',
                  'Do everything at 3 AM',
                  'Ignore all tasks and hope for miracles'
                ],
                correctIndex: 0,
                explanation: 'Categorizing priorities ensures your primary needle-movers get finished even when unexpected disruptions happen.',
                memeRoast: 'Option B chunn-ne walo, thoda meditation karo!'
              }
            ]
          },
          notes: {
            id: 'notes-4-5',
            chapterId: 'ch-4-5',
            title: 'Timetable Without Drama — Practical Calendar Design',
            pdfUrl: '/4/Chapter_4.5_Notes.pdf',
            keyPoints: [
              'Never schedule more than 70% of your waking hours.',
              'Anchor your study blocks around fixed daily habits (after morning bath, before evening dinner).',
              'A completed 3-hour plan builds more momentum than a shattered 12-hour fantasy.'
            ],
            terms: [
              { term: 'Calendar Buffer', definition: 'Intentional unallocated time blocks designed to absorb unexpected overflow.' }
            ],
            workedExample: {
              problem: 'Planning 8 hours of continuous study after a 7-hour school day.',
              solution: 'Allocate two solid 75-minute blocks with downtime in between; consistency over intensity.'
            },
            mythsVsReality: [
              { myth: 'If I am not studying 16 hours a day, I am falling behind everyone else.', reality: 'Consistent 4-5 hours of deep deliberate practice outperforms 16 hours of distracted pseudo-studying.' }
            ],
            recap: 'Build around reality, protect buffer time, prioritize core wins.'
          }
        },
        {
          id: 'ch-4-6',
          chapterNumber: 6,
          numberFormatted: 'CH - 06',
          title: 'Procrastination Engineering Capstone',
          subtitle: 'Final integration of micro-starts, review loops, and lifelong momentum',
          sectionId: 'pe-timemanagement',
          lectures: [
            {
              id: 'lec-4-6-1',
              videoId: 'kZI8HEpNUpc',
              chapterId: 'ch-4-6',
              title: 'Procrastination Engineering Capstone : Lifelong Execution',
              lectureNumber: 1,
              duration: '4m 55s',
              facultyName: 'Acharya Kalpesh Tiwari',
              facultyAvatar: '⏳',
              videoUrl: 'https://www.youtube.com/embed/kZI8HEpNUpc',
              thumbnail: 'https://i.ytimg.com/vi/kZI8HEpNUpc/hqdefault.jpg',
              notesUrl: '/4/Chapter_4.6_Notes.pdf',
              facultyRoast: 'Motivation ka wait karte karte semester khatam mat kar. Chhota start maar.',
              transcriptSnippet: 'Choose a clear task. Define the first action and work block. Review evidence of progress and adjust. Today you become an official Graduate of Anpadh Wallah!'
            }
          ],
          dpp: {
            id: 'dpp-4-6',
            title: 'DPP 06: Capstone Mastery & Graduation',
            chapterId: 'ch-4-6',
            totalQuestions: 2,
            pdfUrl: '/4/Chapter_4.6_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q4-6-1',
                question: 'What is the definitive message of the Procrastination Engineering course?',
                options: [
                  'Procrastinate forever because the universe is expanding anyway',
                  'Stop waiting for lightning bolts of motivation; take one tiny tangible step right now',
                  'Blame your clock for moving too fast',
                  'Only study on leap years'
                ],
                correctIndex: 1,
                explanation: 'Momentum is generated through action, not passive waiting. The small start unlocks the entire semester.',
                memeRoast: 'Shabaash! Ab jaake sach mein ek chhota step lo!'
              },
              {
                id: 'q4-6-2',
                question: 'What should you do when you miss your target for the day?',
                options: [
                  'Treat the gap as valuable data, adjust tomorrow’s scope, and begin with compassion',
                  'Tell everyone you are dropping out to become a meme page admin',
                  'Pretend the day never happened',
                  'Eat 15 chocolates in mourning'
                ],
                correctIndex: 0,
                explanation: 'Data over drama: iterate your execution system without emotional shame.',
                memeRoast: 'Meme admin banne mein bhi mehnat lagti hai munna!'
              }
            ]
          },
          notes: {
            id: 'notes-4-6',
            chapterId: 'ch-4-6',
            title: 'Procrastination Engineering Capstone — The Final Blueprint',
            pdfUrl: '/4/Chapter_4.6_Notes.pdf',
            keyPoints: [
              'Action generates motivation, not the other way around.',
              'The two-minute start is your eternal secret weapon.',
              'Review your habits with curiosity and humor, never self-hatred.'
            ],
            terms: [
              { term: 'Momentum Loop', definition: 'The self-reinforcing psychological reward cycle sparked by task initiation.' }
            ],
            workedExample: {
              problem: 'Feeling zero motivation on a rainy Wednesday evening.',
              solution: 'Commit to just 2 minutes of opening the notes. 10 minutes later, you are engrossed.'
            },
            mythsVsReality: [
              { myth: 'Successful people never feel like procrastinating.', reality: 'Everyone experiences avoidance impulses; successful people have micro-routines to start anyway.' }
            ],
            recap: 'Small step. Deep focus. Forgive lapses. Repeat.'
          }
        }
      ]
    }
  ]
};
