/*
音乐信息

感谢 @武恩赐 提供的 MetingAPI
https://api.wuenci.com/meting/api/

作者: imsyy
主页：https://www.imsyy.top/
GitHub：https://github.com/imsyy/home
版权所有，请勿删除
*/
// 精选自个人歌单（网易云歌单 2781793555）的 50 首，适合作为博客背景音乐
const musicList = [
  {
    name: "First Love",
    artist: "宇多田ヒカル/David Sanborn",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=667207",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169219867932",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=667207",
  },
  {
    name: "Stay Gold",
    artist: "宇多田ヒカル",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=666428",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=18359645161403526",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=666428",
  },
  {
    name: "One Last Kiss",
    artist: "宇多田ヒカル",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1910937515",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166918890510",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1910937515",
  },
  {
    name: "初恋",
    artist: "宇多田ヒカル",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=567601200",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951167931780084",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=567601200",
  },
  {
    name: "tone (Remaster for 星の消えた夜に 2022)",
    artist: "Aimer",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1899048543",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166670115725",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1899048543",
  },
  {
    name: "I beg you",
    artist: "Aimer",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1338149091",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166875954827",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1338149091",
  },
  {
    name: "あなたに出会わなければ～夏雪冬花～",
    artist: "Aimer",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=22643753",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166918580381",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=22643753",
  },
  {
    name: "inside you",
    artist: "milet",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1345488418",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169169652860",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1345488418",
  },
  {
    name: "Ordinary days",
    artist: "milet",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1902312413",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166714355492",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1902312413",
  },
  {
    name: "地球儀 - Spinning Globe",
    artist: "米津玄師",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2614446845",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169846101779",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2614446845",
  },
  {
    name: "灰色と青",
    artist: "米津玄師/菅田将暉",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=512376195",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166530781958",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=512376195",
  },
  {
    name: "春泥棒",
    artist: "ヨルシカ",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1810759765",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951165616927101",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1810759765",
  },
  {
    name: "言って。",
    artist: "ヨルシカ",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=487527980",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=19162288649094546",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=487527980",
  },
  {
    name: "夜行",
    artist: "ヨルシカ",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1466520418",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951165180340452",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1466520418",
  },
  {
    name: "ギブス",
    artist: "椎名林檎",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=642681",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951163318832250",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=642681",
  },
  {
    name: "春を告げる",
    artist: "yama",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1486106274",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166635875996",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1486106274",
  },
  {
    name: "Departures 〜あなたにおくるアイの歌〜",
    artist: "EGOIST",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=22770036",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951171983024514",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=22770036",
  },
  {
    name: "エウテルペ (from BEST AL“ALTER EGO”)",
    artist: "EGOIST",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=525238579",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951172138853772",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=525238579",
  },
  {
    name: "βios",
    artist: "澤野弘之/小林未郁",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=30431362",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=7721870161993397",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=30431362",
  },
  {
    name: "My Dearest",
    artist: "supercell",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=825343",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166200230737",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=825343",
  },
  {
    name: "白日",
    artist: "King Gnu",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1347630432",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169496433576",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1347630432",
  },
  {
    name: "晩餐歌 - Bansanka",
    artist: "tuki.",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2120442088",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170655374041",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2120442088",
  },
  {
    name: "満ちてゆく",
    artist: "藤井風",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2135625944",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169411341819",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2135625944",
  },
  {
    name: "「君の幸せを」",
    artist: "Uru",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2097198354",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169036152578",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2097198354",
  },
  {
    name: "unomi",
    artist: "別野加奈",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=421807898",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170095565151",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=421807898",
  },
  {
    name: "mede:mede",
    artist: "Reol",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=33516495",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951163739180220",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=33516495",
  },
  {
    name: "stay tune",
    artist: "7co",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2121922093",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170165168733",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2121922093",
  },
  {
    name: "gentle heart",
    artist: "牛尾憲輔",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2055197536",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168675399206",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2055197536",
  },
  {
    name: "vignette",
    artist: "牛尾憲輔",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=430208127",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=18782957137588160",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=430208127",
  },
  {
    name: "Route Sentimental",
    artist: "横山克",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1961281708",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951167623865569",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1961281708",
  },
  {
    name: "Graf",
    artist: "Haruka Nakamura",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=22744930",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169722029394",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=22744930",
  },
  {
    name: "8の季節",
    artist: "Haruka Nakamura",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2600522738",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169703704961",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2600522738",
  },
  {
    name: "魔法使いの夜～メインテーマ",
    artist: "深澤秀行",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=501638",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170530147837",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=501638",
  },
  {
    name: "孤独な巡礼",
    artist: "川井憲次",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=448065",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951171472519053",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=448065",
  },
  {
    name: "Because",
    artist: "手嶌葵/菅野よう子",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=656450",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951165393805545",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=656450",
  },
  {
    name: "fish in the pool・花屋敷",
    artist: "ヘクとパスカル",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=31861269",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168763573429",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=31861269",
  },
  {
    name: "Harvest Dawn",
    artist: "Jeremy Soule",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1593426",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951172307210369",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1593426",
  },
  {
    name: "The Island Funeral",
    artist: "INSPIRATIVE",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=509655784",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=18272783742575777",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=509655784",
  },
  {
    name: "One Day We Will Be Together",
    artist: "Nao'ymt",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=28152639",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=5891183301669959",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=28152639",
  },
  {
    name: "China-X",
    artist: "徐梦圆",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=409654859",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=17961621951438972",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=409654859",
  },
  {
    name: "Closer",
    artist: "The Chainsmokers/Halsey",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=423228325",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951167389372164",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=423228325",
  },
  {
    name: "All We Know",
    artist: "The Chainsmokers/Phoebe Ryan",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=432698441",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170372861476",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=432698441",
  },
  {
    name: "Attention",
    artist: "Charlie Puth",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=473817398",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951165991701088",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=473817398",
  },
  {
    name: "Blank Space",
    artist: "Taylor Swift",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=29572501",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=18771962022688349",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=29572501",
  },
  {
    name: "Levitating",
    artist: "Dua Lipa",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1818819807",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169044859947",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1818819807",
  },
  {
    name: "Firestone",
    artist: "Kygo/Conrad Sewell",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=407450701",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951167362382027",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=407450701",
  },
  {
    name: "Way Back",
    artist: "Vicetone/Cozi Zuehlsdorff",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=543987451",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951163311532318",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=543987451",
  },
  {
    name: "Reverie",
    artist: "ILLENIUM/Dana Salah",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=403710535",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168786165632",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=403710535",
  },
  {
    name: "Windfall",
    artist: "TheFatRat",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=29774609",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169808219094",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=29774609",
  },
  {
    name: "Duvet",
    artist: "Bôa",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=3956911",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170485945191",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=3956911",
  },
];

