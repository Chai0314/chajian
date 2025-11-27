(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["mtw"],{

/***/ "./src/js/mtw.js":
/*!***********************!*\
  !*** ./src/js/mtw.js ***!
  \***********************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


window.addEventListener("message", function (e) {
    if (e.data.message === "extension_ctr") {
        chrome.runtime.sendMessage({
            op: e.data.op,
            data: e.data.data
        });
    }
}, false);

injectCustomJs("js/version.js");

/**
 * 向页面注入js
 * @param {string} jsPath
 */
function injectCustomJs(jsPath) {
    jsPath = jsPath || "";
    var temp = document.createElement('script');
    temp.setAttribute('type', 'text/javascript');
    temp.src = chrome.extension.getURL(jsPath);
    temp.onload = function () {
        this.parentNode.removeChild(this);
    };
    document.head.appendChild(temp);
}

/***/ })

},[["./src/js/mtw.js","runtime"]]]);