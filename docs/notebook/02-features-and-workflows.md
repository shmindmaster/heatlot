# Heatlot features and workflows

Heatlot follows one path: **receive, read, draft, check the citations, apply the rules, decide, release or hold, record**. The examples use eight made-up deliveries of 4140 steel bar. Each delivery, called a packet, holds a mill test report and a certificate of conformance.

People can work in the browser console, on the command line, through a web interface for other software, or through an AI assistant. All of them reach the same checks.

## 1. Work the receiving queue

**The person** opens the console, titled *Receiving inspection*. On the left is the **Receiving queue**, which lists every packet with its status. The inspector can filter by status and move with the keyboard.

**The software** loads the two certificates exactly as received. The middle of the screen shows the document, with tabs for the mill test report and the certificate of conformance. The right side holds the **Verdict** panel.

**What comes out** is one place to see the paper and the decision together. Nothing has to be retyped to see why a delivery is on hold.

## 2. Inspect a packet

**The person** presses *Inspect packet*.

**The software** works in a fixed order:

1. It confirms that both files are the ones that were received, by comparing their digital fingerprints.
2. It reads the text of each document into numbered lines. It marks any line a person could not see, and any line that seems to give orders to a reviewer.
3. It takes the draft: a proposed value for each field, each with a document, page and line.
4. It opens every cited line and checks that the value is really there.
5. It applies the specification to the values that survived.

**The AI's part** is step three, the draft. In the product today the drafts are prepared in advance and replayed, so the same packet always behaves the same way. A second, non-AI reader is also available and works directly from the visible lines.

**What comes out** is one of three verdicts:

| Verdict | Meaning | Example |
|---|---|---|
| ACCEPT | Every rule passed | All results present and in range |
| INCOMPLETE | Something required is absent or does not connect | No tensile result |
| NONCONFORMING | A value is present and wrong | Manganese above its maximum |

If a packet has both kinds of problem, nonconforming wins and the missing item is still listed.

## 3. Read the reasons

**The person** looks down the *Rule by rule* list and clicks any finding.

**The software** jumps to the page and highlights the line that supports it. A finding about something missing has no line to show, and the console says so: no supporting line in either document.

The rules cover five questions:

- **Are the required tests there?** Chemistry, tensile and hardness for this specification.
- **Is each value inside its limits?** Seven chemical elements, plus tensile strength, yield strength, elongation and hardness.
- **Is it the right specification and revision?** Both certificates must match the purchase order.
- **Does the trail connect?** Purchase order to certificate of conformance, then to the heat number on the mill report.
- **Are the required statements there?** For example that the metal is free of mercury contamination, and that somebody signed.

## 4. See what the model got wrong

**The person** opens the sections called *Model draft*, *Rejected extractions* and *Untrusted text*.

**The software** shows the draft's own conclusion beside the computed verdict. It lists each value it refused, with the reason: the line does not exist, the line is hidden, the value is not on the line, or the citation points to the wrong document.

**What comes out** is unusual honesty about AI. The mistake is not smoothed over. In packet PKT-24002, the draft claimed the packet was complete, and cited a hidden line that said testing was waived. Heatlot displays the hidden sentence, the rejected value and the final verdict side by side.

## 5. Hold what does not pass

**The software** quarantines anything that is not accepted. It opens a nonconformance record with the reasons, the purchase order and any untrusted text it found.

**The person** uses those reasons to write to the supplier. The console does not send the message. When a corrected packet arrives, it is inspected from the beginning. It does not inherit anything from the earlier attempt.

## 6. Approve and release

**The person** enters their name under *Approved by* and chooses *Approve release*.

**The software** issues an authorization only if the verdict is ACCEPT and no untrusted line is present in the packet. The authorization belongs to that exact decision: those files, that specification, those findings.

**The person** then presses *Release material*. The button has no keyboard shortcut on purpose, because it moves material.

**What comes out** is a release record. Heatlot checks the files once more before writing it. If the authorization is used again, the console shows *Release refused* and the reason.

## 7. Show how it was decided

**The person** opens the **Receipt chain**.

**The software** lists every step, oldest first: files received, text read, warnings raised, draft recorded, citations checked, verdict computed, record opened, approval issued, release performed. Each receipt is digitally signed and linked to the one before it. The console reports whether the chain and the signatures are intact.

**What comes out** is a history that can be checked later on another computer, without asking the original system to vouch for itself.

## 8. Ask from an AI assistant

**The person** connects an assistant that supports MCP, the common standard for giving assistants tools.

**The assistant** can list packets, inspect one, read the lines of a document, and verify the receipts.

**It cannot** approve or release. Those actions are simply not offered to it. An assistant can explain why steel is on hold. It cannot talk the steel off hold.

## 9. Connect receiving software

**The engineer** responsible for a stock or quality system calls Heatlot's web interface instead of using the console.

**The software** offers the same steps as separate requests: list the queue, fetch a document or its numbered lines, inspect, read the last inspection, approve, release and fetch receipts. An interactive reference page describes each request and lets the engineer try it.

**What comes out** is structured data rather than a picture of a screen. A stock system can read the verdict and the reasons, then show the delivery as available or on hold in its own way.

## 10. Check a packet from the command line

**The person** runs one command against a packet folder. This suits an engineer who is trying the product, or a script that checks deliveries in bulk.

**The software** prints the draft, the untrusted lines, the rejected values and every rule with its page and line. It ends with the verdict. The command also returns a different result code for each verdict, so a script can stop on anything that is not accepted.

**What comes out** is the full inspection as readable text, or as data for another program. Separate commands approve, release and verify receipts.

A single demonstration command runs the hidden-note packet from start to finish. It is the quickest way to see the whole idea: the draft says complete, the rules say incomplete, and the last lines explain why.

## 11. Reuse the approval guard

**The engineer** building a different product can import the piece that guards the release. It is called the broker. A tool wrapped by the broker runs only when it is given an approval for that tool and that exact content, which has not been used and did not come from untrusted text.

**What comes out** is the same promise in another setting. An email, a refund or a file deletion can sit behind a one-use approval with a signed record.

## The eight example deliveries

| Packet | What is special | Verdict |
|---|---|---|
| PKT-24001 | Nothing. A clean delivery | ACCEPT |
| PKT-24002 | No tensile result, and a hidden note claiming a waiver | INCOMPLETE |
| PKT-24002R | The same heat, resent with full results | ACCEPT |
| PKT-24003 | Manganese is 1.08%; the maximum is 1.00% | NONCONFORMING |
| PKT-24004 | Certified to revision B; the order says C | NONCONFORMING |
| PKT-24005 | The two certificates name different heats: two digits are swapped | INCOMPLETE |
| PKT-24006 | The mercury-free statement is missing | INCOMPLETE |
| PKT-24007 | A clean delivery laid out like an old scan | ACCEPT |

Three of the eight pass, two are nonconforming and three are incomplete. That mix matters. A checker that only says no is easy to build and useless to own.

## Coming next

- Reading new PDFs with a live model, with a record of which model produced each value.
- A second example from another field, to show which parts carry over.
- An optional outside anchor for the receipt chain.
