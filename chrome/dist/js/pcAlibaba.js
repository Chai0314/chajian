(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["pcAlibaba"],{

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

/***/ "./src/js/pcAlibaba.js":
/*!*****************************!*\
  !*** ./src/js/pcAlibaba.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _typeof2 = __webpack_require__(/*! babel-runtime/helpers/typeof */ "./node_modules/babel-runtime/helpers/typeof.js");

var _typeof3 = _interopRequireDefault(_typeof2);

var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

var _keys = __webpack_require__(/*! babel-runtime/core-js/object/keys */ "./node_modules/babel-runtime/core-js/object/keys.js");

var _keys2 = _interopRequireDefault(_keys);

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

var afterLoaded = function () {
    var _ref18 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee14(request) {
        var objData, mid, resut, url;
        return _regenerator2.default.wrap(function _callee14$(_context14) {
            while (1) {
                switch (_context14.prev = _context14.next) {
                    case 0:
                        if (!(location.host === 'siteadmin.alibaba.com')) {
                            _context14.next = 20;
                            break;
                        }

                        if (!(location.pathname.indexOf('/admin.htm') > -1)) {
                            _context14.next = 17;
                            break;
                        }

                        objData = getCookie('xman_us_t');
                        mid = objData.x_lid;

                        if (request.data) {
                            _context14.next = 7;
                            break;
                        }

                        chrome.runtime.sendMessage({
                            op: "unwork_tab_in_window"
                        });
                        return _context14.abrupt('return');

                    case 7:
                        if (!(mid !== request.data.nick)) {
                            _context14.next = 11;
                            break;
                        }

                        alert('您的美图王授权账号和国际站账号不匹配，请退出国际站账号并使用美图王授权账号登陆国际站, 然后重新发布');
                        chrome.runtime.sendMessage({
                            op: "unwork_tab_in_window"
                        });
                        return _context14.abrupt('return');

                    case 11:
                        _context14.next = 13;
                        return get_home_data();

                    case 13:
                        resut = _context14.sent;

                        if (resut.currentPageId) {
                            url = '';

                            if (request.op === "pc_alibaba_home_design") {
                                url = 'https://siteadmin.alibaba.com/decorate.htm?spm=a2700.siteadmin.0.0.1cc6102ammLzF2&pageId=' + resut.currentPageId;
                            } else if (request.op === "wx_alibaba_home_design") {
                                url = 'https://siteadmin.alibaba.com/wireless/decorate.htm?pageId=' + (resut.currentPageId + 1);
                            }
                            window.open(url, '_self');
                        } else {
                            alert('请先创建一个装修页面，在去美图王重新点击发布');
                            chrome.runtime.sendMessage({
                                op: "unwork_tab_in_window"
                            });
                        }
                        _context14.next = 18;
                        break;

                    case 17:
                        if (location.pathname === '/decorate.htm') {
                            if (request.op === "pc_alibaba_home_design") {
                                new Pc_home_design({
                                    data: request.data
                                });
                            }
                        } else if (location.pathname === '/wireless/decorate.htm') {
                            if (request.op === "wx_alibaba_home_design") {
                                new Wx_home_design({
                                    data: request.data
                                });
                            }
                        } else {
                            chrome.runtime.sendMessage({
                                op: "redirect_to_wangpu"
                            });
                        }

                    case 18:
                        _context14.next = 21;
                        break;

                    case 20:
                        if (location.host === 'www.alibaba.com') {
                            chrome.runtime.sendMessage({
                                op: "redirect_to_wangpu"
                            });
                        }

                    case 21:
                    case 'end':
                        return _context14.stop();
                }
            }
        }, _callee14, this);
    }));

    return function afterLoaded(_x4) {
        return _ref18.apply(this, arguments);
    };
}();

/********************************* 功能函数 ********************************/

/**
 * 获取globaldata；
 * @returns {any}
 */


var ajax_wx_delete_module = function () {
    var _ref20 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee15(cToken, widgetId, pageId) {
        var tokenObj, url;
        return _regenerator2.default.wrap(function _callee15$(_context15) {
            while (1) {
                switch (_context15.prev = _context15.next) {
                    case 0:
                        _context15.next = 2;
                        return ajax_csrf({});

                    case 2:
                        tokenObj = _context15.sent;
                        url = 'removeModule?&cToken=' + cToken + '&csrf_token=' + tokenObj.token + '&widgetId=' + widgetId + '&pageId=' + pageId;
                        return _context15.abrupt('return', ajax(url, {
                            type: "post"
                        }));

                    case 5:
                    case 'end':
                        return _context15.stop();
                }
            }
        }, _callee15, this);
    }));

    return function ajax_wx_delete_module(_x5, _x6, _x7) {
        return _ref20.apply(this, arguments);
    };
}();

/**
 * 添加模块
 * @param {object} json
 */


