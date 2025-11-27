(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["background"],{

/***/ "./src/crx_views/index.js":
/*!********************************!*\
  !*** ./src/crx_views/index.js ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
    value: true
});

var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var _toConsumableArray2 = __webpack_require__(/*! babel-runtime/helpers/toConsumableArray */ "./node_modules/babel-runtime/helpers/toConsumableArray.js");

var _toConsumableArray3 = _interopRequireDefault(_toConsumableArray2);

var _slicedToArray2 = __webpack_require__(/*! babel-runtime/helpers/slicedToArray */ "./node_modules/babel-runtime/helpers/slicedToArray.js");

var _slicedToArray3 = _interopRequireDefault(_slicedToArray2);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _classCallCheck2 = __webpack_require__(/*! babel-runtime/helpers/classCallCheck */ "./node_modules/babel-runtime/helpers/classCallCheck.js");

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = __webpack_require__(/*! babel-runtime/helpers/createClass */ "./node_modules/babel-runtime/helpers/createClass.js");

var _createClass3 = _interopRequireDefault(_createClass2);

var _authorize = __webpack_require__(/*! ../decorator/authorize */ "./src/decorator/authorize.js");

var _error = __webpack_require__(/*! ../error */ "./src/error.js");

var _module_ = __webpack_require__(/*! ../module/module_1688 */ "./src/module/module_1688.js");

var _module_2 = _interopRequireDefault(_module_);

var _module_taobao = __webpack_require__(/*! ../module/module_taobao */ "./src/module/module_taobao.js");

var _module_taobao2 = _interopRequireDefault(_module_taobao);

var _module_doudian = __webpack_require__(/*! ../module/module_doudian */ "./src/module/module_doudian.js");

var _module_doudian2 = _interopRequireDefault(_module_doudian);

var _cookies = __webpack_require__(/*! ../utils/cookies */ "./src/utils/cookies.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var module_taobao = new _module_taobao2.default();
var module_1688 = new _module_2.default();
var module_doudian = new _module_doudian2.default();
var to_mark_list = ['详情页', '首页'];

var CrxView = function () {
    function CrxView() {
        (0, _classCallCheck3.default)(this, CrxView);
    }

    (0, _createClass3.default)(CrxView, null, [{
        key: 'crx_sync_items',

        /**
        * 接受来自web页面的同步商品请求
        * @param {*} request
        * @param {*} sender
        * @param {*} sendResponse
        */
        value: function () {
            var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(request, sender, sendResponse) {
                var shop_mark, num_iids, url, new_origin, new_token, sync_href, check_sync_href, csrftoken, authorization, csrftoken_cookie, onsale_items, stock_items, ONSALE_TYPE, STOCK_TYPE, _ref2, _ref3, _ONSALE_TYPE, _STOCK_TYPE, _ref4, _ref5, index, _url, TOKEN, _ONSALE_TYPE2, _STOCK_TYPE2, _ref6, _ref7, data;

                return _regenerator2.default.wrap(function _callee$(_context) {
                    while (1) {
                        switch (_context.prev = _context.next) {
                            case 0:
                                shop_mark = request.data.shop_mark;
                                num_iids = [];
                                url = new URL(sender.url);
                                new_origin = url.host === 'module.wusetech.com' ? 'https://mtw.wusetech.com' : url.origin;
                                new_token = url.host === 'module.wusetech.com' ? 'mtw_token' : 'csrftoken';
                                sync_href = new_origin + '/ajax_sync_shop_items';
                                check_sync_href = new_origin + '/ajax_check_sync_num_iids';
                                csrftoken = '';
                                authorization = '';
                                _context.prev = 9;
                                _context.next = 12;
                                return (0, _cookies.get_cookie)({ url: url.origin, name: new_token });

                            case 12:
                                csrftoken_cookie = _context.sent;

                                csrftoken = csrftoken_cookie.value;
                                authorization = new_token === 'mtw_token' ? csrftoken : '';
                                _context.next = 19;
                                break;

                            case 17:
                                _context.prev = 17;
                                _context.t0 = _context['catch'](9);

                            case 19:
                                ;
                                onsale_items = [];
                                stock_items = [];

                                if (!(shop_mark === 'taobao')) {
                                    _context.next = 34;
                                    break;
                                }

                                ONSALE_TYPE = 1;
                                STOCK_TYPE = 2;
                                _context.next = 27;
                                return _promise2.default.all([module_taobao.get_items_by_type(ONSALE_TYPE), module_taobao.get_items_by_type(STOCK_TYPE)]);

                            case 27:
                                _ref2 = _context.sent;
                                _ref3 = (0, _slicedToArray3.default)(_ref2, 2);
                                onsale_items = _ref3[0];
                                stock_items = _ref3[1];

                                [].concat((0, _toConsumableArray3.default)(onsale_items), (0, _toConsumableArray3.default)(stock_items)).forEach(function (item) {
                                    num_iids.push(item.itemView.itemId);
                                });
                                _context.next = 61;
                                break;

                            case 34:
                                if (!(shop_mark === '1688')) {
                                    _context.next = 46;
                                    break;
                                }

                                _ONSALE_TYPE = 'valid';
                                _STOCK_TYPE = 'expired';
                                _context.next = 39;
                                return _promise2.default.all([module_1688.get_items_by_type(_ONSALE_TYPE), module_1688.get_items_by_type(_STOCK_TYPE)]);

                            case 39:
                                _ref4 = _context.sent;
                                _ref5 = (0, _slicedToArray3.default)(_ref4, 2);
                                onsale_items = _ref5[0];
                                stock_items = _ref5[1];

                                [].concat((0, _toConsumableArray3.default)(onsale_items), (0, _toConsumableArray3.default)(stock_items)).forEach(function (item) {
                                    num_iids.push(item.offerId);
                                });
                                _context.next = 61;
                                break;

                            case 46:
                                if (!(shop_mark === 'doudian')) {
                                    _context.next = 61;
                                    break;
                                }

                                index = new Date().getTime().toString().slice(0, 12);
                                _url = 'https://fxg.jinritemai.com/common/index/index?_=' + index + '&appid=1';
                                TOKEN = void 0;
                                _context.next = 52;
                                return new _promise2.default(function (resolve) {
                                    $.ajax(_url).then(function (result) {
                                        if (result.code === 0) {
                                            TOKEN = result.data.token;
                                        } else {
                                            sendResponse({
                                                msg: "获取不到https://fxg.jinritemai.com下对应的店铺信息",
                                                code: 11,
                                                success: false
                                            });
                                        }
                                        resolve();
                                    });
                                });

                            case 52:
                                _ONSALE_TYPE2 = 0;
                                _STOCK_TYPE2 = 1;
                                _context.next = 56;
                                return _promise2.default.all([module_doudian.get_items_by_type(_ONSALE_TYPE2, TOKEN), module_doudian.get_items_by_type(_STOCK_TYPE2, TOKEN)]);

                            case 56:
                                _ref6 = _context.sent;
                                _ref7 = (0, _slicedToArray3.default)(_ref6, 2);
                                onsale_items = _ref7[0];
                                stock_items = _ref7[1];

                                [].concat((0, _toConsumableArray3.default)(onsale_items), (0, _toConsumableArray3.default)(stock_items)).forEach(function (item) {
                                    num_iids.push(item.product_id);
                                });

                            case 61:
                                _context.next = 63;
                                return _promise2.default.all([$.ajax(sync_href, {
                                    type: 'POST',
                                    headers: {
                                        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                                        'X-Requested-With': 'XMLHttpRequest',
                                        'X-CSRFToken': csrftoken,
                                        'authorization': authorization
                                    },
                                    data: (0, _stringify2.default)({
                                        items_list: onsale_items,
                                        status: '#ONSALE#'
                                    })
                                }), $.ajax(sync_href, {
                                    type: 'POST',
                                    headers: {
                                        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                                        'X-Requested-With': 'XMLHttpRequest',
                                        'X-CSRFToken': csrftoken,
                                        'authorization': authorization
                                    },
                                    data: (0, _stringify2.default)({
                                        items_list: stock_items,
                                        status: '#STOCK#'
                                    })
                                })]);

                            case 63:
                                _context.next = 65;
                                return $.ajax(check_sync_href, {
                                    type: 'POST',
                                    headers: {
                                        'X-Requested-With': 'XMLHttpRequest',
                                        'X-CSRFToken': csrftoken,
                                        'authorization': authorization
                                    },
                                    data: (0, _stringify2.default)({ num_iids: num_iids })
                                });

                            case 65:
                                data = '';

                                sendResponse({ data: data, success: true });
                                return _context.abrupt('return', data);

                            case 68:
                            case 'end':
                                return _context.stop();
                        }
                    }
                }, _callee, this, [[9, 17]]);
            }));

            function crx_sync_items(_x, _x2, _x3) {
                return _ref.apply(this, arguments);
            }

            return crx_sync_items;
        }()

        /**
         * 上传图片到平台
         * @param {*} request 
         * @param {*} sender 
         * @param {*} sendResponse 
         */

    }, {
        key: 'crx_upload_images',
        value: function () {
            var _ref8 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(request, sender, sendResponse) {
                var _request$data, shop_mark, to_mark, images, urls, id, files, _id, _files, _id2, _files2;

                return _regenerator2.default.wrap(function _callee2$(_context2) {
                    while (1) {
                        switch (_context2.prev = _context2.next) {
                            case 0:
                                _request$data = request.data, shop_mark = _request$data.shop_mark, to_mark = _request$data.to_mark, images = _request$data.images;
                                urls = null;

                                if (!(to_mark_list.indexOf(to_mark) < 0)) {
                                    _context2.next = 4;
                                    break;
                                }

                                throw new _error.ParamsError('to_mark不在允许的范围内');

                            case 4:
                                if (!(shop_mark === 'taobao')) {
                                    _context2.next = 14;
                                    break;
                                }

                                _context2.next = 7;
                                return module_taobao.get_category_id_by_dxm(to_mark);

                            case 7:
                                id = _context2.sent;
                                _context2.next = 10;
                                return _promise2.default.all(images.map(function (img) {
                                    return module_taobao.upload_image(img, id);
                                }));

                            case 10:
                                files = _context2.sent;

                                urls = files.map(function (f) {
                                    return f.url;
                                });
                                _context2.next = 32;
                                break;

                            case 14:
                                if (!(shop_mark === '1688')) {
                                    _context2.next = 24;
                                    break;
                                }

                                _context2.next = 17;
                                return module_1688.get_category_id_by_dxm(to_mark, images);

                            case 17:
                                _id = _context2.sent;
                                _context2.next = 20;
                                return _promise2.default.all(images.map(function (img) {
                                    return module_1688.upload_image(img, _id);
                                }));

                            case 20:
                                _files = _context2.sent;

                                urls = _files.map(function (url) {
                                    return url;
                                });
                                _context2.next = 32;
                                break;

                            case 24:
                                if (!(shop_mark === 'doudian')) {
                                    _context2.next = 32;
                                    break;
                                }

                                _context2.next = 27;
                                return module_doudian.get_category_id_by_dxm(to_mark);

                            case 27:
                                _id2 = _context2.sent;
                                _context2.next = 30;
                                return _promise2.default.all(images.map(function (img) {
                                    return module_doudian.upload_image(img, _id2);
                                }));

                            case 30:
                                _files2 = _context2.sent;

                                urls = _files2.map(function (f) {
                                    return f && f.byte_url;
                                });

                            case 32:
                                sendResponse({ data: urls, success: true });
                                return _context2.abrupt('return', urls);

                            case 34:
                            case 'end':
                                return _context2.stop();
                        }
                    }
                }, _callee2, this);
            }));

            function crx_upload_images(_x4, _x5, _x6) {
                return _ref8.apply(this, arguments);
            }

            return crx_upload_images;
        }()

        /**
         * 获取平台店铺信息
         * @param {*} request 
         * @param {*} sender 
         * @param {*} sendResponse 
         */

    }, {
        key: 'crx_get_shop_info',
        value: function () {
            var _ref9 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3(request, sender, sendResponse) {
                var shop_mark, cookie_name, cookie, isSubNick, url, _cookie, _isSubNick, userId, shopId, index;

                return _regenerator2.default.wrap(function _callee3$(_context3) {
                    while (1) {
                        switch (_context3.prev = _context3.next) {
                            case 0:
                                shop_mark = request.data.shop_mark;
                                cookie_name = '';
                                _context3.prev = 2;

                                if (!(shop_mark === 'taobao')) {
                                    _context3.next = 30;
                                    break;
                                }

                                cookie = void 0, isSubNick = true;
                                _context3.prev = 5;
                                _context3.prev = 6;
                                _context3.next = 9;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://wangpu.taobao.com',
                                    name: 'sn'
                                });

                            case 9:
                                cookie = _context3.sent;
                                _context3.next = 15;
                                break;

                            case 12:
                                _context3.prev = 12;
                                _context3.t0 = _context3['catch'](6);

                                console.log(_context3.t0);

                            case 15:
                                if (!(!cookie || !cookie.value)) {
                                    _context3.next = 20;
                                    break;
                                }

                                isSubNick = false;
                                _context3.next = 19;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://wangpu.taobao.com',
                                    name: '_nk_'
                                });

                            case 19:
                                cookie = _context3.sent;

                            case 20:
                                _context3.prev = 20;

                                if (!cookie) {
                                    sendResponse({
                                        msg: "获取不到https://wangpu.taobao.com下_nk_或sn的对应的cookie",
                                        code: 11,
                                        success: false
                                    });
                                }
                                return _context3.finish(20);

                            case 23:
                                cookie_name = decodeURIComponent(cookie.value);
                                if (!isSubNick) {
                                    cookie_name = unescape(cookie_name.replace(/\\u/gi, '%u'));
                                }
                                cookie_name = cookie_name.split(':').shift();
                                url = "https://wangpu.taobao.com/wirelessPageList.htm";

                                $.ajax(url).then(function (result) {
                                    result = '' + result;
                                    var shopId = getValueForStr(result, /"shopId":\s*\d*/);
                                    if (!shopId) {
                                        sendResponse({
                                            msg: "店铺登录账号未开通店铺装修权限",
                                            code: 50,
                                            success: false
                                        });
                                    }
                                    shopId = Number(shopId.split(":")[1]) + "";
                                    var sid = getValueForStr(result, /"sid":\s*\d*/);
                                    sid = Number(sid.split(":")[1]);
                                    sendResponse({
                                        data: {
                                            shopMark: shop_mark,
                                            shopId: shopId,
                                            sid: sid,
                                            nick: cookie_name
                                        }, success: true
                                    });
                                }, function (err) {
                                    console.log(err);
                                });
                                _context3.next = 61;
                                break;

                            case 30:
                                if (!(shop_mark === '1688')) {
                                    _context3.next = 60;
                                    break;
                                }

                                _cookie = void 0, _isSubNick = true;
                                _context3.prev = 32;
                                _context3.prev = 33;
                                _context3.next = 36;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://work.1688.com',
                                    name: 'sn'
                                });

                            case 36:
                                _cookie = _context3.sent;
                                _context3.next = 42;
                                break;

                            case 39:
                                _context3.prev = 39;
                                _context3.t1 = _context3['catch'](33);

                                console.log(_context3.t1);

                            case 42:
                                if (!(!_cookie || !_cookie.value)) {
                                    _context3.next = 47;
                                    break;
                                }

                                _isSubNick = false;
                                _context3.next = 46;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://work.1688.com',
                                    name: '_nk_'
                                });

                            case 46:
                                _cookie = _context3.sent;

                            case 47:
                                _context3.prev = 47;

                                if (!_cookie) {
                                    sendResponse({
                                        msg: "获取不到https://work.1688.com下_nk_或sn的对应的cookie",
                                        code: 11,
                                        success: false
                                    });
                                }
                                return _context3.finish(47);

                            case 50:
                                _context3.next = 52;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://work.1688.com',
                                    name: 'unb'
                                });

                            case 52:
                                userId = _context3.sent;

                                cookie_name = decodeURIComponent(_cookie.value);
                                if (!_isSubNick) {
                                    cookie_name = unescape(cookie_name.replace(/\\u/gi, '%u'));
                                }
                                cookie_name = cookie_name.split(':').shift();
                                shopId = userId.value;

                                sendResponse({
                                    data: {
                                        shopMark: shop_mark,
                                        nick: cookie_name,
                                        shopId: shopId
                                    }, success: true
                                });
                                _context3.next = 61;
                                break;

                            case 60:
                                if (shop_mark === 'doudian') {
                                    index = new Date().getTime().toString().slice(0, 12);
                                    url = 'https://fxg.jinritemai.com/common/index/index?_=' + index + '&appid=1';

                                    $.ajax(url).then(function (result) {
                                        if (result.code === 10008) {
                                            sendResponse({
                                                msg: "获取不到https://fxg.jinritemai.com下对应的店铺信息",
                                                code: 11,
                                                success: false
                                            });
                                        } else if (result.code === 0) {
                                            sendResponse({
                                                data: {
                                                    shopMark: shop_mark,
                                                    nick: result.data.id,
                                                    shopName: result.data.shop_name,
                                                    shopId: result.data.id,
                                                    shopLogo: result.data.shop_logo
                                                }, success: true
                                            });
                                        } else {
                                            console.log(result);
                                        }
                                    });
                                }

                            case 61:
                                _context3.prev = 61;
                                return _context3.finish(61);

                            case 63:
                            case 'end':
                                return _context3.stop();
                        }
                    }
                }, _callee3, this, [[2,, 61, 63], [5,, 20, 23], [6, 12], [32,, 47, 50], [33, 39]]);
            }));

            function crx_get_shop_info(_x7, _x8, _x9) {
                return _ref9.apply(this, arguments);
            }

            return crx_get_shop_info;
        }()

        /**
         * 用户登录平台
         * @param {*} request 
         * @param {*} sender 
         * @param {*} sendResponse 
         */

    }, {
        key: 'crx_login_platform',
        value: function () {
            var _ref10 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(request, sender, sendResponse) {
                var shop_mark, url;
                return _regenerator2.default.wrap(function _callee4$(_context4) {
                    while (1) {
                        switch (_context4.prev = _context4.next) {
                            case 0:
                                shop_mark = request.data.shop_mark;
                                url = void 0;

                                url = shop_mark === 'taobao' ? "https://login.taobao.com/" : shop_mark === "doudian" ? "https://fxg.jinritemai.com/login" : "https://login.1688.com/";

                                if (!(shop_mark === "1688")) {
                                    _context4.next = 6;
                                    break;
                                }

                                _context4.next = 6;
                                return $.ajax("https://login.1688.com/member/signout.htm");

                            case 6:
                                chrome.tabs.create({
                                    url: url
                                }, function (tab) {
                                    var tabId = tab.id;
                                    var isLogin = function isLogin(id, info, tab) {
                                        if (tab.status === "complete") {
                                            var rgex = shop_mark === 'taobao' ? /myseller|www|i\.taobao\.com/ : shop_mark === 'doudian' ? /fxg\.jinritemai\.com\/ffa\/mshop\/homepage\/index/ : /work\.1688\.com/;
                                            var updateUrl = shop_mark === '1688' ? rgex.test(tab.url.split('?')[0]) : rgex.test(tab.url);
                                            if (updateUrl) {
                                                chrome.tabs.highlight({
                                                    windowId: sender.tab.windowId,
                                                    tabs: sender.tab.index
                                                });
                                                chrome.tabs.remove(id, function () {
                                                    sendResponse({
                                                        data: {
                                                            msg: "登录成功",
                                                            isLogin: true
                                                        }, success: true
                                                    });
                                                });
                                                chrome.tabs.onUpdated.removeListener(isLogin);
                                            }
                                        }
                                    };
                                    chrome.tabs.onUpdated.addListener(isLogin);
                                    chrome.tabs.onRemoved.addListener(function isClose(id) {
                                        if (tabId === id) {
                                            chrome.tabs.onUpdated.removeListener(isLogin);
                                        }
                                    });
                                });

                            case 7:
                            case 'end':
                                return _context4.stop();
                        }
                    }
                }, _callee4, this);
            }));

            function crx_login_platform(_x10, _x11, _x12) {
                return _ref10.apply(this, arguments);
            }

            return crx_login_platform;
        }()
    }]);
    return CrxView;
}();

