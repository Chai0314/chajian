(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["pdd"],{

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

/***/ "./src/js/pdd.js":
/*!***********************!*\
  !*** ./src/js/pdd.js ***!
  \***********************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _regenerator = __webpack_require__(/*! babel-runtime/regenerator */ "./node_modules/babel-runtime/regenerator/index.js");

var _regenerator2 = _interopRequireDefault(_regenerator);

var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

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

var _sparkMd = __webpack_require__(/*! ../lib/spark-md5.min */ "./src/lib/spark-md5.min.js");

var _sparkMd2 = _interopRequireDefault(_sparkMd);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

window.origin = window.location.origin;
(0, _loading2.default)(_jquery2.default); //jQuery插件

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

var goToEdit = function () {
    var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee() {
        var res, id;
        return _regenerator2.default.wrap(function _callee$(_context) {
            while (1) {
                switch (_context.prev = _context.next) {
                    case 0:
                        _context.next = 2;
                        return ajax('/earth/api/mallDecoration/query/queryMallDecorationList', {
                            type: 'post',
                            data: (0, _stringify2.default)({})
                        });

                    case 2:
                        res = _context.sent;
                        id = res.decorationList[0].decorationId;

                        window.open('/decoration/home-editor/' + id, '_self');

                    case 5:
                    case 'end':
                        return _context.stop();
                }
            }
        }, _callee, undefined);
    }));

    return function goToEdit() {
        return _ref.apply(this, arguments);
    };
}();

var replaceImageIdInModuleData = function () {
    var _ref2 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(moduleData, loading) {
        var imageMaps, list;
        return _regenerator2.default.wrap(function _callee2$(_context2) {
            while (1) {
                switch (_context2.prev = _context2.next) {
                    case 0:
                        /*   const m_data_str = JSON.stringify(moduleData);
                          const urls = m_data_str.match(/https?:\/\/(\w|\/|\.|-)+?\.(jpg|gif|png){1}?/ig);
                          const urlSize = getUrlSize(urls);
                          const { max_size, sum_size } = await ajax('/garner/mms/file/sumSize', {
                              type: 'post',
                              data: JSON.stringify({})
                          });
                          if (max_size < sum_size + urlSize) {
                              const errInfo = '图片空间容量不足';
                              alert(errInfo);
                              throw new Error(errInfo);
                          }
                          const infos = await getImageIds(urls, loading);
                          const idDict = {};
                          infos.forEach(({ url, id }) => idDict[url] = id); */

                        imageMaps = moduleData.imageMaps;
                        list = moduleData.decorationContent.list;


                        list.forEach(function (_ref3) {
                            var imgData = _ref3.store.imgData;

                            imgData.forEach(function (item) {
                                item.imgUrlId = imageMaps.find(function (o) {
                                    return o.online_pic === item.imgUrl;
                                }).file_id;
                            });
                        });
                        _context2.next = 5;
                        return getModuleTracckingInfos(list);

                    case 5:

                        moduleData.backgroundImageId = imageMaps.find(function (o) {
                            return o.online_pic === moduleData.backgroundImage;
                        }).file_id;
                        return _context2.abrupt('return', moduleData);

                    case 7:
                    case 'end':
                        return _context2.stop();
                }
            }
        }, _callee2, undefined);
    }));

    return function replaceImageIdInModuleData(_x3, _x4) {
        return _ref2.apply(this, arguments);
    };
}();

var getImageBlob = function getImageBlob(url) {
    return new _promise2.default(function (resolve) {
        var xhr = new XMLHttpRequest();
        xhr.open("get", url.replace(/^https?:/, ''), true);
        xhr.responseType = "blob";
        xhr.onload = function () {
            if (this.status == 200) {
                resolve(this.response);
            }
        };
        xhr.send();
    });
};

var getUrlSize = function () {
    var _ref4 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3(urls) {
        var size, i, blob;
        return _regenerator2.default.wrap(function _callee3$(_context3) {
            while (1) {
                switch (_context3.prev = _context3.next) {
                    case 0:
                        size = 0;
                        i = 0;

                    case 2:
                        if (!(i < urls.length)) {
                            _context3.next = 10;
                            break;
                        }

                        _context3.next = 5;
                        return getImageBlob(urls[i]);

                    case 5:
                        blob = _context3.sent;

                        size += blob.size;

                    case 7:
                        i++;
                        _context3.next = 2;
                        break;

                    case 10:
                        return _context3.abrupt('return', size);

                    case 11:
                    case 'end':
                        return _context3.stop();
                }
            }
        }, _callee3, this);
    }));

    return function getUrlSize(_x5) {
        return _ref4.apply(this, arguments);
    };
}();

