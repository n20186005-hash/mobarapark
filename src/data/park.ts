export const park = {
  name: "茂原公園",
  guideName: "茂原公園ガイド",
  tagline: "桜と弁天湖、四季を歩く。",
  address: "〒297-0029 千葉県茂原市高師1325-1",
  admission: "入園無料",
  stationWalk: "JR茂原駅から徒歩約30分",
  stationBus: "JR茂原駅からバス約7分、西町停留所から徒歩約10分",
  outerPath: "外周園路 約1km",
  area: "160,829㎡",
  coordinates: { latitude: 35.43058, longitude: 140.28228 },
  officialUrl: "https://www.city.mobara.chiba.jp/promotion/0000001554.html",
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=35.43058,140.28228",
  mapsShareUrl: "https://maps.app.goo.gl/ATqkEPxrANJFKpYS9",
  govtUrl: "https://www.city.mobara.chiba.jp/promotion/0000001554.html",
} as const;

// 谷歌地图用户评价（仅页面展示，不写入 JSON-LD）；评分与评价数同步自 Google Maps
export const reviews = {
  rating: 4.0,
  count: 1607,
  syncedAt: "2026年10月",
  sourceName: "Google Maps",
  mapsUrl: "https://maps.app.goo.gl/ATqkEPxrANJFKpYS9",
} as const;

// SEO 单景点实体绑定（与模版变量对应）
export const entity = {
  domain: "mobarapark.com",
  fullNameEn: "Mobara Park",
  shortNameEn: "Mobara Park",
  cityEn: "Mobara",
  stateEn: "Chiba",
  countryEn: "Japan",
  countryCode: "JP",
  postalCode: "297-0029",
  latitude: 35.43058,
  longitude: 140.28228,
  mapsShareUrl: "https://maps.app.goo.gl/ATqkEPxrANJFKpYS9",
  mapsEmbedSrc: "https://www.google.com/maps?q=35.43058,140.28228&z=15&output=embed",
  govtUrl: "https://www.city.mobara.chiba.jp/promotion/0000001554.html",
  nearbyLandmark1: "藻原寺（Sogenji Temple）",
  nearbyLandmark2: "茂原市立美術館（Mobara City Museum of Art）",
} as const;

export const parking = [
  {
    name: "第1駐車場",
    note: "弁天湖に最も近く、初めての来園や車いす利用に便利。",
    capacity: "普通車82台・軽2台",
    accessible: "身障者用3台",
    bus: "大型バス4台",
    walk: "弁天湖まで約2分",
    entrance: "国道128号「茂原公園」交差点からすぐ。園の正面入口にあたります。",
    bestFor: "初めての来園・車いす・ベビーカー・桜の満開期",
  },
  {
    name: "第2駐車場",
    note: "第2広場や園路をゆっくり巡るコースに向いています。",
    capacity: "普通車55台・軽3台",
    accessible: "身障者用2台",
    bus: "大型バス3台",
    walk: "弁天湖まで約8分",
    entrance: "第1駐車場の北側、第2広場に近い位置にあります。",
    bestFor: "ゆっくり歩きたい方・団体のバス",
  },
  {
    name: "中部駐車場",
    note: "第1駐車場が満車のときの選択肢。場所を先に確認しておくと安心です。",
    capacity: "普通車20台程度",
    accessible: "記載なし",
    bus: "利用不可",
    walk: "公園入口まで約7分",
    entrance: "第1・第2の中間あたりの園内入口に近い、小さめの駐車場です。",
    bestFor: "第1が満車のときの補助",
  },
] as const;

export const sources = [
  {
    label: "茂原市｜茂原公園",
    url: "https://www.city.mobara.chiba.jp/promotion/0000001554.html",
  },
  {
    label: "千葉県公式観光サイト｜茂原公園",
    url: "https://maruchiba.jp/spot/detail_10644.html",
  },
] as const;