function getValueForStr(str, regx) {
    var resultArr = regx.exec(str);
    if (!resultArr) {
        return;
    }
    var newStr = resultArr[0];
    newStr.replace(/\s+/g, "");
    return newStr;
}

CrxView.crx_sync_items = (0, _authorize.authorize)(CrxView.crx_sync_items);
CrxView.crx_upload_images = (0, _authorize.authorize)(CrxView.crx_upload_images);
CrxView.crx_get_shop_info = CrxView.crx_get_shop_info;
CrxView.crx_login_platform = CrxView.crx_login_platform;

exports.default = CrxView;

/***/ }),

/***/ "./src/crxdb.js":
/*!**********************!*\
  !*** ./src/crxdb.js ***!
  \**********************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});

var _dexie = __webpack_require__(/*! dexie */ "./node_modules/dexie/dist/dexie.mjs");

var _dexie2 = _interopRequireDefault(_dexie);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var db = new _dexie2.default("DxmCrx");
db.version(1).stores({ crx_records: "++id,op,data,timestamp" });

//删除7天前的数据
db.crx_records.where('timestamp').below(Date.now() - 604800000).delete();

exports.default = db;

/***/ }),

/***/ "./src/decorator/authorize.js":
/*!************************************!*\
  !*** ./src/decorator/authorize.js ***!
  \************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.authorize = undefined;

var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _cookies = __webpack_require__(/*! ../utils/cookies */ "./src/utils/cookies.js");

