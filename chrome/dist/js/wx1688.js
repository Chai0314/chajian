(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["wx1688"],{

/***/ "./src/js/loading.js":
/*!***************************!*\
  !*** ./src/js/loading.js ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
    value: true
});

exports.default = function ($) {
    $.fn.loading = function (options) {
        var $this = $(this);
        var _this = this;
        return this.each(function () {
            var loadingPosition = '';
            var defaultProp = {
                direction: 'column', //方向，column纵向   row 横向
                animateIn: 'fadeInNoTransform', //进入类型
                title: '请稍等...', //显示什么内容
                name: 'loadingName', //loading的data-name的属性值  用于删除loading需要的参数
                type: 'origin', //pic   origin  
                discription: '这是一个描述', //loading的描述
                titleColor: 'rgba(255,255,255,0.7)', //title文本颜色
                discColor: 'rgba(255,255,255,0.7)', //disc文本颜色
                loadingWidth: 260, //中间的背景宽度width
                loadingBg: 'rgba(0, 0, 0, 0.6)', //中间的背景色
                borderRadius: 12, //中间的背景色的borderRadius
                loadingMaskBg: 'transparent', //背景遮罩层颜色
                zIndex: 1000001, //层级

                // 这是圆形旋转的loading样式  
                originDivWidth: 60, //loadingDiv的width
                originDivHeight: 60, //loadingDiv的Height

                originWidth: 8, //小圆点width
                originHeight: 8, //小圆点Height
                originBg: '#fefefe', //小圆点背景色
                smallLoading: false, //显示小的loading

                // 这是图片的样式   (pic)
                imgSrc: 'http://www.daiwei.org/index/images/logo/dw.png', //默认的图片地址
                imgDivWidth: 80, //imgDiv的width
                imgDivHeight: 80, //imgDiv的Height

                flexCenter: false, //是否用flex布局让loading-div垂直水平居中
                flexDirection: 'row', //row column  flex的方向   横向 和 纵向				
                mustRelative: false //$this是否规定relative
            };

            var opt = $.extend(defaultProp, options || {});

            //根据用户是针对body还是元素  设置对应的定位方式
            if ($this.selector == 'body') {
                loadingPosition = 'fixed';
            } else if (opt.mustRelative) {
                $this.css({
                    position: 'relative'
                });
                loadingPosition = 'absolute';
            } else {
                loadingPosition = 'absolute';
            }

            defaultProp._showOriginLoading = function () {
                var smallLoadingMargin = opt.smallLoading ? 0 : '-10px';
                if (opt.direction == 'row') {
                    smallLoadingMargin = '-6px';
                }

                //悬浮层
                _this.cpt_loading_mask = $('<div class="cpt-loading-mask animated ' + opt.animateIn + ' ' + opt.direction + '" data-name="' + opt.name + '"></div>').css({
                    'background': opt.loadingMaskBg,
                    'z-index': opt.zIndex,
                    'position': loadingPosition
                }).appendTo($this);

                //中间的显示层
                _this.div_loading = $('<div class="div-loading"></div>').css({
                    'background': opt.loadingBg,
                    'width': opt.loadingWidth,
                    'height': opt.loadingHeight,
                    '-webkit-border-radius': opt.borderRadius,
                    '-moz-border-radius': opt.borderRadius,
                    'border-radius': opt.borderRadius
                }).appendTo(_this.cpt_loading_mask);

                if (opt.flexCenter) {
                    _this.div_loading.css({
                        "display": "flex",
                        "-webkit-flex-direction": opt.flexDirection,
                        "flex-direction": opt.flexDirection,
                        "-webkit-align-items": "center",
                        "align-items": "center",
                        "-webkit-justify-content": "center",
                        "justify-content": "center"
                    });
                }

                //loading标题
                _this.loading_title = $('<p class="loading-title txt-textOneRow"></p>').css({
                    color: opt.titleColor
                }).html(opt.title).appendTo(_this.div_loading);

                //loading中间的内容  可以是图片或者转动的小圆球
                _this.loading = $('<div class="loading ' + opt.type + '"></div>').css({
                    'width': opt.originDivWidth,
                    'height': opt.originDivHeight
                }).appendTo(_this.div_loading);

                //描述
                _this.loading_discription = $('<p class="loading-discription txt-textOneRow"></p>').css({
                    color: opt.discColor
                }).html(opt.discription).appendTo(_this.div_loading);

                if (opt.type == 'origin') {
                    _this.loadingOrigin = $('<div class="div-loadingOrigin"><span></span></div><div class="div-loadingOrigin"><span></span></div><div class="div_loadingOrigin"><span></span></div><div class="div_loadingOrigin"><span></span></div><div class="div_loadingOrigin"><span></span></div>').appendTo(_this.loading);
                    _this.loadingOrigin.children().css({
                        "margin-top": smallLoadingMargin,
                        "margin-left": smallLoadingMargin,
                        "width": opt.originWidth,
                        "height": opt.originHeight,
                        "background": opt.originBg
                    });
                }

                if (opt.type == 'pic') {
                    _this.loadingPic = $('<img src="' + opt.imgSrc + '" alt="loading" />').appendTo(_this.loading);
                }

                //关闭事件冒泡  和默认的事件
                _this.cpt_loading_mask.on('touchstart touchend touchmove click', function (e) {
                    e.stopPropagation();
                    e.preventDefault();
                });
            };
            defaultProp._createLoading = function () {
                //不能生成两个loading data-name 一样的loading
                if ($(".cpt-loading-mask[data-name=" + opt.name + "]").length > 0) {
                    // console.error('loading mask cant has same date-name('+opt.name+'), you cant set "date-name" prop when you create it');
                    return;
                }

                defaultProp._showOriginLoading();
            };
            defaultProp._createLoading();
        });
    };
};

/***/ }),

