import React from "react";

/**
 * LivingCapitalASculptLighting
 * 
 * Delicate, photorealistic golden-hour contour and depth lighting
 * for the monumental uppercase 'A' living botanical arbor:
 * - Golden dawn sunlight glints tracing the converging living boughs
 * - Luminous inner-arch radiance beaming through the triangular vista window
 * - Sunlight depth highlights accentuating the fruit-bearing crossbar
 * - Natural 3D depth separation lifting the capital A from the rolling orchard background
 * 
 * Sits precisely along the living tree trunks, climbing grapevines, citrus boughs,
 * and tomato vines without obscuring or competing with the master artwork.
 */
export function LivingCapitalASculptLighting() {
  return (
    <div className="auth-visual-a-sculpt-container" aria-hidden="true">
      <svg
        viewBox="0 0 440 550"
        className="auth-visual-a-sculpt-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* 1. Sunlight Aura Gradients */}
          <radialGradient id="apexDawnSun" cx="50%" cy="16%" r="28%">
            <stop offset="0%" stopColor="#fffdf0" stopOpacity="0.92" />
            <stop offset="25%" stopColor="#fef08a" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="innerArchVistaLight" cx="50%" cy="45%" r="26%">
            <stop offset="0%" stopColor="#fffdf0" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#fef3c7" stopOpacity="0.48" />
            <stop offset="75%" stopColor="#fbbf24" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>

          {/* Golden Crepuscular Sunbeam Rays */}
          <linearGradient id="sunbeamRay" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>

          {/* 2. Soft Atmospheric Glow & Depth Filters */}
          <filter id="softSunGlint" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.0" />
          </filter>

          <filter id="crispGlint" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.9" />
          </filter>

          <filter id="foliageSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.6" />
          </filter>

          <filter id="wideAtmosphericGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5.2" />
          </filter>
        </defs>

        {/* Ethereal Golden Dawn Sunbeams Fanning Downward from Apex */}
        <g style={{ mixBlendMode: "screen" }} opacity="0.85">
          {/* Central Sunbeam */}
          <polygon points="220,86 165,480 275,480" fill="url(#sunbeamRay)" opacity="0.45" filter="url(#foliageSoftGlow)" />
          {/* Left Angle Sunbeam */}
          <polygon points="220,86 130,460 170,470" fill="url(#sunbeamRay)" opacity="0.40" filter="url(#wideAtmosphericGlow)" />
          {/* Right Angle Sunbeam */}
          <polygon points="220,86 270,470 310,460" fill="url(#sunbeamRay)" opacity="0.40" filter="url(#wideAtmosphericGlow)" />
        </g>

        {/* Dawn Sunlight Halo at Apex */}
        <circle cx="220" cy="88" r="92" fill="url(#apexDawnSun)" style={{ mixBlendMode: "screen" }} />

        {/* Sunlight Beaming through Inner Arch Vista Window */}
        <ellipse
          cx="220"
          cy="235"
          rx="50"
          ry="70"
          fill="url(#innerArchVistaLight)"
          style={{ mixBlendMode: "screen" }}
        />

        {/* Soft Sunlit Rim Lighting tracing the Living Converging Boughs */}
        <g style={{ mixBlendMode: "screen" }} opacity="0.65">
          <path
            d="M 220 86 C 214 125, 192 185, 180 250 C 168 315, 138 395, 92 475"
            stroke="#fef08a"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
            filter="url(#crispGlint)"
          />
          <path
            d="M 220 86 C 226 125, 248 185, 260 250 C 272 315, 304 395, 348 475"
            stroke="#fef08a"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
            filter="url(#crispGlint)"
          />
        </g>

        {/* Dew-Kissed Citrus & Apex Sparkle Glints */}
        <g style={{ mixBlendMode: "screen" }}>
          <circle cx="220" cy="88" r="3.5" fill="#ffffff" opacity="0.95" filter="url(#softSunGlint)" />
          <circle cx="220" cy="336" r="2.8" fill="#ffffff" opacity="0.85" filter="url(#softSunGlint)" />
          <circle cx="192" cy="328" r="2.2" fill="#fef08a" opacity="0.80" />
          <circle cx="248" cy="328" r="2.2" fill="#fef08a" opacity="0.80" />
          <circle cx="160" cy="275" r="1.8" fill="#ffffff" opacity="0.85" />
          <circle cx="280" cy="275" r="1.8" fill="#ffffff" opacity="0.85" />
        
          {/* ---------------- 11. ARTISTIC MICRO-DETAILS & MORNING DEWDROPS ---------------- */}
          {/* Glistening Morning Dewdrops on Leaves & Produce */}
          <g id="formMorningDewdrops" style={{ mixBlendMode: "screen" }}>
            {/* Dewdrop on Orange at (192, 138) */}
            <circle cx="192" cy="138" r="1.6" fill="url(#fDewDrop)" />
            <circle cx="191.5" cy="137.5" r="0.6" fill="#ffffff" />

            {/* Dewdrop on Apple at (156, 271) */}
            <circle cx="156" cy="271" r="1.5" fill="url(#fDewDrop)" />
            <circle cx="155.5" cy="270.5" r="0.5" fill="#ffffff" />

            {/* Dewdrop on Pear at (318, 391) */}
            <circle cx="318" cy="391" r="1.6" fill="url(#fDewDrop)" />
            <circle cx="317.5" cy="390.5" r="0.6" fill="#ffffff" />

            {/* Dewdrop on Apricot at (308, 421) */}
            <circle cx="308" cy="421" r="1.4" fill="url(#fDewDrop)" />
            <circle cx="307.5" cy="420.5" r="0.5" fill="#ffffff" />

            {/* Dewdrop on Heirloom Tomato at (144, 346) */}
            <circle cx="144" cy="346" r="1.5" fill="url(#fDewDrop)" />
            <circle cx="143.5" cy="345.5" r="0.5" fill="#ffffff" />

            {/* Dewdrop on Crossbar Purple Grapes at (204, 335) */}
            <circle cx="204" cy="335" r="1.2" fill="url(#fDewDrop)" />
            <circle cx="203.5" cy="334.5" r="0.4" fill="#ffffff" />
          </g>

          {/* Scattered Delicate Jasmine Blossoms with Golden Centers */}
          <g id="formScatteredJasmine">
            {/* Blossom near Crossbar Left at (172, 312) */}
            <g transform="translate(172, 312) scale(0.85)">
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" />
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" transform="rotate(72)" />
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" transform="rotate(144)" />
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" transform="rotate(216)" />
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" transform="rotate(288)" />
              <circle cx="0" cy="0" r="1.0" fill="url(#fStamenGold)" />
            </g>

            {/* Blossom near Crossbar Right at (268, 312) */}
            <g transform="translate(268, 312) scale(0.85)">
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" />
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" transform="rotate(72)" />
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" transform="rotate(144)" />
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" transform="rotate(216)" />
              <ellipse cx="0" cy="-3" rx="1.3" ry="2.2" fill="url(#fWhitePetal)" transform="rotate(288)" />
              <circle cx="0" cy="0" r="1.0" fill="url(#fStamenGold)" />
            </g>

            {/* Blossom near Right Leg Cherries at (292, 362) */}
            <g transform="translate(292, 362) scale(0.75)">
              <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" />
              <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(72)" />
              <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(144)" />
              <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(216)" />
              <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(288)" />
              <circle cx="0" cy="0" r="0.9" fill="url(#fStamenGold)" />
            </g>
          </g>

          {/* Graceful Spiral Whimsical Tendrils */}
          <g id="formWhimsicalTendrils">
            <path
              d="M 175 160 C 165 152, 160 165, 168 170 C 172 172, 175 168, 171 164"
              stroke="#16a34a"
              strokeWidth="0.85"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 265 160 C 275 152, 280 165, 272 170 C 268 172, 265 168, 269 164"
              stroke="#16a34a"
              strokeWidth="0.85"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 330 380 C 342 372, 348 385, 338 392 C 334 394, 330 390, 335 385"
              stroke="#16a34a"
              strokeWidth="0.85"
              strokeLinecap="round"
              fill="none"
            />
          </g>
</g>
      </svg>
    </div>
  );
}

