var DC={earth:"#7ee2a8",middle:"#7cc4ff",eden:"#ff9ec4",union:"#f5c97b",reality:"#c4b5fd"};
var TAG={earth:"地球 · 1/3",middle:"中間地帶 · OEC",eden:"伊甸園 · yyxy",union:"十二人",reality:"現實軌道"};

var CHAPTERS=[
 {w:"earth",no:"CHAPTER I",t:"黑白世界有了顏色 — 地球",p:"故事從 HeeJin 開始。粉絲理論裡她是 LOONAVERSE 的創造者：世界原本只有黑白，她想要顏色，卻發現一個人做不到，於是三原色誕生，其他少女也一個接一個出現。"},
 {w:"middle",no:"CHAPTER II",t:"異色瞳的信使 — 中間地帶",p:"Kim Lip、JinSoul 與 Choerry 住在地球與宇宙之間，異色瞳讓她們能穿越維度。故事裡她們的任務，是把散落在各個世界的少女找回來。"},
 {w:"eden",no:"CHAPTER III",t:"伊甸園的少女們",p:"環的另一面是樂園。住在裡面的少女開始渴望樂園之外的東西——愛、自我、自由，於是一個接一個離開，走向地球，也走向彼此。"},
 {w:"union",no:"CHAPTER IV",t:"十二人在同一片天空下",p:"2018 年 8 月，1/3 遇見 OEC，再與 yyxy 匯合，十二個人在〈Hi High〉裡一起起跳。隔年的〈Butterfly〉把鏡頭交給世界各地的女孩。"},
 {w:"reality",no:"EPILOGUE",t:"現實軌道",p:"2022 年底起，合約糾紛讓成員陸續離開原公司。她們後來組成 ARTMS 與 Loossemble，也各自 Solo 出道，活動之餘常在彼此的節目與舞台上相聚。這一章寫到 2026 年 12 月。"}
];

