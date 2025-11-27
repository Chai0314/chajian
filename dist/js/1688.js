(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["1688"],{

/***/ "./src/js/1688.js":
/*!************************!*\
  !*** ./src/js/1688.js ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _keys = __webpack_require__(/*! babel-runtime/core-js/object/keys */ "./node_modules/babel-runtime/core-js/object/keys.js");

var _keys2 = _interopRequireDefault(_keys);

var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _promise = __webpack_require__(/*! babel-runtime/core-js/promise */ "./node_modules/babel-runtime/core-js/promise.js");

var _promise2 = _interopRequireDefault(_promise);

var _asyncToGenerator2 = __webpack_require__(/*! babel-runtime/helpers/asyncToGenerator */ "./node_modules/babel-runtime/helpers/asyncToGenerator.js");

var _asyncToGenerator3 = _interopRequireDefault(_asyncToGenerator2);

var _classCallCheck2 = __webpack_require__(/*! babel-runtime/helpers/classCallCheck */ "./node_modules/babel-runtime/helpers/classCallCheck.js");

var _classCallCheck3 = _interopRequireDefault(_classCallCheck2);

var _createClass2 = __webpack_require__(/*! babel-runtime/helpers/createClass */ "./node_modules/babel-runtime/helpers/createClass.js");

var _createClass3 = _interopRequireDefault(_createClass2);

var _loading = __webpack_require__(/*! ./loading */ "./src/js/loading.js");

var _loading2 = _interopRequireDefault(_loading);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

(0, _loading2.default)($); //jQuery插件

//通知background content_type准备好了
chrome.runtime.sendMessage({
    op: 'page_loaded'
}, afterLoaded);

$.ajaxSetup({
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
            $('body').loading({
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
            $(".cpt-loading-mask .loading-discription").text(msg);
        }
    }, {
        key: 'remove',
        value: function remove(loadingName) {
            var loadingName = loadingName || '';
            if (loadingName == '') {
                $(".cpt-loading-mask").remove();
            } else {
                var name = loadingName || 'loadingName';
                $(".cpt-loading-mask[data-name=" + name + "]").remove();
            }
        }
    }]);
    return Loading;
}();

