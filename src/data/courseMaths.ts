import { Course } from '../types';

export const courseMaths: Course = {
  id: 'bakchodi-mathematics',
  batchNumber: 'BATCH 02',
  title: 'BAKCHODI MATHEMATICS',
  subtitle: 'Maths With Unlimited Confidence',
  shortDescription: 'Spot silly logic, estimate like a pro, and learn how to catch mathematical nonsense with 100% confidence.',
  detailedDescription: 'A funny introduction to everyday mathematical reasoning. The course uses absurd claims to teach estimation, arithmetic sense, percentages, patterns and the habit of checking an answer.',
  facultyName: 'Prof. Tukka Ram Aggarwal',
  facultyTitle: 'HOD of Estimation & Overconfident Calculations',
  facultyBio: 'Can prove with 100% certainty that 0=1 whenever someone asks for his share of the bill. Legendary mentor of rapid back-of-the-envelope guesswork.',
  facultyAvatar: '📐',
  bannerGradient: 'from-zinc-900 via-zinc-800 to-black',
  thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop&q=80',
  languageBadge: 'HINGLISH',
  price: '₹∞',
  originalPrice: '₹99,999',
  discountBadge: '100% CONFIDENCE',
  tags: ['Arithmetic Sense', 'Percentage Traps', 'Chart Debunking', 'Tukka Strategy'],
  sections: [
    {
      id: 'math-basic-calc',
      title: 'Section 1: Basic Calculations',
      subtitle: 'Confidence is great, but basic arithmetic is even better',
      chapters: [
        {
          id: 'ch-2-1',
          chapterNumber: 1,
          numberFormatted: 'CH - 01',
          title: 'Confidence Is Not a Calculator',
          subtitle: 'Separate chest-thumping confidence from mathematically sound reality',
          sectionId: 'math-basic-calc',
          lectures: [
            {
              id: 'lec-2-1-1',
              videoId: 'rgruiUgfZas',
              chapterId: 'ch-2-1',
              title: 'Confidence Is Not a Calculator : One Shot',
              lectureNumber: 1,
              duration: '6m 01s',
              facultyName: 'Prof. Tukka Ram Aggarwal',
              facultyAvatar: '📐',
              videoUrl: 'https://www.youtube.com/embed/rgruiUgfZas',
              thumbnail: 'https://i.ytimg.com/vi/rgruiUgfZas/hqdefault.jpg',
              notesUrl: '/2/Chapter_2.1_Notes.pdf',
              facultyRoast: 'Mere confidence ke 100 marks hain, calculation ke 2. Dono ko mix mat karo.',
              transcriptSnippet: 'Faculty: If 5 notebooks cost ₹20 each, the total is around ₹100. If someone shouts ₹10,000 with a heroic voice, his confidence does not pay the bill!'
            }
          ],
          dpp: {
            id: 'dpp-2-1',
            title: 'DPP 01: Estimation vs Blind Guesswork',
            chapterId: 'ch-2-1',
            totalQuestions: 2,
            pdfUrl: '/2/Chapter_2.1_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q2-1-1',
                question: 'If 8 samosas cost ₹15 each, what is the sanity estimate before calculating?',
                options: [
                  'Roughly ₹12,000 because inflation',
                  'Between ₹100 and ₹150 (specifically 8 × 15 = ₹120)',
                  'Free if you run fast enough',
                  '₹15.80'
                ],
                correctIndex: 1,
                explanation: 'Sanity checks prevent orders of magnitude errors. 8 × 10 = 80, 8 × 20 = 160. So between ₹100 and ₹150.',
                memeRoast: 'Samosa khane mein topper, bill calculate karne mein anpadh!'
              },
              {
                id: 'q2-1-2',
                question: 'What is the standard Tukka Ram 3-step arithmetic protocol?',
                options: [
                  'Panic, scream, mark option C',
                  'Estimate range, calculate cleanly, verify bounds',
                  'Ask the student sitting in front for their answer',
                  'Flip a 10-rupee coin'
                ],
                correctIndex: 1,
                explanation: 'Estimate first to get scale, do the arithmetic, verify whether the result makes real-world sense.',
                memeRoast: 'Option C har baar sahi nahi hota munna!'
              }
            ]
          },
          notes: {
            id: 'notes-2-1',
            chapterId: 'ch-2-1',
            title: 'Confidence Is Not a Calculator — Study Notes',
            pdfUrl: '/2/Chapter_2.1_Notes.pdf',
            keyPoints: [
              'Estimation is an active shield against absurd arithmetic errors.',
              'Always check units and decimal placements before accepting a result.',
              'Confidence is subjective; mathematics is objective.'
            ],
            terms: [
              { term: 'Sanity Bound', definition: 'The rough ballpark maximum and minimum values an answer could possibly be.' }
            ],
            workedExample: {
              problem: 'Calculating 49 × 21.',
              solution: 'Round to 50 × 20 = 1,000. Actual is 1,029. Any answer like 10,290 is instantly caught.'
            },
            mythsVsReality: [
              { myth: 'Mental math geniuses never estimate; they just know.', reality: 'Real mathematicians constantly use rough approximations to sanity-check complex formulas.' }
            ],
            recap: 'Estimate first, calculate, and verify.'
          }
        },
        {
          id: 'ch-2-2',
          chapterNumber: 2,
          numberFormatted: 'CH - 02',
          title: 'Percentage Ka Panga',
          subtitle: 'Master discounts, base values, and marketing mathematics',
          sectionId: 'math-basic-calc',
          lectures: [
            {
              id: 'lec-2-2-1',
              videoId: 'l2pFkbtOvVw',
              chapterId: 'ch-2-2',
              title: 'Percentage Ka Panga : Retail Traps Exposed',
              lectureNumber: 1,
              duration: '4m 28s',
              facultyName: 'Prof. Tukka Ram Aggarwal',
              facultyAvatar: '📐',
              videoUrl: 'https://www.youtube.com/embed/l2pFkbtOvVw',
              thumbnail: 'https://i.ytimg.com/vi/l2pFkbtOvVw/hqdefault.jpg',
              notesUrl: '/2/Chapter_2.2_Notes.pdf',
              facultyRoast: 'Shopkeeper: 90% discount! Me: Pehle original price toh batao bhai!',
              transcriptSnippet: 'Percent means per hundred. A 20% discount on ₹500 is ₹100, leaving ₹400. Always look at the base value and final cash payable!'
            }
          ],
          dpp: {
            id: 'dpp-2-2',
            title: 'DPP 02: Base Values & Commercial Percentages',
            chapterId: 'ch-2-2',
            totalQuestions: 2,
            pdfUrl: '/2/Chapter_2.2_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q2-2-1',
                question: 'An item priced at ₹1,000 gets 50% discount, then another 50% discount. Is it free?',
                options: [
                  'Yes, 50% + 50% = 100% free!',
                  'No, first discount makes it ₹500, second 50% makes it ₹250',
                  'The shop owner will give you ₹500 as prize money',
                  'Maths is illegal in retail stores'
                ],
                correctIndex: 1,
                explanation: 'Successive percentage discounts apply to the discounted subtotal, not the original principal. ₹1000 -> ₹500 -> ₹250.',
                memeRoast: 'Retail store walo ne tumhara murga bana diya!'
              },
              {
                id: 'q2-2-2',
                question: 'If a coaching institute fee is raised by 20% and then discounted by 20%, is it back to the original price?',
                options: [
                  'Yes, perfectly balanced as all things should be',
                  'No, it is now 4% lower than the starting price (1.20 × 0.80 = 0.96)',
                  'It is now 500% higher because hidden fees',
                  'Ask your parent for pocket money'
                ],
                correctIndex: 1,
                explanation: 'The 20% reduction acts on the higher enlarged base. 100 -> 120 -> 96.',
                memeRoast: 'Percentage ka base samajh nahi aata aur JEE pass karne nikle ho!'
              }
            ]
          },
          notes: {
            id: 'notes-2-2',
            chapterId: 'ch-2-2',
            title: 'Percentage Ka Panga — The Rule of the Base',
            pdfUrl: '/2/Chapter_2.2_Notes.pdf',
            keyPoints: [
              'Percent means per hundred; it is always a ratio tied to a base.',
              'The base amount determines the real magnitude of any percentage change.',
              'Never add successive discounts arithmetically.'
            ],
            terms: [
              { term: 'Base Amount', definition: 'The denominator value against which percentage is evaluated.' }
            ],
            workedExample: {
              problem: 'A shirt price is inflated from ₹500 to ₹1000, then offered with 40% OFF.',
              solution: '40% off ₹1000 = ₹600. The customer is actually paying ₹100 more than the true base price!'
            },
            mythsVsReality: [
              { myth: 'Flat 80% discount always means cheap.', reality: 'If the base price is artificially inflated by 500%, flat 80% is still a ripoff.' }
            ],
            recap: 'Always calculate the final cash amount, not just the discount percentage.'
          }
        }
      ]
    },
    {
      id: 'math-avg-patterns',
      title: 'Section 2: Average and Patterns',
      subtitle: 'Why the average hides the drama',
      chapters: [
        {
          id: 'ch-2-3',
          chapterNumber: 3,
          numberFormatted: 'CH - 03',
          title: 'Average Banda',
          subtitle: 'Understand means, medians, and how averages can mislead',
          sectionId: 'math-avg-patterns',
          lectures: [
            {
              id: 'lec-2-3-1',
              videoId: 'tjgW-ZwzG5M',
              chapterId: 'ch-2-3',
              title: 'Average Banda : The Statistical Illusion',
              lectureNumber: 1,
              duration: '5m 44s',
              facultyName: 'Prof. Tukka Ram Aggarwal',
              facultyAvatar: '📐',
              videoUrl: 'https://www.youtube.com/embed/tjgW-ZwzG5M',
              thumbnail: 'https://i.ytimg.com/vi/tjgW-ZwzG5M/hqdefault.jpg',
              notesUrl: '/2/Chapter_2.3_Notes.pdf',
              facultyRoast: 'Group project mein average contribution dekhkar us bande ko mat bhoolna jo sirf title page banaya tha.',
              transcriptSnippet: 'Use values 2, 4 and 9. Their mean is 5. None of the values is 5! A single outlier can drag an entire average into cloud cuckoo land.'
            }
          ],
          dpp: {
            id: 'dpp-2-3',
            title: 'DPP 03: Outliers & Distribution Skew',
            chapterId: 'ch-2-3',
            totalQuestions: 2,
            pdfUrl: '/2/Chapter_2.3_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q2-3-1',
                question: 'Nine students have ₹0 in their pockets and Mukesh Ambani enters the room with ₹100 Crores. What happens to the average wealth?',
                options: [
                  'Everyone is now an average multi-crorepati, so students can buy BMWs',
                  'The arithmetic mean jumps to ₹10 Crore, but 90% of the room still cannot afford a samosa',
                  'Ambani gives everyone ₹10 Crore cash',
                  'Maths creates unlimited money'
                ],
                correctIndex: 1,
                explanation: 'Extreme outliers distort the mean. When distribution is heavily skewed, the median gives a truer picture.',
                memeRoast: 'Ambani ke aane se tumhara chai ka bill Ambani nahi bharega!'
              },
              {
                id: 'q2-3-2',
                question: 'What is the arithmetic mean of 3, 6, and 9?',
                options: [
                  '6',
                  '18',
                  '42',
                  'Infinity Rupees'
                ],
                correctIndex: 0,
                explanation: '(3 + 6 + 9) / 3 = 18 / 3 = 6.',
                memeRoast: 'Ye galat kiya toh nursery mein admission lena padega!'
              }
            ]
          },
          notes: {
            id: 'notes-2-3',
            chapterId: 'ch-2-3',
            title: 'Average Banda — Deep Dive into Central Tendency',
            pdfUrl: '/2/Chapter_2.3_Notes.pdf',
            keyPoints: [
              'Mean = Sum of observations / Number of observations.',
              'The mean is highly sensitive to extreme outliers.',
              'Median represents the middle value and resists outlier manipulation.'
            ],
            terms: [
              { term: 'Outlier', definition: 'A data point that differs significantly from other observations.' }
            ],
            workedExample: {
              problem: 'Salaries in a startup: 5 employees earn ₹20k, 1 founder earns ₹500k.',
              solution: 'Average salary is ₹100k, but typical employee only makes ₹20k.'
            },
            mythsVsReality: [
              { myth: 'Average student means the student is ordinary.', reality: 'An average is a mathematical summary; human capability is multi-dimensional.' }
            ],
            recap: 'Look at both mean and median before drawing conclusions.'
          }
        },
        {
          id: 'ch-2-4',
          chapterNumber: 4,
          numberFormatted: 'CH - 04',
          title: 'Pattern Pehchaan',
          subtitle: 'Identify legitimate mathematical sequences without hallucinating fate',
          sectionId: 'math-avg-patterns',
          lectures: [
            {
              id: 'lec-2-4-1',
              videoId: 'ahfDTXXyK-U',
              chapterId: 'ch-2-4',
              title: 'Pattern Pehchaan : Sequences and Logic',
              lectureNumber: 1,
              duration: '4m 55s',
              facultyName: 'Prof. Tukka Ram Aggarwal',
              facultyAvatar: '📐',
              videoUrl: 'https://www.youtube.com/embed/ahfDTXXyK-U',
              thumbnail: 'https://i.ytimg.com/vi/ahfDTXXyK-U/hqdefault.jpg',
              notesUrl: '/2/Chapter_2.4_Notes.pdf',
              facultyRoast: 'Pattern nahi mila toh random number ko destiny aur kismat mat bolo!',
              transcriptSnippet: 'Show 2, 4, 6, 8. Simple rule is +2. But short sequences can fit multiple rules. Always articulate the rule instead of shouting random numbers!'
            }
          ],
          dpp: {
            id: 'dpp-2-4',
            title: 'DPP 04: Sequence Logic & Verification',
            chapterId: 'ch-2-4',
            totalQuestions: 2,
            pdfUrl: '/2/Chapter_2.4_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q2-4-1',
                question: 'What rule consistently generates the sequence: 3, 6, 12, 24, ...?',
                options: [
                  'Add 3 every time',
                  'Multiply each term by 2 (Geometric progression with ratio 2)',
                  'Random lottery numbers',
                  'The date of your next mock test'
                ],
                correctIndex: 1,
                explanation: '3 × 2 = 6, 6 × 2 = 12, 12 × 2 = 24. Next is 48.',
                memeRoast: 'Isme bhi calculator lagta hai kya bhai?'
              },
              {
                id: 'q2-4-2',
                question: 'Why must you explain the underlying rule rather than just guessing the next term?',
                options: [
                  'Because short sequences might satisfy multiple plausible polynomial functions',
                  'Because teachers love long sentences',
                  'To waste exam paper',
                  'To show off your handwriting'
                ],
                correctIndex: 0,
                explanation: 'Mathematical rigor requires proving the recurrence relation rather than trusting intuition alone.',
                memeRoast: 'Kismat se tukka lag gaya toh sher mat bano!'
              }
            ]
          },
          notes: {
            id: 'notes-2-4',
            chapterId: 'ch-2-4',
            title: 'Pattern Pehchaan — Sequences & Induction',
            pdfUrl: '/2/Chapter_2.4_Notes.pdf',
            keyPoints: [
              'Check first differences (arithmetic) and successive ratios (geometric).',
              'Do not assume a pattern is absolute from only 2 data points.',
              'Clearly define the formula for the nth term.'
            ],
            terms: [
              { term: 'Recurrence Relation', definition: 'An equation that expresses each term as a function of previous terms.' }
            ],
            workedExample: {
              problem: 'Find the 10th term of 5, 10, 15, 20...',
              solution: 'Tn = 5n -> T10 = 50.'
            },
            mythsVsReality: [
              { myth: 'Patterns in nature mean luck is following you.', reality: 'Patterns are mathematical structures governed by physical constraints.' }
            ],
            recap: 'Identify the difference, test the hypothesis on term 3 and 4, verify the formula.'
          }
        }
      ]
    },
    {
      id: 'math-graphs-grand',
      title: 'Section 3: Graphs and Practice',
      subtitle: 'How to spot deceitful charts and win arguments',
      chapters: [
        {
          id: 'ch-2-5',
          chapterNumber: 5,
          numberFormatted: 'CH - 05',
          title: 'Graphs Ka Jadoo',
          subtitle: 'Read axes, detect truncated scales, and spot misleading charts',
          sectionId: 'math-graphs-grand',
          lectures: [
            {
              id: 'lec-2-5-1',
              videoId: 'nvgb-3t2ktI',
              chapterId: 'ch-2-5',
              title: 'Graphs Ka Jadoo : Truncated Axes Exposed',
              lectureNumber: 1,
              duration: '4m 05s',
              facultyName: 'Prof. Tukka Ram Aggarwal',
              facultyAvatar: '📐',
              videoUrl: 'https://www.youtube.com/embed/nvgb-3t2ktI',
              thumbnail: 'https://i.ytimg.com/vi/nvgb-3t2ktI/hqdefault.jpg',
              notesUrl: '/2/Chapter_2.5_Notes.pdf',
              facultyRoast: 'Graph mein gradient daalne se data sach nahi ho jaata.',
              transcriptSnippet: 'Compare values 90 and 100. If axis starts at 0, difference looks modest. If it starts at 89, the bar looks 10 times bigger! Always check the baseline.'
            }
          ],
          dpp: {
            id: 'dpp-2-5',
            title: 'DPP 05: Visual Manipulation & Axis Auditing',
            chapterId: 'ch-2-5',
            totalQuestions: 2,
            pdfUrl: '/2/Chapter_2.5_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q2-5-1',
                question: 'What is a "truncated axis" on a bar chart?',
                options: [
                  'An axis chopped off with an axe',
                  'A y-axis that does not start at zero, artificially exaggerating visual differences',
                  'An axis drawn in purple ink',
                  'A 3D bar chart from Excel 2003'
                ],
                correctIndex: 1,
                explanation: 'Starting the y-axis close to the values makes an insignificant 1% change appear like a catastrophic 1000% jump.',
                memeRoast: 'News channel wale yehi jadoo chalate hain roz!'
              },
              {
                id: 'q2-5-2',
                question: 'What are the two most critical things to verify before trusting any infographic chart?',
                options: [
                  'How pretty the colors are and if there is a stock photo of a happy student',
                  'The baseline scale of the axes and the original source of the raw numbers',
                  'Whether it was forwarded on WhatsApp by an uncle',
                  'If the graph lines point to the moon'
                ],
                correctIndex: 1,
                explanation: 'Axes, units, and original data source are the holy trinity of honest statistical charts.',
                memeRoast: 'Aankh band karke chart pe vishwas karne walo, shanti rakho!'
              }
            ]
          },
          notes: {
            id: 'notes-2-5',
            chapterId: 'ch-2-5',
            title: 'Graphs Ka Jadoo — Data Visualization Defense',
            pdfUrl: '/2/Chapter_2.5_Notes.pdf',
            keyPoints: [
              'Look at the Y-axis zero baseline.',
              'Check if 3D perspective distortion is skewing slice sizes on pie charts.',
              'Correlated lines do not equal causal connections.'
            ],
            terms: [
              { term: 'Truncated Graph', definition: 'A graph where the vertical or horizontal scale has been modified to start away from zero.' }
            ],
            workedExample: {
              problem: 'Brand A scored 98%, Brand B scored 99%. Graph bar for B is three times taller than A.',
              solution: 'The scale started at 97.5%. The real difference is negligible (1 percentage point).'
            },
            mythsVsReality: [
              { myth: 'Charts don’t lie.', reality: 'Charts don’t lie, but chart makers can easily create optical illusions with dishonest axes.' }
            ],
            recap: 'Inspect the axes, units, labels, and baseline.'
          }
        },
        {
          id: 'ch-2-6',
          chapterNumber: 6,
          numberFormatted: 'CH - 06',
          title: 'Bakchodi Mathematics Grand Test',
          subtitle: 'Apply estimation, calculation, and skeptical rigor to real-world claims',
          sectionId: 'math-graphs-grand',
          lectures: [
            {
              id: 'lec-2-6-1',
              videoId: 'UfDaSRoCqFQ',
              chapterId: 'ch-2-6',
              title: 'Bakchodi Mathematics Grand Test : Problem Marathon',
              lectureNumber: 1,
              duration: '7m 12s',
              facultyName: 'Prof. Tukka Ram Aggarwal',
              facultyAvatar: '📐',
              videoUrl: 'https://www.youtube.com/embed/UfDaSRoCqFQ',
              thumbnail: 'https://i.ytimg.com/vi/UfDaSRoCqFQ/hqdefault.jpg',
              notesUrl: '/2/Chapter_2.6_Notes.pdf',
              facultyRoast: 'Maths ka asli swag answer bolna nahi, answer prove karna hai.',
              transcriptSnippet: 'Welcome to the Grand Test. Five problems involving totals, discounts, averages and graph interpretation. Explain your reasoning in one crisp sentence!'
            }
          ],
          dpp: {
            id: 'dpp-2-6',
            title: 'DPP 06: Grand Finale Comprehensive Test',
            chapterId: 'ch-2-6',
            totalQuestions: 2,
            pdfUrl: '/2/Chapter_2.6_DPP.pdf',
            solutionVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            questions: [
              {
                id: 'q2-6-1',
                question: 'A pizza shop offers one 18-inch pizza for ₹800, or two 12-inch pizzas for ₹800. Which option gives you more pizza area?',
                options: [
                  'Two 12-inch pizzas, because 12 + 12 = 24 inches!',
                  'One 18-inch pizza! Area is proportional to radius squared (πr²): 18-inch = 254 sq.in vs two 12-inch = 226 sq.in total',
                  'Both are identical',
                  'Eat diet salad instead'
                ],
                correctIndex: 1,
                explanation: 'Circle area scales quadratically: r=9 gives 81π ≈ 254 sq.in. Two r=6 pizzas give 2 × 36π = 72π ≈ 226 sq.in. One 18-inch pizza has ~12% more pizza!',
                memeRoast: 'Linear addition karke pizza party mein nuksaan karwa liya!'
              },
              {
                id: 'q2-6-2',
                question: 'What is the true swagger of mathematics according to Prof. Tukka Ram?',
                options: [
                  'Shouting random 5-digit numbers loudly',
                  'Proving your answer with transparent, verifiable logic and healthy skepticism',
                  'Hiding your answer sheet from classmates',
                  'Using 6 different colored pens for headings'
                ],
                correctIndex: 1,
                explanation: 'Reasoning and verification are the superpowers that turn confusing numbers into undeniable truth.',
                memeRoast: 'Confidence ke saath sahi answer dena hi asli hero ki nishaani hai!'
              }
            ]
          },
          notes: {
            id: 'notes-2-6',
            chapterId: 'ch-2-6',
            title: 'Bakchodi Mathematics Grand Test — Master Review',
            pdfUrl: '/2/Chapter_2.6_Notes.pdf',
            keyPoints: [
              'Quadratic scaling beats linear intuition (e.g. area and volume).',
              'Always verify intermediate steps.',
              'Confidence without calculation is just noisy air.'
            ],
            terms: [
              { term: 'Quadratic Scaling', definition: 'When a quantity increases in proportion to the square of a linear dimension.' }
            ],
            workedExample: {
              problem: 'Doubling the radius of a cylindrical water tank.',
              solution: 'Volume quadruples (2² = 4 times larger capacity), not doubles.'
            },
            mythsVsReality: [
              { myth: 'You are either a "math person" or you are not.', reality: 'Math is a learned mechanical toolkit of estimation, checks, and pattern tracking.' }
            ],
            recap: 'Estimate, calculate, verify, and question the baseline.'
          }
        }
      ]
    }
  ]
};