var _error = __webpack_require__(/*! ../error */ "./src/error.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var authorize = function authorize(func) {
    return function () {
        var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(request, sender, sendResponse) {
            var err, _request$data, shop_mark, shop_nick, cookie_name, cookie, isSubNick, _cookie, _isSubNick, index, url, _err;

            return _regenerator2.default.wrap(function _callee$(_context) {
                while (1) {
                    switch (_context.prev = _context.next) {
                        case 0:
                            if (!(!request || !request.data)) {
                                _context.next = 5;
                                break;
                            }

                            err = new _error.ParamsError('参数错误');
                            throw err;

                        case 5:
                            _request$data = request.data, shop_mark = _request$data.shop_mark, shop_nick = _request$data.shop_nick;
                            cookie_name = '';
                            _context.prev = 7;

                            if (!(shop_mark === 'taobao')) {
                                _context.next = 29;
                                break;
                            }

                            cookie = void 0, isSubNick = true;
                            _context.prev = 10;
                            _context.next = 13;
                            return (0, _cookies.get_cookie)({
                                url: 'https://wangpu.taobao.com',
                                name: 'sn'
                            });

                        case 13:
                            cookie = _context.sent;
                            _context.next = 19;
                            break;

                        case 16:
                            _context.prev = 16;
                            _context.t0 = _context['catch'](10);

                            console.log(_context.t0);

                        case 19:
                            if (!(!cookie || !cookie.value)) {
                                _context.next = 24;
                                break;
                            }

                            isSubNick = false;
                            _context.next = 23;
                            return (0, _cookies.get_cookie)({
                                url: 'https://wangpu.taobao.com',
                                name: '_nk_'
                            });

                        case 23:
                            cookie = _context.sent;

                        case 24:
                            cookie_name = decodeURIComponent(cookie.value);
                            if (!isSubNick) {
                                cookie_name = unescape(cookie_name.replace(/\\u/gi, '%u'));
                            }
                            cookie_name = cookie_name.split(':').shift();
                            _context.next = 61;
                            break;

                        case 29:
                            if (!(shop_mark === '1688')) {
                                _context.next = 50;
                                break;
                            }

                            _cookie = void 0, _isSubNick = true;
                            _context.prev = 31;
                            _context.next = 34;
                            return (0, _cookies.get_cookie)({
                                url: 'https://work.1688.com',
                                name: 'sn'
                            });

                        case 34:
                            _cookie = _context.sent;
                            _context.next = 40;
                            break;

                        case 37:
                            _context.prev = 37;
                            _context.t1 = _context['catch'](31);

                            console.log(_context.t1);

                        case 40:
                            if (!(!_cookie || !_cookie.value)) {
                                _context.next = 45;
                                break;
                            }

                            _isSubNick = false;
                            _context.next = 44;
                            return (0, _cookies.get_cookie)({
                                url: 'https://work.1688.com',
                                name: '_nk_'
                            });

                        case 44:
                            _cookie = _context.sent;

                        case 45:
                            cookie_name = decodeURIComponent(_cookie.value);
                            if (!_isSubNick) {
                                cookie_name = unescape(cookie_name.replace(/\\u/gi, '%u'));
                            }
                            cookie_name = cookie_name.split(':').shift();
                            _context.next = 61;
                            break;

                        case 50:
                            if (!(shop_mark === 'doudian')) {
                                _context.next = 61;
                                break;
                            }

                            _context.prev = 51;
                            index = new Date().getTime().toString().slice(0, 12);
                            url = 'https://fxg.jinritemai.com/common/index/index?_=' + index + '&appid=1';
                            _context.next = 56;
                            return new _promise2.default(function (resolve) {
                                $.ajax(url).then(function (result) {
                                    if (result.code === 10008) {
                                        sendResponse({
                                            msg: "获取不到https://fxg.jinritemai.com下对应的店铺信息",
                                            code: 11,
                                            success: false
                                        });
                                    } else if (result.code === 0) {
                                        cookie_name = result.data.id;
                                    } else {
                                        console.log(result);
                                    }
                                    resolve();
                                });
                            });

                        case 56:
                            _context.next = 61;
                            break;

                        case 58:
                            _context.prev = 58;
                            _context.t2 = _context['catch'](51);

                            console.log(_context.t2);

                        case 61:
                            _context.prev = 61;

                            if (!(cookie_name !== shop_nick)) {
                                _context.next = 65;
                                break;
                            }

                            _err = new _error.AuthorizeError('后台尚未登录绑定店铺的账号');
                            throw _err;

                        case 65:
                            return _context.finish(61);

                        case 66:
                            _context.next = 68;
                            return func.call(this, request, sender, sendResponse);

                        case 68:
                            return _context.abrupt('return', _context.sent);

                        case 69:
                        case 'end':
                            return _context.stop();
                    }
                }
            }, _callee, this, [[7,, 61, 66], [10, 16], [31, 37], [51, 58]]);
        }));

        return function (_x, _x2, _x3) {
            return _ref.apply(this, arguments);
        };
    }();
};

