(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["new1688"],{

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

/***/ "./src/js/new1688.js":
/*!***************************!*\
  !*** ./src/js/new1688.js ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

var _getIterator2 = __webpack_require__(/*! babel-runtime/core-js/get-iterator */ "./node_modules/babel-runtime/core-js/get-iterator.js");

var _getIterator3 = _interopRequireDefault(_getIterator2);

var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _classCallCheck2 = __webpack_require__(/*! babel-runtime/helpers/classCallCheck */ "./node_modules/babel-runtime/helpers/classCallCheck.js");

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = __webpack_require__(/*! babel-runtime/helpers/createClass */ "./node_modules/babel-runtime/helpers/createClass.js");

var _createClass3 = _interopRequireDefault(_createClass2);

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var afterLoaded = function () {
    var _ref8 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee8(request) {
        var csrf_token, res, sn, nick, data, pageData, onLinePage, editor_url;
        return _regenerator2.default.wrap(function _callee8$(_context8) {
            while (1) {
                switch (_context8.prev = _context8.next) {
                    case 0:
                        if (!(location.host === 'mobiledesign.1688.com' && location.pathname === "/workspace/index")) {
                            _context8.next = 24;
                            break;
                        }

                        if (!(request.op === "pc_1688_home_design_zhanwai")) {
                            _context8.next = 22;
                            break;
                        }

                        csrf_token = getCookie('XSRF-TOKEN');
                        _context8.next = 5;
                        return ajax('/pc/migrate/memberStatus?csrf_token=' + csrf_token, { type: "GET" });

                    case 5:
                        res = _context8.sent;

                        if (!(res === 0)) {
                            _context8.next = 9;
                            break;
                        }

                        window.open('https://design.1688.com/page/index.htm?site_id=winport&tracelog=work_1_m_siteConfig', '_self');
                        return _context8.abrupt('return');

                    case 9:
                        sn = getCookie('sn') || getCookie('__cn_logon_id__') || getCookie('_nk_');
                        nick = sn.indexOf(':') > -1 ? sn.split(':')[0] : sn;

                        if (!(nick !== request.data.shop_nick)) {
                            _context8.next = 15;
                            break;
                        }

                        alert('您的美图王授权账号和旺铺账号不匹配，请退出旺铺当前账号并使用美图王授权账号登陆旺铺, 然后重新发布');
                        chrome.runtime.sendMessage({
                            op: "unwork_tab_in_window"
                        });
                        return _context8.abrupt('return');

                    case 15:
                        data = {
                            bizCode: 'winport',
                            pagePath: 'index.html',
                            csrf_token: csrf_token
                        };
                        _context8.next = 18;
                        return ajax_pc_list_page(data);

                    case 18:
                        pageData = _context8.sent;
                        onLinePage = pageData.find(function (o) {
                            return o.isOnline;
                        });
                        editor_url = onLinePage.designUrl;

                        window.open(editor_url, '_self');

                    case 22:
                        _context8.next = 25;
                        break;

                    case 24:
                        if (location.host === 'mobiledesign.1688.com' && location.pathname === "/pc/decorate.htm") {
                            if (request.op === "pc_1688_home_design_zhanwai") {
                                new Pc_home_design({
                                    data: request.data
                                });
                            }
                        } else if (location.host === 'work.1688.com') {
                            chrome.runtime.sendMessage({
                                op: "redirect_to_wangpu"
                            });
                        }

                    case 25:
                    case 'end':
                        return _context8.stop();
                }
            }
        }, _callee8, this);
    }));

    return function afterLoaded(_x6) {
        return _ref8.apply(this, arguments);
    };
}();

/********************************* 功能函数 ********************************/
/**
 * 获取globaldata；
 * @returns {any}
 */


var _jquery = __webpack_require__(/*! jquery */ "jquery");

var _jquery2 = _interopRequireDefault(_jquery);

var _loading = __webpack_require__(/*! ./loading */ "./src/js/loading.js");

var _loading2 = _interopRequireDefault(_loading);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

(0, _loading2.default)(_jquery2.default); //jQuery插件

//通知background content_type准备好了
chrome.runtime.sendMessage({
    op: "page_loaded"
}, afterLoaded);
_jquery2.default.ajaxSetup({
    crossDomain: false,
    cache: false,
    dataType: "json"
});

/**
 * 删除模块
 * @param {object} json
 */
var ajax_pc_delete_module = function ajax_pc_delete_module(json) {
    var url = "/pc/removeModule?clientType=pc";
    return new _promise2.default(function (resolve, reject) {
        resolve(ajax(url, {
            type: "post",
            data: json
        }));
    });
};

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