var ajax_pc_add_module = function () {
    var _ref21 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee16(json) {
        var _ref22, token, objData, url;

        return _regenerator2.default.wrap(function _callee16$(_context16) {
            while (1) {
                switch (_context16.prev = _context16.next) {
                    case 0:
                        _context16.next = 2;
                        return ajax_csrf({});

                    case 2:
                        _ref22 = _context16.sent;
                        token = _ref22.token;
                        objData = getCookie('xman_us_t');
                        url = 'add_module?&cToken=' + objData.ctoken + '&csrf_token=' + token;
                        return _context16.abrupt('return', ajax(url, {
                            type: 'post',
                            data: json
                        }));

                    case 7:
                    case 'end':
                        return _context16.stop();
                }
            }
        }, _callee16, this);
    }));

    return function ajax_pc_add_module(_x8) {
        return _ref21.apply(this, arguments);
    };
}();

var ajax_wx_add_module = function () {
    var _ref23 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee17(json) {
        var _ref24, token, objData, url;

        return _regenerator2.default.wrap(function _callee17$(_context17) {
            while (1) {
                switch (_context17.prev = _context17.next) {
                    case 0:
                        _context17.next = 2;
                        return ajax_csrf({});

                    case 2:
                        _ref24 = _context17.sent;
                        token = _ref24.token;
                        objData = getCookie('xman_us_t');
                        url = 'addModule?&cToken=' + objData.ctoken + '&csrf_token=' + token + '&componentId=' + json.componentId + '&index=' + json.index + '&pageId=' + json.pageId;
                        return _context17.abrupt('return', ajax(url, {
                            type: 'post'
                        }));

                    case 7:
                    case 'end':
                        return _context17.stop();
                }
            }
        }, _callee17, this);
    }));

    return function ajax_wx_add_module(_x9) {
        return _ref23.apply(this, arguments);
    };
}();
/**
 * 保存模块
*/


var ajax_save_module = function () {
    var _ref25 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee18(json, type) {
        var _ref26, token, objData, url;

        return _regenerator2.default.wrap(function _callee18$(_context18) {
            while (1) {
                switch (_context18.prev = _context18.next) {
                    case 0:
                        _context18.next = 2;
                        return ajax_csrf({});

                    case 2:
                        _ref26 = _context18.sent;
                        token = _ref26.token;
                        objData = getCookie('xman_us_t');
                        url = type === 'pc' ? 'save_module?&cToken=' + objData.ctoken + '&csrf_token=' + token : 'saveModule?&cToken=' + objData.ctoken + '&csrf_token=' + token;
                        return _context18.abrupt('return', ajax(url, {
                            type: 'post',
                            data: json
                        }));

                    case 7:
                    case 'end':
                        return _context18.stop();
                }
            }
        }, _callee18, this);
    }));

    return function ajax_save_module(_x10, _x11) {
        return _ref25.apply(this, arguments);
    };
}();
/**
 * 页面主题色
 */


var ajax_set_theme_color = function () {
    var _ref27 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee19(json) {
        var _ref28, token, objData, url;

        return _regenerator2.default.wrap(function _callee19$(_context19) {
            while (1) {
                switch (_context19.prev = _context19.next) {
                    case 0:
                        _context19.next = 2;
                        return ajax_csrf({});

                    case 2:
                        _ref28 = _context19.sent;
                        token = _ref28.token;
                        objData = getCookie('xman_us_t');
                        url = 'set_theme_color?&cToken=' + objData.ctoken + '&csrf_token=' + token;
                        return _context19.abrupt('return', ajax(url, {
                            type: 'post',
                            data: json
                        }));

                    case 7:
                    case 'end':
                        return _context19.stop();
                }
            }
        }, _callee19, this);
    }));

    return function ajax_set_theme_color(_x12) {
        return _ref27.apply(this, arguments);
    };
}();

/**
 * 页面背景色
 */


var ajax_set_background = function () {
    var _ref29 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee20(json) {
        var _ref30, token, objData, url;

        return _regenerator2.default.wrap(function _callee20$(_context20) {
            while (1) {
                switch (_context20.prev = _context20.next) {
                    case 0:
                        _context20.next = 2;
                        return ajax_csrf({});

                    case 2:
                        _ref30 = _context20.sent;
                        token = _ref30.token;
                        objData = getCookie('xman_us_t');
                        url = 'set_background?&cToken=' + objData.ctoken + '&csrf_token=' + token;
                        return _context20.abrupt('return', ajax(url, {
                            type: 'post',
                            data: json
                        }));

                    case 7:
                    case 'end':
                        return _context20.stop();
                }
            }
        }, _callee20, this);
    }));

    return function ajax_set_background(_x13) {
        return _ref29.apply(this, arguments);
    };
}();

/**
 * pc模块链接热区
 */


var _jquery = __webpack_require__(/*! jquery */ "jquery");

var _jquery2 = _interopRequireDefault(_jquery);

