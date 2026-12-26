var DC={earth:"#7ee2a8",middle:"#7cc4ff",eden:"#ff9ec4",union:"#f5c97b",reality:"#c4b5fd"};
var TAG={earth:"地球 · 1/3",middle:"中間地帶 · OEC",eden:"伊甸園 · yyxy",union:"十二人",reality:"現實軌道"};

var CHAPTERS=[
 {w:"earth",no:"CHAPTER I",t:"黑白世界有了顏色 — 地球",p:"故事從 HeeJin 開始。她是 LOONAVERSE 的創造者，紅、藍、黃三原色由她而生。世界原本只有黑白，她想要顏色，卻發現一個人做不到，於是其他少女也一個接一個出現。"},
 {w:"middle",no:"CHAPTER II",t:"異色瞳的信使 — 中間地帶",p:"Kim Lip、JinSoul 與 Choerry 住在地球與宇宙之間，異色瞳讓她們能穿越維度。故事裡她們的任務，是把散落在各個世界的少女找回來。"},
 {w:"eden",no:"CHAPTER III",t:"伊甸園的少女們",p:"環的另一面是樂園。住在裡面的少女開始渴望樂園之外的東西——愛、自我、自由，於是一個接一個離開，走向地球，也走向彼此。"},
 {w:"union",no:"CHAPTER IV",t:"十二人在同一片天空下",p:"2018 年 8 月，1/3 遇見 OEC，再與 yyxy 匯合，十二個人在〈Hi High〉裡一起起跳。隔年的〈Butterfly〉把鏡頭交給世界各地的女孩。"},
 {w:"reality",no:"EPILOGUE",t:"現實軌道",p:"2022 年下半年起，Chuu 接連缺席團體行程，合約糾紛隨後讓成員陸續離開原公司。這一章記比較重大的解約事件，以及之後每一次發歌——團體、小分隊與 Solo 的單曲與專輯都在這裡，每首主打附官方 MV 連結，沒有官方 MV 的會標明；相聚時刻寫在後面的「成員現況」。ViVi、Go Won 與 HyeJu 至今未發行 Solo 單曲。"}
];