var EVENTS=[
 {ch:0,d:"2016.10.05",w:"earth",t:'HeeJin 登場 <span class="song">ViViD</span>',p:"MV 在巴黎拍攝，畫面從黑白開始，隨著她的歌聲染上顏色，是整個 LOONAVERSE 的創世畫面。她的代表色是鮮粉紅，代表動物是兔子。"},
 {d:"2016.11.17",w:"earth",t:'HyunJin 登場 <span class="song">Around You</span>',p:"三原色之黃，MV 在東京拍攝，她在街景裡暗戀著某個人。粉絲理論裡，她原本住在中間地帶，為了 HeeJin 來到地球，打破了那邊的平衡。"},
 {d:"2016.12.15",w:"earth",t:'HaSeul 登場 <span class="song">Let Me In</span>',p:"代表色綠色、動物白鳥，後來成為隊長。她在冰島的雪原與飛機殘骸間歌唱；粉絲理論說她窺見了世界的真相，因而「迷失」。"},
 {d:"2017.01.16",w:"earth",t:'YeoJin 登場 <span class="song">Kiss Later</span>',p:"橙色、青蛙，團裡最小的妹妹。因為年紀太小沒有加入 1/3，成為那道「/」；故事裡她在森林中迷路，是第一個失蹤的人。"},
 {d:"2017.03.13",w:"earth",t:'LOONA 1/3 出道 <span class="song">Love &amp; Live</span>',p:"LOONA 的第一個小分隊。主打〈지금, 좋아해〉唱的是日常與初戀，MV 在巴黎、東京、冰島與香港取景。"},
 {d:"2017.04.17",w:"earth",t:'ViVi 登場 <span class="song">Everyday I Love You</span>',p:"淡玫瑰色、小鹿，來自香港。粉絲理論說她被邪惡污染，變成了仿生人。十天後 1/3 發行改版專輯 Love &amp; Evil，地球的故事開始出現陰影。"},
 {ch:1,d:"2017.05.23",w:"middle",t:'Kim Lip 登場 <span class="song">Eclipse</span>',p:"三原色之紅，代表動物是貓頭鷹。〈Eclipse〉以日蝕為題，她的左眼在 MV 裡亮起異色瞳，中間地帶的故事從這裡開始。"},
 {d:"2017.06.26",w:"middle",t:'JinSoul 登場 <span class="song">Singing in the Rain</span>',p:"三原色之藍，代表動物是藍色鬥魚。她在雨與水族箱之間歌唱；粉絲理論說她曾被囚禁、沾染邪惡，歸來是為了恢復平衡。"},
 {d:"2017.07.28",w:"middle",t:'Choerry 登場 <span class="song">Love Cherry Motion</span>',p:"紫色、果蝠。MV 裡她咬下櫻桃，穿過鏡子抵達另一個世界；她的異色瞳在右眼，粉絲理論說這是因為她是 HyunJin 的鏡像。"},
 {d:"2017.09.21",w:"middle",t:'ODD EYE CIRCLE 出道 <span class="song">Mix &amp; Match</span>',p:"ODD EYE CIRCLE 出道，主打〈Girl Front〉在洛杉磯拍攝。十月底改版專輯 Max &amp; Match 的〈Sweet Crazy Love〉，畫面回到黑白。"},
 {ch:2,d:"2017.11.28",w:"eden",t:'Yves 登場 <span class="song">new</span>',p:"酒紅色、天鵝，yyxy 的第一位成員。官方文案寫明她離開伊甸園、墜落地球的經過；伊甸園的故事從她開始。"},
 {d:"2017.12.28",w:"eden",t:'Chuu 登場 <span class="song">Heart Attack</span>',p:"蜜桃色、企鵝。MV 裡她整支都在追逐 Yves，像賣火柴的小女孩在雪地裡看見幻象；最後向她伸手的，是來自地球的 HaSeul。"},
 {d:"2018.01.30",w:"eden",t:'Go Won 登場 <span class="song">One &amp; Only</span>',p:"伊甸綠、蝴蝶。她獨自住在樂園深處，看著同伴一個個離開，還在猶豫要不要跟上。"},
 {d:"2018.03.30",w:"eden",t:'Olivia Hye 登場 <span class="song">Egoist</span>',p:"銀色、狼，最後公開的成員。粉絲理論說她是 HeeJin 的影子，也是第一個反叛創造者的人；〈Egoist〉唱的是自我覺醒。她登場之後，十二個人到齊了。"},
 {d:"2018.05.30",w:"eden",t:'LOONA yyxy 出道 <span class="song">beauty&amp;thebeat</span>',p:"yyxy 出道，主打〈love4eva〉由 Grimes 參與製作，MV 在布達佩斯拍攝。樂園的少女們決定一起離開。"},
 {ch:3,d:"2018.08",w:"union",t:'十二人正式出道 <span class="song">[+ +] · Hi High</span>',p:"先行曲〈favOriTe〉之後，完整體專輯 [+ +] 發行，主打〈Hi High〉。從 HeeJin 第一次登場算起，企劃走了將近兩年。"},
 {d:"2019.02.19",w:"union",t:'改版專輯 <span class="song">[X X] · Butterfly</span>',p:"改版專輯 [X X] 的主打。MV 裡世界各地的女孩在各自的城市跟著起舞，蝴蝶效應是這支 MV 的主題。"},
 {d:"2020.02.05",w:"union",t:'第二張迷你專輯 <span class="song">[#] · So What</span>',p:"這張專輯的風格明顯轉強。2020 年 3 月 12 日，〈So What〉拿下她們出道後第一個音樂節目一位。"},
 {d:"2020.10.19",w:"union",t:'第三張迷你專輯 <span class="song">[12:00] · Why Not?</span>',p:"專輯名 [12:00] 指午夜十二點。英文版〈Star〉後來在美國電台播出。"},
 {d:"2021.06.28",w:"union",t:'第四張迷你專輯 <span class="song">[&amp;] · PTT (Paint The Town)</span>',p:"主打歌名 PTT 是 Paint The Town 的縮寫。HaSeul 休養後在這張專輯回歸，十二個人再次齊全。"},
 {d:"2022.06.20",w:"union",t:'夏日特別專輯 <span class="song">Flip That</span>',p:"夏日特別專輯，曲風輕盈夢幻。這是十二人完整體的最後一張韓語專輯。"},
 {ch:4,d:"2022.11",w:"reality",t:"Chuu 被公司除名，成員提起合約訴訟",p:"成員們陸續透過法院解除與 BlockBerry Creative 的合約，LOONA 的完整體活動就此停下。"},
 {d:"2023.07.12",w:"reality",t:'ODD EYE CIRCLE 回歸 <span class="song">Version Up</span>',p:"Kim Lip、JinSoul、Choerry 在 MODHAUS 以 ODD EYE CIRCLE 回歸，發行《Version Up》。這是解約後第一個重新活動的小分隊。"},
 {d:"2023.09.15",w:"reality",t:'Loossemble 出道 <span class="song">Sensitive</span>',p:"HyunJin、ViVi、YeoJin、Go Won 與 HyeJu 組成 Loossemble 出道，主打〈Sensitive〉。"},
 {d:"2023.10.18",w:"reality",t:'Chuu Solo 出道 <span class="song">Howl</span>',p:"離開原公司後，Chuu 在 2023 年 4 月簽約 ATRP，成為公司首位藝人；秋天發行首張迷你專輯《Howl》Solo 出道，主打同名〈Howl〉的 MV 在葡萄牙波爾圖拍攝。發表會上她一度落淚，也說起成員們約定要保留十二個人再同台的可能。"},
 {d:"2023.10.31",w:"reality",t:'HeeJin Solo 出道 <span class="song">Algorithm</span>',p:"HeeJin 發行首張迷你專輯《K》Solo 出道，主打〈Algorithm〉。"},
 {d:"2024.05.29",w:"reality",t:'Yves Solo 出道 <span class="song">LOOP</span>',p:"Yves 的 Solo 出道專輯就叫《LOOP》，主打同名曲。粉絲常說，這個名字像是她對莫比烏斯環的回應。"},
 {d:"2024.05.31",w:"reality",t:'ARTMS 正式出道 <span class="song">DALL · Virtual Angel</span>',p:"HeeJin、HaSeul、Kim Lip、JinSoul、Choerry 五人以月亮女神 Artemis 之名重組。DALL 是 Devine All Love &amp; Live——繞了一大圈，回到 Love &amp; Live。環還在轉。"},
 {d:"2024.06.25",w:"reality",t:'Chuu <span class="song">Strawberry Rush</span>',p:"Chuu 發行 EP《Strawberry Rush》，主打同名曲，是適合夏天的曲風。"},
 {d:"2024.09.02",w:"reality",t:'Loossemble <span class="song">TTYL</span>',p:"Loossemble 的第三張 EP。兩個月後她們與 CTDENM 的合約結束；2025 年 6 月，HyunJin 宣布無限期休止活動。"},
 {d:"2024.11.14",w:"reality",t:'Yves <span class="song">I Did</span>',p:"〈Dim〉在 2025 年初病毒式走紅，登上 TikTok Viral 榜首；專輯入選 Billboard 年度最佳 K-pop 專輯榜單。"},
 {d:"2025.04.21",w:"reality",t:'Chuu <span class="song">Only Cry in the Rain</span>',p:"Chuu 的 EP 主打。同年她主演電視劇《My Girlfriend Is the Man!》，也出演了《The Devil's Plan 2》。"},
 {d:"2025.06.13",w:"reality",t:'ARTMS <span class="song">Club Icarus</span>',p:"繼 4 月單曲〈BURN〉之後，ARTMS 發行 EP《Club Icarus》。五人提前與 MODHAUS 續約，巡演 Lunar Theory 的歌單裡有十六首 LOONA 的歌。"},
 {d:"2025.08.07",w:"reality",t:'Yves <span class="song">Soft Error</span>',p:"Yves 的 EP《Soft Error》發行，其中〈Soap〉與 PinkPantheress 合作。"},
 {d:"2025.10",w:"reality",t:"ODD EYE CIRCLE 三人 Solo 單曲",p:"Kim Lip、JinSoul、Choerry 在同一個月各發行一首 Solo 單曲：〈Can You Entertain?〉、〈Ring of Chaos〉與〈Pressure〉。HaSeul 的〈Love Poison〉與 HeeJin 的〈sAvioR〉也在同年秋天發行。"},
 {d:"2026.01",w:"reality",t:'新的起點們 <span class="song">XO, My Cyberlove</span>',p:"Chuu 的首張正規專輯《XO, My Cyberlove》發行。Go Won 簽約 PLFIL，YeoJin 簽約 MUMW，HyunJin 則以樂團 LATENCY 的鼓手身分出道。"},
 {d:"2026.02.15",w:"reality",t:"ARTMS 獲 Hanteo 新人獎",p:"ARTMS 在第 33 屆 Hanteo Music Awards 拿到 Emerging Artist 獎。"},
 {d:"2026.03 — 06",w:"reality",t:'YeoJin <span class="song">Lv1 · Lv2</span>',p:"YeoJin 以「YeoJin (L∞na)」之名發行單曲《Lv1》與《Lv2》；經紀公司說，這個名字是為了延續 LOONA 的世界與故事。"},
 {d:"2026.04.17",w:"reality",t:'Yves <span class="song">NAIL</span>',p:"Yves 的第四張 EP《NAIL》發行，隨後展開歐洲與美洲巡演。"},
 {d:"2026.08.07",w:"reality",t:'ARTMS <span class="song">Hyper-Ego</span>',p:"ARTMS 的第二張 EP。HaSeul 因肩部手術休養，仍以旁白參與錄音。"},
 {d:"2026.09",w:"reality",t:"Chuu 成立自己的公司",p:"Chuu 與 ATRP 的合約結束後，創辦了自己的公司 Chu Entertainment。"},
 {d:"2026.11.20",w:"reality",t:'Yves <span class="song">Cute &amp; Anxiety</span>',p:"Yves 的第五張 EP，主打〈Polaroid〉。專輯名把可愛與焦慮放在一起，也是她這幾張 EP 一貫的寫法。"},
 {d:"2026.12.08",w:"reality",t:'Chuu <span class="song">Christmas Tree</span>',p:"親自參與詞曲的聖誕單曲，在自己的公司發行。"},
 {d:"2026.12.16",w:"reality",t:'YeoJin 十周年 <span class="song">Dear My BOO</span>',p:"YeoJin 公布十周年粉絲見面會，海報沿用當年個人單曲的封面格式，編號從 No.4 變成 No.10。詳見「解約之後」一節。"},
 {d:"2026.12.21",w:"reality",t:"六人 Girls' Night",p:"六位成員在 Chuu 家相聚，合照與 Live Photo 發在 Instagram 上。名單見「解約之後」的相聚時刻。"}
];

