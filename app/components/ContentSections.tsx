import Image from "next/image";
import type { CSSProperties, FormEvent, RefObject } from "react";
import { ACTIVITIES, EVENTS, GOALS, PROGRAMS, REVIEWS, TIERS, type GoalId } from "./site-data";

export function StatsSection() {
  return (
    <section className="statsec">
      <div className="wrap" data-scroll-reveal>
        <h2>A place for every pace</h2>
        <div className="stat-grid">
          <div>
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <b>200+</b><span>ACTIVE MEMBERS</span>
          </div>
          <div>
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21a7 7 0 0 1 14 0M9 21l3-4 3 4" />
            </svg>
            <b>3+</b><span>COACHES</span>
          </div>
          <div>
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12" />
              <path d="M1 10v4M23 10v4" />
            </svg>
            <b>6</b><span>WAYS TO TRAIN</span>
          </div>
          <div>
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20M6 15h4" />
            </svg>
            <b>4</b><span>MEMBERSHIP OPTIONS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ActivitiesSection({
  activeActivity,
  activitiesRef,
}: {
  activeActivity: number;
  activitiesRef: RefObject<HTMLElement | null>;
}) {
  return (
    <section className="activities" id="activities" aria-label="Classes and sessions" ref={activitiesRef}>
      <div className="activities-sticky">
        <div className="activity-panels">
          {ACTIVITIES.map((activity, index) => (
            <article
              className={`activity-panel${index % 2 === 1 ? " reverse" : ""}${activeActivity === index ? " on" : ""}`}
              aria-hidden={activeActivity !== index}
              key={activity.name}
            >
              <div className="activity-title">
                <span className="activity-index">{String(index + 1).padStart(2, "0")} / CLASSES & SESSIONS</span>
                <h2>{activity.name}</h2>
              </div>
              <figure className="activity-image">
                <Image
                  src={activity.image}
                  alt={activity.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 36vw"
                  loading="eager"
                />
                <figcaption>{activity.category}</figcaption>
              </figure>
              <div className="activity-description">
                <span className="activity-index">MOVE YOUR WAY</span>
                <p>{activity.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgramsSection({ goalId }: { goalId: GoalId | null }) {
  return (
    <section className="ways" id="ways">
      <div className="wrap" data-scroll-reveal>
        <h2>Ways to train with us</h2><p className="lede">The options that fit your goal are marked.</p>
        <div className="sched">
          <table>
            <thead><tr><th>Option</th><th>What you get</th><th>Best for</th></tr></thead>
            <tbody>
              {PROGRAMS.map((program) => {
                const match = goalId === program[2];
                const label = match ? "Your goal" : GOALS.find((item) => item.id === program[2])?.name;
                return <tr key={program[0]} className={match ? "match" : ""}><td data-label="Option">{program[0]}</td><td data-label="What you get">{program[1]}</td><td data-label="Best for"><span className="tag">{label}</span></td></tr>;
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function EventsSection() {
  return (
    <section className="events" id="events">
      <div className="wrap">
        <h2>What we’ve hosted</h2><p className="lede">Race days, challenges and open days.</p>
        <div className="events-stack">
          {EVENTS.map(([date, title, text, numbers, className], index) => (
            <article className={`ev ${className}`} style={{ "--i": index } as CSSProperties} key={title}>
              <div className="et"><span>{date}</span><div><h3>{title}</h3><p>{text}</p></div><span className="en">{numbers}</span></div>
              <div className="em">Event photo</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Review = (typeof REVIEWS)[number];

function ReviewCards({ items, row }: { items: readonly Review[]; row: string }) {
  return [...items, ...items].map(([name, text], index) => (
    <article className="review-card" key={`${row}-${index}`}>
      <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
      <p>{text}</p>
      <div className="review-author">
        <span className={`review-avatar a${index % 3}`} aria-hidden="true">{name[0]}</span>
        <span><b>{name}</b></span>
      </div>
    </article>
  ));
}

export function ReviewsSection() {
  return (
    <section className="reviews" id="reviews">
      <div className="wrap" data-scroll-reveal>
        <h2>What members say</h2><p className="lede">Sample reviews. Replace them with real Google reviews.</p>
      </div>
      <div className="review-marquee" aria-label="Member reviews">
        <div className="review-row"><ReviewCards items={REVIEWS} row="first" /></div>
        <div className="review-row reverse"><ReviewCards items={[...REVIEWS].reverse()} row="second" /></div>
      </div>
    </section>
  );
}

export function MembershipSection({ suggestedTier }: { suggestedTier: number | null }) {
  return (
    <section className="join" id="join">
      <div className="wrap" data-scroll-reveal>
        <h2>Membership</h2><p className="lede">Pick a plan length. Longer commitments have a lower monthly price.</p>
        <div className="tiers">
          {TIERS.map((tier, index) => (
            <div className={`tier ${suggestedTier === index ? "rec" : ""}`} key={tier.name}>
              {suggestedTier === index && <span className="pick">Suggested for you</span>}
              <h3>{tier.name}</h3>
              <div className="price">₹{tier.price.toLocaleString("en-IN")} <small>/ {tier.months} {tier.months === 1 ? "month" : "months"}</small></div>
              <div className="tot">₹{(tier.price / tier.months).toLocaleString("en-IN", { maximumFractionDigits: 2 })}/month when billed upfront</div>
              <div className="fee">+ ₹1,000 registration fee, paid once</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CoachesSection() {
  return (
    <section className="coaches" id="coaches">
      <div className="wrap" data-scroll-reveal>
        <h2>Meet the coaches</h2><p className="lede">Photos go here.</p>
        <div className="coach-grid">
          {["Strength & powerlifting","Fat loss & conditioning","Mobility & rehab","Beginners & group classes"].map((speciality) => (
            <div className="coach" key={speciality}><div className="ph">photo</div><b>Coach name</b><span>{speciality}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ status, onSubmit }: { status: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <section className="cta" id="trial">
      <div className="wrap" data-scroll-reveal>
        <h2>Your first rep starts here.</h2><p>Pick a plan, check out the floor, or just ask us anything.</p>
        <div className="crow"><a className="btn" href="#join">See membership plans</a><a className="btn ghost" href="#ways">Explore programs</a></div>
        <div className="contact-bottom">
          <div className="query-section">
            <h3>Ask any query</h3>
            <p>Questions about membership, classes or training?</p>
            <a className="query-email" href="mailto:revivefitnessclubjrg@gmail.com">
              revivefitnessclubjrg@gmail.com
            </a>
            <form onSubmit={onSubmit}>
              <input name="name" placeholder="Your name" aria-label="Your name" required />
              <input name="phone" placeholder="Phone or email" aria-label="Phone or email" required />
              <textarea name="query" placeholder="What would you like to know?" aria-label="Your query" rows={4} required />
              <button className="btn" type="submit">Send query</button>
            </form>
            <div className="status" role="status">{status}</div>
          </div>
          <div className="location-map">
            <iframe
              title="Revive Fitness Club location"
              src="https://www.google.com/maps?q=Revive%20Fitness%20Club&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="location-link"
              href="https://maps.app.goo.gl/n9Qz8grsJJ6BsuUV6"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Open gym location in Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
