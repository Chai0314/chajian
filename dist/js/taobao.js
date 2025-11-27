(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["taobao"],{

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

/***/ "./src/js/taobao.js":
/*!**************************!*\
  !*** ./src/js/taobao.js ***!
  \**************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _assign = __webpack_require__(/*! babel-runtime/core-js/object/assign */ "./node_modules/babel-runtime/core-js/object/assign.js");

var _assign2 = _interopRequireDefault(_assign);

var _stringify = __webpack_require__(/*! babel-runtime/core-js/json/stringify */ "./node_modules/babel-runtime/core-js/json/stringify.js");

var _stringify2 = _interopRequireDefault(_stringify);

var _keys = __webpack_require__(/*! babel-runtime/core-js/object/keys */ "./node_modules/babel-runtime/core-js/object/keys.js");

var _keys2 = _interopRequireDefault(_keys);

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

var _loading = __webpack_require__(/*! ../js/loading */ "./src/js/loading.js");

var _loading2 = _interopRequireDefault(_loading);

var _image = __webpack_require__(/*! ../utils/image */ "./src/utils/image.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

/*
 * @Description: In User Settings Edit
 * @Author: zhangjm
 * @LastEditTime: 2019-12-16 11:02:59
 * @LastEditors: zhangjm
 */
(0, _loading2.default)($); //jQuery插件

var delay = function delay(time) {
  return new _promise2.default(function (resolve) {
    return setTimeout(resolve, time);
  });
};

//通知background content_type准备好了
chrome.runtime.sendMessage({
  op: "page_loaded"
}, afterLoaded);

$.ajaxSetup({
  crossDomain: false,
  cache: false,
  dataType: "json"
});

var getRandomInRange = function getRandomInRange(min, max) {
  if (!max) {
    max = min;
    min = 0;
  }
  return Math.floor(Math.random() * (max - min) + min);
};

var placeholdNum = function placeholdNum(num, count) {
  var numStr = String(num);
  var originLen = numStr.length;
  if (originLen < count) {
    var diff = count - originLen;
    for (var i = 0; i < diff; i++) {
      numStr = "0" + numStr;
    }
  } else {
    numStr = numStr.slice(0, count);
  }
  return numStr;
};

var getRandomId = function getRandomId() {
  return new Date().getTime() + placeholdNum(getRandomInRange(9999), 4);
};
//创建新首

var Wangpu_page_list = function () {
  function Wangpu_page_list(props) {
    var _this2 = this;

    (0, _classCallCheck3.default)(this, Wangpu_page_list);

    var globalData = this._get_config("globalData");
    if (globalData.shopId === props.data.sid) {
      new Loading("正在更新首页");
      setTimeout(function () {
        _this2["open_" + props.type + "_page"](props.data);
      }, 100);
    } else {
      setTimeout(function () {
        alert("您的美图王授权账号和旺铺账号不匹配，请退出旺铺当前账号并使用美图王授权账号登陆旺铺, 然后重新发布");
      }, 100);
      chrome.runtime.sendMessage({
        op: "unwork_tab_in_window"
      });
    }
  }

  (0, _createClass3.default)(Wangpu_page_list, [{
    key: "_get_config",
    value: function _get_config(key) {
      var script = document.createElement("script");
      script.type = "text/javascript";
      script.innerHTML = 'document.body.setAttribute("' + key + '",JSON.stringify(window.' + key + "));";
      document.body.appendChild(script);
      document.body.removeChild(script);
      var config = decodeURIComponent(document.body.getAttribute(key));
      return JSON.parse(config);
    }
  }, {
    key: "open_wx_page",
    value: function open_wx_page() {
      var _this3 = this;

      var url = "/wangpuFramework.htm?path=shop_index-index&page=1&pageSize=15&action=pageList%2FPageListAction&event_submit_do_GetMobilePageListByPath=true&_tb_token_=" + getCookie("_tb_token_") + "&_input_charset=utf-8&apiKey=listPage";
      if (location.pathname === "/wpFramework.htm") {
        url = "/wpApi.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&event_submit_do_getMobilePageListByPath=true&action=pagelist%2FWpPageListAction&parentStoreId=0&keyword=&path=index2&page=1&pageSize=15&tabId=0";
      }
      ajax(url).then(function (result) {
        var defaultPage = result.pageList.find(function (o) {
          return o.defaultPage;
        }) || result.pageList[0];
        window.pageId = defaultPage.pageId;
        _this3._open_new_page(defaultPage.decoratePageUrl);
      }, function (err) {
        console.log(err);
      });
    }
  }, {
    key: "open_pc_page",
    value: function open_pc_page() {
      var _this4 = this;

      var url = "/wangpuFramework.htm?path=basic&page=1&pageSize=100&action=pageList%2FPageListAction&event_submit_do_GetPcPageListByPath=true&_tb_token_=" + getCookie("_tb_token_") + "&_input_charset=utf-8&apiKey=listPage";
      ajax(url).then(function (result) {
        _this4._open_new_page(result[0].pageDecorateUrl);
      }, function (err) {
        console.log(err);
      });
    }
  }, {
    key: "open_detail_page",
    value: function open_detail_page(data) {
      if (data.dxmDevice && data.dxmDevice === "PC") {
        this._open_new_page("https://xiangqing.wangpu.taobao.com/new_user_panel.htm?templateId=0&clientType=0&itemId=" + data.item_id);
      } else {
        this._open_new_page("https://xiangqing.wangpu.taobao.com/new_user_panel.htm?templateId=0&clientType=1&itemId=" + data.item_id);
      }
    }
  }, {
    key: "open_batch_page",
    value: function open_batch_page(data) {
      this._open_new_page("https://xiangqing.wangpu.taobao.com/my_group.htm?isBatch=true");
    }
  }, {
    key: "_open_new_page",
    value: function _open_new_page(url) {
      window.open(url, "_self");
    }
  }]);
  return Wangpu_page_list;
}();

//无线端首页


var Wx_home_design = function () {
  function Wx_home_design(props) {
    var _this5 = this;

    (0, _classCallCheck3.default)(this, Wx_home_design);

    var _this = this;
    this.loading = new Loading("正在初始化");
    var global_data = this.global_data = get_global_data();
    this._init(global_data, props.data).then(function (data) {
      return _this5._create_module(global_data, data.init_temp_data, data.wsy_data);
    }).then(function (data) {
      return _this5._save_temp(global_data, data);
    }).then(function () {
      _this.loading.update("模板保存成功，3秒后将刷新页面");
      for (var i = 1; i < 4; i++) {
        (function (i) {
          setTimeout(function () {
            if (i < 3) {
              _this.loading.update("模板保存成功，" + (3 - i) + "秒后将刷新页面");
            } else {
              chrome.runtime.sendMessage({
                op: "unwork_tab_in_window"
              }, function () {
                window.location.reload();
              });
            }
          }, i * 1000);
        })(i);
      }
    }).catch(function (err) {
      console.log(err);
    });
  }

  (0, _createClass3.default)(Wx_home_design, [{
    key: "_init",
    value: function _init(global_data, activity_data) {
      var shopId = global_data.shopId;
      var pageId = global_data.pageId;
      var wsy_data = activity_data.module_infos.slice(1);
      var shopHeadLogo = activity_data.module_infos[0].moduleData.shopHeadLogo;
      this.loading.update("正在设置店招");
      return ajax_wx_head_logo(shopHeadLogo).then(function () {
        return ajax_wx_get_module_data({
          shopId: shopId,
          pageId: pageId
        });
      }).then(function (data) {
        var moduleList = data.moduleList;
        var len = moduleList.length;
        return new _promise2.default(function (resolve) {
          _remove(len - 1, moduleList, function () {
            resolve({
              init_temp_data: data,
              wsy_data: wsy_data
            });
          });
        });

        function _remove(index, moduleList, callback) {
          if (index < 0) {
            callback();
          } else {
            ajax_wx_remove_module({
              shopId: shopId,
              pageId: pageId,
              widgetId: moduleList[index].widgetId
            }).then(function () {
              index -= 1;
              _remove(index, moduleList, callback);
            });
          }
        }
      });
    }
  }, {
    key: "_create_module",
    value: function _create_module(global_data, temp_data, wsy_data) {
      var _this = this;
      var component_ids = {
        meiyan: 36174,
        custom: 82801,
        lunbo: 36180
      };
      var shopId = global_data.shopId;
      var pageId = global_data.pageId;
      var len = wsy_data.length;
      return new _promise2.default(function (resolve) {
        _create_module(0, len, [], temp_data, wsy_data, function (create_modules) {
          var data = $.extend({}, temp_data, {
            moduleList: create_modules
          });
          resolve(data);
        });

        function _create_module(i, max, created_modules, temp_data, wsy_data, callback) {
          if (i > max - 1) {
            if (callback) callback(created_modules);
          } else {
            _this.loading.update("正在创建第" + i + "个模块");
            var module_data = wsy_data[i];
            ajax_wx_create_module({
              shopId: shopId,
              pageId: pageId,
              componentId: component_ids[module_data.module_type],
              index: i
            }).then(function (data) {
              module_data.moduleData.hideBottom = true;
              created_modules.push($.extend({}, data, { moduleData: module_data.moduleData }));
              i = i + 1;
              _create_module(i, max, created_modules, temp_data, wsy_data, callback);
            }).catch(function (err) {
              console.log(i, err);
              _create_module(i, max, created_modules, temp_data, wsy_data, callback);
            });
          }
        }
      });
    }
  }, {
    key: "_save_temp",
    value: function _save_temp(global_data, module_data) {
      var moduleList = module_data.moduleList.map(function (item) {
        return {
          widgetId: item.widgetId,
          componentId: item.componentId,
          moduleData: $.extend({}, item.moduleData, { hideBottom: true })
        };
      });
      var moduleStatic = {};
      module_data.headList.forEach(function (item) {
        moduleStatic[item.widgetId] = {
          rootHeight: 258
        };
      });
      module_data.footList.forEach(function (item) {
        if (item.widgetId === 3) {
          moduleStatic[item.widgetId] = {
            rootHeight: 124,
            hiddenImg: [null]
          };
        } else {
          moduleStatic[item.widgetId] = {
            rootHeight: 334
          };
        }
      });
      var temp_data = {
        shopId: global_data.shopId,
        pageId: global_data.pageId,
        action: "ModuleDecorateAction",
        event_submit_do_save_list: true,
        moduleList: moduleList,
        moduleStatic: moduleStatic
      };
      this.loading.update("正在保存模板");
      console.log(temp_data);
      return ajax_wx_save_temp(temp_data).then(function () {
        return _promise2.default.resolve();
      });
    }
  }]);
  return Wx_home_design;
}();

var Wx_home_design2 = function () {
  function Wx_home_design2(props) {
    (0, _classCallCheck3.default)(this, Wx_home_design2);

    this.loading = new Loading("开始初始化旺铺2.0");
    this.containerTypes = {
      lunbo: 1900,
      custom: 1925
    };
    this.init(props.data);
  }

  (0, _createClass3.default)(Wx_home_design2, [{
    key: "removeContainers",
    value: function () {
      var _ref = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee(ids) {
        var pageId, index, id;
        return _regenerator2.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                pageId = new URL(location.href).searchParams.get("pageId");

                pageId = parseInt(pageId);
                index = 0;

              case 3:
                if (!(index < ids.length)) {
                  _context.next = 10;
                  break;
                }

                id = ids[index];
                _context.next = 7;
                return ajax("/editor/wpEditor.htm?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&action=module%2FWpContainerOpAction&event_submit_do_RemoveContainer=true&pageId=" + pageId + "&moduleId=" + id);

              case 7:
                index += 1;
                _context.next = 3;
                break;

              case 10:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function removeContainers(_x) {
        return _ref.apply(this, arguments);
      }

      return removeContainers;
    }()
  }, {
    key: "removeModules",
    value: function () {
      var _ref2 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee2(cellDataListInPage) {
        var pageId, index, ids, id, pageIds;
        return _regenerator2.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                console.log(cellDataListInPage);
                pageId = new URL(location.href).searchParams.get("pageId");

                pageId = parseInt(pageId);
                index = 0;
                ids = (0, _keys2.default)(cellDataListInPage);

              case 5:
                if (!(index < ids.length)) {
                  _context2.next = 16;
                  break;
                }

                id = ids[index];
                pageIds = cellDataListInPage[id].pageIds;

                pageIds = pageIds.filter(function (id) {
                  return id !== pageId;
                });
                console.log(id, pageIds);

                if (pageIds.length) {
                  _context2.next = 13;
                  break;
                }

                _context2.next = 13;
                return ajax("/wpApi.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&event_submit_do_DeleteModule=true&action=module%2FWpModuleOpAction&moduleId=" + id);

              case 13:
                index += 1;
                _context2.next = 5;
                break;

              case 16:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));

      function removeModules(_x2) {
        return _ref2.apply(this, arguments);
      }

      return removeModules;
    }()
  }, {
    key: "initContainers",
    value: function () {
      var _ref3 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee3() {
        var pageId, _ref4, containers, cellDataListInPage;

        return _regenerator2.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                pageId = new URL(location.href).searchParams.get("pageId");

                pageId = parseInt(pageId);
                _context3.next = 4;
                return ajax("/editor/ajax/WpGetEditorPageData.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&pageId=" + pageId);

              case 4:
                _ref4 = _context3.sent;
                containers = _ref4.moduleList;

                containers = containers.filter(function (item) {
                  return item.componentId !== 1903;
                });
                _context3.next = 9;
                return this.removeContainers(containers.map(function (container) {
                  return container.widgetId;
                }));

              case 9:
                cellDataListInPage = {};

                containers.forEach(function (item) {
                  var cellDataList = item.moduleData.cellDataList;
                  if (cellDataList) cellDataListInPage = $.extend(cellDataListInPage, cellDataList);
                });
                _context3.next = 13;
                return this.removeModules(cellDataListInPage);

              case 13:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, this);
      }));

      function initContainers() {
        return _ref3.apply(this, arguments);
      }

      return initContainers;
    }()
  }, {
    key: "createLunboInfo",
    value: function createLunboInfo(data) {
      var banner_array = data.moduleData.banner_array;

      var slideArr = [];
      var materials = [];
      banner_array.forEach(function (item) {
        var ratio = item.width / item.height;
        slideArr.push({
          image: item.image,
          width: item.width,
          height: item.height,
          image_width: item.image_width,
          image_height: item.image_height,
          linkUrl: item.url,
          ratio: ratio,
          url: item.image
        });
        materials.push({
          pictures: [{
            image: item.image,
            width: item.width,
            height: item.height,
            image_width: item.image_width,
            image_height: item.image_height,
            linkUrl: item.url,
            ratio: ratio,
            url: item.image
          }],
          url: item.url
        });
      });
      var activeSlide = slideArr[slideArr.length - 1];
      var info = {
        slideArr: slideArr,
        image: activeSlide.image,
        width: activeSlide.width,
        height: activeSlide.height,
        image_width: activeSlide.image_width,
        image_height: activeSlide.image_height,
        moduleEditTitle: "轮播图-" + Date.now(),
        algs: { materials: materials }
      };
      return info;
    }
  }, {
    key: "createHotAreaInfo",
    value: function createHotAreaInfo(data) {
      var user_define = data.moduleData.user_define;
      var userDefineItems = user_define.userDefineItems,
          width = user_define.width,
          height = user_define.height;

      var linksData = userDefineItems.filter(function (item) {
        return !!item.clickUrl;
      });
      var info = {
        hideBottom: true,
        designer_image_url: userDefineItems[0].imageUrl,
        basic_image_widget_id: "",
        width: width,
        height: height,
        image_width: userDefineItems[0].width,
        image_height: userDefineItems[0].height,
        links: linksData.map(function (item) {
          return {
            left: item.left,
            top: item.top,
            width: item.width,
            height: item.height,
            href: item.clickUrl
          };
        }),
        moduleEditTitle: "自定义模块-" + Date.now()
      };
      return info;
    }
  }, {
    key: "createModuleFormData",
    value: function createModuleFormData(data) {
      var formData = new FormData();
      (0, _keys2.default)(data).forEach(function (key) {
        var item = data[key];
        if (item instanceof Object) {
          item = (0, _stringify2.default)(item);
        }
        formData.append(key, item);
      });
      return formData;
    }
  }, {
    key: "addContainers",
    value: function () {
      var _ref5 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee4(module_infos) {
        var pageId, index, moduleData, module_type, componentId, containerRes, moduleComp, mData;
        return _regenerator2.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                pageId = new URL(location.href).searchParams.get("pageId");

                pageId = parseInt(pageId);
                index = 0;

                module_infos = module_infos.filter(function (item) {
                  return item.module_type !== "dianzhao";
                });

              case 4:
                if (!(index < module_infos.length)) {
                  _context4.next = 24;
                  break;
                }

                this.loading.update("正在添加第" + (index + 1) + "个模块");
                moduleData = module_infos[index];
                module_type = moduleData.module_type;
                componentId = this.containerTypes[module_type];

                if (!componentId) {
                  _context4.next = 21;
                  break;
                }

                _context4.next = 12;
                return ajax("/editor/wpEditor.htm", {
                  data: json_to_url({
                    _input_charset: "utf-8",
                    _tb_token_: getCookie("_tb_token_"),
                    action: "module/WpContainerOpAction",
                    event_submit_do_AddContainer: true,
                    componentId: componentId,
                    index: index,
                    pageId: pageId,
                    moduleData: {}
                  })
                });

              case 12:
                containerRes = _context4.sent;
                _context4.next = 15;
                return ajax("/editor/wpEditor.htm?", {
                  data: json_to_url({
                    _input_charset: "utf-8",
                    _tb_token_: getCookie("_tb_token_"),
                    action: "module/WpModuleOpAction",
                    event_submit_do_CreateModule: true,
                    componentId: componentId,
                    moduleData: {}
                  })
                });

              case 15:
                moduleComp = _context4.sent;

                if (module_type === "lunbo") {
                  mData = this.createLunboInfo(moduleData);
                } else if (module_type === "custom") {
                  mData = this.createHotAreaInfo(moduleData);
                }
                //更新模块
                _context4.next = 19;
                return ajax("/wpApi.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_"), {
                  type: "post",
                  data: this.createModuleFormData({
                    action: "module/WpModuleOpAction",
                    event_submit_do_UpdateModule: true,
                    moduleId: moduleComp.widgetId,
                    componentId: componentId,
                    moduleData: mData,
                    bizCode: "taobaowp",
                    _input_charset: "utf-8",
                    _tb_token_: getCookie("_tb_token_")
                  }),
                  processData: false,
                  contentType: false
                });

              case 19:
                _context4.next = 21;
                return ajax("/editor/wpEditor.htm", {
                  data: json_to_url({
                    _input_charset: "utf-8",
                    _tb_token_: getCookie("_tb_token_"),
                    action: "module/WpContainerOpAction",
                    event_submit_do_UpdateContainer: true,
                    moduleId: containerRes.widgetId,
                    componentId: componentId,
                    pageId: pageId,
                    cells: moduleComp.widgetId
                  })
                });

              case 21:
                index += 1;
                _context4.next = 4;
                break;

              case 24:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, this);
      }));

      function addContainers(_x3) {
        return _ref5.apply(this, arguments);
      }

      return addContainers;
    }()
  }, {
    key: "init",
    value: function () {
      var _ref6 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee5(data) {
        var i;
        return _regenerator2.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                _context5.next = 2;
                return this.initContainers();

              case 2:
                _context5.next = 4;
                return this.addContainers(data.module_infos);

              case 4:
                i = 3;

              case 5:
                if (!(i > 0)) {
                  _context5.next = 12;
                  break;
                }

                this.loading.update("\u6A21\u677F\u4FDD\u5B58\u6210\u529F\uFF0C" + i + "\u79D2\u540E\u5C06\u5237\u65B0\u9875\u9762");
                _context5.next = 9;
                return delay(1000);

              case 9:
                i--;
                _context5.next = 5;
                break;

              case 12:
                chrome.runtime.sendMessage({
                  op: "unwork_tab_in_window"
                }, function () {
                  window.location.reload();
                });
                // location.href = 'https://wangpu.taobao.com/wirelessPageList.htm?version=1.0#/shop_index-index/basic?tabId=0';

              case 13:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, this);
      }));

      function init(_x4) {
        return _ref6.apply(this, arguments);
      }

      return init;
    }()
  }]);
  return Wx_home_design2;
}();