var EVENTS=[
 {ch:0,d:"2016.10.05",w:"earth",t:'HeeJin 登場 <span class="song">ViViD</span>',p:"MV 在巴黎拍攝，畫面從黑白開始，隨著她的歌聲染上顏色，是整個 LOONAVERSE 的創世畫面。她的代表色是鮮粉紅，代表動物是兔子。",mv:[["ViViD", "https://www.youtube.com/watch?v=-FCYE87P5L0"]]},
 {d:"2016.11.17",w:"earth",t:'HyunJin 登場 <span class="song">Around You</span>',p:"三原色之黃，MV 在東京拍攝，她在街景裡暗戀著某個人。她原本住在中間地帶，為了 HeeJin 來到地球，打破了那邊的平衡。",mv:[["Around You", "https://www.youtube.com/watch?v=mybsDDymrsc"]]},
 {d:"2016.12.15",w:"earth",t:'HaSeul 登場 <span class="song">Let Me In</span>',p:"代表色綠色、動物白鳥，後來成為隊長。她在冰島的雪原與飛機殘骸間歌唱，窺見了世界的真相，因而迷失，後來又出現在 Chuu 的雪地裡。",mv:[["Let Me In", "https://www.youtube.com/watch?v=6a4BWpBJppI"]]},
 {d:"2017.01.16",w:"earth",t:'YeoJin 登場 <span class="song">Kiss Later</span>',p:"橙色、青蛙，團裡最小的妹妹。因為年紀太小沒有加入 1/3，成為那道「/」；故事裡她在森林中迷路，是第一個失蹤的人。",mv:[["Kiss Later", "https://www.youtube.com/watch?v=thpTOAS1Vgg"]]},
 {d:"2017.03.13",w:"earth",t:'LOONA 1/3 出道 <span class="song">Love &amp; Live</span>',p:"LOONA 的第一個小分隊。主打〈지금, 좋아해〉唱的是日常與初戀，MV 在巴黎、東京、冰島與香港取景。",mv:[["Love & Live", "https://www.youtube.com/watch?v=4K4b9Z9lSwc"]]},
 {d:"2017.04.17",w:"earth",t:'ViVi 登場 <span class="song">Everyday I Love You</span>',p:"淡玫瑰色、小鹿，來自香港。她被邪惡污染，變成了仿生人；Love &amp; Evil 裡的「Evil」，有一部分寫在她身上。",mv:[["Everyday I Love You", "https://www.youtube.com/watch?v=ZNcBZM5SvbY"]]},
 {d:"2017.04.27",w:"earth",t:'LOONA 1/3 改版專輯 <span class="song">Love &amp; Evil · Sonatine</span>',p:"ViVi 加入後，1/3 發行改版專輯《Love &amp; Evil》，主打〈Sonatine〉。地球的故事開始出現陰影。",mv:[["Sonatine", "https://www.youtube.com/watch?v=a6JmCdDs_GM"]]},
 {ch:1,d:"2017.05.23",w:"middle",t:'Kim Lip 登場 <span class="song">Eclipse</span>',p:"三原色之紅，代表動物是貓頭鷹。〈Eclipse〉以日蝕為題，她的左眼在 MV 裡亮起異色瞳，中間地帶的故事從這裡開始。",mv:[["Eclipse", "https://www.youtube.com/watch?v=_qJEoSa3Ie0"]]},
 {d:"2017.06.26",w:"middle",t:'JinSoul 登場 <span class="song">Singing in the Rain</span>',p:"三原色之藍，代表動物是藍色鬥魚。她在雨與水族箱之間歌唱；她曾被囚禁、沾染邪惡，異色瞳讓她能瞬移，歸來是為了恢復平衡。",mv:[["Singing in the Rain", "https://www.youtube.com/watch?v=RWeyOyY_puQ"]]},
 {d:"2017.07.28",w:"middle",t:'Choerry 登場 <span class="song">Love Cherry Motion</span>',p:"紫色、果蝠。MV 裡她咬下櫻桃，穿過鏡子抵達另一個世界；她的異色瞳在右眼；她是 HyunJin 的鏡像，借著鏡子在世界之間往返。",mv:[["Love Cherry Motion", "https://www.youtube.com/watch?v=VBbeuXW8Nko"]]},
 {d:"2017.09.21",w:"middle",t:'ODD EYE CIRCLE 出道 <span class="song">Mix &amp; Match</span>',p:"ODD EYE CIRCLE 出道，主打〈Girl Front〉在洛杉磯拍攝，陽光與奔跑的畫面，是中間地帶最明亮的一支 MV。",mv:[["Girl Front", "https://www.youtube.com/watch?v=tyInv6RWL0Q"]]},
 {d:"2017.10.31",w:"middle",t:'ODD EYE CIRCLE 改版專輯 <span class="song">Max &amp; Match · Sweet Crazy Love</span>',p:"改版專輯《Max &amp; Match》的主打〈Sweet Crazy Love〉，整支 MV 以黑白呈現，與〈Girl Front〉的彩色形成對照。",mv:[["Sweet Crazy Love", "https://www.youtube.com/watch?v=cG7FkoNKBzI"]]},
 {ch:2,d:"2017.11.28",w:"eden",t:'Yves 登場 <span class="song">new</span>',p:"酒紅色、天鵝，yyxy 的第一位成員。官方文案寫明她離開伊甸園、墜落地球的經過；伊甸園的故事從她開始。",mv:[["new", "https://www.youtube.com/watch?v=LIDe-yTxda0"]]},
 {d:"2017.12.28",w:"eden",t:'Chuu 登場 <span class="song">Heart Attack</span>',p:"蜜桃色、企鵝。MV 裡她整支都在追逐 Yves，像賣火柴的小女孩在雪地裡看見幻象；最後向她伸手的，是來自地球的 HaSeul。",mv:[["Heart Attack", "https://www.youtube.com/watch?v=BVVfMFS3mgc"]]},
 {d:"2018.01.30",w:"eden",t:'Go Won 登場 <span class="song">One &amp; Only</span>',p:"伊甸綠、蝴蝶。她獨自住在樂園深處，看著同伴一個個離開，還在猶豫要不要跟上。",mv:[["One&Only", "https://www.youtube.com/watch?v=m5qwcYL8a0o"]]},
 {d:"2018.03.30",w:"eden",t:'Olivia Hye 登場 <span class="song">Egoist</span>',p:"銀色、狼，最後公開的成員。她是 HeeJin 的影子，也要成為自己——第一個反叛創造者的人；〈Egoist〉唱的是自我覺醒。她登場之後，十二個人到齊了。",mv:[["Egoist", "https://www.youtube.com/watch?v=UkY8HvgvBJ8"]]},
 {d:"2018.05.30",w:"eden",t:'LOONA yyxy 出道 <span class="song">beauty&amp;thebeat</span>',p:"yyxy 出道，主打〈love4eva〉由 Grimes 參與製作，MV 在布達佩斯拍攝。樂園的少女們決定一起離開。",mv:[["love4eva", "https://www.youtube.com/watch?v=tIWpr3tHzII"]]},
 {d:"2018.08.07",w:"union",t:'完整體先行單曲 <span class="song">favOriTe</span>',p:"十二個人第一次同框的先行單曲，制服造型配上整齊的刀群舞，為完整體出道預熱。",mv:[["favOriTe", "https://www.youtube.com/watch?v=AFJPFfnzZ7w"]]},
 {ch:3,d:"2018.08",w:"union",t:'十二人正式出道 <span class="song">[+ +] · Hi High</span>',p:"完整體專輯 [+ +] 發行，主打〈Hi High〉，十二個人在校服造型裡一起起跳。從 HeeJin 第一次登場算起，企劃走了將近兩年。",mv:[["Hi High", "https://www.youtube.com/watch?v=846cjX0ZTrk"]]},
 {d:"2019.02.19",w:"union",t:'改版專輯 <span class="song">[X X] · Butterfly</span>',p:"改版專輯 [X X] 的主打。MV 裡世界各地的女孩在各自的城市跟著起舞，蝴蝶效應是這支 MV 的主題。",mv:[["Butterfly", "https://www.youtube.com/watch?v=XEOCbFJjRw0"]]},
 {d:"2020.02.05",w:"union",t:'第二張迷你專輯 <span class="song">[#] · So What</span>',p:"這張專輯的風格明顯轉強。2020 年 3 月 12 日，〈So What〉拿下她們出道後第一個音樂節目一位。",mv:[["So What", "https://www.youtube.com/watch?v=GEo5bmUKFvI"]]},
 {d:"2020.10.19",w:"union",t:'第三張迷你專輯 <span class="song">[12:00] · Why Not?</span>',p:"專輯名 [12:00] 指午夜十二點。英文版〈Star〉後來在美國電台播出。",mv:[["Why Not?", "https://www.youtube.com/watch?v=b6li05zh3Kg"]]},
 {d:"2021.06.28",w:"union",t:'第四張迷你專輯 <span class="song">[&amp;] · PTT (Paint The Town)</span>',p:"主打歌名 PTT 是 Paint The Town 的縮寫。HaSeul 休養後在這張專輯回歸，十二個人再次齊全。",mv:[["PTT (Paint The Town)", "https://www.youtube.com/watch?v=_EEo-iE5u_A"]]},
 {d:"2021.09.15",w:"union",t:'日本出道單曲 <span class="song">HULA HOOP / StarSeed ~Kakusei~</span>',p:"LOONA 在日本出道，雙 A 面主打〈HULA HOOP〉與〈StarSeed ~Kakusei~〉；後者的 MV 只收錄在 DVD 裡，沒有官方 YouTube 版本。",mv:[["HULA HOOP", "https://www.youtube.com/watch?v=tnpUv1Vj5MA"], ["StarSeed ~Kakusei~", "", "無官方 YouTube MV（DVD 收錄）"]]},
 {d:"2022.06.20",w:"union",t:'夏日特別專輯 <span class="song">Flip That</span>',p:"夏日特別專輯，曲風輕盈夢幻。這是十二人完整體的最後一張韓語專輯。",mv:[["Flip That", "https://www.youtube.com/watch?v=SPYX2y4NzTU"]]},
 {ch:4,d:"2022.09.28",w:"reality",t:'日本單曲 <span class="song">LUMINOUS</span>',p:"第二張日語單曲，主打〈LUMINOUS〉。這不是十二人的回歸：7 月原公司以個人行程為由，宣布 Chuu 不參加這張單曲的宣傳與 10 月的東京演唱會，此前她也缺席了世界巡演。十一人照常發行，粉絲對她接連被排除在團體活動之外表達強烈抗議。這是原公司名下最後一張團體發行。",mv:[["LUMINOUS", "https://www.youtube.com/watch?v=lLug6h74acE"]]},
 {d:"2022.11.25",w:"reality",t:'Chuu 被公司除名，九位成員提起合約訴訟',p:"原公司以工作人員受辱為由將 Chuu 除名，Chuu 否認指控；三天後，九位成員以信任破裂為由，向法院申請暫停專屬合約。完整體活動就此停下。"},
 {d:"2022.12.22",w:"reality",t:'粉絲抵制回歸，《[0]》無限期延期',p:"12 月初，粉絲聯盟發出公開信，要求原公司交代 Chuu 被除名與成員待遇，隨後宣布抵制；原公司仍在 12 月 11 日預告 1 月 3 日以《[0]》十一人回歸。抵制持續之下，12 月 22 日原公司宣布回歸無限期延期。粉絲的訴求包括撤回對 Chuu 的指控、公開道歉，並讓成員自由選擇去留。這張專輯全名《LOOΠΔ The Origin Album [0]》，原定 2023 年 1 月 3 日發行，共五首歌：intro〈0〉、主打〈FREESM〉、〈Comet〉、〈B.U.R.N (Be U Right Now)〉與〈Flash〉。延期近兩年後，片段開始在網上流出：2024 年 12 月 15 日，除 intro 外每首約 30 秒的片段被整理成合集分享；2025 年 1 月 13 日，〈0〉的片段也流出；同年 3 月 14 日，〈FREESM〉更多片段出現在 YouTube。2025 年 12 月，YeoJin 與 Yves 先後分享了〈FREESM〉MV 的幕後視頻。片段一點點拼回來，這張專輯至今仍有很多人在等它真正發行。",mv:[["[0] 流出片段匯總", "https://b23.tv/SkgjFWP", "Bilibili 合集"]]},
 {d:"2023.01.13",w:"reality",t:'四位成員先取得合約暫停',p:"HeeJin、Kim Lip、JinSoul 與 Choerry 先取得法院裁定，專屬合約效力暫停；同年 3 月，四人簽約 MODHAUS。"},
 {d:"2023.06.16",w:"reality",t:'十二人全數離開原公司',p:"HyunJin 與 ViVi 在 5 月取得合約暫停；6 月 16 日，最後的 HaSeul、YeoJin、Yves、Go Won 與 HyeJu 也勝訴。法院指出，原公司未經成員書面同意，便將合約權利轉讓給日本公司。至此十二人全數離開。"},
 {d:"2023.07.12",w:"reality",t:'ODD EYE CIRCLE <span class="song">Version Up · Air Force One</span>',p:"Kim Lip、JinSoul 與 Choerry 在 MODHAUS 以 ODD EYE CIRCLE 之名回歸，發行迷你專輯《Version Up》，主打〈Air Force One〉。",mv:[["Air Force One", "https://www.youtube.com/watch?v=UDxID0_A9x4"]]},
 {d:"2023.09.15",w:"reality",t:'Loossemble 出道 <span class="song">Sensitive</span>',p:"HyunJin、ViVi、YeoJin、Go Won 與 HyeJu 在 CTDENM 以 Loossemble 之名出道，首張 EP 主打〈Sensitive〉。",mv:[["Sensitive", "https://www.youtube.com/watch?v=MMK3L4W70g4"]]},
 {d:"2023.10.18",w:"reality",t:'Chuu Solo 出道 <span class="song">Howl</span>',p:"Chuu 在 2023 年 4 月簽約 ATRP，成為公司首位藝人；秋天發行首張迷你專輯《Howl》Solo 出道，主打同名曲的 MV 在葡萄牙波爾圖拍攝。",mv:[["Howl", "https://www.youtube.com/watch?v=ZBl48MK17cI"]]},
 {d:"2023.10.26",w:"reality",t:'HaSeul Solo 單曲 <span class="song">Plastic Candy</span>',p:"HaSeul 發行 Solo 單曲〈Plastic Candy〉，是她解約後第一首個人作品。",mv:[["Plastic Candy", "", "無官方 MV"]]},
 {d:"2023.10.31",w:"reality",t:'HeeJin Solo 出道 <span class="song">Algorithm</span>',p:"HeeJin 發行首張迷你專輯《K》Solo 出道，主打〈Algorithm〉。",mv:[["Algorithm", "https://www.youtube.com/watch?v=l6p8FDJqUj4"]]},
 {d:"2024.04.15",w:"reality",t:'Loossemble <span class="song">One of a Kind · Girls’ Night</span>',p:"Loossemble 發行第二張 EP《One of a Kind》，主打〈Girls' Night〉。",mv:[["Girls' Night", "https://www.youtube.com/watch?v=_JgwyxF2vfE"]]},
 {d:"2024.05.29",w:"reality",t:'Yves Solo 出道 <span class="song">LOOP</span>',p:"Yves 的 Solo 出道專輯就叫《LOOP》，主打同名曲。粉絲常說，這個名字像是她對莫比烏斯環的回應。",mv:[["LOOP", "https://www.youtube.com/watch?v=ljYSblGWWRc"]]},
 {d:"2024.05.31",w:"reality",t:'ARTMS 出道 <span class="song">DALL · Virtual Angel</span>',p:"HeeJin、HaSeul、Kim Lip、JinSoul 與 Choerry 在 MODHAUS 以 ARTMS 之名出道，正規專輯《DALL》主打〈Virtual Angel〉。",mv:[["Virtual Angel", "https://www.youtube.com/watch?v=EqUP26j4XWU"]]},
 {d:"2024.06.25",w:"reality",t:'Chuu <span class="song">Strawberry Rush</span>',p:"2 月先有特別單曲〈Chocolate〉，夏天再發行 EP《Strawberry Rush》，主打同名曲。",mv:[["Chocolate", "", "無官方 MV"], ["Strawberry Rush", "https://www.youtube.com/watch?v=JRbXa1w-Pa8"]]},
 {d:"2024.09.02",w:"reality",t:'Loossemble <span class="song">TTYL</span>',p:"Loossemble 發行第三張 EP《TTYL》，主打同名曲；這是五人在 CTDENM 的最後一次發行。",mv:[["TTYL", "https://www.youtube.com/watch?v=AdFtOCtmq-Q"]]},
 {d:"2024.11.14",w:"reality",t:'Yves <span class="song">I Did</span>',p:"8 月先有先行單曲〈Tik Tok〉，11 月 Yves 發行 EP《I Did》，主打〈Viola〉；收錄曲〈Dim〉在 2025 年初走紅。",mv:[["Tik Tok", "", "僅 visualizer"], ["Viola", "https://www.youtube.com/watch?v=LFlyELZqdGI"]]},
 {d:"2024.11",w:"reality",t:'Loossemble 與 CTDENM 合約結束',p:"HyunJin、ViVi、YeoJin、Go Won 與 HyeJu 與 CTDENM 的專屬合約結束，五人之後的路線寫在後面一節。"},
 {d:"2024.12",w:"reality",t:'HyunJin 與 HaSeul 的 Solo 單曲 <span class="song">Thank You · Fragile Eyes</span>',p:"12 月，HaSeul 發行〈Fragile Eyes〉，HyunJin 發行〈Thank You〉，兩人各交出一首 Solo 單曲。",mv:[["Fragile Eyes", "", "無官方 MV"], ["Thank You", "https://www.youtube.com/watch?v=EL-Zl-1qy6o"]]},
 {d:"2025.04.04",w:"reality",t:'ARTMS <span class="song">BURN</span>',p:"ARTMS 發行單曲專輯《BURN》，主打同名曲。",mv:[["BURN", "https://www.youtube.com/watch?v=UWyw9wTPgv4"]]},
 {d:"2025.04.21",w:"reality",t:'Chuu <span class="song">Only Cry in the Rain</span>',p:"Chuu 發行 EP《Only Cry in the Rain》，主打同名曲。",mv:[["Only cry in the rain", "https://www.youtube.com/watch?v=NhoZ_BYqp0I"]]},
 {d:"2025.06.08",w:"reality",t:'YeoJin <span class="song">Dancing in the Dark</span>',p:"YeoJin 發行獨立單曲〈Dancing in the Dark〉，是她解約後第一首個人作品。",mv:[["Dancing in the Dark", "https://www.youtube.com/watch?v=5jnCFHp7aAc", "官方影像"]]},
 {d:"2025.06.13",w:"reality",t:'ARTMS <span class="song">Club Icarus · Icarus</span>',p:"ARTMS 發行迷你專輯《Club Icarus》，主打〈Icarus〉同時推出 Club 版與電影版兩支 MV。",mv:[["Icarus (Club Ver.)", "https://www.youtube.com/watch?v=D-w2HwG18vg"], ["Icarus (Cinematic Ver.)", "https://www.youtube.com/watch?v=J-bEGflpV9k", "電影版 MV"]]},
 {d:"2025.08.07",w:"reality",t:'Yves <span class="song">Soft Error</span>',p:"Yves 發行 EP《Soft Error》，〈White Cat〉與〈Soap〉雙主打，後者與 PinkPantheress 合作；10 月再有改版《Soft Error: X》，主打〈Ex Machina〉。",mv:[["White Cat", "https://www.youtube.com/watch?v=XuBE8ns_Ato"], ["Soap", "https://www.youtube.com/watch?v=8_KZTNYGsCQ"], ["Ex Machina", "https://www.youtube.com/watch?v=GBJUM6vEZwI"]]},
 {d:"2025.08.14",w:"reality",t:'TDYA <span class="song">Keep The Light</span>',p:"HyunJin 參與企劃組合 TDYA，發行主打〈Keep The Light〉。",mv:[["Keep The Light", "https://www.youtube.com/watch?v=BaY0GST877o"]]},
 {d:"2025.09.18",w:"reality",t:'HaSeul Solo 單曲 <span class="song">Love Poison</span>',p:"HaSeul 發行 Solo 單曲〈Love Poison〉。",mv:[["Love Poison", "https://www.youtube.com/watch?v=5t_JPo891kI", "官方 mood video"]]},
 {d:"2025.10",w:"reality",t:'ODD EYE CIRCLE 三人 Solo 單曲',p:"Kim Lip、JinSoul、Choerry 在同一個月各發行一首 Solo 單曲：〈Can You Entertain?〉（10 月 16 日）、〈Ring of Chaos〉（10 月 23 日）與〈Pressure〉（10 月 30 日）。",mv:[["Can You Entertain?", "https://www.youtube.com/watch?v=MlI5f90ZBPM"], ["Ring of Chaos", "https://www.youtube.com/watch?v=vx_Odm5q_kQ"], ["Pressure", "https://www.youtube.com/watch?v=03pOwBH_ML8"]]},
 {d:"2025.11.13",w:"reality",t:'HeeJin Solo 單曲 <span class="song">sAvioR</span>',p:"HeeJin 發行獨立單曲〈sAvioR〉。",mv:[["sAvioR", "https://www.youtube.com/watch?v=Pg8iWFWPjN0"]]},
 {d:"2026.01.07",w:"reality",t:'Chuu <span class="song">XO, My Cyberlove</span>',p:"Chuu 的首張正規專輯《XO, My Cyberlove》發行，主打同名曲。",mv:[["XO, My Cyberlove", "https://www.youtube.com/watch?v=J3WxAEN2Ow4"]]},
 {d:"2026.01",w:"reality",t:'Go Won 與 YeoJin 簽約新公司',p:"Go Won 簽約 PLFIL，YeoJin 簽約 MUMW，兩人各自有了新的起點。"},
 {d:"2026.01 — 03",w:"reality",t:'LATENCY <span class="song">It Was Love · Late O’Clock</span>',p:"HyunJin 以樂團 LATENCY 鼓手身分出道：1 月先行單曲〈It Was Love〉，3 月首張 EP《Late O’Clock》主打〈LATENCY〉。",mv:[["It Was Love", "https://www.youtube.com/watch?v=nhDcqoetCy8", "官方 live clip"], ["LATENCY", "https://www.youtube.com/watch?v=qPWlHgx_Oc0"]]},
 {d:"2026.03 — 06",w:"reality",t:'YeoJin <span class="song">Lv1 · Lv2</span>',p:"YeoJin 以「YeoJin (L∞na)」之名發行單曲《Lv1》與《Lv2》；經紀公司說，這個名字是為了延續 LOONA 的世界與故事。",mv:[["Sugar Talk", "https://www.youtube.com/watch?v=SwqdmfItjbc"], ["Red Hot Chili Summer", "https://www.youtube.com/watch?v=Kdggz2tSGRU", "發行商頻道 MV"]]},
 {d:"2026.04.17",w:"reality",t:'Yves <span class="song">NAIL</span>',p:"Yves 發行 EP《NAIL》，主打同名曲，隨後展開歐洲與美洲巡演。",mv:[["NAIL", "https://www.youtube.com/watch?v=04l_GY_v5Wk"]]},
 {d:"2026.06 — 09",w:"reality",t:'HaSeul Solo 單曲 <span class="song">Again · Afterglow</span>',p:"HaSeul 在 6 月發行〈Again〉，9 月再發行〈Afterglow〉。",mv:[["Again", "", "官方 MV 連結未查證"], ["Afterglow", "https://www.youtube.com/watch?v=77k4AO3us_A", "官方 track video"]]},
 {d:"2026.07 — 08",w:"reality",t:'ARTMS <span class="song">Hyper-Ego · Born Stunner · Blue Blood</span>',p:"ARTMS 發行迷你專輯《Hyper-Ego》，〈Born Stunner〉與〈Blue Blood〉雙主打，後者以官方 visualizer 呈現。",mv:[["Born Stunner", "https://www.youtube.com/watch?v=TZ_yEXvJcYA"], ["Blue Blood", "https://www.youtube.com/watch?v=5fNS_nqwVWo", "官方 visualizer"]]},
 {d:"2026.07 — 10",w:"reality",t:'Chuu <span class="song">RULE · I Love You</span>',p:"Chuu 在 7 月發行與 Heize 合作的獨立單曲〈RULE〉，10 月再發行企劃單曲〈I Love You〉。",mv:[["RULE", "", "未查得官方 MV"], ["I Love You", "", "未查得官方 MV"]]},
 {d:"2026.09",w:"reality",t:'Chuu 成立自己的公司',p:"與 ATRP 的合約結束後，Chuu 創辦了自己的公司 Chu Entertainment。"},
 {d:"2026.11.20",w:"reality",t:'Yves <span class="song">Cute &amp; Anxiety</span>',p:"先有 10 月的先行單曲〈Hysteric〉，11 月 Yves 發行 EP《Cute &amp; Anxiety》，主打〈Polaroid〉。",mv:[["Hysteric", "https://www.youtube.com/watch?v=5jvmNm73q5U"], ["Polaroid", "https://www.youtube.com/watch?v=tMaJLflRUVI"]]},
 {d:"2026.12.08",w:"reality",t:'Chuu <span class="song">Christmas Tree</span>',p:"親自參與詞曲的聖誕單曲，在自己的公司發行。",mv:[["Christmas Tree", "https://www.youtube.com/watch?v=Yvax5TzHtUs"]]}
];

