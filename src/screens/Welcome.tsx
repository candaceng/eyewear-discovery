export function Welcome({ setStep }: { setStep: (step: number) => void }) {
  return (
    <>
      <div className="hero">
        <section>
          <span className="eyebrow">A LITTLE CLARITY BEFORE YOUR VISIT</span>
          <h1>
            See the possibilities.
            <br />
            <em>Find what fits your day.</em>
          </h1>
          <p>
            Work, read, drive, unwind. Discover how eyewear options connect to the things
            you love to do.
          </p>
          <div className="actions">
            <button onClick={() => setStep(0)}>
              Find my starting point <span>→</span>
            </button>
            <button className="secondary" onClick={() => setStep(3)}>
              Browse the guide
            </button>
          </div>
          <div className="facts">
            <span>◷ About 2–3 minutes</span>
            <span>✓ No personal details</span>
          </div>
        </section>
        <div className="illustration" aria-label="Illustrative eyeglasses">
          <div className="orb" />
          <div className="glasses">
            <i />
            <b />
            <i />
          </div>
          <span className="floating">A fresh perspective</span>
          <span className="caption">Made for your everyday.</span>
        </div>
      </div>
      <div className="intro-grid">
        <article>
          <span>01 / DISCOVER</span>
          <h3>Start with your day</h3>
          <p>A few simple questions about what matters to you.</p>
        </article>
        <article>
          <span>02 / EXPLORE</span>
          <h3>Make options clearer</h3>
          <p>Hands-on guides, at your own pace.</p>
        </article>
        <article>
          <span>03 / CONNECT</span>
          <h3>Keep the conversation going</h3>
          <p>Bring useful questions to your eye care team.</p>
        </article>
      </div>
    </>
  );
}
