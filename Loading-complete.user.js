// ==UserScript==
// @name         Loading complete - BANC
// @namespace    http://tampermonkey.net/
// @version      2024-11-06
// @author       Krzysztof Kruk
// @description  Turn Dock green, when loading is complete
// @match        https://spelunker.cave-explorer.org/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=cave-explorer.org
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

  const style = document.createElement('style')
  style.textContent = `
    @keyframes pulse-bg {
      0% {
        background-color: #1e1e1e
      }
      50% {
        background-color: #dddddd
      }
      100% {
        background-color: #016b14cc
      }
    }

    .pulse-bg {
      animation: pulse-bg 0.2s ease-out forwards
    }

    .not-complete {
      background-color: #ff000077 !important;
    }
  `
  document.head.appendChild(style)

  setTimeout(() => {
    const tabs = document.getElementsByClassName('neuroglancer-layer-item-label')
    const indicator = document.getElementById('kk-dock')

    let segmentationTab
    for (let tab of tabs) {
      if (tab.textContent === 'segmentation proofreading') {
        segmentationTab = tab
        break
      }
    }

    const progressBar = segmentationTab.parentElement.parentElement.getElementsByClassName('neuroglancer-layer-item-visible-progress')[0]

    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        const styleAttr = progressBar.getAttribute('style')
        if (styleAttr && styleAttr === 'width: 100%;') {
          indicator.style.backgroundColor = '#016b14cc'
        } else {
          indicator.style.backgroundColor = '#ff000077'
        }
      }
    })

    resizeObserver.observe(progressBar)
  }, 3000)

})();
