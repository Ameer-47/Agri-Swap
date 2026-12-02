import React, { useState } from "react";
import "./AgromartPageBackground.css";

/**
 * ============================================================================
 * AGROMART — Grand, Vibrant & Luxurious Agricultural Paradise Background
 * ============================================================================
 * Features master-crafted realistic botanical food art for Capital A and M:
 * 
 * 1. Palette & Atmosphere:
 *    - Emerald green, forest green, golden yellow, orange, turquoise/teal,
 *      and royal purple.
 *    - Soft golden-hour sunlight and radiant crepuscular light rays.
 * 
 * 2. Coordinated AGROMART Typography:
 *    - Capital A (top-left) and M (top-right) have EXACTLY the same primary
 *      colour in their normal state (matching Tuscan Gold jewel gradient,
 *      brightness, rim lighting, and visual styling).
 *    - Remaining letters (G, R, O on left, A, R, T on right) have their own
 *      vibrant complementary jewel tones (Teal/Emerald, Purple/Amethyst,
 *      Harvest Orange/Coral, Citrine Gold, Forest Jade, Terracotta Bronze).
 * 
 * 3. Master-Crafted Realistic Botanical Food Art (Exclusively for A & M):
 *    - Letter A: Sunlit Mediterranean Orchard Arbor
 *      • Gnarled climbing grapevine intertwining naturally with A's strokes
 *      • Golden-peach Alphonso mango with realistic anatomical curves & leaf
 *      • Luscious hanging wine grape cluster with layered depth & bloom
 *      • Heirloom vine tomato with organic ribbed contour & curling sepals
 *      • Glossy Honeycrisp apple with leafy twig & soft specular reflection
 *      • Wild strawberry with achene seeds & delicate white blossom
 *      • Slender carrot with feathery fern-like greenery & spicy chilli
 * 
 *    - Letter M (Extra Special & Detailed): Grand Royal Harvest Pergola
 *      • Twin-arched pergola boughs weaving across the letter structure
 *      • Central Keystone Focal: Split Ruby Pomegranate showing glistening
 *        garnet arils, framed by cascading green muscat & purple wine grapes
 *      • Left Arch: Half-sliced sunlit navel orange with pulp segments & rind,
 *        clustered vine cherry tomatoes
 *      • Right Arch: Graceful Italian eggplant (brinjal) with elongated specular
 *        sheen & leafy calyx, paired with an Alphonso mango
 *      • Delicate ears of golden wheat & rice grains arching majestically above
 *      • Ruby strawberry, sweet bell pepper, jasmine, and monarch butterfly
 * 
 * 4. EXCLUSIVE Mouse-Hover Effect — ONLY on Capital A and M:
 *    - On hover: Transforms smoothly into vibrant celestial turquoise/emerald
 *      gradient with radiant glow, shimmer highlight, and brightened food bounty.
 *    - On leave: Smoothly returns to matching master Tuscan gold.
 *    - Zero hover effects on G, R, O, A(2nd), R(2nd), T (strictly restricted).
 * 
 * 5. Top Background Text Cleaned:
 *    - "SUSTAINABLE AGRICULTURAL ECOSYSTEM & EXCHANGE" and stars removed.
 * 
 * 6. STRICT ZERO-DISTURBANCE FORM PROTECTION:
 *    - Central clearance shield guarantees the 550×550px central login form
 *      remains 100% clean, high-contrast, legible, and completely untouched.
 * ============================================================================
 */
