// ==UserScript==
// @name         Stamps.com Auto-Fill Order
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Automatically clicks "Add" and fills shipping info on Stamps.com
// @author       Antigravity
// @match        https://print.stamps.com/orders/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // 1. Check if we have autoFill data in the URL
    const hash = window.location.hash;
    if (!hash.includes('autoFill=')) return;

    const dataRaw = decodeURIComponent(hash.split('autoFill=')[1]);
    const info = JSON.parse(dataRaw);

    console.log("Stamps.com Auto-Fill: Data detected", info);

    // 2. Wait for the "Add" button and click it
    const observer = new MutationObserver(() => {
        // Look for the "Add" or "Add Order" button
        const addButton = Array.from(document.querySelectorAll('button, a')).find(el =>
            el.textContent.includes('Add') || el.innerText.includes('Add Order')
        );

        if (addButton && !window.hasClickedAdd) {
            window.hasClickedAdd = true;
            addButton.click();
            console.log("Stamps.com Auto-Fill: Clicked Add Order");
        }

        // 3. Fill the form once the address fields appear
        const nameInput = document.querySelector('input[name*="name"], input[placeholder*="Name"]');
        if (nameInput && !window.hasFilledForm) {
            window.hasFilledForm = true;

            // Map our data to Stamps.com fields (Selectors may need minor tuning based on their live DOM)
            fillField('input[placeholder*="Name"]', info.name);
            fillField('input[placeholder*="Address"]', info.address);
            fillField('input[placeholder*="City"]', info.city);
            fillField('input[placeholder*="Zip"], input[name*="zip"]', info.zip);

            console.log("Stamps.com Auto-Fill: Form pre-populated!");
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    function fillField(selector, value) {
        const el = document.querySelector(selector);
        if (el) {
            el.value = value;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }
})();