var Wx_home_design3 = function () {
  function Wx_home_design3(props) {
    (0, _classCallCheck3.default)(this, Wx_home_design3);

    this.loading = new Loading("开始初始化旺铺3.0");
    this.containerTypes = {
      lunbo: 1900,
      custom: 1925
    };
    this.init(props.data);
  }

  (0, _createClass3.default)(Wx_home_design3, [{
    key: "removeContainers",
    value: function () {
      var _ref7 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee6(ids) {
        var pageId, index, id;
        return _regenerator2.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                pageId = new URL(location.href).searchParams.get("pageId");

                pageId = parseInt(pageId);
                if (!pageId) {
                  pageId = window.pageId;
                }
                index = 0;

              case 4:
                if (!(index < ids.length)) {
                  _context6.next = 11;
                  break;
                }

                id = ids[index];
                _context6.next = 8;
                return ajax("/editor/wpEditor.htm?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&action=module%2FWpContainerOpAction&event_submit_do_RemoveContainer=true&pageId=" + pageId + "&moduleId=" + id);

              case 8:
                index += 1;
                _context6.next = 4;
                break;

              case 11:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6, this);
      }));

      function removeContainers(_x5) {
        return _ref7.apply(this, arguments);
      }

      return removeContainers;
    }()
  }, {
    key: "removeModules",
    value: function () {
      var _ref8 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee7(cellDataListInPage) {
        var pageId, index, ids, id, pageIds;
        return _regenerator2.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                console.log(cellDataListInPage);
                pageId = new URL(location.href).searchParams.get("pageId");

                pageId = parseInt(pageId);
                if (!pageId) {
                  pageId = window.pageId;
                }
                index = 0;
                ids = (0, _keys2.default)(cellDataListInPage);

              case 6:
                if (!(index < ids.length)) {
                  _context7.next = 17;
                  break;
                }

                id = ids[index];
                pageIds = cellDataListInPage[id].pageIds;

                pageIds = pageIds.filter(function (id) {
                  return id !== pageId;
                });
                console.log(id, pageIds);

                if (pageIds.length) {
                  _context7.next = 14;
                  break;
                }

                _context7.next = 14;
                return ajax("/wpApi.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&event_submit_do_DeleteModule=true&action=module%2FWpModuleOpAction&moduleId=" + id);

              case 14:
                index += 1;
                _context7.next = 6;
                break;

              case 17:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7, this);
      }));

      function removeModules(_x6) {
        return _ref8.apply(this, arguments);
      }

      return removeModules;
    }()
  }, {
    key: "initContainers",
    value: function () {
      var _ref9 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee8() {
        var pageId, _ref10, pageList, _ref11, containers, cellDataListInPage;

        return _regenerator2.default.wrap(function _callee8$(_context8) {
          while (1) {
            switch (_context8.prev = _context8.next) {
              case 0:
                pageId = new URL(location.href).searchParams.get("pageId");

                pageId = parseInt(pageId);
                _context8.next = 4;
                return ajax("/wpApi.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&event_submit_do_getMobilePageListByPath=true&action=pagelist%2FWpPageListAction&parentStoreId=0&keyword=&path=index2&page=1&pageSize=10&tabId=0");

              case 4:
                _ref10 = _context8.sent;
                pageList = _ref10.pageList;

                if (!pageId) {
                  pageId = pageList[0].pageId;
                  window.decoratePageUrl = pageList[0].decoratePageUrl;
                  window.pageId = pageId;
                }
                _context8.next = 9;
                return ajax("/editor/ajax/WpGetEditorPageData.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&pageId=" + pageId);

              case 9:
                _ref11 = _context8.sent;
                containers = _ref11.moduleList;

                containers = containers.filter(function (item) {
                  return item.componentId !== 1903;
                });
                _context8.next = 14;
                return this.removeContainers(containers.map(function (container) {
                  return container.widgetId;
                }));

              case 14:
                cellDataListInPage = {};

                containers.forEach(function (item) {
                  var cellDataList = item.moduleData.cellDataList;
                  if (cellDataList) cellDataListInPage = $.extend(cellDataListInPage, cellDataList);
                });
                _context8.next = 18;
                return this.removeModules(cellDataListInPage);

              case 18:
              case "end":
                return _context8.stop();
            }
          }
        }, _callee8, this);
      }));

      function initContainers() {
        return _ref9.apply(this, arguments);
      }

      return initContainers;
    }()
  }, {
    key: "createLunboInfo",
    value: function createLunboInfo(data) {
      var banner_array = data.moduleData.banner_array;

      var slideArr = [];
      var materials = [];
      banner_array.forEach(function (item) {
        var ratio = item.width / item.height;
        slideArr.push({
          image: item.image,
          width: item.width,
          height: item.height,
          image_width: item.image_width,
          image_height: item.image_height,
          linkUrl: item.url,
          ratio: ratio,
          url: item.image
        });
        materials.push({
          pictures: [{
            image: item.image,
            width: item.width,
            height: item.height,
            image_width: item.image_width,
            image_height: item.image_height,
            linkUrl: item.url,
            ratio: ratio,
            url: item.image
          }],
          url: item.url
        });
      });
      var activeSlide = slideArr[slideArr.length - 1];
      var info = {
        slideArr: slideArr,
        image: activeSlide.image,
        width: activeSlide.width,
        height: activeSlide.height,
        image_width: activeSlide.image_width,
        image_height: activeSlide.image_height,
        moduleEditTitle: "轮播图-" + Date.now(),
        algs: { materials: materials }
      };
      return info;
    }
  }, {
    key: "createHotAreaInfo",
    value: function createHotAreaInfo(data) {
      var user_define = data.moduleData.user_define;
      var userDefineItems = user_define.userDefineItems,
          width = user_define.width,
          height = user_define.height;

      var linksData = userDefineItems.filter(function (item) {
        return !!item.clickUrl;
      });
      var info = {
        hideBottom: true,
        designer_image_url: userDefineItems[0].imageUrl,
        src: userDefineItems[0].imageUrl,
        basic_image_widget_id: "",
        width: width,
        height: height,
        image_width: userDefineItems[0].width,
        image_height: userDefineItems[0].height,
        links: linksData.map(function (item) {
          return {
            left: item.left,
            top: item.top,
            width: item.width,
            height: item.height,
            href: item.clickUrl
          };
        }),
        moduleEditTitle: "自定义模块-" + Date.now()
      };
      return info;
    }
  }, {
    key: "createModuleFormData",
    value: function createModuleFormData(data) {
      var formData = new FormData();
      (0, _keys2.default)(data).forEach(function (key) {
        var item = data[key];
        if (item instanceof Object) {
          item = (0, _stringify2.default)(item);
        }
        formData.append(key, item);
      });
      return formData;
    }
  }, {
    key: "addContainers",
    value: function () {
      var _ref12 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee9(module_infos) {
        var pageId, index, moduleData, module_type, componentId, containerRes, moduleComp, mData;
        return _regenerator2.default.wrap(function _callee9$(_context9) {
          while (1) {
            switch (_context9.prev = _context9.next) {
              case 0:
                pageId = new URL(location.href).searchParams.get("pageId");

                pageId = parseInt(pageId);
                if (!pageId) {
                  pageId = window.pageId;
                }
                index = 0;

                module_infos = module_infos.filter(function (item) {
                  return item.module_type !== "dianzhao";
                });

              case 5:
                if (!(index < module_infos.length)) {
                  _context9.next = 25;
                  break;
                }

                this.loading.update("正在添加第" + (index + 1) + "个模块");
                moduleData = module_infos[index];
                module_type = moduleData.module_type;
                componentId = this.containerTypes[module_type];

                if (!componentId) {
                  _context9.next = 22;
                  break;
                }

                _context9.next = 13;
                return ajax("/editor/wpEditor.htm", {
                  data: json_to_url({
                    _input_charset: "utf-8",
                    _tb_token_: getCookie("_tb_token_"),
                    action: "module/WpContainerOpAction",
                    event_submit_do_AddContainer: true,
                    componentId: componentId,
                    index: index,
                    pageId: pageId,
                    moduleData: {}
                  })
                });

              case 13:
                containerRes = _context9.sent;
                _context9.next = 16;
                return ajax("/editor/wpEditor.htm?", {
                  data: json_to_url({
                    _input_charset: "utf-8",
                    _tb_token_: getCookie("_tb_token_"),
                    action: "module/WpModuleOpAction",
                    event_submit_do_CreateModule: true,
                    componentId: componentId,
                    moduleData: {}
                  })
                });

              case 16:
                moduleComp = _context9.sent;

                if (module_type === "lunbo") {
                  mData = this.createLunboInfo(moduleData);
                } else if (module_type === "custom") {
                  mData = this.createHotAreaInfo(moduleData);
                }
                //更新模块
                _context9.next = 20;
                return ajax("/wpApi.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_"), {
                  type: "post",
                  data: this.createModuleFormData({
                    action: "module/WpModuleOpAction",
                    event_submit_do_UpdateModule: true,
                    moduleId: moduleComp.widgetId,
                    componentId: componentId,
                    moduleData: mData,
                    bizCode: "taobaowp",
                    _input_charset: "utf-8",
                    _tb_token_: getCookie("_tb_token_")
                  }),
                  processData: false,
                  contentType: false
                });

              case 20:
                _context9.next = 22;
                return ajax("/editor/wpEditor.htm", {
                  data: json_to_url({
                    _input_charset: "utf-8",
                    _tb_token_: getCookie("_tb_token_"),
                    action: "module/WpContainerOpAction",
                    event_submit_do_UpdateContainer: true,
                    moduleId: containerRes.widgetId,
                    componentId: componentId,
                    pageId: pageId,
                    cells: moduleComp.widgetId
                  })
                });

              case 22:
                index += 1;
                _context9.next = 5;
                break;

              case 25:
              case "end":
                return _context9.stop();
            }
          }
        }, _callee9, this);
      }));

      function addContainers(_x7) {
        return _ref12.apply(this, arguments);
      }

      return addContainers;
    }()
  }, {
    key: "init",
    value: function () {
      var _ref13 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee10(data) {
        var i;
        return _regenerator2.default.wrap(function _callee10$(_context10) {
          while (1) {
            switch (_context10.prev = _context10.next) {
              case 0:
                _context10.next = 2;
                return this.initContainers();

              case 2:
                _context10.next = 4;
                return this.addContainers(data.module_infos);

              case 4:
                i = 3;

              case 5:
                if (!(i > 0)) {
                  _context10.next = 12;
                  break;
                }

                this.loading.update("\u6A21\u677F\u4FDD\u5B58\u6210\u529F\uFF0C" + i + "\u79D2\u540E\u5C06\u5237\u65B0\u9875\u9762");
                _context10.next = 9;
                return delay(1000);

              case 9:
                i--;
                _context10.next = 5;
                break;

              case 12:
                chrome.runtime.sendMessage({
                  op: "unwork_tab_in_window"
                }, function () {
                  if (window.decoratePageUrl) {
                    window.open(window.decoratePageUrl, "_self");
                  } else {
                    window.location.reload();
                  }
                });
                // location.href = 'https://wangpu.taobao.com/wirelessPageList.htm?version=1.0#/shop_index-index/basic?tabId=0';

              case 13:
              case "end":
                return _context10.stop();
            }
          }
        }, _callee10, this);
      }));

      function init(_x8) {
        return _ref13.apply(this, arguments);
      }

      return init;
    }()
  }]);
  return Wx_home_design3;
}();

