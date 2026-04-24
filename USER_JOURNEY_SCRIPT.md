# User Journey Validation Script - Web Monetization Engine

## 🎯 Objective
Validate the "Premium Authority" experience and the conversion efficiency of the live production site.

## 🛠️ Execution Sequence

### Phase 1: First Impression & Visual Audit
1. **Open URL**: Navigate to `https://web-monetizable.pages.dev/`.
2. **Hero Analysis**: 
   - Capture a screenshot of the Hero section.
   - Verify if the headline "Master Your Industry With Authority-Driven Content" is prominent and readable.
   - Check if the colors (Navy/Amber) are correctly applied.
3. **Responsiveness Check**: Resize the browser to mobile view (375px) and verify if the layout remains clean and the CTA is visible.

### Phase 2: Lead Magnet Interaction (CPM Calculator)
1. **Navigation**: Scroll down to the "Revenue Estimator" / CPM Calculator section.
2. **Functional Test**:
   - Input `50000` in "Monthly Pageviews".
   - Input `25` in "Estimated CPM ($)".
   - Verify that the result displays `$1,250.00`.
3. **Conversion Trigger**: Capture a screenshot of the calculator with the result and the "Unlock Full Niche Analysis" button.

### Phase 3: Conversion Psychology (Exit-Intent)
1. **User Behavior Simulation**:
   - Scroll randomly through the page for 5 seconds to simulate reading.
   - Rapidly move the cursor to the top of the browser window (Y-coordinate < 0).
2. **Popup Validation**:
   - Verify if the "Don't Leave Empty-Handed!" popup appears.
   - Check if the A/B test headline is active.
   - Capture a screenshot of the popup.

### Phase 4: Content & Authority Audit
1. **Readability Check**: Analyze the "Value Proposition Grid". Are the benefits clear?
2. **Trust Signals**: Check for the "Trust Bar" (Trusted by 500+ industry leaders).
3. **Final Review**: Verify that there are no broken links or layout shifts (CLS) during the interaction.

## 📋 Expected Output
The agent must provide a final report containing:
- **Loom-style analysis** of the journey.
- **4 Screenshots**: Hero, Calculator, Exit-Popup, Mobile View.
- **Verdict**: "Pass" or "Fail" for each phase with a list of required fixes.
