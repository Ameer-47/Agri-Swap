import React, { useState, useEffect, useRef } from "react";
import AuthConnectedMuAVisual, { FormCapitalABotanicalLighting, FormMuBotanicalLighting } from "./AuthConnectedMuAVisual";
import AgromartPageBackground from "./AgromartPageBackground";
import { loginUser, signupUser, loginWithGoogle, AuthApiError } from "./authService";
import "./Auth.css";

// Official Google Multicolour Logo
function IconGoogle() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

// Clean, beautiful SVG icons
function IconEye() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12C3.6 7.5 7.4 4.5 12 4.5C16.6 4.5 20.4 7.5 22 12C20.4 16.5 16.6 19.5 12 19.5C7.4 19.5 3.6 16.5 2 12Z" />
      <circle cx="12" cy="12" r="3.2" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="3" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconLock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function IconUser() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconSprout() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </svg>
  );
}

// ============================================================================
// AGRI-SWAP — Miniature Botanical Garden Illustrations (Hidden A & Hidden M)
// Beautiful, authentic botanical garden artwork with ~65% natural camouflage:
// • LEFT CORNER (A): Gnarled climbing grapevine branches, translucent purple wine grapes,
//   golden-green grapes, sun-ripened lemons, glossy cherry tomatoes with star calyxes,
//   golden wheat ears, 5-petal white jasmine blossoms with golden stamens, pink rosebuds, and foliage.
// • RIGHT CORNER (M): Matching botanical arrangement with twin-arched grapevine branches,
//   lush hanging purple wine grapes at central junction, green grape clusters, golden lemons,
//   glossy cherry tomatoes, 5-petal white jasmine blossoms, and rich multi-toned foliage.
// Casual observers see beautiful garden flourishes; letter forms are 65% hidden.
// Pure vector SVG rendering ensures zero blur on zoom and 100% borderless transparency.
// ============================================================================
// Master Luxury Royal Tuscan Harvest Corner Flourishes — Symmetrical 24K Gold & Jewel Harvest Art
// Master Luxury Harvest Corner Flourish (Top-Left Corner)
function LuxuryHarvestCornerLeft() {
  return (
    <div className="auth-corner-art" aria-hidden="true" title="Tuscan Royal Harvest Corner Left">
      <svg
        width="92"
        height="92"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="auth-corner-botanical-svg"
      >
        <defs>
          <linearGradient id="luxGoldL" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="25%" stopColor="#b45309" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="75%" stopColor="#f59e0b" />
            <stop offset="90%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          <linearGradient id="scrollGoldL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="35%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <linearGradient id="luxEmeraldL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="40%" stopColor="#10b981" />
            <stop offset="80%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>

          <linearGradient id="luxOliveL" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#065f46" />
            <stop offset="50%" stopColor="#059669" />
            <stop offset="100%" stopColor="#a7f3d0" />
          </linearGradient>

          <radialGradient id="luxGrapeL" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#faf5ff" stopOpacity="0.95" />
            <stop offset="20%" stopColor="#d8b4fe" />
            <stop offset="55%" stopColor="#9333ea" />
            <stop offset="85%" stopColor="#581c87" />
            <stop offset="100%" stopColor="#2e1065" />
          </radialGradient>

          <radialGradient id="luxRubyL" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#fff1f2" stopOpacity="0.95" />
            <stop offset="25%" stopColor="#fda4af" />
            <stop offset="60%" stopColor="#e11d48" />
            <stop offset="90%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#4c0519" />
          </radialGradient>

          <linearGradient id="luxWheatL" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#92400e" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="80%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          <radialGradient id="luxDewL" cx="30%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#dbeafe" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.10" />
          </radialGradient>

          <filter id="luxShadowL" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2.0" stdDeviation="2.5" floodColor="#022c22" floodOpacity="0.38" />
            <feDropShadow dx="0" dy="1.0" stdDeviation="1.2" floodColor="#f59e0b" floodOpacity="0.30" />
          </filter>
        </defs>

        <g filter="url(#luxShadowL)">
          {/* 1. Master Sweeping Tuscan Gold Filigree Scroll */}
          <path d="M 8 82 C 14 56, 30 28, 56 16 C 68 10, 82 9, 92 11" stroke="url(#scrollGoldL)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M 12 66 C 16 46, 28 26, 48 18 C 58 13, 70 13, 78 15" stroke="url(#luxGoldL)" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.85" />
          <path d="M 8 82 C 6 86, 3 85, 3 81 C 3 77, 7 75, 11 78 C 13 80, 12 83, 9 83" stroke="url(#luxGoldL)" strokeWidth="1.1" fill="none" strokeLinecap="round" />

          {/* 2. Imperial Golden Wheat Sheaf Arching Inward */}
          <g>
            <path d="M 46 22 C 58 15, 74 11, 94 11" stroke="#d97706" strokeWidth="1.3" strokeLinecap="round" fill="none" />
            <ellipse cx="56" cy="17" rx="4.2" ry="2.4" transform="rotate(-18 56 17)" fill="url(#luxWheatL)" stroke="#92400e" strokeWidth="0.5" />
            <line x1="58" y1="16" x2="67" y2="6" stroke="#f59e0b" strokeWidth="0.75" strokeLinecap="round" />
            <ellipse cx="66" cy="14" rx="4.2" ry="2.4" transform="rotate(-10 66 14)" fill="url(#luxWheatL)" stroke="#92400e" strokeWidth="0.5" />
            <line x1="69" y1="13" x2="80" y2="5" stroke="#f59e0b" strokeWidth="0.75" strokeLinecap="round" />
            <ellipse cx="76" cy="12" rx="4.0" ry="2.3" transform="rotate(-2 76 12)" fill="url(#luxWheatL)" stroke="#92400e" strokeWidth="0.5" />
            <line x1="79" y1="11" x2="91" y2="4" stroke="#fde047" strokeWidth="0.75" strokeLinecap="round" />
            <ellipse cx="86" cy="11" rx="3.8" ry="2.1" transform="rotate(6 86 11)" fill="url(#luxWheatL)" stroke="#92400e" strokeWidth="0.5" />
            <line x1="89" y1="11" x2="98" y2="7" stroke="#fef08a" strokeWidth="0.75" strokeLinecap="round" />
          </g>

          {/* 3. Emerald Acanthus & Olive Botanical Leaves */}
          <g>
            <path d="M 28 34 C 21 32, 14 41, 18 48 C 25 45, 30 39, 28 34 Z" fill="url(#luxOliveL)" stroke="#064e3b" strokeWidth="0.5" />
            <path d="M 38 25 C 33 16, 43 9, 50 14 C 48 21, 43 23, 38 25 Z" fill="url(#luxEmeraldL)" stroke="#022c22" strokeWidth="0.5" />
            <path d="M 43 30 C 39 23, 48 19, 54 23 C 52 28, 48 30, 43 30 Z" fill="url(#luxEmeraldL)" stroke="#022c22" strokeWidth="0.4" />
            <path d="M 19 46 L 27 36" stroke="#a7f3d0" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
            <path d="M 40 23 L 47 13" stroke="#a7f3d0" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
          </g>

          {/* 4. Jewel-Like Royal Wine Grapes */}
          <g transform="translate(18, 30)">
            <circle cx="12" cy="10" r="4.0" fill="#2e1065" />
            <circle cx="19" cy="12" r="3.8" fill="#2e1065" />
            <circle cx="8" cy="15" r="3.7" fill="#3b0764" />
            <circle cx="23" cy="17" r="3.6" fill="#3b0764" />

            <circle cx="14" cy="10" r="4.1" fill="url(#luxGrapeL)" />
            <circle cx="9" cy="14" r="4.0" fill="url(#luxGrapeL)" />
            <circle cx="19" cy="13" r="3.9" fill="url(#luxGrapeL)" />
            <circle cx="14" cy="18" r="3.7" fill="url(#luxGrapeL)" />
            <circle cx="12" cy="23" r="3.2" fill="url(#luxGrapeL)" />
            <circle cx="13" cy="28" r="2.5" fill="url(#luxGrapeL)" />

            <circle cx="13" cy="8.5" r="1.0" fill="#ffffff" opacity="0.95" />
            <circle cx="8" cy="12.5" r="0.9" fill="#ffffff" opacity="0.95" />
            <circle cx="17.5" cy="11.5" r="0.9" fill="#ffffff" opacity="0.95" />
            <circle cx="13" cy="16.5" r="0.8" fill="#ffffff" opacity="0.95" />
          </g>

          {/* 5. Ruby Heirloom Accent Berries */}
          <g>
            <circle cx="46" cy="34" r="3.7" fill="url(#luxRubyL)" stroke="#881337" strokeWidth="0.4" />
            <circle cx="44.8" cy="32.8" r="0.9" fill="#ffffff" opacity="0.9" />
            <circle cx="53" cy="29" r="3.2" fill="url(#luxRubyL)" stroke="#881337" strokeWidth="0.4" />
            <circle cx="52" cy="28" r="0.7" fill="#ffffff" opacity="0.9" />
          </g>

          {/* 6. Diamond Dewdrop & Morning Sunbeam Sparkles */}
          <g>
            <circle cx="56" cy="15" r="1.6" fill="url(#luxDewL)" />
            <circle cx="55.5" cy="14.5" r="0.5" fill="#ffffff" />
            <circle cx="76" cy="11" r="1.4" fill="url(#luxDewL)" />
            <circle cx="75.5" cy="10.5" r="0.4" fill="#ffffff" />
            <path d="M 92 11 Q 92 7 90 7 Q 92 7 92 3 Q 92 7 94 7 Q 92 7 92 11 Z" fill="#ffffff" opacity="0.95" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Master Luxury Harvest Corner Flourish (Top-Right Corner)
function LuxuryHarvestCornerRight() {
  return (
    <div className="auth-corner-art-top-right" aria-hidden="true" title="Tuscan Royal Harvest Corner Right">
      <svg
        width="92"
        height="92"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="auth-corner-botanical-svg"
      >
        <defs>
          <linearGradient id="luxGoldR" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="25%" stopColor="#b45309" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="75%" stopColor="#f59e0b" />
            <stop offset="90%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          <linearGradient id="scrollGoldR" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="35%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <linearGradient id="luxEmeraldR" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="40%" stopColor="#10b981" />
            <stop offset="80%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>

          <linearGradient id="luxOliveR" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#065f46" />
            <stop offset="50%" stopColor="#059669" />
            <stop offset="100%" stopColor="#a7f3d0" />
          </linearGradient>

          <radialGradient id="luxGrapeR" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#faf5ff" stopOpacity="0.95" />
            <stop offset="20%" stopColor="#d8b4fe" />
            <stop offset="55%" stopColor="#9333ea" />
            <stop offset="85%" stopColor="#581c87" />
            <stop offset="100%" stopColor="#2e1065" />
          </radialGradient>

          <radialGradient id="luxRubyR" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#fff1f2" stopOpacity="0.95" />
            <stop offset="25%" stopColor="#fda4af" />
            <stop offset="60%" stopColor="#e11d48" />
            <stop offset="90%" stopColor="#9f1239" />
            <stop offset="100%" stopColor="#4c0519" />
          </radialGradient>

          <linearGradient id="luxWheatR" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#92400e" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="80%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          <radialGradient id="luxDewR" cx="30%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#dbeafe" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.10" />
          </radialGradient>

          <filter id="luxShadowR" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2.0" stdDeviation="2.5" floodColor="#022c22" floodOpacity="0.38" />
            <feDropShadow dx="0" dy="1.0" stdDeviation="1.2" floodColor="#f59e0b" floodOpacity="0.30" />
          </filter>
        </defs>

        <g filter="url(#luxShadowR)" transform="translate(100, 0) scale(-1, 1)">
          {/* 1. Master Sweeping Tuscan Gold Filigree Scroll */}
          <path d="M 8 82 C 14 56, 30 28, 56 16 C 68 10, 82 9, 92 11" stroke="url(#scrollGoldR)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M 12 66 C 16 46, 28 26, 48 18 C 58 13, 70 13, 78 15" stroke="url(#luxGoldR)" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.85" />
          <path d="M 8 82 C 6 86, 3 85, 3 81 C 3 77, 7 75, 11 78 C 13 80, 12 83, 9 83" stroke="url(#luxGoldR)" strokeWidth="1.1" fill="none" strokeLinecap="round" />

          {/* 2. Imperial Golden Wheat Sheaf Arching Inward */}
          <g>
            <path d="M 46 22 C 58 15, 74 11, 94 11" stroke="#d97706" strokeWidth="1.3" strokeLinecap="round" fill="none" />
            <ellipse cx="56" cy="17" rx="4.2" ry="2.4" transform="rotate(-18 56 17)" fill="url(#luxWheatR)" stroke="#92400e" strokeWidth="0.5" />
            <line x1="58" y1="16" x2="67" y2="6" stroke="#f59e0b" strokeWidth="0.75" strokeLinecap="round" />
            <ellipse cx="66" cy="14" rx="4.2" ry="2.4" transform="rotate(-10 66 14)" fill="url(#luxWheatR)" stroke="#92400e" strokeWidth="0.5" />
            <line x1="69" y1="13" x2="80" y2="5" stroke="#f59e0b" strokeWidth="0.75" strokeLinecap="round" />
            <ellipse cx="76" cy="12" rx="4.0" ry="2.3" transform="rotate(-2 76 12)" fill="url(#luxWheatR)" stroke="#92400e" strokeWidth="0.5" />
            <line x1="79" y1="11" x2="91" y2="4" stroke="#fde047" strokeWidth="0.75" strokeLinecap="round" />
            <ellipse cx="86" cy="11" rx="3.8" ry="2.1" transform="rotate(6 86 11)" fill="url(#luxWheatR)" stroke="#92400e" strokeWidth="0.5" />
            <line x1="89" y1="11" x2="98" y2="7" stroke="#fef08a" strokeWidth="0.75" strokeLinecap="round" />
          </g>

          {/* 3. Emerald Acanthus & Olive Botanical Leaves */}
          <g>
            <path d="M 28 34 C 21 32, 14 41, 18 48 C 25 45, 30 39, 28 34 Z" fill="url(#luxOliveR)" stroke="#064e3b" strokeWidth="0.5" />
            <path d="M 38 25 C 33 16, 43 9, 50 14 C 48 21, 43 23, 38 25 Z" fill="url(#luxEmeraldR)" stroke="#022c22" strokeWidth="0.5" />
            <path d="M 43 30 C 39 23, 48 19, 54 23 C 52 28, 48 30, 43 30 Z" fill="url(#luxEmeraldR)" stroke="#022c22" strokeWidth="0.4" />
            <path d="M 19 46 L 27 36" stroke="#a7f3d0" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
            <path d="M 40 23 L 47 13" stroke="#a7f3d0" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
          </g>

          {/* 4. Jewel-Like Royal Wine Grapes */}
          <g transform="translate(18, 30)">
            <circle cx="12" cy="10" r="4.0" fill="#2e1065" />
            <circle cx="19" cy="12" r="3.8" fill="#2e1065" />
            <circle cx="8" cy="15" r="3.7" fill="#3b0764" />
            <circle cx="23" cy="17" r="3.6" fill="#3b0764" />

            <circle cx="14" cy="10" r="4.1" fill="url(#luxGrapeR)" />
            <circle cx="9" cy="14" r="4.0" fill="url(#luxGrapeR)" />
            <circle cx="19" cy="13" r="3.9" fill="url(#luxGrapeR)" />
            <circle cx="14" cy="18" r="3.7" fill="url(#luxGrapeR)" />
            <circle cx="12" cy="23" r="3.2" fill="url(#luxGrapeR)" />
            <circle cx="13" cy="28" r="2.5" fill="url(#luxGrapeR)" />

            <circle cx="13" cy="8.5" r="1.0" fill="#ffffff" opacity="0.95" />
            <circle cx="8" cy="12.5" r="0.9" fill="#ffffff" opacity="0.95" />
            <circle cx="17.5" cy="11.5" r="0.9" fill="#ffffff" opacity="0.95" />
            <circle cx="13" cy="16.5" r="0.8" fill="#ffffff" opacity="0.95" />
          </g>

          {/* 5. Ruby Heirloom Accent Berries */}
          <g>
            <circle cx="46" cy="34" r="3.7" fill="url(#luxRubyR)" stroke="#881337" strokeWidth="0.4" />
            <circle cx="44.8" cy="32.8" r="0.9" fill="#ffffff" opacity="0.9" />
            <circle cx="53" cy="29" r="3.2" fill="url(#luxRubyR)" stroke="#881337" strokeWidth="0.4" />
            <circle cx="52" cy="28" r="0.7" fill="#ffffff" opacity="0.9" />
          </g>

          {/* 6. Diamond Dewdrop & Morning Sunbeam Sparkles */}
          <g>
            <circle cx="56" cy="15" r="1.6" fill="url(#luxDewR)" />
            <circle cx="55.5" cy="14.5" r="0.5" fill="#ffffff" />
            <circle cx="76" cy="11" r="1.4" fill="url(#luxDewR)" />
            <circle cx="75.5" cy="10.5" r="0.4" fill="#ffffff" />
            <path d="M 92 11 Q 92 7 90 7 Q 92 7 92 3 Q 92 7 94 7 Q 92 7 92 11 Z" fill="#ffffff" opacity="0.95" />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Delicate Lower Margin Agricultural Wheat & Tendril Flourishes (Login Page Only)
function BottomCornerBotanicalArt() {
  return (
    <>
      {/* Lower Left Subtle Wheat & Tendril Flourish */}
      <div className="auth-corner-art-bottom-left" aria-hidden="true">
        <svg width="68" height="52" viewBox="0 0 68 52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M58 46C42 44 26 38 12 20C18 30 28 38 46 42"
            stroke="url(#wheatGoldGradBL)"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d="M12 20C8 14 10 8 16 8C18 12 16 16 12 20Z"
            fill="url(#wheatGoldGradBL)"
            opacity="0.85"
          />
          <path
            d="M24 26C22 18 26 14 32 16C32 22 28 26 24 26Z"
            fill="url(#leafGreenGradBL)"
            opacity="0.8"
          />
          <path
            d="M38 34C36 28 40 24 46 26C44 32 40 34 38 34Z"
            fill="url(#wheatGoldGradBL)"
            opacity="0.75"
          />
          <circle cx="16" cy="8" r="2" fill="#f59e0b" opacity="0.9" />
          <circle cx="32" cy="16" r="1.6" fill="#10b981" opacity="0.85" />
          <defs>
            <linearGradient id="wheatGoldGradBL" x1="58" y1="46" x2="12" y2="8" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b45309" />
              <stop offset="0.6" stopColor="#d97706" />
              <stop offset="1" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="leafGreenGradBL" x1="24" y1="26" x2="32" y2="16" gradientUnits="userSpaceOnUse">
              <stop stopColor="#064e3b" />
              <stop offset="1" stopColor="#10b981" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Lower Right Subtle Wheat & Tendril Flourish */}
      <div className="auth-corner-art-bottom-right" aria-hidden="true">
        <svg width="68" height="52" viewBox="0 0 68 52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 46C26 44 42 38 56 20C50 30 40 38 22 42"
            stroke="url(#wheatGoldGradBR)"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d="M56 20C60 14 58 8 52 8C50 12 52 16 56 20Z"
            fill="url(#wheatGoldGradBR)"
            opacity="0.85"
          />
          <path
            d="M44 26C46 18 42 14 36 16C36 22 40 26 44 26Z"
            fill="url(#leafGreenGradBR)"
            opacity="0.8"
          />
          <path
            d="M30 34C32 28 28 24 22 26C24 32 28 34 30 34Z"
            fill="url(#wheatGoldGradBR)"
            opacity="0.75"
          />
          <circle cx="52" cy="8" r="2" fill="#f59e0b" opacity="0.9" />
          <circle cx="36" cy="16" r="1.6" fill="#10b981" opacity="0.85" />
          <defs>
            <linearGradient id="wheatGoldGradBR" x1="10" y1="46" x2="56" y2="8" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b45309" />
              <stop offset="0.6" stopColor="#d97706" />
              <stop offset="1" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="leafGreenGradBR" x1="44" y1="26" x2="36" y2="16" gradientUnits="userSpaceOnUse">
              <stop stopColor="#064e3b" />
              <stop offset="1" stopColor="#10b981" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
}

// Refined Champagne-Gold & Emerald Botanical Crest (Login Page Only)
function LoginHeaderCrest() {
  return (
    <div className="auth-login-header-crest" aria-hidden="true">
      <svg width="130" height="14" viewBox="0 0 130 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="crestGoldLeft" x1="0" y1="7" x2="52" y2="7" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0" />
            <stop offset="100%" stopColor="#c59b27" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="crestGoldRight" x1="78" y1="7" x2="130" y2="7" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c59b27" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Left fine line with laurel leaves */}
        <line x1="6" y1="7" x2="48" y2="7" stroke="url(#crestGoldLeft)" strokeWidth="1" strokeLinecap="round" />
        <path d="M 42 7 C 44 4, 47 5, 45 7" stroke="#c59b27" strokeWidth="0.8" fill="none" opacity="0.85" />
        <path d="M 42 7 C 44 10, 47 9, 45 7" stroke="#c59b27" strokeWidth="0.8" fill="none" opacity="0.85" />

        {/* Right fine line with laurel leaves */}
        <line x1="82" y1="7" x2="124" y2="7" stroke="url(#crestGoldRight)" strokeWidth="1" strokeLinecap="round" />
        <path d="M 88 7 C 86 4, 83 5, 85 7" stroke="#c59b27" strokeWidth="0.8" fill="none" opacity="0.85" />
        <path d="M 88 7 C 86 10, 83 9, 85 7" stroke="#c59b27" strokeWidth="0.8" fill="none" opacity="0.85" />

        {/* Center Golden Wheat Sprout & Diamond Motif */}
        <path d="M 65 1.5 C 62 4.5, 62 8, 65 12.5 C 68 8, 68 4.5, 65 1.5 Z" fill="#c59b27" opacity="0.9" />
        <path d="M 65 3.5 C 61 5.5, 58 7, 56 6.5 C 59 7.5, 62 7.5, 65 7" fill="#d4af37" opacity="0.85" />
        <path d="M 65 3.5 C 69 5.5, 72 7, 74 6.5 C 71 7.5, 68 7.5, 65 7" fill="#d4af37" opacity="0.85" />
        <circle cx="65" cy="7" r="1.3" fill="#023824" />
      </svg>
    </div>
  );
}

function IconEyeOff() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.88 9.88a3.2 3.2 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 4.5c4.6 0 8.4 3 10 7.5a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12c1.6 4.5 5.4 7.5 10 7.5a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

// Validation helpers
function validateName(raw) {
  if (!raw || !raw.trim()) {
    return "Please enter your name.";
  }
  const trimmed = raw.trim();
  if (/^[\d\s]+$/.test(trimmed)) {
    return "Please enter your name using letters, not numbers.";
  }
  if (/\d/.test(trimmed)) {
    return "Name must contain letters only. Please remove numbers.";
  }
  if (/[^A-Za-z\s]/.test(trimmed)) {
    return "Name cannot contain special characters. Please use letters only.";
  }
  if (trimmed.length < 2) {
    return "Full name must be at least 2 characters.";
  }
  if (trimmed.length > 80) {
    return "Full name cannot exceed 80 characters.";
  }
  return null;
}

function validateEmail(raw) {
  if (!raw || !raw.trim()) {
    return "Please enter your email address.";
  }
  const trimmed = raw.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  const parts = trimmed.split("@");
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return "Please enter a valid email address.";
  }
  const domain = parts[1];
  if (
    domain.startsWith(".") ||
    domain.endsWith(".") ||
    domain.includes("..") ||
    domain.split(".").some((label) => !label) ||
    domain.split(".").pop().length < 2
  ) {
    return "Please enter a valid email address.";
  }
  return null;
}

// Sign In password check: only requires non-empty input so previously registered shorter passwords reach backend verification
function validateLoginPassword(raw) {
  if (!raw) {
    return "Please enter your password.";
  }
  return null;
}

// Create Account password check: enforces length and uppercase, lowercase, number, and special character
function validateSignupPassword(raw) {
  if (!raw) {
    return "Please enter your password.";
  }
  if (raw.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (raw.length > 128) {
    return "Password cannot exceed 128 characters.";
  }
  if (!/[A-Z]/.test(raw)) {
    return "Password must include at least one uppercase letter.";
  }
  if (!/[a-z]/.test(raw)) {
    return "Password must include at least one lowercase letter.";
  }
  if (!/[0-9]/.test(raw)) {
    return "Password must include at least one number.";
  }
  if (!/[^A-Za-z0-9\s]/.test(raw)) {
    return "Password must include at least one special character.";
  }
  return null;
}

function validateConfirmPassword(confirmRaw, passwordRaw) {
  if (!confirmRaw) {
    return "Please confirm your password.";
  }
  if (confirmRaw !== passwordRaw) {
    return "Passwords do not match.";
  }
  return null;
}

function getPasswordStrength(password) {
  if (!password) return { level: 0, label: "", color: "#9ca3af", width: "0%" };
  if (password.length < 8) {
    return { level: 1, label: "Weak", color: "#dc2626", width: "25%" };
  }
  let score = 1;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return { level: 1, label: "Weak", color: "#dc2626", width: "35%" };
  if (score <= 3) return { level: 2, label: "Moderate", color: "#d97706", width: "68%" };
  return { level: 3, label: "Strong", color: "#059669", width: "100%" };
}

export default function AuthPage({ initialMode = "login", onAuthSuccess }) {
  const [mode, setMode] = useState(() => {
    if (typeof window !== "undefined") {
      if (window.location.hash === "#signup") return "signup";
      if (window.location.hash === "#login") return "login";
    }
    return initialMode;
  });

  // Google OAuth configuration detection
  const googleClientId = typeof import.meta !== "undefined" && import.meta.env?.VITE_GOOGLE_CLIENT_ID
    ? import.meta.env.VITE_GOOGLE_CLIENT_ID.trim()
    : "";
  const isGoogleConfigured = Boolean(googleClientId);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginErrors, setLoginErrors] = useState({});
  const [hasAttemptedLoginSubmit, setHasAttemptedLoginSubmit] = useState(false);

  // Signup form state
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);
  const [signupErrors, setSignupErrors] = useState({});

  // UI status
  const [uiNotice, setUiNotice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onAuthSuccessRef = useRef(onAuthSuccess);
  const isSubmittingRef = useRef(isSubmitting);
  const googleButtonHostRef = useRef(null);
  const [isOfficialGoogleBtnReady, setIsOfficialGoogleBtnReady] = useState(false);

  useEffect(() => {
    onAuthSuccessRef.current = onAuthSuccess;
  }, [onAuthSuccess]);

  useEffect(() => {
    isSubmittingRef.current = isSubmitting;
  }, [isSubmitting]);

  // Initialize official Google Identity Services & render Google's official account-selection button
  useEffect(() => {
    if (!isGoogleConfigured) return;

    const handleGoogleCredentialResponse = async (response) => {
      if (!response?.credential || isSubmittingRef.current) return;

      setUiNotice(null);
      setIsSubmitting(true);

      try {
        const authResult = await loginWithGoogle(response.credential);
        const userData = authResult.user;

        if (onAuthSuccessRef.current) {
          onAuthSuccessRef.current(userData);
        } else {
          setUiNotice({
            type: "success",
            text: `Signed in as ${userData.name} with Google!`
          });
        }
      } catch (err) {
        setUiNotice({
          type: "warn",
          text: err?.message || "Google Sign-In verification failed. Please try again."
        });
      } finally {
        setIsSubmitting(false);
      }
    };

    const renderOfficialGoogleButton = () => {
      if (mode !== "login") return;
      const host = googleButtonHostRef.current;
      const googleId = window.google?.accounts?.id;
      if (!host || !googleId || typeof googleId.renderButton !== "function") {
        setIsOfficialGoogleBtnReady(false);
        return;
      }

      const containerWidth = host.closest("form")?.clientWidth || host.parentElement?.clientWidth || 300;
      const buttonWidth = Math.min(400, Math.max(200, Math.round(containerWidth)));

      host.innerHTML = "";
      googleId.renderButton(host, {
        type: "standard",
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "rectangular",
        logo_alignment: "center",
        width: buttonWidth,
      });

      setIsOfficialGoogleBtnReady(host.childElementCount > 0);
    };

    const initializeGoogleClient = () => {
      const googleId = window.google?.accounts?.id;
      if (!googleId) return;

      window.__agriswapGoogleCredentialHandler = handleGoogleCredentialResponse;

      if (window.__agriswapGsiInitializedClientId !== googleClientId) {
        googleId.initialize({
          client_id: googleClientId,
          callback: (resp) => window.__agriswapGoogleCredentialHandler?.(resp),
          ux_mode: "popup",
          auto_select: false,
          use_fedcm_for_button: false,
          itp_support: true,
          cancel_on_tap_outside: true,
        });
        window.__agriswapGsiInitializedClientId = googleClientId;
      }

      // Ensure explicit account selection ("Choose an account" / "Use another account") instead of silent auto-login
      if (typeof googleId.disableAutoSelect === "function") {
        try {
          googleId.disableAutoSelect();
        } catch {
          // ignore if GIS library hasn't stored a session hint yet
        }
      }

      renderOfficialGoogleButton();
    };

    const scriptId = "google-gsi-client";
    const existingScript = document.getElementById(scriptId);

    if (window.google?.accounts?.id) {
      initializeGoogleClient();
    } else if (!existingScript) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = initializeGoogleClient;
      document.head.appendChild(script);
    } else {
      existingScript.addEventListener("load", initializeGoogleClient, { once: true });
    }

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined" && googleButtonHostRef.current?.parentElement) {
      let lastWidth = Math.round(googleButtonHostRef.current.parentElement.clientWidth || 0);
      resizeObserver = new ResizeObserver((entries) => {
        const nextWidth = Math.round(entries[0]?.contentRect?.width || 0);
        if (nextWidth > 0 && Math.abs(nextWidth - lastWidth) >= 8) {
          lastWidth = nextWidth;
          renderOfficialGoogleButton();
        }
      });
      resizeObserver.observe(googleButtonHostRef.current.parentElement);
    }

    return () => {
      resizeObserver?.disconnect();
    };
  }, [isGoogleConfigured, googleClientId, mode]);

  const handleGoogleAuth = () => {
    if (isSubmitting) return;

    if (!isGoogleConfigured) {
      setUiNotice({
        type: "info",
        text: "Google OAuth is not configured. Set VITE_GOOGLE_CLIENT_ID in your environment to enable Google Sign-In."
      });
      return;
    }

    if (window.google?.accounts?.id) {
      setUiNotice(null);
      window.google.accounts.id.prompt((notification) => {
        if (notification?.isNotDisplayed?.() || notification?.isSkippedMoment?.()) {
          setUiNotice({
            type: "info",
            text: "Google Sign-In prompt could not be displayed. Please enable popups/third-party sign-in in your browser and try again."
          });
        }
      });
    } else {
      setUiNotice({
        type: "info",
        text: "Google Sign-In is initializing. Please try again in a moment."
      });
    }
  };

  const handleModeSwitch = (newMode) => {
    setMode(newMode);
    setUiNotice(null);
    setLoginErrors({});
    setSignupErrors({});
    setHasAttemptedLoginSubmit(false);
    setShowLoginPassword(false);
    setShowSignupPassword(false);
    setShowSignupConfirmPassword(false);
    if (typeof window !== "undefined") {
      try {
        window.history.replaceState(null, "", newMode === "signup" ? "#signup" : "#login");
      } catch (err) {
        // Fallback if replaceState is not supported
        window.location.hash = newMode === "signup" ? "#signup" : "#login";
      }
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || isSubmittingRef.current) return;

    setUiNotice(null);
    setHasAttemptedLoginSubmit(true);

    const emailErr = validateEmail(loginEmail);
    const passwordErr = validateLoginPassword(loginPassword);

    if (emailErr || passwordErr) {
      setLoginErrors({
        email: emailErr || undefined,
        password: passwordErr || undefined
      });
      return;
    }

    setLoginErrors({});
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const authResult = await loginUser({
        email: loginEmail.trim(),
        password: loginPassword
      });

      setLoginPassword("");
      const userData = authResult.user;

      if (onAuthSuccess) {
        onAuthSuccess(userData);
      } else {
        setUiNotice({
          type: "success",
          text: `Welcome back, ${userData.name}!`
        });
      }
    } catch (err) {
      if (err instanceof AuthApiError && err.fieldErrors) {
        setLoginErrors({
          email: err.fieldErrors.email || undefined,
          password: err.fieldErrors.password || undefined
        });
      } else {
        setLoginErrors({});
      }
      setUiNotice({
        type: "warn",
        text: err?.message || "Unable to connect to the server. Please try again later."
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || isSubmittingRef.current) return;

    setUiNotice(null);

    const nameErr = validateName(signupName);
    const emailErr = validateEmail(signupEmail);
    const passwordErr = validateSignupPassword(signupPassword);
    const confirmErr = validateConfirmPassword(signupConfirmPassword, signupPassword);

    if (nameErr || emailErr || passwordErr || confirmErr) {
      setSignupErrors({
        name: nameErr || undefined,
        email: emailErr || undefined,
        password: passwordErr || undefined,
        confirmPassword: confirmErr || undefined
      });
      return;
    }

    setSignupErrors({});
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const registeredEmail = signupEmail.trim().toLowerCase();
      await signupUser({
        name: signupName.trim(),
        email: registeredEmail,
        password: signupPassword,
        confirmPassword: signupConfirmPassword
      });

      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");
      setSignupConfirmPassword("");
      setSignupErrors({});

      // Navigate cleanly to the Sign In flow with prefilled registered email and success banner
      setLoginEmail(registeredEmail);
      setLoginPassword("");
      handleModeSwitch("login");
      setUiNotice({
        type: "success",
        text: "Account created successfully! Please sign in with your email and password."
      });
    } catch (err) {
      if (err instanceof AuthApiError && err.status === 409) {
        setSignupErrors({
          email: err.fieldErrors?.email || "This email is already registered. Please sign in instead."
        });
      } else if (err instanceof AuthApiError && err.fieldErrors) {
        setSignupErrors({
          name: err.fieldErrors.name || undefined,
          email: err.fieldErrors.email || undefined,
          password: err.fieldErrors.password || undefined,
          confirmPassword: err.fieldErrors.confirmPassword || undefined
        });
      } else {
        setSignupErrors({});
      }
      setUiNotice({
        type: "warn",
        text: err?.message || "Unable to connect to the server. Please try again later."
      });
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setUiNotice({
      type: "info",
      text: "Password reset instructions will be sent to your email."
    });
  };

  return (
    <div className="auth-viewport">
      <AgromartPageBackground mode={mode} />
      <div
        className={`auth-card ${mode === "login" ? "auth-card-login" : "auth-card-signup"}`}
        style={{
          backgroundImage: mode === "login"
            ? "url('/auth_reference_capital_a_master.jpg')"
            : "url('/agri_swap_greek_mu_artwork.jpg')"
        }}
      >
        {/* Center Panel: Authentication Form Area */}
        <div className={`auth-panel-form ${mode === "login" ? "auth-panel-form-login" : "auth-panel-form-signup"}`}>
          {mode === "login" ? (
            /* Master Reference Capital A Agricultural Artwork Background (Login Page) */
            <div className="auth-form-capital-a-bg" aria-hidden="true">
              <div
                className="auth-form-capital-a-image"
                style={{ backgroundImage: "url('/auth_reference_capital_a_master.jpg')" }}
              />
              <FormCapitalABotanicalLighting />
              <div className="auth-form-capital-a-ambient" />
              <div className="auth-form-capital-a-readability-veil" />
            </div>
          ) : (
            /* Master Greek Mu Agricultural Garden Artwork Background (Create Account Page) */
            <div className="auth-form-mu-bg" aria-hidden="true">
              <div
                className="auth-form-mu-image"
                style={{ backgroundImage: "url('/agri_swap_greek_mu_artwork.jpg')" }}
              />
              <FormMuBotanicalLighting />
              <div className="auth-form-mu-ambient" />
              <div className="auth-form-mu-overlay" />
            </div>
          )}

          {/* Foreground Form Content */}
          <div className="auth-form-content-wrap">
            {/* Brand Header: Elegant, non-clickable text-based brand design */}
            <div className="auth-brand-header">
              <h1 className="auth-brand-name">
                <span className="brand-agri">Agri</span>
                <span className="brand-swap">Swap</span>
              </h1>
            </div>

            {/* Mode Title / Badge: Simple, non-clickable text indicator */}
            <div className="auth-mode-indicator" aria-label="Current Page">
              <div className="auth-mode-badge">
                <svg
                  className="auth-mode-icon"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22v-9" />
                  <path d="M12 13c0-4.5 3.5-7.5 8-7.5-1.5 5-4.5 7.5-8 7.5Z" />
                  <path d="M12 13c0-4.5-3.5-7.5-8-7.5 1.5 5 4.5 7.5 8 7.5Z" />
                </svg>
                <span className="auth-mode-text">{mode === "signup" ? "CREATE ACCOUNT" : "LOGIN"}</span>
              </div>
            </div>

            {/* Notification Banner */}
            {uiNotice && (
              <div className={`auth-notice notice-${uiNotice.type}`} role="alert">
                <span>{uiNotice.text}</span>
                <button
                  type="button"
                  className="auth-notice-close"
                  onClick={() => setUiNotice(null)}
                  aria-label="Dismiss message"
                >
                  ✕
                </button>
              </div>
            )}

            {/* ========================================================
            1. LOGIN FORM
           ======================================================== */}
            {mode === "login" && (
              <form className="auth-form auth-form-login" onSubmit={handleLoginSubmit} noValidate>
                <div className="auth-form-header">
                  <h2 className="auth-form-title">Welcome Back</h2>
                </div>

                {/* Email Field - Placed in upper triangular apex of Letter A above the center crossbar */}
                <div className="auth-field">
                  <label className="auth-label auth-label-email" htmlFor="login-email">
                    Email
                  </label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-prefix-icon" aria-hidden="true"><IconMail /></span>
                    <input
                      id="login-email"
                      type="email"
                      className={`auth-input ${hasAttemptedLoginSubmit && loginErrors.email ? "input-error" : ""}`}
                      placeholder="Enter your email address"
                      value={loginEmail}
                      onChange={(e) => {
                        setLoginEmail(e.target.value);
                        if (uiNotice) setUiNotice(null);
                        if (hasAttemptedLoginSubmit) {
                          setLoginErrors((prev) => ({ ...prev, email: validateEmail(e.target.value) || undefined }));
                        }
                      }}
                      autoComplete="email"
                    />
                  </div>
                  {hasAttemptedLoginSubmit && loginErrors.email && (
                    <span className="auth-error-msg" role="alert">{loginErrors.email}</span>
                  )}
                </div>

                {/* Living Botanical Letter 'A' Center Crossbar Horizon Window - Between Email and Password */}
                <div className="auth-crossbar-botanical-window" aria-hidden="true" />

                {/* Password Field - Placed below the center crossbar in the lower archway */}
                <div className="auth-field">
                  <label className="auth-label auth-label-password" htmlFor="login-password">
                    Password
                  </label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-prefix-icon" aria-hidden="true"><IconLock /></span>
                    <input
                      id="login-password"
                      type={showLoginPassword ? "text" : "password"}
                      className={`auth-input ${hasAttemptedLoginSubmit && loginErrors.password ? "input-error" : ""}`}
                      placeholder="Enter your password"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        if (uiNotice) setUiNotice(null);
                        if (hasAttemptedLoginSubmit) {
                          setLoginErrors((prev) => ({ ...prev, password: validateLoginPassword(e.target.value) || undefined }));
                        }
                      }}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="auth-toggle-btn"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      aria-label={showLoginPassword ? "Hide password" : "Show password"}
                      title={showLoginPassword ? "Hide password" : "Show password"}
                    >
                      {showLoginPassword ? <IconEyeOff /> : <IconEye />}
                    </button>
                  </div>
                  {hasAttemptedLoginSubmit && loginErrors.password && (
                    <span className="auth-error-msg" role="alert">{loginErrors.password}</span>
                  )}
                  {/* Forgot Password - Immediately below Password Input, Right-Aligned */}
                  <div className="auth-forgot-row">
                    <a
                      href="#forgot-password"
                      className="auth-link-forgot"
                      onClick={handleForgotPassword}
                    >
                      Forgot Password?
                    </a>
                  </div>
                </div>

                {/* Sign In Button - Close to Forgot Password with balanced spacing */}
                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={isSubmitting}
                >
                  <span className="auth-btn-icon"><IconSprout /></span>
                  <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
                </button>

                {/* Subtle "OR" Divider */}
                <div className="auth-divider" aria-hidden="true">
                  <span className="auth-divider-line"></span>
                  <span className="auth-divider-text">OR</span>
                  <span className="auth-divider-line"></span>
                </div>

                {/* Official Google Account-Selection Sign-In */}
                <div
                  className={`auth-google-shell ${!isGoogleConfigured ? "google-btn-disabled" : ""} ${isSubmitting ? "is-submitting" : ""}`}
                  title={
                    isGoogleConfigured
                      ? undefined
                      : "Google OAuth is not configured. Set VITE_GOOGLE_CLIENT_ID to enable."
                  }
                >
                  <div
                    ref={googleButtonHostRef}
                    id="google-signin-button-host"
                    className={`auth-google-official-host ${isOfficialGoogleBtnReady ? "is-mounted" : ""}`}
                    aria-hidden={!isOfficialGoogleBtnReady}
                  />
                  {!isOfficialGoogleBtnReady && (
                    <button
                      type="button"
                      className={`auth-google-btn ${!isGoogleConfigured ? "google-btn-disabled" : ""}`}
                      onClick={handleGoogleAuth}
                      disabled={!isGoogleConfigured || isSubmitting}
                      aria-disabled={!isGoogleConfigured || isSubmitting}
                    >
                      <IconGoogle />
                      <span>Continue with Google</span>
                    </button>
                  )}
                </div>

                {/* Bottom Navigation: Switch to Create Account */}
                <div className="auth-footer-nav">
                  <span className="auth-footer-text">Don't have an account?</span>
                  <a
                    href="#signup"
                    className="auth-footer-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleModeSwitch("signup");
                    }}
                  >
                    Create Account
                  </a>
                </div>
              </form>
            )}

            {/* ========================================================
            2. CREATE ACCOUNT FORM
           ======================================================== */}
            {mode === "signup" && (
              <form className="auth-form auth-form-signup" onSubmit={handleSignupSubmit} noValidate>
                {/* Greek MU Garden Stone Water Fountain Scenic Vista Window */}
                <div className="auth-fountain-botanical-window" aria-hidden="true" />

                {/* Full Name Field */}
                <div className="auth-field">
                  <label className="auth-label auth-label-name" htmlFor="signup-name">
                    Full Name
                  </label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-prefix-icon" aria-hidden="true"><IconUser /></span>
                    <input
                      id="signup-name"
                      type="text"
                      className={`auth-input ${signupErrors.name ? "input-error" : ""}`}
                      placeholder="Enter your full name"
                      value={signupName}
                      onChange={(e) => {
                        setSignupName(e.target.value);
                        if (uiNotice) setUiNotice(null);
                        if (signupErrors.name) {
                          setSignupErrors((prev) => ({ ...prev, name: validateName(e.target.value) || undefined }));
                        }
                      }}
                      autoComplete="name"
                    />
                  </div>
                  {signupErrors.name && (
                    <span className="auth-error-msg" role="alert">{signupErrors.name}</span>
                  )}
                </div>

                {/* Email Field */}
                <div className="auth-field">
                  <label className="auth-label auth-label-email" htmlFor="signup-email">
                    Email
                  </label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-prefix-icon" aria-hidden="true"><IconMail /></span>
                    <input
                      id="signup-email"
                      type="email"
                      className={`auth-input ${signupErrors.email ? "input-error" : ""}`}
                      placeholder="Enter your email address"
                      value={signupEmail}
                      onChange={(e) => {
                        setSignupEmail(e.target.value);
                        if (uiNotice) setUiNotice(null);
                        if (signupErrors.email) {
                          setSignupErrors((prev) => ({ ...prev, email: validateEmail(e.target.value) || undefined }));
                        }
                      }}
                      autoComplete="email"
                    />
                  </div>
                  {signupErrors.email && (
                    <span className="auth-error-msg" role="alert">{signupErrors.email}</span>
                  )}
                </div>

                {/* Password Field (Clean Vertical Alignment) */}
                <div className="auth-field">
                  <label className="auth-label auth-label-password" htmlFor="signup-password">
                    Password
                  </label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-prefix-icon" aria-hidden="true"><IconLock /></span>
                    <input
                      id="signup-password"
                      type={showSignupPassword ? "text" : "password"}
                      className={`auth-input ${signupErrors.password ? "input-error" : ""}`}
                      placeholder="Enter password"
                      value={signupPassword}
                      onChange={(e) => {
                        setSignupPassword(e.target.value);
                        if (uiNotice) setUiNotice(null);
                        if (signupErrors.password) {
                          setSignupErrors((prev) => ({ ...prev, password: validateSignupPassword(e.target.value) || undefined }));
                        }
                        if (signupErrors.confirmPassword) {
                          setSignupErrors((prev) => ({ ...prev, confirmPassword: validateConfirmPassword(signupConfirmPassword, e.target.value) || undefined }));
                        }
                      }}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="auth-toggle-btn"
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                      aria-label={showSignupPassword ? "Hide password" : "Show password"}
                      title={showSignupPassword ? "Hide password" : "Show password"}
                    >
                      {showSignupPassword ? <IconEyeOff /> : <IconEye />}
                    </button>
                  </div>
                  {signupErrors.password && (
                    <span className="auth-error-msg" role="alert">{signupErrors.password}</span>
                  )}
                </div>

                {/* Confirm Password Field (Clean Vertical Alignment) */}
                <div className="auth-field">
                  <label className="auth-label auth-label-confirm" htmlFor="signup-confirm-password">
                    Confirm Password
                  </label>
                  <div className="auth-input-wrapper">
                    <span className="auth-input-prefix-icon" aria-hidden="true"><IconLock /></span>
                    <input
                      id="signup-confirm-password"
                      type={showSignupConfirmPassword ? "text" : "password"}
                      className={`auth-input ${signupErrors.confirmPassword ? "input-error" : ""}`}
                      placeholder="Confirm password"
                      value={signupConfirmPassword}
                      onChange={(e) => {
                        setSignupConfirmPassword(e.target.value);
                        if (uiNotice) setUiNotice(null);
                        if (signupErrors.confirmPassword) {
                          setSignupErrors((prev) => ({ ...prev, confirmPassword: validateConfirmPassword(e.target.value, signupPassword) || undefined }));
                        }
                      }}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="auth-toggle-btn"
                      onClick={() => setShowSignupConfirmPassword(!showSignupConfirmPassword)}
                      aria-label={showSignupConfirmPassword ? "Hide password" : "Show password"}
                      title={showSignupConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showSignupConfirmPassword ? <IconEyeOff /> : <IconEye />}
                    </button>
                  </div>
                  {signupErrors.confirmPassword && (
                    <span className="auth-error-msg" role="alert">{signupErrors.confirmPassword}</span>
                  )}
                </div>

                {/* Discreet Password Strength Indicator */}
                {signupPassword.length > 0 && (
                  <div className="auth-password-strength" aria-label={`Password strength: ${getPasswordStrength(signupPassword).label}`}>
                    <div className="auth-strength-track">
                      <div
                        className="auth-strength-fill"
                        style={{
                          width: getPasswordStrength(signupPassword).width,
                          backgroundColor: getPasswordStrength(signupPassword).color,
                        }}
                      />
                    </div>
                    <span
                      className="auth-strength-label"
                      style={{ color: getPasswordStrength(signupPassword).color }}
                    >
                      {getPasswordStrength(signupPassword).label}
                    </span>
                  </div>
                )}

                {/* Create Account Button */}
                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={isSubmitting}
                >
                  <span className="auth-btn-icon"><IconSprout /></span>
                  <span>{isSubmitting ? "Creating account..." : "Create Account"}</span>
                </button>

                {/* Bottom Navigation: Switch back to Sign In */}
                <div className="auth-footer-nav auth-footer-nav-signup">
                  <span className="auth-footer-text">Already have an account?</span>
                  <a
                    href="#login"
                    className="auth-footer-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleModeSwitch("login");
                    }}
                  >
                    Sign In
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
