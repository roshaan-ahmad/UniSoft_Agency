
"use client";

import React, { useRef, useState, useLayoutEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
import Loading from "../components/Loading";
import BackButton from "../components/BackButton";
import SeoSchema from "../components/SeoSchema";
import { pricingSchema } from "../lib/schema";
import { CATEGORIES, PLANS, ADDONS } from "../lib/plans";
import "./pricing.css";

const TRUST = [
  "Fixed prices, no hidden fees",
  "Secure payments through Stripe",
  "Source files and access are yours",
  "A named project lead on every job",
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

export default function PricingPage() {
  const [cat, setCat] = useState("web");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState("");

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

    restore(); // before paint
    const raf = requestAnimationFrame(() => {
      restore(); // after any late browser adjustment
      scrollYRef.current = null;
    });

    return () => cancelAnimationFrame(raf);
  }, [cat]);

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

      setDone(
        "Thanks, we have your request and will be in touch soon."
      );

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

  return (
    <>
      <SeoSchema schema={pricingSchema} />

      {loading && <Loading />}

      <main className="up">
        <BackButton />

        {/* HERO */}
        <header className="up-hero">
          <h1>
            Clear pricing for websites, software, Automation, marketing.
          </h1>

          <p>
            Choose a fixed-price package, or start with a free audit
            and we will tell you exactly what will move your business
            forward.
          </p>

          <ul className="up-trust">
            {TRUST.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </header>

        {/* FREE AUDIT */}
        <section className="up-audit">
          <div>
            <h2>
              Not sure where to start? Get a free growth and
              automation audit.
            </h2>

            <p>
              A 30-minute call, then a written plan within 48 hours
              showing where AI, automation or a better website can
              save you time or win you customers. The audit fee is
              credited toward any project you book.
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
        </section>

        {/* CATEGORY TABS */}
        <div
          className="up-tabs"
          role="tablist"
          ref={tabsRef}
        >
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

        {/* PRICING CARDS */}
        <div
          className="up-grid"
          id="pricing-panels"
          role="tabpanel"
          ref={gridRef}
          style={{ minHeight: gridMinHeight || undefined }}
        >
          {PLANS[cat].map((p) => (
            <article
              key={p.id}
              className={`up-card ${p.popular ? "pop" : ""}`}
            >
              {p.popular && (
                <span className="up-pop">Most chosen</span>
              )}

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

              <button
                type="button"
                onClick={() => choose(p)}
              >
                {p.custom ? "Request a quote" : "Get started"}
              </button>
            </article>
          ))}
        </div>

        {/* ADDONS */}
        <section className="up-addons">
          <h2>Add-on services</h2>

          <div>
            {ADDONS.map((a) => (
              <button
                type="button"
                key={a.title}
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
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="up-steps">
          <h2>How working with UniSoft goes</h2>

          <ol>
            {STEPS.map((s) => (
              <li key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className="up-faq">
          <h2>Questions people ask before they start</h2>

          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        {/* FINAL CTA */}
        <section className="up-final">
          <h2>Prefer to talk it through first?</h2>

          <p>
            Tell us about your project and we will recommend the
            right package, even if it is not on this page.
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
        </section>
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
            <h2>
              {selected.id && !selected.custom
                ? "Almost there"
                : "Tell us about you"}
            </h2>

            <p className="up-sub">
              {selected.id && !selected.custom
                ? "Enter your details, then you will be taken to secure Stripe checkout."
                : "Share your details and we will reply with next steps."}
            </p>

            {done ? (
              <>
                <p className="up-done">{done}</p>

                <button
                  type="button"
                  className="up-btn"
                  onClick={close}
                >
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
                    <Field
                      name="name"
                      autoComplete="name"
                    />
                  </label>

                  <ErrorMessage
                    name="name"
                    component="div"
                    className="up-err"
                  />

                  <label>
                    Your email
                    <Field
                      name="email"
                      type="email"
                      autoComplete="email"
                    />
                  </label>

                  <ErrorMessage
                    name="email"
                    component="div"
                    className="up-err"
                  />

                  <label>
                    Selected package
                    <Field name="package" readOnly />
                  </label>

                  <label>
                    Price
                    <Field name="priceTag" readOnly />
                  </label>

                  <div className="up-actions">
                    <button
                      type="submit"
                      className="up-btn"
                    >
                      {selected.id && !selected.custom
                        ? "Continue to payment"
                        : "Send request"}
                    </button>

                    <button
                      type="button"
                      className="up-ghost"
                      onClick={close}
                    >
                      Cancel
                    </button>
                  </div>
                </Form>
              </Formik>
            )}
          </div>
        </div>
      )}
    </>
  );
}