//loading插件


var Loading = function () {
  function Loading(props) {
    (0, _classCallCheck3.default)(this, Loading);

    this.create_loading(props);
  }

  (0, _createClass3.default)(Loading, [{
    key: "create_loading",
    value: function create_loading(msg) {
      var msg = msg || "正在处理，请不要乱动页面";
      $("body").loading({
        loadingWidth: 360,
        name: "test",
        discription: msg,
        direction: "column",
        type: "origin",
        // originBg:'#71EA71',
        originDivWidth: 150,
        originDivHeight: 150,
        originWidth: 16,
        originHeight: 16,
        smallLoading: false,
        loadingMaskBg: "rgba(0,0,0,0.2)"
      });
    }
  }, {
    key: "update",
    value: function update(msg) {
      $(".cpt-loading-mask .loading-discription").text(msg);
    }
  }, {
    key: "remove",
    value: function remove(loadingName) {
      var loadingName = loadingName || "";
      if (loadingName == "") {
        $(".cpt-loading-mask").remove();
      } else {
        var name = loadingName || "loadingName";
        $(".cpt-loading-mask[data-name=" + name + "]").remove();
      }
    }
  }]);
  return Loading;
}();

var Pc_home_design = function () {
  function Pc_home_design(props) {
    var _this6 = this;

    (0, _classCallCheck3.default)(this, Pc_home_design);

    this.siteCategoryId = $("input[name=siteCategoryId]").val();
    var _this = this;
    var data = this.data = props.data;
    var body_back = data.module_infos.back;
    var hd = data.module_infos.hd[0];
    var bds = data.module_infos.bd;
    var ds_config = this.ds_config = this._get_config("ds_config");
    var my_url = parseURL(location.href);
    ds_config.pageId = parseInt(my_url.params.pageId);
    this.loading = new Loading("正在保存页头背景");
    var layout_data = null;
    this.loading.update("正在初始化页面布局");
    ajax_pc_get_layout(ds_config.sid, ds_config.pageId).then(function (layout_data) {
      return _this6.init_layout(ds_config, layout_data);
    }).then(function (data) {
      layout_data = data;
      _this6.loading.update("正在保存页头背景");
      if (["2", "3"].indexOf(_this6.siteCategoryId) > -1) {
        return _this6.save_back(ds_config, "hdfile", hd.back);
      } else {
        return _this6.save_back(ds_config, "hdfile", {
          show_color: false,
          url: "",
          color: "#ffffff"
        });
      }
    }).then(function () {
      _this6.loading.update("正在保存页面背景");
      return _this6.save_back(ds_config, "bdfile", {
        show_color: false,
        url: "",
        color: "#ffffff"
      });
    }).then(function () {
      return _this6.add_modules(ds_config, layout_data, hd, bds, body_back);
    }).then(function () {
      return _this6.save_nav(ds_config, layout_data, hd.back);
    }).then(function () {
      _this6.loading.update("模板保存成功，3秒后将刷新页面");
      for (var i = 1; i < 4; i++) {
        (function (i) {
          setTimeout(function () {
            if (i < 3) {
              _this.loading.update("模板保存成功，" + (3 - i) + "秒后将刷新页面");
            } else {
              chrome.runtime.sendMessage({
                op: "unwork_tab_in_window"
              }, function () {
                window.location.reload();
              });
            }
          }, i * 1000);
        })(i);
      }
    });
  }

  (0, _createClass3.default)(Pc_home_design, [{
    key: "save_nav",
    value: function save_nav(ds_config, layout_data, hd) {
      var nav_data = layout_data.pageStruct.hd[0].main[1];
      var css_str = "";
      css_str = "body{" + css_str + "background-position: center 0; background-repeat: repeat;}";
      if (["1"].indexOf(this.siteCategoryId) > -1) {
        var head_css = "";
        if (hd.show_color) {
          head_css += "background-color:" + hd.color + ";";
        }
        if (hd.url) {
          head_css += "background-image:url(" + hd.url + ");";
        }
        head_css = "div.skin-box-bd {" + "  position: relative;" + "  top: -150px;" + "  left: -485px;" + "  width: 1920px;" + "  padding-top: 150px;" + "  line-height: 100px;" + head_css + "  padding-left: 485px;" + "  background-repeat: no-repeat;" + "  background-position: 0 0;" + "}";
        css_str += head_css;
      }
      var json = {
        action: "module/ModuleAction",
        event_submit_do_SaveParam: true,
        printInModule: true,
        sDefault: false,
        css: "",
        menusForShow: {
          menus: [{ type: 0, pageId: ds_config.pageId, menus: [] }]
        },
        selfDefinedCss: css_str,
        widgetId: nav_data.moduleWidgetId,
        sid: ds_config.sid,
        pageId: ds_config.pageId,
        _tb_token_: getCookie("_tb_token_")
      };
      return ajax_pc_save_nav(json);
    }
  }, {
    key: "init_layout",
    value: function init_layout(ds_config, layout_data) {
      var _this = this;
      var bd = layout_data.pageStruct.bd;
      var ft = layout_data.pageStruct.ft[0];

      function remove_ft() {
        if (ft.main.length) {
          var json = {
            opt: "del",
            module_id: ft.main[0].moduleWidgetId,
            from: ft.layoutWidgetId + "-main-0",
            to: "-1",
            _input_charset: "utf-8",
            sid: ds_config.sid,
            pageType: ds_config.pageType,
            pageId: ds_config.pageId,
            _tb_token_: getCookie("_tb_token_")
          };
          return ajax_pc_remove_module(json);
        } else {
          return _promise2.default.resolve();
        }
      }

      return new _promise2.default(function (resolve, reject) {
        remove_ft().then(function () {
          remove_layout();
        });
        function remove_layout() {
          if (bd.length > 1) {
            ajax_pc_remove_layout(bd[0].layoutWidgetId, ds_config.sid, ds_config.pageId).then(function () {
              bd.shift();
              remove_layout();
            }, function (err) {
              reject(err);
            });
          } else {
            var lay_com_id = ["2", "3"].indexOf(_this.siteCategoryId) > -1 ? 231 : 1;
            ajax_pc_add_layout(lay_com_id, ds_config.sid, ds_config.pageId).then(function (layoutWidgetId) {
              bd.push({
                cssName: "grid-m0",
                layoutBar: {},
                layoutCompId: lay_com_id,
                layoutWidgetId: layoutWidgetId,
                main: []
              });
              return ajax_pc_remove_layout(bd[0].layoutWidgetId, ds_config.sid, ds_config.pageId).then(function () {
                bd.shift();
                resolve(layout_data);
              });
            }).catch(function (err) {
              reject(err);
            });
          }
        }
      });
    }
  }, {
    key: "save_back",
    value: function save_back(ds_config, type, back) {
      var formData = new FormData();
      formData.append("action", "template/StyleAction");
      formData.append("event_submit_do_configImg", true);
      formData.append("sid", ds_config.sid);
      formData.append("_tb_token_", getCookie("_tb_token_"));
      formData.append("region", type === "hdfile" ? "hd" : "content");
      formData.append("bgAlign", "center 0");
      formData.append("bgRepeat", "repeat");
      formData.append("isShowBgColor", back.show_color ? 1 : 0);
      formData.append("bgColor", back.color.slice(1));
      formData.append("useAll", "all");
      if (back.url !== "") {
        return get_image_blob(back.url).then(function (blob) {
          formData.append(type, blob, "back.jpg");
          return ajax_pc_save_back(formData);
        });
      } else {
        formData.append("bgImg", "about:blank");
        return ajax_pc_save_back(formData);
      }
    }
  }, {
    key: "add_modules",
    value: function add_modules(ds_config, layout_data, hd_data, bds_data, body_back) {
      var _this7 = this;

      return new _promise2.default(function (success) {
        var _this = _this7;
        _this7.loading.update("正在保存店招");
        var all_len = bds_data.length;
        save_dianzhao(ds_config, layout_data, _this.create_dianzhao_dom(hd_data)).then(function () {
          add_module(0, ds_config, layout_data, bds_data, all_len);
        });

        function save_dianzhao(ds_config, layout_data, dianzhao_data) {
          var hd = layout_data.pageStruct.hd[0];
          return new _promise2.default(function (resolve, reject) {
            fn(ds_config, layout_data, dianzhao_data);
            function fn(ds_config, layout_data, dianzhao_data) {
              $.extend(dianzhao_data, {
                action: "module/ModuleAction",
                event_submit_do_SaveParam: true,
                printInModule: true,
                isDefault: false,
                bannerType: "self",
                showTitle: true,
                picture: "",
                contentHight: 150,
                navHight: 30,
                sid: ds_config.sid,
                pageId: ds_config.pageId,
                _tb_token_: getCookie("_tb_token_")
              });
              if (hd.main.length < 2) {
                var input_data = {
                  layout: hd.layoutWidgetId + "-main-" + 0,
                  width: 950,
                  module_comp_id: 5001,
                  sid: ds_config.sid,
                  pageType: ds_config.page_type,
                  pageId: ds_config.pageId,
                  _tb_token_: getCookie("_tb_token_"),
                  sectionName: "designLayout"
                };
                ajax_pc_add_module(input_data, ds_config.sid, ds_config.pageId, ds_config.page_type).then(function (widgetId) {
                  dianzhao_data.widgetId = widgetId;
                  hd.main.unshift({
                    moduleId: 5001,
                    moduleWidgetId: widgetId,
                    title: "店铺招牌"
                  });
                  setTimeout(function () {
                    save_dianzhao_after_get_module(dianzhao_data);
                  }, 3000);
                }, function (err) {
                  console.log(err, "添加店招模块失败");
                });
              } else {
                dianzhao_data.widgetId = hd.main[0].moduleWidgetId;
                save_dianzhao_after_get_module(dianzhao_data);
              }

              function save_dianzhao_after_get_module(dianzhao_data) {
                ajax_pc_save_dianzhao(dianzhao_data).then(function (data) {
                  resolve();
                }, function (err) {
                  console.log(err, "保存店招失败");
                });
              }
            }
          });
        }

        function add_module(module_index, ds_config, layout_data, modules_data, all_len) {
          var str = _this.create_back_dom(body_back) + modules_data.map(function (m) {
            return _this.create_module_dom(m);
          }).join("");
          var input_data = {
            layout: layout_data.pageStruct.bd[0].layoutWidgetId + "-main-" + module_index,
            width: 750,
            module_comp_id: 5003,
            sid: ds_config.sid,
            pageType: ds_config.page_type,
            pageId: ds_config.pageId,
            _tb_token_: getCookie("_tb_token_"),
            sectionName: "designLayout"
          };
          _this.loading.update("正在保存模块");
          ajax_pc_add_module(input_data, ds_config.sid, ds_config.pageId, ds_config.page_type).then(function (module_id) {
            var module_data = {
              content: str,
              enc: "™",
              isDefault: false,
              showTitle: false,
              title: "自定义内容区",
              widgetId: module_id,
              sid: ds_config.sid,
              pageId: ds_config.pageId,
              _tb_token_: getCookie("_tb_token_")
            };
            module_index += 1;

            save_module(module_data);

            function save_module(module_data) {
              setTimeout(function () {
                ajax_pc_module_save(module_data).then(function (data) {
                  success();
                }, function (err) {
                  console.log("操作频繁，保存模块失败");
                });
              }, 3000);
            }
          }, function (err) {
            console.log(err, "创建模块失败");
          });
        }
      });
    }
  }, {
    key: "_get_config",
    value: function _get_config(key) {
      var script = document.createElement("script");
      script.type = "text/javascript";
      script.innerHTML = 'document.body.setAttribute("' + key + '",JSON.stringify(window.' + key + "));";
      document.body.appendChild(script);
      document.body.removeChild(script);
      var config = decodeURIComponent(document.body.getAttribute(key));
      return JSON.parse(config);
    }
  }, {
    key: "create_dom",
    value: function create_dom(data) {
      var size = data.show_image.size;
      var id = "mtw" + parseInt(Math.random() * 1e11);
      var area_str = "";
      data.links.forEach(function (item) {
        var pos = item.position;
        area_str += '<area style="outline:none;" target="_blank" shape="rect" coords="' + pos.join(",") + '" href="' + item.url + '" />';
      });
      var offset_l = 200;
      var pos = "";
      if (["2", "3"].indexOf(this.siteCategoryId) > -1 || data.type === "dianzhao") {
        offset_l = 0;
      }
      if (data.type === "dianzhao") {
        pos = "position: relative; z-index: 10;";
      }
      var width = ["1", "2"].indexOf(this.siteCategoryId) > -1 ? 950 : 990;
      var className = ["1", "2"].indexOf(this.siteCategoryId) > -1 ? "most-footer footer-more-trigger" : "sn-simple-logo";
      var str = '<div style="height: ' + size[1] + "px; " + pos + '">' + '    <div class="' + className + '"' + '        style="left:0;right:0;width:' + width + "px;height:" + size[1] + 'px;top:auto;margin: 0 auto;padding:0;border:none;z-index:1;background:none;visibility:visible;">' + '        <div class="' + className + '"' + '            style="left:' + ((width - size[0]) / 2 - offset_l) + "px;top:0;width:" + size[0] + "px;height:" + size[1] + 'px;border:none;padding:0;background:none;visibility:visible;">' + '            <img src="' + data.show_image.url + '" usemap="#' + id + '" />' + '            <map name="' + id + '">' + area_str + "            </map>" + "        </div>" + "    </div>" + "</div>";
      return str;
    }
  }, {
    key: "create_back_dom",
    value: function create_back_dom(body_back) {
      var _this = this;
      var className = "";
      var width = 0;
      if (["1", "2"].indexOf(_this.siteCategoryId) > -1) {
        className = "most-footer footer-more-trigger";
        width = 950;
      } else {
        className = "sn-simple-logo";
        width = 990;
      }
      var css_str = "";
      if (body_back.show_color) {
        css_str += "background-color:" + body_back.color + ";";
      }
      if (body_back.url) {
        css_str += "background-image:url(" + body_back.url + ");";
      }
      var offset_l = 200;
      if (["2", "3"].indexOf(this.siteCategoryId) > -1) {
        offset_l = 0;
      }
      var str = '<div class="' + className + '"' + 'style="left:0;right:0;width:' + width + 'px;height:100%;top:auto;padding:0;margin:0 auto;border:none;background:none;visibility:visible;position: relative;">' + '<div class="' + className + '"' + 'style="left:' + ((width - 1920) / 2 - offset_l) + "px;top:0;width:1920px;height:100%;border:none;padding:0;visibility:visible;" + css_str + '">' + "</div>" + "</div>";
      return str;
    }
  }, {
    key: "create_lunbo_dom_tmall",
    value: function create_lunbo_dom_tmall(data) {
      var id = "mtw-" + +new Date();
      var content_class = "mtw-con-" + +new Date();
      var size = data.lunbo_infos[0].show_image.size;
      var li_str = "";
      var light_btn_str = "";
      var dark_btn_str = "";
      data.lunbo_infos.forEach(function (lunbo, i) {
        var url = lunbo.links.length > 0 ? lunbo.links[0].url : "javascript:;";
        li_str += '<li class="item"><a target="_blank" href="' + url + '"><img src="' + lunbo.show_image.url + '"></a></li>';
        var className = i === 0 ? ' class="hidden" ' : " ";
        light_btn_str += "<li" + className + "style=\"display:inline;background:none;margin:0 5px;cursor:pointer;padding-top:10px;line-height:1.4;font-size:27px;\">\u25CF</li>";
        dark_btn_str += '<li style="display:inline;background:none;margin:0 5px;cursor:pointer;padding-top:10px;line-height:1.4;font-size:27px;">●</li>';
      });

      var str = "\n        <div data-time=\"" + +new Date() + "\" style=\"height:" + size[1] + "px;\">\n            <div class=\"sn-simple-logo\" style=\"left:auto;right:auto;width:990px;height:" + size[1] + "px;top:auto;padding:0;border:none;z-index:1;background:none;\">\n                <div class=\"sn-simple-logo\" style=\"left:-465px;top:0px;height:" + size[1] + "px;width:1920px;border:none;padding:0;background:none;\">\n                    <div data-widget-config=\"{'contentCls':'" + content_class + "','navCls':'ma_na','duration':1,'interval':4,'autoplay':true,'triggerType':'mouse','circular':true,'effect':'scrollx','easing':'easeOutStrong','prevBtnCls':'Mprev','nextBtnCls':'Mnext','autoplay':true,'viewSize':[1920],'activeTriggerCls':'hidden'}\" data-widget-type=\"Carousel\" class=\"J_TWidget\">\n                        <div class=\"J_TWidget Mprev\" data-widget-config=\"{'trigger':'." + id + "','align':{'node':'." + id + "','offset':[-510,0],'points':['cc','cc']}}\" data-widget-type=\"Popup\" style=\"display:none;\">\n                            <div class=\"Mprev\" style=\"font-size:100px;cursor:pointer;\"><img src=\"http://img04.taobaocdn.com/imgextra/i4/126112166/TB2EaKBaXXXXXXxXXXXXXXXXXXX-126112166.png\"></div>\n                        </div>\n                        <div class=\"J_TWidget Mnext\" data-widget-config=\"{'trigger':'." + id + "','align':{'node':'." + id + "','offset':[510,0],'points':['cc','cc']}}\" data-widget-type=\"Popup\" style=\"display:none;\">\n                            <div class=\"Mnext\" style=\"font-size:100px;cursor:pointer;\"><img src=\"http://img02.taobaocdn.com/imgextra/i2/126112166/TB2s_WAaXXXXXXQXXXXXXXXXXXX-126112166.png\"></div>\n                        </div>\n                        <div class=\"" + id + "\" style=\"height:" + size[1] + "px;width:1920px;overflow:hidden;padding:0px;margin:0px;border:0;background:none;\">\n                            <ul class=\"" + content_class + "\" style=\"height:" + size[1] + "px;width:1920px;padding:0px;margin:0px;\">\n                                " + li_str + "\n                            </ul>\n                        </div>\n        \n                        <div class=\"sn-simple-logo\" style=\"width:1920px;height:45px;left:auto;top:auto;bottom:0;padding:0px;border:none;background:none;display:block;\">\n                            <div class=\"sn-simple-logo\" style=\"z-index:99;width:1920px;height:45px;padding:0px;border:none;left:auto;top:auto;background:none;\">\n                                <ul class=\"ma_na\" style=\"width:1920px;height:45px;margin:0 auto;text-align:center;border:none;color:#fff;\">\n                                    " + light_btn_str + "\n                                </ul>\n                            </div>\n                            <div class=\"sn-simple-logo\" style=\"z-index:98;width:1920px;height:45px;padding:0px;border:none;left:auto;top:auto;background:none;background:none;\">\n                                <ul class=\"ma_nb\" style=\"width:1920px;height:45px;margin:0 auto;text-align:center;border:none;color:#333333;\">\n                                    " + dark_btn_str + "\n                                </ul>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n        ";
      return str;
    }
  }, {
    key: "create_lunbo_dom",
    value: function create_lunbo_dom(data) {
      var id = "mtw" + +new Date();
      var size = data.lunbo_infos[0].show_image.size;
      var li_str = "";
      var btn_str = "";
      var offset_l = ["2", "3"].indexOf(this.siteCategoryId) > -1 ? 0 : 200;
      data.lunbo_infos.forEach(function (lunbo) {
        var size = lunbo.show_image.size;
        var url = lunbo.links.length > 0 ? lunbo.links[0].url : "javascript:;";
        li_str += '<li style="width:' + size[0] + "px;height:" + size[1] + 'px;overflow:hidden;border:none;margin:0;">' + '   <a href="' + url + '" target="_blank" style="display:block;cursor:pointer;width:1920px;height:' + size[1] + "px;background:url(" + lunbo.show_image.url + ') no-repeat center 0;"></a>' + "</li>";
        btn_str += '<li style="width:20px;height:10px;text-align:center;display:inline-block;*zoom:1;*display:inline;vertical-align:top;cursor:pointer;overflow:hidden;margin:0 5px;background:#333333;">' + "   &nbsp;" + "</div>";
      });
      var str = '<div class="J_TWidget" style="height: ' + size[1] + 'px;" data-widget-config="{&quot;navCls&quot;:&quot;hidden-nav&quot;,&quot;effect&quot;: &quot;fade&quot;, &quot;circular&quot;: true ,&quot;contentCls&quot;:&quot;bslide_YOfye&quot;}" data-widget-type="Tabs">' + '    <div class="J_TWidget bslide_YOfye most-footer" style="border: none; width: 950px; height:' + size[1] + 'px;" data-widget-config="{&quot;navCls&quot;:&quot;hidden-nav&quot;,&quot;effect&quot;: &quot;fade&quot;, &quot;circular&quot;: true ,&quot;contentCls&quot;:&quot;bnav_3PQK4&quot;}" data-widget-type="Tabs">' + '        <div style="height:' + size[1] + "px;width:1920px;left:" + ((950 - size[0]) / 2 - offset_l) + 'px;top:0px;" class="J_TWidget" data-widget-config="{&quot;duration&quot;:1.0,&quot;disableBtnCls&quot;:&quot;disable&quot;,&quot;nextBtnCls&quot;:&quot;next&quot;,&quot;navCls&quot;:&quot;scroller-nav&quot;,&quot;contentCls&quot;:&quot;scroller-content&quot;,&quot;prevBtnCls&quot;:&quot;prev&quot;,&quot;effect&quot;:&quot;scrollx&quot;,&quot;circular&quot;:true,&quot;interval&quot;:&quot;4&quot;,&quot;steps&quot;:1,&quot;easing&quot;:&quot;easeOut&quot;,&quot;autoplay&quot;:true}" data-widget-type="Carousel">' + '            <div class="J_TWidget prev" data-widget-type="Popup" data-widget-config="{&quot;trigger&quot;:&quot;.' + id + "&quot;,&quot;align&quot;:{&quot;node&quot;:&quot;." + id + '&quot;,&quot;offset&quot;:[-445,0],&quot;points&quot;:[&quot;cc&quot;,&quot;cc&quot;]}}" style="cursor:pointer;width:60px;height:60px;background:#333333 url(//gdp.alicdn.com/imgextra/i4/770458061/TB2_fvgaXXXXXbTXXXXXXXXXXXX-770458061.gif) no-repeat center center;display:none;*filter:progid:DXImageTransform.Microsoft.Alpha(opacity=60);opacity:0.6;">' + "                &nbsp;" + "            </div>" + '            <div class="J_TWidget next" data-widget-type="Popup" data-widget-config="{&quot;trigger&quot;:&quot;.' + id + "&quot;,&quot;align&quot;:{&quot;node&quot;:&quot;." + id + '&quot;,&quot;offset&quot;:[445,0],&quot;points&quot;:[&quot;cc&quot;,&quot;cc&quot;]}}" style="cursor:pointer;width:60px;height:60px;background:#333333 url(//gdp.alicdn.com/imgextra/i2/770458061/TB2vgjeaXXXXXaHXpXXXXXXXXXX-770458061.gif) no-repeat center center;display:none;*filter:progid:DXImageTransform.Microsoft.Alpha(opacity=60);opacity:0.6;">' + "                &nbsp;" + "            </div>" + '            <div class="scroller ' + id + '" style="width:' + size[0] + "px;height:" + size[1] + 'px;overflow:hidden;position:relative;">' + '                <ul class="scroller-content">' + li_str + "                </ul>" + "            </div>" + '            <div class="bnav_3PQK4">' + '                <ul class="J_TWidget scroller-nav" style="margin-top:6px;bottom:10px;width:1920px;overflow:hidden;text-align:center;left:0;font-family:tahoma;height:10px;color:#6A5AAD;" data-widget-type="Compatible" data-widget-config="{&quot;png&quot;:true,&quot;png_bg&quot;:true}">' + btn_str + "                </ul>" + "            </div>" + "        </div>" + '        <ul class="hidden-nav" style="display:none;height:0;line-height:0;font-size:0;overflow:hidden;">' + '            <li class="sg-active">1</li>' + "        </ul>" + "    </div>" + "</div>" + '<a name="sgmb"></a>';
      return str;
    }
  }, {
    key: "create_module_dom",
    value: function create_module_dom(data) {
      if (data.type === "lunbo") {
        if (this.siteCategoryId === "3") {
          return this.create_lunbo_dom_tmall(data);
        } else {
          return this.create_lunbo_dom(data);
        }
      } else {
        var new_data = $.extend(true, {}, data);
        new_data.links = new_data.links.map(function (item) {
          var pos = item.position;
          pos[2] = pos[0] + pos[2];
          pos[3] = pos[1] + pos[3];
          return item;
        });
        return this.create_dom(new_data);
      }
    }
  }, {
    key: "create_dianzhao_dom",
    value: function create_dianzhao_dom(data) {
      var new_data = $.extend(true, {}, data);
      new_data.links = new_data.links.map(function (item) {
        var pos = item.position;
        var off_x = (1920 - 950) / 2;
        pos[0] = pos[0] - off_x;
        pos[2] = pos[0] + pos[2];
        pos[3] = pos[1] + pos[3];
        return item;
      });
      return {
        selfContent: this.create_dom(new_data)
      };
    }
  }]);
  return Pc_home_design;
}();

