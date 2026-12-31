import PrivacyPolicy from "./pages/PrivacyPolicy";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { createContext, useContext, useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { LanguageProvider } from "./context/LanguageContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Waitlist from "./pages/Waitlist";
import Admin from "./pages/Admin";
import Auth from "./pages/AuthPages";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import JuriChat from "./components/JuriChat";
import SmartBook from "./components/SmartBook";

export const ThemeContext = createContext(null);
export function useTheme() {
  return useContext(ThemeContext);
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// ── Breathe keyframes injected once ─────────────────────────────
function DotBackground() {
  return (
    <style>{`@keyframes breathe { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }`}</style>
  );
}

function JuriFace({ size = 32, smiling = false }) {
  // Palette
  const skin = "#f4d2b4";
  const skinShade = "#e0b898";
  const hair = "#3a2418";
  const hairLight = "#5a3a26";
  const lips = "#c04a4a";
  const feature = "#1a160c";
  const blush = "rgba(232,130,120,0.6)";

  // Design fills the full 48x48 viewBox — when placed in a circular button with
  // overflow:hidden + borderRadius:50%, the face fills the circle edge-to-edge.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background wash (face warm tone fills whole circle) */}
      <rect width="48" height="48" fill={skin} />

      {/* Back / side hair — covers the top & frames the sides */}
      <path
        d="M0 24 Q0 4 24 2 Q48 4 48 24 L48 48 L38 48 Q38 34 36 24 Q30 18 24 18 Q18 18 12 24 Q10 34 10 48 L0 48 Z"
        fill={hair}
      />

      {/* Face oval (covers a bit of the back hair so face reads clean) */}
      <ellipse cx="24" cy="27" rx="14" ry="15" fill={skin} />

      {/* Hair fringe / bangs */}
      <path
        d="M10 20 Q12 10 24 8 Q36 10 38 20 Q34 14 28 16 Q24 13 20 16 Q14 14 10 20 Z"
        fill={hair}
      />
      <path
        d="M11 20 Q17 16 24 18 Q31 16 37 20"
        stroke={hairLight}
        strokeWidth="0.6"
        fill="none"
        opacity="0.7"
      />

      {/* Subtle chin shading */}
      <path
        d="M14 36 Q24 44 34 36"
        stroke={skinShade}
        strokeWidth="0.6"
        fill="none"
        opacity="0.4"
      />

      {/* Eyebrows */}
      {smiling ? (
        <>
          <path
            d="M14.5 22 Q18 20.5 21 22"
            stroke={hair}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M27 22 Q30 20.5 33.5 22"
            stroke={hair}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M15 23 Q18 22 21 23"
            stroke={hair}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M27 23 Q30 22 33 23"
            stroke={hair}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Eyes */}
      {smiling ? (
        // Happy / squinted curved arcs
        <>
          <path
            d="M15 27 Q18 24.5 21 27"
            stroke={feature}
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M27 27 Q30 24.5 33 27"
            stroke={feature}
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : (
        // Neutral — filled ovals with tiny highlight
        <>
          <ellipse
            cx="18.5"
            cy="27"
            rx="1.4"
            ry="1.9"
            fill={feature}
          />
          <ellipse
            cx="29.5"
            cy="27"
            rx="1.4"
            ry="1.9"
            fill={feature}
          />
          <circle cx="18.9" cy="26.4" r="0.45" fill="#fff" />
          <circle cx="29.9" cy="26.4" r="0.45" fill="#fff" />
        </>
      )}

      {/* Nose hint */}
      <path
        d="M24 29 Q23 32 24.4 33"
        stroke={skinShade}
        strokeWidth="0.9"
        fill="none"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Cheek blush (always on, stronger when smiling) */}
      <circle
        cx="14.5"
        cy="33"
        r={smiling ? "2.4" : "1.6"}
        fill={blush}
        opacity={smiling ? 0.9 : 0.5}
      />
      <circle
        cx="33.5"
        cy="33"
        r={smiling ? "2.4" : "1.6"}
        fill={blush}
        opacity={smiling ? 0.9 : 0.5}
      />

      {/* Mouth */}
      {smiling ? (
        <path
          d="M18 36 Q24 42 30 36"
          stroke={lips}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M20 36 Q24 37.5 28 36"
          stroke={lips}
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      )}

      {/* Gold earrings */}
      <circle cx="7.5" cy="30" r="1.2" fill="#c9a84c" />
      <circle cx="40.5" cy="30" r="1.2" fill="#c9a84c" />
    </svg>
  );
}

function AILawyerBtn({ onPickChat, onPickRights }) {
  const tk = useTokens();
  const [hovered, setHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const pick = (action) => {
    setMenuOpen(false);
    if (action === "chat") onPickChat();
    if (action === "rights") onPickRights();
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "2rem",
        right: "2rem",
        zIndex: 9999,
      }}
    >
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: "calc(100% + 0.85rem)",
            display: "flex",
            flexDirection: "column",
            gap: "0.65rem",
            width: "190px",
            animation: "juriOptionsIn 0.22s cubic-bezier(.22,1,.36,1)",
          }}
        >
          <style>{`@keyframes juriOptionsIn { from { opacity: 0; transform: translateY(8px) scale(.97) } to { opacity: 1; transform: none } }`}</style>
          {[
            { id: "chat", title: "Chat", subtitle: "Talk to Juri", icon: "ai" },
            { id: "rights", title: "Your Rights", subtitle: "Explore legal rights", icon: "rights" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => { e.stopPropagation(); pick(item.id); }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                width: "100%",
                padding: "0.85rem 0.9rem",
                borderRadius: "15px",
                border: `1px solid ${tk.goldBorder}`,
                background: tk.isDark ? "rgba(22,20,18,0.98)" : "rgba(255,254,252,0.98)",
                color: tk.textPrimary,
                boxShadow: tk.isDark ? "0 10px 30px rgba(0,0,0,.45)" : "0 10px 28px rgba(0,0,0,.13)",
                textAlign: "left",
                cursor: "pointer",
                transition: "transform .18s ease, border-color .18s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = tk.gold; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = tk.goldBorder; }}
            >
              <span style={{ width: "42px", height: "42px", flexShrink: 0, borderRadius: "12px", display: "grid", placeItems: "center", background: "transparent", color: tk.gold }}>
                {item.icon === "ai" ? (
                  <svg width="42" height="42" viewBox="0 0 512 512" fill="none" aria-hidden="true">
                    <defs><linearGradient id="juriAiGradient" x1="80" y1="40" x2="400" y2="490" gradientUnits="userSpaceOnUse"><stop stopColor="#579CF5"/><stop offset=".48" stopColor="#6B35F4"/><stop offset="1" stopColor="#8D08A7"/></linearGradient></defs>
                    <path d="M200 112 L246 245 L379 292 L246 339 L200 472 L153 339 L20 292 L153 245 Z" stroke="url(#juriAiGradient)" strokeWidth="34" strokeLinejoin="round" strokeLinecap="round"/>
                    <path d="M392 18 L418 91 L491 117 L418 143 L392 216 L366 143 L293 117 L366 91 Z" stroke="url(#juriAiGradient)" strokeWidth="28" strokeLinejoin="round" strokeLinecap="round"/>
                    <path d="M80 90 V146 M52 118 H108" stroke="url(#juriAiGradient)" strokeWidth="28" strokeLinecap="round"/>
                  </svg>
                ) : (
                  <svg width="42" height="42" viewBox="0 0 512 512" fill="none" aria-hidden="true">
                    <g strokeLinecap="round" strokeLinejoin="round">
                      <path d="M38 456 L234 250" stroke="#793B2E" strokeWidth="54"/>
                      <path d="M38 456 L234 250" stroke="#8E4435" strokeWidth="38"/>
                      <path d="M187 296 L230 253" stroke="#8B3D31" strokeWidth="44"/>
                      <path d="M214 273 L238 297" stroke="#B95D50" strokeWidth="36"/>
                      <g transform="rotate(-45 306 157)">
                        <rect x="226" y="66" width="160" height="182" rx="16" fill="#A64D3F"/>
                        <rect x="226" y="66" width="160" height="38" rx="15" fill="#873D30"/>
                        <rect x="226" y="112" width="160" height="38" rx="14" fill="#FFCC70"/>
                        <rect x="226" y="158" width="160" height="38" rx="14" fill="#FFA72F"/>
                        <rect x="226" y="204" width="160" height="38" rx="14" fill="#713328"/>
                        <rect x="208" y="56" width="196" height="34" rx="17" fill="#873D30"/>
                        <rect x="208" y="226" width="196" height="34" rx="17" fill="#713328"/>
                      </g>
                      <path d="M275 401 H450 Q478 401 493 432 L506 461 Q510 474 494 474 H190 Q175 474 182 458 L198 430 Q215 401 244 401 Z" fill="#8A4032"/>
                      <path d="M244 382 H423 Q440 382 440 400 V410 H236 V392 Q236 382 244 382 Z" fill="#B95D50"/>
                      <path d="M451 330 L456 313 M478 350 L488 339 M490 374 L507 370" stroke="#FFCC70" strokeWidth="17"/>
                    </g>
                  </svg>
                )}
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                <span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: "0.98rem", fontWeight: 700 }}>{item.title}</span>
                <span style={{ fontFamily: "'Roboto Serif', Georgia, serif", fontSize: "0.7rem", color: tk.textMuted }}>{item.subtitle}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      <div
        style={{
          position: "absolute",
          bottom: "calc(100% + 0.75rem)",
          right: 0,
          background: tk.isDark ? "rgba(22,20,18,0.97)" : "rgba(255,254,252,0.97)",
          border: `1px solid ${tk.goldBorder}`,
          borderRadius: "12px",
          padding: "0.5rem 0.875rem",
          boxShadow: tk.isDark ? "0 8px 32px rgba(0,0,0,0.5)" : "0 8px 24px rgba(0,0,0,0.12)",
          whiteSpace: "nowrap",
          fontFamily: "'Roboto Serif', Georgia, serif",
          fontSize: "0.8125rem",
          color: tk.textSecondary,
          pointerEvents: "none",
          opacity: hovered && !menuOpen ? 1 : 0,
          transform: hovered && !menuOpen ? "translateY(0)" : "translateY(6px)",
          transition: "opacity 0.2s ease, transform 0.2s ease",
        }}
      >
        Stuck? <span style={{ color: tk.gold, fontWeight: 600 }}>Juri</span> is here to help
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen((open) => !open);
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Open Juri options"
        aria-expanded={menuOpen}
        style={{
          width: "68px",
          height: "68px",
          borderRadius: "50%",
          background: hovered || menuOpen
            ? `linear-gradient(135deg, ${tk.gold}, #a07830)`
            : tk.isDark ? "#fdf5e8" : "#fff8ec",
          border: `2px solid ${hovered || menuOpen ? tk.gold : tk.goldBorder}`,
          overflow: "hidden",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: hovered || menuOpen
            ? (tk.isDark
              ? "0 0 0 8px rgba(201,168,76,0.12), 0 12px 32px rgba(0,0,0,0.5)"
              : "0 0 0 8px rgba(201,168,76,0.18), 0 12px 32px rgba(0,0,0,0.15)")
            : tk.isDark
            ? "0 4px 20px rgba(0,0,0,0.5)"
            : "0 4px 20px rgba(0,0,0,0.12)",
          transform: hovered || menuOpen ? "scale(1.1)" : "scale(1)",
          transition: "all 0.25s cubic-bezier(.34,1.56,.64,1)",
          padding: 0,
        }}
      >
        <JuriFace size={68} smiling={hovered || menuOpen} />
      </button>
    </div>
  );
}