/***/ "./src/js/wx1688.js":
/*!**************************!*\
  !*** ./src/js/wx1688.js ***!
  \**************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

var _keys = __webpack_require__(/*! babel-runtime/core-js/object/keys */ "./node_modules/babel-runtime/core-js/object/keys.js");

var _keys2 = _interopRequireDefault(_keys);

var _typeof2 = __webpack_require__(/*! babel-runtime/helpers/typeof */ "./node_modules/babel-runtime/helpers/typeof.js");

var _typeof3 = _interopRequireDefault(_typeof2);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var _classCallCheck2 = __webpack_require__(/*! babel-runtime/helpers/classCallCheck */ "./node_modules/babel-runtime/helpers/classCallCheck.js");

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = __webpack_require__(/*! babel-runtime/helpers/createClass */ "./node_modules/babel-runtime/helpers/createClass.js");

var _createClass3 = _interopRequireDefault(_createClass2);

var _jquery = __webpack_require__(/*! jquery */ "jquery");

var _jquery2 = _interopRequireDefault(_jquery);

var _loading = __webpack_require__(/*! ./loading */ "./src/js/loading.js");

var _loading2 = _interopRequireDefault(_loading);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

/*
 * @Description: 1688无线首页装修
 * @Author: zhangjm
 * @Date: 2019-10-08 10:06:02
 * @LastEditTime: 2019-12-09 19:50:01
 * @LastEditors: zhangjm
 */
(0, _loading2.default)(_jquery2.default); //jQuery插件

//通知background content_type准备好了
chrome.runtime.sendMessage({
    op: 'page_loaded'
}, afterLoaded);

_jquery2.default.ajaxSetup({
    crossDomain: false,
    cache: false,
    dataType: "json"
});

var hasInit = false;
var pageId = null;

var AJAX_APPLYTPL_URL = '/page/applyTpl.json';
var AJAX_REMOVE_MODULE = '/wireless/removeModule';
var AJAX_ADD_MODULE = '/wireless/addModule';
var AJAX_SAVE_MODULE = '/wireless/saveModule';

