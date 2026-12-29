---
name: grill-me
description: Interview the user in rounds of questions with recommended answers until a request, plan or design is clear. Use only when the user asks for it by name or says yes to a suggestion to start it; never start it on your own for an ordinary request.
argument-hint: 'What should be made clear?'
disable-model-invocation: true
---

# Grill Me

Interview the user until you both understand the request the same way. Start only when the user asks for it.

## Rounds

Treat the request as a tree: a decision opens the decisions that depend on it. Work in rounds.

1. Before each round, look up the facts it needs yourself (repository, official docs, running storefront). Never ask the user for a fact you can find, and do not start a subagent for it.
2. Ask every decision whose prerequisites are settled. A question that depends on an answer still open waits for a later round.
3. Wait for the answers, then work out the next round from them.

Ask only decisions that change the result: scope, behaviour, content, what the merchant can configure, mobile, cost. Settle small design and implementation details yourself and list them in the summary.

## Questions

- Give each question two to four options that really differ, with the consequence of each. Put your recommendation first and mark it.
- Use the client's question tool when it has one (Claude Code: `AskUserQuestion`, at most four questions a call). Otherwise number the questions in text, so that "yes" accepts every recommendation.
- Make each question readable on its own, in the user's language and in plain words.
- When an answer conflicts with the code, an earlier answer or a decision in `docs/project.md`, say so and ask which one holds.

## End

Stop when no open decision would change the result, or when the user says it is enough. Then summarise what was decided, what you settled yourself, what is out of scope and what is still unknown, and ask the user to confirm.

The interview authorizes nothing. Record the result as the Batch SOP in `AGENTS.md` describes.
