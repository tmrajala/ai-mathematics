# AI-assisted mathematical notes

Tapio Rajala

[Open the research collection](https://tmrajala.github.io/ai-mathematics/)

I’m using this repository to test a workflow for sharing AI-assisted mathematical research early, while the arguments are still being checked. For now, I’m focusing on extension problems for Sobolev and BV functions in Euclidean spaces and, more generally, in metric measure spaces. I’ve been working on these problems for the past decade.

I start by looking for proof strategies that I find conceptually satisfying. My aim is to work out the details so that I can follow each step, check the proofs by hand and eventually formalize them in Lean.

I expect that current or future AI tools will be able to generate Lean-verified proofs automatically for the questions considered here. Simply asking an AI tool to prove a statement is becoming a fairly trivial part of the process. Choosing an argument and presenting it in a way that I can follow takes more time, but I find this work more personally meaningful.

These drafts may contain errors. Unless otherwise stated, human verification is incomplete and the proofs have not been formally verified in Lean.

I direct these investigations with assistance from OpenAI’s ChatGPT 6.3 Astra, which proposed substantial parts of the arguments and drafted the manuscripts.

## Notes

1. **Note 01 · Linear Sobolev W¹,¹-extension from closed BV-extension sets in PI spaces** · v0.4 · 24 December 2026  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/linear-extension.html) · [PDF](linear-extension.pdf) · [LaTeX](linear-extension.tex)  
   The proposed theorem concerns closed BV-extension sets in PI spaces. The open-set result follows as Corollary 1.2. Human verification is incomplete.
2. **Note 02 · Nonlinear Sobolev W¹,¹-extension from closed BV-extension sets in PI spaces** · v0.3.1 · 24 December 2026  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/nonlinear-extension.html) · [PDF](nonlinear-extension.pdf) · [LaTeX](nonlinear-extension.tex)  
   Tapio Rajala initially checked all arguments in v0.3, including the quantitative estimate. Anthropic Claude and Google Gemini were used to audit v0.3. The revisions to the closed representative argument and Lemmas 2.2 and 2.3 await human review.
3. **Note 03 · Multicuts and linear extension of terminal data on nets in PI spaces** · v0.3 · 23 December 2026  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/grid-multicut.html) · [PDF](grid-multicut.pdf) · [LaTeX](grid-multicut.tex)  
   Tapio Rajala checked the Euclidean arguments and initially checked the John cube construction and the weighted multicut argument separately. The combined PI-space proof still needs review.
4. **Note 04 · From nonlinear to linear Sobolev W¹,¹-extension on Euclidean domains** · v0.1 · 24 December 2026  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/euclidean-domains.html) · [PDF](euclidean-domains.pdf) · [LaTeX](euclidean-domains.tex)  
   The domain proof awaits human verification. Tapio Rajala checked the grid arguments in a longer draft of Note 03. The condensed version of that proof has not been separately checked.

## Reading routes

For Euclidean domains, Note 04 uses only Proposition 5.1 of Note 03, v0.2, as its discrete input. The [Euclidean grid proof](grid-multicut-v0.2.pdf) and its [LaTeX source](grid-multicut-v0.2.tex) remain available separately.

For closed sets in PI spaces, Note 01 uses the density, slope and approximation results of Note 02 and the weighted multicut theorem of Note 03, v0.3.

## Comments and feedback

I welcome comments on all the drafts. Please send corrections only for parts of the proofs where I explicitly say that I’ve checked the argument myself. Include the note number, version and relevant page or equation when you [open an issue](https://github.com/tmrajala/ai-mathematics/issues/new). Please check the latest version before relying on an argument.

## Maintaining the collection

The site uses static HTML, CSS and JavaScript. No build step is needed. Open index.html locally to preview the collection. The site is designed to be served from the root of the main branch on GitHub Pages.

For a revision, keep the same filenames. Update the version, date, verification notice, PDF, LaTeX, note page and index together. Check the PDF page anchors in the proof guide. Use the commit description to identify corrected claims. If a gap affects the conclusion, flag it prominently on the note page and index.

For a new note, copy a note page and an article in index.html. Update the links, metadata, questions, topic keys, PDF anchors and reporting link. Update the initial note count, this list and sitemap.xml. The search script automatically discovers articles marked with the note class.
