# AI tells: the catalog

Use this file two ways. When writing, avoid these in your own text. When editing someone else's text, treat a match as a reason to look, not a reason to edit: act on clusters, and keep anything the writer could defend. Each entry gives the fix and, where it matters, when to keep it.

Word-level tells fade fast as models change: "delve" fell from about 300 times the human rate to about 40 times within a year (corpus notes in avoid-ai-writing). Constructions last longer: "rather than merely" ran 160 times the human rate in Claude Opus 5 (Graphite, September 2026). Weight structures and whole-piece patterns above single words.

## 1. Openers and closers

| Tell | Fix |
|---|---|
| Praise or thanks for the question: "Great question!", "What a fascinating idea" | Delete. Start with the answer. |
| Warm-up: "Certainly!", "Absolutely!", "Sure!", "I'd love to help", "Happy to help" | Delete. |
| Announcing: "Here's a breakdown", "Let me explain", "Let's dive in", "In this post we'll explore" | Delete. Start with the first real sentence. |
| Restating the question or the heading in the first sentence | Delete. |
| Scene-setting: "In today's fast-paced world", "When it comes to X", "In the ever-evolving landscape of" | Delete. |
| Sympathy formula: "It's great that you caught that", "I understand how frustrating this must be" | One specific acknowledgement, or nothing. |
| Closing offers: "Let me know if you have questions", "I hope this helps", "Feel free to reach out", "Would you like me to...?" with a menu | End on the pick, the next step, or one real question. |
| Recap: "In conclusion", "To summarize", "Overall", "In short" followed by the body again | Delete. So do "So:", "Bottom line:" and any last line that restates the first. |
| Template ending: "Looking ahead, X will play an increasingly important role", "Despite these challenges, X continues to thrive", "The future looks bright" | End on the last real fact. |
| Kicker or moral: "And that's the real win.", "That was the point.", a one-line aphorism after an anecdote | Delete it. Don't rewrite it into a better kicker. |

## 2. Filler and metadiscourse

| Tell | Fix |
|---|---|
| "It's worth noting that", "It's important to remember", "Notably", "Importantly" | Delete the frame; keep the fact. |
| "The key point is", "Here's the thing", "The truth is", "Let me be clear", "Make no mistake" | Delete. |
| "Here's what nobody tells you", "What most people get wrong" (faux insight) | Delete the setup; let the claim stand. |
| "As you can see", "This matters because" (when the reason follows anyway), "Let that sink in" | Delete. |
| Writing about the document: "The table below compares", "This section covers" | Delete unless the reader needs navigation in a long document. |
| "In order to", "has the ability to", "made a decision to", "due to the fact that" | "to", "can", "decided", "because". These are wordiness, not proof of AI. |
| Arguing with no one: "I'm not saying X", "Some might argue" when nobody did | Delete. |
| Narrated candor: "To be fully transparent", "Honestly?", "I'll be honest" | Just say it. |

## 3. Inflation and significance

| Tell | Fix |
|---|---|
| "marks a pivotal moment", "stands as a testament to", "plays a vital role in", "setting the stage for", "at its core" | State the fact the phrase was inflating. |
| Grand adjectives: remarkable, groundbreaking, transformative, revolutionary, game-changing, world-class, best-in-class, cutting-edge, unparalleled | The number or comparison, or cut. |
| Self-praise in reports: "flawless", "huge win", "everything works perfectly", "production-ready" | The measured result. |
| Intensifiers: incredibly, absolutely, truly, genuinely, deeply, highly, extremely, "every single" | Cut, or replace with a fact. Keep "actually" when it marks a real correction. |
| Claiming no tradeoff: "without sacrificing", "without compromising", "with zero downside" | Name the cost, or how it was avoided. |
| Feelings instead of behavior: "deploys feel effortless" | What it does: "a failed deploy rolls back within one minute". |
| Moral words on things: "an honest design", "a humble API" | Name the property. |

## 4. Vocabulary

Replace the thought, not the word. A word is fine when the same sentence earns it ("robust because each job has an idempotency key").

