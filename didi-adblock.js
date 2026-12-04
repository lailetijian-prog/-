// 滴滴出行去广告 - Quantumult X response-body script
// 默认开启首页、我的页、行程、代驾附加净化；高风险整段代驾网关拦截及下标删除默认关闭。
const u=($request&&$request.url)||"";
let o; try{o=JSON.parse($response.body)}catch(e){$done({});}
if(!o||typeof o!=="object") $done({});
const on=true, d=o.data;
const isObj=x=>x&&typeof x==="object"&&!Array.isArray(x);
const del=(x,ks)=>{if(isObj(x)) ks.forEach(k=>delete x[k]);};
const keep=(a,fn)=>Array.isArray(a)?a.filter(fn):a;
if(/\/homepage\/v\d\/core\?/.test(u)&&isObj(d)){
 const b=["home_page","user_center","message_center","itinerary"], n=["dache_anycar","carmate","driverservice","bike","nav_more_v3"];
 if(isObj(d.disorder_cards)&&isObj(d.disorder_cards.bottom_nav_list)) d.disorder_cards.bottom_nav_list.data=keep(d.disorder_cards.bottom_nav_list.data,x=>isObj(x)&&b.includes(x.id));
 if(isObj(d.order_cards)&&isObj(d.order_cards.nav_list_card)) d.order_cards.nav_list_card.data=keep(d.order_cards.nav_list_card.data,x=>isObj(x)&&n.includes(x.nav_id));
}
else if(/\/homepage\/v\d\/other\/fast\?/.test(u)&&isObj(d)){
 del(d,["order_cards"]); if(isObj(d.disorder_cards)){del(d.disorder_cards,["communicate_card","not_login_bottom_bar","riding_code_card","guess_card","scene_list_card"]);if(isObj(d.disorder_cards.car_icon)&&isObj(d.disorder_cards.car_icon.data))del(d.disorder_cards.car_icon.data,["icon_info_new_agreement"]);}
}
else if(/\/homepage\/v\d\/oversea\/layout/.test(u)&&isObj(d)&&isObj(d.instances)) del(d.instances,["oversea_main_banner"]);
else if(/\/resapi\/activity\/mget\?/.test(u)&&isObj(d)) del(d,["mult_home_banner"]);
else if(/htwkop\.xiaojukeji\.com\/gateway\?/.test(u)&&isObj(d)) del(d,["didi-bike-homepage-popup","variantInfo"]);
else if(/dache_homepage_layout\?/.test(u)&&isObj(d)&&isObj(d.instances)){
 const re=/feed_back_|dache_main_member|order_container_|dache_main_core_icon|dache_main_card_/;
 Object.keys(d.instances).forEach(k=>{if(!re.test(k))delete d.instances[k];});
}
else if(/pinchengle_homepage_layout$/.test(u)&&isObj(d)&&isObj(d.instances)){
 const k=["dacheanycar-certificates-1","main-card-1","map-1","nav-1","tool-container-1"];Object.keys(d.instances).forEach(x=>{if(!k.includes(x))delete d.instances[x];});
}
else if(/pGetSceneList/.test(u)&&isObj(d)){
 if(Array.isArray(d.scene_list))d.scene_list=keep(d.scene_list,x=>!isObj(x)||x.text!=="优惠商城");
 if(Array.isArray(d.show_data))d.show_data=d.show_data.map(x=>{if(isObj(x)&&Array.isArray(x.scene_ids))x.scene_ids=keep(x.scene_ids,y=>y!=="scene_coupon_mall");return x;});
}
else if(/common\/v\d\/usercenter\/layout/.test(u)&&isObj(d)&&isObj(d.instances)){
 const ki=["center_base_info_card","center_wallet_finance_card","center_order_related_card","center_tool_card"];
 Object.keys(d.instances).forEach(k=>{if(!ki.includes(k))delete d.instances[k];});
 const tools=["chengweisiji","chuxingchengjiu","chongzhizhongxin","shoucangjia","ditufankui"], c=d.instances.center_tool_card;
 if(isObj(c)&&Array.isArray(c.data)&&isObj(c.data[0])&&Array.isArray(c.data[0].data))c.data[0].data=keep(c.data[0].data,x=>isObj(x)&&isObj(x.content_data)&&tools.includes(x.content_data.nav_id));
 const w=d.instances.center_wallet_finance_card;if(isObj(w)&&isObj(w.data)&&Array.isArray(w.data.view_info))w.data.view_info=keep(w.data.view_info,x=>isObj(x)&&x.title==="优惠卡券");
}
else if(/common\/v\d\/usercenter\/me/.test(u)&&isObj(d)&&Array.isArray(d.cards)){
 const drop=["天天领福利","金融服务","更多服务","企业服务","安全中心"];
 d.cards=keep(d.cards,x=>!isObj(x)||!drop.includes(x.title)).map(x=>{if(isObj(x)&&x.tag==="wallet"){if(Array.isArray(x.items))x.items=keep(x.items,y=>isObj(y)&&y.title==="优惠券");if(x.card_type===4&&Array.isArray(x.bottom_items))x.bottom_items=keep(x.bottom_items,y=>isObj(y)&&["省钱套餐","出行里程"].includes(y.title));}return x;});
}
else if(/passenger-wallet\/api\/v[\d.]+\/wallet\/homepage/.test(u)&&isObj(d)&&Array.isArray(d.cardList)){
 d.cardList=keep(d.cardList,x=>isObj(x)&&x.mcode==="index_assets_v6").map(x=>{if(isObj(x.detailData)){del(x.detailData,["myCreditLimit","noticeList"]);if(Array.isArray(x.detailData.discountList))x.detailData.discountList=x.detailData.discountList.slice(0,3);}return x;});
}
else if(/get-assets-data/.test(u)&&isObj(d)){del(d,["myQuotaModularRes","banner","myGuaranteeModularRes"]);if(isObj(d.assetsData))del(d.assetsData,["myQuotaModularRes","banner","myGuaranteeModularRes"]);}
else if(/module-is-show/.test(u))o.data=[];
else if(/get-all-config/.test(u)&&isObj(d))d.result=[];
else if(/get-apollo-config/.test(u)&&isObj(d)&&isObj(d.result))d.result.hideList=[];
else if(/pSFCHomePage\?/.test(u)&&isObj(d)){
 const x={hot_route_info:d.hot_route_info,legal_info:d.legal_info};if(Array.isArray(d.tab_list))x.tab_list=d.tab_list.filter(t=>isObj(t)&&t.tab_id==="passenger");o.data=x;
}
else if(/SFCHomeTab\?/.test(u)&&isObj(d)&&Array.isArray(d.tab_list))d.tab_list=keep(d.tab_list,x=>isObj(x)&&["passenger","driver"].includes(x.tab_id));
else if(/pInTripLayout/.test(u)&&isObj(d)){
 if(Array.isArray(d.order_components))d.order_components=keep(d.order_components,x=>!isObj(x)||!["passenger_common_casper","xp-card"].includes(x.name));
 if(isObj(d.layout))d.layout.order=["header-card-1","driver-card-1"];
}
else if(/pEndTripPaidLayout/.test(u)&&isObj(d)&&isObj(d.layout)){d.layout.order=["finish-order-01"];if(isObj(d.layout.disorder))del(d.layout.disorder,["member-growth"]);}
else if(/historyV2/.test(u)&&isObj(d)&&Array.isArray(d.orders))d.orders=d.orders.map(x=>{if(isObj(x))del(x,["guide_bar"]);return x;});
else if(/itineraryList\?/.test(u)&&isObj(d)&&Array.isArray(d.tab_nav))d.tab_nav=d.tab_nav.map(x=>{if(isObj(x))del(x,["tab_param"]);return x;});
else if(/getFullPageInfoLayout\?/.test(u)&&isObj(d)&&Array.isArray(d.disorder_components)){const k=["history_order_card","inprogress_order_card","station_calendar","main_card_v2","user_history_order"];d.disorder_components=keep(d.disorder_components,x=>isObj(x)&&k.includes(x.name));}
else if(/mapapi\/(?:startinfo\?api_version|poiinfo\?product_id)/.test(u))del(o,["rec_destination"]);
else if(/\/ep\/as\/toggles\?/.test(u)&&Array.isArray(d)){const off=["daijia_journey_new_tcp_switch","daijia_tcp_init","daijia_tcp_msg_encrypt","daijia_tcp_site_info","daijia_tcp_site_report"];d.forEach(x=>{if(isObj(x)&&off.includes(x.name))x.allow=false;});}
else if(/gateway\?api=lj\.cos\.apolloConfig/.test(u)&&Array.isArray(d)){d.splice(0,d.length,...d.filter(x=>!isObj(x)||!["daijia-memberInfo-config","daijia-transfer-share-config"].includes(x.name)));}
else if(/gateway\?api=lj\.cos\.apolloToggle/.test(u)&&Array.isArray(d)){const k=["daijia_app_estimate_pre_req_switch","daijia_agent_car_picture_check","daijia_bluetooth_wifi_degrade_switch","daijia_weixin_publish_login","daijia_estimate_recommend_degrade_switch","daijia_yugu_policy_switch","daijia_home_location_guide_switch","daijia_estimate_switch"];d.splice(0,d.length,...d.filter(x=>isObj(x)&&k.includes(x.name)));}
else if(/daijia\.kuaidadi\.com.*\/gateway\?/.test(u)&&isObj(d)){del(d,["variantInfo"]);Object.keys(d).forEach(k=>{if(isObj(d[k])&&d[k].isAd===1)delete d[k];});}
$done({body:JSON.stringify(o)});
