# human-readable

A writing skill that makes Claude, GPT, Gemini or any agent write like a sharp colleague: the answer first, sized to the question, facts with their basis, a clear pick, nothing invented, and none of the AI tells.

It started as a study of how Google's Gemini 4 Neon writes. One early tester called it the [first model in a long time](https://x.com/mweinbach/status/2123486102527033848) whose output he actually read, and [Artificial Analysis](https://x.com/ArtificialAnlys/status/2127769433779195978) measured about 800 words per answer. I kept Neon's good habits, dropped its tics, and merged in the best rules from the most-used anti-slop skills, Karpathy's output-for-understanding ladder, and plain-writing guidance. Then I tested it blind, had seven models from six labs review it, and fixed what they found.

## Before and after

Same question, "Should I use Postgres with pgvector or Pinecone for a RAG app with about 2 million documents?"

**Gemini 4 Neon, default** (opening; 3 Title Case headings and 13 bold spans in 252 words, and no pick):

> The right choice depends on one critical distinction: whether you have **2 million vectors (chunks)** or **2 million full documents** that will be chunked into **10M–20M+ vectors**.
>
> ### Head-to-Head Comparison
> | Factor | Postgres + pgvector | Pinecone (Serverless) |
> | **Data Sync & Consistency** | **Native.** Embeddings live in the same row/transaction as documents—no stale vectors... |

**With human-readable:**

> It depends on one number: vectors, not documents. If 2M documents stay around 2M vectors, use Postgres with pgvector; if chunking turns them into 10M+ vectors, use Pinecone.
>
> *(a five-row comparison table, then "Choose pgvector if" and "Choose Pinecone if")*
>
> My pick: pgvector if you already run Postgres, because vectors next to their documents never go stale and there's no sync pipeline to build. Count your chunks before deciding: run your chunker on 1,000 representative documents and multiply. If the total lands well past 10M, benchmark both with your filters and latency target.

## What it does

- **Answers first.** The first sentence carries the verdict and its scope. "It depends" becomes the call for the typical case plus what would change it.
- **Sizes to the question.** One line for facts, a short reply by default, bold run-in labels instead of headings for comparisons, a report only when asked.
- **Cuts words, never information.** Brevity rules remove padding; the tool names, settings, commands and edge cases stay. (This rule came from losing a blind test; see below.)
- **Never invents to sound specific.** Missing facts become `[number needed]` or a question. Numbers carry their base, and when the reader could mistake where one came from, it's labeled measured, projected or recalled.
- **Decides.** The call with its reason and the condition that flips it, and no closing menu of offers.
- **Writes agent reports people can read.** One-line progress updates, done reports with proof and the one gap, no process diary, no ticket numbers or file paths the reader doesn't need.
- **Edits without damage.** When it humanizes or tightens your text, it locks names, numbers, quotes, conditions, hedges and claim strength first, acts on clusters of tells rather than single ones, keeps your voice, and lists what it changed.
- **Ships a checker.** `scripts/check.mjs` flags em-dash clusters, warm-up openers, filler closers and follow-up menus, stock phrases, buzzword clusters, "not X but Y", bold overuse, fake headings, shouting and long sentences. It ignores quotes and code, has an `--edit` mode that respects an author's habits, and has zero dependencies.

## Install

**Any agent that reads skills** (Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Antigravity and others):

```bash
npx skills add neerajbhargav/human-readable -g
```

**Make it the default in Claude Code.** Skills load when a task matches; an output style applies to every reply. Copy the style and select it:

```bash
mkdir -p ~/.claude/output-styles
curl -o ~/.claude/output-styles/human-readable.md https://raw.githubusercontent.com/neerajbhargav/human-readable/main/output-styles/human-readable.md
```

Then add `"outputStyle": "human-readable"` to `~/.claude/settings.json`, or pick it under `/config`. It keeps Claude Code's coding instructions.

**Make it the default in other agents.** Add one line to `AGENTS.md`, `GEMINI.md` or your Cursor rules: "Follow the human-readable skill for every reply." Models don't always load a matching skill on their own, so the line matters.

