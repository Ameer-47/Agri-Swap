import React from "react";

/**
 * GrandEstateGardenMuVisual
 * 
 * Authentic Agricultural Garden Accessories for AGRI-SWAP Create Account Page:
 * 
 * PRESERVATION GUARANTEE:
 * - The original master photograph (/agri_swap_greek_mu_artwork.jpg) is 100% preserved
 *   as the fixed base design with its exact countryside, fields, and Greek μ pathway.
 * - This component renders ONLY genuinely missing decorative garden accessories:
 *   1. Distant Countryside Farmhouse details nestled in the rolling green hills (top-left).
 *   2. Grand Garden Entrance with carved stone pillars, botanical iron arch, and brass lanterns.
 *   3. Traditional Multi-Tier Carved Stone Fountain with cascading water in the upper terrace.
 *   4. Vintage Standing Brass Garden Lamp post.
 *   5. Hand-Crafted Terracotta Pots & Planters with colourful flowers on outer bed corners.
 *   6. Weathered Slatted Teak Garden Bench under the orchard trees.
 *   7. Classical Carved Stone Urn on ornamental plinth.
 *   8. Vintage Hammered Copper Watering Can in the foreground beside harvest crates.
 * 
 * All elements are positioned exclusively along natural perimeters and open margins,
 * leaving 100% of the existing Greek mathematical μ pathway and crop beds visible and untouched.
 */