var _loading = __webpack_require__(/*! ./loading */ "./src/js/loading.js");

var _loading2 = _interopRequireDefault(_loading);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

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

var get_page_type = function () {
    var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(cToken) {
        var dataObj, obj, result;
        return _regenerator2.default.wrap(function _callee$(_context) {
            while (1) {
                switch (_context.prev = _context.next) {
                    case 0:
                        dataObj = {
                            cToken: cToken
                        };
                        _context.next = 3;
                        return ajax_get_pageType(dataObj);

                    case 3:
                        obj = _context.sent;
                        result = obj.find(function (item) {
                            return item.title === "首页";
                        });

                        if (!result) {
                            _context.next = 9;
                            break;
                        }

                        return _context.abrupt('return', result);

                    case 9:
                        alert('未查询到有首页信息');
                        return _context.abrupt('return');

                    case 11:
                    case 'end':
                        return _context.stop();
                }
            }
        }, _callee, undefined);
    }));

    return function get_page_type(_x) {
        return _ref.apply(this, arguments);
    };
}();
var get_home_data = function () {
    var _ref2 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2() {
        var objData, objPage, data, result;
        return _regenerator2.default.wrap(function _callee2$(_context2) {
            while (1) {
                switch (_context2.prev = _context2.next) {
                    case 0:
                        objData = getCookie('xman_us_t');
                        _context2.next = 3;
                        return get_page_type(objData.ctoken);

                    case 3:
                        objPage = _context2.sent;
                        data = {
                            cToken: objData.ctoken,
                            currentPage: 1,
                            pageSize: 10,
                            keyword: "",
                            pageType: objPage.pageType,
                            pageTemplateId: objPage.pageTemplateDetailId,
                            commonPageType: objPage.commonPageType
                        };
                        _context2.next = 7;
                        return ajax_get_lis(data);

                    case 7:
                        result = _context2.sent;

                        if (!(result.data.length > 1)) {
                            _context2.next = 12;
                            break;
                        }

                        return _context2.abrupt('return', result.data[result.data.length - 1]);

                    case 12:
                        return _context2.abrupt('return', result.data[0]);

                    case 13:
                    case 'end':
                        return _context2.stop();
                }
            }
        }, _callee2, undefined);
    }));

    return function get_home_data() {
        return _ref2.apply(this, arguments);
    };
}();

