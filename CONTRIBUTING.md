# Contributing to MikuOnly Data

**中文 | [日本語](#日本語) | [English](#english)**

感谢你帮助维护 MikuOnly 的公开演唱会与歌单数据。  
MikuOnly Data 希望尽可能保留**可验证、可追溯、不过度推测**的数据。

## 中文

### 基本规则

1. 每个 Pull Request 尽量只处理一个公演、一个数据组或一个明确的问题。
2. 修改歌单、曲序、演唱者、举办日期、会场等事实数据时，请附上来源。
3. 不要因为“同一巡演其他场次是这样”就推测当前场次。无法确认的数据请保持未知。
4. 已存在的 `event id`、`song id`、`series id`、`setlist item id` 属于稳定 ID。即使纠错导致排序变化，也不要无必要修改这些 ID。
5. 数据修正只提交 `data/` 下的源文件。CI 自动生成 catalog，请勿提交 `dist/`。

### Pull Request 流程

1. Fork 本仓库
2. 创建工作分支
3. 修改 `data/` 中对应数据
4. 可选，本地运行 `npm run check`
5. 在 PR 模板中写明修改内容和 Source / 出典
6. CI 通过后等待 review

管理员会对修改进行 review，必要时会提出 Request changes。  
即使 PR 已经 merge，正式发布前仍会在 MikuOnly 侧经过 draft / validation / publish 流程。

### 三语显示字段（Schema v2）

`data/songs/`、`data/series/`、`data/events/` 与 `data/venues/` 均可通过 `i18n.ja`、`i18n.zh`、`i18n.en` 维护显示字段。原始 `title` / `name` / `city` / `countryRegion` 是 canonical 值，不要为了翻译而覆盖它。Song 使用 `title`，Series / Event 使用 `name`，Venue 使用 `name`、`city`、`countryRegion`。翻译可不完整，缺失时网站会回退到 canonical 值。普通歌单曲名从 `songId` 对应的歌曲翻译取得；仅特殊演奏版本继续由 `performedTitle` 保留版本差异。

歌曲标题还应遵守以下本地化规则：

1. canonical 曲名本身以英语命名时，中文和英文显示均可直接沿用原曲名，无需为了产生不同字符串而强行翻译。
2. `i18n.zh.title` 不得包含平假名或片假名；没有稳定中文译名时，应以对应英文名替代假名部分。只有确认完全没有可用中英文译名时，才可完整保留 canonical 日文原题，不得生成中日文混合标题。
3. `i18n.en.title` 不得包含汉字、平假名或片假名，应使用英文字母表示；数字、标点和 `☆`、`・` 等无需翻译的特殊符号可以保留。

### 相关演出

「其他官方演唱会／出演」（`SER-004`）下有两个相关演出子系列。场次的 `seriesId` 和 `seriesName` 请填写对应子系列的 ID 和原名。

| seriesName | seriesId |
| --- | --- |
| [初音ミクシンフォニー](data/series/SER-014.json) | `SER-014` |
| [Project Circles Live](data/series/SER-015.json) | `SER-015` |

系列文件中的 `parentId` 指向父系列，`group` 为 `related`。相关演出保留歌单和参加履历，不计入常规 Live 统计。

- 初音未来交响乐收录官方公演，包括没有歌唱或角色影像的场次。按实际场次分别记录，建议按年份分批提交。尚未公布曲目的场次请保留空歌单（`tracks: []`）。
- 复用已有 `songId`。按当场实际演奏填写歌单曲目的 `performanceType`。确认没有人声时填 `instrumental`，`vocalsText` 填 `null` 或省略。可参考[《新人類》的钢琴独奏记录](data/setlists/EVT-0236-0504.json)。
- 歌唱情况不明时填 `unknown`。曲序未确认时 `sequence` 填 `null`。歌唱与角色影像分别核实，可在 `notes` 说明影像情况。请在 PR 中附上对应场次的来源。

### 关于删除

已公开的公演、歌曲或会场记录不会因为社区同步而自动删除。  
如果确实需要删除错误记录，请创建 Issue，并说明删除理由及相关来源。

### 推荐的来源

优先使用：

- 官方网站或官方公告
- 官方 SNS
- Blu-ray / DVD 官方曲目
- 官方直播、配信或影像
- 可信的现场记录

如果资料没有公开 URL，请在 PR / Issue 中说明资料类型以及你确认信息的位置。

---

## 日本語

MikuOnly の公開ライブ・セットリストデータの維持に協力していただきありがとうございます。  
MikuOnly Data では、**確認可能・追跡可能で、推測に頼らないデータ**を重視しています。

### 基本ルール

1. 1つの Pull Request は、できるだけ1つの公演・1つのデータ群・1つの論点に絞ってください。
2. セットリスト、曲順、歌唱者、開催日、会場などの事実データを変更する場合は出典を付けてください。
3. 「同じツアーの別公演も同じだった」という理由だけで推測して埋めないでください。確認できないものは不明のまま残します。
4. 既存の `event id`、`song id`、`series id`、`setlist item id` は stable ID です。誤り訂正によって並び順が変わる場合でも、不要に変更しないでください。
5. データ修正は `data/` のみをコミットします。CI が生成する `dist/` は含めません。

### Pull Request の流れ

1. この repository を Fork
2. 作業 branch を作成
3. `data/` を修正
4. 任意でローカルで `npm run check` を実行
5. PR template に変更内容と Source / 出典を記入
6. CI が通った状態で review を待つ

管理者が review し、必要であれば Request changes を返します。  
merge 後も、本番公開前に MikuOnly 側で draft / validation / publish を行います。

### 3言語表示フィールド（Schema v2）

`data/songs/`、`data/series/`、`data/events/`、`data/venues/` では `i18n.ja`、`i18n.zh`、`i18n.en` に表示フィールドを追加できます。元の `title` / `name` / `city` / `countryRegion` は canonical 値なので、翻訳目的で上書きしません。Song は `title`、Series / Event は `name`、Venue は `name`・`city`・`countryRegion` をローカライズします。翻訳は未完成でもよく、欠けている言語は canonical 値へ fallback します。通常のセットリスト曲名は `songId` の楽曲翻訳を使い、特殊な演奏版だけ `performedTitle` で版差分を保持します。

楽曲名のローカライズでは、英語で命名された canonical title は中国語・英語とも原題をそのまま使用できます。`i18n.zh.title` に平仮名・片仮名を含めず、安定した中国語訳がない場合は該当部分を英語名に置き換えます。利用可能な中国語名・英語名がまったく確認できない場合に限り、canonical の日本語原題全体を保持できます。中日混在の題名は作りません。`i18n.en.title` は漢字・平仮名・片仮名を含めず、英字で表記します（数字・句読点・記号は保持可能です）。

### 関連公演

「その他公式ライブ／出演」（`SER-004`）の下に、[初音ミクシンフォニー](data/series/SER-014.json)（`SER-014`）と [Project Circles Live](data/series/SER-015.json)（`SER-015`）があります。各公演の `seriesId` と `seriesName` にはサブシリーズの ID と正式名称を記入してください。シリーズファイルでは `parentId` が親シリーズを指し、`group` は `related` です。セットリストと参加履歴は保存されますが、通常のライブ統計からは除外されます。

- 初音ミクシンフォニーは、歌唱やキャラクター映像がない公演も含めて公式公演を収録します。公演ごとに記録し、年ごとの PR を推奨します。曲目が未発表なら `tracks: []` とします。
- 既存の `songId` を再利用し、当日の演奏に基づいて曲ごとの `performanceType` を設定します。歌唱がないと確認できた場合は `instrumental` とし、`vocalsText` は `null` または省略とします。[「新人類」のピアノ独奏例](data/setlists/EVT-0236-0504.json)も参照してください。
- 歌唱が未確認なら `unknown`、曲順が未確認なら `sequence` は `null` とします。映像の有無は歌唱と別に確認し、必要に応じて `notes` に記載してください。PR には各公演の出典を添えてください。

### 削除について

公開済みの公演・楽曲・会場レコードは、コミュニティ同期だけでは自動削除されません。  
誤登録の削除が必要な場合は Issue を作成し、削除理由と出典を提示してください。

### 推奨する出典

優先するもの：

- 公式サイト・公式告知
- 公式 SNS
- Blu-ray / DVD の公式曲目
- 公式配信・映像
- 信頼できる現地記録

URL がない資料の場合は、PR / Issue に資料の種類と確認箇所を説明してください。

---

## English

Thank you for helping maintain MikuOnly's public live-event and setlist data.  
MikuOnly Data prioritizes information that is **verifiable, traceable, and not based on unsupported assumptions**.

### Basic rules

1. Keep each Pull Request focused on one performance, one related data set, or one clearly defined issue whenever possible.
2. Provide a source when changing factual data such as setlists, song order, performers, dates, or venues.
3. Do not fill unknown values simply because another performance in the same tour used the same data. Leave unverifiable information unknown.
4. Existing `event id`, `song id`, `series id`, and `setlist item id` values are stable IDs. Do not change them unnecessarily, even when a correction changes ordering.
5. For data corrections, commit only source files in `data/`. CI generates the catalog. Do not commit `dist/`.

### Pull Request workflow

1. Fork this repository
2. Create a working branch
3. Edit the relevant files under `data/`
4. Optionally run locally `npm run check`
5. Describe the change and its Source in the PR template
6. Wait for review after CI passes

A maintainer will review the change and may request additional changes.  
After merge, the data still goes through MikuOnly's separate draft / validation / publish workflow before reaching production.

### Localized display fields (Schema v2)

Files under `data/songs/`, `data/series/`, `data/events/`, and `data/venues/` may provide display strings in `i18n.ja`, `i18n.zh`, and `i18n.en`. The original `title` / `name` / `city` / `countryRegion` remains canonical data and should not be overwritten merely to translate it. Songs localize `title`, Series and Events localize `name`, and Venues localize `name`, `city`, and `countryRegion`. Translations may be incomplete; missing values fall back to canonical data. Normal setlist titles resolve through the referenced `songId`; only performance-specific versions should retain distinct `performedTitle` values.

Song-title localization follows three additional rules. An English canonical title may be retained unchanged for both Chinese and English instead of being translated merely to make the strings differ. `i18n.zh.title` must not contain hiragana or katakana; use the corresponding English name where no stable Chinese rendering exists. The complete canonical Japanese title may be retained only when no usable Chinese or English name can be verified; do not construct mixed Chinese/Japanese titles. `i18n.en.title` must not contain Han characters, hiragana, or katakana and should use Latin letters; numbers, punctuation, and non-translatable symbols may remain.

### Related performances

Under Other Official Live Events / Appearances (`SER-004`), use the subseries ID and canonical name for each event’s `seriesId` and `seriesName`. Use [初音ミクシンフォニー](data/series/SER-014.json) (`SER-014`) for Hatsune Miku Symphony and [Project Circles Live](data/series/SER-015.json) (`SER-015`) for Project Circles. Each series file points to its parent via `parentId` and sets `group` to `related`. Setlists and attendance history remain available. These shows are excluded from regular live statistics.

- Include official Symphony shows even when they have no vocals or character visuals. Record each show separately. PRs by year are welcome. Leave unannounced setlists empty (`tracks: []`).
- Reuse existing `songId` values. Set each track’s `performanceType` based on the actual performance. For confirmed instrumental performances, use `instrumental` and set `vocalsText` to `null` or omit it. See the [piano solo of 新人類](data/setlists/EVT-0236-0504.json).
- Use `unknown` for unconfirmed vocals and `null` for an unknown `sequence`. Verify character visuals separately and describe them in `notes` when relevant. Cite sources for each show in the PR.

### Deletions

Published event, song, or venue records are not automatically deleted through community synchronization.  
If an incorrect record should be removed, open an Issue and explain the reason with supporting sources.

### Preferred sources

Prefer sources such as:

- official websites or announcements
- official social-media accounts
- official Blu-ray / DVD track lists
- official streams or video releases
- reliable on-site records

If the source does not have a public URL, describe the type of material and where the relevant information can be verified in the PR / Issue.
