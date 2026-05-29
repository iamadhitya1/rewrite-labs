export default function Post() {
  return (
    <div className="article-body">

      <p className="article-p">
        The offer letter lands in your inbox. The salary is right, the role is what you wanted, and
        the recruiter is waiting for a response by end of week. So you scroll to the signature page,
        sign, and celebrate. The contract itself — 12 pages of clause-heavy prose — gets
        filed away unread.
      </p>

      <p className="article-p">
        This is how most employment contracts get signed. Not because people are careless,
        but because legal language is deliberately dense, the social pressure to just accept
        is enormous, and nobody told you what to actually look for.
      </p>

      <p className="article-p">
        This article fixes that. Here are the seven clauses that matter most — what each one
        says in plain terms, what standard language looks like, and what should make you pause.
      </p>

      <h2 className="article-h2">1. Compensation, Bonus, and Variable Pay</h2>
      <p className="article-p">
        The base salary is usually what gets discussed in the verbal offer. But the contract
        defines the full compensation structure — and the two are not always the same.
      </p>
      <p className="article-p">
        Read for: Is the bonus guaranteed or at the company's discretion? What are the
        conditions for payout? Is variable pay tied to individual performance, company
        performance, or both? Are stock options or ESOPs mentioned — and if so, what is the
        vesting schedule? A "30% variable component" that is never paid is not compensation.
        It is a marketing number.
      </p>

      <h2 className="article-h2">2. Non-Compete Clause</h2>
      <p className="article-p">
        This restricts you from joining competing companies or starting a competing business
        for a period after you leave. In India, post-employment non-compete clauses are
        generally not enforceable under the Indian Contract Act — courts have consistently
        ruled that a person's right to earn a livelihood cannot be restricted.
      </p>
      <p className="article-p">
        However, companies still include them. The practical risk is not a successful lawsuit —
        it is the threat of one. Know it is there. Know your legal position. If it is unusually
        broad (e.g., "any company in the AI industry worldwide for 2 years"), flag it.
      </p>

      <h2 className="article-h2">3. Intellectual Property and Inventions Assignment</h2>
      <p className="article-p">
        This is the clause most engineers overlook and most often regret. It typically says
        that anything you create — code, tools, writing, ideas — during the period of your
        employment belongs to the company. Some contracts extend this to work done on your
        own time, on your own device, if it is "related to the company's business."
      </p>
      <p className="article-p">
        If you work on personal projects, open-source contributions, or freelance work on
        the side, read this clause carefully. A reasonable version limits IP assignment to
        work done using company resources, on company time, directly related to the
        company's core products. An overreaching version claims everything you produce
        while employed.
      </p>

      <h2 className="article-h2">4. Notice Period and Garden Leave</h2>
      <p className="article-p">
        Notice periods in Indian tech contracts range from 30 days to 3 months. Read:
        What is your notice period? Does the company have the right to place you on
        garden leave — meaning they ask you not to come to work but you cannot join
        another employer during the notice period? Can the notice period be bought out,
        and at what cost?
      </p>
      <p className="article-p">
        A 90-day notice period with no buyout provision means any new employer must wait
        three months from your resignation. In a competitive market, that is often
        disqualifying. Know this before you are in that situation.
      </p>

      <h2 className="article-h2">5. Termination For Cause</h2>
      <p className="article-p">
        This clause defines what the company can fire you for immediately, without notice
        or severance. Standard causes: gross misconduct, fraud, material breach of
        policy. Red flags: vague language like "any conduct the company deems
        inappropriate," or "failure to meet performance expectations" as immediate
        termination grounds. These can be used arbitrarily.
      </p>

      <h2 className="article-h2">6. Confidentiality Scope</h2>
      <p className="article-p">
        Confidentiality agreements are standard and largely reasonable. What you are
        looking for is the duration — some contracts have confidentiality obligations
        that extend indefinitely after employment ends — and the scope. A clause that
        prevents you from ever discussing the general nature of your work is overly broad.
        A clause that prevents you from disclosing specific trade secrets or client data
        is fair.
      </p>

      <h2 className="article-h2">7. Governing Law and Dispute Resolution</h2>
      <p className="article-p">
        Where will disputes be resolved? Which country's law governs the contract?
        Is there an arbitration clause, meaning you agree to resolve disputes through
        a private arbitrator instead of a court? For Indian employees, ensure the
        governing law is Indian law and disputes are resolved in Indian courts or
        arbitration bodies — not in a foreign jurisdiction you cannot easily access.
      </p>

      <h2 className="article-h2">What to Do When You Find Something Concerning</h2>
      <p className="article-p">
        First, do not panic. Most problematic clauses in employment contracts are negotiable,
        especially at the offer stage. Companies expect some pushback on non-standard terms.
        Raise the specific clause, explain your concern in one sentence, and ask whether
        it can be amended. HR and legal teams deal with these requests regularly.
      </p>
      <p className="article-p">
        Second, get it in writing. If someone verbally tells you a clause will not be enforced
        in practice, that is worth nothing. Ask for the amendment in the written contract.
      </p>
      <p className="article-p">
        Third, use a tool to get clarity before you ask. Trying to parse legal language on
        your own and then building a case for an amendment is slower and more stressful than
        it needs to be.
      </p>

      <div className="article-cta-box">
        <div className="article-cta-label">Rewrite Labs Tool</div>
        <h3 className="article-cta-title">Understand your contract in plain English with Unclause</h3>
        <p className="article-cta-desc">
          Paste any employment contract clause into Unclause and get a plain-English explanation
          of what it means, what rights it affects, and what questions to ask before signing.
          No legal degree required.
        </p>
        <a
          href="https://unclause-rwl.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Try Unclause Free →
        </a>
      </div>

    </div>
  );
}
