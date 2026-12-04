"use client";

import React, {
  useRef,
  useState,
  useEffect,
  useLayoutEffect,
} from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
import Loading from "../components/Loading";
import BackButton from "../components/BackButton";
import SeoSchema from "../components/SeoSchema";
import { pricingSchema } from "../lib/schema";
import { CATEGORIES, PLANS, ADDONS } from "../lib/plans";
import "./pricing.css";

const CONTACT_EMAIL = "unisoftpvt@gmail.com";

const TRUST = [
  "Fixed prices, no hidden fees",
  "Secure payments through Stripe",
  "Source files and access are yours",
  "A named project lead on every job",
];

/* Every figure here comes from the offers already stated on this page. */
const PROOF = [
  { n: "7 days", l: "Launch website delivery" },
  { n: "48 hrs", l: "Written audit plan" },
  { n: "30 days", l: "Free support after launch" },
  { n: "100%", l: "Code and accounts handed to you" },
];

const CREDENTIALS = [
  "Google Ads Certified",
  "Meta Ads Specialist",
  "Stripe Payments Secured",
  "Based in Wyoming, USA",
];

const STEPS = [
  {
    t: "Tell us what you need",
    d: "Pick a package or book the free audit. We reply with a clear scope and timeline.",
  },
  {
    t: "We build and show progress",
    d: "You see work in progress, give feedback, and we refine until you are happy.",
  },
  {
    t: "Launch and support",
    d: "We go live, hand everything over, and stay on hand through your support period.",
  },
];

const FAQ = [
  [
    "Can I change packages later?",
    "Yes. You can upgrade at any time and we credit what you have already paid toward the new scope.",
  ],
  [
    "How does payment work?",
    "Fixed packages are paid securely online through Stripe. Custom quotes are agreed in writing before any work starts.",
  ],
  [
    "What is not included in ad packages?",
    "Ad spend is paid directly to Meta or Google, separate from our monthly fee, so you always control your budget.",
  ],
  [
    "Do I own what you build?",
    "Yes. Code, designs, accounts and content are handed over to you when the project is complete.",
  ],
  [
    "My project does not fit a package. What now?",
    "Book a free audit or choose a custom quote. We will scope it and give you a fixed price.",
  ],
];

const validationSchema = Yup.object({
  name: Yup.string().required("Enter your name"),
  email: Yup.string()
    .email("Enter a valid email")
    .required("Enter your email"),
});

