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

var _loading = __webpack_require__(/*! ./loading */ "./src/js/loading.js");

var _loading2 = _interopRequireDefault(_loading);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

window.origin = window.location.origin;
(0, _loading2.default)($); //jQuery插件

$.ajaxSetup({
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
        var opts = $.extend({}, setting, {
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
        $.ajax(url, opts);

        function try_again(err) {
            var _this = this;

            setTimeout(function () {
                tryCount++;
                if (tryCount <= retryLimit) {
                    $.ajax(_this);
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
                    op: "redirect_to_design"
                });
            } else {
                if (request.op === "wx_pdd_home_design") {
                    goToEdit();
                }
            }
        }
    }
}

/***/ })

},[["./src/js/pdd.js","runtime","vendor"]]]);