//loading插件

var Loading = function () {
    function Loading(props) {
        (0, _classCallCheck3.default)(this, Loading);

        this.create_loading(props);
    }

    (0, _createClass3.default)(Loading, [{
        key: 'create_loading',
        value: function create_loading(msg) {
            var msg = msg || '正在处理，请不要乱动页面';
            (0, _jquery2.default)('body').loading({
                loadingWidth: 360,
                name: 'test',
                discription: msg,
                direction: 'column',
                type: 'origin',
                // originBg:'#71EA71',
                originDivWidth: 150,
                originDivHeight: 150,
                originWidth: 16,
                originHeight: 16,
                smallLoading: false,
                loadingMaskBg: 'rgba(0,0,0,0.2)'
            });
        }
    }, {
        key: 'update',
        value: function update(msg) {
            (0, _jquery2.default)(".cpt-loading-mask .loading-discription").text(msg);
        }
    }, {
        key: 'remove',
        value: function remove(loadingName) {
            var loadingName = loadingName || '';
            if (loadingName == '') {
                (0, _jquery2.default)(".cpt-loading-mask").remove();
            } else {
                var name = loadingName || 'loadingName';
                (0, _jquery2.default)(".cpt-loading-mask[data-name=" + name + "]").remove();
            }
        }
    }]);
    return Loading;
}();

/********************************* 功能函数 ********************************/
/**
 * 获取globaldata；
 * @returns {Object}
 */


function getInitialData() {
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.innerHTML = 'document.body.setAttribute(\'data\',JSON.stringify(window.data));';
    document.body.appendChild(script);
    document.body.removeChild(script);
    var globalData = document.body.getAttribute('data');
    try {
        var globalData = decodeURIComponent(globalData);
        return JSON.parse(globalData);
    } catch (e) {
        return JSON.parse(globalData);
    }
}

/**
 * 二次封装ajax
 * @param {String} url
 * @param {Object} [setting]
 * @param {Boolean} [check]
 */
var ajax = function ajax(url) {
    var setting = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var check = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;

    var tryCount = 0,
        retryLimit = 10;
    return new _promise2.default(function (resolve, reject) {
        var opts = _jquery2.default.extend({}, setting, {
            success: function success(data) {
                if (check) {
                    if (data.success) {
                        resolve(data.result);
                    } else {
                        try_again.call(this, data);
                    }
                } else {
                    resolve(data);
                }
            },
            error: function error(xhr, textStatus, errorThrown) {
                try_again.call(this, errorThrown);
            }
        });
        _jquery2.default.ajax(url, opts);

        function try_again(err) {
            var _this = this;

            setTimeout(function () {
                tryCount++;
                if (tryCount <= retryLimit) {
                    _jquery2.default.ajax(_this);
                } else {
                    console.log("重试超过10次");
                    reject(err);
                }
            }, 2000);
        }
    });
};

var ajaxProxyCsrf = function () {
    var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(url, settings) {
        var _ref2, token, data, strArr;

        return _regenerator2.default.wrap(function _callee$(_context) {
            while (1) {
                switch (_context.prev = _context.next) {
                    case 0:
                        _context.next = 2;
                        return ajax('/csrf/ajax', {}, false);

                    case 2:
                        _ref2 = _context.sent;
                        token = _ref2.token;
                        data = settings.data;
                        strArr = [];

                        if (data && (typeof data === 'undefined' ? 'undefined' : (0, _typeof3.default)(data)) === 'object') {
                            (0, _keys2.default)(data).forEach(function (key) {
                                if ((0, _typeof3.default)(data[key]) === 'object') {
                                    strArr.push(key + '=' + encodeURIComponent((0, _stringify2.default)(data[key])));
                                } else {
                                    strArr.push(key + '=' + encodeURI(data[key]));
                                }
                            });
                        }
                        strArr.push('csrf_token=' + token);
                        _context.next = 10;
                        return ajax(url, _jquery2.default.extend({}, settings, {
                            data: strArr.join('&')
                        }));

                    case 10:
                        return _context.abrupt('return', _context.sent);

                    case 11:
                    case 'end':
                        return _context.stop();
                }
            }
        }, _callee, undefined);
    }));

    return function ajaxProxyCsrf(_x3, _x4) {
        return _ref.apply(this, arguments);
    };
}();