var MEMBERS=[
 {n:"HeeJin",kr:"희진",c:"#ff5fa2",cn:"鮮粉紅",a:"兔子",s:"ViViD",d:"2016.10.05",u:"LOONA 1/3 · 地球",lore:"粉絲理論中的創造者。她在黑白世界裡渴望顏色，於是三原色與其餘少女相繼誕生；故事從她開始，其他人也在尋找她。"},
 {n:"HyunJin",kr:"현진",c:"#ffd23e",cn:"黃色",a:"貓",s:"Around You",d:"2016.11.17",u:"LOONA 1/3 · 地球",lore:"三原色之黃。粉絲理論說她原本屬於中間地帶，為了 HeeJin 來到地球，打破了那邊的平衡，Choerry 的誕生正是為了填補她的位置。"},
 {n:"HaSeul",kr:"하슬",c:"#3ecf6e",cn:"綠色",a:"白鳥",s:"Let Me In",d:"2016.12.15",u:"LOONA 1/3 · 地球（隊長）",lore:"代表色綠色由黃與藍調出。她在冰島窺見真相後迷失，後來又出現在 Chuu 的雪地裡，向她伸出手。"},
 {n:"YeoJin",kr:"여진",c:"#ff8c3b",cn:"橙色",a:"青蛙",s:"Kiss Later",d:"2017.01.16",u:"地球 · 1/3 的「/」",lore:"團裡最小的妹妹，沒有加入小分隊，是 1/3 中間的那道斜線。故事裡她在森林裡迷路，其他人要先把她找回來。"},
 {n:"ViVi",kr:"비비",c:"#ffb7c9",cn:"淡玫瑰",a:"鹿",s:"Everyday I Love You",d:"2017.04.17",u:"LOONA 1/3 · 地球",lore:"來自香港。粉絲理論說她被邪惡污染，變成了仿生人；Love & Evil 裡的「Evil」，有一部分寫在她身上。"},
 {n:"Kim Lip",kr:"김립",c:"#e8344a",cn:"紅色",a:"貓頭鷹",s:"Eclipse",d:"2017.05.23",u:"ODD EYE CIRCLE · 中間地帶",lore:"三原色之紅，異色瞳在左眼。粉絲理論把她放在中間地帶的中心，說她能穿越時間；〈Eclipse〉的日蝕畫面是她登場的標誌。"},
 {n:"JinSoul",kr:"진솔",c:"#3b82f6",cn:"藍色",a:"藍色鬥魚",s:"Singing in the Rain",d:"2017.06.26",u:"ODD EYE CIRCLE · 中間地帶",lore:"三原色之藍，異色瞳在左眼。她在雨中歌唱；粉絲理論說她能瞬移，曾被囚禁並沾染邪惡，歸來是為了恢復平衡。"},
 {n:"Choerry",kr:"최리",c:"#9b5de5",cn:"紫色",a:"果蝠",s:"Love Cherry Motion",d:"2017.07.28",u:"ODD EYE CIRCLE · 中間地帶",lore:"代表色紫色由紅與藍調出，異色瞳在右眼。MV 裡她咬下櫻桃就能穿過鏡子，在世界之間開門；粉絲理論說她是 HyunJin 的鏡像。"},
 {n:"Yves",kr:"이브",c:"#a4133c",cn:"酒紅",a:"天鵝",s:"new",d:"2017.11.28",u:"LOONA yyxy · 伊甸園",lore:"伊甸園裡第一個離開的人。官方文案寫她自己決定離開樂園，墜落到地球；yyxy 的故事由她開始。"},
 {n:"Chuu",kr:"츄",c:"#ffb59e",cn:"蜜桃",a:"企鵝",s:"Heart Attack",d:"2017.12.28",u:"LOONA yyxy · 伊甸園",lore:"她在 MV 裡追逐 Yves，像賣火柴的小女孩在雪地裡看見幻象。〈Heart Attack〉唱的是心臟被擊中的感覺，也是她對 Yves 的心意。"},
 {n:"Go Won",kr:"고원",c:"#57cc99",cn:"伊甸綠",a:"蝴蝶",s:"One & Only",d:"2018.01.30",u:"LOONA yyxy · 伊甸園",lore:"她獨自住在樂園深處，看著同伴一個個離開，對跟上這件事最遲疑。代表動物是蝴蝶。"},
 {n:"Olivia Hye",kr:"올리비아 혜",c:"#c0c6d4",cn:"銀色",a:"狼",s:"Egoist",d:"2018.03.30",u:"LOONA yyxy · 伊甸園",lore:"最後公開的成員。粉絲理論說她是 HeeJin 的影子，也是第一個反叛創造者的人；〈Egoist〉唱的是自我覺醒。現以本名 HyeJu 活動。"}
];