function initMusicPlayer(data) {
        const ap = new APlayer({
            container: document.getElementById('aplayer'),
            order: 'random',
            preload: 'auto',
            listMaxHeight: '336px',
            volume: '0.5',
            mutex: true,
            lrcType: 3,
            audio: data,
        });

        /* 底栏歌词 */
        setInterval(function () {
    const lrcCurrentText = $(".aplayer-lrc-current").text();
    $("#lrc").html(`<span class="lrc-show">${lrcCurrentText}</span>`);
}, 500);

        /* 音乐通知及控制 */
        ap.on('play', function () {
            music = $(".aplayer-title").text() + $(".aplayer-author").text();
            iziToast.info({
                timeout: 4000,
                icon: "fa-solid fa-circle-play",
                displayMode: 'replace',
                message: music
            });
            $("#play").html("<i class='fa-solid fa-pause'>");
            $("#music-name").html($(".aplayer-title").text() + $(".aplayer-author").text());
            if ($(document).width() >= 990) {
                $('.power').css("cssText", "display:none");
                $('#lrc').css("cssText", "display:block !important");
            };
            // Notification.requestPermission().then(res => {
            //     console.log(res)
            // });
            // new Notification('音乐通知', {
            //     body: '正在播放：' + music,
            //     tag: 1
            // });
        });

        ap.on('pause', function () {
            $("#play").html("<i class='fa-solid fa-play'>");
            if ($(document).width() >= 990) {
                $('#lrc').css("cssText", "display:none !important");
                $('.power').css("cssText", "display:block");
            }
        });

        $("#music").hover(function () {
            $('.music-text').css("display", "none");
            $('.music-volume').css("display", "flex");
        }, function () {
            $('.music-text').css("display", "block");
            $('.music-volume').css("display", "none");
        })

        /* 一言与音乐切换 */
        $('#open-music').on('click', function () {
            $('#hitokoto').css("display", "none");
            $('#music').css("display", "flex");
        });

        $("#hitokoto").hover(function () {
            $('#open-music').css("display", "flex");
        }, function () {
            $('#open-music').css("display", "none");
        })

        $('#music-close').on('click', function () {
            $('#music').css("display", "none");
            $('#hitokoto').css("display", "flex");
        });

        /* 上下曲 */
        $('#play').on('click', function () {
            ap.toggle();
            $("#music-name").html($(".aplayer-title").text() + $(".aplayer-author").text());
        });

        $('#last').on('click', function () {
            ap.skipBack();
            ap.play();
            $("#music-name").html($(".aplayer-title").text() + $(".aplayer-author").text());
        });

        $('#next').on('click', function () {
            ap.skipForward();
            ap.play();
            $("#music-name").html($(".aplayer-title").text() + $(".aplayer-author").text());
        });

        window.onkeydown = function (e) {
            if (e.keyCode == 32) {
                ap.toggle();
            }
        }

        /* 打开音乐列表 */
        $('#music-open').on('click', function () {
            if ($(document).width() >= 990) {
                $('#box').css("display", "block");
                $('#row').css("display", "none");
                $('#more').css("cssText", "display:none !important");
            }
        });

        //音量调节
        $("#volume").on('input propertychange touchend', function () {
            let x = $("#volume").val();
            ap.volume(x, true);
            if (x == 0) {
                $("#volume-ico").html("<i class='fa-solid fa-volume-xmark'></i>");
            } else if (x > 0 && x <= 0.3) {
                $("#volume-ico").html("<i class='fa-solid fa-volume-off'></i>");
            } else if (x > 0.3 && x <= 0.6) {
                $("#volume-ico").html("<i class='fa-solid fa-volume-low'></i>");
            } else {
                $("#volume-ico").html("<i class='fa-solid fa-volume-high'></i>");
            }
        });

        /* 打开页面自动随机播放（order: 'random' 已随机选好第一首） */
        // 浏览器通常拦截无交互的有声自动播放：先尝试直接播放，被拦截时在用户首次交互后开始
        const gestureEvents = ["pointerdown", "touchstart", "click"];
        const startOnGesture = function () {
            gestureEvents.forEach(function (evt) {
                document.removeEventListener(evt, startOnGesture, true);
            });
            if (ap.paused) {
                ap.play();
            }
        };
        ap.play();
        setTimeout(function () {
            if (ap.paused) {
                gestureEvents.forEach(function (evt) {
                    document.addEventListener(evt, startOnGesture, true);
                });
                iziToast.info({
                    timeout: 4000,
                    icon: "fa-solid fa-circle-play",
                    displayMode: "replace",
                    message: "浏览器限制了自动播放，点击页面任意位置开始播放音乐",
                });
            }
        }, 800);
}

try {
    initMusicPlayer(musicList);
} catch (err) {
    console.error("音乐播放器加载失败：" + err);
    setTimeout(function () {
        iziToast.info({
            timeout: 8000,
            icon: "fa-solid fa-circle-exclamation",
            displayMode: 'replace',
            message: '音乐播放器加载失败'
        });
    }, 3800);
}