var Pc_home_design = function () {
    function Pc_home_design(props) {
        (0, _classCallCheck3.default)(this, Pc_home_design);

        this.temp_data = props.data;
        this.token = getCookie('XSRF-TOKEN');
        this.globalData = get_global_data();
        this.init();
    }

    (0, _createClass3.default)(Pc_home_design, [{
        key: 'init',
        value: function () {
            var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2() {
                var _this2 = this;

                var $trial_exit;
                return _regenerator2.default.wrap(function _callee2$(_context2) {
                    while (1) {
                        switch (_context2.prev = _context2.next) {
                            case 0:
                                this.loading = new Loading('正在初始化模块');
                                $trial_exit = (0, _jquery2.default)(".trial-exit");

                                if (!$trial_exit.length) {
                                    _context2.next = 6;
                                    break;
                                }

                                //如果有试用模板，先退出试用模板
                                window.location.href = $trial_exit.attr("data-url");
                                _context2.next = 21;
                                break;

                            case 6:
                                _context2.prev = 6;
                                _context2.next = 9;
                                return this.delete_modules();

                            case 9:
                                _context2.next = 11;
                                return this.create_modules();

                            case 11:
                                chrome.runtime.sendMessage({
                                    op: 'unwork_tab_in_window'
                                });
                                _context2.next = 14;
                                return (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee() {
                                    var i;
                                    return _regenerator2.default.wrap(function _callee$(_context) {
                                        while (1) {
                                            switch (_context.prev = _context.next) {
                                                case 0:
                                                    i = 3;

                                                case 1:
                                                    if (!(i > 0)) {
                                                        _context.next = 8;
                                                        break;
                                                    }

                                                    _this2.loading.update('模板更新成功，' + i + '秒后页面将刷新');
                                                    _context.next = 5;
                                                    return new _promise2.default(function (resolve) {
                                                        setTimeout(function () {
                                                            resolve();
                                                        }, 1000);
                                                    });

                                                case 5:
                                                    i--;
                                                    _context.next = 1;
                                                    break;

                                                case 8:
                                                case 'end':
                                                    return _context.stop();
                                            }
                                        }
                                    }, _callee, _this2);
                                }))();

                            case 14:
                                window.location.reload();
                                _context2.next = 21;
                                break;

                            case 17:
                                _context2.prev = 17;
                                _context2.t0 = _context2['catch'](6);

                                console.log(_context2.t0);
                                return _context2.abrupt('return', _promise2.default.reject(_context2.t0));

                            case 21:
                            case 'end':
                                return _context2.stop();
                        }
                    }
                }, _callee2, this, [[6, 17]]);
            }));

            function init() {
                return _ref.apply(this, arguments);
            }

            return init;
        }()
    }, {
        key: 'delete_modules',
        value: function () {
            var _ref3 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3() {
                var _this, data, editInfo, otherList, deleteModuleIds, awaitDelete, _iteratorNormalCompletion, _didIteratorError, _iteratorError, _iterator, _step, item, _data, result;

                return _regenerator2.default.wrap(function _callee3$(_context3) {
                    while (1) {
                        switch (_context3.prev = _context3.next) {
                            case 0:
                                _this = this;
                                data = {
                                    clientType: "pc",
                                    pageId: this.globalData.pageId,
                                    csrf_token: this.token,
                                    bizCode: "winport"
                                };
                                _context3.next = 4;
                                return ajax_get_edit_info(data);

                            case 4:
                                editInfo = _context3.sent;
                                otherList = editInfo.layout;
                                deleteModuleIds = [];

                                otherList.forEach(function (element) {
                                    if (element.id.indexOf('container') > -1 && element.children.length != 0 && element.id.indexOf('ft') === -1 && element.id.indexOf('hd') === -1) {
                                        if (element.children.length > 1) {
                                            for (var i = 0; i < element.children.length; i++) {
                                                deleteModuleIds.push(element.children[i]);
                                            }
                                        } else {
                                            deleteModuleIds.push(element.children[0]);
                                        }
                                    }
                                });
                                awaitDelete = [];
                                _iteratorNormalCompletion = true;
                                _didIteratorError = false;
                                _iteratorError = undefined;
                                _context3.prev = 12;
                                _iterator = (0, _getIterator3.default)(deleteModuleIds);

                            case 14:
                                if (_iteratorNormalCompletion = (_step = _iterator.next()).done) {
                                    _context3.next = 24;
                                    break;
                                }

                                item = _step.value;
                                _data = {
                                    pageId: _this.globalData.pageId,
                                    areaType: 'bd',
                                    widgetId: item,
                                    csrf_token: _this.token,
                                    bizCode: 'winport'
                                };
                                _context3.next = 19;
                                return ajax_pc_delete_module(_data);

                            case 19:
                                result = _context3.sent;

                                awaitDelete.push(result);

                            case 21:
                                _iteratorNormalCompletion = true;
                                _context3.next = 14;
                                break;

                            case 24:
                                _context3.next = 30;
                                break;

                            case 26:
                                _context3.prev = 26;
                                _context3.t0 = _context3['catch'](12);
                                _didIteratorError = true;
                                _iteratorError = _context3.t0;

                            case 30:
                                _context3.prev = 30;
                                _context3.prev = 31;

                                if (!_iteratorNormalCompletion && _iterator.return) {
                                    _iterator.return();
                                }

                            case 33:
                                _context3.prev = 33;

                                if (!_didIteratorError) {
                                    _context3.next = 36;
                                    break;
                                }

                                throw _iteratorError;

                            case 36:
                                return _context3.finish(33);

                            case 37:
                                return _context3.finish(30);

                            case 38:
                                _context3.next = 40;
                                return _promise2.default.all(awaitDelete);

                            case 40:
                            case 'end':
                                return _context3.stop();
                        }
                    }
                }, _callee3, this, [[12, 26, 30, 38], [31,, 33, 37]]);
            }));

            function delete_modules() {
                return _ref3.apply(this, arguments);
            }

            return delete_modules;
        }()
    }, {
        key: 'create_modules',
        value: function () {
            var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4() {
                var bd, i, imageList, lunboInfo, j, obj, moduleData, validData, widgetId, normal, normalInfo, _widgetId, links, _j, _obj, _moduleData, _validData;

                return _regenerator2.default.wrap(function _callee4$(_context4) {
                    while (1) {
                        switch (_context4.prev = _context4.next) {
                            case 0:
                                bd = this.temp_data.module_infos.bd;
                                _context4.prev = 1;
                                i = 0;

                            case 3:
                                if (!(i < bd.length)) {
                                    _context4.next = 32;
                                    break;
                                }

                                this.loading.update('正在创建第' + (i + 1) + '个模块，共' + bd.length + '个模块');
                                imageList = [];

                                if (!(bd[i].type === "lunbo")) {
                                    _context4.next = 18;
                                    break;
                                }

                                _context4.next = 9;
                                return this.create_lunbo_dom(i);

                            case 9:
                                lunboInfo = _context4.sent;

                                for (j = 0; j < bd[i].lunbo_infos.length; j++) {
                                    obj = bd[i].lunbo_infos[j].links.length > 0 ? {
                                        image: bd[i].lunbo_infos[j].show_image.url,
                                        link: bd[i].lunbo_infos[j].links[0].url
                                    } : {
                                        image: bd[i].lunbo_infos[j].show_image.url
                                    };

                                    imageList.push(obj);
                                }
                                moduleData = (0, _stringify2.default)({
                                    imageList: imageList,
                                    height: bd[i].lunbo_infos[0].show_image.size[1]
                                });
                                validData = moduleData;
                                widgetId = lunboInfo.widgetId;
                                _context4.next = 16;
                                return this.save_modules(moduleData, validData, widgetId);

                            case 16:
                                _context4.next = 29;
                                break;

                            case 18:
                                normal = bd[i];
                                _context4.next = 21;
                                return this.create_normal_dom(i);

                            case 21:
                                normalInfo = _context4.sent;
                                _widgetId = normalInfo.widgetId;
                                links = [];

                                if (normal.links.length) {
                                    for (_j = 0; _j < normal.links.length; _j++) {
                                        _obj = {
                                            left: normal.links[_j].position[0],
                                            top: normal.links[_j].position[1],
                                            width: normal.links[_j].position[2],
                                            height: normal.links[_j].position[3],
                                            href: normal.links[_j].url
                                        };

                                        links.push(_obj);
                                    }
                                } else {
                                    links = [];
                                }
                                _moduleData = (0, _stringify2.default)({
                                    linkObj: {
                                        links: links,
                                        image_url: normal.show_image.url,
                                        width: normal.show_image.size[0],
                                        height: normal.show_image.size[1]
                                    }
                                });
                                _validData = _moduleData;
                                _context4.next = 29;
                                return this.save_modules(_moduleData, _validData, _widgetId);

                            case 29:
                                i++;
                                _context4.next = 3;
                                break;

                            case 32:
                                _context4.next = 38;
                                break;

                            case 34:
                                _context4.prev = 34;
                                _context4.t0 = _context4['catch'](1);

                                console.log(_context4.t0);
                                return _context4.abrupt('return', _promise2.default.reject(_context4.t0));

                            case 38:
                            case 'end':
                                return _context4.stop();
                        }
                    }
                }, _callee4, this, [[1, 34]]);
            }));

            function create_modules() {
                return _ref4.apply(this, arguments);
            }

            return create_modules;
        }()
        //创建轮播模块

    }, {
        key: 'create_lunbo_dom',
        value: function () {
            var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(index) {
                var data, detail;
                return _regenerator2.default.wrap(function _callee5$(_context5) {
                    while (1) {
                        switch (_context5.prev = _context5.next) {
                            case 0:
                                data = {
                                    pageId: this.globalData.pageId,
                                    layoutIndex: index,
                                    gridIndex: 0,
                                    moduleIndex: 0,
                                    componentKey: 'wp_common_slider',
                                    layoutStyle: 'CBU_F1200',
                                    csrf_token: this.token,
                                    bizCode: 'winport'
                                };
                                _context5.next = 3;
                                return ajax_pc_add_module(data);

                            case 3:
                                detail = _context5.sent;
                                return _context5.abrupt('return', detail);

                            case 5:
                            case 'end':
                                return _context5.stop();
                        }
                    }
                }, _callee5, this);
            }));

            function create_lunbo_dom(_x) {
                return _ref5.apply(this, arguments);
            }

            return create_lunbo_dom;
        }()
        //创建热点模块

    }, {
        key: 'create_normal_dom',
        value: function () {
            var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6(index) {
                var data, detail;
                return _regenerator2.default.wrap(function _callee6$(_context6) {
                    while (1) {
                        switch (_context6.prev = _context6.next) {
                            case 0:
                                data = {
                                    pageId: this.globalData.pageId,
                                    layoutIndex: index,
                                    gridIndex: 0,
                                    moduleIndex: 0,
                                    componentKey: 'wp_pc_fullscreenimg',
                                    layoutStyle: 'CBU_F1200',
                                    csrf_token: this.token,
                                    bizCode: 'winport'
                                };
                                _context6.next = 3;
                                return ajax_pc_add_module(data);

                            case 3:
                                detail = _context6.sent;
                                return _context6.abrupt('return', detail);

                            case 5:
                            case 'end':
                                return _context6.stop();
                        }
                    }
                }, _callee6, this);
            }));

            function create_normal_dom(_x2) {
                return _ref6.apply(this, arguments);
            }

            return create_normal_dom;
        }()
        //保存模块

    }, {
        key: 'save_modules',
        value: function () {
            var _ref7 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee7(moduleData, validData, widgetId) {
                var data;
                return _regenerator2.default.wrap(function _callee7$(_context7) {
                    while (1) {
                        switch (_context7.prev = _context7.next) {
                            case 0:
                                data = {
                                    pageId: this.globalData.pageId,
                                    moduleData: moduleData,
                                    validData: validData,
                                    widgetId: widgetId,
                                    csrf_token: this.token,
                                    bizCode: 'winport'
                                };
                                _context7.next = 3;
                                return ajax_pc_save_module(data);

                            case 3:
                            case 'end':
                                return _context7.stop();
                        }
                    }
                }, _callee7, this);
            }));

            function save_modules(_x3, _x4, _x5) {
                return _ref7.apply(this, arguments);
            }

            return save_modules;
        }()
    }]);
    return Pc_home_design;
}();

