import { Brand, Icon } from './icons';
import { StormScene } from './art';

export function HomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="screen screen--home">
      <header className="topbar container">
        <Brand />
        <div className="topbar__meta">
          <span className="meta-pill">
            <span className="meta-pill__dot" />
            GRADE 7 · ENGLISH
          </span>
          <span className="meta-pill">
            <span className="meta-pill__dot meta-pill__dot--yellow" />
            UNIT 5 · DANGEROUS WEATHER
          </span>
        </div>
      </header>

      <main className="hero container">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__dot" />
            ENGLISH GRAMMAR · WEATHER STATION 05
          </p>

          <h1>
            <span>WEATHER</span>
            <span className="hero__title-grad">CHALLENGE</span>
          </h1>

          <p className="hero__subtitle">Are you ready to test your English?</p>
          <p className="hero__desc">
            A storm is rolling in — and only sharp grammar can navigate it. Master comparatives and
            superlatives across ten forecast questions.
          </p>

          <p className="hero__meta">
            <span>
              UNIT 5 <b>|</b> DANGEROUS WEATHER
            </span>
            <span>
              PERIOD 2 <b>|</b> ENGLISH GRAMMAR
            </span>
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary btn--lg" onClick={onStart}>
              START CHALLENGE
              <Icon name="arrow" size={18} className="btn__arrow" />
            </button>
            <span className="hero__badge">
              <Icon name="sparkle" size={15} />
              10 QUESTIONS • ONE CHALLENGE
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero-visual__orbit" aria-hidden="true" />
          <div className="storm-card">
            <div className="storm-card__head">
              <span className="storm-card__live">
                <i />
                LIVE FORECAST
              </span>
              <span className="storm-card__unit">UNIT 05 · STORM</span>
            </div>

            <div className="storm-card__scene">
              <StormScene />
              <span className="storm-card__alert">
                <Icon name="bolt" size={12} />
                SEVERE
              </span>
            </div>

            <div className="storm-card__readout">
              <div>
                <span>CONDITION</span>
                <strong>Severe storm</strong>
              </div>
              <div>
                <span>WIND</span>
                <strong>
                  74 <small>km/h</small>
                </strong>
              </div>
              <div>
                <span>TEMP</span>
                <strong>
                  18 <small>°C</small>
                </strong>
              </div>
            </div>
          </div>

          <div className="float-chip float-chip--wind">
            <span className="float-chip__icon">
              <Icon name="wind" size={18} />
            </span>
            <div>
              <span>WIND ADVISORY</span>
              <strong>Gale force</strong>
            </div>
          </div>

          <div className="float-chip float-chip--alert">
            <span className="float-chip__icon float-chip__icon--yellow">
              <Icon name="bolt" size={17} />
            </span>
            <div>
              <span>GRAMMAR ALERT</span>
              <strong>Comparatives</strong>
            </div>
          </div>
        </div>
      </main>

      <section className="mission container" aria-label="Challenge details">
        <div className="mission__item">
          <span className="mission__icon">
            <Icon name="target" size={20} />
          </span>
          <div>
            <span className="mission__label">10 QUESTIONS</span>
            <p>One challenge, one storm.</p>
          </div>
        </div>
        <div className="mission__item">
          <span className="mission__icon mission__icon--yellow">
            <Icon name="star" size={20} />
          </span>
          <div>
            <span className="mission__label">100 POINTS</span>
            <p>10 points for every correct answer.</p>
          </div>
        </div>
        <div className="mission__item">
          <span className="mission__icon mission__icon--green">
            <Icon name="book" size={20} />
          </span>
          <div>
            <span className="mission__label">GRAMMAR FOCUS</span>
            <p>Comparison of adjectives &amp; adverbs.</p>
          </div>
        </div>
      </section>

      <footer className="home-foot container">
        <span>UNIT 5 · DANGEROUS WEATHER</span>
        <span>GRADE 7 · ENGLISH · PERIOD 2</span>
      </footer>
    </div>
  );
}