var transformDetailGroup = function transformDetailGroup(image, index) {
  var deviceWidth = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 620;

  if (!deviceWidth) deviceWidth = 620;
  var scale = deviceWidth / image[1][0];
  var width = deviceWidth;
  var height = parseInt(image[1][1] * scale);
  var group_id = "group" + getRandomId();
  var group = {
    type: "group",
    bizCode: 0,
    hide: false,
    propertyPanelVisible: true,
    sellerEditable: true,
    level: 1,
    boxStyle: {
      width: width,
      height: height,
      "background-color": "#fff"
    },
    groupName: "模块" + index,
    components: [{
      type: "component",
      sellerEditable: true,
      level: 2,
      boxStyle: {
        width: width,
        height: height,
        left: 0,
        top: 0,
        rotate: 0,
        "z-index": 0,
        "background-image": image[0]
      },
      componentName: "图片组件",
      clipType: "rect",
      imgStyle: {
        width: width,
        height: height,
        left: 0,
        top: 0
      },
      isEdit: false,
      componentType: "pic",
      componentId: "component" + getRandomId(),
      groupId: group_id,
      selected: false
    }],
    groupId: group_id,
    bizName: "图文模块"
  };
  return group;
};

var transformDetailGroupNew = function transformDetailGroupNew(image, index) {
  var deviceWidth = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 620;

  if (!deviceWidth) deviceWidth = 620;
  var scale = deviceWidth / image[1][0];
  var width = deviceWidth;
  var height = parseInt(image[1][1] * scale);
  var group_id = "group" + getRandomId();
  var group = {
    type: "group",
    bizCode: 0,
    hide: false,
    propertyPanelVisible: true,
    level: 1,
    boxStyle: {
      width: width,
      height: height,
      "background-color": "#fff"
    },
    groupName: "模块",
    components: [{
      type: "component",
      sellerEditable: true,
      level: 2,
      boxStyle: {
        width: width,
        height: height,
        left: 0,
        top: 0,
        rotate: 0,
        "z-index": 0,
        "background-image": image[0]
      },
      clipType: "rect",
      imgStyle: {
        width: width,
        height: height,
        left: 0,
        top: 0
      },
      componentType: "pic",
      componentId: "component" + getRandomId(),
      groupId: group_id,
      selected: false
    }],
    groupId: group_id,
    bizName: "图文模块",
    id: group_id
  };
  return group;
};
var createWxHotarea = function () {
  var _ref14 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee11(data) {
    var loading, search, module_infos, wxTempData, wxGroups, token, groups, saveData, newGroups, saveData2, i;
    return _regenerator2.default.wrap(function _callee11$(_context11) {
      while (1) {
        switch (_context11.prev = _context11.next) {
          case 0:
            loading = new Loading("添加热区，请稍后...");
            search = {};

            location.search.replace(/^\?/, "").split("&").map(function (str) {
              var arr = str.split("=");
              if (arr.length) {
                search[arr[0]] = arr[1];
              }
            });
            module_infos = data.user_template.module_infos;
            _context11.next = 6;
            return ajax("https://xiangqing.wangpu.taobao.com/template/ajax/get_template.do?_input_charset=utf-8&itemId=" + data.item_id + "&templateId=" + search.templateId + "&clientType=" + search.clientType + "&version=3&bizSource=");

          case 6:
            wxTempData = _context11.sent;
            wxGroups = {};

            if (wxTempData.detailContext) {
              wxGroups = JSON.parse(wxTempData.detailContext);
            }

            _context11.next = 11;
            return ajax("https://xiangqing.wangpu.taobao.com/GetToken.do?_input_charset=utf-8", {
              type: "post"
            });

          case 11:
            token = _context11.sent;
            groups = data.image_data.map(function (item, i) {
              var group = location.hash === "#/index" ? transformDetailGroupNew(item, i) : transformDetailGroup(item, i);
              var module = module_infos[i];
              var scale = 620 / item[1][0];
              if (module.hotareas && module.hotareas.length) {
                module.hotareas.forEach(function (hotarea) {
                  var position = hotarea.position;
                  var componentItem = {
                    type: "component",
                    params: {
                      link: hotarea.url
                    },
                    boxStyle: {
                      width: (position[2] - position[0]) * scale,
                      height: (position[3] - position[1]) * scale,
                      left: position[0] * scale,
                      top: position[1] * scale,
                      "z-index": 999,
                      rotate: 0,
                      "background-color": "transparent"
                    },
                    level: 2,
                    componentType: "hyperlink",
                    componentId: "component" + new Date().getTime() + placeholdNum(getRandomInRange(9999), 4),
                    groupId: group.groupId,
                    selected: false
                  };
                  group.components.push(componentItem);
                });
              }
              return group;
            });


            wxGroups.groups = groups;

            saveData = {
              opt: 1,
              itemId: data.item_id,
              templateId: 0,
              templateContent: wxGroups,
              freeTry: 0,
              clientType: 1,
              version: 1,
              checkLevel: "group"
            };

            if (!(location.hash === "#/index")) {
              _context11.next = 23;
              break;
            }

            newGroups = wxGroups.groups.map(function (item, i) {
              return (0, _assign2.default)(item, { position: "middle" });
            });

            wxGroups.groups = newGroups;
            saveData2 = {
              opt: 1,
              itemId: data.item_id,
              templateId: 0,
              templateContent: wxGroups,
              freeTry: 0,
              clientType: 1,
              version: 1,
              checkLevel: "group",
              bizSource: "" + search.bizSource
            };
            _context11.next = 21;
            return ajax("https://xiangqing.wangpu.taobao.com/template/ajax/commit_item_description.do?_input_charset=utf-8&_tb_token_=" + token, {
              type: "post",
              data: json_to_url_new(saveData2)
            });

          case 21:
            _context11.next = 25;
            break;

          case 23:
            _context11.next = 25;
            return ajax("https://xiangqing.wangpu.taobao.com/template/ajax/commit_item_template.do?_input_charset=utf-8&_tb_token_=" + token, {
              type: "post",
              data: json_to_url(saveData)
            });

          case 25:
            loading.update("模板保存成功，3秒后将刷新页面");
            for (i = 1; i < 4; i++) {
              (function (i) {
                setTimeout(function () {
                  if (i < 3) {
                    loading.update("模板保存成功，" + (3 - i) + "秒后将刷新页面");
                  } else {
                    chrome.runtime.sendMessage({
                      op: "unwork_tab_in_window"
                    }, function () {
                      window.location.reload();
                    });
                  }
                }, i * 1000);
              })(i);
            }

          case 27:
          case "end":
            return _context11.stop();
        }
      }
    }, _callee11, undefined);
  }));

  return function createWxHotarea(_x11) {
    return _ref14.apply(this, arguments);
  };
}();