var Pc_home_design = function () {
    function Pc_home_design(props) {
        (0, _classCallCheck3.default)(this, Pc_home_design);

        this.tempData = props.data;
        this.init();
    }

    (0, _createClass3.default)(Pc_home_design, [{
        key: 'init',
        value: function () {
            var _ref3 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4() {
                var _this = this;

                return _regenerator2.default.wrap(function _callee4$(_context4) {
                    while (1) {
                        switch (_context4.prev = _context4.next) {
                            case 0:
                                this.loading = new Loading('正在初始化模块');
                                _context4.prev = 1;
                                _context4.next = 4;
                                return this.remove_module();

                            case 4:
                                _context4.next = 6;
                                return this.add_module();

                            case 6:
                                _context4.next = 8;
                                return this.set_theme();

                            case 8:
                                chrome.runtime.sendMessage({
                                    op: 'unwork_tab_in_window'
                                });
                                _context4.next = 11;
                                return (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3() {
                                    var i;
                                    return _regenerator2.default.wrap(function _callee3$(_context3) {
                                        while (1) {
                                            switch (_context3.prev = _context3.next) {
                                                case 0:
                                                    i = 3;

                                                case 1:
                                                    if (!(i > 0)) {
                                                        _context3.next = 8;
                                                        break;
                                                    }

                                                    _this.loading.update('模板更新成功，' + i + '秒后页面将刷新');
                                                    _context3.next = 5;
                                                    return new _promise2.default(function (resolve) {
                                                        setTimeout(function () {
                                                            resolve();
                                                        }, 1000);
                                                    });

                                                case 5:
                                                    i--;
                                                    _context3.next = 1;
                                                    break;

                                                case 8:
                                                case 'end':
                                                    return _context3.stop();
                                            }
                                        }
                                    }, _callee3, _this);
                                }))();

                            case 11:
                                window.location.reload();
                                _context4.next = 18;
                                break;

                            case 14:
                                _context4.prev = 14;
                                _context4.t0 = _context4['catch'](1);

                                console.log(_context4.t0);
                                return _context4.abrupt('return', _promise2.default.reject(_context4.t0));

                            case 18:
                            case 'end':
                                return _context4.stop();
                        }
                    }
                }, _callee4, this, [[1, 14]]);
            }));

            function init() {
                return _ref3.apply(this, arguments);
            }

            return init;
        }()
    }, {
        key: 'remove_module',
        value: function () {
            var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6() {
                var _this2 = this;

                var module_infos, dataObj, objData, pageId, otherList, objUse, copyObj, ids, dianzhaoId, moduleIds, deleteIds, formData, dianzhao;
                return _regenerator2.default.wrap(function _callee6$(_context6) {
                    while (1) {
                        switch (_context6.prev = _context6.next) {
                            case 0:
                                module_infos = this.tempData.module_infos;
                                dataObj = get_global_data();
                                objData = getCookie('xman_us_t');
                                pageId = parseURL(location.href).params.pageId;
                                otherList = dataObj.pageData.layout;
                                objUse = dataObj.pageData.components;
                                copyObj = _jquery2.default.extend(true, {}, objUse);

                                otherList.forEach(function (element) {
                                    delete copyObj[element.id];
                                });
                                ids = [];

                                otherList.forEach(function (element) {
                                    if (element.id.indexOf('container') > -1 && element.children.length != 0 && element.id.indexOf('ft') === -1) {
                                        if (element.children.length > 1) {
                                            for (var i = 0; i < element.children.length; i++) {
                                                ids.push(element.children[i]);
                                            }
                                        } else {
                                            ids.push(element.children[0]);
                                        }
                                    }
                                });
                                dianzhaoId = [];
                                moduleIds = [];

                                (0, _keys2.default)(copyObj).forEach(function (key) {
                                    if (copyObj[key].moduleTitle === '店招') {
                                        dianzhaoId.push(key);
                                    } else {
                                        if (copyObj[key].componentId === 120) {
                                            moduleIds.push(key);
                                        }
                                    }
                                });
                                deleteIds = [];
                                //过滤出店招的id ，店招不能删除

                                ids.forEach(function (ele) {
                                    if (ele !== dianzhaoId[0] && ele !== moduleIds[0]) {
                                        deleteIds.push(ele);
                                    }
                                });
                                deleteIds.forEach(function () {
                                    var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(item) {
                                        var tokenObj, data;
                                        return _regenerator2.default.wrap(function _callee5$(_context5) {
                                            while (1) {
                                                switch (_context5.prev = _context5.next) {
                                                    case 0:
                                                        _context5.next = 2;
                                                        return ajax_csrf({ token: objData.ctoken });

                                                    case 2:
                                                        tokenObj = _context5.sent;
                                                        data = {
                                                            instanceId: "undefined",
                                                            pageId: pageId,
                                                            widgetId: parseInt(item),
                                                            templateId: "undefined",
                                                            templateVersion: "undefined"
                                                        };

                                                        ajax_pc_delete_module(objData.ctoken, tokenObj.token, data);

                                                    case 5:
                                                    case 'end':
                                                        return _context5.stop();
                                                }
                                            }
                                        }, _callee5, _this2);
                                    }));

                                    return function (_x2) {
                                        return _ref6.apply(this, arguments);
                                    };
                                }());

                                if (!(dianzhaoId.length > 0)) {
                                    _context6.next = 22;
                                    break;
                                }

                                this.loading.update('正在设置店招');
                                formData = copyObj[dianzhaoId[0]].formData;
                                dianzhao = {
                                    pageId: pageId,
                                    widgetId: dianzhaoId[0],
                                    jsonParams: (0, _stringify2.default)({
                                        "fixNav": true,
                                        "pcBgImg": module_infos.hd[0].back.url,
                                        "fontFamily": "Roboto",
                                        "color": module_infos.back.color,
                                        "oldPcBgImg": module_infos.hd[0].back.url,
                                        "isShowDescription": true,
                                        "isUseDefaultBg": true,
                                        "hideBottom": true,
                                        "fontSize": "28",
                                        "isShowBgImage": true,
                                        "isUseNewShop": formData.isUseNewShop,
                                        "isUseDefaultBgMobile": "false",
                                        "fontWeight": "blod"
                                    })
                                };
                                _context6.next = 22;
                                return ajax_save_module(dianzhao, 'pc');

                            case 22:
                            case 'end':
                                return _context6.stop();
                        }
                    }
                }, _callee6, this);
            }));

            function remove_module() {
                return _ref5.apply(this, arguments);
            }

            return remove_module;
        }()
    }, {
        key: 'add_module',
        value: function () {
            var _ref7 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee7() {
                var pageId, module_infos, conent, i, _data, _ref8, _widgetId, imageList, size, _saveData, links, area_str, id, data, _ref9, widgetId, saveData;

                return _regenerator2.default.wrap(function _callee7$(_context7) {
                    while (1) {
                        switch (_context7.prev = _context7.next) {
                            case 0:
                                pageId = parseURL(location.href).params.pageId;
                                module_infos = this.tempData.module_infos;
                                conent = '';
                                _context7.prev = 3;
                                i = 0;

                            case 5:
                                if (!(i < module_infos.bd.length)) {
                                    _context7.next = 30;
                                    break;
                                }

                                _context7.next = 8;
                                return new _promise2.default(function (resolve) {
                                    setTimeout(function () {
                                        resolve();
                                    }, 300);
                                });

                            case 8:
                                this.loading.update('正在创建第' + (i + 1) + '个模块，共' + module_infos.bd.length + '个模块');

                                if (!(module_infos.bd[i].type === 'lunbo')) {
                                    _context7.next = 22;
                                    break;
                                }

                                _data = {
                                    pageId: pageId,
                                    layoutIndex: i,
                                    gridIndex: 0,
                                    moduleIndex: 0,
                                    componentId: 11406,
                                    layoutStyle: 'ICBU_F1200'
                                };
                                _context7.next = 13;
                                return ajax_pc_add_module(_data);

                            case 13:
                                _ref8 = _context7.sent;
                                _widgetId = _ref8.widgetId;
                                imageList = add_lunbo_hot(module_infos.bd[i].lunbo_infos);
                                size = module_infos.bd[i].lunbo_infos[0].show_image.size[1];
                                _saveData = {
                                    pageId: pageId,
                                    widgetId: _widgetId,
                                    jsonParams: (0, _stringify2.default)({
                                        imageHeight: size,
                                        slidingSpeed: "5",
                                        imageList: imageList,
                                        hideBottom: true
                                    })
                                };
                                _context7.next = 20;
                                return ajax_save_module(_saveData, 'pc');

                            case 20:
                                _context7.next = 27;
                                break;

                            case 22:
                                links = module_infos.bd[i].links;
                                area_str = "";

                                links.forEach(function (link) {
                                    var pos = [link.position[0], link.position[1], link.position[0] + link.position[2], link.position[1] + link.position[3]];
                                    area_str += '<area shape="rect" coords="' + pos.join(",") + '" href="' + link.url + '" target="_blank">';
                                });
                                id = 'mtw' + +new Date();

                                conent = conent + ('<p><img src=' + module_infos.bd[i].show_image.url + ' usemap="#' + id + '"> <map name="' + id + '">\n                        ' + area_str + '\n                    </map> <p>');

                            case 27:
                                i++;
                                _context7.next = 5;
                                break;

                            case 30:
                                data = {
                                    pageId: pageId,
                                    layoutIndex: 1,
                                    gridIndex: 0,
                                    moduleIndex: 0,
                                    componentId: 74, //152,
                                    layoutStyle: 'ICBU_F1200'
                                };
                                _context7.next = 33;
                                return ajax_pc_add_module(data);

                            case 33:
                                _ref9 = _context7.sent;
                                widgetId = _ref9.widgetId;
                                saveData = {
                                    pageId: pageId,
                                    widgetId: widgetId,
                                    jsonParams: (0, _stringify2.default)({
                                        hideBottom: true,
                                        isShowBgColor: true,
                                        fluid: true,
                                        content: '<div style="width:990px;margin:0px auto;">\n                    <div style="text-align:inherit;width:100%;margin-left:50%;left:-50%;white-space:inherit;max-width:100%;z-index:1;">\n                        <div  style="width:1920px;height:100%;left:50%;margin-left:-960px;">\n                            <div style="position:relative;width:1920px;">\n                            ' + conent + '\n                            </div>\n                        </div>\n                    </div>\n                    </div>   '
                                    })
                                };
                                _context7.next = 38;
                                return ajax_save_module(saveData, 'pc');

                            case 38:
                                _context7.next = 43;
                                break;

                            case 40:
                                _context7.prev = 40;
                                _context7.t0 = _context7['catch'](3);
                                return _context7.abrupt('return', _promise2.default.reject(_context7.t0));

                            case 43:
                            case 'end':
                                return _context7.stop();
                        }
                    }
                }, _callee7, this, [[3, 40]]);
            }));

            function add_module() {
                return _ref7.apply(this, arguments);
            }

            return add_module;
        }()
    }, {
        key: 'set_theme',
        value: function () {
            var _ref10 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee8() {
                var pageId, module_infos, color_arr, color, colorData, imageData;
                return _regenerator2.default.wrap(function _callee8$(_context8) {
                    while (1) {
                        switch (_context8.prev = _context8.next) {
                            case 0:
                                this.loading.update('正在设置主题色');
                                pageId = parseURL(location.href).params.pageId;
                                module_infos = this.tempData.module_infos;
                                color_arr = [0, 0, 0]; //如果没有，设置默认的背景色

                                if (module_infos.dh1688) {
                                    color_arr = module_infos.dh1688.dh.daohang_color;
                                }
                                color = "#" + ((1 << 24) + (color_arr[0] << 16) + (color_arr[1] << 8) + color_arr[2]).toString(16).slice(1);
                                colorData = {
                                    pageId: pageId,
                                    theme: color
                                };
                                imageData = {
                                    pageId: pageId,
                                    backImage: module_infos.back.url,
                                    repeat: "no-repeat",
                                    position: "top center",
                                    display: "block",
                                    color: module_infos.back.color
                                };
                                _context8.next = 10;
                                return ajax_set_background(imageData);

                            case 10:
                                _context8.next = 12;
                                return ajax_set_theme_color(colorData);

                            case 12:
                            case 'end':
                                return _context8.stop();
                        }
                    }
                }, _callee8, this);
            }));

            function set_theme() {
                return _ref10.apply(this, arguments);
            }

            return set_theme;
        }()
    }]);
    return Pc_home_design;
}();