**ChatGPT, Claude.ai, the Gemini app, or an API system prompt:** paste a block from [`references/system-prompt.md`](references/system-prompt.md). The full version is about 900 words; the short one is under 1,500 characters, so it fits ChatGPT's custom instructions on every plan.

**Run the checker:**

```bash
node scripts/check.mjs reply.md        # a file
pbpaste | node scripts/check.mjs       # the clipboard
```

It exits with code 1 on a clear problem (stacked dashes, a warm-up opener, a filler closer), so you can use it in CI or a hook. Treat findings as prompts to look, not orders; a clean score only proves the surface is clean.

## Files

| File | What it holds |
|---|---|
| `SKILL.md` | The rules: priority order, reader, answer first, sizes, truth and numbers, mechanism, decisions, scope, format, sentences, closing, agent work, shapes by request, editing |
| `references/tells.md` | The catalog of AI tells with fixes and "keep when" cases, model habits for Claude, GPT and Gemini (December 2026), and what not to flag |
| `references/formats.md` | Layouts for each size, Karpathy's format ladder, work-mode templates, and venue rules (email, Slack, PR descriptions, commits, docs, runbooks, specs) |
| `references/editing.md` | Editing other people's text: modes, the fact lock, validation tests, voice calibration, change lists |
| `references/examples.md` | 15 worked examples, with notes on what raw Neon did |
| `references/system-prompt.md` | Paste-in versions (full and under 1,500 characters) and per-model notes |
| `output-styles/human-readable.md` | Claude Code output style |
| `scripts/check.mjs` | The checker |

## How it was built