/* ===== 配圖：官方 MV 縮略圖（本地資產） ===== */
var SOLO_IMG=["-FCYE87P5L0","mybsDDymrsc","6a4BWpBJppI","thpTOAS1Vgg","ZNcBZM5SvbY","_qJEoSa3Ie0","RWeyOyY_puQ","VBbeuXW8Nko","LIDe-yTxda0","BVVfMFS3mgc","m5qwcYL8a0o","UkY8HvgvBJ8"];
var CHAPTER_IMG=["4K4b9Z9lSwc","tyInv6RWL0Q","tIWpr3tHzII","XEOCbFJjRw0","EqUP26j4XWU"];
var EVENT_IMG=["-FCYE87P5L0","mybsDDymrsc","6a4BWpBJppI","thpTOAS1Vgg","4K4b9Z9lSwc","ZNcBZM5SvbY","_qJEoSa3Ie0","RWeyOyY_puQ","VBbeuXW8Nko","tyInv6RWL0Q","LIDe-yTxda0","BVVfMFS3mgc","m5qwcYL8a0o","UkY8HvgvBJ8","tIWpr3tHzII","846cjX0ZTrk","XEOCbFJjRw0","GEo5bmUKFvI","b6li05zh3Kg","_EEo-iE5u_A","SPYX2y4NzTU","AFJPFfnzZ7w","UDxID0_A9x4","MMK3L4W70g4","ZBl48MK17cI","l6p8FDJqUj4","ljYSblGWWRc","EqUP26j4XWU","JRbXa1w-Pa8","AdFtOCtmq-Q","LFlyELZqdGI","NhoZ_BYqp0I","D-w2HwG18vg","8_KZTNYGsCQ","MlI5f90ZBPM","J3WxAEN2Ow4","UWyw9wTPgv4","Kdggz2tSGRU","04l_GY_v5Wk","TZ_yEXvJcYA","ZBl48MK17cI","tMaJLflRUVI","Yvax5TzHtUs","thpTOAS1Vgg","_JgwyxF2vfE"];
var ROUTE_IMG=["Pg8iWFWPjN0","qPWlHgx_Oc0","77k4AO3us_A","Kdggz2tSGRU","MMK3L4W70g4","MlI5f90ZBPM","vx_Odm5q_kQ","03pOwBH_ML8","tMaJLflRUVI","J3WxAEN2Ow4","_JgwyxF2vfE","AdFtOCtmq-Q"];
function phEsc(v){return String(v).replace(/[&<>"']/g,function(ch){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];});}
var SD_MV={"GEo5bmUKFvI":1,"RWeyOyY_puQ":1,"VBbeuXW8Nko":1,"ZNcBZM5SvbY":1,"thpTOAS1Vgg":1};
/* LOONA 1/3 高清代表影像：Love & Live 封面團體照（1920w）與 Love & Evil 團體宣傳照，取代偏軟的早期 MV 縮略圖 */
var HD_IMG={
  "4K4b9Z9lSwc":{src:"assets/images/unit/loona13-live.webp",srcset:"assets/images/unit/loona13-live-960.webp 960w, assets/images/unit/loona13-live.webp 1920w",w:1920,h:985},
  "a6JmCdDs_GM":{src:"assets/images/unit/loona13-evil.webp",srcset:"assets/images/unit/loona13-evil-640.webp 640w, assets/images/unit/loona13-evil.webp 930w",w:930,h:477}
};
function phHTML(id,alt,tag){
  if(!id)return '<figure class="ph" data-label="'+phEsc(alt)+'"></figure>';
  var hd=HD_IMG[id];
  if(hd){
    var hdAlt=alt.replace(/\s*MV$/,"");
    return '<figure class="ph" data-label="'+phEsc(hdAlt)+'"><img src="'+hd.src+'" srcset="'+hd.srcset+'" sizes="(max-width:640px) 92vw, 400px" alt="'+phEsc(hdAlt)+'" width="'+hd.w+'" height="'+hd.h+'" loading="lazy" decoding="async" onerror="this.classList.add(\'broken\')">'
      +(tag?'<span class="ph-tag">'+tag+'</span>':"")+'</figure>';
  }
  var sd=SD_MV[id];
  var srcset=sd?('assets/images/mv/'+id+'-640.webp 640w'):('assets/images/mv/'+id+'-640.webp 640w, assets/images/mv/'+id+'.webp 1280w');
  return '<figure class="ph" data-label="'+phEsc(alt)+'"><img src="assets/images/mv/'+id+'.webp" srcset="'+srcset+'" sizes="(max-width:640px) 92vw, 400px" alt="'+phEsc(alt)+'" width="'+(sd?640:1280)+'" height="'+(sd?360:720)+'" loading="lazy" decoding="async" onerror="this.classList.add(\'broken\')">'
    +(tag?'<span class="ph-tag">'+tag+'</span>':"")+'</figure>';
}
function ytId(u){var m=String(u||"").match(/youtube\.com\/(?:watch\?v=|embed\/)([A-Za-z0-9_-]{11})/);return m?m[1]:"";}

var tl=document.getElementById("tl"),html="";
EVENTS.forEach(function(e,ei){
  if(e.ch!==undefined){var c=CHAPTERS[e.ch];
    html+='<div class="chapter reveal" data-w="'+c.w+'"><div><div class="no">'+c.no+'</div><h3>'+c.t+'</h3><p>'+c.p+'</p></div>'+phHTML(CHAPTER_IMG[e.ch],c.no+" — LOONA MV")+'</div>';}
  var alt=e.t.replace(/<[^>]+>/g,"").replace(/&amp;/g,"&")+" MV";
  html+='<article class="ev reveal" data-w="'+e.w+'" style="--dc:'+DC[e.w]+'">'+phHTML(EVENT_IMG[ei],alt)
    +'<div><div class="date">'+e.d+'</div><h3>'+e.t+'<span class="tag">'+TAG[e.w]+'</span></h3><p>'+e.p+'</p></div></article>';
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
    +phHTML(SOLO_IMG[i],m.n+" — "+m.s+" MV")
    +'<div class="nm-row"><span class="orb"></span><span class="nm">'+m.n+'<small>'+m.kr+'</small></span></div><div class="meta">'+m.cn+' · '+m.a+'</div><div class="img-line">'+IMAGERY[i]+'</div></button>';
}).join("");
var PERSONA=["外號「檀君」（開國者）與 Heekkie。初印象高冷、熟了卻有點傻氣；歌舞與 rap 全能的 Ace，吉他、畫畫、剪片、烘焙樣樣行，好勝心強。", "外號「HyunJin-bot」，一張貓相。話不多卻冷幽默，運動神經出眾、熱愛麵包；後來真的成了樂團鼓手，沉穩裡藏著反差萌。", "外號「Harvard」、天籟之聲。學過聲樂、英語流利（曾在美國讀書一年），鋼琴吉他都會；溫柔可靠的隊長，卻怕鳥也怕水。", "外號 Bean、Bun，團裡的最小妹妹。活潑吵鬧、笑點低，嗓音甜中帶一點沙啞；年紀最小卻最會炒熱氣氛，是大家的開心果。", "外號 BB Cream、「健康媽媽」。來自香港、溫柔安靜；特技是料理，尤其擅長包餃子，常下廚照顧成員，是大家的姐姐。", "外號 Dong Dong、KimLipstick。話多又直爽，鋼琴、小提琴、吉他都會，也擅長游泳；舞台上氣場全開，私下卻是搞笑擔當。", "外號 Jindollie。低沉的 rap 與清亮歌聲並存，鋼琴彈得好；好勝又愛吃，辣炒年糕與拉麵是她的命，笑起來毫無防備。", "藝名來自本名崔藝冧的快速連讀。正能量滿格、恢復力強，舞跳得俐落；諷刺的是她其實不愛吃櫻桃，還喜歡收集筆。", "外號 Hasu。練習生時期只有三週，舞蹈實力卻屬頂尖；沉穩有主見、愛讀書思考，是 yyxy 的隊長，也是成員們心中的偶像。", "「Chuu Heart」本尊。明亮黏人、表情豐富，她發明的愛心手勢紅遍全球；唱功強、綜藝感十足，走到哪裡都像太陽。", "外號 ChaCha、「ASMR」與「TV Driver」。聲音輕柔治癒，看似嬌小卻主見堅定；愛打遊戲、寫日記，練習生時期僅一個月。", "外號「狼」。舞台上冷冽強勢、私下卻安靜害羞；傳說練習生僅一天便出道，不愛珍珠奶茶，跳舞的力量感十足。"];
function showMember(i){
  var m=MEMBERS[i];
  document.querySelectorAll(".member").forEach(function(el,j){el.classList.toggle("on",j===i)});
  document.querySelectorAll(".planet").forEach(function(el,j){el.classList.toggle("on",j===i)});
  var cap=document.getElementById("stageCap");
  if(cap)cap.innerHTML='<b>'+m.n+'</b> — '+m.s;
  detail.style.setProperty("--mc",m.c);
  detail.classList.remove("swap");void detail.offsetWidth;detail.classList.add("swap");
  detail.innerHTML='<div class="d-head"><div class="orb"></div><div><h3>'+m.n+'<small>'+m.kr+'</small></h3><div class="d-unit">'+m.u+'</div></div></div>'
   +phHTML(SOLO_IMG[i],m.n+" — "+m.s+" MV")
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

var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{threshold:.08});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});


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

/* 十二星球軌道舞台 */
(function(){
  var stage=document.getElementById("stage");if(!stage)return;
  var planets=MEMBERS.map(function(m,i){
    var b=document.createElement("button");
    b.className="planet";b.style.setProperty("--mc",m.c);
    b.setAttribute("aria-label","查看 "+m.n+" 的圖鑑");
    b.innerHTML='<span class="porb"></span><span class="plabel">'+m.n+'</span>';
    b.addEventListener("click",function(){showMember(i);});
    stage.appendChild(b);
    return {el:b,ring:i%3,phase:(i/12)*Math.PI*2+(i%3)*.7};
  });
  var FRAC=[.20,.33,.46],SPEED=[.00016,-.00011,.000075],hover=false;
  stage.addEventListener("pointerenter",function(){hover=true;});
  stage.addEventListener("pointerleave",function(){hover=false;});
  stage.addEventListener("focusin",function(){hover=true;});
  stage.addEventListener("focusout",function(){hover=false;});
  var t0=performance.now(),pausedAt=0,pauseTotal=0;
  function place(now){
    var w=stage.clientWidth,h=stage.clientHeight,cx=w/2,cy=h*.52;
    var t=REDUCED?0:(now-t0-pauseTotal);
    planets.forEach(function(p){
      var rx=w*FRAC[p.ring],ry=rx/1.62;
      var a=p.phase+t*SPEED[p.ring];
      var x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;
      var depth=(Math.sin(a)+1)/2;
      p.el.style.transform="translate("+(x-cx)+"px,"+(y-cy)+"px) scale("+(.78+depth*.42)+")";
      p.el.style.zIndex=depth>.5?4:2;
      p.el.style.opacity=.72+depth*.28;
    });
  }
  function loop(now){
    requestAnimationFrame(loop);
    if(document.hidden)return;
    if(hover&&!REDUCED){if(!pausedAt)pausedAt=now;return;}
    if(pausedAt){pauseTotal+=now-pausedAt;pausedAt=0;}
    place(now);
  }
  place(performance.now());
  if(!REDUCED)requestAnimationFrame(loop);
  window.addEventListener("resize",function(){place(performance.now());});
})();


/* ===== 解約之後：十二人路線 ===== */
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
document.querySelectorAll("#routes .reveal").forEach(function(el){io.observe(el)});


/* ===== 主打歌 MV 全圖鑑 ===== */
var MV_CATS={solo:"SOLO 登場",unit:"小分隊",full:"完整體",after:"解約之後"};
var MV_SUBS={artms:"ARTMS",loossemble:"Loossemble",yves:"Yves",chuu:"Chuu",yeojin:"YeoJin",hyunjin:"HyunJin"};
var MV_SUB_ORDER=["artms","loossemble","yves","chuu","yeojin","hyunjin"];
var MV_ARCHIVE=[{"c":"solo","d":"2016.10.05","a":"HeeJin","song":"ViViD","n":"巴黎拍攝，畫面由黑白轉為彩色","u":"https://www.youtube.com/watch?v=-FCYE87P5L0","l":"官方 MV","color":"#ff5fa2"},{"c":"solo","d":"2016.11.17","a":"HyunJin","song":"Around You","n":"東京街景裡的暗戀","u":"https://www.youtube.com/watch?v=mybsDDymrsc","l":"官方 MV","color":"#ffd23e"},{"c":"solo","d":"2016.12.15","a":"HaSeul","song":"Let Me In","n":"冰島雪原與飛機殘骸","u":"https://www.youtube.com/watch?v=6a4BWpBJppI","l":"官方 MV","color":"#3ecf6e"},{"c":"solo","d":"2017.01.16","a":"YeoJin","song":"Kiss Later","n":"封面編號 No.4","u":"https://www.youtube.com/watch?v=thpTOAS1Vgg","l":"官方 MV","color":"#ff8c3b"},{"c":"solo","d":"2017.04.17","a":"ViVi feat. HaSeul","song":"Everyday I Love You","n":"與 HaSeul 合唱的登場曲","u":"https://www.youtube.com/watch?v=ZNcBZM5SvbY","l":"官方 MV","color":"#ffb7c9"},{"c":"solo","d":"2017.05.23","a":"Kim Lip","song":"Eclipse","n":"以日蝕為題，異色瞳首次亮起","u":"https://www.youtube.com/watch?v=_qJEoSa3Ie0","l":"官方 MV","color":"#e8344a"},{"c":"solo","d":"2017.06.26","a":"JinSoul","song":"Singing in the Rain","n":"雨與水族箱之間","u":"https://www.youtube.com/watch?v=RWeyOyY_puQ","l":"官方 MV","color":"#3b82f6"},{"c":"solo","d":"2017.07.28","a":"Choerry","song":"Love Cherry Motion","n":"咬下櫻桃，穿過鏡子","u":"https://www.youtube.com/watch?v=VBbeuXW8Nko","l":"官方 MV","color":"#9b5de5"},{"c":"solo","d":"2017.11.28","a":"Yves","song":"new","n":"離開伊甸園的登場曲","u":"https://www.youtube.com/watch?v=LIDe-yTxda0","l":"官方 MV","color":"#d94f70"},{"c":"solo","d":"2017.12.28","a":"Chuu","song":"Heart Attack","n":"雪地裡追逐 Yves","u":"https://www.youtube.com/watch?v=BVVfMFS3mgc","l":"官方 MV","color":"#ffb59e"},{"c":"solo","d":"2018.01.30","a":"Go Won","song":"One&Only","n":"住在樂園深處的少女","u":"https://www.youtube.com/watch?v=m5qwcYL8a0o","l":"官方 MV","color":"#57cc99"},{"c":"solo","d":"2018.03.30","a":"Olivia Hye feat. JinSoul","song":"Egoist","n":"與 JinSoul 合唱，企劃的最後一張單曲","u":"https://www.youtube.com/watch?v=UkY8HvgvBJ8","l":"官方 MV","color":"#c0c6d4"},{"c":"unit","d":"2017.03.13","a":"LOONA 1/3","song":"Love & Live","n":"LOONA 1/3 出道主打","u":"https://www.youtube.com/watch?v=4K4b9Z9lSwc","l":"官方 MV","color":"#7ee2a8"},{"c":"unit","d":"2017.04.27","a":"LOONA 1/3","song":"Sonatine","n":"Love & Evil 改版主打","u":"https://www.youtube.com/watch?v=a6JmCdDs_GM","l":"官方 MV","color":"#7ee2a8"},{"c":"unit","d":"2017.09.21","a":"ODD EYE CIRCLE","song":"Girl Front","n":"ODD EYE CIRCLE 出道主打，洛杉磯拍攝","u":"https://www.youtube.com/watch?v=tyInv6RWL0Q","l":"官方 MV","color":"#7cc4ff"},{"c":"unit","d":"2017.10.31","a":"ODD EYE CIRCLE","song":"Sweet Crazy Love","n":"Max & Match 改版主打","u":"https://www.youtube.com/watch?v=cG7FkoNKBzI","l":"官方 MV","color":"#7cc4ff"},{"c":"unit","d":"2018.05.30","a":"LOONA yyxy feat. Grimes","song":"love4eva","n":"yyxy 出道主打，布達佩斯拍攝","u":"https://www.youtube.com/watch?v=tIWpr3tHzII","l":"官方 MV","color":"#ff9ec4"},{"c":"full","d":"2018.08.07","a":"LOONA","song":"favOriTe","n":"完整體先行單曲","u":"https://www.youtube.com/watch?v=AFJPFfnzZ7w","l":"官方 MV","color":"#f5c97b"},{"c":"full","d":"2018.08.20","a":"LOONA","song":"Hi High","n":"[+ +] 完整體出道主打","u":"https://www.youtube.com/watch?v=846cjX0ZTrk","l":"官方 MV","color":"#f5c97b"},{"c":"full","d":"2019.02.19","a":"LOONA","song":"Butterfly","n":"[X X] 主打","u":"https://www.youtube.com/watch?v=XEOCbFJjRw0","l":"官方 MV","color":"#a78bfa"},{"c":"full","d":"2020.02.05","a":"LOONA","song":"So What","n":"[#] 主打","u":"https://www.youtube.com/watch?v=GEo5bmUKFvI","l":"官方 MV","color":"#ff7eb6"},{"c":"full","d":"2020.10.19","a":"LOONA","song":"Why Not?","n":"[12:00] 主打","u":"https://www.youtube.com/watch?v=b6li05zh3Kg","l":"官方 MV","color":"#c4b5fd"},{"c":"full","d":"2021.06.28","a":"LOONA","song":"PTT (Paint The Town)","n":"[&] 主打","u":"https://www.youtube.com/watch?v=_EEo-iE5u_A","l":"官方 MV","color":"#e8344a"},{"c":"full","d":"2021.09.15","a":"LOONA","song":"HULA HOOP","n":"日本出道雙 A 面主打","u":"https://www.youtube.com/watch?v=tnpUv1Vj5MA","l":"官方 MV","color":"#7cc4ff"},{"c":"full","d":"2021.09.15","a":"LOONA","song":"StarSeed ~Kakusei~","n":"日本出道雙 A 面主打 · 無官方 YouTube MV（DVD 收錄）","u":"","l":"","color":"#7cc4ff"},{"c":"full","d":"2022.06.20","a":"LOONA","song":"Flip That","n":"夏日特別專輯主打","u":"https://www.youtube.com/watch?v=SPYX2y4NzTU","l":"官方 MV","color":"#7ee2a8"},{"c":"full","d":"2022.09.28","a":"LOONA","song":"LUMINOUS","n":"日本單曲主打","u":"https://www.youtube.com/watch?v=lLug6h74acE","l":"官方 MV","color":"#f5c97b"},{"c":"after","s":"artms","d":"2023.07.12","a":"ODD EYE CIRCLE","song":"Air Force One","n":"Version Up 主打","u":"https://www.youtube.com/watch?v=UDxID0_A9x4","l":"官方 MV","color":"#7cc4ff"},{"c":"after","s":"artms","d":"2024.05.31","a":"ARTMS","song":"Virtual Angel","n":"DALL 主打","u":"https://www.youtube.com/watch?v=EqUP26j4XWU","l":"官方 MV","color":"#a78bfa"},{"c":"after","s":"artms","d":"2025.04.04","a":"ARTMS","song":"BURN","n":"單曲專輯主打","u":"https://www.youtube.com/watch?v=UWyw9wTPgv4","l":"官方 MV","color":"#ff7eb6"},{"c":"after","s":"artms","d":"2025.06.13","a":"ARTMS","song":"Icarus (Club Ver.)","n":"Club Icarus 主打","u":"https://www.youtube.com/watch?v=D-w2HwG18vg","l":"官方 MV","color":"#c4b5fd"},{"c":"after","s":"artms","d":"2025.06.13","a":"ARTMS","song":"Icarus (Cinematic Ver.)","n":"Club Icarus 主打 · 電影版 MV","u":"https://www.youtube.com/watch?v=J-bEGflpV9k","l":"官方 MV","color":"#c4b5fd"},{"c":"after","s":"artms","d":"2026.07.24","a":"ARTMS","song":"Born Stunner","n":"Hyper-Ego 雙主打","u":"https://www.youtube.com/watch?v=TZ_yEXvJcYA","l":"官方 MV","color":"#f5c97b"},{"c":"after","s":"artms","d":"2026.08.07","a":"ARTMS","song":"Blue Blood","n":"Hyper-Ego 雙主打 · 官方 visualizer","u":"https://www.youtube.com/watch?v=5fNS_nqwVWo","l":"官方 visualizer","color":"#7cc4ff"},{"c":"after","s":"loossemble","d":"2023.09.15","a":"Loossemble","song":"Sensitive","n":"出道 EP 主打","u":"https://www.youtube.com/watch?v=MMK3L4W70g4","l":"官方 MV","color":"#7ee2a8"},{"c":"after","s":"loossemble","d":"2024.04.15","a":"Loossemble","song":"Girls' Night","n":"One of a Kind 主打","u":"https://www.youtube.com/watch?v=_JgwyxF2vfE","l":"官方 MV","color":"#ff9ec4"},{"c":"after","s":"loossemble","d":"2024.09.02","a":"Loossemble","song":"TTYL","n":"TTYL 主打","u":"https://www.youtube.com/watch?v=AdFtOCtmq-Q","l":"官方 MV","color":"#ffd23e"},{"c":"after","s":"chuu","d":"2023.10.18","a":"Chuu","song":"Howl","n":"Solo 出道主打","u":"https://www.youtube.com/watch?v=ZBl48MK17cI","l":"官方 MV","color":"#ffb59e"},{"c":"after","s":"chuu","d":"2024.02.13","a":"Chuu","song":"Chocolate","n":"特別單曲 · 無官方 MV（special clip）","u":"","l":"","color":"#ffb59e"},{"c":"after","s":"chuu","d":"2024.06.25","a":"Chuu","song":"Strawberry Rush","n":"EP 主打","u":"https://www.youtube.com/watch?v=JRbXa1w-Pa8","l":"官方 MV","color":"#ffb59e"},{"c":"after","s":"chuu","d":"2025.04.21","a":"Chuu","song":"Only cry in the rain","n":"EP 主打","u":"https://www.youtube.com/watch?v=NhoZ_BYqp0I","l":"官方 MV","color":"#ffb59e"},{"c":"after","s":"chuu","d":"2026.01.07","a":"Chuu","song":"XO, My Cyberlove","n":"首張正規專輯主打","u":"https://www.youtube.com/watch?v=J3WxAEN2Ow4","l":"官方 MV","color":"#ffb59e"},{"c":"after","s":"chuu","d":"2026.07.02","a":"Chuu feat. Heize","song":"RULE","n":"獨立單曲 · 未查得官方 MV","u":"","l":"","color":"#ffb59e"},{"c":"after","s":"chuu","d":"2026.10.07","a":"Chuu","song":"I Love You","n":"企劃單曲 · 未查得官方 MV","u":"","l":"","color":"#ffb59e"},{"c":"after","s":"chuu","d":"2026.12.08","a":"Chuu","song":"Christmas Tree","n":"聖誕單曲 · 個人頻道","u":"https://www.youtube.com/watch?v=Yvax5TzHtUs","l":"官方 MV","color":"#ffb59e"},{"c":"after","s":"yves","d":"2024.05.29","a":"Yves feat. Lil Cherry","song":"LOOP","n":"Solo 出道主打","u":"https://www.youtube.com/watch?v=ljYSblGWWRc","l":"官方 MV","color":"#d94f70"},{"c":"after","s":"yves","d":"2024.08.30","a":"Yves","song":"Tik Tok","n":"先行單曲 · 僅 visualizer，未查得完整 MV","u":"","l":"","color":"#d94f70"},{"c":"after","s":"yves","d":"2024.11.14","a":"Yves","song":"Viola","n":"I Did 主打","u":"https://www.youtube.com/watch?v=LFlyELZqdGI","l":"官方 MV","color":"#d94f70"},{"c":"after","s":"yves","d":"2025.07.24","a":"Yves","song":"White Cat","n":"Soft Error 雙主打","u":"https://www.youtube.com/watch?v=XuBE8ns_Ato","l":"官方 MV","color":"#d94f70"},{"c":"after","s":"yves","d":"2025.08.07","a":"Yves feat. PinkPantheress","song":"Soap","n":"Soft Error 雙主打","u":"https://www.youtube.com/watch?v=8_KZTNYGsCQ","l":"官方 MV","color":"#d94f70"},{"c":"after","s":"yves","d":"2025.10.15","a":"Yves","song":"Ex Machina","n":"Soft Error: X 改版主打","u":"https://www.youtube.com/watch?v=GBJUM6vEZwI","l":"官方 MV","color":"#d94f70"},{"c":"after","s":"yves","d":"2026.04.17","a":"Yves feat. Lolo Zouaï","song":"NAIL","n":"NAIL EP 主打","u":"https://www.youtube.com/watch?v=04l_GY_v5Wk","l":"官方 MV","color":"#d94f70"},{"c":"after","s":"yves","d":"2026.10.27","a":"Yves","song":"Hysteric","n":"先行雙單曲","u":"https://www.youtube.com/watch?v=5jvmNm73q5U","l":"官方 MV","color":"#d94f70"},{"c":"after","s":"yves","d":"2026.11.20","a":"Yves","song":"Polaroid","n":"Cute & Anxiety 主打","u":"https://www.youtube.com/watch?v=tMaJLflRUVI","l":"官方 MV","color":"#d94f70"},{"c":"after","s":"yeojin","d":"2025.06.08","a":"YeoJin","song":"Dancing in the Dark","n":"獨立單曲 · 官方影像","u":"https://www.youtube.com/watch?v=5jnCFHp7aAc","l":"官方影像","color":"#ff8c3b"},{"c":"after","s":"yeojin","d":"2026.03.10","a":"YeoJin","song":"Sugar Talk","n":"Lv1 主打","u":"https://www.youtube.com/watch?v=SwqdmfItjbc","l":"官方 MV","color":"#ff8c3b"},{"c":"after","s":"yeojin","d":"2026.06.23","a":"YeoJin (L∞na)","song":"Red Hot Chili Summer","n":"Lv2 主打 · 發行商頻道","u":"https://www.youtube.com/watch?v=Kdggz2tSGRU","l":"官方 MV","color":"#ff8c3b"},{"c":"after","s":"artms","d":"2023.10.31","a":"HeeJin","song":"Algorithm","n":"K Solo 主打","u":"https://www.youtube.com/watch?v=l6p8FDJqUj4","l":"官方 MV","color":"#ff5fa2"},{"c":"after","s":"artms","d":"2025.11.13","a":"HeeJin","song":"sAvioR","n":"獨立單曲","u":"https://www.youtube.com/watch?v=Pg8iWFWPjN0","l":"官方 MV","color":"#ff5fa2"},{"c":"after","s":"artms","d":"2023.10.26","a":"HaSeul","song":"Plastic Candy","n":"Solo 單曲 · 無官方 MV","u":"","l":"","color":"#3ecf6e"},{"c":"after","s":"artms","d":"2024.12.09","a":"HaSeul","song":"Fragile Eyes","n":"Solo 單曲 · 無官方 MV","u":"","l":"","color":"#3ecf6e"},{"c":"after","s":"artms","d":"2025.09.18","a":"HaSeul","song":"Love Poison","n":"Solo 單曲 · 官方 mood video","u":"https://www.youtube.com/watch?v=5t_JPo891kI","l":"官方 mood video","color":"#3ecf6e"},{"c":"after","s":"artms","d":"2026.06.14","a":"HaSeul","song":"Again","n":"Solo 單曲 · 官方 MV 連結未查證，不臆測","u":"","l":"","color":"#3ecf6e"},{"c":"after","s":"artms","d":"2026.09.08","a":"HaSeul","song":"Afterglow","n":"Solo 單曲 · 官方 track video","u":"https://www.youtube.com/watch?v=77k4AO3us_A","l":"官方 track video","color":"#3ecf6e"},{"c":"after","s":"artms","d":"2025.10.16","a":"Kim Lip","song":"Can You Entertain?","n":"OEC Solo 企劃單曲","u":"https://www.youtube.com/watch?v=MlI5f90ZBPM","l":"官方 MV","color":"#e8344a"},{"c":"after","s":"artms","d":"2025.10.23","a":"JinSoul","song":"Ring of Chaos","n":"OEC Solo 企劃單曲","u":"https://www.youtube.com/watch?v=vx_Odm5q_kQ","l":"官方 MV","color":"#3b82f6"},{"c":"after","s":"artms","d":"2025.10.30","a":"Choerry","song":"Pressure","n":"OEC Solo 企劃單曲","u":"https://www.youtube.com/watch?v=03pOwBH_ML8","l":"官方 MV","color":"#9b5de5"},{"c":"after","s":"hyunjin","d":"2024.12.16","a":"HyunJin","song":"Thank You","n":"Solo 單曲","u":"https://www.youtube.com/watch?v=EL-Zl-1qy6o","l":"官方 MV","color":"#ffd23e"},{"c":"after","s":"hyunjin","d":"2025.08.14","a":"TDYA — HyunJin 參與","song":"Keep The Light","n":"企劃組合主打","u":"https://www.youtube.com/watch?v=BaY0GST877o","l":"官方 MV","color":"#ffd23e"},{"c":"after","s":"hyunjin","d":"2026.01.08","a":"LATENCY — HyunJin 參與","song":"It Was Love","n":"出道先行單曲 · 官方 live clip","u":"https://www.youtube.com/watch?v=nhDcqoetCy8","l":"官方 live clip","color":"#ffd23e"},{"c":"after","s":"hyunjin","d":"2026.03.18","a":"LATENCY — HyunJin 參與","song":"LATENCY","n":"Late O'Clock 主打","u":"https://www.youtube.com/watch?v=qPWlHgx_Oc0","l":"官方 MV","color":"#ffd23e"}];
var MV_FALLBACK={"StarSeed ~Kakusei~":"tnpUv1Vj5MA","Chocolate":"ZBl48MK17cI","RULE":"J3WxAEN2Ow4","I Love You":"Yvax5TzHtUs","Tik Tok":"LFlyELZqdGI","Plastic Candy":"6a4BWpBJppI","Fragile Eyes":"5t_JPo891kI","Again":"77k4AO3us_A"};
function mvEsc(v){return String(v).replace(/[&<>"']/g,function(ch){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];});}
var mvFilter="all",mvSubFilter="all",mvQuery="";
function mvCardHTML(it,i){
  var action=it.u?'<a href="'+mvEsc(it.u)+'" target="_blank" rel="noopener" aria-label="在 YouTube 開啟 '+mvEsc(it.a)+' '+mvEsc(it.song)+'">'+mvEsc(it.l||"官方 MV")+' ↗</a>':'<span class="mv-nolink">無官方 MV 連結</span>';
  var vid=ytId(it.u),repImg=!vid&&MV_FALLBACK[it.song];
  var cat=it.c==="after"&&it.s?"解約之後 · "+MV_SUBS[it.s]:MV_CATS[it.c];
  return '<article class="mv-card" style="--cc:'+it.color+';--pd:'+((i%9)*0.045)+'s">'
    +phHTML(vid||repImg||"",it.a+" — "+it.song+" MV",(repImg||HD_IMG[vid])?"代表影像":"▶")
    +'<div class="mv-meta"><span class="mv-cat">'+cat+'</span><span class="mv-date">'+it.d+'</span></div>'
    +'<div class="mv-artist">'+mvEsc(it.a)+'</div><h3>'+mvEsc(it.song)+'</h3><p>'+mvEsc(it.n)+'</p>'
    +'<div class="mv-link">'+action+'</div></article>';
}
function renderMV(){
  var list=MV_ARCHIVE.filter(function(it){
    var hay=(it.a+" "+it.song+" "+it.n+" "+(it.s?MV_SUBS[it.s]:"")+" "+(window.__zhSearchText?__zhSearchText(it.a+" "+it.n+" "+(it.s?MV_SUBS[it.s]:"")):"")+" "+(window.__i18nEN?__i18nEN(it.n):"")+" "+it.d).toLowerCase();
    var inCat=mvFilter==="all"||it.c===mvFilter;
    var inSub=mvFilter!=="after"||mvSubFilter==="all"||it.s===mvSubFilter;
    return inCat&&inSub&&(!mvQuery||hay.indexOf(mvQuery)>-1);
  });
  var html="";
  if(mvFilter==="after"&&mvSubFilter==="all"){
    MV_SUB_ORDER.forEach(function(sub){
      var group=list.filter(function(it){return it.s===sub;}).sort(function(a,b){return a.d<b.d?-1:(a.d>b.d?1:0);});
      if(!group.length)return;
      html+='<div class="mv-group"><h3>'+MV_SUBS[sub]+'</h3><span class="mv-group-count">'+group.length+'</span></div>'
        +group.map(mvCardHTML).join("");
    });
  }else{
    html=list.map(mvCardHTML).join("");
  }
  document.getElementById("mvGrid").innerHTML=html;
  document.getElementById("mvEmpty").style.display=list.length?"none":"block";
  var linked=list.filter(function(it){return !!it.u;}).length;
  document.getElementById("mvCount").textContent="顯示 "+list.length+" 首 · 其中 "+linked+" 首附官方 YouTube 連結";
}
document.querySelectorAll(".mvfilter").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll(".mvfilter").forEach(function(x){x.classList.remove("on");});
    b.classList.add("on");mvFilter=b.getAttribute("data-mf");
    document.getElementById("mvSubFilters").classList.toggle("show",mvFilter==="after");
    renderMV();
  });
});
document.querySelectorAll(".mvsubfilter").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll(".mvsubfilter").forEach(function(x){x.classList.remove("on");});
    b.classList.add("on");mvSubFilter=b.getAttribute("data-msf");renderMV();
  });
});
document.getElementById("mvSearch").addEventListener("input",function(e){
  mvQuery=e.target.value.trim().toLowerCase();renderMV();
});
renderMV();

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
MV_ARCHIVE.forEach(function(it){var v=ytId(it.u);if(v)KNOWN_IMG[v]=1;});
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
