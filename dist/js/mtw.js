(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["mtw"],{

/***/ "./src/js/mtw.js":
/*!***********************!*\
  !*** ./src/js/mtw.js ***!
  \***********************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

window.addEventListener("message", function (e) {
    if (e.data.message === "extension_ctr") {
        chrome.runtime.sendMessage({
            op: e.data.op,
            data: e.data.data
        });
    }
}, false);

(0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee() {
    return _regenerator2.default.wrap(function _callee$(_context) {
        while (1) {
            switch (_context.prev = _context.next) {
                case 0:
                    _context.next = 2;
                    return injectCustomJs("js/version.js");

                case 2:
                    _context.next = 4;
                    return injectJsByText("window[" + "\"dxm-crx\"" + "].id=\"" + chrome.runtime.id + "\"");

                case 4:
                case "end":
                    return _context.stop();
            }
        }
    }, _callee, undefined);
}))();

/**
 * 向页面注入js
 * @param {string} jsPath
 */
function injectCustomJs(jsPath) {
    return new _promise2.default(function (resolve) {
        jsPath = jsPath || "";
        var temp = document.createElement('script');
        temp.setAttribute('type', 'text/javascript');
        temp.src = chrome.extension.getURL(jsPath);
        temp.onload = function () {
            this.parentNode.removeChild(this);
            resolve();
        };
        document.head.appendChild(temp);
    });
}

/**
 * 向页面挂载插件对象
*/
function injectJsByText(text) {
    return new _promise2.default(function (resolve) {
        var temp = document.createElement('script');
        temp.setAttribute('type', 'text/javascript');
        temp.innerText = text;
        temp.onload = function () {
            this.parentNode.removeChild(this);
            resolve();
        };
        document.head.appendChild(temp);
    });
}

/***/ })

},[["./src/js/mtw.js","runtime","vendor"]]]);