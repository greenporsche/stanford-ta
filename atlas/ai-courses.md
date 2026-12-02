# Stanford AI courses

Part of the [StanfordTA course atlas](README.md). An independent student project, not affiliated with or endorsed by Stanford University.

2025-12-26  - updated for 2026

**ML/DL/AI pathway:** Artificial Intelligence (AI) includes the study of foundational material on topics such as logic, probability, statistics, language, and their relationship to several applications. Topics in the AI concentration include knowledge representation, logical reasoning, robotics, machine learning, probabilistic modeling and inference, natural language processing, cognition, speech recognition and synthesis, computer vision, and computational biology.

[guide-to-Artificial-Intelligence-Stanford](https://huyenchip.com/2018/03/30/guide-to-Artificial-Intelligence-Stanford.html)

## Course Listing

**Markers** (links checked 2026-11-12): 📺 free recorded lectures (a full playlist or at least some lectures, on YouTube, SEE, Coursera/edX audit or a video archive) · 🌐 public course website or free materials (what's posted varies: some courses publish slides and assignments, others keep them on Canvas). No marker: only catalogue or paid Stanford Online links. Stanford Online pages block automated checks, so they were not counted either way.

**Course-number families**: where several courses share a department and number and differ only by a letter suffix (CS224C, CS224N, CS224W, ...), one entry carries the full list, headed "Courses numbered ...". That is the base entry (CS329) when the note has one, otherwise the family's first entry. Each line gives the code, its catalogue title, where its own entry lives in this note (or "not in this note") and its latest catalogue offering from [Explore Courses](https://explorecourses.stanford.edu/), 2021-22 to 2026-27 (read 2026-11-12). "Scheduled" means a future term in the catalogue; "offering not established" means the course is in the catalogue but had no scheduled term in that window.

**Order (suggested learning order, added 2026-11-12):** each area is split into learning routes. Within a route, courses from the same department follow Stanford's course-number order, which tracks foundation before specialization (e.g. CS242 before CS243); each department keeps the positions its steps give it, and a course never comes before one of its own prerequisites in the same route. Lettered sequences (A, B, C) stay together. Some routes are ordered by hand, and say so. Step labels always describe preparation, not position. Steps count from a starting point (stated by a source, or explicitly judged; outside preparation still applies) across all three notes, not from the start of the route, so a route can start at step 4 or later; a "Comes after" line under its heading gives example prerequisite chains that lead into it, and where the last course of each lives. It shows one contributing chain, not every requirement. Step 1 is a starting point: a source says it needs no earlier university course, or it is explicitly labelled as judged, or it is an undergraduate course (per the catalogue) that names no prerequisite course, which is labelled "assumed starting point". Graduate courses that name no prerequisite stay unplaced. Each later step comes after the prerequisite that sets it; when there are alternatives, the line names the prerequisite that sets the step ("step set by ..."). "Requires" means a stated prerequisite. "Placed by recommended preparation" means only recommended courses are named. "Suggested after" is a judgement, with the reasoning given. "Unplaced" means either no prerequisite information was found, or the course depends on a prerequisite that is itself unplaced ("prerequisite chain unresolved"). Each line names its source and quotes it: the Stanford catalogue (Explore Courses), a course site, a Stanford department page, or "judged". Courses in another note are tagged with a link to that note, e.g. "(AI note)"; a course that has entries in more than one note says "Also in …" with the entry number in each; "(not in these notes)" marks a Stanford course outside all three notes. Steps show a supported route, not a guarantee of the earliest point a course can be taken, and how hard a course feels still depends on the learner.

### Foundations

logic, statistics, linear algebra, algorithms

#### Route: calculus, linear algebra and matrix methods
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) (math note, route "single-variable calculus"). Its first courses are step 4.*

1. <a id="math51"></a>**MATH51**: Linear Algebra, Multivariable Calculus, and Modern Applications 🌐
    - **Step 4** - *requires [MATH21](math-courses.md#math21) (math note) (Math department placement page: "Math 21 credit (which is earned with a score of 5 on the AP Calculus BC or other external tests) is an enforced prerequisite.") - a 5 on AP Calculus BC also gives MATH21 credit; the placement diagnostic is also required before a first Stanford math course*
    - [https://web.stanford.edu/class/math51/](https://web.stanford.edu/class/math51/)
    - Stanford Online - [Linear Algebra, Multivariable Calculus, and Modern Applications](https://online.stanford.edu/courses/math51-linear-algebra-multivariable-calculus-and-modern-applications)
    - Also in [math note](math-courses.md#math51) (entry 5, under Calculus and linear algebra)
    - Courses numbered MATH51 (every MATH51 course in Explore Courses, 2021-22 to 2026-27):
        - **MATH51**: Linear Algebra, Multivariable Calculus, and Modern Applications - this entry - latest catalogue offering Spring 2027 (scheduled)
        - **MATH51A**: Linear Algebra, Multivariable Calculus, and Modern Applications, ACE - not in this note - latest catalogue offering Spring 2022
        - **MATH51ACE**: Linear Algebra, Multivariable Calculus, and Modern Applications, ACE - not in this note - latest catalogue offering Autumn 2026

2. <a id="engr108"></a>**ENGR108**: Introduction to Matrix Methods (Introduction to Applied Linear Algebra) 📺🌐
    - **Step 5** - *requires [MATH51](#math51) (course site: "Math 51 is nominally a prerequisite ... CS106A or equivalent ... is a prerequisite or corequisite.")*
    - Outside preparation: very basic programming (CS106A, may be taken at the same time)
    - [https://stanford.edu/class/engr108/](https://stanford.edu/class/engr108/) - Boyd's applied linear algebra course, the base for EE104; Autumn 2026 and Winter 2027
    - [2020](https://www.youtube.com/playlist?list=PLoROMvodv4rMz-WbFQtNUsUElIh2cPmN9) lecture playlist
    - Also in [CS note](cs-courses.md#engr108) (entry 15, under Math)

3. <a id="cs205l"></a>**CS205L**: Continuous Mathematical Methods with an Emphasis on Machine Learning 🌐
    - **Step 6** (placed by recommended preparation) - *recommended first: [MATH51](#math51) and ([MATH104](math-courses.md#math104) (math note) or [MATH113](math-courses.md#math113) (math note)) - step set by [MATH104](math-courses.md#math104) (math note) or [MATH113](math-courses.md#math113) (math note) (catalogue: "Recommended Prerequisites: Math 51; Math104 or MATH113 or equivalent or comfort with the associated material.")*
    - [https://web.stanford.edu/class/cs205l/](https://web.stanford.edu/class/cs205l/)
    - Stanford Online - [Continuous Mathematical Methods with an Emphasis on Machine Learning](https://online.stanford.edu/courses/cs205l-continuous-mathematical-methods-emphasis-machine-learning)
    - Also in [math note](math-courses.md#cs205l) (entry 12, under Calculus and linear algebra)

4. <a id="ee263"></a>**EE263**: Matrix Methods: Singular Value Decomposition (formerly Introduction to Linear Dynamical Systems) 📺🌐
    - **Step 6** - *requires [ENGR108](#engr108) or [MATH104](math-courses.md#math104) (math note) (course site: "Prerequisites: Linear algebra as in Engr 108 or Math 104, and basic probability.")*
    - Outside preparation: basic probability
    - [http://ee263.stanford.edu/](http://ee263.stanford.edu/)
    - [https://see.stanford.edu/course/ee263](https://see.stanford.edu/course/ee263) (dead as of 2026-11-12; works as [see.stanford.edu/Course/EE263](https://see.stanford.edu/Course/EE263)) - [2008](https://www.youtube.com/playlist?list=PL06960BA52D0DB32B)
    - Also in [math note](math-courses.md#ee263) (entry 13, under Calculus and linear algebra)

5. <a id="cme302"></a>**CME302**: Numerical Linear Algebra 🌐
    - **Step 7** - *requires [MATH114](math-courses.md#math114) (math note) and ([MATH104](math-courses.md#math104) (math note) or [MATH113](math-courses.md#math113) (math note)) - step set by [MATH114](math-courses.md#math114) (math note) (catalogue: "Prerequisites: CME 108/Math 114 and one of Math 104 or Math 113.")*
    - [https://ericdarve.github.io/NLA/](https://ericdarve.github.io/NLA/) - Eric Darve's class notes (no separate course site found)
    - Stanford Online - [Numerical Linear Algebra](https://online.stanford.edu/courses/cme302-numerical-linear-algebra)
    - Also in [math note](math-courses.md#cme302) (entry 164, under Numerical and computational mathematics)

6. <a id="ee363"></a>**EE363**: Linear Dynamic Systems 🌐
    - **Step 7** - *requires [EE263](#ee263) (course site: "Prerequisites: Linear algebra as in EE263.")*
    - [https://ee363.stanford.edu/](https://ee363.stanford.edu/)
    - Stanford Online - [Linear Dynamic Systems](https://online.stanford.edu/courses/ee363-linear-dynamic-systems)

#### Route: probability
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) (math note, route "single-variable calculus"). Its first courses are step 4.*

7. <a id="cs109"></a>**CS109**: Introduction to Probability for Computer Scientists 📺🌐
    - **Step 4** - *requires [CS106B](cs-courses.md#cs106b) (CS note) and [MATH21](math-courses.md#math21) (math note) - step set by [MATH21](math-courses.md#math21) (math note) (course site: "The prerequisites for this course are CS106B and calculus at the level of MATH 21 or equivalent. ... Past students have managed to take CS106B concurrently with CS109")*
    - Outside preparation: programming experience
    - [https://web.stanford.edu/class/cs109/](https://web.stanford.edu/class/cs109/) - offered every quarter in 2026-27
    - Course reader: [Probability for Computer Scientists](https://chrispiech.github.io/probabilityForComputerScientists/en/index.html) (Chris Piech)
    - [2022](https://www.youtube.com/playlist?list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg) lecture playlist (Chris Piech, 29 videos)
    - Stanford Online - [Introduction to Probability for Computer Scientists](https://online.stanford.edu/courses/cs109-introduction-probability-computer-scientists)
    - Also in [math note](math-courses.md#cs109) (entry 93, under Probability and stochastic processes)
    - Also in [CS note](cs-courses.md#cs109) (entry 14, under Math)
    - Courses numbered CS109 (every CS109 course in Explore Courses, 2021-22 to 2026-27):
        - **CS109**: Introduction to Probability for Computer Scientists - this entry - latest catalogue offering Spring 2027 (scheduled)
        - **CS109A**: Problem-solving Lab for CS109 - not in this note - latest catalogue offering Spring 2023
        - **CS109ACE**: Problem-solving Lab for CS109 - not in this note - latest catalogue offering Spring 2027 (scheduled)

8. <a id="stats118"></a>**STATS118**: Probability Theory for Statistical Inference 🌐
    - **Step 6** - *requires [MATH51](#math51) and [MATH52](math-courses.md#math52) (math note) and [STATS117](math-courses.md#stats117) (math note) - step set by [MATH52](math-courses.md#math52) (math note) (catalogue: "Prerequisites: Math 51, MATH 52 (may be taken concurrently), and STATS 117, or equivalent courses.")*
    - [https://web.stanford.edu/class/stats118/](https://web.stanford.edu/class/stats118/) - redirects to the free book [The Art of Chance](https://dlsun.github.io/skis/) (Dennis Sun, Gene Kim and Anav Sood)
    - Stanford Online - [Probability Theory for Statistical Inference](https://online.stanford.edu/courses/stats118-probability-theory-statistical-inference)
    - Also in [math note](math-courses.md#stats118) (entry 102, under Probability and stochastic processes)

9. <a id="stats217"></a>**STATS217**: Introduction to Stochastic Processes I 🌐
    - **Step 5** - *requires ([STATS116](math-courses.md#stats116) (math note) or [CS109](#cs109) or [MATH151](math-courses.md#math151) (math note)) and ([MATH51](#math51) or CS205 (not in these notes)) and [MATH21](math-courses.md#math21) (math note) - step set by [CS109](#cs109) and [MATH51](#math51) (course site: "Prerequisites: Probability Theory ( STATS116 , CS109 , MATH151 , or equivalent). Linear Algebra ( MATH51 , CS205 , or equivalent). Calculus ( MATH19 / MATH20 / MATH21 or equivalent).")*
    - [Winter 2023 course site](https://tselilschramm.org/stochproc/stats217-winter23.html) - instructor-hosted; no standing course site
    - Stanford Online - [Introduction to Stochastic Processes I](https://online.stanford.edu/courses/stats217-introduction-stochastic-processes-i)
    - Also in [math note](math-courses.md#stats217) (entry 103, under Probability and stochastic processes)

10. <a id="ee276"></a>**EE276**: Information Theory 🌐
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - Outside preparation: basic probability
     - [https://web.stanford.edu/class/ee276/](https://web.stanford.edu/class/ee276/)
     - Stanford Online - [Information Theory](https://online.stanford.edu/courses/ee276-information-theory)
     - Also in [math note](math-courses.md#ee276) (entry 115, under Probability and stochastic processes)

11. <a id="ee278"></a>**EE278**: Probability and Statistical Inference 🌐
     - **Step 6** - *requires [EE178](math-courses.md#ee178) (math note) (course site: "Prerequisites EE178 (Probability) or equivalent, some basic linear algebra, and knowledge of a language like MATLAB or Python ...")*
     - Outside preparation: basic linear algebra; MATLAB or Python
     - [https://web.stanford.edu/class/ee278/](https://web.stanford.edu/class/ee278/)
     - Stanford Online - [Probability and Statistical Inference](https://online.stanford.edu/courses/ee278-probability-and-statistical-inference)
     - Also in [math note](math-courses.md#ee278) (entry 114, under Probability and stochastic processes)

#### Route: statistics
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → STATS110 (not in these notes). Its first courses are step 4.*

12. <a id="stats191"></a>**STATS191**: Introduction to Applied Statistics
     - **Step 4** - *requires STATS60 (not in these notes) or STATS110 (not in these notes) or STATS141 (not in these notes) or [STATS118](#stats118) - step set by STATS110 (not in these notes) (catalogue: "Prerequisites: Introductory statistics course, such as STATS 60, STATS 110, STATS 141, or 5 on the AP Statistics exam, or STATS 118.")*
     - Outside preparation: introductory statistics (AP Statistics score of 5 also accepted)
     - Stanford Online - [Introduction to Applied Statistics](https://online.stanford.edu/courses/stats191-introduction-applied-statistics)

13. <a id="stats200"></a>**STATS200**: Introduction to Theoretical Statistics 🌐
     - **Step 7** - *requires [STATS118](#stats118) (catalogue: "Prerequisite: STATS 118 or equivalent.")*
     - [https://web.stanford.edu/class/stats200/](https://web.stanford.edu/class/stats200/) - site title: Introduction to Statistical Inference
     - Stanford Online - [Introduction to Theoretical Statistics](https://online.stanford.edu/courses/stats200-introduction-theoretical-statistics)
     - Also in [math note](math-courses.md#stats200) (entry 132, under Statistical theory)
     - Courses numbered STATS200 (every STATS200 course in Explore Courses, 2021-22 to 2026-27):
         - **STATS200**: Introduction to Theoretical Statistics - this entry - latest catalogue offering Winter 2027 (scheduled)
         - **STATS200Q**: Philosophical Foundations of Statistics - not in this note - latest catalogue offering Spring 2027 (scheduled)

14. <a id="stats202"></a>**STATS202**: Statistical Learning and Data Science (formerly Data Mining and Analysis) 📺🌐
     - **Unplaced** - *prerequisite chain unresolved: requires STATS60 (not in these notes) and [MATH51](#math51) and [CS105](cs-courses.md#cs105) (CS note) (course site: "Prerequisites # Introductory courses in statistics or probability (e.g., Stats 60), linear algebra (e.g., Math 51), and computer programming (e.g., CS 105).")*
     - [https://web.stanford.edu/class/stats202/intro.html](https://web.stanford.edu/class/stats202/intro.html) - syllabus and course site
     - ISLR - [https://www.statlearning.com/](https://www.statlearning.com/)
     - (Circa 2023), there is also ISLP
     - [https://www.statlearning.com/online-course](https://www.statlearning.com/online-course) (dead as of 2026-11-12; now [statlearning.com/online-courses](https://www.statlearning.com/online-courses)) - [https://www.edx.org/course/statistical-learning](https://www.edx.org/course/statistical-learning)
     - Other offerings on Stanford Online: [STATS202V (summer)](https://online.stanford.edu/courses/stats202v-statistical-learning-and-data-science), [STATS202F (flipped)](https://online.stanford.edu/courses/stats202f-statistical-learning-and-data-science-flipped)
     - Courses numbered STATS202 (every STATS202 course in Explore Courses, 2021-22 to 2026-27):
         - **STATS202**: Statistical Learning and Data Science - this entry - latest catalogue offering Spring 2027 (scheduled)
         - **STATS202F**: Statistical Learning and Data Science [Flipped] - not in this note - latest catalogue offering Winter 2025
         - **STATS202V**: Statistical Learning and Data Science [Virtual] - not in this note - latest catalogue offering Summer 2027 (scheduled)

15. <a id="stats203"></a>**STATS203**: Regression Models and Analysis of Variance
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - Summer offering: [STATS203V: Introduction to Regression Models and Analysis of Variance (Summer)](https://online.stanford.edu/courses/stats203v-introduction-regression-models-and-analysis-variance-summer)
     - Stanford Online - [Regression Models and Analysis of Variance](https://online.stanford.edu/courses/stats203-regression-models-and-analysis-variance)
     - Courses numbered STATS203 (every STATS203 course in Explore Courses, 2021-22 to 2026-27):
         - **STATS203**: Regression Models and Analysis of Variance - this entry - latest catalogue offering Spring 2027 (scheduled)
         - **STATS203V**: Regression Models and Analysis of Variance - not in this note - latest catalogue offering Summer 2023

16. <a id="stats270"></a>**STATS270**: Bayesian Statistics
     - **Step 7** - *requires [STATS116](math-courses.md#stats116) (math note) (catalogue: "Prerequisites: Stats 116 or equivalent probability course, plus basic programming knowledge; basic calculus, analysis and linear algebra strongly recommended; Stats 200 or equivalent statistical theory course desirable.")*
     - Outside preparation: basic programming
     - Recommended first: [STATS200](#stats200) (catalogue)
     - Stanford Online - [Bayesian Statistics](https://online.stanford.edu/courses/stats270-bayesian-statistics)
     - Also in [math note](math-courses.md#stats270) (entry 133, under Statistical theory)

17. <a id="stats305c"></a>**STATS305C**: Applied Statistics III
     - **Unplaced** - *prerequisite chain unresolved: requires STATS305A (not in these notes) and STATS305B (not in these notes) (catalogue: "Prerequisites: Stats 305A and Stats 305B or consent of the instructor.")*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=STATS305C) - Spring 2027; graphical models, MCMC and variational inference
     - Courses numbered STATS305 (every STATS305 course in Explore Courses, 2021-22 to 2026-27):
         - **STATS305A**: Applied Statistics I - not in this note - latest catalogue offering Autumn 2026
         - **STATS305B**: Applied Statistics II - not in this note - latest catalogue offering Winter 2027 (scheduled)
         - **STATS305C**: Applied Statistics III - this entry - latest catalogue offering Spring 2027 (scheduled)

18. <a id="stats315a"></a>**STATS315A**: Modern Applied Statistics: Learning 🌐
     - **Step 7** - *requires ([STATS200](#stats200) or [STATS300A](math-courses.md#stats300a) (math note)) and [CS229](#cs229) - step set by [STATS300A](math-courses.md#stats300a) (math note) (course site: "Prerequisites Linear algebra, multivariate calculus, statistics (e.g., STATS 200 or 300A), and machine learning (CS/STATS 229 or equivalent), or permission of the instructor. Familiarity with Python and PyTorch is recommended.")*
     - Outside preparation: linear algebra; multivariate calculus; Python and PyTorch (recommended)
     - [https://web.stanford.edu/class/stats315a/](https://web.stanford.edu/class/stats315a/) - the statistics behind modern ML: deep nets, calibration, conformal prediction, optimization
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=STATS315A) - Winter 2026, next Winter 2027; on the 2026-27 MS AI specialization and BS AI track program sheets
     - Courses numbered STATS315 (every STATS315 course in Explore Courses, 2021-22 to 2026-27):
         - **STATS315A**: Modern Applied Statistics: Learning - this entry - latest catalogue offering Winter 2027 (scheduled)
         - **[STATS315B](#stats315b)**: Modern Applied Statistics: Learning II - entry 19, under Foundations - latest catalogue offering Spring 2023

19. <a id="stats315b"></a>**STATS315B**: Modern Applied Statistics: Learning II
     - **Unplaced** - *no required prerequisite stated (catalogue: "Students entering the course are assumed to have foundational working knowledge in statistics, probability, and basic machine learning concepts, though the course has been designed to provide a broadly accessible treatment of the topics covered.")*
     - Outside preparation: working knowledge of statistics, probability and basic machine learning
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=STATS315B) - last offered Spring 2023

20. Statistical Learning with Python / with R 📺
     - **Unplaced** - *not a Stanford catalogue course, so there are no prerequisites to place it*
     - With Python - lecture [playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rPP6braWoRt5UCXYZ71GZIQ) (108 lessons)
     - With R - lecture [playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rOzrYsAxzQyHb8n_RWNuS1e) (104 lessons)
     - Courses numbered CS369 (every CS369 course in Explore Courses, 2021-22 to 2026-27):
         - **CS369**: Topics in Analysis of Algorithms - not in this note - catalogue entry found; offering not established
         - **CS369L**: Algorithmic Perspective on Machine Learning - not in this note - catalogue entry found; offering not established
         - **CS369M**: Metric Embeddings and Algorithmic Applications - not in this note - catalogue entry found; offering not established
         - **CS369O**: Optimization Algorithms - this entry - latest catalogue offering Autumn 2024
         - **CS369Z**: Dynamic Data Structures for Graphs - not in this note - latest catalogue offering Autumn 2021

#### Route: optimization
*Also see **AA222/CS361** Engineering Design Optimization, listed in the route "Kochenderfer sequence" in "Reinforcement learning, decision making and agents".*
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [MATH51](#math51) → [ENGR108](#engr108) → [EE263](#ee263) (route "calculus, linear algebra and matrix methods"). Its first courses are step 7.*

21. <a id="ee364a"></a>**EE364A**: Convex Optimization I, Stephen Boyd 📺🌐
     - **Step 7** - *requires [EE263](#ee263) (course site: "Good knowledge of linear algebra (as in EE263 ) and probability. ... basic familiarity with elementary Python programming is required.")*
     - Outside preparation: probability; basic Python
     - [https://web.stanford.edu/class/ee364a/](https://web.stanford.edu/class/ee364a/)
     - Lecture playlist: [2023](https://www.youtube.com/playlist?list=PLoROMvodv4rMJqxxviPa4AmDClvcbHi6h) (18 lessons)
     - Also in [math note](math-courses.md#ee364a) (entry 177, under Optimization and game theory)
     - Courses numbered EE364 (every EE364 course in Explore Courses, 2021-22 to 2026-27):
         - **EE364A**: Convex Optimization I - this entry - latest catalogue offering Winter 2027 (scheduled)
         - **[EE364B](#ee364b)**: Convex Optimization II - entry 22, under Foundations - latest catalogue offering Spring 2027 (scheduled)
         - **[EE364M](math-courses.md#ee364m)**: Mathematics of Convexity - in the [math note](math-courses.md#ee364m) - latest catalogue offering Winter 2024

22. <a id="ee364b"></a>**EE364B**: Convex Optimization II 📺🌐
     - **Step 8** - *requires [EE364A](#ee364a) (course site: "Prerequisites: EE364a - Convex Optimization I (catalogue: 'Continuation of 364A.')")*
     - [https://web.stanford.edu/class/ee364b/](https://web.stanford.edu/class/ee364b/)
     - [Stanford Engineering Everywhere](https://see.stanford.edu/Course/EE364B) - 2008 lecture videos (18 lectures)
     - Stanford Online - [Convex Optimization II](https://online.stanford.edu/courses/ee364b-convex-optimization-ii)
     - Also in [math note](math-courses.md#ee364b) (entry 178, under Optimization and game theory)

23. <a id="cs369o"></a>**CS369O**: Optimization Algorithms
     - **Unplaced** - *no required prerequisite stated (catalogue: "Prerequisite: linear algebra, multivariable calculus, probability, and proofs.")*
     - Outside preparation: linear algebra, multivariable calculus, probability, proofs
     - Stanford Online - [Optimization Algorithms](https://online.stanford.edu/courses/cs369o-optimization-algorithms)
     - Also in [math note](math-courses.md#cme334) (entry 181, under Optimization and game theory)

#### Route: logic and the theory of computation (CS)

24. <a id="cs99"></a>**CS99**: Functional Programming and Theorem Proving in Lean 4 🌐
     - **Step 1, starting point** *(catalogue: "The goal of the course is not to learn advanced mathematical concepts since the mathematical part stops at differential calculus. Students only need a reasonable aptitude in mathematics as a prerequisite.")*
     - Outside preparation: reasonable aptitude in mathematics
     - [https://web.stanford.edu/class/cs99/](https://web.stanford.edu/class/cs99/) - course site as listed in the Lean community's course directory
     - Listed by the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS99) - Spring 2025; see also Theorem Proving With LEAN

25. <a id="cs157"></a>**CS157**: Computational Logic 🌐
     - **Step 1, starting point** *(judged: no prerequisite is stated in any catalogue year 2021-22 to 2026-27, and the catalogue describes the course as a 'Rigorous introduction to Symbolic Logic from a computational perspective'; CS227's course page lists CS157 as its own preparation (PO decision 2026-11-12, msg 1421))*
     - [http://logic.stanford.edu/classes/cs157/current/](http://logic.stanford.edu/classes/cs157/current/)
     - Associated logic and automated reasoning courses, from the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html) (terms are the ones the centre lists). Each has its own entry: CS257, CS357S, CS362, CS99, PHIL150, PHIL151, PHIL152, PHIL359.
     - Stanford Online - [Computational Logic](https://online.stanford.edu/courses/cs157-computational-logic)
     - Also in [math note](math-courses.md#cs157) (entry 192, under Logic and foundations)
     - Also in [CS note](cs-courses.md#cs157) (entry 17, under Theory)

26. <a id="cs257"></a>**CS257**: Introduction to Automated Reasoning 🌐
     - **Step 4** - *requires [CS154](cs-courses.md#cs154) (CS note) or ([CS106B](cs-courses.md#cs106b) (CS note) and [CS103](math-courses.md#cs103) (math note)) - step set by [CS103](math-courses.md#cs103) (math note) (catalogue: "Prerequisites: CS154 Introduction to the Theory of Computation, or CS106b Programming Abstractions and CS103 Mathematical Foundations of Computing, or consent of instructor")*
     - [https://web.stanford.edu/class/cs257/](https://web.stanford.edu/class/cs257/)
     - Listed by the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS257) - Autumn 2022, Autumn 2023, Winter 2026; also on [Stanford Online](https://online.stanford.edu/courses/cs257-introduction-automated-reasoning) ($4,725)
     - Also in [CS note](cs-courses.md#cs257) (entry 18, under Theory)

27. <a id="cs357s"></a>**CS357S**: Formal Methods for Computer Systems 🌐
     - **Unplaced** - *prerequisite chain unresolved: requires EE180 (not in these notes) (catalogue: "Prerequisites: EE180 Digital Systems Architecture or comparable course, or consent of instructor. [Course site instead says: experience in computer architecture (EE 282, or EE 180 with instructor consent) or formal methods (CS 257).]")*
     - [https://web.stanford.edu/class/cs357s/](https://web.stanford.edu/class/cs357s/)
     - Listed by the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS357S) - Winter 2025, Winter 2026
     - Also in [CS note](cs-courses.md#cs357s) (entry 20, under Theory)
     - Courses numbered CS357 (every CS357 course in Explore Courses, 2021-22 to 2026-27):
         - **[CS357](cs-courses.md#cs357)**: Advanced Topics in Formal Methods - in the [CS note](cs-courses.md#cs357) - latest catalogue offering Spring 2027 (scheduled)
         - **CS357S**: Formal Methods for Computer Systems - this entry - latest catalogue offering Winter 2026

#### Route: mathematical logic (Philosophy department)

28. <a id="phil150"></a>**PHIL150**: Mathematical Logic
     - **Step 1, assumed starting point** - *no prerequisite course is stated for this undergraduate course, so none is assumed (nothing found in the catalogue or on a course site)*
     - Listed by the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=PHIL150) - Autumn 2025
     - Also in [math note](math-courses.md#phil150) (entry 183, under Logic and foundations)

29. <a id="phil151"></a>**PHIL151**: Metalogic
     - **Step 2** - *requires [PHIL150](#phil150) (catalogue: "Prerequisite: 150 or consent of instructor.")*
     - Listed by the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=PHIL151) - Winter 2023, Winter 2025, Winter 2026
     - Also in [math note](math-courses.md#phil151) (entry 184, under Logic and foundations)
     - Courses numbered PHIL151 (every PHIL151 course in Explore Courses, 2021-22 to 2026-27):
         - **PHIL151**: Metalogic - this entry - latest catalogue offering Winter 2027 (scheduled)
         - **[PHIL151D](math-courses.md#phil151d)**: Measurement Theory - in the [math note](math-courses.md#phil151d) - latest catalogue offering Spring 2024

30. <a id="phil152"></a>**PHIL152**: Computability and Logic
     - **Step 3** - *requires [PHIL151](#phil151) (catalogue: "Prerequisite: 151/251.")*
     - [https://web.stanford.edu/class/phil152/](https://web.stanford.edu/class/phil152/) - only an automatic Spring 2007 placeholder page (checked 2026-11-12)
     - Listed by the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=PHIL152) - Winter 2023, Spring 2025
     - Also in [math note](math-courses.md#phil152) (entry 185, under Logic and foundations)

31. <a id="phil359"></a>**PHIL359**: Logic Spring Seminar
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - Listed by the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=PHIL359) - Spring 2025

#### Route: algorithms and working with data
*Comes after (example prerequisite chain): [CS106A](cs-courses.md#cs106a) (CS note, route "programming sequence"). Its first courses are step 2.*

32. <a id="cs102"></a>**CS102**: Working with Data - Tools and Techniques (retired in 2020) 🌐
     - **Step 2** - *requires [CS106A](cs-courses.md#cs106a) (CS note) (course site: "Prerequisites: comfort with basic logic and mathematical concepts, along with high school AP computer science, CS106A, or other equivalent programming experience.")*
     - Outside preparation: basic logic and mathematical concepts; introductory programming (high school AP computer science also accepted)
     - [https://www.professorwidom.org/](https://www.professorwidom.org/)
     - [https://web.stanford.edu/class/cs102](https://web.stanford.edu/class/cs102)

33. <a id="cs168"></a>**CS168**: The Modern Algorithmic Toolbox 🌐
     - **Step 6** - *requires [CS107](cs-courses.md#cs107) (CS note) and [CS161](cs-courses.md#cs161) (CS note) - step set by [CS161](cs-courses.md#cs161) (CS note) (catalogue: "Prerequisites: CS107 and CS161, or permission from the instructor.")*
     - [https://web.stanford.edu/class/cs168](https://web.stanford.edu/class/cs168)
     - Stanford Online - [The Modern Algorithmic Toolbox](https://online.stanford.edu/courses/cs168-modern-algorithmic-toolbox)
     - Also in [CS note](cs-courses.md#cs168) (entry 24, under Theory)

### Core AI and machine learning

#### Route: first AI and machine learning courses
*Order set by hand (approved 2026-11-12): the topic's foundation first, then follow-ons and branches. Step numbers still show each course's own prerequisites.*

34. <a id="cs106ea"></a>**CS106EA**: Exploring Artificial Intelligence
     - **Step 1, assumed starting point** - *no prerequisite course is stated for this undergraduate course, so none is assumed (catalogue: "While students will get some hands-on time working with and modifying actual artificial intelligence systems, it is not a programming class. However, a quarter of college or high school programming experience is recommended, as we'll be assuming some basic understanding of programming.")*
     - Outside preparation: a quarter of college or high school programming (recommended)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS106EA) - introductory; Autumn 2026, Winter 2027
     - Courses numbered CS106 (every CS106 course in Explore Courses, 2021-22 to 2026-27):
         - **[CS106A](cs-courses.md#cs106a)**: Programming Methodology - in the [CS note](cs-courses.md#cs106a) - latest catalogue offering Spring 2027 (scheduled)
         - **[CS106B](cs-courses.md#cs106b)**: Programming Abstractions - in the [CS note](cs-courses.md#cs106b) - latest catalogue offering Spring 2027 (scheduled)
         - **[CS106E](cs-courses.md#cs106e)**: Exploring Computing - in the [CS note](cs-courses.md#cs106e) - latest catalogue offering Spring 2027 (scheduled)
         - **[CS106L](cs-courses.md#cs106l)**: Standard C++ Programming Laboratory - in the [CS note](cs-courses.md#cs106l) - latest catalogue offering Spring 2027 (scheduled)
         - **CS106M**: Enrichment Adventures in Programming Abstractions - not in this note - latest catalogue offering Autumn 2026
         - **CS106S**: Coding for Social Good - not in this note - latest catalogue offering Spring 2027 (scheduled)
         - **[CS106X](cs-courses.md#cs106x)**: Programming Abstractions (Accelerated) - in the [CS note](cs-courses.md#cs106x) - catalogue entry found; offering not established
         - **CS106AX**: Programming Methodologies in JavaScript and Python (Accelerated) - not in this note - latest catalogue offering Autumn 2026
         - **CS106EA**: Exploring Artificial Intelligence - this entry - latest catalogue offering Winter 2027 (scheduled)
         - **CS106BEX**: Programming Abstractions (Experimental) - not in this note - latest catalogue offering Winter 2027 (scheduled)

35. <a id="cs129"></a>**CS129**: Applied Machine Learning (formerly CS229A) 🌐
     - **Step 5** - *requires [CS106B](cs-courses.md#cs106b) (CS note) and [MATH51](#math51) - step set by [MATH51](#math51) (catalogue: "Prerequisites: Programming at the level of CS106B or 106X, and basic linear algebra such as Math 51. [Course site adds: probability theory at the level CS109 or STATS116.]")*
     - [https://cs129.stanford.edu](https://cs129.stanford.edu) - practical ML implementation (Ng)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS129) - next Spring 2027
     - Courses numbered CS129 (every CS129 course in Explore Courses, 2021-22 to 2026-27):
         - **CS129**: Applied Machine Learning - this entry - latest catalogue offering Spring 2027 (scheduled)
         - **CS129X**: Human Centered NLP - not in this note - catalogue entry found; offering not established

36. <a id="ee104"></a>**EE104**: Introduction to Machine Learning 📺🌐
     - **Step 6** - *requires ([ENGR108](#engr108) or [CME104](math-courses.md#cme104) (math note) or [MATH104](math-courses.md#math104) (math note) or [MATH113](math-courses.md#math113) (math note)) and [CS106A](cs-courses.md#cs106a) (CS note) - step set by [ENGR108](#engr108) or [CME104](math-courses.md#cme104) (math note) or [MATH104](math-courses.md#math104) (math note) or [MATH113](math-courses.md#math113) (math note) (course site: "Prerequisites: linear algebra at the level of ENGR 108, CME 104, MATH 104, or MATH 113; CS106a or similar introductory experience with programming. A probability course such as CME 106, EE 178, or CS 109 is required, but is a co-requisite; it may be taken at the same time as EE 104.")*
     - Outside preparation: a probability course (CME106, EE178 or CS109), may be taken at the same time
     - *Introduction to Applied Linear Algebra – Vectors, Matrices, and Least Squares*
     - [Stephen Boyd](https://web.archive.org/web/20211104235908/https://www.stanford.edu/~boyd/) and [Lieven Vandenberghe](https://web.archive.org/web/20211104235908/https://www.ee.ucla.edu/~vandenbe/)
     - [http://ee104.stanford.edu/](http://ee104.stanford.edu/)
     - [Spring2020](https://www.youtube.com/playlist?list=PLoROMvodv4rN_Uy7_wmS051_q1d6akXmK)

37. <a id="cs221"></a>**CS221**: Artificial Intelligence: Principles and Techniques 📺🌐
     - **Step 6** - *requires ([CS103](math-courses.md#cs103) (math note) or CS103B (not in these notes) or CS103X (not in these notes)) and ([CS106B](cs-courses.md#cs106b) (CS note) or [CS106X](cs-courses.md#cs106x) (CS note)) and [CS109](#cs109) and [CS161](cs-courses.md#cs161) (CS note) - step set by [CS161](cs-courses.md#cs161) (CS note) (catalogue: "Prerequisites: CS 103 or CS 103B/X, CS 106B or CS 106X, CS 109, and CS 161 (algorithms, probability, and object-oriented programming in Python).")*
     - Outside preparation: Python
     - [Autumn 2025](https://www.youtube.com/playlist?list=PLoROMvodv4rMeDqwS1yFl3j3sR_-MQNEN) lecture playlist (20 videos) - newest public recordings, on the Stanford Online channel
     - Part of [artificial-intelligence-professional-program](https://online.stanford.edu/programs/artificial-intelligence-professional-program)
     - [https://web.stanford.edu/class/cs221](https://web.stanford.edu/class/cs221)
     - All offerings (Autumn 2019 - Autumn 2026): [https://stanford-cs221.github.io/](https://stanford-cs221.github.io/) - homework pages and zips are free ([Autumn 2026](https://stanford-cs221.github.io/autumn2026)); lecture slides/code at [github.com/stanford-cs221/lectures](https://github.com/stanford-cs221/lectures). Recent recordings are Canvas-only.
     - [Autumn 2021](https://www.youtube.com/playlist?list=PLoROMvodv4rOca_Ovz1DvdtWuz8BfSWL2), [Autumn 2019](https://www.youtube.com/watch?v=J8Eh7RqggsU&list=PLoROMvodv4rO1NB9TD4iUZ3qghGEGtqNX)
     - Professional version: [XCS221: Artificial Intelligence: Principles and Techniques](https://online.stanford.edu/courses/xcs221-artificial-intelligence-principles-and-techniques), [CS221](https://online.stanford.edu/courses/cs221-artificial-intelligence-principles-and-techniques)
         - [Recordings of CS221 (Autumn 2021) on YouTube](https://www.youtube.com/watch?v=ZiwogMtbjr4&list=PLoROMvodv4rOca_Ovz1DvdtWuz8BfSWL2) (updated)
         - [Slides, Code & Readings](https://stanford-cs221.github.io/spring2024/modules/) (updated)
         - [Assignments (under homeworks)](https://stanford-cs221.github.io/spring2024/#coursework) (updated)
     - Center for AI Safety listing: (Spring, Sanmi Koyejo)
     - Individual lectures on the Stanford Online channel, not in any playlist: [Externalities and Dual-Use Technologies (2023)](https://www.youtube.com/watch?v=2xQLCXqOtdU), [The AI Alignment Problem: Reward Hacking & Negative Side Effects (2023)](https://www.youtube.com/watch?v=5WHObJWE1FE), [Encoding Human Values (2023)](https://www.youtube.com/watch?v=aWAqgzXENr0), [Algorithms and Distribution (2023)](https://www.youtube.com/watch?v=olhFrDHP7iU)
     - Courses numbered CS221 (every CS221 course in Explore Courses, 2021-22 to 2026-27):
         - **CS221**: Artificial Intelligence: Principles and Techniques - this entry - latest catalogue offering Spring 2027 (scheduled)
         - **[CS221M](#cs221m)**: Mechanistic Interpretability - entry 149, under Interpretability - latest catalogue offering Spring 2027 (scheduled)

38. <a id="cs229"></a>**CS229**: Machine Learning 📺🌐
     - **Step 5** - *requires ([CS106A](cs-courses.md#cs106a) (CS note) or [CS106B](cs-courses.md#cs106b) (CS note) or [CS106X](cs-courses.md#cs106x) (CS note)) and ([CS109](#cs109) or [MATH151](math-courses.md#math151) (math note) or [STATS116](math-courses.md#stats116) (math note)) and ([MATH51](#math51) or CS205 (not in these notes)) - step set by [CS109](#cs109) and [MATH51](#math51) (catalogue: "Prerequisites: ... a reasonably non-trivial computer program in Python/NumPy to the equivalency of CS106A, CS106B, or CS106X, familiarity with probability theory to the equivalency of CS 109, MATH151, or STATS 116, and familiarity with multivariable calculus and linear algebra to the equivalency of MATH51 or CS205.")*
     - Outside preparation: Python/NumPy programming
     - [Spring 2026](https://www.youtube.com/playlist?list=PLaqpC4kq8Gpw) lecture playlist (17 videos) - newest public recordings, on the Stanford Online channel
     - Part of [artificial-intelligence-professional-program](https://online.stanford.edu/programs/artificial-intelligence-professional-program)
     - [http://cs229.stanford.edu/](http://cs229.stanford.edu/)
     - [Summer’19](https://www.youtube.com/playlist?list=PL4YhK0pT0ZhVf4nIsEjcRT5K47K7WH76P), [Autumn 2018](https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU&disable_polymer=true),
     - [https://see.stanford.edu/Course/CS229](https://see.stanford.edu/Course/CS229) - [2008](https://www.youtube.com/playlist?list=PLA89DCFA6ADACE599)
     - Theory follow-on: STATS214/CS229M: Machine Learning Theory (own entry)
     - Professional version: [XCS229: Machine Learning](https://online.stanford.edu/courses/xcs229-machine-learning)
         - [Recordings of CS229 (Autumn 2018) on YouTube](https://www.youtube.com/watch?v=jGwO_UgTS7I&list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU)
         - [Recordings of CS229 (Summer 2019) on YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rNH7qL6-efu_q2_bPuy0adh)
         - [Recordings of CS229 (Spring 2022) on YouTube](https://www.youtube.com/watch?v=Bl4Feh_Mjvo&list=PLoROMvodv4rNyWOpJg_Yh4NSqI4Z4vOYy)
         - [2022 Slides, Class Notes, Code and Readings](https://docs.google.com/spreadsheets/d/1OEsqqhihH-n2OPHsT8jSA8BkLdqUMWY-GiWHgkBs3Z8/edit#gid=0)
         - [2019 Slides, Class Notes, Code and Readings](https://cs229.stanford.edu/syllabus-spring2019.html)
         - [**Examples of Project**](https://docs.google.com/document/d/11WOBZKXOIwo0JbQCQaqzZCFBB8ho2Hn-BhA2wwnh1N4/edit)
         - [Sample Assignment PS0 & Solution](https://github.com/scpd-proed/XCS229-P0)
     - Individual lectures on the Stanford Online channel, not in any playlist: [Building Large Language Models (LLMs)](https://www.youtube.com/watch?v=9vM4p9NN0Ts), [Building Agents That Do the Work of Human Software Engineers](https://www.youtube.com/watch?v=z7RBPQL0rZ4)
     - Courses numbered CS229 (every CS229 course in Explore Courses, 2021-22 to 2026-27):
         - **CS229**: Machine Learning - this entry - latest catalogue offering Spring 2027 (scheduled)
         - **[CS229B](#cs229b)**: Machine Learning for Sequence Modeling - entry 41, under Core AI and machine learning - latest catalogue offering Autumn 2023
         - **[CS229M](#stats214)**: Machine Learning Theory - entry 42, under Core AI and machine learning - latest catalogue offering Autumn 2024
         - **[CS229S](#cs229s)**: Systems for Machine Learning - entry 124, under ML systems - latest catalogue offering Autumn 2024

39. <a id="cs230"></a>**CS230**: Deep Learning 📺🌐
     - **Step 5** - *requires ([CS109](#cs109) or [STATS116](math-courses.md#stats116) (math note)) and [MATH51](#math51) - step set by [CS109](#cs109) and [MATH51](#math51) (course site: "Familiarity with the probability theory (CS 109 or STATS 116). Familiarity with basic statistics and data science. Familiarity with linear algebra (MATH 51). [Catalogue: Familiarity with programming in Python and Linear Algebra (matrix / vector multiplications). CS 229 may be taken concurrently.]")*
     - Outside preparation: Python programming; basic statistics and data science; CS229 may be taken at the same time
     - [Autumn 2025](https://www.youtube.com/playlist?list=PLoROMvodv4rNRRGdS0rBbXOUGA0wjdh1X) lecture playlist (9 videos) - newest public recordings
     - [https://cs230.stanford.edu/](https://cs230.stanford.edu/)
     - [https://cs230.stanford.edu/lecture/](https://cs230.stanford.edu/lecture/) - [Autumn 2018](https://www.youtube.com/playlist?list=PLoROMvodv4rOABXSygHTsbvUz4G_YQhOb&disable_polymer=true)
     - [deeplearning.ai](https://www.deeplearning.ai/) [Deep Learning Specialization](https://www.deeplearning.ai/deep-learning-specialization/) (dead as of 2026-11-12; now [deeplearning.ai/courses/deep-learning-specialization](https://www.deeplearning.ai/courses/deep-learning-specialization/)) on Coursera
     - Stanford Online - [Deep Learning](https://online.stanford.edu/courses/cs230-deep-learning)

#### Route: probabilistic models

40. <a id="cs228"></a>**CS228**: Probabilistic Graphical Models: Principles and Techniques 📺🌐
     - **Unplaced** - *no required prerequisite stated (catalogue: "Prerequisites: basic probability theory and algorithm design and analysis.")*
     - Outside preparation: basic probability theory; algorithm design and analysis (course site adds statistics and programming)
     - *Probabilistic Graphical Models: Principles and Techniques* by Daphne Koller and Nir Friedman. MIT Press.
     - [https://ermongroup.github.io/cs228-notes/](https://ermongroup.github.io/cs228-notes/)
     - [https://www.coursera.org/learn/probabilistic-graphical-models](https://www.coursera.org/learn/probabilistic-graphical-models)
     - Stanford Online - [Probabilistic Graphical Models: Principles and Techniques](https://online.stanford.edu/courses/cs228-probabilistic-graphical-models-principles-and-techniques)

41. <a id="cs229b"></a>**CS229B/STATS232**: Machine Learning for Sequence Modeling
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS229B) - deep and probabilistic models for sequences and time series; last offered Autumn 2025 (as STATS232); on the 2026-27 MS AI specialization program sheet

#### Route: learning theory
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS229](#cs229) (route "first AI and machine learning courses"). Its first courses are step 6.*

42. <a id="stats214"></a>**STATS214/CS229M**: Machine Learning Theory 📺🌐
     - **Step 6** - *requires [MATH51](#math51) and [STATS117](math-courses.md#stats117) (math note) and ([CS229](#cs229) or [STATS315A](#stats315a)) - step set by [CS229](#cs229) (catalogue: "Prerequisites: MATH 51 and STATS 117 and either CS 229 or STATS 315A.")*
     - [https://web.stanford.edu/class/stats214/](https://web.stanford.edu/class/stats214/)
     - [Fall 2021](https://www.youtube.com/playlist?list=PLoROMvodv4rP8nAmISxFINlGKSK4rbLKh)
     - Evolved from [Statistical Learning Theory (CS229T/STATS231)](https://www.stanford.edu/class/cs229t) [[lecture notes](https://github.com/percyliang/cs229t/blob/master/lectures/notes.pdf)] - [https://web.stanford.edu/class/cs229t/](https://web.stanford.edu/class/cs229t/)
     - Stanford Online - [Machine Learning Theory](https://online.stanford.edu/courses/stats214-machine-learning-theory)

43. <a id="appphys229"></a>**APPPHYS229**: Statistical Mechanics of Learning and Computation
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - On the 2026-27 MS AI specialization program sheet (breadth Area A)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=APPPHYS229) - replica and cavity methods applied to modern ML theory (Ganguli); Spring 2026, next Spring 2027

#### Route: causal machine learning

44. <a id="cs288"></a>**CS288/MS&E228**: Applied Causal Inference with Machine Learning and AI
     - **Unplaced** - *prerequisite chain unresolved: recommended first: MS&E226 (not in these notes) (catalogue)*
     - Outside preparation: mathematical maturity in probability, statistics, optimization, linear algebra, calculus
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=MS%26E228) - Winter 2026, next Winter 2027

45. <a id="cs328"></a>**CS328/MS&E328**: Foundations of Causal Machine Learning
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS328) - semiparametric efficiency, double/debiased ML, learning theory (Syrgkanis); Winter 2026, next Winter 2027; on the 2026-27 MS AI specialization program sheet

#### Route: deep learning practice
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) (route "probability"). Its first courses are step 5.*

46. <a id="cs312"></a>**CS312**: Deep Learning Alchemy 📺🌐
     - **Step 5** - *requires ([MATH51](#math51) or [CME100](math-courses.md#cme100) (math note)) and [CS109](#cs109) (course site: "Math: Students should be familiar with college calculus and linear algebra (e.g. MATH 51, CME 100) and basic probability/statistics (e.g. CS 109 or equivalent). ... it will be helpful to have familiarity with deep learning prior to enrolling (via courses such as CS 221, CS 229, CS 230, CS 124, CS 224N).")*
     - Outside preparation: Python
     - Recommended first: [CS221](#cs221) or [CS229](#cs229) or [CS230](#cs230) or [CS124](#cs124) or [CS224N](#cs224n) (course site)
     - [https://cs312.stanford.edu/](https://cs312.stanford.edu/) - redirects to deep-learning-alchemy.github.io
     - Lecture playlist: [Autumn 2026](https://www.youtube.com/playlist?list=PLXRTcAYPI4AU) (8 videos so far)
     - Stanford Online - [Deep Learning Alchemy](https://online.stanford.edu/courses/cs312-deep-learning-alchemy)

#### Route: advanced topics
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS229](#cs229) (route "first AI and machine learning courses"). Its first courses are step 6.*

47. <a id="cs329"></a>**CS329**: Topics in Artificial Intelligence
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?view=catalog&filter-coursestatus-Active=on&page=0&catalog=&academicYear=&q=CS%20329&collapse=)
     - Courses numbered CS329 (every CS329 course in Explore Courses, 2021-22 to 2026-27):
         - **CS329**: Topics in Artificial Intelligence - this entry - catalogue entry found; offering not established
         - **[CS329A](#cs329a)**: Self Improving AI Agents - entry 96, under Reinforcement learning, decision making and agents - latest catalogue offering Spring 2027 (scheduled)
         - **[CS329D](#cs329d)**: Machine Learning Under Distributional Shifts - entry 48, under Core AI and machine learning - latest catalogue offering Spring 2023
         - **[CS329E](#cs329e)**: Machine Learning on Embedded Systems - entry 128, under ML systems - latest catalogue offering Spring 2025
         - **[CS329H](#cs329h)**: Machine Learning from Human Preferences - entry 49, under Core AI and machine learning - latest catalogue offering Autumn 2026
         - **[CS329M](#cs329m)**: Machine Programming - entry 125, under ML systems - latest catalogue offering Autumn 2026
         - **[CS329P](#cs329p)**: Practical Machine Learning - entry 50, under Core AI and machine learning - latest catalogue offering Autumn 2021
         - **[CS329R](#cs329r)**: Race and Natural Language Processing - entry 63, under Natural language processing, speech and language models - latest catalogue offering Autumn 2025
         - **[CS329S](#cs329s)**: Machine Learning Systems Design - entry 126, under ML systems - latest catalogue offering Winter 2022
         - **[CS329T](#cs329t)**: Trustworthy Machine Learning: Building and evaluating agentic systems - entry 141, under AI safety, ethics and governance - latest catalogue offering Autumn 2025
         - **[CS329X](#cs329x)**: Human Centered NLP - entry 64, under Natural language processing, speech and language models - latest catalogue offering Autumn 2026
         - **[CS329Z](#cs329z)**: Engineering AI Agents - entry 95, under Reinforcement learning, decision making and agents - latest catalogue offering Autumn 2026

48. <a id="cs329d"></a>**CS329D**: Machine Learning Under Distributional Shifts
     - **Step 6** - *requires [CS229](#cs229) (catalogue: "Prerequisites: CS229 or equivalent. Recommended: CS229T (or basic knowledge of learning theory).")*
     - Recommended first: [STATS214](#stats214) (catalogue (names CS229T, the former number of STATS214; the note's STATS214 entry links the cs229t site))
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS329D) - last offered Spring 2023

49. <a id="cs329h"></a>**CS329H**: Machine Learning from Human Preferences 📺🌐
     - **Step 6** - *requires ([CS221](#cs221) or [CS229](#cs229) or [CS230](#cs230) or [CS224N](#cs224n)) and [CS109](#cs109) and ([MATH51](#math51) or [CME100](math-courses.md#cme100) (math note)) - step set by [CS229](#cs229) or [CS230](#cs230) (course site: "Prerequisites Machine learning — e.g. CS 221, CS 229, CS 230, CS 224N. CS 221 and CS 229 recommended. Probability & statistics — e.g. CS 109 or equivalent. Linear algebra & calculus — e.g. MATH 51, CME 100. Proficiency in Python.")*
     - Outside preparation: Python
     - Recommended first: [CS221](#cs221) and [CS229](#cs229) (course site)
     - [https://web.stanford.edu/class/cs329h/](https://web.stanford.edu/class/cs329h/)
     - CS329H [Autumn 2024](https://www.youtube.com/playlist?list=PLoROMvodv4rNm525zyAObP4al43WAifZz) lecture playlist (8 videos)
     - Stanford Online - [Machine Learning from Human Preferences](https://online.stanford.edu/courses/cs329h-machine-learning-human-preferences)

50. <a id="cs329p"></a>**CS329P**: Practical Machine Learning 🌐
     - **Step 6** - *requires [CS229](#cs229) (catalogue: "Prerequisites: Python programing and machine learning (CS 229), basic statistics.")*
     - Outside preparation: Python programming; basic statistics
     - 2021 Autumn: [https://c.d2l.ai/stanford-cs329p](https://c.d2l.ai/stanford-cs329p)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?view=catalog&filter-coursestatus-Active=on&page=0&catalog=&academicYear=&q=cs329p&collapse=)

51. <a id="cs330"></a>**CS330**: Deep Multi-Task and Meta Learning 📺🌐
     - **Step 6** - *requires [CS229](#cs229) (catalogue: "Prerequisites: CS 229 or equivalent. Familiarity with deep learning, reinforcement learning, and machine learning is assumed.")*
     - Outside preparation: familiarity with deep learning and reinforcement learning
     - Formerly part of [artificial-intelligence-professional-program](https://online.stanford.edu/programs/artificial-intelligence-professional-program)
     - [Autumn 2021](https://www.youtube.com/playlist?list=PLoROMvodv4rMIJ-TvblAIkw28Wxi27B36), [Autumn 2020](https://www.youtube.com/playlist?list=PLoROMvodv4rOxuwpC_raecBCd5Jf54lEa)
     - 2019 [playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rMC6zfYmnD7UG3LVvwaITY5)
     - Former professional version (no longer in the Stanford Online catalogue as of 2026-11-09): [XCS330: Deep Multi-Task and Meta Learning](https://online.stanford.edu/courses/xcs330-deep-multi-task-and-meta-learning)
         - [Recordings of CS330 on YouTube](https://www.youtube.com/watch?v=bkVCAk9Nsss&list=PLoROMvodv4rNjRoawgt72BBNwL2V7doGI)
         - [Slides Notebooks, Assignments and Readings 2022](https://cs330.stanford.edu/)
     - Stanford Online - [Deep Multi-Task and Meta Learning](https://online.stanford.edu/courses/cs330-deep-multi-task-and-meta-learning) - no longer in the Stanford Online catalogue as of 2026-11-09

52. <a id="cs331x"></a>**CS331X/MS&E331**: AI for Algorithmic Reasoning and Optimization
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS331X) - graph neural networks, diffusion models and LLMs applied to algorithm design and optimization; last offered Autumn 2025
     - Courses numbered CS331 (every CS331 course in Explore Courses, 2021-22 to 2026-27):
         - **CS331**: Machine Learning for Algorithm Design - not in this note - latest catalogue offering Spring 2023
         - **CS331B**: Interactive Simulation for Robot Learning - not in this note - catalogue entry found; offering not established
         - **CS331X**: AI for Algorithmic Reasoning and Optimization - this entry - latest catalogue offering Autumn 2025

53. <a id="cs372"></a>**CS372**: Artificial General Intelligence for Reasoning, Planning, and Decision Making 🌐
     - **Unplaced** - *no required prerequisite stated (catalogue: "Prerequisites: Machine Learning, Deep Learning")*
     - Outside preparation: machine learning and deep learning courses; substantial experience with LLMs (course site)
     - [https://cs372.stanford.edu/](https://cs372.stanford.edu/)
     - Stanford Online - [Artificial General Intelligence for Reasoning, Planning, and Decision Making](https://online.stanford.edu/courses/cs372-artificial-general-intelligence-reasoning-planning-and-decision-making)

### Natural language processing, speech and language models

#### Route: first NLP courses
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) (route "probability"). Its first courses are step 5.*

54. <a id="cs124"></a>**CS124**: From Languages to Information 📺🌐
     - **Step 5** - *requires [CS106A](cs-courses.md#cs106a) (CS note) and [CS106B](cs-courses.md#cs106b) (CS note) and [CS109](#cs109) - step set by [CS109](#cs109) (catalogue: "Prerequisites: CS106B, Python (at the level of CS106A), CS109 (or equivalent background in probability), and programming maturity and knowledge of UNIX equivalent to CS107 (or taking CS107 or CS1U concurrently).")*
     - Outside preparation: Python; programming maturity and UNIX at the level of CS107 (CS107 may be taken at the same time)
     - [https://web.stanford.edu/class/cs124/](https://web.stanford.edu/class/cs124/)
     - Full course [YT Playlist](https://www.youtube.com/playlist?list=PLaZQkZp6WhWyvdiP49JG-rjyTPck_hvEu)

55. <a id="cs224n"></a>**CS224N**: Natural Language Processing with Deep Learning 📺🌐
     - **Step 6** - *requires [CS124](#cs124) or [CS221](#cs221) or [CS229](#cs229) - step set by [CS124](#cs124) or [CS229](#cs229) (catalogue: "Prerequisites: calculus and linear algebra; CS124, CS221, or CS229.")*
     - Outside preparation: calculus and linear algebra
     - Part of [artificial-intelligence-professional-program](https://online.stanford.edu/programs/artificial-intelligence-professional-program)
     - [https://web.stanford.edu/class/cs224n/](https://web.stanford.edu/class/cs224n/) - Winter 2026 slides and assignment zips are free to download
     - [Spring 2024](https://www.youtube.com/playlist?list=PLoROMvodv4rOaMFbaqxPDoLWjDaRAdP9D) - most recent public playlist
     - [Winter 2021](https://www.youtube.com/playlist?list=PLoROMvodv4rOSH4v6133s9LFPRHjEmbmJ), [Winter 2019](https://www.youtube.com/playlist?list=PLoROMvodv4rOhcuXMZkNm7j3fVwBBY42z), [Winter 2017](https://www.youtube.com/playlist?list=PL3FW7Lu3i5Jsnh1rnUwq_TcylNr7EkRe6)
     - [Lecture Collection | Natural Language Processing with Deep Learning (Winter 2017)](https://www.youtube.com/watch?v=OQQ-W_63UgQ&list=PL3FW7Lu3i5Jsnh1rnUwq_TcylNr7EkRe6)
     - Professional version: [XCS224N: Natural Language Processing with Deep Learning](https://online.stanford.edu/courses/xcs224n-natural-language-processing-deep-learning)
         - [Recordings of CS224N (Winter 2019) on YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rOhcuXMZkNm7j3fVwBBY42z)
         - [**Recordings of CS224N (Winter 2021) on YouTube**](https://www.youtube.com/playlist?list=PLoROMvodv4rOSH4v6133s9LFPRHjEmbmJ)
         - [**Recordings of CS224N (Spring 2023) on YouTube**](https://www.youtube.com/watch?v=rmVRLeJRkl4&list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVRd4)
         - [Slides, Readings, Code, and Assignments](https://web.stanford.edu/class/cs224n/index.html#schedule)
         - [Examples of Projects](https://web.stanford.edu/class/cs224n/project.html)
     - Individual lectures on the Stanford Online channel, not in any playlist: [Scaling Language Models (Spring 2022 guest lecture)](https://www.youtube.com/watch?v=UFem7xa3Q2Q), [Building Knowledge Representation (Spring 2022 guest lecture)](https://www.youtube.com/watch?v=4ynrGLIuPv4), [Socially Intelligent NLP Systems (Spring 2022)](https://www.youtube.com/watch?v=iXjtJmUQBZk), [Low Resource Machine Translation (Winter 2020)](https://www.youtube.com/watch?v=mp95Z5yM92c), [BERT and Other Pre-trained Language Models (Winter 2020)](https://www.youtube.com/watch?v=knTc-NQSjKA)

56. <a id="stats292"></a>**STATS292**: Statistical Models of Text and Language
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=STATS292) - explicit probabilistic and statistical laws of language rather than black-box NLP (Donoho); Spring 2026, next Spring 2027

57. <a id="cme295"></a>**CME295**: Transformers and Large Language Models 📺🌐
     - **Unplaced** - *no required prerequisite stated (catalogue: "Ideal for those with a background in calculus, linear algebra, and basic machine learning concepts.")*
     - Outside preparation: calculus, linear algebra, basic machine learning
     - [https://cme295.stanford.edu/](https://cme295.stanford.edu/)
     - Lecture playlist: [Autumn 2025](https://www.youtube.com/playlist?list=PLoROMvodv4rOCXd21gf0CF4xr35yINeOy) (9 videos), [Autumn 2026](https://www.youtube.com/playlist?list=PLakGfbKCei80) (8 videos so far)

#### Route: language and speech foundations
*Order set by hand (2026-11-12 conceptual review): the topic's foundation first, then follow-ons and branches. Step numbers still show each course's own prerequisites.*
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS124](#cs124) (route "first NLP courses"). Its first courses are step 6.*

58. <a id="cs224u"></a>**CS224U**: Natural Language Understanding 📺🌐
     - **Step 7** - *requires [CS224N](#cs224n) or [CS224S](#cs224s) (catalogue: "Prerequisites: CS 224N or CS 224S (This is a smaller number of courses than previously.)")*
     - Formerly part of [artificial-intelligence-professional-program](https://online.stanford.edu/programs/artificial-intelligence-professional-program)
     - requires 224N as a pre-requisite
     - [Spring 2021](https://www.youtube.com/playlist?list=PLoROMvodv4rPt5D0zs3YhbWSZA8Q_DyiJ), [Spring 2019](https://www.youtube.com/watch?v=tZ_Jrc_nRJY&list=PLoROMvodv4rObpMCir6rNNUlFAn56Js20)
     - Former professional version (no longer in the Stanford Online catalogue as of 2026-11-09, nor is graduate CS224U): [XCS224U: Natural Language Understanding](https://online.stanford.edu/courses/xcs224u-natural-language-understanding) - CS224U has CS224N as an official prerequisite.
         - [Recordings of CS224U (Spring 2019) on YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rObpMCir6rNNUlFAn56Js20)
         - [**Recordings of CS224U (Spring 2021) on YouTube**](https://www.youtube.com/playlist?list=PLoROMvodv4rPt5D0zs3YhbWSZA8Q_DyiJ)
         - [**Recordings of XCS224U (Spring 2023) on YouTube**](https://www.youtube.com/watch?v=K_Dh0Sxujuc&list=PLoROMvodv4rOwvldxftJTmoR3kRcWkJBp)
         - [Slides, Notebooks, Assignments, and Readings](https://web.stanford.edu/class/cs224u/)
         - [**Project Guide**](https://web.stanford.edu/class/cs224u/projects.html)

59. <a id="cs224s"></a>**CS224S**: Spoken Language Processing 🌐
     - **Step 6** - *requires [CS124](#cs124) or [CS221](#cs221) or [CS224N](#cs224n) or [CS229](#cs229) - step set by [CS124](#cs124) or [CS229](#cs229) (catalogue: "Prerequisites: CS124, CS221, CS224N, or CS229.")*
     - [https://web.stanford.edu/class/cs224s/](https://web.stanford.edu/class/cs224s/)
     - Stanford Online - [Spoken Language Processing](https://online.stanford.edu/courses/cs224s-spoken-language-processing)

#### Route: building language applications
*Order set by hand (2026-11-12 conceptual review): the topic's foundation first, then follow-ons and branches. Step numbers still show each course's own prerequisites.*
*Comes after (example prerequisite chains): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS229](#cs229) (route "first AI and machine learning courses"); [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS124](#cs124) (route "first NLP courses"). Its first courses are step 6.*

60. <a id="cs224g"></a>**CS224G**: Apps With LLMs Inside 🌐
     - **Step 6** - *requires [CS106B](cs-courses.md#cs106b) (CS note) and ([CS221](#cs221) or [CS229](#cs229)) - step set by [CS229](#cs229) (course site: "Required Python Proficiency CS 106B or equivalent programming experience Required ML Fundamentals CS 221, CS 229, or equivalent understanding Required ML Framework Experience PyTorch, TensorFlow, or JAX Recommended API & LLM Experience Familiarity with OpenAI, Anthropic, or similar APIs")*
     - Outside preparation: PyTorch, TensorFlow or JAX; LLM API experience (recommended)
     - [https://cs224g.stanford.edu](https://cs224g.stanford.edu) - site title: Building and Scaling LLM Applications; project course on building LLM-powered applications
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS224G) - Winter 2026, next Winter 2027

61. <a id="cs224v"></a>**CS224V**: Agentic AI (formerly Conversational Virtual Assistants with Deep Learning) 🌐
     - **Step 6** - *requires LINGUIST180 (not in these notes) or [CS124](#cs124) or [CS224N](#cs224n) or [CS224S](#cs224s) or [CS224U](#cs224u) - step set by LINGUIST180 (not in these notes) or [CS124](#cs124) (catalogue: "Prerequisites: one of LINGUIST 180/280, CS 124, CS 224N, CS 224S, or CS 224U.")*
     - [https://web.stanford.edu/class/cs224v/](https://web.stanford.edu/class/cs224v/)
     - https://online.stanford.edu/courses/cs224v-conversational-virtual-assistants-deep-learning

#### Route: social and human-centred NLP
*Order set by hand (2026-11-12 conceptual review): the topic's foundation first, then follow-ons and branches. Step numbers still show each course's own prerequisites.*
*Comes after (example prerequisite chain): [CS106A](cs-courses.md#cs106a) → [CS106B](cs-courses.md#cs106b) (CS note, route "programming sequence"). Its first courses are step 3.*

62. <a id="cs224c"></a>**CS224C**: NLP for Computational Social Science 🌐
     - **Step 3** - *requires [CS106B](cs-courses.md#cs106b) (CS note) (course site: "Prerequisites Completion of CS106B is strictly required. PhD students from other departments are welcome.")*
     - https://web.stanford.edu/class/cs224c/ 
     - Courses numbered CS224 (every CS224 course in Explore Courses, 2021-22 to 2026-27):
         - **CS224C**: NLP for Computational Social Science - this entry - latest catalogue offering Spring 2024
         - **[CS224G](#cs224g)**: Apps With LLMs Inside - entry 60, under Natural language processing, speech and language models - latest catalogue offering Winter 2027 (scheduled)
         - **[CS224N](#cs224n)**: Natural Language Processing with Deep Learning - entry 55, under Natural language processing, speech and language models - latest catalogue offering Winter 2027 (scheduled)
         - **[CS224R](#cs224r)**: Deep Reinforcement Learning - entry 87, under Reinforcement learning, decision making and agents - latest catalogue offering Spring 2026
         - **[CS224S](#cs224s)**: Spoken Language Processing - entry 59, under Natural language processing, speech and language models - latest catalogue offering Spring 2025
         - **[CS224U](#cs224u)**: Natural Language Understanding - entry 58, under Natural language processing, speech and language models - latest catalogue offering Spring 2023
         - **[CS224V](#cs224v)**: Agentic AI - entry 61, under Natural language processing, speech and language models - latest catalogue offering Autumn 2026
         - **[CS224W](#cs224w)**: Machine Learning with Graphs - entry 120, under Graphs, data mining and knowledge - latest catalogue offering Autumn 2026

63. <a id="cs329r"></a>**CS329R**: Race and Natural Language Processing 🌐
     - **Unplaced** - *no required prerequisite stated (catalogue: "Graduate standing and instructor permission required.")*
     - Outside preparation: graduate standing and instructor permission
     - [https://cs329r.stanford.edu](https://cs329r.stanford.edu) - cross-listed as CSRE329R, LINGUIST281A, PSYCH257A; last offered Autumn 2025

64. <a id="cs329x"></a>**CS329X**: Human-Centered LLMs 🌐
     - **Step 6** - *requires [CS224N](#cs224n) or [CS229](#cs229) - step set by [CS229](#cs229) (course site: "Prerequisites CS224N or CS229 (strongly preferred), or equivalent background in natural language processing or machine learning.")*
     - [https://web.stanford.edu/class/cs329x/](https://web.stanford.edu/class/cs329x/)

#### Route: large language models
*Order set by hand (2026-11-12 conceptual review): fundamentals (CS324), then building models (CS336), then efficiency (MS&E319). Step numbers still show each course's own prerequisites.*
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS124](#cs124) (route "first NLP courses"). Its first courses are step 6.*

65. <a id="cs324"></a>**CS324**: Advances in Foundation Models 🌐
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - [https://cs324.stanford.edu/](https://cs324.stanford.edu/)
     - Courses numbered CS324 (every CS324 course in Explore Courses, 2021-22 to 2026-27):
         - **CS324**: Advances in Foundation Models - this entry - latest catalogue offering Winter 2023
         - **[CS324H](#cs324h)**: History of Natural Language Processing - entry 69, under Natural language processing, speech and language models - latest catalogue offering Winter 2024

66. <a id="cs336"></a>**CS336**: Language Modeling from Scratch 📺🌐
     - **Step 6** - *requires ([MATH51](#math51) or [CME100](math-courses.md#cme100) (math note)) and [CS109](#cs109) and ([CS221](#cs221) or [CS229](#cs229) or [CS230](#cs230) or [CS124](#cs124) or [CS224N](#cs224n)) - step set by [CS229](#cs229) or [CS230](#cs230) or [CS124](#cs124) (course site: "Prerequisites Proficiency in Python ... College Calculus, Linear Algebra (e.g. MATH 51, CME 100) ... Basic Probability and Statistics (e.g. CS 109 or equivalent) ... Machine Learning (e.g. CS221, CS229, CS230, CS124, CS224N) You should be comfortable with the basics of machine learning and deep learning.")*
     - Outside preparation: strong Python and software engineering; PyTorch; basic systems concepts (memory hierarchy)
     - [https://cs336.stanford.edu/](https://cs336.stanford.edu/)
     - [Spring 2026](https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV) lecture playlist
     - [2025](https://www.youtube.com/playlist?list=PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_) lecture playlist (17 lessons)
     - Lecture PDFs: [github.com/stanford-cs336/lectures](https://github.com/stanford-cs336/lectures); 5 assignments as public repos, starting with [assignment1-basics](https://github.com/stanford-cs336/assignment1-basics/tree/main)
     - Earlier offerings: [Spring 2025](https://cs336.stanford.edu/spring2025/), [Spring 2024](https://cs336.stanford.edu/spring2024/)

67. <a id="mse319"></a>**MS&E319**: Efficient Generative Models 🌐
     - **Step 7** (placed by recommended preparation) - *recommended first: ([CS224N](#cs224n) or [CS324](#cs324)) and ([CS161](cs-courses.md#cs161) (CS note) or [CS261](cs-courses.md#cs261) (CS note)) - step set by [CS224N](#cs224n) (course site)*
     - Outside preparation: deep learning, gradient-based optimization, analysis of algorithms, basic proofs
     - [https://web.stanford.edu/class/msande319/](https://web.stanford.edu/class/msande319/) - trade-offs between reasoning depth, compute, latency, memory and data in modern LLMs
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=MS%26E319) - Autumn 2026 (in progress)

#### Route: seminar and historical context
*Comes after (example prerequisite chain): [CS106A](cs-courses.md#cs106a) → [CS106B](cs-courses.md#cs106b) → [CS224C](#cs224c) (route "social and human-centred NLP"). Its first courses are step 4.*

68. <a id="cs25"></a>**CS25**: Transformers United 📺🌐
     - **Step 6** - *requires [CS224N](#cs224n) or [CS231N](#cs231n) or [CS230](#cs230) - step set by [CS231N](#cs231n) or [CS230](#cs230) (catalogue: "Prerequisites: basic Deep Learning and Transformers knowledge (understanding of attention) or completion of CS224N, CS231N, or CS230.")*
     - Outside preparation: basic deep learning and Transformers knowledge (attention) can substitute
     - [https://web.stanford.edu/class/cs25/](https://web.stanford.edu/class/cs25/)
     - CS25: Transformers United [playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rNiJRchCzutFw5ItR_Z27CM) (50 videos)
     - Courses numbered CS25 (every CS25 course in Explore Courses, 2021-22 to 2026-27):
         - **CS25**: Transformers United V6 - this entry - latest catalogue offering Spring 2026
         - **CS25N**: Big Ideas in Cryptography - not in this note - latest catalogue offering Winter 2026

69. <a id="cs324h"></a>**CS324H**: History of Natural Language Processing 🌐
     - **Step 4** - *requires [CS224C](#cs224c) or [CS224N](#cs224n) or [CS224U](#cs224u) or [CS224S](#cs224s) or [CS329X](#cs329x) or CS384 (not in these notes) - step set by [CS224C](#cs224c) (catalogue: "Prerequisites: (strictly required) completion of a Stanford graduate NLP course (CS 224C/N/U/S, 329X, 384).")*
     - [https://cs324h.stanford.edu](https://cs324h.stanford.edu) - last offered Winter 2024

#### Route: seminars

70. <a id="cs486"></a>**CS486**: Advanced Large Language Models Research Seminar
     - **Unplaced** - *no required prerequisite stated (catalogue: "Recommended Preparation ... Technical Prerequisites Completion of the lecture-based Advanced LLM course Strong programming skills (Python, PyTorch/TensorFlow) Experience with transformer architectures and training Background in machine learning evaluation methods [Stanford Bulletin page linked in the note]")*
     - Outside preparation: the lecture-based Advanced LLM course; Python and PyTorch/TensorFlow; transformer training experience; ML evaluation methods
     - [Stanford Bulletin](https://bulletin.stanford.edu/courses/2278181) - hands-on frontier LLM research seminar that builds on the lecture-based LLM courses; Spring 2026

71. <a id="cs525"></a>**CS525**: Data for AI
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS525) - datasets and data processing (filtering, deduplication and so on) for training language and multimodal models; Winter 2026

### Computer vision

#### Route: core computer vision
*Comes after (example prerequisite chains): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [MATH51](#math51) (route "calculus, linear algebra and matrix methods"); [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) (route "probability"). Its first courses are step 5.*

72. <a id="cs131"></a>**CS131**: Computer Vision: Foundations and Applications
     - **Step 5** - *requires [MATH51](#math51) (course site: "Prerequisites Proficiency in Python (NumPy) ... Linear Algebra (e.g. MATH 51) We will use matrix transpose, inverse, rotation, translation and other algebraic operations with matrix expressions. [Catalogue: Students should be familiar with Python, Calculus & Linear Algebra.]")*
     - Outside preparation: Python (NumPy); calculus
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS131) - undergraduate introduction, before CS231A and CS231N; Winter 2027

73. <a id="cs231a"></a>**CS231A**: Computer Vision: From 3D Reconstruction to Recognition 🌐
     - **Step 6** - *requires ([MATH19](math-courses.md#math19) (math note) or MATH41 (not in these notes)) and [MATH51](#math51) and [CS109](#cs109) and ([CS131](#cs131) or [CS221](#cs221) or [CS229](#cs229)) - step set by [CS131](#cs131) or [CS229](#cs229) (course site: "College Calculus, Linear Algebra (e.g. MATH 19 or 41, MATH 51) ... Basic Probability and Statistics (e.g. CS 109 or other stats course) ... Equivalent knowledge of CS131, CS221, or CS229. You should be familiar with basic machine learning or computer vision techniques.")*
     - Outside preparation: Python; high-level familiarity with C/C++
     - [https://web.stanford.edu/class/cs231a/](https://web.stanford.edu/class/cs231a/)
     - Stanford Online - [Computer Vision: From 3D Reconstruction to Recognition](https://online.stanford.edu/courses/cs231a-computer-vision-3d-reconstruction-recognition)
     - Courses numbered CS231 (every CS231 course in Explore Courses, 2021-22 to 2026-27):
         - **CS231A**: Computer Vision: From 3D Perception to 3D Reconstruction and Beyond - this entry - latest catalogue offering Spring 2025
         - **CS231C**: Computer Vision and Image Analysis of Art - not in this note - catalogue entry found; offering not established
         - **[CS231N](#cs231n)**: Deep Learning for Computer Vision - entry 74, under Computer vision - latest catalogue offering Spring 2027 (scheduled)

74. <a id="cs231n"></a>**CS231N**: Deep Learning for Computer Vision (formerly Convolutional Neural Networks for Visual Recognition) 📺🌐
     - **Step 5** - *requires [MATH19](math-courses.md#math19) (math note) and [MATH51](#math51) and [CS109](#cs109) - step set by [MATH51](#math51) and [CS109](#cs109) (catalogue: "Prerequisites: Proficiency in Python ... College Calculus, Linear Algebra (e.g. MATH 19, MATH 51) ... Basic Probability and Statistics (e.g. CS 109 or other stats course)")*
     - Outside preparation: Python (NumPy)
     - [http://cs231n.stanford.edu/](http://cs231n.stanford.edu/)
     - [Newer lecture playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16) - the one the course site links as "previous years" (term not stated there). Spring 2026 slides are free on the [schedule page](https://cs231n.stanford.edu/schedule.html); assignments at [cs231n.github.io](https://cs231n.github.io/assignments2026/assignment1/)
         - The Stanford Online channel titles that playlist "Stanford CS231N Deep Learning for Computer Vision I 2025" (18 videos).
     - [Lecture Collection | Convolutional Neural Networks for Visual Recognition (Spring 2017)](https://www.youtube.com/watch?v=vT1JzLTH4G4&list=PL3FW7Lu3i5JvHM8ljYj-zLfQRF3EO8sYv)
     - Justin Johnson who was one of the head instructors of Stanford's CS231N course (and now a professor at UMichigan) just posted his new [course](https://web.eecs.umich.edu/~justincj/teaching/eecs498/WI2022/) (course page dead as of 2026-11-12; the playlist still works) [<u>playlist</u>](https://www.youtube.com/playlist?list=PL5-TkQAfAZFbzxjBHtzdVCWE0Zbhomg7r) from 2019 on YouTube. As he said on [<u>Twitter</u>](https://twitter.com/jcjohnss/status/1292864888663048192), it's an evolution of CS231N that includes new topics like Transformers, 3D and video, with homework available in Colab/PyTorch. Happy Learning!
     - Professional version: [XCS231N: Deep Learning for Computer Vision](https://online.stanford.edu/courses/xcs231n-deep-learning-computer-vision)
     - Stanford Online - [Deep Learning for Computer Vision](https://online.stanford.edu/courses/cs231n-deep-learning-computer-vision)

#### Route: 3D, graphics and imaging
*Comes after (example prerequisite chains): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS231N](#cs231n) (route "core computer vision"); [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [MATH51](#math51) → [CS148](cs-courses.md#cs148) (CS note, route "computer graphics"). Its first courses are step 6.*

75. <a id="cs348i"></a>**CS348I**: Computer Graphics in the Era of AI
     - **Step 6** (placed by recommended preparation) - *recommended first: [CS148](cs-courses.md#cs148) (CS note) and [CS231N](#cs231n) (catalogue: "Recommended Prerequisites: CS148, CS231N")*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS348I) - last offered Winter 2024 (cs348i.stanford.edu did not load on 2026-11-12)
     - Courses numbered CS348 (every CS348 course in Explore Courses, 2021-22 to 2026-27):
         - **CS348A**: Computer Graphics: Geometric Modeling & Processing - not in this note - catalogue entry found; offering not established
         - **CS348B**: Computer Graphics: Image Synthesis Techniques - not in this note - latest catalogue offering Spring 2022
         - **[CS348C](cs-courses.md#cs348c)**: Computer Graphics: Animation and Simulation - in the [CS note](cs-courses.md#cs348c) - latest catalogue offering Winter 2027 (scheduled)
         - **[CS348E](cs-courses.md#cs348e)**: Character Animation: Modeling, Simulation, and Control of Human Motion - in the [CS note](cs-courses.md#cs348e) - latest catalogue offering Spring 2023
         - **CS348I**: Computer Graphics in the Era of AI - this entry - latest catalogue offering Winter 2024
         - **CS348K**: Visual Computing Systems - not in this note - latest catalogue offering Spring 2027 (scheduled)
         - **[CS348N](#cs348n)**: Neural Models for 3D Geometry - entry 76, under Computer vision - latest catalogue offering Spring 2023

76. <a id="cs348n"></a>**CS348N**: Neural Models for 3D Geometry
     - **Step 6** - *requires [CS148](cs-courses.md#cs148) (CS note) (catalogue: "Prerequisites: CS148 and the rudiments of deep learning. Recommended: CS229.")*
     - Outside preparation: rudiments of deep learning
     - Recommended first: [CS229](#cs229) (catalogue)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS348N) - last offered Spring 2023

77. <a id="ee367"></a>**EE367**: Computational Imaging 🌐
     - **Unplaced** - *prerequisite chain unresolved: recommended first: [EE261](math-courses.md#ee261) (math note) and [EE263](#ee263) and [EE278](#ee278) (course site (quoting its catalogue entry))*
     - Outside preparation: Python (self-study)
     - [https://web.stanford.edu/class/ee367/](https://web.stanford.edu/class/ee367/) - cross-listed as CS448I
     - Stanford Online - [Computational Imaging](https://online.stanford.edu/courses/ee367-computational-imaging)

78. <a id="cs468"></a>**CS468**: Topics in Geometric Computing - 3D and 4D Foundation Models 🌐
     - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
     - [https://cs468.stanford.edu](https://cs468.stanford.edu) - Autumn 2024

### Reinforcement learning, decision making and agents

#### Route: Kochenderfer sequence: optimization, decision making, validation
*Mykel Kochenderfer's courses in our suggested order, which follows his three free textbooks at [algorithmsbook.com](https://algorithmsbook.com/) (the site does not prescribe a curriculum): AA120Q is an optional introduction (selected winter quarters, last listed Winter 2025); then AA222, Algorithms for Optimization (Spring); AA228, Algorithms for Decision Making (Autumn); AA228V, Algorithms for Validation (Winter); and AA229, an optional research follow-on (selected winter quarters, next listed Winter 2027). AA222 and AA228 do not require each other, so AA228 (Autumn) can come first. Quarters are from his [teaching page](https://mykel.kochenderfer.com/teaching/).*

79. <a id="aa120q"></a>**AA120Q**: Building Trust in Autonomy 🌐
     - **Step 1, assumed starting point** - *no prerequisite course is stated for this undergraduate course, so none is assumed (nothing found in the catalogue or on a course site)*
     - [https://aa120q.stanford.edu/](https://aa120q.stanford.edu/); winters 2017, 2019, 2021, 2025.

80. <a id="aa222"></a>**AA222/CS361**: Engineering Design Optimization 📺🌐
     - **Step 5** - *requires [MATH51](#math51) or [CME100](math-courses.md#cme100) (math note) (course site: "Prerequisites: programming (e.g., at the level of CS106A) and multivariable calculus (e.g., at the level of Math 51 or CME 100). [Catalogue adds: some familiarity with probability.]")*
     - Outside preparation: programming (e.g., at the level of CS106A)
     - Lecture playlist: [playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rO6UYVy7NKVMVL3izjvOqcs) (4 videos)
     - [https://aa222.stanford.edu/](https://aa222.stanford.edu/); every spring since 2014. Textbook: *Algorithms for Optimization* (Kochenderfer and Wheeler; second edition 2027), [free PDF](https://algorithmsbook.com/optimization/files/optimization.pdf). [Lecture playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rO6UYVy7NKVMVL3izjvOqcs) (4 videos), [quizzes](https://aa222.stanford.edu/quizzes/).
     - Also in [math note](math-courses.md#cme222) (entry 172, under Optimization and game theory)

81. <a id="aa228"></a>**AA228/CS238**: Decision Making Under Uncertainty 📺🌐
     - **Step 5** - *requires [CS109](#cs109) and [CS106A](cs-courses.md#cs106a) (CS note) - step set by [CS109](#cs109) (course site: "Prerequisites: basic probability (e.g., CS109 ) and fluency in a high-level programming language (e.g., CS106A ).")*
     - Associated: AA228V/CS238V: Validation of Safety Critical Systems - [https://aa228v.stanford.edu/](https://aa228v.stanford.edu/) (Winter, Sydney Katz); see its own entry
     - *Decision Making Under Uncertainty: Theory and Application* by Mykel J. Kochenderfer et al. (MIT Lincoln Laboratory Series)
     - New textbook: *Algorithms for Decision Making. Mykel J. Kochenderfer, Tim A. Wheeler, and Kyle H. Wray MIT Press, 2022 - *[*https://algorithmsbook.com*](https://algorithmsbook.com/)
     - [https://aa228.stanford.edu/](https://aa228.stanford.edu/)
     - [https://web.stanford.edu/class/aa228](https://web.stanford.edu/class/aa228)
     - Light Overview of course: [https://www.youtube.com/watch?v=rj-WhTL_VXE](https://www.youtube.com/watch?v=rj-WhTL_VXE)
     - The Kochenderfer series ([Stanford Intelligent Systems Laboratory](https://sisl.stanford.edu/), [teaching page](https://mykel.kochenderfer.com/teaching/)). Each course's free textbook from [algorithmsbook.com](https://algorithmsbook.com/) serves as its official lecture notes:
         - Courses in the series: see the route "Kochenderfer sequence" this entry belongs to. The lab also lists CS521: Seminar on AI Safety.
     - Series notes: every autumn since 2014. Textbook: *Algorithms for Decision Making* (2022), [free PDF](https://algorithmsbook.com/files/dm.pdf). Free on the course site: [notes](https://aa228.stanford.edu/notes/), [past exams](https://aa228.stanford.edu/midterms/), projects. [Julia Academy version](https://github.com/JuliaAcademy/Decision-Making-Under-Uncertainty) with notebooks and lecture videos. Current recordings are Canvas-only.
     - Center for AI Safety listing: (Autumn, Mykel Kochenderfer)
     - Individual lectures on the Stanford Online channel, not in any playlist: [Course overview](https://www.youtube.com/watch?v=byy2DTyho88), [Offline Belief State Planning (Autumn 2025)](https://www.youtube.com/watch?v=vmwq4w53e9Q), [Bayesian Structure Learning (Autumn 2025)](https://www.youtube.com/watch?v=FfT5VTfHj_s), [Online Planning and Policy Search](https://www.youtube.com/watch?v=iLMzsV0JOHk), [Policy Gradient Estimation and Optimization](https://www.youtube.com/watch?v=PgPNfPhG4Wc), [Policy Gradient Estimation and Optimization (second recording)](https://www.youtube.com/watch?v=-at-usqAIMc)
     - Stanford Online - [https://online.stanford.edu/courses/aa228-decision-making-under-uncertainty](https://online.stanford.edu/courses/aa228-decision-making-under-uncertainty)
     - Courses numbered AA228 (every AA228 course in Explore Courses, 2021-22 to 2026-27):
         - **AA228**: Decision Making under Uncertainty - this entry - latest catalogue offering Autumn 2026
         - **[AA228V](#aa228v)**: Validation of Safety Critical Systems - entry 82, under Reinforcement learning, decision making and agents - latest catalogue offering Winter 2027 (scheduled)

82. <a id="aa228v"></a>**AA228V/CS238V**: Validation of Safety Critical Systems 📺🌐
     - **Step 5** - *suggested after [CS109](#cs109) and [MATH51](#math51) and [CS106A](cs-courses.md#cs106a) (CS note) - step set by [CS109](#cs109) and [MATH51](#math51) (judged: the catalogue asks for 'basic probability theory, multivariable calculus, and fluency in a high-level programming language', read here as the same preparation AA228 names (CS109, CS106A) plus MATH51 for multivariable calculus (PO decision 2026-11-12, msg 1442))*
     - [https://aa228v.stanford.edu/](https://aa228v.stanford.edu/); lectures by Sydney Katz (Winter 2025, 2026; next starts Jan 5, 2027). Textbook: *Algorithms for Validation* (Kochenderfer, Katz, Corso, Moss; 2026), [free PDF](https://algorithmsbook.com/validation/files/val.pdf). [Winter 2025 lecture playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rOq1LMLI8U7djzDb8--xpaC), [lecture slides](https://smkatz12.github.io/aa228v-lectures/), [past quizzes](https://aa228v.stanford.edu/past-quizzes/).
     - Center for AI Safety listing: [https://aa228v.stanford.edu/](https://aa228v.stanford.edu/) (Winter, Sydney Katz)
     - [2025](https://www.youtube.com/playlist?list=PLoROMvodv4rOq1LMLI8U7djzDb8--xpaC) lecture playlist (19 videos)

83. <a id="aa229"></a>**AA229/CS239**: Advanced Topics in Sequential Decision Making 🌐
     - **Step 6** - *requires [AA228](#aa228) or [CS221](#cs221) - step set by [AA228](#aa228) (catalogue: "Prerequisites: AA 228/CS 238 or CS 221.")*
     - [http://aa229.stanford.edu](http://aa229.stanford.edu); follow-on to AA228 (needs AA228 or CS221), students write an original research paper; winters, next in 2027.

#### Route: Markov decision processes and reinforcement learning (Van Roy: EE283, then EE383)
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) (route "probability"). Its first courses are step 5.*

84. <a id="ee283"></a>**EE283/MS&E235A**: Markov Decision Processes
     - **Step 5** - *requires ([MS&E121](math-courses.md#mse121) (math note) or [EE178](math-courses.md#ee178) (math note) or [CS109](#cs109)) and [CS106B](cs-courses.md#cs106b) (CS note) - step set by [CS109](#cs109) (course site: "Course Prerequisites The course will rely on knowledge of probability and programming. Requisite background in probability can be obtained through MS&E 121, EE 178, or CS 109, and for programming, CS106B.")*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=EE283) - sequential decision-making foundations for AI and reinforcement learning (Van Roy); Autumn 2026 (in progress)
     - Courses numbered MS&E235 (every MS&E235 course in Explore Courses, 2021-22 to 2026-27):
         - **MS&E235**: Network Structure and Epidemics - not in this note - catalogue entry found; offering not established
         - **MS&E235A**: Markov Decision Processes - this entry - latest catalogue offering Autumn 2026
         - **[MS&E235B](#ee383)**: Reinforcement Learning: Behaviors and Applications - entry 85, under Reinforcement learning, decision making and agents - latest catalogue offering Winter 2026

85. <a id="ee383"></a>**EE383/MS&E235B**: Reinforcement Learning: Behaviors and Applications
     - **Step 6** - *suggested after [EE283](#ee283) (judged: no prerequisite stated; EE283 and EE383 are cross-listed as MS&E235A and MS&E235B, a lettered A-B pair, and EE383 builds the reinforcement-learning side of EE283's Markov decision processes)*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=EE383) - desired agent behaviours and scalable RL approaches (follow-on to EE283); last offered Winter 2026

#### Route: reinforcement learning
*Order set by hand (approved 2026-11-12): the topic's foundation first, then follow-ons and branches. Step numbers still show each course's own prerequisites.*
*Comes after (example prerequisite chains): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS229](#cs229) (route "first AI and machine learning courses"); [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [AA228](#aa228) (route "Kochenderfer sequence: optimization, decision making, validation"). Its first courses are step 6.*

86. <a id="cs234"></a>**CS234**: Reinforcement Learning 📺🌐
     - **Step 6** - *requires [CS229](#cs229) (catalogue: "Prerequisites: proficiency in python, CS 229 or equivalents or permission of the instructor; linear algebra, basic probability.")*
     - Outside preparation: Python; linear algebra; basic probability
     - [Spring 2024](https://www.youtube.com/playlist?list=PLoROMvodv4rN4wG6Nk6sNpTEbuOSosZdX) lecture playlist (16 lessons, Emma Brunskill) - newest public recordings
     - Part of [artificial-intelligence-professional-program](https://online.stanford.edu/programs/artificial-intelligence-professional-program)
     - [https://web.stanford.edu/class/cs234](https://web.stanford.edu/class/cs234) - Winter 2026 [slides](https://web.stanford.edu/class/cs234/modules.html) and [assignments](https://web.stanford.edu/class/cs234/assignments.html) are free; no newer public playlist is linked there
     - [Winter 2019](https://www.youtube.com/playlist?list=PLoROMvodv4rOSOPzutgyCTapiGlY2Nd8u)
     - Professional version: [XCS234: Reinforcement Learning](https://online.stanford.edu/courses/xcs234-reinforcement-learning)
         - [Recordings of CS234 (Winter 2019) on YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rOSOPzutgyCTapiGlY2Nd8u)
         - [Slides, Notebooks, Assignments, and Readings 2022](https://web.stanford.edu/class/cs234/)
         - [Examples of Projects](https://web.stanford.edu/class/cs234/CS234Win2020/project.html) (dead as of 2026-11-12)

87. <a id="cs224r"></a>**CS224R**: Deep Reinforcement Learning 📺🌐
     - **Step 6** - *requires [CS229](#cs229) (course site: "Prerequisites: Machine learning : CS229 or equivalent is a prerequisite. ... Some familiarity with deep learning ... Some familiarity with reinforcement learning")*
     - Outside preparation: probability, multivariable calculus, linear algebra; some deep learning (PyTorch) and reinforcement learning basics
     - replacement for CS330?
     - [https://cs224r.stanford.edu/](https://cs224r.stanford.edu/) - Spring 2026 slides, homework PDFs and starter code are free; next offering Fall 2027
     - [Spring 2025](https://www.youtube.com/playlist?list=PLoROMvodv4rPwxE0ONYRa_itZFdaKCylL) lecture playlist; [Spring 2025 site](https://cs224r.stanford.edu/spring_2025)
     - Professional version: [XCS224R: Deep Reinforcement Learning](https://online.stanford.edu/courses/xcs224r-deep-reinforcement-learning)
     - Stanford Online - [Deep Reinforcement Learning](https://online.stanford.edu/courses/cs224r-deep-reinforcement-learning)

88. <a id="cs332"></a>**CS332**: Advanced Survey of Reinforcement Learning 🌐
     - **Step 6** - *requires [CS221](#cs221) or [AA228](#aa228) or [CS234](#cs234) or [CS229](#cs229) - step set by [AA228](#aa228) or [CS229](#cs229) (catalogue: "Prerequisites: CS 221 or AA 238/CS 238 or CS 234 or CS 229 or similar experience.")*
     - [https://cs332.stanford.edu](https://cs332.stanford.edu) - last offered Autumn 2022

89. <a id="cme241"></a>**CME241/MS&E346**: Foundations of Reinforcement Learning with Applications in Finance
     - **Unplaced** - *no required prerequisite stated (catalogue: "No pre-requisite coursework expected, but a foundation in undergraduate Probability, basic familiarity with Finance, and Python programming skills are required.")*
     - Outside preparation: undergraduate probability; basic finance; Python
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CME241) - MDPs, approximate dynamic programming and RL applied to trading problems (Rao); Winter 2026, next Winter 2027

#### Route: AI agents
*Order set by hand (2026-11-12 conceptual review): introductory and applied courses first, then CS329Z (engineering agentic systems), then the CS329A research seminar. Step numbers still show each course's own prerequisites.*

90. <a id="cs88"></a>**CS88**: Computer-Use Agents: Building Computers to Operate Computers
     - **Step 1, assumed starting point** - *no prerequisite course is stated for this undergraduate course, so none is assumed (nothing found in the catalogue or on a course site)*
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS88) - new; building AI agents that operate software (Wornow); 1 unit, Winter 2027

91. <a id="mse103"></a>**MS&E103**: Fundamentals of Agentic Systems
     - **Step 1, assumed starting point** - *no prerequisite course is stated for this undergraduate course, so none is assumed (catalogue: "Prerequisite: some prior familiarity with computer programming.")*
     - Outside preparation: some computer programming
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=MS%26E103) - new; AI systems that plan, use tools and coordinate, plus game-theoretic foundations of multi-agent systems; Spring 2027

92. <a id="mse203"></a>**MS&E203**: Building and Evaluating AI Products 🌐
     - **Step 2** - *requires [CS106A](cs-courses.md#cs106a) (CS note) (course site: "CS 106A or equivalent required; probability or statistics coursework (e.g., CS 109, EE 178/278, MS&E 120/220, MS&E 125, STATS 116, CME 106, MATH 151) recommended.")*
     - Recommended first: [CS109](#cs109) or [EE178](math-courses.md#ee178) (math note) or [EE278](#ee278) or [MS&E120](math-courses.md#mse120) (math note) or [MS&E220](math-courses.md#mse220) (math note) or MS&E125 (not in these notes) or [STATS116](math-courses.md#stats116) (math note) or [CME106](math-courses.md#cme106) (math note) or [MATH151](math-courses.md#math151) (math note) (course site)
     - [https://web.stanford.edu/class/msande203/](https://web.stanford.edu/class/msande203/) - new; build an AI product or agent end to end over the quarter, with rigorous evaluation
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=MS%26E203) - Autumn 2026 (in progress)

93. <a id="cs222"></a>**CS222**: AI Agents and Simulations 🌐
     - **Step 4** (placed by recommended preparation) - *recommended first: [CS147](cs-courses.md#cs147) (CS note) or ME115A (not in these notes) or [CS221](#cs221) - step set by [CS147](cs-courses.md#cs147) (CS note) (course site (Fall 2024); 'CS 224' omitted as ambiguous)*
     - Outside preparation: Python programming
     - https://joonspk-research.github.io/cs222-fall24/index.html

94. <a id="cs227b"></a>**CS227B**: General Game Playing 🌐
     - **Step 4** (placed by recommended preparation) - *recommended first: [CS103](math-courses.md#cs103) (math note) (catalogue: "Prerequisite: programming experience. Recommended: 103 or equivalent.")*
     - Outside preparation: programming experience
     - [https://cs227b.stanford.edu](https://cs227b.stanford.edu) - knowledge representation and search for agents that play arbitrary games (Genesereth)
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS227B) - Spring 2026, next Spring 2027; on the 2026-27 MS AI specialization and BS AI track program sheets
     - Courses numbered CS227 (every CS227 course in Explore Courses, 2021-22 to 2026-27):
         - **CS227A**: Robot Perception - not in this note - latest catalogue offering Autumn 2026
         - **CS227B**: General Game Playing - this entry - latest catalogue offering Spring 2027 (scheduled)

95. <a id="cs329z"></a>**CS329Z**: Engineering AI Agents 📺🌐
     - **Step 7** - *requires [CS224N](#cs224n) or [CS224U](#cs224u) or [CS224V](#cs224v) or [CS336](#cs336) - step set by [CS224N](#cs224n) or [CS224V](#cs224v) or [CS336](#cs336) (course site: "Prerequisites Any of CS224N , CS224U , CS224V , CS336 , or equivalent background in natural language processing.")*
     - [https://cs329z.stanford.edu/](https://cs329z.stanford.edu/)
     - Lecture playlist: [Autumn 2026](https://www.youtube.com/playlist?list=PLPRcF5HR02_U) (16 videos so far)
     - Stanford Online - [Engineering AI Agents](https://online.stanford.edu/courses/cs329z-engineering-ai-agents)

96. <a id="cs329a"></a>**CS329A**: Self-Improving AI Agents 📺🌐
     - **Step 7** - *requires [CS224N](#cs224n) or [CS229S](#cs229s) (catalogue: "Prerequisites: CS224N or CS229S; Fluency in Python programming and using large language model APIs.")*
     - Outside preparation: Python; LLM APIs
     - [https://cs329a.stanford.edu/](https://cs329a.stanford.edu/)
     - CS329A: Self-Improving AI Agents [lecture playlist](https://www.youtube.com/playlist?list=PLangBM27OtEA) (9 lessons)

### Robotics and autonomy

#### Route: first robotics courses
*Order set by hand (approved 2026-11-12): the topic's foundation first, then follow-ons and branches. Step numbers still show each course's own prerequisites.*
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [MATH51](#math51) (route "calculus, linear algebra and matrix methods"). Its first courses are step 5.*

97. <a id="cs123"></a>**CS123**: A Hands-On Introduction to Building AI-Enabled Robots 🌐
     - **Step 5** - *requires [CS107](cs-courses.md#cs107) (CS note) and ([MATH51](#math51) or [CME100](math-courses.md#cme100) (math note)) - step set by [MATH51](#math51) or [CME100](math-courses.md#cme100) (math note) (course site: "Prerequisites: CS107 (familiarity with the command line) MATH51/CME100 (understanding of gradients) Coding will be majority Python but some C++ (Arduino) No robotics experience necessary!!")*
     - Outside preparation: Python, some C++
     - [https://cs123.stanford.edu](https://cs123.stanford.edu) - build a quadruped robot and train it on real-world tasks
     - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS123) - Autumn 2026 (in progress); on the 2026-27 BS AI track program sheet

98. <a id="cs223a"></a>**CS223A**: Introduction to Robotics 🌐
     - **Unplaced** - *no required prerequisite stated (catalogue: "Recommended: matrix algebra.")*
     - Outside preparation: matrix algebra (recommended)
     - [https://cs.stanford.edu/groups/manips/teaching/cs223a/](https://cs.stanford.edu/groups/manips/teaching/cs223a/)
     - Stanford Online - [Introduction to Robotics](https://online.stanford.edu/courses/cs223a-introduction-robotics)
     - Also in [CS note](cs-courses.md#cs223a) (entry 67, under Robotics)

99. <a id="aa274a"></a>**AA274A/CS237A**: Principles of Robot Autonomy I 📺🌐
     - **Step 6** - *requires [CS106A](cs-courses.md#cs106a) (CS note) and [CME100](math-courses.md#cme100) (math note) and [CME106](math-courses.md#cme106) (math note) - step set by [CME106](math-courses.md#cme106) (math note) (catalogue: "Prerequisites: CS 106A or equivalent, CME 100 or equivalent (for linear algebra), and CME 106 or equivalent (for probability theory).")*
     - Lecture playlist: [Autumn 2019](https://www.youtube.com/playlist?list=PLR9iNyexfIkk) (21 videos)
     - Undergraduate listing: [AA174A: Principles of Robot Autonomy I](https://online.stanford.edu/courses/aa174a-principles-robot-autonomy-i)
     - Center for AI Safety listing: [course site](https://stanfordasl.github.io//PoRA-I/aa274a_aut2324/) (Autumn, Mac Schwager)
     - Also in [CS note](cs-courses.md#aa274a) (entry 68, under Robotics)
     - Courses numbered AA274 (every AA274 course in Explore Courses, 2021-22 to 2026-27):
         - **AA274A**: Principles of Robot Autonomy I - this entry - latest catalogue offering Autumn 2026
         - **[AA274B](#aa274b)**: Principles of Robot Autonomy II - entry 100, under Robotics and autonomy - latest catalogue offering Winter 2025

100. <a id="aa274b"></a>**AA274B/CS237B**: Principles of Robot Autonomy II 🌐
      - **Step 7** - *requires [CS106A](cs-courses.md#cs106a) (CS note) and [CME100](math-courses.md#cme100) (math note) and [CME106](math-courses.md#cme106) (math note) and [AA274A](#aa274a) - step set by [AA274A](#aa274a) (catalogue: "Prerequisites: CS106A or equivalent, CME 100 or equivalent (for linear algebra), CME 106 or equivalent (for probability theory), and AA 171/274. [Course site names this 'AA 174A/274A'.]")*
      - Center for AI Safety listing: [http://web.stanford.edu/class/cs237b/](http://web.stanford.edu/class/cs237b/) (Winter, Dorsa Sadigh & Marco Pavone)
      - Stanford Online - [Principles of Robot Autonomy II](https://online.stanford.edu/courses/cs237b-principles-robot-autonomy-ii)
      - Also in [CS note](cs-courses.md#aa274b) (entry 69, under Robotics)

101. <a id="cs225a"></a>**CS225A**: Experimental Robotics 🌐
      - **Unplaced** - *prerequisite chain unresolved: requires [CS223A](#cs223a) (catalogue: "Prerequisites: 223A or equivalent.")*
      - [https://cs.stanford.edu/groups/manips/teaching/cs225a/](https://cs.stanford.edu/groups/manips/teaching/cs225a/) - hands-on lab course programming real robot arms; follow-on to CS223A
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS225A) - Spring 2027
      - Courses numbered CS225 (every CS225 course in Explore Courses, 2021-22 to 2026-27):
          - **CS225**: Machine Learning for Discrete Optimization - not in this note - latest catalogue offering Spring 2024
          - **CS225A**: Experimental Robotics - this entry - latest catalogue offering Spring 2027 (scheduled)

102. <a id="me268"></a>**ME268**: Robotics, AI and Design of Future Education 🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://bdml.stanford.edu/pmwiki/pmwiki.php/Main/ME268](https://bdml.stanford.edu/pmwiki/pmwiki.php/Main/ME268) - course page on the Biomimetics and Dextrous Manipulation Lab site
      - Stanford Online - [Robotics, AI and Design of Future Education](https://online.stanford.edu/courses/me268-robotics-ai-and-design-future-education)

#### Route: control and estimation
*Order set by hand (approved 2026-11-12): the topic's foundation first, then follow-ons and branches. Step numbers still show each course's own prerequisites.*
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [MATH51](#math51) → [ENGR108](#engr108) → [EE263](#ee263) (route "calculus, linear algebra and matrix methods"). Its first courses are step 7.*

103. <a id="engr205"></a>**ENGR205**: Introduction To Control Design Techniques
      - **Unplaced** - *prerequisite chain unresolved: requires ENGR105 (not in these notes) and MATH103 (not in these notes) and [MATH113](math-courses.md#math113) (math note) (catalogue: "Prerequisites: 105, MATH 103, 113. Recommended: Matlab.")*
      - Outside preparation: Matlab (recommended)
      - Stanford Online - [Introduction To Control Design Techniques](https://online.stanford.edu/courses/engr205-introduction-control-design-techniques)

104. <a id="aa203"></a>**AA203**: Optimal and Learning-Based Control 📺🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://stanfordasl.github.io/aa203/](https://stanfordasl.github.io/aa203/) - redirects to the latest offering; past terms with lecture PDFs are archived on the same site
      - Lecture playlist: [Spring 2026](https://www.youtube.com/playlist?list=PLa9dmHsLK9dg) (19 videos)

105. <a id="aa212"></a>**AA212**: Advanced Feedback Control Design
      - **Unplaced** - *prerequisite chain unresolved: requires ENGR105 (not in these notes) (catalogue: "Prerequisite: ENGR 105. Recommended: Linear algebra (EE 263 or equivalent).")*
      - Recommended first: [EE263](#ee263) (catalogue)
      - Center for AI Safety listing: [catalogue](https://explorecourses.stanford.edu/search?q=AA212) (Winter, Mac Schwager)
      - Stanford Online - [Advanced Feedback Control Design](https://online.stanford.edu/courses/aa212-advanced-feedback-control-design)

106. <a id="aa273"></a>**AA273**: State Estimation and Filtering for Robotic Perception
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - Center for AI Safety listing: [catalogue](https://explorecourses.stanford.edu/search?q=AA273) (Spring, Mac Schwager); also on [Stanford Online](https://online.stanford.edu/courses/aa273-state-estimation-and-filtering-robotic-perception) ($4,866)
      - Stanford Online - [State Estimation and Filtering for Robotic Perception](https://online.stanford.edu/courses/aa273-state-estimation-and-filtering-robotic-perception)

107. <a id="aa275"></a>**AA275**: Navigation for Autonomous Systems
      - **Step 7** - *requires [AA222](#aa222) and [EE278](#ee278) and [EE263](#ee263) - step set by [EE278](#ee278) and [EE263](#ee263) (catalogue: "Prerequisites: AA 222, EE 278 and EE 263. Recommended: AA 272, EE 261, AA 273, AA228.")*
      - Recommended first: AA272 (not in these notes) and [EE261](math-courses.md#ee261) (math note) and [AA273](#aa273) and [AA228](#aa228) (catalogue)
      - [https://navlab.stanford.edu/teaching](https://navlab.stanford.edu/teaching) - course description on Grace Gao's NAV Lab teaching page (no separate course site found)
      - [catalogue](https://explorecourses.stanford.edu/search?q=AA275) (Autumn, Grace Gao)
      - Listed by the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html)

#### Route: perception and sensing
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [MATH51](#math51) (route "calculus, linear algebra and matrix methods"). Its first courses are step 5.*

108. <a id="ee227"></a>**EE227**: Robot Perception 🌐
      - **Step 5** - *requires [MATH51](#math51) (course site: "Pre-requisites: Data Structures Knowledge of Python. ... Knowledge of elementary linear algebra (e.g. MATH 51)")*
      - Outside preparation: data structures; strong Python programming
      - [https://sites.google.com/view/aut25-26-eecs-227/home](https://sites.google.com/view/aut25-26-eecs-227/home) - Autumn 2025-26 site, listed there as EECS 227
      - Stanford Online - [Robot Perception](https://online.stanford.edu/courses/ee227-robot-perception)

109. <a id="ee259"></a>**EE259**: Principles of Sensing for Autonomy 📺🌐
      - **Unplaced** - *prerequisite chain unresolved: requires EE102A (not in these notes) and EE102B (not in these notes) and EE101A (not in these notes) and EE101B (not in these notes) and EE42 (not in these notes) and [ENGR108](#engr108) (course site: "Prerequisites Signal processing and linear systems (EE102A&B or equivalent) Introductory electronic circuits (EE101A&B or equivalent) Electricity, magnetism and optics (EE42 or equivalent) Applied linear algebra (ENGR108 or equivalent) Basic programming (Python, Julia, Matlab or equivalent)")*
      - Outside preparation: basic programming (Python, Julia or Matlab)
      - [https://ee259.stanford.edu/](https://ee259.stanford.edu/)
      - Lecture playlist: [Spring 2023](https://www.youtube.com/playlist?list=PLoROMvodv4rOhE007XQu707Dy52qXiZGV) (21 lessons)

#### Route: manipulation and embodied learning

110. <a id="me314"></a>**ME314**: Robotic Dexterity: Principles and Practice
      - **Unplaced** - *no required prerequisite stated (catalogue: "Students should feel comfortable in Python and Linux (dual booting on a personal computer may be necessary for some assignments).")*
      - Outside preparation: Python and Linux
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=ME314) - dexterous manipulation, grasping, vision and touch sensing, learning-based manipulation; Spring 2027

111. <a id="cs326"></a>**CS326**: Topics in Advanced Robotic Manipulation 🌐
      - **Unplaced** - *prerequisite chain unresolved: recommended first: [CS131](#cs131) and [CS223A](#cs223a) and [CS229](#cs229) (catalogue)*
      - [https://web.stanford.edu/class/cs326/](https://web.stanford.edu/class/cs326/)
      - Stanford Online - [Topics in Advanced Robotic Manipulation](https://online.stanford.edu/courses/cs326-topics-advanced-robotic-manipulation)
      - Also in [CS note](cs-courses.md#cs326) (entry 70, under Robotics)

112. <a id="cs327a"></a>**CS327A**: Advanced Robotic Manipulation 🌐
      - **Unplaced** - *prerequisite chain unresolved: requires [CS223A](#cs223a) (catalogue: "Prerequisites: 223A or equivalent.")*
      - [https://cs.stanford.edu/groups/manips/teaching/cs327a/](https://cs.stanford.edu/groups/manips/teaching/cs327a/)
      - Stanford Online - [Advanced Robotic Manipulation](https://online.stanford.edu/courses/cs327a-advanced-robotic-manipulation)

113. <a id="cs339r"></a>**CS339R/ME326**: Collaborative Robotics 🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://web.stanford.edu/class/me326/](https://web.stanford.edu/class/me326/) - robots as teammates with humans and other robots: perception, control, communication
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS339R) - Winter 2026, next Winter 2027
      - Courses numbered CS339 (every CS339 course in Explore Courses, 2021-22 to 2026-27):
          - **CS339H**: Human-Computer Interaction and AI/ML - not in this note - latest catalogue offering Autumn 2022
          - **CS339N**: Machine Learning Methods for Neural Data Analysis - not in this note - latest catalogue offering Spring 2025
          - **CS339R**: Collaborative Robotics - this entry - latest catalogue offering Winter 2027 (scheduled)

114. <a id="cs381"></a>**CS381/EE381**: Sensorimotor Learning for Embodied Agents
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Stanford Bulletin](https://bulletin.stanford.edu/courses/2257042) - advanced embodied-AI and robot-learning paper course (Shuran Song); Winter 2025, next Winter 2027

#### Route: seminar

115. <a id="engr319"></a>**ENGR319**: Robotics and Autonomous Systems Seminar 🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://stanfordasl.github.io/robotics_seminar/](https://stanfordasl.github.io/robotics_seminar/) - Stanford Robotics Seminar site, with syllabi (formerly AA289)
      - Stanford Online - [Robotics and Autonomous Systems Seminar](https://online.stanford.edu/courses/engr319-robotics-and-autonomous-systems-seminar)
      - Also in [CS note](cs-courses.md#aa289) (entry 72, under Robotics)

### Generative models

#### Route: generative models
*Comes after (example prerequisite chains): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS229](#cs229) (route "first AI and machine learning courses"); [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [MATH51](#math51) → [CS129](#cs129) (route "first AI and machine learning courses"). Its first courses are step 6.*

116. <a id="cs236"></a>**CS236**: Deep Generative Models 📺🌐
      - **Step 6** - *requires [CS221](#cs221) or [CS228](#cs228) or [CS229](#cs229) or [CS230](#cs230) - step set by [CS229](#cs229) or [CS230](#cs230) (catalogue: "Prerequisites: Basic knowledge about machine learning from at least one of CS 221, 228, 229 or 230. ... basic knowledge of probabilities and calculus. Proficiency in some programming language, preferably Python, required.")*
      - Outside preparation: probability and calculus; programming (preferably Python)
      - [https://deepgenerativemodels.github.io/](https://deepgenerativemodels.github.io/)
      - [https://deepgenerativemodels.github.io/notes/index.html](https://deepgenerativemodels.github.io/notes/index.html)
      - [https://cs236g.stanford.edu/](https://cs236g.stanford.edu/) - [https://www.coursera.org/specializations/generative-adversarial-networks-gans](https://www.coursera.org/specializations/generative-adversarial-networks-gans)
      - 2023 lecture videos - [Stanford CS236: Deep Generative Models I 2023 I Stefano Ermon](https://www.youtube.com/playlist?list=PLoROMvodv4rPOWA-omMM6STXaWW4FvJT8) 
      - Autumn 2019 [playlist](https://www.bilibili.com/video/BV1SJ411b7D8/) from [bilibili.com](http://bilibili.com/) - not publicly released
      - Professional version: [XCS236: Deep Generative Models](https://online.stanford.edu/courses/xcs236-deep-generative-models)
          - [Recordings of CS236 on YouTube](https://youtube.com/playlist?list=PLoROMvodv4rPOWA-omMM6STXaWW4FvJT8&si=saSo4CPB_3-ao5it)
          - [CS236 Graduate Page](https://deepgenerativemodels.github.io/)
      - Courses numbered CS236 (every CS236 course in Explore Courses, 2021-22 to 2026-27):
          - **CS236**: Deep Generative Models - this entry - latest catalogue offering Spring 2027 (scheduled)
          - **[CS236G](#cs236g)**: Generative Adversarial Networks - entry 117, under Generative models - latest catalogue offering Winter 2022

117. <a id="cs236g"></a>**CS236G**: Generative Adversarial Networks 🌐
      - **Step 6** - *requires [CS106B](cs-courses.md#cs106b) (CS note) and ([CS230](#cs230) or [CS229](#cs229) or [CS129](#cs129) or [CS221](#cs221)) - step set by [CS230](#cs230) or [CS229](#cs229) or [CS129](#cs129) (catalogue: "Prerequisites: linear algebra, statistics, CS106B, plus a graduate-level AI course such as: CS230, CS229 (or CS129), or CS221.")*
      - Outside preparation: linear algebra; statistics
      - [https://cs236g.stanford.edu](https://cs236g.stanford.edu) - last offered 2021-22; the companion Coursera GANs specialization is linked under CS236

118. <a id="cme296"></a>**CME296**: Diffusion & Large Vision Models 📺🌐
      - **Unplaced** - *no required prerequisite stated (catalogue: "Ideal for students with a background in linear algebra, probability, calculus, and machine learning.")*
      - Outside preparation: linear algebra, probability, calculus, machine learning
      - [https://cme296.stanford.edu/](https://cme296.stanford.edu/)
      - Lecture playlist: [Spring 2026](https://www.youtube.com/playlist?list=PLoROMvodv4rNdy8rt2rZ4T2xM0OjADnfu) (8 videos)

### Graphs, data mining and knowledge

#### Route: graphs, data mining and knowledge
*Order set by hand (2026-11-12 conceptual review): CS246 (broad data mining) first, then CS224W (graph learning); CS233 (geometric and topological data analysis) and CS520 (knowledge graphs) are branches.*
*Comes after (example prerequisite chain): [CS106A](cs-courses.md#cs106a) → [CS106B](cs-courses.md#cs106b) → [CS107](cs-courses.md#cs107) (CS note, route "programming sequence"). Its first courses are step 4.*

119. <a id="cs246"></a>**CS246**: Mining Massive Data Sets 📺🌐
      - **Step 4** - *requires [CS107](cs-courses.md#cs107) (CS note) or [CS145](cs-courses.md#cs145) (CS note) - step set by [CS107](cs-courses.md#cs107) (CS note) (catalogue: "Prerequisites: At least one of CS107 or CS145.")*
      - The previous version of the course is [CS345A: Data Mining](http://www.stanford.edu/class/cs345a/) which also included a course project. CS345A has now been split into two courses, CS246 and CS341 (Project in Mining Massive Data Sets).
      - [https://web.stanford.edu/class/cs246/](https://web.stanford.edu/class/cs246/)
      - Winter 2022 [video archive](https://snap.stanford.edu/class/cs246-videos-2022/) exists, but appears to need a password
      - Winter 2019 [video archive](https://snap.stanford.edu/class/cs246-videos-2019/). [YT Playlist](https://www.youtube.com/playlist?list=PLoCMsyE1cvdVnCgHk43vRy7PVTVWJ6WVR) (playlist no longer on YouTube as of 2026-11-12)
      - Winter 2018 [video archive](http://snap.stanford.edu/class/cs246-videos-2018/)
      - [http://www.mmds.org/](http://www.mmds.org/) - [YT channel](https://www.youtube.com/channel/UC_Oao2FYkLAUlUVkBfze4jg) based on the 2015 MOOC - [https://www.edx.org/course/mining-massive-datasets](https://www.edx.org/course/mining-massive-datasets)
      - Stanford Online - [Mining Massive Data Sets](https://online.stanford.edu/courses/cs246-mining-massive-data-sets)
      - Courses numbered CS246 (every CS246 course in Explore Courses, 2021-22 to 2026-27):
          - **CS246**: Mining Massive Data Sets - this entry - latest catalogue offering Winter 2027 (scheduled)
          - **CS246H**: Mining Massive Data Sets Hadoop Lab - not in this note - catalogue entry found; offering not established

120. <a id="cs224w"></a>**CS224W**: Machine Learning with Graphs (formerly Analysis of Networks) 📺🌐
      - **Step 5** - *requires [CS109](#cs109) (catalogue: "Prerequisites: CS109, any introductory course in Machine Learning.")*
      - Outside preparation: an introductory machine learning course
      - Playlists: (downloaded)
          - [Autumn’23](https://www.youtube.com/playlist?list=PLoROMvodv4rOP-ImU-O1rYRg2RFxomvFp) - 8 new videos
          - [Winter’21](https://www.youtube.com/playlist?list=PLoROMvodv4rPLKxIpqhjhPgdQy7imNkDn), 
          - [Autumn'19](https://www.youtube.com/playlist?list=PLUjDWbHzLn6NOha7_RnC5LOXurenpy-QE) - defunct playlist, but 21 videos downloaded
      - [*Networks, Crowds, and Markets: Reasoning About a Highly Connected World*](http://www.cs.cornell.edu/home/kleinber/networks-book/) by David Easley and Jon Kleinberg
      - [*Network Science*](http://networksciencebook.com/) by Albert-László Barabási.
      - [https://web.stanford.edu/class/cs224w/](https://web.stanford.edu/class/cs224w/)
      - Part of [artificial-intelligence-professional-program](https://online.stanford.edu/programs/artificial-intelligence-professional-program)
      - Professional version: [XCS224W: Machine Learning with Graphs](https://online.stanford.edu/courses/xcs224w-machine-learning-graphs)
          - [Recordings of CS224W on YouTube](https://www.youtube.com/playlist?list=PLoROMvodv4rPLKxIpqhjhPgdQy7imNkDn)
          - [**Slides, Notebooks, Assignments, and Readings**](https://web.stanford.edu/class/cs224w/)

121. <a id="cs233"></a>**CS233**: Geometric and Topological Data Analysis 🌐
      - **Step 6** - *requires [CS161](cs-courses.md#cs161) (CS note) and ([MATH51](#math51) or CME103 (not in these notes)) - step set by [CS161](cs-courses.md#cs161) (CS note) (catalogue: "Prerequisites: discrete algorithms at the level of CS161; linear algebra at the level of Math51 or CME103.")*
      - [https://graphics.stanford.edu/courses/cs233-26-spring/](https://graphics.stanford.edu/courses/cs233-26-spring/) - Spring 2026 site
      - Stanford Online - [Geometric and Topological Data Analysis](https://online.stanford.edu/courses/cs233-geometric-and-topological-data-analysis)
      - Also in [math note](math-courses.md#cme251) (entry 197, under Mathematics for data and AI)

122. <a id="cs520"></a>**CS520**: Knowledge Graphs 📺🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - 2020: [https://web.stanford.edu/class/cs520/2020/](https://web.stanford.edu/class/cs520/2020/), YT [Playlist](https://www.youtube.com/playlist?list=PLDhh0lALedc7LC_5wpi5gDnPRnu1GSyRG)
      - 2021: [*https://web.stanford.edu/class/cs520/*](https://web.stanford.edu/class/cs520/) - YT [playlist](https://www.youtube.com/playlist?list=PLDhh0lALedc5paY4N3NRZ3j_ui9foL7Qc)

### ML systems

#### Route: systems for machine learning
*Comes after (example prerequisite chain): [CS106A](cs-courses.md#cs106a) → [CS106B](cs-courses.md#cs106b) → [CS107](cs-courses.md#cs107) → [CS110](cs-courses.md#cs110) (CS note, route "systems core"). Its first courses are step 5.*

123. <a id="cs153"></a>**CS153**: Frontier Systems 📺🌐
      - **Step 5** - *requires [CS110](cs-courses.md#cs110) (CS note) or [CS111](cs-courses.md#cs111) (CS note) (course site: "Prereqs CS110/111 (req) · CS155 (rec)")*
      - Recommended first: [CS155](cs-courses.md#cs155) (CS note) (course site)
      - [https://cs153.stanford.edu/](https://cs153.stanford.edu/)
      - Lecture playlist: [Spring 2026](https://www.youtube.com/playlist?list=PLoROMvodv4rN447WKQ5oz_YdYbS74M5IA) (14 videos)
      - Also in [CS note](cs-courses.md#cs153) (entry 48, under Systems)

124. <a id="cs229s"></a>**CS229S**: Systems for Machine Learning 🌐
      - **Step 6** - *requires [CS224N](#cs224n) or [CS229](#cs229) - step set by [CS229](#cs229) (catalogue: "Pre-req: CS224N or CS229.")*
      - [https://cs229s.stanford.edu/](https://cs229s.stanford.edu/)
      - Stanford Online - [Systems for Machine Learning](https://online.stanford.edu/courses/cs229s-systems-machine-learning)

125. <a id="cs329m"></a>**CS329M**: Machine Programming
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS329M) - seminar on automating software development: program synthesis and AI code generation; Autumn 2026 (in progress)

126. <a id="cs329s"></a>**CS329S**: Machine Learning Systems Design 🌐
      - **Step 6** - *requires [CS229](#cs229) or [CS230](#cs230) or [CS231N](#cs231n) or [CS224N](#cs224n) - step set by [CS229](#cs229) or [CS230](#cs230) or [CS231N](#cs231n) (catalogue: "Pre-requisites: At least one of the following; CS229, CS230, CS231N, CS224N or equivalent. Students should have a good understanding of machine learning algorithms and should be familiar with at least one framework such as TensorFlow, PyTorch, JAX.")*
      - Outside preparation: an ML framework (TensorFlow, PyTorch or JAX)
      - 2022: [https://stanford-cs329s.github.io/](https://stanford-cs329s.github.io/), [2021](https://stanford-cs329s.github.io/2021/syllabus.html)
      - [https://stanford-cs329s.github.io/syllabus.html](https://stanford-cs329s.github.io/syllabus.html)
      - Berkeley: [https://fullstackdeeplearning.com/](https://fullstackdeeplearning.com/)
      - Stanford Online - [Machine Learning Systems Design](https://online.stanford.edu/courses/cs329s-machine-learning-systems-design)

#### Route: hardware, inference and efficiency
*Comes after (example prerequisite chain): [CS106A](cs-courses.md#cs106a) → [CS106B](cs-courses.md#cs106b) → [CS107](cs-courses.md#cs107) (CS note, route "programming sequence"). Its first courses are step 4.*

127. <a id="cs217"></a>**CS217**: Hardware Accelerators for Machine Learning 🌐
      - **Step 6** - *requires [CS149](cs-courses.md#cs149) (CS note) or EE180 (not in these notes) - step set by [CS149](cs-courses.md#cs149) (CS note) (course site: "Prerequisites: CS 149 or EE 180. CS 229 is ideal, but not required.")*
      - Recommended first: [CS229](#cs229) (course site)
      - [https://cs217.stanford.edu/](https://cs217.stanford.edu/)
      - Stanford Online - [Hardware Accelerators for Machine Learning](https://online.stanford.edu/courses/cs217-hardware-accelerators-machine-learning)

128. <a id="cs329e"></a>**CS329E/EE292D**: Machine Learning on Embedded Systems 🌐
      - **Step 4** - *requires [CS107](cs-courses.md#cs107) (CS note) (catalogue: "Prerequisites: CS 107(required), CS 229 (recommended), CS 230 (recommended).")*
      - Recommended first: [CS229](#cs229) and [CS230](#cs230) (catalogue)
      - [https://ee292d.github.io/](https://ee292d.github.io/) - TinyML
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS329E) - last offered Spring 2025
      - Also in [CS note](cs-courses.md#ee292d) (entry 54, under Raspberry Pi systems)
      - Courses numbered EE292 (every EE292 course in Explore Courses, 2021-22 to 2026-27):
          - **EE292A**: Electronic Design Automation (EDA) and Machine Learning Hardware - not in this note - latest catalogue offering Winter 2027 (scheduled)
          - **EE292B**: AI-Boosted Digital System Design - not in this note - latest catalogue offering Spring 2026
          - **EE292C**: Chemical Vapor Deposition and Epitaxy for Integrated Circuits and Nanostructures - not in this note - latest catalogue offering Spring 2027 (scheduled)
          - **EE292D**: Machine Learning on Embedded Systems - this entry - latest catalogue offering Spring 2025
          - **EE292E**: Seminar Series for Image Systems Engineering - not in this note - latest catalogue offering Spring 2026
          - **EE292F**: Image Processing of Fine Art - not in this note - latest catalogue offering Spring 2025
          - **EE292G**: Piezoelectric MEMS for Sensing, RF, and Power Management - not in this note - latest catalogue offering Spring 2026
          - **EE292H**: Engineering, Entrepreneurship & Climate Change - not in this note - latest catalogue offering Winter 2025
          - **EE292I**: Insanely Great Products: How do they get built? - not in this note - latest catalogue offering Spring 2027 (scheduled)
          - **EE292J**: Designing for Authenticity - not in this note - latest catalogue offering Spring 2026
          - **EE292K**: Insanely Great Products: Building YOU! - not in this note - latest catalogue offering Spring 2027 (scheduled)
          - **EE292L**: Computational Electromagnetics - not in this note - latest catalogue offering Winter 2027 (scheduled)
          - **[EE292M](#ee292m)**: AI-Augmented Research and Development: Foundations and Practice - entry 166, under Applications and other - latest catalogue offering Autumn 2026
          - **EE292N**: Modern Semiconductor Fabrication and Manufacturing Seminar - not in this note - latest catalogue offering Spring 2027 (scheduled)
          - **EE292P**: Atoms, Bits, and National Interest (ABNI) - not in this note - latest catalogue offering Winter 2027 (scheduled)
          - **EE292Q**: 3D+ Imaging Sensors - not in this note - latest catalogue offering Spring 2023
          - **[EE292R](#ee292r)**: AI and Data for Science - entry 167, under Applications and other - latest catalogue offering Spring 2027 (scheduled)
          - **EE292S**: Understanding the Sensors in your Smartphone - not in this note - latest catalogue offering Autumn 2024
          - **EE292T**: SmartGrids and Advanced Power Systems Seminar - not in this note - latest catalogue offering Spring 2027 (scheduled)
          - **EE292X**: Battery Systems for Transportation and Grid Services - not in this note - catalogue entry found; offering not established
          - **EE292Y**: Software Techniques for Emerging Hardware Platforms - not in this note - latest catalogue offering Autumn 2023

129. <a id="ee269"></a>**EE269**: Quantization and Signal Processing for AI 🌐
      - **Unplaced** - *prerequisite chain unresolved: requires EE102A (not in these notes) and EE102B (not in these notes) and [EE178](math-courses.md#ee178) (math note) (course site: "Prerequisites: Exposure to signals and systems (EE 102A and EE 102B or equivalent), basic probability (EE 178 or equivalent), basic programming skills (Matlab), familiarity with linear algebra (EE 103 and EE 178 are recommended).")*
      - Outside preparation: basic programming (Matlab); linear algebra
      - Recommended first: EE103 (not in these notes) (course site)
      - [https://web.stanford.edu/class/ee269/](https://web.stanford.edu/class/ee269/) - site title: Signal Processing and Quantization for Machine Learning
      - Stanford Online - [Quantization and Signal Processing for AI](https://online.stanford.edu/courses/ee269-quantization-and-signal-processing-ai)

130. <a id="cs349d"></a>**CS349D**: AI Inference Infrastructure (formerly Compound AI Systems) 🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://cs349d.stanford.edu](https://cs349d.stanford.edu) - research seminar on systems built from models, retrievers and tools (Kozyrakis)
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS349D) - Spring 2026, next Spring 2027
      - Courses numbered CS349 (every CS349 course in Explore Courses, 2021-22 to 2026-27):
          - **CS349**: Topics in Programming Systems - not in this note - catalogue entry found; offering not established
          - **CS349D**: AI Inference Infrastructure - this entry - latest catalogue offering Spring 2027 (scheduled)
          - **[CS349E](#cs349e)**: Efficient ML Inference at Scale - entry 131, under ML systems - latest catalogue offering Autumn 2026
          - **CS349F**: Fabric Architectures For AI Systems - not in this note - latest catalogue offering Autumn 2026
          - **CS349G**: Selected Reading of Ph.D. Dissertations - not in this note - catalogue entry found; offering not established
          - **[CS349H](cs-courses.md#cs349h)**: Software Techniques for Emerging Hardware Platforms - in the [CS note](cs-courses.md#cs349h) - latest catalogue offering Autumn 2026
          - **CS349M**: Machine Learning for Software Engineering - not in this note - latest catalogue offering Spring 2022
          - **CS349T**: Project Lab: Video and Audio Technology for Live Theater in the Age of COVID - not in this note - catalogue entry found; offering not established

131. <a id="cs349e"></a>**CS349E/EE339**: Efficient ML Inference at Scale 🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://cs349e.github.io/](https://cs349e.github.io/) - new; large-scale disaggregated inference serving: architecture, algorithms, systems and kernels
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS349E) - Autumn 2026 (in progress)

### AI safety, ethics and governance

#### Route: first courses: impact, ethics and safety

132. <a id="cs22a"></a>**CS22A**: The Social & Economic Impact of Artificial Intelligence 🌐
      - **Step 1, starting point** *(catalogue: "This lecture course offers a non-technical exploration ... No programming or prior technical knowledge is required.")*
      - [https://cs22a.stanford.edu](https://cs22a.stanford.edu) - 1 unit; cross-listed as INTLPOL200, SYMSYS122
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS22A) - Winter 2027

133. <a id="cs120"></a>**CS120**: Introduction to AI Safety 🌐
      - **Step 1, starting point** *(catalogue: "This course has no official requirements, although we recommend some knowledge about machine learning and statistics")*
      - Outside preparation: some machine learning and statistics (recommended)
      - [https://web.stanford.edu/class/cs120/](https://web.stanford.edu/class/cs120/) (Autumn, Max Lamparth)
      - Listed by the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html)

134. <a id="cs281"></a>**CS281**: Ethics of Artificial Intelligence 🌐
      - **Step 6** - *requires [CS229](#cs229) (catalogue: "CS229 or equivalent classes or experience. [Course site: Basic knowledge about machine learning from at least one of CS 221, 228, 229 or 230, or equivalent experience.]")*
      - [https://stanfordaiethics.github.io/](https://stanfordaiethics.github.io/) (Spring, Carlos Guestrin)
      - Listed by the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html)

135. <a id="cs283"></a>**CS283/LAW4052**: Governing Artificial Intelligence: Law, Policy, and Institutions 🌐
      - **Step 1, starting point** *(catalogue: "The course is designed both for students who want a survey of the field and lack any technical knowledge ... Technical knowledge or familiarity with AI is not a prerequisite. [Course site: There are no prerequisites.]")*
      - [course site](https://cs-ai-governance.github.io/cs-283-website/) (Autumn; Nate Persily, Rob Reich, Anka Reuel, Sanmi Koyejo)
      - Listed by the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html)

136. <a id="cs521"></a>**CS521**: Seminar on AI Safety 📺🌐
      - **Step 1, starting point** *(catalogue: "Prerequisites: There are no official prerequisites but an introductory course in artificial intelligence is recommended.")*
      - Outside preparation: an introductory AI course (recommended)
      - [https://cs521.stanford.edu/](https://cs521.stanford.edu/) (Spring, Duncan Eddy)
      - [AI Safety Seminar playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rNtnS3JSRRZzLWQo2dd6XNs) (8 videos)
      - Listed by the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html)

137. <a id="psyc248"></a>**PSYC248**: AI's Psyche and Psych
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://www.stanfordbrainstorm.com/courses](https://www.stanfordbrainstorm.com/courses) (Winter, Nina Vasan)
      - Listed by the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html)

#### Route: fairness, security and measurement
*Comes after (example prerequisite chains): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS161](cs-courses.md#cs161) (CS note, route "algorithms"); [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS229](#cs229) (route "first AI and machine learning courses"). Its first courses are step 6.*

138. <a id="cs253"></a>**CS253**: Securing AI Systems
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - Stanford Online - [Securing AI Systems](https://online.stanford.edu/courses/cs253-securing-ai-systems)

139. <a id="cs256"></a>**CS256**: Algorithmic Fairness
      - **Step 6** - *requires [CS161](cs-courses.md#cs161) (CS note) (catalogue: "Prerequisites: CS 161. I will be assuming some mathematical maturity, CS 154 is recommended.")*
      - Outside preparation: mathematical maturity
      - Recommended first: [CS154](cs-courses.md#cs154) (CS note) (catalogue)
      - Stanford Online - [Algorithmic Fairness](https://online.stanford.edu/courses/cs256-algorithmic-fairness)

140. <a id="cs321m"></a>**CS321M**: AI Measurement Science 📺🌐
      - **Step 6** - *requires ([CS221](#cs221) or [CS229](#cs229) or [CS230](#cs230) or [CS224N](#cs224n)) and [CS109](#cs109) and ([MATH51](#math51) or [CME100](math-courses.md#cme100) (math note)) - step set by [CS229](#cs229) or [CS230](#cs230) (course site: "Prerequisites : Machine Learning (e.g., CS 221, CS 229, CS 230, CS 224N) Probability & Statistics (e.g., CS 109 or equivalent) Linear Algebra & Calculus (e.g., MATH 51, CME 100) Proficiency in Python")*
      - Outside preparation: Python
      - [https://web.stanford.edu/class/cs321m/](https://web.stanford.edu/class/cs321m/)
      - Lecture playlist: [Spring 2026](https://www.youtube.com/playlist?list=PLoROMvodv4rPqbrESBdRYcC5BmGAEi4pg)
      - Stanford Online - [AI Measurement Science](https://online.stanford.edu/courses/cs321m-ai-measurement-science)

141. <a id="cs329t"></a>**CS329T**: Trustworthy Machine Learning 🌐
      - **Step 6** - *requires [CS229](#cs229) and ([CS230](#cs230) or [CS231N](#cs231n)) (catalogue: "Prerequisites: CS229 or similar introductory Python-based ML class; knowledge of deep learning such as CS230, CS231N; familiarity with ML frameworks in Python (scikit-learn, Keras) assumed.")*
      - Outside preparation: ML frameworks in Python
      - [https://web.stanford.edu/class/cs329t/](https://web.stanford.edu/class/cs329t/)
      - Spring 2022: [https://web.stanford.edu/class/cs329t/syllabus.html](https://web.stanford.edu/class/cs329t/syllabus.html)
      - Spring 2021: [https://web.stanford.edu/class/cs329t/2021/cs329T_2021.html](https://web.stanford.edu/class/cs329t/2021/cs329T_2021.html) (dead as of 2026-11-12)

142. <a id="csre323"></a>**CSRE323/BMDS223**: Deploying and Evaluating Fair AI in Healthcare
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Explore Courses: BMDS 223](https://explorecourses.stanford.edu/search?q=BMDS223) (Spring 2027, Tina Hernandez-Boussard)
      - Listed by the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html)
      - Courses numbered CSRE323 (every CSRE323 course in Explore Courses, 2021-22 to 2026-27):
          - **CSRE323**: Deploying and Evaluating Fair AI in Healthcare - this entry - latest catalogue offering Spring 2027 (scheduled)
          - **CSRE323A**: Humanizing Research - not in this note - latest catalogue offering Autumn 2026

143. <a id="mse330"></a>**MS&E330/STATS357**: Reliability and Validity in Artificial Intelligence
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=MS%26E330) - evaluation and benchmarking, validity, distribution shift, predictive inference, AI-as-scientist (Zrnic); Spring 2026, next Winter 2027

#### Route: safety-critical autonomy and validation
*Also see **AA228V/CS238V** Validation of Safety Critical Systems and **AA120Q** Building Trust in Autonomy, listed in the route "Kochenderfer sequence" in "Reinforcement learning, decision making and agents".*
*Comes after (example prerequisite chains): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS161](cs-courses.md#cs161) → [CS221](#cs221) (route "first AI and machine learning courses"); [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [MATH51](#math51) → [MATH113](math-courses.md#math113) → [CME307](math-courses.md#cme307) (math note, route "convex and continuous optimization"). Its first courses are step 7.*

144. <a id="mse318"></a>**MS&E318**: Safe and Constrained AI
      - **Step 7** - *requires [CME307](math-courses.md#cme307) (math note) or [EE364A](#ee364a) - step set by [CME307](math-courses.md#cme307) (math note) (catalogue: "Prerequisites: optimization at the level of CME 307 or EE 364a.")*
      - web.stanford.edu/class/msande318 hosts an older, unrelated optimization course
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=MS%26E318) - PhD seminar on algorithms that enforce hard constraints in ML, reinforcement learning and generative AI; Winter 2026

145. <a id="cs333"></a>**CS333**: Safe and Interactive Robotics 🌐
      - **Step 7** (placed by recommended preparation) - *recommended first: [CS221](#cs221) and [CS229](#cs229) - step set by [CS221](#cs221) (catalogue: "Recommended: Introductory course in AI (CS 221) and Machine Learning (CS 229).")*
      - [https://dorsa.fyi/cs333/](https://dorsa.fyi/cs333/) (Winter, Dorsa Sadigh)
      - Listed by the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html)

146. <a id="aa276"></a>**AA276**: Principles of Safety-Critical Autonomy
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=AA276) - safety assurance for learning-enabled physical and autonomous systems (Bansal); Spring 2026, next Spring 2027

#### Route: alignment

147. <a id="cs338"></a>**CS338/MS&E338**: Aligning Superintelligence 🌐
      - **Unplaced** - *no required prerequisite stated (catalogue: "Prerequisites: one graduate-level machine learning course and one course that studies agents (e.g., AI, RL, decision analysis, economics).")*
      - Outside preparation: one graduate-level machine learning course and one course that studies agents (AI, RL, decision analysis or economics)
      - [https://web.stanford.edu/class/msande338](https://web.stanford.edu/class/msande338) - new in 2025-26; a technical treatment of making a much-smarter-than-human AI act on its creator's intent (Van Roy)
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS338) - Spring 2026, next Spring 2027; needs a graduate ML course and a course that studies agents (AI, RL, decision analysis or economics)

148. <a id="cs362"></a>**CS362**: Research in AI Alignment
      - **Unplaced** - *no required prerequisite stated (catalogue: "Therefore this course requires research experience, preferably using mathematical and programming tools (e.g. Python, PyTorch, calculus), and is a graduate level course, open to advanced undergraduates.")*
      - Outside preparation: research experience; Python, PyTorch, calculus; technical familiarity with language models and RL
      - Listed by the [Center for Automated Reasoning](https://centaur.stanford.edu/courses.html)
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS362) - Spring 2023, Autumn 2024

### Interpretability

#### Route: interpretability
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS124](#cs124) → [CS224N](#cs224n) (route "first NLP courses"). Its first courses are step 7.*

149. <a id="cs221m"></a>**CS221M**: Mechanistic Interpretability 🌐
      - **Step 7** (placed by recommended preparation) - *recommended first: [CS224N](#cs224n) or [CS224U](#cs224u) - step set by [CS224N](#cs224n) (Stanford Bulletin)*
      - [https://cs221m.github.io/](https://cs221m.github.io/) - first taught Spring 2026 by Thomas Icard, with Atticus Geiger (Goodfire): 5 weeks of notebook-guided lectures, 4 weeks of guest lectures, 1 week of final presentations. Students reimplement and present the key results of a recent mech-interp paper
      - Topics: probing, steering, causal abstraction, sparse autoencoders - with an emphasis on causal methods and large language models
      - Lecture notebooks and materials: [github.com/rkapur102/cs221m-course](https://github.com/rkapur102/cs221m-course)
      - [Stanford Bulletin](https://bulletin.stanford.edu/courses/2280031) - 3 units, letter or CR/NC; [Explore Courses](https://explorecourses.stanford.edu/search?q=CS221M) lists it again for Spring 2027

150. <a id="psych239"></a>**PSYCH239**: Do Language Models Have Mental States
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=PSYCH239) - new; philosophy of mind plus papers on LLM internal representations (Goodman); Spring 2027

151. <a id="linguist282"></a>**LINGUIST282/182**: Foundation Models and Linguistic Theory
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=LINGUIST282) - new; foundation models as tools for linguistic theory, with behavioural evaluations and interpretability (Potts); Spring 2027

152. <a id="appphys293"></a>**APPPHYS293/PSYCH242**: A Modern Explainable AI Approach to Theoretical Neuroscience
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - On the 2026-27 BS AI track program sheet
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=APPPHYS293) - interpretability tools shared by AI and neuroscience for large nonlinear networks (Ganguli); Autumn 2026 (in progress)

153. Machine Learning Explainability Workshop 📺
      - **Unplaced** - *not a Stanford catalogue course, so there are no prerequisites to place it*
      - Stanford Online channel - [playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rPh6wa6PGcHH6vMG9sEIPxL) (5 lessons)

### Applications and other

#### Route: AI and society

154. <a id="symsys1"></a>**SYMSYS1**: Minds and Machines 🌐
      - **Step 1, starting point** *(catalogue: "The course material and presentation will be at an introductory level, without prerequisites.")*
      - [2019 course page](https://web.stanford.edu/~paulsko/symsys2019.html) - archived schedule and reading list; current offerings run through Canvas
      - Stanford Online - [Minds and Machines](https://online.stanford.edu/courses/symsys1-minds-and-machines)
      - Courses numbered SYMSYS1 (every SYMSYS1 course in Explore Courses, 2021-22 to 2026-27):
          - **SYMSYS1**: Minds and Machines - this entry - latest catalogue offering Summer 2027 (scheduled)
          - **SYMSYS1P**: A Practical Introduction to Symbolic Systems - not in this note - catalogue entry found; offering not established

155. <a id="cs139"></a>**CS139**: Human-Centered AI
      - **Step 1, assumed starting point** - *no prerequisite course is stated for this undergraduate course, so none is assumed (nothing found in the catalogue or on a course site)*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS139) - mental models of AI systems and design guidelines (Norvig); Autumn 2025, next Winter 2027

156. <a id="cs193t"></a>**CS193T**: Thinking with AI: Strategies for Effective and Ethical Human-AI Collaboration 📺🌐
      - **Step 1, starting point** *(catalogue: "No prior experience or technical knowledge is required.")*
      - [https://web.stanford.edu/class/cs193t/](https://web.stanford.edu/class/cs193t/)
      - Lecture playlist: [Autumn 2026](https://www.youtube.com/playlist?list=PLDrJO3v_iAZY) (7 videos so far)
      - Stanford Online - [Thinking with AI: Strategies for Effective and Ethical Human-AI Collaboration](https://online.stanford.edu/courses/cs193t-thinking-ai-strategies-effective-and-ethical-human-ai-collaboration)
      - Courses numbered CS193 (every CS193 course in Explore Courses, 2021-22 to 2026-27):
          - **[CS193A](cs-courses.md#cs193a)**: Android Programming - in the [CS note](cs-courses.md#cs193a) - catalogue entry found; offering not established
          - **[CS193C](cs-courses.md#cs193c)**: Client-Side Internet Technologies - in the [CS note](cs-courses.md#cs193c) - latest catalogue offering Summer 2025
          - **[CS193P](cs-courses.md#cs193p)**: iOS Application Development - in the [CS note](cs-courses.md#cs193p) - latest catalogue offering Spring 2027 (scheduled)
          - **CS193Q**: Introduction to Python Programming - not in this note - latest catalogue offering Autumn 2026
          - **CS193T**: Thinking with AI: Strategies for Effective and Ethical Human-AI Collaboration - this entry - latest catalogue offering Winter 2027 (scheduled)
          - **CS193U**: Video Game Development in C++ and Unreal Engine - not in this note - catalogue entry found; offering not established
          - **CS193V**: Effective Vibecoding - not in this note - latest catalogue offering Winter 2027 (scheduled)
          - **CS193X**: Web Programming Fundamentals - not in this note - latest catalogue offering Spring 2023

157. <a id="mse233"></a>**MS&E233**: Game Theory, Data Science and AI
      - **Unplaced** - *no required prerequisite stated (catalogue: "Prerequisites include mathematical maturity in probability, statistics, optimization, linear algebra, and calculus.")*
      - Outside preparation: mathematical maturity in probability, statistics, optimization, linear algebra, calculus
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=MS%26E233) - last offered Spring 2026

158. <a id="mse435"></a>**MS&E435**: Economics of the AI Supercycle 📺🌐
      - **Step 1, starting point** *(catalogue: "No engineering or finance background is required; curiosity and debate are recommended.")*
      - [https://mse435.stanford.edu/](https://mse435.stanford.edu/) - seminar on the economics of each layer of the AI stack, with a practitioner guest each week; Spring 2026, instructor Apoorv Agrawal
      - [Course materials](https://mse435.stanford.edu/materials.html) - nine weekly sessions, each with its lecture recording and reading links
      - [AI Compute Demand](https://mse435.stanford.edu/ai-compute-demand.html) - interactive bottleneck calculator built on Epoch AI data
      - Lecture playlist: [Spring 2026](https://www.youtube.com/playlist?list=PLoROMvodv4rOAe_DtQYOCKy6_x3irEYV1) (9 videos)

159. <a id="educ234"></a>**EDUC234/PSYCH240A**: Curiosity in Artificial Intelligence
      - **Unplaced** - *no required prerequisite stated (catalogue: "Prerequisites: python familiarity and practical data science (e.g. sklearn or R).")*
      - Outside preparation: Python; practical data science (sklearn or R)
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=EDUC234) - Spring 2027
      - Courses numbered EDUC234 (every EDUC234 course in Explore Courses, 2021-22 to 2026-27):
          - **EDUC234**: Curiosity in Artificial Intelligence - this entry - latest catalogue offering Spring 2027 (scheduled)
          - **EDUC234A**: Interactive and Embodied Learning - not in this note - latest catalogue offering Winter 2027 (scheduled)
      - Courses numbered PSYCH240 (every PSYCH240 course in Explore Courses, 2021-22 to 2026-27):
          - **PSYCH240**: Big Questions About Small Brains - not in this note - latest catalogue offering Spring 2027 (scheduled)
          - **PSYCH240A**: Curiosity in Artificial Intelligence - this entry - latest catalogue offering Spring 2027 (scheduled)

160. <a id="econ295"></a>**ECON295/CS323**: The AI Awakening: Implications for the Economy and Society 📺🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Stanford Digital Economy Lab course page](https://digitaleconomy.stanford.edu/about/education/the-ai-awakening-implications-for-the-economy-and-society/) - led by Erik Brynjolfsson; past syllabi are posted there
      - Lecture playlist: [2024](https://www.youtube.com/playlist?list=PLoROMvodv4rN1Xruk6giv3dapv0WIdz68) (5 videos)

161. <a id="cs398"></a>**CS398**: Computational Education 🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://web.stanford.edu/class/cs398/](https://web.stanford.edu/class/cs398/)

#### Route: science, engineering and mathematics
*Comes after (example prerequisite chain): [CS106A](cs-courses.md#cs106a) (CS note, route "programming sequence"). Its first courses are step 2.*

162. <a id="math182"></a>**MATH182**: Machine Learning for Mathematics
      - **Step 2** - *requires [MATH117](math-courses.md#math117) (math note) or [MATH122](math-courses.md#math122) (math note) or [MATH147](math-courses.md#math147) (math note) or [MATH154](math-courses.md#math154) (math note) or [MATH155](math-courses.md#math155) (math note) or [MATH158](math-courses.md#math158) (math note) or [MATH173](math-courses.md#math173) (math note) or [CS106A](cs-courses.md#cs106a) (CS note) - step set by [CS106A](cs-courses.md#cs106a) (CS note) (Math department flowchart: "Prerequisite: letter grade of a at least a B in one of the following: MATH 117, Math 122, Math 147, Math 154, Math 155, Math 158, Math 173, or CS 106A (minimum grade B)")*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=MATH182) - new; Winter 2027
      - Also in [math note](math-courses.md#math182) (entry 196, under Mathematics for data and AI)

163. <a id="cme215"></a>**CME215**: Machine Learning and the Physical Sciences
      - **Step 6** (placed by recommended preparation) - *recommended first: [MATH21](math-courses.md#math21) (math note) and ([MATH53](math-courses.md#math53) (math note) or PHYSICS111 (not in these notes)) - step set by [MATH53](math-courses.md#math53) (math note) (catalogue: "Recommended Prerequisite: Calculus (e.g. Math 21), Differential Equations (e.g. MATH 53 or PHYSICS 111) or equivalents. CME 215 is only open to graduate students.")*
      - Outside preparation: graduate standing
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CME215) - cross-listed as GEOPHYS148/248; Spring 2027

164. <a id="aa219"></a>**AA219**: Physics-informed AI/ML for Engineering
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - Stanford Online - [Physics-informed AI/ML for Engineering](https://online.stanford.edu/courses/aa219-physics-informed-aiml-engineering)

165. <a id="cs259q"></a>**CS259Q**: Quantum Computing 🌐
      - **Unplaced** - *no required prerequisite stated (catalogue: "Prerequisites: Knowledge of linear algebra & discrete probability, and knowledge of algorithms OR quantum mechanics (or both)")*
      - Outside preparation: linear algebra and discrete probability; algorithms or quantum mechanics
      - [https://web.stanford.edu/class/cs259q/](https://web.stanford.edu/class/cs259q/)
      - Stanford Online - [Quantum Computing](https://online.stanford.edu/courses/cs259q-quantum-computing)
      - Also in [CS note](cs-courses.md#cs259q) (entry 29, under Theory)

166. <a id="ee292m"></a>**EE292M**: AI-Augmented Research and Development: Foundations and Practice
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - Outside preparation: git/GitHub, Docker, Make and a coding agent
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=EE292M) - Autumn 2026 (in progress)

167. <a id="ee292r"></a>**EE292R**: AI and Data for Science 📺🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://marlowe-research.stanford.edu/events/ai4science/](https://marlowe-research.stanford.edu/events/ai4science/) - weekly seminar page with the speaker list
      - Lecture playlist: [Autumn 2026](https://www.youtube.com/playlist?list=PLYiycvG2rxJ0) (4 videos so far)

168. <a id="cs524"></a>**CS524**: AI for Science 🌐
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [https://web.stanford.edu/class/cs524/](https://web.stanford.edu/class/cs524/) - graduate seminar on machine learning in scientific discovery (proteins, materials, plasma); last offered Autumn 2025

#### Route: mind and brain
*Comes after (example prerequisite chain): [MATH19](math-courses.md#math19) → [MATH20](math-courses.md#math20) → [MATH21](math-courses.md#math21) → [CS109](#cs109) → [CS229](#cs229) (route "first AI and machine learning courses"). Its first courses are step 6.*

169. <a id="cs375"></a>**CS375**: Large Scale Neural Network Modules for Neuroscience 🌐
      - **Step 6** (placed by recommended preparation) - *recommended first: [CS229](#cs229) or [CS230](#cs230) or [CS231N](#cs231n) or [CS234](#cs234) or [CS236](#cs236) or [CS330](#cs330) - step set by [CS229](#cs229) or [CS230](#cs230) or [CS231N](#cs231n) (catalogue: "Some meaningful background in modern neural networks is highly advised (e.g. CS229, CS230, CS231n, CS234, CS236, CS 330), but formal preparation in cognitive science or neuroscience is not needed (we will provide this).")*
      - Outside preparation: background in modern neural networks (highly advised)
      - [http://cs375.stanford.edu/](http://cs375.stanford.edu/)
      - [GitHub - neuroailab/cs375: Course Repository for CS375 (Large Scale Neural Network Modules for Neuroscience)](https://github.com/neuroailab/cs375/tree/master)

170. <a id="psych209"></a>**PSYCH209**: Neural Network Models of Cognition
      - **Unplaced** - *no required prerequisite stated (catalogue: "Prerequisites: computer programming in python, familiarity with differential equations, linear algebra and probability theory, and two or more courses in cognition, cognitive development or cognitive/systems neuroscience.  Instructor consent required.")*
      - Outside preparation: Python; differential equations, linear algebra, probability; two or more cognition/neuroscience courses; instructor consent
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=PSYCH209) - neural-network models of cognition and development; last offered Winter 2026; on the 2026-27 MS AI specialization and BS AI track program sheets

#### Route: health and biomedicine

171. <a id="cs273b"></a>**CS273B**: Deep Learning in Genomics and Biomedicine
      - **Step 6** - *requires [CS109](#cs109) and [CS229](#cs229) - step set by [CS229](#cs229) (catalogue: "Prerequisites: College calculus, linear algebra, basic probability and statistics such as CS 109, and basic machine learning such as CS 229. No prior knowledge of genomics is necessary.")*
      - Outside preparation: college calculus; linear algebra
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS273B) - cross-listed as BMDS273, GENE236 (Zou); Spring 2026, next Spring 2027; on the 2026-27 MS AI specialization program sheet
      - Courses numbered CS273 (every CS273 course in Explore Courses, 2021-22 to 2026-27):
          - **CS273A**: The Human Genome Source Code - not in this note - catalogue entry found; offering not established
          - **CS273B**: Deep Learning in Genomics and Biomedicine - this entry - latest catalogue offering Spring 2027 (scheduled)
          - **CS273C**: Cloud Computing for Biology and Healthcare - not in this note - latest catalogue offering Spring 2027 (scheduled)
          - **[CS273D](#cs273d)**: Generalization and Causality in Biohealth - entry 172, under Applications and other - latest catalogue offering Spring 2027 (scheduled)

172. <a id="cs273d"></a>**CS273D/STATS354**: Generalization and Causality in Biohealth
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS273D) - new; why biohealth models fail to transfer across sites and populations, and causal fixes (Fox); Spring 2026, next Spring 2027

173. <a id="cs277"></a>**CS277/BMDS271**: Foundation Models for Healthcare 🌐
      - **Step 6** - *requires [CS229](#cs229) or [CS231N](#cs231n) or [CS224N](#cs224n) - step set by [CS229](#cs229) or [CS231N](#cs231n) (catalogue: "Prerequisites: Familiarity with machine learning principles at the level of CS 229, 231N, or 224N")*
      - [https://cs277.stanford.edu](https://cs277.stanford.edu) - generative and self-supervised foundation models in medicine
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS277) - Winter 2026, next Winter 2027

174. <a id="cs286"></a>**CS286/BMDS276**: Advanced Topics in Computer Vision and Biomedicine
      - **Step 6** - *requires [CS231N](#cs231n) or BIODS220 (not in these notes) - step set by [CS231N](#cs231n) (catalogue: "This course is considered an advanced course and students should be comfortable with deep learning and computer vision at the level of CS231N or BIODS220.")*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS286) - cutting-edge vision model families applied in biomedicine (Yeung); Autumn 2026 (in progress)

175. <a id="cs287"></a>**CS287/BMDS218**: Data Centric AI for Healthcare
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS287) - how clinical data generation shapes trustworthy ML; Winter 2026, next Winter 2027

176. <a id="cs522"></a>**CS522**: Seminar in Artificial Intelligence in Healthcare 🌐
      - **Step 1, starting point** *(catalogue: "We highly encourage students of all backgrounds to enroll (no AI/healthcare background necessary).")*
      - [https://stanfordstudentsbiodesign.squarespace.com/cs-522](https://stanfordstudentsbiodesign.squarespace.com/cs-522) - current home; past speakers at [shift.stanford.edu/healthai](https://shift.stanford.edu/healthai/) (site unreachable when checked 2026-11-12)
      - Stanford Online - [Seminar in Artificial Intelligence in Healthcare](https://online.stanford.edu/courses/cs522-seminar-artificial-intelligence-healthcare)

### Seminars, workshops and talk series

#### Route: seminars, workshops and talk series

177. <a id="ee380"></a>**EE380**: Colloquium on Computer Systems 📺
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - Stanford Online channel - [playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rMWw6rRoeSpkiseTHzWj6vu) (325 videos); only partly AI

178. <a id="cs545"></a>**CS545**: Information and Data Analytics Seminar 📺
      - **Unplaced** - *no prerequisite found in the catalogue or on a course site*
      - Course code as given in the playlist title; not found in Explore Courses for 2021-27
      - Stanford Online channel - [playlist](https://www.youtube.com/playlist?list=PLoROMvodv4rO6w46MvMAiPAh7lfOhEIV7) (5 videos)

179. Stanford MLSys Seminar Series 🌐
      - **Unplaced** - *not a Stanford catalogue course, so there are no prerequisites to place it*
      - [https://mlsys.stanford.edu/](https://mlsys.stanford.edu/)
      - Taken for credit as CS528: Machine Learning Systems Seminar - [Explore Courses catalogue](https://explorecourses.stanford.edu/search?q=CS528), last offered Autumn 2024

180. HAI Research Seminars 📺
      - **Unplaced** - *not a Stanford catalogue course, so there are no prerequisites to place it*
      - Stanford HAI channel - [playlist](https://www.youtube.com/playlist?list=PLYLBSCrrqNXwv7g14r4mP7DHPXN1h96Ok) (115 videos)

181. Stanford OVAL Workshop 📺
      - **Unplaced** - *not a Stanford catalogue course, so there are no prerequisites to place it*
      - LLM agents, from Monica Lam's Open Virtual Assistant Lab - Stanford HAI channel [playlist](https://www.youtube.com/playlist?list=PLYLBSCrrqNXy8ZYaAnOLaTR7rCpGeM-bQ) (17 videos)

182. 2026 Conference on Physics and AI 📺
      - **Unplaced** - *not a Stanford catalogue course, so there are no prerequisites to place it*
      - Stanford HAI channel - [playlist](https://www.youtube.com/playlist?list=PLYLBSCrrqNXwkVgUzHusgyRSuJWJz6HEs) (20 talks)

---

## Finding new courses: the Explore Courses XML view

Added 2026-11-12. This is how the 69 courses added that day (CS221M, CS338, CS349E and the rest) were found and checked. [Explore Courses](https://explorecourses.stanford.edu/) is Stanford's official course catalogue. Besides its normal pages it has a plain XML view, which is far easier to search and parse than the HTML.

- **URL pattern:** `https://explorecourses.stanford.edu/search?view=xml-20200810&academicYear=20262027&q=CS338`
    - `view=xml-20200810` is the current version. The older `xml-20140630` still works but marks itself `<deprecated>true</deprecated>`.
    - `academicYear` runs both years together: `20262027` is 2026-27. Leave it empty for the current year.
    - `q` is a course code with no space (`CS338`) or a keyword (`interpretability`). Escape `&` as `%26`: `MS%26E319`.
- **What each `<course>` gives you:**
    - `subject` and `code`
    - `title`, with cross-listings in brackets, for example *Aligning Superintelligence (MS&E 338)*
    - `description`, units, grading and instructors
    - `<sections>`, whose `<term>` values (`2026-2027 Spring`) show when it's scheduled. A course with no terms is in the catalogue but not scheduled that year; to find when it last ran, query earlier years one at a time.
- **Gotchas:**
    - A code search also returns cross-listed partners and courses whose text mentions the code. Match `subject` + `code` exactly; don't take the first result.
    - Keyword search is very loose. `alignment` returns about 50 courses, including Pilates and theatre. Filtering by department, as the script below does, cuts that to 9. `interpretability` is cleaner: 8 results, CS221M among them.
    - New AI courses are often listed first in other departments (MS&E, STATS, APPPHYS, LINGUIST, PSYCH). Searching CS alone misses CS338/MS&E338, CS288/MS&E228 and others.
- **How the 2026-11-12 sweep worked:**
    1. Keyword searches across all departments: machine learning, deep learning, LLM, alignment, interpretability, robotics, reinforcement learning, agents, causal and so on.
    2. For each candidate, a code lookup for title and terms, year by year back to 2021-22.
    3. A check of each course website.
    4. Also checked: the 2026-27 MS AI specialization and BS AI track program sheets (PDFs on cs.stanford.edu).

#### Lookup script (Python 3, no dependencies)

```python
# ec.py - look up Stanford courses in Explore Courses (XML view)
# usage: python3 ec.py CS221M "MS&E338" interpretability
import sys, urllib.parse, urllib.request, xml.etree.ElementTree as ET

YEAR = "20262027"  # academic year, both years run together; "" = current year
SUBJECTS = {"CS", "MS&E", "STATS", "EE", "CME", "AA", "ME", "APPPHYS", "LINGUIST",
            "PSYCH", "BMDS", "BIODS", "MATH", "SYMSYS", "PHIL"}  # set() = all departments
for q in sys.argv[1:]:
    url = "https://explorecourses.stanford.edu/search?" + urllib.parse.urlencode(
        {"view": "xml-20200810", "academicYear": YEAR, "q": q})
    root = ET.fromstring(urllib.request.urlopen(url, timeout=30).read())
    for c in root.iter("course"):
        if SUBJECTS and c.findtext("subject") not in SUBJECTS:
            continue
        terms = sorted({t.text for t in c.iter("term") if t.text})
        print(f'{c.findtext("subject")} {c.findtext("code")}: {c.findtext("title")}'
              f' | {", ".join(terms) or "not scheduled this year"}')
```
Example: `python3 ec.py CS221M "MS&E338" interpretability` prints one line per course: code, title (with cross-listings) and 2026-27 terms.

---

## Stanford Online programs

- Stanford Online AI [courses](https://online.stanford.edu/explore?filter%5B0%5D=topic%3A1054&filter%5B1%5D=type%3Acourse)
    - [artificial-intelligence-professional-program](https://online.stanford.edu/programs/artificial-intelligence-professional-program) (XCS??? code), $1750 ea. (now $2,045 - see [Stanford Online updates - 2026-11-09](#stanford-online-updates---2026-11-09)) - [faqs](https://online.stanford.edu/artificial-intelligence-professional-program-faqs)

SCPD AI Graduate Certificate - [CE0020](https://online.stanford.edu/programs/artificial-intelligence-graduate-program) -  4 courses @ $5000 ea. (now $21,086 - $25,952 for all four - see [Stanford Online updates - 2026-11-09](#stanford-online-updates---2026-11-09))

## See also

- [programs/foundations-computer-science-graduate-certificate](https://online.stanford.edu/programs/foundations-computer-science-graduate-certificate)
- [programs/software-systems-graduate-certificate](https://online.stanford.edu/programs/software-systems-graduate-certificate)
- [https://ai.stanford.edu/stanford-ai-courses/](https://ai.stanford.edu/stanford-ai-courses/) (site unreachable when checked 2026-11-12)
- [https://ai.stanford.edu/courses/](https://ai.stanford.edu/courses/) (site unreachable when checked 2026-11-12)
- Stanford Online YouTube channel [playlists page](https://www.youtube.com/@stanfordonline/playlists) - source of the newer lecture playlists (read 2026-11-09)

---

## AI Safety courses

From the [Stanford Center for AI Safety](https://aisafety.stanford.edu/pages/courses.html) course list (read 2026-11-09). Course-site links are the ones the centre gives, and some point to older offerings; "catalogue" links are plain Explore Courses searches by course code.

Each of the centre's courses has its own entry in the Course Listing above, most of them under "AI safety, ethics and governance":

- Foundational: CS120, CS221, CS281
- Advanced and specialized: AA228/CS238, AA228V/CS238V, AA274A/CS237A, AA274B/CS237B, CS333, AA212, AA273, AA275
- Governance, health and society: CS283/LAW4052, PSYC248, CSRE323/BMDS223
- Seminar: CS521
- Related: CS362

---

## Stanford Online updates - 2026-11-09

Read from the live catalogue at [online.stanford.edu/explore](https://online.stanford.edu/explore) on 2026-11-09 (Computer Science topic, 161 listings). Each card shows one session: a future one, the one in progress, or the last time the course ran. A blank Enrollment cell means not open right now. "Online, on-demand, live" graduate courses run on the Stanford quarter calendar. This note holds the AI, machine learning and robotics listings; the rest are in [Stanford computer science courses](cs-courses.md).

### Free

| Course | Tuition | Session | Enrollment |
| --- | --- | --- | --- |
| [SOE-YMLS: Machine Learning Specialization (Coursera)](https://online.stanford.edu/courses/soe-ymls-machine-learning-specialization) | Free |  | Open |
| [SOE-YCS0028: The AI Awakening: Implications for the Economy and Society (Coursera)](https://online.stanford.edu/courses/soe-ycs0028-ai-awakening-implications-economy-and-society) | Free |  | Open |
| [SDSS-YEEM150: The AI, Climate, and Energy Connection (edX, 8 hrs)](https://online.stanford.edu/courses/sdss-yeem150-ai-climate-and-energy-connection) | Free |  | Open |
| [XFM100: AI Systems, Strategy, and Responsibility Program Preview (2 hrs)](https://online.stanford.edu/courses/xfm100-ai-systems-strategy-and-responsibility-program-preview) | Free |  | Open |

### AI Professional Program (XCS)

[Program page](https://online.stanford.edu/programs/artificial-intelligence-professional-program) - **$2,045 per course** (was $1,750), 10 weeks at 10-15 hrs/week, 10 CEUs per course, 3 courses for the Professional Certificate.

| Course | Tuition | Session | Enrollment |
| --- | --- | --- | --- |
| [XCS221: Artificial Intelligence: Principles and Techniques](https://online.stanford.edu/courses/xcs221-artificial-intelligence-principles-and-techniques) | $2,045 | next: May 3 - Jul 11, 2027 | Open |
| [XCS229: Machine Learning](https://online.stanford.edu/courses/xcs229-machine-learning) | $2,045 | next: Apr 19 - Jun 27, 2027 | Open |
| [XCS224N: Natural Language Processing with Deep Learning](https://online.stanford.edu/courses/xcs224n-natural-language-processing-deep-learning) | $2,045 | next: Feb 8 - Apr 18, 2027 | Open |
| [XCS224R: Deep Reinforcement Learning](https://online.stanford.edu/courses/xcs224r-deep-reinforcement-learning) | $2,045 | next: May 24 - Aug 1, 2027 | Open |
| [XCS231N: Deep Learning for Computer Vision](https://online.stanford.edu/courses/xcs231n-deep-learning-computer-vision) | $2,045 | next: Mar 1 - May 9, 2027 | Open |
| [XCS234: Reinforcement Learning](https://online.stanford.edu/courses/xcs234-reinforcement-learning) | $2,045 | next: Mar 15 - May 23, 2027 | Open |
| [XCS236: Deep Generative Models](https://online.stanford.edu/courses/xcs236-deep-generative-models) | $2,045 | in progress: Sep 28 - Dec 6, 2026 |  |
| [XCS224W: Machine Learning with Graphs](https://online.stanford.edu/courses/xcs224w-machine-learning-graphs) | $1,750 | last ran Mar 23 - May 31, 2026 |  |

- New since the list above: XCS224R and XCS231N.
- XCS224U and XCS330 are no longer in the catalogue (nor are graduate CS224U and CS330).
- XCS224W still shows the old $1,750 price and no upcoming session.

### AI Graduate Certificate and graduate courses

[Certificate page](https://online.stanford.edu/programs/artificial-intelligence-graduate-certificate) - 4 courses for **$21,086 - $25,952** total (no longer ~$5,000 per course); 1-2 required (CS221, CS229) plus 2-3 electives; needs a bachelor's with 3.0+ GPA and a B or better in each course. Not every course below counts toward the certificate - check the certificate page.

| Course                                                                                                                                                                                                  | Tuition       | Session                            | Enrollment          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ---------------------------------- | ------------------- |
| [AA203: Optimal and Learning-based Control](https://online.stanford.edu/courses/aa203-optimal-and-learning-based-control)                                                                               | $4,725        | last ran Mar 30 - Jun 10, 2026     |                     |
| [AA228: Decision Making Under Uncertainty](https://online.stanford.edu/courses/aa228-decision-making-under-uncertainty)                                                                                 | $4,866-$6,488 | in progress: Sep 22 - Dec 11, 2026 |                     |
| [AA273: State Estimation and Filtering for Robotic Perception](https://online.stanford.edu/courses/aa273-state-estimation-and-filtering-robotic-perception)                                             | $4,866        | next: Jan 4 - Mar 19, 2027         | Open                |
| [CS157: Computational Logic](https://online.stanford.edu/courses/cs157-computational-logic)                                                                                                             | $4,866        | in progress: Sep 22 - Dec 11, 2026 |                     |
| [CS193T: Thinking with AI: Strategies for Effective and Ethical Human-AI Collaboration](https://online.stanford.edu/courses/cs193t-thinking-ai-strategies-effective-and-ethical-human-ai-collaboration) | $3,244        |                                    |                     |
| [CS205L: Continuous Mathematical Methods with an Emphasis on Machine Learning](https://online.stanford.edu/courses/cs205l-continuous-mathematical-methods-emphasis-machine-learning)                    | $4,866        | next: Jan 4 - Mar 19, 2027         | Open                |
| [CS217: Hardware Accelerators for Machine Learning](https://online.stanford.edu/courses/cs217-hardware-accelerators-machine-learning)                                                                   | $5,600        | last ran Jan 9 - Mar 24, 2023      |                     |
| [CS221: Artificial Intelligence: Principles and Techniques](https://online.stanford.edu/courses/cs221-artificial-intelligence-principles-and-techniques)                                                | $6,488        | in progress: Sep 22 - Dec 11, 2026 |                     |
| [CS222: AI Agents and Simulations](https://online.stanford.edu/courses/cs222-ai-agents-and-simulations)                                                                                                 | $6,488        | next: Jan 4 - Mar 19, 2027         | Open                |
| [CS223A: Introduction to Robotics](https://online.stanford.edu/courses/cs223a-introduction-robotics)                                                                                                    | $4,866        | next: Jan 4 - Mar 19, 2027         | Open                |
| [CS224N: Natural Language Processing with Deep Learning](https://online.stanford.edu/courses/cs224n-natural-language-processing-deep-learning)                                                          | $6,488        | next: Jan 4 - Mar 19, 2027         | Full, waitlist open |
| [CS224R: Deep Reinforcement Learning](https://online.stanford.edu/courses/cs224r-deep-reinforcement-learning)                                                                                           | $4,725        | last ran Mar 30 - Jun 10, 2026     |                     |
| [CS224S: Spoken Language Processing](https://online.stanford.edu/courses/cs224s-spoken-language-processing)                                                                                             | $6,056        | last ran Mar 31 - Jun 11, 2025     |                     |
| [CS224V: Agentic AI](https://online.stanford.edu/courses/cs224v-agentic-ai)                                                                                                                             | $6,300        | last ran Sep 22 - Dec 12, 2025     |                     |
| [CS224W: Machine Learning with Graphs](https://online.stanford.edu/courses/cs224w-machine-learning-graphs)                                                                                              | $6,488        | in progress: Sep 22 - Dec 11, 2026 |                     |
| [CS228: Probabilistic Graphical Models: Principles and Techniques](https://online.stanford.edu/courses/cs228-probabilistic-graphical-models-principles-and-techniques)                                  | $5,824        | last ran Jan 8 - Mar 22, 2024      |                     |
| [CS229: Machine Learning](https://online.stanford.edu/courses/cs229-machine-learning)                                                                                                                   | $6,488        | next: Jan 4 - Mar 19, 2027         | Open                |
| [CS229S: Systems for Machine Learning](https://online.stanford.edu/courses/cs229s-systems-machine-learning)                                                                                             | $4,725        | last ran Sep 22 - Dec 12, 2025     |                     |
| [CS230: Deep Learning](https://online.stanford.edu/courses/cs230-deep-learning)                                                                                                                         | $6,488        | in progress: Sep 22 - Dec 11, 2026 |                     |
| [CS231A: Computer Vision: From 3D Reconstruction to Recognition](https://online.stanford.edu/courses/cs231a-computer-vision-3d-reconstruction-recognition)                                              | $6,056        | last ran Mar 31 - Jun 11, 2025     |                     |
| [CS231N: Deep Learning for Computer Vision](https://online.stanford.edu/courses/cs231n-deep-learning-computer-vision)                                                                                   | $6,300        | last ran Mar 30 - Jun 10, 2026     |                     |
| [CS233: Geometric and Topological Data Analysis](https://online.stanford.edu/courses/cs233-geometric-and-topological-data-analysis)                                                                     | $4,725        | last ran Mar 30 - Jun 10, 2026     |                     |
| [CS234: Reinforcement Learning](https://online.stanford.edu/courses/cs234-reinforcement-learning)                                                                                                       | $4,725        | last ran Jan 5 - Mar 20, 2026      |                     |
| [CS236: Deep Generative Models](https://online.stanford.edu/courses/cs236-deep-generative-models)                                                                                                       | $4,368        | last ran Sep 26 - Dec 15, 2023     |                     |
| [CS237A: Principles of Robot Autonomy I](https://online.stanford.edu/courses/cs237a-principles-robot-autonomy-i)                                                                                        | $4,866        | in progress: Sep 22 - Dec 11, 2026 |                     |
| [CS237B: Principles of Robot Autonomy II](https://online.stanford.edu/courses/cs237b-principles-robot-autonomy-ii)                                                                                      | $6,056        | last ran Jan 6 - Mar 21, 2025      |                     |
| [CS246: Mining Massive Data Sets](https://online.stanford.edu/courses/cs246-mining-massive-data-sets)                                                                                                   | $6,488        | next: Jan 4 - Mar 19, 2027         | Open                |
| [CS253: Securing AI Systems](https://online.stanford.edu/courses/cs253-securing-ai-systems)                                                                                                             |               |                                    | Not available       |
| [CS256: Algorithmic Fairness](https://online.stanford.edu/courses/cs256-algorithmic-fairness)                                                                                                           | $4,725        | last ran Sep 22 - Dec 12, 2025     |                     |
| [CS312: Deep Learning Alchemy](https://online.stanford.edu/courses/cs312-deep-learning-alchemy)                                                                                                         | $8,110        | in progress: Sep 22 - Dec 11, 2026 |                     |
| [CS321M: AI Measurement Science](https://online.stanford.edu/courses/cs321m-ai-measurement-science)                                                                                                     | $4,725        | last ran Mar 30 - Jun 10, 2026     |                     |
| [CS326: Topics in Advanced Robotic Manipulation](https://online.stanford.edu/courses/cs326-topics-advanced-robotic-manipulation)                                                                        | $5,408        | last ran Sep 20 - Dec 3, 2021      |                     |
| [CS327A: Advanced Robotic Manipulation](https://online.stanford.edu/courses/cs327a-advanced-robotic-manipulation)                                                                                       | $4,542        | last ran Mar 31 - Jun 11, 2025     |                     |
| [CS329A: Self-Improving AI Agents](https://online.stanford.edu/courses/cs329a-self-improving-ai-agents)                                                                                                 | $4,725        | last ran Sep 22 - Dec 12, 2025     |                     |
| [CS329H: Machine Learning from Human Preferences](https://online.stanford.edu/courses/cs329h-machine-learning-human-preferences)                                                                        | $4,866        | in progress: Sep 22 - Dec 11, 2026 |                     |
| [CS329Z: Engineering AI Agents](https://online.stanford.edu/courses/cs329z-engineering-ai-agents)                                                                                                       | $4,866        | in progress: Sep 22 - Dec 11, 2026 |                     |
| [CS336: Language Modeling from Scratch](https://online.stanford.edu/courses/cs336-language-modeling-scratch)                                                                                            | $7,875        | last ran Mar 30 - Jun 10, 2026     |                     |
| [CS369O: Optimization Algorithms](https://online.stanford.edu/courses/cs369o-optimization-algorithms)                                                                                                   | $4,542        | last ran Sep 23 - Dec 13, 2024     |                     |
| [CS372: Artificial General Intelligence for Reasoning, Planning, and Decision Making](https://online.stanford.edu/courses/cs372-artificial-general-intelligence-reasoning-planning-and-decision-making) | $4,866        | next: Jan 4 - Mar 19, 2027         | Open                |
| [EE227: Robot Perception](https://online.stanford.edu/courses/ee227-robot-perception)                                                                                                                   | $4,866-$6,488 | in progress: Sep 22 - Dec 11, 2026 |                     |
| [SYMSYS1: Minds and Machines](https://online.stanford.edu/courses/symsys1-minds-and-machines)                                                                                                           | $6,056        | last ran Jan 6 - Mar 21, 2025      |                     |

- New to the catalogue since the list above: CS222, CS205L, CS312, CS321M, CS329A, CS329Z, CS336, CS372, CS193T, CS253, CS237A (the CS listing of AA274A).
- CS224V is now titled "Agentic AI" (was Conversational Virtual Assistants with Deep Learning).
- Not in the Computer Science topic listing any more: CS329S, CS522, STATS214 (they may be retired or filed under another topic).

### Short professional and executive AI courses

| Course | Tuition | Session | Enrollment |
| --- | --- | --- | --- |
| [Agentic AI program (30 hrs, 90 days access)](https://online.stanford.edu/programs/agentic-ai) | $1,650 |  |  |
| [AI Systems, Strategy, and Responsibility Program (Stanford HAI, 34 hrs)](https://online.stanford.edu/programs/ai-systems-strategy-and-responsibility-program) | $1,045 per course |  |  |
| [XFM110: Technical Fundamentals of Generative AI (9 hrs)](https://online.stanford.edu/courses/xfm110-technical-fundamentals-generative-ai) | $1,045 |  | Open |
| [XFM111: Business Opportunities and Applications of Generative AI (13 hrs)](https://online.stanford.edu/courses/xfm111-business-opportunities-and-applications-generative-ai) | $1,045 |  | Open |
| [XFM112: Human-Centered Generative AI (11 hrs)](https://online.stanford.edu/courses/xfm112-human-centered-generative-ai) | $1,045 |  | Open |
| [Applications of Machine Learning in Medicine Program (20 hrs)](https://online.stanford.edu/programs/applications-machine-learning-medicine-program) | $715 per course |  |  |
| [XMLPH110: Data Foundations for Machine Learning in Medicine (10 hrs)](https://online.stanford.edu/courses/xmlph110-data-foundations-machine-learning-medicine) | $715 |  | Open |
| [XMLPH210: Model Development, Deployment, and Ethical Considerations (10 hrs)](https://online.stanford.edu/courses/xmlph210-model-development-deployment-and-ethical-considerations) | $715 |  | Open |
| [XGAL0001: UI/UX Design for AI Products](https://online.stanford.edu/courses/xgal0001-uiux-design-ai-products) | $2,950 | next: Jan 19 - Mar 2, 2027 | Open |
| [XGAL0002: AI-Driven Leadership: Strategies for the Future](https://online.stanford.edu/courses/xgal0002-ai-driven-leadership-strategies-future) | $2,950 | next: Jan 19 - Mar 2, 2027 | Open |
| [XGAL0005: AI-Powered Product Innovation](https://online.stanford.edu/courses/xgal0005-ai-powered-product-innovation) | $2,950 | next: Jan 19 - Mar 2, 2027 | Open |
| [XGAL0006: AI in Finance: Markets, Models and Decision-Making](https://online.stanford.edu/courses/xgal0006-ai-finance-markets-models-and-decision-making) | $2,950 | next: Dec 15 - Feb 9, 2027 | Open |
| [XGAL0007: AI Solutions & Applications: Design, Automate, and Deploy with No-Code AI](https://online.stanford.edu/courses/xgal0007-ai-solutions-applications-design-automate-and-deploy-no-code-ai) | $2,950 | next: Dec 15 - Feb 16, 2027 | Open |
| [Leading with AI: Strategy and Product Transformation Program](https://online.stanford.edu/programs/leading-ai-strategy-and-product-transformation-program) | $5,500 | in progress: Nov 3 - Mar 2, 2027 |  |
| [AI for Senior Executives (starts December 15, 2026)](https://online.stanford.edu/programs/ai-senior-executives) | $22,000 |  |  |
| [XAA101: Designing Reliable and Robust AI Systems (one week)](https://online.stanford.edu/courses/xaa101-designing-reliable-and-robust-ai-systems) | $1,000 | last ran Jul 24 - Jul 28, 2023 |  |
| [XWSS0100: Making AI Work for You: Productivity (live)](https://online.stanford.edu/courses/xwss0100-making-ai-work-you-productivity) | $249 | last ran Apr 30 - Apr 30, 2026 |  |
| [XWSS0110: Making AI Work for You: AI-Powered Meetings (live)](https://online.stanford.edu/courses/xwss0110-making-ai-work-you-ai-powered-meetings) | $249 | last ran Jun 4 - Jun 4, 2026 |  |
| [XWSS0120: Making AI Work for You: Better Decision-Making (live)](https://online.stanford.edu/courses/xwss0120-making-ai-work-you-better-decision-making) | $99 | last ran Jun 18 - Jun 18, 2026 |  |
| [SDSS-X0004: AI and Climate Masterclass (in person, 1 day)](https://online.stanford.edu/courses/sdss-x0004-ai-and-climate-masterclass) | $1,250 | last ran Apr 17 - Apr 17, 2026 |  |

Found by search rather than in this listing (Stanford Continuing Studies, not verified live): CSP-XTECH50 Demystifying AI ($590), CSP-XTECH41 Building AI Products Through Rapid Prototyping ($590), CSP-XTECH81 AI in Healthcare: From Innovation to Impact ($500).

### Related courses from other departments

Read from the live catalogue on 2026-11-09 under the Statistics, Data Science, Robotics, Electrical Engineering, Aeronautics & Astronautics, Computational & Mathematical Engineering and Mathematics topics (101 listings) and the Free filter (67 listings); only the ones relevant here are listed. Courses already listed above are not repeated.

Free:

| Course | Tuition | Session | Enrollment |
| --- | --- | --- | --- |
| [SOHS-YSTATSLEARNINGP: Statistical Learning with Python (edX)](https://online.stanford.edu/courses/sohs-ystatslearningp-statistical-learning-python) | Free |  | Open |
| [SOHS-YSTATSLEARNING: Statistical Learning with R (edX)](https://online.stanford.edu/courses/sohs-ystatslearning-statistical-learning-r) | Free |  | Open |
| [SOE-YCS0007: Mining Massive Data Sets](https://online.stanford.edu/courses/soe-ycs0007-mining-massive-data-sets) | Free |  | Open |
| [XFDS110: Introduction to Statistics](https://online.stanford.edu/courses/xfds110-introduction-statistics) | Free |  | Open |
| [XFDS112: R Programming Fundamentals](https://online.stanford.edu/courses/xfds112-r-programming-fundamentals) | Free |  | Open |
| [SOE-YEECVX101: Convex Optimization (edX)](https://online.stanford.edu/courses/soe-yeecvx101-convex-optimization) | Free |  | Open |

Graduate courses (statistics, mathematics, optimization, control, robotics):

| Course | Tuition | Session | Enrollment |
| --- | --- | --- | --- |
| [STATS118: Probability Theory for Statistical Inference](https://online.stanford.edu/courses/stats118-probability-theory-statistical-inference) | $4,866-$6,488 | in progress: Sep 22 - Dec 11, 2026 |  |
| [STATS191: Introduction to Applied Statistics](https://online.stanford.edu/courses/stats191-introduction-applied-statistics) | $4,866 | in progress: Sep 22 - Dec 11, 2026 |  |
| [STATS200: Introduction to Theoretical Statistics](https://online.stanford.edu/courses/stats200-introduction-theoretical-statistics) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [STATS202: Statistical Learning and Data Science](https://online.stanford.edu/courses/stats202-statistical-learning-and-data-science) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [STATS202V: Statistical Learning and Data Science (summer)](https://online.stanford.edu/courses/stats202v-statistical-learning-and-data-science) | $4,725 | last ran Jun 22 - Aug 15, 2026 |  |
| [STATS202F: Statistical Learning and Data Science [Flipped]](https://online.stanford.edu/courses/stats202f-statistical-learning-and-data-science-flipped) | $4,542 | last ran Jan 6 - Mar 21, 2025 |  |
| [STATS203: Regression Models and Analysis of Variance](https://online.stanford.edu/courses/stats203-regression-models-and-analysis-variance) | $4,725 | last ran Mar 30 - Jun 10, 2026 |  |
| [STATS203V: Introduction to Regression Models and Analysis of Variance (Summer)](https://online.stanford.edu/courses/stats203v-introduction-regression-models-and-analysis-variance-summer) | $4,542 | last ran Mar 31 - Jun 11, 2025 |  |
| [STATS217: Introduction to Stochastic Processes I](https://online.stanford.edu/courses/stats217-introduction-stochastic-processes-i) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [STATS270: Bayesian Statistics](https://online.stanford.edu/courses/stats270-bayesian-statistics) | $4,368 | last ran Apr 1 - Jun 12, 2024 |  |
| [MATH51: Linear Algebra, Multivariable Calculus, and Modern Applications](https://online.stanford.edu/courses/math51-linear-algebra-multivariable-calculus-and-modern-applications) | $7,875 | last ran Mar 30 - Jun 10, 2026 |  |
| [EE104: Introduction to Machine Learning](https://online.stanford.edu/courses/ee104-introduction-machine-learning) | $4,542-$7,570 | last ran Mar 31 - Jun 11, 2025 |  |
| [EE263: Matrix Methods: Singular Value Decomposition](https://online.stanford.edu/courses/ee263-matrix-methods-singular-value-decomposition) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [EE269: Quantization and Signal Processing for AI](https://online.stanford.edu/courses/ee269-quantization-and-signal-processing-ai) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [EE276: Information Theory](https://online.stanford.edu/courses/ee276-information-theory) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [EE278: Probability and Statistical Inference](https://online.stanford.edu/courses/ee278-probability-and-statistical-inference) | $4,866 | in progress: Sep 22 - Dec 11, 2026 |  |
| [EE363: Linear Dynamic Systems](https://online.stanford.edu/courses/ee363-linear-dynamic-systems) | $4,725 | last ran Mar 30 - Jun 10, 2026 |  |
| [EE364A: Convex Optimization I](https://online.stanford.edu/courses/ee364a-convex-optimization-i) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [EE364B: Convex Optimization II](https://online.stanford.edu/courses/ee364b-convex-optimization-ii) | $4,725 | last ran Mar 30 - Jun 10, 2026 |  |
| [EE367: Computational Imaging](https://online.stanford.edu/courses/ee367-computational-imaging) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [CME295: Transformers and Large Language Models](https://online.stanford.edu/courses/cme295-transformers-and-large-language-models) | $3,244 | in progress: Sep 22 - Dec 11, 2026 |  |
| [CME296: Diffusion and Large Vision Models](https://online.stanford.edu/courses/cme296-diffusion-and-large-vision-models) | $3,150 | last ran Mar 30 - Jun 10, 2026 |  |
| [CME302: Numerical Linear Algebra](https://online.stanford.edu/courses/cme302-numerical-linear-algebra) | $4,866 | in progress: Sep 22 - Dec 11, 2026 |  |
| [AA174A: Principles of Robot Autonomy I (undergraduate listing)](https://online.stanford.edu/courses/aa174a-principles-robot-autonomy-i) | $4,725-$6,300 | last ran Sep 22 - Dec 12, 2025 |  |
| [AA212: Advanced Feedback Control Design](https://online.stanford.edu/courses/aa212-advanced-feedback-control-design) | $4,725 | last ran Mar 30 - Jun 10, 2026 |  |
| [AA219: Physics-informed AI/ML for Engineering](https://online.stanford.edu/courses/aa219-physics-informed-aiml-engineering) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [AA222: Engineering Design Optimization](https://online.stanford.edu/courses/aa222-engineering-design-optimization) | $4,725-$6,300 | last ran Mar 30 - Jun 10, 2026 |  |
| [AA228V: Validation of Safety Critical Systems](https://online.stanford.edu/courses/aa228v-validation-safety-critical-systems) | $4,866-$6,488 | next: Jan 4 - Mar 19, 2027 | Open |
| [ENGR205: Introduction To Control Design Techniques](https://online.stanford.edu/courses/engr205-introduction-control-design-techniques) | $4,866 | next: Jan 4 - Mar 19, 2027 | Open |
| [ENGR319: Robotics and Autonomous Systems Seminar](https://online.stanford.edu/courses/engr319-robotics-and-autonomous-systems-seminar) | $1,622 | next: Jan 4 - Mar 19, 2027 | Open |
| [ME268: Robotics, AI and Design of Future Education](https://online.stanford.edu/courses/me268-robotics-ai-and-design-future-education) | $1,622 | next: Jan 4 - Mar 19, 2027 | Open |

- EE263 is now titled "Matrix Methods: Singular Value Decomposition" (Introduction to Linear Dynamical Systems in the list above).
- STATS214 (Machine Learning Theory) is not in the catalogue under Statistics, Data Science or Computer Science.

Programs:

| Course | Tuition | Session | Enrollment |
| --- | --- | --- | --- |
| [Data Mining and Applications Graduate Certificate](https://online.stanford.edu/programs/data-mining-and-applications-graduate-certificate) | $14,598 |  |  |
| [Mining Massive Data Sets Graduate Certificate](https://online.stanford.edu/programs/mining-massive-data-sets-graduate-certificate) | $25,952 |  |  |
| [Statistics Graduate Certificate](https://online.stanford.edu/programs/statistics-graduate-certificate) | $19,464 - $27,574 |  |  |
| [Statistics MS Degree](https://online.stanford.edu/programs/statistics-ms-degree) |  |  |  |
