/*
 * 财新去广告 - Quantumult X response-body script
 * 由用户提供的声明式 mock 规则转换。
 */
const url = ($request && $request.url) || "";
let body = "{}";

if (/\/(?:api\/(?:app-api\/(?:cxAdInfo\/selectIndexAdInfo|search\/getkeyword|caixinminiapp\/appinfo)|public\/(?:recommendNews|push\/appIndex)))(?:\?|$)/.test(url)) {
  body = JSON.stringify({ msg: "SUCESS", code: 0 });
} else if (/\/(?:msg_api\/annmsg\/annlist|channelv5\/article_ad_ios_info\.json)(?:\?|$)/.test(url)) {
  body = "{}";
} else if (/\/api\/dataplus\/stkData\/list(?:\?|$)/.test(url) ||
           /\/api\/app-api\/articlesHotRecommend\/getHotRecommendArticles(?:\?|$)/.test(url) ||
           /\/ai\/question/.test(url)) {
  body = "{}";
}

$done({ body });