var MEMBERS=[
 {n:"HeeJin",kr:"희진",c:"#ff5fa2",cn:"鮮粉紅",a:"兔子",s:"ViViD",d:"2016.10.05",u:"LOONA 1/3 · 地球",lore:"她是 LOONAVERSE 的創造者，紅、藍、黃三原色由她而生。她在黑白世界裡渴望顏色，於是其餘少女相繼誕生；故事從她開始，其他人也在尋找她。",mv:[["ViViD", "https://www.youtube.com/watch?v=-FCYE87P5L0"]]},
 {n:"HyunJin",kr:"현진",c:"#ffd23e",cn:"黃色",a:"貓",s:"Around You",d:"2016.11.17",u:"LOONA 1/3 · 地球",lore:"三原色之黃。她原本住在中間地帶，為了 HeeJin 來到地球，打破了那邊的平衡，Choerry 的誕生正是為了填補她的位置。",mv:[["Around You", "https://www.youtube.com/watch?v=mybsDDymrsc"]]},
 {n:"HaSeul",kr:"하슬",c:"#3ecf6e",cn:"綠色",a:"白鳥",s:"Let Me In",d:"2016.12.15",u:"LOONA 1/3 · 地球（隊長）",lore:"代表色綠色由黃與藍調出。她在冰島窺見真相後迷失，後來又出現在 Chuu 的雪地裡，向她伸出手。",mv:[["Let Me In", "https://www.youtube.com/watch?v=6a4BWpBJppI"]]},
 {n:"YeoJin",kr:"여진",c:"#ff8c3b",cn:"橙色",a:"青蛙",s:"Kiss Later",d:"2017.01.16",u:"地球 · 1/3 的「/」",lore:"團裡最小的妹妹，沒有加入小分隊，是 1/3 中間的那道斜線。故事裡她在森林裡迷路，其他人要先把她找回來。",mv:[["Kiss Later", "https://www.youtube.com/watch?v=thpTOAS1Vgg"]]},
 {n:"ViVi",kr:"비비",c:"#ffb7c9",cn:"淡玫瑰",a:"鹿",s:"Everyday I Love You",d:"2017.04.17",u:"LOONA 1/3 · 地球",lore:"來自香港。她被邪惡污染，變成了仿生人；Love & Evil 裡的「Evil」，有一部分寫在她身上。",mv:[["Everyday I Love You", "https://www.youtube.com/watch?v=ZNcBZM5SvbY"]]},
 {n:"Kim Lip",kr:"김립",c:"#e8344a",cn:"紅色",a:"貓頭鷹",s:"Eclipse",d:"2017.05.23",u:"ODD EYE CIRCLE · 中間地帶",lore:"三原色之紅，異色瞳在左眼。她站在中間地帶的中心，異色瞳能穿越時間；〈Eclipse〉的日蝕畫面是她登場的標誌。",mv:[["Eclipse", "https://www.youtube.com/watch?v=_qJEoSa3Ie0"]]},
 {n:"JinSoul",kr:"진솔",c:"#3b82f6",cn:"藍色",a:"藍色鬥魚",s:"Singing in the Rain",d:"2017.06.26",u:"ODD EYE CIRCLE · 中間地帶",lore:"三原色之藍，異色瞳在左眼。她在雨中歌唱；她曾被囚禁、沾染邪惡，異色瞳讓她能瞬移，歸來是為了恢復平衡。",mv:[["Singing in the Rain", "https://www.youtube.com/watch?v=RWeyOyY_puQ"]]},
 {n:"Choerry",kr:"최리",c:"#9b5de5",cn:"紫色",a:"果蝠",s:"Love Cherry Motion",d:"2017.07.28",u:"ODD EYE CIRCLE · 中間地帶",lore:"代表色紫色由紅與藍調出，異色瞳在右眼。MV 裡她咬下櫻桃就能穿過鏡子；她是 HyunJin 的鏡像，借著鏡子在世界之間往返。",mv:[["Love Cherry Motion", "https://www.youtube.com/watch?v=VBbeuXW8Nko"]]},
 {n:"Yves",kr:"이브",c:"#a4133c",cn:"酒紅",a:"天鵝",s:"new",d:"2017.11.28",u:"LOONA yyxy · 伊甸園",lore:"伊甸園裡第一個離開的人。官方文案寫她自己決定離開樂園，墜落到地球；yyxy 的故事由她開始。",mv:[["new", "https://www.youtube.com/watch?v=LIDe-yTxda0"]]},
 {n:"Chuu",kr:"츄",c:"#ffb59e",cn:"蜜桃",a:"企鵝",s:"Heart Attack",d:"2017.12.28",u:"LOONA yyxy · 伊甸園",lore:"她在 MV 裡追逐 Yves，像賣火柴的小女孩在雪地裡看見幻象。〈Heart Attack〉唱的是心臟被擊中的感覺，也是她對 Yves 的心意。",mv:[["Heart Attack", "https://www.youtube.com/watch?v=BVVfMFS3mgc"]]},
 {n:"Go Won",kr:"고원",c:"#57cc99",cn:"伊甸綠",a:"蝴蝶",s:"One & Only",d:"2018.01.30",u:"LOONA yyxy · 伊甸園",lore:"她獨自住在樂園深處，看著同伴一個個離開，對跟上這件事最遲疑。代表動物是蝴蝶。",mv:[["One&Only", "https://www.youtube.com/watch?v=m5qwcYL8a0o"]]},
 {n:"Olivia Hye",kr:"올리비아 혜",c:"#c0c6d4",cn:"銀色",a:"狼",s:"Egoist",d:"2018.03.30",u:"LOONA yyxy · 伊甸園",lore:"最後公開的成員。她是 HeeJin 的影子，也要成為自己——第一個反叛創造者的人；〈Egoist〉唱的是自我覺醒。現以本名 HyeJu 活動。",mv:[["Egoist", "https://www.youtube.com/watch?v=UkY8HvgvBJ8"]]}
];