export function useTokens() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return {
    isDark,
    bg: isDark ? "#0a0a0a" : "#dcdcdc",
    surface: isDark
      ? "rgba(22,20,18,0.88)"
      : "rgba(218,212,200,0.90)",
    surfaceBorder: isDark
      ? "rgba(255,220,100,0.10)"
      : "rgba(160,120,40,0.15)",
    gold: isDark ? "#c9a84c" : "#a07830",
    goldLight: isDark
      ? "rgba(201,168,76,0.12)"
      : "rgba(160,120,40,0.09)",
    goldBorder: isDark
      ? "rgba(201,168,76,0.25)"
      : "rgba(160,120,40,0.22)",
    textPrimary: isDark ? "#f2eed8" : "#1a160c",
    textSecondary: isDark
      ? "rgba(242,238,216,0.72)"
      : "rgba(26,22,12,0.68)",
    textMuted: isDark
      ? "rgba(242,238,216,0.48)"
      : "rgba(26,22,12,0.42)",
    inputBg: isDark
      ? "rgba(255,255,255,0.04)"
      : "rgba(0,0,0,0.025)",
    inputBorder: isDark
      ? "rgba(255,220,100,0.14)"
      : "rgba(160,120,40,0.16)",
    divider: isDark
      ? "rgba(255,220,100,0.08)"
      : "rgba(160,120,40,0.10)",
    btnBg: isDark ? "#c9a84c" : "#1a160c",
    btnText: isDark ? "#0e0e0f" : "#f9f7f4",
    danger: "#e05252",
    success: "#3da87a",
  };
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/privacy" element={<PrivacyPolicy />} />

        <Route
          path="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />

        <Route
          path="/about"
          element={
            <PageWrapper>
              <About />
            </PageWrapper>
          }
        />

        <Route
          path="/contact"
          element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          }
        />

        <Route
          path="/waitlist"
          element={
            <PageWrapper>
              <Waitlist />
            </PageWrapper>
          }
        />

        <Route
          path="/auth"
          element={
            <PageWrapper>
              <Auth />
            </PageWrapper>
          }
        />

        <Route
          path="/dashboard"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            </PageWrapper>
          }
        />

        <Route
          path="/admin"
          element={
            <PageWrapper>
              <ProtectedRoute adminOnly>
                <Admin />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function SmartBookBtn({ onOpen }) {
  const tk = useTokens();
  return (
    <>
      <style>{`
        .rights-get-started {
          width: 9em;
          height: 3em;
          padding: 0;
          border-radius: 30em;
          font-family: inherit;
          font-size: 15px;
          border: none;
          position: relative;
          overflow: hidden;
          z-index: 1;
          background: #f4f0e6;
          color: #171717;
          box-shadow: none;
          transition: color .25s ease, transform .2s ease;
          isolation: isolate;
          display: block;
          box-sizing: border-box;
        }

        .rights-get-started::before {
          content: '';
          width: 0;
          height: 3em;
          border-radius: 30em;
          position: absolute;
          top: 0;
          left: 0;
          background: ${tk.gold};
          transition: .5s ease;
          display: block;
          z-index: -1;
        }

        .rights-get-started:hover {
          color: #fff;
        }

        .rights-get-started:hover::before {
          width: 9em;
        }
      `}</style>
      <div style={{ position: "fixed", top: "5.8rem", left: "0.75rem", zIndex: 9999 }}>
      <button
        type="button"
        onClick={onOpen}
        className="rights-get-started"
        style={{
          cursor: "pointer",
        }}
      >
        <span style={{ position: "relative", zIndex: 2 }}>Your Rights</span>
      </button>
    </div>
    </>
  );
}

function JusticeHologramLoader() {
  return (
    <>
      <style>{`
        @keyframes juriLoaderSpin { to { transform: rotate(360deg); } }
        @keyframes juriLoaderPulse {
          0%, 100% { opacity: .55; transform: scale(.94); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        .juri-loader-backdrop {
          position: fixed; inset: 0; z-index: 20000;
          display: grid; place-items: center;
          background: rgba(12, 12, 12, .16);
          -webkit-backdrop-filter: blur(8px);
          backdrop-filter: blur(8px);
          animation: juriLoaderFade .15s ease-out both;
        }
        @keyframes juriLoaderFade { from { opacity: 0; } to { opacity: 1; } }
        .juri-loader-ring {
          width: 54px; height: 54px; border-radius: 50%;
          border: 3px solid rgba(201,168,76,.18);
          border-top-color: #c9a84c;
          border-right-color: #a07830;
          box-shadow: 0 0 22px rgba(201,168,76,.18);
          animation: juriLoaderSpin .8s linear infinite, juriLoaderPulse 1.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .juri-loader-ring { animation-duration: 2s, 2s; }
        }
      `}</style>
      <div className="juri-loader-backdrop" role="status" aria-label="Loading">
        <div className="juri-loader-ring" />
      </div>
    </>
  );
}

function AppShell() {
  const { theme } = useTheme();
  const tokens = useTokens();
  const location = useLocation();

  const [chatOpen, setChatOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [rightsNotice, setRightsNotice] = useState(false);
  const [justiceLoading, setJusticeLoading] = useState(false);
  const loaderTimer = useRef(null);

  useEffect(() => {
    const showJusticeLoader = (event) => {
      const target = event.target instanceof Element ? event.target : event.target?.parentElement;
      const control = target?.closest('button, a, [role="button"], [role="menuitem"], [role="tab"]');
      if (!control || control.hasAttribute("data-no-loader") || control.disabled || control.getAttribute("aria-disabled") === "true") return;
      setJusticeLoading(true);
      if (loaderTimer.current) window.clearTimeout(loaderTimer.current);
      loaderTimer.current = window.setTimeout(() => setJusticeLoading(false), 950);
    };
    document.addEventListener("click", showJusticeLoader);
    return () => {
      document.removeEventListener("click", showJusticeLoader);
      if (loaderTimer.current) window.clearTimeout(loaderTimer.current);
    };
  }, []);


  useEffect(() => {
    const openRights = () => setBookOpen(true);
    window.addEventListener("juri:open-rights", openRights);
    return () => window.removeEventListener("juri:open-rights", openRights);
  }, []);

  const showSmartBook = location.pathname === "/dashboard";

  useEffect(() => {
    if (!rightsNotice) return undefined;
    const timeout = window.setTimeout(() => setRightsNotice(false), 3000);
    return () => window.clearTimeout(timeout);
  }, [rightsNotice]);

  const handlePickRights = () => {
    setChatOpen(false);
    setBookOpen(false);
    if (location.pathname === "/dashboard") {
      setRightsNotice(false);
      setBookOpen(true);
    } else {
      setRightsNotice(true);
    }
  };

  return (
    <div
      style={{
        position: "relative",
        background: "transparent",
        color: tokens.textPrimary,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        transition: "color 0.4s ease",
      }}
    >
      <DotBackground />
      <div
        aria-hidden="true"
        className="juri-persistent-background"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          background: theme === "dark"
            ? "linear-gradient(-45deg, #0a0a0a, #171103, #302300, #0a0a0a, #1c1500)"
            : "linear-gradient(-45deg, #e5e1d8, #c9b995, #e0d0ae, #e5e1d8, #c7b58f)",
          backgroundSize: "400% 400%",
          animation: "breathe 28s linear infinite",
          willChange: "background-position",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <Header />

        <div style={{ flex: 1 }}>
          <AnimatedRoutes />
        </div>

        <Footer />
      </div>

      <AILawyerBtn
        onPickChat={() => { setBookOpen(false); setChatOpen(true); }}
        onPickRights={handlePickRights}
      />

      {/* Your Rights is available from the Juri button menu. */}

      {rightsNotice && (
        <div
          role="alert"
          style={{
            position: "fixed",
            top: "calc(5.5rem + env(safe-area-inset-top, 0px))",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10050,
            width: "min(320px, calc(100vw - 28px))",
            boxSizing: "border-box",
            padding: "12px",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: "8px",
            background: "#EF665B",
            borderRadius: "8px",
            boxShadow: "0px 0px 5px -3px #111",
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
            animation: "rightsNoticeIn .2s ease-out",
          }}
        >
          <style>{"@keyframes rightsNoticeIn { from { opacity: 0; transform: translate(-50%, -8px); } to { opacity: 1; transform: translate(-50%, 0); } }"}</style>
          <svg style={{ width: 20, height: 20, flexShrink: 0, transform: "translateY(-2px)" }} viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#fff" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2Zm0-4h-2V6h2Z" />
          </svg>
          <span style={{ fontWeight: 500, fontSize: "14px", color: "#fff", lineHeight: 1.4 }}>
            Go to Dashboard and analyze a document to see your rights accordingly.
          </span>
          <button
            type="button"
            aria-label="Close notification"
            onClick={() => setRightsNotice(false)}
            style={{ width: 20, height: 20, flexShrink: 0, cursor: "pointer", marginLeft: "auto", border: 0, padding: 0, background: "transparent", color: "#fff", display: "grid", placeItems: "center", fontSize: "18px", lineHeight: 1 }}
          >
            ×
          </button>
        </div>
      )}

      {chatOpen && (
        <JuriChat
          onClose={() => setChatOpen(false)}
        />
      )}

      {bookOpen && showSmartBook && (
        <SmartBook
          onClose={() => setBookOpen(false)}
        />
      )}

      {justiceLoading && <JusticeHologramLoader />}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("legal-theme") || "light"
  );

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("legal-theme", next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme }}
    >
      <LanguageProvider>
        <BrowserRouter>
          <AuthProvider>
            <AppShell />
          </AuthProvider>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeContext.Provider>
  );
}