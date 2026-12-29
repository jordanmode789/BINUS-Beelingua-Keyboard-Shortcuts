# BINUS Beelingua Keyboard Shortcuts

A lightweight userscript that adds keyboard shortcuts and an optional feedback-preservation control to the BINUS Beelingua student interface.

Built for [Violentmonkey](https://violentmonkey.github.io/), a browser userscript manager.

## Features

- Use the number keys 1 to 5 to select the same answer in every visible, eligible multiple-choice question
- Automatically press **Check** once after making the selections
- Use **Enter** to submit, check, or confirm **Yes** in the submission dialog
- Use **Space** to move to the next question
- Toggle the correct-feedback preservation feature with the floating button

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| 1 | Select A in every visible, eligible multiple-choice question |
| 2 | Select B in every visible, eligible multiple-choice question |
| 3 | Select C in every visible, eligible multiple-choice question |
| 4 | Select D in every visible, eligible multiple-choice question |
| 5 | Select E in every visible, eligible multiple-choice question |
| Enter | Submit, check, or confirm **Yes** |
| Space | Go to the next question |

The number shortcuts support the question layouts recognised by the script:

- Inline A-E answer buttons, selected from left to right
- Five draggable word or phrase buttons
- Standard multiple-choice buttons with two to five options (A-E)

The script scopes answer selection to each `.bl-m-xl-v` question container, skips disabled or hidden answer buttons, then waits 100 milliseconds after the batch before attempting to click **Check** once. Questions without a recognised two-to-five-option layout are skipped.

## Installation

### 1. Install Violentmonkey

1. Open the [Violentmonkey installation page](https://violentmonkey.github.io/get-it/)
2. Choose the version for your browser
3. Install the extension and allow it to run on the BINUS LMS website

### 2. Install the userscript

**Option A: Install directly**

1. Open the [raw userscript file](https://raw.githubusercontent.com/jordanmode789/BINUS-Beelingua-Keyboard-Shortcuts/main/binus-beelingua-shortcuts.user.js)
2. Violentmonkey should recognise the userscript and show its installation screen
3. Review the script and select **Confirm installation**

**Option B: Add it manually**

1. Click the Violentmonkey extension icon in your browser
2. Open the dashboard
3. Select **＋** or **New**, then choose a new script
4. Remove the starter template
5. Open [binus-beelingua-shortcuts.user.js](./binus-beelingua-shortcuts.user.js) in this repository
6. Copy the entire file and paste it into the Violentmonkey editor
7. Save the script with **Ctrl + S**

### 3. Open BINUS Beelingua

1. Visit [BINUS Beelingua](https://lms.binus.ac.id/beelingua/student/)
2. Open a student activity
3. Use the keyboard shortcuts listed above

If the shortcuts do not work, check that the script is enabled in Violentmonkey and that the current page URL matches the script's website scope.

## Correct-feedback toggle

A small floating button appears in the bottom-right corner:

- **✓ : ON**: attempts to preserve the most recently detected correct feedback
- **✕ : OFF**: disables feedback preservation

The feature is enabled by default. Click the button to switch it on or off.

### Important limitation

Feedback preservation changes the displayed page content only. It does not change Beelingua's answer validation, save a correct answer, or alter the LMS result. It may display stale feedback after a later answer is marked incorrect. Treat the LMS's actual question state and recorded result as authoritative.

## Compatibility

- BINUS Beelingua student pages matching https://lms.binus.ac.id/beelingua/student/*
- A modern browser with Violentmonkey installed

The script relies on Beelingua's current page structure and button labels. If BINUS changes its interface, some selectors may need updating.

## Privacy

The userscript runs on the matched BINUS Beelingua pages. It has no external network requests, does not require additional userscript-manager permissions, and does not intentionally collect or transmit personal data.

## Contributing

Issues and pull requests are welcome. Please include the question layout, relevant button markup, and browser details when reporting a shortcut issue. Remove personal information before sharing screenshots or page content.

## Licence

Released under the MIT Licence. See [LICENSE](./LICENSE).