/* ===== 配圖：官方 MV 縮略圖（本地資產） ===== */
/* 成員意象：十二張橫屏個人圖，卡片與詳情共用同一張；pos 為人臉位置，滿幅裁切時以臉為中心 */
var MEMBER_IMG=[
 {slug:"heejin",w:919,h:517,pos:"38% 38%",alt:"HeeJin — 珍珠髮箍，粉紅與橙色花束旁的正臉特寫"},
 {slug:"hyunjin",w:1600,h:900,pos:"58% 40%",alt:"HyunJin — 〈Flip That〉劇照：手遮陽光、藍色指甲與黑蝴蝶結髮飾的仰臉特寫"},
 {slug:"haseul",w:1600,h:900,pos:"50% 36%",alt:"HaSeul — 〈PTT〉劇照：白羽毛裙站在燃燒的羽翼前回望"},
 {slug:"yeojin",w:1600,h:900,pos:"47% 38%",alt:"YeoJin — 綠意裡的正臉特寫，陽光落在臉上"},
 {slug:"vivi",w:1280,h:720,pos:"62% 38%",alt:"ViVi — 〈Everyday I Need You〉MV 封面：粉色長髮的正臉特寫"},
 {slug:"kimlip",w:1600,h:900,pos:"50% 42%",alt:"Kim Lip — 〈PTT〉劇照：白金長髮垂落肩頭，直視鏡頭的特寫"},
 {slug:"jinsoul",w:1600,h:900,pos:"55% 40%",alt:"JinSoul — 〈Flip That〉劇照：金髮笑著指向鏡頭，珍珠耳環輕晃"},
 {slug:"choerry",w:1600,h:900,pos:"56% 42%",alt:"Choerry — 〈Flip That〉劇照：深色捲髮與粉紅格紋裙，綠色光斑裡的正臉特寫"},
 {slug:"yves",w:1600,h:900,pos:"50% 18%",alt:"Yves — 〈PTT〉劇照：牛仔套裝張開雙臂起舞，長髮飛起"},
 {slug:"chuu",w:1080,h:540,pos:"50% 36%",alt:"Chuu — 紫色與粉紅花旁，眼下點著亮片、水晶飾品的正臉特寫"},
 {slug:"gowon",w:1600,h:900,pos:"53% 40%",alt:"Go Won — 黃色碎花裙與蝴蝶髮飾，在黃色走廊裡回頭看鏡頭"},
 {slug:"olivia-hye",w:1500,h:750,pos:"56% 38%",alt:"Olivia Hye — 〈Egoist〉時期：黑長髮與條紋上衣，藍色布幕旁的正臉特寫"}
];
function memberHTML(i,sizes){
  var m=MEMBER_IMG[i];
  return '<figure class="ph" data-label="'+phEsc(m.alt)+'"><img src="assets/images/member/'+m.slug+'.webp" srcset="assets/images/member/'+m.slug+'-640.webp 640w, assets/images/member/'+m.slug+'.webp '+m.w+'w" sizes="'+sizes+'" alt="'+phEsc(m.alt)+'" width="'+m.w+'" height="'+m.h+'" style="object-position:'+m.pos+'" loading="lazy" decoding="async" onerror="imgRetry(this)"></figure>';
}
var CHAPTER_IMG=["4K4b9Z9lSwc","tyInv6RWL0Q","tl-yyxy","debut12-photobook","epilogue-twelve"];
var EVENT_IMG=["-FCYE87P5L0", "mybsDDymrsc", "tl-haseul-iceland", "thpTOAS1Vgg", "tl-love-live", "tl-vivi-need", "a6JmCdDs_GM", "tl-solo-kimlip", "tl-solo-jinsoul", "tl-solo-choerry", "tl-oec-mixmatch", "tl-oec-maxmatch", "tl-solo-yves", "tl-solo-chuu", "tl-solo-gowon", "tl-solo-hyeju", "tIWpr3tHzII", "AFJPFfnzZ7w", "846cjX0ZTrk", "XEOCbFJjRw0", "GEo5bmUKFvI", "tl-whynot", "_EEo-iE5u_A", "tnpUv1Vj5MA", "SPYX2y4NzTU", "lLug6h74acE", "tl-twelve-2023", "zero-teaser", "artms-four", "tl-black-stage", "UDxID0_A9x4", "MMK3L4W70g4", "ZBl48MK17cI", "tl-plastic-candy", "l6p8FDJqUj4", "_JgwyxF2vfE", "ljYSblGWWRc", "EqUP26j4XWU", "JRbXa1w-Pa8", "AdFtOCtmq-Q", "LFlyELZqdGI", "MMK3L4W70g4", "EL-Zl-1qy6o", "UWyw9wTPgv4", "NhoZ_BYqp0I", "5jnCFHp7aAc", "D-w2HwG18vg", "tl-white-cat", "BaY0GST877o", "5t_JPo891kI", "MlI5f90ZBPM", "Pg8iWFWPjN0", "J3WxAEN2Ow4", "tl-gowon-yeojin", "qPWlHgx_Oc0", "Kdggz2tSGRU", "04l_GY_v5Wk", "77k4AO3us_A", "TZ_yEXvJcYA", "J3WxAEN2Ow4", "ZBl48MK17cI", "tMaJLflRUVI", "Yvax5TzHtUs"];
var ROUTE_IMG=["Pg8iWFWPjN0","qPWlHgx_Oc0","77k4AO3us_A","Kdggz2tSGRU","MMK3L4W70g4","MlI5f90ZBPM","vx_Odm5q_kQ","03pOwBH_ML8","tMaJLflRUVI","J3WxAEN2Ow4","_JgwyxF2vfE","AdFtOCtmq-Q"];
function phEsc(v){return String(v).replace(/[&<>"']/g,function(ch){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];});}
var SD_MV={"GEo5bmUKFvI":1,"RWeyOyY_puQ":1,"VBbeuXW8Nko":1,"ZNcBZM5SvbY":1,"thpTOAS1Vgg":1};
/* LOONA 1/3 代表影像：Love & Live 牛仔制服四人原照與 Love & Evil 團體宣傳照，取代偏軟的早期 MV 縮略圖 */
var HD_IMG={
  "zero-teaser":{src:"assets/images/after/zero-teaser.webp",srcset:"assets/images/after/zero-teaser-640.webp 640w, assets/images/after/zero-teaser.webp 1000w",w:1000,h:715,alt:"LOONA THE ORIGIN ALBUM [0] 十一人預告照"},
  "artms-four":{src:"assets/images/after/artms-four.webp",srcset:"assets/images/after/artms-four-640.webp 640w, assets/images/after/artms-four.webp 900w",w:900,h:600,alt:"ARTMS 官方合照：HeeJin、Kim Lip、JinSoul 與 Choerry 四人黑衣並肩站在素色背景前，後來以 ARTMS 重新出發"},
  "4K4b9Z9lSwc":{src:"assets/images/unit/loona13-denim-four.webp",srcset:"assets/images/unit/loona13-denim-four-450.webp 450w, assets/images/unit/loona13-denim-four.webp 900w",w:900,h:600,alt:"LOONA 1/3 — Love & Live 牛仔制服四人照"},
  "a6JmCdDs_GM":{src:"assets/images/unit/loona13-evil.webp",srcset:"assets/images/unit/loona13-evil-640.webp 640w, assets/images/unit/loona13-evil.webp 930w",w:930,h:477},
  "tl-gowon-yeojin":{src:"assets/images/timeline/gowon-yeojin-2026.webp",srcset:"assets/images/timeline/gowon-yeojin-2026-640.webp 640w, assets/images/timeline/gowon-yeojin-2026.webp 1080w",w:1080,h:607,alt:"Go Won 與 YeoJin 穿著白色韓服對鏡自拍，一人拿著手機、一人比 V"},
  "tl-twelve-2023":{src:"assets/images/timeline/twelve-2023.webp",srcset:"assets/images/timeline/twelve-2023-640.webp 640w, assets/images/timeline/twelve-2023.webp 1000w",w:1000,h:562,alt:"十二人完整體合照：身穿薄荷綠與薰衣草紫舞台裝，在白牆前一字排開擺 pose"},
  "tl-whynot":{src:"assets/images/timeline/whynot.webp",srcset:"assets/images/timeline/whynot-640.webp 640w, assets/images/timeline/whynot.webp 1280w",w:1280,h:720,alt:"〈Why Not?〉MV 劇照：紅藍燈光下，臉上貼著水鑽的正臉特寫"},
  "tl-oec-maxmatch":{src:"assets/images/timeline/oec-maxmatch.webp",srcset:"assets/images/timeline/oec-maxmatch-640.webp 640w, assets/images/timeline/oec-maxmatch.webp 1600w",w:1600,h:900,alt:"ODD EYE CIRCLE《Max & Match》宣傳照：Kim Lip、JinSoul 與 Choerry 黑衣站在塗鴉鐵捲門前"},
  "tl-vivi-need":{src:"assets/images/timeline/vivi-need.webp",srcset:"assets/images/timeline/vivi-need-640.webp 640w, assets/images/timeline/vivi-need.webp 1280w",w:1280,h:720,alt:"ViVi — 〈Everyday I Need You〉MV 封面：粉色長髮的正臉特寫"},
  "tl-haseul-iceland":{src:"assets/images/timeline/haseul-iceland.webp",srcset:"assets/images/timeline/haseul-iceland-640.webp 640w, assets/images/timeline/haseul-iceland.webp 1214w",w:1214,h:682,alt:"HaSeul〈Let Me In〉冰島劇照：紅衣坐在車裡，望向窗外的雪原與山"},
  "tl-yyxy":{src:"assets/images/timeline/yyxy-tram.webp",srcset:"assets/images/timeline/yyxy-tram-640.webp 640w, assets/images/timeline/yyxy-tram.webp 900w",w:900,h:506,alt:"LOONA yyxy 宣傳照：Yves、Chuu、Go Won 與 HyeJu 穿黃色格紋套裝站在電車站月台上，黃色電車在身旁"},
  "tl-love-live":{src:"assets/images/timeline/earth-five-pink.webp",srcset:"assets/images/timeline/earth-five-pink-640.webp 640w, assets/images/timeline/earth-five-pink.webp 1079w",w:1079,h:606,alt:"LOONA 1/3 與 YeoJin 五人穿粉紅與白色造型並肩站立"},
  "tl-oec-mixmatch":{src:"assets/images/timeline/oec-mixmatch-sofa.webp",srcset:"assets/images/timeline/oec-mixmatch-sofa-640.webp 640w, assets/images/timeline/oec-mixmatch-sofa.webp 1118w",w:1118,h:628,alt:"ODD EYE CIRCLE《Mix & Match》宣傳照：Kim Lip、JinSoul 與 Choerry 坐在深色花紋沙發上，穿巴洛克印花上衣"},
  "tl-solo-kimlip":{src:"assets/images/timeline/solo-kimlip.webp",srcset:"assets/images/timeline/solo-kimlip-640.webp 640w, assets/images/timeline/solo-kimlip.webp 1280w",w:1280,h:720,alt:"Kim Lip〈Eclipse〉MV 封面：黑白畫面裡躺在白色圓台上，一隻手向空中伸展"},
  "tl-solo-jinsoul":{src:"assets/images/timeline/solo-jinsoul.webp",srcset:"assets/images/timeline/solo-jinsoul-640.webp 640w, assets/images/timeline/solo-jinsoul.webp 1280w",w:1280,h:720,alt:"JinSoul〈Singing in the Rain〉舞台照：藍色背景與歌名手寫字前，戴著黑色長手套起舞"},
  "tl-solo-choerry":{src:"assets/images/timeline/solo-choerry.webp",srcset:"assets/images/timeline/solo-choerry-640.webp 640w, assets/images/timeline/solo-choerry.webp 1280w",w:1280,h:720,alt:"Choerry〈Love Cherry Motion〉MV 封面：站在沙地與草原前回頭微笑"},
  "tl-solo-yves":{src:"assets/images/timeline/solo-yves.webp",srcset:"assets/images/timeline/solo-yves-640.webp 640w, assets/images/timeline/solo-yves.webp 928w",w:928,h:522,alt:"Yves〈new〉MV 封面：黃色格紋外套，坐在擺滿紅蘋果的桌前咬蘋果"},
  "tl-solo-chuu":{src:"assets/images/timeline/solo-chuu.webp",srcset:"assets/images/timeline/solo-chuu-640.webp 640w, assets/images/timeline/solo-chuu.webp 1280w",w:1280,h:720,alt:"Chuu〈Heart Attack〉MV 封面：紅色格紋外套，手裡拿著一顆青蘋果"},
  "tl-solo-gowon":{src:"assets/images/timeline/solo-gowon.webp",srcset:"assets/images/timeline/solo-gowon-640.webp 640w, assets/images/timeline/solo-gowon.webp 800w",w:800,h:450,alt:"Go Won〈One & Only〉MV 封面：黑髮正臉特寫，身旁是紅色與藍色的花"},
  "tl-solo-hyeju":{src:"assets/images/timeline/solo-hyeju.webp",srcset:"assets/images/timeline/solo-hyeju-640.webp 640w, assets/images/timeline/solo-hyeju.webp 1050w",w:1050,h:590,alt:"HyeJu〈Egoist〉MV 封面：粉紅背景前，拿著紅蘋果遮住嘴的正臉特寫"},
  "debut12-photobook":{src:"assets/images/timeline/debut12-photobook.webp",srcset:"assets/images/timeline/debut12-photobook-640.webp 640w, assets/images/timeline/debut12-photobook.webp 1100w",w:1100,h:618,alt:"出道專輯 [+ +] 寫真集裡的十二人合照：穿白襯衫與黑裙，在月亮窗邊或站或坐，左側印著曲目表"},
  "epilogue-twelve":{src:"assets/images/timeline/epilogue-twelve.webp",srcset:"assets/images/timeline/epilogue-twelve-640.webp 640w, assets/images/timeline/epilogue-twelve.webp 1600w",w:1600,h:900,alt:"十二人完整體合照：穿格紋與深色不對稱造型，在黑底前一字排開直視鏡頭"},
  "tl-black-stage":{src:"assets/images/timeline/black-stage.webp",srcset:"assets/images/timeline/black-stage-640.webp 640w, assets/images/timeline/black-stage.webp 1600w",w:1600,h:900,alt:"成員們穿黑色舞台裝在灰牆前合照，前排蹲坐、後排站立，多人對鏡頭比 V"},
  "tl-plastic-candy":{src:"assets/images/timeline/plastic-candy.webp",srcset:"assets/images/timeline/plastic-candy-640.webp 640w, assets/images/timeline/plastic-candy.webp 1200w",w:1200,h:675,alt:"HaSeul〈Plastic Candy〉宣傳照：花布背景前手持透明玻璃球靠近嘴邊，右側印著 plastic candy 字樣"},
  "tl-white-cat":{src:"assets/images/timeline/white-cat-cover.webp",srcset:"assets/images/timeline/white-cat-cover-640.webp 640w, assets/images/timeline/white-cat-cover.webp 1280w",w:1280,h:720,alt:"Yves〈White Cat〉官方 MV 封面：深色制服外套配格紋領帶，側躺在白色背景前一手扶頭看向鏡頭"}
};
function phHTML(id,alt,tag){
  if(!id)return '<figure class="ph" data-label="'+phEsc(alt)+'"></figure>';
  var hd=HD_IMG[id];
  if(hd){
    var hdAlt=hd.alt||alt.replace(/\s*MV$/,"");
    return '<figure class="ph" data-label="'+phEsc(hdAlt)+'"><img src="'+hd.src+'" srcset="'+hd.srcset+'" sizes="(max-width:640px) 92vw, 400px" alt="'+phEsc(hdAlt)+'" width="'+hd.w+'" height="'+hd.h+'" loading="lazy" decoding="async" onerror="imgRetry(this)">'
      +(tag?'<span class="ph-tag">'+tag+'</span>':"")+'</figure>';
  }
  var sd=SD_MV[id];
  var srcset=sd?('assets/images/mv/'+id+'-640.webp 640w'):('assets/images/mv/'+id+'-640.webp 640w, assets/images/mv/'+id+'.webp 1280w');
  return '<figure class="ph" data-label="'+phEsc(alt)+'"><img src="assets/images/mv/'+id+'.webp" srcset="'+srcset+'" sizes="(max-width:640px) 92vw, 400px" alt="'+phEsc(alt)+'" width="'+(sd?640:1280)+'" height="'+(sd?360:720)+'" loading="lazy" decoding="async" onerror="imgRetry(this)">'
    +(tag?'<span class="ph-tag">'+tag+'</span>':"")+'</figure>';
}
function ytId(u){var m=String(u||"").match(/youtube\.com\/(?:watch\?v=|embed\/)([A-Za-z0-9_-]{11})/);return m?m[1]:"";}

var tl=document.getElementById("tl"),html="";
EVENTS.forEach(function(e,ei){
  if(e.ch!==undefined){var c=CHAPTERS[e.ch];
    html+='<div class="chapter reveal" data-w="'+c.w+'"><div><div class="no">'+c.no+'</div><h3>'+c.t+'</h3><p>'+c.p+'</p></div>'+phHTML(CHAPTER_IMG[e.ch],c.no+" — LOONA MV")+'</div>';}
  var alt=e.t.replace(/<[^>]+>/g,"").replace(/&amp;/g,"&")+" MV";
  var mvHtml="";
  if(e.mv){mvHtml='<div class="ev-mv">'+e.mv.map(function(m){
    return m[1]?'<a href="'+phEsc(m[1])+'" target="_blank" rel="noopener">〈'+phEsc(m[0])+'〉<span>'+phEsc(m[2]||"官方 MV")+'</span> ↗</a>'
               :'<span>〈'+phEsc(m[0])+'〉<span>'+phEsc(m[2]||"無官方 MV")+'</span></span>';
  }).join("")+'</div>';}
  html+='<article class="ev reveal" data-w="'+e.w+'" style="--dc:'+DC[e.w]+'">'+phHTML(EVENT_IMG[ei],alt)
    +'<div><div class="date">'+e.d+'</div><h3>'+e.t+'<span class="tag">'+TAG[e.w]+'</span></h3><p>'+e.p+'</p>'+mvHtml+'</div></article>';
});
tl.innerHTML=html;

var btns=document.querySelectorAll(".filters button");
btns.forEach(function(b){b.addEventListener("click",function(){
  btns.forEach(function(x){x.classList.remove("on")});b.classList.add("on");
  var f=b.getAttribute("data-f");
  document.querySelectorAll("#tl .ev,#tl .chapter").forEach(function(el){
    var show=(f==="all"||el.getAttribute("data-w")===f);
    el.classList.toggle("hide",!show);
    if(show)el.classList.add("in");
  });
});});

var IMAGERY=[
 "黑白世界裡第一抹粉紅，巴黎街頭的兔子",
 "東京黃昏裡的貓，三原色之黃",
 "冰島雪原上的白鳥，窺見真相的人",
 "森林裡迷路的青蛙，1/3 中間的那道斜線",
 "香港霓虹下的小鹿，純真裡的第一道裂縫",
 "日月蝕產生的光暈，左眼亮起異色瞳",
 "金魚女神，在雨與水族箱之間歌唱",
 "黃昏的紫色櫻桃汽水，甜、冒泡、微微詭異",
 "疏離月光，離開樂園的天鵝",
 "最亮最幸福的星，雪地裡的草莓與企鵝",
 "伊甸園深處的蝴蝶，破繭前的安靜",
 "銀色的狼，創造者的影子要成為自己"
];

var orbit=document.getElementById("orbit"),detail=document.getElementById("detail");
orbit.innerHTML=MEMBERS.map(function(m,i){
  return '<button class="member reveal" data-i="'+i+'" style="--mc:'+m.c+';--fd:'+(i*0.37)+'s;transition-delay:'+((i%4)*0.09)+'s" aria-label="查看 '+m.n+' 的資料">'
    +memberHTML(i,"(max-width:560px) 46vw, (max-width:860px) 31vw, 280px")
    +'<div class="nm-row"><span class="orb"></span><span class="nm">'+m.n+'<small>'+m.kr+'</small></span></div><div class="meta">'+m.cn+' · '+m.a+'</div><div class="img-line">'+IMAGERY[i]+'</div></button>';
}).join("");
var PERSONA=["外號「檀君」與 Heekkie，第一位公開的成員。看似高冷，熟了卻有點傻氣又健忘，偏偏記得住成員們的小事；好勝心強，認定的事就做到底。歌舞、rap 都能站中心，吉他、鋼琴、畫畫、烘焙也難不倒她，平板撐一撐就是五分鐘。", "外號「HyunJin-bot」與 BreadJin，一張貓相，話不多、笑點卻很冷。學生時代參加過足球、籃球與網球社，運動神經出眾，還能徒手掰開蘋果。熱愛麵包到會認真分析味道，後來真的成了樂團鼓手，沉穩裡藏著反差。", "外號「Harvard」，是 LOONA 與 1/3 的隊長，溫柔可靠，成員有事常先找她。原本想進大學讀歌劇，試唱 IU 的〈Friday〉被相中；鋼琴、吉他都會，英文也流利。代表動物是白鳥，她卻怕鳥也怕水，尤其怕鴿子。", "外號 Bean，團裡最小的妹妹，嗓門卻是宿舍裡數一數二大。活潑吵鬧、笑點低，愛鬧 Choerry，嗓音甜中帶沙啞，唱歌與 rap 都分得到段落。她會替成員做手鍊、塗指甲，青蛙跳也跳得遠，是大家的開心果。", "外號 BB Cream、「健康媽媽」，來自香港，十七歲就以 Viian Wong 之名做模特兒。說話慢、偏愛先聽別人說，粵語與普通話是母語，韓文也是一點一點練出來的。特技是料理，餃子、炒菜與麵食都拿手，常下廚把食物分給成員。", "外號 Dong Dong、KimLipstick，是 ODD EYE CIRCLE 的隊長，話多又直爽。鋼琴、小提琴、吉他都會，游泳也擅長；舞台上氣場全開，私下卻是搞笑擔當。模仿 HeeJin 走路是她的拿手好戲，笑點常常出其不意。", "外號 Jindollie，看似高冷，其實心軟又愛說話，在安靜的成員身邊尤其停不下來。鋼琴學了九年，低沉 rap 與清亮歌聲並存，還會剪 vlog、模仿哆啦A夢。好勝又愛吃，辣炒年糕與拉麵是她的命，定下的目標多半會做到。", "藝名來自本名崔藝冧的連讀，座右銘是「正能量總有辦法」。她是成員口中最開朗的一個，舞跳得俐落，也參與過〈Butterfly〉的編舞。諷刺的是她不愛吃櫻桃，倒是喜歡收集筆、彈鋼琴，還愛裝飾日記。", "外號 Hasu，練習生時期只有三週，舞蹈實力卻屬頂尖，是 yyxy 的隊長。沉穩有主見，愛讀書、愛思考，成員把她當偶像，她卻常躲在角落觀察大家。她參與過〈Playback〉的作詞，Solo 之後更把想說的話寫進自己的歌裡。", "「Chuu Heart」本尊，明亮黏人、表情豐富，發明的愛心手勢紅遍全球。唱功強、綜藝感十足，走到哪裡都像太陽；私下練了七八年跆拳道，是三段黑帶。2026 年她成立自己的公司 Chu Entertainment，熱鬧底下其實很有主見。", "外號 ChaCha、「ASMR」與「TV Driver」，聲音輕柔到常被成員模仿。看似嬌小安靜，主見卻堅定，時間感比別人慢半拍，吃飯也慢。愛打任天堂遊戲、寫日記，還愛逗 Yves 與 Chuu、偷吃 HyeJu 的小菜。", "外號「狼」，舞台上冷冽強勢，私下安靜害羞，說話直、不愛撒嬌。傳說練習生僅一天便出道，跳舞的力量感卻十足，低音也很抓耳。她不愛珍珠奶茶，倒是愛泡菜料理與打遊戲，休假只想好好休息。"];
function showMember(i){
  var m=MEMBERS[i];
  document.querySelectorAll(".member").forEach(function(el,j){el.classList.toggle("on",j===i)});
  document.querySelectorAll(".planet").forEach(function(el,j){el.classList.toggle("on",j===i)});
  var cap=document.getElementById("stageCap");
  if(cap)cap.innerHTML='<b>'+m.n+'</b> 〈'+m.s+'〉';
  detail.style.setProperty("--mc",m.c);
  detail.classList.remove("swap");void detail.offsetWidth;detail.classList.add("swap");
  detail.innerHTML='<div class="d-head"><div class="orb"></div><div><h3>'+m.n+'<small>'+m.kr+'</small></h3><div class="d-unit">'+m.u+'</div></div></div>'
   +memberHTML(i,"(max-width:640px) 92vw, 1100px")
   +'<dl><div><dt>代表色</dt><dd>'+m.cn+'</dd></div><div><dt>代表動物</dt><dd>'+m.a+'</dd></div>'
   +'<div><dt>SOLO 登場</dt><dd><span class="song">'+m.s+'</span></dd></div><div><dt>日期</dt><dd>'+m.d+'</dd></div></dl>'
   +'<p class="lore">'+m.lore+'</p>'
   +'<p class="persona"><b>性格與特技</b> '+PERSONA[i]+'</p>'
;
}
orbit.addEventListener("click",function(e){
  var b=e.target.closest(".member");if(b)showMember(+b.getAttribute("data-i"));
});
showMember(0);

/* reveal 點亮：IO 提前觸發 + 滾動兜底掃描，快速滑動、錨點跳轉或 IO 失效時內容也不會整片空白 */
var io=null;
function revealEl(el){el.classList.add("in");if(io)io.unobserve(el);}
function observeReveal(el){if(io)io.observe(el);else el.classList.add("in");}
function sweepReveal(){
  var limit=window.innerHeight*1.6;
  document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
    if(el.getBoundingClientRect().top<limit)revealEl(el);
  });
}
if("IntersectionObserver" in window){
  io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)revealEl(en.target);});},{threshold:0,rootMargin:"0px 0px 60% 0px"});
  document.querySelectorAll(".reveal").forEach(observeReveal);
}else{
  document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in");});
}
window.__revealReady=true;
var sweepQueued=false;
function queueSweep(){
  if(sweepQueued)return;sweepQueued=true;
  requestAnimationFrame(function(){sweepQueued=false;sweepReveal();});
}
window.addEventListener("scroll",queueSweep,{passive:true});
window.addEventListener("resize",queueSweep);
window.addEventListener("load",sweepReveal);
sweepReveal();setTimeout(sweepReveal,600);setTimeout(sweepReveal,1800);


