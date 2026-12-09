import { additionalPlaces, replacementPhotos } from './nearby-expansion';

interface NearbyPlace {
  slug: string;
  name: string;
  area: string;
  address: string;
  intro: string;
  about: string;
  details: string;
  access: string;
  contact: string;
  official: string;
  source: string;
  sourceLabel?: string;
  mapQuery?: string;
  visitorNotice?: string;
  photo: string;
  photoPage: string;
  photoProvider?: string;
  credit: string;
  license?: string;
  licenseUrl?: string;
  previousPhotoPage?: string;
  width: number;
  height: number;
  alt: string;
  faqs: string[][];
}

const existingPlaces: NearbyPlace[] = [
  {slug:'sogenji', contact:'藻原寺（寺務の案内）', name:'藻原寺', area:'茂原市', address:'千葉県茂原市茂原1201', intro:'茂原の地名にもつながる日蓮宗の寺院。山門と石仏を訪ね、まちの歴史に触れる。', about:'藻原寺は日蓮宗の寺院です。千葉県の案内によれば、寺号の「藻原」は「茂原」の地名の由来となっています。現在も祈りの場として大切にされている境内です。', details:'白い多宝塔式の山門と、茂原市指定文化財の石造釈迦如来立像が見どころです。山門や堂の姿を外から眺め、参拝者や法要の妨げにならないよう静かに歩きましょう。', access:'JR茂原駅から長南方面行きバスで藻原寺停留所へ。停留所から徒歩約5分です。運行時刻は事前に確認してください。', official:'https://higashiminobu.sougenji.nichiren-shu.jp/', source:'https://www.pref.chiba.lg.jp/kc-hkazusa/kankou/index.html', photo:'/images/nearby/sogenji.webp', photoPage:'https://commons.wikimedia.org/wiki/File:SogenjiSanmon20120819.jpg', credit:'三人日', width:1050,height:1400, alt:'藻原寺の白い山門', faqs:[['どこにありますか？','千葉県茂原市茂原1201です。地図で藻原寺を指定して向かいましょう。'],['電車とバスで行けますか？','JR茂原駅から長南方面行きバスを利用し、藻原寺停留所から徒歩約5分です。'],['何を見るとよいですか？','多宝塔式の山門と、市指定文化財の石造釈迦如来立像に注目してみてください。'],['茂原という地名と関係がありますか？','千葉県は、寺号の藻原が茂原の由来と紹介しています。'],['参拝時に気をつけることは？','法要や参拝の妨げにならないよう静かに過ごし、立入や撮影の案内に従ってください。'],['茂原公園と一緒に訪ねられますか？','近接していますが、公園は立入制限中です。再開状況を茂原市の公式発表で確認してください。']]},
  {slug:'tamasaki-jinja', contact:'玉前神社（社務所）', name:'玉前神社', area:'一宮町', address:'千葉県長生郡一宮町一宮3048', intro:'上総国一之宮の社殿と、長生地域に伝わる神楽を訪ねる。', about:'玉前神社は一宮町にある神社で、玉依姫命をお祀りしています。千葉県の観光案内では、平安時代の文献にも記される上総国一之宮として紹介されています。', details:'黒漆塗りの権現造の社殿は千葉県指定有形文化財です。上総神楽は県の無形民俗文化財で、神社の祭礼などで奉納されています。参道から境内へ進み、社殿を正面から拝みましょう。', access:'JR外房線の上総一ノ宮駅から徒歩約8分。車では国道128号沿いです。駐車場や行事時の交通規制は神社の案内をご確認ください。', official:'https://www.tamasaki-jinja.org/contact', source:'https://maruchiba.jp/spot/detail_10313.html', photo:'/images/nearby/tamasaki-jinja.webp', photoPage:'https://commons.wikimedia.org/wiki/File:Tamasaki-jinja_Gate.jpg', credit:'ChiefHira', width:1200,height:800, alt:'玉前神社の一の鳥居と二の鳥居', faqs:[['どこにありますか？','千葉県長生郡一宮町一宮3048です。'],['最寄り駅から歩けますか？','JR外房線の上総一ノ宮駅から徒歩約8分です。'],['どなたをお祀りしていますか？','玉依姫命をお祀りしています。'],['社殿の見どころは？','黒漆塗りの権現造の社殿は千葉県指定有形文化財です。'],['上総神楽とは何ですか？','地域に伝わる神楽で、県の無形民俗文化財です。神社の祭礼などで奉納されています。'],['車で行く場合は？','国道128号沿いです。神社は駐車場を案内しています。祭礼や年末年始の規制は事前に確認してください。' ]]},
  {slug:'chofukujuji', contact:'長福寿寺（寺の公式窓口）', name:'長福寿寺', area:'長南町', address:'千葉県長生郡長南町長南969', intro:'長南町にある天台宗の寺院。境内と本堂を訪ね、地域の信仰に触れる。', about:'長福寿寺は長南町の天台宗寺院です。千葉県の観光案内は、桓武天皇の勅願により最澄が創建したと伝える寺として紹介しています。', details:'本堂の前には象の像があり、境内を訪れる目印の一つです。祈願や行事が行われる場所なので、参拝者の動線をあけ、境内の案内に従って静かに過ごしましょう。', access:'JR茂原駅からはタクシーで約15分、車では圏央道茂原長南ICから約5分です。交通や駐車の案内は出発前にご確認ください。', official:'https://choufukujuji.com/', source:'https://maruchiba.jp/spot/detail_12529.html', photo:'https://upload.wikimedia.org/wikipedia/commons/a/a2/%E9%95%B7%E7%A6%8F%E5%AF%BF%E5%AF%BA.jpg', photoPage:'https://commons.wikimedia.org/wiki/File:%E9%95%B7%E7%A6%8F%E5%AF%BF%E5%AF%BA.jpg', credit:'しんたた', license:'CC0 1.0', licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/', width:1920,height:1088, alt:'長福寿寺の外観', faqs:[['どこにありますか？','千葉県長生郡長南町長南969です。'],['茂原駅からどう行けますか？','千葉県の案内ではJR茂原駅からタクシーで約15分です。'],['車での目安は？','圏央道の茂原長南ICから約5分です。交通状況に余裕を持ってください。'],['どの宗派のお寺ですか？','天台宗の寺院です。'],['境内での見どころは？','本堂前の象の像を目印に、境内の建物を眺めながらお参りできます。'],['参拝前に確認したいことは？','参拝時間や行事の予定は変わることがあるため、寺の公式案内をご覧ください。']]},
  {slug:'kasamori-kannon', contact:'笠森観音（寺の公式窓口）', name:'笠森観音（笠森寺）', area:'長南町', address:'千葉県長生郡長南町笠森302', intro:'岩の上に建つ観音堂と、周囲の自然林を訪ねる。', about:'笠森寺は長南町の寺院で、坂東三十三観音の第三十一番札所です。寺の案内によると、観音堂は四方懸造と呼ばれる建築様式で、国指定重要文化財です。', details:'観音堂を支える柱と岩の地形を見上げ、山の中に造られた建物の姿を眺めましょう。周囲の笠森自然林は国指定天然記念物です。参道の階段では足元に気をつけ、保護された自然を大切にしてください。', access:'JR茂原駅南口から小湊バスの笠森霊園行きに乗り、笠森停留所から徒歩約5分。路線や時刻は寺とバス会社の最新案内をご確認ください。', official:'https://kasamori-ji.or.jp/access/', source:'https://kasamori-ji.or.jp/', sourceLabel:'笠森観音の案内', photo:'https://upload.wikimedia.org/wikipedia/commons/8/8b/Kasamori-ji.jpg', photoPage:'https://commons.wikimedia.org/wiki/File:Kasamori-ji.jpg', credit:'Wiiii', width:1756,height:2195, alt:'笠森観音の観音堂', faqs:[['どこにありますか？','千葉県長生郡長南町笠森302です。'],['茂原駅から公共交通で行けますか？','茂原駅南口から笠森霊園行きバスを利用し、笠森停留所から徒歩約5分です。'],['観音堂の特徴は？','岩の上に柱で支えられた四方懸造で、国指定重要文化財です。'],['周囲には何がありますか？','観音山の笠森自然林は国指定天然記念物として保護されています。'],['階段はありますか？','山の参道には階段があります。歩きやすい靴を選び、雨の後は特に足元にご注意ください。'],['拝観時間や料金は？','観音堂の拝観時間と料金は寺の公式案内で出発前にご確認ください。']]},
  {slug:'tachibana-jinja', contact:'橘樹神社（茂原市掲載の問い合わせ先）', name:'橘樹神社', area:'茂原市', address:'千葉県茂原市本納738', intro:'本納に鎮座する橘樹神社を訪ね、弟橘媛の伝承と社叢に触れる。', about:'橘樹神社は弟橘媛を祀る神社で、地域では橘様とも呼ばれています。茂原市の案内は、日本武尊の東征にまつわる弟橘媛の伝承を紹介しています。', details:'社殿の後方には弟橘媛の墓と伝えられる墳丘があります。周囲の社叢は茂原市の天然記念物です。参道から社殿へ進み、静かな境内と木々を大切にしながらお参りしましょう。', access:'JR外房線の本納駅から徒歩約10分です。駐車場もあります。バスは運行日や時刻を確認してから利用してください。', official:'https://www.city.mobara.chiba.jp/promotion/0000000089.html', source:'https://www.mobara-kankou.com/search/history/123.html', sourceLabel:'茂原市観光協会の案内', photo:'https://upload.wikimedia.org/wikipedia/commons/5/51/%E6%A9%98%E6%A8%B9%E7%A5%9E%E7%A4%BE_%28%E8%8C%82%E5%8E%9F%E5%B8%82%29_%E6%8B%9D%E6%AE%BF%E6%96%9C%E3%82%81.JPG', photoPage:'https://commons.wikimedia.org/wiki/File:%E6%A9%98%E6%A8%B9%E7%A5%9E%E7%A4%BE_(%E8%8C%82%E5%8E%9F%E5%B8%82)_%E6%8B%9D%E6%AE%BF%E6%96%9C%E3%82%81.JPG', credit:'Saigen Jiro', license:'Public domain', licenseUrl:'https://commons.wikimedia.org/wiki/Commons:Public_domain', width:3644,height:2730, alt:'茂原市の橘樹神社の拝殿', faqs:[['どこにありますか？','千葉県茂原市本納738にあります。'],['最寄り駅から歩けますか？','JR外房線の本納駅から徒歩約10分です。'],['どなたをお祀りしていますか？','弟橘媛を祀る神社として茂原市に紹介されています。'],['橘様とは何ですか？','橘樹神社の地域での通称です。'],['境内の自然について知りたいです。','神社の社叢は茂原市の天然記念物に指定されています。植物を傷つけずに見学しましょう。'],['車で訪ねられますか？','茂原市は普通車60台分の駐車場を案内しています。行事時の案内にはご注意ください。']]},
  {
    slug: 'tsurigasaki-beach',
    name: '釣ヶ崎海岸',
    area: '一宮町',
    address: '千葉県長生郡一宮町東浪見6961-1',
    intro: '九十九里浜の南端で、東京2020のサーフィン会場と東浪見の鳥居を訪ねる。',
    about: '釣ヶ崎海岸は一宮町の太平洋沿岸にあり、東京2020で初めて正式競技となったサーフィンの会場です。地元では志田下とも呼ばれ、上総十二社祭りの祭典場でもあります。',
    details: '砂浜に立つ鳥居の向こうに太平洋が広がります。観光案内所「ステラ釣ヶ崎」では大会の表彰台やサーフボードなどが紹介されています。展示の利用時間は町の観光案内で確認できます。',
    access: 'JR外房線の東浪見駅から徒歩約30分です。車の場合は地図で釣ヶ崎海岸広場を目印にしてください。観光案内所付近に駐車場とトイレがあります。',
    visitorNotice: '強風や高波の日は波打ち際に近づかず、現地の立入規制や案内に従ってください。祭礼や大会の際は、交通規制もご確認ください。',
    contact: '釣ヶ崎観光案内所（一宮町観光協会の案内）',
    official: 'https://www.town.ichinomiya.chiba.jp/machizukuri/2/408.html',
    source: 'https://maruchiba.jp/spot/detail_10312.html',
    photo: 'https://upload.wikimedia.org/wikipedia/commons/4/47/%E9%87%A3%E3%83%B6%E5%B4%8E%E6%B5%B7%E5%B2%B8%E3%81%8B%E3%82%89%E6%9C%9B%E3%82%80%E6%9D%B1%E6%B5%AA%E8%A6%8B%E3%81%AE%E9%B3%A5%E5%B1%85.jpg',
    photoPage: 'https://commons.wikimedia.org/wiki/File:%E9%87%A3%E3%83%B6%E5%B4%8E%E6%B5%B7%E5%B2%B8%E3%81%8B%E3%82%89%E6%9C%9B%E3%82%80%E6%9D%B1%E6%B5%AA%E8%A6%8B%E3%81%AE%E9%B3%A5%E5%B1%85.jpg',
    credit: 'Pullwell',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    width: 3936,
    height: 2624,
    alt: '釣ヶ崎海岸の砂浜に立つ東浪見の鳥居',
    faqs: [
      ['最寄りの駅はどこですか？', 'JR外房線の東浪見駅です。千葉県の観光案内では、海岸まで徒歩約30分です。'],
      ['東京2020では何が行われましたか？', 'オリンピックのサーフィン競技が行われました。'],
      ['大会の展示はどこにありますか？', '海岸にあるステラ釣ヶ崎の観光案内所です。展示や利用時間は一宮町観光協会の案内をご確認ください。'],
      ['鳥居と祭りにはどんな関係がありますか？', 'この海岸は上総十二社祭りの祭典場です。祭礼の予定や当日の動線は町の案内をご確認ください。'],
      ['駐車場とトイレはありますか？', '一宮町観光協会は海岸の駐車場とトイレを案内しています。行事の際は現地の誘導に従ってください。'],
      ['海が荒れている日も見学できますか？', '高波や強風のときは海岸に近づかず、気象情報と現地の掲示に従って訪問を見直してください。'],
    ],
  },
  {
    "slug": "shirako-jinja",
    "name": "白子神社",
    "area": "白子町",
    "address": "千葉県長生郡白子町関5364",
    "intro": "白亀と白蛇の伝承が残る白子町の神社。県指定文化財の本殿と境内を訪ねる。",
    "about": "白子神社は白子町関にある神社です。大己貴命を祀り、白い亀に乗って現れた白蛇を里人が迎えたという伝承が伝わります。地域では白子さまの名で親しまれています。",
    "details": "本殿は千葉県指定の有形文化財で、彫刻が見どころです。境内ではまず拝殿へ向かい、参拝できる場所から建物を眺めましょう。祭礼や祈祷の際は神社の誘導に従ってください。",
    "access": "JR外房線の茂原駅から白里海岸方面のバスで観音堂停留所へ。停留所から徒歩約5分です。車では茂原北ICから約15分と県観光案内に掲載されています。",
    "contact": "白子神社 社務所（0475-33-3124）",
    "official": "https://shirakojinja.jp/",
    "source": "https://maruchiba.jp/spot/detail_10291.html",
    "sourceLabel": "千葉県の観光案内",
    "credit": "Jerry fish tkc",
    "license": "CC BY-SA 3.0",
    "width": 3708,
    "height": 2664,
    "alt": "白子町の白子神社の拝殿",
    "faqs": [
      [
        "住所はどこですか？",
        "白子町関5364です。海岸沿いではなく、白子町の内陸側にあります。"
      ],
      [
        "公共交通で行くには？",
        "茂原駅から白里海岸方面のバスを利用し、観音堂停留所から徒歩約5分です。運行時刻は出発前に確認してください。"
      ],
      [
        "白い蛇と亀は何を表しますか？",
        "白亀に乗って来た白蛇を里人が迎えたという、神社に伝わる物語に由来します。"
      ],
      [
        "どの建物が文化財ですか？",
        "彫刻のある本殿が県指定有形文化財です。参拝できる範囲から見学してください。"
      ],
      [
        "車で行けますか？",
        "県観光案内は茂原北ICから約15分と案内しています。行事日は駐車場の誘導に従ってください。"
      ],
      [
        "祈祷の受付や行事はどこで確認できますか？",
        "白子神社の公式案内に掲載されています。受付と一般の参拝については、それぞれの案内をご確認ください。"
      ]
    ],
    "photoPage": "https://commons.wikimedia.org/wiki/File:Sirako_jinja.JPG",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/b/be/Sirako_jinja.JPG"
  },
  {
    "slug": "nagara-dam",
    "name": "長柄ダム",
    "area": "長柄町・市原市",
    "address": "千葉県長生郡長柄町・市原市（市津湖）",
    "intro": "市津湖を抱える房総導水路のアースダム。堤体と湖畔の風景を訪ねる。",
    "about": "長柄ダムは、房総導水路から届く水を蓄える施設です。管理する水資源機構によれば1985年に完成し、堤体は高さ52メートルのアースダムです。",
    "details": "湖の名前は市津湖。湖畔には約4.4キロの周遊道があります。現在は水資源機構がダム施設と周遊道の立入を禁止しており、駐車場も利用中止です。",
    "access": "県観光案内では茂原長柄スマートICから車で約8分。JR茂原駅から小湊鐵道バスのロングウッドステーション行きで終点下車です。路線・道路の状況は出発前に確認してください。ダムまでの来訪経路は周遊道と駐車場の再開後の参考です。",
    "visitorNotice": "水際や立入禁止区域には近づかず、湖畔の掲示を守ってください。周辺道路の工事や通行止めは長柄町の案内をご確認ください。",
    "contact": "水資源機構 房総導水路管理所（ダムの管理）",
    "official": "https://www.water.go.jp/kanto/bouso/02dousuiro/nagara_dum.html",
    "source": "https://maruchiba.jp/spot/detail_10283.html",
    "sourceLabel": "千葉県の観光・交通案内",
    "mapQuery": "長柄ダム 市津湖 千葉県 長柄町",
    "credit": "河川一等兵",
    "license": "CC BY-SA 3.0",
    "width": 3072,
    "height": 2304,
    "alt": "千葉県の長柄ダムの堤体と周辺",
    "faqs": [
      [
        "どこの長柄ダムですか？",
        "千葉県長柄町と市原市にまたがる房総導水路のダムです。地図では市津湖も目印になります。"
      ],
      [
        "湖の名前は何ですか？",
        "市津湖（しづこ）です。ダムによってできた貯水池です。"
      ],
      [
        "どのような構造ですか？",
        "土を盛り上げて造るアースダムで、水資源機構は堤高52メートルと案内しています。"
      ],
      [
        "茂原駅から公共交通で行けますか？",
        "県観光案内では小湊鐵道バスでロングウッドステーション下車です。運行日と帰りの便を確認してください。"
      ],
      [
        "湖畔は歩けますか？",
        "現在は周遊道の立入が禁止されています。湖畔散策は水資源機構の再開告知後に計画してください。"
      ],
      [
        "管理者はどこですか？",
        "水資源機構の房総導水路管理所です。施設利用や規制は管理所の案内が確認先です。"
      ]
    ],
    "photoPage": "https://commons.wikimedia.org/wiki/File:Nagara_Dam_(Chiba_Pref.).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Nagara_Dam_(Chiba_Pref.).jpg"
  },
  {
    "slug": "michinoeki-nagara",
    "name": "道の駅ながら",
    "area": "長柄町",
    "address": "千葉県長生郡長柄町六地蔵138-1",
    "intro": "六地蔵の道の駅で、長柄町の季節の農産物や加工品を探す。",
    "about": "道の駅ながらは、長柄町六地蔵にある農産物直売所と休憩施設です。販売を担う有限会社直売ながらが、季節の農産物や地元の加工品を案内しています。",
    "details": "売り場の品ぞろえは季節や出荷によって変わります。買い物に加え、情報コーナーで周辺の催しや立ち寄り先の情報を確認できます。",
    "access": "運営者のアクセス案内では、JR茂原駅から千葉中央バスで六地蔵局前へ。停留所から徒歩約1分です。時刻や経路はバス会社の最新案内も確認してください。",
    "visitorNotice": "直売所の営業時間や支払い方法は、運営者の公式案内で確認してください。",
    "contact": "有限会社直売ながら（0475-35-4741）",
    "official": "https://www.nagaramitinoeki.com/",
    "source": "https://www.nagaramitinoeki.com/publics/index/9/",
    "sourceLabel": "運営者の施設・交通案内",
    "credit": "アラツク",
    "license": "CC BY-SA 4.0",
    "width": 3648,
    "height": 2052,
    "alt": "長柄町六地蔵の道の駅ながらの外観",
    "faqs": [
      [
        "どこにありますか？",
        "長柄町六地蔵138-1です。地図では道の駅ながらの直売所を目的地にしてください。"
      ],
      [
        "茂原駅からバスで行けますか？",
        "運営者は千葉中央バスの六地蔵局前停留所から徒歩約1分と案内しています。時刻表をご確認ください。"
      ],
      [
        "どんなものを買えますか？",
        "地元の季節の農産物や加工品が中心です。品ぞろえは出荷状況で変わります。"
      ],
      [
        "観光情報はありますか？",
        "館内に情報コーナーがあり、地域の催しや周辺情報を案内しています。"
      ],
      [
        "多目的トイレはありますか？",
        "運営者の施設案内に多目的トイレの位置が掲載されています。入口側の案内図をご確認ください。"
      ],
      [
        "営業時間と支払い方法はどこで確認できますか？",
        "直売所を運営する有限会社直売ながらの公式サイトで、最新の案内を確認できます。"
      ]
    ],
    "photoPage": "https://commons.wikimedia.org/wiki/File:Michinoeki_Nagara.JPG",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Michinoeki_Nagara.JPG"
  }
];


export const places: NearbyPlace[] = [
  ...existingPlaces.map((place) => {
    const replacement = replacementPhotos[place.slug as keyof typeof replacementPhotos];
    if (!replacement) return place;
    return { ...place, ...replacement, previousPhotoPage: place.photoPage };
  }),
  ...additionalPlaces,
];