export default function GrandEstateGardenMuVisual() {
  return (
    <div className="grand-estate-mu-container" aria-hidden="true">
      <svg
        viewBox="0 0 440 550"
        className="grand-estate-mu-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* =================================================================
              1. SHADOW FILTERS FOR SEAMLESS REALISTIC INTEGRATION
              ================================================================= */}
          <filter id="accSoftShadow" x="-25%" y="-25%" width="160%" height="160%">
            <feDropShadow dx="1.5" dy="2.5" stdDeviation="2.2" floodColor="#180e05" floodOpacity="0.48" />
          </filter>

          <filter id="accDeepShadow" x="-30%" y="-30%" width="170%" height="170%">
            <feDropShadow dx="2" dy="4" stdDeviation="3.5" floodColor="#120a04" floodOpacity="0.55" />
          </filter>

          <filter id="accGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="glow" />
            <feComposite in="SourceGraphic" in2="glow" operator="over" />
          </filter>

          {/* =================================================================
              2. MATERIAL & LIGHTING GRADIENTS (MATCHING GOLDEN HOUR DAWN)
              ================================================================= */}
          {/* Warm Sandstone Masonry */}
          <linearGradient id="accSandstone" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ded0b8" />
            <stop offset="45%" stopColor="#c5b294" />
            <stop offset="100%" stopColor="#9a8364" />
          </linearGradient>

          {/* Weathered Stone Shadow Side */}
          <linearGradient id="accStoneShade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c5b294" />
            <stop offset="100%" stopColor="#877153" />
          </linearGradient>

          {/* Terracotta Clay Tile & Pot Gradient */}
          <linearGradient id="accTerracotta" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d96c3d" />
            <stop offset="50%" stopColor="#b85124" />
            <stop offset="100%" stopColor="#873512" />
          </linearGradient>

          {/* Warm Brass & Antique Bronze */}
          <linearGradient id="accBrass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffeb99" />
            <stop offset="40%" stopColor="#d4a34b" />
            <stop offset="85%" stopColor="#946a22" />
            <stop offset="100%" stopColor="#54390a" />
          </linearGradient>

          {/* Lantern Amber Glow Halos */}
          <radialGradient id="accLanternHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#f5b842" stopOpacity="0.45" />
            <stop offset="80%" stopColor="#e07a16" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#d4600a" stopOpacity="0" />
          </radialGradient>

          {/* Weathered Teak Bench Wood */}
          <linearGradient id="accTeakWood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#916a44" />
            <stop offset="45%" stopColor="#75502c" />
            <stop offset="100%" stopColor="#4d3219" />
          </linearGradient>

          {/* Cascading Crystal Water */}
          <linearGradient id="accFountainWater" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e3f9fa" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#8ee2e8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#4aaab3" stopOpacity="0.90" />
          </linearGradient>

          {/* Fountain Basin Reflective Pond Depth */}
          <radialGradient id="accPondDepth" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6dcad1" />
            <stop offset="65%" stopColor="#3c8b94" />
            <stop offset="100%" stopColor="#1e545c" />
          </radialGradient>

          {/* Vintage Hammered Copper */}
          <linearGradient id="accCopper" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5a478" />
            <stop offset="45%" stopColor="#c86738" />
            <stop offset="85%" stopColor="#94431e" />
            <stop offset="100%" stopColor="#66290d" />
          </linearGradient>
        </defs>

        {/* ===================================================================
            ACCESSORY 1: DISTANT COUNTRYSIDE FARMHOUSE DETAILS (UPPER LEFT HILLS)
            Nestled peacefully into the rolling vineyard slope in the distance
            =================================================================== */}
        <g id="acc-farmhouse-distant" filter="url(#accSoftShadow)" opacity="0.86">
          {/* Farmhouse Ground Shadow */}
          <ellipse cx="76" cy="107" rx="32" ry="5" fill="#1c2b18" opacity="0.40" />

          {/* Stone Perimeter Terrace Wall on Slope */}
          <path
            d="M 46 106 Q 72 108 104 105"
            stroke="#968367"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Main Farmhouse Stone Body */}
          <polygon
            points="54,105 54,92 78,83 96,89 96,103 76,105"
            fill="url(#accSandstone)"
          />
          {/* Main Shaded Gable End */}
          <polygon
            points="54,105 54,92 78,83 76,105"
            fill="url(#accStoneShade)"
            opacity="0.40"
          />

          {/* Terracotta Pitch Roof (Main House) */}
          <polygon
            points="52,92 78,80 98,87 75,98"
            fill="url(#accTerracotta)"
          />
          {/* Terracotta Eaves Highlight */}
          <polyline
            points="51,93 78,80 99,87"
            stroke="#f58853"
            strokeWidth="0.8"
            fill="none"
          />

          {/* Side Annex / Stone Barn Wing */}
          <polygon
            points="96,103 96,93 108,96 108,103"
            fill="url(#accSandstone)"
          />
          <polygon
            points="95,93 108,95 110,98 96,97"
            fill="url(#accTerracotta)"
          />

          {/* Stone Chimney */}
          <rect x="85" y="78" width="3.5" height="7.5" fill="url(#accStoneShade)" />
          <rect x="84" y="77" width="5.5" height="1.5" fill="#a14018" />

          {/* Delicate Wisp of Morning Hearth Smoke */}
          <path
            d="M 87 76 C 88 72, 86 68, 89 64 C 91 61, 95 58, 93 54"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.28"
          />

          {/* Arched Farmhouse Door */}
          <path d="M 68 105 L 68 99 A 2 2 0 0 1 72 99 L 72 105 Z" fill="#4a2e16" />

          {/* Warm Dawn Glowing Windows */}
          <rect x="58" y="95" width="3.5" height="4" rx="0.5" fill="#ffe48a" opacity="0.95" />
          <rect x="82" y="93" width="3.2" height="4" rx="0.5" fill="#ffe48a" opacity="0.95" />
          <rect x="89" y="94" width="3.2" height="4" rx="0.5" fill="#ffe48a" opacity="0.95" />

          {/* Cypress Trees Silhouette & Hillside Foliage Accents */}
          <path d="M 47 105 C 46 99, 48 94, 49 88 C 50 94, 52 99, 51 105 Z" fill="#2d4224" />
          <path d="M 112 104 C 111 98, 112 92, 114 86 C 115 92, 117 98, 116 104 Z" fill="#25381f" />
          <circle cx="53" cy="104" r="2.8" fill="#4d6e3c" />
          <circle cx="106" cy="103" r="2.5" fill="#446135" />
        </g>

        {/* ===================================================================
            ACCESSORY 2: GRAND GARDEN ENTRANCE & CARVED STONE PILLARS
            Situated at the upper entrance where the sandy path reaches the orchard
            =================================================================== */}
        <g id="acc-garden-entrance" filter="url(#accDeepShadow)">
          {/* Flagstone Stepping Threshold */}
          <ellipse cx="286" cy="168" rx="26" ry="3.5" fill="#8c785c" opacity="0.50" />

          {/* --- LEFT CARVED PILLAR --- */}
          {/* Pillar Base Plinth */}
          <rect x="261" y="163" width="9" height="3" rx="0.6" fill="url(#accSandstone)" />
          {/* Pillar Main Fluted Shaft */}
          <rect x="262.5" y="145" width="6" height="18" fill="url(#accStoneShade)" />
          <line x1="264" y1="146" x2="264" y2="162" stroke="#e8dcbe" strokeWidth="0.6" opacity="0.75" />
          <line x1="266.5" y1="146" x2="266.5" y2="162" stroke="#6b583e" strokeWidth="0.6" opacity="0.6" />
          {/* Pillar Capital */}
          <rect x="260.5" y="142" width="10" height="3" rx="0.8" fill="url(#accSandstone)" />
          {/* Carved Stone Ball Finial */}
          <circle cx="265.5" cy="139" r="2.6" fill="url(#accSandstone)" />

          {/* --- RIGHT CARVED PILLAR --- */}
          {/* Pillar Base Plinth */}
          <rect x="303" y="163" width="9" height="3" rx="0.6" fill="url(#accSandstone)" />
          {/* Pillar Main Fluted Shaft */}
          <rect x="304.5" y="145" width="6" height="18" fill="url(#accStoneShade)" />
          <line x1="306" y1="146" x2="306" y2="162" stroke="#e8dcbe" strokeWidth="0.6" opacity="0.75" />
          <line x1="308.5" y1="146" x2="308.5" y2="162" stroke="#6b583e" strokeWidth="0.6" opacity="0.6" />
          {/* Pillar Capital */}
          <rect x="302.5" y="142" width="10" height="3" rx="0.8" fill="url(#accSandstone)" />
          {/* Carved Stone Ball Finial */}
          <circle cx="307.5" cy="139" r="2.6" fill="url(#accSandstone)" />

          {/* Wrought Iron Botanical Entrance Arch */}
          <path
            d="M 265.5 142 C 265.5 128, 307.5 128, 307.5 142"
            stroke="#2b231d"
            strokeWidth="1.6"
            fill="none"
          />
          <path
            d="M 268 143 C 272 133, 301 133, 305 143"
            stroke="#3a2f26"
            strokeWidth="0.8"
            fill="none"
          />
          {/* Center Iron Rosette & Botanical Scroll */}
          <circle cx="286.5" cy="132.5" r="2" fill="#d4a34b" />
          <path d="M 284 132.5 Q 286.5 129 289 132.5" stroke="#2b231d" strokeWidth="0.8" fill="none" />

          {/* Climbing Flowering Rose Vines around Pillars */}
          <path
            d="M 261 164 Q 264 153 262 144 Q 266 141 267 143"
            stroke="#38592c"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="263" cy="155" r="1.4" fill="#d9415d" />
          <circle cx="266" cy="148" r="1.3" fill="#e85874" />
          <path
            d="M 311 164 Q 308 154 310 144 Q 306 141 305 143"
            stroke="#38592c"
            strokeWidth="1"
            fill="none"
          />
          <circle cx="309" cy="154" r="1.4" fill="#d9415d" />
          <circle cx="306" cy="147" r="1.3" fill="#e85874" />

          {/* --- VINTAGE BRASS CARRIAGE LANTERNS ON PILLARS --- */}
          {/* Left Lantern Bracket & Housing */}
          <line x1="261" y1="147" x2="257" y2="147" stroke="#4a3512" strokeWidth="1" />
          <rect x="254" y="144" width="4.5" height="7" rx="0.8" fill="url(#accBrass)" />
          <polygon points="253.5,144 256.2,141.5 259,144" fill="url(#accBrass)" />
          {/* Left Lantern Warm Amber Halo */}
          <circle cx="256.2" cy="147.5" r="9" fill="url(#accLanternHalo)" />

          {/* Right Lantern Bracket & Housing */}
          <line x1="311" y1="147" x2="315" y2="147" stroke="#4a3512" strokeWidth="1" />
          <rect x="313.5" y="144" width="4.5" height="7" rx="0.8" fill="url(#accBrass)" />
          <polygon points="313,144 315.7,141.5 318.5,144" fill="url(#accBrass)" />
          {/* Right Lantern Warm Amber Halo */}
          <circle cx="315.7" cy="147.5" r="9" fill="url(#accLanternHalo)" />
        </g>

        {/* ===================================================================
            ACCESSORY 3: TRADITIONAL MULTI-TIER CARVED STONE FOUNTAIN
            Located on the upper-right open terrace clearing next to the lavender
            =================================================================== */}
        <g id="acc-stone-fountain" filter="url(#accDeepShadow)">
          {/* Fountain Ground Shadow */}
          <ellipse cx="388" cy="189" rx="25" ry="7.5" fill="#120c06" opacity="0.52" />

          {/* Circular Sandstone Base Pool Coping */}
          <ellipse cx="388" cy="186" rx="23" ry="6.5" fill="url(#accSandstone)" />
          <ellipse cx="388" cy="185.5" rx="20.5" ry="5.5" fill="url(#accPondDepth)" />

          {/* Water Pool Shimmer & Lily Pad Accents */}
          <ellipse cx="388" cy="185.5" rx="19" ry="4.8" fill="#4faeb8" opacity="0.35" />
          <ellipse cx="380" cy="186" rx="3" ry="1.2" fill="#2d6e3b" />
          <circle cx="380.5" cy="185.5" r="1.1" fill="#f078a0" />
          <ellipse cx="395" cy="185.5" rx="2.8" ry="1.1" fill="#2d6e3b" />
          <circle cx="395.5" cy="185" r="1" fill="#f078a0" />

          {/* Fountain Pedestal Stem */}
          <rect x="385" y="172" width="6" height="13" fill="url(#accStoneShade)" />
          <path d="M 384 184 L 392 184 L 389 173 L 387 173 Z" fill="url(#accSandstone)" />

          {/* Lower Scalloped Water Basin */}
          <ellipse cx="388" cy="172" rx="14" ry="4.2" fill="url(#accSandstone)" />
          <ellipse cx="388" cy="171.5" rx="12" ry="3.2" fill="url(#accPondDepth)" />

          {/* Middle Tier Stem */}
          <rect x="386.5" y="163" width="3" height="9" fill="url(#accStoneShade)" />

          {/* Upper Water Basin */}
          <ellipse cx="388" cy="163" rx="7.5" ry="2.4" fill="url(#accSandstone)" />
          <ellipse cx="388" cy="162.7" rx="6" ry="1.8" fill="url(#accPondDepth)" />

          {/* Top Pinecone / Finial Bubbler */}
          <path d="M 388 157 L 386.2 161.5 L 389.8 161.5 Z" fill="url(#accSandstone)" />

          {/* --- CASCADING CRYSTAL WATER PLUMES & SPRAY --- */}
          {/* Top Spray Plume */}
          <path
            d="M 388 157 C 387 153, 389 153, 388 150 C 387.5 153, 388.5 154, 388 157"
            stroke="#ffffff"
            strokeWidth="1.2"
            fill="none"
            opacity="0.95"
          />
          {/* Upper to Lower Basin Water Ribbons */}
          <path
            d="M 382 164 Q 380 167 379 172"
            stroke="url(#accFountainWater)"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M 394 164 Q 396 167 397 172"
            stroke="url(#accFountainWater)"
            strokeWidth="1.4"
            fill="none"
          />
          {/* Lower Basin to Ground Pool Cascades */}
          <path
            d="M 376 173 Q 373 178 374 185"
            stroke="url(#accFountainWater)"
            strokeWidth="1.6"
            fill="none"
          />
          <path
            d="M 400 173 Q 403 178 402 185"
            stroke="url(#accFountainWater)"
            strokeWidth="1.6"
            fill="none"
          />

          {/* Delicate Water Spray Highlights */}
          <circle cx="374" cy="184" r="0.8" fill="#ffffff" opacity="0.85" />
          <circle cx="402" cy="184" r="0.8" fill="#ffffff" opacity="0.85" />
          <circle cx="388" cy="151" r="0.7" fill="#ffffff" opacity="0.9" />

          {/* Curved Stone Seating Bench next to Fountain */}
          <path
            d="M 412 185 C 418 183, 424 184, 429 187"
            stroke="url(#accSandstone)"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <line x1="414" y1="187" x2="414" y2="191" stroke="url(#accStoneShade)" strokeWidth="2" strokeLinecap="round" />
          <line x1="427" y1="189" x2="427" y2="193" stroke="url(#accStoneShade)" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* ===================================================================
            ACCESSORY 4: VINTAGE STANDING BRASS GARDEN LAMP POST
            Positioned along the terrace path border
            =================================================================== */}
        <g id="acc-brass-lamppost" filter="url(#accSoftShadow)">
          {/* Lamp Post Base */}
          <polygon points="353,178 357,178 356,176 354,176" fill="url(#accBrass)" />
          {/* Post Shaft */}
          <line x1="355" y1="176" x2="355" y2="157" stroke="url(#accBrass)" strokeWidth="1.8" />
          <circle cx="355" cy="164" r="1.3" fill="url(#accBrass)" />
          {/* Ornate Lantern Head */}
          <polygon points="352,157 358,157 357,151 353,151" fill="url(#accBrass)" />
          <polygon points="351.5,151 358.5,151 355,147" fill="url(#accBrass)" />
          <circle cx="355" cy="146" r="0.9" fill="#ffeb99" />
          {/* Warm Amber Lamp Glow */}
          <circle cx="355" cy="154" r="11" fill="url(#accLanternHalo)" />
        </g>

        {/* ===================================================================
            ACCESSORY 5: HAND-CRAFTED TERRACOTTA POTS & PLANTERS
            Placed strategically on outer timber bed corners & open margins
            (Zero overlap with the Greek μ path or existing crops)
            =================================================================== */}
        <g id="acc-terracotta-pots" filter="url(#accSoftShadow)">
          {/* --- POT 1: Upper-Left Bed Corner (X=142, Y=176) --- */}
          <ellipse cx="142" cy="179.5" rx="4.5" ry="1.6" fill="#180e05" opacity="0.45" />
          <polygon points="139,174 145,174 144,179 140,179" fill="url(#accTerracotta)" />
          <ellipse cx="142" cy="174" rx="3.5" ry="1" fill="#f58853" />
          {/* Golden Marigolds */}
          <circle cx="140.5" cy="171.5" r="1.6" fill="#f5b82e" />
          <circle cx="143.5" cy="171" r="1.8" fill="#e89517" />
          <circle cx="142" cy="169.5" r="1.5" fill="#fadc46" />

          {/* --- POTS 2 & 3: Left Outer Border Cluster beside Tomato Row (X=42, Y=360) --- */}
          {/* Large Urn */}
          <ellipse cx="40" cy="367" rx="6.5" ry="2.4" fill="#180e05" opacity="0.48" />
          <polygon points="35,357 45,357 43.5,366 36.5,366" fill="url(#accTerracotta)" />
          <ellipse cx="40" cy="357" rx="5" ry="1.6" fill="#f58853" />
          {/* Lavender Spikes */}
          <path d="M 38 356 L 37 348" stroke="#7e5bb8" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M 40 356 L 40 346" stroke="#926fd1" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 42 356 L 43 349" stroke="#7e5bb8" strokeWidth="1.2" strokeLinecap="round" />
          {/* Small Companion Pot */}
          <ellipse cx="48" cy="368" rx="4.2" ry="1.5" fill="#180e05" opacity="0.45" />
          <polygon points="45,361 51,361 50,367.5 46,367.5" fill="url(#accTerracotta)" />
          <ellipse cx="48" cy="361" rx="3.2" ry="1" fill="#f58853" />
          <circle cx="47" cy="359" r="1.6" fill="#de3c5b" />
          <circle cx="49" cy="358.5" r="1.5" fill="#f05974" />

          {/* --- POT 4: Mid-Right Bed Corner (X=338, Y=318) --- */}
          <ellipse cx="338" cy="323" rx="5.5" ry="1.8" fill="#180e05" opacity="0.45" />
          <polygon points="334,314 342,314 340.8,322 335.2,322" fill="url(#accTerracotta)" />
          <ellipse cx="338" cy="314" rx="4.2" ry="1.3" fill="#f58853" />
          {/* Bright Scarlet Geraniums */}
          <circle cx="336" cy="311.5" r="2" fill="#d92534" />
          <circle cx="340" cy="311" r="2.2" fill="#eb3b4a" />
          <circle cx="338" cy="308.5" r="1.8" fill="#ff5765" />

          {/* --- POT 5: Bottom-Left Path Entry Margin (X=62, Y=448) --- */}
          <ellipse cx="62" cy="454" rx="7" ry="2.6" fill="#180e05" opacity="0.5" />
          <polygon points="56,442 68,442 66,453 58,453" fill="url(#accTerracotta)" />
          <ellipse cx="62" cy="442" rx="6" ry="1.8" fill="#f58853" />
          {/* Trailing Green Sedum & Blossoms */}
          <path d="M 58 443 Q 54 448 53 453" stroke="#487532" strokeWidth="1.4" fill="none" />
          <path d="M 66 443 Q 70 447 71 452" stroke="#487532" strokeWidth="1.4" fill="none" />
          <circle cx="53" cy="453" r="1.5" fill="#f5d442" />
          <circle cx="71" cy="452" r="1.5" fill="#f5d442" />
          <circle cx="62" cy="439" r="2.4" fill="#69a348" />

          {/* --- POT 6: Far Right Border Corner (X=408, Y=458) --- */}
          <ellipse cx="408" cy="464" rx="6" ry="2.2" fill="#180e05" opacity="0.48" />
          <polygon points="403,453 413,453 411.5,463 404.5,463" fill="url(#accTerracotta)" />
          <ellipse cx="408" cy="453" rx="5" ry="1.5" fill="#f58853" />
          <circle cx="406" cy="450" r="2" fill="#9b42a8" />
          <circle cx="410" cy="449.5" r="2.2" fill="#bd5ecb" />
        </g>

        {/* ===================================================================
            ACCESSORY 6: WEATHERED SLATTED TEAK GARDEN BENCH
            Nestled peacefully under the orchard trees on the far left
            =================================================================== */}
        <g id="acc-teak-bench" filter="url(#accSoftShadow)">
          {/* Bench Ground Shadow */}
          <ellipse cx="28" cy="245" rx="16" ry="4.5" fill="#120c05" opacity="0.52" />

          {/* Bench Legs */}
          <line x1="16" y1="239" x2="16" y2="245" stroke="url(#accTeakWood)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="23" y1="237" x2="23" y2="243" stroke="#3d2817" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="33" y1="239" x2="33" y2="245" stroke="url(#accTeakWood)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="40" y1="237" x2="40" y2="243" stroke="#3d2817" strokeWidth="2.2" strokeLinecap="round" />

          {/* Bench Seat Slats */}
          <polygon points="14,238 39,236 41,239 16,241" fill="url(#accTeakWood)" />
          <line x1="14" y1="238" x2="39" y2="236" stroke="#c99763" strokeWidth="0.7" opacity="0.8" />
          <polygon points="15,240 40,238 41,241 16,243" fill="#5c4028" />

          {/* Bench Backrest Slats */}
          <line x1="15" y1="237" x2="15" y2="226" stroke="url(#accTeakWood)" strokeWidth="2" strokeLinecap="round" />
          <line x1="39" y1="235" x2="39" y2="224" stroke="url(#accTeakWood)" strokeWidth="2" strokeLinecap="round" />
          {/* Horizontal Top Rail */}
          <polygon points="13,227 41,225 41,228 13,230" fill="url(#accTeakWood)" />
          <line x1="13" y1="227" x2="41" y2="225" stroke="#c99763" strokeWidth="0.6" opacity="0.75" />
          {/* Vertical Backrest Spindles */}
          <line x1="20" y1="229" x2="20" y2="237" stroke="#4d3219" strokeWidth="1" />
          <line x1="26" y1="228" x2="26" y2="236" stroke="#4d3219" strokeWidth="1" />
          <line x1="32" y1="227" x2="32" y2="235" stroke="#4d3219" strokeWidth="1" />

          {/* Curved Teak Armrests */}
          <path d="M 14 234 C 14 231, 17 232, 17 236" stroke="url(#accTeakWood)" strokeWidth="1.6" fill="none" />
          <path d="M 38 232 C 38 229, 41 230, 41 234" stroke="url(#accTeakWood)" strokeWidth="1.6" fill="none" />
        </g>

        {/* ===================================================================
            ACCESSORY 7: CLASSICAL CARVED STONE URN ON PEDESTAL
            At the outer boundary of the upper lavender terrace
            =================================================================== */}
        <g id="acc-stone-urn" filter="url(#accSoftShadow)">
          {/* Pedestal Shadow */}
          <ellipse cx="429" cy="177" rx="7" ry="2.5" fill="#140e06" opacity="0.45" />

          {/* Molded Sandstone Pedestal */}
          <rect x="424" y="169" width="10" height="7" rx="0.6" fill="url(#accSandstone)" />
          <rect x="423" y="174" width="12" height="2" fill="url(#accStoneShade)" />
          <rect x="423" y="168" width="12" height="1.8" fill="url(#accSandstone)" />

          {/* Chalice-Shaped Urn Body */}
          <path
            d="M 425 168 C 424 163, 422 161, 429 161 C 436 161, 434 163, 433 168 Z"
            fill="url(#accSandstone)"
          />
          <ellipse cx="429" cy="161" rx="5" ry="1.5" fill="url(#accStoneShade)" />

          {/* Urn Ornamental Acanthus Handles */}
          <path d="M 423.5 163 C 421 164, 421 166, 424.5 167" stroke="#9a8364" strokeWidth="1" fill="none" />
          <path d="M 434.5 163 C 437 164, 437 166, 433.5 167" stroke="#9a8364" strokeWidth="1" fill="none" />

          {/* Cascading Green Foliage from Urn */}
          <circle cx="429" cy="159" r="2.8" fill="#527d3b" />
          <circle cx="427" cy="158" r="2.2" fill="#699e4c" />
          <circle cx="431" cy="158" r="2.2" fill="#699e4c" />
          <path d="M 426 161 Q 423 165 424 168" stroke="#527d3b" strokeWidth="1" fill="none" />
          <path d="M 432 161 Q 435 165 434 168" stroke="#527d3b" strokeWidth="1" fill="none" />
        </g>

        {/* ===================================================================
            ACCESSORY 8: VINTAGE HAMMERED COPPER WATERING CAN
            Resting on the foreground dark soil beside the vegetable harvest crate
            =================================================================== */}
        <g id="acc-copper-watering-can" filter="url(#accSoftShadow)">
          {/* Ground Contact Shadow */}
          <ellipse cx="125" cy="499" rx="9" ry="3.2" fill="#0d0803" opacity="0.55" />

          {/* Oval Copper Body */}
          <ellipse cx="123" cy="494" rx="6.5" ry="4.5" fill="url(#accCopper)" />

          {/* Top Filler Opening Rim */}
          <ellipse cx="123" cy="490" rx="3.5" ry="1.2" fill="url(#accBrass)" />
          <ellipse cx="123" cy="490" rx="2.5" ry="0.8" fill="#542b0e" />

          {/* Curved Overhead Brass Handle */}
          <path
            d="M 118 493 C 117 483, 128 483, 127 493"
            stroke="url(#accBrass)"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Side Pouring Handle */}
          <path
            d="M 117 492 C 113 493, 113 497, 117 497"
            stroke="url(#accBrass)"
            strokeWidth="1.4"
            fill="none"
          />

          {/* Gooseneck Spout */}
          <path
            d="M 129 494 Q 134 492 136 488"
            stroke="url(#accCopper)"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Brass Perforated Rose Sprinkler Head */}
          <ellipse cx="137" cy="487" rx="2.5" ry="1.6" transform="rotate(-35, 137, 487)" fill="url(#accBrass)" />
          {/* Subtle Golden Sunlight Highlight Glint */}
          <ellipse cx="121.5" cy="492.5" rx="3.5" ry="1.8" fill="#ffd1b3" opacity="0.55" />
        </g>
      </svg>
    </div>
  );
}
