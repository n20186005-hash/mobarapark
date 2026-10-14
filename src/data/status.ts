// 茂原公園の現在の園内状況（公式発表に基づく）。
// 再開が確認されたら isClosed を false にし、各項目を最新情報へ更新してください。
// 不明なときは「未確認」と書き、推測で「確実に閉鎖中」と断言しないこと。
export const parkStatus = {
  isClosed: true,
  title: "茂原公園は現在、全面立入禁止です",
  reason:
    "台風25号の影響による土砂崩れや倒木のため、茂原公園は全面立入禁止となっています。",
  since: "2026年9月22日",
  reopening: "再開時期は未定です。最新情報は茂原市公式サイトでご確認ください。",
  checkedAt: "2026年10月14日",
  officialLabel: "茂原市公式のお知らせ",
  officialUrl: "https://www.city.mobara.chiba.jp/promotion/0000006625.html",
} as const;