1. **Studied Gemini 4 Neon** in the Gemini app, Google AI Studio and a long multi-agent coding session, plus public reviews and benchmarks. Its strengths: names the deciding variable first, compares in tables with a basis column, separates measured from projected numbers, says what isn't done. Its tics: about 800 words per answer against a 446-word median across models ([Artificial Analysis](https://x.com/ArtificialAnlys/status/2127769433779195978)), 4.81 em dashes per 1,000 words against 0.12 for Claude Opus 5.5 ([TrueStandard](https://truestandard.ai/blog/best-ai-model-for-writing)), Title Case headings and bold everywhere, praise openers, follow-up menus, and cheerleading in agent updates.
2. **Read 12 writing skills and standards**, including the top entries in a [10-skill benchmark](https://growthmethod.com/ai-writing-skills-avoid-slop), then resolved their conflicts with one priority order: truth, the user's instructions, substance, the answer first, then format.
3. **Tested blind and fixed what lost.** See below.

The biggest lessons from the sources:

- **Protect facts before style.** In the benchmark above, a plain "remove the AI tells" prompt changed 35 of an article's claims.
- **Clusters, not single tells.** One em dash or one "crucial" is how people write; flagging single hits damages human text.
- **"Be specific" makes models invent.** The two skills that tested it blind (humanizing-writing and anti-slop-writing) both caught invented details until invention got its own unbending rule.
- **Skills teach their own format.** Models copy a skill's examples over its rules, so every example here had to obey the rules it illustrates. The council caught several that didn't.

## Testing

Six prompts (a Redis vs Postgres decision, an HNSW explainer, a de-slop edit, an agent done report, a pandas MemoryError fix, a short email) went through Claude Haiku 5.5 with and without the skill. Claude Opus 5.5 judged each pair blind, in random order.

- **Round 1: the skill lost 2 to 4.** Its replies were shorter but dropped details people needed (library names, settings, edge cases), and two said the same thing twice.
- **The fix:** accuracy moved to the top of the priority order, "cut words, never information" became a rule, and "say it once" got an example.
- **Round 2: the skill won 5 to 1** and invented nothing. The baseline invented a hedge while editing ("we need more data before we say so"). The skill's one loss and its 3 accuracy slips were technical details, so accuracy is now in the before-sending checklist.

One writer model, one judge and six prompts is a small test, so treat it as directional.

### Council review

Seven models from six labs read the whole package, scored it, listed its worst problems with replacement text, and then answered a new prompt while following it: "Our team of 6 wants to switch our mobile app's backend from REST to GraphQL. Good idea?"

| Reviewer | Overall score | Verdict | Its reply under the skill |
|---|---|---|---|
| **DeepSeek v4 Pro** | 8/10 | Publish with fixes | 174 words, checker 100 |
| **GPT-6.3 Astra** | 7/10 | Publish with fixes | 101 words, checker 100 |
| **Gemini 4 Neon** | 7/10 | Publish with fixes | 290 words, checker 100, no em dashes |
| **Claude Opus 5.5** | 7/10 | Publish with fixes | 292 words, checker 100 |
| **Claude Fable 5.2** | 7/10 | Publish with fixes | 270 words, checker 100 |
| **Kimi K3.1** | 7/10 | Publish with fixes | 133 words, checker 99 |
| **Grok 4.7** | 6/10 | Publish with fixes | 139 words, checker 100 |

Six of the seven replies opened with "No" or "stay on REST"; Fable opened with "Yes, if ... ; no, if ...". All seven named the condition that would change the answer, and all seven scored 99 or 100 on the checker. Gemini 4 Neon, which averages 4.81 em dashes per 1,000 words by default ([TrueStandard](https://truestandard.ai/blog/best-ai-model-for-writing)), wrote 290 words without one.

What the council fixed, each raised by three or more reviewers:

- **The paste-in banned words the full skill allows.** "Robust" and "crucial" are now cut only when they stack up or decorate; technical senses stay.
- **The checker failed a single em dash** and technical phrases like "unlock the mutex". It now flags clusters, ignores quoted text, and has an `--edit` mode.
- **Examples broke the rules.** Two ended on a "So:" recap, one bolded a whole sentence, two used tables the rules didn't allow, and the flagship pick rested on an unsourced "5M to 8M chunks". All fixed; the PR example now lists the facts it draws from.
- **"Every claim gets its because" invited invented causes.** Now: give the mechanism only when you know it.
- **"The key number" invited invented numbers.** Now: the key number if there is one.
- **The done report dropped its proof** and hid the file paths a coding reviewer needs. Now: the one check that proves it, and the files you changed.
- **The closing rule contradicted itself.** Now: end on the call, the flip condition or the first step, and ask a question only when blocked or about to write, send, spend or delete.

Each reviewer also said where its own model family would slip; those notes are in `references/system-prompt.md`. Tested so far: blind pairs on Claude Haiku 5.5, and one prompt each on the seven reviewing models. More tests welcome.

## Credits

Ideas adapted (not copied) from:
[humanizer](https://github.com/blader/humanizer) by Siqi Chen (MIT),
[stop-slop](https://github.com/hardikpandya/stop-slop) by Hardik Pandya (MIT),
[no-ai-slop](https://github.com/petergyang/no-ai-slop) by Peter Yang (MIT),
[avoid-ai-writing](https://github.com/conorbronsdon/avoid-ai-writing) by Conor Bronsdon (MIT),
[zero-slop](https://github.com/manavmishra/zeroslop) by Manav Mishra (MIT),
[ce-noslop](https://github.com/everyinc/compound-engineering-plugin) by Every (MIT),
[better-writing](https://github.com/forjd/better-writing) by forjd (MIT),
[humanizing-writing](https://github.com/AshwinSathian/humanize-writing-skill) by Ashwin Sathian (MIT),
[the-less-ai-like-writing-skill](https://github.com/tonyexpo/the-less-ai-like-writing-skill) (Apache-2.0),
[no-ai-writing-slop](https://github.com/Growthr/no-ai-writing-slop) (MIT),
[anti-slop-writing](https://github.com/adewale/anti-slop-writing) by adewale (MIT),
[agent-style](https://viterbi-web.usc.edu/~yzhao010/agent-style.html),
[andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills),
Andrej Karpathy's [output-for-understanding post](https://x.com/karpathy/status/2105819303471976479),
Claude Code's built-in Concise output style,
Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing),
and the model-habit research by Graphite, Artificial Analysis and TrueStandard cited in `references/tells.md`.

## License

MIT
