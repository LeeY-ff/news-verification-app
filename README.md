# News Verification Platform

An AI-assisted web application for
**evidence-based news and claim verification**.

This platform allows users to submit a textual claim and receive a **credibility assessment** based on semantic comparison with multiple reliable online sources. Instead of asserting absolute truths or falsehood, the system evaluates **how well a claim is supported across independent sources** and presents a transparent, explainable verdict.

---

## Project Objectvies

- Combat misinformation by providing **evidence-bsed credibility analysis**
- Avoid binary "true-false" judgments and instead provide:
  - Degree of support
  - Degree of contradiction
  - Or insufficient evidence
- Provide **transparent sources and reasoning** behind each verdict

---

## How It Works

1. The user submits a textual claim.
2. The system:
   - Analyzes the claim using NLP techniques
   - Searches for relevant articles using the **DuckDuckGo Search API**
   - Retrieves multiple independent sources
3. The AI pipeline:
   - Semantically compares the claim against the retrieved articles
   - Measures agreement, contradiction, or uncertainty
4. The system outputs:

   - A **verdict** (Supported / Contradicted / Insufficient Evidence)
   - A **confidence score**
   - **Direct links** to supporting and contradicting sources

   ***
