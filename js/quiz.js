/* IT 3203 Milestone 2 - styles.css: the single stylesheet shared by all seven pages.

   Sections:
   0. Box sizing (NEW)
   1. Base styles
   2. Page layout (header, main, footer)
   3. Navigation
   4. Headings and text
   5. Cards, table of contents, and grid
   6. Tables
   7. Images
   8. Quiz page (timer, questions, form controls, buttons, results)
   8b. Tables wrapper, menu button, About, References (NEW)
   9. Responsive adjustments (CHANGED)

   Search for "NEW" or "CHANGED" to find every edit made for Milestone 2.
*/


/* ========== 0. BOX SIZING ========== */

/* Makes padding and borders count inside an element's width so nothing overflows */
*, *::before, *::after {
  box-sizing: border-box;
}


/* ========== 1. BASE STYLES ========== */

/* Sets the font, text color, and page background for the whole site. Margin 0 removes the browser's default gap. */
body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #222;
  background-color: #f4f6f8;
  margin: 0;
}


/* ========== 2. PAGE LAYOUT ========== */

/* Header: dark blue banner with white centered text. Padding gives the title breathing room. */
header {
  background-color: #1f3a5f;
  color: white;
  padding: 1.5rem;
  text-align: center;
}

/* Main content: max-width keeps lines readable, and auto side margins center the content on the page. */
main {
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 1rem;
}

/* Footer: matches the header color so the page feels bookended. Holds the class project note. */
footer {
  background-color: #1f3a5f;
  color: white;
  padding: 1rem;
  text-align: center;
}


/* ========== 3. NAVIGATION ========== */

/* Menu layout: flexbox puts the links in one centered row. flex-wrap lets the links drop to a new line on small screens instead of overflowing. Gap spaces them out, and list-style none removes the bullets. */
nav ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 1rem;
  list-style: none;
  margin: 0;
  padding: 0.75rem;
  background-color: #2c5282;
}

/* Menu links: white text with the underline removed. Padding makes each link a bigger, easier click target. */
nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
}

/* Hover and keyboard focus share one style so mouse and keyboard users get the same feedback. */
nav a:hover,
nav a:focus {
  background-color: #63b3ed;
  color: #111;
}

/* Current page: bold and underlined so visitors know which page they are on. */
nav a.active {
  font-weight: bold;
  text-decoration: underline;
}


/* ========== 4. HEADINGS AND TEXT ========== */

/* Section headings: colored text with a bottom border to separate sections visually. */
h2 {
  color: #1f3a5f;
  border-bottom: 2px solid #1f3a5f;
  padding-bottom: 0.3rem;
}


/* ========== 5. CARDS, TABLE OF CONTENTS, AND GRID ========== */

/* Card (class selector): white box with a border and rounded corners that groups one concept or idea. */
.card {
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 1rem;
}

/* Table of contents (ID selector): shaded box with a left border so it stands out on the home page. */
#toc {
  background-color: #e2e8f0;
  padding: 1rem;
  border-left: 5px solid #1f3a5f;
}

/* Grid layout: auto-fit and minmax let the cards reflow into fewer columns on small screens without extra code. */
.concept-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}


/* ========== 6. TABLES ========== */

/* Tables: border-collapse removes double borders, and width 100% makes the table fill the content area. */
table {
  border-collapse: collapse;
  width: 100%;
}

/* Table cells: borders and padding keep the data readable, with left-aligned text. */
th, td {
  border: 1px solid #999;
  padding: 0.5rem;
  text-align: left;
}

/* Table headers: dark background with white text so the header row stands out. */
th {
  background-color: #1f3a5f;
  color: white;
}


/* ========== 7. IMAGES ========== */

/* max-width 100% stops images from overflowing the page, and height auto keeps the proportions. */
img {
  max-width: 100%;
  height: auto;
}


/* ========== 8. QUIZ PAGE ========== */

/* --- Timer --- */

/* Stays visible at the top of the screen while scrolling through the questions. */
#timer {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #1f3a5f;
  color: white;
  font-weight: bold;
  text-align: center;
  padding: 0.6rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

/* Warning color: script.js adds this class when 60 seconds or less remain. (CHANGED: file renamed from quiz.js) */
#timer.low-time {
  background-color: #c53030;
}

/* --- Question cards --- */

/* Each question is a white card with spacing so questions are easy to tell apart. */
.question {
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-bottom: 1rem;
  padding: 1rem;
}

/* Legend: styled as a small pill label sitting on the top border of each card. */
.question legend {
  background-color: #1f3a5f;
  color: white;
  font-weight: bold;
  padding: 0.2rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
}

/* --- Form controls --- */

/* Radio/checkbox options: each sits on its own line. The fill-in-the-blank labels have a "for" attribute, so :not([for]) skips them and they keep flowing with their text box. */
.question label:not([for]) {
  display: block;
  margin: 0.4rem 0;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  cursor: pointer;
}

/* (CHANGED: the old plain hover rule was removed here. The hover highlight now lives in section 8b inside a hover media query.) */