var Pc_home_design = function () {
    function Pc_home_design(props) {
        (0, _classCallCheck3.default)(this, Pc_home_design);

        this.temp_data = props.data;
        var $content = $("#content");
        this.user_context = JSON.parse($content.attr("data-user-context"));
        this.edit_config = JSON.parse($content.attr("data-edit-config"));
        this.init();
    }

    (0, _createClass3.default)(Pc_home_design, [{
        key: 'init',
        value: function () {
            var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2() {
                var _this = this;

                var $trial_exit, content;
                return _regenerator2.default.wrap(function _callee2$(_context2) {
                    while (1) {
                        switch (_context2.prev = _context2.next) {
                            case 0:
                                $trial_exit = $(".trial-exit");

                                if (!$trial_exit.length) {
                                    _context2.next = 5;
                                    break;
                                }

                                //如果有试用模板，先退出试用模板
                                window.location.href = $trial_exit.attr("data-url");
                                _context2.next = 26;
                                break;

                            case 5:
                                this.loading = new Loading('正在初始化模块');
                                _context2.prev = 6;
                                _context2.next = 9;
                                return this.delete_modules();

                            case 9:
                                content = _context2.sent;
                                _context2.next = 12;
                                return this.save_dianzhao(content);

                            case 12:
                                _context2.next = 14;
                                return this.save_daohang();

                            case 14:
                                _context2.next = 16;
                                return this.create_modules(content);

                            case 16:
                                chrome.runtime.sendMessage({
                                    op: 'unwork_tab_in_window'
                                });
                                _context2.next = 19;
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

                                                    _this.loading.update('模板更新成功，' + i + '秒后页面将刷新');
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
                                    }, _callee, _this);
                                }))();

                            case 19:
                                window.location.reload();
                                _context2.next = 26;
                                break;

                            case 22:
                                _context2.prev = 22;
                                _context2.t0 = _context2['catch'](6);

                                console.log(_context2.t0);
                                return _context2.abrupt('return', _promise2.default.reject(_context2.t0));

                            case 26:
                                ;

                            case 27:
                            case 'end':
                                return _context2.stop();
                        }
                    }
                }, _callee2, this, [[6, 22]]);
            }));

            function init() {
                return _ref.apply(this, arguments);
            }

            return init;
        }()
    }, {
        key: 'save_dianzhao',
        value: function () {
            var _ref3 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3(content) {
                var hd, user_context, edit_config, data, res;
                return _regenerator2.default.wrap(function _callee3$(_context3) {
                    while (1) {
                        switch (_context3.prev = _context3.next) {
                            case 0:
                                this.loading.update('正在保存店招');
                                hd = this.temp_data.module_infos.hd;
                                user_context = this.user_context;
                                edit_config = this.edit_config;
                                data = {
                                    "site_id": "winport",
                                    "_csrf_token": user_context.csrfToken,
                                    "site_key": user_context.siteKey,
                                    "page_name": "index",
                                    "page_type": "index",
                                    "last_modified": edit_config.lastModified,
                                    "region_type": "fluid",
                                    "segment_id": "site_header",
                                    "layout_type": "fluid",
                                    "app_name": "shopSigns",
                                    "app_key": content[0].regions[0].apps[0].appKey,
                                    "app_data": (0, _stringify2.default)({
                                        "mode": "simple",
                                        "regiontype": "fluid",
                                        "bgImgPath": hd[0].back.url,
                                        "bannerHeight": hd[0].show_image.size[1] + "px",
                                        "logoImgPath": "",
                                        "companyNameCnFontFamily": "黑体",
                                        "companyNameCnFontSize": "26px",
                                        "companyNameCnFontColor": "",
                                        "flashId": "",
                                        "flashUrl": "",
                                        "height": "",
                                        "width": "",
                                        "isUseCustomTopBanner": true,
                                        "isShowCompanyNameCn": false,
                                        "isCompanyNameCnFontBold": false,
                                        "isCompanyNameCnFontItalic": false
                                    }),
                                    "actionType": "update",
                                    "targetType": "app",
                                    "hasLog": true
                                };
                                _context3.next = 7;
                                return ajax_pc_save_module(data);

                            case 7:
                                res = _context3.sent;

                                edit_config.lastModified = res.lastModified;

                            case 9:
                            case 'end':
                                return _context3.stop();
                        }
                    }
                }, _callee3, this);
            }));

            function save_dianzhao(_x) {
                return _ref3.apply(this, arguments);
            }

            return save_dianzhao;
        }()
    }, {
        key: 'save_daohang',
        value: function () {
            var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4() {
                var user_context, edit_config, site_custom_style, site_custom_style_str, color_arr, color, data, res;
                return _regenerator2.default.wrap(function _callee4$(_context4) {
                    while (1) {
                        switch (_context4.prev = _context4.next) {
                            case 0:
                                this.loading.update('正在更新导航');
                                user_context = this.user_context;
                                edit_config = this.edit_config;
                                site_custom_style = [];
                                site_custom_style_str = $("#site-custom-style").attr("data-style");

                                if (site_custom_style_str) {
                                    site_custom_style = JSON.parse(site_custom_style_str);
                                };
                                color_arr = this.temp_data.module_infos.dh1688.dh.daohang_color;
                                color = "#" + color_arr[0].toString(16) + color_arr[1].toString(16) + color_arr[2].toString(16);
                                data = {
                                    site_id: "winport",
                                    "_csrf_token": user_context.csrfToken,
                                    "site_key": user_context.siteKey,
                                    last_modified: edit_config.lastModified,
                                    appdata: (0, _stringify2.default)({
                                        "content": [site_custom_style.slice(0, 2), {
                                            "subject": "topNavStyle",
                                            "enabled": true,
                                            "content": ".top-nav-bar { background-color: " + color + "; background-image: none; background-repeat: repeat-x; background-position: 0 0; border: none;  }\n.top-nav-bar li a { height: 30px; line-height: 30px; background-image: none;  }\n.top-nav-bar li a:hover { height: 30px; line-height: 30px; background-image: none;  }\n"
                                        }]
                                    })
                                };
                                _context4.prev = 10;
                                _context4.next = 13;
                                return ajax_pc_save_daohang(data);

                            case 13:
                                res = _context4.sent;

                                edit_config.lastModified = res.lastModified;
                                _context4.next = 20;
                                break;

                            case 17:
                                _context4.prev = 17;
                                _context4.t0 = _context4['catch'](10);
                                return _context4.abrupt('return', _promise2.default.reject(_context4.t0));

                            case 20:
                            case 'end':
                                return _context4.stop();
                        }
                    }
                }, _callee4, this, [[10, 17]]);
            }));

            function save_daohang() {
                return _ref4.apply(this, arguments);
            }

            return save_daohang;
        }()
    }, {
        key: 'delete_modules',
        value: function () {
            var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6() {

                /**
                 * 从regions删除app
                 * @param {array} regions
                 */
                var delete_app_from_regions = function () {
                    var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(layout) {
                        var regions, i, apps, j, app, data, res;
                        return _regenerator2.default.wrap(function _callee5$(_context5) {
                            while (1) {
                                switch (_context5.prev = _context5.next) {
                                    case 0:
                                        regions = layout.regions;
                                        i = 0;

                                    case 2:
                                        if (!(i < regions.length)) {
                                            _context5.next = 22;
                                            break;
                                        }

                                        apps = regions[i].apps;
                                        j = 0;

                                    case 5:
                                        if (!(j < apps.length)) {
                                            _context5.next = 19;
                                            break;
                                        }

                                        app = apps[j];

                                        if (!(["shopSigns", "topNav"].indexOf(app.name) < 0)) {
                                            _context5.next = 15;
                                            break;
                                        }

                                        data = get_mdoule_data(app, regions[i], layout);
                                        _context5.next = 11;
                                        return ajax_pc_delete_module(data);

                                    case 11:
                                        res = _context5.sent;

                                        apps.splice(j, 1);
                                        j--;
                                        edit_config.lastModified = res.lastModified;

                                    case 15:
                                        ;

                                    case 16:
                                        j++;
                                        _context5.next = 5;
                                        break;

                                    case 19:
                                        i++;
                                        _context5.next = 2;
                                        break;

                                    case 22:
                                        ;

                                    case 23:
                                    case 'end':
                                        return _context5.stop();
                                }
                            }
                        }, _callee5, this);
                    }));

                    return function delete_app_from_regions(_x2) {
                        return _ref6.apply(this, arguments);
                    };
                }();

                /**
                 * 删除模块的input信息
                 * @param {object} $this
                 * @param {object} app
                 */


                var content_attrs, content, user_context, edit_config, site_header_data, site_user_segment_102_data, get_mdoule_data, get_layout_data;
                return _regenerator2.default.wrap(function _callee6$(_context6) {
                    while (1) {
                        switch (_context6.prev = _context6.next) {
                            case 0:
                                get_layout_data = function get_layout_data($layout) {
                                    return {
                                        "id": $layout.attr("id"),
                                        "layoutId": $layout.attr("data-layout-type"),
                                        "regions": $layout.find(".region").map(function (i) {
                                            return {
                                                "type": $(this).attr("data-region-type"),
                                                "apps": $(this).children(".mod-box").map(function () {
                                                    var app = JSON.parse($(this).children(".mod").attr("data-app"));
                                                    return {
                                                        "name": app.name,
                                                        "appKey": app.id
                                                    };
                                                }).get()
                                            };
                                        }).get()
                                    };
                                };

                                get_mdoule_data = function get_mdoule_data(app, region, layout) {
                                    return {
                                        "site_id": "winport",
                                        "_csrf_token": user_context.csrfToken,
                                        "site_key": user_context.siteKey,
                                        "page_name": "index",
                                        "page_type": "index",
                                        "last_modified": edit_config.lastModified,
                                        "app_key": app.appKey,
                                        "app_name": app.name,
                                        "region_type": region.type,
                                        "segment_id": "site_header",
                                        "layout_type": layout.layoutId,
                                        "targetType": "app",
                                        "actionType": "delete",
                                        "hasLog": "true"
                                    };
                                };

                                content_attrs = ['site_header', 'site_user_segment_102', 'site_content', 'site_user_segment_103', 'site_footer', 'site_fly_top', 'site_fly_bottom', 'site_fly_left', 'site_fly_right', 'site_fly_left_bottom', 'site_fly_right_bottom'];
                                content = [];

                                content_attrs.forEach(function (attr) {
                                    var $attr = $('#' + attr);
                                    if ($attr.length) {
                                        var data = get_layout_data($attr);
                                        content.push(data);
                                    }
                                });

                                user_context = this.user_context;
                                edit_config = this.edit_config;
                                _context6.prev = 7;
                                site_header_data = content.find(function (item) {
                                    return item.id === 'site_header';
                                });

                                if (!site_header_data) {
                                    _context6.next = 12;
                                    break;
                                }

                                _context6.next = 12;
                                return delete_app_from_regions(site_header_data);

                            case 12:
                                site_user_segment_102_data = content.find(function (item) {
                                    return item.id === 'site_user_segment_102';
                                });

                                if (!site_user_segment_102_data) {
                                    _context6.next = 16;
                                    break;
                                }

                                _context6.next = 16;
                                return delete_app_from_regions(site_user_segment_102_data);

                            case 16:
                                return _context6.abrupt('return', content);

                            case 19:
                                _context6.prev = 19;
                                _context6.t0 = _context6['catch'](7);
                                return _context6.abrupt('return', _promise2.default.reject(_context6.t0));

                            case 22:
                            case 'end':
                                return _context6.stop();
                        }
                    }
                }, _callee6, this, [[7, 19]]);
            }));

            function delete_modules() {
                return _ref5.apply(this, arguments);
            }

            return delete_modules;
        }()
    }, {
        key: 'get_lunbo_name',
        value: function () {
            var _ref7 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee7() {
                var html_str, name, exec_array, exec_str;
                return _regenerator2.default.wrap(function _callee7$(_context7) {
                    while (1) {
                        switch (_context7.prev = _context7.next) {
                            case 0:
                                _context7.next = 2;
                                return ajax('/app/siteAppManage.htm?' + json_to_url({
                                    site_id: 'winport',
                                    site_key: this.user_context.siteKey,
                                    page_name: 'index',
                                    page_type: 'index',
                                    template_key: this.user_context.templateKey,
                                    region_type: 'fluid',
                                    segment_id: 'site_user_segment_102',
                                    layout_type: 'fluid',
                                    is_diy: true
                                }), {
                                    dataType: 'html'
                                });

                            case 2:
                                html_str = _context7.sent;
                                name = '';

                                try {
                                    exec_array = /data-app=['"]({[^{}]*})['"]\sdata-app-module-config[^{}]*banner/.exec(html_str);
                                    exec_str = exec_array[1].replace(/&quot;/g, '"');

                                    name = JSON.parse(exec_str).name;
                                } catch (e) {
                                    name = '_t.15160655233871:1.0.8:1516065566157';
                                }

                                return _context7.abrupt('return', name);

                            case 6:
                            case 'end':
                                return _context7.stop();
                        }
                    }
                }, _callee7, this);
            }));

            function get_lunbo_name() {
                return _ref7.apply(this, arguments);
            }

            return get_lunbo_name;
        }()
    }, {
        key: 'create_modules',
        value: function () {
            var _ref8 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee8(content) {
                var bd, user_context, edit_config, lunbo_name, i, targetName, app, data, res, module_settings;
                return _regenerator2.default.wrap(function _callee8$(_context8) {
                    while (1) {
                        switch (_context8.prev = _context8.next) {
                            case 0:
                                bd = this.temp_data.module_infos.bd;
                                user_context = this.user_context;
                                edit_config = this.edit_config;
                                _context8.prev = 3;
                                _context8.next = 6;
                                return this.get_lunbo_name();

                            case 6:
                                lunbo_name = _context8.sent;
                                i = 0;

                            case 8:
                                if (!(i < bd.length)) {
                                    _context8.next = 29;
                                    break;
                                }

                                this.loading.update('正在创建第' + (i + 1) + '个模块，共' + bd.length + '个模块');
                                targetName = bd[i].type === "lunbo" ? lunbo_name : 'newCustomContent';
                                app = {
                                    name: targetName
                                };

                                content[0].regions[0].apps.push(app);
                                data = {
                                    "site_id": "winport",
                                    "_csrf_token": user_context.csrfToken,
                                    "site_key": user_context.siteKey,
                                    "page_name": "index",
                                    "page_type": "index",
                                    "last_modified": edit_config.lastModified,
                                    "content": (0, _stringify2.default)(content),
                                    "actionType": "add",
                                    "targetName": targetName,
                                    "targetType": "app",
                                    "hasLog": true
                                };
                                _context8.next = 16;
                                return ajax_pc_add_module(data);

                            case 16:
                                res = _context8.sent;

                                app.appKey = res.appKey;
                                edit_config.lastModified = res.lastModified;
                                module_settings = null;

                                console.log(bd[i]);
                                if (bd[i].type === "lunbo") {
                                    console.log(1);
                                    module_settings = this.create_lunbo_dom({
                                        module: bd[i],
                                        user_context: user_context,
                                        options: res,
                                        targetName: lunbo_name
                                    });
                                } else {
                                    console.log(2);
                                    module_settings = this.create_normal_dom({
                                        module: bd[i],
                                        user_context: user_context,
                                        options: res
                                    });
                                }
                                _context8.next = 24;
                                return ajax_pc_save_module(module_settings);

                            case 24:
                                res = _context8.sent;

                                edit_config.lastModified = res.lastModified;

                            case 26:
                                i++;
                                _context8.next = 8;
                                break;

                            case 29:
                                _context8.next = 36;
                                break;

                            case 31:
                                _context8.prev = 31;
                                _context8.t0 = _context8['catch'](3);

                                console.log(_context8.t0);
                                content[0].regions[0].apps.pop();
                                return _context8.abrupt('return', _promise2.default.reject(_context8.t0));

                            case 36:
                            case 'end':
                                return _context8.stop();
                        }
                    }
                }, _callee8, this, [[3, 31]]);
            }));

            function create_modules(_x3) {
                return _ref8.apply(this, arguments);
            }

            return create_modules;
        }()
    }, {
        key: 'create_lunbo_dom',
        value: function create_lunbo_dom(_ref9) {
            var module = _ref9.module,
                user_context = _ref9.user_context,
                options = _ref9.options,
                targetName = _ref9.targetName;

            var lunbos = module.lunbo_infos;
            var size = lunbos[0].show_image.size;
            var banner_data = {
                site_id: 'winport',
                _csrf_token: user_context.csrfToken,
                site_key: user_context.siteKey,
                page_name: 'index',
                page_type: 'index',
                region_type: 'fluid',
                segment_id: 'site_user_segment_102',
                layout_type: 'fluid',
                last_modified: options.lastModified,
                app_name: targetName,
                app_key: options.appKey,
                app_data: (0, _stringify2.default)({
                    "imageList1": lunbos.map(function (item, i) {
                        return {
                            "image": item.show_image.url,
                            "link": item.links.length ? item.links[0].url : "",
                            "title": "",
                            "index": i
                        };
                    }),
                    "text2": size[1] + '',
                    "text5": "20",
                    "radio7": true,
                    "radio4": "3000",
                    "qie01": "leftright",
                    "radio9": true
                }),
                actionType: 'update',
                targetType: 'app',
                hasLog: true
            };
            return banner_data;
        }
    }, {
        key: 'create_normal_dom',
        value: function create_normal_dom(_ref10) {
            var module = _ref10.module,
                user_context = _ref10.user_context,
                options = _ref10.options;

            var size = module.show_image.size;
            var links = module.links;
            var area_str = "";
            links.forEach(function (link) {
                var pos = [link.position[0], link.position[1], link.position[0] + link.position[2], link.position[1] + link.position[3]];
                area_str += '<area shape="rect" coords="' + pos.join(",") + '" href="' + link.url + '" target="_blank">';
            });
            var id = 'mtw' + +new Date();
            var str = '\n            <div class="ui-position-relative" style="width: 950px; height: ' + size[1] + 'px; margin: 0 auto;">\n                <div class="ui-position-absolute" style="margin-left: -' + (size[0] / 4 + 5) + 'px; width: ' + size[0] + 'px; height: ' + size[1] + 'px;">\n                    <img src="' + module.show_image.url + '" style="width: 100%; height: 100%;" usemap="#' + id + '">\n                    <map name="' + id + '">\n                        ' + area_str + '\n                    </map>\n                </div>\n            </div> \n        ';
            var html_data = {
                "site_id": "winport",
                "_csrf_token": user_context.csrfToken,
                "site_key": user_context.siteKey,
                "page_name": "index",
                "page_type": "index",
                "region_type": "fluid",
                "segment_id": "site_header",
                "layout_type": "fluid",
                "last_modified": options.lastModified,
                "app_name": "newCustomContent",
                "app_key": options.appKey,
                "app_data": (0, _stringify2.default)({
                    "customContent": this.zip_html(str)
                }),
                "actionType": "update",
                "targetType": "app",
                "hasLog": true
            };
            return html_data;
        }
    }, {
        key: 'zip_html',
        value: function zip_html(str) {
            return str.replace(/[\s\n]+/g, " ").replace(/</g, '&lt;').replace(/>/g, '&gt;').replace("style", "&#115;tyle");
        }
    }]);
    return Pc_home_design;
}();