/* ===== 導航欄吸頂 + 底部左右滑動條 ===== */
(function(){
  var nav=document.querySelector("nav.toc");
  var scroller=document.getElementById("tocScroll");
  var inner=document.getElementById("tocInner");
  var track=document.getElementById("tocTrack");
  var thumb=document.getElementById("tocThumb");
  if(!nav||!scroller||!track||!thumb)return;
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touched=false,peeked=false,peekTimers=[];
  function maxScroll(){return Math.max(0,scroller.scrollWidth-scroller.clientWidth);}
  function sync(){
    var max=maxScroll(),trackW=track.clientWidth;
    if(trackW<=0)return;
    var ratio=scroller.scrollWidth>0?scroller.clientWidth/scroller.scrollWidth:1;
    var thumbW=max<=1?trackW:Math.max(44,Math.round(trackW*ratio));
    thumbW=Math.min(trackW,thumbW);
    var x=max<=1?0:(scroller.scrollLeft/max)*(trackW-thumbW);
    thumb.style.width=thumbW+"px";
    thumb.style.left=x+"px";
    nav.classList.toggle("can-left",scroller.scrollLeft>4);
    nav.classList.toggle("can-right",scroller.scrollLeft<max-4);
    nav.classList.toggle("no-overflow",max<=1);
    track.setAttribute("aria-valuenow",max<=1?"0":String(Math.round(scroller.scrollLeft/max*100)));
  }
  var syncQueued=false;
  function queueSync(){
    if(syncQueued)return;syncQueued=true;
    requestAnimationFrame(function(){syncQueued=false;sync();});
  }
  function cancelPeek(){peekTimers.forEach(clearTimeout);peekTimers=[];}
  function markTouched(){
    if(!touched){touched=true;nav.classList.add("toc-touched");}
    cancelPeek();
  }
  function peek(){
    peeked=true;
    if(reduced||touched||maxScroll()<=40||scroller.scrollLeft>4)return;
    peekTimers.push(setTimeout(function(){
      if(touched||!nav.classList.contains("is-stuck"))return;
      scroller.scrollTo({left:38,behavior:"smooth"});
      peekTimers.push(setTimeout(function(){
        if(!touched)scroller.scrollTo({left:0,behavior:"smooth"});
      },680));
    },380));
  }
  function checkStuck(){
    var stuck=nav.getBoundingClientRect().top<=0.5&&window.scrollY>10;
    nav.classList.toggle("is-stuck",stuck);
    if(stuck&&!peeked)peek();
  }
  var stuckQueued=false;
  window.addEventListener("scroll",function(){
    if(stuckQueued)return;stuckQueued=true;
    requestAnimationFrame(function(){stuckQueued=false;checkStuck();});
  },{passive:true});
  scroller.addEventListener("scroll",queueSync,{passive:true});
  window.addEventListener("resize",function(){queueSync();checkStuck();});
  if("ResizeObserver" in window){
    var ro=new ResizeObserver(queueSync);
    ro.observe(scroller);if(inner)ro.observe(inner);
  }
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(sync);
  document.querySelectorAll(".lang-switch button").forEach(function(b){
    b.addEventListener("click",function(){setTimeout(sync,60);});
  });
  ["pointerdown","touchstart","wheel"].forEach(function(ev){
    scroller.addEventListener(ev,markTouched,{passive:true});
  });
  scroller.addEventListener("click",markTouched);
  /* 滑動條：點按跳轉、按住拖動、鍵盤方向鍵 */
  var dragging=false,grabOffset=0;
  function scrollFromPointer(e){
    var max=maxScroll();if(max<=0)return;
    var rect=track.getBoundingClientRect();
    var denom=Math.max(1,rect.width-thumb.offsetWidth);
    var ratio=(e.clientX-rect.left-grabOffset)/denom;
    ratio=Math.min(1,Math.max(0,ratio));
    scroller.scrollLeft=ratio*max;
  }
  track.addEventListener("pointerdown",function(e){
    markTouched();
    var tr=thumb.getBoundingClientRect();
    grabOffset=(e.clientX>=tr.left&&e.clientX<=tr.right)?(e.clientX-tr.left):thumb.offsetWidth/2;
    dragging=true;
    try{track.setPointerCapture(e.pointerId);}catch(err){}
    scrollFromPointer(e);
    e.preventDefault();
  });
  track.addEventListener("pointermove",function(e){if(dragging)scrollFromPointer(e);});
  ["pointerup","pointercancel"].forEach(function(ev){
    track.addEventListener(ev,function(){dragging=false;});
  });
  track.addEventListener("keydown",function(e){
    var max=maxScroll(),step=Math.max(90,scroller.clientWidth*0.35),next=null;
    if(e.key==="ArrowRight")next=scroller.scrollLeft+step;
    else if(e.key==="ArrowLeft")next=scroller.scrollLeft-step;
    else if(e.key==="Home")next=0;
    else if(e.key==="End")next=max;
    if(next===null)return;
    markTouched();e.preventDefault();
    scroller.scrollTo({left:Math.min(max,Math.max(0,next)),behavior:reduced?"auto":"smooth"});
  });
  sync();checkStuck();
})();