exports.authorize = authorize;

/***/ }),

/***/ "./src/error.js":
/*!**********************!*\
  !*** ./src/error.js ***!
  \**********************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.YanZhengMaError = exports.ParamsError = exports.AuthorizeError = exports.AjaxError = undefined;

var _getPrototypeOf = __webpack_require__(/*! babel-runtime/core-js/object/get-prototype-of */ "./node_modules/babel-runtime/core-js/object/get-prototype-of.js");

var _getPrototypeOf2 = _interopRequireDefault(_getPrototypeOf);

var _possibleConstructorReturn2 = __webpack_require__(/*! babel-runtime/helpers/possibleConstructorReturn */ "./node_modules/babel-runtime/helpers/possibleConstructorReturn.js");

var _possibleConstructorReturn3 = _interopRequireDefault(_possibleConstructorReturn2);

var _inherits2 = __webpack_require__(/*! babel-runtime/helpers/inherits */ "./node_modules/babel-runtime/helpers/inherits.js");

var _inherits3 = _interopRequireDefault(_inherits2);

var _classCallCheck2 = __webpack_require__(/*! babel-runtime/helpers/classCallCheck */ "./node_modules/babel-runtime/helpers/classCallCheck.js");

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var Error = function Error(message, code) {
    (0, _classCallCheck3.default)(this, Error);

    this.msg = message;
    this.code = code;
    this.success = false;
};

var AjaxError = function (_Error) {
    (0, _inherits3.default)(AjaxError, _Error);

    function AjaxError(message) {
        (0, _classCallCheck3.default)(this, AjaxError);
        return (0, _possibleConstructorReturn3.default)(this, (AjaxError.__proto__ || (0, _getPrototypeOf2.default)(AjaxError)).call(this, message, 10));
    }

    return AjaxError;
}(Error);

var AuthorizeError = function (_Error2) {
    (0, _inherits3.default)(AuthorizeError, _Error2);

    function AuthorizeError(message) {
        (0, _classCallCheck3.default)(this, AuthorizeError);
        return (0, _possibleConstructorReturn3.default)(this, (AuthorizeError.__proto__ || (0, _getPrototypeOf2.default)(AuthorizeError)).call(this, message, 5));
    }

    return AuthorizeError;
}(Error);

var ParamsError = function (_Error3) {
    (0, _inherits3.default)(ParamsError, _Error3);

    function ParamsError(message) {
        (0, _classCallCheck3.default)(this, ParamsError);
        return (0, _possibleConstructorReturn3.default)(this, (ParamsError.__proto__ || (0, _getPrototypeOf2.default)(ParamsError)).call(this, message, 100));
    }

    return ParamsError;
}(Error);

var YanZhengMaError = function (_Error4) {
    (0, _inherits3.default)(YanZhengMaError, _Error4);

    function YanZhengMaError(message) {
        (0, _classCallCheck3.default)(this, YanZhengMaError);
        return (0, _possibleConstructorReturn3.default)(this, (YanZhengMaError.__proto__ || (0, _getPrototypeOf2.default)(YanZhengMaError)).call(this, message, 777));
    }

    return YanZhengMaError;
}(Error);

exports.default = Error;
exports.AjaxError = AjaxError;
exports.AuthorizeError = AuthorizeError;
exports.ParamsError = ParamsError;
exports.YanZhengMaError = YanZhengMaError;

/***/ }),

/***/ "./src/js/background.js":
/*!******************************!*\
  !*** ./src/js/background.js ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _crxdb = __webpack_require__(/*! ../crxdb */ "./src/crxdb.js");

var _crxdb2 = _interopRequireDefault(_crxdb);

var _crx_views = __webpack_require__(/*! ../crx_views */ "./src/crx_views/index.js");

var _crx_views2 = _interopRequireDefault(_crx_views);

var _error = __webpack_require__(/*! ../error */ "./src/error.js");

var _error2 = _interopRequireDefault(_error);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var decorateDict = {
    "taobao": 'https://wangpu.taobao.com/wirelessPageList.htm',
    //"pc1688": "https://design.1688.com/page/index.htm?site_id=winport&tracelog=work_1_m_siteConfig",
    "pc1688": "https://mobiledesign.1688.com/workspace/index?menuKey=winport",
    "wx1688": "https://wuxian.1688.com/",
    "wxpdd": 'https://mms.pinduoduo.com/decoration/home',
    // "doudian":'https://fxg.jinritemai.com/ffa/mshop/decorate/selection/list',
    "doudian": 'https://fxg.jinritemai.com/ffa/shop/decorate/custom/list',
    "doudian_detail": 'https://fxg.jinritemai.com/ffa/g/create?product_id='
};

/**
 * 改变ajax headers referer和origin
 * @param {*} details 
 */
var change_headers = function change_headers(details) {
    var headers = details.requestHeaders;
    if (details.initiator === "chrome-extension://" + chrome.runtime.id) {
        var header_names = ['Referer', 'Origin'];
        header_names.forEach(function (n) {
            var h = headers.find(function (h) {
                return h.name === n;
            });
            if (h) {
                h.value = new URL(details.url).origin;
            } else {
                headers.push({
                    name: n,
                    value: new URL(details.url).origin
                });
            }
        });
    }
    return {
        requestHeaders: headers
    };
};

var tempInTabDict = {};

