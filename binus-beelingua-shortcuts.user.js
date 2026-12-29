// ==UserScript==
// @name         BINUS Beelingua Keyboard Shortcuts
// @namespace    jingus.beelingua
// @version      3.4
// @description  Keyboard shortcuts for BINUS Beelingua, including bulk multiple-choice selection
// @match        https://lms.binus.ac.id/beelingua/student/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // TOGGLEABLE CORRECT FEEDBACK PRESERVATION
    (function () {
        let enabled = true;
        let savedFeedback = null;
        let restoring = false;

        // FLOATING TOGGLE BUTTON
        const toggle = document.createElement('button');

        toggle.textContent = '✓ : ON';
        Object.assign(toggle.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: '999999',
            padding: '8px 13px',
            border: '1px solid #36c0cb',
            borderRadius: '20px',
            background: '#36c0cb',
            color: '#fff',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
        });

        toggle.addEventListener('click', () => {
            enabled = !enabled;

            toggle.textContent = enabled
                ? '✓ : ON'
                : '✕ : OFF';

            toggle.style.background = enabled ? '#36c0cb' : '#777';
            toggle.style.borderColor = enabled ? '#36c0cb' : '#777';
        });

        document.body.appendChild(toggle);

        // CAPTURE LAST CORRECT FEEDBACK
        const captureFeedback = () => {
            const heading = [...document.querySelectorAll('h5')]
                .find(el => el.textContent.trim() === 'Correct!');

            if (!heading) return;

            const block = heading.closest('.bl-row-to-col-on-mobile');
            if (!block) return;

            const message = block.querySelector('p');

            if (message) {
                savedFeedback = {
                    text: message.textContent,
                    block: block
                };
            }
        };

        // RESTORE PREVIOUS CORRECT FEEDBACK
        const observer = new MutationObserver(() => {
            if (!enabled || restoring) return;

            captureFeedback();

            if (!savedFeedback) return;

            const block = savedFeedback.block;

            if (!block.isConnected) return;

            const heading = block.querySelector('h5');
            const message = block.querySelector('p');

            if (!heading || !message) return;

            if (heading.textContent.trim() !== 'Correct!') {
                restoring = true;

                heading.textContent = 'Correct!';
                message.textContent = savedFeedback.text;

                block.style.setProperty('display', 'flex', 'important');

                restoring = false;
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });

        captureFeedback();

    })();

    document.addEventListener('keydown', (event) => {

        if (
            event.target.matches(
                'input, textarea, select, [contenteditable="true"]'
            ) ||
            event.altKey ||
            event.metaKey ||
            event.repeat
        ) return;

        const findButton = (label) => {
            return [...document.querySelectorAll('.bl-button__inside')]
                .find(el => el.innerText.trim() === label);
        };

        const clickButton = (label) => {
            const element = findButton(label);
            const button = element?.closest('button') || element;

            if (button && !button.disabled) {
                button.click();
                return true;
            }

            return false;
        };

        // ENTER = SUBMIT / CHECK / CONFIRM YES
        if (event.key === 'Enter') {
            event.preventDefault();

            const yesButton = [
                ...document.querySelectorAll('.custom-alert-center p')
            ].find(el => el.textContent.trim() === 'Yes')
              ?.closest('button');

            if (yesButton) {
                yesButton.click();
                return;
            }

            if (clickButton('Next')) {
                return;
            }

            if (!clickButton('Submit')) {
                clickButton('Check');
            }

            return;
        }

        // SPACE = NEXT
        if (event.code === 'Space') {
            if (clickButton('Next')) {
                event.preventDefault();
            }
            return;
        }

        // 1-5 = SELECT ANSWER + AUTO CHECK
        const number = Number(event.key);

        if (!Number.isInteger(number) || number < 1 || number > 5) {
            return;
        }

        // 1-5 = SELECT THE SAME ANSWER IN EVERY VISIBLE MULTIPLE-CHOICE QUESTION
        // Beelingua places each question and its A-E buttons inside .bl-m-xl-v.
        const questionContainers = [
            ...document.querySelectorAll('.bl-m-xl-v')
        ];

        const targets = [];

        for (const question of questionContainers) {
            // Standard A-E multiple-choice buttons
            const answerButtons = [
                ...question.querySelectorAll('button.MuiButtonBase-root')
            ].filter(button => /^[A-E]$/.test(
                button.querySelector('p')?.textContent.trim() || ''
            ));

            if (answerButtons.length >= 2 && answerButtons.length <= 5) {
                const target = answerButtons.find(button =>
                    button.querySelector('p')?.textContent.trim() ===
                    String.fromCharCode(64 + number)
                );

                if (target && !target.disabled &&
                    !target.classList.contains('Mui-disabled') &&
                    target.getClientRects().length > 0) {
                    targets.push(target);
                }

                continue;
            }

            // Inline A-E buttons, ordered from left to right
            const inlineButtons = [
                ...question.querySelectorAll('p button[type="button"]')
            ].filter(button => {
                return [...button.querySelectorAll('span')]
                    .some(span => /^[A-E]$/.test(span.textContent.trim()));
            }).sort((a, b) =>
                a.getBoundingClientRect().left -
                b.getBoundingClientRect().left
            );

            if (inlineButtons.length === 5) {
                const target = inlineButtons[number - 1];

                if (target && !target.disabled &&
                    target.getClientRects().length > 0) {
                    targets.push(target);
                }

                continue;
            }

            // Five draggable word or phrase buttons
            const draggableButtons = [
                ...question.querySelectorAll('button[draggable="true"]')
            ];

            if (draggableButtons.length === 5) {
                const target = draggableButtons[number - 1];

                if (target && !target.disabled &&
                    target.getClientRects().length > 0) {
                    targets.push(target);
                }
            }
        }

        // Fallback for layouts that do not use the usual question container
        if (questionContainers.length === 0) {
            const answerButtons = [
                ...document.querySelectorAll('button.MuiButtonBase-root')
            ].filter(button => /^[A-E]$/.test(
                button.querySelector('p')?.textContent.trim() || ''
            ));

            if (answerButtons.length === 5) {
                targets.push(answerButtons[number - 1]);
            }
        }

        if (targets.length > 0) {
            event.preventDefault();

            // Select the requested option in each eligible question
            targets.forEach(button => button.click());

            // Check once after all selections have been made
            setTimeout(() => clickButton('Check'), 100);
        }

    });

})();