function afterLoaded(request) {
    if (location.host === 'design.1688.com') {
        if (request.op === "pc_1688_home_design_zhanwai") {
            var pageData = JSON.parse($('.app-globalConfig .config').attr('data-config'));
            console.log(pageData, request.data);
            if (pageData.memberLoginId !== request.data.shop_nick) {
                alert('您的美图王授权账号和旺铺账号不匹配，请退出旺铺当前账号并使用美图王授权账号登陆旺铺, 然后重新发布');
                chrome.runtime.sendMessage({
                    op: "unwork_tab_in_window"
                });
                return;
            }
            new Pc_home_design({
                data: request.data
            });
        }
    }
    // else if (
    //     location.host === 'offer.1688.com'
    // ){
    //     if (request.op === "pc_1688_detail") {
    //         const globalData = get_global_data_from_offer();
    //         const shopNick = globalData.loginId;
    //         if (shopNick == request.data.nick) {
    //             alert('您的店小美授权账号和1688账号不匹配，请退出1688当前账号并使用店小美绑定账号登陆旺铺, 然后重新发布');
    //             chrome.runtime.sendMessage({
    //                 op: "unwork_tab_in_window"
    //             });
    //             return;
    //         }
    //         pc_1688_detail({
    //             data: request.data
    //         });
    //     }
    // } 
    else if (location.host === 'work.1688.com') {
            chrome.runtime.sendMessage({
                op: "redirect_to_design"
            });
        }
}

