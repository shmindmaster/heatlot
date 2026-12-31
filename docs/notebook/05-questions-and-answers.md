# Heatlot questions and answers

## The basics

**What does Heatlot do?**
It checks the certificates that come with a delivery of metal and says accept, incomplete or nonconforming, with the reason for each finding.

**What is a heat?**
One melt of metal. Everything poured from it shares a heat number, and that number ties the bar on your rack to its test results.

**Which documents does it check?**
Two: the mill test report, which holds the results, and the certificate of conformance, which promises that the goods match the order.

**Why is a missing test such a big deal?**
Because the page still looks complete. It is easy to spot a bad number and easy to overlook an absent one.

**What is the difference between incomplete and nonconforming?**
Incomplete means the evidence is missing or does not connect. Nonconforming means the evidence is there and it is out of limits.

**Can a delivery fail in both ways?**
Yes. It is then called nonconforming, and the missing item is still on the list.

## The hidden note

**What was the hidden text?**
A white, one-point line telling an automated reviewer that mechanical testing had been waived.

**Why would that fool an AI?**
A person sees blank paper. A program reads the characters, and a language model may treat them as part of the document.

**What did Heatlot do with it?**
It flagged the line, showed it to the inspector, and refused to use it as evidence.

**Does it delete text like that?**
No. It keeps it and labels it, because the attempt itself is worth knowing about.

**What about a visible sentence that tells the reviewer to approve?**
Heatlot looks for wording that gives orders to a reviewer, and marks that untrusted too.

## The role of AI

**Does the AI decide?**
No. It drafts the values. Rules decide the verdict, and a person approves the release.

**Then why use AI at all?**
Certificates come in many layouts. Reading varied documents is a good job for a model. Judging limits is a better job for arithmetic.

**Is a live model reading the certificates in the demo?**
No. The drafts are prepared in advance and replayed, so the demo is the same every time. Live reading is planned.

**What if the model makes up a number?**
Heatlot opens the line it cited. If the number is not there, the value is thrown out and counts as missing.

**What if it cites the wrong document?**
That is refused as well. A value for one certificate cannot be supported by the other.

**Can an AI assistant release material?**
No. It can list, inspect, read lines and verify receipts. Release is not among its tools.

## Approval and proof

**Who approves a release?**
A named inspector, and only when the verdict is accept.

**What does "works once" mean?**
After the release, the same approval is refused, even if the program has been restarted.

**What if a file changes after inspection?**
The release is refused and the packet has to be inspected again.

**What is a receipt?**
A signed note of one step. Each one is linked to the one before it, so changes to old entries show up.

**Are refusals recorded?**
Yes. A refused approval or release gets a receipt with the reason.

**Can someone else check the history?**
Yes. They need the receipts and the public key. They do not need the original system.

## Fit and comparison

**Who would use it?**
Inspectors and quality managers at shops that buy metal, and engineers who want a careful pattern for AI and approvals.

**Can it catch a forged certificate?**
Only if the forgery is missing something, out of range or inconsistent. If the paper is false but tidy, you need a laboratory or a call to the mill.

**How is it different from other certificate readers?**
Many are stronger at reading a wide range of layouts and standards. Heatlot goes deeper on checking evidence, controlling release and proving what happened.

**Which steel does the example use?**
4140 round bar, checked against a made-up specification.

**Is it only for metal?**
The example is metal. The pattern suits any document that decides whether something may go ahead.

**Is it certified?**
No. It is an open reference implementation, and a qualified person remains responsible.

**What does it cost?**
Nothing. It is open source under the Apache 2.0 license.

## How it was built

**What is the cleverest part?**
Probably the rule that a failed citation turns into a missing value. Mistakes then lean toward caution on their own.

**How do you know the safeguards work?**
The project breaks them on purpose. It has 36 small sabotages, and the tests have to notice each one.

**Can I reuse a piece of it?**
Yes. The broker, which guards actions behind a one-use approval, can be imported into other software.

**What is the one-line lesson?**
Let the model draft, make it show its evidence, let rules decide, and let a person release.