/* const getUrlInfos = (url) => {
    return new Promise(async (resolve, reject) => {
        const blob = await getImageBlob(url);
        const spark = new SparkMD5.ArrayBuffer();
        const fileReader = new FileReader();
        fileReader.onload = function(e) {
            spark.append(e.target.result);
            resolve({
                extension: url.split('.').pop(),
                name: "onekey_cutout_1-副本",
                url,
                size: spark._length,
                url_md5: spark.end(),
            });
        }
        fileReader.onerror = function(err) {
            reject(err);
        }
        fileReader.readAsArrayBuffer(blob);
    })
} */

/* const getImageIds = async (urls, loading) => {
    const arr = [];
    for (let i = 0; i < urls.length; i++) {
        const url = urls[i];
        const info = await getUrlInfos(url);
        loading.update('正在创建第' + i + '图片空间图片');
        const id = await ajax('/garner/mms/file/create', {
            type: 'post',
            data: JSON.stringify(info)
        });
        arr.push({ url, id });
    }
    return arr;
} */

var getRandomId = function getRandomId() {
    var max = 99999;
    var min = 10000;
    return Math.floor(Math.random() * (max - min) + min);
};

var getHotAreaTrackingInfo = function () {
    var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(data, type, parentId) {
        var inputData, result, hotAreaTrackingInfo, index;
        return _regenerator2.default.wrap(function _callee4$(_context4) {
            while (1) {
                switch (_context4.prev = _context4.next) {
                    case 0:
                        inputData = data.map(function () {
                            return {
                                type: type + '-image-hotArea',
                                parentId: parentId
                            };
                        });
                        _context4.next = 3;
                        return ajax('/earth/api/mallDecoration/edit/genDecorationTrackingInfo', {
                            type: 'post',
                            data: (0, _stringify2.default)({
                                list: inputData
                            })
                        });

                    case 3:
                        result = _context4.sent;
                        hotAreaTrackingInfo = result.list;
                        index = 0;

                        while (index < data.length) {
                            data[index].id = hotAreaTrackingInfo[index].trackingId;
                            data[index].name = hotAreaTrackingInfo[index].trackingName;
                            index += 1;
                        };

                    case 8:
                    case 'end':
                        return _context4.stop();
                }
            }
        }, _callee4, undefined);
    }));

    return function getHotAreaTrackingInfo(_x6, _x7, _x8) {
        return _ref5.apply(this, arguments);
    };
}();

var getImgDataTrackingInfo = function () {
    var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(data, type, parentId) {
        var inputData, result, imgDataTrackingInfo, index, id;
        return _regenerator2.default.wrap(function _callee5$(_context5) {
            while (1) {
                switch (_context5.prev = _context5.next) {
                    case 0:
                        inputData = data.map(function () {
                            return {
                                type: type + '-image',
                                parentId: parentId
                            };
                        });
                        _context5.next = 3;
                        return ajax('/earth/api/mallDecoration/edit/genDecorationTrackingInfo', {
                            type: 'post',
                            data: (0, _stringify2.default)({
                                list: inputData
                            })
                        });

                    case 3:
                        result = _context5.sent;
                        imgDataTrackingInfo = result.list;
                        index = 0;

                    case 6:
                        if (!(index < data.length)) {
                            _context5.next = 16;
                            break;
                        }

                        id = imgDataTrackingInfo[index].trackingId;

                        data[index].id = id;
                        data[index].name = imgDataTrackingInfo[index].trackingName;

                        if (!data[index].hasOwnProperty('hotAreaConfigs')) {
                            _context5.next = 13;
                            break;
                        }

                        _context5.next = 13;
                        return getHotAreaTrackingInfo(data[index].hotAreaConfigs, type, id);

                    case 13:
                        index += 1;
                        _context5.next = 6;
                        break;

                    case 16:
                    case 'end':
                        return _context5.stop();
                }
            }
        }, _callee5, undefined);
    }));

    return function getImgDataTrackingInfo(_x9, _x10, _x11) {
        return _ref6.apply(this, arguments);
    };
}();

