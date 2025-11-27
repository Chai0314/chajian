(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["doudian"],{

/***/ "./src/js/doudian.js":
/*!***************************!*\
  !*** ./src/js/doudian.js ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _keys = __webpack_require__(/*! babel-runtime/core-js/object/keys */ "./node_modules/babel-runtime/core-js/object/keys.js");

var _keys2 = _interopRequireDefault(_keys);

var _values = __webpack_require__(/*! babel-runtime/core-js/object/values */ "./node_modules/babel-runtime/core-js/object/values.js");

var _values2 = _interopRequireDefault(_values);

var _defineProperty2 = __webpack_require__(/*! babel-runtime/helpers/defineProperty */ "./node_modules/babel-runtime/helpers/defineProperty.js");

var _defineProperty3 = _interopRequireDefault(_defineProperty2);

var _slicedToArray2 = __webpack_require__(/*! babel-runtime/helpers/slicedToArray */ "./node_modules/babel-runtime/helpers/slicedToArray.js");

var _slicedToArray3 = _interopRequireDefault(_slicedToArray2);

var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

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
    var _ref12 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee10(request) {
        var _loading;

        return _regenerator2.default.wrap(function _callee10$(_context10) {
            while (1) {
                switch (_context10.prev = _context10.next) {
                    case 0:
                        if (!(location.pathname !== '/login')) {
                            _context10.next = 10;
                            break;
                        }

                        if (!(location.pathname.indexOf('/ffa/shop-editor') > -1)) {
                            _context10.next = 9;
                            break;
                        }

                        if (!(request.op === "doudian_home_design")) {
                            _context10.next = 7;
                            break;
                        }

                        // const cover = {
                        //     name: '头图',
                        //     height: 633,
                        //     width: 1125,
                        //     img: 'https://lf1-fe.ecombdstatic.com/obj/temai/16104449580abca06ff7ff5bfd036884def7da77483986e95c',
                        //     img_name: 'cccc.jpg',
                        // }
                        // request.data.module_infos.decorationContent.list.unshift(cover);
                        _loading = new Loading('正在上传图片...');
                        _context10.next = 6;
                        return new _promise2.default(function (resolve) {
                            setTimeout(function () {
                                console.log('等待5秒');
                                // loading.remove();
                                resolve();
                            }, 5000);
                        });

                    case 6:
                        main(request.data);

                    case 7:
                        _context10.next = 10;
                        break;

                    case 9:
                        if (location.pathname !== '/ffa/shop/decorate/custom/list') {
                            chrome.runtime.sendMessage({
                                op: "redirect_to_wangpu"
                            });
                        } else {
                            if (request.op === "doudian_home_design") {
                                goToEdit();
                            }
                        }

                    case 10:
                    case 'end':
                        return _context10.stop();
                }
            }
        }, _callee10, this);
    }));

    return function afterLoaded(_x15) {
        return _ref12.apply(this, arguments);
    };
}();

/**
 * 把json转成url
 * @param {Object} json
 */


var _jquery = __webpack_require__(/*! jquery */ "jquery");

var _jquery2 = _interopRequireDefault(_jquery);

var _loading2 = __webpack_require__(/*! ./loading */ "./src/js/loading.js");

var _loading3 = _interopRequireDefault(_loading2);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

window.origin = window.location.origin;
(0, _loading3.default)(_jquery2.default); //jQuery插件

_jquery2.default.ajaxSetup({
    crossDomain: false,
    cache: false,
    dataType: "json",
    contentType: 'application/json; charset=UTF-8'
});
//通知background content_type准备好了
chrome.runtime.sendMessage({
    op: 'page_loaded'
}, afterLoaded);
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
// 以时间戳获取随机数


