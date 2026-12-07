/*
  ALL CONTENT FOR films.yusufisworking.com LIVES HERE.
  Edit text, videos and links in this file only.

  video: a YouTube or Vimeo link, or a path to an .mp4 in assets/video/. Leave "" until you have it.
  runtime: "m:ss". Leave "" until you have it.

  Every English line has a Japanese line shown under it (the *_ja fields and the ui list below).
  The Japanese is a first draft: have a native speaker check it before launch.
*/
window.SITE = {
  name: "YUSUF",
  name_ja: "ユスフ",
  roles: "WRITER · DIRECTOR · EDITOR",
  roles_ja: "脚本 · 監督 · 編集",
  email: "sayusuf777@gmail.com",
  instagram: "https://www.instagram.com/yusufosakaa/",
  logo: "assets/logo.png",                          // path to your logo (PNG/SVG) for the taskbar; empty = placeholder monogram
  editingSite: "https://edit.yusufisworking.com",

  topPhoto:    { src: "assets/photos/top.jpg",    alt: "Two young men standing apart at a hazy riverbank" },
  bottomPhoto: { src: "assets/photos/bottom.jpg", alt: "Two men on a terrace, one in a pink jacket, one in a grey suit" },

  // Showreel: plays muted on a loop. Compressed from "banner webiste.mp4" (1080p, 24 fps, no audio, ~18.5 MB).
  showreel: { video: "assets/video/showreel.mp4", poster: "assets/photos/showreel-poster.jpg" },

  // The player opens on this film (index in films[]).
  playerStartsOn: 3,

  films: [
    { title: "TWO TALES OF CATS", title_ja: "猫にまつわる二つの話", date: "OCT 2026", poster: "assets/posters/two-tales-of-cats.jpg", video: "https://youtu.be/8lY8_-wyueA", runtime: "7:20",
      credit: "Written / Directed / Edited / Color / Sound — Syed Abdullah Yusuf",
      credit_ja: "脚本 / 監督 / 編集 / カラー / 音響 — サイード・アブドゥッラー・ユスフ",
      synopsis: "Made in 7 days, Two Tales of Cats is a short film combining two micro shorts about cats, and life.",
      synopsis_ja: "7日間で制作された『猫にまつわる二つの話』は、猫と人生をめぐる2本のマイクロショートを組み合わせた短編映画。" },
    { title: "REFLECTION ON THE SPIT", title_ja: "リフレクション・オン・ザ・スピット", date: "SEP 2026", poster: "assets/posters/reflection-on-the-spit.jpg", video: "https://youtu.be/8yiMhj2SlLc", runtime: "5:01",
      credit: "Written / Directed / Edited / Color / Sound — Syed Abdullah Yusuf",
      credit_ja: "脚本 / 監督 / 編集 / カラー / 音響 — サイード・アブドゥッラー・ユスフ",
      synopsis: "After an incident in town leaves landlords unwilling to rent to minors, Jess asks his friend's brother to let him stay. What begins as a simple conversation turns into a confrontation over Jess's faith.",
      synopsis_ja: "町で起きたある事件をきっかけに、家主たちは未成年者に部屋を貸さなくなった。ジェスは友人の兄に泊めてほしいと頼む。ただの会話として始まったやり取りは、やがてジェスの信仰をめぐる衝突へと変わっていく。" },
    { title: "SNOWFLAKE SHARDS", title_ja: "スノーフレーク・シャーズ", date: "AUG 2026", poster: "assets/posters/snowflake-shards.jpg", video: "https://youtu.be/K0NE36YtThQ", runtime: "12:21",
      credit: "Written / Directed / Edited / Color / Sound / Score — Syed Abdullah Yusuf",
      credit_ja: "脚本 / 監督 / 編集 / カラー / 音響 / 音楽 — サイード・アブドゥッラー・ユスフ",
      synopsis: "Ryu, a filmmaker facing charges after an incident on his film set, meets the anonymous author of Snowflake Shards. Believing the novel mirrors his own life and its aftermath, Ryu seeks out Kurosawa, hoping the author can show him a way out.",
      synopsis_ja: "撮影現場での事件で起訴された映画監督のリュウは、小説『スノーフレーク・シャーズ』の匿名の作者と出会う。その小説が自分の人生とその後を映し出していると信じたリュウは、出口を示してくれることを願い、作者クロサワを探し求める。" },
    { title: "DENYING THE WIND", title_ja: "風を拒んで", date: "MAY 2026", poster: "assets/posters/denying-the-wind.jpg", video: "https://youtu.be/GYinRRGrwGY", runtime: "13:33",
      credit: "Written / Directed / Edited / Color / Sound / Score — Syed Abdullah Yusuf",
      credit_ja: "脚本 / 監督 / 編集 / カラー / 音響 / 音楽 — サイード・アブドゥッラー・ユスフ",
      synopsis: "After turning down the only stable job he could get, a struggling young man finds himself trapped in a deteriorating live-in relationship. As financial pressure, resentment, and unspoken truths begin to surface, both partners are forced to confront the question they've been avoiding all along: how did they come so far?",
      synopsis_ja: "唯一手にできた安定した仕事を断ったあと、もがく若い男は悪化していく同棲生活から抜け出せなくなる。経済的な重圧、恨み、口にされなかった真実が表に出はじめ、二人はずっと避けてきた問いに向き合わざるをえなくなる——どうしてここまで来てしまったのか。" },
    // title_break: where a long one-word title may wrap (TOWARDS / ENLIGHTENMENT)
    { title: "TOWARDSENLIGHTENMENT", title_break: "TOWARDS", title_ja: "悟りへ", date: "NOV 2025", poster: "assets/posters/towardsenlightenment.jpg", video: "https://youtu.be/OgzFvUD4ALI", runtime: "12:05",
      credit: "Written / Directed / Edited / Color / Sound / Score — Syed Abdullah Yusuf",
      credit_ja: "脚本 / 監督 / 編集 / カラー / 音響 / 音楽 — サイード・アブドゥッラー・ユスフ",
      synopsis: "After a continuous span of failures, a college aspirant named Ryan runs away and isolates himself in an abandoned apartment, believing solitude will lead him to redemption. As he disconnects from his family and sanity, his pursuit of \"enlightenment\" turns into a descent into self-inflicted punishment, and the people around him are affected.",
      synopsis_ja: "失敗続きの大学受験生ライアンは家を飛び出し、孤独こそが救いにつながると信じて廃墟のアパートに閉じこもる。家族からも正気からも切り離されていくにつれ、彼の「悟り」の追求は自らを罰する転落へと変わり、周りの人々にも影響が及んでいく。" },
    { title: "TYPICAL", title_ja: "ありがち", date: "AUG 2024", poster: "assets/posters/typical.jpg", video: "https://youtu.be/bhu2a_uLPkA", runtime: "7:19",
      credit: "Written / Directed / Edited / Color / Sound / Score — Syed Abdullah Yusuf",
      credit_ja: "脚本 / 監督 / 編集 / カラー / 音響 / 音楽 — サイード・アブドゥッラー・ユスフ",
      synopsis: "Peter, struggling with the aftermath of a bruise, faces emotional trouble when his friend accuses him of indifference, dismissing the situation as 'typical'.",
      synopsis_ja: "あざを負ったその後に苦しむピーターは、状況を「ありがち」と片づけたことで友人から無関心だと責められ、心を乱していく。" }
  ],

  experimental: [
    { title: "EXPERIMENT 01", title_ja: "実験 01", poster: "assets/posters/experiment-01.jpg", video: "https://www.youtube.com/watch?v=fvYeNhkQei0", runtime: "1:35", synopsis: "Experimental.", synopsis_ja: "実験映像。" },
    { title: "EXPERIMENT 02", title_ja: "実験 02", poster: "assets/posters/experiment-02.jpg", video: "https://www.youtube.com/watch?v=ufvKAb5kocU", runtime: "1:16", synopsis: "Experimental.", synopsis_ja: "実験映像。" },
    { title: "EXPERIMENT 03", title_ja: "実験 03", poster: "assets/posters/experiment-03.jpg", video: "https://www.youtube.com/watch?v=-DofZ2w3ov4", runtime: "1:22", synopsis: "Experimental.", synopsis_ja: "実験映像。" }
  ],

  gallery: [
    { src: "assets/photos/gallery-01.jpg", alt: "A man in glasses looks back over his shoulder in a dim room", alt_ja: "薄暗い部屋で、眼鏡の男が肩越しに振り返る" },
    { src: "assets/photos/gallery-02.jpg", alt: "A young man in a dark room, someone asleep on the bed behind him", alt_ja: "暗い部屋の若い男。背後のベッドで誰かが眠っている" },
    { src: "assets/photos/gallery-03.jpg", alt: "Close-up of a young man in glasses by a frosted window", alt_ja: "すりガラスの窓辺に立つ眼鏡の若い男のクローズアップ" },
    { src: "assets/photos/gallery-04.jpg", alt: "Behind the scenes: crew with a light and boom in a hotel room", alt_ja: "メイキング：ホテルの一室で照明とブームマイクを構えるスタッフ" },
    { src: "assets/photos/gallery-05.jpg", alt: "A man on a stairwell at night, city lights behind", alt_ja: "夜の階段に立つ男、背後に街の灯り" },
    { src: "assets/photos/gallery-06.jpg",  alt: "Two men face each other by a bright window; one tends to the other's hand", alt_ja: "明るい窓辺で向き合う二人。一人がもう一人の手当てをしている" },
    { src: "assets/photos/gallery-07.webp", alt: "A woman in a pink cardigan walks away down a hotel corridor", alt_ja: "ホテルの廊下を歩き去る、ピンクのカーディガンの女性" },
    { src: "assets/photos/gallery-08.webp", alt: "Two young men in blazers face each other outside a building at dusk", alt_ja: "夕暮れの建物の前で向き合う、ブレザー姿の二人の若者" },
    { src: "assets/photos/gallery-09.webp", alt: "Two young men talk at a small table in a café", alt_ja: "カフェの小さなテーブルで話す二人の若者" }
  ],

  // Full posters (portrait). film = index in films[] above. Shown in the POSTERS module; each opens a game-style window.
  posters: [
    { film: 3, src: "assets/posters/poster-denying-the-wind.webp",     alt: "Denying the Wind poster: a man in a suit, head bowed, pink script title" },
    { film: 2, src: "assets/posters/poster-snowflake-shards.webp",     alt: "Snowflake Shards poster: two men by a window, one holding the other's hand" },
    { film: 4, src: "assets/posters/poster-towardsenlightenment.webp", alt: "Towards Enlightenment poster: two young men with backpacks in a field" },
    { film: 5, src: "assets/posters/poster-typical.webp",              alt: "Typical poster: a young man on the phone, purple title" }
  ],

  // Laurels only on the page, no festival text. Three were redrawn to match (see CLAUDE.md).
  laurels: [
    { src: "assets/laurels/laurel-indiancine-2024.png", alt: "Best Film, 12th Indian Cine Film Festival 2024 (TYPICAL)" },
    { src: "assets/laurels/laurel-crownwood.png",       alt: "Winner, Crown Wood International Film Festival (TYPICAL)" },
    { src: "assets/laurels/laurel-couch.png",           alt: "Category Award Nominee, Couch Film Festival (TYPICAL)" },
    { src: "assets/laurels/laurel-ndff-2025.png",       alt: "Best Student Film, New Delhi Film Festival 2025" },
    { src: "assets/laurels/laurel-aahsff-2025-nom.png", alt: "Nominated, Maverick Award, All American High School Film Festival 2025 (TYPICAL)" },
    { src: "assets/laurels/laurel-aahsff-2026-sel.png", alt: "Official Selection, All American High School Film Festival 2026" }
  ],

  // Interface words: [English, Japanese]. The Japanese line is shown under the English.
  ui: {
    showreel:     ["SHOWREEL", "ショーリール"],
    player:       ["PLAYER", "プレーヤー"],
    playlist:     ["PLAYLIST", "プレイリスト"],
    playing:      ["▶ PLAYING", "再生中"],
    paused:       ["❚❚ PAUSED", "一時停止"],
    stopped:      ["■ STOPPED", "停止"],
    reel:         ["REEL · FPS", "リール · コマ/秒"],
    prev:         ["PREV", "前へ"],
    play:         ["PLAY", "再生"],
    pause:        ["PAUSE", "一時停止"],
    stop:         ["STOP", "停止"],
    next:         ["NEXT", "次へ"],
    films:        ["FILMS", "映画"],
    filmsHint:    ["click a film to load it into the player", "作品をクリックするとプレーヤーに読み込みます"],
    experimental: ["EXPERIMENTAL", "実験映像"],
    expHint:      ["experimental", "実験映像"],
    gallery:      ["GALLERY", "ギャラリー"],
    galleryHint:  ["stills & behind the scenes", "スチール写真とメイキング"],
    laurels:      ["LAURELS", "受賞・入選"],
    objects:      ["object(s)", "個のオブジェクト"],
    contact:      ["CONTACT", "お問い合わせ"],
    instagram:    ["", "インスタグラム"],
    editing:      ["editing work →", "編集の仕事 →"],

    // control surface
    track:        ["TRACK", "選曲"],
    volume:       ["VOLUME", "音量"],
    noise:        ["NOISE", "ノイズ"],
    phosphor:     ["PHOSPHOR", "残光"],
    sound:        ["SOUND", "音"],
    scan:         ["SCAN", "走査線"],
    signal:       ["SIGNAL", "信号"],
    wave:         ["WAVE", "波形"],
    tipWatch:     ["CLICK TO WATCH", "クリックして再生"],
    tipView:      ["CLICK TO VIEW", "クリックして表示"],
    posters:      ["POSTERS", "ポスター"],
    postersHint:  ["click a poster to open it", "ポスターをクリックして開く"],
    pkKeys:       ["↑/↓ CHOOSE · ENTER SELECT · ←/→ POSTER · ESC CLOSE", "↑/↓ 選ぶ · Enter 決定 · ←/→ ポスター · ESC 閉じる"],
    pkNo:         ["No.", "番号"],
    pkDate:       ["DATE", "公開"],
    pkTime:       ["RUNTIME", "上映時間"],
    pkBy:         ["DIRECTOR", "監督"],
    pkClose:      ["CLOSE", "閉じる"],
    lbKeys:       ["ESC CLOSE · ←/→ IMAGE · CLICK OUTSIDE TO CLOSE", "ESC 閉じる · ←/→ 画像 · 外側をクリックで閉じる"],
    keysHelp:     ["SPACE ▶/❚❚ · ←/→ REEL · 1–9 SELECT · S STOP", "スペース 再生/一時停止 · ←/→ リール · 1–9 選択 · S 停止"],

    // command line (top module)
    termHint:     ["TYPE HELP AND PRESS ENTER", "HELP と入力して Enter キーを押す"],
    badCmd:       ["BAD COMMAND", "不明なコマンド"],
    loaded:       ["LOADED", "読み込み完了"],
    files:        ["FILE(S)", "ファイル"],
    help: [
      ["DIR",                "list every film",                 "作品の一覧を表示"],
      ["PLAY 4",             "load reel 4 and play it",         "リール4を読み込んで再生"],
      ["STOP NEXT PREV",     "control the player",              "プレーヤーを操作"],
      ["GO FILMS",           "jump: FILMS EXP GALLERY LAURELS CONTACT", "セクションへ移動"],
      ["CLS",                "clear the screen",                "画面を消去"]
    ]
  },

  // Background ghosts (not used in the machine design; kept for later).
  motifs: [
    { key: "book",   label: "SNOWFLAKE SHARDS", sprite: "assets/motifs/book.jpg" },
    { key: "peanut", label: "PEANUTS",          sprite: "assets/motifs/peanut.jpg" },
    { key: "egg",    label: "EGGS",             sprite: "assets/motifs/egg.jpg" },
    { key: "cross",  label: "CROSS",            sprite: "assets/motifs/cross.jpg" },
    { key: "cat",    label: "CATS",             sprite: "assets/motifs/cat.jpg" }
  ]
};