var op_Strategy = {
    wx_taobao_home_design_zhanwai: function wx_taobao_home_design_zhanwai(request) {
        var open_url = decorateDict["taobao"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    pc_taobao_home_design_zhanwai: function pc_taobao_home_design_zhanwai(request) {
        var open_url = decorateDict["taobao"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    pc_1688_home_design_zhanwai: function pc_1688_home_design_zhanwai(request) {
        var open_url = decorateDict["pc1688"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    wx_1688_home_design_zhanwai: function wx_1688_home_design_zhanwai(request) {
        var open_url = decorateDict["wx1688"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    wx_pdd_home_design_zhanwai: function wx_pdd_home_design_zhanwai(request) {
        var open_url = decorateDict["wxpdd"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    taobao_detail_zhanwai: function taobao_detail_zhanwai(request, sender, sendResponse) {
        var open_url = decorateDict["taobao"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    doudian_detail_zhanwai: function doudian_detail_zhanwai(request, sender, sendResponse) {
        var open_url = decorateDict["doudian_detail"] + request.data.item_id;
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    // pc_1688_detail: function(request, sender, sendResponse){
    //     let offerId = request.data.item_id;
    //     var open_url = `https://offer.1688.com/offer/post/fill_product_info.vm?operator=edit&offerId=${offerId}&pageSrc=fusion&frontVersion=2017`;
    //     var temp = {
    //         op: request.op,
    //         data: request.data,
    //         open_url
    //     }
    //     chrome.tabs.create({
    //         url: open_url,
    //         selected: true
    //     }, function (tab) {
    //         tempInTabDict[tab.id] = temp;
    //     });
    // },
    wx_taobao_batch_send_zhanwai: function wx_taobao_batch_send_zhanwai(request, sender, sendResponse) {
        var open_url = decorateDict["taobao"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    wx_taobao_currency_send_zhanwai: function wx_taobao_currency_send_zhanwai(request, sender, sendResponse) {
        var open_url = decorateDict["taobao"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },
    doudian_home_design_zhanwai: function doudian_home_design_zhanwai(request, sender, sendResponse) {
        var open_url = decorateDict["doudian"];
        var temp = {
            op: request.op,
            data: request.data,
            open_url: open_url
        };
        chrome.tabs.create({
            url: open_url,
            selected: true
        }, function (tab) {
            tempInTabDict[tab.id] = temp;
        });
    },

    redirect_to_wangpu: function redirect_to_wangpu(request, sender, sendResponse) {
        chrome.tabs.get(sender.tab.id, function (tab) {
            var tabOpsData = get_tab_ops_data(sender.tab.id);
            if (typeof tabOpsData !== 'undefined') {
                chrome.tabs.update({
                    url: tabOpsData.open_url
                });
            }
        });
    },
    page_loaded: function page_loaded(request, sender, sendResponse) {
        var tabOpsData = get_tab_ops_data(sender.tab.id) || {};
        sendResponse(tabOpsData);
        return true;
    },
    unwork_tab_in_window: function unwork_tab_in_window(request, sender, sendResponse) {
        delete tempInTabDict[sender.tab.id];
    }
    // get_shop_info: function() {

    // }
};

/**
 * 和content通信
 */
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (op_Strategy[request.op]) {
        var res = op_Strategy[request.op](request, sender, sendResponse);
        return res;
    }
});

chrome.webRequest.onBeforeSendHeaders.addListener(change_headers, {
    urls: ["*://*.taobao.com/*", "*://*.1688.com/*", "*://*.dianxiaomei.cn/*"]
}, ['blocking', 'requestHeaders', 'extraHeaders']);

/**
 * 和web page通信
 */
chrome.runtime.onMessageExternal.addListener(function () {
    var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(request, sender, sendResponse) {
        return _regenerator2.default.wrap(function _callee$(_context) {
            while (1) {
                switch (_context.prev = _context.next) {
                    case 0:
                        if (!(request && _crx_views2.default[request.op])) {
                            _context.next = 11;
                            break;
                        }

                        _crxdb2.default.crx_records.add({ op: request.op, data: request.data, timestamp: Date.now() });
                        _context.prev = 2;
                        _context.next = 5;
                        return _crx_views2.default[request.op](request, sender, sendResponse);

                    case 5:
                        _context.next = 11;
                        break;

                    case 7:
                        _context.prev = 7;
                        _context.t0 = _context['catch'](2);

                        if (_context.t0.msg) {
                            sendResponse(_context.t0);
                        } else if (_context.t0.message) {
                            sendResponse(new _error2.default(_context.t0.message, 11));
                        } else {
                            sendResponse(new _error2.default('unknown', 11));
                        }
                        throw _context.t0;

                    case 11:
                    case 'end':
                        return _context.stop();
                }
            }
        }, _callee, this, [[2, 7]]);
    }));

    return function (_x, _x2, _x3) {
        return _ref.apply(this, arguments);
    };
}());

function get_tab_ops_data(id) {
    return tempInTabDict[id];
}

/***/ }),

/***/ "./src/module/module_1688.js":
/*!***********************************!*\
  !*** ./src/module/module_1688.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
    value: true
});

var _toConsumableArray2 = __webpack_require__(/*! babel-runtime/helpers/toConsumableArray */ "./node_modules/babel-runtime/helpers/toConsumableArray.js");

var _toConsumableArray3 = _interopRequireDefault(_toConsumableArray2);

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _classCallCheck2 = __webpack_require__(/*! babel-runtime/helpers/classCallCheck */ "./node_modules/babel-runtime/helpers/classCallCheck.js");

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = __webpack_require__(/*! babel-runtime/helpers/createClass */ "./node_modules/babel-runtime/helpers/createClass.js");

var _createClass3 = _interopRequireDefault(_createClass2);

var _cookies = __webpack_require__(/*! ../utils/cookies */ "./src/utils/cookies.js");

var _error = __webpack_require__(/*! ../error */ "./src/error.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var PAGE_SIZE = 20;

var Module = function () {
    function Module() {
        (0, _classCallCheck3.default)(this, Module);
    }

    (0, _createClass3.default)(Module, [{
        key: 'get_items',
        value: function () {
            var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(current_page, type) {
                var cookie, _csrf_token, res;

                return _regenerator2.default.wrap(function _callee$(_context) {
                    while (1) {
                        switch (_context.prev = _context.next) {
                            case 0:
                                _context.next = 2;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://offer.1688.com',
                                    name: '_csrf_token'
                                });

                            case 2:
                                cookie = _context.sent;
                                _csrf_token = SparkMD5.hash(cookie.value);
                                _context.next = 6;
                                return $.ajax('https://offer.1688.com/offer/manage_mini.vm?_csrf_token=' + _csrf_token + '&show_type=' + type + '&_input_charset=UTF-8&isFromSearch=true&currentPage=' + current_page + '&orderBy=desc&orderType=gmt_post&cateid=&pageSize=' + PAGE_SIZE, {
                                    dataType: 'json'
                                });

                            case 6:
                                res = _context.sent;

                                if (!(res.msgType !== 'success')) {
                                    _context.next = 11;
                                    break;
                                }

                                throw res;

                            case 11:
                                return _context.abrupt('return', res);

                            case 12:
                            case 'end':
                                return _context.stop();
                        }
                    }
                }, _callee, this);
            }));

            function get_items(_x, _x2) {
                return _ref.apply(this, arguments);
            }

            return get_items;
        }()
    }, {
        key: 'get_items_by_type',
        value: function () {
            var _ref2 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(type) {
                var items, res, totalPage, promises, i, items_in_pages;
                return _regenerator2.default.wrap(function _callee2$(_context2) {
                    while (1) {
                        switch (_context2.prev = _context2.next) {
                            case 0:
                                items = [];
                                _context2.next = 3;
                                return this.get_items(1, type);

                            case 3:
                                res = _context2.sent;
                                totalPage = Math.ceil(res.totalCount / res.pageSize);
                                promises = [];

                                for (i = 1; i <= totalPage; i++) {
                                    promises.push(this.get_items(i, type));
                                }
                                _context2.next = 9;
                                return _promise2.default.all(promises);

                            case 9:
                                items_in_pages = _context2.sent;

                                items_in_pages.forEach(function (items_in_one_page) {
                                    items.push.apply(items, (0, _toConsumableArray3.default)(items_in_one_page.items));
                                });
                                return _context2.abrupt('return', items);

                            case 12:
                            case 'end':
                                return _context2.stop();
                        }
                    }
                }, _callee2, this);
            }));

            function get_items_by_type(_x3) {
                return _ref2.apply(this, arguments);
            }

            return get_items_by_type;
        }()
    }, {
        key: 'get_all_category',
        value: function () {
            var _ref3 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3() {
                var cookie, _csrf_token, cats;

                return _regenerator2.default.wrap(function _callee3$(_context3) {
                    while (1) {
                        switch (_context3.prev = _context3.next) {
                            case 0:
                                _context3.next = 2;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://offer.1688.com',
                                    name: '_csrf_token'
                                });

                            case 2:
                                cookie = _context3.sent;
                                _csrf_token = SparkMD5.hash(cookie.value);
                                _context3.next = 6;
                                return $.ajax('https://picman.1688.com/album/ajax/album_puller_ajax.json?_input_charset=UTF-8&_ts=' + Date.now() + '&opts=id,title,imageCount,type,visibleType', {
                                    dataType: 'json',
                                    type: 'POST',
                                    data: '_csrf_token=' + _csrf_token + '&source=picman&start=1&keywords=&end=10000'
                                });

                            case 6:
                                cats = _context3.sent;

                                if (!(cats.result === 'success')) {
                                    _context3.next = 11;
                                    break;
                                }

                                return _context3.abrupt('return', cats.dataList);

                            case 11:
                                throw new _error.AjaxError(cats.errMsg.join('\n'));

                            case 12:
                            case 'end':
                                return _context3.stop();
                        }
                    }
                }, _callee3, this);
            }));

            function get_all_category() {
                return _ref3.apply(this, arguments);
            }

            return get_all_category;
        }()
    }, {
        key: 'create_category',
        value: function () {
            var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(name) {
                var cookie, _csrf_token, cat;

                return _regenerator2.default.wrap(function _callee4$(_context4) {
                    while (1) {
                        switch (_context4.prev = _context4.next) {
                            case 0:
                                _context4.next = 2;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://offer.1688.com',
                                    name: '_csrf_token'
                                });

                            case 2:
                                cookie = _context4.sent;
                                _csrf_token = SparkMD5.hash(cookie.value);
                                _context4.next = 6;
                                return $.ajax('https://picman.1688.com/album/ajax/createAlbum.json?_input_charset=UTF-8&_ts=' + Date.now(), {
                                    dataType: 'json',
                                    type: 'POST',
                                    data: '_csrf_token=' + _csrf_token + '&source=picman&name=' + encodeURIComponent(name) + '&isPrivate=n'
                                });

                            case 6:
                                cat = _context4.sent;

                                if (!(cat.result === 'success')) {
                                    _context4.next = 11;
                                    break;
                                }

                                return _context4.abrupt('return', cat.dataList[0]);

                            case 11:
                                throw new _error.AjaxError(cat.errMsg.join('\n'));

                            case 12:
                            case 'end':
                                return _context4.stop();
                        }
                    }
                }, _callee4, this);
            }));

            function create_category(_x4) {
                return _ref4.apply(this, arguments);
            }

            return create_category;
        }()
    }, {
        key: 'get_category_id_by_dxm',
        value: function () {
            var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(name, images) {
                var name_ws, reg, all_cats, name_like_cats, to_mark_id, to_mark_cat, nums, num;
                return _regenerator2.default.wrap(function _callee5$(_context5) {
                    while (1) {
                        switch (_context5.prev = _context5.next) {
                            case 0:
                                name_ws = '\u5E97\u5C0F\u7F8E-' + name + '(\u52FF\u5220)';

                                reg = function reg() {
                                    var str = name_ws.replace('(', '\\(').replace(')', '\\)');
                                    return new RegExp(str + '(\\(\\d+\\))?$');
                                };

                                _context5.next = 4;
                                return this.get_all_category();

                            case 4:
                                all_cats = _context5.sent;
                                name_like_cats = all_cats.filter(function (o) {
                                    return reg().test(o.title);
                                });
                                to_mark_id = '';
                                to_mark_cat = name_like_cats.find(function (o) {
                                    return 500 - o.imageCount > images.length;
                                });

                                if (!name_like_cats.length) {
                                    _context5.next = 19;
                                    break;
                                }

                                if (to_mark_cat) {
                                    _context5.next = 16;
                                    break;
                                }

                                nums = name_like_cats.map(function (o) {
                                    var exec_matches = reg().exec(o.title);
                                    if (!exec_matches[1]) {
                                        return 1;
                                    } else {
                                        return parseInt(exec_matches[1].slice(1, -1));
                                    }
                                });
                                num = Math.max.apply(Math, (0, _toConsumableArray3.default)(nums)) + 1;

                                name_ws = name_ws + '(' + num + ')';
                                _context5.next = 15;
                                return this.create_category(name_ws);

                            case 15:
                                to_mark_cat = _context5.sent;

                            case 16:
                                to_mark_id = to_mark_cat.id;
                                _context5.next = 23;
                                break;

                            case 19:
                                _context5.next = 21;
                                return this.create_category(name_ws);

                            case 21:
                                to_mark_cat = _context5.sent;

                                to_mark_id = to_mark_cat.id;

                            case 23:
                                return _context5.abrupt('return', to_mark_id);

                            case 24:
                            case 'end':
                                return _context5.stop();
                        }
                    }
                }, _callee5, this);
            }));

            function get_category_id_by_dxm(_x5, _x6) {
                return _ref5.apply(this, arguments);
            }

            return get_category_id_by_dxm;
        }()
    }, {
        key: 'upload_image',
        value: function () {
            var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6(src, dir_id) {
                var cookie, _csrf_token, blob, name, file, formData, upload_res;

                return _regenerator2.default.wrap(function _callee6$(_context6) {
                    while (1) {
                        switch (_context6.prev = _context6.next) {
                            case 0:
                                _context6.next = 2;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://offer.1688.com',
                                    name: '_csrf_token'
                                });

                            case 2:
                                cookie = _context6.sent;
                                _csrf_token = SparkMD5.hash(cookie.value);
                                _context6.next = 6;
                                return $.ajax(src, {
                                    xhrFields: {
                                        responseType: 'blob'
                                    }
                                });

                            case 6:
                                blob = _context6.sent;
                                name = src.split('/').pop();
                                file = new File([blob], name, { type: blob.type });
                                formData = new FormData();

                                formData.append('imgFile', file);
                                formData.append('albumId', dir_id);
                                formData.append('source', 'picman');
                                formData.append('_csrf_token', _csrf_token);
                                formData.append('drawTxt', false);
                                formData.append('name', name);
                                _context6.next = 18;
                                return $.ajax('https://picman.1688.com/album/ajax/image_upload_ajax.json', {
                                    dataType: 'json',
                                    data: formData,
                                    type: 'POST',
                                    cache: false,
                                    processData: false,
                                    contentType: false
                                });

                            case 18:
                                upload_res = _context6.sent;

                                if (!(upload_res.result !== 'success')) {
                                    _context6.next = 21;
                                    break;
                                }

                                throw new _error.AjaxError(upload_res.errMsg.join('\n'));

                            case 21:
                                return _context6.abrupt('return', upload_res.imgUrls[0]);

                            case 22:
                            case 'end':
                                return _context6.stop();
                        }
                    }
                }, _callee6, this);
            }));

            function upload_image(_x7, _x8) {
                return _ref6.apply(this, arguments);
            }

            return upload_image;
        }()
    }]);
    return Module;
}();