var createDetailPc = function () {
  var _ref15 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee12(data) {
    var loading, search, module_infos, wxTempData, wxGroups, token, groups, saveData, newGroups, saveData2, i;
    return _regenerator2.default.wrap(function _callee12$(_context12) {
      while (1) {
        switch (_context12.prev = _context12.next) {
          case 0:
            loading = new Loading("添加热区，请稍后...");
            search = {};

            location.search.replace(/^\?/, "").split("&").map(function (str) {
              var arr = str.split("=");
              if (arr.length) {
                search[arr[0]] = arr[1];
              }
            });
            module_infos = data.user_template.module_infos;
            _context12.next = 6;
            return ajax("https://xiangqing.wangpu.taobao.com/template/ajax/get_template.do?_input_charset=utf-8&itemId=" + data.item_id + "&templateId=" + search.templateId + "&clientType=" + search.clientType + "&version=3&bizSource=");

          case 6:
            wxTempData = _context12.sent;
            wxGroups = {};

            if (wxTempData.detailContext) {
              wxGroups = JSON.parse(wxTempData.detailContext);
            } else {
              wxGroups = { groups: [] };
            }
            _context12.next = 11;
            return ajax("https://xiangqing.wangpu.taobao.com/GetToken.do?_input_charset=utf-8", {
              type: "post"
            });

          case 11:
            token = _context12.sent;
            groups = data.image_data.map(function (item, i) {
              var group = transformDetailGroup(item, i, 750);
              var module = module_infos[i];
              var scale = 750 / item[1][0];
              if (module.hotareas && module.hotareas.length) {
                module.hotareas.forEach(function (hotarea) {
                  var position = hotarea.position;
                  var newUrl = hotarea.url.indexOf("?id=") > -1 ? "https://item.taobao.com/item.htm?id=" + hotarea.url.split("?id=")[1] : hotarea.url;
                  var componentItem = {
                    type: "component",
                    params: {
                      link: newUrl
                    },
                    boxStyle: {
                      width: (position[2] - position[0]) * scale,
                      height: (position[3] - position[1]) * scale,
                      left: position[0] * scale,
                      top: position[1] * scale,
                      "z-index": 999,
                      rotate: 0,
                      "background-color": "transparent"
                    },
                    level: 2,
                    componentType: "hyperlink",
                    componentId: "component" + new Date().getTime() + placeholdNum(getRandomInRange(9999), 4),
                    groupId: group.groupId,
                    selected: false
                  };
                  group.components.push(componentItem);
                });
              }
              return group;
            });


            wxGroups.groups = groups;
            saveData = {
              opt: 1,
              itemId: data.item_id,
              templateId: 0,
              templateContent: wxGroups,
              freeTry: 0,
              clientType: 0,
              version: 1,
              checkLevel: "group"
            };

            if (!(location.hash === "#/index")) {
              _context12.next = 23;
              break;
            }

            newGroups = wxGroups.groups.map(function (item, i) {
              return (0, _assign2.default)(item, { position: "middle" });
            });

            wxGroups.groups = newGroups;
            saveData2 = {
              opt: 1,
              itemId: data.item_id,
              templateId: 0,
              templateContent: wxGroups,
              freeTry: 0,
              clientType: 0,
              version: 1,
              checkLevel: "group",
              bizSource: "" + search.bizSource
            };
            _context12.next = 21;
            return ajax("https://xiangqing.wangpu.taobao.com/template/ajax/commit_item_description.do?_input_charset=utf-8&_tb_token_=" + token, {
              type: "post",
              data: json_to_url_new(saveData2)
            });

          case 21:
            _context12.next = 25;
            break;

          case 23:
            _context12.next = 25;
            return ajax("https://xiangqing.wangpu.taobao.com/template/ajax/commit_item_template.do?_input_charset=utf-8&_tb_token_=" + token, {
              type: "post",
              data: json_to_url(saveData)
            });

          case 25:
            loading.update("模板保存成功，3秒后将刷新页面");
            for (i = 1; i < 4; i++) {
              (function (i) {
                setTimeout(function () {
                  if (i < 3) {
                    loading.update("模板保存成功，" + (3 - i) + "秒后将刷新页面");
                  } else {
                    chrome.runtime.sendMessage({
                      op: "unwork_tab_in_window"
                    }, function () {
                      window.location.reload();
                    });
                  }
                }, i * 1000);
              })(i);
            }

          case 27:
          case "end":
            return _context12.stop();
        }
      }
    }, _callee12, undefined);
  }));

  return function createDetailPc(_x12) {
    return _ref15.apply(this, arguments);
  };
}();