function get_global_data() {
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.innerHTML = 'document.body.setAttribute(\'globalData\',JSON.stringify(window.globalData));';
    document.body.appendChild(script);
    document.body.removeChild(script);
    var globalData = decodeURIComponent(document.body.getAttribute('globalData'));
    return JSON.parse(globalData);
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
            var _this3 = this;

            setTimeout(function () {
                tryCount++;
                if (tryCount <= retryLimit) {
                    _jquery2.default.ajax(_this3);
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
            return decodeURIComponent(document.cookie.substring(c_start, c_end));
        }
    }
    return "";
}

/********************************** pc端首页装修api ****************************/

/**
 * 添加模块
 * @param {object} json
 */
function ajax_pc_add_module(json) {
    var url = "/pc/addModuleAndLayout?clientType=pc&";
    return ajax(url, {
        type: 'post',
        data: json
    });
}

/***
 * 获取线上装修页面
*/
function ajax_pc_list_page(json) {
    var url = "/pc/version/list";
    return ajax(url, {
        type: 'GET',
        data: json
    });
}

/***
 * 获取编辑页面的模版信息
*/
function ajax_get_edit_info(json) {
    var url = "/pc/getEditorPageData";
    return ajax(url, {
        type: 'GET',
        data: json
    });
}

/**
 * 保存模块
 * @param {object} json
 */
function ajax_pc_save_module(json) {
    var url = "/editor/saveModule?clientType=pc";
    return ajax(url, {
        type: "post",
        data: json
    });
}
/**
 * 保存页面数据
 * @param {object} json
 */
function ajax_pc_save_page(json) {
    var url = "/editor/savePageData?clientType=pc";
    return ajax(url, {
        type: "post",
        data: json
    });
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

},[["./src/js/new1688.js","runtime","vendor"]]]);