export function FormCapitalABotanicalLighting() {
  return (
    <div className="auth-form-capital-a-sculpt-container" aria-hidden="true">
      <svg
        viewBox="0 0 440 550"
        className="auth-form-capital-a-sculpt-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* 1. Ambient Golden-Hour Lighting Gradients */}
          <radialGradient id="formDawnAura" cx="50%" cy="15%" r="30%">
            <stop offset="0%" stopColor="#fffdf0" stopOpacity="0.55" />
            <stop offset="35%" stopColor="#fef08a" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="formInnerVistaMist" cx="50%" cy="46%" r="28%">
            <stop offset="0%" stopColor="#fffdf0" stopOpacity="0.45" />
            <stop offset="40%" stopColor="#fef3c7" stopOpacity="0.22" />
            <stop offset="80%" stopColor="#fbbf24" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="formSunbeamRay" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.30" />
            <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>

          {/* Flora & Dewdrop Gradients */}
          <radialGradient id="fDewDrop" cx="30%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#dbeafe" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.10" />
          </radialGradient>

          <radialGradient id="fWhitePetal" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </radialGradient>

          <radialGradient id="fStamenGold" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#78350f" />
          </radialGradient>

          {/* Atmospheric Depth Filter */}
          <filter id="fSoftMist" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>

          <filter id="fDewGlint" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.0" />
          </filter>
        </defs>

        {/* Ethereal Golden Dawn Sunbeams Illuminating Reference Capital A Sculpture */}
        <g style={{ mixBlendMode: "screen" }} opacity="0.80">
          <polygon points="220,75 165,480 275,480" fill="url(#formSunbeamRay)" opacity="0.35" filter="url(#fSoftMist)" />
          <polygon points="220,75 110,480 155,490" fill="url(#formSunbeamRay)" opacity="0.30" filter="url(#fSoftMist)" />
          <polygon points="220,75 285,490 330,480" fill="url(#formSunbeamRay)" opacity="0.30" filter="url(#fSoftMist)" />
        </g>

        {/* Apex Dawn Aura Glow */}
        <circle cx="220" cy="80" r="85" fill="url(#formDawnAura)" style={{ mixBlendMode: "screen" }} />

        {/* Inner Vista Soft Mist */}
        <ellipse
          cx="220"
          cy="235"
          rx="50"
          ry="70"
          fill="url(#formInnerVistaMist)"
          filter="url(#fSoftMist)"
          style={{ mixBlendMode: "screen" }}
        />


        {/* Glistening Morning Dewdrops Accentuating Living Produce */}
        <g id="formReferenceGlints" style={{ mixBlendMode: "screen" }}>
          <circle cx="220" cy="82" r="2.8" fill="#ffffff" opacity="0.95" filter="url(#fDewGlint)" />
          <circle cx="219" cy="81" r="0.8" fill="#ffffff" />
          <circle cx="168" cy="190" r="1.8" fill="url(#fDewDrop)" />
          <circle cx="167.5" cy="189.5" r="0.6" fill="#ffffff" />
          <circle cx="152" cy="275" r="1.6" fill="url(#fDewDrop)" />
          <circle cx="151.5" cy="274.5" r="0.5" fill="#ffffff" />
          <circle cx="132" cy="360" r="1.7" fill="url(#fDewDrop)" />
          <circle cx="131.5" cy="359.5" r="0.5" fill="#ffffff" />
          <circle cx="204" cy="312" r="2.0" fill="url(#fDewDrop)" />
          <circle cx="203.5" cy="311.5" r="0.7" fill="#ffffff" />
          <circle cx="236" cy="312" r="1.8" fill="url(#fDewDrop)" />
          <circle cx="235.5" cy="311.5" r="0.6" fill="#ffffff" />
          <circle cx="272" cy="190" r="1.8" fill="url(#fDewDrop)" />
          <circle cx="271.5" cy="189.5" r="0.6" fill="#ffffff" />
          <circle cx="288" cy="275" r="1.6" fill="url(#fDewDrop)" />
          <circle cx="287.5" cy="274.5" r="0.5" fill="#ffffff" />
          <circle cx="308" cy="360" r="1.7" fill="url(#fDewDrop)" />
          <circle cx="307.5" cy="359.5" r="0.5" fill="#ffffff" />
        </g>

        {/* Scattered Delicate Jasmine Blossom Highlights */}
        <g id="formJasmineHighlights" opacity="0.90">
          <g transform="translate(142, 220) scale(0.70)">
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" />
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(72)" />
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(144)" />
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(216)" />
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(288)" />
            <circle cx="0" cy="0" r="0.9" fill="url(#fStamenGold)" />
          </g>
          <g transform="translate(298, 220) scale(0.70)">
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" />
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(72)" />
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(144)" />
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(216)" />
            <ellipse cx="0" cy="-3" rx="1.2" ry="2.0" fill="url(#fWhitePetal)" transform="rotate(288)" />
            <circle cx="0" cy="0" r="0.9" fill="url(#fStamenGold)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * FormMuBotanicalLighting
 * 
 * Delicate, authentic golden-hour contour and depth lighting for the
 * Greek MU (μ) agricultural landscape on the Create Account page:
 * - Gentle morning dawn sunbeams slanting over the Tuscan vineyard hills
 * - Crystalline shimmering highlights on the multi-tier stone fountain
 * - Luminous contour tracing along the stone descender pathway and lavender U-basin
 * - Microscopic dewdrops with specular reflections on lavender and vegetable crops
 * 
 * Accentuates the authentic Greek μ letterform with the exact visual richness,
 * clarity, and depth of the Login page's A design without altering the master artwork.
 */
export function FormMuBotanicalLighting() {
  return (
    <div className="auth-form-mu-sculpt-container" aria-hidden="true">
      <svg
        viewBox="0 0 550 550"
        className="auth-form-mu-sculpt-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* 1. Serene Overcast Sky & Soft Morning Mist ("Like Cloud Not Rain", suiting the outer background) */}
          <radialGradient id="muCloudMistAura" cx="50%" cy="25%" r="65%">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
          </radialGradient>

          {/* Greek Mu Tuscan Stone Specular Sheen (Soft diffuse overcast stone lighting) */}
          <linearGradient id="muWetStoneGlint" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="40%" stopColor="#f8fafc" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#cbd5e1" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.10" />
          </linearGradient>

          <radialGradient id="muLavenderBloomGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e9d5ff" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#c084fc" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#9333ea" stopOpacity="0" />
          </radialGradient>

          {/* Fountain Shimmer & Water Cascades Gradients */}
          <linearGradient id="muWaterCascade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#e0f2fe" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#bae6fd" stopOpacity="0.70" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
          </linearGradient>

          <radialGradient id="muWaterPoolGleam" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="35%" stopColor="#e0f2fe" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#7dd3fc" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.08" />
          </radialGradient>

          <radialGradient id="muWaterMist" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.30" />
            <stop offset="60%" stopColor="#bae6fd" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="muDewDrop" cx="30%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#dbeafe" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.10" />
          </radialGradient>

          {/* Atmospheric Depth Filters */}
          <filter id="muSoftMist" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.0" />
          </filter>
          <filter id="muCrispGlint" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.9" />
          </filter>
        </defs>

        {/* 1. Serene Morning Dawn Valley Horizon Mist (Seamless continuation of outer misty sky) */}
        <g id="muCloudFormations">
          <ellipse cx="275" cy="22" rx="300" ry="38" fill="url(#muCloudMistAura)" filter="url(#muSoftMist)" opacity="0.52" />
          <ellipse cx="145" cy="52" rx="185" ry="26" fill="url(#muCloudMistAura)" filter="url(#muSoftMist)" opacity="0.44" />
          <ellipse cx="425" cy="48" rx="190" ry="24" fill="url(#muCloudMistAura)" filter="url(#muSoftMist)" opacity="0.40" />
        </g>

        {/* 2. Crystalline Stone Fountain Water Cascades, Basin Reflections & Mist */}
        <g id="muFountainWaterVista">
          <ellipse cx="329" cy="186" rx="46" ry="14" fill="url(#muWaterPoolGleam)" style={{ mixBlendMode: "screen" }} opacity="0.72" />
          <ellipse cx="329" cy="158" rx="44" ry="26" fill="url(#muWaterMist)" style={{ mixBlendMode: "screen" }} opacity="0.75" />
          {/* Delicate Silver-Aqua Cascading Water Jets */}
          <path d="M329,126 Q315,134 313,146" stroke="url(#muWaterCascade)" strokeWidth="1.2" strokeLinecap="round" opacity="0.78" />
          <path d="M329,126 Q343,134 345,146" stroke="url(#muWaterCascade)" strokeWidth="1.2" strokeLinecap="round" opacity="0.78" />
          <path d="M320,152 Q305,165 303,182" stroke="url(#muWaterCascade)" strokeWidth="1.3" strokeLinecap="round" opacity="0.72" />
          <path d="M338,152 Q353,165 355,182" stroke="url(#muWaterCascade)" strokeWidth="1.3" strokeLinecap="round" opacity="0.72" />
          <circle cx="329" cy="116" r="1.8" fill="#ffffff" filter="url(#muCrispGlint)" opacity="0.88" />
          <circle cx="314" cy="147" r="1.3" fill="#e0f2fe" filter="url(#muCrispGlint)" opacity="0.82" />
          <circle cx="344" cy="147" r="1.3" fill="#e0f2fe" filter="url(#muCrispGlint)" opacity="0.82" />
          <circle cx="329" cy="185" r="2.0" fill="#ffffff" filter="url(#muCrispGlint)" opacity="0.82" />
        </g>

        {/* 3. Subtle Morning-Dew Rim Illumination Tracing the Sculpted Greek Mu (μ) Pathway & Lavender U-Basin */}
        <g id="muContourDepthLighting" style={{ mixBlendMode: "screen" }}>
          <ellipse
            cx="271"
            cy="275"
            rx="58"
            ry="44"
            fill="url(#muLavenderBloomGlow)"
            filter="url(#muSoftMist)"
            opacity="0.42"
          />
          {/* Gentle wet-stone highlight tracing the Greek μ descender stem and U-curve */}
          <path
            d="M 168 228 L 122 500"
            stroke="url(#muWetStoneGlint)"
            strokeWidth="3.2"
            strokeLinecap="round"
            filter="url(#muSoftMist)"
            opacity="0.28"
          />
          <path
            d="M 184 236 C 184 328, 234 352, 276 352 C 318 352, 358 318, 362 246 C 366 322, 412 346, 466 324"
            stroke="url(#muWetStoneGlint)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#muSoftMist)"
            opacity="0.26"
          />
        </g>

        {/* 4. Delicate Morning Dewdrop Glints on Lavender, Cabbages & Stone Borders */}
        <g id="muMorningDewdrops" opacity="0.92" style={{ mixBlendMode: "screen" }}>
          <circle cx="228" cy="260" r="1.7" fill="url(#muDewDrop)" />
          <circle cx="227.5" cy="259.5" r="0.6" fill="#ffffff" />
          <circle cx="248" cy="292" r="1.8" fill="url(#muDewDrop)" />
          <circle cx="247.5" cy="291.5" r="0.6" fill="#ffffff" />
          <circle cx="271" cy="316" r="2.0" fill="url(#muDewDrop)" />
          <circle cx="270.5" cy="315.5" r="0.7" fill="#ffffff" />
          <circle cx="295" cy="292" r="1.8" fill="url(#muDewDrop)" />
          <circle cx="294.5" cy="291.5" r="0.6" fill="#ffffff" />
          <circle cx="316" cy="260" r="1.7" fill="url(#muDewDrop)" />
          <circle cx="315.5" cy="259.5" r="0.6" fill="#ffffff" />
          <circle cx="278" cy="396" r="1.6" fill="url(#muDewDrop)" />
          <circle cx="277.5" cy="395.5" r="0.5" fill="#ffffff" />
          <circle cx="348" cy="394" r="1.6" fill="url(#muDewDrop)" />
          <circle cx="347.5" cy="393.5" r="0.5" fill="#ffffff" />
          <circle cx="424" cy="402" r="1.6" fill="url(#muDewDrop)" />
          <circle cx="423.5" cy="401.5" r="0.5" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
}

export default function AuthConnectedMuAVisual({ mode = "login" }) {
  const isSignup = mode === "signup";
  const artworkUrl = isSignup
    ? "/agri_swap_greek_mu_artwork.jpg"
    : "/agri_swap_capital_a_artwork.jpg";
  const ariaLabel = isSignup
    ? "AGRI-SWAP Enhanced Botanical Agricultural Garden Estate Artwork featuring a Tuscan stone farmhouse, central multi-tier stone fountain in a circular stone terrace, raised vegetable beds, and an organically sculpted Greek mathematical symbol μ (Unicode U+03BC)"
    : "AGRI-SWAP Grand Classic Agricultural Capital A Artwork featuring a majestic living uppercase A arbor integrated into a sunlit agricultural landscape surrounded by fresh multi-colour produce and curved crop rows";

  return (
    <div
      className={`auth-mu-a-visual-stage ${isSignup ? "auth-stage-mu" : "auth-stage-a"}`}
      role="img"
      aria-label={ariaLabel}
    >
      {/* 1. Master High-Resolution Photorealistic Landscape Layer (Calibrated for Complete A Visibility) */}
      <div
        className={`auth-visual-artwork ${isSignup ? "auth-visual-artwork-mu" : "auth-visual-artwork-a"}`}
        style={{ backgroundImage: `url('${artworkUrl}')` }}
      />

      {/* 2. Soft Atmospheric Golden-Hour Sunlight & Depth Lighting */}
      <div className="auth-visual-sunlight" aria-hidden="true" />
      {!isSignup && <div className="auth-visual-a-halo" aria-hidden="true" />}
      {!isSignup && <LivingCapitalASculptLighting />}
      <div className="auth-visual-vignette" aria-hidden="true" />
    </div>
  );
}