var loadImage = function loadImage(url) {
  return new _promise2.default(function (resolve, reject) {
    var img = new Image();
    img.onload = function () {
      return resolve(img);
    };
    img.onerror = function (e) {
      return reject(e);
    };
    img.crossOrigin = "*";
    img.src = url;
  });
};

var create_batch = function () {
  var _ref16 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee16(data) {
    var render_temp, get_img_data, url_to_blob, get_data, loading, binary, token, image_data, temp_id, go_to_send;
    return _regenerator2.default.wrap(function _callee16$(_context16) {
      while (1) {
        switch (_context16.prev = _context16.next) {
          case 0:
            render_temp = function () {
              var _ref17 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee13(data) {
                var canvas, ctx, module_infos, imgs, blob;
                return _regenerator2.default.wrap(function _callee13$(_context13) {
                  while (1) {
                    switch (_context13.prev = _context13.next) {
                      case 0:
                        canvas = document.createElement("canvas");
                        ctx = canvas.getContext("2d");

                        canvas.width = data.width;
                        canvas.height = data.height;
                        module_infos = data.module_infos;
                        _context13.next = 7;
                        return _promise2.default.all(module_infos.map(function (_ref18) {
                          var image = _ref18.image;
                          return loadImage(image);
                        }));

                      case 7:
                        imgs = _context13.sent;

                        imgs.forEach(function (img, i) {
                          var module_data = module_infos[i];
                          ctx.drawImage(img, module_data.left, module_data.top, module_data.width, module_data.height);
                        });
                        blob = (0, _image.dataURLtoBlob)(canvas.toDataURL());
                        return _context13.abrupt("return", blob);

                      case 11:
                      case "end":
                        return _context13.stop();
                    }
                  }
                }, _callee13, undefined);
              }));

              return function render_temp(_x14) {
                return _ref17.apply(this, arguments);
              };
            }();

            get_img_data = function () {
              var _ref19 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee14(binary, token) {
                var form_data, image_data;
                return _regenerator2.default.wrap(function _callee14$(_context14) {
                  while (1) {
                    switch (_context14.prev = _context14.next) {
                      case 0:
                        form_data = new FormData();

                        form_data.append("name", getRandomId());
                        form_data.append("type", ".jpg");
                        form_data.append("op", "tfs");
                        form_data.append("code", "file");
                        form_data.append("item_id", "111");
                        form_data.append("f", binary);
                        _context14.next = 9;
                        return ajax("https://xiangqing.wangpu.taobao.com/img/media_upload.htm?_input_charset=utf-8&_tb_token_=" + token, {
                          type: "post",
                          data: form_data,
                          processData: false,
                          contentType: false
                        });

                      case 9:
                        image_data = _context14.sent;
                        return _context14.abrupt("return", image_data);

                      case 11:
                      case "end":
                        return _context14.stop();
                    }
                  }
                }, _callee14, undefined);
              }));

              return function get_img_data(_x15, _x16) {
                return _ref19.apply(this, arguments);
              };
            }();

            url_to_blob = function url_to_blob(url) {
              return new _promise2.default(function (resolve) {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", url, true);
                xhr.responseType = "blob";
                xhr.onload = function () {
                  if (this.status == 200) {
                    var blob = this.response;
                    resolve(blob);
                  }
                };
                xhr.send();
              });
            };

            get_data = function get_data(data) {
              var components = [];
              var aspectradio = 620 / data.width;
              var groupId = "group" + getRandomId();
              var temp_width = Math.round(data.width * aspectradio);
              var temp_height = Math.round(data.height * aspectradio);
              components.push({
                type: "component",
                sellerEditable: true,
                level: 2,
                boxStyle: {
                  width: temp_width,
                  height: temp_height,
                  left: 0,
                  top: 0,
                  rotate: 0,
                  "z-index": 0,
                  "background-image": data.temp_image
                },
                componentName: "图片组件",
                clipType: "rect",
                imgStyle: {
                  width: temp_width,
                  height: temp_height,
                  left: 0,
                  top: 0
                },
                componentType: "pic",
                componentId: "component" + getRandomId(),
                groupId: groupId,
                selected: false
              });
              data.module_infos.forEach(function (module_data) {
                var module_left = Math.round(module_data.left * aspectradio);
                var module_top = Math.round(module_data.top * aspectradio);
                module_data.links.forEach(function (link_data) {
                  var item_id = /id=(\d*)/g.exec(link_data.url)[1];
                  var component = {
                    type: "component",
                    params: {
                      link: "https://h5.m.taobao.com/awp/core/detail.htm?id=" + item_id
                    },
                    boxStyle: {
                      width: Math.round(link_data.width * aspectradio),
                      height: Math.round(link_data.height * aspectradio),
                      left: Math.round(link_data.left * aspectradio) + module_left,
                      top: Math.round(link_data.top * aspectradio) + module_top,
                      "z-index": 999,
                      rotate: 0,
                      "background-color": "transparent"
                    },
                    level: 2,
                    componentType: "hyperlink",
                    componentId: "component" + getRandomId(),
                    groupId: groupId,
                    selected: false
                  };
                  components.push(component);
                });
              });
              return {
                type: "group",
                bizCode: 116,
                hide: false,
                propertyPanelVisible: true,
                level: 1,
                boxStyle: {
                  "background-color": "#ffffff",
                  width: Math.round(data.width * aspectradio),
                  height: Math.round(data.height * aspectradio)
                },
                position: "middle",
                groupName: "自定义模块",
                scenario: "mygroup",
                components: components,
                groupId: groupId,
                id: groupId,
                bizName: "商家公告"
              };
            };

            loading = new Loading("正在创建模板");
            _context16.next = 7;
            return url_to_blob(data.temp_image);

          case 7:
            binary = _context16.sent;
            _context16.next = 10;
            return ajax("https://xiangqing.wangpu.taobao.com/GetToken.do?_input_charset=utf-8", {
              type: "post",
              data: json_to_url({ _input_charset: "utf-8" })
            });

          case 10:
            token = _context16.sent;
            _context16.next = 13;
            return get_img_data(binary, token);

          case 13:
            image_data = _context16.sent;
            _context16.next = 16;
            return ajax("https://xiangqing.wangpu.taobao.com/GetToken.do?_input_charset=utf-8", {
              type: "post",
              data: json_to_url({ _input_charset: "utf-8" })
            });

          case 16:
            token = _context16.sent;
            _context16.next = 19;
            return ajax("https://xiangqing.wangpu.taobao.com/mygroup/ajax/save.do?_input_charset=utf-8&_tb_token_=" + token, {
              type: "post",
              data: json_to_url({
                groupType: 116,
                groupId: "",
                groupName: data.activity_name,
                groupLogo: image_data.tfsName,
                groupContent: get_data(data)
              })
            });

          case 19:
            temp_id = _context16.sent;

            go_to_send = function () {
              var _ref20 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee15() {
                var delay_index;
                return _regenerator2.default.wrap(function _callee15$(_context15) {
                  while (1) {
                    switch (_context15.prev = _context15.next) {
                      case 0:
                        delay_index = 3;

                      case 1:
                        if (!(delay_index > 0)) {
                          _context15.next = 8;
                          break;
                        }

                        loading.update("\u521B\u5EFA\u6A21\u677F\u6210\u529F\uFF0C" + delay_index + "\u79D2\u540E\u53BB\u6295\u653E");
                        _context15.next = 5;
                        return delay(1000);

                      case 5:
                        delay_index -= 1;
                        _context15.next = 1;
                        break;

                      case 8:
                        chrome.runtime.sendMessage({
                          op: "unwork_tab_in_window"
                        }, function () {
                          window.location.href = "https://xiangqing.wangpu.taobao.com/put.html?groupId=" + temp_id;
                        });

                      case 9:
                      case "end":
                        return _context15.stop();
                    }
                  }
                }, _callee15, undefined);
              }));

              return function go_to_send() {
                return _ref20.apply(this, arguments);
              };
            }();

            _context16.next = 23;
            return go_to_send();

          case 23:
          case "end":
            return _context16.stop();
        }
      }
    }, _callee16, undefined);
  }));

  return function create_batch(_x13) {
    return _ref16.apply(this, arguments);
  };
}();

