# AI-assisted mathematical notes

Tapio Rajala

[Open the research collection](https://tmrajala.github.io/ai-mathematics/)

I’m using this repository to test a workflow for sharing AI-assisted mathematical research early, while the arguments are still being checked. I’m focusing on questions I’ve studied over the past decade, including Sobolev and BV extension problems and curvature–dimension conditions.

I start by looking for proof strategies that I find conceptually satisfying. My aim is to work out the details so that I can follow each step, check the proofs by hand and eventually formalize them in Lean.

I expect that current or future AI tools will be able to generate Lean-verified proofs automatically for the questions considered here. Simply asking an AI tool to prove a statement is becoming a fairly trivial part of the process. Choosing an argument and presenting it in a way that I can follow takes more time, but I find this work more personally meaningful.

These drafts may contain errors. Unless otherwise stated, human verification is incomplete and the proofs have not been formally verified in Lean.

I direct these investigations with assistance from OpenAI’s ChatGPT 6.3 Astra, which proposed substantial parts of the arguments and drafted the manuscripts.

## Notes

1. **Note 01 · Linear Sobolev W¹,¹-extension from closed BV-extension sets in PI spaces** · v0.6 · 28 December 2026 · 25 pages  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/linear-extension.html) · [PDF](linear-extension.pdf) · [LaTeX](linear-extension.tex)  
   The proposed BV operator is positive and preserves L∞ bounds. The Sobolev operator is linear. Corollary 1.2 treats open sets. Human verification is pending.
2. **Note 02 · Nonlinear Sobolev W¹,¹-extension from closed BV-extension sets in PI spaces** · v0.4 · 24 December 2026 · 10 pages  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/nonlinear-extension.html) · [PDF](nonlinear-extension.pdf) · [LaTeX](nonlinear-extension.tex)  
   Tapio Rajala initially checked v0.3, including the quantitative estimate. Anthropic Claude and Google Gemini were used to audit v0.3. The revisions to the closed representative argument and Lemmas 2.2–2.4 await human review.
3. **Note 03 · Multicuts and linear extension of terminal data on nets in PI spaces** · v0.4 · 27 December 2026 · 7 pages  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/grid-multicut.html) · [PDF](grid-multicut.pdf) · [LaTeX](grid-multicut.tex)  
   Weighted cuts on graph balls give a multicut estimate and a positive linear extension of terminal data. Human verification of this proof is pending.
4. **Note 04 · From nonlinear to linear Sobolev W¹,¹-extension on Euclidean domains** · v0.3 · 28 December 2026 · 8 pages  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/euclidean-domains.html) · [PDF](euclidean-domains.pdf) · [LaTeX](euclidean-domains.tex)  
   The continuous proof proposes a positive linear extension with norm at most Cₙ M. Tapio Rajala directed the investigation, proposed several proof strategies and contributed to the refinement of the arguments. OpenAI ChatGPT 6.3 Astra developed substantial parts of the proofs and drafted the manuscript. Rajala completed an initial human verification of all arguments in internal draft v0.19. The subsequent revisions await human verification. No version has been formally verified in Lean.

5. **Note 05 · Equivalence and tensorization of curvature–dimension conditions** · v0.1 · 28 December 2026 · 28 pages  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/curvature-dimension.html) · [PDF](curvature-dimension.pdf) · [LaTeX](curvature-dimension.tex)  
   Tapio Rajala proposed the questions, guided the investigation and contributed to the presentation. OpenAI ChatGPT 6.3 Astra developed the proof arguments and drafted the manuscript. Independent human verification is pending.

6. **Note 06 · Finite covers and successive mergers** · v0.2 · 30 December 2026 · 4 pages  
   [Proof guide](https://tmrajala.github.io/ai-mathematics/besicovitch.html) · [PDF](besicovitch.pdf) · [LaTeX](besicovitch.tex)  
   A proof of [Wang and Zhao’s theorem](https://arxiv.org/abs/2612.46731v1) on the Besicovitch 1/2 problem in real and complex Hilbert spaces using shortest chains and successive mergers. Human verification is pending. [Earlier planar proof (v0.1)](https://github.com/tmrajala/ai-mathematics/blob/a3c182ec131341cee8a2523d12838a056c11b898/besicovitch.pdf).

## Reading routes

- Note 06 is independent of Notes 01–05. Page 2 introduces Gaussian width and the shortest-chain argument. Page 4 estimates a single terminal block.

- Note 05 is independent of the extension notes. For entropic tensorization, read Sections 1 and 10.

- Start with Note 04 for Euclidean domains. Its proof is independent of the other notes.
- For closed sets in PI spaces, Note 01 uses Lemmas 2.4 and 3.1 of Note 02. Appendix A of Note 01 proves the required partition estimate for arbitrary metric targets.
- Note 03 treats the discrete problem on nets. Notes 01 and 04 share ideas with it, but neither depends on its multicut theorem. The [Euclidean grid proof from v0.3](grid-multicut-v0.3.pdf) and its [LaTeX source](grid-multicut-v0.3.tex) remain available separately.

## Comments and feedback

I welcome comments on all the drafts. Please send corrections only for parts of the proofs where I explicitly say that I’ve checked the argument myself. Include the note number, version and relevant page or equation when you [open an issue](https://github.com/tmrajala/ai-mathematics/issues/new). Please check the latest version before relying on an argument.

## Maintaining the collection

The site uses static HTML, CSS and JavaScript. No build step is needed. Open index.html locally to preview the collection. The site is designed to be served from the root of the main branch on GitHub Pages.

Each note has its own version sequence. Advance the second number by one for each public revision. For example, after v0.2, use v0.2.1, v0.2.2 and so on for internal drafts, then publish v0.3. Start the next internal sequence at v0.3.1.

For a revision, keep the same filenames. Update the version, date, verification notice, PDF, LaTeX, note page, index and README together. Check the PDF page anchors in the proof guide. Use the commit description to identify corrected claims. If a gap affects the conclusion, flag it prominently on the note page and index.

For a new note, copy a note page and an article in index.html. Update the links, metadata, questions, topic keys, PDF anchors and reporting link. Update the initial note count, this list and sitemap.xml. The search script automatically discovers articles marked with the note class.
