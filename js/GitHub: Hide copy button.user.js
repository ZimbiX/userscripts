// ==UserScript==
// @name         GitHub: Hide copy button
// @namespace    http://tampermonkey.net/
// @version      2026-10-02
// @description  The copy button in a Markdown code snippet can obstruct the code underneath
// @author       Brendan Weibrecht
// @match        https://github.com/*
// @icon         https://github.githubassets.com/favicons/favicon.svg
// @grant        none
// @downloadURL  https://raw.githubusercontent.com/ZimbiX/userscripts/master/js/GitHub%3A%20Hide%20copy%20button.user.js
// ==/UserScript==

(function() {
    'use strict';

    const addCss = (cssCode) => {
        const styleElement = document.createElement("style");
        styleElement.type = "text/css";
        document.getElementsByTagName("head")[0].appendChild(styleElement);
        if (styleElement.styleSheet) {
            styleElement.styleSheet.cssText = cssCode;
        } else {
            styleElement.innerHTML = cssCode;
        }
    };

    addCss('.zeroclipboard-container { display: none !important; }');
})();