var create_currency = function () {
  var _ref21 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee19(data) {
    var get_img_data, url_to_blob, get_data, loading, binary, token, image_data, temp_id, go_to_send;
    return _regenerator2.default.wrap(function _callee19$(_context19) {
      while (1) {
        switch (_context19.prev = _context19.next) {
          case 0:
            get_img_data = function () {
              var _ref22 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee17(binary, token) {
                var form_data, image_data;
                return _regenerator2.default.wrap(function _callee17$(_context17) {
                  while (1) {
                    switch (_context17.prev = _context17.next) {
                      case 0:
                        form_data = new FormData();

                        form_data.append("name", getRandomId());
                        form_data.append("type", ".jpg");
                        form_data.append("op", "tfs");
                        form_data.append("code", "file");
                        form_data.append("item_id", "111");
                        form_data.append("f", binary);
                        _context17.next = 9;
                        return ajax("https://xiangqing.wangpu.taobao.com/img/media_upload.htm?_input_charset=utf-8&_tb_token_=" + token, {
                          type: "post",
                          data: form_data,
                          processData: false,
                          contentType: false
                        });

                      case 9:
                        image_data = _context17.sent;
                        return _context17.abrupt("return", image_data);

                      case 11:
                      case "end":
                        return _context17.stop();
                    }
                  }
                }, _callee17, undefined);
              }));

              return function get_img_data(_x18, _x19) {
                return _ref22.apply(this, arguments);
              };
            }();

            url_to_blob = function url_to_blob(url) {
              return new _promise2.default(function (resolve) {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", url, true);
                xhr.responseType = "blob";
                xhr.onload = function () {
                  if (this.status == 200) {
                    var blob = this.response;
                    resolve(blob);
                  }
                };
                xhr.send();
              });
            };

            get_data = function get_data(data) {
              var components = [];
              var aspectradio = 620 / data.width;
              var groupId = "group" + getRandomId();
              var temp_width = Math.round(data.width * aspectradio);
              var temp_height = Math.round(data.height * aspectradio);
              components.push({
                type: "component",
                sellerEditable: true,
                level: 2,
                boxStyle: {
                  width: temp_width,
                  height: temp_height,
                  left: 0,
                  top: 0,
                  rotate: 0,
                  "z-index": 0,
                  "background-image": data.temp_image
                },
                componentName: "图片组件",
                clipType: "rect",
                imgStyle: {
                  width: temp_width,
                  height: temp_height,
                  left: 0,
                  top: 0
                },
                componentType: "pic",
                componentId: "component" + getRandomId(),
                groupId: groupId,
                selected: false
              });
              data.module_infos.forEach(function (module_data) {
                var module_left = Math.round(module_data.left * aspectradio);
                var module_top = Math.round(module_data.top * aspectradio);
                module_data.links.forEach(function (link_data) {
                  var component = {
                    type: "component",
                    params: {
                      link: link_data.url
                    },
                    boxStyle: {
                      width: Math.round(link_data.width * aspectradio),
                      height: Math.round(link_data.height * aspectradio),
                      left: Math.round(link_data.left * aspectradio) + module_left,
                      top: Math.round(link_data.top * aspectradio) + module_top,
                      "z-index": 999,
                      rotate: 0,
                      "background-color": "transparent"
                    },
                    level: 2,
                    componentType: "hyperlink",
                    componentId: "component" + getRandomId(),
                    groupId: groupId,
                    selected: false
                  };
                  components.push(component);
                });
              });
              return {
                type: "group",
                bizCode: 115,
                hide: false,
                propertyPanelVisible: true,
                level: 1,
                boxStyle: {
                  "background-color": "#ffffff",
                  width: Math.round(data.width * aspectradio),
                  height: Math.round(data.height * aspectradio)
                },
                position: "middle",
                groupName: "自定义模块",
                scenario: "mygroup",
                components: components,
                groupId: groupId,
                id: groupId,
                bizName: "品牌介绍"
              };
            };

            loading = new Loading("正在创建模板");
            _context19.next = 6;
            return url_to_blob(data.temp_image);

          case 6:
            binary = _context19.sent;
            _context19.next = 9;
            return ajax("https://xiangqing.wangpu.taobao.com/GetToken.do?_input_charset=utf-8", {
              type: "post",
              data: json_to_url({ _input_charset: "utf-8" })
            });

          case 9:
            token = _context19.sent;
            _context19.next = 12;
            return get_img_data(binary, token);

          case 12:
            image_data = _context19.sent;
            _context19.next = 15;
            return ajax("https://xiangqing.wangpu.taobao.com/GetToken.do?_input_charset=utf-8", {
              type: "post",
              data: json_to_url({ _input_charset: "utf-8" })
            });

          case 15:
            token = _context19.sent;
            _context19.next = 18;
            return ajax("https://xiangqing.wangpu.taobao.com/mygroup/ajax/save.do?_input_charset=utf-8&_tb_token_=" + token, {
              type: "post",
              data: json_to_url({
                groupType: 115,
                groupId: "",
                groupName: data.activity_name,
                groupLogo: image_data.tfsName,
                groupContent: get_data(data)
              })
            });

          case 18:
            temp_id = _context19.sent;

            go_to_send = function () {
              var _ref23 = (0, _asyncToGenerator3.default)( /*#__PURE__*/_regenerator2.default.mark(function _callee18() {
                var delay_index;
                return _regenerator2.default.wrap(function _callee18$(_context18) {
                  while (1) {
                    switch (_context18.prev = _context18.next) {
                      case 0:
                        delay_index = 3;

                      case 1:
                        if (!(delay_index > 0)) {
                          _context18.next = 8;
                          break;
                        }

                        loading.update("\u521B\u5EFA\u6A21\u677F\u6210\u529F\uFF0C" + delay_index + "\u79D2\u540E\u53BB\u6295\u653E");
                        _context18.next = 5;
                        return delay(1000);

                      case 5:
                        delay_index -= 1;
                        _context18.next = 1;
                        break;

                      case 8:
                        chrome.runtime.sendMessage({
                          op: "unwork_tab_in_window"
                        }, function () {
                          window.location.href = "https://xiangqing.wangpu.taobao.com/put.html?groupId=" + temp_id;
                        });

                      case 9:
                      case "end":
                        return _context18.stop();
                    }
                  }
                }, _callee18, undefined);
              }));

              return function go_to_send() {
                return _ref23.apply(this, arguments);
              };
            }();

            _context19.next = 22;
            return go_to_send();

          case 22:
          case "end":
            return _context19.stop();
        }
      }
    }, _callee19, undefined);
  }));

  return function create_currency(_x17) {
    return _ref21.apply(this, arguments);
  };
}();