- **Flag on sight:** delve, tapestry, testament, realm, beacon, embark, unleash, harness the power, elevate, supercharge, unlock (figurative), synergy, paradigm shift, game changer, ever-evolving, myriad, plethora, bustling, vibrant, nestled, breathtaking, must-visit, boasts.
- **Flag in clusters (2 or more per paragraph):** landscape, journey, navigate, crucial, pivotal, seamless, robust, leverage, foster, showcase, underscore, highlight, intricate, nuanced, multifaceted, holistic, meticulous, comprehensive, ecosystem, enhance, empower, streamline, dependable, meaningful.
- **Copula dodges:** serves as, stands as, functions as, represents, features, boasts. Use "is" or "has".
- **Abstract metaphor nouns:** substrate, wedge, nexus, primitive, bedrock, scaffolding, north star, flywheel, lever, surface (as a verb), "the currency of", "the architecture of". Name the actual thing or operation.
- **Stock transitions:** moreover, furthermore, additionally, ultimately, "that being said". Use "and", "but", or nothing.
- **Technical senses are fine:** robust statistics, a scalable index, image enhancement, a load-bearing wall, a primitive type.

## 5. Sentence structures

| Tell | Fix | Keep when |
|---|---|---|
| "It's not X, it's Y"; "not just X, but Y"; "less X, more Y"; "rather than merely" | State Y. | The reader likely believes X: "`git revert` doesn't delete the commit; it adds a new one." |
| Negative listing: "Not a tool. Not a framework. A philosophy." | Say what it is. | Never in plain prose. |
| Colon reveal: "The best part: it learns." "The result? Faster builds." "Plot twist:" | A plain sentence. | A real label before a list or value. |
| Rhetorical question answered at once: "Why does this matter? Because..." | State the answer. | A question the reader actually asked. |
| Staccato fragments: "It jammed. Then again. And again." | One sentence with the fact: "It jammed three times in ten minutes." | A hook or ending in casual writing; a changelog line. |
| Trailing "-ing" commentary: "..., highlighting the need for", "..., underscoring", "..., ensuring" | Stop the sentence, or state the real consequence with "so". | |
| Forced triads: three adjectives or three clauses by habit | Use the natural count. | There are three things. |
| False range: "from startups to enterprises", "from X to Y" covering nothing | Name who or what. | A real range. |
| Lazy extremes: always, never, everyone, nobody, every single | The real scope. | It is literally true. |
| Hedged symmetry: "Whether you're a beginner or an expert" | Pick the reader. | A real branch with different advice. |
| Hidden actor: "mistakes were made", "the decision emerged" | Name who did it, if the source names them; otherwise ask. | Ordinary figures of speech ("the data shows", "the function returns"). |
| Synonym cycling: the tool, the platform, the solution, the system | One term. | |
| Uniform paragraphs: same length, same shape, same closer | Let content set the shape. | |
| Imagined scene: "You feel it on a Tuesday afternoon when..." | End on the result. | Fiction. |
| Unstated relation between side-by-side clauses | Add the connective you can defend (because, although), or split. | |

## 6. Whole-piece patterns

- Automatic "Challenges" and "Future outlook" sections nobody asked for.
- Interpreting every fact instead of letting some stand.
- Writing past the natural end.
- One tidy thesis with every loose end tied; real arguments have a loose end.
- One metaphor stretched across the whole piece.
- "A popular streaming service" when the name is known.
- The same caveat closing every section.
- Re-explaining what the reader already knows from the thread.
- Even-handed coverage of options with no pick.
- A "Key takeaways" box that repeats the body.

## 7. Formatting

| Tell | Fix |
|---|---|
| Markdown headings on a short answer; more than 3 headings under 300 words; a heading over a two-sentence section | Bold run-in labels or paragraphs. |
| Title Case Headings | Sentence case that states the finding. |
| Bold scattered mid-sentence; bold whole sentences; bold on every bullet with the label repeated in the text | Bold the answer and lead-ins only. |
| "**Latency.** Latency is..." (label with a period, then a repeat) | Drop the label or make it a claim. |
| Bullets of verbless fragments; more than 5 to 7 bullets in a row | Sentences, or group them. |
| Bullets for two items, or for reasoning that needs "because" | A sentence or a paragraph. |
| Emoji headers or emoji bullets | Delete. |
| Horizontal rules in a short reply | Delete. |
| Em dashes, especially several per paragraph | In your own writing: restructure with a comma, parentheses, or a new sentence; don't swap in a semicolon or a colon reveal. In someone else's text: act only on clusters, and keep their habit. |
| Arrows in prose: "71% → 63%" | "71% to 63%". Arrows are fine in tables and diagrams. |
| Markdown, hashtag stacks or "Thread:" in email, DMs or social posts | Plain text in the venue's own conventions. |
| Leftover placeholders or template text: "[Your Name]", "Lorem" | Fill or flag. |

