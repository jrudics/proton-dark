// ==UserScript==
// @name         Proton Drive/Docs Dark Mode (Invert)
// @namespace    jeanie-proton-dark
// @version      0.1
// @description  Dark mode via invert + hue rotate, with media uninvert
// @match        https://drive.proton.me/*
// @match        https://docs.proton.me/*
// @match        https://proton.me/drive/*
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/jrudics/proton-dark/main/proton-dark.user.js
// @downloadURL  https://raw.githubusercontent.com/jrudics/proton-dark/main/proton-dark.user.js
// @grant        GM_addStyle
// ==/UserScript==

(function () {
  'use strict';

  const css = `
  html {
    filter: invert(1) hue-rotate(180deg) !important;
    background: #000 !important;
  }

  /* Uninvert images/videos/canvas/svg where needed */
  img, video, canvas, svg, picture, [style*="background-image"] {
    filter: invert(1) hue-rotate(180deg) !important;
  }

  /* Sometimes icons are inline svgs; if they look wrong, comment svg out above. */
  `;

  if (typeof GM_addStyle === 'function') GM_addStyle(css);
  else {
    const style = document.createElement('style');
    style.textContent = css;
    document.documentElement.appendChild(style);
  }
})();