/* ===== 大膽動畫引擎 ===== */
var REDUCED=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 星空畫布 + 流星 */
(function(){
  var cv=document.getElementById("stars");if(!cv||REDUCED)return;
  var ctx=cv.getContext("2d"),W,H,stars=[],meteor=null,nextMeteor=0;
  function resize(){
    var dpr=Math.min(window.devicePixelRatio||1,1.6);
    W=window.innerWidth;H=window.innerHeight;
    cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=W<640?90:170;stars=[];
    for(var i=0;i<n;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:.5+Math.random()*1.5,p:Math.random()*6.28,s:.4+Math.random()*1.4,hue:Math.random()<.18?"255,183,213":(Math.random()<.3?"196,181,253":"255,255,255")});
  }
  resize();window.addEventListener("resize",resize);
  function frame(t){
    requestAnimationFrame(frame);
    if(document.hidden)return;
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<stars.length;i++){var s=stars[i];
      var a=.35+.65*Math.abs(Math.sin(t*.001*s.s+s.p));
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.29);
      ctx.fillStyle="rgba("+s.hue+","+(a*.9)+")";ctx.fill();
      if(s.r>1.55){ctx.beginPath();ctx.arc(s.x,s.y,s.r*3.2,0,6.29);
        ctx.fillStyle="rgba("+s.hue+","+(a*.10)+")";ctx.fill();}
    }
    if(!meteor&&t>nextMeteor){
      meteor={x:W*(.25+Math.random()*.7),y:H*Math.random()*.35,vx:-(5+Math.random()*4),vy:3+Math.random()*2,life:1};
      nextMeteor=t+3800+Math.random()*5200;
    }
    if(meteor){
      meteor.x+=meteor.vx;meteor.y+=meteor.vy;meteor.life-=.016;
      var g=ctx.createLinearGradient(meteor.x,meteor.y,meteor.x-meteor.vx*16,meteor.y-meteor.vy*16);
      g.addColorStop(0,"rgba(255,240,214,"+(.95*meteor.life)+")");
      g.addColorStop(1,"rgba(255,126,182,0)");
      ctx.strokeStyle=g;ctx.lineWidth=2.2;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(meteor.x,meteor.y);
      ctx.lineTo(meteor.x-meteor.vx*16,meteor.y-meteor.vy*16);ctx.stroke();
      if(meteor.life<=0||meteor.x<-80)meteor=null;
    }
  }
  requestAnimationFrame(frame);
})();

/* Hero 月相碎片與十二色星塵：緩緩上升，如少女們一躍而起 */
(function(){
  var box=document.getElementById("moondust");if(!box||REDUCED)return;
  var n=window.innerWidth<640?14:26,html="";
  for(var i=0;i<n;i++){
    var kind=i%5===0?"moon":(i%5===2?"spark":"grain");
    var s=kind==="moon"?12+Math.random()*9:(kind==="spark"?10+Math.random()*9:3+Math.random()*3.5);
    var o=kind==="grain"?.55+Math.random()*.4:.75+Math.random()*.25;
    html+='<span class="dust '+kind+'" style="--x:'+(Math.random()*98)+'%;--s:'+s.toFixed(1)+'px;--d:'+(15+Math.random()*13)+'s;--delay:'+(-Math.random()*24)+'s;--sway:'+((Math.random()*7-3.5).toFixed(1))+'vw;--rot:'+Math.round(Math.random()*360)+'deg;--o:'+o.toFixed(2)+';--c:'+MEMBERS[i%12].c+'"></span>';
  }
  box.innerHTML=html;
})();


