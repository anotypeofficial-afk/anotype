"use client";

import { useState } from "react";
import Link from "next/link";
import { FONT_VAR_CLASSES } from "@/data/site-data";
import { whatsappOrderUrl } from "@/config/brand";
import { AnotypeLogoMark } from "@/components/motion/CrayonIcons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      className={`auth-v2 ${FONT_VAR_CLASSES}`}
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 20px",
      }}
    >
      <div
        style={{
          width: "min(420px, 100%)",
          background: "#fcfbf9",
          border: "1px solid #e0ded8",
          borderRadius: "24px",
          padding: "32px 28px",
          boxShadow: "0 30px 60px -40px rgba(15,32,56,.28)",
        }}
      >
        <Link className="auth-logo auth-logo--top" href="/">
          <i className="an-mark" style={{ background: "transparent", boxShadow: "none" }}>
            <AnotypeLogoMark size={30} />
          </i>
          ANOTYPE
        </Link>

        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "30px",
            lineHeight: 1.15,
            margin: "0 0 8px",
          }}
        >
          Welcome back
        </h1>
        <p style={{ color: "#505a68", fontSize: "14.5px", margin: "0 0 22px" }}>
          Sign in to manage your digital invitations and guest RSVPs.
        </p>

        {submitted ? (
          <div
            style={{
              background: "#eaeef4",
              border: "1px solid #e0ded8",
              borderRadius: "16px",
              padding: "16px",
              color: "#0f2038",
              fontSize: "14px",
              lineHeight: 1.5,
            }}
          >
            <b>Local Frontend Mode</b>
            <p style={{ margin: "6px 0 12px", color: "#131b26" }}>
              Backend authentication is disabled in this standalone ANOTYPE frontend build.
            </p>
            <Link
              href="/wedding-invitation-templates"
              style={{ fontWeight: 700, color: "#0f2038", textDecoration: "underline" }}
            >
              Browse all 18 templates →
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            style={{ display: "grid", gap: "14px" }}
          >
            <label style={{ display: "grid", gap: "6px", fontSize: "13px", color: "#505a68" }}>
              <span>Email address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="simran@example.com"
                className="input"
                style={{
                  height: "44px",
                  padding: "0 14px",
                  borderRadius: "12px",
                  border: "1px solid #e0ded8",
                  color: "#131b26",
                  fontSize: "15px",
                }}
              />
            </label>
            <button
              type="submit"
              className="btn-primary"
              style={{
                height: "46px",
                color: "#f6f5f2",
                border: 0,
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                marginTop: "4px",
              }}
            >
              Continue
            </button>
          </form>
        )}

        <p style={{ marginTop: "20px", fontSize: "13.5px", color: "#505a68", textAlign: "center", display: "grid", gap: "8px" }}>
          <a
            href={whatsappOrderUrl("Hi ANOTYPE, I need help with my digital invitation order.")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#0f2038", fontWeight: 700, textDecoration: "underline" }}
          >
            Order or chat with us on WhatsApp →
          </a>
          <Link href="/" style={{ color: "#505a68", fontWeight: 600 }}>
            ← Back to landing page
          </Link>
        </p>
      </div>
    </div>
  );
}
