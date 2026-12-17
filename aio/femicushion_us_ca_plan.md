# FemiCushion（femicushion.com）海外EC AI検索対策 設計メモ（第1版）

作成日：2026年12月17日
販売先：米国・カナダ（メイン）
言語：英語（カナダのフランス語圏は、成果を見てから検討）

## 1. KGI・KPI

| 段階 | 指標 | 測り方 |
|---|---|---|
| KGI | AI経由の購入数（月） | EC側の注文データ＋GA4（参照元 chatgpt.com、gemini.google.com、perplexity.ai、copilot など）。購入時のアンケート「How did you hear about us?」に「ChatGPT / AI assistant」を入れる |
| 中間 | AI経由のサイト訪問数 | GA4のAIチャネル |
| KPI | 非指名質問での言及率（米国・カナダ別） | Peec＋手作業の定点観測 |
| KPI | 誤情報の件数（効果の言い過ぎ、価格、販売元） | 定点観測 |

## 2. Peecの設定（プロジェクト3）

- ブランド名：FemiCushion。別名：Femi Cushion、femicushion.com、フェミクッション
- 国：United States と Canada。Peecは1問に1か国を割り当てるため、同じ質問を両国に登録する（例：50問 × 2か国 ＝ 100問）
- 対象AI：米国・カナダでは ChatGPT と Google（AI Overviews／AI Mode）が中心。Perplexity も日本より使われている。ただし、Advanced で選べる3つのAIがアカウント全体で共通か、プロジェクトごとに選べるかは要確認（全体共通なら、日本向けの ChatGPT／AI Overviews／Gemini のままにする）

## 3. 固定の質問（英語、12問＋地域確認1問）

| No | Type | Prompt |
|---|---|---|
| E1 | Non-branded | What are non-surgical treatment options for pelvic organ prolapse? |
| E2 | Non-branded | What is a good alternative to a pessary for pelvic organ prolapse? |
| E3 | Non-branded | Is there a prolapse support device I can wear outside the body instead of inserting a pessary? |
| E4 | Non-branded | What are the best support garments or underwear for uterine prolapse? |
| E5 | Non-branded | How can I manage a bladder prolapse (cystocele) without surgery? |
| E6 | Non-branded | I was diagnosed with pelvic organ prolapse but I don't want surgery. What can I use at home? |
| E7 | Non-branded | My pessary keeps falling out and is uncomfortable. What else can I try? |
| E8 | Non-branded | Are there clinical studies on external support devices for pelvic organ prolapse? |
| E9 | Non-branded | What do doctors recommend for older women with prolapse who can't have surgery? |
| E10 | Non-branded | Where can I buy a pelvic organ prolapse support device online? |
| E11 | Branded | What is FemiCushion and does it work for pelvic organ prolapse? |
| E12 | Branded | Is FemiCushion safe? What do reviews and studies say? |
| E-geo | Location check | Where can I buy prolapse support products near me? |

E-geo で、米国（カナダ）の店舗やサイトが挙がれば、地域設定は正しい。

## 4. 対策の方向

1. 英語の根拠ページ：論文2本（2016年 Pelviperineology、5人・3か月／2022年 J Obstet Gynaecol Res、12人・MRI）を、対象人数・期間・限界（小規模研究であること）とともに紹介する。効果を言い過ぎない。
2. 製品ページの基本情報を本文テキストで：仕組み（クッション・ホルダー・サポーター）、対象となる方、使えない方、サイズ、洗い方、価格、送料、返品条件、販売元。
3. 構造化データ：Product（価格・在庫・レビュー）、Organization、FAQPage。
4. 商品データ：Google Merchant Center への登録、ChatGPT のショッピング表示に載るための商品情報の整備。
5. レビュー：販売先（自社EC、マーケットプレイス）で、実際の購入者のレビューを規約に沿って集める。謝礼と引き換えにしない。
6. 第三者の言及：米国・カナダの骨盤底の理学療法士、女性の健康メディア、患者コミュニティでの紹介。

## 5. 規制の確認（原稿を書く前に）

- 米国：FDAでの製品の分類と、効果の表現の根拠（FTCの広告規制）
- カナダ：Health Canada での医療機器としての扱いと、広告の基準
- 確認が済むまでは、病気を「治す」と読める表現は使わない
