// 拼多多去广告 - Quantumult X response-body script
const u=($request&&$request.url)||"";
let body=($response&&typeof $response.body==="string")?$response.body:"";
const isObj=x=>x&&typeof x==="object"&&!Array.isArray(x);
const del=(x,keys)=>{if(isObj(x))keys.forEach(k=>delete x[k]);};
const arr=(x,fn)=>Array.isArray(x)?x.filter(fn):x;
const mock=/^https:\/\/api\.(?:pinduoduo|yangkeduo)\.com\/api\/cappuccino\/splash\?/.test(u)||
 /^https:\/\/api\.pinduoduo\.com\/(?:search_hotquery\?|api\/(?:aristotle\/(?:unrated_order_for_unreceived_tab|query_order_list_tabs_element)|aquarius\/hungary\/global\/homepage|zaire_biz\/chat\/resource\/get_list_data|alexa\/goods\/back_up|brand-olay\/goods_detail\/bybt_guide)\?)/.test(u)||
 /^https:\/\/api\.pinduoduo\.com\/api\/(?:engels\/(?:reviews\/require\/append|wait\/receive\/review)\?|phantom\/gbdbpdv\/extra\?|manufacturer\/cross\/shortcut\/list\?|dunkirk\/liveactivity\/push\/create\/url\/report\?|growth\/nagato\/app\/index\/gather\?|buffon\/nasus\/recommend\?)/.test(u)||
 /^https:\/\/api\.pinduoduo\.com\/api\/(?:caterham\/(?:v3\/query\/|v2\/query\/goods_detail_with_tags\?)|xrec\/goods_rec\/pay_after_use_v2\?|social\/mall\/follow\/hot\/recommend\?|leporis\/notification\/clear_tab_red_dot\?)/.test(u);
if(mock){$done({body:"{}"});}
else if(/^https:\/\/m\.pinduoduo\.net\/(?:comment_result\.html|mdkd\/package)\?/.test(u)){
 if(u.includes("comment_result.html")){
  body=body.replace("</head>",'<style>#recommend-wrapper,#downloader-container{display:none!important;height:0!important;overflow:hidden!important}</style></head>').replace('"has_more":true','"has_more":false');
 }else{
  body=body.replace("</head>",'<style>#goods-list-big-container,[class^="index_goods-list-big-container"],.goods-list-container{display:none!important;height:0!important;overflow:hidden!important}[class^="index_gif-container"]{display:none!important}</style></head>');
 }
 $done({body});
}else{
 let o;try{o=JSON.parse(body)}catch(e){$done({});}
 if(!isObj(o))$done({});
 const d=o.result;
 if(/\/api\/alexa\/homepage\/hub\?/.test(u)&&isObj(d)){
  const tabs=["index.html","chat_list.html","personal.html"],drop=["irregular_banner","ad_module","timeline"];
  del(d,["icon_set","search_bar_hot_query","top_skin"]);d.all_top_opts=[];
  if(isObj(d.dy_module))del(d.dy_module,["irregular_banner_dy"]);
  if(Array.isArray(d.bottom_tabs))d.bottom_tabs=arr(d.bottom_tabs,x=>isObj(x)&&tabs.includes(x.link));
  if(Array.isArray(d.buffer_bottom_tabs))d.buffer_bottom_tabs=arr(d.buffer_bottom_tabs,x=>isObj(x)&&tabs.includes(x.link));
  if(Array.isArray(d.module_order))d.module_order=arr(d.module_order,x=>!isObj(x)||!drop.includes(x.module_name));
 }else if(/\/search\?/.test(u)){del(o,["expansion"]);}
 else if(/\/api\/philo\/personal\/hub\?/.test(u)){
  del(o,["monthly_card_entrance","personal_center_style_v2_vo","title_bar_items","personal_banner"]);
  if(isObj(o.icon_set))del(o.icon_set,["icons","top_personal_icons"]);
 }else if(/\/api\/oak\/integration\/render\?/.test(u)){
  del(o,["bottom_section_list"]);if(isObj(o.ui)){del(o.ui,["bottom_section"]);if(isObj(o.ui.live_section))del(o.ui.live_section,["float_info"]);}
 }else if(/\/order\//.test(u)){
  del(o,["marketing_banner_vo"]);if(isObj(o.shipping))del(o.shipping,["banner_above_recommend"]);
 }else if(/\/api\/aristotle\/order_list_v4\?/.test(u)&&Array.isArray(o.orders)){
  o.orders=o.orders.map(x=>{if(isObj(x)&&Array.isArray(x.order_buttons))x.order_buttons=x.order_buttons.map(y=>{if(isObj(y))del(y,["order_growth_tip"]);return y;});return x;});
 }
 $done({body:JSON.stringify(o)});
}