function afterLoaded(request) {
  if (location.host === "wangpu.taobao.com") {
    if (location.pathname === "/shopdecorate/pageEditor.htm") {
      $(".header-btn-group").prepend('<div style="position: relative;"><a target="_blank" href="https://wangpu.taobao.com/wirelessPageList.htm" class="next-btn next-btn-normal next-btn-medium" style="position: relative; z-index: 1;">去旺铺2.0</a></div>');
    }
    if (request.op === "wx_taobao_home_design_zhanwai") {
      if (location.pathname === "/shopdecorate/pageEditor.htm") {
        new Wx_home_design({
          data: request.data
        });
      } else if (location.pathname === "/editor/wpPageEditor.htm") {
        new Wx_home_design2({
          data: request.data
        });
      } else if (location.pathname === "/wpFramework.htm") {
        new Wx_home_design3({
          data: request.data
        });
      } else {
        new Wangpu_page_list({
          type: "wx",
          data: request.data
        });
      }
    } else if (request.op === "pc_taobao_home_design_zhanwai") {
      new Wangpu_page_list({
        type: "pc",
        data: request.data
      });
    } else if (request.op === "taobao_detail_zhanwai") {
      new Wangpu_page_list({
        type: "detail",
        data: request.data
      });
    } else if (request.op === "wx_taobao_batch_send_zhanwai") {
      new Wangpu_page_list({
        type: "batch",
        data: request.data
      });
    } else if (request.op === "wx_taobao_currency_send_zhanwai") {
      new Wangpu_page_list({
        type: "batch",
        data: request.data
      });
    }
  } else if (location.host === "siteadmin.taobao.com" || location.host === "siteadmin.tmall.com") {
    if (request.op === "pc_taobao_home_design_zhanwai") {
      if (location.pathname === "/design.htm") {
        new Pc_home_design({
          data: request.data
        });
      }
    }
  } else if (location.host === "xiangqing.wangpu.taobao.com") {
    if (request.op === "taobao_detail_zhanwai") {
      if (request.data.dxmDevice && request.data.dxmDevice === "PC") {
        createDetailPc(request.data);
      } else {
        createWxHotarea(request.data);
      }
    } else if (request.op === "wx_taobao_batch_send_zhanwai") {
      create_batch(request.data);
    } else if (request.op === "wx_taobao_currency_send_zhanwai") {
      create_currency(request.data);
    }
  } else if (location.host === "myseller.taobao.com" || location.host === "mai.taobao.com") {
    chrome.runtime.sendMessage({
      op: "redirect_to_wangpu"
    });
  }
}

/********************************* 功能函数 ********************************/
/**
 * 获取globaldata；
 * @returns {any}
 */
function get_global_data() {
  var script = document.createElement("script");
  script.type = "text/javascript";
  script.innerHTML = "document.body.setAttribute('globalData',JSON.stringify(window.globalData));";
  document.body.appendChild(script);
  document.body.removeChild(script);
  var globalData = decodeURIComponent(document.body.getAttribute("globalData"));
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
          if (data.indexOf("操作过于频繁") > -1) {
            try_again.call(this, data);
          }
          resolve(data);
        } else {
          if (data.isSuccess || data.success || data.state == 1 || !data.error && typeof data.error !== "undefined") {
            resolve(data.data);
          } else {
            try_again.call(this, data);
          }
        }
      },
      error: function error(xhr, textStatus, errorThrown) {
        try_again.call(this, errorThrown);
      }
    });
    $.ajax(url, opts);
    function try_again(err) {
      var _this8 = this;

      setTimeout(function () {
        tryCount++;
        if (tryCount <= retryLimit) {
          $.ajax(_this8);
        } else {
          console.log("重试超过10次");
          reject(err);
        }
      }, 2000);
    }
  });
  /*return new Promise(function (resolve, reject) {
          $.ajax(url, setting)
              .done(function (data) {
                  if (typeof data === "string") {
                      if (data.indexOf("操作过于频繁") > -1) {
                          reject(data);
                      }
                      resolve(data);
                  } else {
                      if (data.isSuccess || data.success || data.state == 1) {
                          resolve(data.data);
                      } else {
                          reject(data);
                      }
                  }
              })
              .fail(function (err) {
                  reject(err);
              })
      })*/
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
  var a = document.createElement("a");
  a.href = url;
  return {
    source: url,
    protocol: a.protocol.replace(":", ""),
    host: a.hostname,
    port: a.port,
    query: a.search,
    params: function () {
      var ret = {},
          seg = a.search.replace(/^\?/, "").split("&"),
          len = seg.length,
          i = 0,
          s;
      for (; i < len; i++) {
        if (!seg[i]) {
          continue;
        }
        s = seg[i].split("=");
        ret[s[0]] = s[1];
      }
      return ret;
    }(),
    file: (a.pathname.match(/\/([^\/?#]+)$/i) || [, ""])[1],
    hash: a.hash.replace("#", ""),
    path: a.pathname.replace(/^([^\/])/, "/$1"),
    relative: (a.href.match(/tps?:\/\/[^\/]+(.+)/) || [, ""])[1],
    segments: a.pathname.replace(/^\//, "").split("/")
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
    return num < 10 ? "0" + num : num;
  }
  return myyear + "-" + t2(mymonth) + "-" + t2(myweekday) + " " + t2(hours) + ":" + t2(minutes) + ":" + t2(seconds);
}

/**
 * 把json转成url
 * @param {Object} json
 */
function json_to_url(json) {
  return (0, _keys2.default)(json).map(function (item) {
    if (json[item] instanceof Object) {
      return item + "=" + encodeURIComponent((0, _stringify2.default)(json[item]));
    } else {
      return item + "=" + encodeURIComponent(json[item]);
    }
  }).join("&");
}
function json_to_url_new(json) {
  return (0, _keys2.default)(json).map(function (item) {
    if (json[item] instanceof Object) {
      return item + "=" + encodeURIComponent((0, _stringify2.default)(json[item]));
    } else {
      return item + "=" + encodeURIComponent(json[item]);
    }
  }).join("&") + "&";
}
/************************************** 无线端api ************************************8*/
/**
 * 获取模块信息
 * @param {Object} data
 */
function ajax_wx_get_module_data(data) {
  var shopId = data.shopId;
  var pageId = data.pageId;
  var url = "/shopdecorate/ajax/getModuleData.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&shopId=" + shopId + "&pageId=" + pageId;
  return ajax(url);
}

/**
 * 删除模块
 * @param {Object} data
 */
function ajax_wx_remove_module(data) {
  var shopId = data.shopId;
  var pageId = data.pageId;
  var widgetId = data.widgetId;
  var url = "/shopdecorate/ajax/ajax.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&shopId=" + shopId + "&pageId=" + pageId + "&action=ModuleDecorateAction&event_submit_do_remove=true&widgetId=" + widgetId;
  return ajax(url);
}

/**
 * 创建模块
 * @param {Object} data
 */
function ajax_wx_create_module(data) {
  var shopId = data.shopId;
  var pageId = data.pageId;
  var componentId = data.componentId;
  var index = data.index;
  var url = "/shopdecorate/ajax/ajax.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&shopId=" + shopId + "&pageId=" + pageId + "&action=ModuleDecorateAction&event_submit_do_create=true&component_id=" + componentId + "&index=" + index;
  return ajax(url).then(function (data) {
    var url = "/shopdecorate/ajax/getEditFormSchema.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_") + "&shopId=" + shopId + "&pageId=" + pageId + "&widgetId=" + data.widgetId + "&componentId=" + data.componentId;
    return ajax(url).then(function () {
      return _promise2.default.resolve(data);
    }).catch(function (err) {
      return _promise2.default.reject(err);
    });
  });
}

/**
 * 保存模板
 * @param {Object} json
 */
function ajax_wx_save_temp(json) {
  var url = "/shopdecorate/ajax/ajax.do?_input_charset=utf-8&_tb_token_=" + getCookie("_tb_token_");
  return ajax(url, {
    type: "post",
    data: json_to_url(json)
  });
}

/**
 * 设置店招
 * @param {URL} image_url
 */
function ajax_wx_head_logo(image_url) {
  var url = "/wangpu.taobao.com/wangpuFramework.htm?_input_charset=utf-8";
  var input_data = {
    action: "pageList/PageAction",
    event_submit_do_UpdateShopHead: true,
    shopHeadLogo: image_url,
    _tb_token_: getCookie("_tb_token_")
  };
  return ajax(url, {
    type: "post",
    data: input_data
  });
}

/************************************ pc端api *****************************8*/
/**
 * 删除布局
 * @param {Number} layoutWidgetId
 * @param {Number} sid
 * @param {Number} pageId
 */
function ajax_pc_remove_layout(layoutWidgetId, sid, pageId) {
  var url = "/jsonResult.htm?layoutWidgetId=" + layoutWidgetId + "&action=layout/LayoutAction&event_submit_do_delLayout=true&sid=" + sid + "&pageId=" + pageId + "&_tb_token_=" + getCookie("_tb_token_");
  return ajax(url);
}

/**
 * 添加布局
 * @param {Number} layoutCompId
 * @param {Number} sid
 * @param {Number} pageId
 */
function ajax_pc_add_layout(layoutCompId, sid, pageId) {
  var url = "/jsonResult.htm?layoutCompId=" + layoutCompId + "&action=layout/LayoutAction&event_submit_do_addLayout=true&sid=" + sid + "&pageId=" + pageId + "&_tb_token_=" + getCookie("_tb_token_");
  return ajax(url);
}

/**
 * 获取布局
 * @param {Number} sid
 * @param {Number} pageId
 */
function ajax_pc_get_layout(sid, pageId) {
  var url = "/jsonResult.htm?action=layout/LayoutAction&event_submit_do_getLayout=true&sid=" + sid + "&pageId=" + pageId + "&_tb_token_=" + getCookie("_tb_token_");
  return ajax(url);
}

/**
 * 添加模块
 * @param {Object} json
 */
function ajax_pc_add_module(json) {
  var url = "/module/newModuleOpt.htm?opt=add&_input_charset=utf-8&";
  return new _promise2.default(function (resolve, reject) {
    ajax(url + json_to_url(json)).then(function (data) {
      resolve(data.moduleId);
    }, function (err) {
      reject(err);
    });
  });
}

/**
 * 保存模块
 * @param {Object} json
 */
function ajax_pc_module_save(json) {
  var url = "/module/moduleSave.htm?_input_charset=utf-8";
  return ajax(url, {
    type: "post",
    data: json_to_url(json),
    dataType: "html"
  });
}

/**
 * 保存店招
 * @param {Object} json
 */
function ajax_pc_save_dianzhao(json) {
  var url = "/module/moduleForm.htm?_input_charset=utf-8";
  return ajax(url, {
    type: "post",
    data: json_to_url(json),
    dataType: "html"
  });
}

/**
 * 保存页头背景, bdfile是body背景，hdfile是head背景
 * @param {Object} json
 */
function ajax_pc_save_back(formData) {
  var url = "/jsonResult.htm";
  return ajax(url, {
    type: "post",
    headers: {
      "x-requested-with": "XMLHttpRequest"
    },
    processData: false,
    contentType: false,
    data: formData
  });
}

/**
 * 保存导航，设置全局css样式
 * @param json
 */
function ajax_pc_save_nav(json) {
  var url = "/module/moduleForm.htm?_input_charset=utf-8";
  return ajax(url, {
    type: "post",
    data: json_to_url(json),
    dataType: "html"
  });
}

/**
 * 删除模块
 * @param json
 */
function ajax_pc_remove_module(json) {
  var url = "/module/moduleOpt.htm?" + json_to_url(json);
  return ajax(url);
}

/**
 * 获取店铺版本
 * @private
 */
function ajax_pc_get_shop_version() {
  return new _promise2.default(function (resolve, reject) {
    var xhr = new XMLHttpRequest();
    var url = "/jsonResult.htm?action=site/SmartShopAction&event_submit_doIsSmartShop=true";
    xhr.open("get", url, true);
    xhr.send();
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          resolve(JSON.parse(xhr.response));
        } else {
          reject(xhr.response);
        }
      }
    };
  });
}

/***/ }),

/***/ "./src/utils/image.js":
/*!****************************!*\
  !*** ./src/utils/image.js ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.dataURLtoBlob = dataURLtoBlob;
function dataURLtoBlob(dataurl) {
    var arr = dataurl.split(','),
        mime = arr[0].match(/:(.*?);/)[1],
        bstr = atob(arr[1]),
        n = bstr.length,
        u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
}

/***/ })

},[["./src/js/taobao.js","runtime","vendor"]]]);