var getRandomId = function getRandomId() {
    return new Date().getTime().toString().slice(0, 12);
};
// 从session 拿token，第一次进页面是拿不到的
var getToken = function () {
    var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee() {
        var str, obj, token;
        return _regenerator2.default.wrap(function _callee$(_context) {
            while (1) {
                switch (_context.prev = _context.next) {
                    case 0:
                        _context.next = 2;
                        return new _promise2.default(function (resolve) {
                            function gettag() {
                                var str = sessionStorage.getItem('initialUserInfo');
                                if (str) {
                                    resolve(str);
                                } else {
                                    window.requestAnimationFrame(gettag);
                                }
                            }
                            gettag();
                        });

                    case 2:
                        str = _context.sent;
                        obj = JSON.parse(str);
                        token = obj.data.token;
                        return _context.abrupt('return', token);

                    case 6:
                    case 'end':
                        return _context.stop();
                }
            }
        }, _callee, undefined);
    }));

    return function getToken() {
        return _ref.apply(this, arguments);
    };
}();
// 跳编辑
var goToEdit = function () {
    var _ref2 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2() {
        var listData;
        return _regenerator2.default.wrap(function _callee2$(_context2) {
            while (1) {
                switch (_context2.prev = _context2.next) {
                    case 0:
                        _context2.next = 2;
                        return getToken();

                    case 2:
                        _context2.t0 = _context2.sent;
                        _context2.t1 = getRandomId();
                        listData = {
                            tmp_type: 3,
                            appid: 1,
                            __token: _context2.t0,
                            _bid: 'ffa_shop',
                            _lid: _context2.t1
                        };
                        (function () {
                            var script = document.createElement('script');
                            function getTmpList(e) {
                                var tmpList = e.detail.filter(function (item) {
                                    return item.status === 0 || item.status === 1;
                                });
                                if (tmpList.length > 0) {
                                    var tmp_id = tmpList[0].tmp_id;
                                    // window.open(`/ffa/mshop/decorate/selection/edit?id=${tmp_id}`, '_self');
                                    window.open('/ffa/shop-editor/custom?id=' + tmp_id + '&directional=0&from_edit=1', '_self');
                                } else {
                                    alert('请先手动创建一个自定义装修页面，再进行此操作');
                                    chrome.runtime.sendMessage({
                                        op: "unwork_tab_in_window"
                                    });
                                }
                                document.removeEventListener('getTmpList', getTmpList);
                            }
                            document.addEventListener('getTmpList', getTmpList);
                            script.innerHTML = '\n        fetch(\'https://fxg.jinritemai.com/byteshop/window/getTmpList?' + json_to_url(listData) + '\')\n        .then(res => res.text())\n        .then(res =>{\n            const event = new CustomEvent(\'getTmpList\', {\n                detail: JSON.parse(res).data\n            });\n            document.dispatchEvent(event);\n        })\n      ';
                            document.body.appendChild(script);
                        })();

                    case 6:
                    case 'end':
                        return _context2.stop();
                }
            }
        }, _callee2, undefined);
    }));

    return function goToEdit() {
        return _ref2.apply(this, arguments);
    };
}();
// 获取编辑模版的信息
var getTmpInfo = function () {
    var _ref3 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3() {
        var id, tmpInfoData;
        return _regenerator2.default.wrap(function _callee3$(_context3) {
            while (1) {
                switch (_context3.prev = _context3.next) {
                    case 0:
                        id = new URL(location.href).searchParams.get("id");
                        _context3.t0 = id;
                        _context3.next = 4;
                        return getToken();

                    case 4:
                        _context3.t1 = _context3.sent;
                        _context3.t2 = getRandomId();
                        tmpInfoData = {
                            id: _context3.t0,
                            tmp_type: 3,
                            appid: 1,
                            __token: _context3.t1,
                            _bid: 'ffa_shop',
                            _lid: _context3.t2
                        };
                        return _context3.abrupt('return', new _promise2.default(function (resolve) {
                            var script = document.createElement('script');
                            function getTmpDetailV2(e) {
                                window.dataObj = {
                                    hot: {
                                        tmp_id: e.detail.tmp_info.tmp_id,
                                        tmp_name: e.detail.tmp_info.tmp_name,
                                        tmp_title: e.detail.tmp_info.tmp_title,
                                        tmp_url: e.detail.tmp_info.tmp_url,
                                        uniq_id: e.detail.tmp_info.uniq_id,
                                        status: e.detail.tmp_info.status
                                    }
                                    // cover:{
                                    //     material_id:e.detail.cover.material_id
                                    // }
                                };
                                document.removeEventListener('getTmpDetailV2', getTmpDetailV2);
                                resolve(dataObj);
                            }
                            document.addEventListener('getTmpDetailV2', getTmpDetailV2);
                            script.innerHTML = '\n        fetch(\'https://fxg.jinritemai.com/byteshop/window/getTmpDetailV2?' + json_to_url(tmpInfoData) + '\')\n        .then(res => res.text())\n        .then(res =>{\n            const event = new CustomEvent(\'getTmpDetailV2\', {\n                detail: JSON.parse(res).data\n            });\n            document.dispatchEvent(event);\n        })\n        ';
                            document.body.appendChild(script);
                        }));

                    case 8:
                    case 'end':
                        return _context3.stop();
                }
            }
        }, _callee3, undefined);
    }));

    return function getTmpInfo() {
        return _ref3.apply(this, arguments);
    };
}();
//生存模块 获取模块id
var createModule = function () {
    var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(pageId, I, data) {
        var mustData, infoType, coverObj, hotspot_meta_list, index, obj, createData;
        return _regenerator2.default.wrap(function _callee4$(_context4) {
            while (1) {
                switch (_context4.prev = _context4.next) {
                    case 0:
                        _context4.next = 2;
                        return getToken();

                    case 2:
                        _context4.t0 = _context4.sent;
                        _context4.t1 = getRandomId();
                        mustData = {
                            appid: 1,
                            __token: _context4.t0,
                            _bid: 'ffa_shop',
                            _lid: _context4.t1
                        };
                        infoType = {};

                        console.log('===createModule===', data.name);
                        if (data.name === '轮播图') {
                            // const img_list = [];
                            // for (let i = 0; i < data.store.imgData.length; i++) {
                            //     const obj = {
                            //         action_type: 1,
                            //         action_value: data.store.imgData[i].logInfo.goods_id,
                            //         err_msg: "",
                            //         height: data.store.imgData[i].height,
                            //         img: data.store.imgData[i].imgUrl,
                            //         img_url: data.store.imgData[i].imgUrl,
                            //         img_name: data.store.imgData[i].imgUrlId + '.jpg',
                            //         label_img: {
                            //             extra: "",
                            //             promotion_sub_type: 0,
                            //             url: "",
                            //         },
                            //         link_text: "",
                            //         material_source: 2,
                            //         pic_url: data.store.imgData[i].imgUrl,
                            //         width: 750,
                            //         maxHeight: 2000,
                            //         maxWidth: 1500,
                            //         minHeight: 0,
                            //         minWidth: 0
                            //     }
                            //     img_list.push(obj);
                            // }
                            infoType = {
                                m_type: 1,
                                material_save_type: 1
                            };
                        } else if (data.name === '头图') {
                            coverObj = {
                                custom_module_name: "店铺头图",
                                height: data.height,
                                img: data.img,
                                img_name: "",
                                index: 0,
                                layer: "店铺头图",
                                m_type: 5,
                                material_source: 0,
                                reject_reason: null,
                                width: data.width
                            };

                            infoType = {
                                m_type: 5,
                                cover: coverObj
                            };
                        } else if (data.name === '热区图片') {
                            hotspot_meta_list = [];
                            index = 0;

                            while (index < data.store.imgData[0].hotAreaConfigs.length) {
                                obj = {
                                    action_type: 1,
                                    action_value: data.store.imgData[0].hotAreaConfigs[index].logInfo.goods_id,
                                    height: data.store.imgData[0].hotAreaConfigs[index].height.toString(),
                                    id: data.store.imgData[0].hotAreaConfigs[index].id, // "7f888666-872a-4b9c-8c4f-ad6cc36ba666",
                                    index: index,
                                    name: "",
                                    reject_reason: [],
                                    subspot_id: getRandomId(),
                                    width: data.store.imgData[0].hotAreaConfigs[index].width.toString(),
                                    x: data.store.imgData[0].hotAreaConfigs[index].left.toString(),
                                    x_position: data.store.imgData[0].hotAreaConfigs[index].left.toString(),
                                    y: data.store.imgData[0].hotAreaConfigs[index].top.toString(),
                                    y_position: data.store.imgData[0].hotAreaConfigs[index].top.toString()
                                };

                                hotspot_meta_list.push(obj);
                                index++;
                            }
                            infoType = {
                                m_type: 7,
                                hotspot_banner: {
                                    custom_module_name: "热区" + I,
                                    m_type: 7,
                                    hotspot_img: {
                                        height: data.store.height,
                                        img: data.store.imgData[0].imgUrl,
                                        img_name: data.store.imgData[0].imgUrlId + '.jpg',
                                        label_img: {
                                            extra: "",
                                            promotion_sub_type: 5,
                                            url: ""
                                        },
                                        width: 750,
                                        material_source: 0
                                    },
                                    hotspot_meta_list: hotspot_meta_list
                                }
                            };
                        } else {
                            // const img_list = [];
                            // for (let i = 0; i < data.store.imgData[0].hotAreaConfigs.length; i++) {
                            //     const obj = {
                            //         action_type: 0,
                            //         action_value: data.store.imgData[0].hotAreaConfigs[0].logInfo.goods_id,
                            //         err_msg: "",
                            //         height: data.store.height,
                            //         img: data.store.imgData[0].imgUrl,
                            //         img_name: data.store.imgData[0].imgUrlId + '.jpg',
                            //         label_img: { promotion_sub_type: 5 },
                            //         link_text: "",
                            //         material_source: 0,
                            //         pic_url: data.store.imgData[0].imgUrl,
                            //         width: 750
                            //     }
                            //     img_list.push(obj);
                            // }
                            infoType = {
                                m_type: 7,
                                material_save_type: 1
                            };
                        }
                        _context4.t2 = _jquery2.default;
                        _context4.t3 = {};
                        _context4.t4 = infoType;
                        _context4.t5 = {
                            m_config_type: 1
                        };
                        _context4.t6 = {
                            m_type: 18
                        };
                        _context4.t7 = {};
                        _context4.t8 = {};
                        _context4.t9 = {};
                        _context4.t10 = {};
                        _context4.t11 = {
                            m_type: 9,
                            active_period: [],
                            custom_module_name: "限时抢购",
                            img_list: [],
                            material_id: ""
                        };
                        _context4.t12 = {
                            ids: [],
                            material_id: "",
                            personalized_recommendation: true
                        };
                        _context4.t13 = {
                            m_config_type: 1
                        };
                        _context4.t14 = {
                            content: "",
                            m_type: 23,
                            material_id: "",
                            show_type: 0
                        };
                        _context4.t15 = {};
                        _context4.next = 24;
                        return getToken();

                    case 24:
                        _context4.t16 = _context4.sent;
                        _context4.t17 = getRandomId();
                        _context4.t18 = pageId;
                        _context4.t19 = {
                            product_combination: _context4.t5,
                            top_search: _context4.t6,
                            banner: _context4.t7,
                            coupon: _context4.t8,
                            goods: _context4.t9,
                            hotspot_banner: _context4.t10,
                            count_down: _context4.t11,
                            custom_goods: _context4.t12,
                            time_buy_activity: _context4.t13,
                            bulletin: _context4.t14,
                            people_poster: _context4.t15,
                            appid: 1,
                            __token: _context4.t16,
                            _bid: 'ffa_shop',
                            _lid: _context4.t17,
                            tmp_id: _context4.t18
                        };
                        createData = _context4.t2.extend.call(_context4.t2, _context4.t3, _context4.t4, _context4.t19);
                        return _context4.abrupt('return', new _promise2.default(function (resolve) {
                            var script = document.createElement('script');
                            function updateMaterial(e) {
                                document.removeEventListener('updateMaterial', updateMaterial);
                                resolve(e.detail);
                            }
                            document.addEventListener('updateMaterial', updateMaterial);
                            script.innerHTML = '\n            fetch(\'https://fxg.jinritemai.com/byteshop/window/updateMaterialV2?' + json_to_url(mustData) + '\',{\n                method:"POST",\n                headers:{\n                    "content-type": "application/json;charset=UTF-8",\n                },\n                body:\'' + (0, _stringify2.default)(createData) + '\',\n            })\n            .then(res => res.text())\n            .then(res =>{\n                const event = new CustomEvent(\'updateMaterial\', {\n                    detail: JSON.parse(res).data\n                });\n                document.dispatchEvent(event);\n            })\n        ';
                            document.body.appendChild(script);
                        }));

                    case 30:
                    case 'end':
                        return _context4.stop();
                }
            }
        }, _callee4, undefined);
    }));

    return function createModule(_x3, _x4, _x5) {
        return _ref4.apply(this, arguments);
    };
}();
// 更新模版
var updateModule = function () {
    var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(pageId, I, data, moduleId) {
        var mustData, infoType, img_list, imgObjs, i, _data$store$imgData$i, _data$store$imgData$i2, width, height, goods_id, imgObj, obj, coverObj, hotspot_meta_list, index, _obj, _hotspot_meta_list, _data$store$imgData$, _data$store$imgData$2, _width, _height, _i, item, _obj2, hotspot_img, createData;

        return _regenerator2.default.wrap(function _callee5$(_context5) {
            while (1) {
                switch (_context5.prev = _context5.next) {
                    case 0:
                        _context5.next = 2;
                        return getToken();

                    case 2:
                        _context5.t0 = _context5.sent;
                        _context5.t1 = getRandomId();
                        mustData = {
                            appid: 1,
                            __token: _context5.t0,
                            _bid: 'ffa_shop',
                            _lid: _context5.t1
                        };
                        infoType = {};

                        console.log('===createModule===', data.name);
                        if (data.name === '轮播图') {
                            img_list = [];
                            imgObjs = [];

                            for (i = 0; i < data.store.imgData.length; i++) {
                                _data$store$imgData$i = data.store.imgData[i].imgUrl.split('_www')[1].split('-').map(Number), _data$store$imgData$i2 = (0, _slicedToArray3.default)(_data$store$imgData$i, 2), width = _data$store$imgData$i2[0], height = _data$store$imgData$i2[1];
                                goods_id = data.store.imgData[i].logInfo.goods_id;
                                imgObj = {
                                    name: "jvqgdee17yg",
                                    type: 20,
                                    value: {
                                        img: {
                                            name: 'img',
                                            type: 11,
                                            value: [{
                                                width: width,
                                                height: height,
                                                img_name: "",
                                                img_url: data.store.imgData[i].imgUrl,
                                                material_source: 1,
                                                maxHeight: 2000,
                                                maxWidth: 1500,
                                                minHeight: 0,
                                                minWidth: 0,
                                                label_img: {}
                                            }]
                                        },
                                        link: {
                                            name: 'link',
                                            type: 13,
                                            value: {
                                                action_type: 1,
                                                action_value: goods_id,
                                                link_text: ""
                                            }
                                        }

                                    }
                                };
                                obj = {
                                    action_type: 1,
                                    action_value: goods_id,
                                    err_msg: "",
                                    height: height,
                                    img: data.store.imgData[i].imgUrl,
                                    img_url: data.store.imgData[i].imgUrl,
                                    img_name: data.store.imgData[i].imgUrlId + '.jpg',
                                    label_img: {},
                                    link_text: "",
                                    material_source: 1,
                                    width: width,
                                    maxHeight: 2000,
                                    maxWidth: 1500,
                                    minHeight: 0,
                                    minWidth: 0
                                };

                                img_list.push(obj);
                                imgObjs.push(imgObj);
                            }
                            infoType = {
                                m_type: 1,
                                material_save_type: 1,
                                banner: {
                                    m_type: 1,
                                    material_id: moduleId,
                                    imgObjs: imgObjs,
                                    img_list: img_list
                                }
                            };
                        } else if (data.name === '头图') {
                            coverObj = {
                                custom_module_name: "店铺头图",
                                height: data.height,
                                img: data.img,
                                img_name: "",
                                index: 0,
                                layer: "店铺头图",
                                m_type: 5,
                                material_source: 0,
                                reject_reason: null,
                                width: data.width
                            };

                            infoType = {
                                m_type: 5,
                                cover: coverObj
                            };
                        } else if (data.name === '热区图片') {
                            hotspot_meta_list = [];
                            index = 0;

                            while (index < data.store.imgData[0].hotAreaConfigs.length) {
                                _obj = {
                                    action_type: 1,
                                    action_value: data.store.imgData[0].hotAreaConfigs[index].logInfo.goods_id,
                                    height: data.store.imgData[0].hotAreaConfigs[index].height.toString(),
                                    id: data.store.imgData[0].hotAreaConfigs[index].id, // "7f888666-872a-4b9c-8c4f-ad6cc36ba666",
                                    index: index,
                                    name: "",
                                    reject_reason: [],
                                    subspot_id: getRandomId(),
                                    width: data.store.imgData[0].hotAreaConfigs[index].width.toString(),
                                    x: data.store.imgData[0].hotAreaConfigs[index].left.toString(),
                                    x_position: data.store.imgData[0].hotAreaConfigs[index].left.toString(),
                                    y: data.store.imgData[0].hotAreaConfigs[index].top.toString(),
                                    y_position: data.store.imgData[0].hotAreaConfigs[index].top.toString()
                                };

                                hotspot_meta_list.push(_obj);
                                index++;
                            }
                            infoType = {
                                m_type: 7,
                                hotspot_banner: {
                                    custom_module_name: "热区",
                                    m_type: 7,
                                    hotspot_img: {
                                        height: data.store.height,
                                        img: data.store.imgData[0].imgUrl,
                                        img_name: data.store.imgData[0].imgUrlId + '.jpg',
                                        label_img: {
                                            extra: "",
                                            promotion_sub_type: 5,
                                            url: ""
                                        },
                                        width: 750,
                                        material_source: 0
                                    },
                                    hotspot_meta_list: hotspot_meta_list
                                }
                            };
                        } else {
                            _hotspot_meta_list = [];
                            _data$store$imgData$ = data.store.imgData[0].imgUrl.split('_www')[1].split('-').map(Number), _data$store$imgData$2 = (0, _slicedToArray3.default)(_data$store$imgData$, 2), _width = _data$store$imgData$2[0], _height = _data$store$imgData$2[1];

                            for (_i = 0; _i < data.store.imgData[0].hotAreaConfigs.length; _i++) {
                                item = data.store.imgData[0].hotAreaConfigs[0];
                                _obj2 = {
                                    action_type: 1,
                                    action_value: item.logInfo.goods_id,
                                    product_id: item.logInfo.goods_id,
                                    id: item.id,
                                    subspot_id: item.id,
                                    err_msg: "",
                                    index: _i,
                                    height: '' + item.height,
                                    width: '' + item.width,
                                    x: item.left,
                                    y: item.top,
                                    x_position: '' + item.left,
                                    y_position: '' + item.top
                                };

                                _hotspot_meta_list.push(_obj2);
                            }
                            hotspot_img = {
                                height: _height,
                                img: data.store.imgData[0].imgUrl,
                                img_name: data.store.imgData[0].imgUrlId + '.jpg',
                                img_url: data.store.imgData[0].imgUrl,
                                label_img: { extra: "", promotion_sub_type: 0, url: "" },
                                psd_id: "",
                                width: _width,
                                material_source: 2,
                                x_position: 0,
                                y_position: 0
                            };

                            infoType = {
                                m_type: 7,
                                material_save_type: 1,
                                hotspot_banner: {
                                    custom_module_name: '热区',
                                    hotspot: {
                                        hotspot_img: hotspot_img
                                    },
                                    hotspot_img: hotspot_img,
                                    hotspot_meta_list: _hotspot_meta_list,
                                    m_type: 7,
                                    material_id: moduleId
                                }
                            };
                        }
                        _context5.t2 = _jquery2.default;
                        _context5.t3 = {};
                        _context5.t4 = infoType;
                        _context5.next = 13;
                        return getToken();

                    case 13:
                        _context5.t5 = _context5.sent;
                        _context5.t6 = getRandomId();
                        _context5.t7 = pageId;
                        _context5.t8 = {
                            appid: 1,
                            __token: _context5.t5,
                            _bid: 'ffa_shop',
                            _lid: _context5.t6,
                            tmp_id: _context5.t7
                        };
                        createData = _context5.t2.extend.call(_context5.t2, _context5.t3, _context5.t4, _context5.t8);
                        return _context5.abrupt('return', new _promise2.default(function (resolve) {
                            var script = document.createElement('script');
                            function updateMaterial(e) {
                                document.removeEventListener('updateMaterial', updateMaterial);
                                resolve(e.detail);
                            }
                            document.addEventListener('updateMaterial', updateMaterial);
                            script.innerHTML = '\n            fetch(\'https://fxg.jinritemai.com/byteshop/window/updateMaterialV2?' + json_to_url(mustData) + '\',{\n                method:"POST",\n                headers:{\n                    "content-type": "application/json;charset=UTF-8",\n                },\n                body:\'' + (0, _stringify2.default)(createData) + '\',\n            })\n            .then(res => res.text())\n            .then(res =>{\n                const event = new CustomEvent(\'updateMaterial\', {\n                    detail: JSON.parse(res).data\n                });\n                document.dispatchEvent(event);\n            })\n        ';
                            document.body.appendChild(script);
                        }));

                    case 19:
                    case 'end':
                        return _context5.stop();
                }
            }
        }, _callee5, undefined);
    }));

    return function updateModule(_x6, _x7, _x8, _x9) {
        return _ref5.apply(this, arguments);
    };
}();
//保存模块
var saveModule = function () {
    var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee7(data, info) {
        var updateTmpV2 = function () {
            var _ref9 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6(e) {
                var i;
                return _regenerator2.default.wrap(function _callee6$(_context6) {
                    while (1) {
                        switch (_context6.prev = _context6.next) {
                            case 0:
                                document.removeEventListener('updateTmpV2', updateTmpV2);
                                i = 3;

                            case 2:
                                if (!(i > 0)) {
                                    _context6.next = 9;
                                    break;
                                }

                                loading.update('模板更新成功，' + i + '秒后页面将刷新');
                                _context6.next = 6;
                                return new _promise2.default(function (resolve) {
                                    setTimeout(function () {
                                        resolve();
                                    }, 1000);
                                });

                            case 6:
                                i--;
                                _context6.next = 2;
                                break;

                            case 9:
                                chrome.runtime.sendMessage({
                                    op: "unwork_tab_in_window"
                                }, function () {
                                    window.location.reload();
                                });

                            case 10:
                            case 'end':
                                return _context6.stop();
                        }
                    }
                }, _callee6, this);
            }));

            return function updateTmpV2(_x12) {
                return _ref9.apply(this, arguments);
            };
        }();

        var id, littleData, hot, loading, sorted_material_list, list, hotspot_banner, coverObj, banners, index, hot_index, banner_index, _ref7, m_id, _ref8, moduleId, hotspot_meta_list, img_list, imgObjs, i, _list$index$store$img, _list$index$store$img2, width, height, goods_id, imgObj, obj, _list$index$store$img3, _list$index$store$img4, _width2, _height2, _i2, item, _obj3, hotspot_img, _img_list, _obj4, groupData, script;

        return _regenerator2.default.wrap(function _callee7$(_context7) {
            while (1) {
                switch (_context7.prev = _context7.next) {
                    case 0:
                        id = new URL(location.href).searchParams.get("id");
                        _context7.next = 3;
                        return getToken();

                    case 3:
                        _context7.t0 = _context7.sent;
                        _context7.t1 = getRandomId();
                        littleData = {
                            appid: 1,
                            __token: _context7.t0,
                            _bid: 'ffa_shop',
                            _lid: _context7.t1
                        };
                        hot = info.hot;
                        loading = new Loading('正在上传图片。。。');
                        sorted_material_list = [];
                        list = data.module_infos.decorationContent.list;
                        hotspot_banner = {}, coverObj = {}, banners = {};
                        index = 0, hot_index = 0, banner_index = 0;

                    case 12:
                        if (!(index < list.length)) {
                            _context7.next = 26;
                            break;
                        }

                        _context7.next = 15;
                        return createModule(id, index, list[index]);

                    case 15:
                        _ref7 = _context7.sent;
                        m_id = _ref7.m_id;
                        _context7.next = 19;
                        return updateModule(id, index, list[index], m_id);

                    case 19:
                        _ref8 = _context7.sent;
                        moduleId = _ref8.m_id;
                        hotspot_meta_list = [];

                        if (list[index].name === '轮播图') {
                            banner_index++;
                            sorted_material_list.push({ mid: m_id, m_type: 1 });
                            img_list = [];
                            imgObjs = [];

                            for (i = 0; i < list[index].store.imgData.length; i++) {
                                _list$index$store$img = list[index].store.imgData[i].imgUrl.split('_www')[1].split('-').map(Number), _list$index$store$img2 = (0, _slicedToArray3.default)(_list$index$store$img, 2), width = _list$index$store$img2[0], height = _list$index$store$img2[1];
                                goods_id = list[index].store.imgData[i].logInfo.goods_id;
                                imgObj = {
                                    name: "jvqgdee17yg",
                                    type: 20,
                                    value: {
                                        img: {
                                            name: 'img',
                                            type: 11,
                                            value: [{
                                                width: width,
                                                height: height,
                                                img_name: "",
                                                img_url: list[index].store.imgData[i].imgUrl,
                                                material_source: 1,
                                                maxHeight: 2000,
                                                maxWidth: 1500,
                                                minHeight: 0,
                                                minWidth: 0,
                                                label_img: {}
                                            }]
                                        },
                                        link: {
                                            name: 'link',
                                            type: 13,
                                            value: {
                                                action_type: 1,
                                                action_value: goods_id,
                                                link_text: ""
                                            }
                                        }

                                    }
                                };
                                obj = {
                                    action_type: 1,
                                    action_value: goods_id,
                                    err_msg: "",
                                    height: height,
                                    img: list[index].store.imgData[i].imgUrl,
                                    img_url: list[index].store.imgData[i].imgUrl,
                                    img_name: list[index].store.imgData[i].imgUrlId + '.jpg',
                                    label_img: {},
                                    link_text: "",
                                    material_source: 1,
                                    width: width,
                                    maxHeight: 2000,
                                    maxWidth: 1500,
                                    minHeight: 0,
                                    minWidth: 0
                                };

                                img_list.push(obj);
                                imgObjs.push(imgObj);
                            }
                            banners = _jquery2.default.extend({}, banners, (0, _defineProperty3.default)({}, m_id, {
                                custom_module_name: "海报" + banner_index,
                                hide_title: true,
                                m_type: 1,
                                material_id: moduleId,
                                imgObjs: imgObjs,
                                img_list: img_list
                            }));
                        } else if (list[index].name === '头图') {
                            // sorted_material_list.push({ mid: moduleId, m_type: 5 });
                            coverObj = {
                                custom_module_name: "店铺头图",
                                height: list[index].height,
                                img: list[index].img,
                                img_name: "",
                                index: 0,
                                layer: "店铺头图",
                                m_type: 5,
                                material_id: moduleId,
                                material_source: 0,
                                reject_reason: null,
                                width: list[index].width
                            };
                        } else if (list[index].name === '热区图片' || list[index].name === '图片') {
                            hot_index++;
                            sorted_material_list.push({ mid: moduleId, m_type: 7 });
                            _list$index$store$img3 = list[index].store.imgData[0].imgUrl.split('_www')[1].split('-').map(Number), _list$index$store$img4 = (0, _slicedToArray3.default)(_list$index$store$img3, 2), _width2 = _list$index$store$img4[0], _height2 = _list$index$store$img4[1];

                            for (_i2 = 0; _i2 < list[index].store.imgData[0].hotAreaConfigs.length; _i2++) {
                                item = list[index].store.imgData[0].hotAreaConfigs[_i2];
                                _obj3 = {
                                    action_type: 1,
                                    action_value: item.logInfo.goods_id,
                                    product_id: item.logInfo.goods_id,
                                    id: item.id,
                                    subspot_id: item.id,
                                    err_msg: "",
                                    reject_reason: [],
                                    index: _i2,
                                    height: '' + item.height,
                                    width: '' + item.width,
                                    x: item.left * 2,
                                    y: item.top * 2,
                                    x_position: '' + item.left,
                                    y_position: '' + item.top
                                };

                                hotspot_meta_list.push(_obj3);
                            }
                            hotspot_img = {
                                height: _height2,
                                img: list[index].store.imgData[0].imgUrl,
                                img_name: list[index].store.imgData[0].imgUrlId + '.jpg',
                                img_url: list[index].store.imgData[0].imgUrl,
                                label_img: { extra: "", promotion_sub_type: 0, url: "" },
                                width: _width2,
                                material_source: 2,
                                x_position: 0,
                                y_position: 0
                            };

                            hotspot_banner = _jquery2.default.extend({}, hotspot_banner, (0, _defineProperty3.default)({}, moduleId, {
                                custom_module_name: "热区",
                                hotspot: {
                                    hotspot_img: hotspot_img
                                },
                                hotspot_img: hotspot_img,
                                hotspot_meta_list: hotspot_meta_list,
                                m_type: 7,
                                material_id: moduleId
                            }));
                        } else {
                            banner_index++;
                            sorted_material_list.push({ mid: moduleId, m_type: 1 });
                            _img_list = [];
                            _obj4 = {
                                action_type: 1,
                                action_value: list[index].store.imgData[0].hotAreaConfigs[0].logInfo.goods_id,
                                err_msg: "",
                                height: list[index].store.height * 2,
                                img: list[index].store.imgData[0].imgUrl,
                                img_name: list[index].store.imgData[0].imgUrlId + '.jpg',
                                label_img: { promotion_sub_type: 5 },
                                link_text: "",
                                material_source: 0,
                                pic_url: list[index].store.imgData[0].imgUrl,
                                width: 750,
                                product_id: list[index].store.imgData[0].hotAreaConfigs[0].logInfo.goods_id,
                                page_id: ""
                            };

                            _img_list.push(_obj4);
                            banners = _jquery2.default.extend({}, banners, (0, _defineProperty3.default)({}, moduleId, {
                                custom_module_name: "海报" + banner_index,
                                hide_title: true,
                                layer: "海报" + banner_index,
                                m_type: 1,
                                material_id: moduleId,
                                postArr: {
                                    err: "",
                                    list: _img_list,
                                    material_id: moduleId,
                                    rules: []
                                },
                                img_list: _img_list,
                                titleDataWithSwitch: { isShow: true }
                            }));
                        }
                        index++;
                        _context7.next = 12;
                        break;

                    case 26:
                        _context7.t2 = _jquery2.default;
                        _context7.t3 = {};
                        _context7.t4 = hot;
                        _context7.t5 = (0, _values2.default)(banners).length > 0 ? banners : undefined;
                        _context7.t6 = hotspot_banner;
                        _context7.t7 = sorted_material_list;
                        _context7.t8 = {};
                        _context7.next = 35;
                        return getToken();

                    case 35:
                        _context7.t9 = _context7.sent;
                        _context7.t10 = getRandomId();
                        _context7.t11 = {
                            banners: _context7.t5,
                            hotspot_banner: _context7.t6,
                            sorted_material_list: _context7.t7,
                            template_id: "",
                            isv_materials: _context7.t8,
                            tmp_type: 3,
                            publish_date: 0,
                            appid: 1,
                            __token: _context7.t9,
                            _bid: 'ffa_shop',
                            _lid: _context7.t10
                        };
                        groupData = _context7.t2.extend.call(_context7.t2, _context7.t3, _context7.t4, _context7.t11);
                        script = document.createElement('script');

                        document.addEventListener('updateTmpV2', updateTmpV2);
                        script.innerHTML = '\n        fetch(\'https://fxg.jinritemai.com/byteshop/window/updateTmpV2?' + json_to_url(littleData) + '\',{\n            method:"POST",\n            headers:{\n                "content-type": "application/json;charset=UTF-8",\n            },\n            body:\'' + (0, _stringify2.default)(groupData) + '\',\n        })\n        .then(res => res.text())\n        .then(res =>{\n            const event = new CustomEvent(\'updateTmpV2\', {\n                detail: JSON.parse(res)\n            });\n            document.dispatchEvent(event);\n        })\n    ';
                        document.body.appendChild(script);

                    case 43:
                    case 'end':
                        return _context7.stop();
                }
            }
        }, _callee7, undefined);
    }));

    return function saveModule(_x10, _x11) {
        return _ref6.apply(this, arguments);
    };
}();
var main = function () {
    var _ref10 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee9(data) {
        var sid;
        return _regenerator2.default.wrap(function _callee9$(_context9) {
            while (1) {
                switch (_context9.prev = _context9.next) {
                    case 0:
                        sid = {
                            appid: 1,
                            _: getRandomId()
                        };
                        (function () {
                            var index = function () {
                                var _ref11 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee8(e) {
                                    var sid, errInfo, objdata;
                                    return _regenerator2.default.wrap(function _callee8$(_context8) {
                                        while (1) {
                                            switch (_context8.prev = _context8.next) {
                                                case 0:
                                                    sid = e.detail.id;

                                                    document.removeEventListener('index', index);

                                                    if (!(parseInt(data.sid) !== parseInt(sid))) {
                                                        _context8.next = 7;
                                                        break;
                                                    }

                                                    errInfo = '您的美图王授权账号和抖店管理后台账号不匹配，请退出抖店管理后台当前账号并使用美图王授权账号登陆, 然后重新发布';

                                                    alert(errInfo);
                                                    chrome.runtime.sendMessage({
                                                        op: "unwork_tab_in_window"
                                                    });
                                                    throw new Error(errInfo);

                                                case 7:
                                                    _context8.next = 9;
                                                    return getTmpInfo();

                                                case 9:
                                                    objdata = _context8.sent;

                                                    saveModule(data, objdata);

                                                case 11:
                                                case 'end':
                                                    return _context8.stop();
                                            }
                                        }
                                    }, _callee8, this);
                                }));

                                return function index(_x14) {
                                    return _ref11.apply(this, arguments);
                                };
                            }();

                            var script = document.createElement('script');

                            document.addEventListener('index', index);
                            script.innerHTML = '\n        fetch(\'https://fxg.jinritemai.com/common/index/index?_=1648100396538&appid=1' + json_to_url(sid) + '\')\n        .then(res => res.text())\n        .then(res =>{\n            const event = new CustomEvent(\'index\', {\n                detail: JSON.parse(res).data\n            });\n            document.dispatchEvent(event);\n        })\n      ';
                            document.body.appendChild(script);
                        })();

                    case 2:
                    case 'end':
                        return _context9.stop();
                }
            }
        }, _callee9, undefined);
    }));

    return function main(_x13) {
        return _ref10.apply(this, arguments);
    };
}();
function json_to_url(json) {
    return (0, _keys2.default)(json).map(function (item) {
        if (json[item] instanceof Object) {
            return item + "=" + encodeURIComponent((0, _stringify2.default)(json[item]));
        } else {
            return item + "=" + encodeURIComponent(json[item]);
        }
    }).join("&");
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

/***/ }),

/***/ "jquery":
/*!*************************!*\
  !*** external "jQuery" ***!
  \*************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = jQuery;

/***/ })

},[["./src/js/doudian.js","runtime","vendor"]]]);