/* ===== 旋轉紙環渲染器：扭轉的紙帶（致敬 dlrowehtanool 的 Mobius 頁） ===== */
function hexRGB(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];}
var PAPER_PAL=MEMBERS.map(function(m){return hexRGB(m.c);});
function paperColor(u,front,bright){
  var f=((u/(Math.PI*2))%1+1)%1*12,i=Math.floor(f)%12,j=(i+1)%12,t=f-Math.floor(f);
  var c=[0,1,2].map(function(k){return PAPER_PAL[i][k]+(PAPER_PAL[j][k]-PAPER_PAL[i][k])*t;});
  var base=front?[255,248,238]:[42,27,94],mix=front?.76:.52;
  var rgb=c.map(function(v,k){return Math.round((v*(1-mix)+base[k]*mix)*bright);});
  return "rgb("+rgb[0]+","+rgb[1]+","+rgb[2]+")";
}
function drawPaperBand(ctx,cx,cy,rx,ry,tilt,width,phase,opts){
  opts=opts||{};
  var N=168,cosT=Math.cos(tilt),sinT=Math.sin(tilt),pts=[];
  for(var i=0;i<=N;i++){
    var u=i/N*Math.PI*2,ex=Math.cos(u)*rx,ey=Math.sin(u)*ry;
    var dx=ex*cosT-ey*sinT,dy=ex*sinT+ey*cosT;
    var nx=Math.cos(u)/rx,ny=Math.sin(u)/ry,nl=Math.hypot(nx,ny);nx/=nl;ny/=nl;
    var rnx=nx*cosT-ny*sinT,rny=nx*sinT+ny*cosT;
    var theta=u/2+phase,half=width/2*Math.cos(theta);
    pts.push({u:u,x:cx+dx,y:cy+dy,dx:dx,dy:dy,ax:cx+dx+rnx*half,ay:cy+dy+rny*half,
      bx:cx+dx-rnx*half,by:cy+dy-rny*half,half:half,theta:theta,sin:Math.sin(u)});
  }
  function segAlpha(p){
    var a=p.sin<0?.52:.97;
    if(opts.moonR&&p.sin<0){
      var d2=(p.dx*p.dx+p.dy*p.dy)/(opts.moonR*opts.moonR);
      if(d2<1.2)a*=.05+.55*Math.min(1,d2);
    }
    return a;
  }
  function drawSeg(i,shadow){
    var p=pts[i],q=pts[i+1],oy=shadow?width*.38:0;
    ctx.beginPath();
    ctx.moveTo(p.ax,p.ay+oy);ctx.lineTo(q.ax,q.ay+oy);ctx.lineTo(q.bx,q.by+oy);ctx.lineTo(p.bx,p.by+oy);
    ctx.closePath();
    if(shadow){ctx.fillStyle="rgba(5,2,20,"+(segAlpha(p)*.30)+")";ctx.fill();return;}
    var front=Math.cos(p.theta)>=0;
    var bright=.68+.32*Math.abs(Math.cos(p.theta));
    ctx.globalAlpha=segAlpha(p);
    ctx.fillStyle=paperColor(p.u,front,bright);
    ctx.fill();
    /* 紙纖維與斑點 */
    if(Math.abs(p.half)>5){
      ctx.globalAlpha=segAlpha(p)*.5;
      ctx.strokeStyle=front?"rgba(150,110,70,.35)":"rgba(255,240,220,.28)";
      ctx.lineWidth=.7;
      var v1=.28+((Math.sin(i*127.1)*.5+.5)*.4);
      ctx.beginPath();
      ctx.moveTo(p.ax+(p.bx-p.ax)*v1,p.ay+(p.by-p.ay)*v1);
      ctx.lineTo(q.ax+(q.bx-q.ax)*v1,q.ay+(q.by-q.ay)*v1);
      ctx.stroke();
      ctx.fillStyle=front?"rgba(120,85,50,.30)":"rgba(255,255,255,.25)";
      var v2=.15+((Math.sin(i*311.7)*.5+.5)*.7);
      ctx.beginPath();
      ctx.arc(p.ax+(p.bx-p.ax)*v2,p.ay+(p.by-p.ay)*v2,.9,0,6.29);ctx.fill();
    }
    /* 紙邊 */
    ctx.globalAlpha=segAlpha(p)*.9;
    ctx.strokeStyle=front?"rgba(255,246,224,.95)":"rgba(196,181,253,.9)";
    ctx.lineWidth=1.3;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(p.ax,p.ay);ctx.lineTo(q.ax,q.ay);ctx.stroke();
    ctx.beginPath();ctx.moveTo(p.bx,p.by);ctx.lineTo(q.bx,q.by);ctx.stroke();
    /* 扭轉摺痕 */
    if(Math.cos(p.theta)*Math.cos(q.theta)<0){
      ctx.globalAlpha=segAlpha(p);
      ctx.strokeStyle="rgba(255,233,196,.95)";ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(p.ax,p.ay);ctx.lineTo(p.bx,p.by);ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
  var order=[];
  for(var i=0;i<N;i++)order.push(i);
  order.sort(function(a,b){return pts[a].sin-pts[b].sin;});
  order.forEach(function(i){drawSeg(i,true);});
  order.forEach(function(i){drawSeg(i,false);});
  if(opts.stars){
    [opts.stars,opts.stars+Math.PI].forEach(function(uu,k){
      var u=((uu%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
      var ex=Math.cos(u)*rx,ey=Math.sin(u)*ry;
      var x=cx+ex*cosT-ey*sinT,y=cy+ex*sinT+ey*cosT;
      var r=k?4.5:7;
      var g=ctx.createRadialGradient(x,y,0,x,y,r*3.4);
      g.addColorStop(0,k?"rgba(255,126,182,.95)":"rgba(255,233,196,.98)");
      g.addColorStop(.35,k?"rgba(255,126,182,.45)":"rgba(245,201,123,.5)");
      g.addColorStop(1,"rgba(255,233,196,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3.4,0,6.29);ctx.fill();
      ctx.fillStyle="#fff8ea";ctx.beginPath();ctx.arc(x,y,r*.55,0,6.29);ctx.fill();
    });
  }
}
function fitCanvas(cv){
  var dpr=Math.min(window.devicePixelRatio||1,1.6);
  var w=cv.clientWidth,h=cv.clientHeight;
  if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){
    cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
  }
  var ctx=cv.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);
  return {ctx:ctx,w:w,h:h};
}
/* 莫比烏斯紙環（世界觀一節） */
(function(){
  var cv=document.getElementById("mobiusPaper");if(!cv)return;
  var phase=.7,last=performance.now(),visible=true;
  function draw(){
    var f=fitCanvas(cv);if(!f.w)return;
    f.ctx.clearRect(0,0,f.w,f.h);
    drawPaperBand(f.ctx,f.w/2,f.h/2,Math.min(f.w*.40,430),f.h*.335,-6*Math.PI/180,
      Math.max(26,Math.min(46,f.h*.17)),phase,{stars:phase*1.35});
  }
  function loop(now){
    requestAnimationFrame(loop);
    var dt=Math.min(now-last,80);last=now;
    if(document.hidden||!visible)return;
    phase+=dt*(Math.PI*2/17000);
    draw();
  }
  draw();
  if(!REDUCED){
    if("IntersectionObserver" in window)
      new IntersectionObserver(function(es){visible=es[0].isIntersecting;last=performance.now();if(visible)draw();}).observe(cv);
    requestAnimationFrame(loop);
  }
  window.addEventListener("resize",draw);
})();

/* Hero 十二星球：沿旋轉紙環繞月運行，遠側沉入月後，近側放大，halo 呼吸 */
(function(){
  var box=document.getElementById("heroPlanets");if(!box)return;
  var hero=box.parentElement;
  var paper=document.createElement("canvas");paper.id="paperRing";paper.setAttribute("aria-hidden","true");box.appendChild(paper);
  var orbs=MEMBERS.map(function(m,i){
    var d=document.createElement("div");d.className="hplanet";
    d.style.setProperty("--mc",m.c);
    d.innerHTML='<i style="--hd:'+(i*0.43)+'s"></i>';
    box.appendChild(d);
    return {el:d,phase:(i/12)*Math.PI*2-Math.PI/2};
  });
  var TILT=-9*Math.PI/180,cosT=Math.cos(TILT),sinT=Math.sin(TILT);
  var visible=true,angle=0,phase=.7,last=performance.now();
  function place(){
    var w=hero.clientWidth,h=hero.clientHeight;
    var rx=Math.min(Math.max(w*.40,h*.34),620),ry=rx*.46;
    var moonR=h*.205;
    var f=fitCanvas(paper);
    if(f.w){f.ctx.clearRect(0,0,f.w,f.h);
      drawPaperBand(f.ctx,w/2,h*.335,rx,ry,TILT,Math.max(18,Math.min(36,rx*.075)),phase,{moonR:moonR});}
    orbs.forEach(function(o){
      var a=o.phase+angle,s=Math.sin(a);
      var ex=Math.cos(a)*rx,ey=s*ry;
      var dx=ex*cosT-ey*sinT,dy=ex*sinT+ey*cosT;
      var depth=(s+1)/2,scale=.72+depth*.5,op=.55+depth*.45;
      if(s<0){var d2=(dx*dx+dy*dy)/(moonR*moonR);if(d2<1)op*=.12+.55*d2;}
      o.el.style.transform="translate("+dx.toFixed(1)+"px,"+dy.toFixed(1)+"px) scale("+scale.toFixed(3)+")";
      o.el.style.opacity=op.toFixed(3);
    });
  }
  function loop(now){
    requestAnimationFrame(loop);
    var dt=Math.min(now-last,80);last=now;
    if(document.hidden||!visible)return;
    angle+=dt*(Math.PI*2/95000);
    phase+=dt*(Math.PI*2/21000);
    place();
  }
  place();
  if(!REDUCED){
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(es){visible=es[0].isIntersecting;last=performance.now();}).observe(hero);
    }
    requestAnimationFrame(loop);
  }
  window.addEventListener("resize",place);
})();

/* 捲動：進度條 + Hero 視差 + 時間線光軌 */
(function(){
  var bar=document.getElementById("progress"),inner=document.querySelector(".hero-inner"),tlEl=document.getElementById("tl");
  var tlBar=document.createElement("div");tlBar.id="tlBar";tlBar.setAttribute("aria-hidden","true");
  if(tlEl)tlEl.appendChild(tlBar);
  var ticking=false;
  function update(){
    ticking=false;
    var y=window.scrollY||0,max=document.documentElement.scrollHeight-window.innerHeight;
    if(bar)bar.style.width=(max>0?(y/max*100):0)+"%";
    if(inner&&!REDUCED&&y<window.innerHeight){
      inner.style.transform="translateY("+(y*.16)+"px)";
      inner.style.opacity=Math.max(0,1-y/(window.innerHeight*.92));
    }
    if(tlEl){
      var r=tlEl.getBoundingClientRect();
      var p=(window.innerHeight*.68-r.top)/r.height;
      p=Math.max(0,Math.min(1,p));
      tlBar.style.height=(p*100)+"%";
    }
  }
  window.addEventListener("scroll",function(){
    if(!ticking){ticking=true;requestAnimationFrame(update);}
  },{passive:true});
  window.addEventListener("resize",update);
  update();
})();

/* 十二星球軌道舞台：軌道整體縮小並居中，半徑依畫布寬高與標籤實測寬度留邊
   （左右至少容得下最寬標籤的一半＋邊距，上下容得下標籤與底部說明牌），
   星球與標籤在任何角度都不出畫布；標籤平時不顯示，懸停（或觸控點按）
   哪顆星球才顯現哪顆的名字、移出即消失，星球照常轉動不暫停，
   位置仍走多方向候選位避讓排布 */
(function(){
  var stage=document.getElementById("stage");if(!stage)return;
  var rings=stage.querySelectorAll(".ring"),moon=stage.querySelector(".stage-moon");
  var capEl=document.getElementById("stageCap");
  var planets=MEMBERS.map(function(m,i){
    var b=document.createElement("button");
    b.className="planet";b.style.setProperty("--mc",m.c);
    b.setAttribute("aria-label","查看 "+m.n+" 的圖鑑");
    b.innerHTML='<span class="porb"></span>';
    b.addEventListener("click",function(){showMember(i);});
    var lab=document.createElement("span");
    lab.className="plabel";lab.setAttribute("data-no-i18n","");lab.setAttribute("aria-hidden","true");
    lab.style.setProperty("--mc",m.c);lab.textContent=m.n;
    b.addEventListener("pointerenter",function(){lab.classList.add("hot");});
    b.addEventListener("pointerleave",function(){lab.classList.remove("hot");});
    /* 觸控沒有懸停：點按哪顆就把哪顆的名字留住顯示，
       點按另一顆換過去，點按舞台空白處收起（見下方 stage pointerdown） */
    b.addEventListener("pointerdown",function(e){
      if(e.pointerType==="touch"||e.pointerType==="pen"){
        planets.forEach(function(q){q.lab.classList.remove("show");});
        lab.classList.add("show");
      }
    });
    b.addEventListener("focus",function(){lab.classList.add("hot");});
    b.addEventListener("blur",function(){lab.classList.remove("hot");});
    stage.appendChild(b);stage.appendChild(lab);
    return {el:b,lab:lab,ring:i%3,phase:(i/12)*Math.PI*2+(i%3)*.7,
      x:0,y:0,lw:56,lh:19,dispCi:0,prevCand:0,fadeUntil:0};
  });
  var RATIO=[.46,.73,1],SPEED=[.000096,-.000066,.000045],init=false;
  var moonR=44,capH=40,maxLabHalf=34,lastW=0,lastH=0;
  function measure(){
    maxLabHalf=0;
    planets.forEach(function(p){
      p.lw=p.lab.offsetWidth||56;p.lh=p.lab.offsetHeight||19;
      if(p.lw/2>maxLabHalf)maxLabHalf=p.lw/2;
    });
    if(moon)moonR=(moon.offsetWidth||88)/2;
    if(capEl)capH=capEl.offsetHeight||40;
  }
  measure();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){measure();lastW=0;place(performance.now());});
  var stageVisible=true,visPausedAt=0;
  stage.addEventListener("pointerdown",function(e){
    if(!e.target.closest(".planet"))
      planets.forEach(function(p){p.lab.classList.remove("show");});
  });
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){
      stageVisible=es[0].isIntersecting;
    },{threshold:0}).observe(stage);
  }
  var t0=performance.now(),pauseTotal=0;
  /* 標籤候選位：16 個方向 × 兩圈距離，偏移依標籤半寬縮放，
     使標籤盒不壓住自己的星球；上方最近圈優先 */
  function candOff(p){
    var hw=p.lw/2,out=[];
    for(var k=0;k<16;k++){
      var a=-Math.PI/2+k*Math.PI/8;
      var dx=Math.cos(a)*(hw+15),dy=Math.sin(a)*27;
      out.push([dx,dy,k===0?0:(dy<0?5:9)]);
    }
    for(var k2=0;k2<16;k2++){
      var a2=-Math.PI/2+k2*Math.PI/8;
      out.push([Math.cos(a2)*(hw+15)*1.55,Math.sin(a2)*27*1.7,16]);
    }
    out.push([0,-58,20],[0,58,22]);
    return out;
  }
  function place(now){
    var w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    if(w!==lastW||h!==lastH){lastW=w;lastH=h;measure();}
    /* 安全矩形：星球中心只能在這裡面移動。
       左右留最寬標籤半寬＋14，星球在最左／最右時標籤置於其上／下仍完整入畫；
       上留標籤高度，下留標籤＋底部說明牌。軌道以安全矩形中心為圓心。 */
    var padX=Math.ceil(maxLabHalf)+14,padTop=50,padBottom=capH+56;
    var cx=w/2,cy=(padTop+(h-padBottom))/2;
    /* 縱半徑封頂不超過橫半徑：窄畫面（手機）上軌道收成正圓，
       不被畫布高度縱向拉長；寬畫面本來縱半徑就較小，不受影響 */
    var maxRx=Math.max(56,w/2-padX);
    var maxRy=Math.min(maxRx,Math.max(56,(h-padTop-padBottom)/2));
    rings.forEach(function(r,i){
      r.style.width=(maxRx*RATIO[i]*2)+"px";r.style.height=(maxRy*RATIO[i]*2)+"px";
      r.style.left=cx+"px";r.style.top=cy+"px";
    });
    if(moon){moon.style.left=cx+"px";moon.style.top=cy+"px";}
    var t=REDUCED?0:(now-t0-pauseTotal);
    planets.forEach(function(p){
      var rx=maxRx*RATIO[p.ring],ry=maxRy*RATIO[p.ring];
      var a=p.phase+t*SPEED[p.ring];
      p.x=cx+Math.cos(a)*rx;p.y=cy+Math.sin(a)*ry;
      var depth=(Math.sin(a)+1)/2;
      p.el.style.transform="translate("+p.x+"px,"+p.y+"px)";
      p.el.style.setProperty("--ps",(.78+depth*.42).toFixed(3));
      var on=p.el.classList.contains("on");
      p.el.style.zIndex=on?5:(depth>.5?4:2);
      p.el.style.opacity=.72+depth*.28;
      p.lab.classList.toggle("on",on);
    });
    function clampL(p,x,y){
      return [Math.max(6+p.lw/2,Math.min(w-6-p.lw/2,x)),
              Math.max(6+p.lh/2,Math.min(h-capH-20-p.lh/2,y))];
    }
    var offs=planets.map(candOff),NC=offs[0].length;
    var dispPos=planets.map(function(p,i){
      var o=offs[i][p.dispCi];return clampL(p,p.x+o[0],p.y+o[1]);
    });
    function candCost(i,ci,chosen){
      var p=planets[i],o=offs[i][ci];
      var x=p.x+o[0],y=p.y+o[1],c=clampL(p,x,y);
      var clampPen=Math.hypot(c[0]-x,c[1]-y);x=c[0];y=c[1];
      var score=o[2]+Math.hypot(o[0],o[1])*.3+clampPen*4-(ci===p.prevCand?25:0);
      for(var j=0;j<12;j++){
        if(j===i)continue;
        var q=planets[j],obs=[chosen[j],dispPos[j]];
        for(var k=0;k<2;k++){
          var ob=obs[k];if(!ob)continue;
          var ox=(p.lw+q.lw)/2+7-Math.abs(x-ob[0]);
          var oy=(p.lh+q.lh)/2+7-Math.abs(y-ob[1]);
          if(ox>0&&oy>0)score+=ox*oy*14;
        }
      }
      for(var j2=0;j2<12;j2++){
        var qx=Math.max(x-p.lw/2,Math.min(planets[j2].x,x+p.lw/2));
        var qy=Math.max(y-p.lh/2,Math.min(planets[j2].y,y+p.lh/2));
        var d=Math.hypot(qx-planets[j2].x,qy-planets[j2].y);
        if(d<18)score+=(18-d)*80;
      }
      var mx=Math.max(x-p.lw/2,Math.min(cx,x+p.lw/2));
      var my=Math.max(y-p.lh/2,Math.min(cy,y+p.lh/2));
      var dm=Math.hypot(mx-cx,my-cy);
      if(dm<moonR+3)score+=(moonR+3-dm)*60;
      return {score:score,x:x,y:y};
    }
    var order=planets.map(function(p,i){return i;}).sort(function(a,b){
      function near(i){
        var m=1e9;
        planets.forEach(function(q,j){
          if(j!==i)m=Math.min(m,Math.hypot(q.x-planets[i].x,q.y-planets[i].y));
        });
        return m;
      }
      return near(a)-near(b);
    });
    var chosen=new Array(12).fill(null),chosenCi=new Array(12).fill(0);
    order.forEach(function(i){
      var best=null,bc=0;
      for(var ci=0;ci<NC;ci++){
        var r=candCost(i,ci,chosen);
        if(!best||r.score<best.score){best=r;bc=ci;}
      }
      chosen[i]=[best.x,best.y];chosenCi[i]=bc;
    });
    for(var pass=0;pass<4;pass++)order.forEach(function(i){
      var best=candCost(i,chosenCi[i],chosen),bc=chosenCi[i];
      for(var ci=0;ci<NC;ci++){
        var r=candCost(i,ci,chosen);
        if(r.score<best.score-.01){best=r;bc=ci;}
      }
      chosen[i]=[best.x,best.y];chosenCi[i]=bc;
    });
    planets.forEach(function(p,i){
      p.prevCand=chosenCi[i];
      p.dispCi=chosenCi[i];
      var o=offs[i][p.dispCi],pos=clampL(p,p.x+o[0],p.y+o[1]);
      p.lab.style.transform="translate("+pos[0]+"px,"+pos[1]+"px) translate(-50%,-50%)";
    });
    init=true;
  }
  function loop(now){
    requestAnimationFrame(loop);
    if(document.hidden)return;
    if(!stageVisible){if(!visPausedAt)visPausedAt=now;return;}
    if(visPausedAt){pauseTotal+=now-visPausedAt;visPausedAt=0;}
    place(now);
  }
  place(performance.now());
  requestAnimationFrame(function(){lastW=0;place(performance.now());});
  if(!REDUCED)requestAnimationFrame(loop);
  /* 畫布尺寸一變（旋轉、視窗縮放、字體載入後重排）立刻按新尺寸重排，
     不沿用舊寬度算出的軌道 */
  function relayout(){lastW=0;place(performance.now());}
  window.addEventListener("resize",relayout);
  window.addEventListener("orientationchange",relayout);
  window.addEventListener("load",relayout);
  if("ResizeObserver" in window)new ResizeObserver(relayout).observe(stage);
})();