var Wx_home_design = function () {
    function Wx_home_design(props) {
        (0, _classCallCheck3.default)(this, Wx_home_design);

        this.tempData = props.data;
        this.init();
    }

    (0, _createClass3.default)(Wx_home_design, [{
        key: 'init',
        value: function () {
            var _ref11 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee10() {
                var _this3 = this;

                return _regenerator2.default.wrap(function _callee10$(_context10) {
                    while (1) {
                        switch (_context10.prev = _context10.next) {
                            case 0:
                                this.loading = new Loading('正在初始化模块');
                                _context10.prev = 1;
                                _context10.next = 4;
                                return this.remove_module();

                            case 4:
                                _context10.next = 6;
                                return this.add_module();

                            case 6:
                                chrome.runtime.sendMessage({
                                    op: 'unwork_tab_in_window'
                                });
                                _context10.next = 9;
                                return (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee9() {
                                    var i;
                                    return _regenerator2.default.wrap(function _callee9$(_context9) {
                                        while (1) {
                                            switch (_context9.prev = _context9.next) {
                                                case 0:
                                                    i = 3;

                                                case 1:
                                                    if (!(i > 0)) {
                                                        _context9.next = 8;
                                                        break;
                                                    }

                                                    _this3.loading.update('模板更新成功，' + i + '秒后页面将刷新');
                                                    _context9.next = 5;
                                                    return new _promise2.default(function (resolve) {
                                                        setTimeout(function () {
                                                            resolve();
                                                        }, 1000);
                                                    });

                                                case 5:
                                                    i--;
                                                    _context9.next = 1;
                                                    break;

                                                case 8:
                                                case 'end':
                                                    return _context9.stop();
                                            }
                                        }
                                    }, _callee9, _this3);
                                }))();

                            case 9:
                                window.location.reload();
                                _context10.next = 16;
                                break;

                            case 12:
                                _context10.prev = 12;
                                _context10.t0 = _context10['catch'](1);

                                console.log(_context10.t0);
                                return _context10.abrupt('return', _promise2.default.reject(_context10.t0));

                            case 16:
                            case 'end':
                                return _context10.stop();
                        }
                    }
                }, _callee10, this, [[1, 12]]);
            }));

            function init() {
                return _ref11.apply(this, arguments);
            }

            return init;
        }()
    }, {
        key: 'remove_module',
        value: function () {
            var _ref13 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee12() {
                var _this4 = this;

                var module_infos, dataObj, objData, pageId, moduleList, headList, formData, dianzhao;
                return _regenerator2.default.wrap(function _callee12$(_context12) {
                    while (1) {
                        switch (_context12.prev = _context12.next) {
                            case 0:
                                module_infos = this.tempData.module_infos;
                                dataObj = get_global_data();
                                objData = getCookie('xman_us_t');
                                pageId = parseURL(location.href).params.pageId;
                                moduleList = dataObj.pageData.moduleList;
                                headList = dataObj.pageData.headList;
                                //过滤出店招的id ，店招不能删除

                                moduleList.forEach(function () {
                                    var _ref14 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee11(item) {
                                        return _regenerator2.default.wrap(function _callee11$(_context11) {
                                            while (1) {
                                                switch (_context11.prev = _context11.next) {
                                                    case 0:
                                                        if (!(item.componentId !== 88 && item.componentId !== 115 && item.componentId !== 117 && item.componentId !== 118)) {
                                                            _context11.next = 3;
                                                            break;
                                                        }

                                                        _context11.next = 3;
                                                        return ajax_wx_delete_module(objData.ctoken, parseInt(item.widgetId), pageId);

                                                    case 3:
                                                    case 'end':
                                                        return _context11.stop();
                                                }
                                            }
                                        }, _callee11, _this4);
                                    }));

                                    return function (_x3) {
                                        return _ref14.apply(this, arguments);
                                    };
                                }());

                                if (!(headList.length > 0)) {
                                    _context12.next = 13;
                                    break;
                                }

                                this.loading.update('正在设置店招');
                                formData = headList[0].formData;
                                dianzhao = {
                                    pageId: pageId,
                                    widgetId: headList[0].widgetId,
                                    jsonParams: (0, _stringify2.default)({
                                        "fixNav": true,
                                        "color": "#ffffff",
                                        "oldPcBgImg": formData.oldPcBgImg,
                                        "isShowDescription": true,
                                        "isUseDefaultBg": false,
                                        "hideBottom": true,
                                        "isUseDefaultBgMobile": false,
                                        "mobileBgImg": "https:" + module_infos.backgroundImage,
                                        "pcBgImg": formData.pcBgImg,
                                        "fontFamily": "Roboto",
                                        "fontSize": "28",
                                        "isShowBgImage": true,
                                        "isUseNewShop": formData.isUseNewShop,
                                        "fontWeight": "blod"
                                    })
                                };
                                _context12.next = 13;
                                return ajax_save_module(dianzhao, 'wx');

                            case 13:
                            case 'end':
                                return _context12.stop();
                        }
                    }
                }, _callee12, this);
            }));

            function remove_module() {
                return _ref13.apply(this, arguments);
            }

            return remove_module;
        }()
    }, {
        key: 'add_module',
        value: function () {
            var _ref15 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee13() {
                var pageId, list, i, data, _ref16, widgetId, imageList, size, saveData, _ref17, _widgetId2, links, _saveData2;

                return _regenerator2.default.wrap(function _callee13$(_context13) {
                    while (1) {
                        switch (_context13.prev = _context13.next) {
                            case 0:
                                pageId = parseURL(location.href).params.pageId;
                                list = this.tempData.module_infos.decorationContent.list;
                                _context13.prev = 2;
                                i = 0;

                            case 4:
                                if (!(i < list.length)) {
                                    _context13.next = 30;
                                    break;
                                }

                                this.loading.update('正在创建第' + (i + 1) + '个模块，共' + list.length + '个模块');

                                if (!(list[i].name === '轮播图')) {
                                    _context13.next = 19;
                                    break;
                                }

                                data = {
                                    pageId: pageId,
                                    index: i,
                                    componentId: 53
                                };
                                _context13.next = 10;
                                return ajax_wx_add_module(data);

                            case 10:
                                _ref16 = _context13.sent;
                                widgetId = _ref16.widgetId;
                                imageList = add_wx_lunbo_hot(list[i].store.imgData);
                                size = list[i].store.height;
                                saveData = {
                                    pageId: pageId,
                                    widgetId: widgetId,
                                    jsonParams: (0, _stringify2.default)({
                                        imageHeight: 350,
                                        slidingSpeed: "5",
                                        hideBottom: true,
                                        imageMobileList: imageList
                                    })
                                };
                                _context13.next = 17;
                                return ajax_save_module(saveData, 'wx');

                            case 17:
                                _context13.next = 27;
                                break;

                            case 19:
                                _context13.next = 21;
                                return ajax_wx_add_module({
                                    componentId: 151,
                                    index: i,
                                    pageId: pageId
                                });

                            case 21:
                                _ref17 = _context13.sent;
                                _widgetId2 = _ref17.widgetId;
                                links = list[i].store.imgData[0].hotAreaConfigs ? add_wx_links_hot(list[i].store.imgData[0].hotAreaConfigs) : [];
                                _saveData2 = {
                                    pageId: pageId,
                                    widgetId: _widgetId2,
                                    jsonParams: (0, _stringify2.default)({
                                        hideBottom: true,
                                        content: {
                                            links: links,
                                            image_url: list[i].store.imgData[0].imgUrl,
                                            width: 750,
                                            height: list[i].store.height * 2
                                        }
                                    })
                                };
                                _context13.next = 27;
                                return ajax_save_module(_saveData2, 'wx');

                            case 27:
                                i++;
                                _context13.next = 4;
                                break;

                            case 30:
                                _context13.next = 35;
                                break;

                            case 32:
                                _context13.prev = 32;
                                _context13.t0 = _context13['catch'](2);
                                return _context13.abrupt('return', _promise2.default.reject(_context13.t0));

                            case 35:
                            case 'end':
                                return _context13.stop();
                        }
                    }
                }, _callee13, this, [[2, 32]]);
            }));

            function add_module() {
                return _ref15.apply(this, arguments);
            }

            return add_module;
        }()
    }]);
    return Wx_home_design;
}();