/* Fill-in-the-blank text boxes: bordered, rounded, and sized to fit short answers. */
.question input[type="text"] {
  width: 12rem;
  max-width: 100%;
  padding: 0.4rem 0.6rem;
  border: 2px solid #a0aec0;
  border-radius: 6px;
  font-size: 1rem;
}

/* Focus: a clear outline so keyboard and mouse users can see which control is active. */
.question input[type="text"]:focus {
  outline: none;
  border-color: #2c5282;
  box-shadow: 0 0 0 3px rgba(99, 179, 237, 0.5);
}

/* Radio buttons and checkboxes: larger and tinted to match the site colors. */
.question input[type="radio"],
.question input[type="checkbox"] {
  accent-color: #2c5282;
  width: 1.1rem;
  height: 1.1rem;
  margin-right: 0.5rem;
  vertical-align: middle;
}

/* Locked state after submitting: the "not-allowed" cursor shows the answers can't change. */
.question input:disabled {
  cursor: not-allowed;
}

/* --- Buttons --- */

/* Button row: flexbox with wrapping so the buttons stack on small screens. */
.quiz-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 1.5rem 0;
}

/* Shared look for all three quiz buttons. */
#submit-btn,
#reset-btn,
#retake-btn {
  font-size: 1rem;
  font-weight: bold;
  padding: 0.7rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
}

/* Primary actions (Submit, Retake): solid blue. */
#submit-btn,
#retake-btn {
  background-color: #2c5282;
  color: white;
  border: 2px solid #2c5282;
}

#submit-btn:hover,
#retake-btn:hover {
  background-color: #1f3a5f;
}

/* Secondary action (Reset): outlined so it looks less prominent than Submit. */
#reset-btn {
  background-color: white;
  color: #2c5282;
  border: 2px solid #2c5282;
}

#reset-btn:hover {
  background-color: #e2e8f0;
}

/* Disabled buttons (Submit after grading): grayed out. */
button:disabled {
  background-color: #cbd5e0;
  border-color: #cbd5e0;
  color: #718096;
  cursor: not-allowed;
}

/* --- Results --- */

/* Spacing above so the results separate from the form. */
#results {
  margin-top: 2rem;
}

/* Green for correct/pass, red for incorrect/fail. Color is paired with text so the meaning doesn't depend on color alone. */
.correct { color: #276749; }
.incorrect { color: #c53030; }

/* PASS/FAIL banner text. */
#result-status {
  font-size: 1.4rem;
  font-weight: bold;
}

/* One card per question in the breakdown, with a thick left border colored by result. */
.result-item {
  background-color: white;
  border: 1px solid #ccc;
  border-left-width: 6px;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  padding: 0.75rem 1rem;
}

.result-item.correct { border-left-color: #38a169; }
.result-item.incorrect { border-left-color: #e53e3e; }


/* ========== 8b. TABLES WRAPPER, MENU BUTTON, ABOUT, REFERENCES ========== */

/* Wide tables scroll sideways inside their own box instead of breaking the page */
.table-wrap {
  overflow-x: auto;
}
.table-wrap table {
  min-width: 32rem;   /* keeps columns readable while the box scrolls */
}

/* Menu button: hidden on large screens, shown on phones (see section 9) */
.nav-toggle {
  display: none;
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: bold;
  background-color: #2c5282;
  color: white;
  border: none;
  cursor: pointer;
}

/* References: long URLs break onto the next line instead of overflowing */
.works-cited a,
.resource-list a {
  overflow-wrap: anywhere;
}

/* References: first line flush left, wrapped lines indented (bibliography style) */
.works-cited li {
  padding-left: 2rem;
  text-indent: -2rem;
  margin-bottom: 0.75rem;
}

/* About page: photo and text sit side by side, and stack when there isn't room */
.about-layout {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  align-items: center;
}
.profile-photo {
  max-width: 200px;
  border-radius: 50%;
}

/* Only highlight options on hover for devices that really hover (not touch screens).
   Replaces the old plain hover rule that used to sit in the quiz section. */
@media (hover: hover) {
  .question label:not([for]):hover {
    background-color: #e2e8f0;
  }
}


/* ========== 9. RESPONSIVE ADJUSTMENTS ========== */

/* Tablets and phones (600px and narrower): menu collapses behind the button */
@media (max-width: 600px) {
  .nav-toggle {
    display: block;
  }
  nav ul {
    display: none;            /* hidden until the button is pressed */
    flex-direction: column;
  }
  nav ul.open {
    display: flex;            /* script.js adds "open" when the button is clicked */
  }
  nav a {
    display: block;
    padding: 0.75rem;         /* about 44px tall, a comfortable tap size */
  }
}

/* Phones (480px and narrower): bigger touch targets and full-width buttons */
@media (max-width: 480px) {
  main {
    padding: 0 0.5rem;
  }
  .question label:not([for]) {
    padding: 0.75rem;         /* easier to tap */
  }
  .question input[type="text"] {
    width: 100%;              /* fill-in boxes use the full row */
  }
  .quiz-buttons {
    flex-direction: column;   /* stack the buttons */
  }
  #submit-btn,
  #reset-btn,
  #retake-btn {
    width: 100%;
    padding: 0.9rem;
  }
}