/* ===== 成員現況：十二人路線 ===== */
var ROUTES=[
 {path:"ARTMS · MODHAUS",works:"Solo 單曲《K》與〈Algorithm〉（2023）、〈sAvioR〉（2025），同時是 ARTMS 的成員，參與《DALL》《Club Icarus》《Hyper-Ego》。"},
 {path:"Loossemble → Triangle ENM（自營）",works:"Solo 單曲〈Thank You〉（2024），參與企劃組合 TDYA 的〈Keep The Light〉（2025）；2026 年以樂團 LATENCY 鼓手出道，同年 5 月因健康因素離隊，現以自營公司活動。"},
 {path:"ARTMS · MODHAUS",works:"ARTMS 成員。Solo 單曲有〈Plastic Candy〉〈Fragile Eyes〉〈Love Poison〉〈Again〉〈Afterglow〉；2026 年肩部手術休養期間，仍以旁白參與《Hyper-Ego》。"},
 {path:"Loossemble → MUMW",works:"獨立單曲〈Dancing in the Dark〉（2025）之後，2026 年以「YeoJin (L∞na)」之名發行《Lv1》《Lv2》；十周年見面會 Dear My BOO 在 2027 年 1 月舉行。"},
 {path:"Loossemble → 獨立",works:"參與 Loossemble 的三張 EP。解約後暫未公開新的音樂計劃，生活低調。"},
 {path:"ODD EYE CIRCLE · ARTMS · MODHAUS",works:"2023 年與 JinSoul、Choerry 以 ODD EYE CIRCLE 回歸《Version Up》，隨後成為 ARTMS 成員；Solo 單曲〈Can You Entertain?〉在 2025 年發行。"},
 {path:"ODD EYE CIRCLE · ARTMS · MODHAUS",works:"ODD EYE CIRCLE 與 ARTMS 的成員。2025 年的 Solo 單曲〈Ring of Chaos〉是 OEC 三人 Solo 企劃的一部分。"},
 {path:"ODD EYE CIRCLE · ARTMS · MODHAUS",works:"先以 ODD EYE CIRCLE 回歸，再加入 ARTMS。2025 年發行 Solo 單曲〈Pressure〉。"},
 {path:"Solo · Paix Per Mil",works:"Solo 出道後陸續發行 EP《LOOP》《I Did》《Soft Error》《NAIL》與《Cute & Anxiety》，並多次赴歐洲與美洲巡演。"},
 {path:"Solo · ATRP → Chu Entertainment",works:"離開原公司後簽約 ATRP，成為公司首位藝人，以迷你專輯《Howl》Solo 出道；之後發行《Strawberry Rush》《Only Cry in the Rain》與正規專輯《XO, My Cyberlove》，也參與戲劇與綜藝。2026 年成立自己的公司 Chu Entertainment，年底發行聖誕單曲〈Christmas Tree〉。"},
 {path:"Loossemble → PLFIL",works:"參與 Loossemble 的三張 EP。2026 年 1 月簽約 PLFIL，計劃展開音樂、演技與全球活動。"},
 {path:"Loossemble → 低調生活",works:"以本名 HyeJu 參與 Loossemble 的三張 EP。解約後暫未公開新的音樂計劃。"}
];
document.getElementById("routes").innerHTML=MEMBERS.map(function(m,i){
  return '<article class="route reveal" style="--mc:'+m.c+';transition-delay:'+((i%3)*0.1)+'s">'
    +phHTML(ROUTE_IMG[i],m.n+" MV")
    +'<div class="r-head"><div class="orb"></div><div class="r-name">'+m.n+'<small>'+m.kr+'</small></div></div><div class="r-path">'+ROUTES[i].path+'</div><p class="r-works">'+ROUTES[i].works+'</p></article>';
}).join("");
document.querySelectorAll("#routes .reveal").forEach(observeReveal);sweepReveal();


/* ===== 收藏牆 ===== */
var CTYPE={mv:"MV",stage:"舞台",material:"物料"};
var COLLECTION=[
 {t:"mv",title:"LOONA《Butterfly》MV",sub:"2019 · [X X]",note:"副歌段落把鏡頭切給世界各地的女孩，她們在各自的城市跳同一支舞。許多人是從這支 MV 認識 LOONA 的。",c:"#a78bfa",link:"https://www.youtube.com/watch?v=XEOCbFJjRw0"},
 {t:"mv",title:"LOONA《Hi High》MV",sub:"2018 · [+ +] 完整體出道",note:"完整體出道主打。校服造型與奔跑的畫面，是許多人對 LOONA 的第一印象。",c:"#ff7eb6",link:"https://www.youtube.com/watch?v=846cjX0ZTrk"},
 {t:"stage",title:"Queendom 2 決賽〈POSE〉",sub:"2022 · Mnet",note:"Queendom 2 決賽舞台，數位分數第一，最終拿到亞軍。她們以反派造型登場，是節目裡最常被重看的舞台之一。",c:"#f5c97b",link:"https://www.youtube.com/embed/91-yYCEPpKI"},
 {t:"mv",title:"LOONA《favOriTe》MV",sub:"2018 · 首支十二人單曲",note:"完整體先行單曲，制服造型配上整齊的刀群舞。出道前先用這支 MV 讓十二個人同框。",c:"#7cc4ff",link:"https://www.youtube.com/watch?v=AFJPFfnzZ7w"},
 {t:"mv",title:"LOONA《PTT (Paint The Town)》MV",sub:"2021 · [&]",note:"HaSeul 回歸後的第一張完整體專輯主打，也是 LOONA 播放量最高的 MV。",c:"#e8344a",link:"https://www.youtube.com/watch?v=_EEo-iE5u_A"},
 {t:"stage",title:"Queendom 2〈Butterfly〉重編舞台",sub:"2022 · FANtastic Queendom",note:"FANtastic Queendom 的粉絲票選舞台，把〈Butterfly〉的編舞擴編重排。",c:"#9b5de5",link:"https://www.youtube.com/embed/aXaHB4gGAys"},
 {t:"mv",title:"ODD EYE CIRCLE《Girl Front》MV",sub:"2017 · Mix & Match",note:"在洛杉磯拍攝，陽光與奔跑的畫面。ODD EYE CIRCLE 的出道主打。",c:"#57cc99",link:"https://www.youtube.com/watch?v=tyInv6RWL0Q"},
 {t:"mv",title:"ODD EYE CIRCLE《Sweet Crazy Love》MV",sub:"2017 · Max & Match",note:"改版專輯 Max &amp; Match 的主打，整支 MV 以黑白呈現，與〈Girl Front〉的彩色形成對照。",c:"#c4b5fd",link:"https://www.youtube.com/watch?v=cG7FkoNKBzI"},
 {t:"mv",title:"LOONA yyxy《love4eva》MV",sub:"2018 · beauty&thebeat feat. Grimes",note:"在布達佩斯的學校建築裡拍攝，由 Grimes 參與製作。yyxy 的出道主打。",c:"#ff9ec4",link:"https://www.youtube.com/watch?v=tIWpr3tHzII"},
 {t:"mv",title:"Kim Lip《Eclipse》MV",sub:"2017 · Solo 登場",note:"以日蝕為題的 Solo 登場曲。MV 裡 Kim Lip 的左眼亮起異色瞳，中間地帶的故事從這裡開始。",c:"#e8344a",link:"https://www.youtube.com/watch?v=_qJEoSa3Ie0"},
 {t:"mv",title:"JinSoul《Singing in the Rain》MV",sub:"2017 · Solo 登場",note:"JinSoul 在雨與水族箱之間歌唱，藍色鬥魚在畫面裡游動。她的代表色與動物都在這支 MV 裡。",c:"#3b82f6",link:"https://www.youtube.com/watch?v=RWeyOyY_puQ"},
 {t:"mv",title:"Choerry《Love Cherry Motion》MV",sub:"2017 · Solo 登場",note:"Choerry 咬下櫻桃，穿過鏡子去另一個世界；紫色調的畫面是這支 MV 的標誌。",c:"#9b5de5",link:"https://www.youtube.com/watch?v=VBbeuXW8Nko"},
 {t:"mv",title:"Chuu《Heart Attack》MV",sub:"2017 · Solo 登場",note:"Chuu 整支 MV 都在追逐 Yves，喜劇感十足，結尾卻落在雪地裡。LOONA 播放量最高的個人 MV 之一。",c:"#ffb59e",link:"https://www.youtube.com/watch?v=BVVfMFS3mgc"},
 {t:"mv",title:"Olivia Hye《Egoist》MV",sub:"2018 · 第十二位登場",note:"最後一位成員的登場曲，JinSoul 參與合唱。她公開之後，十二個人到齊。",c:"#c0c6d4",link:"https://www.youtube.com/watch?v=UkY8HvgvBJ8"},
 {t:"material",img:"AFJPFfnzZ7w",title:"LOONA TV",sub:"2016–2022 · 數百集幕後",note:"幕後花絮系列，記錄各地拍攝的日常與成員相處的樣子，累積了數百集。",c:"#7ee2a8"},
 {t:"material",img:"846cjX0ZTrk",title:"「Stan LOONA」",sub:"2017–2018 · 粉絲文化名梗",note:"國際粉絲在完整體出道前就把這句話刷遍社群，後來成了 K-pop 粉絲文化裡常被提起的梗。",c:"#ffd23e"},
 {t:"material",img:"4K4b9Z9lSwc",title:"LOONA 1/3《Love & Live》時期物料",sub:"2017 · 地球小分隊",note:"LOONA 1/3 時期在巴黎、東京、冰島與香港拍下的物料，記錄地球小分隊的日常。",c:"#57cc99"}
];
function esc(s){return String(s).replace(/[&<>"']/g,function(ch){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];});}
var wall=document.getElementById("wall");
var KNOWN_IMG={};
EVENTS.forEach(function(e){(e.mv||[]).forEach(function(m){var v=ytId(m[1]);if(v)KNOWN_IMG[v]=1;});});
COLLECTION.forEach(function(it){var v=ytId(it.link);if(v)KNOWN_IMG[v]=1;if(it.img)KNOWN_IMG[it.img]=1;});
function pinHTML(item,i){
  var link=item.link?'<a class="open" href="'+esc(item.link)+'" target="_blank" rel="noopener">打開收藏 ↗</a>':"";
  var vid=item.img||ytId(item.link);
  var img=phHTML(vid&&KNOWN_IMG[vid]?vid:"",item.title.replace(/[《》「」]/g," "));
  return '<article class="pin" data-t="'+item.t+'" style="--cc:'+item.c+';--pd:'+((i%6)*0.08)+'s">'
   +img+'<span class="ptype">'+CTYPE[item.t]+'</span><h3>'+esc(item.title)+'</h3>'
   +(item.sub?'<div class="psub">'+esc(item.sub)+'</div>':"")
   +(item.note?'<p>'+esc(item.note)+'</p>':"")+link+'</article>';
}
function renderWall(){wall.innerHTML=COLLECTION.map(pinHTML).join("");}
renderWall();
document.querySelectorAll(".cfilter").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll(".cfilter").forEach(function(x){x.classList.remove("on");});
    b.classList.add("on");
    var f=b.getAttribute("data-cf");
    wall.querySelectorAll(".pin").forEach(function(el){
      el.classList.toggle("hide",!(f==="all"||el.getAttribute("data-t")===f));
    });
  });
});
var PIN_COLORS=["#ff7eb6","#a78bfa","#7cc4ff","#f5c97b","#7ee2a8","#ff9ec4"];
document.getElementById("addForm").addEventListener("submit",function(e){
  e.preventDefault();
  var title=document.getElementById("fTitle").value.trim();
  if(!title)return;
  var link=document.getElementById("fLink").value.trim();
  if(link&&!/^https?:\/\//i.test(link))link="";
  COLLECTION.unshift({
    t:document.getElementById("fType").value,title:title,sub:"Orbit 新釘上的收藏",
    note:document.getElementById("fNote").value.trim(),
    c:PIN_COLORS[Math.floor(Math.random()*PIN_COLORS.length)],link:link||undefined
  });
  renderWall();
  document.querySelector('.cfilter[data-cf="all"]').click();
  e.target.reset();
  document.getElementById("addMsg").textContent="釘好了 ✦ 它已經在牆上了。";
});
document.getElementById("copyList").addEventListener("click",function(){
  var tr=window.__i18nTr||function(s){return s;};
  var text=tr("LOONA Space 收藏牆")+"\n"+COLLECTION.map(function(it){
    return "【"+tr(CTYPE[it.t])+"】"+it.title+(it.sub?"（"+tr(it.sub)+"）":"")+(it.link?" "+it.link:"")+(it.note?" — "+tr(it.note):"");
  }).join("\n");
  var msg=document.getElementById("addMsg");
  function done(){msg.textContent="清單複製好了，可以分享給其他 Orbit ✦";}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done,function(){msg.textContent="複製失敗，請再試一次。";});
  }else{
    var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);
    ta.select();try{document.execCommand("copy");done();}catch(err){msg.textContent="複製失敗，請再試一次。";}
    document.body.removeChild(ta);
  }
});

/* 出道照片圖廊：點擊放大 */
(function(){
  var lb=document.getElementById("lightbox");
  if(!lb)return;
  var img=document.getElementById("lbImg"),cap=document.getElementById("lbCap"),closeBtn=document.getElementById("lbClose");
  var lastFocus=null;
  function open(btn){
    lastFocus=btn;
    img.src=btn.getAttribute("data-full");
    var im=btn.querySelector("img");
    img.alt=im?im.alt:"";
    var card=btn.closest(".concept-card"),part=btn.closest(".site-part"),gif=btn.closest(".gif-card");
    var parts=[];
    if(card){var h=card.querySelector("h4");if(h)parts.push(h.textContent.trim());}
    if(part){var dm=part.querySelector(".domain");if(dm)parts.push(dm.textContent.trim());}
    if(gif){var b=gif.querySelector("figcaption b");if(b)parts.push(b.textContent.trim());}
    cap.textContent=parts.join(" · ");
    lb.hidden=false;
    document.body.style.overflow="hidden";
    closeBtn.focus();
  }
  function close(){
    lb.hidden=true;
    img.removeAttribute("src");
    document.body.style.overflow="";
    if(lastFocus)lastFocus.focus();
  }
  document.querySelectorAll(".concept-thumb,.gif-thumb").forEach(function(btn){
    btn.addEventListener("click",function(){open(btn);});
  });
  closeBtn.addEventListener("click",close);
  lb.addEventListener("click",function(e){if(e.target===lb)close();});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!lb.hidden)close();});
})();