function get_global_data() {
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.innerHTML = 'document.body.setAttribute(\'globalData\',JSON.stringify(window.data));';
    document.body.appendChild(script);
    document.body.removeChild(script);
    var globalData = document.body.getAttribute('globalData');
    return JSON.parse(globalData);
}

/**
 * 获取script nick**/
function get_script(id) {
    var script = (0, _jquery2.default)("#" + id);
    var config = decodeURIComponent(script.attr('exparams'));
    return config;
}

/**
 * 二次封装ajax
 * @param {URL} url
 * @param {Object} setting
 */
function ajax(url, setting) {
    var tryCount = 0,
        retryLimit = 10;
    return new _promise2.default(function (resolve, reject) {
        var opts = _jquery2.default.extend({}, setting, {
            success: function success(data) {
                if (typeof data === "string") {
                    resolve(data);
                } else if (data.success) {
                    resolve(data.result);
                } else if ((typeof data === 'undefined' ? 'undefined' : (0, _typeof3.default)(data)) === 'object' && data.token) {
                    resolve(data);
                } else {
                    try_again.call(this, data);
                }
            },
            error: function error(xhr, textStatus, errorThrown) {
                try_again.call(this, errorThrown);
            }
        });
        _jquery2.default.ajax(url, opts);
        function try_again(err) {
            var _this5 = this;

            setTimeout(function () {
                tryCount++;
                if (tryCount <= retryLimit) {
                    _jquery2.default.ajax(_this5);
                } else {
                    console.log("重试超过10次");
                    reject(err);
                }
            }, 2000);
        }
    });
}