/********************************* 功能函数 ********************************/
/**
 * 获取globaldata；
 * @returns {any}
 */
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
 * 根据url获取blob
 * @param {URL} url
 */
function get_image_blob(url) {
    return new _promise2.default(function (resolve, reject) {
        var xhr = new XMLHttpRequest(); // XMLHttpRequest 对象
        xhr.open("GET", url, true);
        xhr.send();
        xhr.responseType = "blob"; //这里是关键，它指明返回的数据的类型是二进制
        xhr.onreadystatechange = function (e) {
            if (this.readyState === 4) {
                if (this.status === 200 || this.status === 304) {
                    resolve(xhr.response);
                } else {
                    reject(xhr);
                }
            }
        };
    });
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
        var opts = $.extend({}, setting, {
            success: function success(data) {
                if (typeof data === "string") {
                    resolve(data);
                } else if (data.isSuccess) {
                    resolve(data.result);
                } else {
                    try_again.call(this, data);
                }
            },
            error: function error(xhr, textStatus, errorThrown) {
                try_again.call(this, errorThrown);
            }
        });
        $.ajax(url, opts);

        function try_again(err) {
            var _this2 = this;

            setTimeout(function () {
                tryCount++;
                if (tryCount <= retryLimit) {
                    $.ajax(_this2);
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
            return unescape(document.cookie.substring(c_start, c_end));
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

/**
 * 格式化时间
 * @param {Date} date
 */
function formatDate(date) {
    var myyear = date.getFullYear();
    var mymonth = date.getMonth() + 1;
    var myweekday = date.getDate();
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();

    function t2(num) {
        return num < 10 ? '0' + num : num;
    }
    return myyear + "-" + t2(mymonth) + "-" + t2(myweekday) + ' ' + t2(hours) + ':' + t2(minutes) + ':' + t2(seconds);
}

/**
 * 把json转成url
 * @param {Object} json
 */
function json_to_url(json) {
    return (0, _keys2.default)(json).map(function (item) {
        if (json[item] instanceof Object) {
            return item + '=' + encodeURIComponent((0, _stringify2.default)(json[item]));
        } else {
            return item + '=' + encodeURIComponent(json[item]);
        }
    }).join('&');
}

/********************************** pc端首页装修api ****************************/
/**
 * 删除模块
 * @param {object} json
 */
function ajax_pc_delete_module(json) {
    var url = "/event/app/siteAppManage/delete.htm";
    return ajax(url, {
        type: "post",
        data: json
    });
}

/**
 * 添加模块
 * @param {object} json
 */
function ajax_pc_add_module(json) {
    var url = "/event/app/siteAppManage/edit.htm";
    return ajax(url, {
        type: 'post',
        data: json
    });
}

/**
 * 保存自定义模块html
 * @param {object} json
 */
function ajax_pc_save_module(json) {
    var url = "/event/app/siteAppManage/save.htm?_input_charset=UTF-8";
    return ajax(url, {
        type: "post",
        data: json
    });
}

/**
 * 保存导航
 * @param {object} json
 */
function ajax_pc_save_daohang(json) {
    var url = "/event/app/siteCustomStyleManage/save.htm";
    return ajax(url, {
        type: "post",
        data: json
    });
}

/***/ }),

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

/***/ })

},[["./src/js/1688.js","runtime","vendor"]]]);