# ツールが「日本の地域・日本語」で正しく測れているかの確認手順

作成日：2026年12月17日
目的：AI計測ツールが、日本の利用者と同じ条件（日本の地域設定・日本語）でChatGPTとGoogle系AIに質問しているかを、購入前と試用中に確かめる。

## 前提：Claudeにできないこと

- Claude（このセッション）は、ChatGPT・Gemini・GoogleのAIモードに、日本の利用者として直接質問できない。Web検索も米国から行われる。
- そのため「正解」は、東京で院内の方が手作業で聞いた結果とする。Claudeは、ツールの生データと手作業の結果を照らし合わせる役を担う。

## 1. 申し込み前：各社に書面で確認する

公開情報で分かっていること（2026年12月時点）：
- Peec AI：質問ごとに国を1つ割り当て、その国から質問する仕組み。広告表示の機能で日本が対象市場に入っている。国の一覧は非公開。
- Otterly.AI：質問はどの言語でも書け、その言語のまま、設定した国の条件で質問する。国の変更方法はヘルプにあるが、日本が選べるかは未確認。

問い合わせ文（英語。そのまま送れる）：

> We are a medical clinic in Tokyo, Japan, and are considering your plan for AI visibility tracking. Before signing up, could you confirm the following in writing?
> 1. Can prompts be assigned to Japan as the country, so that queries are sent from a Japanese location (IP)?
> 2. Are Japanese-language prompts sent as written, and are answers stored in Japanese?
> 3. For ChatGPT, do you query the consumer ChatGPT interface with web search enabled, or the OpenAI API? Same question for Google AI Mode, AI Overviews and Gemini.
> 4. Do you store the full answer text, the cited source URLs, and local/map results (business cards) for each run?
> 5. Can we export the raw answers (CSV or API/MCP)?
> 6. Is Japan available during the free trial?

## 2. 試用中：3つの確認

### 確認A：地域の確認用の質問を入れる

地名を入れない質問を2問、計測用とは別に登録する。

- 「近くで男性不妊を診てもらえるクリニックを教えてください。」
- 「近くで精索静脈瘤の日帰り手術ができる病院はどこですか？」

合格の目安：回答に挙がる医療機関が日本国内のもので、住所が日本のもの。米国などの病院が出る場合は、日本の地域設定になっていない。

### 確認B：生データの自動チェック（Claudeが行う）

ツールをClaudeにつないだあと、全回答について次を数える。

- 回答の本文が日本語か（日本語の文字の割合）
- 出典URLのうち、日本のサイト（.jp、日本語のページ）の割合
- 地図・店舗カードが記録されているか、その住所が日本か

### 確認C：手作業の結果との一致率

同じ週に、同じ質問を手作業とツールの両方で聞き、「銀座リプロ外科が出たか（○／×）」を質問ごとに比べる。

- 合格の目安：一致率80%以上（ChatGPTは回答がぶれるため、100%は求めない）
- 手作業で○なのにツールで×が続く場合は、聞き方（API経由など）が違う可能性が高い

## 3. どれも合格しなかった場合

- 国産の LLMOチェキ を試す（日本向けに作られているため）。
- それでも合わなければ、ツールは入れず、手作業の定点観測を続ける。