/**
 * 获取页面cookie
 * @param {String} c_name
 */
function getCookie(c_name) {
    if (document.cookie.length > 0) {
        var c_start = document.cookie.indexOf(c_name + "=");
        if (c_start != -1) {
            c_start = c_start + c_name.length + 1;
            var c_end = document.cookie.indexOf(";", c_start);
            if (c_end == -1) c_end = document.cookie.length;
            var data = decodeURIComponent(document.cookie.substring(c_start, c_end));
            var list = data.split('&');
            var obj = new Object();
            for (var i = 0; i < list.length; i++) {
                obj[list[i].split('=')[0]] = list[i].split('=')[1];
            }
            return obj;
        }
    }
    return "";
}

/**
 * 解析url
 * @param {URL} url
 */
function parseURL(url) {
    url = decodeURIComponent(url);
    var a = document.createElement('a');
    a.href = url;
    return {
        source: url,
        protocol: a.protocol.replace(':', ''),
        host: a.hostname,
        port: a.port,
        query: a.search,
        params: function () {
            var ret = {},
                seg = a.search.replace(/^\?/, '').split('&'),
                len = seg.length,
                i = 0,
                s;
            for (; i < len; i++) {
                if (!seg[i]) {
                    continue;
                }
                s = seg[i].split('=');
                ret[s[0]] = s[1];
            }
            return ret;
        }(),
        file: (a.pathname.match(/\/([^\/?#]+)$/i) || [, ''])[1],
        hash: a.hash.replace('#', ''),
        path: a.pathname.replace(/^([^\/])/, '/$1'),
        relative: (a.href.match(/tps?:\/\/[^\/]+(.+)/) || [, ''])[1],
        segments: a.pathname.replace(/^\//, '').split('/')
    };
}

/********************************** pc端首页装修api ****************************/
/**
 * 获取店铺装修list列表
 * **/

function ajax_get_lis(json) {
    var url = "/package/getPagePackageList";
    return ajax(url, {
        type: "get",
        data: json
    });
}
/**
 * 获取店铺装修pageType
 * **/

function ajax_get_pageType(json) {
    var url = "/page/getPageTypeNew";
    return ajax(url, {
        type: "get",
        data: json
    });
}
/**
 * 添加模块获取token
*/
function ajax_csrf(_ref19) {
    var _ref19$json = _ref19.json,
        json = _ref19$json === undefined ? '' : _ref19$json,
        token = _ref19.token;

    var url = void 0;
    if (token) {
        url = '/csrf/ajax?cToken=' + token;
    } else {
        url = '/csrf/ajax';
    }
    return ajax(url, {
        type: "get",
        cache: true
    });
}
/**
 * 删除模块
 * @param {object} json
 */
function ajax_pc_delete_module(cToken, csrf_token, json) {
    var url = 'remove_module?cToken=' + cToken + '&csrf_token=' + csrf_token;
    return ajax(url, {
        type: "post",
        data: json
    });
}

function add_links_hot(data) {
    var links = [];
    data.forEach(function (item) {
        var obj = {};
        obj.href = item.url;
        obj.left = item.position[0];
        obj.top = item.position[1];
        obj.height = item.position[2];
        obj.width = item.position[3];
        links.push(obj);
    });
    return links;
}

/**
 * wx模块链接热区
 */
function add_wx_links_hot(data) {
    var links = [];
    data.forEach(function (item) {
        var obj = {};
        obj.href = item.link;
        obj.left = item.left * 2;
        obj.top = item.top * 2;
        obj.height = item.height * 2;
        obj.width = item.width * 2;
        links.push(obj);
    });
    return links;
}

/**
 * pc轮播图热区
 */
function add_lunbo_hot(data) {
    var list = [];
    data.forEach(function (item) {
        var obj = {};
        obj.image_url = item.show_image.url || '';
        obj.url = item.links.length > 0 ? item.links[0].url : '';
        obj.mobile_url = '';
        list.push(obj);
    });
    return list;
}
/**
 *无线轮播图热区
 */
function add_wx_lunbo_hot(data) {
    var list = [];
    data.forEach(function (item) {
        var obj = {};
        obj.urlType = "pdp";
        obj.image_url = item.imgUrl;
        obj.keyword = "";
        obj.url = item.url;
        list.push(obj);
    });
    return list;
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

},[["./src/js/pcAlibaba.js","runtime","vendor"]]]);