var getModuleTracckingInfos = function () {
    var _ref7 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6(data) {
        var keyDict, inputData, result, moduleInfo, index, id;
        return _regenerator2.default.wrap(function _callee6$(_context6) {
            while (1) {
                switch (_context6.prev = _context6.next) {
                    case 0:
                        keyDict = {
                            '轮播图': 'swiper',
                            '图片': 'image1',
                            '热区图片': 'hotImage'
                        };
                        inputData = data.map(function (item) {
                            return {
                                type: keyDict[item.name]
                            };
                        });
                        _context6.next = 4;
                        return ajax('/earth/api/mallDecoration/edit/genDecorationTrackingInfo', {
                            type: 'post',
                            data: (0, _stringify2.default)({
                                "list": inputData
                            })
                        });

                    case 4:
                        result = _context6.sent;
                        moduleInfo = result.list;
                        index = 0;

                    case 7:
                        if (!(index < data.length)) {
                            _context6.next = 17;
                            break;
                        }

                        id = moduleInfo[index].trackingId;

                        data[index].componentId = id;
                        data[index].trackingName = moduleInfo[index].trackingName;
                        data[index].store.componentId = id;
                        _context6.next = 14;
                        return getImgDataTrackingInfo(data[index].store.imgData, keyDict[data[index].name], id);

                    case 14:
                        index += 1;
                        _context6.next = 7;
                        break;

                    case 17:
                    case 'end':
                        return _context6.stop();
                }
            }
        }, _callee6, undefined);
    }));

    return function getModuleTracckingInfos(_x12) {
        return _ref7.apply(this, arguments);
    };
}();

var getStructureDecorationContent = function getStructureDecorationContent(data) {
    var list = data.list.map(function (item) {
        var typeDict = {
            '轮播图': 'swiper',
            '图片': 'image1',
            '热区图片': 'hotImage'
        };
        var imageDataList = [];
        if (item.name === '轮播图') {
            imageDataList = item.store.imgData.map(function (imgData) {
                var imageData = {
                    imageId: imgData.imgUrlId,
                    imageUrl: imgData.imgUrl,
                    trackingId: imgData.id,
                    trackingName: imgData.name
                };
                if (imgData.url) {
                    imageData.linkId = imgData.logInfo.goods_id;
                    imageData.linkName = '商品名称-' + getRandomId();
                    imageData.linkType = 0;
                    imageData.linkUrl = imgData.url;
                } else {
                    imageData.linkId = -1;
                    imageData.linkName = '';
                    imageData.linkType = -1;
                    imageData.linkUrl = '';
                }
                return imageData;
            });
        } else if (item.name === '图片') {
            imageDataList = item.store.imgData.map(function (imgData) {
                var imageData = {
                    imageId: imgData.imgUrlId,
                    imageUrl: imgData.imgUrl,
                    trackingId: imgData.id,
                    trackingName: imgData.name
                };
                var hotAreaConfig = imgData.hotAreaConfigs[0];
                delete imgData.hotAreaConfigs;
                imageData.linkId = hotAreaConfig.logInfo.goods_id;
                imageData.linkName = '商品名称-' + getRandomId();
                imageData.linkType = 0;
                imageData.linkUrl = hotAreaConfig.link;
                return imageData;
            });
        } else if (item.name === '热区图片') {
            imageDataList = item.store.imgData.map(function (imgData) {
                var hotAreaList = imgData.hotAreaConfigs.map(function (hotArea) {
                    return {
                        height: hotArea.height,
                        left: hotArea.left,
                        linkId: hotArea.logInfo.goods_id,
                        linkName: '商品名称-' + getRandomId(),
                        linkType: 0,
                        linkUrl: hotArea.link,
                        top: hotArea.top,
                        trackingId: hotArea.id,
                        trackingName: "热区-727227",
                        width: hotArea.width
                    };
                });
                var imageData = {
                    hotAreaList: hotAreaList,
                    imageId: imgData.imgUrlId,
                    imageUrl: imgData.imgUrl,
                    trackingId: imgData.id,
                    trackingName: imgData.name
                };
                return imageData;
            });
        }
        var listItem = {
            padding: 0,
            trackingId: item.componentId,
            trackingName: item.trackingName,
            type: typeDict[item.name],
            imageDataList: imageDataList
        };
        if (item.name !== '轮播图') {
            listItem.height = item.store.height;
        }
        return listItem;
    });
    return { list: list };
};

