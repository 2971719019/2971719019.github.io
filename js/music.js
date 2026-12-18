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
    name: "言って。",
    artist: "ヨルシカ",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=487527980",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=19162288649094546",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=487527980",
    duration: 242230,
  },
  {
    name: "春を告げる",
    artist: "yama",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1486106274",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166635875996",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1486106274",
    duration: 196497,
  },
  {
    name: "βios",
    artist: "澤野弘之/小林未郁",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=30431362",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=7721870161993397",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=30431362",
    duration: 275000,
  },
  {
    name: "晩餐歌 - Bansanka",
    artist: "tuki.",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2120442088",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170655374041",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2120442088",
    duration: 215853,
  },
  {
    name: "unomi",
    artist: "別野加奈",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=421807898",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170095565151",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=421807898",
    duration: 545142,
  },
  {
    name: "gentle heart",
    artist: "牛尾憲輔",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2055197536",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168675399206",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2055197536",
    duration: 105496,
  },
  {
    name: "Route Sentimental",
    artist: "横山克",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1961281708",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951167623865569",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1961281708",
    duration: 97560,
  },
  {
    name: "Graf",
    artist: "Haruka Nakamura",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=22744930",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169722029394",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=22744930",
    duration: 455080,
  },
  {
    name: "8の季節",
    artist: "Haruka Nakamura",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2600522738",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169703704961",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2600522738",
    duration: 103906,
  },
  {
    name: "Because",
    artist: "手嶌葵/菅野よう子",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=656450",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951165393805545",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=656450",
    duration: 148630,
  },
  {
    name: "The Island Funeral",
    artist: "INSPIRATIVE",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=509655784",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=18272783742575777",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=509655784",
    duration: 297272,
  },
  {
    name: "One Day We Will Be Together",
    artist: "Nao'ymt",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=28152639",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=5891183301669959",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=28152639",
    duration: 310000,
  },
  {
    name: "Reverie",
    artist: "ILLENIUM/Dana Salah",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=403710535",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168786165632",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=403710535",
    duration: 299656,
  },
  {
    name: "Windfall",
    artist: "TheFatRat",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=29774609",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169808219094",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=29774609",
    duration: 228382,
  },
  {
    name: "誰かの願いが叶うころ",
    artist: "宇多田ヒカル",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=666514",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951163083475165",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=666514",
    duration: 268027,
  },
  {
    name: "Flavor Of Life (Ballad Version)",
    artist: "宇多田ヒカル",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=666393",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170074926057",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=666393",
    duration: 325346,
  },
  {
    name: "Intentions",
    artist: "宇多田ヒカル",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=3456892236",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951174218577422",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=3456892236",
    duration: 216973,
  },
  {
    name: "Rewrite",
    artist: "milet",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1388137930",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168161558843",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1388137930",
    duration: 245992,
  },
  {
    name: "Imaginary Love",
    artist: "milet",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1842194707",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166203340907",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1842194707",
    duration: 231201,
  },
  {
    name: "Fine Line",
    artist: "milet",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1842194706",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166203340907",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1842194706",
    duration: 201572,
  },
  {
    name: "闇に降る雨",
    artist: "椎名林檎",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=22719261",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=714682558076563",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=22719261",
    duration: 303600,
  },
  {
    name: "桜色舞うころ",
    artist: "中島美嘉/溝口肇",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=30854469",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951167909801612",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=30854469",
    duration: 309893,
  },
  {
    name: "神様",
    artist: "ゲシュタルト乙女",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2150753897",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169593600756",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2150753897",
    duration: 207000,
  },
  {
    name: "空相(オモテウラ)",
    artist: "花澤香菜/网易阴阳师手游",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1861594660",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166182820623",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1861594660",
    duration: 205162,
  },
  {
    name: "刹那、夏が終わっていく",
    artist: "こはならむ",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2733685504",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951171783651557",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2733685504",
    duration: 212000,
  },
  {
    name: "メドレーの観察",
    artist: "明透",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=3438048323",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951173961015100",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=3438048323",
    duration: 209655,
  },
  {
    name: "メガネを外して",
    artist: "乃紫",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=3332310402",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951172485644137",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=3332310402",
    duration: 189854,
  },
  {
    name: "孤独の鯨 - The Lonely Whale",
    artist: "tuki.",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2650421484",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170191064683",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2650421484",
    duration: 217173,
  },
  {
    name: "ひゅるりらぱっぱ - HYURURIRAPAPPA",
    artist: "tuki.",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2604624069",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169746707239",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2604624069",
    duration: 200226,
  },
  {
    name: "a.m.3:21",
    artist: "yama",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1896176735",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166635874986",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1896176735",
    duration: 208409,
  },
  {
    name: "WHITE ALBUM",
    artist: "平野綾",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=32303030",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=7824124744135817",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=32303030",
    duration: 281706,
  },
  {
    name: "DADDY! DADDY! DO!",
    artist: "鈴木雅之/鈴木愛理",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1440648326",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951164900081558",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1440648326",
    duration: 254640,
  },
  {
    name: "resetless heart",
    artist: "牛尾憲輔",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=3373699087",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951173106442365",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=3373699087",
    duration: 134528,
  },
  {
    name: "the shine",
    artist: "牛尾憲輔",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2045888315",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168600126660",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2045888315",
    duration: 114970,
  },
  {
    name: "Release My Soul <MOD> -Instrumental-",
    artist: "澤野弘之",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=411349071",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=1398578798804678",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=411349071",
    duration: 277893,
  },
  {
    name: "Hill Of Sorrow <MOD> -Instrumental-",
    artist: "澤野弘之",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=411349072",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=1398578798804678",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=411349072",
    duration: 250707,
  },
  {
    name: "キネマ",
    artist: "別野加奈",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=421807905",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170095565151",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=421807905",
    duration: 527998,
  },
  {
    name: "濾過装置の悲しい仕組み",
    artist: "別野加奈",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=421807902",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951170095565151",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=421807902",
    duration: 490909,
  },
  {
    name: "The Star-Bound Bird",
    artist: "PROJECT ACES/渡辺量",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=3452771779",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951174154897821",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=3452771779",
    duration: 464173,
  },
  {
    name: "Song of Wings",
    artist: "PROJECT ACES/Lina Cooper/小林啓樹/北谷光浩",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=3452774225",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951174154897821",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=3452774225",
    duration: 279253,
  },
  {
    name: "Radiant",
    artist: "塞壬唱片-MSR/Forts",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1890402858",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951166563280906",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1890402858",
    duration: 252272,
  },
  {
    name: "春弦",
    artist: "塞壬唱片-MSR/横山克",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1436614177",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951164860965324",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1436614177",
    duration: 197350,
  },
  {
    name: "Actress in time layers",
    artist: "平沢進",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=29774185",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951163010381540",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=29774185",
    duration: 352986,
  },
  {
    name: "夜釣り",
    artist: "ミツメ",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1963704569",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951167665883527",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1963704569",
    duration: 193000,
  },
  {
    name: "Stars [Conro Remix]",
    artist: "Vicetone/Jonny Rose/Conro",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=29922414",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=3240260770098390",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=29922414",
    duration: 330000,
  },
  {
    name: "Fortress",
    artist: "ILLENIUM/Joni Fatora",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=403711526",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168786165632",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=403711526",
    duration: 203661,
  },
  {
    name: "Xenogenesis",
    artist: "TheFatRat",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=29771215",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951169808206339",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=29771215",
    duration: 233379,
  },
  {
    name: "From The Start",
    artist: "Laufey",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=2047103213",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168609507265",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=2047103213",
    duration: 169573,
  },
  {
    name: "Shelter",
    artist: "Porter Robinson/Madeon",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=425280053",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951174298844315",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=425280053",
    duration: 218971,
  },
  {
    name: "2 soon",
    artist: "keshi",
    url: "https://api.injahow.cn/meting/?server=netease&type=url&id=1303019276",
    pic: "https://api.injahow.cn/meting/?server=netease&type=pic&id=109951168789057630",
    lrc: "https://api.injahow.cn/meting/?server=netease&type=lrc&id=1303019276",
    duration: 206511,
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

        /* 防止 VIP 歌曲只返回试听片段：实际时长明显短于歌曲时长时自动跳过 */
        let previewSkips = 0;
        ap.audio.addEventListener("loadedmetadata", function () {
            const audio = ap.list.audios[ap.list.index] || {};
            const expected = audio.duration ? audio.duration / 1000 : 0;
            const actual = ap.audio.duration;
            if (!expected || !isFinite(actual) || actual <= 0) return;
            if (actual < expected * 0.5) {
                if (previewSkips < 3) {
                    previewSkips++;
                    iziToast.info({
                        timeout: 3000,
                        icon: "fa-solid fa-circle-exclamation",
                        displayMode: "replace",
                        message: "该歌曲为 VIP 试听片段，已自动跳过",
                    });
                    ap.skipForward();
                    ap.play();
                }
            } else {
                previewSkips = 0;
            }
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
