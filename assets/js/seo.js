(function () {
  var ORIGIN = "https://www.easygbs.com";
  var IMG = "https://www.easygbs.com/img/showcase.png";
  var P = {
  "/": {"t": "EasyGBS_国标GB28181视频平台_流媒体与AI算法平台", "d": "EasyGBS是安徽旭帆科技推出的国标GB28181视频平台，支持GB28181-2016/2022、RTSP、ONVIF、RTMP等协议接入，兼容海康、大华、宇视、萤石、天地伟业、华为等设备，提供视频监控、录像存储、AI算法分析、云边协同等功能，支持Docker容器化快速部署。", "k": "EasyGBS,GB28181视频平台,国标GB28181,GB28181平台,GB28181-2016,GB28181-2022,GB/T28181,视频监控平台,流媒体平台,RTSP平台,ONVIF平台,RTMP,海康设备接入,大华设备接入,宇视设备接入,Docker视频平台,AI算法仓,视频监控系统", "c": "https://www.easygbs.com/", "h": "EasyGBS国标GB28181视频平台"},
  "/algorithm": {"t": "EasyGBS算法仓_AI视频分析算法库_智能监控算法", "d": "EasyGBS算法仓汇集52种AI视频分析算法，覆盖人脸识别、人体结构化、行为分析、安全帽/反光衣检测、明厨亮灶、消防烟火、周界入侵、客流统计、车辆违停、垃圾满溢等，适配AI智能分析网关V4、V7、V8，广泛应用于智慧工地、安全生产、智慧消防、智慧社区、智慧校园等场景。", "k": "EasyGBS算法仓,AI算法仓,AI视频分析算法,智能监控算法,人脸识别算法,人体结构化,行为分析算法,安全帽检测,反光衣检测,明厨亮灶算法,烟火检测,消防通道占用检测,周界入侵检测,客流统计,车辆违停检测,垃圾满溢检测,高空抛物检测,智慧工地算法", "c": "https://www.easygbs.com/algorithm", "h": "EasyGBS算法仓 - AI视频分析算法库"},
  "/hardware": {"t": "EasyGBS硬件设备_AI智能分析网关_视频推流网关_设备上云网关", "d": "EasyGBS硬件设备中心提供AI智能分析网关V4/V7/V8、视频(推流)网关（16路4G、16路、20路、32路、33路、x86型EasyCVR）及EasyNTS设备上云网关，覆盖AI边缘计算、视频汇聚推流与设备上云，支持GB28181、RTSP等协议。", "k": "EasyGBS硬件设备,AI智能分析网关,AI智能分析网关V4,AI智能分析网关V7,AI智能分析网关V8,视频推流网关,推流网关,16路推流网关,20路推流网关,32路推流网关,33路推流网关,EasyNVR,EasyCVR,x86推流网关,EasyNTS,设备上云网关,AI边缘计算盒子,视频网关", "c": "https://www.easygbs.com/hardware", "h": "EasyGBS硬件设备 - AI智能分析网关与视频推流网关"},
  "/card": {"t": "EasyGBS流量卡_全国定向流量卡_监控物联网卡企业套餐", "d": "EasyGBS企业定向流量卡，适用于视频监控、安防设备联网，提供10GB至200GB多档月套餐，最低10张起订、按年起售，购卡赠送视频平台License，支持自定义服务器定向规则，全国多地区可用。", "k": "EasyGBS流量卡,全国定向流量卡,定向流量卡,监控流量卡,物联网流量卡,企业流量卡,安防监控流量卡,流量卡套餐,流量卡订购,视频平台License", "c": "https://www.easygbs.com/card"},
  "/mall": {"t": "EasyGBS商城_视频平台源码_监控设备与插件采购", "d": "EasyGBS官方商城，提供EasyGBS视频平台相关源码、监控设备、插件等商品采购服务，配套GB28181视频平台使用，满足企业搭建视频监控与AI分析系统的软硬件需求。", "k": "EasyGBS商城,EasyGBS源码,视频平台源码,GB28181源码,监控设备,视频插件,安防监控设备采购,视频监控商城", "c": "https://www.easygbs.com/mall", "h": "EasyGBS商城 - 视频平台源码、监控设备与插件"},
  "/market": {"t": "EasyGBS扩展市场_视频平台插件下载与安装", "d": "EasyGBS扩展市场提供平台功能扩展插件，下载后拖入EasyGBS服务扩展界面即可安装，快速扩展视频监控平台能力，满足不同行业场景的个性化需求。", "k": "EasyGBS扩展市场,EasyGBS插件,视频平台插件,插件下载,插件安装,功能扩展,GB28181插件", "c": "https://www.easygbs.com/market"},
  "/docs/doc/user-guide": {"t": "EasyGBS使用手册_安装部署与配置教程", "d": "EasyGBS使用手册详细介绍平台运行环境、服务器与通道配置、带宽和录像存储要求、安装部署、设备接入、GB28181配置等，帮助用户快速完成EasyGBS视频平台的安装与使用。", "k": "EasyGBS使用手册,EasyGBS教程,EasyGBS配置,GB28181平台部署,视频平台使用教程,EasyGBS安装,EasyGBS运行环境,EasyGBS录像配置", "c": "https://www.easygbs.com/docs/doc/user-guide"},
  "/docs/doc/docker-deployment": {"t": "EasyGBS Docker部署教程_Docker Compose一键部署", "d": "EasyGBS Docker部署教程，支持Docker Compose一键拉取并启动，以及离线镜像导入部署，快速在Linux服务器上部署EasyGBS国标GB28181视频平台。", "k": "EasyGBS Docker部署,EasyGBS Docker,EasyGBS部署教程,Docker Compose部署,GB28181 Docker,视频平台Docker部署,离线镜像部署", "c": "https://www.easygbs.com/docs/doc/docker-deployment"},
  "/docs/doc/api-docs": {"t": "EasyGBS API文档_GBS开放接口文档", "d": "EasyGBS API文档提供GBS平台开放接口说明与在线调试入口，涵盖登录鉴权、设备管理、通道查询、实时预览、录像回放、告警订阅与级联配置等接口分组，支持HTTP/HTTPS调用与Token鉴权，方便开发者进行EasyGBS二次开发与业务系统集成。", "k": "EasyGBS API,EasyGBS接口文档,GBS接口文档,GB28181 API,视频平台开放接口,视频平台二次开发接口", "c": "https://www.easygbs.com/docs/doc/api-docs"},
  "/docs/doc/gb28181-protocol": {"t": "GB28181协议文档_GB/T 28181标准PDF下载", "d": "GB28181协议文档专题，提供GB/T 28181-2011、2014、2016、2022各版本国家标准PDF下载，帮助开发者与集成商深入了解国标视频监控联网协议。", "k": "GB28181协议,GB/T28181,GB28181-2016,GB28181-2022,GB28181-2014,GB28181-2011,GB28181标准,GB28181协议文档,GB28181 PDF下载,国标视频监控协议", "c": "https://www.easygbs.com/docs/doc/gb28181-protocol"},
  "/docs/down/easygbs": {"t": "EasyGBS下载_EasyGBS视频平台软件安装包下载", "d": "EasyGBS下载页面，提供EasyGBS国标GB28181视频平台软件下载，支持Windows、Linux、Docker等部署版本，并配套使用手册、Docker部署教程、API文档与GB28181协议文档。", "k": "EasyGBS下载,EasyGBS软件下载,EasyGBS安装包,GB28181视频平台下载,视频平台下载,EasyGBS Docker版,EasyGBS Windows版,EasyGBS Linux版", "c": "https://www.easygbs.com/docs/down/EasyGBS"},
  "/docs/down/user-guide": {"t": "EasyGBS使用手册_安装部署与配置教程", "d": "EasyGBS使用手册详细介绍平台运行环境、服务器与通道配置、带宽和录像存储要求、安装部署、设备接入、GB28181配置等，帮助用户快速完成EasyGBS视频平台的安装与使用。", "k": "EasyGBS使用手册,EasyGBS教程,EasyGBS配置,GB28181平台部署,视频平台使用教程,EasyGBS安装,EasyGBS运行环境,EasyGBS录像配置", "c": "https://www.easygbs.com/docs/doc/user-guide", "r": "noindex,follow"},
  "/docs/down/docker-deployment": {"t": "EasyGBS Docker部署教程_Docker Compose一键部署", "d": "EasyGBS Docker部署教程，支持Docker Compose一键拉取并启动，以及离线镜像导入部署，快速在Linux服务器上部署EasyGBS国标GB28181视频平台。", "k": "EasyGBS Docker部署,EasyGBS Docker,EasyGBS部署教程,Docker Compose部署,GB28181 Docker,视频平台Docker部署,离线镜像部署", "c": "https://www.easygbs.com/docs/doc/docker-deployment", "r": "noindex,follow"},
  "/docs/down/api-docs": {"t": "EasyGBS API文档_GBS开放接口文档", "d": "EasyGBS API文档提供GBS平台开放接口说明与在线调试入口，涵盖登录鉴权、设备管理、通道查询、实时预览、录像回放、告警订阅与级联配置等接口分组，支持HTTP/HTTPS调用与Token鉴权，方便开发者进行EasyGBS二次开发与业务系统集成。", "k": "EasyGBS API,EasyGBS接口文档,GBS接口文档,GB28181 API,视频平台开放接口,视频平台二次开发接口", "c": "https://www.easygbs.com/docs/doc/api-docs", "r": "noindex,follow"},
  "/docs/down/gb28181-protocol": {"t": "GB28181协议文档_GB/T 28181标准PDF下载", "d": "GB28181协议文档专题，提供GB/T 28181-2011、2014、2016、2022各版本国家标准PDF下载，帮助开发者与集成商深入了解国标视频监控联网协议。", "k": "GB28181协议,GB/T28181,GB28181-2016,GB28181-2022,GB28181-2014,GB28181-2011,GB28181标准,GB28181协议文档,GB28181 PDF下载,国标视频监控协议", "c": "https://www.easygbs.com/docs/doc/gb28181-protocol", "r": "noindex,follow"},
  '/__404__': {"t": "页面不存在 - EasyGBS", "d": "您访问的页面不存在或已被移除，请返回 EasyGBS 首页查看国标GB28181视频平台、算法仓、硬件设备等内容。", "k": "EasyGBS,GB28181视频平台,页面不存在", "c": "", "r": "noindex,follow"}
  };
  function norm() {
    var h = location.hash || "";
    if (h.indexOf("#/") === 0) {
      var hp = h.slice(1).split("?")[0].replace(/\/+$/, "");
      return (hp || "/").toLowerCase();
    }
    var p = location.pathname || "/";
    try { p = decodeURIComponent(p); } catch (e) {}
    p = p.replace(/\/index\.html?$/i, "/").replace(/\/+$/, "");
    var m = p.match(/\/(docs\/(?:doc|down)\/[^\/]+|algorithm|hardware|card|mall|market)$/i);
    if (m) return "/" + m[1].toLowerCase();
    if (p === "" || p === "/") return "/";
    return "/__404__";
  }
  function allMeta(attr, key) {
    var out = [], els = document.head.querySelectorAll("meta");
    for (var i = 0; i < els.length; i++) {
      if (els[i].getAttribute(attr) === key) out.push(els[i]);
    }
    return out;
  }
  function setMeta(attr, key, val) {
    var els = allMeta(attr, key);
    if (!els.length) {
      if (val === null || val === undefined || val === "") return;
      var m = document.createElement("meta");
      m.setAttribute(attr, key);
      m.setAttribute("content", val);
      m.setAttribute("data-rh", "true");
      document.head.appendChild(m);
      return;
    }
    for (var i = 1; i < els.length; i++) els[i].parentNode.removeChild(els[i]);
    if (val === null || val === undefined || val === "") {
      els[0].parentNode.removeChild(els[0]);
    } else if (els[0].getAttribute("content") !== val) {
      els[0].setAttribute("content", val);
    }
  }
  function setLink(rel, href, hreflang) {
    var sel = 'link[rel="' + rel + '"]' + (hreflang ? '[hreflang="' + hreflang + '"]' : "");
    var els = document.head.querySelectorAll(sel);
    if (!href) {
      for (var i = 0; i < els.length; i++) els[i].parentNode.removeChild(els[i]);
      return;
    }
    if (!els.length) {
      var l = document.createElement("link");
      l.setAttribute("rel", rel);
      l.setAttribute("href", href);
      if (hreflang) l.setAttribute("hreflang", hreflang);
      l.setAttribute("data-rh", "true");
      document.head.appendChild(l);
      return;
    }
    for (var j = 1; j < els.length; j++) els[j].parentNode.removeChild(els[j]);
    if (els[0].getAttribute("href") !== href) els[0].setAttribute("href", href);
  }
  function setH1(txt) {
    var el = document.getElementById("seo-h1");
    if (!txt) { if (el && el.parentNode) el.parentNode.removeChild(el); return; }
    if (!el) {
      el = document.createElement("h1");
      el.id = "seo-h1";
      el.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0";
      document.body.insertBefore(el, document.body.firstChild);
    }
    if (el.textContent !== txt) el.textContent = txt;
  }
  var ALTS = {
    "showcase.png": "EasyGBS国标GB28181视频平台Web管理界面展示",
    "easynvr-architecture.png": "EasyGBS视频监控平台产品架构图，包含业务层、EasyGBS基础能力与设备层",
    "vendors.png": "EasyGBS兼容海康威视、大华、宇视、萤石、天地伟业、华为等厂商设备",
    "icon1.png": "简单便捷图标",
    "icon2.png": "API接口图标",
    "icon3.png": "轻便易用图标",
    "icon4.png": "无限制接入图标",
    "icon5.png": "可跨平台图标",
    "icon6.png": "按需直播图标",
    "android.png": "EasyGBS Android客户端下载二维码",
    "ios.png": "EasyGBS iOS客户端下载二维码",
    "hardware.png": "EasyGBS配套高清推流摄像机、4G无线车载摄像机与智能单兵等硬件设备"
  };
  var MALL_ALTS = [
    "EasyGBS 前端源码商品图",
    "EasyGBD SDK源码商品图",
    "EasyGBS APP(Android&iOS)源码商品图",
    "EasyGBS小程序源码商品图",
    "GB28181/RTMP摄像机(枪机)商品图",
    "GB28181/RTMP摄像机(半球)商品图"
  ];
  function applyAlts(path) {
    if (document.documentElement.getAttribute("data-has-hydrated") !== "true") return;
    var imgs = document.querySelectorAll("img[src]");
    var n = 0;
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (im.hasAttribute("alt")) continue;
      var fn = (im.getAttribute("src") || "").split("/").pop().split("?")[0];
      if (ALTS[fn]) { im.setAttribute("alt", ALTS[fn]); continue; }
      if (path === "/mall" && MALL_ALTS[n]) { im.setAttribute("alt", MALL_ALTS[n]); n++; }
    }
  }
  function syncStaticBody(path) {
    if (document.documentElement.getAttribute("data-has-hydrated") !== "true") return;
    var blocks = document.querySelectorAll("[data-seo-inject]");
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.getAttribute("data-seo-route") === path) {
        var host = document.querySelector(b.getAttribute("data-seo-inject"));
        if (!host) continue;
        b.style.display = "";
        if (b.parentNode !== host) host.appendChild(b);
      } else {
        b.style.display = "none";
      }
    }
  }
  var applying = false, mo = null, htmlMo = null, timer = null;
  function apply() {
    if (applying) return;
    applying = true;
    if (mo) mo.disconnect();
    try {
      var path = norm();
      var d = P[path] || P["/__404__"];
      if (document.title !== d.t) document.title = d.t;
      setH1(d.h || "");
      setMeta("name", "description", d.d);
      setMeta("name", "keywords", d.k);
      setMeta("name", "robots", d.r || null);
      setMeta("property", "og:title", d.t);
      setMeta("property", "og:description", d.d);
      setMeta("property", "og:url", d.c || ORIGIN + "/404.html");
      setMeta("property", "og:type", "website");
      setMeta("property", "og:site_name", "EasyGBS");
      setMeta("property", "og:image", IMG);
      setMeta("name", "twitter:card", "summary_large_image");
      setMeta("name", "twitter:title", d.t);
      setMeta("name", "twitter:description", d.d);
      setMeta("name", "twitter:image", IMG);
      setLink("canonical", d.c || "");
      setLink("alternate", d.c || "", "zh-Hans");
      setLink("alternate", d.c || "", "x-default");
      syncStaticBody(path);
      applyAlts(path);
    } catch (e) {}
    if (mo) { mo.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true }); }
    applying = false;
  }
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; apply(); }, 20);
  }
  mo = new MutationObserver(schedule);
  if (document.head) mo.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true });
  htmlMo = new MutationObserver(function () {
    if (document.documentElement.getAttribute("data-has-hydrated") === "true") {
      htmlMo.disconnect();
      apply();
    }
  });
  htmlMo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-has-hydrated"] });
  ["pushState", "replaceState"].forEach(function (k) {
    var orig = history[k];
    if (typeof orig !== "function" || orig.__seoHooked) return;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      schedule();
      setTimeout(apply, 120);
      return r;
    };
    wrapped.__seoHooked = true;
    try { history[k] = wrapped; } catch (e) {}
  });
  window.addEventListener("popstate", schedule);
  window.addEventListener("hashchange", schedule);
  apply();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
  [150, 500, 1200, 2200].forEach(function (t) { setTimeout(apply, t); });
})();
