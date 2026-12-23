# AI-assisted mathematical notes

Tapio Rajala

[Open the research collection](https://tmrajala.github.io/ai-mathematics/)

I’m using this repository to test a workflow for sharing AI-assisted mathematical research early, while the arguments are still being checked. For now, I’m focusing on extension problems for Sobolev and BV functions in Euclidean spaces and, more generally, in metric measure spaces. I’ve been working on these problems for the past decade.

I start by looking for proof strategies that I find conceptually satisfying. My aim is to work out the details so that I can follow each step, check the proofs by hand and eventually formalize them in Lean.

I expect that current or future AI tools will be able to generate Lean-verified proofs automatically for the questions considered here. Simply asking an AI tool to prove a statement is becoming a fairly trivial part of the process. Choosing an argument and presenting it in a way that I can follow takes more time, but I find this work more personally meaningful.

These drafts may contain errors. Unless otherwise stated, human verification is incomplete and the proofs have not been formally verified in Lean.

I direct these investigations with assistance from OpenAI’s ChatGPT 6.3 Astra, which proposed substantial parts of the arguments and drafted the manuscripts.

## Notes

1. **Linear Sobolev extensions from domains in PI spaces and closed sets in Euclidean spaces** · v0.3 · 23 December 2026  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/linear-extension.html) · [PDF](linear-extension.pdf) · [LaTeX](linear-extension.tex)  
   **Verification incomplete.** The proposed results concern bounded domains in PI spaces and closed BV-extension sets in Euclidean spaces. The general closed-set question in PI spaces remains open.
2. **Nonlinear Sobolev W¹,¹-extension from closed BV-extension sets in PI spaces** · v0.3 · 21 December 2026  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/nonlinear-extension.html) · [PDF](nonlinear-extension.pdf) · [LaTeX](nonlinear-extension.tex)  
   **Initial human check complete.** On 21 December 2026, Tapio Rajala completed an initial check of all the arguments, including the quantitative estimate in Theorem 1.1. Both the arguments and the exposition still need revision. The proofs have not been formally verified in Lean.
3. **Multicuts and linear extension of terminal data on nets in PI spaces** · v0.3 · 23 December 2026  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/grid-multicut.html) · [PDF](grid-multicut.pdf) · [LaTeX](grid-multicut.tex)  
   **Components checked separately.** Tapio Rajala checked the Euclidean arguments and made an initial check of the John cube construction and the weighted multicut argument in separate drafts. The combined PI-space proof, including the pseudometric in Section 4, the revised induction in Section 5 and the grid argument in Section 7, still needs a separate check. There is no Lean verification.

Note 01 uses Theorem 1.1 of Note 03 to construct a linear BV-extension operator. For closed Euclidean sets, it also uses the individual Sobolev extensions and density estimate from Note 02. Section 7 of Note 03 recovers the finite-grid result from v0.2.

## Comments and feedback

I welcome comments on all the drafts. Please send corrections only for parts of the proofs where I explicitly say that I’ve checked the argument myself. Include the note number, version and relevant page or equation when you [open an issue](https://github.com/tmrajala/ai-mathematics/issues/new). Please check the latest version before relying on an argument.

## Maintaining the collection

The site uses static HTML, CSS and JavaScript. No build step is needed. Open index.html locally to preview the collection. The site is designed to be served from the root of the main branch on GitHub Pages.

For a revision, keep the same filenames. Update the version, date, verification notice, PDF, LaTeX, note page and index together. Check the PDF page anchors in the proof guide. Use the commit description to identify corrected claims. If a gap affects the conclusion, flag it prominently on the note page and index.

For a new note, copy a note page and an article in index.html. Update the links, metadata, questions, topic keys, PDF anchors and reporting link. Update the initial note count, this list and sitemap.xml. The search script automatically discovers articles marked with the note class.