var editorMain = function () {
    var _ref3 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(data) {
        var loading, initialData, removeModules, addModules, i;
        return _regenerator2.default.wrap(function _callee4$(_context4) {
            while (1) {
                switch (_context4.prev = _context4.next) {
                    case 0:
                        loading = new Loading('正在初始化');
                        initialData = getInitialData(); //首页初始数据

                        pageId = initialData.baseInfo.pageId;

                        removeModules = function () {
                            var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(modules) {
                                var modulesData, index;
                                return _regenerator2.default.wrap(function _callee2$(_context2) {
                                    while (1) {
                                        switch (_context2.prev = _context2.next) {
                                            case 0:
                                                modulesData = modules.map(function (_ref5) {
                                                    var widgetId = _ref5.widgetId;
                                                    return { widgetId: widgetId, pageId: pageId };
                                                });
                                                index = 0;

                                            case 2:
                                                if (!(index < modulesData.length)) {
                                                    _context2.next = 8;
                                                    break;
                                                }

                                                _context2.next = 5;
                                                return ajaxProxyCsrf(AJAX_REMOVE_MODULE, {
                                                    type: 'post',
                                                    data: modulesData[index]
                                                });

                                            case 5:
                                                index += 1;
                                                _context2.next = 2;
                                                break;

                                            case 8:
                                            case 'end':
                                                return _context2.stop();
                                        }
                                    }
                                }, _callee2, undefined);
                            }));

                            return function removeModules(_x6) {
                                return _ref4.apply(this, arguments);
                            };
                        }();

                        addModules = function () {
                            var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3(tpData) {
                                var index, module_type, _initialData$pageData, widgetId, moduleName, backgroundSelect, componentId, _ref7, _widgetId, _moduleName;

                                return _regenerator2.default.wrap(function _callee3$(_context3) {
                                    while (1) {
                                        switch (_context3.prev = _context3.next) {
                                            case 0:
                                                index = 0;

                                            case 1:
                                                if (!(index < tpData.length)) {
                                                    _context3.next = 23;
                                                    break;
                                                }

                                                //  默认认为第一个是店招
                                                module_type = tpData[index].module_type;

                                                if (!(module_type === 'dianzhao')) {
                                                    _context3.next = 10;
                                                    break;
                                                }

                                                loading.update('正在设置店招');
                                                _initialData$pageData = initialData.pageData.headList.find(function (item) {
                                                    return item.componentId === 3401;
                                                }), widgetId = _initialData$pageData.widgetId, moduleName = _initialData$pageData.moduleName, backgroundSelect = _initialData$pageData.moduleData.backgroundSelect;
                                                _context3.next = 8;
                                                return ajaxProxyCsrf(AJAX_SAVE_MODULE, {
                                                    type: 'post',
                                                    data: {
                                                        jsonParams: {
                                                            backgroundSelect: _jquery2.default.extend({}, backgroundSelect, tpData[index].moduleData.backgroundSelect)
                                                        },
                                                        widgetId: widgetId,
                                                        moduleName: moduleName,
                                                        pageId: pageId
                                                    }
                                                });

                                            case 8:
                                                _context3.next = 20;
                                                break;

                                            case 10:
                                                loading.update('正在设置第' + index + '个模块');
                                                componentId = null;

                                                if (module_type === 'lunbo') {
                                                    componentId = 1713;
                                                } else {
                                                    componentId = 1736;
                                                }
                                                _context3.next = 15;
                                                return ajaxProxyCsrf(AJAX_ADD_MODULE, {
                                                    type: 'post',
                                                    data: { index: index - 1 < 0 ? 0 : index - 1, componentId: componentId, pageId: pageId }
                                                });

                                            case 15:
                                                _ref7 = _context3.sent;
                                                _widgetId = _ref7.widgetId;
                                                _moduleName = _ref7.moduleName;
                                                _context3.next = 20;
                                                return ajaxProxyCsrf(AJAX_SAVE_MODULE, {
                                                    type: 'post',
                                                    data: {
                                                        jsonParams: tpData[index].moduleData,
                                                        widgetId: _widgetId,
                                                        moduleName: _moduleName,
                                                        pageId: pageId
                                                    }
                                                });

                                            case 20:

                                                index += 1;
                                                _context3.next = 1;
                                                break;

                                            case 23:
                                            case 'end':
                                                return _context3.stop();
                                        }
                                    }
                                }, _callee3, undefined);
                            }));

                            return function addModules(_x7) {
                                return _ref6.apply(this, arguments);
                            };
                        }();

                        hasInit = window.localStorage.getItem('hasInit');

                        if (hasInit) {
                            _context4.next = 13;
                            break;
                        }

                        _context4.next = 9;
                        return ajaxProxyCsrf(AJAX_APPLYTPL_URL, {
                            type: 'post',
                            data: {
                                pageId: pageId,
                                pageName: "智能旺铺",
                                templateKey: 1,
                                templateType: "system"
                            }
                        });

                    case 9:
                        window.localStorage.setItem('hasInit', true);
                        location.reload();
                        _context4.next = 14;
                        break;

                    case 13:
                        window.localStorage.removeItem('hasInit');

                    case 14:
                        _context4.next = 16;
                        return removeModules(initialData.pageData.moduleList);

                    case 16:
                        _context4.next = 18;
                        return addModules(data.module_infos);

                    case 18:
                        i = 3;

                    case 19:
                        if (!(i > 0)) {
                            _context4.next = 26;
                            break;
                        }

                        loading.update('模板更新成功，' + i + '秒后页面将刷新');
                        _context4.next = 23;
                        return new _promise2.default(function (resolve) {
                            setTimeout(function () {
                                resolve();
                            }, 1000);
                        });

                    case 23:
                        i--;
                        _context4.next = 19;
                        break;

                    case 26:
                        chrome.runtime.sendMessage({
                            op: "unwork_tab_in_window"
                        });
                        window.location.reload();

                    case 28:
                    case 'end':
                        return _context4.stop();
                }
            }
        }, _callee4, undefined);
    }));

    return function editorMain(_x5) {
        return _ref3.apply(this, arguments);
    };
}();