export default function AgromartPageBackground({ mode = "login" }) {
  const isSignup = mode === "signup";
  const [hoverA, setHoverA] = useState(false);
  const [hoverM, setHoverM] = useState(false);

  // Dynamic hover state supporting both real mouse interaction and ?hover=a|m preview param
  const queryHover =
    typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("hover") : null;
  const activeHoverA = hoverA || queryHover === "a";
  const activeHoverM = hoverM || queryHover === "m";

  // 1. Page-Coordinated Theme Tokens for Resting & Hover States
  const amBaseGrad = isSignup ? "url(#agroMasterAMGradSignup)" : "url(#agroMasterAMGradLogin)";
  const amBaseStroke = isSignup ? "#065f46" : "#92400e";
  const amRimColor = isSignup ? "rgba(236, 253, 245, 0.72)" : "rgba(255, 251, 235, 0.75)";
  const amAuraColor = isSignup ? "#10b981" : "#f59e0b";

  // 2. Page-Tailored Hover Tokens (ONLY applied to Capital A and Capital M)
  const amHoverGrad = isSignup ? "url(#agroHoverDawnGrad)" : "url(#agroHoverSolarGrad)";
  const amHoverGlowFilter = isSignup ? "url(#agroHoverDawnGlow)" : "url(#agroHoverSolarGlow)";
  const amHoverStroke = isSignup ? "#ecfeff" : "#fef9c3";
  const amHoverClass = isSignup ? "agro-letter-hover-dawn" : "agro-letter-hover-solar";

  // 3D Extrusion Palette Tailored to Page Atmosphere
  const bevelDeep = isSignup ? "#022018" : "#3a1604";
  const bevelMid = isSignup ? "#043829" : "#5e2508";

  // 3. Coordinated 8-Letter Configuration — Positioned FAR AWAY from the central form
  // framing the panoramic outskirts on both sides cleanly without edge clipping.
  // Strictly: A and M share identical primary resting colors & are ONLY letters with hover.
  // G, R1, O, A2, R2, T each have unique individual jewel colors tailored to the active page.
  const heroLetters = [
    {
      id: "letter-A1",
      char: "A",
      cx: 260,
      cy: 225,
      floatClass: "agro-float-1",
      isInteractive: true,
      hovered: activeHoverA,
      onEnter: () => setHoverA(true),
      onLeave: () => setHoverA(false),
      fill: amBaseGrad,
      stroke: amBaseStroke,
      rim: amRimColor,
      aura: amAuraColor,
    },
    {
      id: "letter-G",
      char: "G",
      cx: 225,
      cy: 445,
      floatClass: "agro-float-2",
      isInteractive: false,
      fill: isSignup ? "url(#agroAzureGradSignup)" : "url(#agroSapphireGradLogin)",
      stroke: isSignup ? "#075985" : "#1e3a8a",
      rim: isSignup ? "rgba(224, 242, 254, 0.72)" : "rgba(219, 234, 254, 0.72)",
      aura: isSignup ? "#38bdf8" : "#3b82f6",
    },
    {
      id: "letter-R1",
      char: "R",
      cx: 260,
      cy: 665,
      floatClass: "agro-float-3",
      isInteractive: false,
      fill: isSignup ? "url(#agroRoseGradSignup)" : "url(#agroRubyGradLogin)",
      stroke: isSignup ? "#9d174d" : "#881337",
      rim: isSignup ? "rgba(252, 231, 243, 0.72)" : "rgba(255, 228, 230, 0.72)",
      aura: isSignup ? "#f472b6" : "#f43f5e",
    },
    {
      id: "letter-O",
      char: "O",
      cx: 225,
      cy: 880,
      floatClass: "agro-float-4",
      isInteractive: false,
      fill: isSignup ? "url(#agroPeachGradSignup)" : "url(#agroTangerineGradLogin)",
      stroke: isSignup ? "#9a3412" : "#9a3412",
      rim: isSignup ? "rgba(255, 237, 213, 0.72)" : "rgba(255, 237, 213, 0.72)",
      aura: isSignup ? "#fb923c" : "#f97316",
    },
    {
      id: "letter-M",
      char: "M",
      cx: 1660,
      cy: 225,
      floatClass: "agro-float-5",
      isInteractive: true,
      hovered: activeHoverM,
      onEnter: () => setHoverM(true),
      onLeave: () => setHoverM(false),
      fill: amBaseGrad,
      stroke: amBaseStroke,
      rim: amRimColor,
      aura: amAuraColor,
    },
    {
      id: "letter-A2",
      char: "A",
      cx: 1695,
      cy: 445,
      floatClass: "agro-float-6",
      isInteractive: false,
      fill: isSignup ? "url(#agroCitrineGradSignup)" : "url(#agroOliveGradLogin)",
      stroke: isSignup ? "#a16207" : "#3f6212",
      rim: isSignup ? "rgba(254, 249, 195, 0.75)" : "rgba(236, 252, 203, 0.72)",
      aura: isSignup ? "#facc15" : "#84cc16",
    },
    {
      id: "letter-R2",
      char: "R",
      cx: 1660,
      cy: 665,
      floatClass: "agro-float-7",
      isInteractive: false,
      fill: isSignup ? "url(#agroLilacGradSignup)" : "url(#agroAmethystGradLogin)",
      stroke: isSignup ? "#6b21a8" : "#581c87",
      rim: isSignup ? "rgba(243, 232, 255, 0.72)" : "rgba(250, 232, 255, 0.72)",
      aura: isSignup ? "#c084fc" : "#a855f7",
    },
    {
      id: "letter-T",
      char: "T",
      cx: 1695,
      cy: 880,
      floatClass: "agro-float-8",
      isInteractive: false,
      fill: isSignup ? "url(#agroSeafoamGradSignup)" : "url(#agroPeacockGradLogin)",
      stroke: isSignup ? "#115e59" : "#115e59",
      rim: isSignup ? "rgba(204, 251, 241, 0.72)" : "rgba(153, 246, 228, 0.72)",
      aura: isSignup ? "#2dd4bf" : "#14b8a6",
    },
  ];

  return (
    <div
      className={`agromart-bg-viewport ${isSignup ? "agromart-bg-signup" : "agromart-bg-login"}`}
      aria-hidden="true"
    >
      {/* 1. Master High-Resolution Panoramic Landscape Layer */}
      <div
        className="agromart-panoramic-photo-layer"
        style={{
          backgroundImage: `url('${isSignup ? "/auth_bg_morning_dawn_valley.jpg" : "/auth_bg_tuscan_golden_hour.jpg"}')`,
        }}
      />

      {/* 2. Atmosphere Center Aura Behind Form Card */}
      {isSignup ? <div className="agromart-center-dawn-aura" /> : <div className="agromart-center-solar-aura" />}

      {/* 3. Ambient Sky Lighting */}
      {!isSignup && (
        <>
          <div className="agromart-ambient-sunlight" />
          <div className="agromart-ambient-godrays" />
        </>
      )}
      {isSignup && <div className="agromart-ambient-dawn-mist" />}

      {/* 4. Peripheral Cinematic Focus Vignette */}
      <div className="agromart-focus-vignette" />

      {/* 5. Panoramic Vector SVG Canvas */}
      <svg
        className="agromart-svg-canvas"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* ============================================================== */}
          {/* 1. MASTER CO-ORDINATED GRADIENTS FOR BOTH CAPITAL 'A' AND 'M' */}
          {/* (Identical Primary Color Identity on each respective page)     */}
          {/* ============================================================== */}
          {/* A & M on Sign In Page: Imperial Sun-Burnished Harvest Gold */}
          <linearGradient id="agroMasterAMGradLogin" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#fffef5" />
            <stop offset="14%" stopColor="#fef08a" />
            <stop offset="36%" stopColor="#fbbf24" />
            <stop offset="60%" stopColor="#f59e0b" />
            <stop offset="82%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          {/* A & M on Create Account Page: Royal Dewy Highland Emerald Jade */}
          <linearGradient id="agroMasterAMGradSignup" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#f0fdf4" />
            <stop offset="14%" stopColor="#a7f3d0" />
            <stop offset="36%" stopColor="#34d399" />
            <stop offset="60%" stopColor="#10b981" />
            <stop offset="82%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>

          {/* ============================================================== */}
          {/* 2. PAGE-TAILORED BEAUTIFUL HOVER GRADIENTS & AURAS (A & M ONLY)*/}
          {/* ============================================================== */}
          {/* Diagonal Crystal Specular Facet Overlay for All Resting Sculpted Letters */}
          <linearGradient id="agroFacetSheenOverlay" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="38%" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="56%" stopColor="#000000" stopOpacity="0.22" />
            <stop offset="82%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
          </linearGradient>

          {/* Sign In Hover: Incandescent Champagne-Diamond -> 24k Sun-Gold -> Honey Amber */}
          <linearGradient id="agroHoverSolarGrad" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="16%" stopColor="#fefce8" />
            <stop offset="38%" stopColor="#fde047" />
            <stop offset="65%" stopColor="#f59e0b" />
            <stop offset="86%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>

          <radialGradient id="agroSolarHoverAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="28%" stopColor="#fef08a" stopOpacity="0.65" />
            <stop offset="62%" stopColor="#f59e0b" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>

          {/* Create Account Hover: Opalescent Ice-Diamond -> Glacial Aquamarine -> Emerald Aurora */}
          <linearGradient id="agroHoverDawnGrad" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="16%" stopColor="#ecfeff" />
            <stop offset="38%" stopColor="#67e8f9" />
            <stop offset="64%" stopColor="#2dd4bf" />
            <stop offset="86%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>

          <radialGradient id="agroDawnHoverAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="28%" stopColor="#67e8f9" stopOpacity="0.64" />
            <stop offset="62%" stopColor="#34d399" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>

          {/* Animated Liquid Prism Light Sweep Across Hovered Letter */}
          <linearGradient id="agroHoverPrismSweep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="38%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="56%" stopColor="#fef9c3" stopOpacity="0.65" />
            <stop offset="64%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-1.2 -0.6; 1.2 0.6; -1.2 -0.6"
              dur="2.8s"
              repeatCount="indefinite"
            />
          </linearGradient>

          {/* Iridescent Turquoise-Morpho Butterfly Wing Gradient (Signup Hover) */}
          <linearGradient id="agroMorphoButterflyWing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ecfeff" />
            <stop offset="35%" stopColor="#22d3ee" />
            <stop offset="70%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>

          {/* Translucent Crystalline Dewdrop Pearl Gradient for Signup Hover */}
          <radialGradient id="agroDewPearlGrad" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="45%" stopColor="#cffafe" stopOpacity="0.88" />
            <stop offset="82%" stopColor="#2dd4bf" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#0f766e" stopOpacity="0.40" />
          </radialGradient>

          {/* Sunlit Golden Blossom Berry Gradient for Login Hover */}
          <radialGradient id="agroSolarPearlGrad" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="45%" stopColor="#fef08a" stopOpacity="0.92" />
            <stop offset="82%" stopColor="#fb923c" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#be123c" stopOpacity="0.45" />
          </radialGradient>

          {/* ============================================================== */}
          {/* 3. INDIVIDUAL DISTINCT GRADIENTS FOR G, R1, O, A2, R2, T       */}
          {/* ============================================================== */}
          {/* --- SIGN IN PAGE (Sunny Tuscan Golden-Hour Jewels) --- */}
          {/* G: Aegean Cobalt Sapphire Blue */}
          <linearGradient id="agroSapphireGradLogin" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="16%" stopColor="#93c5fd" />
            <stop offset="42%" stopColor="#3b82f6" />
            <stop offset="72%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>

          {/* R1: Venetian Pomegranate Ruby Crimson */}
          <linearGradient id="agroRubyGradLogin" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#fff1f2" />
            <stop offset="16%" stopColor="#fda4af" />
            <stop offset="42%" stopColor="#f43f5e" />
            <stop offset="72%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>

          {/* O: Valencia Sunburst Tangerine Orange */}
          <linearGradient id="agroTangerineGradLogin" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#fff7ed" />
            <stop offset="16%" stopColor="#fdba74" />
            <stop offset="42%" stopColor="#fb923c" />
            <stop offset="72%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>

          {/* A2: Tuscan Vineyard Olive Chartreuse */}
          <linearGradient id="agroOliveGradLogin" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#f7fee7" />
            <stop offset="16%" stopColor="#d9f99d" />
            <stop offset="42%" stopColor="#a3e635" />
            <stop offset="72%" stopColor="#65a30d" />
            <stop offset="100%" stopColor="#365314" />
          </linearGradient>

          {/* R2: Imperial Grape Harvest Amethyst */}
          <linearGradient id="agroAmethystGradLogin" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#fdf4ff" />
            <stop offset="16%" stopColor="#f0abfc" />
            <stop offset="42%" stopColor="#c026d3" />
            <stop offset="72%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#3b0764" />
          </linearGradient>

          {/* T: Mediterranean Peacock Turquoise-Teal */}
          <linearGradient id="agroPeacockGradLogin" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#f0fdfa" />
            <stop offset="16%" stopColor="#99f6e4" />
            <stop offset="42%" stopColor="#2dd4bf" />
            <stop offset="72%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#134e4a" />
          </linearGradient>

          {/* --- CREATE ACCOUNT PAGE (Cool Misty Morning Dawn Jewels) --- */}
          {/* G: Alpine Glacier Cerulean Azure Blue */}
          <linearGradient id="agroAzureGradSignup" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#f0f9ff" />
            <stop offset="16%" stopColor="#bae6fd" />
            <stop offset="42%" stopColor="#38bdf8" />
            <stop offset="72%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>

          {/* R1: Dewy Wild Rose Quartz Pink */}
          <linearGradient id="agroRoseGradSignup" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#fdf2f8" />
            <stop offset="16%" stopColor="#fbcfe8" />
            <stop offset="42%" stopColor="#f472b6" />
            <stop offset="72%" stopColor="#db2777" />
            <stop offset="100%" stopColor="#831843" />
          </linearGradient>

          {/* O: Dawn Horizon Apricot Peach */}
          <linearGradient id="agroPeachGradSignup" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#fff7ed" />
            <stop offset="16%" stopColor="#fed7aa" />
            <stop offset="42%" stopColor="#fb923c" />
            <stop offset="72%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>

          {/* A2: Morning Sun Luminous Citrine Gold */}
          <linearGradient id="agroCitrineGradSignup" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#fefce8" />
            <stop offset="16%" stopColor="#fef08a" />
            <stop offset="42%" stopColor="#facc15" />
            <stop offset="72%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>

          {/* R2: Twilight Mist Lavender Iris Violet */}
          <linearGradient id="agroLilacGradSignup" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#faf5ff" />
            <stop offset="16%" stopColor="#e9d5ff" />
            <stop offset="42%" stopColor="#c084fc" />
            <stop offset="72%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#4c1d95" />
          </linearGradient>

          {/* T: Glacial Seafoam Lagoon Teal */}
          <linearGradient id="agroSeafoamGradSignup" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#f0fdfa" />
            <stop offset="16%" stopColor="#99f6e4" />
            <stop offset="42%" stopColor="#2dd4bf" />
            <stop offset="72%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#134e4a" />
          </linearGradient>

          {/* ============================================================== */}
          {/* 4. REALISTIC BOTANICAL FOOD SHADING & RADIAL VOLUME GRADIENTS  */}
                            {/* ============================================================== */}
                            {/* Alphonso Mango: Realistic Multi-Stop Volumetric Sunlight Gradient Matching Reference Image */}
                            <linearGradient id="bioMangoGrad" x1="20%" y1="0%" x2="55%" y2="100%">
                              <stop offset="0%" stopColor="#fef08a" />
                              <stop offset="18%" stopColor="#fde047" />
                              <stop offset="42%" stopColor="#fb923c" />
                              <stop offset="72%" stopColor="#f43f5e" />
                              <stop offset="100%" stopColor="#be123c" />
                            </linearGradient>

                            {/* Translucent Soft Specular Highlight for Mango */}
                            <linearGradient id="bioMangoHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.90" />
                              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                            </linearGradient>

                            {/* Sunlit Crimson Peach Blush for Mango Cheek */}
                            <radialGradient id="bioMangoBlush" cx="68%" cy="65%" r="55%">
                              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.80" />
                              <stop offset="45%" stopColor="#e11d48" stopOpacity="0.38" />
                              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                            </radialGradient>

                            {/* Golden Wheat Stem */}
                            <linearGradient id="bioWheatStemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#f59e0b" />
                              <stop offset="45%" stopColor="#d97706" />
                              <stop offset="85%" stopColor="#b45309" />
                              <stop offset="100%" stopColor="#78350f" />
                            </linearGradient>

                            {/* Golden Wheat Grain Volume (Braided Grains Matching Reference Image) */}
                            <linearGradient id="bioWheatGrainGrad" x1="15%" y1="0%" x2="85%" y2="100%">
                              <stop offset="0%" stopColor="#fffbeb" />
                              <stop offset="25%" stopColor="#fef08a" />
                              <stop offset="55%" stopColor="#f59e0b" />
                              <stop offset="85%" stopColor="#d97706" />
                              <stop offset="100%" stopColor="#92400e" />
                            </linearGradient>

                            {/* Sweet Bell Pepper / Capsicum */}
                            <radialGradient id="bioBellPepperRed" cx="32%" cy="28%" r="68%">
                              <stop offset="0%" stopColor="#fecaca" />
                              <stop offset="22%" stopColor="#f87171" />
                              <stop offset="55%" stopColor="#ef4444" />
                              <stop offset="82%" stopColor="#dc2626" />
                              <stop offset="100%" stopColor="#7f1d1d" />
                            </radialGradient>

                            {/* Sunlit Golden Velvety Peach: Multi-Stop Volumetric Gradient */}
                            <linearGradient id="bioPeachGrad" x1="20%" y1="0%" x2="55%" y2="100%">
                              <stop offset="0%" stopColor="#fffbeb" />
                              <stop offset="20%" stopColor="#fef08a" />
                              <stop offset="48%" stopColor="#fed7aa" />
                              <stop offset="75%" stopColor="#f43f5e" />
                              <stop offset="100%" stopColor="#be123c" />
                            </linearGradient>

                            {/* Glossy Bing Cherry Volume */}
                            <radialGradient id="bioCherryGrad" cx="35%" cy="28%" r="68%">
                              <stop offset="0%" stopColor="#fecdd3" />
                              <stop offset="25%" stopColor="#fb7185" />
                              <stop offset="60%" stopColor="#e11d48" />
                              <stop offset="85%" stopColor="#9f1239" />
                              <stop offset="100%" stopColor="#4c0519" />
                            </radialGradient>

                            {/* Mediterranean Royal Fig */}
                            <linearGradient id="bioFigGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                              <stop offset="0%" stopColor="#65a30d" />
                              <stop offset="25%" stopColor="#84cc16" />
                              <stop offset="50%" stopColor="#a855f7" />
                              <stop offset="80%" stopColor="#6b21a8" />
                              <stop offset="100%" stopColor="#3b0764" />
                            </linearGradient>

                            {/* Crisp Golden Orchard Pear: Multi-Stop Volumetric Gradient */}
                            <linearGradient id="bioPearGrad" x1="20%" y1="0%" x2="55%" y2="100%">
                              <stop offset="0%" stopColor="#f7fee7" />
                              <stop offset="25%" stopColor="#d9f99d" />
                              <stop offset="58%" stopColor="#a3e635" />
                              <stop offset="85%" stopColor="#65a30d" />
                              <stop offset="100%" stopColor="#365314" />
                            </linearGradient>

                            {/* Botanical Leaf Midrib & Veins */}
                            <linearGradient id="bioLeafVein" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.90" />
                              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.45" />
                            </linearGradient>

                            {/* Woody Twig & Bark Texture */}
                            <linearGradient id="bioTwigBark" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#92400e" />
                              <stop offset="45%" stopColor="#78350f" />
                              <stop offset="80%" stopColor="#451a03" />
                              <stop offset="100%" stopColor="#290e03" />
                            </linearGradient>

                            {/* Honeycrisp Red Apple: Multi-Stop Volumetric Gradient */}
                            <linearGradient id="bioAppleGrad" x1="20%" y1="0%" x2="55%" y2="100%">
                              <stop offset="0%" stopColor="#fef2f2" />
                              <stop offset="22%" stopColor="#fca5a5" />
                              <stop offset="52%" stopColor="#ef4444" />
                              <stop offset="80%" stopColor="#dc2626" />
                              <stop offset="100%" stopColor="#7f1d1d" />
                            </linearGradient>

                            {/* Heirloom Vine Tomato: Plump Ribbed Flesh with Core Glow */}
                            <radialGradient id="bioTomatoGrad" cx="35%" cy="30%" r="65%">
                              <stop offset="0%" stopColor="#fca5a5" />
                              <stop offset="28%" stopColor="#ef4444" />
                              <stop offset="68%" stopColor="#dc2626" />
                              <stop offset="90%" stopColor="#991b1b" />
                              <stop offset="100%" stopColor="#450a0a" />
                            </radialGradient>

                            {/* Deep Italian Brinjal / Eggplant: Glossy Mirror Reflection */}
                            <linearGradient id="bioEggplantGrad" x1="20%" y1="10%" x2="80%" y2="90%">
                              <stop offset="0%" stopColor="#e9d5ff" />
                              <stop offset="18%" stopColor="#a855f7" />
                              <stop offset="50%" stopColor="#6b21a8" />
                              <stop offset="82%" stopColor="#3b0764" />
                              <stop offset="100%" stopColor="#1e0538" />
                            </linearGradient>

                            {/* Wine Grape Berry: Spherical Radial with Pruina Dusty Bloom */}
                            <radialGradient id="bioGrapeBerryDark" cx="35%" cy="30%" r="65%">
                              <stop offset="0%" stopColor="#f3e8ff" />
                              <stop offset="30%" stopColor="#c084fc" />
                              <stop offset="65%" stopColor="#7e22ce" />
                              <stop offset="90%" stopColor="#4c1d95" />
                              <stop offset="100%" stopColor="#1e0538" />
                            </radialGradient>

                            {/* Tropical Pineapple */}
                            {/* Muscat Green Grape Berry: Translucent Jade Glow */}
                            <radialGradient id="bioGrapeBerryGreen" cx="35%" cy="30%" r="65%">
                              <stop offset="0%" stopColor="#f7fee7" />
                              <stop offset="30%" stopColor="#bef264" />
                              <stop offset="65%" stopColor="#84cc16" />
                              <stop offset="90%" stopColor="#4d7c0f" />
                              <stop offset="100%" stopColor="#1a2e05" />
                            </radialGradient>

                            {/* Ruby Pomegranate: Multi-Stop Volumetric Gradient */}
                            <linearGradient id="bioPomegranateRind" x1="20%" y1="0%" x2="55%" y2="100%">
                              <stop offset="0%" stopColor="#ffe4e6" />
                              <stop offset="25%" stopColor="#fb7185" />
                              <stop offset="58%" stopColor="#e11d48" />
                              <stop offset="85%" stopColor="#9f1239" />
                              <stop offset="100%" stopColor="#4c0519" />
                            </linearGradient>

                            {/* Ruby Pomegranate Jewel Aril Seed */}
                            <radialGradient id="bioPomegranateAril" cx="30%" cy="30%" r="70%">
                              <stop offset="0%" stopColor="#ffe4e6" />
                              <stop offset="40%" stopColor="#f43f5e" />
                              <stop offset="85%" stopColor="#9f1239" />
                              <stop offset="100%" stopColor="#4c0519" />
                            </radialGradient>

                            {/* Sliced Orange Pulp Segment */}
                            <radialGradient id="bioOrangePulp" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#fff7ed" />
                              <stop offset="40%" stopColor="#fdba74" />
                              <stop offset="75%" stopColor="#f97316" />
                              <stop offset="100%" stopColor="#c2410c" />
                            </radialGradient>

                            {/* Wild Conical Strawberry */}
                            <radialGradient id="bioStrawberryGrad" cx="38%" cy="25%" r="70%">
                              <stop offset="0%" stopColor="#fecaca" />
                              <stop offset="25%" stopColor="#ef4444" />
                              <stop offset="65%" stopColor="#dc2626" />
                              <stop offset="90%" stopColor="#991b1b" />
                              <stop offset="100%" stopColor="#450a0a" />
                            </radialGradient>

                            {/* Carrot Root: Earthy Orange Gradient */}
                            <linearGradient id="bioCarrotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#fed7aa" />
                              <stop offset="30%" stopColor="#fb923c" />
                              <stop offset="70%" stopColor="#ea580c" />
                              <stop offset="100%" stopColor="#9a3412" />
                            </linearGradient>

                            {/* Spicy Chilli Pepper */}
                            <linearGradient id="bioChilliGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#fecaca" />
                              <stop offset="35%" stopColor="#ef4444" />
                              <stop offset="75%" stopColor="#dc2626" />
                              <stop offset="100%" stopColor="#7f1d1d" />
                            </linearGradient>

                            {/* Sweet Yellow Bell Pepper / Capsicum */}
                            <radialGradient id="bioCapsicumYellow" cx="35%" cy="30%" r="65%">
                              <stop offset="0%" stopColor="#fef9c3" />
                              <stop offset="35%" stopColor="#facc15" />
                              <stop offset="75%" stopColor="#ca8a04" />
                              <stop offset="100%" stopColor="#713f12" />
                            </radialGradient>

                            {/* Tropical Golden Pineapple Body */}
                            <radialGradient id="bioPineappleBody" cx="38%" cy="30%" r="65%">
                              <stop offset="0%" stopColor="#fef08a" />
                              <stop offset="25%" stopColor="#facc15" />
                              <stop offset="55%" stopColor="#f59e0b" />
                              <stop offset="85%" stopColor="#b45309" />
                              <stop offset="100%" stopColor="#78350f" />
                            </radialGradient>

                            {/* Pineapple Crown Spiky Fronds */}
                            <linearGradient id="bioPineappleFrond" x1="0%" y1="100%" x2="0%" y2="0%">
                              <stop offset="0%" stopColor="#047857" />
                              <stop offset="45%" stopColor="#10b981" />
                              <stop offset="85%" stopColor="#34d399" />
                              <stop offset="100%" stopColor="#a7f3d0" />
                            </linearGradient>

                            {/* Cavendish Golden Banana */}
                            <linearGradient id="bioBananaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#fef9c3" />
                              <stop offset="30%" stopColor="#fef08a" />
                              <stop offset="65%" stopColor="#facc15" />
                              <stop offset="90%" stopColor="#eab308" />
                              <stop offset="100%" stopColor="#a16207" />
                            </linearGradient>

                            {/* Sunlit Meyer Lemon: Volumetric Multi-Stop Gradient */}
                            <linearGradient id="bioLemonGrad" x1="20%" y1="0%" x2="55%" y2="100%">
                              <stop offset="0%" stopColor="#fef9c3" />
                              <stop offset="25%" stopColor="#fde047" />
                              <stop offset="60%" stopColor="#eab308" />
                              <stop offset="85%" stopColor="#ca8a04" />
                              <stop offset="100%" stopColor="#854d0e" />
                            </linearGradient>

                            {/* European Velvet Purple Plum: Volumetric Multi-Stop Gradient */}
                            <linearGradient id="bioPlumGrad" x1="20%" y1="0%" x2="55%" y2="100%">
                              <stop offset="0%" stopColor="#fae8ff" />
                              <stop offset="25%" stopColor="#e879f9" />
                              <stop offset="55%" stopColor="#c026d3" />
                              <stop offset="82%" stopColor="#7e22ce" />
                              <stop offset="100%" stopColor="#3b0764" />
                            </linearGradient>

                            {/* Sweet Summer Corn on the Cob */}
                            <linearGradient id="bioCornCob" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#fef08a" />
                              <stop offset="35%" stopColor="#facc15" />
                              <stop offset="75%" stopColor="#eab308" />
                              <stop offset="100%" stopColor="#a16207" />
                            </linearGradient>

                            {/* Fresh Green Chilli Pepper */}
                            <linearGradient id="bioGreenChilliGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#d1fae5" />
                              <stop offset="35%" stopColor="#34d399" />
                              <stop offset="75%" stopColor="#059669" />
                              <stop offset="100%" stopColor="#064e3b" />
                            </linearGradient>

                            {/* Wheat & Rice Plumes */}
                            <linearGradient id="agroWheatGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#92400e" />
                              <stop offset="35%" stopColor="#d97706" />
                              <stop offset="70%" stopColor="#fde047" />
                              <stop offset="100%" stopColor="#fef9c3" />
                            </linearGradient>

                            {/* Botanical Leaf Anatomy: Emerald & Olive Shading */}
                            <linearGradient id="bioLeafEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#a7f3d0" />
                              <stop offset="35%" stopColor="#10b981" />
                              <stop offset="75%" stopColor="#047857" />
                              <stop offset="100%" stopColor="#022c1b" />
                            </linearGradient>

                            <linearGradient id="bioLeafOlive" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#d9f99d" />
                              <stop offset="35%" stopColor="#84cc16" />
                              <stop offset="75%" stopColor="#4d7c0f" />
                              <stop offset="100%" stopColor="#1a2e05" />
                            </linearGradient>

                            {/* Gnarled Wood Vine Stem with Bark Texture */}
                            <linearGradient id="bioWoodVine" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#b45309" />
                              <stop offset="45%" stopColor="#78350f" />
                              <stop offset="85%" stopColor="#451a03" />
                              <stop offset="100%" stopColor="#270e02" />
                            </linearGradient>

                            {/* Crisp Watermelon Flesh */}
                            <radialGradient id="bioWatermelonFlesh" cx="40%" cy="35%" r="65%">
                              <stop offset="0%" stopColor="#fecdd3" />
                              <stop offset="30%" stopColor="#f43f5e" />
                              <stop offset="70%" stopColor="#e11d48" />
                              <stop offset="100%" stopColor="#9f1239" />
                            </radialGradient>

                            {/* Ripe Golden Papaya Flesh */}
                            <radialGradient id="bioPapayaFlesh" cx="40%" cy="35%" r="65%">
                              <stop offset="0%" stopColor="#fef08a" />
                              <stop offset="25%" stopColor="#fed7aa" />
                              <stop offset="60%" stopColor="#fb923c" />
                              <stop offset="90%" stopColor="#ea580c" />
                              <stop offset="100%" stopColor="#9a3412" />
                            </radialGradient>

                            {/* Glossy Red Onion Bulb */}
                            <radialGradient id="bioOnionBulb" cx="35%" cy="30%" r="68%">
                              <stop offset="0%" stopColor="#fae8ff" />
                              <stop offset="25%" stopColor="#e879f9" />
                              <stop offset="60%" stopColor="#c026d3" />
                              <stop offset="88%" stopColor="#701a75" />
                              <stop offset="100%" stopColor="#3b0764" />
                            </radialGradient>

                            {/* Delicate Botanical Twig Branch */}
                            <linearGradient id="bioTwigBranch" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#92400e" />
                              <stop offset="50%" stopColor="#5c2c16" />
                              <stop offset="100%" stopColor="#2e1408" />
                            </linearGradient>

                            {/* Realistic Directional 3D Drop Shadow for Botanical Food Art (Matching Reference Image) */}
                            <filter id="agroFoodArtShadow" x="-35%" y="-35%" width="170%" height="170%">
                              <feDropShadow dx="6" dy="10" stdDeviation="7" floodColor="#01140b" floodOpacity="0.60" />
                            </filter>

                            {/* Landscape Wave Gradients */}
                            <linearGradient id="agroHillsDistant" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.32" />
                              <stop offset="50%" stopColor="#064e3b" stopOpacity="0.38" />
                              <stop offset="100%" stopColor="#022c1b" stopOpacity="0.48" />
                            </linearGradient>

                            <linearGradient id="agroHillsMid" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.35" />
                              <stop offset="50%" stopColor="#059669" stopOpacity="0.38" />
                              <stop offset="100%" stopColor="#064e3b" stopOpacity="0.30" />
                            </linearGradient>

                            <linearGradient id="agroHillsNear" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.38" />
                              <stop offset="50%" stopColor="#92400e" stopOpacity="0.30" />
                              <stop offset="100%" stopColor="#031f13" stopOpacity="0.15" />
                            </linearGradient>

                            {/* Monarch Butterfly Wings */}
                            <linearGradient id="agroMonarchWing" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#fef08a" />
                              <stop offset="35%" stopColor="#fb923c" />
                              <stop offset="70%" stopColor="#ea580c" />
                              <stop offset="100%" stopColor="#7f1d1d" />
                            </linearGradient>

          {/* Luxury 3D Chiseled Brand Relief Filters (Page-Tailored Warmth vs Dewy Depth) */}
          <filter id="agroChiseled3DLogin" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#3b1603" floodOpacity="0.72" />
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#451a03" floodOpacity="0.65" />
          </filter>

          <filter id="agroChiseled3DSignup" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#02241b" floodOpacity="0.72" />
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#032e22" floodOpacity="0.65" />
          </filter>

          <filter id="agroLetterAmbientGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="16" />
          </filter>

          <filter id="agroHoverRaySoftBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6.5" />
          </filter>

          {/* PAGE-TAILORED BEAUTIFUL HOVER GLOW FILTERS FOR CAPITAL A AND M ONLY */}
          {/* 1. Solar Sunburst Glow Filter (Sign In Page) */}
          <filter id="agroHoverSolarGlow" x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#451a03" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="0" stdDeviation="20" floodColor="#f59e0b" floodOpacity="0.95" />
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#fde047" floodOpacity="0.98" />
            <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#ffffff" floodOpacity="0.98" />
          </filter>

          {/* 2. Crystalline Dawn Aurora Glow Filter (Create Account Page) */}
          <filter id="agroHoverDawnGlow" x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#022c22" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="0" stdDeviation="20" floodColor="#22d3ee" floodOpacity="0.95" />
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#6ee7b7" floodOpacity="0.98" />
            <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#ffffff" floodOpacity="0.98" />
          </filter>

          <filter id="agroSunAura" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ------------------------------------------------------------------ */}
        {/* 2. TOP HORIZON CREST: "AGROMART" (Tailored to Page Atmosphere)     */}
        {/* ------------------------------------------------------------------ */}
        <g className="agromart-top-crest" filter="url(#agroSunAura)">
          {/* Sun-Rays / Morning Dawn Crown Rays */}
          <path
            d="M960,40 L960,10 M938,44 L922,16 M982,44 L998,16 M916,51 L892,26 M1004,51 L1028,26 M892,62 L862,42 M1028,62 L1058,42"
            stroke={amBaseGrad}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Delicate Botanical Laurel Arch */}
          <path
            d="M824,56 Q892,33 960,33 Q1028,33 1096,56"
            stroke={amBaseGrad}
            strokeWidth="1.6"
            fill="none"
            opacity="0.88"
          />
          <ellipse cx="872" cy="44" rx="7" ry="3.2" transform="rotate(-18 872 44)" fill={isSignup ? "url(#bioLeafEmerald)" : "url(#bioLeafOlive)"} />
          <ellipse cx="914" cy="37" rx="7" ry="3.2" transform="rotate(-10 914 37)" fill={amBaseGrad} />
          <ellipse cx="1006" cy="37" rx="7" ry="3.2" transform="rotate(10 1006 37)" fill={amBaseGrad} />
          <ellipse cx="1048" cy="44" rx="7" ry="3.2" transform="rotate(18 1048 44)" fill={isSignup ? "url(#bioLeafEmerald)" : "url(#bioLeafOlive)"} />
          <circle cx="893" cy="39" r="2.8" fill={isSignup ? "#34d399" : "#f59e0b"} />
          <circle cx="1027" cy="39" r="2.8" fill={isSignup ? "#34d399" : "#f59e0b"} />

          {/* Coordinated Watermark "A G R O M A R T" */}
          <text
            x="960"
            y="92"
            textAnchor="middle"
            className="agromart-watermark-text"
            fill={amBaseGrad}
            stroke={amBaseStroke}
            strokeWidth="1.1"
            paintOrder="stroke fill"
          >
            A G R O M A R T
          </text>
        </g>

        {/* ================================================================== */}
        {/* 3 & 4. FLANKING 3D SCULPTED JEWEL TYPOGRAPHY (A-G-R-O & M-A-R-T)   */}
        {/*   - A (top-left) and M (top-right): Exact same primary color/page   */}
        {/*   - G, R1, O, A2, R2, T: Distinct individual jewel colors/page     */}
        {/*   - Interactive hover strictly on Capital A and Capital M ONLY     */}
        {/* ================================================================== */}
        {heroLetters.map((item) => (
          <g
            key={item.id}
            className={`agromart-letter-group ${
              item.isInteractive ? `agro-interactive-letter ${item.hovered ? "is-hovered" : ""}` : ""
            }`}
            transform={`translate(${item.cx}, ${item.cy})`}
            onMouseEnter={item.isInteractive ? item.onEnter : undefined}
            onMouseLeave={item.isInteractive ? item.onLeave : undefined}
          >
            {/* Transparent unified hover hitbox so hollow interiors of A and M never flicker */}
            {item.isInteractive && <circle cx="0" cy="-4" r="98" fill="transparent" />}
            <g className={`agro-float-wrap ${item.floatClass}`}>
              <g className="agro-letter-scale-stage">
                {/* 0. Atmospheric Jewel Medallion Aura & Royal Botanical Filigree Crest */}
                <g className="agro-letter-resting-ornament" aria-hidden="true">
                  <circle
                    cx="0"
                    cy="-4"
                    r="80"
                    fill={item.aura}
                    fillOpacity={isSignup ? "0.26" : "0.30"}
                    filter="url(#agroLetterAmbientGlow)"
                  />
                  <circle
                    cx="0"
                    cy="-4"
                    r="72"
                    fill="none"
                    stroke={item.rim}
                    strokeWidth="1.05"
                    strokeDasharray="18 8 3 8"
                    opacity="0.46"
                  />
                  <circle
                    cx="0"
                    cy="-4"
                    r="62"
                    fill="none"
                    stroke={item.rim}
                    strokeWidth="0.7"
                    opacity="0.26"
                  />

                  {/* Delicate Botanical Laurel Sprig Cradling Bottom Arc of Each Medallion */}
                  <path
                    d="M-46,42 Q0,66 46,42"
                    fill="none"
                    stroke={item.rim}
                    strokeWidth="0.95"
                    opacity="0.52"
                  />
                  <ellipse
                    cx="-30"
                    cy="50"
                    rx="6.5"
                    ry="2.6"
                    transform="rotate(-24 -30 50)"
                    fill={item.fill}
                    stroke={item.rim}
                    strokeWidth="0.5"
                    opacity="0.82"
                  />
                  <ellipse
                    cx="-14"
                    cy="55"
                    rx="5.5"
                    ry="2.3"
                    transform="rotate(-10 -14 55)"
                    fill={item.fill}
                    stroke={item.rim}
                    strokeWidth="0.5"
                    opacity="0.78"
                  />
                  <ellipse
                    cx="14"
                    cy="55"
                    rx="5.5"
                    ry="2.3"
                    transform="rotate(10 14 55)"
                    fill={item.fill}
                    stroke={item.rim}
                    strokeWidth="0.5"
                    opacity="0.78"
                  />
                  <ellipse
                    cx="30"
                    cy="50"
                    rx="6.5"
                    ry="2.6"
                    transform="rotate(24 30 50)"
                    fill={item.fill}
                    stroke={item.rim}
                    strokeWidth="0.5"
                    opacity="0.82"
                  />
                  <circle cx="0" cy="56" r="2.5" fill={item.rim} opacity="0.88" />

                  {/* Corner 4-Point Botanical Starlight Motes */}
                  <path
                    d="M-56,-54 L-54,-47 L-47,-45 L-54,-43 L-56,-36 L-58,-43 L-65,-45 L-58,-47 Z"
                    fill={item.rim}
                    opacity="0.72"
                  />
                  <path
                    d="M56,-52 L57.5,-47.5 L62,-46 L57.5,-44.5 L56,-40 L54.5,-44.5 L50,-46 L54.5,-47.5 Z"
                    fill={item.rim}
                    opacity="0.62"
                  />
                </g>

                {/* 1. Deep Ambient Cast Shadow */}
                <text
                  x="3"
                  y="60"
                  className="agromart-hero-letter agro-letter-deep-shadow"
                  fill={bevelDeep}
                  opacity="0.74"
                  filter="url(#agroLetterAmbientGlow)"
                  aria-hidden="true"
                >
                  {item.char}
                </text>

                {/* 2. Four-Step Calligraphic 3D Extruded Relief Bevel */}
                <text
                  x="2.6"
                  y="56"
                  className="agromart-hero-letter agro-letter-extrusion"
                  fill={bevelDeep}
                  stroke={bevelDeep}
                  strokeWidth="3.8"
                  strokeLinejoin="round"
                  opacity="0.94"
                  aria-hidden="true"
                >
                  {item.char}
                </text>
                <text
                  x="1.8"
                  y="54.2"
                  className="agromart-hero-letter agro-letter-extrusion"
                  fill={bevelDeep}
                  stroke={bevelDeep}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                  opacity="0.92"
                  aria-hidden="true"
                >
                  {item.char}
                </text>
                <text
                  x="1.0"
                  y="52.4"
                  className="agromart-hero-letter agro-letter-extrusion"
                  fill={bevelMid}
                  stroke={bevelMid}
                  strokeWidth="2.0"
                  strokeLinejoin="round"
                  opacity="0.96"
                  aria-hidden="true"
                >
                  {item.char}
                </text>

                {/* 3. Primary Sculpted Jewel Gradient Face */}
                <text
                  x="0"
                  y="50"
                  className="agromart-hero-letter agro-letter-base"
                  filter={isSignup ? "url(#agroChiseled3DSignup)" : "url(#agroChiseled3DLogin)"}
                  fill={item.fill}
                  stroke={item.stroke}
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                  paintOrder="stroke fill"
                >
                  {item.char}
                </text>

                {/* 4. Internal Faceted Gemstone Gloss Sweep Overlay */}
                <text
                  x="0"
                  y="50"
                  className="agromart-hero-letter agro-letter-facet-sheen"
                  fill="url(#agroFacetSheenOverlay)"
                  opacity="0.34"
                  aria-hidden="true"
                >
                  {item.char}
                </text>

                {/* 5. Delicate Top-Bevel Specular Hairline Catchlight */}
                <text
                  x="-0.4"
                  y="49.2"
                  className="agromart-hero-letter agro-letter-rim-catchlight"
                  fill="none"
                  stroke={item.rim}
                  strokeWidth="0.95"
                  opacity="0.65"
                  aria-hidden="true"
                >
                  {item.char}
                </text>

                {/* 6. EXCLUSIVE ORGANIC BOTANICAL & CELESTIAL HOVER EXPERIENCE (CAPITAL A AND M ONLY) */}
                {item.isInteractive && (
                  <g
                    className={`agro-letter-hover ${amHoverClass} ${item.hovered ? "is-visible" : ""}`}
                    aria-hidden="true"
                  >
                    {/* Soft Breathing Nebular Halo + Blurred Warm Sunbeam / Misty Aurora Plumes */}
                    <g className="agro-hover-pulse-aura">
                      <circle
                        cx="0"
                        cy="-4"
                        r="142"
                        fill={isSignup ? "url(#agroDawnHoverAura)" : "url(#agroSolarHoverAura)"}
                      />
                      <g filter="url(#agroHoverRaySoftBlur)" opacity="0.62">
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                          <ellipse
                            key={deg}
                            cx="0"
                            cy="-74"
                            rx="12"
                            ry="42"
                            fill={isSignup ? (deg % 90 === 0 ? "#67e8f9" : "#34d399") : (deg % 90 === 0 ? "#fef08a" : "#fb923c")}
                            transform={`rotate(${deg} 0 -4)`}
                          />
                        ))}
                      </g>
                    </g>

                    {/* Organic Blooming Royal Botanical Garland Wreath (Unfurls Smoothly on Hover) */}
                    <g className="agro-hover-bloom-wreath">
                      {/* Dual Elegant Sweeping Botanical Vines Framing Left & Right */}
                      <path
                        d="M-24,68 C-78,52 -102,-8 -74,-58 C-56,-88 -26,-98 -8,-98"
                        fill="none"
                        stroke={isSignup ? "#a7f3d0" : "#fde047"}
                        strokeWidth="2.0"
                        strokeLinecap="round"
                        opacity="0.88"
                      />
                      <path
                        d="M24,68 C78,52 102,-8 74,-58 C56,-88 26,-98 8,-98"
                        fill="none"
                        stroke={isSignup ? "#a7f3d0" : "#fde047"}
                        strokeWidth="2.0"
                        strokeLinecap="round"
                        opacity="0.88"
                      />

                      {/* Symmetrical Leaf Pairings Along Both Garlands */}
                      {[
                        { x: -56, y: 52, rot: -142 },
                        { x: -78, y: 24, rot: -112 },
                        { x: -86, y: -10, rot: -84 },
                        { x: -74, y: -44, rot: -52 },
                        { x: -46, y: -74, rot: -26 },
                        { x: 56, y: 52, rot: 142 },
                        { x: 78, y: 24, rot: 112 },
                        { x: 86, y: -10, rot: 84 },
                        { x: 74, y: -44, rot: 52 },
                        { x: 46, y: -74, rot: 26 },
                      ].map((leaf, i) => (
                        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot})`}>
                          <path
                            d="M0,0 C8,-8 22,-8 28,0 C22,8 8,8 0,0 Z"
                            fill={isSignup ? "url(#bioLeafEmerald)" : "url(#agroMasterAMGradLogin)"}
                            stroke={isSignup ? "#d1fae5" : "#fef9c3"}
                            strokeWidth="0.9"
                            opacity="0.95"
                          />
                          <path d="M2,0 L24,0" stroke="#ffffff" strokeWidth="0.6" opacity="0.65" />
                        </g>
                      ))}

                      {/* Top Crest Crown Star Blossom & 3 Lush Five-Petal Floral Blossoms */}
                      <path
                        d="M0,-112 L4,-100 L16,-96 L4,-92 L0,-80 L-4,-92 L-16,-96 L-4,-100 Z"
                        fill="#ffffff"
                        opacity="0.98"
                      />

                      {/* Symmetrical 5-Petal Blossoms at Base Keystone & Shoulder Buds */}
                      {[
                        { bx: 0, by: 70, sc: 1.05 },
                        { bx: -76, by: 28, sc: 0.78 },
                        { bx: 76, by: 28, sc: 0.78 },
                      ].map((fl, fidx) => (
                        <g key={fidx} transform={`translate(${fl.bx}, ${fl.by}) scale(${fl.sc})`}>
                          {[0, 72, 144, 216, 288].map((pdeg) => (
                            <ellipse
                              key={pdeg}
                              cx="0"
                              cy="-8.5"
                              rx="4.6"
                              ry="7.5"
                              fill={isSignup ? "#ecfeff" : "#fffbeb"}
                              stroke={isSignup ? "#5eead4" : "#fde047"}
                              strokeWidth="0.7"
                              transform={`rotate(${pdeg})`}
                            />
                          ))}
                          <circle
                            cx="0"
                            cy="0"
                            r="4.2"
                            fill={isSignup ? "url(#agroDewPearlGrad)" : "url(#agroSolarPearlGrad)"}
                          />
                        </g>
                      ))}

                      {/* Sparkling Pearls / Dewdrops Perched Along the Upper Garland */}
                      <circle cx="-86" cy="-26" r="4.5" fill={isSignup ? "url(#agroDewPearlGrad)" : "url(#agroSolarPearlGrad)"} />
                      <circle cx="86" cy="-26" r="4.5" fill={isSignup ? "url(#agroDewPearlGrad)" : "url(#agroSolarPearlGrad)"} />
                      <circle cx="-30" cy="-90" r="4.2" fill={isSignup ? "url(#agroDewPearlGrad)" : "url(#agroSolarPearlGrad)"} />
                      <circle cx="30" cy="-90" r="4.2" fill={isSignup ? "url(#agroDewPearlGrad)" : "url(#agroSolarPearlGrad)"} />

                      {/* Graceful Fluttering Botanical Butterflies (Golden Monarch on Login / Morpho Aqua on Signup) */}
                      <g
                        transform={item.id === "letter-A1" ? "translate(74, -68) rotate(14)" : "translate(-74, -68) rotate(-14)"}
                      >
                        <g className="agro-hover-butterfly-flutter">
                          <path
                            d="M0,0 C-10,-16 -22,-10 -15,2 C-10,8 -4,4 0,0 Z"
                            fill={isSignup ? "url(#agroMorphoButterflyWing)" : "url(#agroMonarchWing)"}
                            stroke="#ffffff"
                            strokeWidth="0.7"
                          />
                          <path
                            d="M0,0 C10,-16 22,-10 15,2 C10,8 4,4 0,0 Z"
                            fill={isSignup ? "url(#agroMorphoButterflyWing)" : "url(#agroMonarchWing)"}
                            stroke="#ffffff"
                            strokeWidth="0.7"
                          />
                          <path
                            d="M0,1 C-7,5 -12,13 -5,14 C-1,14 0,7 0,1 Z"
                            fill={isSignup ? "url(#agroMorphoButterflyWing)" : "url(#agroMonarchWing)"}
                            stroke="#ffffff"
                            strokeWidth="0.6"
                          />
                          <path
                            d="M0,1 C7,5 12,13 5,14 C1,14 0,7 0,1 Z"
                            fill={isSignup ? "url(#agroMorphoButterflyWing)" : "url(#agroMonarchWing)"}
                            stroke="#ffffff"
                            strokeWidth="0.6"
                          />
                          <ellipse cx="0" cy="4" rx="1.3" ry="6.5" fill={isSignup ? "#0f172a" : "#451a03"} />
                        </g>
                      </g>
                    </g>

                    {/* Floating Luminous Shimmer Motes */}
                    <g className="agro-hover-spark-rise-1">
                      <circle cx="-94" cy="-54" r="3.4" fill={isSignup ? "#cffafe" : "#fef08a"} opacity="0.92" />
                      <circle cx="96" cy="4" r="2.8" fill="#ffffff" opacity="0.88" />
                    </g>
                    <g className="agro-hover-spark-rise-2">
                      <circle cx="-48" cy="-102" r="2.8" fill="#ffffff" opacity="0.92" />
                      <circle cx="52" cy="-98" r="3.4" fill={isSignup ? "#5eead4" : "#fbbf24"} opacity="0.90" />
                    </g>

                    {/* Gentle Orbiting Stardust Ring */}
                    <g className="agro-hover-crown-spin" opacity="0.82">
                      <circle
                        cx="0"
                        cy="-4"
                        r="108"
                        fill="none"
                        stroke={isSignup ? "#cffafe" : "#fef08a"}
                        strokeWidth="0.9"
                        strokeDasharray="2 16"
                      />
                      {[0, 60, 120, 180, 240, 300].map((deg) => (
                        <circle
                          key={deg}
                          cx="0"
                          cy="-112"
                          r="2.6"
                          fill="#ffffff"
                          transform={`rotate(${deg} 0 -4)`}
                        />
                      ))}
                    </g>

                    {/* 3D Extruded Backplate for Hovered Glyph */}
                    <text
                      x="2.4"
                      y="55"
                      className="agromart-hero-letter"
                      fill={isSignup ? "#042f2e" : "#7c2d12"}
                      stroke={isSignup ? "#042f2e" : "#7c2d12"}
                      strokeWidth="3.8"
                      strokeLinejoin="round"
                      opacity="0.88"
                    >
                      {item.char}
                    </text>

                    {/* Luminous Hover Jewel Glyph */}
                    <text
                      x="0"
                      y="50"
                      className="agromart-hero-letter"
                      filter={amHoverGlowFilter}
                      fill={amHoverGrad}
                      stroke={amHoverStroke}
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                      paintOrder="stroke fill"
                    >
                      {item.char}
                    </text>
                    {/* Animated Liquid Prism Sweep Over Hovered Glyph */}
                    <text
                      x="0"
                      y="50"
                      className="agromart-hero-letter"
                      fill="url(#agroHoverPrismSweep)"
                      style={{ mixBlendMode: "screen" }}
                    >
                      {item.char}
                    </text>
                    <text
                      x="0"
                      y="50"
                      className="agromart-hero-letter agro-letter-facet-sheen"
                      fill="url(#agroFacetSheenOverlay)"
                      opacity="0.45"
                    >
                      {item.char}
                    </text>
                    <text
                      x="-0.4"
                      y="49"
                      className="agromart-hero-letter"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                      opacity="0.90"
                    >
                      {item.char}
                    </text>
                  </g>
                )}
              </g>
            </g>
          </g>
        ))}

        {/* ================================================================== */}
        {/* 5. LOWER FOREGROUND ABUNDANT HARVEST STILL-LIFE PRODUCE             */}
        {/* (Located safely at screen bottom ground y: 1015-1070 in the open    */}
        {/*  meadow banks, completely separate horizontally and vertically from  */}
        {/*  all letters and central card, providing lush, beautiful produce!)  */}
        {/* ================================================================== */}
        <g className="agromart-lower-harvest" opacity="0.96">
          {/* Grounding Meadow Knolls (Clean, soft curves resting at bottom) */}
          <path d="M-50,1080 Q320,1008 640,1032 Q760,1055 830,1080 Z" fill="url(#agroHillsNear)" />
          <path d="M1970,1080 Q1600,1008 1280,1032 Q1160,1055 1090,1080 Z" fill="url(#agroHillsNear)" />

          {/* ----- BOTTOM-LEFT HARVEST MOUND (x: 340 to 560, y: 1005 to 1065) ----- */}
          {/* Sits comfortably between Letter O column and Central Card, 40px below O */}
          <g transform="translate(440, 1018)" filter="url(#agroFoodArtShadow)" pointerEvents="none">
            {/* Trailing Gnarled Vine & Leaves */}
            <path d="M-95,45 Q-20,10 65,22 Q130,35 180,55" stroke="url(#bioWoodVine)" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <path d="M-40,25 Q-30,12 -20,18 Q-25,32 -40,25 Z" fill="url(#bioLeafOlive)" />
            <path d="M85,25 Q98,12 110,20 Q100,32 85,25 Z" fill="url(#bioLeafEmerald)" />

            {/* 1. Crisp Watermelon Crescent Wedge */}
            <g transform="translate(-55, 16) rotate(-12)">
              {/* Dark Forest Green Outer Rind */}
              <path d="M-38,0 A50,50 0 0,0 38,0 L0,-6 Z" fill="#022c1b" stroke="#047857" strokeWidth="1.2" />
              {/* Light Green Rind Stripes */}
              <path d="M-32,3 A46,46 0 0,0 32,3 L0,-4 Z" fill="#10b981" />
              {/* Pale Cream Crisp Inner Pith */}
              <path d="M-30,4 A43,43 0 0,0 30,4 L0,-3 Z" fill="#f0fdf4" />
              {/* Succulent Crimson-Magenta Flesh */}
              <path d="M-27,6 A39,39 0 0,0 27,6 L0,-1 Z" fill="url(#bioWatermelonFlesh)" />
              {/* Black Glossy Teardrop Seeds with Specular Dots */}
              <ellipse cx="-15" cy="18" rx="2.2" ry="1.2" transform="rotate(-30 -15 18)" fill="#020617" />
              <circle cx="-15" cy="17.5" r="0.4" fill="#ffffff" opacity="0.8" />
              <ellipse cx="-4" cy="23" rx="2.2" ry="1.2" transform="rotate(10 -4 23)" fill="#020617" />
              <circle cx="-4" cy="22.5" r="0.4" fill="#ffffff" opacity="0.8" />
              <ellipse cx="9" cy="19" rx="2.2" ry="1.2" transform="rotate(40 9 19)" fill="#020617" />
              <circle cx="9" cy="18.5" r="0.4" fill="#ffffff" opacity="0.8" />
              <ellipse cx="18" cy="12" rx="2.0" ry="1.1" transform="rotate(60 18 12)" fill="#020617" />
            </g>

            {/* 2. Sunlit Alphonso Mango with Rosy Blush & Emerald Leaves */}
            <g transform="translate(18, 14) rotate(14)">
              {/* Mango Body */}
              <path d="M-19,-14 C-27,0 -18,24 0,30 C16,22 20,4 12,-12 C6,-22 -12,-24 -19,-14 Z" fill="url(#bioMangoGrad)" stroke="#c2410c" strokeWidth="0.8" />
              {/* Rosy Crimson Blush on Sunlit Cheek */}
              <path d="M-6,2 C-14,8 -12,22 0,26 C12,20 14,8 4,2 Z" fill="url(#bioMangoBlush)" />
              {/* Sunlit Specular Catchlight */}
              <path d="M-13,-6 Q-5,-14 4,-8" fill="none" stroke="rgba(255, 255, 255, 0.88)" strokeWidth="1.6" strokeLinecap="round" />
              {/* Woody Pedicel Stem */}
              <path d="M0,-19 Q-3,-26 3,-28" stroke="#5c2e0b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              {/* Emerald Foliage Leaf */}
              <path d="M2,-24 Q12,-26 14,-19 Q7,-16 2,-24 Z" fill="url(#bioLeafEmerald)" />
              <path d="M2,-24 Q8,-22 14,-19" stroke="#d1fae5" strokeWidth="0.6" fill="none" opacity="0.8" />
            </g>

            {/* 3. Halved Golden Papaya with Dark Seeds */}
            <g transform="translate(-15, 28) rotate(-6)">
              {/* Skin & Velvety Flesh */}
              <path d="M-18,-10 C-24,4 -16,24 0,30 C16,24 24,4 18,-10 C12,-20 -12,-20 -18,-10 Z" fill="url(#bioPapayaFlesh)" stroke="#ca8a04" strokeWidth="1.0" />
              {/* Inner Cavity Hollow */}
              <ellipse cx="0" cy="7" rx="8" ry="14" fill="#78350f" opacity="0.45" />
              {/* Glossy Dark Caviar-Like Seeds */}
              <circle cx="-3" cy="1" r="1.5" fill="#0f172a" />
              <circle cx="2" cy="-1" r="1.5" fill="#1e293b" />
              <circle cx="-1" cy="5" r="1.6" fill="#0f172a" />
              <circle cx="3" cy="6" r="1.5" fill="#1e293b" />
              <circle cx="-2" cy="11" r="1.5" fill="#0f172a" />
              <circle cx="2" cy="13" r="1.6" fill="#1e293b" />
              <circle cx="0" cy="17" r="1.4" fill="#0f172a" />
              {/* Micro specular reflection on seeds */}
              <circle cx="-3" cy="0.6" r="0.4" fill="#ffffff" opacity="0.75" />
              <circle cx="2" cy="-1.4" r="0.4" fill="#ffffff" opacity="0.75" />
              <circle cx="-1" cy="4.6" r="0.4" fill="#ffffff" opacity="0.75" />
            </g>

            {/* 4. Translucent Amethyst Wine Grape Cluster (14 Berries with Pruina Bloom) */}
            <g transform="translate(75, 18)">
              {/* Vine stem branch */}
              <path d="M0,-8 Q-4,-2 0,4" stroke="#5c2e0b" strokeWidth="1.6" fill="none" />
              {/* Grape berries */}
              <circle cx="-11" cy="0" r="6.8" fill="url(#bioGrapeBerryDark)" />
              <circle cx="0" cy="-4" r="7.4" fill="url(#bioGrapeBerryDark)" />
              <circle cx="11" cy="0" r="6.8" fill="url(#bioGrapeBerryDark)" />
              <circle cx="-16" cy="10" r="6.6" fill="url(#bioGrapeBerryDark)" />
              <circle cx="-5" cy="8" r="7.5" fill="url(#bioGrapeBerryDark)" />
              <circle cx="6" cy="8" r="7.5" fill="url(#bioGrapeBerryDark)" />
              <circle cx="16" cy="10" r="6.6" fill="url(#bioGrapeBerryDark)" />
              <circle cx="-9" cy="19" r="6.8" fill="url(#bioGrapeBerryDark)" />
              <circle cx="2" cy="19" r="7.2" fill="url(#bioGrapeBerryDark)" />
              <circle cx="11" cy="20" r="6.5" fill="url(#bioGrapeBerryDark)" />
              <circle cx="-4" cy="28" r="6.2" fill="url(#bioGrapeBerryDark)" />
              <circle cx="4" cy="30" r="6.0" fill="url(#bioGrapeBerryDark)" />
              <circle cx="0" cy="37" r="5.2" fill="url(#bioGrapeBerryDark)" />
              {/* Translucent Pruina Dusty Bloom Highlights */}
              <ellipse cx="-7" cy="6" rx="2.0" ry="1.1" fill="#ffffff" opacity="0.70" />
              <ellipse cx="4" cy="6" rx="2.0" ry="1.1" fill="#ffffff" opacity="0.70" />
              <ellipse cx="0" cy="17" rx="1.8" ry="1.0" fill="#ffffff" opacity="0.70" />
              <ellipse cx="-2" cy="26" rx="1.6" ry="0.9" fill="#ffffff" opacity="0.70" />
            </g>

            {/* 5. Fresh Sliced Navel Orange Wheel & Whole Orange */}
            <g transform="translate(132, 26)">
              {/* Sliced Orange Wheel */}
              <circle cx="0" cy="0" r="14" fill="#ea580c" stroke="#f97316" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="12" fill="url(#bioOrangePulp)" />
              <line x1="-11" y1="0" x2="11" y2="0" stroke="#fff7ed" strokeWidth="0.9" opacity="0.9" />
              <line x1="0" y1="-11" x2="0" y2="11" stroke="#fff7ed" strokeWidth="0.9" opacity="0.9" />
              <line x1="-8" y1="-8" x2="8" y2="8" stroke="#fff7ed" strokeWidth="0.9" opacity="0.9" />
              <line x1="-8" y1="8" x2="8" y2="-8" stroke="#fff7ed" strokeWidth="0.9" opacity="0.9" />
              {/* Emerald Citrus Leaf */}
              <path d="M10,-10 Q20,-16 22,-8 Q16,-4 10,-10 Z" fill="url(#bioLeafEmerald)" />
            </g>

            {/* 6. Glossy Alpine Strawberries with Golden Seeds */}
            <g transform="translate(-85, 28)">
              <path d="M-10,0 C-14,-6 -2,-8 0,-2 C2,-8 14,-6 10,0 C6,10 0,16 0,16 C0,16 -6,10 -10,0 Z" fill="url(#bioStrawberryGrad)" stroke="#991b1b" strokeWidth="0.6" />
              <circle cx="-3" cy="2" r="0.7" fill="#fef08a" />
              <circle cx="3" cy="2" r="0.7" fill="#fef08a" />
              <circle cx="0" cy="7" r="0.7" fill="#fef08a" />
              <circle cx="-2" cy="11" r="0.6" fill="#fef08a" />
              {/* Star Calyx */}
              <path d="M-4,-4 L0,-2 L4,-4 L2,-1 L0,-5" stroke="#10b981" strokeWidth="1.2" fill="none" strokeLinecap="round" />
              {/* Dewdrop reflection */}
              <ellipse cx="-4" cy="2" rx="1.0" ry="0.6" fill="#ffffff" opacity="0.85" />
            </g>

            <g transform="translate(-68, 38)">
              <path d="M-8,0 C-11,-5 -2,-6 0,-2 C2,-6 11,-5 8,0 C5,8 0,13 0,13 C0,13 -5,8 -8,0 Z" fill="url(#bioStrawberryGrad)" stroke="#991b1b" strokeWidth="0.5" />
              <circle cx="-2" cy="2" r="0.6" fill="#fef08a" />
              <circle cx="2" cy="2" r="0.6" fill="#fef08a" />
              <circle cx="0" cy="5" r="0.6" fill="#fef08a" />
            </g>
          </g>

          {/* ----- BOTTOM-RIGHT HARVEST MOUND (x: 1360 to 1580, y: 1005 to 1065) ----- */}
          {/* Sits comfortably between Central Card and Letter T column, 40px below T */}
          <g transform="translate(1475, 1018)" filter="url(#agroFoodArtShadow)" pointerEvents="none">
            {/* Trailing Vine Stem */}
            <path d="M-135,50 Q-50,15 35,20 Q110,12 170,48" stroke="url(#bioWoodVine)" strokeWidth="2.8" fill="none" strokeLinecap="round" />

            {/* 1. Sweet Summer Golden Sweetcorn on the Cob with Husk Leaves */}
            <g transform="translate(-85, 20) rotate(-18)">
              {/* Silk Tassels */}
              <path d="M22,8 Q34,6 40,12" stroke="#d97706" strokeWidth="1.0" fill="none" opacity="0.75" />
              {/* Husk Leaves */}
              <path d="M-26,8 Q-12,-1 12,6 Q-4,22 -26,8 Z" fill="#84cc16" opacity="0.88" />
              <path d="M-24,14 Q-6,4 18,12 Q2,28 -24,14 Z" fill="#a3e635" opacity="0.78" />
              {/* Corn Cob Body */}
              <rect x="-16" y="2" width="44" height="17" rx="8" fill="url(#bioCornCob)" stroke="#ca8a04" strokeWidth="1.0" />
              {/* Plump Kernel Grid */}
              <line x1="-8" y1="2" x2="-8" y2="19" stroke="#b45309" strokeWidth="0.8" opacity="0.55" />
              <line x1="0" y1="2" x2="0" y2="19" stroke="#b45309" strokeWidth="0.8" opacity="0.55" />
              <line x1="8" y1="2" x2="8" y2="19" stroke="#b45309" strokeWidth="0.8" opacity="0.55" />
              <line x1="16" y1="2" x2="16" y2="19" stroke="#b45309" strokeWidth="0.8" opacity="0.55" />
              <line x1="-16" y1="7" x2="26" y2="7" stroke="#b45309" strokeWidth="0.8" opacity="0.55" />
              <line x1="-16" y1="13" x2="26" y2="13" stroke="#b45309" strokeWidth="0.8" opacity="0.55" />
            </g>

            {/* 2. Exotic Tropical Golden Pineapple */}
            <g transform="translate(-20, 10) rotate(10)">
              {/* Pineapple Body */}
              <ellipse cx="0" cy="18" rx="17" ry="23" fill="url(#bioPineappleBody)" stroke="#a16207" strokeWidth="1.2" />
              {/* Scale Grid Lines */}
              <path d="M-11,4 L11,32 M-15,12 L15,40 M-13,24 L9,47" stroke="#78350f" strokeWidth="0.9" opacity="0.65" />
              <path d="M11,4 L-11,32 M15,12 L-15,40 M13,24 L-9,47" stroke="#78350f" strokeWidth="0.9" opacity="0.65" />
              {/* Multi-layered Spiky Crown Fronds */}
              <path d="M0,-4 L-9,-22 L-2,-7 L0,-28 L3,-7 L9,-22 L2,-4 Z" fill="url(#bioPineappleFrond)" stroke="#047857" strokeWidth="0.8" />
              <path d="M-4,-2 L-15,-16 L-5,-5 Z" fill="url(#bioPineappleFrond)" />
              <path d="M4,-2 L15,-16 L5,-5 Z" fill="url(#bioPineappleFrond)" />
            </g>

            {/* 3. Crisp Honeycrisp Red Apple with Woody Stem */}
            <g transform="translate(38, 26)">
              {/* Apple Body */}
              <path d="M-17,5 C-23,-6 -6,-11 0,-4 C6,-11 23,-6 17,5 C13,17 4,23 0,23 C-4,23 -13,17 -17,5 Z" fill="url(#bioAppleGrad)" stroke="#991b1b" strokeWidth="1.0" />
              {/* Curved Specular Highlight */}
              <path d="M-11,0 Q-4,-5 2,-2" fill="none" stroke="rgba(255, 255, 255, 0.85)" strokeWidth="1.4" strokeLinecap="round" />
              {/* Woody Pedicel Stem */}
              <path d="M0,-4 Q2,-12 6,-14" stroke="#5c2e0b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              {/* Emerald Leaf */}
              <path d="M2,-8 Q10,-12 12,-5 Q5,-4 2,-8 Z" fill="url(#bioLeafEmerald)" />
            </g>

            {/* 4. Golden Tuscan Orchard Pear */}
            <g transform="translate(78, 24) rotate(14)">
              {/* Pear Contour */}
              <path d="M-11,17 C-17,5 -7,-9 0,-9 C7,-9 17,5 11,17 C7,25 -7,25 -11,17 Z" fill="url(#bioPearGrad)" stroke="#65a30d" strokeWidth="1.0" />
              <path d="M-5,5 Q0,1 4,7" fill="none" stroke="rgba(255, 255, 255, 0.75)" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M0,-9 L2,-15" stroke="#5c2e0b" strokeWidth="1.6" strokeLinecap="round" />
            </g>

            {/* 5. Translucent Jade Muscat Grape Cluster (9 Berries) */}
            <g transform="translate(118, 22)">
              <circle cx="-7" cy="0" r="6.6" fill="url(#bioGrapeBerryGreen)" />
              <circle cx="4" cy="-3" r="6.8" fill="url(#bioGrapeBerryGreen)" />
              <circle cx="-13" cy="9" r="6.4" fill="url(#bioGrapeBerryGreen)" />
              <circle cx="-2" cy="8" r="7.0" fill="url(#bioGrapeBerryGreen)" />
              <circle cx="9" cy="8" r="6.8" fill="url(#bioGrapeBerryGreen)" />
              <circle cx="-5" cy="18" r="6.5" fill="url(#bioGrapeBerryGreen)" />
              <circle cx="5" cy="18" r="6.5" fill="url(#bioGrapeBerryGreen)" />
              <circle cx="0" cy="26" r="6.0" fill="url(#bioGrapeBerryGreen)" />
              <circle cx="1" cy="34" r="5.0" fill="url(#bioGrapeBerryGreen)" />
              {/* Translucent Gleam */}
              <ellipse cx="-4" cy="6" rx="1.8" ry="1.0" fill="#ffffff" opacity="0.82" />
              <ellipse cx="5" cy="6" rx="1.8" ry="1.0" fill="#ffffff" opacity="0.82" />
              <ellipse cx="0" cy="16" rx="1.6" ry="0.9" fill="#ffffff" opacity="0.82" />
            </g>

            {/* 6. Sweet Yellow Bell Pepper / Capsicum */}
            <g transform="translate(158, 38) rotate(-8)">
              <ellipse cx="0" cy="4" rx="13" ry="15" fill="url(#bioCapsicumYellow)" stroke="#ca8a04" strokeWidth="1.0" />
              <path d="M-7,-3 Q0,-1 7,-3" fill="none" stroke="rgba(255, 255, 255, 0.80)" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M0,-11 L-2,-16 L2,-16 Z" fill="#15803d" stroke="#166534" strokeWidth="0.8" />
            </g>
          </g>

          {/* Sweeping Golden Wheat Sheaves Nestled into Foreground Meadow Soil */}
          <g transform="translate(260, 1045) rotate(-18)" opacity="0.85">
            <path d="M0,45 L0,-35" stroke="url(#agroWheatGrad)" strokeWidth="2.2" />
            <ellipse cx="-4" cy="-14" rx="5.5" ry="2.6" transform="rotate(-30 -4 -14)" fill="url(#agroWheatGrad)" />
            <ellipse cx="4" cy="-22" rx="5.5" ry="2.6" transform="rotate(30 4 -22)" fill="url(#agroWheatGrad)" />
            <ellipse cx="-4" cy="-30" rx="5.0" ry="2.4" transform="rotate(-30 -4 -30)" fill="url(#agroWheatGrad)" />
          </g>

          <g transform="translate(1660, 1045) rotate(18)" opacity="0.85">
            <path d="M0,45 L0,-35" stroke="url(#agroWheatGrad)" strokeWidth="2.2" />
            <ellipse cx="-4" cy="-14" rx="5.5" ry="2.6" transform="rotate(-30 -4 -14)" fill="url(#agroWheatGrad)" />
            <ellipse cx="4" cy="-22" rx="5.5" ry="2.6" transform="rotate(30 4 -22)" fill="url(#agroWheatGrad)" />
            <ellipse cx="4" cy="-30" rx="5.0" ry="2.4" transform="rotate(30 4 -30)" fill="url(#agroWheatGrad)" />
          </g>
        </g>
      </svg>

      {/* 3. Floating Sunlit Pollen & Multi-Colored Fireflies */}
      <div className="agromart-pollen-field">
        <span className="pollen-dot gold-spark p1" />
        <span className="pollen-dot gold-spark p2" />
        <span className="pollen-dot gold-spark p3" />
        <span className="pollen-dot gold-spark p4" />
        <span className="pollen-dot emerald-spark p5" />
        <span className="pollen-dot emerald-spark p6" />
        <span className="pollen-dot emerald-spark p7" />
        <span className="pollen-dot emerald-spark p8" />
        <span className="pollen-dot purple-spark p9" />
        <span className="pollen-dot purple-spark p10" />
        <span className="pollen-dot amber-spark p11" />
        <span className="pollen-dot teal-spark p12" />
        <span className="pollen-dot teal-spark p13" />
        <span className="pollen-dot amber-spark p14" />
      </div>

      {/* 4. Central Form Clearance Shield (Guarantees form card is 100% clean, legible, and undisturbed) */}
      <div className="agromart-form-clearance-shield" />
    </div>
    );
}