var main = function () {
    var _ref8 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee7(data) {
        var pageId, globalData, errInfo, loading, moduleData, structureDecorationContent, tempData, i;
        return _regenerator2.default.wrap(function _callee7$(_context7) {
            while (1) {
                switch (_context7.prev = _context7.next) {
                    case 0:
                        pageId = parseInt(location.pathname.split('/').pop());
                        _context7.next = 3;
                        return ajax('/earth/api/mallDecoration/query/queryStructureDecorationByDecorationId', {
                            type: 'post',
                            data: (0, _stringify2.default)({ "decorationId": pageId, "hasDraft": true })
                        });

                    case 3:
                        globalData = _context7.sent;

                        console.log(globalData.mallId, data.sid);

                        if (!(globalData.mallId !== parseInt(data.sid))) {
                            _context7.next = 10;
                            break;
                        }

                        errInfo = '您的美图王授权账号和拼多多管理后台账号不匹配，请退出拼多多管理后台当前账号并使用美图王授权账号登陆, 然后重新发布';

                        alert(errInfo);
                        chrome.runtime.sendMessage({
                            op: "unwork_tab_in_window"
                        });
                        throw new Error(errInfo);

                    case 10:
                        loading = new Loading('正在上传图片。。。');
                        _context7.prev = 11;
                        _context7.next = 14;
                        return replaceImageIdInModuleData(data.module_infos, loading);

                    case 14:
                        moduleData = _context7.sent;
                        structureDecorationContent = getStructureDecorationContent(moduleData.decorationContent);
                        tempData = {
                            "decorationId": pageId,
                            "backgroundImageId": globalData.decorationDetailDraft.backgroundImageId,
                            "backgroundImage": moduleData.backgroundImage,
                            "decorationHeight": moduleData.decorationHeight,
                            "decorationContent": (0, _stringify2.default)(moduleData.decorationContent),
                            "structureDecorationContent": structureDecorationContent
                        };


                        loading.update('正在保存模板');
                        _context7.next = 20;
                        return ajax('/earth/api/mallDecoration/edit/validateStructureDecoration', {
                            type: 'post',
                            data: (0, _stringify2.default)(tempData)
                        });

                    case 20:
                        _context7.next = 22;
                        return ajax('/earth/api/mallDecoration/edit/updateStructureOnlineInfoByDecorationId', {
                            type: 'post',
                            data: (0, _stringify2.default)(tempData)
                        });

                    case 22:
                        i = 3;

                    case 23:
                        if (!(i > 0)) {
                            _context7.next = 30;
                            break;
                        }

                        loading.update('模板更新成功，' + i + '秒后页面将刷新');
                        _context7.next = 27;
                        return new _promise2.default(function (resolve) {
                            setTimeout(function () {
                                resolve();
                            }, 1000);
                        });

                    case 27:
                        i--;
                        _context7.next = 23;
                        break;

                    case 30:
                        chrome.runtime.sendMessage({
                            op: "unwork_tab_in_window"
                        });
                        window.location.reload();
                        _context7.next = 37;
                        break;

                    case 34:
                        _context7.prev = 34;
                        _context7.t0 = _context7['catch'](11);

                        console.log(_context7.t0);

                    case 37:
                    case 'end':
                        return _context7.stop();
                }
            }
        }, _callee7, undefined, [[11, 34]]);
    }));

    return function main(_x13) {
        return _ref8.apply(this, arguments);
    };
}();

function afterLoaded(request) {
    if (location.pathname !== '/login') {
        if (location.pathname.indexOf('/decoration/home-edit') > -1) {
            if (request.op === "wx_pdd_home_design") {
                main(request.data);
            }
        } else {
            if (location.pathname !== '/decoration/home') {
                chrome.runtime.sendMessage({
                    op: "redirect_to_wangpu"
                });
            } else {
                if (request.op === "wx_pdd_home_design") {
                    goToEdit();
                }
            }
        }
    }
}

/***/ }),

/***/ "./src/lib/spark-md5.min.js":
/*!**********************************!*\
  !*** ./src/lib/spark-md5.min.js ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_RESULT__;

var _typeof2 = __webpack_require__(/*! babel-runtime/helpers/typeof */ "./node_modules/babel-runtime/helpers/typeof.js");

var _typeof3 = _interopRequireDefault(_typeof2);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

