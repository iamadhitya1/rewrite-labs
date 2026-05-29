export default function Post() {
  return (
    <div className="article-body">

      <p className="article-p">
        You wrote it to be professional. You reread it once, thought it sounded fine, and hit send.
        But the person on the other end read something completely different — something that felt
        like a dig, a slight, or an accusation wrapped in corporate language.
      </p>
      <p className="article-p">
        Passive-aggressive tone in written communication is almost always unintentional. That is
        what makes it so damaging — you do not know you did it, and the other person almost never
        tells you. They just start responding differently to you.
      </p>

      <h2 className="article-h2">What Passive-Aggressive Tone Actually Is</h2>
      <p className="article-p">
        Passive aggression in writing is indirect hostility — frustration or criticism delivered
        through phrasing that maintains plausible deniability. It is not overt rudeness. It is
        the kind of thing that makes someone re-read a message and think: "Wait, was that a jab?"
      </p>
      <p className="article-p">
        The classic markers: backhanded acknowledgments, implied blame without stating it,
        over-formal language that signals coldness, and faint praise that highlights failure.
      </p>

      <h2 className="article-h2">Why Technical People Are Especially Prone to It</h2>
      <p className="article-p">
        Engineers and technical professionals are trained for precision and directness. In code,
        that is an asset. In communication, it sometimes reads as blunt, dismissive, or curt.
        The natural instinct to soften that bluntness — without fully expressing the underlying
        frustration — is precisely where passive-aggressive phrasing is born.
      </p>
      <p className="article-p">
        Add deadline pressure, a project that slipped because of someone else, or a question that
        should have been answered three messages ago — and the phrasing can slide without you
        realizing it.
      </p>

      <h2 className="article-h2">The 5 Most Common Patterns (With Examples)</h2>

      <h3 className="article-h3">1. "As I mentioned previously…"</h3>
      <p className="article-p">
        This is one of the most widely recognized passive-aggressive phrases in professional
        writing. The implication: you should have paid attention the first time. Even if that
        is factually accurate, this framing damages the relationship more than it solves the
        problem. Fix: "To recap from our last discussion: [information]. Let me know if you
        need any clarification."
      </p>

      <h3 className="article-h3">2. "Per my last email…"</h3>
      <p className="article-p">
        Same energy. Signals irritation at having to repeat yourself. Most recipients read it
        as a public record of their failure. Fix: Just repeat the information directly without
        the preamble. Brevity is professional.
      </p>

      <h3 className="article-h3">3. "No worries — I will just handle it myself."</h3>
      <p className="article-p">
        This is frustration with a smile emoji stapled to it. Anyone with reasonable social
        awareness will hear the subtext immediately. Fix: State what you actually need.
        "I need this by [date] — can you confirm you have capacity for it, or should I
        reallocate it?"
      </p>

      <h3 className="article-h3">4. "I am surprised that…" / "I find it interesting that…"</h3>
      <p className="article-p">
        Faux confusion as a delivery mechanism for criticism. The surprise is not genuine — it
        is a pointed remark. Fix: Say what you actually mean. "The timeline changed without
        prior discussion — I need to understand what happened so we can prevent it."
      </p>

      <h3 className="article-h3">5. Excessive formality in informal contexts</h3>
      <p className="article-p">
        Suddenly switching to full-name sign-offs, complete sentences for one-line Slack
        messages, or stiff legal-sounding language in a casual thread signals cold anger
        without naming it. Recipients notice the temperature change even if they cannot
        articulate why.
      </p>

      <h2 className="article-h2">The Real Cost</h2>
      <p className="article-p">
        Passive-aggressive communication erodes trust incrementally. No single incident feels
        serious enough to address, so it accumulates — until you notice that someone is
        short with you in meetings, stops copying you on relevant threads, or gives a
        lukewarm reference when you do not expect it. The originating message is rarely
        remembered. Only the pattern is.
      </p>
      <p className="article-p">
        This is especially consequential in early-career situations where your professional
        reputation is being built from scratch. First impressions in writing compound.
      </p>

      <h2 className="article-h2">How to Check Before You Send</h2>
      <p className="article-p">
        The simplest method: read the message out loud with the assumption that the
        recipient already has a reason to be suspicious of your motives. Does it still
        read as neutral? If not, revise.
      </p>
      <p className="article-p">
        The faster method: run it through a tone checker before you hit send. Not
        to sanitize your voice — but to catch the moments where frustration leaked into
        the phrasing in ways you did not consciously intend.
      </p>

      <div className="article-cta-box">
        <div className="article-cta-label">Rewrite Labs Tool</div>
        <h3 className="article-cta-title">Check your tone before it costs you with ToneFix</h3>
        <p className="article-cta-desc">
          Paste any email or message into ToneFix. It detects exactly what is landing wrong —
          passive-aggressive, rude, overly formal, unclear — explains why, and rewrites it for you.
          Free for messages up to 1,000 characters.
        </p>
        <a
          href="https://tonefix-rwl.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Try ToneFix Free →
        </a>
      </div>

    </div>
  );
}
