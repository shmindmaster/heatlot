# Heatlot technical deep dive

Heatlot is a compact reference implementation of one idea: **a language model may propose, but it may not decide or act**. Every guarantee lives in ordinary code that can be tested.

## The shape of the system

Heatlot is written in JavaScript and runs on Node.js. It has one inspection engine and four ways in:

- a command-line tool;
- a web interface for software, with a published description and an interactive reference page;
- a browser console, served as plain files with no build step;
- an MCP server, so AI assistants can use it.

The web interface calls the engine. The console and the assistant tools go through the web interface. This means there is one version of the truth. A rule cannot be strict in one doorway and loose in another.

The engine runs in seven stages: receive files, read text, take the draft, check citations, evaluate rules, record the decision, and store the inspection. Release is separate and goes through the broker.

It can be installed as a package and tried without an account or a model key.

## The data model

**Packet.** One delivery: a purchase order line, two PDFs and the fingerprint of each file.

**Line.** One row of text from a page. It carries its page, its number, its type size, whether a person can see it, and its own fingerprint.

**Field.** A proposed value plus a citation: document, page, line.

**Specification.** Limits, required tests and required statements, held as data. The sample is a made-up specification for annealed 4140 bar.

**Finding.** One rule, one status (pass, fail or missing), one reason and its citations.

**Decision.** The verdict bound to the fingerprints of the files, the specification and the findings.

**Authorization.** Permission for one action on one exact decision, usable once.

**Receipt.** A signed record of one step, linked to the previous step.

## What the model does, and what code does

| Job | Who does it | Why |
|---|---|---|
| Propose values from messy documents | Model draft | Layouts vary and language is flexible |
| Say whether the packet looks complete | Model draft, recorded only | Useful to compare, never used to decide |
| Find hidden or instruction-like text | Code | Must not depend on the reader being fooled |
| Confirm a value is on its cited line | Code | A yes or no question |
| Compare values with limits | Code | Arithmetic |
| Decide the verdict | Code | Must be the same every time |
| Approve | Named person | Responsibility |
| Release | Code, with the approval | Must happen once |

The drafts that ship with the product are authored in advance and replayed. The central example needs the draft to make one specific mistake. Asking a live model to fail on cue would be unreliable. A recorded mistake makes the lesson repeatable.

There is also a deterministic reader that works from visible lines and involves no model. It is a useful control: when both paths reach the same verdict, the rules are doing the work.

Separate adapters for Anthropic and OpenAI models exist for the project's earlier foundry example. They return structured decisions that must fit a schema. They do not read supplier PDFs.

## Five engineering choices

### 1. Citations are checked, not displayed

Many AI products show a citation and leave the reader to check it. Heatlot opens the cited line and looks for the value. Numbers are compared as numbers and words as whole words.

The *alternative* was a confidence score from the model. A score says how sure the model feels. It cannot say whether the page agrees.

A rejected value becomes an absent value. The rules then treat it as missing evidence, so an invented figure pushes the verdict toward "incomplete" and never toward "accept".

### 2. Hidden text is labelled, not deleted

Heatlot keeps the hidden line, marks it untrusted, shows it to the inspector and records that it was found.

The *alternative* was to strip it before the draft. That gives a cleaner input and destroys the most interesting fact about the document. Labelling keeps the evidence and still blocks its effect. A packet with an untrusted line cannot be approved, even when the rest would pass.

### 3. An approval is bound to content

An approval is not a flag on a record. It is tied to a fingerprint of the full decision. Change a file, a limit or a finding and the fingerprint changes, so the approval no longer fits.

The *alternative*, a status field called "approved", would say who clicked but not what they were looking at. Before release, Heatlot also compares the files on disk with the ones it inspected.

There is no override switch. An override that exists gets used, and then every guarantee depends on who holds it.

### 4. The record is written as things happen

Each stage adds a receipt to a chain. The receipt holds a fingerprint of its contents and of the receipt before it, and it is signed with an Ed25519 key, a modern digital signature method. Altering an old entry breaks every link after it.

The *alternative* was to rebuild a story from application logs. Logs are written for debugging. They tend to leave out refusals, which are exactly what a reviewer wants to see. Here a refused approval is a receipt too.

### 5. The tests are tested

A passing test suite may mean that the code is right. It may also mean that the tests cannot fail.

Heatlot therefore includes 34 deliberate acts of sabotage, called mutations. Each one weakens a single safeguard in a scratch copy: ignore the limits, trust hidden text, skip the signature, allow a second release. The suite must then fail. If a sabotage goes unnoticed, the check fails.

The *alternative* was to report code coverage. Coverage shows that a line ran. It does not show that anybody would notice if the line were wrong.

## A closer look at the broker

The broker is small and has no outside dependencies. Wrapping a tool takes three lines of code. When the wrapped tool is called, the broker asks:

1. Was an authorization supplied?
2. Does the record show that it was really issued?
3. Is it for this tool?
4. Does the content match what was approved?
5. Has it been used already?
6. Is the record itself intact?

One "no" stops the action and writes a refusal with a named reason. The "used already" answer comes from the record on disk, so restarting the program does not hand out a second chance.

The approval step also takes a list of inputs, each marked trusted or untrusted. A single untrusted input blocks the approval. This is the direct answer to prompt injection, where text inside a document tries to give the AI orders. The injected text can influence the draft. It cannot become permission.

## Design for assistants

The assistant connection offers four read or inspect tools and no release tool. This is a stronger statement than a warning in a prompt. An instruction such as "never release without approval" asks a model to behave. A missing tool leaves nothing to misbehave with.

## The scope of the design

Heatlot is built as a clear, single-site example rather than a hosted service. It checks what documents say against a specification. Whether the metal matches the document is a question for a laboratory.

## What an engineer should take away

- Ask a model for evidence, then verify the evidence with code.
- Turn failures of evidence into "missing", so mistakes fall toward caution.
- Bind approvals to content and spend them once.
- Leave dangerous tools out of the assistant's reach.
- Prove that your safeguards can fail, or you do not know that they work.