function afterLoaded(request) {
    if (location.host === 'wuxian.1688.com') {
        if (request.op === "wx_1688_home_design") {
            var pageData = JSON.parse(document.getElementById('alisitedata').getAttribute('data-alisitedata'));
            if (pageData.alisitecontext.loginId !== request.data.nick) {
                alert('您的美图王授权账号和旺铺账号不匹配，请退出旺铺当前账号并使用美图王授权账号登陆旺铺, 然后重新发布');
                chrome.runtime.sendMessage({
                    op: "unwork_tab_in_window"
                });
                return;
            }
            var onLinePage = pageData.draftPagesData.find(function (o) {
                return o.isOnline;
            });
            var editor_url = onLinePage.designUrl;
            window.open(editor_url, '_self');
        }
    } else if (location.host === 'mobiledesign.1688.com') {
        if (request.op === "wx_1688_home_design") {
            editorMain(request.data);
        }
    } else if (location.host === 'work.1688.com') {
        chrome.runtime.sendMessage({
            op: "redirect_to_wangpu"
        });
    }
}

/***/ }),

/***/ "jquery":
/*!*************************!*\
  !*** external "jQuery" ***!
  \*************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = jQuery;

/***/ })

},[["./src/js/wx1688.js","runtime","vendor"]]]);