exports.default = Module;

/***/ }),

/***/ "./src/module/module_doudian.js":
/*!**************************************!*\
  !*** ./src/module/module_doudian.js ***!
  \**************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});

var _defineProperty2 = __webpack_require__(/*! babel-runtime/helpers/defineProperty */ "./node_modules/babel-runtime/helpers/defineProperty.js");

var _defineProperty3 = _interopRequireDefault(_defineProperty2);

var _toConsumableArray2 = __webpack_require__(/*! babel-runtime/helpers/toConsumableArray */ "./node_modules/babel-runtime/helpers/toConsumableArray.js");

var _toConsumableArray3 = _interopRequireDefault(_toConsumableArray2);

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

var _keys = __webpack_require__(/*! babel-runtime/core-js/object/keys */ "./node_modules/babel-runtime/core-js/object/keys.js");

var _keys2 = _interopRequireDefault(_keys);

var _classCallCheck2 = __webpack_require__(/*! babel-runtime/helpers/classCallCheck */ "./node_modules/babel-runtime/helpers/classCallCheck.js");

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = __webpack_require__(/*! babel-runtime/helpers/createClass */ "./node_modules/babel-runtime/helpers/createClass.js");

var _createClass3 = _interopRequireDefault(_createClass2);

var _error = __webpack_require__(/*! ../error */ "./src/error.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var PAGE_SIZE = 20;

var Module = function () {
  function Module() {
    (0, _classCallCheck3.default)(this, Module);
  }

  (0, _createClass3.default)(Module, [{
    key: "json_to_url",
    value: function json_to_url(json) {
      return (0, _keys2.default)(json).map(function (item) {
        if (json[item] instanceof Object) {
          return item + "=" + encodeURIComponent((0, _stringify2.default)(json[item]));
        } else {
          return item + "=" + encodeURIComponent(json[item]);
        }
      }).join("&");
    }
  }, {
    key: "getRandomId",
    value: function getRandomId() {
      return new Date().getTime().toString().slice(0, 12);
    }
  }, {
    key: "get_items",
    value: function () {
      var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(current_page, type, token) {
        var obj, res;
        return _regenerator2.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                obj = {
                  page: current_page,
                  pageSize: PAGE_SIZE,
                  business_type: 4,
                  is_online: 1,
                  status: type,
                  order_field: type === 0 ? 'audit_time' : 'offline_time',
                  sort: 'desc',
                  appid: 1,
                  __token: token,
                  _bid: 'ffa_goods',
                  _lid: this.getRandomId()
                };

                if (type === 0) {
                  obj.check_status = 3;
                }
                _context.next = 4;
                return $.ajax("https://fxg.jinritemai.com/product/tproduct/list?" + this.json_to_url(obj), {
                  dataType: 'json'
                });

              case 4:
                res = _context.sent;

                if (!res.msg) {
                  _context.next = 9;
                  break;
                }

                throw new _error.AjaxError(res.msg);

              case 9:
                return _context.abrupt("return", res);

              case 10:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function get_items(_x, _x2, _x3) {
        return _ref.apply(this, arguments);
      }

      return get_items;
    }()
  }, {
    key: "get_items_by_type",
    value: function () {
      var _ref2 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(type, token) {
        var items, _ref3, total, totalPage, promises, i, items_in_pages;

        return _regenerator2.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                items = [];
                _context2.next = 3;
                return this.get_items(0, type, token);

              case 3:
                _ref3 = _context2.sent;
                total = _ref3.total;
                totalPage = Math.ceil(total / PAGE_SIZE);
                promises = [];

                for (i = 0; i <= totalPage - 1; i++) {
                  promises.push(this.get_items(i, type, token));
                }
                _context2.next = 10;
                return _promise2.default.all(promises);

              case 10:
                items_in_pages = _context2.sent;

                items_in_pages.forEach(function (items_in_one_page) {
                  items.push.apply(items, (0, _toConsumableArray3.default)(items_in_one_page.data));
                });
                return _context2.abrupt("return", items);

              case 13:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));

      function get_items_by_type(_x4, _x5) {
        return _ref2.apply(this, arguments);
      }

      return get_items_by_type;
    }()
  }, {
    key: "get_all_category",
    value: function () {
      var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3() {
        var obj, obj1, url, res;
        return _regenerator2.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                obj = {
                  // need_accurate:true,
                  source: "doudian",
                  type: "photo",
                  _bid: "ffa-material",
                  _lid: this.getRandomId()
                };
                obj1 = {
                  _bid: "ffa-material",
                  _lid: this.getRandomId()
                };
                url = "https://fxg.jinritemai.com/shopuser/material/get_tree?" + this.json_to_url(obj1);
                _context3.next = 5;
                return $.ajax({
                  url: url,
                  type: 'POST',
                  contentType: 'application/json; charset=utf-8', // 很重要
                  data: (0, _stringify2.default)(obj)
                });

              case 5:
                res = _context3.sent;

                if (!(res.msg === 'success')) {
                  _context3.next = 10;
                  break;
                }

                return _context3.abrupt("return", res.data);

              case 10:
                throw new _error.AjaxError(res.Msg || res.msg);

              case 11:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, this);
      }));

      function get_all_category() {
        return _ref4.apply(this, arguments);
      }

      return get_all_category;
    }()
  }, {
    key: "create_category",
    value: function () {
      var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(name, parent_id) {
        var obj, obj1, url, res;
        return _regenerator2.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                obj = parent_id ? {
                  name: name,
                  type: "photo",
                  source: "doudian",
                  parent_folder_id: parent_id,
                  _bid: "ffa-material",
                  _lid: this.getRandomId()
                } : {
                  name: name,
                  type: "photo",
                  source: "doudian",
                  _bid: "ffa-material",
                  _lid: this.getRandomId()
                };
                obj1 = {
                  _bid: "ffa-material",
                  _lid: this.getRandomId()
                };
                url = "https://fxg.jinritemai.com/shopuser/material/create_folder?" + this.json_to_url(obj1);
                _context4.next = 5;
                return $.ajax({
                  url: url,
                  type: 'POST',
                  contentType: 'application/json; charset=utf-8', // 很重要
                  data: (0, _stringify2.default)(obj)
                });

              case 5:
                res = _context4.sent;

                if (!(res.msg === 'success')) {
                  _context4.next = 10;
                  break;
                }

                return _context4.abrupt("return", res.data);

              case 10:
                throw new _error.AjaxError(res.Msg || res.msg);

              case 11:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, this);
      }));

      function create_category(_x6, _x7) {
        return _ref5.apply(this, arguments);
      }

      return create_category;
    }()
  }, {
    key: "get_category_id_by_dxm",
    value: function () {
      var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(name) {
        var name_ws, all_cats, dxm_cat, to_mark_id, dxm_dir, dxm_dir_id, to_mark_dir, _dxm_dir_id, to_mark_cat, _to_mark_dir;

        return _regenerator2.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                name_ws = name + "(\u52FF\u5220)";
                _context5.next = 3;
                return this.get_all_category();

              case 3:
                all_cats = _context5.sent;
                dxm_cat = all_cats.folder_info_list.find(function (o) {
                  return o.title === '店铺装修(勿删)';
                });
                to_mark_id = '';
                //抖店创建父文件夹无法立即创建子文件夹，所以暂时只创建一个。

                if (dxm_cat) {
                  _context5.next = 23;
                  break;
                }

                _context5.next = 9;
                return this.create_category('店铺装修(勿删)');

              case 9:
                dxm_dir = _context5.sent;
                dxm_dir_id = to_mark_id = dxm_dir.folderId;
                _context5.next = 13;
                return new _promise2.default(function (resolve) {
                  return setTimeout(resolve, 2000);
                });

              case 13:
                _context5.next = 15;
                return this.create_category(name_ws, dxm_dir_id);

              case 15:
                to_mark_dir = _context5.sent;

                if (!(to_mark_dir.folderId === "-1")) {
                  _context5.next = 20;
                  break;
                }

                _context5.next = 19;
                return this.create_category(name_ws, dxm_dir_id);

              case 19:
                to_mark_dir = _context5.sent;

              case 20:
                to_mark_id = to_mark_dir.folderId;

                _context5.next = 33;
                break;

              case 23:
                _dxm_dir_id = dxm_cat.folder_id;
                to_mark_cat = dxm_cat.children && dxm_cat.children.find(function (o) {
                  return o.title === name_ws;
                });

                if (to_mark_cat) {
                  _context5.next = 32;
                  break;
                }

                _context5.next = 28;
                return this.create_category(name_ws, _dxm_dir_id);

              case 28:
                _to_mark_dir = _context5.sent;

                to_mark_id = _to_mark_dir.folderId;
                _context5.next = 33;
                break;

              case 32:
                to_mark_id = to_mark_cat.folder_id;

              case 33:
                return _context5.abrupt("return", to_mark_id);

              case 34:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, this);
      }));

      function get_category_id_by_dxm(_x8) {
        return _ref6.apply(this, arguments);
      }

      return get_category_id_by_dxm;
    }()
  }, {
    key: "upload_image",
    value: function () {
      var _ref7 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6(src, dir_id) {
        var blob, name, file, formData, obj1, url, res, obj2, obj3, get_url, get_res;
        return _regenerator2.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                _context6.next = 2;
                return $.ajax(src, {
                  xhrFields: {
                    responseType: 'blob'
                  }
                });

              case 2:
                blob = _context6.sent;
                name = src.split('/').pop();
                file = new File([blob], name, { type: blob.type });
                formData = new FormData();

                formData.append('file', file);
                formData.append('source', 'doudian');
                formData.append('folder_id', dir_id);
                //上传图片
                obj1 = {
                  _bid: 'ffa-material'
                };
                url = "https://fxg.jinritemai.com/shopuser/material/upload_image?" + this.json_to_url(obj1);
                _context6.next = 13;
                return $.ajax((0, _defineProperty3.default)({
                  url: url,
                  type: 'POST',
                  contentType: 'application/json; charset=utf-8', // 很重要
                  data: formData,
                  cache: false,
                  processData: false
                }, "contentType", false));

              case 13:
                res = _context6.sent;
                obj2 = {
                  _bid: 'ffa-material',
                  _lid: this.getRandomId()
                  //获取图片地址
                };

                if (!res.data) {
                  _context6.next = 28;
                  break;
                }

                obj3 = {
                  material_id: res.data.id,
                  source: "doudian",
                  type: "photo",
                  _bid: "ffa-material",
                  _lid: this.getRandomId()
                };
                get_url = "https://fxg.jinritemai.com/shopuser/material/get_material_info?" + this.json_to_url(obj2);
                _context6.next = 20;
                return $.ajax({
                  url: get_url,
                  type: 'POST',
                  contentType: 'application/json; charset=utf-8', // 很重要
                  data: (0, _stringify2.default)(obj3)
                });

              case 20:
                get_res = _context6.sent;

                if (!(get_res.msg === 'success')) {
                  _context6.next = 25;
                  break;
                }

                return _context6.abrupt("return", get_res.data);

              case 25:
                throw new _error.AjaxError(get_res.Msg || get_res.msg);

              case 26:
                _context6.next = 29;
                break;

              case 28:
                throw new _error.AjaxError("<p style='padding: 15px;text-align: left;text-indent: 2em;line-height: 25px;'>抖店素材中心检测到上传多张重复的图片，请删除重复模块之后再重新点击发布</p>");

              case 29:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6, this);
      }));

      function upload_image(_x9, _x10) {
        return _ref7.apply(this, arguments);
      }

      return upload_image;
    }()
  }]);
  return Module;
}();

