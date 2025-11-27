(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["background"],{

/***/ "./src/js/background.js":
/*!******************************!*\
  !*** ./src/js/background.js ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


!function (window) {
    var decorateDict = {
        "taobao": 'https://wangpu.taobao.com/wirelessPageList.htm',
        //"pc1688": "https://design.1688.com/page/index.htm?site_id=winport&tracelog=work_1_m_siteConfig",
        "pc1688": "https://mobiledesign.1688.com/workspace/index?menuKey=winport",
        "wx1688": "https://wuxian.1688.com/",
        "wxpdd": 'https://mms.pinduoduo.com/decoration/home',
        // "doudian": 'https://fxg.jinritemai.com/ffa/mshop/decorate/selection/list',
        "doudian": 'https://fxg.jinritemai.com/ffa/shop/decorate/custom/list',
        "pcAlibaba": 'https://siteadmin.alibaba.com/admin.htm'
    };

    var tempInTabDict = {};

    var op_Strategy = {
        wx_taobao_home_design: function wx_taobao_home_design(request) {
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
        pc_taobao_home_design: function pc_taobao_home_design(request) {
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
        pc_1688_home_design: function pc_1688_home_design(request) {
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
        wx_1688_home_design: function wx_1688_home_design(request) {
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
        wx_pdd_home_design: function wx_pdd_home_design(request) {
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
        doudian_home_design: function doudian_home_design(request) {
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
        taobao_detail: function taobao_detail(request, sender, sendResponse) {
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
        pc_alibaba_home_design: function pc_alibaba_home_design(request, sender, sendResponse) {
            var open_url = decorateDict["pcAlibaba"];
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
        wx_alibaba_home_design: function wx_alibaba_home_design(request, sender, sendResponse) {
            var open_url = decorateDict["pcAlibaba"];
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
        wx_taobao_batch_send: function wx_taobao_batch_send(request, sender, sendResponse) {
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
        wx_taobao_currency_send: function wx_taobao_currency_send(request, sender, sendResponse) {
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

        redirect_to_wangpu: function redirect_to_wangpu(request, sender, sendResponse) {
            chrome.tabs.get(sender.tab.id, function (tab) {
                var tabOpsData = get_tab_ops_data(sender.tab.id);
                console.log(tabOpsData);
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
    };

    chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
        if (op_Strategy[request.op]) {
            var res = op_Strategy[request.op](request, sender, sendResponse);
            return res;
        }
    });

    function get_tab_ops_data(id) {
        return tempInTabDict[id];
    }
}(window);

/***/ })

},[["./src/js/background.js","runtime"]]]);