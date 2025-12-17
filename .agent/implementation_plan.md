# Implementation Plan - Refine Layouts

## Problem
1. **Landing Page**: User dislikes the split layout (grey background, text offset). Wants text "IN THE CENTER" and Lottie "strictly left" / "bigger".
2. **Signup Page**: User wants Lottie on the left.

## Proposed Changes

### Frontend
#### [Landing.js]
- [ ] Revert strict 2-column flex layout.
- [ ] Use a single centered container for content (`justifyContent: 'center'`, `alignItems: 'center'`).
- [ ] Position Lottie absolute at `bottom: 0`, `left: 0`.
- [ ] Remove grey background.
- [ ] Increase Lottie size (`width: 600px`).
- [ ] Ensure Text is "free" (centered, readable). Note: If screen is small, Lottie might overlap. I'll ensure z-indexes are correct (Text on top or Lottie behind).

#### [Signup.js]
- [ ] Implement Split Screen layout (Left: Lottie, Right: Form).
- [ ] **Left Column**: White background (no grey). Lottie centered.
- [ ] **Right Column**: Form centered.
- [ ] Import `DotLottieReact` and use `Login.lottie`.

## Verification Plan
1. **Landing**: Verify Lottie is bottom-left (absolute) and Text is center screen.
2. **Signup**: Verify Split screen is clean and functional.