exports.default = Module;

/***/ }),

/***/ "./src/module/module_taobao.js":
/*!*************************************!*\
  !*** ./src/module/module_taobao.js ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
    value: true
});

var _toConsumableArray2 = __webpack_require__(/*! babel-runtime/helpers/toConsumableArray */ "./node_modules/babel-runtime/helpers/toConsumableArray.js");

var _toConsumableArray3 = _interopRequireDefault(_toConsumableArray2);

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _classCallCheck2 = __webpack_require__(/*! babel-runtime/helpers/classCallCheck */ "./node_modules/babel-runtime/helpers/classCallCheck.js");

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = __webpack_require__(/*! babel-runtime/helpers/createClass */ "./node_modules/babel-runtime/helpers/createClass.js");

var _createClass3 = _interopRequireDefault(_createClass2);

var _error = __webpack_require__(/*! ../error */ "./src/error.js");

var _cookies = __webpack_require__(/*! ../utils/cookies */ "./src/utils/cookies.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var PAGE_SIZE = 100;

var Module = function () {
    function Module() {
        (0, _classCallCheck3.default)(this, Module);
    }

    (0, _createClass3.default)(Module, [{
        key: 'get_items',
        value: function () {
            var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(current_page, type) {
                var res;
                return _regenerator2.default.wrap(function _callee$(_context) {
                    while (1) {
                        switch (_context.prev = _context.next) {
                            case 0:
                                _context.next = 2;
                                return $.ajax('https://xiangqing.wangpu.taobao.com/item/ajax/ItemList.do?_input_charset=utf-8&online=' + type + '&importantItem=0&pageSize=' + PAGE_SIZE + '&currentPage=' + current_page, {
                                    dataType: 'json'
                                });

                            case 2:
                                res = _context.sent;

                                if (!res.error) {
                                    _context.next = 7;
                                    break;
                                }

                                throw new _error.AjaxError(res.msg);

                            case 7:
                                if (!(res.url && res.url.indexOf('/item/ajax/ItemList.do/_____tmd_____/punish') > -1)) {
                                    _context.next = 11;
                                    break;
                                }

                                throw new _error.YanZhengMaError('需要验证');

                            case 11:
                                return _context.abrupt('return', res.data);

                            case 12:
                            case 'end':
                                return _context.stop();
                        }
                    }
                }, _callee, this);
            }));

            function get_items(_x, _x2) {
                return _ref.apply(this, arguments);
            }

            return get_items;
        }()
    }, {
        key: 'get_items_by_type',
        value: function () {
            var _ref2 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(type) {
                var items, _ref3, totalPage, promises, i, items_in_pages;

                return _regenerator2.default.wrap(function _callee2$(_context2) {
                    while (1) {
                        switch (_context2.prev = _context2.next) {
                            case 0:
                                items = [];
                                _context2.next = 3;
                                return this.get_items(1, type);

                            case 3:
                                _ref3 = _context2.sent;
                                totalPage = _ref3.totalPage;
                                promises = [];

                                for (i = 1; i <= totalPage; i++) {
                                    promises.push(this.get_items(i, type));
                                }
                                _context2.next = 9;
                                return _promise2.default.all(promises);

                            case 9:
                                items_in_pages = _context2.sent;

                                items_in_pages.forEach(function (items_in_one_page) {
                                    items.push.apply(items, (0, _toConsumableArray3.default)(items_in_one_page.itemList));
                                });
                                return _context2.abrupt('return', items);

                            case 12:
                            case 'end':
                                return _context2.stop();
                        }
                    }
                }, _callee2, this);
            }));

            function get_items_by_type(_x3) {
                return _ref2.apply(this, arguments);
            }

            return get_items_by_type;
        }()
    }, {
        key: 'get_all_category',
        value: function () {
            var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3() {
                var cookie, _tb_token_, cats;

                return _regenerator2.default.wrap(function _callee3$(_context3) {
                    while (1) {
                        switch (_context3.prev = _context3.next) {
                            case 0:
                                _context3.next = 2;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://sucai.wangpu.taobao.com',
                                    name: '_tb_token_'
                                });

                            case 2:
                                cookie = _context3.sent;
                                _tb_token_ = cookie.value;
                                _context3.next = 6;
                                return $.ajax('https://tadget.taobao.com/redaction/redaction/json.json?cmd=json_dirTree_query&count=true&_input_charset=utf-8&_tb_token_=' + _tb_token_, {
                                    dataType: 'json'
                                });

                            case 6:
                                cats = _context3.sent;

                                if (!cats.success) {
                                    _context3.next = 11;
                                    break;
                                }

                                return _context3.abrupt('return', cats.module);

                            case 11:
                                throw new _error.AjaxError(cats.message);

                            case 12:
                            case 'end':
                                return _context3.stop();
                        }
                    }
                }, _callee3, this);
            }));

            function get_all_category() {
                return _ref4.apply(this, arguments);
            }

            return get_all_category;
        }()
    }, {
        key: 'create_category',
        value: function () {
            var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(name, dir_id) {
                var cookie, _tb_token_, cat;

                return _regenerator2.default.wrap(function _callee4$(_context4) {
                    while (1) {
                        switch (_context4.prev = _context4.next) {
                            case 0:
                                _context4.next = 2;
                                return (0, _cookies.get_cookie)({
                                    url: 'https://sucai.wangpu.taobao.com',
                                    name: '_tb_token_'
                                });

                            case 2:
                                cookie = _context4.sent;
                                _tb_token_ = cookie.value;
                                _context4.next = 6;
                                return $.ajax('https://tadget.taobao.com/redaction/redaction/json.json?cmd=json_add_dir&_input_charset=utf-8&dir_id=' + dir_id + '&name=' + name + '&_tb_token_=' + _tb_token_, {
                                    dataType: 'json'
                                });

                            case 6:
                                cat = _context4.sent;

                                if (!cat.success) {
                                    _context4.next = 11;
                                    break;
                                }

                                return _context4.abrupt('return', cat.module);

                            case 11:
                                throw new _error.AjaxError(cat.message);

                            case 12:
                            case 'end':
                                return _context4.stop();
                        }
                    }
                }, _callee4, this);
            }));

            function create_category(_x4, _x5) {
                return _ref5.apply(this, arguments);
            }

            return create_category;
        }()
    }, {
        key: 'get_category_id_by_dxm',
        value: function () {
            var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(name) {
                var name_ws, all_cats, dxm_cat, to_mark_id, dxm_dir, dxm_dir_id, to_mark_dir, _dxm_dir_id, to_mark_cat, _to_mark_dir;

                return _regenerator2.default.wrap(function _callee5$(_context5) {
                    while (1) {
                        switch (_context5.prev = _context5.next) {
                            case 0:
                                name_ws = name + '(\u52FF\u5220)';
                                _context5.next = 3;
                                return this.get_all_category();

                            case 3:
                                all_cats = _context5.sent;
                                dxm_cat = all_cats.dirs.children.find(function (o) {
                                    return o.name === '店小美(勿删)';
                                });
                                to_mark_id = '';

                                if (dxm_cat) {
                                    _context5.next = 17;
                                    break;
                                }

                                _context5.next = 9;
                                return this.create_category('店小美(勿删)', 0);

                            case 9:
                                dxm_dir = _context5.sent;
                                dxm_dir_id = dxm_dir.pictureCategoryId;
                                _context5.next = 13;
                                return this.create_category(name_ws, dxm_dir_id);

                            case 13:
                                to_mark_dir = _context5.sent;

                                to_mark_id = to_mark_dir.pictureCategoryId;
                                _context5.next = 27;
                                break;

                            case 17:
                                _dxm_dir_id = dxm_cat.id;
                                to_mark_cat = dxm_cat.children.find(function (o) {
                                    return o.name === name_ws;
                                });

                                if (to_mark_cat) {
                                    _context5.next = 26;
                                    break;
                                }

                                _context5.next = 22;
                                return this.create_category(name_ws, _dxm_dir_id);

                            case 22:
                                _to_mark_dir = _context5.sent;

                                to_mark_id = _to_mark_dir.pictureCategoryId;
                                _context5.next = 27;
                                break;

                            case 26:
                                to_mark_id = to_mark_cat.id;

                            case 27:
                                return _context5.abrupt('return', to_mark_id);

                            case 28:
                            case 'end':
                                return _context5.stop();
                        }
                    }
                }, _callee5, this);
            }));

            function get_category_id_by_dxm(_x6) {
                return _ref6.apply(this, arguments);
            }

            return get_category_id_by_dxm;
        }()
    }, {
        key: 'upload_image',
        value: function () {
            var _ref7 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6(src, dir_id) {
                var blob, name, file, formData, upload_res;
                return _regenerator2.default.wrap(function _callee6$(_context6) {
                    while (1) {
                        switch (_context6.prev = _context6.next) {
                            case 0:
                                _context6.next = 2;
                                return $.ajax(src, {
                                    xhrFields: {
                                        responseType: 'blob'
                                    }
                                });

                            case 2:
                                blob = _context6.sent;
                                name = src.split('/').pop();
                                file = new File([blob], name, { type: blob.type });
                                formData = new FormData();

                                formData.append('file', file);
                                formData.append('name', name);
                                _context6.next = 10;
                                return $.ajax('https://stream-upload.taobao.com/api/upload.api?appkey=tu&folderId=' + dir_id + '&watermark=false&autoCompress=false&_input_charset=utf-8', {
                                    dataType: 'json',
                                    data: formData,
                                    type: 'POST',
                                    cache: false,
                                    processData: false,
                                    contentType: false
                                });

                            case 10:
                                upload_res = _context6.sent;

                                if (upload_res.success) {
                                    _context6.next = 13;
                                    break;
                                }

                                throw new _error.AjaxError(upload_res.message);

                            case 13:
                                return _context6.abrupt('return', upload_res.object);

                            case 14:
                            case 'end':
                                return _context6.stop();
                        }
                    }
                }, _callee6, this);
            }));

            function upload_image(_x7, _x8) {
                return _ref7.apply(this, arguments);
            }

            return upload_image;
        }()
    }]);
    return Module;
}();

exports.default = Module;

/***/ }),

/***/ "./src/utils/cookies.js":
/*!******************************!*\
  !*** ./src/utils/cookies.js ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.get_cookie = undefined;

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var get_cookie = function get_cookie(_ref) {
    var url = _ref.url,
        name = _ref.name,
        storeId = _ref.storeId;

    return new _promise2.default(function (resolve, reject) {
        chrome.cookies.get({ url: url, name: name, storeId: storeId }, function (cookie) {
            if (cookie) {
                resolve(cookie);
            } else {
                reject(new Error('获取不到' + url + '下的' + name + '对应的cookie'));
            }
        });
    });
};
exports.get_cookie = get_cookie;

/***/ })

},[["./src/js/background.js","runtime","vendor"]]]);