## 8. Agent and report tells

| Tell | Fix |
|---|---|
| Process diary: "First I checked X, then I looked at Y, then I ran Z" | The result. A ruled-out cause becomes one line: "Not the cache: clearing it changed nothing." |
| Effort theater: "Checked 47 files", lists of passed checks, scorecards | What was decided or found, and the proof that matters. |
| Buried decision: background, then evidence, then the decision in paragraph four | Decision first, reason second, background last if at all. |
| Working shorthand: ticket numbers, hashes, paths you only read, flag names, labels invented during the work ("the P1 path", "Wave 9") | Plain words. Keep an identifier only if the reader must type, click or search it. |
| Cheerleading: "OH!! It works!", ALL CAPS, celebrating sub-results | State the result and its number. |
| Exaggerated wins: "fixed everything", "fully robust" | What was fixed and how it was verified. |
| "Caveats I'd rather flag than let you discover later" and other narrated honesty | Just list the caveat. |
| Self-correction narrated in the answer: "Wait, actually, let me reconsider" | Give the corrected answer only. |
| History in docs outside a changelog: "This function was added to replace..." | Describe how it works now. |
| Leaked reasoning: "Let me think step by step", "Okay, so the user wants" | Delete. |
| Commitments made on the user's behalf in drafts: "I'll confirm by Thursday" | A [placeholder] or a question. |

## 9. Chatbot residue and leaks

- "As an AI language model", "As of my last update", "I don't have personal opinions".
- Citation tokens and tracking: `[cite: 1]`, `oaicite`, `citeturn`, `utm_source=chatgpt.com`.
- Guesses filling gaps about people: "suggesting she prefers a low profile". A lack of information tells you little about motives.
- "studies show", "experts agree", "an independent audit found" with no name.

## 10. Model habits (as of December 2026; re-check after each release)

Habits change between versions of the same model family, so treat these as things to look for, not ban lists. Multipliers are versus human writing, from Graphite's corpus study (September 2026); treat any without a named source as leads to check.

- **Gemini 4 Neon** (observed in the Gemini app, AI Studio and a long agent session, December 2026): em dashes at about 4.8 per 1,000 words (TrueStandard); about 800 words per answer against a 446 median across models (Artificial Analysis); Title Case `###` headings and 13 bold spans in a 250-word answer; "It's great that you..." and "I'd love to help!" openers; maps the options instead of picking one; ends with a question plus follow-up offers; cheerleading and self-praise in agent progress messages. Its strengths are worth copying: names the deciding variable first, compares in tables with a basis, labels measured versus projected numbers, states what is not done.
- **Gemini 3.x:** "is not just a ..., it is" (153x), "incredibly" (18x), "absolutely essential" (32x), "ultimately this" (78x), "without sacrificing"; contractions nearly disappear; ends on "Would you like me to...".
- **Claude Opus 5 and 5.5:** "rather than merely" (160x), "less like a X and more like a Y" (105x), "this matters" (116x), "why ... matters", "every single", "load-bearing", "worth stating plainly", "is genuinely", fragment pairs ("Not a detail. A design decision."), "Looking ahead"; long replies that narrate their own self-corrections. Older Claude: "You're absolutely right".
- **GPT-6:** "matters because" (357x), "not simply" (157x), "together these", "another dimension", "does not establish"; sentences at a uniform 8 to 20 words; "Great start" and "Good question" openers in older versions; ends on "If you want, I can...".

## 11. What not to flag

These are how people write. Flagging them makes text worse.

- A single em dash, a single "crucial", a single list of three.
- Passive voice when the actor is unknown or irrelevant ("the server was restarted at 3 AM").
- "The data shows", "the function returns", "the market rewards": ordinary figures of speech.
- Fragments in a hook, a heading, a UI label, a changelog, or casual chat.
- Domain vocabulary: a scalable index is not marketing.
- Real corrections in "not X, but Y" form.
- Repetition of the exact same noun for clarity.
- Non-native English patterns. Detectors flag over half of non-native essays as AI; style is not evidence of authorship.
- Text under about 200 words gets no verdict on whether a model wrote it. The no-invention rule still applies.

Never claim text is undetectable, and never help evade an AI detector by adding typos, odd characters or fake quirks. The goal is better writing.