(function (factory) {
  if (( false ? undefined : (0, _typeof3.default)(exports)) === "object") {
    module.exports = factory();
  } else if (true) {
    !(__WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.call(exports, __webpack_require__, exports, module)) :
				__WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else { var glob; }
})(function (undefined) {
  "use strict";
  var add32 = function add32(a, b) {
    return a + b & 4294967295;
  },
      hex_chr = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];function cmn(q, a, b, x, s, t) {
    a = add32(add32(a, q), add32(x, t));return add32(a << s | a >>> 32 - s, b);
  }function md5cycle(x, k) {
    var a = x[0],
        b = x[1],
        c = x[2],
        d = x[3];a += (b & c | ~b & d) + k[0] - 680876936 | 0;a = (a << 7 | a >>> 25) + b | 0;d += (a & b | ~a & c) + k[1] - 389564586 | 0;d = (d << 12 | d >>> 20) + a | 0;c += (d & a | ~d & b) + k[2] + 606105819 | 0;c = (c << 17 | c >>> 15) + d | 0;b += (c & d | ~c & a) + k[3] - 1044525330 | 0;b = (b << 22 | b >>> 10) + c | 0;a += (b & c | ~b & d) + k[4] - 176418897 | 0;a = (a << 7 | a >>> 25) + b | 0;d += (a & b | ~a & c) + k[5] + 1200080426 | 0;d = (d << 12 | d >>> 20) + a | 0;c += (d & a | ~d & b) + k[6] - 1473231341 | 0;c = (c << 17 | c >>> 15) + d | 0;b += (c & d | ~c & a) + k[7] - 45705983 | 0;b = (b << 22 | b >>> 10) + c | 0;a += (b & c | ~b & d) + k[8] + 1770035416 | 0;a = (a << 7 | a >>> 25) + b | 0;d += (a & b | ~a & c) + k[9] - 1958414417 | 0;d = (d << 12 | d >>> 20) + a | 0;c += (d & a | ~d & b) + k[10] - 42063 | 0;c = (c << 17 | c >>> 15) + d | 0;b += (c & d | ~c & a) + k[11] - 1990404162 | 0;b = (b << 22 | b >>> 10) + c | 0;a += (b & c | ~b & d) + k[12] + 1804603682 | 0;a = (a << 7 | a >>> 25) + b | 0;d += (a & b | ~a & c) + k[13] - 40341101 | 0;d = (d << 12 | d >>> 20) + a | 0;c += (d & a | ~d & b) + k[14] - 1502002290 | 0;c = (c << 17 | c >>> 15) + d | 0;b += (c & d | ~c & a) + k[15] + 1236535329 | 0;b = (b << 22 | b >>> 10) + c | 0;a += (b & d | c & ~d) + k[1] - 165796510 | 0;a = (a << 5 | a >>> 27) + b | 0;d += (a & c | b & ~c) + k[6] - 1069501632 | 0;d = (d << 9 | d >>> 23) + a | 0;c += (d & b | a & ~b) + k[11] + 643717713 | 0;c = (c << 14 | c >>> 18) + d | 0;b += (c & a | d & ~a) + k[0] - 373897302 | 0;b = (b << 20 | b >>> 12) + c | 0;a += (b & d | c & ~d) + k[5] - 701558691 | 0;a = (a << 5 | a >>> 27) + b | 0;d += (a & c | b & ~c) + k[10] + 38016083 | 0;d = (d << 9 | d >>> 23) + a | 0;c += (d & b | a & ~b) + k[15] - 660478335 | 0;c = (c << 14 | c >>> 18) + d | 0;b += (c & a | d & ~a) + k[4] - 405537848 | 0;b = (b << 20 | b >>> 12) + c | 0;a += (b & d | c & ~d) + k[9] + 568446438 | 0;a = (a << 5 | a >>> 27) + b | 0;d += (a & c | b & ~c) + k[14] - 1019803690 | 0;d = (d << 9 | d >>> 23) + a | 0;c += (d & b | a & ~b) + k[3] - 187363961 | 0;c = (c << 14 | c >>> 18) + d | 0;b += (c & a | d & ~a) + k[8] + 1163531501 | 0;b = (b << 20 | b >>> 12) + c | 0;a += (b & d | c & ~d) + k[13] - 1444681467 | 0;a = (a << 5 | a >>> 27) + b | 0;d += (a & c | b & ~c) + k[2] - 51403784 | 0;d = (d << 9 | d >>> 23) + a | 0;c += (d & b | a & ~b) + k[7] + 1735328473 | 0;c = (c << 14 | c >>> 18) + d | 0;b += (c & a | d & ~a) + k[12] - 1926607734 | 0;b = (b << 20 | b >>> 12) + c | 0;a += (b ^ c ^ d) + k[5] - 378558 | 0;a = (a << 4 | a >>> 28) + b | 0;d += (a ^ b ^ c) + k[8] - 2022574463 | 0;d = (d << 11 | d >>> 21) + a | 0;c += (d ^ a ^ b) + k[11] + 1839030562 | 0;c = (c << 16 | c >>> 16) + d | 0;b += (c ^ d ^ a) + k[14] - 35309556 | 0;b = (b << 23 | b >>> 9) + c | 0;a += (b ^ c ^ d) + k[1] - 1530992060 | 0;a = (a << 4 | a >>> 28) + b | 0;d += (a ^ b ^ c) + k[4] + 1272893353 | 0;d = (d << 11 | d >>> 21) + a | 0;c += (d ^ a ^ b) + k[7] - 155497632 | 0;c = (c << 16 | c >>> 16) + d | 0;b += (c ^ d ^ a) + k[10] - 1094730640 | 0;b = (b << 23 | b >>> 9) + c | 0;a += (b ^ c ^ d) + k[13] + 681279174 | 0;a = (a << 4 | a >>> 28) + b | 0;d += (a ^ b ^ c) + k[0] - 358537222 | 0;d = (d << 11 | d >>> 21) + a | 0;c += (d ^ a ^ b) + k[3] - 722521979 | 0;c = (c << 16 | c >>> 16) + d | 0;b += (c ^ d ^ a) + k[6] + 76029189 | 0;b = (b << 23 | b >>> 9) + c | 0;a += (b ^ c ^ d) + k[9] - 640364487 | 0;a = (a << 4 | a >>> 28) + b | 0;d += (a ^ b ^ c) + k[12] - 421815835 | 0;d = (d << 11 | d >>> 21) + a | 0;c += (d ^ a ^ b) + k[15] + 530742520 | 0;c = (c << 16 | c >>> 16) + d | 0;b += (c ^ d ^ a) + k[2] - 995338651 | 0;b = (b << 23 | b >>> 9) + c | 0;a += (c ^ (b | ~d)) + k[0] - 198630844 | 0;a = (a << 6 | a >>> 26) + b | 0;d += (b ^ (a | ~c)) + k[7] + 1126891415 | 0;d = (d << 10 | d >>> 22) + a | 0;c += (a ^ (d | ~b)) + k[14] - 1416354905 | 0;c = (c << 15 | c >>> 17) + d | 0;b += (d ^ (c | ~a)) + k[5] - 57434055 | 0;b = (b << 21 | b >>> 11) + c | 0;a += (c ^ (b | ~d)) + k[12] + 1700485571 | 0;a = (a << 6 | a >>> 26) + b | 0;d += (b ^ (a | ~c)) + k[3] - 1894986606 | 0;d = (d << 10 | d >>> 22) + a | 0;c += (a ^ (d | ~b)) + k[10] - 1051523 | 0;c = (c << 15 | c >>> 17) + d | 0;b += (d ^ (c | ~a)) + k[1] - 2054922799 | 0;b = (b << 21 | b >>> 11) + c | 0;a += (c ^ (b | ~d)) + k[8] + 1873313359 | 0;a = (a << 6 | a >>> 26) + b | 0;d += (b ^ (a | ~c)) + k[15] - 30611744 | 0;d = (d << 10 | d >>> 22) + a | 0;c += (a ^ (d | ~b)) + k[6] - 1560198380 | 0;c = (c << 15 | c >>> 17) + d | 0;b += (d ^ (c | ~a)) + k[13] + 1309151649 | 0;b = (b << 21 | b >>> 11) + c | 0;a += (c ^ (b | ~d)) + k[4] - 145523070 | 0;a = (a << 6 | a >>> 26) + b | 0;d += (b ^ (a | ~c)) + k[11] - 1120210379 | 0;d = (d << 10 | d >>> 22) + a | 0;c += (a ^ (d | ~b)) + k[2] + 718787259 | 0;c = (c << 15 | c >>> 17) + d | 0;b += (d ^ (c | ~a)) + k[9] - 343485551 | 0;b = (b << 21 | b >>> 11) + c | 0;x[0] = a + x[0] | 0;x[1] = b + x[1] | 0;x[2] = c + x[2] | 0;x[3] = d + x[3] | 0;
  }function md5blk(s) {
    var md5blks = [],
        i;for (i = 0; i < 64; i += 4) {
      md5blks[i >> 2] = s.charCodeAt(i) + (s.charCodeAt(i + 1) << 8) + (s.charCodeAt(i + 2) << 16) + (s.charCodeAt(i + 3) << 24);
    }return md5blks;
  }function md5blk_array(a) {
    var md5blks = [],
        i;for (i = 0; i < 64; i += 4) {
      md5blks[i >> 2] = a[i] + (a[i + 1] << 8) + (a[i + 2] << 16) + (a[i + 3] << 24);
    }return md5blks;
  }function md51(s) {
    var n = s.length,
        state = [1732584193, -271733879, -1732584194, 271733878],
        i,
        length,
        tail,
        tmp,
        lo,
        hi;for (i = 64; i <= n; i += 64) {
      md5cycle(state, md5blk(s.substring(i - 64, i)));
    }s = s.substring(i - 64);length = s.length;tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];for (i = 0; i < length; i += 1) {
      tail[i >> 2] |= s.charCodeAt(i) << (i % 4 << 3);
    }tail[i >> 2] |= 128 << (i % 4 << 3);if (i > 55) {
      md5cycle(state, tail);for (i = 0; i < 16; i += 1) {
        tail[i] = 0;
      }
    }tmp = n * 8;tmp = tmp.toString(16).match(/(.*?)(.{0,8})$/);lo = parseInt(tmp[2], 16);hi = parseInt(tmp[1], 16) || 0;tail[14] = lo;tail[15] = hi;md5cycle(state, tail);return state;
  }function md51_array(a) {
    var n = a.length,
        state = [1732584193, -271733879, -1732584194, 271733878],
        i,
        length,
        tail,
        tmp,
        lo,
        hi;for (i = 64; i <= n; i += 64) {
      md5cycle(state, md5blk_array(a.subarray(i - 64, i)));
    }a = i - 64 < n ? a.subarray(i - 64) : new Uint8Array(0);length = a.length;tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];for (i = 0; i < length; i += 1) {
      tail[i >> 2] |= a[i] << (i % 4 << 3);
    }tail[i >> 2] |= 128 << (i % 4 << 3);if (i > 55) {
      md5cycle(state, tail);for (i = 0; i < 16; i += 1) {
        tail[i] = 0;
      }
    }tmp = n * 8;tmp = tmp.toString(16).match(/(.*?)(.{0,8})$/);lo = parseInt(tmp[2], 16);hi = parseInt(tmp[1], 16) || 0;tail[14] = lo;tail[15] = hi;md5cycle(state, tail);return state;
  }function rhex(n) {
    var s = "",
        j;for (j = 0; j < 4; j += 1) {
      s += hex_chr[n >> j * 8 + 4 & 15] + hex_chr[n >> j * 8 & 15];
    }return s;
  }function hex(x) {
    var i;for (i = 0; i < x.length; i += 1) {
      x[i] = rhex(x[i]);
    }return x.join("");
  }if (hex(md51("hello")) !== "5d41402abc4b2a76b9719d911017c592") {
    add32 = function add32(x, y) {
      var lsw = (x & 65535) + (y & 65535),
          msw = (x >> 16) + (y >> 16) + (lsw >> 16);return msw << 16 | lsw & 65535;
    };
  }if (typeof ArrayBuffer !== "undefined" && !ArrayBuffer.prototype.slice) {
    (function () {
      function clamp(val, length) {
        val = val | 0 || 0;if (val < 0) {
          return Math.max(val + length, 0);
        }return Math.min(val, length);
      }ArrayBuffer.prototype.slice = function (from, to) {
        var length = this.byteLength,
            begin = clamp(from, length),
            end = length,
            num,
            target,
            targetArray,
            sourceArray;if (to !== undefined) {
          end = clamp(to, length);
        }if (begin > end) {
          return new ArrayBuffer(0);
        }num = end - begin;target = new ArrayBuffer(num);targetArray = new Uint8Array(target);sourceArray = new Uint8Array(this, begin, num);targetArray.set(sourceArray);return target;
      };
    })();
  }function toUtf8(str) {
    if (/[\u0080-\uFFFF]/.test(str)) {
      str = unescape(encodeURIComponent(str));
    }return str;
  }function utf8Str2ArrayBuffer(str, returnUInt8Array) {
    var length = str.length,
        buff = new ArrayBuffer(length),
        arr = new Uint8Array(buff),
        i;for (i = 0; i < length; i += 1) {
      arr[i] = str.charCodeAt(i);
    }return returnUInt8Array ? arr : buff;
  }function arrayBuffer2Utf8Str(buff) {
    return String.fromCharCode.apply(null, new Uint8Array(buff));
  }function concatenateArrayBuffers(first, second, returnUInt8Array) {
    var result = new Uint8Array(first.byteLength + second.byteLength);result.set(new Uint8Array(first));result.set(new Uint8Array(second), first.byteLength);return returnUInt8Array ? result : result.buffer;
  }function hexToBinaryString(hex) {
    var bytes = [],
        length = hex.length,
        x;for (x = 0; x < length - 1; x += 2) {
      bytes.push(parseInt(hex.substr(x, 2), 16));
    }return String.fromCharCode.apply(String, bytes);
  }function SparkMD5() {
    this.reset();
  }SparkMD5.prototype.append = function (str) {
    this.appendBinary(toUtf8(str));return this;
  };SparkMD5.prototype.appendBinary = function (contents) {
    this._buff += contents;this._length += contents.length;var length = this._buff.length,
        i;for (i = 64; i <= length; i += 64) {
      md5cycle(this._hash, md5blk(this._buff.substring(i - 64, i)));
    }this._buff = this._buff.substring(i - 64);return this;
  };SparkMD5.prototype.end = function (raw) {
    var buff = this._buff,
        length = buff.length,
        i,
        tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        ret;for (i = 0; i < length; i += 1) {
      tail[i >> 2] |= buff.charCodeAt(i) << (i % 4 << 3);
    }this._finish(tail, length);ret = hex(this._hash);if (raw) {
      ret = hexToBinaryString(ret);
    }this.reset();return ret;
  };SparkMD5.prototype.reset = function () {
    this._buff = "";this._length = 0;this._hash = [1732584193, -271733879, -1732584194, 271733878];return this;
  };SparkMD5.prototype.getState = function () {
    return { buff: this._buff, length: this._length, hash: this._hash };
  };SparkMD5.prototype.setState = function (state) {
    this._buff = state.buff;this._length = state.length;this._hash = state.hash;return this;
  };SparkMD5.prototype.destroy = function () {
    delete this._hash;delete this._buff;delete this._length;
  };SparkMD5.prototype._finish = function (tail, length) {
    var i = length,
        tmp,
        lo,
        hi;tail[i >> 2] |= 128 << (i % 4 << 3);if (i > 55) {
      md5cycle(this._hash, tail);for (i = 0; i < 16; i += 1) {
        tail[i] = 0;
      }
    }tmp = this._length * 8;tmp = tmp.toString(16).match(/(.*?)(.{0,8})$/);lo = parseInt(tmp[2], 16);hi = parseInt(tmp[1], 16) || 0;tail[14] = lo;tail[15] = hi;md5cycle(this._hash, tail);
  };SparkMD5.hash = function (str, raw) {
    return SparkMD5.hashBinary(toUtf8(str), raw);
  };SparkMD5.hashBinary = function (content, raw) {
    var hash = md51(content),
        ret = hex(hash);return raw ? hexToBinaryString(ret) : ret;
  };SparkMD5.ArrayBuffer = function () {
    this.reset();
  };SparkMD5.ArrayBuffer.prototype.append = function (arr) {
    var buff = concatenateArrayBuffers(this._buff.buffer, arr, true),
        length = buff.length,
        i;this._length += arr.byteLength;for (i = 64; i <= length; i += 64) {
      md5cycle(this._hash, md5blk_array(buff.subarray(i - 64, i)));
    }this._buff = i - 64 < length ? new Uint8Array(buff.buffer.slice(i - 64)) : new Uint8Array(0);return this;
  };SparkMD5.ArrayBuffer.prototype.end = function (raw) {
    var buff = this._buff,
        length = buff.length,
        tail = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        i,
        ret;for (i = 0; i < length; i += 1) {
      tail[i >> 2] |= buff[i] << (i % 4 << 3);
    }this._finish(tail, length);ret = hex(this._hash);if (raw) {
      ret = hexToBinaryString(ret);
    }this.reset();return ret;
  };SparkMD5.ArrayBuffer.prototype.reset = function () {
    this._buff = new Uint8Array(0);this._length = 0;this._hash = [1732584193, -271733879, -1732584194, 271733878];return this;
  };SparkMD5.ArrayBuffer.prototype.getState = function () {
    var state = SparkMD5.prototype.getState.call(this);state.buff = arrayBuffer2Utf8Str(state.buff);return state;
  };SparkMD5.ArrayBuffer.prototype.setState = function (state) {
    state.buff = utf8Str2ArrayBuffer(state.buff, true);return SparkMD5.prototype.setState.call(this, state);
  };SparkMD5.ArrayBuffer.prototype.destroy = SparkMD5.prototype.destroy;SparkMD5.ArrayBuffer.prototype._finish = SparkMD5.prototype._finish;SparkMD5.ArrayBuffer.hash = function (arr, raw) {
    var hash = md51_array(new Uint8Array(arr)),
        ret = hex(hash);return raw ? hexToBinaryString(ret) : ret;
  };return SparkMD5;
});

/***/ }),

/***/ "jquery":
/*!*************************!*\
  !*** external "jQuery" ***!
  \*************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = jQuery;

/***/ })

},[["./src/js/pdd.js","runtime","vendor"]]]);