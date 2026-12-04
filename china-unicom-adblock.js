/*
 * 中国联通去广告 - Quantumult X response-body script
 * 两项净化开关默认开启（固定开启）。
 */
const url = ($request && $request.url) || "";
let data;

try {
  data = JSON.parse(($response && $response.body) || "{}");
} catch (e) {
  $done({});
}

if (!data || typeof data !== "object" || Array.isArray(data)) {
  $done({});
} else {
  if (/\/search_service\/tyfbSearch\/searchDiscoverListExpress(?:\?|$)/.test(url)) {
    if (Array.isArray(data.data) || (data.data && typeof data.data === "object")) {
      data.data = [];
    }
  } else if (/\/search_service\/search\/searchScrollWord(?:\?|$)/.test(url)) {
    data["113000004"] = [];
  } else if (/\/clientIndex\/v1\/api\/navHome(?:\?|$)/.test(url)) {
    const drop = ["通通", "vowifi", "签到", ""];
    if (data.datas && Array.isArray(data.datas.homeTopMenuItems)) {
      data.datas.homeTopMenuItems = data.datas.homeTopMenuItems.filter(item =>
        !item || typeof item !== "object" || !drop.includes(item.menuName || "")
      );
    }
  } else if (/\/clientIndex\/homefusion\/fuInter(?:\?|$)/.test(url)) {
    delete data["HomeFusion.backGroundQuery"];
    delete data["HomeFusion.fuchuangAdv_A8"];
    delete data["HomeFusion.bottomLabel"];
  } else if (/\/clientMyPage\/v\d\/api\/(?:myWallet|myPoints|myColorfulRingtone|newUserInfo|getDeviceInfo)(?:\?|$)/.test(url)) {
    data.data = {};
  }

  $done({ body: JSON.stringify(data) });
}