/* Fades an element in once when it scrolls into view. */
function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`rv ${shown ? "in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Pins the window scroll position while the page height animates,
   so opening or closing an FAQ item never moves the viewport. */
function pinScroll(ms = 350) {
  const y = window.scrollY;
  const start = performance.now();
  let raf;

  const stop = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
  };

  const tick = () => {
    if (Math.abs(window.scrollY - y) > 0.5) {
      window.scrollTo({ top: y, behavior: "instant" });
    }
    if (performance.now() - start < ms) {
      raf = requestAnimationFrame(tick);
    } else {
      stop();
    }
  };

  // If the person scrolls on their own, stop holding the position.
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);
  tick();
}

function FaqItem({ id, q, a, open, onToggle }) {
  return (
    <div className={`up-qa ${open ? "open" : ""}`}>
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
        >
          <span>{q}</span>
          <i aria-hidden="true" />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className="up-qa-panel"
      >
        <div>
          <p>{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [cat, setCat] = useState("web");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState("");
  const [openFaq, setOpenFaq] = useState([]);

  const formRef = useRef(null);
  const tabsRef = useRef(null);
  const gridRef = useRef(null);
  const scrollYRef = useRef(null);

  const [gridMinHeight, setGridMinHeight] = useState(0);

  // Restore the scroll position right after the new category renders,
  // before the browser paints.
  useLayoutEffect(() => {
    const y = scrollYRef.current;
    if (y === null) return;

    const restore = () => window.scrollTo({ top: y, behavior: "instant" });

    restore();
    const raf = requestAnimationFrame(() => {
      restore();
      scrollYRef.current = null;
    });

    return () => cancelAnimationFrame(raf);
  }, [cat]);

  // Close the modal with Escape.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const changeCategory = (category) => {
    if (category === cat) return;

    scrollYRef.current = window.scrollY;
    if (gridRef.current) {
      setGridMinHeight(gridRef.current.offsetHeight);
    }

    setCat(category);
  };

  const choose = (item) => {
    setDone("");
    setSelected(item);
  };

  const close = () => {
    setSelected(null);
    setDone("");
  };

  const checkout = async (plan) => {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        planId: plan.id,
      }),
    });

    const data = await res.json();

    if (!res.ok || !data.url) {
      throw new Error(data.error || "Could not start checkout");
    }

    window.location.href = data.url;
  };

  const onSubmit = async (values, { resetForm }) => {
    try {
      setLoading(true);

      await emailjs.sendForm(
        "service_x7b7qei",
        "template_0ds7q6l",
        formRef.current,
        "5NYUNk6egOmHicaIZ"
      );

      if (selected.id && !selected.custom) {
        await checkout(selected);
        return;
      }

      setDone("Thanks, we have your request and will be in touch soon.");

      resetForm();
    } catch (err) {
      console.error(err);

      alert(
        err?.text ||
          err?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const isCheckout = selected && selected.id && !selected.custom;

  return (
    <>
      <SeoSchema schema={pricingSchema} />

      {loading && <Loading />}

      <main className="up">
        <span className="up-orb up-orb-a" aria-hidden="true" />
        <span className="up-orb up-orb-b" aria-hidden="true" />

        <BackButton />

        {/* HERO */}
        <header className="up-hero">
          <h1 className="hx" style={{ "--d": "120ms" }}>
            Transparent Pricing. Powerful Digital Solutions.
          </h1>

          <p className="hx" style={{ "--d": "240ms" }}>
           Explore flexible pricing for web development, custom software, AI automation, SEO and digital marketing. Choose the right solution to move your business forward—with no hidden costs.
          </p>

          <ul className="up-trust hx" style={{ "--d": "360ms" }}>
            {TRUST.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </header>

        {/* PROOF BAR */}
        <Reveal as="section" className="up-proof" aria-label="What you can count on">
          {PROOF.map((p) => (
            <div key={p.l}>
              <strong>{p.n}</strong>
              <span>{p.l}</span>
            </div>
          ))}
        </Reveal>

        {/* FREE AUDIT */}
        <Reveal as="section" className="up-audit">
          <div>
            <h2>
              Not sure where to start? Get a free growth and automation
              audit.
            </h2>

            <p>
              A 30-minute call, then a written plan within 48 hours showing
              where AI, automation or a better website can save you time or
              win you customers. The audit fee is credited toward any
              project you book.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              choose({
                title: "Free Growth & Automation Audit",
                tag: "Free",
              })
            }
          >
            Book my free audit
          </button>
        </Reveal>

        {/* CATEGORY TABS */}
        <Reveal className="up-tabs-wrap">
          <div className="up-tabs" role="tablist" ref={tabsRef}>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                aria-controls="pricing-panels"
                className={cat === c.id ? "on" : ""}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => changeCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* PRICING CARDS */}
        <div
          className="up-grid"
          id="pricing-panels"
          role="tabpanel"
          ref={gridRef}
          style={{ minHeight: gridMinHeight || undefined }}
        >
          {PLANS[cat].map((p, i) => (
            <article
              key={`${cat}-${p.id}`}
              className={`up-card ${p.popular ? "pop" : ""}`}
              style={{ "--i": i }}
            >
              {p.popular && <span className="up-pop">Most chosen</span>}

              <h3>{p.title}</h3>

              <p className="up-desc">{p.desc}</p>

              <div className="up-price">
                <strong>{p.tag}</strong>
                <span>{p.unit}</span>
              </div>

              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <button type="button" onClick={() => choose(p)}>
                {p.custom ? "Request a quote" : "Get started"}
              </button>

              <p className="up-secure">
                {p.custom
                  ? "Quote agreed in writing before work starts"
                  : "Secure checkout with Stripe"}
              </p>
            </article>
          ))}
        </div>

        {/* CREDENTIALS */}
        <Reveal as="ul" className="up-creds" aria-label="Credentials">
          {CREDENTIALS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </Reveal>

        {/* ADDONS */}
        <section className="up-addons">
          <Reveal as="h2">Add-on services</Reveal>

          <div>
            {ADDONS.map((a, i) => (
              <Reveal key={a.title} delay={i * 60}>
                <button
                  type="button"
                  onClick={() =>
                    choose({
                      title: a.title,
                      tag: a.tag,
                    })
                  }
                >
                  <span>{a.title}</span>
                  <em>{a.tag}</em>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="up-steps">
          <Reveal as="h2">How working with UniSoft goes</Reveal>

          <ol>
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 120}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className="up-faq">
          <Reveal className="up-faq-intro">
            <h2>Questions people ask before they start</h2>
            <p>
              Straight answers on pricing, payment and ownership. If yours is
              not here, a real person will reply.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="up-faq-mail">
              <span>Email us</span>
              <strong>{CONTACT_EMAIL}</strong>
            </a>
          </Reveal>

          <Reveal className="up-faq-list" delay={120}>
            {FAQ.map(([q, a], i) => (
              <FaqItem
                key={q}
                id={`faq-${i}`}
                q={q}
                a={a}
                open={openFaq.includes(i)}
                onToggle={() => {
                  pinScroll();
                  setOpenFaq((prev) =>
                    prev.includes(i)
                      ? prev.filter((n) => n !== i)
                      : [...prev, i]
                  );
                }}
              />
            ))}
          </Reveal>
        </section>

        {/* FINAL CTA */}
        <Reveal as="section" className="up-final">
          <h2>Prefer to talk it through first?</h2>

          <p>
            Tell us about your project and we will recommend the right
            package, even if it is not on this page.
          </p>

          <button
            type="button"
            onClick={() =>
              choose({
                title: "General enquiry",
                tag: "To be quoted",
              })
            }
          >
            Talk to our team
          </button>
        </Reveal>
      </main>

      {/* CONTACT / CHECKOUT MODAL */}
      {selected && (
        <div className="up-modal" onClick={close}>
          <div
            className="up-dialog"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{isCheckout ? "Almost there" : "Tell us about you"}</h2>

            <p className="up-sub">
              {isCheckout
                ? "Enter your details, then you will be taken to secure Stripe checkout."
                : "Share your details and we will reply with next steps."}
            </p>

            {done ? (
              <>
                <p className="up-done">{done}</p>

                <button type="button" className="up-btn" onClick={close}>
                  Close
                </button>
              </>
            ) : (
              <Formik
                key={selected.title}
                initialValues={{
                  name: "",
                  email: "",
                  package: selected.title,
                  priceTag: selected.tag,
                }}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
              >
                <Form ref={formRef}>
                  <label>
                    Your name
                    <Field name="name" autoComplete="name" />
                  </label>

                  <ErrorMessage name="name" component="div" className="up-err" />

                  <label>
                    Your email
                    <Field name="email" type="email" autoComplete="email" />
                  </label>

                  <ErrorMessage name="email" component="div" className="up-err" />

                  <label>
                    Selected package
                    <Field name="package" readOnly />
                  </label>

                  <label>
                    Price
                    <Field name="priceTag" readOnly />
                  </label>

                  <div className="up-actions">
                    <button type="submit" className="up-btn">
                      {isCheckout ? "Continue to payment" : "Send request"}
                    </button>

                    <button type="button" className="up-ghost" onClick={close}>
                      Cancel
                    </button>
                  </div>

                  <p className="up-fine">
                    {isCheckout
                      ? "Payments are processed by Stripe. We never see or store your card details."
                      : "We will only use your details to reply to this request."}
                  </p>
                </Form>
              </Formik>
            )}
          </div>
        </div>
      )}
    </>
  );
}