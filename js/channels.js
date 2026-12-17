// Lista actualizada y curada de canales MEQUE TV (Deportes, Colombia, Infantiles, Peliculas, Investigacion, LatinosVariedades)
const MEQUE_CHANNELS = [
  {
    "id": "ch-1",
    "number": 1,
    "name": "00s Replay",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62ba60f059624e000781c436.m3u8",
    "description": "Canal de la categoría Movies: 00s Replay. · Ref #1"
  },
  {
    "id": "ch-2",
    "number": 2,
    "name": "3ABN Kids (720p)",
    "category": "Infantiles",
    "url": "https://3abn.bozztv.com/3abn2/Kids_live/smil:Kids_live.smil/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids;Religious: 3ABN Kids (720p). · Ref #22"
  },
  {
    "id": "ch-3",
    "number": 3,
    "name": "3Cat Plats bruts (1080p)",
    "category": "Peliculas",
    "url": "https://fast-tailor.3catdirectes.cat/v1/channel/ccma-channel2/hls.m3u8",
    "description": "Canal de la categoría Classic;Comedy;Public;Series: 3Cat Plats bruts (1080p). · Ref #33"
  },
  {
    "id": "ch-4",
    "number": 4,
    "name": "4 Fun Kids (576i)",
    "category": "Infantiles",
    "url": "https://stream.4fun.tv:8889/hls/4fk.m3u8",
    "description": "Canal de la categoría Kids: 4 Fun Kids (576i). · Ref #44"
  },
  {
    "id": "ch-5",
    "number": 5,
    "name": "4Kids TV (1080p)",
    "category": "Infantiles",
    "url": "http://edge01.cdn.omxx.net/live/ar/dz/xx/algerian_4kids/index.m3u8",
    "description": "Canal de la categoría Kids: 4Kids TV (1080p). · Ref #46"
  },
  {
    "id": "ch-6",
    "number": 6,
    "name": "5 Cops",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d2c571faeb3e2738ae27933.m3u8",
    "description": "Canal de la categoría Series: 5 Cops. · Ref #52"
  },
  {
    "id": "ch-7",
    "number": 7,
    "name": "5Gold (1080p)",
    "category": "Deportes",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_gold/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: 5Gold (1080p). · Ref #54"
  },
  {
    "id": "ch-8",
    "number": 8,
    "name": "5Live (1080p)",
    "category": "Deportes",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_live/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: 5Live (1080p). · Ref #55"
  },
  {
    "id": "ch-9",
    "number": 9,
    "name": "5Max (1080p)",
    "category": "Deportes",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_max/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: 5Max (1080p). · Ref #56"
  },
  {
    "id": "ch-10",
    "number": 10,
    "name": "5 minut tishiny (1080p)",
    "category": "Peliculas",
    "url": "https://cdn-dvr.ntv.ru/5_minut_tishiny/index.m3u8",
    "description": "Canal de la categoría Series: 5 minut tishiny (1080p). · Ref #57"
  },
  {
    "id": "ch-11",
    "number": 11,
    "name": "5Plus (1080p)",
    "category": "Deportes",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_plus/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: 5Plus (1080p). · Ref #58"
  },
  {
    "id": "ch-12",
    "number": 12,
    "name": "5Sport 4K (1080p)",
    "category": "Deportes",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_4k_avc/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: 5Sport 4K (1080p). · Ref #60"
  },
  {
    "id": "ch-13",
    "number": 13,
    "name": "5Sport",
    "category": "Deportes",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: 5Sport. · Ref #61"
  },
  {
    "id": "ch-14",
    "number": 14,
    "name": "5Stars (1080p)",
    "category": "Deportes",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_starz/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: 5Stars (1080p). · Ref #62"
  },
  {
    "id": "ch-15",
    "number": 15,
    "name": "6'eren",
    "category": "Investigacion",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=2746922057",
    "description": "Canal de la categoría Documentary: 6'eren. · Ref #64"
  },
  {
    "id": "ch-16",
    "number": 16,
    "name": "7th Heaven",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6728cab6e482950008b76d8c.m3u8",
    "description": "Canal de la categoría Series: 7th Heaven. · Ref #76"
  },
  {
    "id": "ch-17",
    "number": 17,
    "name": "7th Heaven DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6728c9c85534bb0008b320a4.m3u8",
    "description": "Canal de la categoría Series: 7th Heaven DK. · Ref #77"
  },
  {
    "id": "ch-18",
    "number": 18,
    "name": "7th Heaven NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6728ca75529ac9000830ab14.m3u8",
    "description": "Canal de la categoría Series: 7th Heaven NO. · Ref #78"
  },
  {
    "id": "ch-19",
    "number": 19,
    "name": "13C (1080p)",
    "category": "Investigacion",
    "url": "https://origin.dpsgo.com/ssai/event/GI-9cp_bT8KcerLpZwkuhw/master.m3u8",
    "description": "Canal de la categoría Culture: 13C (1080p). · Ref #107"
  },
  {
    "id": "ch-20",
    "number": 20,
    "name": "13 Kids (1080p)",
    "category": "Infantiles",
    "url": "https://origin.dpsgo.com/ssai/event/LhHrVtyeQkKZ-Ye_xEU75g/master.m3u8",
    "description": "Canal de la categoría Kids: 13 Kids (1080p). · Ref #112"
  },
  {
    "id": "ch-21",
    "number": 21,
    "name": "13T (720p)",
    "category": "Peliculas",
    "url": "https://origin.dpsgo.com/ssai/event/f4TrySe8SoiGF8Lu3EIq1g/master.m3u8",
    "description": "Canal de la categoría Series: 13T (720p). · Ref #116"
  },
  {
    "id": "ch-22",
    "number": 22,
    "name": "24 Horas (Chile) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://186.33.57.100:8000/play/a2sy/index.m3u8",
    "description": "Canal de la categoría News: 24 Horas (Chile) (1080p). · Ref #124"
  },
  {
    "id": "ch-23",
    "number": 23,
    "name": "24 Hour Free Movies (720p)",
    "category": "Peliculas",
    "url": "https://d1j2u714xk898n.cloudfront.net/scheduler/scheduleMaster/145.m3u8",
    "description": "Canal de la categoría Movies: 24 Hour Free Movies (720p). · Ref #128"
  },
  {
    "id": "ch-24",
    "number": 24,
    "name": "30A Golf Kingdom (720p)",
    "category": "Deportes",
    "url": "https://30a-tv.com/feeds/vidaa/golf.m3u8",
    "description": "Canal de la categoría Sports: 30A Golf Kingdom (720p). · Ref #137"
  },
  {
    "id": "ch-25",
    "number": 25,
    "name": "30A Loomered TV",
    "category": "Investigacion",
    "url": "https://30a-tv.com/loomer.m3u8",
    "description": "Canal de la categoría Documentary;News: 30A Loomered TV. · Ref #140"
  },
  {
    "id": "ch-26",
    "number": 26,
    "name": "30A TV Classic Movies (720p)",
    "category": "Peliculas",
    "url": "https://30a-tv.com/feeds/pzaz/30atvmovies.m3u8",
    "description": "Canal de la categoría Movies: 30A TV Classic Movies (720p). · Ref #147"
  },
  {
    "id": "ch-27",
    "number": 27,
    "name": "48 Hours (1080p)",
    "category": "Peliculas",
    "url": "https://dai.google.com/linear/hls/event/JUr94WL2QAiVpGNHY5n5dA/master.m3u8",
    "description": "Canal de la categoría Series: 48 Hours (1080p). · Ref #152"
  },
  {
    "id": "ch-28",
    "number": 28,
    "name": "48 Hours CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e925bc68d18a00077bb990.m3u8",
    "description": "Canal de la categoría Series: 48 Hours CA. · Ref #153"
  },
  {
    "id": "ch-29",
    "number": 29,
    "name": "50 Cent Action (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68487fb3f212bedacf5a53e3.m3u8",
    "description": "Canal de la categoría Movies;Series: 50 Cent Action (720p). · Ref #155"
  },
  {
    "id": "ch-30",
    "number": 30,
    "name": "60 Days In by A&E (1080p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/stvp-USBD42000073E",
    "description": "Canal de la categoría Entertainment: 60 Days In by A&E (1080p). · Ref #157"
  },
  {
    "id": "ch-31",
    "number": 31,
    "name": "70s Cinema",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f4d878d3d19b30007d2e782.m3u8",
    "description": "Canal de la categoría Movies: 70s Cinema. · Ref #159"
  },
  {
    "id": "ch-32",
    "number": 32,
    "name": "80s Rewind",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ca525b650be2571e3943c63.m3u8",
    "description": "Canal de la categoría Movies: 80s Rewind. · Ref #160"
  },
  {
    "id": "ch-33",
    "number": 33,
    "name": "90's Kids",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6452c814939a590008567a3b.m3u8",
    "description": "Canal de la categoría Kids: 90's Kids. · Ref #163"
  },
  {
    "id": "ch-34",
    "number": 34,
    "name": "90s Kids TV 2",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6452c77ed3fdde00080eb3a8.m3u8",
    "description": "Canal de la categoría Kids: 90s Kids TV 2. · Ref #164"
  },
  {
    "id": "ch-35",
    "number": 35,
    "name": "90s Throwback",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f4d86f519358a00072b978e.m3u8",
    "description": "Canal de la categoría Movies: 90s Throwback. · Ref #165"
  },
  {
    "id": "ch-36",
    "number": 36,
    "name": "123TV (480p)",
    "category": "Infantiles",
    "url": "http://200.59.191.177:8000/play/a0lb/index.m3u8",
    "description": "Canal de la categoría Kids: 123TV (480p). · Ref #176"
  },
  {
    "id": "ch-37",
    "number": 37,
    "name": "312 Kino (406p)",
    "category": "Peliculas",
    "url": "http://176.126.166.43:1935/live/312kino/playlist.m3u8",
    "description": "Canal de la categoría Movies: 312 Kino (406p). · Ref #178"
  },
  {
    "id": "ch-38",
    "number": 38,
    "name": "365 days TV (576p)",
    "category": "Investigacion",
    "url": "https://fs.uplink.kz/365_dney/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Documentary: 365 days TV (576p). · Ref #185"
  },
  {
    "id": "ch-39",
    "number": 39,
    "name": "2900 Happiness",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6720bc6cdaad7f000872a6e2.m3u8",
    "description": "Canal de la categoría Series: 2900 Happiness. · Ref #189"
  },
  {
    "id": "ch-40",
    "number": 40,
    "name": "90210",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65a67dd13af63d0008257f17.m3u8",
    "description": "Canal de la categoría Series: 90210. · Ref #190"
  },
  {
    "id": "ch-41",
    "number": 41,
    "name": "&TV International (1080p)",
    "category": "Peliculas",
    "url": "https://3f56f997.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9BbmRUVl9ITFM/playlist.m3u8",
    "description": "Canal de la categoría Movies: &TV International (1080p). · Ref #192"
  },
  {
    "id": "ch-42",
    "number": 42,
    "name": "+MaisUm (720p)",
    "category": "Peliculas",
    "url": "https://stream.ichibansys.com:3230/hybrid/play.m3u8",
    "description": "Canal de la categoría Entertainment;General;Movies;Music: +MaisUm (720p). · Ref #193"
  },
  {
    "id": "ch-43",
    "number": 43,
    "name": ".sci-fi (576p)",
    "category": "Investigacion",
    "url": "http://31.148.48.15/SONY_SCI_FI/index.m3u8",
    "description": "Canal de la categoría Science: .sci-fi (576p). · Ref #196"
  },
  {
    "id": "ch-44",
    "number": 44,
    "name": "A2 (576p)",
    "category": "Peliculas",
    "url": "http://58.147.140.106:8000/play/a0jj/index.m3u8",
    "description": "Canal de la categoría Series: A2 (576p). · Ref #200"
  },
  {
    "id": "ch-45",
    "number": 45,
    "name": "A2i Naija (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://stream.sen-gt.com/A2iNaija/myStream/playlist.m3u8",
    "description": "Canal de la categoría Education: A2i Naija (720p) [Not 24/7]. · Ref #203"
  },
  {
    "id": "ch-46",
    "number": 46,
    "name": "A24 Paraguay (1080p)",
    "category": "LatinosVariedades",
    "url": "https://a24-live.argosworkspace.com/a24/index.m3u8",
    "description": "Canal de la categoría News: A24 Paraguay (1080p). · Ref #211"
  },
  {
    "id": "ch-47",
    "number": 47,
    "name": "A Spor SD (1080p)",
    "category": "Deportes",
    "url": "https://rnttwmjcin.turknet.ercdn.net/lcpmvefbyo/aspor/aspor.m3u8",
    "description": "Canal de la categoría Sports: A Spor SD (1080p). · Ref #217"
  },
  {
    "id": "ch-48",
    "number": 48,
    "name": "A&E Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://138.121.15.230:9002/A&E/index.m3u8",
    "description": "Canal de la categoría Entertainment: A&E Latin America (1080p). · Ref #218"
  },
  {
    "id": "ch-49",
    "number": 49,
    "name": "A&E Latin America Brazil (720p)",
    "category": "Investigacion",
    "url": "http://79.127.238.228:14551",
    "description": "Canal de la categoría Entertainment: A&E Latin America Brazil (720p). · Ref #219"
  },
  {
    "id": "ch-50",
    "number": 50,
    "name": "A+ Kids",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/a_plus/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: A+ Kids. · Ref #221"
  },
  {
    "id": "ch-51",
    "number": 51,
    "name": "Abai TV (720p)",
    "category": "Investigacion",
    "url": "https://abaitv-stream.qazcdn.com/abaitv/abaitv/playlist.m3u8",
    "description": "Canal de la categoría Culture: Abai TV (720p). · Ref #245"
  },
  {
    "id": "ch-52",
    "number": 52,
    "name": "ABC Entertains (720p)",
    "category": "Infantiles",
    "url": "https://c.mjh.nz/abc-me.m3u8",
    "description": "Canal de la categoría Education;Kids: ABC Entertains (720p). · Ref #275"
  },
  {
    "id": "ch-53",
    "number": 53,
    "name": "ABC Kids",
    "category": "Infantiles",
    "url": "https://c.mjh.nz/abc-kids.m3u8",
    "description": "Canal de la categoría Kids: ABC Kids. · Ref #276"
  },
  {
    "id": "ch-54",
    "number": 54,
    "name": "ABC-TV Paraguay",
    "category": "LatinosVariedades",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/7.m3u8",
    "description": "Canal de la categoría News: ABC-TV Paraguay. · Ref #300"
  },
  {
    "id": "ch-55",
    "number": 55,
    "name": "ABN Bible Movies Channel (720p)",
    "category": "Peliculas",
    "url": "https://mediaserver.abnvideos.com/streams/abnbiblemovies.m3u8",
    "description": "Canal de la categoría Movies;Religious: ABN Bible Movies Channel (720p). · Ref #308"
  },
  {
    "id": "ch-56",
    "number": 56,
    "name": "Acapulco Shore",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61a52615cbef2500072876e2.m3u8",
    "description": "Canal de la categoría Series: Acapulco Shore. · Ref #325"
  },
  {
    "id": "ch-57",
    "number": 57,
    "name": "Acapulco Shore US",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64dab1f835425100080e1e7b.m3u8",
    "description": "Canal de la categoría Series: Acapulco Shore US. · Ref #326"
  },
  {
    "id": "ch-58",
    "number": 58,
    "name": "ACC Digital Network (1080p)",
    "category": "Deportes",
    "url": "https://raycom-accdn-firetv.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: ACC Digital Network (1080p). · Ref #329"
  },
  {
    "id": "ch-59",
    "number": 59,
    "name": "ACI Sport TV SD (1080p)",
    "category": "Deportes",
    "url": "https://webstream.multistream.it/memfs/e2cb3629-c1a2-495b-b43a-9eb386f04ed8.m3u8",
    "description": "Canal de la categoría Sports: ACI Sport TV SD (1080p). · Ref #345"
  },
  {
    "id": "ch-60",
    "number": 60,
    "name": "ACL Cornhole TV (1080p)",
    "category": "Deportes",
    "url": "https://bbb-aclco-victoryplus.otteravision.com/bbb/aclco/aclco.m3u8",
    "description": "Canal de la categoría Sports: ACL Cornhole TV (1080p). · Ref #346"
  },
  {
    "id": "ch-61",
    "number": 61,
    "name": "Action 24 (1080p) [Not 24/7]",
    "category": "Peliculas",
    "url": "http://actionlive.siliconweb.com/actionabr/actiontv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Action 24 (1080p) [Not 24/7]. · Ref #349"
  },
  {
    "id": "ch-62",
    "number": 62,
    "name": "Action (540p)",
    "category": "Peliculas",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/action/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Movies: Action (540p). · Ref #350"
  },
  {
    "id": "ch-63",
    "number": 63,
    "name": "ADN TV+ (720p)",
    "category": "Infantiles",
    "url": "https://d3b73b34o7cvkq.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-gz2sgqzp076kf/adn.m3u8",
    "description": "Canal de la categoría Animation: ADN TV+ (720p). · Ref #368"
  },
  {
    "id": "ch-64",
    "number": 64,
    "name": "ADO TV (720p)",
    "category": "Deportes",
    "url": "https://strhls.streamakaci.tv/ortb/ortb2-multi/playlist.m3u8",
    "description": "Canal de la categoría Kids;Sports: ADO TV (720p). · Ref #370"
  },
  {
    "id": "ch-65",
    "number": 65,
    "name": "Adrenalina Pura TV (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61b793ccf571b80007b7a610.m3u8",
    "description": "Canal de la categoría Movies: Adrenalina Pura TV (720p). · Ref #372"
  },
  {
    "id": "ch-66",
    "number": 66,
    "name": "Adrenalina Pura TV Brazil",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61b790b985706b00072cb797.m3u8",
    "description": "Canal de la categoría Movies: Adrenalina Pura TV Brazil. · Ref #373"
  },
  {
    "id": "ch-67",
    "number": 67,
    "name": "Adult Swim Black Jesus (1080p) [Not 24/7;Geo-blocked]",
    "category": "Peliculas",
    "url": "https://adultswim-vodlive.cdn.turner.com/live/black-jesus/stream.m3u8",
    "description": "Canal de la categoría Series: Adult Swim Black Jesus (1080p) [Not 24/7;Geo-blocked]. · Ref #378"
  },
  {
    "id": "ch-68",
    "number": 68,
    "name": "Adult Swim Primal (1080p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://adultswim-vodlive.cdn.turner.com/live/primal/stream.m3u8",
    "description": "Canal de la categoría Animation: Adult Swim Primal (1080p) [Not 24/7]. · Ref #385"
  },
  {
    "id": "ch-69",
    "number": 69,
    "name": "Adult Swim The Eric Andre Show (1080p) [Not 24/7;Geo-blocked]",
    "category": "Peliculas",
    "url": "https://adultswim-vodlive.cdn.turner.com/live/eric-andre/stream.m3u8",
    "description": "Canal de la categoría Series: Adult Swim The Eric Andre Show (1080p) [Not 24/7;Geo-blocked]. · Ref #389"
  },
  {
    "id": "ch-70",
    "number": 70,
    "name": "Adventure Earth (1080p)",
    "category": "Investigacion",
    "url": "https://a57e9c69976649b582a8d7604c00e69a.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RlaxxTV-eu_AdventureEarth/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Adventure Earth (1080p). · Ref #392"
  },
  {
    "id": "ch-71",
    "number": 71,
    "name": "Afarin Baxcha (1080p)",
    "category": "Infantiles",
    "url": "https://5dcabf026b188.streamlock.net/afarinTV/livestream/playlist.m3u8",
    "description": "Canal de la categoría Kids: Afarin Baxcha (1080p). · Ref #397"
  },
  {
    "id": "ch-72",
    "number": 72,
    "name": "Afarin TV (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://65f16f0fdfc51.streamlock.net/afarinTV/livestream/playlist.m3u8",
    "description": "Canal de la categoría Kids: Afarin TV (720p) [Not 24/7]. · Ref #398"
  },
  {
    "id": "ch-73",
    "number": 73,
    "name": "Afghan Nobel Movies (720p)",
    "category": "Peliculas",
    "url": "https://live.relentlessinnovations.net:1936/afghannobel/afghannobel/playlist.m3u8",
    "description": "Canal de la categoría Movies: Afghan Nobel Movies (720p). · Ref #400"
  },
  {
    "id": "ch-74",
    "number": 74,
    "name": "Aflam (1080p)",
    "category": "Peliculas",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx001/playlist.m3u8",
    "description": "Canal de la categoría Movies: Aflam (1080p). · Ref #404"
  },
  {
    "id": "ch-75",
    "number": 75,
    "name": "Afra Film",
    "category": "Peliculas",
    "url": "https://afrafhls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Afra Film. · Ref #408"
  },
  {
    "id": "ch-76",
    "number": 76,
    "name": "Afra Series",
    "category": "Peliculas",
    "url": "https://afrashls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Series: Afra Series. · Ref #409"
  },
  {
    "id": "ch-77",
    "number": 77,
    "name": "Africa 24 Sport (1080p)",
    "category": "Deportes",
    "url": "https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8",
    "description": "Canal de la categoría News;Sports: Africa 24 Sport (1080p). · Ref #412"
  },
  {
    "id": "ch-78",
    "number": 78,
    "name": "Afro Magic Channel",
    "category": "Investigacion",
    "url": "https://video1.getstreamhosting.com:1936/8306/8306/playlist.m3u8",
    "description": "Canal de la categoría Culture: Afro Magic Channel. · Ref #419"
  },
  {
    "id": "ch-79",
    "number": 79,
    "name": "Afroculture TV",
    "category": "Investigacion",
    "url": "https://streamtv.cmediahosthosting.net:3836/live/myafroculturelive.m3u8",
    "description": "Canal de la categoría Culture: Afroculture TV. · Ref #421"
  },
  {
    "id": "ch-80",
    "number": 80,
    "name": "Agricultura TV (1080p)",
    "category": "Investigacion",
    "url": "https://redirector.rudo.video/hls-video/ey6283je82983je9823je8jowowiekldk9838274/921tv/921tv.smil/playlist.m3u8",
    "description": "Canal de la categoría Outdoor: Agricultura TV (1080p). · Ref #431"
  },
  {
    "id": "ch-81",
    "number": 81,
    "name": "Agro TV (Peru) (720p)",
    "category": "LatinosVariedades",
    "url": "https://live-evg8.tv360.bitel.com.pe/bitel/agroSRT/playlist.m3u8",
    "description": "Canal de la categoría Outdoor: Agro TV (Peru) (720p). · Ref #433"
  },
  {
    "id": "ch-82",
    "number": 82,
    "name": "Agro TV (Turkiye) (1080p)",
    "category": "Investigacion",
    "url": "https://agro.fatihdemirsoy.com:8181/memfs/master.m3u8",
    "description": "Canal de la categoría Education;Outdoor: Agro TV (Turkiye) (1080p). · Ref #435"
  },
  {
    "id": "ch-83",
    "number": 83,
    "name": "AgroCanal (720p)",
    "category": "Investigacion",
    "url": "http://170.83.49.66:8083/AGROCANALHD/index.m3u8",
    "description": "Canal de la categoría Education;Outdoor: AgroCanal (720p). · Ref #438"
  },
  {
    "id": "ch-84",
    "number": 84,
    "name": "Akili Kids! (720p)",
    "category": "Infantiles",
    "url": "https://m6.livecdn.io/akilikids.co.ke/akilikids.smil/playlist.m3u8",
    "description": "Canal de la categoría Kids: Akili Kids! (720p). · Ref #467"
  },
  {
    "id": "ch-85",
    "number": 85,
    "name": "Al Alamiya 2",
    "category": "Investigacion",
    "url": "http://82.212.74.98:8000/live/7815.m3u8",
    "description": "Canal de la categoría Education: Al Alamiya 2. · Ref #472"
  },
  {
    "id": "ch-86",
    "number": 86,
    "name": "Al Arabiya Programs (1280p)",
    "category": "Investigacion",
    "url": "https://live.alarabiya.net/alarabiapublish/aaprograms.smil/playlist.m3u8",
    "description": "Canal de la categoría Documentary;News: Al Arabiya Programs (1280p). · Ref #475"
  },
  {
    "id": "ch-87",
    "number": 87,
    "name": "Al Hiwar TV (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://mn-nl.mncdn.com/alhiwar_live/smil:alhiwar.smil/playlist.m3u8",
    "description": "Canal de la categoría Education: Al Hiwar TV (1080p) [Not 24/7]. · Ref #482"
  },
  {
    "id": "ch-88",
    "number": 88,
    "name": "Al Iraqia Sport (720p)",
    "category": "Deportes",
    "url": "https://imn-live.esite-lab.com/hls/iraqia-sports-1.m3u8",
    "description": "Canal de la categoría Sports: Al Iraqia Sport (720p). · Ref #487"
  },
  {
    "id": "ch-89",
    "number": 89,
    "name": "Alankar TV (720p)",
    "category": "Peliculas",
    "url": "https://livetv.tarangplus.in/alankar-origin/live/playlist.m3u8",
    "description": "Canal de la categoría Movies: Alankar TV (720p). · Ref #545"
  },
  {
    "id": "ch-90",
    "number": 90,
    "name": "Alerte a Malibu",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60afaa535580be0007ac9ee4.m3u8",
    "description": "Canal de la categoría Series: Alerte a Malibu. · Ref #563"
  },
  {
    "id": "ch-91",
    "number": 91,
    "name": "Alfa Dramas (720p)",
    "category": "Peliculas",
    "url": "https://av.hellasnet.tv/rst/alf/index.m3u8",
    "description": "Canal de la categoría Movies: Alfa Dramas (720p). · Ref #567"
  },
  {
    "id": "ch-92",
    "number": 92,
    "name": "Alfa Sport (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://dev.aftermind.xyz/edge-hls/unitrust/alfasports/index.m3u8?token=8TXWzhY3h6jrzqEqx",
    "description": "Canal de la categoría Sports: Alfa Sport (1080p) [Not 24/7]. · Ref #569"
  },
  {
    "id": "ch-93",
    "number": 93,
    "name": "Alkass Eight (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_8/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Eight (1080p). · Ref #585"
  },
  {
    "id": "ch-94",
    "number": 94,
    "name": "Alkass Five (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_5/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Five (1080p). · Ref #586"
  },
  {
    "id": "ch-95",
    "number": 95,
    "name": "Alkass Four (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_4/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Four (1080p). · Ref #587"
  },
  {
    "id": "ch-96",
    "number": 96,
    "name": "Alkass Nine (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_9/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Nine (1080p). · Ref #588"
  },
  {
    "id": "ch-97",
    "number": 97,
    "name": "Alkass One (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_1/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass One (1080p). · Ref #589"
  },
  {
    "id": "ch-98",
    "number": 98,
    "name": "Alkass Seven (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_7/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Seven (1080p). · Ref #590"
  },
  {
    "id": "ch-99",
    "number": 99,
    "name": "Alkass SHOOF 2 (720p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_shoof_2/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass SHOOF 2 (720p). · Ref #591"
  },
  {
    "id": "ch-100",
    "number": 100,
    "name": "Alkass SHOOF (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_shoof_1/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass SHOOF (1080p). · Ref #592"
  },
  {
    "id": "ch-101",
    "number": 101,
    "name": "Alkass Six (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_6/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Six (1080p). · Ref #593"
  },
  {
    "id": "ch-102",
    "number": 102,
    "name": "Alkass Ten (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_10/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Ten (1080p). · Ref #594"
  },
  {
    "id": "ch-103",
    "number": 103,
    "name": "Alkass Three (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_3/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Three (1080p). · Ref #595"
  },
  {
    "id": "ch-104",
    "number": 104,
    "name": "Alkass Two (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/alkass/alkass_2/index.m3u8",
    "description": "Canal de la categoría Sports: Alkass Two (1080p). · Ref #596"
  },
  {
    "id": "ch-105",
    "number": 105,
    "name": "All Reality by WE tv (1080p)",
    "category": "Peliculas",
    "url": "https://amc-absolutereality-1-us.vizio.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: All Reality by WE tv (1080p). · Ref #598"
  },
  {
    "id": "ch-106",
    "number": 106,
    "name": "All Time Movies (576p)",
    "category": "Peliculas",
    "url": "https://fta.ektv.in/live/54/54_0.m3u8",
    "description": "Canal de la categoría Movies: All Time Movies (576p). · Ref #599"
  },
  {
    "id": "ch-107",
    "number": 107,
    "name": "All Weddings WE tv (1080p)",
    "category": "Peliculas",
    "url": "https://amc-allweddings-1-us.xumo.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: All Weddings WE tv (1080p). · Ref #600"
  },
  {
    "id": "ch-108",
    "number": 108,
    "name": "Allo Cine (1080p)",
    "category": "Peliculas",
    "url": "https://d1yl6bf4hrzbr0.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-5km3zs4zs9sp0/allo.m3u8",
    "description": "Canal de la categoría Movies: Allo Cine (1080p). · Ref #605"
  },
  {
    "id": "ch-109",
    "number": 109,
    "name": "alpha Cinema (1080p)",
    "category": "Peliculas",
    "url": "https://live.15plusmg.ru/memfs/b389173a-df4e-4171-8904-e249893e71eb.m3u8",
    "description": "Canal de la categoría Comedy;Family;Movies: alpha Cinema (1080p). · Ref #614"
  },
  {
    "id": "ch-110",
    "number": 110,
    "name": "AlternaTV (720p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://tv.alterna.ar/web/live.m3u8",
    "description": "Canal de la categoría Culture;Documentary;Entertainment;General;Movies;Music: AlternaTV (720p) [Not 24/7]. · Ref #629"
  },
  {
    "id": "ch-111",
    "number": 111,
    "name": "ALTV (1080p)",
    "category": "Investigacion",
    "url": "https://thaipbs-ujxrch.cdn.byteark.com/live/playlist_1080p/index.m3u8",
    "description": "Canal de la categoría Education: ALTV (1080p). · Ref #633"
  },
  {
    "id": "ch-112",
    "number": 112,
    "name": "Always Funny Videos (720p)",
    "category": "Peliculas",
    "url": "https://d24l3uppudokci.cloudfront.net/playlist.m3u8",
    "description": "Canal de la categoría Series: Always Funny Videos (720p). · Ref #635"
  },
  {
    "id": "ch-113",
    "number": 113,
    "name": "Amani TV (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://goccn.cloud/hls/amanitv/index.m3u8",
    "description": "Canal de la categoría Culture: Amani TV (1080p) [Not 24/7]. · Ref #640"
  },
  {
    "id": "ch-114",
    "number": 114,
    "name": "AMC (1080p)",
    "category": "Peliculas",
    "url": "https://amchls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Music: AMC (1080p). · Ref #647"
  },
  {
    "id": "ch-115",
    "number": 115,
    "name": "AMC en Espanol (1080p)",
    "category": "Peliculas",
    "url": "https://amc-amcespanol-1-us.vizio.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: AMC en Espanol (1080p). · Ref #648"
  },
  {
    "id": "ch-116",
    "number": 116,
    "name": "AMC Europe Bulgary",
    "category": "Peliculas",
    "url": "http://212.70.131.37:8000/play/a05k",
    "description": "Canal de la categoría Movies: AMC Europe Bulgary. · Ref #649"
  },
  {
    "id": "ch-117",
    "number": 117,
    "name": "AMC Europe Czech Republic",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/test_amc_25p/playlist.m3u8",
    "description": "Canal de la categoría Movies: AMC Europe Czech Republic. · Ref #650"
  },
  {
    "id": "ch-118",
    "number": 118,
    "name": "AMC Europe Hungary",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/amc_hun/index.m3u8",
    "description": "Canal de la categoría Movies: AMC Europe Hungary. · Ref #651"
  },
  {
    "id": "ch-119",
    "number": 119,
    "name": "AMC Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.246.24:8080/AMCHD/index.m3u8",
    "description": "Canal de la categoría Movies: AMC Latin America (1080p). · Ref #652"
  },
  {
    "id": "ch-120",
    "number": 120,
    "name": "AMC Latin America Brazil (720p)",
    "category": "Peliculas",
    "url": "http://170.83.49.66:8083/AMCHD/index.m3u8",
    "description": "Canal de la categoría Movies: AMC Latin America Brazil (720p). · Ref #653"
  },
  {
    "id": "ch-121",
    "number": 121,
    "name": "AMC Series Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://45.171.64.30:6060/play/a005/index.m3u8",
    "description": "Canal de la categoría Series: AMC Series Latin America (1080p). · Ref #654"
  },
  {
    "id": "ch-122",
    "number": 122,
    "name": "AMC Thrillers (1080p)",
    "category": "Peliculas",
    "url": "https://amc-rushbyamc-1-us.vizio.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: AMC Thrillers (1080p). · Ref #655"
  },
  {
    "id": "ch-123",
    "number": 123,
    "name": "Amedia Hit (720p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Amedia_HIT_HD/index.m3u8",
    "description": "Canal de la categoría Movies;Series: Amedia Hit (720p). · Ref #657"
  },
  {
    "id": "ch-124",
    "number": 124,
    "name": "Amedia Premium (720p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Amedia_Premium_HD/index.m3u8",
    "description": "Canal de la categoría Movies;Series: Amedia Premium (720p). · Ref #658"
  },
  {
    "id": "ch-125",
    "number": 125,
    "name": "America Paraguay (1080p)",
    "category": "LatinosVariedades",
    "url": "https://america-live.argosworkspace.com/america/index.m3u8",
    "description": "Canal de la categoría General: America Paraguay (1080p). · Ref #661"
  },
  {
    "id": "ch-126",
    "number": 126,
    "name": "America Sports (1080p)",
    "category": "Deportes",
    "url": "http://200.50.155.180:8010/play/a0h0d/index.m3u8",
    "description": "Canal de la categoría Sports: America Sports (1080p). · Ref #662"
  },
  {
    "id": "ch-127",
    "number": 127,
    "name": "American Heroes Channel (720p)",
    "category": "Investigacion",
    "url": "http://23.237.104.106:8080/USA_AMERICAN_HEROES/index.m3u8",
    "description": "Canal de la categoría Documentary: American Heroes Channel (720p). · Ref #672"
  },
  {
    "id": "ch-128",
    "number": 128,
    "name": "American Horrors (480p)",
    "category": "Peliculas",
    "url": "http://107.167.7.162:8081/playlist/amhor/playlist.m3u8",
    "description": "Canal de la categoría Movies: American Horrors (480p). · Ref #673"
  },
  {
    "id": "ch-129",
    "number": 129,
    "name": "American Ninja Warrior (1080p)",
    "category": "Deportes",
    "url": "https://d4whmvwm0rdvi.cloudfront.net/10007/99951318/hls/master.m3u8?ads._fw_app_bundle=web.xumo.com&ads._fw_app_store_url=&ads._fw_content_category=&ads._fw_content_genre=&ads._fw_content_language=en&ads._fw_content_rating=&ads._fw_coppa=0&ads._fw_deviceMake=GitHubAction&ads._fw_deviceType=3-Connected_TV&ads._fw_device_model=PythonScript&ads._fw_did=a5090924-15b1-4b7f-b6cd-2f06e2ba51e1&ads._fw_is_lat=0&ads._fw_us_privacy=&ads._fw_vcid2=512116:a5090924-15b1-4b7f-b6cd-2f06e2ba51e1&ads.afid=405342864&ads.appName=XumoPlay&ads.appVersion=1.0.0&ads.asnw=169843&ads.channelId=99951318&ads.csid=xumo_web_NBCUAmericanNinjaWarrior_ssai_cro&ads.sfid=19647852&ads.xumo_channelId=99951318&ads.xumo_contentId=4063&ads.xumo_contentName=NBCUAmericanNinjaWarrior&ads.xumo_providerId=4063&ads.xumo_providerName=NBCUAmericanNinjaWarrior",
    "description": "Canal de la categoría Sports: American Ninja Warrior (1080p). · Ref #674"
  },
  {
    "id": "ch-130",
    "number": 130,
    "name": "Amou Yazid TV (576p)",
    "category": "Infantiles",
    "url": "http://mkstream.servehttp.com:1940/AmouYazid/ay1/playlist.m3u8",
    "description": "Canal de la categoría Kids: Amou Yazid TV (576p). · Ref #681"
  },
  {
    "id": "ch-131",
    "number": 131,
    "name": "AMP 2 (720p)",
    "category": "Investigacion",
    "url": "https://dlttx48mxf9m3.cloudfront.net/vod_clients/amp/live/ch2/video.m3u8",
    "description": "Canal de la categoría Culture: AMP 2 (720p). · Ref #685"
  },
  {
    "id": "ch-132",
    "number": 132,
    "name": "Ana y los 7",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f1acce7f17797000718f9be.m3u8",
    "description": "Canal de la categoría Series: Ana y los 7. · Ref #693"
  },
  {
    "id": "ch-133",
    "number": 133,
    "name": "Andromeda Italy (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60802d37ee238e0007c94e64.m3u8",
    "description": "Canal de la categoría Series: Andromeda Italy (720p). · Ref #706"
  },
  {
    "id": "ch-134",
    "number": 134,
    "name": "Andromeda UK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5e8db96bccae160007c71eec.m3u8",
    "description": "Canal de la categoría Series: Andromeda UK. · Ref #707"
  },
  {
    "id": "ch-135",
    "number": 135,
    "name": "Andy Haryana (576p)",
    "category": "Investigacion",
    "url": "https://mumt03.tangotv.in/Dsly5z3HANDYHARYANA/index.m3u8",
    "description": "Canal de la categoría Culture;Music: Andy Haryana (576p). · Ref #708"
  },
  {
    "id": "ch-136",
    "number": 136,
    "name": "Aneflix Live (720p)",
    "category": "Peliculas",
    "url": "https://stream-cdn-iad.vaughnsoft.net/play/live_a_neflix01.flv",
    "description": "Canal de la categoría Movies: Aneflix Live (720p). · Ref #709"
  },
  {
    "id": "ch-137",
    "number": 137,
    "name": "Anger Management Channel (1080p)",
    "category": "Peliculas",
    "url": "https://amg00353-lionsgatestudio-angermgmt-samsungau-o9jg9.amagi.tv/playlist/amg00353-lionsgatestudio-angermgmt-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Comedy;Series: Anger Management Channel (1080p). · Ref #726"
  },
  {
    "id": "ch-138",
    "number": 138,
    "name": "Ani (576p)",
    "category": "Infantiles",
    "url": "http://46.32.176.50/anitv/index.m3u8",
    "description": "Canal de la categoría Kids: Ani (576p). · Ref #728"
  },
  {
    "id": "ch-139",
    "number": 139,
    "name": "Animal Planet (Brazil) HD (720p)",
    "category": "Investigacion",
    "url": "https://streaming.sattvgo.com.br/ANIMAL_PLANET_HD/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Animal Planet (Brazil) HD (720p). · Ref #730"
  },
  {
    "id": "ch-140",
    "number": 140,
    "name": "Animal Planet (United Kingdom) (720p)",
    "category": "Investigacion",
    "url": "http://85.237.89.70:9590/uk-s/Animal-Planet-HD/index.m3u8",
    "description": "Canal de la categoría Documentary: Animal Planet (United Kingdom) (720p). · Ref #734"
  },
  {
    "id": "ch-141",
    "number": 141,
    "name": "Animal Planet (United States) (720p)",
    "category": "Investigacion",
    "url": "http://23.237.104.106:8080/USA_ANIMAL_PLANET/index.m3u8",
    "description": "Canal de la categoría Documentary: Animal Planet (United States) (720p). · Ref #735"
  },
  {
    "id": "ch-142",
    "number": 142,
    "name": "Animal Planet Europe (540p)",
    "category": "Investigacion",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/animal_planet_hd/index.m3u8",
    "description": "Canal de la categoría Documentary: Animal Planet Europe (540p). · Ref #736"
  },
  {
    "id": "ch-143",
    "number": 143,
    "name": "Animal Planet Latin America HD (1080p)",
    "category": "Investigacion",
    "url": "https://cdnbarinas.tvzamora.com/animal_planet/index.m3u8",
    "description": "Canal de la categoría Documentary: Animal Planet Latin America HD (1080p). · Ref #737"
  },
  {
    "id": "ch-144",
    "number": 144,
    "name": "Animaux (720p)",
    "category": "Investigacion",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/animaux/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Education: Animaux (720p). · Ref #739"
  },
  {
    "id": "ch-145",
    "number": 145,
    "name": "Anime Vision (1080p)",
    "category": "Infantiles",
    "url": "https://d1ujfw1zyymzyd.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-a6fukwkbxmex8/live/fast-channel-animevision-64527ec0/fast-channel-animevision-64527ec0.m3u8",
    "description": "Canal de la categoría Animation: Anime Vision (1080p). · Ref #741"
  },
  {
    "id": "ch-146",
    "number": 146,
    "name": "Anime Vision Classics (1080p)",
    "category": "Infantiles",
    "url": "https://d82pyvmcw2kdc.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-swfivzrzwamaq/live/fast-channel-animevisionclassics-efc8dc6d/fast-channel-animevisionclassics-efc8dc6d.m3u8",
    "description": "Canal de la categoría Animation: Anime Vision Classics (1080p). · Ref #742"
  },
  {
    "id": "ch-147",
    "number": 147,
    "name": "Anime x HIDIVE",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6793eaa4bc03978b9bc63db1.m3u8",
    "description": "Canal de la categoría Animation: Anime x HIDIVE. · Ref #743"
  },
  {
    "id": "ch-148",
    "number": 148,
    "name": "Anmol Cinema 2 (576p)",
    "category": "Peliculas",
    "url": "http://103.175.73.12:8080/live/257/257_0.m3u8",
    "description": "Canal de la categoría Movies: Anmol Cinema 2 (576p). · Ref #749"
  },
  {
    "id": "ch-149",
    "number": 149,
    "name": "Anmol Cinema (576p)",
    "category": "Peliculas",
    "url": "http://103.175.73.12:8080/live/271/271_0.m3u8",
    "description": "Canal de la categoría Movies: Anmol Cinema (576p). · Ref #750"
  },
  {
    "id": "ch-150",
    "number": 150,
    "name": "Antena 1 (Peru) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/antenauno.stream/playlist.m3u8",
    "description": "Canal de la categoría General: Antena 1 (Peru) (1080p). · Ref #755"
  },
  {
    "id": "ch-151",
    "number": 151,
    "name": "AntenaPlay Events (576p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://live77cdn2.antenaplay.ro/live2_sdi03/live2_sdi03_3000k.m3u8",
    "description": "Canal de la categoría Sports: AntenaPlay Events (576p) [Not 24/7]. · Ref #773"
  },
  {
    "id": "ch-152",
    "number": 152,
    "name": "AntenaSport",
    "category": "Deportes",
    "url": "https://stream1.antenaplay.ro/as/AS.ro/chunklist.m3u8",
    "description": "Canal de la categoría Sports: AntenaSport. · Ref #774"
  },
  {
    "id": "ch-153",
    "number": 153,
    "name": "ANTENNA 70s Movies",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/70s/index.m3u8",
    "description": "Canal de la categoría Classic: ANTENNA 70s Movies. · Ref #776"
  },
  {
    "id": "ch-154",
    "number": 154,
    "name": "ANTENNA 80s Movies",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/80s/index.m3u8",
    "description": "Canal de la categoría Classic: ANTENNA 80s Movies. · Ref #777"
  },
  {
    "id": "ch-155",
    "number": 155,
    "name": "ANTENNA 2000s Movies",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/2000s/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA 2000s Movies. · Ref #778"
  },
  {
    "id": "ch-156",
    "number": 156,
    "name": "ANTENNA Adventure",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/priklyucheniya/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Adventure. · Ref #780"
  },
  {
    "id": "ch-157",
    "number": 157,
    "name": "ANTENNA Amoral",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/amoral/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Amoral. · Ref #781"
  },
  {
    "id": "ch-158",
    "number": 158,
    "name": "ANTENNA Anime",
    "category": "Infantiles",
    "url": "https://live.antenna-tv.com/anime/index.m3u8",
    "description": "Canal de la categoría Animation: ANTENNA Anime. · Ref #782"
  },
  {
    "id": "ch-159",
    "number": 159,
    "name": "ANTENNA Cartoons",
    "category": "Infantiles",
    "url": "https://live.antenna-tv.com/multfilmy/index.m3u8",
    "description": "Canal de la categoría Animation: ANTENNA Cartoons. · Ref #783"
  },
  {
    "id": "ch-160",
    "number": 160,
    "name": "ANTENNA China & Hong Kong",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/kitay/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA China & Hong Kong. · Ref #784"
  },
  {
    "id": "ch-161",
    "number": 161,
    "name": "ANTENNA Crime",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/kriminal-film/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Crime. · Ref #786"
  },
  {
    "id": "ch-162",
    "number": 162,
    "name": "ANTENNA Detective",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/detektivy/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Detective. · Ref #787"
  },
  {
    "id": "ch-163",
    "number": 163,
    "name": "ANTENNA Disaster Movies",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/katastrofy/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Disaster Movies. · Ref #788"
  },
  {
    "id": "ch-164",
    "number": 164,
    "name": "ANTENNA Epics & Legends",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/epos/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Epics & Legends. · Ref #789"
  },
  {
    "id": "ch-165",
    "number": 165,
    "name": "ANTENNA Fantasy",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/fentezi/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Fantasy. · Ref #791"
  },
  {
    "id": "ch-166",
    "number": 166,
    "name": "ANTENNA German Cinema",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/nemeckoe/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA German Cinema. · Ref #792"
  },
  {
    "id": "ch-167",
    "number": 167,
    "name": "ANTENNA History Movies",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/istoriya/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA History Movies. · Ref #793"
  },
  {
    "id": "ch-168",
    "number": 168,
    "name": "ANTENNA Hollywood Classics",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/gollivud-klassika/index.m3u8",
    "description": "Canal de la categoría Classic: ANTENNA Hollywood Classics. · Ref #794"
  },
  {
    "id": "ch-169",
    "number": 169,
    "name": "ANTENNA Horror",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/uzhasy/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Horror. · Ref #795"
  },
  {
    "id": "ch-170",
    "number": 170,
    "name": "ANTENNA Kids",
    "category": "Infantiles",
    "url": "https://live.antenna-tv.com/detskoe/index.m3u8",
    "description": "Canal de la categoría Kids: ANTENNA Kids. · Ref #797"
  },
  {
    "id": "ch-171",
    "number": 171,
    "name": "ANTENNA Korean Cinema",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/koreyskoe/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Korean Cinema. · Ref #798"
  },
  {
    "id": "ch-172",
    "number": 172,
    "name": "ANTENNA Mafia & Gangsters",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/mafiya/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Mafia & Gangsters. · Ref #799"
  },
  {
    "id": "ch-173",
    "number": 173,
    "name": "ANTENNA Martial Arts",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/boevye-iskusstva/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Martial Arts. · Ref #800"
  },
  {
    "id": "ch-174",
    "number": 174,
    "name": "ANTENNA Monsters & Zombies",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/monstry/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Monsters & Zombies. · Ref #801"
  },
  {
    "id": "ch-175",
    "number": 175,
    "name": "ANTENNA New Releases",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/novinki/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA New Releases. · Ref #802"
  },
  {
    "id": "ch-176",
    "number": 176,
    "name": "ANTENNA Noir",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/noir/index.m3u8",
    "description": "Canal de la categoría Classic: ANTENNA Noir. · Ref #803"
  },
  {
    "id": "ch-177",
    "number": 177,
    "name": "ANTENNA War",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/voennye/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA War. · Ref #808"
  },
  {
    "id": "ch-178",
    "number": 178,
    "name": "ANTENNA Westerns",
    "category": "Peliculas",
    "url": "https://live.antenna-tv.com/vesterny/index.m3u8",
    "description": "Canal de la categoría Movies: ANTENNA Westerns. · Ref #809"
  },
  {
    "id": "ch-179",
    "number": 179,
    "name": "Anthony Bourdain: Parts Unknown",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69173ce8abd4703b27f71d44.m3u8",
    "description": "Canal de la categoría Series: Anthony Bourdain: Parts Unknown. · Ref #815"
  },
  {
    "id": "ch-180",
    "number": 180,
    "name": "Antiques Roadshow UK (1080p)",
    "category": "Peliculas",
    "url": "https://bbc-antiquesroadshowuk-1-us.roku.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Antiques Roadshow UK (1080p). · Ref #818"
  },
  {
    "id": "ch-181",
    "number": 181,
    "name": "apart TV (1080p)",
    "category": "Investigacion",
    "url": "https://2-fss-2.streamhoster.com/pl_124/206820-4338160-1/playlist.m3u8",
    "description": "Canal de la categoría Business;Culture;Lifestyle: apart TV (1080p). · Ref #825"
  },
  {
    "id": "ch-182",
    "number": 182,
    "name": "Archivos Forenses",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5f984f4a09e92d0007d74647.m3u8",
    "description": "Canal de la categoría Documentary: Archivos Forenses. · Ref #847"
  },
  {
    "id": "ch-183",
    "number": 183,
    "name": "ARD-alpha (720p)",
    "category": "Investigacion",
    "url": "https://mcdn.br.de/br/fs/ard_alpha/hls/de/master.m3u8",
    "description": "Canal de la categoría Education: ARD-alpha (720p). · Ref #848"
  },
  {
    "id": "ch-184",
    "number": 184,
    "name": "Are We There Yet? (1080p)",
    "category": "Peliculas",
    "url": "https://amg00353-lionsgatestudio-arewethereyet-samsunguk-6h2ju.amagi.tv/playlist/amg00353-lionsgatestudio-arewethereyet-samsunguk/playlist.m3u8",
    "description": "Canal de la categoría Series: Are We There Yet? (1080p). · Ref #851"
  },
  {
    "id": "ch-185",
    "number": 185,
    "name": "Arena4",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/arena4/index.m3u8",
    "description": "Canal de la categoría Sports: Arena4. · Ref #855"
  },
  {
    "id": "ch-186",
    "number": 186,
    "name": "Arena Sport 1",
    "category": "Deportes",
    "url": "http://88.212.15.50/live/test_arenasport/playlist.m3u8",
    "description": "Canal de la categoría Sports: Arena Sport 1. · Ref #856"
  },
  {
    "id": "ch-187",
    "number": 187,
    "name": "Arena Sport 1 Premium",
    "category": "Deportes",
    "url": "http://telekomsrbije.com:2095/play/lhpjmkfVyhON1JAiZCx7vhWLdkJ_3C0RZgs4W19uhl8S3kU0l__4SxERjFMDgcT6",
    "description": "Canal de la categoría Sports: Arena Sport 1 Premium. · Ref #857"
  },
  {
    "id": "ch-188",
    "number": 188,
    "name": "Arena Sport 2",
    "category": "Deportes",
    "url": "http://88.212.15.50/live/test_arenasport_dva/playlist.m3u8",
    "description": "Canal de la categoría Sports: Arena Sport 2. · Ref #858"
  },
  {
    "id": "ch-189",
    "number": 189,
    "name": "Arena Sport Premium M1",
    "category": "Deportes",
    "url": "http://telekomsrbije.com:2095/play/lhpjmkfVyhON1JAiZCx7vgvje3t-Jiqa5d94ZBmKAqQgIFxl-Ch6B37eGpkVDb28",
    "description": "Canal de la categoría Sports: Arena Sport Premium M1. · Ref #859"
  },
  {
    "id": "ch-190",
    "number": 190,
    "name": "Arena Sport Premium M2",
    "category": "Deportes",
    "url": "http://telekomsrbije.com:2095/play/lhpjmkfVyhON1JAiZCx7vgvje3t-Jiqa5d94ZBmKAqR25sVNOuyj97sUY8aJBFf4",
    "description": "Canal de la categoría Sports: Arena Sport Premium M2. · Ref #860"
  },
  {
    "id": "ch-191",
    "number": 191,
    "name": "Arena Sport Premium M3",
    "category": "Deportes",
    "url": "http://telekomsrbije.com:2095/play/lhpjmkfVyhON1JAiZCx7vgvje3t-Jiqa5d94ZBmKAqSVr5S9_a_TNo_sg7gE1yvH",
    "description": "Canal de la categoría Sports: Arena Sport Premium M3. · Ref #861"
  },
  {
    "id": "ch-192",
    "number": 192,
    "name": "Arryadia (720p)",
    "category": "Deportes",
    "url": "http://149.100.11.252:8000/play/a065/index.m3u8",
    "description": "Canal de la categoría Sports: Arryadia (720p). · Ref #885"
  },
  {
    "id": "ch-193",
    "number": 193,
    "name": "ART (576p)",
    "category": "Investigacion",
    "url": "http://89.104.114.24:8080/art/index.m3u8",
    "description": "Canal de la categoría Culture: ART (576p). · Ref #886"
  },
  {
    "id": "ch-194",
    "number": 194,
    "name": "Arte 1 (720p)",
    "category": "Investigacion",
    "url": "http://45.177.114.115/ARTE1/index.m3u8",
    "description": "Canal de la categoría Culture: Arte 1 (720p). · Ref #887"
  },
  {
    "id": "ch-195",
    "number": 195,
    "name": "ARTFLIX Movie Classics (720p)",
    "category": "Peliculas",
    "url": "https://amogonetworx-artflix-1-nl.samsung.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Classic;Movies: ARTFLIX Movie Classics (720p). · Ref #891"
  },
  {
    "id": "ch-196",
    "number": 196,
    "name": "Arutz HaYeladim (720p)",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/kids_channel/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Arutz HaYeladim (720p). · Ref #896"
  },
  {
    "id": "ch-197",
    "number": 197,
    "name": "AS3 Sport TV (1080p)",
    "category": "Deportes",
    "url": "https://streamtv.as3sport.online:3394/hybrid/play.m3u8",
    "description": "Canal de la categoría Sports: AS3 Sport TV (1080p). · Ref #901"
  },
  {
    "id": "ch-198",
    "number": 198,
    "name": "Asharq Discovery (1080p)",
    "category": "Investigacion",
    "url": "https://svs.itworkscdn.net/asharqdiscoverylive/asharqd.smil/playlist_dvr.m3u8",
    "description": "Canal de la categoría Documentary;Education: Asharq Discovery (1080p). · Ref #906"
  },
  {
    "id": "ch-199",
    "number": 199,
    "name": "Asharq Documentary (1080p)",
    "category": "Investigacion",
    "url": "https://svs.itworkscdn.net/asharqdocumentarylive/asharqdocumentary.smil/playlist_dvr.m3u8",
    "description": "Canal de la categoría Documentary: Asharq Documentary (1080p). · Ref #907"
  },
  {
    "id": "ch-200",
    "number": 200,
    "name": "Asianet Cinema (576p)",
    "category": "Peliculas",
    "url": "https://b-tr1.planetcast.in/asianet/master.m3u8",
    "description": "Canal de la categoría Movies: Asianet Cinema (576p). · Ref #921"
  },
  {
    "id": "ch-201",
    "number": 201,
    "name": "Asianet Movies (396p)",
    "category": "Peliculas",
    "url": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:asianetmovies.smil/chunklist_b1928000.m3u8",
    "description": "Canal de la categoría Movies: Asianet Movies (396p). · Ref #923"
  },
  {
    "id": "ch-202",
    "number": 202,
    "name": "AsiriTV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://video2.lhdserver.es/asiritv/live.m3u8",
    "description": "Canal de la categoría Culture: AsiriTV (720p) [Not 24/7]. · Ref #927"
  },
  {
    "id": "ch-203",
    "number": 203,
    "name": "Astrahan.Ru Sport (720p)",
    "category": "Deportes",
    "url": "https://streaming.astrakhan.ru/astrakhanrusporthd/playlist.m3u8",
    "description": "Canal de la categoría Sports: Astrahan.Ru Sport (720p). · Ref #937"
  },
  {
    "id": "ch-204",
    "number": 204,
    "name": "At Home with Family Handyman (720p)",
    "category": "Peliculas",
    "url": "https://d1ik2p49apxqjf.cloudfront.net/playlist.m3u8",
    "description": "Canal de la categoría Series: At Home with Family Handyman (720p). · Ref #942"
  },
  {
    "id": "ch-205",
    "number": 205,
    "name": "Atfal & Mawaheb TV (1080p)",
    "category": "Infantiles",
    "url": "https://5aafcc5de91f1.streamlock.net/atfal1.com/atfal2/playlist.m3u8",
    "description": "Canal de la categoría Kids: Atfal & Mawaheb TV (1080p). · Ref #949"
  },
  {
    "id": "ch-206",
    "number": 206,
    "name": "ATG Live (720p)",
    "category": "Deportes",
    "url": "https://kanal75xto-llhls.akamaized.net/live/Data/atg-kanal-15-02a-rr/HLS-Legacy-HL/atg-kanal-15-02a-rr.m3u8",
    "description": "Canal de la categoría Sports: ATG Live (720p). · Ref #950"
  },
  {
    "id": "ch-207",
    "number": 207,
    "name": "Atlas (480p)",
    "category": "Investigacion",
    "url": "https://cdn.whiplash.cc/whiplash-atlas/index.m3u8",
    "description": "Canal de la categoría Documentary: Atlas (480p). · Ref #956"
  },
  {
    "id": "ch-208",
    "number": 208,
    "name": "ATR (720p)",
    "category": "Investigacion",
    "url": "https://atr-live.cdn-01.cosmonova.net.ua/hls/atr_ua_hi/index.m3u8",
    "description": "Canal de la categoría Culture: ATR (720p). · Ref #963"
  },
  {
    "id": "ch-209",
    "number": 209,
    "name": "Atreseries Internacional (1080i)",
    "category": "Peliculas",
    "url": "http://45.5.117.57:8999/play/a0gk/index.m3u8",
    "description": "Canal de la categoría Series: Atreseries Internacional (1080i). · Ref #965"
  },
  {
    "id": "ch-210",
    "number": 210,
    "name": "ATV (Peru) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.93.224.42/ATV/index.m3u8",
    "description": "Canal de la categoría General: ATV (Peru) (1080p). · Ref #972"
  },
  {
    "id": "ch-211",
    "number": 211,
    "name": "ATV Colombia",
    "category": "Colombia",
    "url": "https://movil.ejeserver.com/live/atvcol.m3u8",
    "description": "Canal de la categoría General: ATV Colombia. · Ref #975"
  },
  {
    "id": "ch-212",
    "number": 212,
    "name": "ATXN3 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-atxn-01.vos360.video/Content/HLS/Live/channel(c55d1594-ad62-7434-aa17-4d71adb80f99)/index.m3u8",
    "description": "Canal de la categoría Culture;General: ATXN3 (1080p). · Ref #982"
  },
  {
    "id": "ch-213",
    "number": 213,
    "name": "Auction Hunters (Sweden)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62da7380478a5b0007e610d9.m3u8",
    "description": "Canal de la categoría Series: Auction Hunters (Sweden). · Ref #986"
  },
  {
    "id": "ch-214",
    "number": 214,
    "name": "Auction Hunters (Sweden) DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62da73c4ec46c000070f4cb1.m3u8",
    "description": "Canal de la categoría Series: Auction Hunters (Sweden) DK. · Ref #987"
  },
  {
    "id": "ch-215",
    "number": 215,
    "name": "Auction Hunters (Sweden) NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62da7159ca8f220008032730.m3u8",
    "description": "Canal de la categoría Series: Auction Hunters (Sweden) NO. · Ref #988"
  },
  {
    "id": "ch-216",
    "number": 216,
    "name": "Aurora Arte (480p)",
    "category": "Investigacion",
    "url": "https://59d7d6f47d7fc.streamlock.net/auroraarte/auroraarte/playlist.m3u8",
    "description": "Canal de la categoría Culture: Aurora Arte (480p). · Ref #994"
  },
  {
    "id": "ch-217",
    "number": 217,
    "name": "Aurora Media Films (720p)",
    "category": "Peliculas",
    "url": "https://cdn.streamhispanatv.net:3417/live/auroramflive.m3u8",
    "description": "Canal de la categoría Movies: Aurora Media Films (720p). · Ref #995"
  },
  {
    "id": "ch-218",
    "number": 218,
    "name": "Autentic History (1080p)",
    "category": "Investigacion",
    "url": "https://9e754fa707344ccca6d84955c8fcaf36.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RlaxxTV-eu_AutenticHistory/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Autentic History (1080p). · Ref #998"
  },
  {
    "id": "ch-219",
    "number": 219,
    "name": "AVA Series",
    "category": "Peliculas",
    "url": "https://avaserieshls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Series: AVA Series. · Ref #1005"
  },
  {
    "id": "ch-220",
    "number": 220,
    "name": "Avatar (Germany)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-656df599c0fc8800089c75ab.m3u8",
    "description": "Canal de la categoría Animation;Kids;Series: Avatar (Germany). · Ref #1008"
  },
  {
    "id": "ch-221",
    "number": 221,
    "name": "Avatar (Sweden)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c09b48d6d97900076e91c5.m3u8",
    "description": "Canal de la categoría Animation;Kids;Series: Avatar (Sweden). · Ref #1009"
  },
  {
    "id": "ch-222",
    "number": 222,
    "name": "Avatar: A lenda de Aang",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6759eeb1bd523200083b4f29.m3u8",
    "description": "Canal de la categoría Kids: Avatar: A lenda de Aang. · Ref #1010"
  },
  {
    "id": "ch-223",
    "number": 223,
    "name": "Avatar: La Leyenda de Aang",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6759ee82bd523200083b4f0f.m3u8",
    "description": "Canal de la categoría Kids: Avatar: La Leyenda de Aang. · Ref #1011"
  },
  {
    "id": "ch-224",
    "number": 224,
    "name": "AVI Rewind (1080p)",
    "category": "Peliculas",
    "url": "http://45.70.201.81:8000/play/a010/index.m3u8",
    "description": "Canal de la categoría Movies: AVI Rewind (1080p). · Ref #1014"
  },
  {
    "id": "ch-225",
    "number": 225,
    "name": "Awapa Sports TV (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://mgv-awapa.akamaized.net/hls/live/2104282/MGV_CHANNEL15/master.m3u8",
    "description": "Canal de la categoría Sports: Awapa Sports TV (1080p) [Not 24/7]. · Ref #1023"
  },
  {
    "id": "ch-226",
    "number": 226,
    "name": "Awkward (Germany)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62bc1784120ba80007935aaa.m3u8",
    "description": "Canal de la categoría Series: Awkward (Germany). · Ref #1028"
  },
  {
    "id": "ch-227",
    "number": 227,
    "name": "AXN (Brazil) (720p)",
    "category": "Peliculas",
    "url": "http://170.83.16.50/AXN/index.m3u8",
    "description": "Canal de la categoría Movies: AXN (Brazil) (720p). · Ref #1031"
  },
  {
    "id": "ch-228",
    "number": 228,
    "name": "AXN (Portugal) (1080p)",
    "category": "Peliculas",
    "url": "http://188.115.15.121:8000/play/a02z",
    "description": "Canal de la categoría Movies: AXN (Portugal) (1080p). · Ref #1032"
  },
  {
    "id": "ch-229",
    "number": 229,
    "name": "AXN Asia Indonesia (720p)",
    "category": "Peliculas",
    "url": "http://103.165.207.108:8000/play/a00n/index.m3u8",
    "description": "Canal de la categoría Movies;Series: AXN Asia Indonesia (720p). · Ref #1033"
  },
  {
    "id": "ch-230",
    "number": 230,
    "name": "AXN Asia Taiwan (1080p)",
    "category": "Peliculas",
    "url": "http://125.227.210.55:4050/VideoInput/play.ts",
    "description": "Canal de la categoría Movies;Series: AXN Asia Taiwan (1080p). · Ref #1034"
  },
  {
    "id": "ch-231",
    "number": 231,
    "name": "AXN Asia Vietnam (720p)",
    "category": "Peliculas",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.14:8058",
    "description": "Canal de la categoría Movies;Series: AXN Asia Vietnam (720p). · Ref #1035"
  },
  {
    "id": "ch-232",
    "number": 232,
    "name": "AXN Black (Germany)",
    "category": "Peliculas",
    "url": "http://46.244.99.71:8181/stream/35/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Black (Germany). · Ref #1036"
  },
  {
    "id": "ch-233",
    "number": 233,
    "name": "AXN Black (Poland) (576i)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8014/play/a00h/index.m3u8",
    "description": "Canal de la categoría Series: AXN Black (Poland) (576i). · Ref #1037"
  },
  {
    "id": "ch-234",
    "number": 234,
    "name": "AXN Black (United States)",
    "category": "Peliculas",
    "url": "http://85.14.32.26:8800/udp/239.100.10.17:5000",
    "description": "Canal de la categoría Movies: AXN Black (United States). · Ref #1038"
  },
  {
    "id": "ch-235",
    "number": 235,
    "name": "AXN Black (United States) Czech Republic",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_black/playlist.m3u8",
    "description": "Canal de la categoría Movies: AXN Black (United States) Czech Republic. · Ref #1039"
  },
  {
    "id": "ch-236",
    "number": 236,
    "name": "AXN Black (United States) Hungary (576p)",
    "category": "Peliculas",
    "url": "http://141.94.193.53/axn_black/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Black (United States) Hungary (576p). · Ref #1040"
  },
  {
    "id": "ch-237",
    "number": 237,
    "name": "AXN Black (United States) Poland (576p)",
    "category": "Peliculas",
    "url": "http://185.227.34.179:8080/axn-black/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Black (United States) Poland (576p). · Ref #1041"
  },
  {
    "id": "ch-238",
    "number": 238,
    "name": "AXN Black (United States) Romania (576i)",
    "category": "Peliculas",
    "url": "http://92.83.151.161:8808/play/a053/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Black (United States) Romania (576i). · Ref #1042"
  },
  {
    "id": "ch-239",
    "number": 239,
    "name": "AXN CEE",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/axn_hun/index.m3u8",
    "description": "Canal de la categoría Movies: AXN CEE. · Ref #1043"
  },
  {
    "id": "ch-240",
    "number": 240,
    "name": "AXN CEE Bulgary",
    "category": "Peliculas",
    "url": "http://85.11.144.9:4222/AXN",
    "description": "Canal de la categoría Movies: AXN CEE Bulgary. · Ref #1044"
  },
  {
    "id": "ch-241",
    "number": 241,
    "name": "AXN CEE Czech Republic",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_axn/playlist.m3u8",
    "description": "Canal de la categoría Movies: AXN CEE Czech Republic. · Ref #1045"
  },
  {
    "id": "ch-242",
    "number": 242,
    "name": "AXN CEE Romania",
    "category": "Peliculas",
    "url": "https://cronos.mangora1.cfd/axy/usergend3h5jkc9rnd.m3u8",
    "description": "Canal de la categoría Movies: AXN CEE Romania. · Ref #1046"
  },
  {
    "id": "ch-243",
    "number": 243,
    "name": "AXN CEE Romania HD (1080i)",
    "category": "Peliculas",
    "url": "http://92.83.151.161:8808/play/a049/index.m3u8",
    "description": "Canal de la categoría Movies: AXN CEE Romania HD (1080i). · Ref #1047"
  },
  {
    "id": "ch-244",
    "number": 244,
    "name": "AXN Crime",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/viasat_film/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Crime. · Ref #1048"
  },
  {
    "id": "ch-245",
    "number": 245,
    "name": "AXN Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://138.121.15.230:9002/AXN/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Latin America (1080p). · Ref #1049"
  },
  {
    "id": "ch-246",
    "number": 246,
    "name": "AXN Latin America Andes (1080p)",
    "category": "Peliculas",
    "url": "http://181.78.8.199:8000/play/a0cu/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Latin America Andes (1080p). · Ref #1050"
  },
  {
    "id": "ch-247",
    "number": 247,
    "name": "AXN Latin America South",
    "category": "Peliculas",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/10.m3u8",
    "description": "Canal de la categoría Movies: AXN Latin America South. · Ref #1051"
  },
  {
    "id": "ch-248",
    "number": 248,
    "name": "AXN Movies (720p)",
    "category": "Peliculas",
    "url": "http://50.7.120.34:8080/AXN_BLACK/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Movies (720p). · Ref #1052"
  },
  {
    "id": "ch-249",
    "number": 249,
    "name": "AXN Poland (1080p)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8015/play/a00f/index.m3u8",
    "description": "Canal de la categoría Movies: AXN Poland (1080p). · Ref #1053"
  },
  {
    "id": "ch-250",
    "number": 250,
    "name": "AXN White (Germany)",
    "category": "Peliculas",
    "url": "http://46.244.99.71:8181/stream/50/index.m3u8",
    "description": "Canal de la categoría Series: AXN White (Germany). · Ref #1056"
  },
  {
    "id": "ch-251",
    "number": 251,
    "name": "AXN White (Poland) (576i)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8014/play/a004/index.m3u8",
    "description": "Canal de la categoría Movies;Series: AXN White (Poland) (576i). · Ref #1057"
  },
  {
    "id": "ch-252",
    "number": 252,
    "name": "AyM Sports (1080p)",
    "category": "Deportes",
    "url": "http://168.196.127.137:6001/play/a06v/index.m3u8",
    "description": "Canal de la categoría Sports: AyM Sports (1080p). · Ref #1065"
  },
  {
    "id": "ch-253",
    "number": 253,
    "name": "Az Cinema (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.196.147:22880/CABLE-MAGES-AZCINEMA/video.m3u8",
    "description": "Canal de la categoría Movies: Az Cinema (1080p). · Ref #1070"
  },
  {
    "id": "ch-254",
    "number": 254,
    "name": "Az Corazon (720p)",
    "category": "Peliculas",
    "url": "http://200.115.120.1:8000/play/ca020/index.m3u8",
    "description": "Canal de la categoría Series: Az Corazon (720p). · Ref #1071"
  },
  {
    "id": "ch-255",
    "number": 255,
    "name": "Azteca 7 (1080p)",
    "category": "LatinosVariedades",
    "url": "http://187.245.231.226:8000/play/a0uz/index.m3u8",
    "description": "Canal de la categoría General: Azteca 7 (1080p). · Ref #1079"
  },
  {
    "id": "ch-256",
    "number": 256,
    "name": "Azteca Deportes Network (720p)",
    "category": "Deportes",
    "url": "http://38.194.226.190:8000/play/a02r/index.m3u8",
    "description": "Canal de la categoría Sports: Azteca Deportes Network (720p). · Ref #1080"
  },
  {
    "id": "ch-257",
    "number": 257,
    "name": "Azteca Honduras (720p)",
    "category": "LatinosVariedades",
    "url": "https://mdstrm.com/live-stream-playlist/65a1d2fd7e7f14355550d570.m3u8",
    "description": "Canal de la categoría General: Azteca Honduras (720p). · Ref #1081"
  },
  {
    "id": "ch-258",
    "number": 258,
    "name": "Azteca Internacional (1080p)",
    "category": "LatinosVariedades",
    "url": "http://167.249.23.102:8000/play/a0a3/index.m3u8",
    "description": "Canal de la categoría Entertainment: Azteca Internacional (1080p). · Ref #1082"
  },
  {
    "id": "ch-259",
    "number": 259,
    "name": "Azteca Uno (1080p)",
    "category": "LatinosVariedades",
    "url": "http://38.44.109.41:8003/play/a033/index.m3u8",
    "description": "Canal de la categoría General: Azteca Uno (1080p). · Ref #1083"
  },
  {
    "id": "ch-260",
    "number": 260,
    "name": "Azteca Uno +1 (720p)",
    "category": "LatinosVariedades",
    "url": "https://azt-oo.otteravision.com/out/v1/da53d7d388be437e92bf8f464018eb48/index.m3u8",
    "description": "Canal de la categoría General: Azteca Uno +1 (720p). · Ref #1084"
  },
  {
    "id": "ch-261",
    "number": 261,
    "name": "B4U Bhojpuri (1080p)",
    "category": "Peliculas",
    "url": "https://cdnb4u.wiseplayout.com/B4U_Bhojpuri/master.m3u8",
    "description": "Canal de la categoría Movies: B4U Bhojpuri (1080p). · Ref #1087"
  },
  {
    "id": "ch-262",
    "number": 262,
    "name": "B4U Kadak (576p)",
    "category": "Peliculas",
    "url": "https://cdn.pishow.tv/ott/live/227/master.m3u8",
    "description": "Canal de la categoría Movies: B4U Kadak (576p). · Ref #1089"
  },
  {
    "id": "ch-263",
    "number": 263,
    "name": "B4U Movies (576p)",
    "category": "Peliculas",
    "url": "https://cdn.pishow.tv/ott/live/419/master.m3u8",
    "description": "Canal de la categoría Movies: B4U Movies (576p). · Ref #1090"
  },
  {
    "id": "ch-264",
    "number": 264,
    "name": "Bab Al Hara (1080p)",
    "category": "Peliculas",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx010/playlist.m3u8",
    "description": "Canal de la categoría Series: Bab Al Hara (1080p). · Ref #1095"
  },
  {
    "id": "ch-265",
    "number": 265,
    "name": "Baby Shark TV (1080p)",
    "category": "Infantiles",
    "url": "https://newidco-babysharktv-1-us.roku.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Baby Shark TV (1080p). · Ref #1097"
  },
  {
    "id": "ch-266",
    "number": 266,
    "name": "Baby Time (576p)",
    "category": "Infantiles",
    "url": "http://178.134.1.158:8081/babytime/index.m3u8",
    "description": "Canal de la categoría Kids;Music: Baby Time (576p). · Ref #1098"
  },
  {
    "id": "ch-267",
    "number": 267,
    "name": "BabyFirst (720p)",
    "category": "Infantiles",
    "url": "https://cdn.fast.jwp.services/v1/channel/1_jB6940Ei_TvhvIHDL/manifest.m3u8",
    "description": "Canal de la categoría Kids: BabyFirst (720p). · Ref #1099"
  },
  {
    "id": "ch-268",
    "number": 268,
    "name": "BabyFirst Spanish (1080p)",
    "category": "Infantiles",
    "url": "http://168.196.127.137:6001/play/a06j/index.m3u8",
    "description": "Canal de la categoría Kids: BabyFirst Spanish (1080p). · Ref #1100"
  },
  {
    "id": "ch-269",
    "number": 269,
    "name": "BabyTV Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://38.44.109.41:8003/play/a0eh",
    "description": "Canal de la categoría Kids: BabyTV Latin America (1080p). · Ref #1101"
  },
  {
    "id": "ch-270",
    "number": 270,
    "name": "BabyTV MENA (720p)",
    "category": "Infantiles",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_baby/index.m3u8",
    "description": "Canal de la categoría Kids: BabyTV MENA (720p). · Ref #1102"
  },
  {
    "id": "ch-271",
    "number": 271,
    "name": "Backstage (1080p)",
    "category": "Investigacion",
    "url": "https://d2ah48mnofquik.cloudfront.net/Backstage.m3u8",
    "description": "Canal de la categoría Documentary: Backstage (1080p). · Ref #1105"
  },
  {
    "id": "ch-272",
    "number": 272,
    "name": "Bahrain Sports 1 (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8",
    "description": "Canal de la categoría Sports: Bahrain Sports 1 (720p) [Not 24/7]. · Ref #1112"
  },
  {
    "id": "ch-273",
    "number": 273,
    "name": "Bahrain Sports 2 (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8",
    "description": "Canal de la categoría Sports: Bahrain Sports 2 (720p) [Not 24/7]. · Ref #1113"
  },
  {
    "id": "ch-274",
    "number": 274,
    "name": "Balabol (1080p)",
    "category": "Peliculas",
    "url": "https://cdn-dvr.ntv.ru/Balabol/index.m3u8",
    "description": "Canal de la categoría Series: Balabol (1080p). · Ref #1119"
  },
  {
    "id": "ch-275",
    "number": 275,
    "name": "Balapan (576p)",
    "category": "Infantiles",
    "url": "https://fs.uplink.kz/balapan/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Kids: Balapan (576p). · Ref #1121"
  },
  {
    "id": "ch-276",
    "number": 276,
    "name": "Balapan HD (1080p)",
    "category": "Infantiles",
    "url": "https://balapantv-stream.qazcdn.com/balapantv/balapantv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Balapan HD (1080p). · Ref #1122"
  },
  {
    "id": "ch-277",
    "number": 277,
    "name": "Balapan International (1080p)",
    "category": "Infantiles",
    "url": "https://live-3.otcnet.ru/Balapan/index.m3u8",
    "description": "Canal de la categoría Kids: Balapan International (1080p). · Ref #1123"
  },
  {
    "id": "ch-278",
    "number": 278,
    "name": "Balchi TV (1080p)",
    "category": "Investigacion",
    "url": "https://rtmpcontrol.com:1936/balchitv-1/ngrp:balchitv-1_all/playlist.m3u8",
    "description": "Canal de la categoría Culture: Balchi TV (1080p). · Ref #1125"
  },
  {
    "id": "ch-279",
    "number": 279,
    "name": "BAM-TV (1080p)",
    "category": "Investigacion",
    "url": "https://bamlive.tv/hls/bamtv.m3u8",
    "description": "Canal de la categoría Culture: BAM-TV (1080p). · Ref #1131"
  },
  {
    "id": "ch-280",
    "number": 280,
    "name": "Band Sports (1080p)",
    "category": "Deportes",
    "url": "https://cdn-5.nxplay.com.br/BAND_SPORTS/index.m3u8",
    "description": "Canal de la categoría Sports: Band Sports (1080p). · Ref #1137"
  },
  {
    "id": "ch-281",
    "number": 281,
    "name": "Bandamax (1080p)",
    "category": "LatinosVariedades",
    "url": "http://181.78.106.127:5000/play/ca064/index.m3u8",
    "description": "Canal de la categoría Music: Bandamax (1080p). · Ref #1138"
  },
  {
    "id": "ch-282",
    "number": 282,
    "name": "Bar Rescue",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60a3d889a5b3690008dc7fe8.m3u8",
    "description": "Canal de la categoría Series: Bar Rescue. · Ref #1147"
  },
  {
    "id": "ch-283",
    "number": 283,
    "name": "Bar Rescue CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655f2ee6c0fc88000877d26c.m3u8",
    "description": "Canal de la categoría Series: Bar Rescue CA. · Ref #1148"
  },
  {
    "id": "ch-284",
    "number": 284,
    "name": "Baraem (1080p)",
    "category": "Infantiles",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_baraem/index.m3u8",
    "description": "Canal de la categoría Kids: Baraem (1080p). · Ref #1149"
  },
  {
    "id": "ch-285",
    "number": 285,
    "name": "Battlestar Galactica",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69d7ebff029c431826bd328e.m3u8",
    "description": "Canal de la categoría Movies;Series: Battlestar Galactica. · Ref #1161"
  },
  {
    "id": "ch-286",
    "number": 286,
    "name": "BATV Educational Channel (1080p)",
    "category": "Investigacion",
    "url": "https://livestream.telvue.com/billerica2/f7b44cfafd5c52223d5498196c8a2e7b.sdp/playlist.m3u8",
    "description": "Canal de la categoría Education: BATV Educational Channel (1080p). · Ref #1163"
  },
  {
    "id": "ch-287",
    "number": 287,
    "name": "Baywatch",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62bdae69a47b6c00076af298.m3u8",
    "description": "Canal de la categoría Series: Baywatch. · Ref #1169"
  },
  {
    "id": "ch-288",
    "number": 288,
    "name": "BBC Drama (1080p)",
    "category": "Peliculas",
    "url": "https://amg00793-amg00793c40-rakuten-es-5444.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: BBC Drama (1080p). · Ref #1172"
  },
  {
    "id": "ch-289",
    "number": 289,
    "name": "BBC Drama US (1080p)",
    "category": "Peliculas",
    "url": "https://linear-938.frequency.stream/mt/vizio/938/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Series: BBC Drama US (1080p). · Ref #1173"
  },
  {
    "id": "ch-290",
    "number": 290,
    "name": "BBC Earth Czechia",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/test_bbc_eartch_hevc/playlist.m3u8",
    "description": "Canal de la categoría Documentary: BBC Earth Czechia. · Ref #1174"
  },
  {
    "id": "ch-291",
    "number": 291,
    "name": "BBC Earth Hungary",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/bbce_hun/index.m3u8",
    "description": "Canal de la categoría Documentary: BBC Earth Hungary. · Ref #1175"
  },
  {
    "id": "ch-292",
    "number": 292,
    "name": "BBC Earth Middle East (720p)",
    "category": "Investigacion",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_bbc_earth_hd/index.m3u8",
    "description": "Canal de la categoría Documentary: BBC Earth Middle East (720p). · Ref #1176"
  },
  {
    "id": "ch-293",
    "number": 293,
    "name": "BBC Earth Turkiye",
    "category": "Investigacion",
    "url": "https://nord.ayakkabiparti.lol/bbc/index.m3u8",
    "description": "Canal de la categoría Documentary: BBC Earth Turkiye. · Ref #1177"
  },
  {
    "id": "ch-294",
    "number": 294,
    "name": "BBC Earth US (1080p)",
    "category": "Investigacion",
    "url": "https://amg00793-amg00793c6-vizio-us-2670.playouts.now.amagi.tv/playlist/amg00793-bbcstudios-bbcearthaall-vizious/playlist.m3u8",
    "description": "Canal de la categoría Documentary: BBC Earth US (1080p). · Ref #1178"
  },
  {
    "id": "ch-295",
    "number": 295,
    "name": "BBC Four",
    "category": "Investigacion",
    "url": "https://cdn.stmify.com/bbc/stream/BBC_FOUR/hevc_iptv_mse_v0.mpd",
    "description": "Canal de la categoría Culture;Documentary: BBC Four. · Ref #1182"
  },
  {
    "id": "ch-296",
    "number": 296,
    "name": "BBC Four/CBeebies (720p)",
    "category": "Infantiles",
    "url": "http://193.46.58.239:8080/CbeebiesHD/index.m3u8",
    "description": "Canal de la categoría Animation;General;Kids: BBC Four/CBeebies (720p). · Ref #1183"
  },
  {
    "id": "ch-297",
    "number": 297,
    "name": "Beach TV Panama City (720p)",
    "category": "LatinosVariedades",
    "url": "http://media4.tripsmarter.com:1935/LiveTV/BTVHD/playlist.m3u8",
    "description": "Canal de la categoría Travel: Beach TV Panama City (720p). · Ref #1256"
  },
  {
    "id": "ch-298",
    "number": 298,
    "name": "Becker (Sweden)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-672e16f5daad7f0008929a0d.m3u8",
    "description": "Canal de la categoría Classic;Series: Becker (Sweden). · Ref #1268"
  },
  {
    "id": "ch-299",
    "number": 299,
    "name": "Becker (Sweden) DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-672e157d7d5da5000812872d.m3u8",
    "description": "Canal de la categoría Classic;Series: Becker (Sweden) DK. · Ref #1269"
  },
  {
    "id": "ch-300",
    "number": 300,
    "name": "Becker (Sweden) NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-672e1634e482950008c759a5.m3u8",
    "description": "Canal de la categoría Classic;Series: Becker (Sweden) NO. · Ref #1270"
  },
  {
    "id": "ch-301",
    "number": 301,
    "name": "beIN Drama 1 (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_drama_hd/index.m3u8",
    "description": "Canal de la categoría Series: beIN Drama 1 (720p). · Ref #1273"
  },
  {
    "id": "ch-302",
    "number": 302,
    "name": "beIN Movies 1 Premiere (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_movies_hd_1/index.m3u8",
    "description": "Canal de la categoría Movies: beIN Movies 1 Premiere (720p). · Ref #1275"
  },
  {
    "id": "ch-303",
    "number": 303,
    "name": "beIN Movies 2 Action (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_movies_hd_2/index.m3u8",
    "description": "Canal de la categoría Movies: beIN Movies 2 Action (720p). · Ref #1276"
  },
  {
    "id": "ch-304",
    "number": 304,
    "name": "beIN Movies 3 Drama (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_movies_hd_3/index.m3u8",
    "description": "Canal de la categoría Movies: beIN Movies 3 Drama (720p). · Ref #1277"
  },
  {
    "id": "ch-305",
    "number": 305,
    "name": "beIN Movies 4 Family (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_movies_hd_4/index.m3u8",
    "description": "Canal de la categoría Movies: beIN Movies 4 Family (720p). · Ref #1278"
  },
  {
    "id": "ch-306",
    "number": 306,
    "name": "beIN Series 1 (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_series_hd_1/index.m3u8",
    "description": "Canal de la categoría Series: beIN Series 1 (720p). · Ref #1279"
  },
  {
    "id": "ch-307",
    "number": 307,
    "name": "beIN Series 2 (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_series_hd_2/index.m3u8",
    "description": "Canal de la categoría Series: beIN Series 2 (720p). · Ref #1280"
  },
  {
    "id": "ch-308",
    "number": 308,
    "name": "beIN Sports 1 (720p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_1_fhd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 1 (720p). · Ref #1281"
  },
  {
    "id": "ch-309",
    "number": 309,
    "name": "beIN Sports 1 France (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_1_fr_hd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 1 France (1080p). · Ref #1282"
  },
  {
    "id": "ch-310",
    "number": 310,
    "name": "beIN Sports 2 (720p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_2_fhd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 2 (720p). · Ref #1283"
  },
  {
    "id": "ch-311",
    "number": 311,
    "name": "beIN Sports 2 France",
    "category": "Deportes",
    "url": "https://ranapkz.site/RANAPKX73/MAXCDN9/play.php?id=941422",
    "description": "Canal de la categoría Sports: beIN Sports 2 France. · Ref #1284"
  },
  {
    "id": "ch-312",
    "number": 312,
    "name": "beIN Sports 3 (720p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_3_fhd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 3 (720p). · Ref #1285"
  },
  {
    "id": "ch-313",
    "number": 313,
    "name": "beIN Sports 4 (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_4_fhd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 4 (1080p). · Ref #1286"
  },
  {
    "id": "ch-314",
    "number": 314,
    "name": "beIN Sports 5 (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_5_fhd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 5 (1080p). · Ref #1287"
  },
  {
    "id": "ch-315",
    "number": 315,
    "name": "beIN Sports 6 (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_6_fhd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 6 (1080p). · Ref #1288"
  },
  {
    "id": "ch-316",
    "number": 316,
    "name": "beIN Sports 7 (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_7_fhd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 7 (1080p). · Ref #1289"
  },
  {
    "id": "ch-317",
    "number": 317,
    "name": "beIN Sports 8 (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_8_fhd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports 8 (1080p). · Ref #1290"
  },
  {
    "id": "ch-318",
    "number": 318,
    "name": "beIN Sports (720p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_hd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports (720p). · Ref #1292"
  },
  {
    "id": "ch-319",
    "number": 319,
    "name": "beIN Sports English 1 (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_1_en_hd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports English 1 (1080p). · Ref #1293"
  },
  {
    "id": "ch-320",
    "number": 320,
    "name": "beIN Sports English 2",
    "category": "Deportes",
    "url": "https://ranapkz.site/RANAPKX73/MAXCDN9/play.php?id=1313540",
    "description": "Canal de la categoría Sports: beIN Sports English 2. · Ref #1294"
  },
  {
    "id": "ch-321",
    "number": 321,
    "name": "beIN Sports News (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sports_news/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports News (1080p). · Ref #1295"
  },
  {
    "id": "ch-322",
    "number": 322,
    "name": "beIN Sports Xtra 1 (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_xtra_1_hd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports Xtra 1 (1080p). · Ref #1296"
  },
  {
    "id": "ch-323",
    "number": 323,
    "name": "beIN Sports Xtra 2 (1080p)",
    "category": "Deportes",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_sport_xtra_2_hd/index.m3u8",
    "description": "Canal de la categoría Sports: beIN Sports Xtra 2 (1080p). · Ref #1297"
  },
  {
    "id": "ch-324",
    "number": 324,
    "name": "beIN SPORTS XTRA (1080p)",
    "category": "Deportes",
    "url": "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: beIN SPORTS XTRA (1080p). · Ref #1298"
  },
  {
    "id": "ch-325",
    "number": 325,
    "name": "beIN SPORTS XTRA en Espanol (1080p)",
    "category": "Deportes",
    "url": "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
    "description": "Canal de la categoría Sports: beIN SPORTS XTRA en Espanol (1080p). · Ref #1299"
  },
  {
    "id": "ch-326",
    "number": 326,
    "name": "BeJoy.kids (1080p)",
    "category": "Infantiles",
    "url": "https://stream.paroledivita.org/bejoy.m3u8",
    "description": "Canal de la categoría Kids: BeJoy.kids (1080p). · Ref #1301"
  },
  {
    "id": "ch-327",
    "number": 327,
    "name": "BEK Sports West (720p)",
    "category": "Deportes",
    "url": "https://cdn3.wowza.com/5/ZWQ1K2NYTmpFbGsr/BEK-WOWZA-1/smil:BEKPRIMEW.smil/playlist.m3u8",
    "description": "Canal de la categoría Sports: BEK Sports West (720p). · Ref #1303"
  },
  {
    "id": "ch-328",
    "number": 328,
    "name": "Belarus-3 HD (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://ngtrk.dc.beltelecom.by/ngtrk/smil:belarus3.smil/playlist.m3u8",
    "description": "Canal de la categoría Culture: Belarus-3 HD (1080p) [Not 24/7]. · Ref #1308"
  },
  {
    "id": "ch-329",
    "number": 329,
    "name": "Belarus-5 (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://ngtrk.dc.beltelecom.by/ngtrk/smil:belarus5.smil/playlist.m3u8",
    "description": "Canal de la categoría Sports: Belarus-5 (1080p) [Not 24/7]. · Ref #1311"
  },
  {
    "id": "ch-330",
    "number": 330,
    "name": "Belarus-5 HD (1080p)",
    "category": "Deportes",
    "url": "http://178.124.179.122:8080/BT5/index.m3u8",
    "description": "Canal de la categoría Sports: Belarus-5 HD (1080p). · Ref #1312"
  },
  {
    "id": "ch-331",
    "number": 331,
    "name": "Belarus-5 Internet (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://edge59.dc.beltelecom.by/ngtrk/smil:belarus5int.smil/playlist.m3u8",
    "description": "Canal de la categoría Sports: Belarus-5 Internet (1080p) [Not 24/7]. · Ref #1313"
  },
  {
    "id": "ch-332",
    "number": 332,
    "name": "Bellator MMA",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5ebc8688f3697d00072f7cf8.m3u8",
    "description": "Canal de la categoría Sports: Bellator MMA. · Ref #1318"
  },
  {
    "id": "ch-333",
    "number": 333,
    "name": "Bem Mais TV (1080p)",
    "category": "Investigacion",
    "url": "https://video09.logicahost.com.br/bemmaistv01/bemmaistv01/playlist.m3u8",
    "description": "Canal de la categoría Culture;Education: Bem Mais TV (1080p). · Ref #1322"
  },
  {
    "id": "ch-334",
    "number": 334,
    "name": "Benin TV Junior (720p)",
    "category": "Infantiles",
    "url": "https://srtblive.streamakaci.tv/ortb/ortb2-multi/playlist_dvr.m3u8",
    "description": "Canal de la categoría Kids: Benin TV Junior (720p). · Ref #1326"
  },
  {
    "id": "ch-335",
    "number": 335,
    "name": "BET",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c187ef1efe1b0007571711.m3u8",
    "description": "Canal de la categoría Series: BET. · Ref #1346"
  },
  {
    "id": "ch-336",
    "number": 336,
    "name": "BET DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c1939b8929e40007ff6382.m3u8",
    "description": "Canal de la categoría Series: BET DK. · Ref #1347"
  },
  {
    "id": "ch-337",
    "number": 337,
    "name": "BET NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61dd5bf8db0b8e00080804ff.m3u8",
    "description": "Canal de la categoría Series: BET NO. · Ref #1348"
  },
  {
    "id": "ch-338",
    "number": 338,
    "name": "BET Cinema",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-58af4c093a41ca9d4ecabe96.m3u8",
    "description": "Canal de la categoría Movies: BET Cinema. · Ref #1349"
  },
  {
    "id": "ch-339",
    "number": 339,
    "name": "BET Comedy Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68c32d88f56983aba40052bd.m3u8",
    "description": "Canal de la categoría Movies: BET Comedy Movies. · Ref #1351"
  },
  {
    "id": "ch-340",
    "number": 340,
    "name": "BET Visionaries",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-663946c1b18d700008d9c168.m3u8",
    "description": "Canal de la categoría Movies: BET Visionaries. · Ref #1355"
  },
  {
    "id": "ch-341",
    "number": 341,
    "name": "Beverly Hillbillies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f7796e470510900070d4e3d.m3u8",
    "description": "Canal de la categoría Classic: Beverly Hillbillies. · Ref #1362"
  },
  {
    "id": "ch-342",
    "number": 342,
    "name": "Beverly Hills 90210",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f4d83e0a382c00007bc02e7.m3u8",
    "description": "Canal de la categoría Series: Beverly Hills 90210. · Ref #1363"
  },
  {
    "id": "ch-343",
    "number": 343,
    "name": "BFM Tech & Co (1080p)",
    "category": "Investigacion",
    "url": "https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TECHANDCO/index.m3u8?end=END&start=LIVE",
    "description": "Canal de la categoría News;Science: BFM Tech & Co (1080p). · Ref #1378"
  },
  {
    "id": "ch-344",
    "number": 344,
    "name": "Bhojpuri Cinema (1080p)",
    "category": "Peliculas",
    "url": "https://amg01448-samsungin-enterr10bhojpuri-samsungin-ad-fv.amagi.tv/playlist/amg01448-samsungin-enterr10bhojpuri-samsungin/playlist.m3u8",
    "description": "Canal de la categoría Movies: Bhojpuri Cinema (1080p). · Ref #1391"
  },
  {
    "id": "ch-345",
    "number": 345,
    "name": "Bicolor+ (720p)",
    "category": "Deportes",
    "url": "https://live-evg10.tv360.bitel.com.pe/bitel/bicolorfree_abr/playlist.m3u8",
    "description": "Canal de la categoría Sports: Bicolor+ (720p). · Ref #1401"
  },
  {
    "id": "ch-346",
    "number": 346,
    "name": "Bicolor+ Premium 2 (720p)",
    "category": "Deportes",
    "url": "https://live-evg10.tv360.bitel.com.pe/bitel/bicolorpremium2_abr/playlist.m3u8",
    "description": "Canal de la categoría Sports: Bicolor+ Premium 2 (720p). · Ref #1402"
  },
  {
    "id": "ch-347",
    "number": 347,
    "name": "Bicolor+ Premium 3 (720p)",
    "category": "Deportes",
    "url": "https://live-evg10.tv360.bitel.com.pe/bitel/bicolorpremium3_abr/playlist.m3u8",
    "description": "Canal de la categoría Sports: Bicolor+ Premium 3 (720p). · Ref #1403"
  },
  {
    "id": "ch-348",
    "number": 348,
    "name": "Big Ten Network (720p)",
    "category": "Deportes",
    "url": "http://23.237.104.106:8080/USA_BTN/index.m3u8",
    "description": "Canal de la categoría Sports: Big Ten Network (720p). · Ref #1412"
  },
  {
    "id": "ch-349",
    "number": 349,
    "name": "Bilim Ilim (480p) [Not 24/7]",
    "category": "Infantiles",
    "url": "http://gohoski.fvds.ru:3000/mediabay/611/index.m3u8",
    "description": "Canal de la categoría Kids;Science: Bilim Ilim (480p) [Not 24/7]. · Ref #1419"
  },
  {
    "id": "ch-350",
    "number": 350,
    "name": "BIZ Cinema (1080p)",
    "category": "Peliculas",
    "url": "https://fl.biztv.media/cinema_720_EMfSyXgoRdiIHgldXTZICucKTIeCKO/index.m3u8",
    "description": "Canal de la categoría Movies: BIZ Cinema (1080p). · Ref #1429"
  },
  {
    "id": "ch-351",
    "number": 351,
    "name": "Biznet Kids (1080p)",
    "category": "Infantiles",
    "url": "http://livestream.biznetvideo.net/biznet_kids/smil:kids.smil/index.m3u8",
    "description": "Canal de la categoría Kids: Biznet Kids (1080p). · Ref #1434"
  },
  {
    "id": "ch-352",
    "number": 352,
    "name": "Black Ink Crew",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d51e2bceca5b4b2c0e06c50.m3u8",
    "description": "Canal de la categoría Series: Black Ink Crew. · Ref #1438"
  },
  {
    "id": "ch-353",
    "number": 353,
    "name": "Bloomberg Originals (1080p)",
    "category": "Investigacion",
    "url": "https://bloomberg.com/media-manifest/streams/qt.m3u8",
    "description": "Canal de la categoría Business;Documentary: Bloomberg Originals (1080p). · Ref #1446"
  },
  {
    "id": "ch-354",
    "number": 354,
    "name": "Bloomberg Originals SD (1080p)",
    "category": "Investigacion",
    "url": "https://86fdc85a.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctZ2JfQmxvb21iZXJnT3JpZ2luYWxzX0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Business;Documentary: Bloomberg Originals SD (1080p). · Ref #1447"
  },
  {
    "id": "ch-355",
    "number": 355,
    "name": "Blue Bloods",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61b3b8c645b45d0007a9bb8d.m3u8",
    "description": "Canal de la categoría Series: Blue Bloods. · Ref #1460"
  },
  {
    "id": "ch-356",
    "number": 356,
    "name": "Bob Esponja (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f1aca0b4e448e00075e7c5e.m3u8",
    "description": "Canal de la categoría Kids: Bob Esponja (720p). · Ref #1475"
  },
  {
    "id": "ch-357",
    "number": 357,
    "name": "Bob Esponja Calca Quadrada (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62545c0b002f4b0007688b61.m3u8",
    "description": "Canal de la categoría Kids: Bob Esponja Calca Quadrada (720p). · Ref #1476"
  },
  {
    "id": "ch-358",
    "number": 358,
    "name": "Bob Esponja Pantalones Cuadrados (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6254598f5083f800076d8563.m3u8",
    "description": "Canal de la categoría Kids: Bob Esponja Pantalones Cuadrados (720p). · Ref #1477"
  },
  {
    "id": "ch-359",
    "number": 359,
    "name": "Bob l'eponge (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-66588931a3865300085ca800.m3u8",
    "description": "Canal de la categoría Kids: Bob l'eponge (720p). · Ref #1478"
  },
  {
    "id": "ch-360",
    "number": 360,
    "name": "Boing (Italy) HD (1080p)",
    "category": "Infantiles",
    "url": "https://boing.akamaized.net/6380392800112/eu-central-1/6284318116001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0Ijoib3dwbnN1LmVncmVzcy5haGc3NmwiLCJhY2NvdW50X2lkIjoiNjI4NDMxODExNjAwMSIsImVobiI6ImJvaW5nLmFrYW1haXplZC5uZXQiLCJpc3MiOiJibGl2ZS1wbGF5YmFjay1zb3VyY2UtYXBpIiwic3ViIjoicGF0aG1hcHRva2VuIiwiYXVkIjpbIjYyODQzMTgxMTYwMDEiXSwianRpIjoiNjM4MDM5MjgwMDExMiJ9.0RWQ0yZrauU0cHSnbpBYhgyRPeq1Lyw6nOn_fo7_cg0/playlist-hls.m3u8",
    "description": "Canal de la categoría Kids: Boing (Italy) HD (1080p). · Ref #1481"
  },
  {
    "id": "ch-361",
    "number": 361,
    "name": "Boing (Spain)",
    "category": "Infantiles",
    "url": "http://digisat.ddns.net:4022/udp/239.0.5.177:8208",
    "description": "Canal de la categoría Kids: Boing (Spain). · Ref #1482"
  },
  {
    "id": "ch-362",
    "number": 362,
    "name": "Boing Plus",
    "category": "Infantiles",
    "url": "http://95.141.36.9:8080/stream/181/index.m3u8",
    "description": "Canal de la categoría Kids: Boing Plus. · Ref #1483"
  },
  {
    "id": "ch-363",
    "number": 363,
    "name": "Boks TV (720p)",
    "category": "Deportes",
    "url": "http://31.148.48.15/Boks_TV/index.m3u8",
    "description": "Canal de la categoría Sports: Boks TV (720p). · Ref #1485"
  },
  {
    "id": "ch-364",
    "number": 364,
    "name": "Bolivia Punto TV (1080p)",
    "category": "LatinosVariedades",
    "url": "https://183.giatvcdn.com/ssh101/ssh101/bolivia2027/chunks.m3u8",
    "description": "Canal de la categoría Entertainment: Bolivia Punto TV (1080p). · Ref #1491"
  },
  {
    "id": "ch-365",
    "number": 365,
    "name": "Bolivia TV (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.181.61.93:8000/play/a001/index.m3u8",
    "description": "Canal de la categoría General: Bolivia TV (1080p). · Ref #1492"
  },
  {
    "id": "ch-366",
    "number": 366,
    "name": "Bollygold (1080p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/stvp-IN4000600Q",
    "description": "Canal de la categoría Movies: Bollygold (1080p). · Ref #1495"
  },
  {
    "id": "ch-367",
    "number": 367,
    "name": "Bollywood HD (1080p)",
    "category": "Peliculas",
    "url": "http://185.121.1.163:8083/Bollywood/index.m3u8",
    "description": "Canal de la categoría Movies: Bollywood HD (1080p). · Ref #1496"
  },
  {
    "id": "ch-368",
    "number": 368,
    "name": "Bollywood Classic Romania (576p)",
    "category": "Peliculas",
    "url": "https://hls02ns.antenaplay.ro/hls/bollywood-sd/index.m3u8",
    "description": "Canal de la categoría Classic;Movies: Bollywood Classic Romania (576p). · Ref #1497"
  },
  {
    "id": "ch-369",
    "number": 369,
    "name": "Bollywood HD Russia (576p)",
    "category": "Peliculas",
    "url": "https://xykt-fix.github.io/cinerama_edge01/hls/BOLLYWOOD_RU/Movie009.m3u8",
    "description": "Canal de la categoría Movies: Bollywood HD Russia (576p). · Ref #1498"
  },
  {
    "id": "ch-370",
    "number": 370,
    "name": "Bom Cine (576p)",
    "category": "Peliculas",
    "url": "https://squirrel.cdn.plenitas.pro/bomcine/hls/master.m3u8",
    "description": "Canal de la categoría Movies: Bom Cine (576p). · Ref #1501"
  },
  {
    "id": "ch-371",
    "number": 371,
    "name": "Bonaire.tv (1080p)",
    "category": "Investigacion",
    "url": "https://play.video.streambrothers.com/p/mediasb/8506/8506/playlist.m3u8",
    "description": "Canal de la categoría Culture: Bonaire.tv (1080p). · Ref #1504"
  },
  {
    "id": "ch-372",
    "number": 372,
    "name": "Bonanza",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68e9913c4a666b9054849832.m3u8",
    "description": "Canal de la categoría Movies;Series: Bonanza. · Ref #1505"
  },
  {
    "id": "ch-373",
    "number": 373,
    "name": "Bonanza CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-696e647b07ea70192d49f6a5.m3u8",
    "description": "Canal de la categoría Movies;Series: Bonanza CA. · Ref #1506"
  },
  {
    "id": "ch-374",
    "number": 374,
    "name": "Bonches Latinos TV (720p)",
    "category": "LatinosVariedades",
    "url": "https://5790d294af2dc.streamlock.net/latinostv/latinostv/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: Bonches Latinos TV (720p). · Ref #1509"
  },
  {
    "id": "ch-375",
    "number": 375,
    "name": "Boom (576p)",
    "category": "Infantiles",
    "url": "https://live-us1.thaimomo.com/live-as/chboomerang-2/chunklist_w135479847.m3u8",
    "description": "Canal de la categoría Kids: Boom (576p). · Ref #1512"
  },
  {
    "id": "ch-376",
    "number": 376,
    "name": "Boomerang (France) HD (720p)",
    "category": "Infantiles",
    "url": "http://41.205.93.154/BOOMERANG/index.m3u8",
    "description": "Canal de la categoría Kids: Boomerang (France) HD (720p). · Ref #1514"
  },
  {
    "id": "ch-377",
    "number": 377,
    "name": "Boomerang (United Kingdom) (1080p)",
    "category": "Infantiles",
    "url": "http://85.237.89.70:9590/uk-s/Boomerang/index.m3u8",
    "description": "Canal de la categoría Kids: Boomerang (United Kingdom) (1080p). · Ref #1515"
  },
  {
    "id": "ch-378",
    "number": 378,
    "name": "Boomerang (United States) (720p)",
    "category": "Infantiles",
    "url": "http://23.237.104.106:8080/USA_BOOMERANG/index.m3u8",
    "description": "Canal de la categoría Kids: Boomerang (United States) (720p). · Ref #1516"
  },
  {
    "id": "ch-379",
    "number": 379,
    "name": "Boreal (720p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://edge.essastream.com/borealtelevision/tracks-v1a1/mono.m3u8",
    "description": "Canal de la categoría Movies: Boreal (720p) [Not 24/7]. · Ref #1518"
  },
  {
    "id": "ch-380",
    "number": 380,
    "name": "Botflix Kids (1080p)",
    "category": "Infantiles",
    "url": "https://hls.botflix.tv/kids/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Botflix Kids (1080p). · Ref #1521"
  },
  {
    "id": "ch-381",
    "number": 381,
    "name": "Botflix TV (1080p)",
    "category": "Infantiles",
    "url": "https://hls.botflix.tv/tv/index.m3u8",
    "description": "Canal de la categoría Animation;Entertainment: Botflix TV (1080p). · Ref #1524"
  },
  {
    "id": "ch-382",
    "number": 382,
    "name": "Box Hits (720p)",
    "category": "Peliculas",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.10:8034",
    "description": "Canal de la categoría Movies: Box Hits (720p). · Ref #1529"
  },
  {
    "id": "ch-383",
    "number": 383,
    "name": "Box Kids TV (720p)",
    "category": "Infantiles",
    "url": "http://170.83.49.66:8083/BOXKIDSHD/index.m3u8",
    "description": "Canal de la categoría Kids: Box Kids TV (720p). · Ref #1530"
  },
  {
    "id": "ch-384",
    "number": 384,
    "name": "Brat TV (1080p)",
    "category": "Infantiles",
    "url": "https://streams2.sofast.tv/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/04072b68-dc6a-4d5e-98af-f356ba8d5063/playlist.m3u8",
    "description": "Canal de la categoría Kids: Brat TV (1080p). · Ref #1539"
  },
  {
    "id": "ch-385",
    "number": 385,
    "name": "Bravo Farsi TV (360p)",
    "category": "Peliculas",
    "url": "https://bravoohls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Bravo Farsi TV (360p). · Ref #1541"
  },
  {
    "id": "ch-386",
    "number": 386,
    "name": "Bravo! Kids TV",
    "category": "Infantiles",
    "url": "https://streaming.radiohub.hr/RadioHub_WEB_streaming/BHWUC27pGZ/3.m3u8",
    "description": "Canal de la categoría Kids: Bravo! Kids TV. · Ref #1543"
  },
  {
    "id": "ch-387",
    "number": 387,
    "name": "BRIDGE Classic (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/bridge_classic/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Classic;Music: BRIDGE Classic (576p). · Ref #1550"
  },
  {
    "id": "ch-388",
    "number": 388,
    "name": "Britain's Next Top Model",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67a09e5921af38000808900a.m3u8",
    "description": "Canal de la categoría Series: Britain's Next Top Model. · Ref #1563"
  },
  {
    "id": "ch-389",
    "number": 389,
    "name": "Britain's Next Top Model DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67a09ddc21af380008088dc3.m3u8",
    "description": "Canal de la categoría Series: Britain's Next Top Model DK. · Ref #1564"
  },
  {
    "id": "ch-390",
    "number": 390,
    "name": "Britain's Next Top Model NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67a09e25c070cf00083c40fa.m3u8",
    "description": "Canal de la categoría Series: Britain's Next Top Model NO. · Ref #1565"
  },
  {
    "id": "ch-391",
    "number": 391,
    "name": "BritBox Mysteries (1080p)",
    "category": "Investigacion",
    "url": "https://aegis-cloudfront-1.tubi.video/c95700f8-e51c-4a36-ad46-56f70fc9f1d9/playlist.m3u8",
    "description": "Canal de la categoría Documentary: BritBox Mysteries (1080p). · Ref #1566"
  },
  {
    "id": "ch-392",
    "number": 392,
    "name": "Brondby TV",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-685029cda1e091e16ff57fc8.m3u8",
    "description": "Canal de la categoría Sports: Brondby TV. · Ref #1572"
  },
  {
    "id": "ch-393",
    "number": 393,
    "name": "BRTV Kaku Childrens Channel",
    "category": "Infantiles",
    "url": "http://223.111.191.105/downflv.brtvcloud.com/kkkkasd/winfr.m3u8",
    "description": "Canal de la categoría Kids: BRTV Kaku Childrens Channel. · Ref #1576"
  },
  {
    "id": "ch-394",
    "number": 394,
    "name": "BS Film (576p)",
    "category": "Peliculas",
    "url": "https://lbgo.bozztv.com/ssh101/ssh101/bsfilm/playlist.m3u8",
    "description": "Canal de la categoría General: BS Film (576p). · Ref #1579"
  },
  {
    "id": "ch-395",
    "number": 395,
    "name": "BTB Info (1080p)",
    "category": "Investigacion",
    "url": "https://emisja2.btb.j00r.us/iptv/session/4/hls.m3u8",
    "description": "Canal de la categoría Documentary;News: BTB Info (1080p). · Ref #1590"
  },
  {
    "id": "ch-396",
    "number": 396,
    "name": "bTV Action",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a04n",
    "description": "Canal de la categoría Movies: bTV Action. · Ref #1600"
  },
  {
    "id": "ch-397",
    "number": 397,
    "name": "bTV Cinema",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a04i",
    "description": "Canal de la categoría Movies: bTV Cinema. · Ref #1601"
  },
  {
    "id": "ch-398",
    "number": 398,
    "name": "bTV Lady",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a05i",
    "description": "Canal de la categoría Movies: bTV Lady. · Ref #1603"
  },
  {
    "id": "ch-399",
    "number": 399,
    "name": "BTV Panama (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://stream.oursnetworktv.com/latin/btvpanama/playlist.m3u8",
    "description": "Canal de la categoría General: BTV Panama (720p) [Not 24/7]. · Ref #1605"
  },
  {
    "id": "ch-400",
    "number": 400,
    "name": "Bull",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6964b9e19bf57be1537fc7d7.m3u8",
    "description": "Canal de la categoría Series: Bull. · Ref #1616"
  },
  {
    "id": "ch-401",
    "number": 401,
    "name": "Bull DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6964b982ca459f9b939da8e6.m3u8",
    "description": "Canal de la categoría Series: Bull DK. · Ref #1617"
  },
  {
    "id": "ch-402",
    "number": 402,
    "name": "Bull NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6964b9b97d2afdec4f9390f6.m3u8",
    "description": "Canal de la categoría Series: Bull NO. · Ref #1618"
  },
  {
    "id": "ch-403",
    "number": 403,
    "name": "BUTV10 (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://cdnapisec.kaltura.com/p/2184561/sp/218456100/playManifest/entryId/1_68qxw4eu/format/applehttp/a.m3u8",
    "description": "Canal de la categoría Education: BUTV10 (1080p) [Not 24/7]. · Ref #1624"
  },
  {
    "id": "ch-404",
    "number": 404,
    "name": "BVG (576p)",
    "category": "Investigacion",
    "url": "https://mumt05.tangotv.in/87NeALx2BVG/index.m3u8",
    "description": "Canal de la categoría Education: BVG (576p). · Ref #1629"
  },
  {
    "id": "ch-405",
    "number": 405,
    "name": "BX Arts (720p)",
    "category": "Investigacion",
    "url": "https://reflect-stream-bronxnet.cablecast.tv/live-19/live/stream-2/live.m3u8",
    "description": "Canal de la categoría Culture: BX Arts (720p). · Ref #1632"
  },
  {
    "id": "ch-406",
    "number": 406,
    "name": "BX Culture (720p)",
    "category": "Investigacion",
    "url": "https://reflect-stream-bronxnet.cablecast.tv/live-7/live/stream-3/live.m3u8",
    "description": "Canal de la categoría Culture: BX Culture (720p). · Ref #1633"
  },
  {
    "id": "ch-407",
    "number": 407,
    "name": "C Malayalam TV (1080p)",
    "category": "Investigacion",
    "url": "https://2-fss-2.streamhoster.com/pl_120/206508-3261972-1/playlist.m3u8",
    "description": "Canal de la categoría Culture: C Malayalam TV (1080p). · Ref #1640"
  },
  {
    "id": "ch-408",
    "number": 408,
    "name": "Cafe Film",
    "category": "Peliculas",
    "url": "https://cafefhls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Cafe Film. · Ref #1654"
  },
  {
    "id": "ch-409",
    "number": 409,
    "name": "Cagney & Lacey",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6960c5a906d76f50db2816dc.m3u8",
    "description": "Canal de la categoría Series: Cagney & Lacey. · Ref #1657"
  },
  {
    "id": "ch-410",
    "number": 410,
    "name": "Camp Spoopy (576p)",
    "category": "Infantiles",
    "url": "https://stream.ads.ottera.tv/playlist.m3u8?network_id=269",
    "description": "Canal de la categoría Kids: Camp Spoopy (576p). · Ref #1671"
  },
  {
    "id": "ch-411",
    "number": 411,
    "name": "Campus TV (480p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://5e85d90130e77.streamlock.net/6052/6052/playlist.m3u8",
    "description": "Canal de la categoría Education: Campus TV (480p) [Not 24/7]. · Ref #1673"
  },
  {
    "id": "ch-412",
    "number": 412,
    "name": "Can Tho TV 2 (1080p)",
    "category": "Investigacion",
    "url": "https://live.canthotv.vn/cs2/live.stream/playlist.m3u8",
    "description": "Canal de la categoría Education;Science: Can Tho TV 2 (1080p). · Ref #1676"
  },
  {
    "id": "ch-413",
    "number": 413,
    "name": "Canal 1 (Colombia) (1080p)",
    "category": "Colombia",
    "url": "http://190.109.2.92:8000/play/a010/index.m3u8",
    "description": "Canal de la categoría General: Canal 1 (Colombia) (1080p). · Ref #1686"
  },
  {
    "id": "ch-414",
    "number": 414,
    "name": "Canal 1 (Costa Rica) (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://vid.canal1cr.com:3424/multi_live/play_720.m3u8",
    "description": "Canal de la categoría General: Canal 1 (Costa Rica) (720p) [Not 24/7]. · Ref #1687"
  },
  {
    "id": "ch-415",
    "number": 415,
    "name": "Canal 2 (Costa Rica) (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://d2hha8xu9trvi8.cloudfront.net/ts:abr.m3u8",
    "description": "Canal de la categoría General: Canal 2 (Costa Rica) (720p) [Not 24/7]. · Ref #1689"
  },
  {
    "id": "ch-416",
    "number": 416,
    "name": "Canal 2 (El Salvador) (576p)",
    "category": "LatinosVariedades",
    "url": "http://186.33.57.100:8000/play/a1xe/index.m3u8",
    "description": "Canal de la categoría General: Canal 2 (El Salvador) (576p). · Ref #1690"
  },
  {
    "id": "ch-417",
    "number": 417,
    "name": "Canal 3 (Guatemala) (720p)",
    "category": "LatinosVariedades",
    "url": "http://181.119.177.253:8000/play/a03o/index.m3u8",
    "description": "Canal de la categoría General: Canal 3 (Guatemala) (720p). · Ref #1699"
  },
  {
    "id": "ch-418",
    "number": 418,
    "name": "Canal 4 (Costa Rica) (720p)",
    "category": "LatinosVariedades",
    "url": "http://45.186.106.207:8000/play/a09t/index.m3u8",
    "description": "Canal de la categoría General: Canal 4 (Costa Rica) (720p). · Ref #1709"
  },
  {
    "id": "ch-419",
    "number": 419,
    "name": "Canal 4 (Uruguay) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://186.33.57.100:8000/play/a2s8/index.m3u8",
    "description": "Canal de la categoría General: Canal 4 (Uruguay) (1080p). · Ref #1710"
  },
  {
    "id": "ch-420",
    "number": 420,
    "name": "Canal 5 (Mexico) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://45.181.87.106/CANAL5HD/index.m3u8",
    "description": "Canal de la categoría General: Canal 5 (Mexico) (1080p). · Ref #1722"
  },
  {
    "id": "ch-421",
    "number": 421,
    "name": "Canal 5 (Mexico) XET-TDT (1080p)",
    "category": "LatinosVariedades",
    "url": "http://45.5.118.152:8000/play/a03i/index.m3u8",
    "description": "Canal de la categoría General: Canal 5 (Mexico) XET-TDT (1080p). · Ref #1723"
  },
  {
    "id": "ch-422",
    "number": 422,
    "name": "Canal 5 (Uruguay) (720p)",
    "category": "LatinosVariedades",
    "url": "https://tinyurl.com/canal5uy",
    "description": "Canal de la categoría General: Canal 5 (Uruguay) (720p). · Ref #1724"
  },
  {
    "id": "ch-423",
    "number": 423,
    "name": "Canal 6 (Costa Rica) (720p)",
    "category": "LatinosVariedades",
    "url": "http://45.5.118.188:8000/play/a02x/index.m3u8",
    "description": "Canal de la categoría General: Canal 6 (Costa Rica) (720p). · Ref #1732"
  },
  {
    "id": "ch-424",
    "number": 424,
    "name": "Canal 6 (El Salvador) (576p)",
    "category": "LatinosVariedades",
    "url": "http://186.33.57.100:8000/play/a1x9/index.m3u8",
    "description": "Canal de la categoría General: Canal 6 (El Salvador) (576p). · Ref #1733"
  },
  {
    "id": "ch-425",
    "number": 425,
    "name": "Canal 6 (Nicaragua) (480p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "http://138.117.4.70:8075/Canal06_CooTel/playlist.m3u8",
    "description": "Canal de la categoría General: Canal 6 (Nicaragua) (480p) [Not 24/7]. · Ref #1734"
  },
  {
    "id": "ch-426",
    "number": 426,
    "name": "Canal 10 (Costa Rica) (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://acceso.mediosdecostarica.com:3606/hybrid/play.m3u8",
    "description": "Canal de la categoría General: Canal 10 (Costa Rica) (720p) [Not 24/7]. · Ref #1762"
  },
  {
    "id": "ch-427",
    "number": 427,
    "name": "Canal 10 (El Salvador) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://186.33.57.100:8000/play/a1xa/index.m3u8",
    "description": "Canal de la categoría General: Canal 10 (El Salvador) (1080p). · Ref #1763"
  },
  {
    "id": "ch-428",
    "number": 428,
    "name": "Canal 10 (Nicaragua) (480p)",
    "category": "LatinosVariedades",
    "url": "https://ddycmnicl95kp.cloudfront.net/live/ja5k3h31wv9r/master.m3u8",
    "description": "Canal de la categoría General: Canal 10 (Nicaragua) (480p). · Ref #1764"
  },
  {
    "id": "ch-429",
    "number": 429,
    "name": "Canal 11 (Costa Rica) (720p)",
    "category": "LatinosVariedades",
    "url": "http://45.5.117.188:8000/play/a02w/index.m3u8",
    "description": "Canal de la categoría General: Canal 11 (Costa Rica) (720p). · Ref #1771"
  },
  {
    "id": "ch-430",
    "number": 430,
    "name": "Canal 11 (Guatemala) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://168.228.44.241:9999/play/a01m/index.m3u8",
    "description": "Canal de la categoría General: Canal 11 (Guatemala) (1080p). · Ref #1772"
  },
  {
    "id": "ch-431",
    "number": 431,
    "name": "Canal 11 (Honduras) (1080p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://redirector.rudo.video/hls-video/c54ac2799874375c81c1672abb700870537c5223/canal11hn/canal11hn.smil/playlist.m3u8",
    "description": "Canal de la categoría General: Canal 11 (Honduras) (1080p) [Not 24/7]. · Ref #1773"
  },
  {
    "id": "ch-432",
    "number": 432,
    "name": "Canal 12 Valledupar (1080p)",
    "category": "Colombia",
    "url": "http://181.78.8.199:8000/play/a0e4/index.m3u8",
    "description": "Canal de la categoría General: Canal 12 Valledupar (1080p). · Ref #1778"
  },
  {
    "id": "ch-433",
    "number": 433,
    "name": "Canal 13 (Chile) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://15.204.246.24:8080/Canal13HD/index.m3u8",
    "description": "Canal de la categoría General: Canal 13 (Chile) (1080p). · Ref #1781"
  },
  {
    "id": "ch-434",
    "number": 434,
    "name": "Canal 13 (Guatemala) (720p)",
    "category": "LatinosVariedades",
    "url": "http://168.196.127.137:6001/play/a064/index.m3u8",
    "description": "Canal de la categoría General: Canal 13 (Guatemala) (720p). · Ref #1782"
  },
  {
    "id": "ch-435",
    "number": 435,
    "name": "Canal 15 (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://cootv.cootel.com.ni:8095/Canal15_CooTel/playlist.m3u8",
    "description": "Canal de la categoría Education: Canal 15 (1080p) [Not 24/7]. · Ref #1798"
  },
  {
    "id": "ch-436",
    "number": 436,
    "name": "Canal 17 RTVD (1080p)",
    "category": "Investigacion",
    "url": "https://cdn.protvradiostream.com/rtvd17/ngrp:rtvd17_all/playlist.m3u8",
    "description": "Canal de la categoría Culture: Canal 17 RTVD (1080p). · Ref #1801"
  },
  {
    "id": "ch-437",
    "number": 437,
    "name": "Canal 26 (Argentina) (1080p)",
    "category": "LatinosVariedades",
    "url": "https://stream-gtlc.telecentro.net.ar/hls/canal26hls/main.m3u8",
    "description": "Canal de la categoría News: Canal 26 (Argentina) (1080p). · Ref #1811"
  },
  {
    "id": "ch-438",
    "number": 438,
    "name": "Canal Cine Dios",
    "category": "Peliculas",
    "url": "https://canal.mediaserver.com.co/live/cinedios.m3u8",
    "description": "Canal de la categoría Movies: Canal Cine Dios. · Ref #1850"
  },
  {
    "id": "ch-439",
    "number": 439,
    "name": "Canal Diplomatico",
    "category": "Investigacion",
    "url": "https://master.myplaytv.com:2020/hls/canaldiplomatico/canaldiplomatico.m3u8",
    "description": "Canal de la categoría Culture: Canal Diplomatico. · Ref #1858"
  },
  {
    "id": "ch-440",
    "number": 440,
    "name": "Canal do Inter (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://video01.soultv.com.br/internacional/internacional/playlist.m3u8",
    "description": "Canal de la categoría Sports: Canal do Inter (720p) [Not 24/7]. · Ref #1861"
  },
  {
    "id": "ch-441",
    "number": 441,
    "name": "Canal Educacao (720p)",
    "category": "Investigacion",
    "url": "http://45.177.114.115/CANAL_EDUCACAO/index.m3u8",
    "description": "Canal de la categoría Education: Canal Educacao (720p). · Ref #1865"
  },
  {
    "id": "ch-442",
    "number": 442,
    "name": "Canal FDR (1080p)",
    "category": "Investigacion",
    "url": "https://v-us-01.wisestream.io/memfs/e4ade538-7924-4359-81ef-b9d4dd229e91.m3u8",
    "description": "Canal de la categoría Education;General: Canal FDR (1080p). · Ref #1867"
  },
  {
    "id": "ch-443",
    "number": 443,
    "name": "Canal Futura (720p)",
    "category": "Investigacion",
    "url": "http://170.83.16.50/FUTURA/index.m3u8",
    "description": "Canal de la categoría Education: Canal Futura (720p). · Ref #1868"
  },
  {
    "id": "ch-444",
    "number": 444,
    "name": "Canal Infantil (1080p)",
    "category": "Infantiles",
    "url": "http://179.1.196.222:9000/play/a02y/index.m3u8",
    "description": "Canal de la categoría Kids: Canal Infantil (1080p). · Ref #1874"
  },
  {
    "id": "ch-445",
    "number": 445,
    "name": "Canal J (1080p)",
    "category": "Infantiles",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fvavoo.to%2Fvavoo-iptv%2Fplay%2F3860888136d301b247640b",
    "description": "Canal de la categoría Kids: Canal J (1080p). · Ref #1878"
  },
  {
    "id": "ch-446",
    "number": 446,
    "name": "Canal RCN (1080p)",
    "category": "Colombia",
    "url": "http://38.134.250.110:8000/play/a00i/index.m3u8",
    "description": "Canal de la categoría General: Canal RCN (1080p). · Ref #1905"
  },
  {
    "id": "ch-447",
    "number": 447,
    "name": "Canal Saude",
    "category": "Investigacion",
    "url": "https://eitv7.cdn.broadpeak.io/account351-i1495/event/canalsaude/format720p.m3u8",
    "description": "Canal de la categoría Education;Lifestyle: Canal Saude. · Ref #1910"
  },
  {
    "id": "ch-448",
    "number": 448,
    "name": "Canal Showsport (720p)",
    "category": "Deportes",
    "url": "https://livestream.lumpentv.com.ar/hls/lumpen.m3u8",
    "description": "Canal de la categoría Sports: Canal Showsport (720p). · Ref #1912"
  },
  {
    "id": "ch-449",
    "number": 449,
    "name": "Canal TRO (1080p)",
    "category": "Colombia",
    "url": "http://138.94.3.106:8000/play/a07i/index.m3u8",
    "description": "Canal de la categoría General: Canal TRO (1080p). · Ref #1925"
  },
  {
    "id": "ch-450",
    "number": 450,
    "name": "Canal Universidad",
    "category": "Investigacion",
    "url": "https://videostream.shockmedia.com.ar/hls/canaluniversidadmdp/canaluniversidadmdp.m3u8",
    "description": "Canal de la categoría Education: Canal Universidad. · Ref #1930"
  },
  {
    "id": "ch-451",
    "number": 451,
    "name": "Canal+ Action Europe Austria",
    "category": "Peliculas",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fvavoo.to%2Fvavoo-iptv%2Fplay%2F3856042964fb24f530c4bc",
    "description": "Canal de la categoría Movies: Canal+ Action Europe Austria. · Ref #1937"
  },
  {
    "id": "ch-452",
    "number": 452,
    "name": "Canal+ Action Europe Czechia",
    "category": "Peliculas",
    "url": "http://46.149.191.219:9106/play/a01g",
    "description": "Canal de la categoría Movies: Canal+ Action Europe Czechia. · Ref #1938"
  },
  {
    "id": "ch-453",
    "number": 453,
    "name": "Canal+ Action Europe Slovakia (720p)",
    "category": "Peliculas",
    "url": "http://151.80.18.177:86/Canal+_Family_HD/index.m3u8",
    "description": "Canal de la categoría Movies: Canal+ Action Europe Slovakia (720p). · Ref #1939"
  },
  {
    "id": "ch-454",
    "number": 454,
    "name": "Canal+ Golf",
    "category": "Deportes",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=126394448",
    "description": "Canal de la categoría Sports: Canal+ Golf. · Ref #1941"
  },
  {
    "id": "ch-455",
    "number": 455,
    "name": "Canal+ Sport 2 SK",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-canal-plus-sport2/live_fullhd?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Canal+ Sport 2 SK. · Ref #1943"
  },
  {
    "id": "ch-456",
    "number": 456,
    "name": "Canal+ Sport 3 SK",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-canal-plus-sport3/live_fullhd?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Canal+ Sport 3 SK. · Ref #1944"
  },
  {
    "id": "ch-457",
    "number": 457,
    "name": "Canal+ Sport 4 SK",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-canal-plus-sport4/live_fullhd?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Canal+ Sport 4 SK. · Ref #1945"
  },
  {
    "id": "ch-458",
    "number": 458,
    "name": "Canal+ Sport 5 SK",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-canal-plus-sport5/live_fullhd?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Canal+ Sport 5 SK. · Ref #1946"
  },
  {
    "id": "ch-459",
    "number": 459,
    "name": "Canal+ Sport 6 SK",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-canal-plus-sport6/live_fullhd?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Canal+ Sport 6 SK. · Ref #1947"
  },
  {
    "id": "ch-460",
    "number": 460,
    "name": "Canal+ Sport 7 SK",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-canal-plus-sport7/live_fullhd?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Canal+ Sport 7 SK. · Ref #1948"
  },
  {
    "id": "ch-461",
    "number": 461,
    "name": "Canal+ Sport 8 SK",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-canal-plus-sport8/live_fullhd?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Canal+ Sport 8 SK. · Ref #1949"
  },
  {
    "id": "ch-462",
    "number": 462,
    "name": "Canal+ Sport SK",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-canal-plus-sport/live_fullhd?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Canal+ Sport SK. · Ref #1950"
  },
  {
    "id": "ch-463",
    "number": 463,
    "name": "Capital 21 (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://video.cdmx.gob.mx/redes/stream.m3u8",
    "description": "Canal de la categoría Culture;Entertainment: Capital 21 (1080p) [Not 24/7]. · Ref #1970"
  },
  {
    "id": "ch-464",
    "number": 464,
    "name": "Caracol HD2 (1080p)",
    "category": "Colombia",
    "url": "http://181.78.14.26:4000/play/a00d/index.m3u8",
    "description": "Canal de la categoría General: Caracol HD2 (1080p). · Ref #1983"
  },
  {
    "id": "ch-465",
    "number": 465,
    "name": "Caracol Internacional (1080p)",
    "category": "Colombia",
    "url": "http://45.5.117.57:8200/play/a0e9/index.m3u8",
    "description": "Canal de la categoría General: Caracol Internacional (1080p). · Ref #1984"
  },
  {
    "id": "ch-466",
    "number": 466,
    "name": "Caracol TV (1080p)",
    "category": "Colombia",
    "url": "http://38.211.118.56:50002/play/a0gq/index.m3u8",
    "description": "Canal de la categoría General: Caracol TV (1080p). · Ref #1985"
  },
  {
    "id": "ch-467",
    "number": 467,
    "name": "Caracola TV",
    "category": "Colombia",
    "url": "https://wifispeed.trapemn.tv:1936/comunales/caracola-tv/chunks.m3u8",
    "description": "Canal de la categoría General: Caracola TV. · Ref #1986"
  },
  {
    "id": "ch-468",
    "number": 468,
    "name": "Carousel (1080p)",
    "category": "Infantiles",
    "url": "https://stream.russian-tv.com/stream?channel=karusel",
    "description": "Canal de la categoría Kids: Carousel (1080p). · Ref #1996"
  },
  {
    "id": "ch-469",
    "number": 469,
    "name": "Carousel +4 (720p)",
    "category": "Infantiles",
    "url": "http://185.37.150.46/Karusel/index.m3u8",
    "description": "Canal de la categoría Kids: Carousel +4 (720p). · Ref #1997"
  },
  {
    "id": "ch-470",
    "number": 470,
    "name": "Carousel International (576p)",
    "category": "Infantiles",
    "url": "https://fs.uplink.kz/karusel/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Kids: Carousel International (576p). · Ref #1998"
  },
  {
    "id": "ch-471",
    "number": 471,
    "name": "Cartoon Cartoons (720p)",
    "category": "Infantiles",
    "url": "https://cartooncartoons.thatsoretro.com/hls/stream.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Cartoons (720p). · Ref #2001"
  },
  {
    "id": "ch-472",
    "number": 472,
    "name": "Cartoon Classics (Poland)",
    "category": "Infantiles",
    "url": "https://daiconnect.com/live/hls/tvup/rk-cartoonclassics/578f4b7eb725168349ec0af81b21d388/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Classics (Poland). · Ref #2002"
  },
  {
    "id": "ch-473",
    "number": 473,
    "name": "Cartoon Classics (Russia)",
    "category": "Infantiles",
    "url": "http://88.218.242.237:8001/Cartoon_Classics",
    "description": "Canal de la categoría Kids: Cartoon Classics (Russia). · Ref #2003"
  },
  {
    "id": "ch-474",
    "number": 474,
    "name": "Cartoon Network (Italy)",
    "category": "Infantiles",
    "url": "http://185.227.34.104/stream/122/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network (Italy). · Ref #2004"
  },
  {
    "id": "ch-475",
    "number": 475,
    "name": "Cartoon Network (Japan) HD",
    "category": "Infantiles",
    "url": "http://103.255.250.188:5002/cs25.m3u8?channel=zhongying&gid=cs25&token=guoziyun",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network (Japan) HD. · Ref #2005"
  },
  {
    "id": "ch-476",
    "number": 476,
    "name": "Cartoon Network (Pakistan)",
    "category": "Infantiles",
    "url": "https://vodzong.mjunoon.tv:8087/streamtest/cartoon-network-87/live/87H/chunks.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network (Pakistan). · Ref #2006"
  },
  {
    "id": "ch-477",
    "number": 477,
    "name": "Cartoon Network (Turkiye)",
    "category": "Infantiles",
    "url": "http://176.65.153.40:6002/play/a013/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network (Turkiye). · Ref #2007"
  },
  {
    "id": "ch-478",
    "number": 478,
    "name": "Cartoon Network (United Kingdom) (1080p)",
    "category": "Infantiles",
    "url": "http://85.237.89.70:9590/uk-s/Cartoon-Network/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network (United Kingdom) (1080p). · Ref #2008"
  },
  {
    "id": "ch-479",
    "number": 479,
    "name": "Cartoon Network (United States) [Not 24/7;Geo-blocked]",
    "category": "Infantiles",
    "url": "https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network (United States) [Not 24/7;Geo-blocked]. · Ref #2009"
  },
  {
    "id": "ch-480",
    "number": 480,
    "name": "Cartoon Network (United States) HD East (1080p) [Not 24/7;Geo-blocked]",
    "category": "Infantiles",
    "url": "https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_1_5128000.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network (United States) HD East (1080p) [Not 24/7;Geo-blocked]. · Ref #2010"
  },
  {
    "id": "ch-481",
    "number": 481,
    "name": "Cartoon Network Arabic",
    "category": "Infantiles",
    "url": "http://149.100.11.252:8000/play/a056/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Arabic. · Ref #2012"
  },
  {
    "id": "ch-482",
    "number": 482,
    "name": "Cartoon Network Asia HD (720p)",
    "category": "Infantiles",
    "url": "https://cdn4.skygo.mn/live/disk1/Cartoon_Network/HLSv3-FTA/Cartoon_Network.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Asia HD (720p). · Ref #2013"
  },
  {
    "id": "ch-483",
    "number": 483,
    "name": "Cartoon Network Asia Thailand",
    "category": "Infantiles",
    "url": "http://103.148.210.190:8000/play/a14r",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Asia Thailand. · Ref #2014"
  },
  {
    "id": "ch-484",
    "number": 484,
    "name": "Cartoon Network Asia Vietnam (720p)",
    "category": "Infantiles",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.16:8070",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Asia Vietnam (720p). · Ref #2015"
  },
  {
    "id": "ch-485",
    "number": 485,
    "name": "Cartoon Network CEE Bulgary",
    "category": "Infantiles",
    "url": "http://213.91.179.28:8000/play/a08g",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network CEE Bulgary. · Ref #2016"
  },
  {
    "id": "ch-486",
    "number": 486,
    "name": "Cartoon Network CEE Czech Republic",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/test_cartoon_network_tizen/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network CEE Czech Republic. · Ref #2017"
  },
  {
    "id": "ch-487",
    "number": 487,
    "name": "Cartoon Network CEE Germany",
    "category": "Infantiles",
    "url": "http://94.130.48.67:8042/stream/109/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network CEE Germany. · Ref #2018"
  },
  {
    "id": "ch-488",
    "number": 488,
    "name": "Cartoon Network CEE Poland",
    "category": "Infantiles",
    "url": "http://92.114.85.87:8007/play/a009",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network CEE Poland. · Ref #2019"
  },
  {
    "id": "ch-489",
    "number": 489,
    "name": "Cartoon Network CEE Ukraine (576p)",
    "category": "Infantiles",
    "url": "http://45.132.87.69:8080/cartoon_network/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network CEE Ukraine (576p). · Ref #2020"
  },
  {
    "id": "ch-490",
    "number": 490,
    "name": "Cartoon Network Latin America",
    "category": "Infantiles",
    "url": "https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/cartoonnetwork.stream/chunks.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Latin America. · Ref #2021"
  },
  {
    "id": "ch-491",
    "number": 491,
    "name": "Cartoon Network Latin America Brazil (720p)",
    "category": "Infantiles",
    "url": "https://streaming.sattvgo.com.br/CARTOON_HD/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Latin America Brazil (720p). · Ref #2022"
  },
  {
    "id": "ch-492",
    "number": 492,
    "name": "Cartoon Network Latin America North Atlantic (1080p)",
    "category": "Infantiles",
    "url": "http://45.173.12.70:8000/play/a0fj",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Latin America North Atlantic (1080p). · Ref #2023"
  },
  {
    "id": "ch-493",
    "number": 493,
    "name": "Cartoon Network Latin America South Atlantic (1080p)",
    "category": "Infantiles",
    "url": "http://158.172.217.18:8000/play/a03a/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Latin America South Atlantic (1080p). · Ref #2024"
  },
  {
    "id": "ch-494",
    "number": 494,
    "name": "Cartoon Network Latin America South Pacific (1080p)",
    "category": "Infantiles",
    "url": "https://cdnbarinas.tvzamora.com/cartoon_network/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Latin America South Pacific (1080p). · Ref #2025"
  },
  {
    "id": "ch-495",
    "number": 495,
    "name": "Cartoon Network MENA (720p)",
    "category": "Infantiles",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/cartoon_network/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network MENA (720p). · Ref #2026"
  },
  {
    "id": "ch-496",
    "number": 496,
    "name": "Cartoon Network Western Europe Portugal (1080p)",
    "category": "Infantiles",
    "url": "https://vavoorender-vuzs.onrender.com/manifest.m3u8?url=https://vavoo.to/vavoo-iptv/play/2672740913728a31b548ec",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Western Europe Portugal (1080p). · Ref #2027"
  },
  {
    "id": "ch-497",
    "number": 497,
    "name": "Cartoonito (Italy) HD (720p)",
    "category": "Infantiles",
    "url": "https://boing.akamaized.net/6380673432112/eu-central-1/6284318116001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0Ijoib3dwbnN1LmVncmVzcy5haGc3NmwiLCJhY2NvdW50X2lkIjoiNjI4NDMxODExNjAwMSIsImVobiI6ImJvaW5nLmFrYW1haXplZC5uZXQiLCJpc3MiOiJibGl2ZS1wbGF5YmFjay1zb3VyY2UtYXBpIiwic3ViIjoicGF0aG1hcHRva2VuIiwiYXVkIjpbIjYyODQzMTgxMTYwMDEiXSwianRpIjoiNjM4MDY3MzQzMjExMiJ9.WACYETOZxZYmZHRpxwRrATxVZQBdSoeaWdfhtLKx1kI/playlist-hls.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoonito (Italy) HD (720p). · Ref #2028"
  },
  {
    "id": "ch-498",
    "number": 498,
    "name": "Cartoonito (United Kingdom) (576p)",
    "category": "Infantiles",
    "url": "http://85.237.89.70:9590/uk-s/Cartoonito-HD/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoonito (United Kingdom) (576p). · Ref #2029"
  },
  {
    "id": "ch-499",
    "number": 499,
    "name": "Cartoonito Asia HD (720p)",
    "category": "Infantiles",
    "url": "http://cdn4.skygo.mn/live/disk1/Boomerang/HLSv3-FTA/Boomerang.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoonito Asia HD (720p). · Ref #2030"
  },
  {
    "id": "ch-500",
    "number": 500,
    "name": "Cartoonito CEE Bulgary",
    "category": "Infantiles",
    "url": "http://213.91.179.28:8000/play/a0c7",
    "description": "Canal de la categoría Kids: Cartoonito CEE Bulgary. · Ref #2031"
  },
  {
    "id": "ch-501",
    "number": 501,
    "name": "Cartoonito CEE Czechia",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/test_boomerang_tizen/playlist.m3u8",
    "description": "Canal de la categoría Kids: Cartoonito CEE Czechia. · Ref #2032"
  },
  {
    "id": "ch-502",
    "number": 502,
    "name": "Cartoonito CEE Poland (1080p)",
    "category": "Infantiles",
    "url": "http://92.114.85.87:8007/play/a008",
    "description": "Canal de la categoría Kids: Cartoonito CEE Poland (1080p). · Ref #2033"
  },
  {
    "id": "ch-503",
    "number": 503,
    "name": "Cartoonito CEE Romania (576i)",
    "category": "Infantiles",
    "url": "https://rundle.tv/proxy5.php?src=https://flash1.bogulus1.cfd/bomer/usergenrx2c86jey.m3u8",
    "description": "Canal de la categoría Kids: Cartoonito CEE Romania (576i). · Ref #2034"
  },
  {
    "id": "ch-504",
    "number": 504,
    "name": "Cartoonito Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://45.173.12.70:8000/play/a0hh",
    "description": "Canal de la categoría Animation;Kids: Cartoonito Latin America (1080p). · Ref #2035"
  },
  {
    "id": "ch-505",
    "number": 505,
    "name": "Cartoonito Latin America Brazil (720p)",
    "category": "Infantiles",
    "url": "https://streaming.sattvgo.com.br/BOOMERANG_HD/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoonito Latin America Brazil (720p). · Ref #2036"
  },
  {
    "id": "ch-506",
    "number": 506,
    "name": "Cartoonito MENA (720p)",
    "category": "Infantiles",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_boomerang_hd/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoonito MENA (720p). · Ref #2037"
  },
  {
    "id": "ch-507",
    "number": 507,
    "name": "Catamarca TV (720p)",
    "category": "Investigacion",
    "url": "https://stream.arcast.com.ar/canal7catamarca/ngrp:canal7catamarca_all/playlist.m3u8?DVR=",
    "description": "Canal de la categoría Culture;News: Catamarca TV (720p). · Ref #2042"
  },
  {
    "id": "ch-508",
    "number": 508,
    "name": "CBBC HD",
    "category": "Infantiles",
    "url": "https://cdn.stmify.com/bbc/stream/CBBC/hevc_iptv_mse_v0.mpd",
    "description": "Canal de la categoría Kids: CBBC HD. · Ref #2055"
  },
  {
    "id": "ch-509",
    "number": 509,
    "name": "CBeebies (Poland) (576p)",
    "category": "Infantiles",
    "url": "http://92.114.85.87:8017/play/a004/index.m3u8",
    "description": "Canal de la categoría Kids: CBeebies (Poland) (576p). · Ref #2073"
  },
  {
    "id": "ch-510",
    "number": 510,
    "name": "CBeebies (United Kingdom) HD",
    "category": "Infantiles",
    "url": "https://cdn.stmify.com/bbc/stream/CBEEBIES/hevc_iptv_mse_v0.mpd",
    "description": "Canal de la categoría Kids: CBeebies (United Kingdom) HD. · Ref #2075"
  },
  {
    "id": "ch-511",
    "number": 511,
    "name": "CBeebies Asia Vietnam (720p)",
    "category": "Infantiles",
    "url": "http://antm.dynu.net:14285/rtp/232.84.3.200:11122",
    "description": "Canal de la categoría Kids: CBeebies Asia Vietnam (720p). · Ref #2076"
  },
  {
    "id": "ch-512",
    "number": 512,
    "name": "CBS en espanol",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-668c5cb4f01dbe0008dd4082.m3u8",
    "description": "Canal de la categoría Entertainment: CBS en espanol. · Ref #2103"
  },
  {
    "id": "ch-513",
    "number": 513,
    "name": "CBS Sports Golazo Network (720p)",
    "category": "Deportes",
    "url": "https://dai.google.com/linear/hls/event/7f3Wv6f7QEKfQna22jHqLQ/master.m3u8",
    "description": "Canal de la categoría Sports: CBS Sports Golazo Network (720p). · Ref #2118"
  },
  {
    "id": "ch-514",
    "number": 514,
    "name": "CBS Sports HQ (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5e9f2c05172a0f0007db4786.m3u8",
    "description": "Canal de la categoría Sports: CBS Sports HQ (720p). · Ref #2119"
  },
  {
    "id": "ch-515",
    "number": 515,
    "name": "CCTV-5+ (1080p)",
    "category": "Deportes",
    "url": "https://php.jdshipin.com/TVOD/iptv.php?id=cctv5p",
    "description": "Canal de la categoría Sports: CCTV-5+ (1080p). · Ref #2136"
  },
  {
    "id": "ch-516",
    "number": 516,
    "name": "CCTV-6 HD (1080p)",
    "category": "Peliculas",
    "url": "http://69.30.245.50/live/cctv6.m3u8",
    "description": "Canal de la categoría Movies: CCTV-6 HD (1080p). · Ref #2138"
  },
  {
    "id": "ch-517",
    "number": 517,
    "name": "CCTV-7 (720p)",
    "category": "Investigacion",
    "url": "http://74.91.26.218:82/live/cctv7hd.m3u8",
    "description": "Canal de la categoría Education: CCTV-7 (720p). · Ref #2139"
  },
  {
    "id": "ch-518",
    "number": 518,
    "name": "CCTV-8 (720p)",
    "category": "Investigacion",
    "url": "http://74.91.26.218:82/live/cctv8hd.m3u8",
    "description": "Canal de la categoría Culture: CCTV-8 (720p). · Ref #2140"
  },
  {
    "id": "ch-519",
    "number": 519,
    "name": "CCTV-9 (576i)",
    "category": "Investigacion",
    "url": "https://xykt-fix.github.io/Y77.m3u8",
    "description": "Canal de la categoría Documentary: CCTV-9 (576i). · Ref #2142"
  },
  {
    "id": "ch-520",
    "number": 520,
    "name": "CCTV-10 (720p)",
    "category": "Investigacion",
    "url": "http://74.91.26.218:82/live/cctv10hd.m3u8",
    "description": "Canal de la categoría Education: CCTV-10 (720p). · Ref #2143"
  },
  {
    "id": "ch-521",
    "number": 521,
    "name": "CCTV-14 HD (1080p)",
    "category": "Infantiles",
    "url": "http://74.91.26.218:82/live/cctv14hd.m3u8",
    "description": "Canal de la categoría Kids: CCTV-14 HD (1080p). · Ref #2148"
  },
  {
    "id": "ch-522",
    "number": 522,
    "name": "CCTV-16 HD (1080p)",
    "category": "Deportes",
    "url": "http://74.91.26.218:82/live/cctv16hd.m3u8",
    "description": "Canal de la categoría Sports: CCTV-16 HD (1080p). · Ref #2150"
  },
  {
    "id": "ch-523",
    "number": 523,
    "name": "CCTV-17 HD (1080p)",
    "category": "Investigacion",
    "url": "http://74.91.26.218:82/live/cctv17hd.m3u8",
    "description": "Canal de la categoría Education;Outdoor: CCTV-17 HD (1080p). · Ref #2151"
  },
  {
    "id": "ch-524",
    "number": 524,
    "name": "CCTV-Billiards (1080p)",
    "category": "Deportes",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/ystq.m3u8?auth=testpub",
    "description": "Canal de la categoría Sports: CCTV-Billiards (1080p). · Ref #2152"
  },
  {
    "id": "ch-525",
    "number": 525,
    "name": "CCTV-Golf & Tennis (1080p)",
    "category": "Deportes",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/gefwq.m3u8?auth=testpub",
    "description": "Canal de la categoría Sports: CCTV-Golf & Tennis (1080p). · Ref #2154"
  },
  {
    "id": "ch-526",
    "number": 526,
    "name": "CCTV-Nostalgia Theater (1080p)",
    "category": "Peliculas",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/hjjc.m3u8?auth=testpub",
    "description": "Canal de la categoría Classic: CCTV-Nostalgia Theater (1080p). · Ref #2156"
  },
  {
    "id": "ch-527",
    "number": 527,
    "name": "CCTV-Storm Football (1080p)",
    "category": "Deportes",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/fyzq.m3u8?auth=testpub",
    "description": "Canal de la categoría Sports: CCTV-Storm Football (1080p). · Ref #2157"
  },
  {
    "id": "ch-528",
    "number": 528,
    "name": "CCTV-Storm Theater (1080p)",
    "category": "Peliculas",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/fyjc.m3u8?auth=testpub",
    "description": "Canal de la categoría Movies: CCTV-Storm Theater (1080p). · Ref #2159"
  },
  {
    "id": "ch-529",
    "number": 529,
    "name": "CCTV-The First Theater (1080p)",
    "category": "Peliculas",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/dyjc.m3u8?auth=testpub",
    "description": "Canal de la categoría Movies: CCTV-The First Theater (1080p). · Ref #2160"
  },
  {
    "id": "ch-530",
    "number": 530,
    "name": "CCTV-Weapon & Technology (1080p)",
    "category": "Investigacion",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/gfjs.m3u8?auth=testpub",
    "description": "Canal de la categoría Documentary: CCTV-Weapon & Technology (1080p). · Ref #2161"
  },
  {
    "id": "ch-531",
    "number": 531,
    "name": "CCTV-World Geography SD (1080p)",
    "category": "Investigacion",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/sjdl.m3u8?auth=testpub",
    "description": "Canal de la categoría Education: CCTV-World Geography SD (1080p). · Ref #2163"
  },
  {
    "id": "ch-532",
    "number": 532,
    "name": "CDN Deportes (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://hls.tvabierta.net/hls/036.m3u8",
    "description": "Canal de la categoría Sports: CDN Deportes (720p) [Not 24/7]. · Ref #2169"
  },
  {
    "id": "ch-533",
    "number": 533,
    "name": "Celestial Movies (576i)",
    "category": "Peliculas",
    "url": "http://103.58.160.157:8278/720-CELESTIALMOVIES/playlist.m3u8",
    "description": "Canal de la categoría Movies: Celestial Movies (576i). · Ref #2176"
  },
  {
    "id": "ch-534",
    "number": 534,
    "name": "Central TV (Chile) (720p)",
    "category": "LatinosVariedades",
    "url": "https://freya.mivideo.pro/centraltv/video.m3u8",
    "description": "Canal de la categoría General: Central TV (Chile) (720p). · Ref #2180"
  },
  {
    "id": "ch-535",
    "number": 535,
    "name": "CETV-1 (576p)",
    "category": "Investigacion",
    "url": "http://117.161.133.51:81/gitv_live/G_CETV-1/G_CETV-1.m3u8?p=GITV",
    "description": "Canal de la categoría Education: CETV-1 (576p). · Ref #2184"
  },
  {
    "id": "ch-536",
    "number": 536,
    "name": "CETV-2 (576p)",
    "category": "Investigacion",
    "url": "http://117.161.133.51:81/gitv_live/G_CETV-2/G_CETV-2.m3u8?p=GITV",
    "description": "Canal de la categoría Education: CETV-2 (576p). · Ref #2185"
  },
  {
    "id": "ch-537",
    "number": 537,
    "name": "CETV-3",
    "category": "Investigacion",
    "url": "http://38.75.136.137:98/gslb/dsdqpub/cetv3.m3u8?auth=testpub",
    "description": "Canal de la categoría Documentary;Education: CETV-3. · Ref #2186"
  },
  {
    "id": "ch-538",
    "number": 538,
    "name": "CGTN Documentary (1080p)",
    "category": "Investigacion",
    "url": "https://amg00405-rakutentv-cgtndocumentary-rakuten-0ql8j.amagi.tv/master.m3u8",
    "description": "Canal de la categoría Documentary: CGTN Documentary (1080p). · Ref #2193"
  },
  {
    "id": "ch-539",
    "number": 539,
    "name": "Channel One (United States)",
    "category": "Investigacion",
    "url": "https://pemirateshls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Culture;News: Channel One (United States). · Ref #2250"
  },
  {
    "id": "ch-540",
    "number": 540,
    "name": "Channel S (Bangladesh) (720p)",
    "category": "Investigacion",
    "url": "https://app.ncare.live/c3VydmVyX8RpbEU9Mi8xNy8yMDE0GIDU6RgzQ6NTAgdEoaeFzbF92YWxIZTO0U0ezN1IzMyfvcGVMZEJCTEFWeVN3PTOmdFsaWRtaW51aiPhnPTI2/channels.stream/live-orgin/channels.stream/playlist.m3u8",
    "description": "Canal de la categoría Culture: Channel S (Bangladesh) (720p). · Ref #2253"
  },
  {
    "id": "ch-541",
    "number": 541,
    "name": "Channel S (United Kingdom) (576p)",
    "category": "Investigacion",
    "url": "https://app.ncare.live/c3VydmVyX8RpbEU9Mi8xNy8yMDE0GIDU6RgzQ6NTAgdEoaeFzbF92YWxIZTO0U0ezN1IzMyfvcGVMZEJCTEFWeVN3PTOmdFsaWRtaW51aiPhnPTI/chsukoff.stream/playlist.m3u8",
    "description": "Canal de la categoría Culture: Channel S (United Kingdom) (576p). · Ref #2254"
  },
  {
    "id": "ch-542",
    "number": 542,
    "name": "Chaos City",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60afbad343e3840007164348.m3u8",
    "description": "Canal de la categoría Series: Chaos City. · Ref #2260"
  },
  {
    "id": "ch-543",
    "number": 543,
    "name": "Charana TV (360p)",
    "category": "Investigacion",
    "url": "https://edge3-moblive.yuppcdn.net/transhd2/smil:chtv05.smil/index.m3u8",
    "description": "Canal de la categoría Education;Entertainment: Charana TV (360p). · Ref #2265"
  },
  {
    "id": "ch-544",
    "number": 544,
    "name": "Charge! (1080p)",
    "category": "Peliculas",
    "url": "https://fast-channels.sinclairstoryline.com/CHARGE/index.m3u8",
    "description": "Canal de la categoría Movies: Charge! (1080p). · Ref #2270"
  },
  {
    "id": "ch-545",
    "number": 545,
    "name": "CHC Action (1080p)",
    "category": "Peliculas",
    "url": "http://39.134.19.68/dbiptv.sn.chinamobile.com/PLTV/88888888/224/3221226465/index.m3u8",
    "description": "Canal de la categoría Movies: CHC Action (1080p). · Ref #2275"
  },
  {
    "id": "ch-546",
    "number": 546,
    "name": "Cheers",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62bdb7f0db2eb30007376d4d.m3u8",
    "description": "Canal de la categoría Series: Cheers. · Ref #2280"
  },
  {
    "id": "ch-547",
    "number": 547,
    "name": "Chikitoonz (1080p)",
    "category": "Infantiles",
    "url": "http://45.70.201.81:8000/play/a00p/index.m3u8",
    "description": "Canal de la categoría Kids: Chikitoonz (1080p). · Ref #2291"
  },
  {
    "id": "ch-548",
    "number": 548,
    "name": "Chile Channel (720p)",
    "category": "LatinosVariedades",
    "url": "https://v2.tustreaming.cl/chilechannel/index.m3u8",
    "description": "Canal de la categoría Entertainment;Travel: Chile Channel (720p). · Ref #2292"
  },
  {
    "id": "ch-549",
    "number": 549,
    "name": "ChileVision (1080p)",
    "category": "LatinosVariedades",
    "url": "http://15.204.246.24:8080/CHVHD/index.m3u8",
    "description": "Canal de la categoría General: ChileVision (1080p). · Ref #2293"
  },
  {
    "id": "ch-550",
    "number": 550,
    "name": "Chiloe Red 25 (720p)",
    "category": "Investigacion",
    "url": "https://v2.tustreaming.cl/chiloered/index.m3u8",
    "description": "Canal de la categoría Culture: Chiloe Red 25 (720p). · Ref #2294"
  },
  {
    "id": "ch-551",
    "number": 551,
    "name": "China en Vivo (1080p)",
    "category": "Investigacion",
    "url": "https://fastlive.cctvplus.com/out/v1/e5288609a5e946c2882c797ef969b826/index.m3u8",
    "description": "Canal de la categoría Culture;Documentary: China en Vivo (1080p). · Ref #2296"
  },
  {
    "id": "ch-552",
    "number": 552,
    "name": "China Travel (1080p)",
    "category": "Investigacion",
    "url": "https://fastlive.cctvplus.com/out/v1/ca6f9297b7314a63959435028af287fc/index.m3u8",
    "description": "Canal de la categoría Culture;Documentary;Travel: China Travel (1080p). · Ref #2297"
  },
  {
    "id": "ch-553",
    "number": 553,
    "name": "Chine Merveille (1080p)",
    "category": "Investigacion",
    "url": "https://fastlive.cctvplus.com/out/v1/a0730029752d4af7b1e5cc03d4e9c361/index.m3u8",
    "description": "Canal de la categoría Culture;Documentary: Chine Merveille (1080p). · Ref #2299"
  },
  {
    "id": "ch-554",
    "number": 554,
    "name": "Chinola TV (480p)",
    "category": "Infantiles",
    "url": "https://tv.wracanal10.com:3300/live/chinolatvlive.m3u8",
    "description": "Canal de la categoría Kids: Chinola TV (480p). · Ref #2300"
  },
  {
    "id": "ch-555",
    "number": 555,
    "name": "Chithiram (576p)",
    "category": "Infantiles",
    "url": "https://cdn.pishow.tv/ott/live/1243/master.m3u8",
    "description": "Canal de la categoría Kids: Chithiram (576p). · Ref #2302"
  },
  {
    "id": "ch-556",
    "number": 556,
    "name": "Choppertown (720p)",
    "category": "Peliculas",
    "url": "https://linear-11.frequency.stream/dist/glewedtv/11/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Auto;Series: Choppertown (720p). · Ref #2307"
  },
  {
    "id": "ch-557",
    "number": 557,
    "name": "Christian Youth Channel CYC (1080p)",
    "category": "Infantiles",
    "url": "http://media3.smc-host.com:1935/cycnow.com/smil:cyc.smil/playlist.m3u8",
    "description": "Canal de la categoría Kids;Religious: Christian Youth Channel CYC (1080p). · Ref #2310"
  },
  {
    "id": "ch-558",
    "number": 558,
    "name": "Chuzhou Science & Education Channel (400p)",
    "category": "Investigacion",
    "url": "http://live.cztv.cc:85/live/sjpd.m3u8",
    "description": "Canal de la categoría Education;Science: Chuzhou Science & Education Channel (400p). · Ref #2316"
  },
  {
    "id": "ch-559",
    "number": 559,
    "name": "Ciftci TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://live.artidijitalmedya.com/artidijital_ciftcitv/ciftcitv/playlist.m3u8",
    "description": "Canal de la categoría Culture;Education: Ciftci TV (720p) [Not 24/7]. · Ref #2319"
  },
  {
    "id": "ch-560",
    "number": 560,
    "name": "Cin Cin",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65cb78b83a116800079e2e35.m3u8",
    "description": "Canal de la categoría Classic;Series: Cin Cin. · Ref #2320"
  },
  {
    "id": "ch-561",
    "number": 561,
    "name": "CINDIE TV (1080p)",
    "category": "Peliculas",
    "url": "https://cc-hqw8u5r1nshjc.akamaized.net/scheduler/scheduleMaster/352.m3u8",
    "description": "Canal de la categoría Movies: CINDIE TV (1080p). · Ref #2321"
  },
  {
    "id": "ch-562",
    "number": 562,
    "name": "Cine 1 (1080p)",
    "category": "Peliculas",
    "url": "https://canliyayin.cine1.com.tr/memfs/cbaef080-a742-4644-9e9e-2b9f6a5103c3.m3u8",
    "description": "Canal de la categoría General: Cine 1 (1080p). · Ref #2322"
  },
  {
    "id": "ch-563",
    "number": 563,
    "name": "Cine34 HD (1080p)",
    "category": "Peliculas",
    "url": "https://live02-seg.msf.cdn.mediaset.net/live/ch-b6/b6-clr.isml/index.m3u8",
    "description": "Canal de la categoría Movies: Cine34 HD (1080p). · Ref #2324"
  },
  {
    "id": "ch-564",
    "number": 564,
    "name": "Cine 666 by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6823648580b2665220d9e69a.m3u8",
    "description": "Canal de la categoría Movies: Cine 666 by Pluto TV. · Ref #2325"
  },
  {
    "id": "ch-565",
    "number": 565,
    "name": "Cine Action by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f8ed1ff5c39700007e2204a.m3u8",
    "description": "Canal de la categoría Movies: Cine Action by Pluto TV. · Ref #2326"
  },
  {
    "id": "ch-566",
    "number": 566,
    "name": "Cine Adrenalina",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d8d164d92e97a5e107638d2.m3u8",
    "description": "Canal de la categoría Movies: Cine Adrenalina. · Ref #2327"
  },
  {
    "id": "ch-567",
    "number": 567,
    "name": "Cine Amor",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f5136317aedfb0007016f93.m3u8",
    "description": "Canal de la categoría Movies: Cine Amor. · Ref #2328"
  },
  {
    "id": "ch-568",
    "number": 568,
    "name": "Cine aventura",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60fb2f47c133270007327375.m3u8",
    "description": "Canal de la categoría Entertainment: Cine aventura. · Ref #2329"
  },
  {
    "id": "ch-569",
    "number": 569,
    "name": "Cine by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f8ed0f17564a300082b676a.m3u8",
    "description": "Canal de la categoría Movies: Cine by Pluto TV. · Ref #2330"
  },
  {
    "id": "ch-570",
    "number": 570,
    "name": "Cine Catastrophe by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65a69ef53af63d000825e0ee.m3u8",
    "description": "Canal de la categoría Movies: Cine Catastrophe by Pluto TV. · Ref #2331"
  },
  {
    "id": "ch-571",
    "number": 571,
    "name": "Cine d'Asie by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62f3e2d000418d00070f7dbc.m3u8",
    "description": "Canal de la categoría Movies: Cine d'Asie by Pluto TV. · Ref #2332"
  },
  {
    "id": "ch-572",
    "number": 572,
    "name": "Cine en espanol",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5cf96b1c4f1ca3f0629f4bf0.m3u8",
    "description": "Canal de la categoría Entertainment: Cine en espanol. · Ref #2333"
  },
  {
    "id": "ch-573",
    "number": 573,
    "name": "Cine Familiar (1080p)",
    "category": "Peliculas",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/cinefamiliar.stream/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cine Familiar (1080p). · Ref #2334"
  },
  {
    "id": "ch-574",
    "number": 574,
    "name": "Cine Friki (1080p)",
    "category": "Peliculas",
    "url": "https://d2mr4fu91mjx9m.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rb0tx75ojbc5u/CineFriki_ES.m3u8",
    "description": "Canal de la categoría Movies: Cine Friki (1080p). · Ref #2335"
  },
  {
    "id": "ch-575",
    "number": 575,
    "name": "Cine Hispano (1080p)",
    "category": "Peliculas",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/cinehispano.stream/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cine Hispano (1080p). · Ref #2336"
  },
  {
    "id": "ch-576",
    "number": 576,
    "name": "Cine Horreur by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66e1978babec540008ce41ac.m3u8",
    "description": "Canal de la categoría Movies: Cine Horreur by Pluto TV. · Ref #2337"
  },
  {
    "id": "ch-577",
    "number": 577,
    "name": "Cine Jomjomat (1080p)",
    "category": "Peliculas",
    "url": "https://amg13779-amg13779c1-amgplt0016.playout.now3.amagi.tv/ts-eu-w1-n2/playlist/amg13779-amg13779c1-amgplt0016/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: Cine Jomjomat (1080p). · Ref #2338"
  },
  {
    "id": "ch-578",
    "number": 578,
    "name": "Cine Nanar (1080p)",
    "category": "Peliculas",
    "url": "https://zylo-cinenanar-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cine Nanar (1080p). · Ref #2339"
  },
  {
    "id": "ch-579",
    "number": 579,
    "name": "Cine Premiere",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5cf968040ab7d8f181e6a68b.m3u8",
    "description": "Canal de la categoría Movies: Cine Premiere. · Ref #2340"
  },
  {
    "id": "ch-580",
    "number": 580,
    "name": "Cine Premium (1080p)",
    "category": "Peliculas",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/cinepremium.stream/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cine Premium (1080p). · Ref #2341"
  },
  {
    "id": "ch-581",
    "number": 581,
    "name": "Cine Retro by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f8ed168f72fcd0007e56269.m3u8",
    "description": "Canal de la categoría Movies: Cine Retro by Pluto TV. · Ref #2342"
  },
  {
    "id": "ch-582",
    "number": 582,
    "name": "Cine Romance by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60812fc8539963000707d1e1.m3u8",
    "description": "Canal de la categoría Movies: Cine Romance by Pluto TV. · Ref #2343"
  },
  {
    "id": "ch-583",
    "number": 583,
    "name": "Cine Romantico (720p)",
    "category": "Peliculas",
    "url": "https://d1si3n1st4nkgb.cloudfront.net/10502/88886011/hls/master.m3u8?ads.xumo_channelId=88886011",
    "description": "Canal de la categoría Movies: Cine Romantico (720p). · Ref #2344"
  },
  {
    "id": "ch-584",
    "number": 584,
    "name": "Cine Sci-Fi by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60c34592c911890007f29a73.m3u8",
    "description": "Canal de la categoría Movies: Cine Sci-Fi by Pluto TV. · Ref #2345"
  },
  {
    "id": "ch-585",
    "number": 585,
    "name": "Cine Sony (720p)",
    "category": "Peliculas",
    "url": "http://186.148.196.82:8001/play/a0a4",
    "description": "Canal de la categoría Movies: Cine Sony (720p). · Ref #2346"
  },
  {
    "id": "ch-586",
    "number": 586,
    "name": "Cine Terror",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d8d180092e97a5e107638d3.m3u8",
    "description": "Canal de la categoría Movies: Cine Terror. · Ref #2347"
  },
  {
    "id": "ch-587",
    "number": 587,
    "name": "Cine Terror BR",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f12111c9e6c2c00078ef3bb.m3u8",
    "description": "Canal de la categoría Movies: Cine Terror BR. · Ref #2348"
  },
  {
    "id": "ch-588",
    "number": 588,
    "name": "Cine Terror LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dcddf1ed95e740009fef7ab.m3u8",
    "description": "Canal de la categoría Movies: Cine Terror LatAm. · Ref #2349"
  },
  {
    "id": "ch-589",
    "number": 589,
    "name": "Cine Thrillers by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60c3472a51a2050008dad272.m3u8",
    "description": "Canal de la categoría Movies: Cine Thrillers by Pluto TV. · Ref #2350"
  },
  {
    "id": "ch-590",
    "number": 590,
    "name": "Cine Western (France) (1080p)",
    "category": "Peliculas",
    "url": "https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cine Western (France) (1080p). · Ref #2351"
  },
  {
    "id": "ch-591",
    "number": 591,
    "name": "Cine Western (Spain) (1080p)",
    "category": "Peliculas",
    "url": "https://d2nq34q0i1r3la.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-awohw8g217ho8/CineWestern_ES.m3u8",
    "description": "Canal de la categoría Movies: Cine Western (Spain) (1080p). · Ref #2352"
  },
  {
    "id": "ch-592",
    "number": 592,
    "name": "Cine Western by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65cca3e2ec452d0008af3a65.m3u8",
    "description": "Canal de la categoría Movies: Cine Western by Pluto TV. · Ref #2353"
  },
  {
    "id": "ch-593",
    "number": 593,
    "name": "Cine+ Classic (1080p)",
    "category": "Peliculas",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fgeil.to%2Flive%2Fplay%2F1398934027",
    "description": "Canal de la categoría Movies: Cine+ Classic (1080p). · Ref #2354"
  },
  {
    "id": "ch-594",
    "number": 594,
    "name": "Cine.Ar (1080p)",
    "category": "Peliculas",
    "url": "http://200.50.155.180:8010/play/a0h12/index.m3u8",
    "description": "Canal de la categoría Movies: Cine.Ar (1080p). · Ref #2355"
  },
  {
    "id": "ch-595",
    "number": 595,
    "name": "cine.box",
    "category": "Peliculas",
    "url": "http://212.70.131.37:8000/play/a08b",
    "description": "Canal de la categoría Movies: cine.box. · Ref #2356"
  },
  {
    "id": "ch-596",
    "number": 596,
    "name": "Cinecanal (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.246.24:8080/CinecanalHD/index.m3u8",
    "description": "Canal de la categoría Movies: Cinecanal (1080p). · Ref #2357"
  },
  {
    "id": "ch-597",
    "number": 597,
    "name": "Cinecanal Pacific (1080p)",
    "category": "Peliculas",
    "url": "http://138.121.15.230:9002/CINECANAL/index.m3u8",
    "description": "Canal de la categoría Movies: Cinecanal Pacific (1080p). · Ref #2358"
  },
  {
    "id": "ch-598",
    "number": 598,
    "name": "Cinecanal South",
    "category": "Peliculas",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/17.m3u8",
    "description": "Canal de la categoría Movies: Cinecanal South. · Ref #2359"
  },
  {
    "id": "ch-599",
    "number": 599,
    "name": "CineLatino (720p)",
    "category": "Peliculas",
    "url": "http://168.196.127.137:6001/play/a08o/index.m3u8",
    "description": "Canal de la categoría Movies: CineLatino (720p). · Ref #2360"
  },
  {
    "id": "ch-600",
    "number": 600,
    "name": "Cinema 1 (540p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/cinema_1/index.m3u8",
    "description": "Canal de la categoría Movies: Cinema 1 (540p). · Ref #2361"
  },
  {
    "id": "ch-601",
    "number": 601,
    "name": "Cinema 2 (540p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/cinema_2/index.m3u8",
    "description": "Canal de la categoría Movies: Cinema 2 (540p). · Ref #2362"
  },
  {
    "id": "ch-602",
    "number": 602,
    "name": "Cinema (Mongolia) (1080p)",
    "category": "Peliculas",
    "url": "https://cdn4.skygo.mn/live/disk1/CinemaTV/DASH-FTA/CinemaTV.mpd",
    "description": "Canal de la categoría Movies: Cinema (Mongolia) (1080p). · Ref #2363"
  },
  {
    "id": "ch-603",
    "number": 603,
    "name": "Cinema (Russia) (576p)",
    "category": "Peliculas",
    "url": "http://flussonic.linkintel.ru/cinema/index.m3u8",
    "description": "Canal de la categoría Movies: Cinema (Russia) (576p). · Ref #2364"
  },
  {
    "id": "ch-604",
    "number": 604,
    "name": "CineMaraton (480p)",
    "category": "Peliculas",
    "url": "https://live.colatvromania.com/cinemaraton/manifest",
    "description": "Canal de la categoría Movies: CineMaraton (480p). · Ref #2365"
  },
  {
    "id": "ch-605",
    "number": 605,
    "name": "Cinemaraton Plus (1080i)",
    "category": "Peliculas",
    "url": "https://hls02ns.antenaplay.ro/hls/cinemaraton-plus-hd/index.m3u8",
    "description": "Canal de la categoría Movies: Cinemaraton Plus (1080i). · Ref #2366"
  },
  {
    "id": "ch-606",
    "number": 606,
    "name": "CinemaWorld Vietnam (720p)",
    "category": "Peliculas",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.44:8244",
    "description": "Canal de la categoría Movies: CinemaWorld Vietnam (720p). · Ref #2367"
  },
  {
    "id": "ch-607",
    "number": 607,
    "name": "Cinemax 2",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_cinemax2_hd_hevc/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cinemax 2. · Ref #2368"
  },
  {
    "id": "ch-608",
    "number": 608,
    "name": "Cinemax 2 Romania (576i)",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https://cronos.mangora1.cfd/xmas2/usergendxt1v8klq6rnd.m3u8",
    "description": "Canal de la categoría Movies: Cinemax 2 Romania (576i). · Ref #2369"
  },
  {
    "id": "ch-609",
    "number": 609,
    "name": "Cinemax 2 Central Europe",
    "category": "Peliculas",
    "url": "http://193.33.39.108:9009/play/a024",
    "description": "Canal de la categoría Movies: Cinemax 2 Central Europe. · Ref #2370"
  },
  {
    "id": "ch-610",
    "number": 610,
    "name": "Cinemax (Brazil) (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/CINEMAX/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cinemax (Brazil) (720p). · Ref #2371"
  },
  {
    "id": "ch-611",
    "number": 611,
    "name": "Cinemax (Czech Republic)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_cinemax_hd_hevc/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cinemax (Czech Republic). · Ref #2372"
  },
  {
    "id": "ch-612",
    "number": 612,
    "name": "Cinemax (Czech Republic) Romania (576i)",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https://cronos.mangora1.cfd/xmas1/usergendx27y41s0rnd.m3u8",
    "description": "Canal de la categoría Movies: Cinemax (Czech Republic) Romania (576i). · Ref #2373"
  },
  {
    "id": "ch-613",
    "number": 613,
    "name": "Cinemax (United States) West (720p)",
    "category": "Peliculas",
    "url": "http://23.237.104.106:8080/USA_CINEMAX_WEST/index.m3u8",
    "description": "Canal de la categoría Movies: Cinemax (United States) West (720p). · Ref #2374"
  },
  {
    "id": "ch-614",
    "number": 614,
    "name": "Cinemax Asia HD (1080p)",
    "category": "Peliculas",
    "url": "https://cri-streamer3.cdn.3bbtv.com:8443/3bb/live/107/107.mpd",
    "description": "Canal de la categoría Movies: Cinemax Asia HD (1080p). · Ref #2376"
  },
  {
    "id": "ch-615",
    "number": 615,
    "name": "Cinemax Asia Taiwan (1080p)",
    "category": "Peliculas",
    "url": "http://125.227.210.55:1001/VideoInput/play.ts",
    "description": "Canal de la categoría Movies: Cinemax Asia Taiwan (1080p). · Ref #2377"
  },
  {
    "id": "ch-616",
    "number": 616,
    "name": "Cinemax Asia Vietnam (720p)",
    "category": "Peliculas",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.20:8094",
    "description": "Canal de la categoría Movies: Cinemax Asia Vietnam (720p). · Ref #2378"
  },
  {
    "id": "ch-617",
    "number": 617,
    "name": "Cinemax Central Europe",
    "category": "Peliculas",
    "url": "http://193.33.39.108:9023/play/a01b",
    "description": "Canal de la categoría Movies: Cinemax Central Europe. · Ref #2379"
  },
  {
    "id": "ch-618",
    "number": 618,
    "name": "Cinemax Classics (1080p)",
    "category": "Peliculas",
    "url": "http://23.237.104.106:8080/USA_5STARMAX/index.m3u8",
    "description": "Canal de la categoría Movies: Cinemax Classics (1080p). · Ref #2380"
  },
  {
    "id": "ch-619",
    "number": 619,
    "name": "Cinemax Hits (1080p)",
    "category": "Peliculas",
    "url": "http://23.237.104.106:8080/USA_MOREMAX/index.m3u8",
    "description": "Canal de la categoría Movies: Cinemax Hits (1080p). · Ref #2381"
  },
  {
    "id": "ch-620",
    "number": 620,
    "name": "Cinemax Latin America (720p)",
    "category": "Peliculas",
    "url": "https://streaming.onnethn.com/CINEMAX/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cinemax Latin America (720p). · Ref #2382"
  },
  {
    "id": "ch-621",
    "number": 621,
    "name": "Cinemax Latin America HD (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/cinemax/index.m3u8",
    "description": "Canal de la categoría Movies: Cinemax Latin America HD (1080p). · Ref #2383"
  },
  {
    "id": "ch-622",
    "number": 622,
    "name": "CinePride (720p)",
    "category": "Peliculas",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=2223",
    "description": "Canal de la categoría Lifestyle: CinePride (720p). · Ref #2384"
  },
  {
    "id": "ch-623",
    "number": 623,
    "name": "Cinerama Television (720p)",
    "category": "Peliculas",
    "url": "https://live.cineramatvbo.com/hls/stream.m3u8",
    "description": "Canal de la categoría Entertainment: Cinerama Television (720p). · Ref #2385"
  },
  {
    "id": "ch-624",
    "number": 624,
    "name": "CineStar 1 Bulgaria",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a05h",
    "description": "Canal de la categoría Movies: CineStar 1 Bulgaria. · Ref #2386"
  },
  {
    "id": "ch-625",
    "number": 625,
    "name": "CineStar Action Bulgaria",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a06b",
    "description": "Canal de la categoría Movies: CineStar Action Bulgaria. · Ref #2387"
  },
  {
    "id": "ch-626",
    "number": 626,
    "name": "Cinevision Canal 19 (1080p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://5790d294af2dc.streamlock.net/tvhdlive/tvhdlive/playlist.m3u8",
    "description": "Canal de la categoría General: Cinevision Canal 19 (1080p) [Not 24/7]. · Ref #2390"
  },
  {
    "id": "ch-627",
    "number": 627,
    "name": "CineWow (576i)",
    "category": "Peliculas",
    "url": "https://hls01ns.antenaplay.ro/hls/cinewow-sd/index.m3u8",
    "description": "Canal de la categoría Movies: CineWow (576i). · Ref #2391"
  },
  {
    "id": "ch-628",
    "number": 628,
    "name": "Ciracu TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://cloud37.ecuatel.com/ciracutv/live/manifest.m3u8",
    "description": "Canal de la categoría Culture: Ciracu TV (720p) [Not 24/7]. · Ref #2394"
  },
  {
    "id": "ch-629",
    "number": 629,
    "name": "City Eden KinoAction [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/41333/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoAction [Not 24/7]. · Ref #2404"
  },
  {
    "id": "ch-630",
    "number": 630,
    "name": "City Eden KinoArt [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/38398/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoArt [Not 24/7]. · Ref #2405"
  },
  {
    "id": "ch-631",
    "number": 631,
    "name": "City Eden KinoAsia [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/34393/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoAsia [Not 24/7]. · Ref #2406"
  },
  {
    "id": "ch-632",
    "number": 632,
    "name": "City Eden KinoDetektiv [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/41327/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoDetektiv [Not 24/7]. · Ref #2407"
  },
  {
    "id": "ch-633",
    "number": 633,
    "name": "City Eden KinoDok [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/38354/index.m3u8",
    "description": "Canal de la categoría Documentary;Series: City Eden KinoDok [Not 24/7]. · Ref #2408"
  },
  {
    "id": "ch-634",
    "number": 634,
    "name": "City Eden KinoDrama [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/45269/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoDrama [Not 24/7]. · Ref #2409"
  },
  {
    "id": "ch-635",
    "number": 635,
    "name": "City Eden KinoFantastika [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/45268/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoFantastika [Not 24/7]. · Ref #2410"
  },
  {
    "id": "ch-636",
    "number": 636,
    "name": "City Eden KinoKlassika [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/34185/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoKlassika [Not 24/7]. · Ref #2411"
  },
  {
    "id": "ch-637",
    "number": 637,
    "name": "City Eden KinoKomediya [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/41331/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoKomediya [Not 24/7]. · Ref #2412"
  },
  {
    "id": "ch-638",
    "number": 638,
    "name": "City Eden KinoMistika [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/40783/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoMistika [Not 24/7]. · Ref #2413"
  },
  {
    "id": "ch-639",
    "number": 639,
    "name": "City Eden KinoSemya [Not 24/7]",
    "category": "Peliculas",
    "url": "https://v2.catcast.tv/content/38128/index.m3u8",
    "description": "Canal de la categoría Movies: City Eden KinoSemya [Not 24/7]. · Ref #2414"
  },
  {
    "id": "ch-640",
    "number": 640,
    "name": "City Eden TeleNovella [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cityeden.catcast.tv/content/46209/index.m3u8",
    "description": "Canal de la categoría Series: City Eden TeleNovella [Not 24/7]. · Ref #2419"
  },
  {
    "id": "ch-641",
    "number": 641,
    "name": "Citytv Bogota (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/CITY-TV/index.m3u8",
    "description": "Canal de la categoría General: Citytv Bogota (1080p). · Ref #2436"
  },
  {
    "id": "ch-642",
    "number": 642,
    "name": "Clan (1080p)",
    "category": "Infantiles",
    "url": "https://lge-lgla2.otteravision.com/lge/lgcla/lgcla.m3u8",
    "description": "Canal de la categoría Kids;Public: Clan (1080p). · Ref #2447"
  },
  {
    "id": "ch-643",
    "number": 643,
    "name": "Clan Internacional (1080p)",
    "category": "Infantiles",
    "url": "http://168.228.44.241:9999/play/a04j/index.m3u8",
    "description": "Canal de la categoría Kids;Public: Clan Internacional (1080p). · Ref #2448"
  },
  {
    "id": "ch-644",
    "number": 644,
    "name": "Claro Cinema (1080p)",
    "category": "Peliculas",
    "url": "http://45.171.64.30:6060/play/a039/index.m3u8",
    "description": "Canal de la categoría Movies: Claro Cinema (1080p). · Ref #2450"
  },
  {
    "id": "ch-645",
    "number": 645,
    "name": "Claro Sports (1080p)",
    "category": "Deportes",
    "url": "http://45.171.64.30:6060/play/a00w/index.m3u8",
    "description": "Canal de la categoría Sports: Claro Sports (1080p). · Ref #2452"
  },
  {
    "id": "ch-646",
    "number": 646,
    "name": "Claro Television Dominicana (360p)",
    "category": "LatinosVariedades",
    "url": "https://streamunoapp.com:3960/live/claroteledomlive.m3u8",
    "description": "Canal de la categoría General: Claro Television Dominicana (360p). · Ref #2453"
  },
  {
    "id": "ch-647",
    "number": 647,
    "name": "Classic Arts Showcase (720p)",
    "category": "Investigacion",
    "url": "https://classicarts.akamaized.net/hls/live/1024257/CAS/master.m3u8",
    "description": "Canal de la categoría Culture;Education: Classic Arts Showcase (720p). · Ref #2457"
  },
  {
    "id": "ch-648",
    "number": 648,
    "name": "Classic Cinema (240p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-classiccinema/index.m3u8",
    "description": "Canal de la categoría Movies: Classic Cinema (240p) [Not 24/7]. · Ref #2458"
  },
  {
    "id": "ch-649",
    "number": 649,
    "name": "Classic Movie Westerns",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61f33318210549000806a530.m3u8",
    "description": "Canal de la categoría Movies;Series: Classic Movie Westerns. · Ref #2459"
  },
  {
    "id": "ch-650",
    "number": 650,
    "name": "Classic Movies Channel",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-561c5b0dada51f8004c4d855.m3u8",
    "description": "Canal de la categoría Movies: Classic Movies Channel. · Ref #2460"
  },
  {
    "id": "ch-651",
    "number": 651,
    "name": "Classic TV",
    "category": "Peliculas",
    "url": "https://clshls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Classic: Classic TV. · Ref #2461"
  },
  {
    "id": "ch-652",
    "number": 652,
    "name": "Classic TV Crime Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61325c4f982acd000723287e.m3u8",
    "description": "Canal de la categoría Classic: Classic TV Crime Drama. · Ref #2463"
  },
  {
    "id": "ch-653",
    "number": 653,
    "name": "Classic TV Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f15e3cccf49290007053c67.m3u8",
    "description": "Canal de la categoría Classic: Classic TV Drama. · Ref #2464"
  },
  {
    "id": "ch-654",
    "number": 654,
    "name": "Classic TV: Families",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61325d18f5166c00081b84e0.m3u8",
    "description": "Canal de la categoría Classic: Classic TV: Families. · Ref #2465"
  },
  {
    "id": "ch-655",
    "number": 655,
    "name": "Classic TV: Families CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e91af00c43540007f2bb43.m3u8",
    "description": "Canal de la categoría Classic: Classic TV: Families CA. · Ref #2466"
  },
  {
    "id": "ch-656",
    "number": 656,
    "name": "Classique TV (360p)",
    "category": "Peliculas",
    "url": "https://stmv1.srvif.com/classique/classique/playlist.m3u8",
    "description": "Canal de la categoría Movies: Classique TV (360p). · Ref #2468"
  },
  {
    "id": "ch-657",
    "number": 657,
    "name": "Close-Up China (1080p)",
    "category": "Investigacion",
    "url": "https://fastlive.cctvplus.com/out/v1/8b4721e0e55f41c0b6dc1f62a79f4a2d/index.m3u8",
    "description": "Canal de la categoría Culture;Documentary: Close-Up China (1080p). · Ref #2470"
  },
  {
    "id": "ch-658",
    "number": 658,
    "name": "Cloudflare TV (720p)",
    "category": "Investigacion",
    "url": "https://cloudflare.tv/hls/live.m3u8",
    "description": "Canal de la categoría Education: Cloudflare TV (720p). · Ref #2471"
  },
  {
    "id": "ch-659",
    "number": 659,
    "name": "CMAC 2 (720p)",
    "category": "Investigacion",
    "url": "https://reflect-vod-cmac.cablecast.tv/live-11/live/stream-2/live.m3u8",
    "description": "Canal de la categoría Education: CMAC 2 (720p). · Ref #2479"
  },
  {
    "id": "ch-660",
    "number": 660,
    "name": "CNA Originals (1080p)",
    "category": "Investigacion",
    "url": "https://amg01082-cna-amg01082c1-rlaxx-us-11304.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Documentary: CNA Originals (1080p). · Ref #2496"
  },
  {
    "id": "ch-661",
    "number": 661,
    "name": "CNBC-e (1080p)",
    "category": "Peliculas",
    "url": "https://hnpsechtsc.turknet.ercdn.net/xpnvudnlsv/cnbc-e/cnbc-e.m3u8",
    "description": "Canal de la categoría Business;Series: CNBC-e (1080p). · Ref #2507"
  },
  {
    "id": "ch-662",
    "number": 662,
    "name": "CNC Valledupar (720p)",
    "category": "Colombia",
    "url": "https://live20.bozztv.com/akamaissh101/ssh101/cncvalledupar1/playlist.m3u8",
    "description": "Canal de la categoría General: CNC Valledupar (720p). · Ref #2514"
  },
  {
    "id": "ch-663",
    "number": 663,
    "name": "CND Film Discovery Channel (576p)",
    "category": "Peliculas",
    "url": "http://125.210.152.18:9090/live/FXZL_750.m3u8",
    "description": "Canal de la categoría Documentary: CND Film Discovery Channel (576p). · Ref #2515"
  },
  {
    "id": "ch-664",
    "number": 664,
    "name": "CND Film Middle School Channel",
    "category": "Peliculas",
    "url": "http://live2.rxip.sc96655.com/live/zxs_4000.m3u8?A=&E=&K=&P=&S=&U=",
    "description": "Canal de la categoría Movies: CND Film Middle School Channel. · Ref #2516"
  },
  {
    "id": "ch-665",
    "number": 665,
    "name": "CNN en Espanol (1080p)",
    "category": "LatinosVariedades",
    "url": "https://amg00803-cnnfast-amg00803c3-lg-es-5477.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría News: CNN en Espanol (1080p). · Ref #2525"
  },
  {
    "id": "ch-666",
    "number": 666,
    "name": "Cold Case Files (1080p)",
    "category": "Peliculas",
    "url": "https://aegis-cloudfront-1.tubi.video/1e764712-0649-4946-bd7e-f1bbba3be6fa/playlist.m3u8",
    "description": "Canal de la categoría Series: Cold Case Files (1080p). · Ref #2543"
  },
  {
    "id": "ch-667",
    "number": 667,
    "name": "Colimdo TV (1080p)",
    "category": "Deportes",
    "url": "https://edge.livestreaminggroup.info/colimdotvlive/index.m3u8",
    "description": "Canal de la categoría Sports: Colimdo TV (1080p). · Ref #2544"
  },
  {
    "id": "ch-668",
    "number": 668,
    "name": "Colombeia (576p)",
    "category": "Investigacion",
    "url": "http://200.59.191.177:8000/play/a0la/index.m3u8",
    "description": "Canal de la categoría Education: Colombeia (576p). · Ref #2546"
  },
  {
    "id": "ch-669",
    "number": 669,
    "name": "Colors Cineplex (576p)",
    "category": "Peliculas",
    "url": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/gb/YuppTV/ColorsCineplexUK.m3u8",
    "description": "Canal de la categoría Movies: Colors Cineplex (576p). · Ref #2550"
  },
  {
    "id": "ch-670",
    "number": 670,
    "name": "Combate (720p)",
    "category": "Deportes",
    "url": "http://143.14.134.107/167/index.m3u8",
    "description": "Canal de la categoría Sports: Combate (720p). · Ref #2561"
  },
  {
    "id": "ch-671",
    "number": 671,
    "name": "Comedy Central en Espanol",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-5cf96dad1652631e36d43320.m3u8",
    "description": "Canal de la categoría Comedy: Comedy Central en Espanol. · Ref #2575"
  },
  {
    "id": "ch-672",
    "number": 672,
    "name": "Comedy Central South Park",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-609ae66b359b270007869ff1.m3u8",
    "description": "Canal de la categoría Animation;Comedy: Comedy Central South Park. · Ref #2581"
  },
  {
    "id": "ch-673",
    "number": 673,
    "name": "Comedy Central South Park LatAm",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-609ae5cd48d3200007b0a98e.m3u8",
    "description": "Canal de la categoría Animation;Comedy: Comedy Central South Park LatAm. · Ref #2582"
  },
  {
    "id": "ch-674",
    "number": 674,
    "name": "Condavision (1080p)",
    "category": "Investigacion",
    "url": "https://5f71743aa95e4.streamlock.net:1936/Condavision/endirecto/playlist.m3u8",
    "description": "Canal de la categoría Culture: Condavision (1080p). · Ref #2595"
  },
  {
    "id": "ch-675",
    "number": 675,
    "name": "Cops",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6400bc50953da40008b94668.m3u8",
    "description": "Canal de la categoría Series: Cops. · Ref #2622"
  },
  {
    "id": "ch-676",
    "number": 676,
    "name": "Cosmos Tv",
    "category": "Peliculas",
    "url": "https://tv.mediacp.eu:19360/cosmos/cosmos.m3u8",
    "description": "Canal de la categoría Movies;News: Cosmos Tv. · Ref #2632"
  },
  {
    "id": "ch-677",
    "number": 677,
    "name": "Cosmos Tv SD",
    "category": "Peliculas",
    "url": "https://canaletaplus.com:3922/live/cosmoslive.m3u8",
    "description": "Canal de la categoría Movies;News: Cosmos Tv SD. · Ref #2633"
  },
  {
    "id": "ch-678",
    "number": 678,
    "name": "Cosmos TV (720p)",
    "category": "Investigacion",
    "url": "https://video.hostingcaaguazu.com:19360/cosmostv/cosmostv.m3u8",
    "description": "Canal de la categoría Science: Cosmos TV (720p). · Ref #2634"
  },
  {
    "id": "ch-679",
    "number": 679,
    "name": "Costa Rica Channel (576p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://video0.rogohosting.com:19360/8006/8006.m3u8",
    "description": "Canal de la categoría Culture;Travel: Costa Rica Channel (576p) [Not 24/7]. · Ref #2637"
  },
  {
    "id": "ch-680",
    "number": 680,
    "name": "Court TV (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01438-ewscrippscompan-courttv-tablo/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Court TV (1080p). · Ref #2643"
  },
  {
    "id": "ch-681",
    "number": 681,
    "name": "Create (1080p)",
    "category": "Investigacion",
    "url": "https://create.lls.pbs.org/index.m3u8",
    "description": "Canal de la categoría Education: Create (1080p). · Ref #2650"
  },
  {
    "id": "ch-682",
    "number": 682,
    "name": "Create WMPT (720p)",
    "category": "Investigacion",
    "url": "https://2-fss-1.streamhoster.com/pl_122/amlst:201814-2122456/playlist.m3u8",
    "description": "Canal de la categoría Education: Create WMPT (720p). · Ref #2651"
  },
  {
    "id": "ch-683",
    "number": 683,
    "name": "CreaTV Channel 28 (720p)",
    "category": "Investigacion",
    "url": "https://reflect-creatv.cablecast.tv/live-14/live/live.m3u8",
    "description": "Canal de la categoría Education: CreaTV Channel 28 (720p). · Ref #2654"
  },
  {
    "id": "ch-684",
    "number": 684,
    "name": "Cricket Gold (1080p)",
    "category": "Deportes",
    "url": "https://streams2.sofast.tv/ptnr-yupptv/title-cricketgold/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/b2048bb8-1686-4432-aa50-647245383e0c/manifest.m3u8",
    "description": "Canal de la categoría Sports: Cricket Gold (1080p). · Ref #2657"
  },
  {
    "id": "ch-685",
    "number": 685,
    "name": "Crime 360 (1080p)",
    "category": "Investigacion",
    "url": "https://f82e592c.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fQ3JpbWUzNjBfSExT/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Crime 360 (1080p). · Ref #2658"
  },
  {
    "id": "ch-686",
    "number": 686,
    "name": "Crime + Investigation (Romania)",
    "category": "Investigacion",
    "url": "https://rundle.tv/proxy5.php?src=https://onyx1.mofta001.cfd/crymeinv2/usergen9o4n2srnd.m3u8",
    "description": "Canal de la categoría Documentary: Crime + Investigation (Romania). · Ref #2659"
  },
  {
    "id": "ch-687",
    "number": 687,
    "name": "Crime + Investigation (United States) (720p)",
    "category": "Investigacion",
    "url": "http://23.237.104.106:8080/USA_CRIME_INVESTIGATION/index.m3u8",
    "description": "Canal de la categoría Entertainment: Crime + Investigation (United States) (720p). · Ref #2660"
  },
  {
    "id": "ch-688",
    "number": 688,
    "name": "Crime + Investigation CEE",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/test_cai_hevc/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: Crime + Investigation CEE. · Ref #2662"
  },
  {
    "id": "ch-689",
    "number": 689,
    "name": "Crime + Investigation Polsat (1080p)",
    "category": "Investigacion",
    "url": "http://185.227.34.179:8080/ci_polsat_hd/index.m3u8",
    "description": "Canal de la categoría Entertainment: Crime + Investigation Polsat (1080p). · Ref #2663"
  },
  {
    "id": "ch-690",
    "number": 690,
    "name": "Crime District (540p)",
    "category": "Peliculas",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/crime_district/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Series: Crime District (540p). · Ref #2665"
  },
  {
    "id": "ch-691",
    "number": 691,
    "name": "Crimen & Historia (720p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-64ddcbb14c5ed80008fad416.m3u8",
    "description": "Canal de la categoría Documentary: Crimen & Historia (720p). · Ref #2667"
  },
  {
    "id": "ch-692",
    "number": 692,
    "name": "CRTV (Chile) (720p)",
    "category": "Deportes",
    "url": "https://stmv2.voxtvhd.com.br/crtvchile/crtvchile/playlist.m3u8",
    "description": "Canal de la categoría Sports: CRTV (Chile) (720p). · Ref #2674"
  },
  {
    "id": "ch-693",
    "number": 693,
    "name": "CRTV Sports and Entertainment SD (360p)",
    "category": "Deportes",
    "url": "https://live1.acangroup.org:1929/publiclive/crtv_sport/playlist.m3u8",
    "description": "Canal de la categoría Sports: CRTV Sports and Entertainment SD (360p). · Ref #2676"
  },
  {
    "id": "ch-694",
    "number": 694,
    "name": "Crunchyroll (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65652f7fc0fc88000883537a.m3u8",
    "description": "Canal de la categoría Animation: Crunchyroll (720p). · Ref #2677"
  },
  {
    "id": "ch-695",
    "number": 695,
    "name": "CSI",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5efbd29e4aa26700076c0d06.m3u8",
    "description": "Canal de la categoría Series: CSI. · Ref #2680"
  },
  {
    "id": "ch-696",
    "number": 696,
    "name": "CSI: Crime Scene Investigation",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6304f8d5ffb61000071ab478.m3u8",
    "description": "Canal de la categoría Series: CSI: Crime Scene Investigation. · Ref #2682"
  },
  {
    "id": "ch-697",
    "number": 697,
    "name": "CSI: Miami",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62f54c11b3af68000702c304.m3u8",
    "description": "Canal de la categoría Series: CSI: Miami. · Ref #2683"
  },
  {
    "id": "ch-698",
    "number": 698,
    "name": "CSI: Miami BR",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63eb9c5351f5d000085e8d7e.m3u8",
    "description": "Canal de la categoría Series: CSI: Miami BR. · Ref #2684"
  },
  {
    "id": "ch-699",
    "number": 699,
    "name": "CSI: Miami LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63eb9255c111bc0008fe6ec4.m3u8",
    "description": "Canal de la categoría Series: CSI: Miami LatAm. · Ref #2685"
  },
  {
    "id": "ch-700",
    "number": 700,
    "name": "CSI: Miami en espanol",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-632b5950b515b000079e6b81.m3u8",
    "description": "Canal de la categoría Entertainment: CSI: Miami en espanol. · Ref #2686"
  },
  {
    "id": "ch-701",
    "number": 701,
    "name": "CSI: NY",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62f54c6439183b000769fb8f.m3u8",
    "description": "Canal de la categoría Series: CSI: NY. · Ref #2687"
  },
  {
    "id": "ch-702",
    "number": 702,
    "name": "CSI: NY en espanol",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-632b606e12a67b0007c9e371.m3u8",
    "description": "Canal de la categoría Entertainment: CSI: NY en espanol. · Ref #2688"
  },
  {
    "id": "ch-703",
    "number": 703,
    "name": "CT2",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_ct2_25p/playlist.m3u8",
    "description": "Canal de la categoría Documentary: CT2. · Ref #2691"
  },
  {
    "id": "ch-704",
    "number": 704,
    "name": "CT Decko (1080p)",
    "category": "Infantiles",
    "url": "http://88.212.15.50/live/ct_art_avc_25p/playlist.m3u8",
    "description": "Canal de la categoría Kids: CT Decko (1080p). · Ref #2693"
  },
  {
    "id": "ch-705",
    "number": 705,
    "name": "CT Sport (720p)",
    "category": "Deportes",
    "url": "http://88.212.15.50/live/test_ctsport_25p/playlist.m3u8",
    "description": "Canal de la categoría Sports: CT Sport (720p). · Ref #2694"
  },
  {
    "id": "ch-706",
    "number": 706,
    "name": "CTB Perth Movies Channel (720p)",
    "category": "Peliculas",
    "url": "https://movies.ctbperth.net.au/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: CTB Perth Movies Channel (720p). · Ref #2699"
  },
  {
    "id": "ch-707",
    "number": 707,
    "name": "CTV (Bolivia) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://15.204.246.24:8080/CTVHD/index.m3u8",
    "description": "Canal de la categoría General: CTV (Bolivia) (1080p). · Ref #2709"
  },
  {
    "id": "ch-708",
    "number": 708,
    "name": "CTV Dla Ciebie TV",
    "category": "Peliculas",
    "url": "http://90.183.52.46:4000/play/a065/index.m3u8",
    "description": "Canal de la categoría Series: CTV Dla Ciebie TV. · Ref #2713"
  },
  {
    "id": "ch-709",
    "number": 709,
    "name": "Cufo (1080p)",
    "category": "Infantiles",
    "url": "https://vavoorender-vuzs.onrender.com/manifest.m3u8?url=https://vavoo.to/vavoo-iptv/play/49274168ddaab25fc722",
    "description": "Canal de la categoría Kids: Cufo (1080p). · Ref #2718"
  },
  {
    "id": "ch-710",
    "number": 710,
    "name": "Cula4 (576p) [Not 24/7]",
    "category": "Infantiles",
    "url": "http://41.180.140.146:4200/bysid/2106",
    "description": "Canal de la categoría Kids: Cula4 (576p) [Not 24/7]. · Ref #2719"
  },
  {
    "id": "ch-711",
    "number": 711,
    "name": "Cultura 24 (720p)",
    "category": "Investigacion",
    "url": "https://www.opencaster.com/resources/hls_stream/cultura24.m3u8",
    "description": "Canal de la categoría Culture: Cultura 24 (720p). · Ref #2720"
  },
  {
    "id": "ch-712",
    "number": 712,
    "name": "Cultura Fast (720p)",
    "category": "Investigacion",
    "url": "https://fpa-gateway.tvcultura.com.br:8181/memfs/606caef0-a290-413d-9f1f-8fcdb3a73831.m3u8",
    "description": "Canal de la categoría General: Cultura Fast (720p). · Ref #2721"
  },
  {
    "id": "ch-713",
    "number": 713,
    "name": "Cultura Para (720p)",
    "category": "Investigacion",
    "url": "http://170.84.165.204/CANAL_21_HD/index.m3u8",
    "description": "Canal de la categoría General: Cultura Para (720p). · Ref #2722"
  },
  {
    "id": "ch-714",
    "number": 714,
    "name": "Cumbia Mix (720p)",
    "category": "LatinosVariedades",
    "url": "https://cloud.tvomix.com/CUMBIAMIX/index.m3u8",
    "description": "Canal de la categoría Music: Cumbia Mix (720p). · Ref #2723"
  },
  {
    "id": "ch-715",
    "number": 715,
    "name": "Curiosity Channel (720p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-6576c20fb3801200084786c9.m3u8",
    "description": "Canal de la categoría Education: Curiosity Channel (720p). · Ref #2724"
  },
  {
    "id": "ch-716",
    "number": 716,
    "name": "Curiosity NOW EN (1080p)",
    "category": "Investigacion",
    "url": "https://eafbca58.wurl.com/master/319dc4325e352117ff2ba16d22f2fb8968990c39/U2VsZWN0VFZfQ3VyaW9zaXR5Tk9XVVNfSExT/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Curiosity NOW EN (1080p). · Ref #2725"
  },
  {
    "id": "ch-717",
    "number": 717,
    "name": "Curro Jimenez",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f1acd36779de70007a680d1.m3u8",
    "description": "Canal de la categoría Series: Curro Jimenez. · Ref #2728"
  },
  {
    "id": "ch-718",
    "number": 718,
    "name": "CVC Education (480p)",
    "category": "Investigacion",
    "url": "https://dlttx48mxf9m3.cloudfront.net/vod_clients/bolton/live/ch2/video.m3u8",
    "description": "Canal de la categoría Education: CVC Education (480p). · Ref #2733"
  },
  {
    "id": "ch-719",
    "number": 719,
    "name": "Da Vinci (576p)",
    "category": "Investigacion",
    "url": "https://fs.uplink.kz/da_vinci/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Education: Da Vinci (576p). · Ref #2749"
  },
  {
    "id": "ch-720",
    "number": 720,
    "name": "Da Vinci Asia Vietnam (1080p)",
    "category": "Investigacion",
    "url": "https://vmttv.dpdns.org/tv360?id=davinci-hd",
    "description": "Canal de la categoría Education: Da Vinci Asia Vietnam (1080p). · Ref #2750"
  },
  {
    "id": "ch-721",
    "number": 721,
    "name": "Dabanga TV (1080p)",
    "category": "Investigacion",
    "url": "https://hls.dabangasudan.org/hls/stream.m3u8",
    "description": "Canal de la categoría Education;News: Dabanga TV (1080p). · Ref #2755"
  },
  {
    "id": "ch-722",
    "number": 722,
    "name": "Dallas Cowboys Cheerleaders",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64e7715c4c5ed800081230e4.m3u8",
    "description": "Canal de la categoría Series: Dallas Cowboys Cheerleaders. · Ref #2763"
  },
  {
    "id": "ch-723",
    "number": 723,
    "name": "Dallas Cowboys Cheerleaders DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64e87c6b28cec700088ceb55.m3u8",
    "description": "Canal de la categoría Series: Dallas Cowboys Cheerleaders DK. · Ref #2764"
  },
  {
    "id": "ch-724",
    "number": 724,
    "name": "Dallas Cowboys Cheerleaders NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64e77016324d190008291c13.m3u8",
    "description": "Canal de la categoría Series: Dallas Cowboys Cheerleaders NO. · Ref #2765"
  },
  {
    "id": "ch-725",
    "number": 725,
    "name": "Danger TV (1080p)",
    "category": "Investigacion",
    "url": "https://wurldangertv.global.transmit.live/hls/6862ae41cebca70ae8b8c068/v1/dangertv/vizio_us/latest/main/hls/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Danger TV (1080p). · Ref #2778"
  },
  {
    "id": "ch-726",
    "number": 726,
    "name": "Dark Matter TV (1080p)",
    "category": "Peliculas",
    "url": "https://wurltricoast.global.transmit.live/hls/67f032bce3ed1615e41629bf/playlist.m3u8",
    "description": "Canal de la categoría Series: Dark Matter TV (1080p). · Ref #2782"
  },
  {
    "id": "ch-727",
    "number": 727,
    "name": "Dateline 24/7 (1080p)",
    "category": "Investigacion",
    "url": "https://d1si3n1st4nkgb.cloudfront.net/10502/88896029/hls/master.m3u8?ads.xumo_channelId=88896029",
    "description": "Canal de la categoría Documentary: Dateline 24/7 (1080p). · Ref #2788"
  },
  {
    "id": "ch-728",
    "number": 728,
    "name": "Dating Naked UK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-692edd6bdb8695f63e14f3b9.m3u8",
    "description": "Canal de la categoría Series: Dating Naked UK. · Ref #2790"
  },
  {
    "id": "ch-729",
    "number": 729,
    "name": "Dating Naked UK DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-692edc78d52ea9e4858cf78f.m3u8",
    "description": "Canal de la categoría Series: Dating Naked UK DK. · Ref #2791"
  },
  {
    "id": "ch-730",
    "number": 730,
    "name": "Dating Naked UK NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-692edcff77f0147d69f19498.m3u8",
    "description": "Canal de la categoría Series: Dating Naked UK NO. · Ref #2792"
  },
  {
    "id": "ch-731",
    "number": 731,
    "name": "DAZN 1 Germany",
    "category": "Deportes",
    "url": "http://45.142.104.86/stream/25/index.m3u8",
    "description": "Canal de la categoría Sports: DAZN 1 Germany. · Ref #2798"
  },
  {
    "id": "ch-732",
    "number": 732,
    "name": "DAZN 1 Portugal",
    "category": "Deportes",
    "url": "http://50.7.120.34:8080/DAZN1/index.m3u8",
    "description": "Canal de la categoría Sports: DAZN 1 Portugal. · Ref #2799"
  },
  {
    "id": "ch-733",
    "number": 733,
    "name": "DAZN 2 Germany",
    "category": "Deportes",
    "url": "http://45.142.104.86/stream/15/index.m3u8",
    "description": "Canal de la categoría Sports: DAZN 2 Germany. · Ref #2800"
  },
  {
    "id": "ch-734",
    "number": 734,
    "name": "DAZN Combat (684p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-64d626ac9b414d000820e2fc.m3u8",
    "description": "Canal de la categoría Sports: DAZN Combat (684p). · Ref #2801"
  },
  {
    "id": "ch-735",
    "number": 735,
    "name": "DAZN Darts x Pluto TV",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-64b67f0424ade50008a3be17.m3u8",
    "description": "Canal de la categoría Sports: DAZN Darts x Pluto TV. · Ref #2802"
  },
  {
    "id": "ch-736",
    "number": 736,
    "name": "DAZN F1 (1080p)",
    "category": "Deportes",
    "url": "http://45.134.141.161:2200/ARG/Formula_1_HD/index.m3u8",
    "description": "Canal de la categoría Sports: DAZN F1 (1080p). · Ref #2803"
  },
  {
    "id": "ch-737",
    "number": 737,
    "name": "DAZN Heldinnen x Pluto TV",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-64afe50c5dc16600087f3227.m3u8",
    "description": "Canal de la categoría Sports: DAZN Heldinnen x Pluto TV. · Ref #2804"
  },
  {
    "id": "ch-738",
    "number": 738,
    "name": "DD Bharati (720p)",
    "category": "Investigacion",
    "url": "https://cdn.pishow.tv/ott/live/10/master.m3u8",
    "description": "Canal de la categoría Culture: DD Bharati (720p). · Ref #2815"
  },
  {
    "id": "ch-739",
    "number": 739,
    "name": "DD Kisan (1080p)",
    "category": "Investigacion",
    "url": "https://mumbai-edge.smartplaytv.in/DDKisan/index.m3u8",
    "description": "Canal de la categoría Education;Outdoor: DD Kisan (1080p). · Ref #2826"
  },
  {
    "id": "ch-740",
    "number": 740,
    "name": "DD Mizoram (576p)",
    "category": "Investigacion",
    "url": "https://fta.ektv.in/live/381/master.m3u8",
    "description": "Canal de la categoría Culture;News: DD Mizoram (576p). · Ref #2831"
  },
  {
    "id": "ch-741",
    "number": 741,
    "name": "DD Punjabi (504p)",
    "category": "Investigacion",
    "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/da821c24a59d4e57960497aeaca8fb33/index.m3u8",
    "description": "Canal de la categoría Culture: DD Punjabi (504p). · Ref #2838"
  },
  {
    "id": "ch-742",
    "number": 742,
    "name": "DD Sports (1080p)",
    "category": "Deportes",
    "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8",
    "description": "Canal de la categoría Sports: DD Sports (1080p). · Ref #2842"
  },
  {
    "id": "ch-743",
    "number": 743,
    "name": "DD Sports HD (1080p)",
    "category": "Deportes",
    "url": "https://cdn.pishow.tv/ott/live/1161/master.m3u8",
    "description": "Canal de la categoría Sports: DD Sports HD (1080p). · Ref #2843"
  },
  {
    "id": "ch-744",
    "number": 744,
    "name": "De Pelicula Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.196.147:22880/RECEPCION-DPELICULA-LATAM-FHD/video.m3u8",
    "description": "Canal de la categoría Movies: De Pelicula Latin America (1080p). · Ref #2851"
  },
  {
    "id": "ch-745",
    "number": 745,
    "name": "De Pelicula Plus (1080p)",
    "category": "Peliculas",
    "url": "http://200.115.120.1:8000/play/ca030/index.m3u8",
    "description": "Canal de la categoría Movies: De Pelicula Plus (1080p). · Ref #2852"
  },
  {
    "id": "ch-746",
    "number": 746,
    "name": "De Pelicula US (720p)",
    "category": "Peliculas",
    "url": "http://138.121.15.230:9002/DEPELICULA/index.m3u8",
    "description": "Canal de la categoría Movies: De Pelicula US (720p). · Ref #2853"
  },
  {
    "id": "ch-747",
    "number": 747,
    "name": "DeA Kids",
    "category": "Infantiles",
    "url": "http://185.227.34.104/stream/113/index.m3u8",
    "description": "Canal de la categoría Kids: DeA Kids. · Ref #2855"
  },
  {
    "id": "ch-748",
    "number": 748,
    "name": "Deadly Women (1080p)",
    "category": "Investigacion",
    "url": "https://d1mgh147xpmgs8.cloudfront.net/DeadlyWomen_GB.m3u8",
    "description": "Canal de la categoría Documentary: Deadly Women (1080p). · Ref #2856"
  },
  {
    "id": "ch-749",
    "number": 749,
    "name": "Deal or No Deal (1080p)",
    "category": "Peliculas",
    "url": "https://amg00627-banijaygroup-dealornodeal-samsungau-si7xg.amagi.tv/playlist/amg00627-banijaygroup-dealornodeal-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Series: Deal or No Deal (1080p). · Ref #2857"
  },
  {
    "id": "ch-750",
    "number": 750,
    "name": "Degrassi",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62bdaf3470f09a000714a2f6.m3u8",
    "description": "Canal de la categoría Series: Degrassi. · Ref #2864"
  },
  {
    "id": "ch-751",
    "number": 751,
    "name": "Dejate de Historias TV",
    "category": "Investigacion",
    "url": "https://limited44.todostreaming.es/live/dejatedeh-livestream.m3u8",
    "description": "Canal de la categoría Entertainment: Dejate de Historias TV. · Ref #2865"
  },
  {
    "id": "ch-752",
    "number": 752,
    "name": "DeParinti.ro (576p)",
    "category": "Infantiles",
    "url": "https://live77cdn2.antenaplay.ro/live2_fast/ch4/stream.m3u8",
    "description": "Canal de la categoría Education;Kids: DeParinti.ro (576p). · Ref #2890"
  },
  {
    "id": "ch-753",
    "number": 753,
    "name": "DeporTV (1080p)",
    "category": "Deportes",
    "url": "http://158.172.155.130:8000/play/a09y/index.m3u8",
    "description": "Canal de la categoría Sports: DeporTV (1080p). · Ref #2891"
  },
  {
    "id": "ch-754",
    "number": 754,
    "name": "DerryTV 23 (720p)",
    "category": "Investigacion",
    "url": "https://livestream.telvue.com/derrynh2/f7b44cfafd5c52223d5498196c8a2e7b.sdp/playlist.m3u8",
    "description": "Canal de la categoría Education;General: DerryTV 23 (720p). · Ref #2894"
  },
  {
    "id": "ch-755",
    "number": 755,
    "name": "Detective Conan",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-629a066860ef810008267b70.m3u8",
    "description": "Canal de la categoría Animation;Kids: Detective Conan. · Ref #2903"
  },
  {
    "id": "ch-756",
    "number": 756,
    "name": "Detective Conan France (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62f3e8ad2a8e8000077b013d.m3u8",
    "description": "Canal de la categoría Animation;Kids: Detective Conan France (720p). · Ref #2904"
  },
  {
    "id": "ch-757",
    "number": 757,
    "name": "Detetives Medicos",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-638df93ae2f2a3000737c168.m3u8",
    "description": "Canal de la categoría Documentary: Detetives Medicos. · Ref #2905"
  },
  {
    "id": "ch-758",
    "number": 758,
    "name": "Detroit Channel 22 (720p)",
    "category": "Investigacion",
    "url": "https://reflect-detroit-vod.cablecast.tv/live-3/live/stream-3/live.m3u8",
    "description": "Canal de la categoría Education: Detroit Channel 22 (720p). · Ref #2908"
  },
  {
    "id": "ch-759",
    "number": 759,
    "name": "Detvora+ (1080p)",
    "category": "Infantiles",
    "url": "https://cdn.rostelekom-tv.xyz/live/WAYU4PTJ_VVz4wAQ.m3u8",
    "description": "Canal de la categoría Animation;Family;Kids: Detvora+ (1080p). · Ref #2910"
  },
  {
    "id": "ch-760",
    "number": 760,
    "name": "Diaspora TV",
    "category": "Investigacion",
    "url": "https://s1.tvdatta.com:3978/live/diasporatvlive.m3u8",
    "description": "Canal de la categoría Culture: Diaspora TV. · Ref #2925"
  },
  {
    "id": "ch-761",
    "number": 761,
    "name": "Diema",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a045",
    "description": "Canal de la categoría Movies: Diema. · Ref #2928"
  },
  {
    "id": "ch-762",
    "number": 762,
    "name": "Diema Sport (1080p)",
    "category": "Deportes",
    "url": "https://cdn.bulgariatv.workers.dev/diemasport.m3u8",
    "description": "Canal de la categoría Sports: Diema Sport (1080p). · Ref #2930"
  },
  {
    "id": "ch-763",
    "number": 763,
    "name": "Diff'rent Strokes Arnold",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61f1d27a189ed10007b7393e.m3u8",
    "description": "Canal de la categoría Series: Diff'rent Strokes Arnold. · Ref #2934"
  },
  {
    "id": "ch-764",
    "number": 764,
    "name": "Digi Sport 1 HD (1080p)",
    "category": "Deportes",
    "url": "http://92.83.151.161:8808/play/a041/index.m3u8",
    "description": "Canal de la categoría Sports: Digi Sport 1 HD (1080p). · Ref #2938"
  },
  {
    "id": "ch-765",
    "number": 765,
    "name": "Digi Sport 2 (1080i)",
    "category": "Deportes",
    "url": "http://92.83.151.161:8808/play/a046/index.m3u8",
    "description": "Canal de la categoría Sports: Digi Sport 2 (1080i). · Ref #2939"
  },
  {
    "id": "ch-766",
    "number": 766,
    "name": "Digi Sport 3 HD (1080i)",
    "category": "Deportes",
    "url": "http://92.83.151.161:8808/play/a048/index.m3u8",
    "description": "Canal de la categoría Sports: Digi Sport 3 HD (1080i). · Ref #2940"
  },
  {
    "id": "ch-767",
    "number": 767,
    "name": "Digi Sport 4 (1080i)",
    "category": "Deportes",
    "url": "http://92.83.151.161:8808/play/a04d/index.m3u8",
    "description": "Canal de la categoría Sports: Digi Sport 4 (1080i). · Ref #2941"
  },
  {
    "id": "ch-768",
    "number": 768,
    "name": "Dikh TV",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/dikh/index.m3u8",
    "description": "Canal de la categoría Culture: Dikh TV. · Ref #2948"
  },
  {
    "id": "ch-769",
    "number": 769,
    "name": "Dios Te Ve Kids (720p)",
    "category": "Infantiles",
    "url": "https://s.emisoras.tv:8081/diostevekids/index.m3u8",
    "description": "Canal de la categoría Kids;Religious: Dios Te Ve Kids (720p). · Ref #2951"
  },
  {
    "id": "ch-770",
    "number": 770,
    "name": "Discovering China (1080p)",
    "category": "Investigacion",
    "url": "https://fastlive.cctvplus.com/out/v1/8442c3bfd4c64a3984389328f6087879/index.m3u8",
    "description": "Canal de la categoría Culture;Documentary: Discovering China (1080p). · Ref #2955"
  },
  {
    "id": "ch-771",
    "number": 771,
    "name": "Discovery Asia Taiwan (1080p)",
    "category": "Investigacion",
    "url": "http://125.227.210.55:1004/VideoInput/play.ts",
    "description": "Canal de la categoría Entertainment: Discovery Asia Taiwan (1080p). · Ref #2956"
  },
  {
    "id": "ch-772",
    "number": 772,
    "name": "Discovery Channel (Bulgaria)",
    "category": "Investigacion",
    "url": "http://213.91.179.28:8000/play/a044",
    "description": "Canal de la categoría Entertainment: Discovery Channel (Bulgaria). · Ref #2957"
  },
  {
    "id": "ch-773",
    "number": 773,
    "name": "Discovery Channel (Denmark)",
    "category": "Investigacion",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=3051100732",
    "description": "Canal de la categoría Entertainment: Discovery Channel (Denmark). · Ref #2959"
  },
  {
    "id": "ch-774",
    "number": 774,
    "name": "Discovery Channel (Hungary)",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/discovery_hungary/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel (Hungary). · Ref #2960"
  },
  {
    "id": "ch-775",
    "number": 775,
    "name": "Discovery Channel (Italy) (1080p)",
    "category": "Investigacion",
    "url": "https://streaming.aurora.enhanced.live/live/mpc/enl0eG1mLmVncmVzcy5mZDJ2eHI=/out/v1/IT_SIMULCAST/DISCOVERYCHANNEL/CMAF/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel (Italy) (1080p). · Ref #2961"
  },
  {
    "id": "ch-776",
    "number": 776,
    "name": "Discovery Channel (Italy) HD (720p)",
    "category": "Investigacion",
    "url": "http://102.129.186.182:81/discovery/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel (Italy) HD (720p). · Ref #2962"
  },
  {
    "id": "ch-777",
    "number": 777,
    "name": "Discovery Channel (Poland)",
    "category": "Investigacion",
    "url": "http://46.149.222.219:18002/discoverychannel",
    "description": "Canal de la categoría Entertainment: Discovery Channel (Poland). · Ref #2963"
  },
  {
    "id": "ch-778",
    "number": 778,
    "name": "Discovery Channel (United Kingdom) (720p)",
    "category": "Investigacion",
    "url": "http://85.237.89.70:9590/uk-s/Discovery-Channel/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel (United Kingdom) (720p). · Ref #2964"
  },
  {
    "id": "ch-779",
    "number": 779,
    "name": "Discovery Channel (United States) (1080p)",
    "category": "Investigacion",
    "url": "http://23.237.104.27:8080/USA_DISCOVERY/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel (United States) (1080p). · Ref #2965"
  },
  {
    "id": "ch-780",
    "number": 780,
    "name": "Discovery Channel Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://45.171.64.30:6060/play/a032/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel Latin America (1080p). · Ref #2966"
  },
  {
    "id": "ch-781",
    "number": 781,
    "name": "Discovery Channel Latin America Brazil (720p)",
    "category": "Investigacion",
    "url": "https://streaming.sattvgo.com.br/DISCOVERY_HD/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel Latin America Brazil (720p). · Ref #2967"
  },
  {
    "id": "ch-782",
    "number": 782,
    "name": "Discovery Channel Latin America South",
    "category": "Investigacion",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/20.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel Latin America South. · Ref #2968"
  },
  {
    "id": "ch-783",
    "number": 783,
    "name": "Discovery Channel Middle East & Africa (720p)",
    "category": "Investigacion",
    "url": "http://85.237.89.159:3342/ar-s/Discovery-HD/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel Middle East & Africa (720p). · Ref #2969"
  },
  {
    "id": "ch-784",
    "number": 784,
    "name": "Discovery Channel Southeast Asia (720p)",
    "category": "Investigacion",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.47:8262",
    "description": "Canal de la categoría Entertainment: Discovery Channel Southeast Asia (720p). · Ref #2970"
  },
  {
    "id": "ch-785",
    "number": 785,
    "name": "Discovery Home & Health Latin America (1080p)",
    "category": "Investigacion",
    "url": "https://cdnbarinas.tvzamora.com/homehealth/index.m3u8",
    "description": "Canal de la categoría Lifestyle: Discovery Home & Health Latin America (1080p). · Ref #2971"
  },
  {
    "id": "ch-786",
    "number": 786,
    "name": "Discovery Home & Health Latin America South",
    "category": "Investigacion",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/39.m3u8",
    "description": "Canal de la categoría Lifestyle: Discovery Home & Health Latin America South. · Ref #2972"
  },
  {
    "id": "ch-787",
    "number": 787,
    "name": "Discovery Kids Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://181.224.200.5:2277/play/a00o/index.m3u8",
    "description": "Canal de la categoría Kids: Discovery Kids Latin America (1080p). · Ref #2973"
  },
  {
    "id": "ch-788",
    "number": 788,
    "name": "Discovery Kids Latin America Brazil (720p)",
    "category": "Infantiles",
    "url": "https://streaming.sattvgo.com.br/DISCOVERY_KIDS_HD/playlist.m3u8",
    "description": "Canal de la categoría Kids: Discovery Kids Latin America Brazil (720p). · Ref #2974"
  },
  {
    "id": "ch-789",
    "number": 789,
    "name": "Discovery Kids Latin America Chile (1080p)",
    "category": "Infantiles",
    "url": "http://38.224.231.176:8000/play/a01j/index.m3u8",
    "description": "Canal de la categoría Kids: Discovery Kids Latin America Chile (1080p). · Ref #2975"
  },
  {
    "id": "ch-790",
    "number": 790,
    "name": "Discovery Kids Latin America Colombia (1080p)",
    "category": "Colombia",
    "url": "http://38.134.250.110:8000/play/a003/index.m3u8",
    "description": "Canal de la categoría Kids: Discovery Kids Latin America Colombia (1080p). · Ref #2976"
  },
  {
    "id": "ch-791",
    "number": 791,
    "name": "Discovery Science Latin America (1080p)",
    "category": "Investigacion",
    "url": "https://cdnbarinas.tvzamora.com/dscience/index.m3u8",
    "description": "Canal de la categoría Science: Discovery Science Latin America (1080p). · Ref #2977"
  },
  {
    "id": "ch-792",
    "number": 792,
    "name": "Discovery Science Latin America Brazil (720p)",
    "category": "Investigacion",
    "url": "https://streaming.sattvgo.com.br/DISCOVERY_SCIENCE_HD/playlist.m3u8",
    "description": "Canal de la categoría Science: Discovery Science Latin America Brazil (720p). · Ref #2978"
  },
  {
    "id": "ch-793",
    "number": 793,
    "name": "Discovery Turbo (Italy) (1080p)",
    "category": "Investigacion",
    "url": "https://streaming.aurora.enhanced.live/live/mpc/enl0eG1mLmVncmVzcy5mZDJ2eHI=/out/v1/IT_SIMULCAST/TURBO/CMAF/index.m3u8",
    "description": "Canal de la categoría Auto: Discovery Turbo (Italy) (1080p). · Ref #2981"
  },
  {
    "id": "ch-794",
    "number": 794,
    "name": "Discovery Turbo (United States) (720p)",
    "category": "Investigacion",
    "url": "http://41.205.93.154/ESPNNEWS/index.m3u8",
    "description": "Canal de la categoría Auto: Discovery Turbo (United States) (720p). · Ref #2982"
  },
  {
    "id": "ch-795",
    "number": 795,
    "name": "Discovery Turbo Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://38.134.250.110:8000/play/a01y/index.m3u8",
    "description": "Canal de la categoría Auto: Discovery Turbo Latin America (1080p). · Ref #2983"
  },
  {
    "id": "ch-796",
    "number": 796,
    "name": "Discovery Turbo Latin America Brazil (720p)",
    "category": "Investigacion",
    "url": "https://streaming.sattvgo.com.br/DISCOVERY_TURBO_HD/playlist.m3u8",
    "description": "Canal de la categoría Auto: Discovery Turbo Latin America Brazil (720p). · Ref #2984"
  },
  {
    "id": "ch-797",
    "number": 797,
    "name": "Discovery World (1080p)",
    "category": "Investigacion",
    "url": "http://168.196.127.137:6001/play/a097/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery World (1080p). · Ref #2985"
  },
  {
    "id": "ch-798",
    "number": 798,
    "name": "Discovery World Brazil (720p)",
    "category": "Investigacion",
    "url": "https://streaming.sattvgo.com.br/DISCOVERY_WORLD_HD/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery World Brazil (720p). · Ref #2986"
  },
  {
    "id": "ch-799",
    "number": 799,
    "name": "Disney Channel (Belgium)",
    "category": "Infantiles",
    "url": "http://93.92.17.139:9981/stream/channelid/2102298310?profile=pass",
    "description": "Canal de la categoría Kids: Disney Channel (Belgium). · Ref #2989"
  },
  {
    "id": "ch-800",
    "number": 800,
    "name": "Disney Channel (Bulgaria) (576i)",
    "category": "Infantiles",
    "url": "http://87.120.179.187:8000/play/a010",
    "description": "Canal de la categoría Kids: Disney Channel (Bulgaria) (576i). · Ref #2990"
  },
  {
    "id": "ch-801",
    "number": 801,
    "name": "Disney Channel (Czech Republic)",
    "category": "Infantiles",
    "url": "http://88.212.15.50/live/test_disney/playlist.m3u8",
    "description": "Canal de la categoría Kids: Disney Channel (Czech Republic). · Ref #2991"
  },
  {
    "id": "ch-802",
    "number": 802,
    "name": "Disney Channel (France)",
    "category": "Infantiles",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fvavoo.to%2Fvavoo-iptv%2Fplay%2F11741266772bc970bcdea5",
    "description": "Canal de la categoría Kids: Disney Channel (France). · Ref #2992"
  },
  {
    "id": "ch-803",
    "number": 803,
    "name": "Disney Channel (Hungary)",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/disney_channel_hun/index.m3u8",
    "description": "Canal de la categoría Kids: Disney Channel (Hungary). · Ref #2993"
  },
  {
    "id": "ch-804",
    "number": 804,
    "name": "Disney Channel (Japan)",
    "category": "Infantiles",
    "url": "http://103.255.250.188:5002/bs24.m3u8?channel=zhongying&gid=bs24&token=guoziyun",
    "description": "Canal de la categoría Kids: Disney Channel (Japan). · Ref #2994"
  },
  {
    "id": "ch-805",
    "number": 805,
    "name": "Disney Channel (Poland) HD (1080p)",
    "category": "Infantiles",
    "url": "http://185.227.34.179:8080/disney-channel-hd/index.m3u8",
    "description": "Canal de la categoría Kids: Disney Channel (Poland) HD (1080p). · Ref #2995"
  },
  {
    "id": "ch-806",
    "number": 806,
    "name": "Disney Channel (Portugal) (1080p)",
    "category": "Infantiles",
    "url": "http://151.80.18.177:86/Disney_Channel_HD/index.m3u8",
    "description": "Canal de la categoría Kids: Disney Channel (Portugal) (1080p). · Ref #2996"
  },
  {
    "id": "ch-807",
    "number": 807,
    "name": "Disney Channel (Romania) (576i)",
    "category": "Infantiles",
    "url": "https://rundle.tv/proxy5.php?src=https://galandriel1.thobias001.cfd/dysnee/usergendx0k2rnd.m3u8",
    "description": "Canal de la categoría Kids: Disney Channel (Romania) (576i). · Ref #2997"
  },
  {
    "id": "ch-808",
    "number": 808,
    "name": "Disney Channel EMEA (576p)",
    "category": "Infantiles",
    "url": "http://5.57.74.130/Disney/index.m3u8",
    "description": "Canal de la categoría Kids: Disney Channel EMEA (576p). · Ref #2998"
  },
  {
    "id": "ch-809",
    "number": 809,
    "name": "Disney Channel Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://15.204.246.24:8080/DisneyHD/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Channel Latin America (1080p). · Ref #2999"
  },
  {
    "id": "ch-810",
    "number": 810,
    "name": "Disney Channel Latin America Center (1080p)",
    "category": "Infantiles",
    "url": "http://181.78.8.199:8000/play/a0dn/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Channel Latin America Center (1080p). · Ref #3000"
  },
  {
    "id": "ch-811",
    "number": 811,
    "name": "Disney Channel Latin America Mexico (720p)",
    "category": "Infantiles",
    "url": "http://45.166.93.156:9999/play/a0f3/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Channel Latin America Mexico (720p). · Ref #3001"
  },
  {
    "id": "ch-812",
    "number": 812,
    "name": "Disney Channel Latin America North (576p)",
    "category": "Infantiles",
    "url": "http://138.121.15.230:9002/DISNEY-CHANNEL/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Channel Latin America North (576p). · Ref #3002"
  },
  {
    "id": "ch-813",
    "number": 813,
    "name": "Disney Channel Latin America Panregional HD (1080p)",
    "category": "Infantiles",
    "url": "http://45.134.141.161:2200/ARG/Disney_Channel/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Channel Latin America Panregional HD (1080p). · Ref #3003"
  },
  {
    "id": "ch-814",
    "number": 814,
    "name": "Disney Channel Latin America South",
    "category": "Infantiles",
    "url": "https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/disney-channel-key/chunks.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Channel Latin America South. · Ref #3004"
  },
  {
    "id": "ch-815",
    "number": 815,
    "name": "Disney Jr. (France) (1080p)",
    "category": "Infantiles",
    "url": "http://151.80.18.177:86/Disney_Junior_HD/index.m3u8",
    "description": "Canal de la categoría Kids: Disney Jr. (France) (1080p). · Ref #3005"
  },
  {
    "id": "ch-816",
    "number": 816,
    "name": "Disney Jr. Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://190.14.10.19:16000/play/a02d/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Jr. Latin America (1080p). · Ref #3007"
  },
  {
    "id": "ch-817",
    "number": 817,
    "name": "Disney Jr. Latin America North HD (1080p)",
    "category": "Infantiles",
    "url": "http://181.78.14.26:4000/play/a073/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Jr. Latin America North HD (1080p). · Ref #3008"
  },
  {
    "id": "ch-818",
    "number": 818,
    "name": "Disney Jr. Latin America South (1080p)",
    "category": "Infantiles",
    "url": "http://45.185.163.75:8000/play/a016/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Jr. Latin America South (1080p). · Ref #3009"
  },
  {
    "id": "ch-819",
    "number": 819,
    "name": "Disney Jr. Latin America South HD (1080p)",
    "category": "Infantiles",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/disney_jr.stream/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Jr. Latin America South HD (1080p). · Ref #3010"
  },
  {
    "id": "ch-820",
    "number": 820,
    "name": "Disney Junior (Czech Republic)",
    "category": "Infantiles",
    "url": "http://88.212.15.50/live/test_disney_junior/playlist.m3u8",
    "description": "Canal de la categoría Kids: Disney Junior (Czech Republic). · Ref #3011"
  },
  {
    "id": "ch-821",
    "number": 821,
    "name": "Disney Junior (Poland) (576p)",
    "category": "Infantiles",
    "url": "http://111.88.7.92:8000/play/a00o/index.m3u8",
    "description": "Canal de la categoría Kids: Disney Junior (Poland) (576p). · Ref #3012"
  },
  {
    "id": "ch-822",
    "number": 822,
    "name": "Disney Junior (Romania) (576i)",
    "category": "Infantiles",
    "url": "https://rundle.tv/proxy5.php?src=https://atlantida1.aquax001.shop/disjr/usergendxvoq4rnd.m3u8",
    "description": "Canal de la categoría Kids: Disney Junior (Romania) (576i). · Ref #3013"
  },
  {
    "id": "ch-823",
    "number": 823,
    "name": "Disney Junior (United States) (480p)",
    "category": "Infantiles",
    "url": "http://tvsen5.aynascope.net/disney/index.m3u8",
    "description": "Canal de la categoría Kids: Disney Junior (United States) (480p). · Ref #3014"
  },
  {
    "id": "ch-824",
    "number": 824,
    "name": "Disney TV (576p)",
    "category": "Infantiles",
    "url": "https://wer.hopslan.com/disneyX/index.m3u8",
    "description": "Canal de la categoría Kids: Disney TV (576p). · Ref #3015"
  },
  {
    "id": "ch-825",
    "number": 825,
    "name": "Disney XD (Poland) (576p)",
    "category": "Infantiles",
    "url": "http://185.227.34.179:8080/disney-xd/index.m3u8",
    "description": "Canal de la categoría Kids: Disney XD (Poland) (576p). · Ref #3016"
  },
  {
    "id": "ch-826",
    "number": 826,
    "name": "Disney XD (United States) (720p)",
    "category": "Infantiles",
    "url": "https://chunk.tvnow247.today/api/proxy/playlist?token=eyJjaGFubmVsSWQiOiIzMTQiLCJjaGFpbiI6ImNhc3QiLCJlZ3Jlc3NJZCI6ImIybWlycm9yIiwidHMiOjE3OTY5MjgzNDQ3OTB9",
    "description": "Canal de la categoría Kids: Disney XD (United States) (720p). · Ref #3017"
  },
  {
    "id": "ch-827",
    "number": 827,
    "name": "DKN (1080p)",
    "category": "Investigacion",
    "url": "https://video.oct.dc.gov/out/u/DKN.m3u8",
    "description": "Canal de la categoría Education: DKN (1080p). · Ref #3030"
  },
  {
    "id": "ch-828",
    "number": 828,
    "name": "DLTV 1 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv01.m3u8",
    "description": "Canal de la categoría Education: DLTV 1 (1080p). · Ref #3032"
  },
  {
    "id": "ch-829",
    "number": 829,
    "name": "DLTV 2 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv02.m3u8",
    "description": "Canal de la categoría Education: DLTV 2 (1080p). · Ref #3033"
  },
  {
    "id": "ch-830",
    "number": 830,
    "name": "DLTV 3 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv03.m3u8",
    "description": "Canal de la categoría Education: DLTV 3 (1080p). · Ref #3034"
  },
  {
    "id": "ch-831",
    "number": 831,
    "name": "DLTV 4 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv04.m3u8",
    "description": "Canal de la categoría Education: DLTV 4 (1080p). · Ref #3035"
  },
  {
    "id": "ch-832",
    "number": 832,
    "name": "DLTV 5 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv05.m3u8",
    "description": "Canal de la categoría Education: DLTV 5 (1080p). · Ref #3036"
  },
  {
    "id": "ch-833",
    "number": 833,
    "name": "DLTV 6 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv06.m3u8",
    "description": "Canal de la categoría Education: DLTV 6 (1080p). · Ref #3037"
  },
  {
    "id": "ch-834",
    "number": 834,
    "name": "DLTV 7 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv07.m3u8",
    "description": "Canal de la categoría Education: DLTV 7 (1080p). · Ref #3038"
  },
  {
    "id": "ch-835",
    "number": 835,
    "name": "DLTV 8 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv08.m3u8",
    "description": "Canal de la categoría Education: DLTV 8 (1080p). · Ref #3039"
  },
  {
    "id": "ch-836",
    "number": 836,
    "name": "DLTV 9 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv09.m3u8",
    "description": "Canal de la categoría Education: DLTV 9 (1080p). · Ref #3040"
  },
  {
    "id": "ch-837",
    "number": 837,
    "name": "DLTV 10 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv10.m3u8",
    "description": "Canal de la categoría Education: DLTV 10 (1080p). · Ref #3041"
  },
  {
    "id": "ch-838",
    "number": 838,
    "name": "DLTV 11 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv11.m3u8",
    "description": "Canal de la categoría Education: DLTV 11 (1080p). · Ref #3042"
  },
  {
    "id": "ch-839",
    "number": 839,
    "name": "DLTV 12 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv12.m3u8",
    "description": "Canal de la categoría Education: DLTV 12 (1080p). · Ref #3043"
  },
  {
    "id": "ch-840",
    "number": 840,
    "name": "DLTV 13 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv13.m3u8",
    "description": "Canal de la categoría Education: DLTV 13 (1080p). · Ref #3044"
  },
  {
    "id": "ch-841",
    "number": 841,
    "name": "DLTV 14 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv14.m3u8",
    "description": "Canal de la categoría Education: DLTV 14 (1080p). · Ref #3045"
  },
  {
    "id": "ch-842",
    "number": 842,
    "name": "DLTV 15 (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-live.dltv.ac.th/dltv15.m3u8",
    "description": "Canal de la categoría Education: DLTV 15 (1080p). · Ref #3046"
  },
  {
    "id": "ch-843",
    "number": 843,
    "name": "DMC Drama (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/eg/dmc/dmc_drama/index.m3u8",
    "description": "Canal de la categoría Series: DMC Drama (720p). · Ref #3056"
  },
  {
    "id": "ch-844",
    "number": 844,
    "name": "Doc Martin",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e922f6675f71000736db3b.m3u8",
    "description": "Canal de la categoría Series: Doc Martin. · Ref #3063"
  },
  {
    "id": "ch-845",
    "number": 845,
    "name": "Doctor (1080p)",
    "category": "Investigacion",
    "url": "http://31.148.48.15/Doktor/index.m3u8",
    "description": "Canal de la categoría Education;Lifestyle: Doctor (1080p). · Ref #3065"
  },
  {
    "id": "ch-846",
    "number": 846,
    "name": "Doctor Who Classic (1080p)",
    "category": "Peliculas",
    "url": "https://bbc-classicdrwho-1-us.roku.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Doctor Who Classic (1080p). · Ref #3066"
  },
  {
    "id": "ch-847",
    "number": 847,
    "name": "DocuBay TV (1080p)",
    "category": "Investigacion",
    "url": "https://cc-mgr91yrk4pehy.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-mgr91yrk4pehy/playlist.m3u8",
    "description": "Canal de la categoría Documentary: DocuBay TV (1080p). · Ref #3067"
  },
  {
    "id": "ch-848",
    "number": 848,
    "name": "DocuBox",
    "category": "Investigacion",
    "url": "https://dash3.antik.sk/live/test_docubox_medium_atk/playlist.m3u8",
    "description": "Canal de la categoría Documentary: DocuBox. · Ref #3068"
  },
  {
    "id": "ch-849",
    "number": 849,
    "name": "DocuBox Polska",
    "category": "Investigacion",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fvavoo.to%2Fvavoo-iptv%2Fplay%2F28937292062f43eb29b758",
    "description": "Canal de la categoría Documentary: DocuBox Polska. · Ref #3069"
  },
  {
    "id": "ch-850",
    "number": 850,
    "name": "DocuBox Russia",
    "category": "Investigacion",
    "url": "http://dtv.vol.net.ua/DOCUBOX-HD/index.m3u8",
    "description": "Canal de la categoría Documentary: DocuBox Russia. · Ref #3070"
  },
  {
    "id": "ch-851",
    "number": 851,
    "name": "Documentary+ (1080p)",
    "category": "Investigacion",
    "url": "https://ef79b15c8c7c46c7a9de9d33001dbd07.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-859-DOCUMENTARYPLUS-DOCUMENTARYPLUS/mt/documentaryplus/859/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Documentary+ (1080p). · Ref #3072"
  },
  {
    "id": "ch-852",
    "number": 852,
    "name": "Docurama (1080p)",
    "category": "Investigacion",
    "url": "https://docurama-plex-ingest.cinedigm.com/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Docurama (1080p). · Ref #3073"
  },
  {
    "id": "ch-853",
    "number": 853,
    "name": "Dog the Bounty Hunter (1080p)",
    "category": "Peliculas",
    "url": "https://aegis-cloudfront-1.tubi.video/ff0ad399-75ed-42ba-8c60-75bb6cb8c929/playlist.m3u8",
    "description": "Canal de la categoría Series: Dog the Bounty Hunter (1080p). · Ref #3075"
  },
  {
    "id": "ch-854",
    "number": 854,
    "name": "Dog the Bounty Hunter UK (1080p)",
    "category": "Peliculas",
    "url": "https://amg00276-amg00276c11-rakuten-uk-3446.playouts.now.amagi.tv/playlist/amg00276-aetelevisionnetworksfast-dogthebountyhunterall-rakutenuk/playlist.m3u8",
    "description": "Canal de la categoría Series: Dog the Bounty Hunter UK (1080p). · Ref #3076"
  },
  {
    "id": "ch-855",
    "number": 855,
    "name": "Dokusat (1080p)",
    "category": "Investigacion",
    "url": "https://muc3.iptv-playoutcenter.de/dokusat/dokusat1/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Dokusat (1080p). · Ref #3078"
  },
  {
    "id": "ch-856",
    "number": 856,
    "name": "Dom kino (576p)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_dom_kino/playlist.m3u8",
    "description": "Canal de la categoría Movies: Dom kino (576p). · Ref #3079"
  },
  {
    "id": "ch-857",
    "number": 857,
    "name": "Dom kino International (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/dom_kino/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Dom kino International (576p). · Ref #3080"
  },
  {
    "id": "ch-858",
    "number": 858,
    "name": "Dom kino Premium (1080p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Dom_Kino_Premium_HD/index.m3u8",
    "description": "Canal de la categoría Movies: Dom kino Premium (1080p). · Ref #3081"
  },
  {
    "id": "ch-859",
    "number": 859,
    "name": "Dom kino Premium HD (1080p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/dom_kino_premium/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Dom kino Premium HD (1080p). · Ref #3082"
  },
  {
    "id": "ch-860",
    "number": 860,
    "name": "Don't Tell The Bride (1080p)",
    "category": "Peliculas",
    "url": "https://amg00426-lds-amg00426c15-samsung-au-3684.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Don't Tell The Bride (1080p). · Ref #3087"
  },
  {
    "id": "ch-861",
    "number": 861,
    "name": "Donbass Online (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "http://176.110.1.30:1935/live/donbasonline/playlist.m3u8",
    "description": "Canal de la categoría News: Donbass Online (1080p) [Not 24/7]. · Ref #3088"
  },
  {
    "id": "ch-862",
    "number": 862,
    "name": "Dong Nai TV 2 (1080p)",
    "category": "Deportes",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=255",
    "description": "Canal de la categoría Entertainment;Sports: Dong Nai TV 2 (1080p). · Ref #3090"
  },
  {
    "id": "ch-863",
    "number": 863,
    "name": "Donna TV (480p)",
    "category": "Peliculas",
    "url": "https://streaming.softwarecreation.it/DonnaTv/DonnaTv/playlist.m3u8",
    "description": "Canal de la categoría Series: Donna TV (480p). · Ref #3094"
  },
  {
    "id": "ch-864",
    "number": 864,
    "name": "Dora TV",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62e951258a26d40007b3034c.m3u8",
    "description": "Canal de la categoría Kids: Dora TV. · Ref #3096"
  },
  {
    "id": "ch-865",
    "number": 865,
    "name": "Dorama (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/dorama/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Dorama (576p). · Ref #3097"
  },
  {
    "id": "ch-866",
    "number": 866,
    "name": "Dossiers FBI",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5f8edad922b10b000753bc37.m3u8",
    "description": "Canal de la categoría Documentary: Dossiers FBI. · Ref #3098"
  },
  {
    "id": "ch-867",
    "number": 867,
    "name": "Doyel TV (1080p)",
    "category": "Investigacion",
    "url": "https://3d46w.doyeltv.com/memfs/aa3aa6f7-ec12-41a2-8183-a891e157bbf8.m3u8",
    "description": "Canal de la categoría Culture: Doyel TV (1080p). · Ref #3104"
  },
  {
    "id": "ch-868",
    "number": 868,
    "name": "DR Ramasjang",
    "category": "Infantiles",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=1249122834",
    "description": "Canal de la categoría Kids: DR Ramasjang. · Ref #3109"
  },
  {
    "id": "ch-869",
    "number": 869,
    "name": "DraftKings Network (1080p)",
    "category": "Deportes",
    "url": "https://na.linear.zype.com/e0bd0e23-a958-4e43-8164-4f2fef8876a8/fd3614bd-90bf-4530-a277-65ae3a1720c8-zype/live.m3u8",
    "description": "Canal de la categoría Sports: DraftKings Network (1080p). · Ref #3111"
  },
  {
    "id": "ch-870",
    "number": 870,
    "name": "Drake & Josh",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65a67c494a10d800085cab06.m3u8",
    "description": "Canal de la categoría Kids: Drake & Josh. · Ref #3113"
  },
  {
    "id": "ch-871",
    "number": 871,
    "name": "Drama Channel (1080p)",
    "category": "Peliculas",
    "url": "https://lb1-live-mv.v2h-cdn.com/hls/fdee/mvmalldd/mvmalldd.m3u8",
    "description": "Canal de la categoría Series: Drama Channel (1080p). · Ref #3114"
  },
  {
    "id": "ch-872",
    "number": 872,
    "name": "Dream Channel (1080p)",
    "category": "Investigacion",
    "url": "https://webtv.dreamtv.cm/memfs/e4f1dd84-8a47-4164-add4-d024efd9a1fa.m3u8",
    "description": "Canal de la categoría Culture: Dream Channel (1080p). · Ref #3115"
  },
  {
    "id": "ch-873",
    "number": 873,
    "name": "DreamWorks Channel Asia (1080p)",
    "category": "Infantiles",
    "url": "https://cdn12.178.indevs.in/163189/dreamworks",
    "description": "Canal de la categoría Animation: DreamWorks Channel Asia (1080p). · Ref #3119"
  },
  {
    "id": "ch-874",
    "number": 874,
    "name": "DreamWorks Channel Latin America (1080p)",
    "category": "Infantiles",
    "url": "https://barinaslive1.boldmss.com/DREAMWORKS/DREAMWORKS.isml/index.m3u8",
    "description": "Canal de la categoría Animation: DreamWorks Channel Latin America (1080p). · Ref #3120"
  },
  {
    "id": "ch-875",
    "number": 875,
    "name": "DreamWorks Channel Latin America Brazil (720p)",
    "category": "Infantiles",
    "url": "https://cdn-6.nxplay.com.br/DREAMWORKS/index.m3u8",
    "description": "Canal de la categoría Animation: DreamWorks Channel Latin America Brazil (720p). · Ref #3121"
  },
  {
    "id": "ch-876",
    "number": 876,
    "name": "Dreiko TV (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://cloudvideo.servers10.com:8081/8020/index.m3u8",
    "description": "Canal de la categoría Animation: Dreiko TV (720p) [Not 24/7]. · Ref #3122"
  },
  {
    "id": "ch-877",
    "number": 877,
    "name": "DSports 2",
    "category": "Deportes",
    "url": "http://45.134.141.161:2200/ARG/DTV_SP2/tracks-v1a1/mono.m3u8",
    "description": "Canal de la categoría Sports: DSports 2. · Ref #3131"
  },
  {
    "id": "ch-878",
    "number": 878,
    "name": "DSports (1080p)",
    "category": "Deportes",
    "url": "http://38.187.7.252:8000/play/a03d/index.m3u8",
    "description": "Canal de la categoría Sports: DSports (1080p). · Ref #3132"
  },
  {
    "id": "ch-879",
    "number": 879,
    "name": "DSports Uruguay Premium (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2o3/index.m3u8",
    "description": "Canal de la categoría Sports: DSports Uruguay Premium (1080p). · Ref #3133"
  },
  {
    "id": "ch-880",
    "number": 880,
    "name": "DT Play (720p)",
    "category": "Deportes",
    "url": "https://stmv1.deportetotal.com.bo/demo/demo/playlist.m3u8",
    "description": "Canal de la categoría Sports: DT Play (720p). · Ref #3136"
  },
  {
    "id": "ch-881",
    "number": 881,
    "name": "DTV (Peru) (720p)",
    "category": "LatinosVariedades",
    "url": "https://live-evg7.tv360.bitel.com.pe/bitel/sabormixtvSRT/playlist.m3u8",
    "description": "Canal de la categoría General: DTV (Peru) (720p). · Ref #3138"
  },
  {
    "id": "ch-882",
    "number": 882,
    "name": "Duck Dynasty (1080p)",
    "category": "Peliculas",
    "url": "https://amg00276-amg00276c2-samsung-gb-3485.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Duck Dynasty (1080p). · Ref #3145"
  },
  {
    "id": "ch-883",
    "number": 883,
    "name": "ducktv (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/stvp-ESBC4700001GR",
    "description": "Canal de la categoría Kids: ducktv (720p). · Ref #3147"
  },
  {
    "id": "ch-884",
    "number": 884,
    "name": "ducktv HD",
    "category": "Infantiles",
    "url": "https://dash3.antik.sk/live/duck_tv/index.m3u8",
    "description": "Canal de la categoría Kids: ducktv HD. · Ref #3148"
  },
  {
    "id": "ch-885",
    "number": 885,
    "name": "ducktv PLUS",
    "category": "Infantiles",
    "url": "https://dash3.antik.sk/live/test_duck_plus/playlist.m3u8",
    "description": "Canal de la categoría Kids: ducktv PLUS. · Ref #3149"
  },
  {
    "id": "ch-886",
    "number": 886,
    "name": "Dukh Nivaran (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "http://cdn12.henico.net:8080/live/dncal/index.m3u8",
    "description": "Canal de la categoría Culture: Dukh Nivaran (720p) [Not 24/7]. · Ref #3152"
  },
  {
    "id": "ch-887",
    "number": 887,
    "name": "DumDum (720p)",
    "category": "Infantiles",
    "url": "http://186.219.52.187/zoomoo/index.m3u8",
    "description": "Canal de la categoría Kids: DumDum (720p). · Ref #3155"
  },
  {
    "id": "ch-888",
    "number": 888,
    "name": "Duronto TV (720p)",
    "category": "Infantiles",
    "url": "https://box.bbaria.net/DurontoTV/index.m3u8",
    "description": "Canal de la categoría Kids: Duronto TV (720p). · Ref #3166"
  },
  {
    "id": "ch-889",
    "number": 889,
    "name": "DUST (1080p)",
    "category": "Peliculas",
    "url": "https://dqi7ayt2o24fn.cloudfront.net/playlist.m3u8",
    "description": "Canal de la categoría Movies: DUST (1080p). · Ref #3168"
  },
  {
    "id": "ch-890",
    "number": 890,
    "name": "Dvojka",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_dvojka_25p/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Dvojka. · Ref #3171"
  },
  {
    "id": "ch-891",
    "number": 891,
    "name": "Dynasty",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64d1606b4c5ed80008e3b8b9.m3u8",
    "description": "Canal de la categoría Series: Dynasty. · Ref #3179"
  },
  {
    "id": "ch-892",
    "number": 892,
    "name": "E! Latin America Colombia (1080p)",
    "category": "Colombia",
    "url": "http://38.134.250.110:8000/play/a00x/index.m3u8",
    "description": "Canal de la categoría Entertainment;News: E! Latin America Colombia (1080p). · Ref #3185"
  },
  {
    "id": "ch-893",
    "number": 893,
    "name": "E! Latin America Mexico (720p)",
    "category": "LatinosVariedades",
    "url": "http://72.1.184.5:8089/play/a05d/index.m3u8",
    "description": "Canal de la categoría Entertainment;News: E! Latin America Mexico (720p). · Ref #3186"
  },
  {
    "id": "ch-894",
    "number": 894,
    "name": "e.tv News & Sport (720p)",
    "category": "Deportes",
    "url": "https://origin2.afxp.telemedia.co.za/abr_kapang/enterepreneur/playlist.m3u8",
    "description": "Canal de la categoría News: e.tv News & Sport (720p). · Ref #3187"
  },
  {
    "id": "ch-895",
    "number": 895,
    "name": "Eawaz TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://streamer12.vdn.dstreamone.net/saazoawaz/saazoawaz/playlist.m3u8",
    "description": "Canal de la categoría Culture: Eawaz TV (720p) [Not 24/7]. · Ref #3190"
  },
  {
    "id": "ch-896",
    "number": 896,
    "name": "EBC Foreign Movie",
    "category": "Peliculas",
    "url": "http://111.59.139.85:11888/tsfile/live/1217_1.m3u8?key=txiptv",
    "description": "Canal de la categoría Movies: EBC Foreign Movie. · Ref #3192"
  },
  {
    "id": "ch-897",
    "number": 897,
    "name": "EBC General Education (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://iptv.ebc.edu.kh/iptv/channel/1.m3u8",
    "description": "Canal de la categoría Education: EBC General Education (720p) [Not 24/7]. · Ref #3193"
  },
  {
    "id": "ch-898",
    "number": 898,
    "name": "EBC Lifelong Learning (720p)",
    "category": "Investigacion",
    "url": "https://iptv.ebc.edu.kh/iptv/channel/2.m3u8",
    "description": "Canal de la categoría Education: EBC Lifelong Learning (720p). · Ref #3194"
  },
  {
    "id": "ch-899",
    "number": 899,
    "name": "Ebony TV by Lionsgate (1080p)",
    "category": "Peliculas",
    "url": "https://aegis-cloudfront-1.tubi.video/a0ad4b53-ab3a-48dd-be12-bc7f533c372c/playlist.m3u8",
    "description": "Canal de la categoría Movies;Series: Ebony TV by Lionsgate (1080p). · Ref #3199"
  },
  {
    "id": "ch-900",
    "number": 900,
    "name": "EBS 1TV (400p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://ebsonair.ebs.co.kr/ebs1familypc/familypc1m/playlist.m3u8",
    "description": "Canal de la categoría Education: EBS 1TV (400p) [Not 24/7]. · Ref #3200"
  },
  {
    "id": "ch-901",
    "number": 901,
    "name": "EBS 2TV (400p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://ebsonair.ebs.co.kr/ebs2familypc/familypc1m/playlist.m3u8",
    "description": "Canal de la categoría Education: EBS 2TV (400p) [Not 24/7]. · Ref #3201"
  },
  {
    "id": "ch-902",
    "number": 902,
    "name": "EBS HD (1080p)",
    "category": "Investigacion",
    "url": "https://rpn.bozztv.com/ebstv/ebstv/index.m3u8",
    "description": "Canal de la categoría Culture: EBS HD (1080p). · Ref #3203"
  },
  {
    "id": "ch-903",
    "number": 903,
    "name": "EBS Cinema (720p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/ebstv/ebscinema/index.m3u8",
    "description": "Canal de la categoría Movies: EBS Cinema (720p). · Ref #3204"
  },
  {
    "id": "ch-904",
    "number": 904,
    "name": "EBS English (400p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://ebsonair.ebs.co.kr/plus3familypc/familypc1m/playlist.m3u8",
    "description": "Canal de la categoría Education: EBS English (400p) [Not 24/7]. · Ref #3205"
  },
  {
    "id": "ch-905",
    "number": 905,
    "name": "EBS Kids (400p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://ebsonair.ebs.co.kr/ebsufamilypc/familypc1m/playlist.m3u8",
    "description": "Canal de la categoría Kids: EBS Kids (400p) [Not 24/7]. · Ref #3206"
  },
  {
    "id": "ch-906",
    "number": 906,
    "name": "EBS Plus 1 (400p)",
    "category": "Investigacion",
    "url": "https://ebsonair.ebs.co.kr/plus1familypc/familypc1m/playlist.m3u8",
    "description": "Canal de la categoría Education: EBS Plus 1 (400p). · Ref #3208"
  },
  {
    "id": "ch-907",
    "number": 907,
    "name": "EBS Plus 2 (400p)",
    "category": "Investigacion",
    "url": "https://ebsonair.ebs.co.kr/plus2familypc/familypc1m/playlist.m3u8",
    "description": "Canal de la categoría Education: EBS Plus 2 (400p). · Ref #3209"
  },
  {
    "id": "ch-908",
    "number": 908,
    "name": "Ecovision (720p)",
    "category": "Investigacion",
    "url": "https://streaming.grupomediosdelnorte.com:19360/ecovision/ecovision.m3u8",
    "description": "Canal de la categoría Documentary: Ecovision (720p). · Ref #3224"
  },
  {
    "id": "ch-909",
    "number": 909,
    "name": "Ecuador TV (1080p)",
    "category": "LatinosVariedades",
    "url": "https://video-eu1.streamerr.co/hls/s64029a8fdf/live.m3u8",
    "description": "Canal de la categoría General: Ecuador TV (1080p). · Ref #3226"
  },
  {
    "id": "ch-910",
    "number": 910,
    "name": "Educa TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://avm.ecuamedia.net/educatv/live/playlist.m3u8",
    "description": "Canal de la categoría Education: Educa TV (720p) [Not 24/7]. · Ref #3232"
  },
  {
    "id": "ch-911",
    "number": 911,
    "name": "Edutainment TV (1080p)",
    "category": "Investigacion",
    "url": "https://cdn4.skygo.mn/live/disk1/Education/DASH-FTA/Education.mpd",
    "description": "Canal de la categoría Education;Entertainment: Edutainment TV (1080p). · Ref #3233"
  },
  {
    "id": "ch-912",
    "number": 912,
    "name": "Eduvision (1080p)",
    "category": "Investigacion",
    "url": "https://stmv3.voxtvhd.com.br/conex2/conex2/playlist.m3u8",
    "description": "Canal de la categoría Education: Eduvision (1080p). · Ref #3234"
  },
  {
    "id": "ch-913",
    "number": 913,
    "name": "EET TV (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://eu.streamjo.com/eetlive/eettv.m3u8",
    "description": "Canal de la categoría Culture: EET TV (1080p) [Not 24/7]. · Ref #3235"
  },
  {
    "id": "ch-914",
    "number": 914,
    "name": "EKids (576p)",
    "category": "Infantiles",
    "url": "http://78.108.244.134:8899/ekids",
    "description": "Canal de la categoría Kids: EKids (576p). · Ref #3241"
  },
  {
    "id": "ch-915",
    "number": 915,
    "name": "Eko TV (720p)",
    "category": "Investigacion",
    "url": "https://ext.cdn.nashnet.tv/228.0.1.60/index.m3u8",
    "description": "Canal de la categoría Science: Eko TV (720p). · Ref #3242"
  },
  {
    "id": "ch-916",
    "number": 916,
    "name": "El 33 Originals (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://directes-tv-int.3catdirectes.cat/live-content/c33-super3-hls/master.m3u8",
    "description": "Canal de la categoría Culture;Public: El 33 Originals (1080p) [Not 24/7]. · Ref #3248"
  },
  {
    "id": "ch-917",
    "number": 917,
    "name": "El Canal del Futbol (576p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2bk/index.m3u8",
    "description": "Canal de la categoría Sports: El Canal del Futbol (576p). · Ref #3251"
  },
  {
    "id": "ch-918",
    "number": 918,
    "name": "El Chavo TV (720p)",
    "category": "Infantiles",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-211465/playlist.m3u8",
    "description": "Canal de la categoría Kids: El Chavo TV (720p). · Ref #3254"
  },
  {
    "id": "ch-919",
    "number": 919,
    "name": "El Comisario",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60c343007bcabe0007242aa6.m3u8",
    "description": "Canal de la categoría Series: El Comisario. · Ref #3255"
  },
  {
    "id": "ch-920",
    "number": 920,
    "name": "El encantador de perros",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60e45687313c5f0007bc8e94.m3u8",
    "description": "Canal de la categoría Series: El encantador de perros. · Ref #3258"
  },
  {
    "id": "ch-921",
    "number": 921,
    "name": "El Sonorense (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://s5.mexside.net:1936/elsonorense/elsonorense/playlist.m3u8",
    "description": "Canal de la categoría Culture: El Sonorense (1080p) [Not 24/7]. · Ref #3276"
  },
  {
    "id": "ch-922",
    "number": 922,
    "name": "El-Heddaf TV (1080p)",
    "category": "Deportes",
    "url": "https://live.elheddaftv.com:8081/elheddaftv/index.m3u8",
    "description": "Canal de la categoría Sports: El-Heddaf TV (1080p). · Ref #3282"
  },
  {
    "id": "ch-923",
    "number": 923,
    "name": "Eleven Sports 1",
    "category": "Deportes",
    "url": "http://92.114.85.87:8002/play/a00e/index.m3u8",
    "description": "Canal de la categoría Sports: Eleven Sports 1. · Ref #3292"
  },
  {
    "id": "ch-924",
    "number": 924,
    "name": "Eleven Sports 2 (1080p)",
    "category": "Deportes",
    "url": "http://92.114.85.87:8002/play/a00f/index.m3u8",
    "description": "Canal de la categoría Sports: Eleven Sports 2 (1080p). · Ref #3293"
  },
  {
    "id": "ch-925",
    "number": 925,
    "name": "Eleven Sports 3 (1080p)",
    "category": "Deportes",
    "url": "http://92.114.85.87:8002/play/a00g/index.m3u8",
    "description": "Canal de la categoría Sports: Eleven Sports 3 (1080p). · Ref #3294"
  },
  {
    "id": "ch-926",
    "number": 926,
    "name": "Eleven Sports 4 (1080p)",
    "category": "Deportes",
    "url": "http://92.114.85.87:8002/play/a00h/index.m3u8",
    "description": "Canal de la categoría Sports: Eleven Sports 4 (1080p). · Ref #3295"
  },
  {
    "id": "ch-927",
    "number": 927,
    "name": "Emotion L (1080p)",
    "category": "Peliculas",
    "url": "https://rakutenaa-zylo-emotional-rakuten-r1zkm.amagi.tv/playlist/rakutenAA-zylo-emotional-rakuten/playlist.m3u8",
    "description": "Canal de la categoría Movies: Emotion L (1080p). · Ref #3310"
  },
  {
    "id": "ch-928",
    "number": 928,
    "name": "Empenos a lo bestia",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60218baa464ef900073168c1.m3u8",
    "description": "Canal de la categoría Series: Empenos a lo bestia. · Ref #3311"
  },
  {
    "id": "ch-929",
    "number": 929,
    "name": "Encuentro (720p)",
    "category": "Investigacion",
    "url": "http://138.59.227.20:8000/play/a05s/index.m3u8",
    "description": "Canal de la categoría Culture: Encuentro (720p). · Ref #3317"
  },
  {
    "id": "ch-930",
    "number": 930,
    "name": "English Class (1080p)",
    "category": "Investigacion",
    "url": "http://31.148.48.15/English_club_TV_HD/index.m3u8",
    "description": "Canal de la categoría Education: English Class (1080p). · Ref #3324"
  },
  {
    "id": "ch-931",
    "number": 931,
    "name": "English Club TV",
    "category": "Investigacion",
    "url": "https://dash2.antik.sk/live/test_ectv_hd_1200/playlist.m3u8",
    "description": "Canal de la categoría Education: English Club TV. · Ref #3325"
  },
  {
    "id": "ch-932",
    "number": 932,
    "name": "Entel Gol+ (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2il/index.m3u8",
    "description": "Canal de la categoría Sports: Entel Gol+ (1080p). · Ref #3334"
  },
  {
    "id": "ch-933",
    "number": 933,
    "name": "Epic Bhojpuri (576p)",
    "category": "Peliculas",
    "url": "https://fta.ektv.in/live/467/master.m3u8",
    "description": "Canal de la categoría Movies: Epic Bhojpuri (576p). · Ref #3345"
  },
  {
    "id": "ch-934",
    "number": 934,
    "name": "Epic Bhojpuri Digital (1080p)",
    "category": "Peliculas",
    "url": "https://cc-8hy4a26pz2uos.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-8hy4a26pz2uos/playlist.m3u8",
    "description": "Canal de la categoría Movies: Epic Bhojpuri Digital (1080p). · Ref #3346"
  },
  {
    "id": "ch-935",
    "number": 935,
    "name": "Epic Crimes (1080p)",
    "category": "Investigacion",
    "url": "https://cc-wsuyg2uxeak04.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-wsuyg2uxeak04/master.m3u8",
    "description": "Canal de la categoría Documentary: Epic Crimes (1080p). · Ref #3347"
  },
  {
    "id": "ch-936",
    "number": 936,
    "name": "Epic Kids Digital (1080p)",
    "category": "Infantiles",
    "url": "https://cc-t8lqe1o99pszu.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-t8lqe1o99pszu/playlist.m3u8",
    "description": "Canal de la categoría Kids: Epic Kids Digital (1080p). · Ref #3348"
  },
  {
    "id": "ch-937",
    "number": 937,
    "name": "EPlanet TV",
    "category": "Investigacion",
    "url": "https://eplhls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Documentary: EPlanet TV. · Ref #3354"
  },
  {
    "id": "ch-938",
    "number": 938,
    "name": "Equidia (1080p)",
    "category": "Deportes",
    "url": "https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/equidia/live2.m3u8",
    "description": "Canal de la categoría Sports: Equidia (1080p). · Ref #3356"
  },
  {
    "id": "ch-939",
    "number": 939,
    "name": "EQUtv (576p)",
    "category": "Deportes",
    "url": "https://livestream-epiqa.akamaized.net/hls/live/2039453/EQUTV/master.m3u8",
    "description": "Canal de la categoría Sports: EQUtv (576p). · Ref #3357"
  },
  {
    "id": "ch-940",
    "number": 940,
    "name": "ESPN 2 HD (720p)",
    "category": "Deportes",
    "url": "http://85.237.89.160:9590/usa-s/ESPN-2-HD/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN 2 HD (720p). · Ref #3384"
  },
  {
    "id": "ch-941",
    "number": 941,
    "name": "ESPN 2 Latin America Argentina",
    "category": "Deportes",
    "url": "https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/espn2-mux/playlist.m3u8",
    "description": "Canal de la categoría Sports: ESPN 2 Latin America Argentina. · Ref #3385"
  },
  {
    "id": "ch-942",
    "number": 942,
    "name": "ESPN 2 Latin America Colombia (1080p)",
    "category": "Deportes",
    "url": "http://38.211.118.56:50002/play/a0fa/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN 2 Latin America Colombia (1080p). · Ref #3386"
  },
  {
    "id": "ch-943",
    "number": 943,
    "name": "ESPN 3 (1080p)",
    "category": "Deportes",
    "url": "http://190.83.2.182:8090/ESPN3/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN 3 (1080p). · Ref #3387"
  },
  {
    "id": "ch-944",
    "number": 944,
    "name": "ESPN 3 HD (720p)",
    "category": "Deportes",
    "url": "https://streaming.sattvgo.com.br/ESPN3_HD/playlist.m3u8",
    "description": "Canal de la categoría Sports: ESPN 3 HD (720p). · Ref #3388"
  },
  {
    "id": "ch-945",
    "number": 945,
    "name": "ESPN 3 Latin America (1080p)",
    "category": "Deportes",
    "url": "https://360tv-live1.boldmss.com/ESPN_3/ESPN_3.isml/ESPN_3.m3u8",
    "description": "Canal de la categoría Sports: ESPN 3 Latin America (1080p). · Ref #3389"
  },
  {
    "id": "ch-946",
    "number": 946,
    "name": "ESPN 3 Latin America Argentina",
    "category": "Deportes",
    "url": "https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/espn3-mux/playlist.m3u8",
    "description": "Canal de la categoría Sports: ESPN 3 Latin America Argentina. · Ref #3390"
  },
  {
    "id": "ch-947",
    "number": 947,
    "name": "ESPN 4 (1080p)",
    "category": "Deportes",
    "url": "http://181.78.197.59:8000/play/a07n/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN 4 (1080p). · Ref #3391"
  },
  {
    "id": "ch-948",
    "number": 948,
    "name": "ESPN 4 HD (720p)",
    "category": "Deportes",
    "url": "https://streaming.sattvgo.com.br/ESPN4_HD/playlist.m3u8",
    "description": "Canal de la categoría Sports: ESPN 4 HD (720p). · Ref #3392"
  },
  {
    "id": "ch-949",
    "number": 949,
    "name": "ESPN 4 Latin America (1080p)",
    "category": "Deportes",
    "url": "https://360tv-live1.boldmss.com/ESPN_4/ESPN_4.isml/ESPN_4.m3u8",
    "description": "Canal de la categoría Sports: ESPN 4 Latin America (1080p). · Ref #3393"
  },
  {
    "id": "ch-950",
    "number": 950,
    "name": "ESPN 5 Latin America (1080p)",
    "category": "Deportes",
    "url": "http://181.78.12.119:16123/play/ch19/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN 5 Latin America (1080p). · Ref #3394"
  },
  {
    "id": "ch-951",
    "number": 951,
    "name": "ESPN 6 Latin America (1080p)",
    "category": "Deportes",
    "url": "https://360tv-live1.boldmss.com/ESPN_6/ESPN_6.isml/ESPN_6.m3u8",
    "description": "Canal de la categoría Sports: ESPN 6 Latin America (1080p). · Ref #3395"
  },
  {
    "id": "ch-952",
    "number": 952,
    "name": "ESPN 7 Latin America (1080p)",
    "category": "Deportes",
    "url": "https://barinaslive1.boldmss.com/ESPN_7/ESPN_7.isml/ESPN_7.m3u8",
    "description": "Canal de la categoría Sports: ESPN 7 Latin America (1080p). · Ref #3396"
  },
  {
    "id": "ch-953",
    "number": 953,
    "name": "ESPN8: The Ocho (1080p)",
    "category": "Deportes",
    "url": "https://d3b6q2ou5kp8ke.cloudfront.net/ESPNTheOcho.m3u8",
    "description": "Canal de la categoría Sports: ESPN8: The Ocho (1080p). · Ref #3397"
  },
  {
    "id": "ch-954",
    "number": 954,
    "name": "ESPN (Brazil) (1080p)",
    "category": "Deportes",
    "url": "http://181.78.197.59:8000/play/a07z/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN (Brazil) (1080p). · Ref #3398"
  },
  {
    "id": "ch-955",
    "number": 955,
    "name": "ESPN (Brazil) HD (720p)",
    "category": "Deportes",
    "url": "https://streaming.sattvgo.com.br/ESPN_HD/playlist.m3u8",
    "description": "Canal de la categoría Sports: ESPN (Brazil) HD (720p). · Ref #3399"
  },
  {
    "id": "ch-956",
    "number": 956,
    "name": "ESPN (United States) (432p)",
    "category": "Deportes",
    "url": "http://tvsen7.aynascope.net/espn/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN (United States) (432p). · Ref #3400"
  },
  {
    "id": "ch-957",
    "number": 957,
    "name": "ESPN (United States) HD (720p)",
    "category": "Deportes",
    "url": "http://85.237.89.160:9590/usa-s/ESPN-HD/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN (United States) HD (720p). · Ref #3401"
  },
  {
    "id": "ch-958",
    "number": 958,
    "name": "ESPN Deportes HD (720p)",
    "category": "Deportes",
    "url": "http://168.228.44.241:9998/play/a0dz/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN Deportes HD (720p). · Ref #3402"
  },
  {
    "id": "ch-959",
    "number": 959,
    "name": "ESPN Latin America (1080p)",
    "category": "Deportes",
    "url": "https://360tv-live1.boldmss.com/ESPN/ESPN.isml/ESPN.m3u8",
    "description": "Canal de la categoría Sports: ESPN Latin America (1080p). · Ref #3403"
  },
  {
    "id": "ch-960",
    "number": 960,
    "name": "ESPN Latin America Argentina",
    "category": "Deportes",
    "url": "https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/espn-mux/chunks.m3u8",
    "description": "Canal de la categoría Sports: ESPN Latin America Argentina. · Ref #3404"
  },
  {
    "id": "ch-961",
    "number": 961,
    "name": "ESPN Latin America Colombia (1080p)",
    "category": "Deportes",
    "url": "http://181.78.211.244:8005/play/a08q/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN Latin America Colombia (1080p). · Ref #3405"
  },
  {
    "id": "ch-962",
    "number": 962,
    "name": "ESPN Latin America Mexico",
    "category": "Deportes",
    "url": "https://lilac19.pontiscloud.com/live/gt/ESPN/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN Latin America Mexico. · Ref #3406"
  },
  {
    "id": "ch-963",
    "number": 963,
    "name": "ESPN Premium",
    "category": "Deportes",
    "url": "http://45.134.141.161:2200/ARG/ESPN_Premium_Argentina_HD/tracks-v1a1/mono.m3u8",
    "description": "Canal de la categoría Sports: ESPN Premium. · Ref #3407"
  },
  {
    "id": "ch-964",
    "number": 964,
    "name": "ESPN Premium HD (1080p)",
    "category": "Deportes",
    "url": "http://158.172.155.130:8000/play/a0ao/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN Premium HD (1080p). · Ref #3408"
  },
  {
    "id": "ch-965",
    "number": 965,
    "name": "ESPNU HD (720p)",
    "category": "Deportes",
    "url": "http://85.237.89.160:9590/usa-s/ESPN-U-HD/index.m3u8",
    "description": "Canal de la categoría Sports: ESPNU HD (720p). · Ref #3409"
  },
  {
    "id": "ch-966",
    "number": 966,
    "name": "Esport3 Originals (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://directes-tv-int.3catdirectes.cat/live-content/esport3-hls/master.m3u8",
    "description": "Canal de la categoría Public;Sports: Esport3 Originals (1080p) [Not 24/7]. · Ref #3412"
  },
  {
    "id": "ch-967",
    "number": 967,
    "name": "eSports Max TV (1080p)",
    "category": "Deportes",
    "url": "https://cdnlive.klicgo.net/esportsmax/live/playlist_dvr.m3u8",
    "description": "Canal de la categoría Animation: eSports Max TV (1080p). · Ref #3413"
  },
  {
    "id": "ch-968",
    "number": 968,
    "name": "ETV 2 (720p)",
    "category": "Infantiles",
    "url": "https://sb.err.ee/live/etv2.m3u8",
    "description": "Canal de la categoría Culture;Kids: ETV 2 (720p). · Ref #3433"
  },
  {
    "id": "ch-969",
    "number": 969,
    "name": "ETV (Thailand) (1080p)",
    "category": "Investigacion",
    "url": "http://150.95.66.20:1935/live/livestream/playlist.m3u8",
    "description": "Canal de la categoría Education: ETV (Thailand) (1080p). · Ref #3438"
  },
  {
    "id": "ch-970",
    "number": 970,
    "name": "ETV Cinema (396p)",
    "category": "Peliculas",
    "url": "https://yupplivegcpusa.yuppcdn.net/100823/smil:etvcinema.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
    "description": "Canal de la categoría Movies: ETV Cinema (396p). · Ref #3441"
  },
  {
    "id": "ch-971",
    "number": 971,
    "name": "ETV Cinema HD (1080p)",
    "category": "Peliculas",
    "url": "https://d1z9okhs5q5o80.cloudfront.net/e8903f8e970841deb594cc7c7f11bc8a/etv6N316.m3u8",
    "description": "Canal de la categoría Movies: ETV Cinema HD (1080p). · Ref #3442"
  },
  {
    "id": "ch-972",
    "number": 972,
    "name": "Europa Europa (1080p)",
    "category": "Peliculas",
    "url": "http://38.252.238.18:8000/play/a01d/index.m3u8",
    "description": "Canal de la categoría Series: Europa Europa (1080p). · Ref #3479"
  },
  {
    "id": "ch-973",
    "number": 973,
    "name": "European Racing Channel",
    "category": "Deportes",
    "url": "http://144.2.90.144:8001/1:0:19:1F0E:2E:55:300000:0:0:0",
    "description": "Canal de la categoría Sports: European Racing Channel. · Ref #3482"
  },
  {
    "id": "ch-974",
    "number": 974,
    "name": "Eurosport 1 (1080p)",
    "category": "Deportes",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/eurosport_1/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 (1080p). · Ref #3483"
  },
  {
    "id": "ch-975",
    "number": 975,
    "name": "Eurosport 1 Bulgaria",
    "category": "Deportes",
    "url": "http://213.91.179.28:8000/play/a05y",
    "description": "Canal de la categoría Sports: Eurosport 1 Bulgaria. · Ref #3484"
  },
  {
    "id": "ch-976",
    "number": 976,
    "name": "Eurosport 1 Czechia",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/test_esp1_hevc_tizen/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Czechia. · Ref #3485"
  },
  {
    "id": "ch-977",
    "number": 977,
    "name": "Eurosport 1 Germany",
    "category": "Deportes",
    "url": "http://90.183.52.46:4000/play/a06v/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Germany. · Ref #3486"
  },
  {
    "id": "ch-978",
    "number": 978,
    "name": "Eurosport 1 Hungary",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/esp1_hun/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Hungary. · Ref #3487"
  },
  {
    "id": "ch-979",
    "number": 979,
    "name": "Eurosport 1 Italy (720p)",
    "category": "Deportes",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/eurosport_1_it/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Italy (720p). · Ref #3488"
  },
  {
    "id": "ch-980",
    "number": 980,
    "name": "Eurosport 1 Portugal",
    "category": "Deportes",
    "url": "http://185.228.163.146:8000/play/a03z/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Portugal. · Ref #3489"
  },
  {
    "id": "ch-981",
    "number": 981,
    "name": "Eurosport 1 Romania",
    "category": "Deportes",
    "url": "http://89.44.231.73:7000/eurosport",
    "description": "Canal de la categoría Sports: Eurosport 1 Romania. · Ref #3490"
  },
  {
    "id": "ch-982",
    "number": 982,
    "name": "Eurosport 1 Russia (1080p)",
    "category": "Deportes",
    "url": "https://s7.iptv-24.net/1439/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Russia (1080p). · Ref #3491"
  },
  {
    "id": "ch-983",
    "number": 983,
    "name": "Eurosport 1 Serbia",
    "category": "Deportes",
    "url": "http://87.238.211.217:2209/stream/99/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Serbia. · Ref #3492"
  },
  {
    "id": "ch-984",
    "number": 984,
    "name": "Eurosport 1 Spain (576p)",
    "category": "Deportes",
    "url": "http://45.134.141.161:2200/ARG/Eurosport_1_HD/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Spain (576p). · Ref #3493"
  },
  {
    "id": "ch-985",
    "number": 985,
    "name": "Eurosport 1 Turkiye (1080p)",
    "category": "Deportes",
    "url": "https://vavoo.alwaysdata.net/resolver.php?url=https%3A%2F%2Fvavoo.to%2Fvavoo-iptv%2Fplay%2F207886293750ec015d3e85",
    "description": "Canal de la categoría Sports: Eurosport 1 Turkiye (1080p). · Ref #3494"
  },
  {
    "id": "ch-986",
    "number": 986,
    "name": "Eurosport 1 UK (720p)",
    "category": "Deportes",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/eurosport_1_en/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 UK (720p). · Ref #3495"
  },
  {
    "id": "ch-987",
    "number": 987,
    "name": "Eurosport 1 Polska (1080p)",
    "category": "Deportes",
    "url": "http://57.128.210.196:8080/264/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 1 Polska (1080p). · Ref #3496"
  },
  {
    "id": "ch-988",
    "number": 988,
    "name": "Eurosport 2 (1080p)",
    "category": "Deportes",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/eurosport_2/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 (1080p). · Ref #3497"
  },
  {
    "id": "ch-989",
    "number": 989,
    "name": "Eurosport 2 Bulgaria",
    "category": "Deportes",
    "url": "http://213.91.179.28:8000/play/a04b",
    "description": "Canal de la categoría Sports: Eurosport 2 Bulgaria. · Ref #3498"
  },
  {
    "id": "ch-990",
    "number": 990,
    "name": "Eurosport 2 Czechia",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/test_esp2_hevc_tizen/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Czechia. · Ref #3499"
  },
  {
    "id": "ch-991",
    "number": 991,
    "name": "Eurosport 2 Germany",
    "category": "Deportes",
    "url": "http://46.244.99.71:8181/stream/74/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Germany. · Ref #3500"
  },
  {
    "id": "ch-992",
    "number": 992,
    "name": "Eurosport 2 Hungary",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/esp2_hun/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Hungary. · Ref #3501"
  },
  {
    "id": "ch-993",
    "number": 993,
    "name": "Eurosport 2 Italy (540p)",
    "category": "Deportes",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/eurosport_2_it/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Italy (540p). · Ref #3502"
  },
  {
    "id": "ch-994",
    "number": 994,
    "name": "Eurosport 2 Portugal",
    "category": "Deportes",
    "url": "http://185.228.163.146:8000/play/a048/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Portugal. · Ref #3503"
  },
  {
    "id": "ch-995",
    "number": 995,
    "name": "Eurosport 2 Romania",
    "category": "Deportes",
    "url": "http://89.44.231.73:7000/eurosport2",
    "description": "Canal de la categoría Sports: Eurosport 2 Romania. · Ref #3504"
  },
  {
    "id": "ch-996",
    "number": 996,
    "name": "Eurosport 2 Russia (1080p)",
    "category": "Deportes",
    "url": "https://s7.iptv-24.net/1452/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Russia (1080p). · Ref #3505"
  },
  {
    "id": "ch-997",
    "number": 997,
    "name": "Eurosport 2 Spain (1080p)",
    "category": "Deportes",
    "url": "http://45.134.141.161:2200/ARG/Eurosport_2_HD/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Spain (1080p). · Ref #3506"
  },
  {
    "id": "ch-998",
    "number": 998,
    "name": "Eurosport 2 Turkiye",
    "category": "Deportes",
    "url": "https://andro.mangeinde4.lat/checklist/androstreamlivees2.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Turkiye. · Ref #3507"
  },
  {
    "id": "ch-999",
    "number": 999,
    "name": "Eurosport 2 UK (540p)",
    "category": "Deportes",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/eurosport_2_en/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 UK (540p). · Ref #3508"
  },
  {
    "id": "ch-1000",
    "number": 1000,
    "name": "Eurosport 2 Polska (1080p)",
    "category": "Deportes",
    "url": "http://57.128.210.196:8080/263/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 2 Polska (1080p). · Ref #3509"
  },
  {
    "id": "ch-1001",
    "number": 1001,
    "name": "Eurosport 3 Polska (1080p)",
    "category": "Deportes",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fvavoo.to%2Fvavoo-iptv%2Fplay%2F5121596371c5191ed9b35",
    "description": "Canal de la categoría Sports: Eurosport 3 Polska (1080p). · Ref #3510"
  },
  {
    "id": "ch-1002",
    "number": 1002,
    "name": "Eurosport 4K Czechia",
    "category": "Deportes",
    "url": "http://88.212.15.50/live/esp_4k_atk/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurosport 4K Czechia. · Ref #3511"
  },
  {
    "id": "ch-1003",
    "number": 1003,
    "name": "Eurosport 4 Polska (1080p)",
    "category": "Deportes",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fvavoo.to%2Fvavoo-iptv%2Fplay%2F2896573317d9d69e0e2d72",
    "description": "Canal de la categoría Sports: Eurosport 4 Polska (1080p). · Ref #3512"
  },
  {
    "id": "ch-1004",
    "number": 1004,
    "name": "Eurosport (France)",
    "category": "Deportes",
    "url": "http://103.253.74.210:7070/stream/122/index.m3u8",
    "description": "Canal de la categoría Sports: Eurosport (France). · Ref #3513"
  },
  {
    "id": "ch-1005",
    "number": 1005,
    "name": "Eurosport (Norway)",
    "category": "Deportes",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=330188485",
    "description": "Canal de la categoría Sports: Eurosport (Norway). · Ref #3514"
  },
  {
    "id": "ch-1006",
    "number": 1006,
    "name": "Eurovision Sport (1080p)",
    "category": "Deportes",
    "url": "https://amg26268-amg26268c34-amgplt0018.playout.now3.amagi.tv/ts-us-e2-n1/playlist/amg26268-amg26268c34-amgplt0018/playlist.m3u8",
    "description": "Canal de la categoría Sports: Eurovision Sport (1080p). · Ref #3516"
  },
  {
    "id": "ch-1007",
    "number": 1007,
    "name": "Ev-tele (720p)",
    "category": "Investigacion",
    "url": "https://playtv4k.live/live/EVTELE/index.m3u8",
    "description": "Canal de la categoría Culture: Ev-tele (720p). · Ref #3518"
  },
  {
    "id": "ch-1008",
    "number": 1008,
    "name": "Evrokino (576p)",
    "category": "Peliculas",
    "url": "http://176.118.197.101/Evrokino/index.m3u8",
    "description": "Canal de la categoría Movies: Evrokino (576p). · Ref #3528"
  },
  {
    "id": "ch-1009",
    "number": 1009,
    "name": "EXC TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://vcp.myplaytv.com/explosioncreativa/explosioncreativa/playlist.m3u8",
    "description": "Canal de la categoría Science: EXC TV (720p) [Not 24/7]. · Ref #3541"
  },
  {
    "id": "ch-1010",
    "number": 1010,
    "name": "Extrema Kids TV (1080p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://627bb251f23c7.streamlock.net:444/ExtremaKids/ExtremaKids/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Extrema Kids TV (1080p) [Not 24/7]. · Ref #3554"
  },
  {
    "id": "ch-1011",
    "number": 1011,
    "name": "Extreme Sports Channel (576p)",
    "category": "Deportes",
    "url": "http://46.32.176.50/extremesport/index.m3u8",
    "description": "Canal de la categoría Sports: Extreme Sports Channel (576p). · Ref #3557"
  },
  {
    "id": "ch-1012",
    "number": 1012,
    "name": "F1 Channel",
    "category": "Deportes",
    "url": "https://zzytv.ddns.net/stream/US-FORMULA-1-ENG.ts",
    "description": "Canal de la categoría Sports: F1 Channel. · Ref #3558"
  },
  {
    "id": "ch-1013",
    "number": 1013,
    "name": "Family Ties",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f77939a630f530007dde654.m3u8",
    "description": "Canal de la categoría Series: Family Ties. · Ref #3581"
  },
  {
    "id": "ch-1014",
    "number": 1014,
    "name": "FAN (1080p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/Fan/index.m3u8",
    "description": "Canal de la categoría Animation;Movies: FAN (1080p). · Ref #3582"
  },
  {
    "id": "ch-1015",
    "number": 1015,
    "name": "Farscape",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-699c1b4c9c3b075ecd513139.m3u8",
    "description": "Canal de la categoría Series: Farscape. · Ref #3593"
  },
  {
    "id": "ch-1016",
    "number": 1016,
    "name": "Fast&FunBox",
    "category": "Deportes",
    "url": "https://dash3.antik.sk/live/test_fast_and_funbox_medium_atk/playlist.m3u8",
    "description": "Canal de la categoría Sports: Fast&FunBox. · Ref #3605"
  },
  {
    "id": "ch-1017",
    "number": 1017,
    "name": "FB TV (720p)",
    "category": "Deportes",
    "url": "http://1hskrdto.rocketcdn.com/fenerbahcetv.smil/playlist.m3u8",
    "description": "Canal de la categoría Sports: FB TV (720p). · Ref #3611"
  },
  {
    "id": "ch-1018",
    "number": 1018,
    "name": "FBI Files",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-62bdaa32a1b2fd00076693e8.m3u8",
    "description": "Canal de la categoría Documentary: FBI Files. · Ref #3612"
  },
  {
    "id": "ch-1019",
    "number": 1019,
    "name": "FBoy Island",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6790d6c7bc03978b9bfbfd44.m3u8",
    "description": "Canal de la categoría Series: FBoy Island. · Ref #3613"
  },
  {
    "id": "ch-1020",
    "number": 1020,
    "name": "FCK Lovinderne",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-68ac5403de4a734954b5ab75.m3u8",
    "description": "Canal de la categoría Sports: FCK Lovinderne. · Ref #3615"
  },
  {
    "id": "ch-1021",
    "number": 1021,
    "name": "Fear Factor (1080p)",
    "category": "Peliculas",
    "url": "https://amg00627-banijaygroup-fearfactor-samsungau-9vdod.amagi.tv/playlist/amg00627-banijaygroup-fearfactor-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Series: Fear Factor (1080p). · Ref #3618"
  },
  {
    "id": "ch-1022",
    "number": 1022,
    "name": "Feel Good Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65775af3b3801200084a3aa4.m3u8",
    "description": "Canal de la categoría Series: Feel Good Drama. · Ref #3620"
  },
  {
    "id": "ch-1023",
    "number": 1023,
    "name": "Feniks plus Kino (576p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Feniks_plus_kino/index.m3u8",
    "description": "Canal de la categoría Movies: Feniks plus Kino (576p). · Ref #3626"
  },
  {
    "id": "ch-1024",
    "number": 1024,
    "name": "FIFA+ (1080p)",
    "category": "Deportes",
    "url": "https://95cedebd.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fRklGQVBsdXNFbmdsaXNoX0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ (1080p). · Ref #3635"
  },
  {
    "id": "ch-1025",
    "number": 1025,
    "name": "FIFA+ French (720p)",
    "category": "Deportes",
    "url": "https://37b4c228.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWZyX0ZJRkFQbHVzRnJlbmNoX0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ French (720p). · Ref #3636"
  },
  {
    "id": "ch-1026",
    "number": 1026,
    "name": "FIFA+ German (720p)",
    "category": "Deportes",
    "url": "https://4397879b.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWRlX0ZJRkFQbHVzR2VybWFuX0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ German (720p). · Ref #3637"
  },
  {
    "id": "ch-1027",
    "number": 1027,
    "name": "FIFA+ Hispanic America (720p)",
    "category": "Deportes",
    "url": "https://6c849fb3.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctbXhfRklGQVBsdXNTcGFuaXNoLTFfSExT/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ Hispanic America (720p). · Ref #3638"
  },
  {
    "id": "ch-1028",
    "number": 1028,
    "name": "FIFA+ Italy (720p)",
    "category": "Deportes",
    "url": "https://5d95f7d7.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWl0X0ZJRkFQbHVzSXRhbGlhbl9ITFM/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ Italy (720p). · Ref #3639"
  },
  {
    "id": "ch-1029",
    "number": 1029,
    "name": "FIFA+ Portuguese (720p)",
    "category": "Deportes",
    "url": "https://e3be9ac5.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctYnJfRklGQVBsdXNQb3J0dWd1ZXNlX0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ Portuguese (720p). · Ref #3640"
  },
  {
    "id": "ch-1030",
    "number": 1030,
    "name": "FIFA+ Spain (720p)",
    "category": "Deportes",
    "url": "https://d63fabad.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWVzX0ZJRkFQbHVzU3BhbmlzaF9ITFM/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ Spain (720p). · Ref #3641"
  },
  {
    "id": "ch-1031",
    "number": 1031,
    "name": "FIFA+ United States (720p)",
    "category": "Deportes",
    "url": "https://d2w9q46ikgrcwx.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-of5cbk3sav3w5/v1/sysdata_s_p_a_fifa_7/samsungheadend_us/latest/main/hls/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ United States (720p). · Ref #3642"
  },
  {
    "id": "ch-1032",
    "number": 1032,
    "name": "FIFA+ Women (720p)",
    "category": "Deportes",
    "url": "https://cffda8ff.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9GSUZBUGx1c3dvbWVuX0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ Women (720p). · Ref #3643"
  },
  {
    "id": "ch-1033",
    "number": 1033,
    "name": "Fight Network (1080p)",
    "category": "Deportes",
    "url": "https://d12a2vxqkkh1bo.cloudfront.net/hls/main.m3u8",
    "description": "Canal de la categoría Sports: Fight Network (1080p). · Ref #3644"
  },
  {
    "id": "ch-1034",
    "number": 1034,
    "name": "FightBox (720p)",
    "category": "Deportes",
    "url": "https://webtvstream.bhtelecom.ba/fightbox.m3u8",
    "description": "Canal de la categoría Sports: FightBox (720p). · Ref #3645"
  },
  {
    "id": "ch-1035",
    "number": 1035,
    "name": "FightBox HD",
    "category": "Deportes",
    "url": "https://nosignal1.antenaplay.ro/hls/fightbox-hd/index.m3u8",
    "description": "Canal de la categoría Sports: FightBox HD. · Ref #3646"
  },
  {
    "id": "ch-1036",
    "number": 1036,
    "name": "FightBox Poland (576i)",
    "category": "Deportes",
    "url": "http://92.114.85.87:8003/play/a00b/index.m3u8",
    "description": "Canal de la categoría Sports: FightBox Poland (576i). · Ref #3647"
  },
  {
    "id": "ch-1037",
    "number": 1037,
    "name": "FightBox Rossiya",
    "category": "Deportes",
    "url": "http://194.213.121.1:4321/udp/228.0.0.229:1234",
    "description": "Canal de la categoría Sports: FightBox Rossiya. · Ref #3648"
  },
  {
    "id": "ch-1038",
    "number": 1038,
    "name": "Film4",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/film4_hun/index.m3u8",
    "description": "Canal de la categoría Movies: Film4. · Ref #3651"
  },
  {
    "id": "ch-1039",
    "number": 1039,
    "name": "Film & Arts (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.246.24:8080/FilmArtsHD/index.m3u8",
    "description": "Canal de la categoría Movies: Film & Arts (1080p). · Ref #3652"
  },
  {
    "id": "ch-1040",
    "number": 1040,
    "name": "Film Cafe",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/film_cafe/index.m3u8",
    "description": "Canal de la categoría Movies: Film Cafe. · Ref #3653"
  },
  {
    "id": "ch-1041",
    "number": 1041,
    "name": "Film Cafe Romania (576i)",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https://atlantida1.aquax001.shop/cofyfilm/usergendxn8lzrnd.m3u8",
    "description": "Canal de la categoría Movies: Film Cafe Romania (576i). · Ref #3654"
  },
  {
    "id": "ch-1042",
    "number": 1042,
    "name": "Film Mania Poland",
    "category": "Peliculas",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=3165750608",
    "description": "Canal de la categoría Movies: Film Mania Poland. · Ref #3655"
  },
  {
    "id": "ch-1043",
    "number": 1043,
    "name": "Film Mania Romania (480p)",
    "category": "Peliculas",
    "url": "https://live.colatvromania.com/filmmania/manifest",
    "description": "Canal de la categoría Movies: Film Mania Romania (480p). · Ref #3656"
  },
  {
    "id": "ch-1044",
    "number": 1044,
    "name": "Film Now (576i)",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https://thor1.syndula001.cfd/df/usergendlg1ks0t2n.m3u8",
    "description": "Canal de la categoría Movies: Film Now (576i). · Ref #3657"
  },
  {
    "id": "ch-1045",
    "number": 1045,
    "name": "Film+ (Czech Republic)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_film_plus_25p/playlist.m3u8",
    "description": "Canal de la categoría Movies: Film+ (Czech Republic). · Ref #3658"
  },
  {
    "id": "ch-1046",
    "number": 1046,
    "name": "Film+ (Hungary)",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/film_plus_hun_atk/index.m3u8",
    "description": "Canal de la categoría Movies: Film+ (Hungary). · Ref #3659"
  },
  {
    "id": "ch-1047",
    "number": 1047,
    "name": "Filmax (576p)",
    "category": "Peliculas",
    "url": "https://s3.ideationtec.live/Filmax/Filmax.m3u8",
    "description": "Canal de la categoría Movies: Filmax (576p). · Ref #3660"
  },
  {
    "id": "ch-1048",
    "number": 1048,
    "name": "Filmazia (576p)",
    "category": "Peliculas",
    "url": "http://103.250.28.74:8000/play/a02k/index.m3u8",
    "description": "Canal de la categoría Movies: Filmazia (576p). · Ref #3661"
  },
  {
    "id": "ch-1049",
    "number": 1049,
    "name": "FILMBOX+ Action (720p)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8008/play/a007/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Action (720p). · Ref #3662"
  },
  {
    "id": "ch-1050",
    "number": 1050,
    "name": "FILMBOX+ Comedy (720p)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8008/play/a009/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Comedy (720p). · Ref #3663"
  },
  {
    "id": "ch-1051",
    "number": 1051,
    "name": "FILMBOX+ Comedy Czechia",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_filmbox_family_atk_1200/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Comedy Czechia. · Ref #3664"
  },
  {
    "id": "ch-1052",
    "number": 1052,
    "name": "FILMBOX+ Comedy Magyar (576p)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_filmbox_family_hun_atk_1200/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Comedy Magyar (576p). · Ref #3665"
  },
  {
    "id": "ch-1053",
    "number": 1053,
    "name": "FILMBOX+ Comedy Romania",
    "category": "Peliculas",
    "url": "https://nosignal1.antenaplay.ro/hls/fb-comedy-hd/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Comedy Romania. · Ref #3666"
  },
  {
    "id": "ch-1054",
    "number": 1054,
    "name": "FILMBOX+ Emotion (720p)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8008/play/a008/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Emotion (720p). · Ref #3667"
  },
  {
    "id": "ch-1055",
    "number": 1055,
    "name": "FILMBOX+ Emotion Adria (720p)",
    "category": "Peliculas",
    "url": "https://webtvstream.bhtelecom.ba/filmbox_extra.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Emotion Adria (720p). · Ref #3668"
  },
  {
    "id": "ch-1056",
    "number": 1056,
    "name": "FILMBOX+ Emotion Bulgaria",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a04r",
    "description": "Canal de la categoría Movies: FILMBOX+ Emotion Bulgaria. · Ref #3669"
  },
  {
    "id": "ch-1057",
    "number": 1057,
    "name": "FILMBOX+ Emotion Czechia",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_film_boxextra_hd_hevc/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Emotion Czechia. · Ref #3670"
  },
  {
    "id": "ch-1058",
    "number": 1058,
    "name": "FILMBOX+ Emotion Hungary (1080p)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_filmbox_extra_hd_hun_atk_1200/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Emotion Hungary (1080p). · Ref #3671"
  },
  {
    "id": "ch-1059",
    "number": 1059,
    "name": "FILMBOX+ Festival",
    "category": "Peliculas",
    "url": "https://dash3.antik.sk/live/test_filmbox_arthouse_atk_1200/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Festival. · Ref #3672"
  },
  {
    "id": "ch-1060",
    "number": 1060,
    "name": "FILMBOX+ Festival HD (1080p)",
    "category": "Peliculas",
    "url": "https://nosignal1.antenaplay.ro/hls/fb-festival-hd/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Festival HD (1080p). · Ref #3673"
  },
  {
    "id": "ch-1061",
    "number": 1061,
    "name": "FILMBOX+ Festival Poland",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8018/play/a009/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Festival Poland. · Ref #3674"
  },
  {
    "id": "ch-1062",
    "number": 1062,
    "name": "FILMBOX+ Hits (720p)",
    "category": "Peliculas",
    "url": "https://cdn.bulgariatv.workers.dev/filmboxplus.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Hits (720p). · Ref #3675"
  },
  {
    "id": "ch-1063",
    "number": 1063,
    "name": "FILMBOX+ Hits Adria (720p)",
    "category": "Peliculas",
    "url": "https://webtvstream.bhtelecom.ba/filmbox_premium.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Hits Adria (720p). · Ref #3676"
  },
  {
    "id": "ch-1064",
    "number": 1064,
    "name": "FILMBOX+ Hits Czechia",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_film_boxpremium_hd_hevc/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Hits Czechia. · Ref #3677"
  },
  {
    "id": "ch-1065",
    "number": 1065,
    "name": "FILMBOX+ Hits Hungary",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/fb_premium_hungary/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Hits Hungary. · Ref #3678"
  },
  {
    "id": "ch-1066",
    "number": 1066,
    "name": "FILMBOX+ Hits Romania (576p)",
    "category": "Peliculas",
    "url": "https://nosignal1.antenaplay.ro/hls/fb-hits-sd/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Hits Romania (576p). · Ref #3679"
  },
  {
    "id": "ch-1067",
    "number": 1067,
    "name": "FILMBOX+ Love & Crime",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_filmbox_plus_atk_1200/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Love & Crime. · Ref #3680"
  },
  {
    "id": "ch-1068",
    "number": 1068,
    "name": "FILMBOX+ Love & Crime Adria (720p)",
    "category": "Peliculas",
    "url": "https://webtvstream.bhtelecom.ba/filmbox_stars.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Love & Crime Adria (720p). · Ref #3681"
  },
  {
    "id": "ch-1069",
    "number": 1069,
    "name": "FILMBOX+ Love & Crime Bulgaria",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a066",
    "description": "Canal de la categoría Movies: FILMBOX+ Love & Crime Bulgaria. · Ref #3682"
  },
  {
    "id": "ch-1070",
    "number": 1070,
    "name": "FILMBOX+ Love & Crime Magyar",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/test_filmbox_plus_hun_atk_1200/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Love & Crime Magyar. · Ref #3683"
  },
  {
    "id": "ch-1071",
    "number": 1071,
    "name": "FILMBOX+ Love & Crime Romania",
    "category": "Peliculas",
    "url": "https://nosignal1.antenaplay.ro/hls/fb-love-and-crime-sd/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ Love & Crime Romania. · Ref #3684"
  },
  {
    "id": "ch-1072",
    "number": 1072,
    "name": "FILMBOX+ One Bulgaria",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a06i",
    "description": "Canal de la categoría Movies: FILMBOX+ One Bulgaria. · Ref #3685"
  },
  {
    "id": "ch-1073",
    "number": 1073,
    "name": "FILMBOX+ One Czechia",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_filmbox/playlist.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ One Czechia. · Ref #3686"
  },
  {
    "id": "ch-1074",
    "number": 1074,
    "name": "FILMBOX+ One Magyar",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/filmbox_hungary/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ One Magyar. · Ref #3687"
  },
  {
    "id": "ch-1075",
    "number": 1075,
    "name": "FILMBOX+ One Nederland",
    "category": "Peliculas",
    "url": "http://46.149.191.219:9100/play/a015",
    "description": "Canal de la categoría Movies: FILMBOX+ One Nederland. · Ref #3688"
  },
  {
    "id": "ch-1076",
    "number": 1076,
    "name": "FILMBOX+ One Romania (576p)",
    "category": "Peliculas",
    "url": "https://nosignal1.antenaplay.ro/hls/fb-one-sd/index.m3u8",
    "description": "Canal de la categoría Movies: FILMBOX+ One Romania (576p). · Ref #3689"
  },
  {
    "id": "ch-1077",
    "number": 1077,
    "name": "Filmes Suspense",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f171d3442a0500007362f22.m3u8",
    "description": "Canal de la categoría Movies: Filmes Suspense. · Ref #3691"
  },
  {
    "id": "ch-1078",
    "number": 1078,
    "name": "FilmUA Live",
    "category": "Peliculas",
    "url": "https://dash2.antik.sk/live/test_film_life_atktv/playlist.m3u8",
    "description": "Canal de la categoría Movies: FilmUA Live. · Ref #3695"
  },
  {
    "id": "ch-1079",
    "number": 1079,
    "name": "FilmUADrama",
    "category": "Peliculas",
    "url": "https://dash2.antik.sk/live/test_film_drama_atktv/playlist.m3u8",
    "description": "Canal de la categoría Movies;Series: FilmUADrama. · Ref #3696"
  },
  {
    "id": "ch-1080",
    "number": 1080,
    "name": "FITE 24/7 (1080p)",
    "category": "Deportes",
    "url": "https://d3d85c7qkywguj.cloudfront.net/scheduler/scheduleMaster/263.m3u8",
    "description": "Canal de la categoría Sports: FITE 24/7 (1080p). · Ref #3707"
  },
  {
    "id": "ch-1081",
    "number": 1081,
    "name": "Flicks of Fury",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-58e55b14ad8e9c364d55f717.m3u8",
    "description": "Canal de la categoría Movies: Flicks of Fury. · Ref #3712"
  },
  {
    "id": "ch-1082",
    "number": 1082,
    "name": "FloHockey (1080p)",
    "category": "Deportes",
    "url": "https://amg02278-amg02278c2-flosports-worldwide-9916.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: FloHockey (1080p). · Ref #3713"
  },
  {
    "id": "ch-1083",
    "number": 1083,
    "name": "FloRacing (1080p)",
    "category": "Deportes",
    "url": "https://amg02278-amg02278c1-flosports-worldwide-7592.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: FloRacing (1080p). · Ref #3714"
  },
  {
    "id": "ch-1084",
    "number": 1084,
    "name": "Flowers TV USA (396p)",
    "category": "Investigacion",
    "url": "https://yuppmedtaorire.akamaized.net/v1/master/a0d007312bfd99c47f76b77ae26b1ccdaae76cb1/flowers_nim_https/050522/flowers/playlist.m3u8",
    "description": "Canal de la categoría Culture: Flowers TV USA (396p). · Ref #3715"
  },
  {
    "id": "ch-1085",
    "number": 1085,
    "name": "FMH Kids (720p)",
    "category": "Infantiles",
    "url": "http://38.87.224.19:2220/play/a03u/index.m3u8",
    "description": "Canal de la categoría Kids: FMH Kids (720p). · Ref #3718"
  },
  {
    "id": "ch-1086",
    "number": 1086,
    "name": "FMH Movies (1080p)",
    "category": "Peliculas",
    "url": "http://45.186.254.75:8000/play/a07j/index.m3u8",
    "description": "Canal de la categoría Movies: FMH Movies (1080p). · Ref #3719"
  },
  {
    "id": "ch-1087",
    "number": 1087,
    "name": "FNX (1080p)",
    "category": "Investigacion",
    "url": "https://fnx.lls.pbs.org/index.m3u8",
    "description": "Canal de la categoría Culture: FNX (1080p). · Ref #3721"
  },
  {
    "id": "ch-1088",
    "number": 1088,
    "name": "FOMO",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/fomo/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: FOMO. · Ref #3731"
  },
  {
    "id": "ch-1089",
    "number": 1089,
    "name": "FON TV (1080p)",
    "category": "Deportes",
    "url": "https://fonstreams.mediacdn.ru/stream/fontvclear/playlist.m3u8",
    "description": "Canal de la categoría Sports: FON TV (1080p). · Ref #3733"
  },
  {
    "id": "ch-1090",
    "number": 1090,
    "name": "Forensic Files",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-62e92392a3e6270007f562e8.m3u8",
    "description": "Canal de la categoría Documentary: Forensic Files. · Ref #3749"
  },
  {
    "id": "ch-1091",
    "number": 1091,
    "name": "Forever Kids",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-56171fafada51f8004c4b40f.m3u8",
    "description": "Canal de la categoría Kids: Forever Kids. · Ref #3750"
  },
  {
    "id": "ch-1092",
    "number": 1092,
    "name": "FOX (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a1t9/index.m3u8",
    "description": "Canal de la categoría Sports: FOX (1080p). · Ref #3760"
  },
  {
    "id": "ch-1093",
    "number": 1093,
    "name": "FOX Central (1080p)",
    "category": "Deportes",
    "url": "http://181.78.106.127:5000/play/a009/index.m3u8",
    "description": "Canal de la categoría Sports: FOX Central (1080p). · Ref #3792"
  },
  {
    "id": "ch-1094",
    "number": 1094,
    "name": "FOX Central ElSalvador (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2po/index.m3u8",
    "description": "Canal de la categoría Sports: FOX Central ElSalvador (1080p). · Ref #3793"
  },
  {
    "id": "ch-1095",
    "number": 1095,
    "name": "FOX Central Guatemala (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2on/index.m3u8",
    "description": "Canal de la categoría Sports: FOX Central Guatemala (1080p). · Ref #3794"
  },
  {
    "id": "ch-1096",
    "number": 1096,
    "name": "FOX Central Nicaragua (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2r5/index.m3u8",
    "description": "Canal de la categoría Sports: FOX Central Nicaragua (1080p). · Ref #3795"
  },
  {
    "id": "ch-1097",
    "number": 1097,
    "name": "FOX Central Pamana (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2oo/index.m3u8",
    "description": "Canal de la categoría Sports: FOX Central Pamana (1080p). · Ref #3796"
  },
  {
    "id": "ch-1098",
    "number": 1098,
    "name": "Fox Deportes (720p)",
    "category": "Deportes",
    "url": "https://live-manifest.production-public.tubi.io/live/d906efca-1302-4e29-b0d9-9a1d7a305d69/playlist.m3u8",
    "description": "Canal de la categoría Sports: Fox Deportes (720p). · Ref #3797"
  },
  {
    "id": "ch-1099",
    "number": 1099,
    "name": "Fox Soul (1080p)",
    "category": "Investigacion",
    "url": "https://foxsoul-vizio.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Culture: Fox Soul (1080p). · Ref #3801"
  },
  {
    "id": "ch-1100",
    "number": 1100,
    "name": "Fox Sports 1 (720p)",
    "category": "Deportes",
    "url": "http://85.237.89.160:9590/usa-s/FOX-SPORTS-1/index.m3u8",
    "description": "Canal de la categoría Sports: Fox Sports 1 (720p). · Ref #3802"
  },
  {
    "id": "ch-1101",
    "number": 1101,
    "name": "Fox Sports 2 (720p)",
    "category": "Deportes",
    "url": "https://tvsen7.aynascope.net/foxsports2/index.m3u8",
    "description": "Canal de la categoría Sports: Fox Sports 2 (720p). · Ref #3803"
  },
  {
    "id": "ch-1102",
    "number": 1102,
    "name": "Fox Sports (1080p)",
    "category": "Deportes",
    "url": "http://138.59.227.20:8000/play/a085/index.m3u8",
    "description": "Canal de la categoría Sports: Fox Sports (1080p). · Ref #3804"
  },
  {
    "id": "ch-1103",
    "number": 1103,
    "name": "Fox Sports HD",
    "category": "Deportes",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/1552.m3u8",
    "description": "Canal de la categoría Sports: Fox Sports HD. · Ref #3805"
  },
  {
    "id": "ch-1104",
    "number": 1104,
    "name": "Fox Sports News (1080p)",
    "category": "Deportes",
    "url": "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8",
    "description": "Canal de la categoría News;Sports: Fox Sports News (1080p). · Ref #3806"
  },
  {
    "id": "ch-1105",
    "number": 1105,
    "name": "France 4 (1080p)",
    "category": "Infantiles",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_4/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: France 4 (1080p). · Ref #3815"
  },
  {
    "id": "ch-1106",
    "number": 1106,
    "name": "Francophonie24 (1080p)",
    "category": "Investigacion",
    "url": "https://5421175365ea3.streamlock.net/live/smil:switch.smil/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Francophonie24 (1080p). · Ref #3823"
  },
  {
    "id": "ch-1107",
    "number": 1107,
    "name": "Frasier",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62f4f90e39183b000769f12b.m3u8",
    "description": "Canal de la categoría Series: Frasier. · Ref #3825"
  },
  {
    "id": "ch-1108",
    "number": 1108,
    "name": "Free Stuff (576p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://31u.duckdns.org/hls/stream.m3u8",
    "description": "Canal de la categoría Animation: Free Stuff (576p) [Not 24/7]. · Ref #3831"
  },
  {
    "id": "ch-1109",
    "number": 1109,
    "name": "FreeTV Movies 10 Stars",
    "category": "Peliculas",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/free_movies_10/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Movies: FreeTV Movies 10 Stars. · Ref #3835"
  },
  {
    "id": "ch-1110",
    "number": 1110,
    "name": "FreeTV Movies Feel Good",
    "category": "Peliculas",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/feel_good/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Movies: FreeTV Movies Feel Good. · Ref #3836"
  },
  {
    "id": "ch-1111",
    "number": 1111,
    "name": "Frequence Novelas (1080p)",
    "category": "Peliculas",
    "url": "https://d20oth1416y9a1.cloudfront.net/playlist/amg00711-zylofast-frequencenovelas-rakutenus/playlist.m3u8",
    "description": "Canal de la categoría Series: Frequence Novelas (1080p). · Ref #3837"
  },
  {
    "id": "ch-1112",
    "number": 1112,
    "name": "FrightFlix (720p)",
    "category": "Peliculas",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=2229",
    "description": "Canal de la categoría Movies: FrightFlix (720p). · Ref #3842"
  },
  {
    "id": "ch-1113",
    "number": 1113,
    "name": "FTF Sports (720p)",
    "category": "Deportes",
    "url": "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
    "description": "Canal de la categoría Sports: FTF Sports (720p). · Ref #3846"
  },
  {
    "id": "ch-1114",
    "number": 1114,
    "name": "FTV (Bolivia) (720p)",
    "category": "Deportes",
    "url": "https://master.tucableip.com/ftvhd/index.m3u8",
    "description": "Canal de la categoría Sports: FTV (Bolivia) (720p). · Ref #3847"
  },
  {
    "id": "ch-1115",
    "number": 1115,
    "name": "Fubo Sports Network (1080p)",
    "category": "Deportes",
    "url": "https://dnf08l6u6uxnz.cloudfront.net/master.m3u8",
    "description": "Canal de la categoría Sports: Fubo Sports Network (1080p). · Ref #3851"
  },
  {
    "id": "ch-1116",
    "number": 1116,
    "name": "Fubo Sports Network HD (1080p)",
    "category": "Deportes",
    "url": "http://107.167.16.138/fubosportsnetwork/index.m3u8?token=test",
    "description": "Canal de la categoría Sports: Fubo Sports Network HD (1080p). · Ref #3852"
  },
  {
    "id": "ch-1117",
    "number": 1117,
    "name": "FUEL TV (1080p)",
    "category": "Deportes",
    "url": "https://amg01074-fueltv-fueltvemeaen-rakuten-b6j62.amagi.tv/hls/amagi_hls_data_rakutenAA-fueltvemeaen/CDN/master.m3u8",
    "description": "Canal de la categoría Sports: FUEL TV (1080p). · Ref #3855"
  },
  {
    "id": "ch-1118",
    "number": 1118,
    "name": "FUEL TV AU (1080p)",
    "category": "Deportes",
    "url": "https://amg01074-fueltv-fueltvau-samsungau-g09kq.amagi.tv/playlist/amg01074-fueltv-fueltvau-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Sports: FUEL TV AU (1080p). · Ref #3856"
  },
  {
    "id": "ch-1119",
    "number": 1119,
    "name": "Fujian Children's Channel",
    "category": "Infantiles",
    "url": "http://ip1.xiaomidadi.cn:8004/pull/gxKimx73f16rgA4w/hls.m3u8",
    "description": "Canal de la categoría Kids: Fujian Children's Channel. · Ref #3862"
  },
  {
    "id": "ch-1120",
    "number": 1120,
    "name": "FunBox (1080p)",
    "category": "Infantiles",
    "url": "http://186.148.196.100:8000/play/a00d",
    "description": "Canal de la categoría Kids: FunBox (1080p). · Ref #3867"
  },
  {
    "id": "ch-1121",
    "number": 1121,
    "name": "Futbol (1080p)",
    "category": "Deportes",
    "url": "http://185.121.1.163:8083/FootballHD/index.m3u8",
    "description": "Canal de la categoría Sports: Futbol (1080p). · Ref #3872"
  },
  {
    "id": "ch-1122",
    "number": 1122,
    "name": "Futura (720p)",
    "category": "Investigacion",
    "url": "http://170.83.49.66:8083/FUTURAHD/index.m3u8",
    "description": "Canal de la categoría Education: Futura (720p). · Ref #3873"
  },
  {
    "id": "ch-1123",
    "number": 1123,
    "name": "FUTV (1080p)",
    "category": "Deportes",
    "url": "http://45.228.234.9:8000/play/a06o/index.m3u8",
    "description": "Canal de la categoría Sports: FUTV (1080p). · Ref #3875"
  },
  {
    "id": "ch-1124",
    "number": 1124,
    "name": "Galaxy Premium (720p)",
    "category": "Peliculas",
    "url": "https://proxy-v.rctiplus.id/live/web/galaxyprem/index.m3u8",
    "description": "Canal de la categoría Movies: Galaxy Premium (720p). · Ref #3891"
  },
  {
    "id": "ch-1125",
    "number": 1125,
    "name": "Game+ (720p)",
    "category": "Deportes",
    "url": "https://a-cdn.klowdtv.com/live2/fntsy_720p/playlist.m3u8",
    "description": "Canal de la categoría Sports: Game+ (720p). · Ref #3902"
  },
  {
    "id": "ch-1126",
    "number": 1126,
    "name": "Garfield and Friends",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-677f927554f43dad4b3258aa.m3u8",
    "description": "Canal de la categoría Kids: Garfield and Friends. · Ref #3911"
  },
  {
    "id": "ch-1127",
    "number": 1127,
    "name": "Garshom TV (360p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://j78dp856lq5r-hls-live.5centscdn.com/garshom/a3c0896531ed91d3470e8328ceeea5c9.sdp/playlist.m3u8",
    "description": "Canal de la categoría Culture: Garshom TV (360p) [Not 24/7]. · Ref #3912"
  },
  {
    "id": "ch-1128",
    "number": 1128,
    "name": "Geekdot (720p)",
    "category": "Infantiles",
    "url": "https://stream.ichibantv.com:3764/hybrid/play.m3u8",
    "description": "Canal de la categoría Animation: Geekdot (720p). · Ref #3923"
  },
  {
    "id": "ch-1129",
    "number": 1129,
    "name": "Get.factual (720p)",
    "category": "Investigacion",
    "url": "https://d1nhni5l2n8hjt.cloudfront.net/gf.m3u8",
    "description": "Canal de la categoría Documentary: Get.factual (720p). · Ref #3938"
  },
  {
    "id": "ch-1130",
    "number": 1130,
    "name": "Ghost Dimension",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-619e1bb3e9af5a0007f235ad.m3u8",
    "description": "Canal de la categoría Series: Ghost Dimension. · Ref #3941"
  },
  {
    "id": "ch-1131",
    "number": 1131,
    "name": "Ghost Hunters (1080p)",
    "category": "Peliculas",
    "url": "https://amg00353-amg00353c30-samsung-au-3440.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Ghost Hunters (1080p). · Ref #3942"
  },
  {
    "id": "ch-1132",
    "number": 1132,
    "name": "Ghost TV (712p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://stmv.video.expressolider.com.br/ghostv/ghostv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Ghost TV (712p) [Not 24/7]. · Ref #3943"
  },
  {
    "id": "ch-1133",
    "number": 1133,
    "name": "Giggle Mug (576p)",
    "category": "Infantiles",
    "url": "https://tvsen3.aynaott.com/uYpFg3RV/index.m3u8",
    "description": "Canal de la categoría Kids: Giggle Mug (576p). · Ref #3950"
  },
  {
    "id": "ch-1134",
    "number": 1134,
    "name": "GikTVMX (720p)",
    "category": "Infantiles",
    "url": "https://pistream.ddns.net/hls/stream.m3u8",
    "description": "Canal de la categoría Animation;Culture;Entertainment: GikTVMX (720p). · Ref #3951"
  },
  {
    "id": "ch-1135",
    "number": 1135,
    "name": "Gillette Public Access Television Channel 189",
    "category": "Investigacion",
    "url": "https://securestream11.champds.com/LIVE/GilletteWYLIVE3/GilletteWYLIVE3.m3u8",
    "description": "Canal de la categoría Education: Gillette Public Access Television Channel 189. · Ref #3952"
  },
  {
    "id": "ch-1136",
    "number": 1136,
    "name": "Girlfriends Films",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66ba1e4446762a000855cd87.m3u8",
    "description": "Canal de la categoría Movies: Girlfriends Films. · Ref #3958"
  },
  {
    "id": "ch-1137",
    "number": 1137,
    "name": "Global TV (Peru) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.93.224.42/GLOBAL/index.m3u8",
    "description": "Canal de la categoría General: Global TV (Peru) (1080p). · Ref #3971"
  },
  {
    "id": "ch-1138",
    "number": 1138,
    "name": "Globo TV (Honduras) (1080p)",
    "category": "LatinosVariedades",
    "url": "https://stream.condoristream.com/live/g2pFZAuNDeqeDdDBr7PEqngdC7TzxFWl/index.m3u8",
    "description": "Canal de la categoría General: Globo TV (Honduras) (1080p). · Ref #3975"
  },
  {
    "id": "ch-1139",
    "number": 1139,
    "name": "Gloob (576p)",
    "category": "Infantiles",
    "url": "http://45.235.0.78/Gloob/playlist.m3u8",
    "description": "Canal de la categoría Kids: Gloob (576p). · Ref #3980"
  },
  {
    "id": "ch-1140",
    "number": 1140,
    "name": "Gloob Web [Not 24/7]",
    "category": "Infantiles",
    "url": "https://vs20.live.opencaster.com/globiosat_73a904af/index.m3u8",
    "description": "Canal de la categoría Kids: Gloob Web [Not 24/7]. · Ref #3981"
  },
  {
    "id": "ch-1141",
    "number": 1141,
    "name": "Glory Kickboxing Poland (720p)",
    "category": "Deportes",
    "url": "https://6f972d29.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWV1X0dsb3J5S2lja2JveGluZ19ITFM/playlist.m3u8",
    "description": "Canal de la categoría Sports: Glory Kickboxing Poland (720p). · Ref #3983"
  },
  {
    "id": "ch-1142",
    "number": 1142,
    "name": "God Stands Kids Club TV",
    "category": "Infantiles",
    "url": "https://online.godstands.tv:5443/WebRTCApp/streams/kidsenglish.m3u8",
    "description": "Canal de la categoría Kids;Religious: God Stands Kids Club TV. · Ref #3995"
  },
  {
    "id": "ch-1143",
    "number": 1143,
    "name": "God Stands Kids Club TV Arabic",
    "category": "Infantiles",
    "url": "https://online.godstands.tv:5443/WebRTCApp/streams/KidsArabic.m3u8",
    "description": "Canal de la categoría Kids;Religious: God Stands Kids Club TV Arabic. · Ref #3996"
  },
  {
    "id": "ch-1144",
    "number": 1144,
    "name": "God Stands Kids Club TV Chinese",
    "category": "Infantiles",
    "url": "https://online.godstands.tv:5443/WebRTCApp/streams/KidsChinese.m3u8",
    "description": "Canal de la categoría Kids;Religious: God Stands Kids Club TV Chinese. · Ref #3997"
  },
  {
    "id": "ch-1145",
    "number": 1145,
    "name": "God Stands Kids Club TV Urdu",
    "category": "Infantiles",
    "url": "https://online.godstands.tv:5443/WebRTCApp/streams/KidsUrdu.m3u8",
    "description": "Canal de la categoría Kids;Religious: God Stands Kids Club TV Urdu. · Ref #3998"
  },
  {
    "id": "ch-1146",
    "number": 1146,
    "name": "Golazo Network (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-63a0e33a45264d000850ed7e.m3u8",
    "description": "Canal de la categoría Sports: Golazo Network (720p). · Ref #4013"
  },
  {
    "id": "ch-1147",
    "number": 1147,
    "name": "Gold Star",
    "category": "Peliculas",
    "url": "https://moviethls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Gold Star. · Ref #4014"
  },
  {
    "id": "ch-1148",
    "number": 1148,
    "name": "Golden Eagle Cartoon (576p)",
    "category": "Infantiles",
    "url": "http://223.110.245.145/ott.js.chinamobile.com/PLTV/3/224/3221226303/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Golden Eagle Cartoon (576p). · Ref #4018"
  },
  {
    "id": "ch-1149",
    "number": 1149,
    "name": "Golden Premier 2 (1080p)",
    "category": "Peliculas",
    "url": "http://200.57.28.141:8540/play/a0lo",
    "description": "Canal de la categoría Movies: Golden Premier 2 (1080p). · Ref #4022"
  },
  {
    "id": "ch-1150",
    "number": 1150,
    "name": "Golden Premier (1080p)",
    "category": "Peliculas",
    "url": "http://200.57.28.141:8540/play/a0ln",
    "description": "Canal de la categoría Movies: Golden Premier (1080p). · Ref #4023"
  },
  {
    "id": "ch-1151",
    "number": 1151,
    "name": "Goldmines 2 (576p)",
    "category": "Peliculas",
    "url": "https://mumt03.tangotv.in/Dsly5z3HGOLDMINES2/index.m3u8",
    "description": "Canal de la categoría Movies: Goldmines 2 (576p). · Ref #4024"
  },
  {
    "id": "ch-1152",
    "number": 1152,
    "name": "Goldmines (576p)",
    "category": "Peliculas",
    "url": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8",
    "description": "Canal de la categoría Movies: Goldmines (576p). · Ref #4025"
  },
  {
    "id": "ch-1153",
    "number": 1153,
    "name": "Goldmines Action (576p)",
    "category": "Peliculas",
    "url": "https://fta.ektv.in/live/584/master.m3u8",
    "description": "Canal de la categoría Movies: Goldmines Action (576p). · Ref #4026"
  },
  {
    "id": "ch-1154",
    "number": 1154,
    "name": "Goldmines Bollywood (576p)",
    "category": "Peliculas",
    "url": "https://mumt03.tangotv.in/Dsly5z3HGOLDMINESBOLLYWOOD/index.m3u8",
    "description": "Canal de la categoría Movies: Goldmines Bollywood (576p). · Ref #4027"
  },
  {
    "id": "ch-1155",
    "number": 1155,
    "name": "Goldmines Movies (576p)",
    "category": "Peliculas",
    "url": "https://mumt04.tangotv.in/m18aqlK4GOLDMINEMOVIES/index.m3u8",
    "description": "Canal de la categoría Movies: Goldmines Movies (576p). · Ref #4028"
  },
  {
    "id": "ch-1156",
    "number": 1156,
    "name": "Golf Channel (Czech Republic)",
    "category": "Deportes",
    "url": "https://dash4.antik.sk/live/test_golf_channel/playlist.m3u8",
    "description": "Canal de la categoría Sports: Golf Channel (Czech Republic). · Ref #4030"
  },
  {
    "id": "ch-1157",
    "number": 1157,
    "name": "Golf Channel (United States) (576p)",
    "category": "Deportes",
    "url": "https://tvsen6.aynaott.com/golfchannel/index.m3u8",
    "description": "Canal de la categoría Sports: Golf Channel (United States) (576p). · Ref #4031"
  },
  {
    "id": "ch-1158",
    "number": 1158,
    "name": "Golf Channel Latin America (1080p)",
    "category": "Deportes",
    "url": "http://15.204.246.24:8080/GolfChannelHD/index.m3u8",
    "description": "Canal de la categoría Sports: Golf Channel Latin America (1080p). · Ref #4032"
  },
  {
    "id": "ch-1159",
    "number": 1159,
    "name": "Gong (1080p)",
    "category": "Infantiles",
    "url": "https://amg01596-gongnetworks-gong-ono-vh5f2.amagi.tv/1080p-vtt/index.m3u8",
    "description": "Canal de la categoría Animation: Gong (1080p). · Ref #4035"
  },
  {
    "id": "ch-1160",
    "number": 1160,
    "name": "Grand Cinema",
    "category": "Peliculas",
    "url": "https://gcinemahls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Grand Cinema. · Ref #4057"
  },
  {
    "id": "ch-1161",
    "number": 1161,
    "name": "Gravitas Movies (1080p)",
    "category": "Peliculas",
    "url": "https://d6dg3ebeih71x.cloudfront.net/Gravitas_Movies.m3u8",
    "description": "Canal de la categoría Movies: Gravitas Movies (1080p). · Ref #4059"
  },
  {
    "id": "ch-1162",
    "number": 1162,
    "name": "GREAT! movies (1080p)",
    "category": "Peliculas",
    "url": "https://amg01753-narrativeuk-amg01753c3-lg-gb-1833.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-greatmovies-lggb/playlist.m3u8",
    "description": "Canal de la categoría Movies: GREAT! movies (1080p). · Ref #4062"
  },
  {
    "id": "ch-1163",
    "number": 1163,
    "name": "GREAT! romance (1080p)",
    "category": "Peliculas",
    "url": "https://amg01753-narrativeuk-amg01753c2-lg-gb-1832.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-greatchristmas-lggb/playlist.m3u8",
    "description": "Canal de la categoría Movies: GREAT! romance (1080p). · Ref #4063"
  },
  {
    "id": "ch-1164",
    "number": 1164,
    "name": "Green Gold TV (1080p)",
    "category": "Infantiles",
    "url": "https://cc-szrmqvu8zkg16.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szrmqvu8zkg16/greengold/stream/grngld/playlist.m3u8",
    "description": "Canal de la categoría Kids: Green Gold TV (1080p). · Ref #4065"
  },
  {
    "id": "ch-1165",
    "number": 1165,
    "name": "Grjngo Western Movies (720p)",
    "category": "Peliculas",
    "url": "https://amogonetworx-grjngo-3-dk.samsung.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Grjngo Western Movies (720p). · Ref #4071"
  },
  {
    "id": "ch-1166",
    "number": 1166,
    "name": "Groovy TV (360p)",
    "category": "Peliculas",
    "url": "http://web.onair-radio.eu:1935/groovytv/groovytv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Groovy TV (360p). · Ref #4072"
  },
  {
    "id": "ch-1167",
    "number": 1167,
    "name": "GTV (Guatemala) (768p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://cdn.streamhispanatv.net:3126/live/genesistvlive.m3u8",
    "description": "Canal de la categoría Entertainment: GTV (Guatemala) (768p) [Not 24/7]. · Ref #4087"
  },
  {
    "id": "ch-1168",
    "number": 1168,
    "name": "Guaymate TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://183.giatvcdn.com/ssh101/ssh101/guaymatetv/playlist.m3u8",
    "description": "Canal de la categoría Culture: Guaymate TV (720p) [Not 24/7]. · Ref #4102"
  },
  {
    "id": "ch-1169",
    "number": 1169,
    "name": "Gulli (1080p)",
    "category": "Infantiles",
    "url": "http://99.27.51.147:8080/Gulli/index.m3u8",
    "description": "Canal de la categoría Kids: Gulli (1080p). · Ref #4112"
  },
  {
    "id": "ch-1170",
    "number": 1170,
    "name": "Gulli Girl (576p)",
    "category": "Infantiles",
    "url": "http://flussonic.linkintel.ru/gulli_girl/index.m3u8",
    "description": "Canal de la categoría Kids: Gulli Girl (576p). · Ref #4113"
  },
  {
    "id": "ch-1171",
    "number": 1171,
    "name": "Gunsmoke",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60f75771dfc72a00071fd0e0.m3u8",
    "description": "Canal de la categoría Series: Gunsmoke. · Ref #4115"
  },
  {
    "id": "ch-1172",
    "number": 1172,
    "name": "GVision (288p)",
    "category": "Investigacion",
    "url": "https://videostream.chileservidores.com:8081/tome/index.m3u8",
    "description": "Canal de la categoría Education: GVision (288p). · Ref #4119"
  },
  {
    "id": "ch-1173",
    "number": 1173,
    "name": "Gyandarshan (720p)",
    "category": "Investigacion",
    "url": "https://cdn.pishow.tv/ott/live/14/master.m3u8",
    "description": "Canal de la categoría Education: Gyandarshan (720p). · Ref #4120"
  },
  {
    "id": "ch-1174",
    "number": 1174,
    "name": "Gyandarshan HD (576p)",
    "category": "Investigacion",
    "url": "https://mumt05.tangotv.in/87NeALx2GYANDARSHAN/index.m3u8",
    "description": "Canal de la categoría Education: Gyandarshan HD (576p). · Ref #4121"
  },
  {
    "id": "ch-1175",
    "number": 1175,
    "name": "H2",
    "category": "Investigacion",
    "url": "http://213.91.179.28:8000/play/a03r",
    "description": "Canal de la categoría Documentary: H2. · Ref #4123"
  },
  {
    "id": "ch-1176",
    "number": 1176,
    "name": "Hakka TV",
    "category": "Investigacion",
    "url": "https://h5cul1yar48um3t.wcetv.com/hls/hakkatv.m3u8",
    "description": "Canal de la categoría Culture: Hakka TV. · Ref #4135"
  },
  {
    "id": "ch-1177",
    "number": 1177,
    "name": "Hallmark Movies & More (1080p)",
    "category": "Peliculas",
    "url": "https://dbrb49pjoymg4.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod_default_xumo-ams-aws/master.m3u8?ads.xumo_channelId=99991709",
    "description": "Canal de la categoría Movies: Hallmark Movies & More (1080p). · Ref #4141"
  },
  {
    "id": "ch-1178",
    "number": 1178,
    "name": "Hamaika Telebista (1080p)",
    "category": "Investigacion",
    "url": "https://cdn3.wowza.com/1/RERMR282dnU5eE5Z/OHY0dVFs/hls/live/playlist.m3u8",
    "description": "Canal de la categoría Culture: Hamaika Telebista (1080p). · Ref #4144"
  },
  {
    "id": "ch-1179",
    "number": 1179,
    "name": "Happy Days",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f7794162a4559000781fc12.m3u8",
    "description": "Canal de la categoría Series: Happy Days. · Ref #4154"
  },
  {
    "id": "ch-1180",
    "number": 1180,
    "name": "Happy Days CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e917b5e354cf0007b97a67.m3u8",
    "description": "Canal de la categoría Series: Happy Days CA. · Ref #4155"
  },
  {
    "id": "ch-1181",
    "number": 1181,
    "name": "HappyKids (1080p)",
    "category": "Infantiles",
    "url": "https://dil9xdvretp0f.cloudfront.net/index.m3u8",
    "description": "Canal de la categoría Kids: HappyKids (1080p). · Ref #4157"
  },
  {
    "id": "ch-1182",
    "number": 1182,
    "name": "Harbin Movie Channel",
    "category": "Peliculas",
    "url": "https://stream.hrbtv.net/yspd/playlist.m3u8",
    "description": "Canal de la categoría Movies: Harbin Movie Channel. · Ref #4160"
  },
  {
    "id": "ch-1183",
    "number": 1183,
    "name": "Hard Knocks (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://d3uyzhwvmemdyf.cloudfront.net/v1/master/9d062541f2ff39b5c0f48b743c6411d25f62fc25/HardKnocks-SportsTribal/121.m3u8",
    "description": "Canal de la categoría Sports: Hard Knocks (1080p) [Not 24/7]. · Ref #4161"
  },
  {
    "id": "ch-1184",
    "number": 1184,
    "name": "HarPal Geo (360p)",
    "category": "Investigacion",
    "url": "https://jk3lz82elw79-hls-live.5centscdn.com/harPalGeo/955ad3298db330b5ee880c2c9e6f23a0.sdp/playlist.m3u8",
    "description": "Canal de la categoría Culture: HarPal Geo (360p). · Ref #4167"
  },
  {
    "id": "ch-1185",
    "number": 1185,
    "name": "HauntTV (1080p)",
    "category": "Peliculas",
    "url": "https://amg01446-blueantmediacan-haunttvaussam-samsungau-vcnai.amagi.tv/playlist/amg01446-blueantmediacan-haunttvaussam-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Series: HauntTV (1080p). · Ref #4173"
  },
  {
    "id": "ch-1186",
    "number": 1186,
    "name": "HauntTV CA (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63934c218ef524000757b122.m3u8",
    "description": "Canal de la categoría Series: HauntTV CA (720p). · Ref #4174"
  },
  {
    "id": "ch-1187",
    "number": 1187,
    "name": "HBCU-GO Sports (720p)",
    "category": "Deportes",
    "url": "https://a-cdn.klowdtv.com/live3/hbcugo_720p/playlist.m3u8",
    "description": "Canal de la categoría Sports: HBCU-GO Sports (720p). · Ref #4175"
  },
  {
    "id": "ch-1188",
    "number": 1188,
    "name": "HBO 2 (Brazil) (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/HBO2/playlist.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO 2 (Brazil) (720p). · Ref #4176"
  },
  {
    "id": "ch-1189",
    "number": 1189,
    "name": "HBO 2 (Czech Republic)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_hbo2_hd_hevc/playlist.m3u8",
    "description": "Canal de la categoría Movies: HBO 2 (Czech Republic). · Ref #4177"
  },
  {
    "id": "ch-1190",
    "number": 1190,
    "name": "HBO 2 (Poland) (1080p)",
    "category": "Peliculas",
    "url": "http://185.227.34.179:8080/hbo-2-hd/index.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO 2 (Poland) (1080p). · Ref #4178"
  },
  {
    "id": "ch-1191",
    "number": 1191,
    "name": "HBO 2 (Romania) (576i)",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https://onyx1.mofta001.cfd/h2/usergendxn430rnd.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO 2 (Romania) (576i). · Ref #4179"
  },
  {
    "id": "ch-1192",
    "number": 1192,
    "name": "HBO 2 Latin America HD (1080p)",
    "category": "Peliculas",
    "url": "http://45.171.64.30:6060/play/a00i/index.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO 2 Latin America HD (1080p). · Ref #4181"
  },
  {
    "id": "ch-1193",
    "number": 1193,
    "name": "HBO 3 (Czech Republic)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_hbo3_hd_hevc/playlist.m3u8",
    "description": "Canal de la categoría Movies: HBO 3 (Czech Republic). · Ref #4182"
  },
  {
    "id": "ch-1194",
    "number": 1194,
    "name": "HBO 3 (Poland) (1080p)",
    "category": "Peliculas",
    "url": "http://185.227.34.179:8080/hbo-3-hd/index.m3u8",
    "description": "Canal de la categoría Movies: HBO 3 (Poland) (1080p). · Ref #4183"
  },
  {
    "id": "ch-1195",
    "number": 1195,
    "name": "HBO 3 (Romania) (576i)",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https://galandriel1.thobias001.cfd/h3/usergendx3kdg4rnd.m3u8",
    "description": "Canal de la categoría Movies: HBO 3 (Romania) (576i). · Ref #4184"
  },
  {
    "id": "ch-1196",
    "number": 1196,
    "name": "HBO (Brazil) HD (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/HBO/playlist.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO (Brazil) HD (720p). · Ref #4186"
  },
  {
    "id": "ch-1197",
    "number": 1197,
    "name": "HBO (Czech Republic)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_hbo_hd_hevc/playlist.m3u8",
    "description": "Canal de la categoría Movies: HBO (Czech Republic). · Ref #4187"
  },
  {
    "id": "ch-1198",
    "number": 1198,
    "name": "HBO (Romania) (576i)",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https://thor1.syndula001.cfd/h1/usergendx172s9rnd.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO (Romania) (576i). · Ref #4188"
  },
  {
    "id": "ch-1199",
    "number": 1199,
    "name": "HBO (United States) (720p)",
    "category": "Peliculas",
    "url": "http://tvsen7.aynascope.net/hbo/index.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO (United States) (720p). · Ref #4189"
  },
  {
    "id": "ch-1200",
    "number": 1200,
    "name": "HBO Asia (720p)",
    "category": "Peliculas",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.19:8088",
    "description": "Canal de la categoría Movies: HBO Asia (720p). · Ref #4190"
  },
  {
    "id": "ch-1201",
    "number": 1201,
    "name": "HBO Asia HD (1080p)",
    "category": "Peliculas",
    "url": "https://cri-streamer3.cdn.3bbtv.com:8443/3bb/live/103/103.mpd",
    "description": "Canal de la categoría Movies: HBO Asia HD (1080p). · Ref #4191"
  },
  {
    "id": "ch-1202",
    "number": 1202,
    "name": "HBO Asia SD (576p)",
    "category": "Peliculas",
    "url": "http://103.148.210.190:8000/play/a0s8/index.m3u8",
    "description": "Canal de la categoría Movies: HBO Asia SD (576p). · Ref #4192"
  },
  {
    "id": "ch-1203",
    "number": 1203,
    "name": "HBO Asia Taiwan (1080p)",
    "category": "Peliculas",
    "url": "http://125.227.210.55:1003/VideoInput/play.ts",
    "description": "Canal de la categoría Movies: HBO Asia Taiwan (1080p). · Ref #4193"
  },
  {
    "id": "ch-1204",
    "number": 1204,
    "name": "HBO Family (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/HBO_FAMILY/playlist.m3u8",
    "description": "Canal de la categoría Family: HBO Family (720p). · Ref #4195"
  },
  {
    "id": "ch-1205",
    "number": 1205,
    "name": "HBO Family Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://45.171.64.30:6060/play/a00k/index.m3u8",
    "description": "Canal de la categoría Family: HBO Family Latin America (1080p). · Ref #4196"
  },
  {
    "id": "ch-1206",
    "number": 1206,
    "name": "HBO Family Latin America HD (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/hbofamily/index.m3u8",
    "description": "Canal de la categoría Family: HBO Family Latin America HD (1080p). · Ref #4197"
  },
  {
    "id": "ch-1207",
    "number": 1207,
    "name": "HBO Hits (720p)",
    "category": "Peliculas",
    "url": "http://tvsen7.aynascope.net/hbo2/index.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO Hits (720p). · Ref #4198"
  },
  {
    "id": "ch-1208",
    "number": 1208,
    "name": "HBO Latin America (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/hbohd/index.m3u8",
    "description": "Canal de la categoría Movies: HBO Latin America (1080p). · Ref #4199"
  },
  {
    "id": "ch-1209",
    "number": 1209,
    "name": "HBO Latin America SD (1080p)",
    "category": "Peliculas",
    "url": "https://streaming.onnethn.com/HBO/playlist.m3u8",
    "description": "Canal de la categoría Movies: HBO Latin America SD (1080p). · Ref #4200"
  },
  {
    "id": "ch-1210",
    "number": 1210,
    "name": "HBO Mundi (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/HBO_MUNDI_HD/playlist.m3u8",
    "description": "Canal de la categoría Movies: HBO Mundi (720p). · Ref #4201"
  },
  {
    "id": "ch-1211",
    "number": 1211,
    "name": "HBO Mundi Latin America",
    "category": "Peliculas",
    "url": "https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/cinemax.stream/chunks.m3u8",
    "description": "Canal de la categoría Movies: HBO Mundi Latin America. · Ref #4202"
  },
  {
    "id": "ch-1212",
    "number": 1212,
    "name": "HBO Pop (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/HBO_POP_HD/playlist.m3u8",
    "description": "Canal de la categoría Movies: HBO Pop (720p). · Ref #4203"
  },
  {
    "id": "ch-1213",
    "number": 1213,
    "name": "HBO Pop Latin America (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/hbopop/index.m3u8",
    "description": "Canal de la categoría Comedy: HBO Pop Latin America (1080p). · Ref #4204"
  },
  {
    "id": "ch-1214",
    "number": 1214,
    "name": "HBO Signature (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/HBO_SIGNATURE/playlist.m3u8",
    "description": "Canal de la categoría Movies: HBO Signature (720p). · Ref #4205"
  },
  {
    "id": "ch-1215",
    "number": 1215,
    "name": "HBO Signature Latin America (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/hbosignature/index.m3u8",
    "description": "Canal de la categoría Movies: HBO Signature Latin America (1080p). · Ref #4206"
  },
  {
    "id": "ch-1216",
    "number": 1216,
    "name": "HBO Xtreme Latin America (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/hboxtreme/index.m3u8",
    "description": "Canal de la categoría Movies;Series: HBO Xtreme Latin America (1080p). · Ref #4207"
  },
  {
    "id": "ch-1217",
    "number": 1217,
    "name": "HBO+ Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://45.134.141.161:2200/ARG/HBO_HD/index.m3u8",
    "description": "Canal de la categoría Movies: HBO+ Latin America (1080p). · Ref #4209"
  },
  {
    "id": "ch-1218",
    "number": 1218,
    "name": "HCTV Educational Access Channel",
    "category": "Investigacion",
    "url": "https://reflect-hudsonctv.cablecast.tv/live-26/live/stream-1/live.m3u8",
    "description": "Canal de la categoría Education: HCTV Educational Access Channel. · Ref #4212"
  },
  {
    "id": "ch-1219",
    "number": 1219,
    "name": "Hechos Ecuador (1080p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://online.hechosecuador.com:5443/WebRTCApp/streams/hechosecuador.m3u8",
    "description": "Canal de la categoría General: Hechos Ecuador (1080p) [Not 24/7]. · Ref #4224"
  },
  {
    "id": "ch-1220",
    "number": 1220,
    "name": "Helene et les garcons",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-604f8de01b479400078fb1e7.m3u8",
    "description": "Canal de la categoría Series: Helene et les garcons. · Ref #4228"
  },
  {
    "id": "ch-1221",
    "number": 1221,
    "name": "Hell's Kitchen (1080p)",
    "category": "Peliculas",
    "url": "https://amg00654-itv-amg00654c1-samsung-au-1072.playouts.now.amagi.tv/itv-hellskitchen-samsung/playlist.m3u8",
    "description": "Canal de la categoría Series: Hell's Kitchen (1080p). · Ref #4229"
  },
  {
    "id": "ch-1222",
    "number": 1222,
    "name": "Hero (720p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://live-fi.tvkaista.net/hero/live.m3u8?hd=true",
    "description": "Canal de la categoría Movies: Hero (720p) [Not 24/7]. · Ref #4233"
  },
  {
    "id": "ch-1223",
    "number": 1223,
    "name": "Hey Arnold!",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-66c79221b1a34600087e264d.m3u8",
    "description": "Canal de la categoría Kids: Hey Arnold!. · Ref #4239"
  },
  {
    "id": "ch-1224",
    "number": 1224,
    "name": "Highway to Heaven",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68bff9a63efb41cd97562e46.m3u8",
    "description": "Canal de la categoría Series: Highway to Heaven. · Ref #4260"
  },
  {
    "id": "ch-1225",
    "number": 1225,
    "name": "Histoire TV (720p)",
    "category": "Investigacion",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/histoire/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Histoire TV (720p). · Ref #4273"
  },
  {
    "id": "ch-1226",
    "number": 1226,
    "name": "Historia (1080p)",
    "category": "Investigacion",
    "url": "https://d1k3vzh2ivy22k.cloudfront.net/Historia.m3u8",
    "description": "Canal de la categoría Entertainment: Historia (1080p). · Ref #4274"
  },
  {
    "id": "ch-1227",
    "number": 1227,
    "name": "Historia HD (1080p)",
    "category": "Investigacion",
    "url": "https://d1k3vzh2ivy22k.cloudfront.net/Historia1080.m3u8",
    "description": "Canal de la categoría Entertainment: Historia HD (1080p). · Ref #4275"
  },
  {
    "id": "ch-1228",
    "number": 1228,
    "name": "Historia Y Vida (720p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-67517f923a61d40008c451f0.m3u8",
    "description": "Canal de la categoría Documentary: Historia Y Vida (720p). · Ref #4276"
  },
  {
    "id": "ch-1229",
    "number": 1229,
    "name": "History 2 Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://138.121.15.230:9002/HISTORY-2/index.m3u8",
    "description": "Canal de la categoría Documentary: History 2 Latin America (1080p). · Ref #4278"
  },
  {
    "id": "ch-1230",
    "number": 1230,
    "name": "History 2 Latin America Brazil (720p)",
    "category": "Investigacion",
    "url": "http://45.177.114.114/HISTORY_2/index.m3u8",
    "description": "Canal de la categoría Documentary: History 2 Latin America Brazil (720p). · Ref #4279"
  },
  {
    "id": "ch-1231",
    "number": 1231,
    "name": "History2 Ukraine (360p)",
    "category": "Investigacion",
    "url": "http://dtv.vol.net.ua/H2-HD/index.m3u8",
    "description": "Canal de la categoría Documentary: History2 Ukraine (360p). · Ref #4280"
  },
  {
    "id": "ch-1232",
    "number": 1232,
    "name": "History (Brazil) (720p)",
    "category": "Investigacion",
    "url": "http://45.177.114.114/HISTORY/index.m3u8",
    "description": "Canal de la categoría Documentary: History (Brazil) (720p). · Ref #4281"
  },
  {
    "id": "ch-1233",
    "number": 1233,
    "name": "History (Bulgaria)",
    "category": "Investigacion",
    "url": "http://213.91.179.28:8000/play/a0c1",
    "description": "Canal de la categoría Documentary: History (Bulgaria). · Ref #4282"
  },
  {
    "id": "ch-1234",
    "number": 1234,
    "name": "History (Czech Republic)",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_history/playlist.m3u8",
    "description": "Canal de la categoría Documentary: History (Czech Republic). · Ref #4283"
  },
  {
    "id": "ch-1235",
    "number": 1235,
    "name": "History (Hungary)",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/history_hun/index.m3u8",
    "description": "Canal de la categoría Documentary: History (Hungary). · Ref #4284"
  },
  {
    "id": "ch-1236",
    "number": 1236,
    "name": "History (Poland) (576i)",
    "category": "Investigacion",
    "url": "http://92.114.85.87:8015/play/a00c/index.m3u8",
    "description": "Canal de la categoría Documentary: History (Poland) (576i). · Ref #4285"
  },
  {
    "id": "ch-1237",
    "number": 1237,
    "name": "History (Romania) (576i)",
    "category": "Investigacion",
    "url": "http://91.235.165.117:8001/play/a08t/index.m3u8",
    "description": "Canal de la categoría Documentary: History (Romania) (576i). · Ref #4286"
  },
  {
    "id": "ch-1238",
    "number": 1238,
    "name": "History (Slovenia) (1080p)",
    "category": "Investigacion",
    "url": "https://streamer12.xploretv.si/__cl/cg:prod/__c/A1_SI_HISTORYHD_ott/__op/dash-default/__dci/__f/index.m3u8?admin=xploreTv_test_user&redirect=true",
    "description": "Canal de la categoría Documentary: History (Slovenia) (1080p). · Ref #4287"
  },
  {
    "id": "ch-1239",
    "number": 1239,
    "name": "History (United States) (720p)",
    "category": "Investigacion",
    "url": "http://212.5.144.156:8080/history/index.m3u8",
    "description": "Canal de la categoría Documentary: History (United States) (720p). · Ref #4288"
  },
  {
    "id": "ch-1240",
    "number": 1240,
    "name": "History Asia (720p)",
    "category": "Investigacion",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=9856",
    "description": "Canal de la categoría Documentary: History Asia (720p). · Ref #4289"
  },
  {
    "id": "ch-1241",
    "number": 1241,
    "name": "History Hit (1080p)",
    "category": "Investigacion",
    "url": "https://lds-timeline-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Documentary: History Hit (1080p). · Ref #4290"
  },
  {
    "id": "ch-1242",
    "number": 1242,
    "name": "History Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://15.204.246.24:8080/HistoryHD/index.m3u8",
    "description": "Canal de la categoría Documentary: History Latin America (1080p). · Ref #4291"
  },
  {
    "id": "ch-1243",
    "number": 1243,
    "name": "History Latin America South",
    "category": "Investigacion",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/37.m3u8",
    "description": "Canal de la categoría Documentary: History Latin America South. · Ref #4292"
  },
  {
    "id": "ch-1244",
    "number": 1244,
    "name": "History Ukraine",
    "category": "Investigacion",
    "url": "http://dtv.vol.net.ua/History_HD/index.m3u8",
    "description": "Canal de la categoría Documentary: History Ukraine. · Ref #4294"
  },
  {
    "id": "ch-1245",
    "number": 1245,
    "name": "Hmong Star TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://livefta.malimarcdn.com/ftaedge00/hmongstartv.sdp/playlist.m3u8",
    "description": "Canal de la categoría Culture: Hmong Star TV (720p) [Not 24/7]. · Ref #4328"
  },
  {
    "id": "ch-1246",
    "number": 1246,
    "name": "Hmong TV Network (720p)",
    "category": "Investigacion",
    "url": "https://livefta.malimarcdn.com/ftaedge00/cvabroadcasting.stream/playlist.m3u8",
    "description": "Canal de la categoría Culture: Hmong TV Network (720p). · Ref #4329"
  },
  {
    "id": "ch-1247",
    "number": 1247,
    "name": "HodHod Farsi TV (1080p)",
    "category": "Infantiles",
    "url": "https://northtelecom.b-cdn.net/hodhodtv.m3u8",
    "description": "Canal de la categoría Kids: HodHod Farsi TV (1080p). · Ref #4334"
  },
  {
    "id": "ch-1248",
    "number": 1248,
    "name": "Hogan's Heroes",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68939e206727ec919bb39061.m3u8",
    "description": "Canal de la categoría Classic: Hogan's Heroes. · Ref #4335"
  },
  {
    "id": "ch-1249",
    "number": 1249,
    "name": "Hollywood (1080p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/MGM_HD/index.m3u8",
    "description": "Canal de la categoría Movies: Hollywood (1080p). · Ref #4339"
  },
  {
    "id": "ch-1250",
    "number": 1250,
    "name": "Hollywood Ukraine (576p)",
    "category": "Peliculas",
    "url": "http://dtv.vol.net.ua/Hollywood-HD/index.m3u8",
    "description": "Canal de la categoría Movies: Hollywood Ukraine (576p). · Ref #4340"
  },
  {
    "id": "ch-1251",
    "number": 1251,
    "name": "Holvoet TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://unlimited1-us.dps.live/holvoettv/holvoettv.smil/playlist.m3u8",
    "description": "Canal de la categoría Culture: Holvoet TV (720p) [Not 24/7]. · Ref #4341"
  },
  {
    "id": "ch-1252",
    "number": 1252,
    "name": "Home.Made.Nation (1080p)",
    "category": "Peliculas",
    "url": "https://3cfa9d89.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fTGl2ZWx5UGxhY2VfSExT/playlist.m3u8",
    "description": "Canal de la categoría Series: Home.Made.Nation (1080p). · Ref #4347"
  },
  {
    "id": "ch-1253",
    "number": 1253,
    "name": "HomePlus",
    "category": "Peliculas",
    "url": "https://homeplushls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: HomePlus. · Ref #4350"
  },
  {
    "id": "ch-1254",
    "number": 1254,
    "name": "Homes Under Hammer (720p)",
    "category": "Peliculas",
    "url": "https://all3media-homes-under-the-hammer-1-au.samsung.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Homes Under Hammer (720p). · Ref #4351"
  },
  {
    "id": "ch-1255",
    "number": 1255,
    "name": "Hora TV (576i)",
    "category": "Investigacion",
    "url": "http://91.235.165.117:8001/play/a02f/index.m3u8",
    "description": "Canal de la categoría Culture: Hora TV (576i). · Ref #4368"
  },
  {
    "id": "ch-1256",
    "number": 1256,
    "name": "Horizons Wild (1080p)",
    "category": "Investigacion",
    "url": "http://190.60.41.52:25000/play/a05m/index.m3u8",
    "description": "Canal de la categoría Documentary: Horizons Wild (1080p). · Ref #4369"
  },
  {
    "id": "ch-1257",
    "number": 1257,
    "name": "Horoshee Kino (720p)",
    "category": "Peliculas",
    "url": "https://live-rian.cdnvideo.ru/rian/rus-radio/playlist.m3u8",
    "description": "Canal de la categoría Movies: Horoshee Kino (720p). · Ref #4371"
  },
  {
    "id": "ch-1258",
    "number": 1258,
    "name": "Horse TV (720p)",
    "category": "Deportes",
    "url": "https://a-cdn.klowdtv.com/live2/horsetv_720p/playlist.m3u8",
    "description": "Canal de la categoría Sports: Horse TV (720p). · Ref #4373"
  },
  {
    "id": "ch-1259",
    "number": 1259,
    "name": "House of Lies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693ae6bf0ddf7d2a40b7fd35.m3u8",
    "description": "Canal de la categoría Series: House of Lies. · Ref #4379"
  },
  {
    "id": "ch-1260",
    "number": 1260,
    "name": "House of Lies DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693ae62a43fe00a023e76e0d.m3u8",
    "description": "Canal de la categoría Series: House of Lies DK. · Ref #4380"
  },
  {
    "id": "ch-1261",
    "number": 1261,
    "name": "House of Lies NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693ae65fab5959c036fa6c1e.m3u8",
    "description": "Canal de la categoría Series: House of Lies NO. · Ref #4381"
  },
  {
    "id": "ch-1262",
    "number": 1262,
    "name": "HRT 3 (720p)",
    "category": "Investigacion",
    "url": "https://webtvstream.bhtelecom.ba/hrt3.m3u8",
    "description": "Canal de la categoría Culture;Documentary: HRT 3 (720p). · Ref #4390"
  },
  {
    "id": "ch-1263",
    "number": 1263,
    "name": "HTSpor TV (1080p)",
    "category": "Deportes",
    "url": "https://ciner.daioncdn.net/ht-spor/ht-spor.m3u8?app=web",
    "description": "Canal de la categoría Sports: HTSpor TV (1080p). · Ref #4401"
  },
  {
    "id": "ch-1264",
    "number": 1264,
    "name": "HTV3 (1080p)",
    "category": "Peliculas",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=192",
    "description": "Canal de la categoría Entertainment;General;Series: HTV3 (1080p). · Ref #4406"
  },
  {
    "id": "ch-1265",
    "number": 1265,
    "name": "HTV4 (1080p)",
    "category": "Investigacion",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=9",
    "description": "Canal de la categoría Education: HTV4 (1080p). · Ref #4407"
  },
  {
    "id": "ch-1266",
    "number": 1266,
    "name": "HTV5 (1080p)",
    "category": "Investigacion",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=151",
    "description": "Canal de la categoría Culture: HTV5 (1080p). · Ref #4408"
  },
  {
    "id": "ch-1267",
    "number": 1267,
    "name": "HTV Sports (1080p)",
    "category": "Deportes",
    "url": "https://dethich.pw/htvthethao/index.m3u8",
    "description": "Canal de la categoría Sports: HTV Sports (1080p). · Ref #4413"
  },
  {
    "id": "ch-1268",
    "number": 1268,
    "name": "HTVC Movies (720p)",
    "category": "Peliculas",
    "url": "https://dethich.pw/htvcphim/index.m3u8",
    "description": "Canal de la categoría Movies;Series: HTVC Movies (720p). · Ref #4415"
  },
  {
    "id": "ch-1269",
    "number": 1269,
    "name": "HTVC Pure Vietnamese (1080p)",
    "category": "Investigacion",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=13",
    "description": "Canal de la categoría Culture;Entertainment: HTVC Pure Vietnamese (1080p). · Ref #4417"
  },
  {
    "id": "ch-1270",
    "number": 1270,
    "name": "Huacho Peru TV",
    "category": "LatinosVariedades",
    "url": "https://tv.huachotv.com/stream.m3u8",
    "description": "Canal de la categoría General: Huacho Peru TV. · Ref #4420"
  },
  {
    "id": "ch-1271",
    "number": 1271,
    "name": "Hyder TV (720p)",
    "category": "Investigacion",
    "url": "https://cdn.live247stream.com/hyder/tv/playlist.m3u8",
    "description": "Canal de la categoría Culture: Hyder TV (720p). · Ref #4441"
  },
  {
    "id": "ch-1272",
    "number": 1272,
    "name": "I Love Lucy",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-634f3011f4fff20007431641.m3u8",
    "description": "Canal de la categoría Classic;Comedy: I Love Lucy. · Ref #4451"
  },
  {
    "id": "ch-1273",
    "number": 1273,
    "name": "I Love Lucy CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63a2f1dda0d69700078b7cba.m3u8",
    "description": "Canal de la categoría Classic;Comedy: I Love Lucy CA. · Ref #4452"
  },
  {
    "id": "ch-1274",
    "number": 1274,
    "name": "IBM Soul TV (1080p)",
    "category": "Peliculas",
    "url": "https://playtv4k.live/live/ibmsoultv/index.m3u8",
    "description": "Canal de la categoría Movies: IBM Soul TV (1080p). · Ref #4459"
  },
  {
    "id": "ch-1275",
    "number": 1275,
    "name": "iCarly",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-620ff46e0a576e0007dc2f89.m3u8",
    "description": "Canal de la categoría Series: iCarly. · Ref #4462"
  },
  {
    "id": "ch-1276",
    "number": 1276,
    "name": "iCarly LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-620ff0a01f9e8700076c6f9d.m3u8",
    "description": "Canal de la categoría Series: iCarly LatAm. · Ref #4463"
  },
  {
    "id": "ch-1277",
    "number": 1277,
    "name": "iCarly SD",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6450209d939a5900084dba1d.m3u8",
    "description": "Canal de la categoría Series: iCarly SD. · Ref #4464"
  },
  {
    "id": "ch-1278",
    "number": 1278,
    "name": "ICC plus (1080p)",
    "category": "Peliculas",
    "url": "https://icchls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: ICC plus (1080p). · Ref #4466"
  },
  {
    "id": "ch-1279",
    "number": 1279,
    "name": "Ice Pilots",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ce40f42ba7f7f5ea9518fe1.m3u8",
    "description": "Canal de la categoría Series: Ice Pilots. · Ref #4467"
  },
  {
    "id": "ch-1280",
    "number": 1280,
    "name": "ID",
    "category": "Investigacion",
    "url": "http://213.91.179.28:8000/play/a0c0",
    "description": "Canal de la categoría Documentary: ID. · Ref #4490"
  },
  {
    "id": "ch-1281",
    "number": 1281,
    "name": "IFC (1080p)",
    "category": "Peliculas",
    "url": "http://23.237.104.106:8080/USA_IFC/index.m3u8",
    "description": "Canal de la categoría Movies: IFC (1080p). · Ref #4496"
  },
  {
    "id": "ch-1282",
    "number": 1282,
    "name": "iFilm 2",
    "category": "Peliculas",
    "url": "https://live.presstv.co.uk/hls/ifilm2.m3u8",
    "description": "Canal de la categoría Movies: iFilm 2. · Ref #4497"
  },
  {
    "id": "ch-1283",
    "number": 1283,
    "name": "iFilm Arabic",
    "category": "Peliculas",
    "url": "https://live.presstv.co.uk/hls/ifilmar.m3u8",
    "description": "Canal de la categoría Movies: iFilm Arabic. · Ref #4498"
  },
  {
    "id": "ch-1284",
    "number": 1284,
    "name": "iFilm English",
    "category": "Peliculas",
    "url": "https://live.presstv.co.uk/hls/ifilmen.m3u8",
    "description": "Canal de la categoría Movies: iFilm English. · Ref #4499"
  },
  {
    "id": "ch-1285",
    "number": 1285,
    "name": "iFilm Persian (1080p)",
    "category": "Peliculas",
    "url": "https://ncdn.telewebion.ir/ifilm/live/playlist.m3u8",
    "description": "Canal de la categoría Movies: iFilm Persian (1080p). · Ref #4500"
  },
  {
    "id": "ch-1286",
    "number": 1286,
    "name": "iHypnosis TV (360p)",
    "category": "Investigacion",
    "url": "https://tv.ihypnosis.org.uk/live/index.m3u8",
    "description": "Canal de la categoría Education;Lifestyle;Music;Relax: iHypnosis TV (360p). · Ref #4504"
  },
  {
    "id": "ch-1287",
    "number": 1287,
    "name": "ILCE Canal 15 Summa Saberes (720p)",
    "category": "Investigacion",
    "url": "https://live-ilce.ovp-vivaro.digital/ovp-origin-abr/ngrp:6359ef999f3fb_all/playlist.m3u8",
    "description": "Canal de la categoría Education: ILCE Canal 15 Summa Saberes (720p). · Ref #4509"
  },
  {
    "id": "ch-1288",
    "number": 1288,
    "name": "Illusion+ (576p)",
    "category": "Peliculas",
    "url": "http://176.118.197.101/Illuzion+/index.m3u8",
    "description": "Canal de la categoría Movies: Illusion+ (576p). · Ref #4511"
  },
  {
    "id": "ch-1289",
    "number": 1289,
    "name": "Ilm va Tabiat (1080p)",
    "category": "Investigacion",
    "url": "https://live.teleradiocom.tj/15/3m.m3u8",
    "description": "Canal de la categoría Science: Ilm va Tabiat (1080p). · Ref #4512"
  },
  {
    "id": "ch-1290",
    "number": 1290,
    "name": "Imagen Universal TV",
    "category": "Peliculas",
    "url": "https://imagenuniversaltv.net:3771/live/iutvlive.m3u8",
    "description": "Canal de la categoría General: Imagen Universal TV. · Ref #4516"
  },
  {
    "id": "ch-1291",
    "number": 1291,
    "name": "Imai TV (576i)",
    "category": "Investigacion",
    "url": "https://jalworldiptv.vercel.app/iptv/imaitv/playlist.m3u8",
    "description": "Canal de la categoría Culture: Imai TV (576i). · Ref #4517"
  },
  {
    "id": "ch-1292",
    "number": 1292,
    "name": "Impossible Quiz Show (1080p)",
    "category": "Peliculas",
    "url": "https://bbc-impossible-1-us.roku.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Impossible Quiz Show (1080p). · Ref #4538"
  },
  {
    "id": "ch-1293",
    "number": 1293,
    "name": "Inazuma Eleven",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-632c6df43d2bc5000751f621.m3u8",
    "description": "Canal de la categoría Kids;Series: Inazuma Eleven. · Ref #4542"
  },
  {
    "id": "ch-1294",
    "number": 1294,
    "name": "Indigenous TV (720p)",
    "category": "Investigacion",
    "url": "http://streamipcf.akamaized.net/live/_definst_/smil:liveabr.smil/playlist.m3u8",
    "description": "Canal de la categoría Culture: Indigenous TV (720p). · Ref #4561"
  },
  {
    "id": "ch-1295",
    "number": 1295,
    "name": "Indiyskoye Kino (576p)",
    "category": "Peliculas",
    "url": "http://188.113.190.12/329/index.m3u8",
    "description": "Canal de la categoría Movies: Indiyskoye Kino (576p). · Ref #4562"
  },
  {
    "id": "ch-1296",
    "number": 1296,
    "name": "Indywood TV (720p)",
    "category": "Peliculas",
    "url": "https://43wrzjnpqoxe-hls-live.wmncdn.net/indywood/indywoodtv/index.m3u8",
    "description": "Canal de la categoría Movies;News: Indywood TV (720p). · Ref #4565"
  },
  {
    "id": "ch-1297",
    "number": 1297,
    "name": "Ink Master",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-60807fd5db701400078219c2.m3u8",
    "description": "Canal de la categoría Documentary: Ink Master. · Ref #4578"
  },
  {
    "id": "ch-1298",
    "number": 1298,
    "name": "Ink Master CA",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-655f2d713944b60008bc7e90.m3u8",
    "description": "Canal de la categoría Documentary: Ink Master CA. · Ref #4579"
  },
  {
    "id": "ch-1299",
    "number": 1299,
    "name": "Inside Crime (1080p)",
    "category": "Peliculas",
    "url": "https://aenetworks-insidecrime-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Inside Crime (1080p). · Ref #4582"
  },
  {
    "id": "ch-1300",
    "number": 1300,
    "name": "Instant Saga",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60549e98061b5f000776866a.m3u8",
    "description": "Canal de la categoría Series: Instant Saga. · Ref #4584"
  },
  {
    "id": "ch-1301",
    "number": 1301,
    "name": "Inter TV (Italy) (1080p)",
    "category": "Deportes",
    "url": "https://d3k8wzt41aflvx.cloudfront.net/INTERTV/Live.m3u8",
    "description": "Canal de la categoría Sports: Inter TV (Italy) (1080p). · Ref #4587"
  },
  {
    "id": "ch-1302",
    "number": 1302,
    "name": "Inter TV (Venezuela) (1080p)",
    "category": "LatinosVariedades",
    "url": "https://streamtv.intervenhosting.net:3439/hybrid/play.m3u8",
    "description": "Canal de la categoría Entertainment: Inter TV (Venezuela) (1080p). · Ref #4588"
  },
  {
    "id": "ch-1303",
    "number": 1303,
    "name": "Inti TV (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://5e2f36bc1c433.streamlock.net/inti/inti-network.stream/.m3u8",
    "description": "Canal de la categoría Education: Inti TV (1080p) [Not 24/7]. · Ref #4595"
  },
  {
    "id": "ch-1304",
    "number": 1304,
    "name": "Into Crime (1080p)",
    "category": "Investigacion",
    "url": "https://amg00711-zylo-amg00711c10-rakuten-fr-6731.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Into Crime (1080p). · Ref #4596"
  },
  {
    "id": "ch-1305",
    "number": 1305,
    "name": "InTrouble (1080p)",
    "category": "Deportes",
    "url": "https://amg00861-amg00861c6-stirr-us-8229.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Auto;Outdoor;Sports: InTrouble (1080p). · Ref #4599"
  },
  {
    "id": "ch-1306",
    "number": 1306,
    "name": "Investiga",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dcde27ffae9520009c0c75a.m3u8",
    "description": "Canal de la categoría Series: Investiga. · Ref #4603"
  },
  {
    "id": "ch-1307",
    "number": 1307,
    "name": "Investiga US",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5cf96b8f4f1ca3f0629f4bf1.m3u8",
    "description": "Canal de la categoría Series: Investiga US. · Ref #4604"
  },
  {
    "id": "ch-1308",
    "number": 1308,
    "name": "Investigation by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6683cd2fca74680008772545.m3u8",
    "description": "Canal de la categoría Series: Investigation by Pluto TV. · Ref #4605"
  },
  {
    "id": "ch-1309",
    "number": 1309,
    "name": "Investigation Discovery (Brazil) (720p)",
    "category": "Investigacion",
    "url": "https://streaming.sattvgo.com.br/ID_HD/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Investigation Discovery (Brazil) (720p). · Ref #4606"
  },
  {
    "id": "ch-1310",
    "number": 1310,
    "name": "Investigation Discovery (France)",
    "category": "Investigacion",
    "url": "http://192.99.186.30/stream/81/index.m3u8",
    "description": "Canal de la categoría Documentary: Investigation Discovery (France). · Ref #4608"
  },
  {
    "id": "ch-1311",
    "number": 1311,
    "name": "Investigation Discovery (Hungary)",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/id_hun/index.m3u8",
    "description": "Canal de la categoría Documentary: Investigation Discovery (Hungary). · Ref #4609"
  },
  {
    "id": "ch-1312",
    "number": 1312,
    "name": "Investigation Discovery (Sweden)",
    "category": "Investigacion",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=4202971985",
    "description": "Canal de la categoría Documentary: Investigation Discovery (Sweden). · Ref #4610"
  },
  {
    "id": "ch-1313",
    "number": 1313,
    "name": "Investigation Discovery Europe (720p)",
    "category": "Investigacion",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/discovery_idx/index.m3u8",
    "description": "Canal de la categoría Documentary: Investigation Discovery Europe (720p). · Ref #4612"
  },
  {
    "id": "ch-1314",
    "number": 1314,
    "name": "Investigation Discovery Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://38.250.174.39:8199/play/a03f/index.m3u8",
    "description": "Canal de la categoría Documentary: Investigation Discovery Latin America (1080p). · Ref #4613"
  },
  {
    "id": "ch-1315",
    "number": 1315,
    "name": "Investigation Discovery Latin America South",
    "category": "Investigacion",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/41.m3u8",
    "description": "Canal de la categoría Documentary: Investigation Discovery Latin America South. · Ref #4614"
  },
  {
    "id": "ch-1316",
    "number": 1316,
    "name": "INWILD (1080p)",
    "category": "Investigacion",
    "url": "https://amg00861-terninternation-inwild-samsunguk-w5wic.amagi.tv/playlist/amg00861-terninternation-inwild-samsunguk/playlist.m3u8",
    "description": "Canal de la categoría Documentary: INWILD (1080p). · Ref #4615"
  },
  {
    "id": "ch-1317",
    "number": 1317,
    "name": "InWonder (1080p)",
    "category": "Investigacion",
    "url": "https://amg00861-terninternation-inwonder-samsungau-1k63k.amagi.tv/playlist/amg00861-terninternation-inwonder-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Science: InWonder (1080p). · Ref #4616"
  },
  {
    "id": "ch-1318",
    "number": 1318,
    "name": "IRIB 3 (1082p)",
    "category": "Deportes",
    "url": "https://ncdn.telewebion.ir/tv3/live/playlist.m3u8",
    "description": "Canal de la categoría Sports: IRIB 3 (1082p). · Ref #4638"
  },
  {
    "id": "ch-1319",
    "number": 1319,
    "name": "IRIB 4 (576p)",
    "category": "Investigacion",
    "url": "https://ncdn.telewebion.ir/tv4/live/playlist.m3u8",
    "description": "Canal de la categoría Culture: IRIB 4 (576p). · Ref #4639"
  },
  {
    "id": "ch-1320",
    "number": 1320,
    "name": "IRIB Omid (1080p)",
    "category": "Infantiles",
    "url": "https://ncdn.telewebion.ir/omid/live/playlist.m3u8",
    "description": "Canal de la categoría Kids: IRIB Omid (1080p). · Ref #4641"
  },
  {
    "id": "ch-1321",
    "number": 1321,
    "name": "Iron Chef",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-682b385876963fba9abf0f26.m3u8",
    "description": "Canal de la categoría Series: Iron Chef. · Ref #4648"
  },
  {
    "id": "ch-1322",
    "number": 1322,
    "name": "Ishtar TV SD (1080p)",
    "category": "Investigacion",
    "url": "https://stream.ishtartv.com/live/iShtarHD/playlist.m3u8",
    "description": "Canal de la categoría Culture;Music;Religious: Ishtar TV SD (1080p). · Ref #4655"
  },
  {
    "id": "ch-1323",
    "number": 1323,
    "name": "Istoriya (576p)",
    "category": "Investigacion",
    "url": "https://fs.uplink.kz/istoriya/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Documentary: Istoriya (576p). · Ref #4664"
  },
  {
    "id": "ch-1324",
    "number": 1324,
    "name": "iSTUFF (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://relay2.cdn.fem-net.de/hls/loop/istuff_live/istuff_live-720p.m3u8",
    "description": "Canal de la categoría Education: iSTUFF (720p) [Not 24/7]. · Ref #4665"
  },
  {
    "id": "ch-1325",
    "number": 1325,
    "name": "ISTV (Brazil) (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://stmv1.srvstm.com/sistema7933/sistema7933/playlist.m3u8",
    "description": "Canal de la categoría Education: ISTV (Brazil) (720p) [Not 24/7]. · Ref #4666"
  },
  {
    "id": "ch-1326",
    "number": 1326,
    "name": "Itage TV (480p)",
    "category": "Peliculas",
    "url": "https://viewmedia7219.bozztv.com/wmedia/viewmedia100/web_011/Stream/playlist.m3u8",
    "description": "Canal de la categoría Movies: Itage TV (480p). · Ref #4670"
  },
  {
    "id": "ch-1327",
    "number": 1327,
    "name": "Italiana (1080p)",
    "category": "Investigacion",
    "url": "https://d3k8wzt41aflvx.cloudfront.net/RAIScuola/Live.m3u8",
    "description": "Canal de la categoría Documentary: Italiana (1080p). · Ref #4677"
  },
  {
    "id": "ch-1328",
    "number": 1328,
    "name": "ITV Deportes (720p)",
    "category": "Deportes",
    "url": "https://thm-it-roku.otteravision.com/thm/it/it.m3u8",
    "description": "Canal de la categoría Entertainment;Sports: ITV Deportes (720p). · Ref #4686"
  },
  {
    "id": "ch-1329",
    "number": 1329,
    "name": "Iunior TV (1080p)",
    "category": "Infantiles",
    "url": "https://5f22d76e220e1.streamlock.net/iuniortv/iuniortv/chunklist_w774879328.m3u8",
    "description": "Canal de la categoría Kids: Iunior TV (1080p). · Ref #4692"
  },
  {
    "id": "ch-1330",
    "number": 1330,
    "name": "JAG",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66a105f4a79dea0008aa5e0f.m3u8",
    "description": "Canal de la categoría Series: JAG. · Ref #4702"
  },
  {
    "id": "ch-1331",
    "number": 1331,
    "name": "Jalisco TV (720p)",
    "category": "Investigacion",
    "url": "https://video0.rogohosting.com:19360/sisjalisciense/sisjalisciense.m3u8",
    "description": "Canal de la categoría Culture;Education: Jalisco TV (720p). · Ref #4708"
  },
  {
    "id": "ch-1332",
    "number": 1332,
    "name": "JapanimTV (1080p)",
    "category": "Infantiles",
    "url": "https://foxkidstv.be:3369/stream/play.m3u8",
    "description": "Canal de la categoría Animation;Kids: JapanimTV (1080p). · Ref #4718"
  },
  {
    "id": "ch-1333",
    "number": 1333,
    "name": "JeemTV (1080p)",
    "category": "Infantiles",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_jeem_hd/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: JeemTV (1080p). · Ref #4731"
  },
  {
    "id": "ch-1334",
    "number": 1334,
    "name": "Jersey Shore",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-609bfa51fbecc1000733152e.m3u8",
    "description": "Canal de la categoría Series: Jersey Shore. · Ref #4738"
  },
  {
    "id": "ch-1335",
    "number": 1335,
    "name": "Jewish Life Television (1080p)",
    "category": "Investigacion",
    "url": "https://jlt-jltv-strimm.otteravision.com/jlt/jltv/jltv.m3u8",
    "description": "Canal de la categoría Culture;Religious: Jewish Life Television (1080p). · Ref #4744"
  },
  {
    "id": "ch-1336",
    "number": 1336,
    "name": "Jiangsu Educational Channel (576p)",
    "category": "Investigacion",
    "url": "http://223.110.245.151/ott.js.chinamobile.com/PLTV/3/224/3221225923/index.m3u8",
    "description": "Canal de la categoría Education: Jiangsu Educational Channel (576p). · Ref #4747"
  },
  {
    "id": "ch-1337",
    "number": 1337,
    "name": "Jiangsu Movie Channel (576p)",
    "category": "Peliculas",
    "url": "http://223.110.243.134/PLTV/4/224/3221225937/index.m3u8",
    "description": "Canal de la categoría Movies: Jiangsu Movie Channel (576p). · Ref #4748"
  },
  {
    "id": "ch-1338",
    "number": 1338,
    "name": "Jiangsu Sports & Leisure Channel (576p)",
    "category": "Deportes",
    "url": "http://183.207.248.71/gitv/live1/G_JSTY/G_JSTY",
    "description": "Canal de la categoría Sports: Jiangsu Sports & Leisure Channel (576p). · Ref #4751"
  },
  {
    "id": "ch-1339",
    "number": 1339,
    "name": "Jiangxi Children's Channel",
    "category": "Infantiles",
    "url": "https://play-live-hls.jxtvcn.com.cn/live-city/tv_jxtv6.m3u8",
    "description": "Canal de la categoría Animation;Kids: Jiangxi Children's Channel. · Ref #4753"
  },
  {
    "id": "ch-1340",
    "number": 1340,
    "name": "Jiangxi Movie Channel",
    "category": "Peliculas",
    "url": "https://play-live-hls.jxtvcn.com.cn/live-city/tv_jxtv4.m3u8",
    "description": "Canal de la categoría Movies: Jiangxi Movie Channel. · Ref #4756"
  },
  {
    "id": "ch-1341",
    "number": 1341,
    "name": "Jilin Movie Channel",
    "category": "Peliculas",
    "url": "https://lsfb.avap.jilintv.cn/zqvk7vpj/channel/906341e6f19b4c4bacdc89941eb85d12/index.m3u8",
    "description": "Canal de la categoría Movies: Jilin Movie Channel. · Ref #4764"
  },
  {
    "id": "ch-1342",
    "number": 1342,
    "name": "Jilin Rural Channel",
    "category": "Investigacion",
    "url": "https://lsfb.avap.jilintv.cn/zqvk7vpj/channel/3ffc4824dce54b92be185555923ce382/index.m3u8",
    "description": "Canal de la categoría Education;Lifestyle;Science: Jilin Rural Channel. · Ref #4765"
  },
  {
    "id": "ch-1343",
    "number": 1343,
    "name": "JimJam",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/jim_jam_hun/index.m3u8",
    "description": "Canal de la categoría Kids: JimJam. · Ref #4768"
  },
  {
    "id": "ch-1344",
    "number": 1344,
    "name": "JimJam Europe (720p)",
    "category": "Infantiles",
    "url": "http://212.5.144.156:8080/jimjam/index.m3u8",
    "description": "Canal de la categoría Kids: JimJam Europe (720p). · Ref #4769"
  },
  {
    "id": "ch-1345",
    "number": 1345,
    "name": "Jin TV",
    "category": "Investigacion",
    "url": "https://live.jintv.org/medialive/jintv.m3u8",
    "description": "Canal de la categoría Culture: Jin TV. · Ref #4770"
  },
  {
    "id": "ch-1346",
    "number": 1346,
    "name": "Johnny Carson TV (720p)",
    "category": "Peliculas",
    "url": "https://vizioaaaa-johnnycarson-vizio-8fyqr.amagi.tv/playlist/vizioAAAA-johnnycarson-vizio/playlist.m3u8",
    "description": "Canal de la categoría Series: Johnny Carson TV (720p). · Ref #4784"
  },
  {
    "id": "ch-1347",
    "number": 1347,
    "name": "Jornada nas Estrelas: A Nova Geracao",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69162ad79505d0f3b1ebf07d.m3u8",
    "description": "Canal de la categoría Series: Jornada nas Estrelas: A Nova Geracao. · Ref #4796"
  },
  {
    "id": "ch-1348",
    "number": 1348,
    "name": "Jornada nas Estrelas: Deep Space Nine",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69162af591700f4c4c135c95.m3u8",
    "description": "Canal de la categoría Series: Jornada nas Estrelas: Deep Space Nine. · Ref #4797"
  },
  {
    "id": "ch-1349",
    "number": 1349,
    "name": "Jornada nas Estrelas: Voyager",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69162b1ef189e235142b17ab.m3u8",
    "description": "Canal de la categoría Series: Jornada nas Estrelas: Voyager. · Ref #4798"
  },
  {
    "id": "ch-1350",
    "number": 1350,
    "name": "JTBS Classic",
    "category": "Investigacion",
    "url": "https://jtbsclassic.dpdns.org/live.m3u8",
    "description": "Canal de la categoría Culture;Religious: JTBS Classic. · Ref #4806"
  },
  {
    "id": "ch-1351",
    "number": 1351,
    "name": "Judge Judy (Sweden)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6380c4ab81c8d2000790fbf3.m3u8",
    "description": "Canal de la categoría Series: Judge Judy (Sweden). · Ref #4816"
  },
  {
    "id": "ch-1352",
    "number": 1352,
    "name": "Judge Judy (Sweden) DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6380c36389eccc000858c50f.m3u8",
    "description": "Canal de la categoría Series: Judge Judy (Sweden) DK. · Ref #4817"
  },
  {
    "id": "ch-1353",
    "number": 1353,
    "name": "Judge Judy (Sweden) NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6380c428dd0f47000799907c.m3u8",
    "description": "Canal de la categoría Series: Judge Judy (Sweden) NO. · Ref #4818"
  },
  {
    "id": "ch-1354",
    "number": 1354,
    "name": "Judge Nosey (1080p)",
    "category": "Peliculas",
    "url": "https://amg00514-noseybaxterllc-realnosey-cineverse-tqbpv.amagi.tv/playlist/amg00514-noseybaxterllc-realnosey-cineverse/playlist.m3u8",
    "description": "Canal de la categoría Series: Judge Nosey (1080p). · Ref #4819"
  },
  {
    "id": "ch-1355",
    "number": 1355,
    "name": "Junior (720p)",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/junior/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Junior (720p). · Ref #4821"
  },
  {
    "id": "ch-1356",
    "number": 1356,
    "name": "Junior Technologia TV (1080p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://streamunoapp.com:3616/live/juniorrodrigueztvlive.m3u8",
    "description": "Canal de la categoría General: Junior Technologia TV (1080p) [Not 24/7]. · Ref #4822"
  },
  {
    "id": "ch-1357",
    "number": 1357,
    "name": "Juntos TV (Chile) (720p)",
    "category": "LatinosVariedades",
    "url": "https://video.juntostvchile.cl:8879/hls/web-jntv.m3u8",
    "description": "Canal de la categoría General: Juntos TV (Chile) (720p). · Ref #4823"
  },
  {
    "id": "ch-1358",
    "number": 1358,
    "name": "Juntos TV (Peru) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/juntos_tv.stream/playlist.m3u8",
    "description": "Canal de la categoría General: Juntos TV (Peru) (1080p). · Ref #4824"
  },
  {
    "id": "ch-1359",
    "number": 1359,
    "name": "Jus Hindi (1080p)",
    "category": "Investigacion",
    "url": "http://103.154.3.101:5001/live/960.m3u8",
    "description": "Canal de la categoría Culture: Jus Hindi (1080p). · Ref #4825"
  },
  {
    "id": "ch-1360",
    "number": 1360,
    "name": "Jus One (1080p)",
    "category": "Investigacion",
    "url": "http://103.154.3.101:5001/live/961.m3u8",
    "description": "Canal de la categoría Culture: Jus One (1080p). · Ref #4826"
  },
  {
    "id": "ch-1361",
    "number": 1361,
    "name": "Jus Punjabi (1080p)",
    "category": "Investigacion",
    "url": "http://103.154.3.101:5001/live/959.m3u8",
    "description": "Canal de la categoría Culture: Jus Punjabi (1080p). · Ref #4827"
  },
  {
    "id": "ch-1362",
    "number": 1362,
    "name": "K19",
    "category": "Deportes",
    "url": "https://1853185335.rsc.cdn77.org/K192/tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: K19. · Ref #4836"
  },
  {
    "id": "ch-1363",
    "number": 1363,
    "name": "Kabaddi 24x7 (720p)",
    "category": "Deportes",
    "url": "https://samitaorigin.tangotv.in/KABADDI24X7/SAMITAORIGIN/index.m3u8",
    "description": "Canal de la categoría Sports: Kabaddi 24x7 (720p). · Ref #4844"
  },
  {
    "id": "ch-1364",
    "number": 1364,
    "name": "kabel eins Doku (720p)",
    "category": "Investigacion",
    "url": "https://wer.hopslan.com/dokuX/index.m3u8",
    "description": "Canal de la categoría Documentary: kabel eins Doku (720p). · Ref #4847"
  },
  {
    "id": "ch-1365",
    "number": 1365,
    "name": "Kairali We (576p)",
    "category": "Peliculas",
    "url": "https://mumt01.tangotv.in/O5aw8Zn3WETV/index.m3u8",
    "description": "Canal de la categoría Movies: Kairali We (576p). · Ref #4853"
  },
  {
    "id": "ch-1366",
    "number": 1366,
    "name": "Kajou TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://video1.getstreamhosting.com:1936/8055/8055/playlist.m3u8",
    "description": "Canal de la categoría Culture: Kajou TV (720p) [Not 24/7]. · Ref #4854"
  },
  {
    "id": "ch-1367",
    "number": 1367,
    "name": "Kalsan TV (576p)",
    "category": "Investigacion",
    "url": "https://ap02.iqplay.tv:8082/iqb8002/ka1s0n/playlist.m3u8",
    "description": "Canal de la categoría Culture: Kalsan TV (576p). · Ref #4862"
  },
  {
    "id": "ch-1368",
    "number": 1368,
    "name": "Kan Educational",
    "category": "Investigacion",
    "url": "https://kancdn.medonecdn.net/livehls/oil/kancdn-live/live/kan_edu/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Education: Kan Educational. · Ref #4866"
  },
  {
    "id": "ch-1369",
    "number": 1369,
    "name": "Karbala Documentary",
    "category": "Investigacion",
    "url": "https://ktvlive.online/stream/hls/ch3.m3u8",
    "description": "Canal de la categoría Documentary;Religious: Karbala Documentary. · Ref #4907"
  },
  {
    "id": "ch-1370",
    "number": 1370,
    "name": "Kartoon Channel! (1080p)",
    "category": "Infantiles",
    "url": "https://lightning-fnf-samsungaus.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Kartoon Channel! (1080p). · Ref #4911"
  },
  {
    "id": "ch-1371",
    "number": 1371,
    "name": "KBEV (1080p)",
    "category": "Investigacion",
    "url": "https://s3-us-west-2.amazonaws.com/beverly-hills-high-school.castus-vod/live/ch1/video.m3u8",
    "description": "Canal de la categoría Education: KBEV (1080p). · Ref #4925"
  },
  {
    "id": "ch-1372",
    "number": 1372,
    "name": "KCAT (1080p)",
    "category": "Investigacion",
    "url": "https://reflect-kcat-live.cablecast.tv/live-2/live/live.m3u8",
    "description": "Canal de la categoría Education: KCAT (1080p). · Ref #4932"
  },
  {
    "id": "ch-1373",
    "number": 1373,
    "name": "KCM",
    "category": "Peliculas",
    "url": "https://cdn-apse1-prod.tsv2.amagi.tv/linear/amg02159-kcglobalmediasi-kcm-asia-hls-sooka-sooka/playlist.m3u8",
    "description": "Canal de la categoría Entertainment;Movies: KCM. · Ref #4933"
  },
  {
    "id": "ch-1374",
    "number": 1374,
    "name": "Kemet TV",
    "category": "Investigacion",
    "url": "https://kemettv.cm/memfs/4e7fb105-9f92-4e8d-a7cd-09923f17a577.m3u8",
    "description": "Canal de la categoría Culture: Kemet TV. · Ref #4939"
  },
  {
    "id": "ch-1375",
    "number": 1375,
    "name": "Kenan & Kel",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5fcea93ffcf94500071c4b2f.m3u8",
    "description": "Canal de la categoría Series: Kenan & Kel. · Ref #4941"
  },
  {
    "id": "ch-1376",
    "number": 1376,
    "name": "Kenan & Kel BR",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ffcc5130fd98c0007f2e216.m3u8",
    "description": "Canal de la categoría Series: Kenan & Kel BR. · Ref #4942"
  },
  {
    "id": "ch-1377",
    "number": 1377,
    "name": "Ketchup TV (720p)",
    "category": "Infantiles",
    "url": "https://stream.ads.ottera.tv/playlist.m3u8?network_id=13171",
    "description": "Canal de la categoría Kids: Ketchup TV (720p). · Ref #4952"
  },
  {
    "id": "ch-1378",
    "number": 1378,
    "name": "KHL (720p)",
    "category": "Deportes",
    "url": "http://31.148.48.15/KHL_TV/index.m3u8",
    "description": "Canal de la categoría Sports: KHL (720p). · Ref #4964"
  },
  {
    "id": "ch-1379",
    "number": 1379,
    "name": "Khushboo Bangla (720p)",
    "category": "Peliculas",
    "url": "https://cdn.pishow.tv/ott/live/1473/master.m3u8",
    "description": "Canal de la categoría Entertainment: Khushboo Bangla (720p). · Ref #4967"
  },
  {
    "id": "ch-1380",
    "number": 1380,
    "name": "Kidoodle.TV (1080p)",
    "category": "Infantiles",
    "url": "https://amg07653-apmc-amg07653c9-samsung-us-8740.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Kidoodle.TV (1080p). · Ref #4969"
  },
  {
    "id": "ch-1381",
    "number": 1381,
    "name": "Kids Movie Club",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5db0ad56edc89300090d2ebb.m3u8",
    "description": "Canal de la categoría Kids;Movies: Kids Movie Club. · Ref #4970"
  },
  {
    "id": "ch-1382",
    "number": 1382,
    "name": "Kids TV",
    "category": "Infantiles",
    "url": "http://origin5.mediacdn.ru/live/kidstv/index.m3u8",
    "description": "Canal de la categoría Kids: Kids TV. · Ref #4971"
  },
  {
    "id": "ch-1383",
    "number": 1383,
    "name": "Kids Zone (720p)",
    "category": "Infantiles",
    "url": "http://103.250.28.74:8000/play/a04m/index.m3u8",
    "description": "Canal de la categoría Kids: Kids Zone (720p). · Ref #4972"
  },
  {
    "id": "ch-1384",
    "number": 1384,
    "name": "KidsFlix (1080p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=50",
    "description": "Canal de la categoría Kids;Movies: KidsFlix (1080p) [Not 24/7]. · Ref #4973"
  },
  {
    "id": "ch-1385",
    "number": 1385,
    "name": "KIIO-LD 10.1",
    "category": "Investigacion",
    "url": "http://livestream.usatv.com/hls/master-iUSATVLIVENET.m3u8",
    "description": "Canal de la categoría Culture: KIIO-LD 10.1. · Ref #4975"
  },
  {
    "id": "ch-1386",
    "number": 1386,
    "name": "KIIO-LD 10.4 (480p)",
    "category": "Investigacion",
    "url": "https://streamer1.connectto.com/AABC_WEB_1201/index.m3u8",
    "description": "Canal de la categoría Culture: KIIO-LD 10.4 (480p). · Ref #4976"
  },
  {
    "id": "ch-1387",
    "number": 1387,
    "name": "KiKA (1080p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://kikahls.akamaized.net/hls/live/2022690/livetvkika_ww/master.m3u8",
    "description": "Canal de la categoría Kids: KiKA (1080p) [Not 24/7]. · Ref #4977"
  },
  {
    "id": "ch-1388",
    "number": 1388,
    "name": "KiKA HD",
    "category": "Infantiles",
    "url": "https://dash4.antik.sk/live/test_kika_tizen/playlist.m3u8",
    "description": "Canal de la categoría Kids: KiKA HD. · Ref #4978"
  },
  {
    "id": "ch-1389",
    "number": 1389,
    "name": "Kineko (1080p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Kineko_HD/index.m3u8",
    "description": "Canal de la categoría Movies: Kineko (1080p). · Ref #4981"
  },
  {
    "id": "ch-1390",
    "number": 1390,
    "name": "Kino 1 [Not 24/7]",
    "category": "Peliculas",
    "url": "http://kino-1.catcast.tv/content/38617/index.m3u8",
    "description": "Canal de la categoría Movies: Kino 1 [Not 24/7]. · Ref #4984"
  },
  {
    "id": "ch-1391",
    "number": 1391,
    "name": "Kino 24 (720p)",
    "category": "Peliculas",
    "url": "http://sirius.greenhosting.ru/Kino24Ru/video.m3u8",
    "description": "Canal de la categoría Movies: Kino 24 (720p). · Ref #4985"
  },
  {
    "id": "ch-1392",
    "number": 1392,
    "name": "Kino Barrandov",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/test_kino_barrandov_sd_hevc50/playlist.m3u8",
    "description": "Canal de la categoría Movies: Kino Barrandov. · Ref #4986"
  },
  {
    "id": "ch-1393",
    "number": 1393,
    "name": "Kino Nova",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a041",
    "description": "Canal de la categoría Movies: Kino Nova. · Ref #4987"
  },
  {
    "id": "ch-1394",
    "number": 1394,
    "name": "Kino TV (720p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Kino_TV_HD/index.m3u8",
    "description": "Canal de la categoría Movies: Kino TV (720p). · Ref #4988"
  },
  {
    "id": "ch-1395",
    "number": 1395,
    "name": "Kino TV HD (1080p)",
    "category": "Peliculas",
    "url": "http://176.118.197.101/KinoTvHD/playlist.m3u8",
    "description": "Canal de la categoría Movies: Kino TV HD (1080p). · Ref #4989"
  },
  {
    "id": "ch-1396",
    "number": 1396,
    "name": "KinoBoevik (1080p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/kinoboevik/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: KinoBoevik (1080p). · Ref #4990"
  },
  {
    "id": "ch-1397",
    "number": 1397,
    "name": "KinoHit (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/kinohit/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: KinoHit (576p). · Ref #4991"
  },
  {
    "id": "ch-1398",
    "number": 1398,
    "name": "Kinoman (576p)",
    "category": "Peliculas",
    "url": "http://185.121.1.163:8083/Kinoman/index.m3u8",
    "description": "Canal de la categoría Movies: Kinoman (576p). · Ref #4993"
  },
  {
    "id": "ch-1399",
    "number": 1399,
    "name": "Kinomix (576p)",
    "category": "Peliculas",
    "url": "http://93.170.254.17/Kinomiks/index.m3u8",
    "description": "Canal de la categoría Movies: Kinomix (576p). · Ref #4994"
  },
  {
    "id": "ch-1400",
    "number": 1400,
    "name": "Kinopokaz (576p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Kinopokaz/index.m3u8",
    "description": "Canal de la categoría Movies: Kinopokaz (576p). · Ref #4995"
  },
  {
    "id": "ch-1401",
    "number": 1401,
    "name": "Kinopremyera (1080p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/kinopremiera_hd/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Kinopremyera (1080p). · Ref #4996"
  },
  {
    "id": "ch-1402",
    "number": 1402,
    "name": "KinoSat (576p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Kineko/index.m3u8",
    "description": "Canal de la categoría Movies: KinoSat (576p). · Ref #4997"
  },
  {
    "id": "ch-1403",
    "number": 1403,
    "name": "Kinosemja (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/kinosemya/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Kinosemja (576p). · Ref #4998"
  },
  {
    "id": "ch-1404",
    "number": 1404,
    "name": "Kinoseriya (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/kinoseria/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Kinoseriya (576p). · Ref #4999"
  },
  {
    "id": "ch-1405",
    "number": 1405,
    "name": "Kinosvidanie (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/kinosvidanie/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Kinosvidanie (576p). · Ref #5000"
  },
  {
    "id": "ch-1406",
    "number": 1406,
    "name": "Kinoteatr (576p)",
    "category": "Peliculas",
    "url": "http://185.121.1.163:8083/Kinoteatr/index.m3u8",
    "description": "Canal de la categoría Movies: Kinoteatr (576p). · Ref #5001"
  },
  {
    "id": "ch-1407",
    "number": 1407,
    "name": "Kinouzhas (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/kinouzhas/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Kinouzhas (576p). · Ref #5002"
  },
  {
    "id": "ch-1408",
    "number": 1408,
    "name": "Kite Victers (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://932y4x26ljv8-hls-live.5centscdn.com/victers/tv.stream/playlist.m3u8",
    "description": "Canal de la categoría Education: Kite Victers (720p) [Not 24/7]. · Ref #5010"
  },
  {
    "id": "ch-1409",
    "number": 1409,
    "name": "Klasik (576p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://178.253.194.105/klasiktv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Klasik (576p) [Not 24/7]. · Ref #5016"
  },
  {
    "id": "ch-1410",
    "number": 1410,
    "name": "KOCT Channel 19 (720p)",
    "category": "Investigacion",
    "url": "https://securestream10.champds.com/LIVE/KOCTCALIVE2/KOCTCALIVE2.m3u8",
    "description": "Canal de la categoría Education: KOCT Channel 19 (720p). · Ref #5031"
  },
  {
    "id": "ch-1411",
    "number": 1411,
    "name": "Kolyokklub",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/kolyokklub_atk/index.m3u8",
    "description": "Canal de la categoría Kids: Kolyokklub. · Ref #5037"
  },
  {
    "id": "ch-1412",
    "number": 1412,
    "name": "Komala TV",
    "category": "Investigacion",
    "url": "https://komhls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Culture: Komala TV. · Ref #5038"
  },
  {
    "id": "ch-1413",
    "number": 1413,
    "name": "Komsan TV [Not 24/7]",
    "category": "Peliculas",
    "url": "http://tv.cootel.com.kh:8077/streams/d/Komsan/playlist.m3u8",
    "description": "Canal de la categoría Movies: Komsan TV [Not 24/7]. · Ref #5043"
  },
  {
    "id": "ch-1414",
    "number": 1414,
    "name": "Koogi TV (1080p)",
    "category": "Infantiles",
    "url": "https://5d658d7e9f562.streamlock.net/koogi.tv/koogi.smil/playlist.m3u8",
    "description": "Canal de la categoría Kids;Religious: Koogi TV (1080p). · Ref #5048"
  },
  {
    "id": "ch-1415",
    "number": 1415,
    "name": "Kozoom TV (1080p)",
    "category": "Deportes",
    "url": "https://streams2.sofast.tv/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/fdd6f243-f971-4a1a-9510-97ac01d6b37f/manifest.m3u8",
    "description": "Canal de la categoría Sports: Kozoom TV (1080p). · Ref #5055"
  },
  {
    "id": "ch-1416",
    "number": 1416,
    "name": "KRT (1080p)",
    "category": "Investigacion",
    "url": "https://raw.githubusercontent.com/yaskar661-lgtm/stream/refs/heads/main/filbox/krthd.m3u8",
    "description": "Canal de la categoría Culture: KRT (1080p). · Ref #5065"
  },
  {
    "id": "ch-1417",
    "number": 1417,
    "name": "KSA Sports 1 (1080p)",
    "category": "Deportes",
    "url": "https://m3u8-byte.alwaysdata.net/live/9.m3u8",
    "description": "Canal de la categoría Sports: KSA Sports 1 (1080p). · Ref #5066"
  },
  {
    "id": "ch-1418",
    "number": 1418,
    "name": "KSA Sports 2 (1080p)",
    "category": "Deportes",
    "url": "https://m3u8-byte.alwaysdata.net/live/10.m3u8",
    "description": "Canal de la categoría Sports: KSA Sports 2 (1080p). · Ref #5067"
  },
  {
    "id": "ch-1419",
    "number": 1419,
    "name": "KSA Sports 3 (1080p)",
    "category": "Deportes",
    "url": "https://m3u8-byte.alwaysdata.net/live/16.m3u8",
    "description": "Canal de la categoría Sports: KSA Sports 3 (1080p). · Ref #5068"
  },
  {
    "id": "ch-1420",
    "number": 1420,
    "name": "KSA Sports 4 (1080p)",
    "category": "Deportes",
    "url": "https://m3u8-byte.alwaysdata.net/live/17.m3u8",
    "description": "Canal de la categoría Sports: KSA Sports 4 (1080p). · Ref #5069"
  },
  {
    "id": "ch-1421",
    "number": 1421,
    "name": "Kto est kto (576p)",
    "category": "Investigacion",
    "url": "http://31.148.48.15/Kto_est_kto/index.m3u8",
    "description": "Canal de la categoría Education: Kto est kto (576p). · Ref #5077"
  },
  {
    "id": "ch-1422",
    "number": 1422,
    "name": "KTV 2 (1080p)",
    "category": "Investigacion",
    "url": "https://kwtktv2ta.cdn.mangomolo.com/ktv2/smil:ktv2.stream.smil/chunklist.m3u8",
    "description": "Canal de la categoría Culture;News: KTV 2 (1080p). · Ref #5080"
  },
  {
    "id": "ch-1423",
    "number": 1423,
    "name": "KTV Arabe (1080p)",
    "category": "Investigacion",
    "url": "https://kwtktvata.cdn.mangomolo.com/ktva/smil:tktva.stream.smil/chunklist.m3u8",
    "description": "Canal de la categoría Culture: KTV Arabe (1080p). · Ref #5086"
  },
  {
    "id": "ch-1424",
    "number": 1424,
    "name": "KTV Sport (1080p)",
    "category": "Deportes",
    "url": "https://kwtspta.cdn.mangomolo.com/sp/smil:sp.stream.smil/chunklist.m3u8",
    "description": "Canal de la categoría Sports: KTV Sport (1080p). · Ref #5090"
  },
  {
    "id": "ch-1425",
    "number": 1425,
    "name": "KTV Sport Plus (1080p)",
    "category": "Deportes",
    "url": "https://kwtsplta.cdn.mangomolo.com/spl/smil:spl.stream.smil/chunklist.m3u8",
    "description": "Canal de la categoría Sports: KTV Sport Plus (1080p). · Ref #5091"
  },
  {
    "id": "ch-1426",
    "number": 1426,
    "name": "KulturMD (1080p)",
    "category": "Investigacion",
    "url": "http://58bd5b7a98e04.streamlock.net/medienasa-live/kulturmd_high/playlist.m3u8",
    "description": "Canal de la categoría Culture: KulturMD (1080p). · Ref #5095"
  },
  {
    "id": "ch-1427",
    "number": 1427,
    "name": "Kuriakos Cine (1080p)",
    "category": "Peliculas",
    "url": "https://w2.manasat.com/kcine/smil:kcine.smil/playlist.m3u8",
    "description": "Canal de la categoría Movies: Kuriakos Cine (1080p). · Ref #5103"
  },
  {
    "id": "ch-1428",
    "number": 1428,
    "name": "Kuriakos Kids (1080p)",
    "category": "Infantiles",
    "url": "https://w2.manasat.com/kkids/smil:kkids.smil/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids;Religious: Kuriakos Kids (1080p). · Ref #5104"
  },
  {
    "id": "ch-1429",
    "number": 1429,
    "name": "L1 (1080p)",
    "category": "Deportes",
    "url": "http://45.4.1.201:8000/play/a1ai/index.m3u8",
    "description": "Canal de la categoría Sports: L1 (1080p). · Ref #5113"
  },
  {
    "id": "ch-1430",
    "number": 1430,
    "name": "L1 Max (1080p)",
    "category": "Deportes",
    "url": "http://190.93.224.42/LIGA-1-MAX/index.m3u8",
    "description": "Canal de la categoría Sports: L1 Max (1080p). · Ref #5114"
  },
  {
    "id": "ch-1431",
    "number": 1431,
    "name": "L'Equipe (1080p)",
    "category": "Deportes",
    "url": "https://dq37unyetkpcz.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-m04j89j7k5gtp/LEquipe_FR.m3u8",
    "description": "Canal de la categoría Sports: L'Equipe (1080p). · Ref #5118"
  },
  {
    "id": "ch-1432",
    "number": 1432,
    "name": "LA36 (1080p)",
    "category": "Investigacion",
    "url": "https://reflect-channel36-la.cablecast.tv/live-3/live/stream-1/live.m3u8",
    "description": "Canal de la categoría Education: LA36 (1080p). · Ref #5130"
  },
  {
    "id": "ch-1433",
    "number": 1433,
    "name": "La Chilena TV",
    "category": "LatinosVariedades",
    "url": "https://vdochile.com:3134/stream/play.m3u8",
    "description": "Canal de la categoría General: La Chilena TV. · Ref #5135"
  },
  {
    "id": "ch-1434",
    "number": 1434,
    "name": "La Rosa de Guadalupe (360p)",
    "category": "Peliculas",
    "url": "https://app.viloud.tv/hls/channel/9c88161fe675b59d4b008c776f033960.m3u8",
    "description": "Canal de la categoría Series: La Rosa de Guadalupe (360p). · Ref #5156"
  },
  {
    "id": "ch-1435",
    "number": 1435,
    "name": "Lacrosse TV (720p)",
    "category": "Deportes",
    "url": "https://a-cdn.klowdtv.com/live2/lsn_720p/playlist.m3u8",
    "description": "Canal de la categoría Sports: Lacrosse TV (720p). · Ref #5174"
  },
  {
    "id": "ch-1436",
    "number": 1436,
    "name": "Lale",
    "category": "Infantiles",
    "url": "https://ext.cdn.nashnet.tv/228.0.0.50/index.m3u8",
    "description": "Canal de la categoría Kids: Lale. · Ref #5184"
  },
  {
    "id": "ch-1437",
    "number": 1437,
    "name": "LAMIL35 TV (720p)",
    "category": "Infantiles",
    "url": "https://vtm2.msinteractiva.com/lamil35/lamil35/playlist.m3u8",
    "description": "Canal de la categoría Animation;Classic;Entertainment: LAMIL35 TV (720p). · Ref #5186"
  },
  {
    "id": "ch-1438",
    "number": 1438,
    "name": "Lanzhou Culture & Tourism Channel",
    "category": "Investigacion",
    "url": "https://liveplus.lzr.com.cn/wlpd/HD/live.m3u8",
    "description": "Canal de la categoría Culture: Lanzhou Culture & Tourism Channel. · Ref #5197"
  },
  {
    "id": "ch-1439",
    "number": 1439,
    "name": "Las Estrellas (1080p)",
    "category": "LatinosVariedades",
    "url": "https://channel01-onlymex.akamaized.net/hls/live/2022749/event01/index.m3u8",
    "description": "Canal de la categoría General: Las Estrellas (1080p). · Ref #5205"
  },
  {
    "id": "ch-1440",
    "number": 1440,
    "name": "Las Estrellas Latin America (1080p)",
    "category": "LatinosVariedades",
    "url": "http://15.204.246.24:8080/LasEstrellasHD/index.m3u8",
    "description": "Canal de la categoría General: Las Estrellas Latin America (1080p). · Ref #5206"
  },
  {
    "id": "ch-1441",
    "number": 1441,
    "name": "Las Tortugas Ninja (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-63dd5d7a4e83e700088fbca8.m3u8",
    "description": "Canal de la categoría Animation: Las Tortugas Ninja (720p). · Ref #5207"
  },
  {
    "id": "ch-1442",
    "number": 1442,
    "name": "Latina (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.93.224.42/LATINA/index.m3u8",
    "description": "Canal de la categoría General: Latina (1080p). · Ref #5212"
  },
  {
    "id": "ch-1443",
    "number": 1443,
    "name": "Latina Clasicos (1080p)",
    "category": "Peliculas",
    "url": "http://45.171.108.253:8888/LATINA/index.m3u8",
    "description": "Canal de la categoría Series: Latina Clasicos (1080p). · Ref #5213"
  },
  {
    "id": "ch-1444",
    "number": 1444,
    "name": "Latina Noticias 24/7 (1080p)",
    "category": "LatinosVariedades",
    "url": "https://dai.google.com/linear/hls/event/oYQGDqEGTmGdHE_fz9oLlg/master.m3u8",
    "description": "Canal de la categoría News: Latina Noticias 24/7 (1080p). · Ref #5214"
  },
  {
    "id": "ch-1445",
    "number": 1445,
    "name": "Latina Podcast (720p)",
    "category": "LatinosVariedades",
    "url": "https://redirector.rudo.video/hls-video/plus226/latina4/latina4.smil/playlist.m3u8",
    "description": "Canal de la categoría General: Latina Podcast (720p). · Ref #5215"
  },
  {
    "id": "ch-1446",
    "number": 1446,
    "name": "Latina TV (1080p)",
    "category": "LatinosVariedades",
    "url": "https://streamtv.latinamedios.com:3413/live/latinatvlive.m3u8",
    "description": "Canal de la categoría General: Latina TV (1080p). · Ref #5216"
  },
  {
    "id": "ch-1447",
    "number": 1447,
    "name": "Latina TV Internacional (720p)",
    "category": "LatinosVariedades",
    "url": "https://5790d294af2dc.streamlock.net/latinatv/latinatv/chunklist.m3u8",
    "description": "Canal de la categoría General: Latina TV Internacional (720p). · Ref #5217"
  },
  {
    "id": "ch-1448",
    "number": 1448,
    "name": "Latino Channel TV (1080p)",
    "category": "LatinosVariedades",
    "url": "https://cdn.vegasplus.us/vegas/latch/playlist.m3u8",
    "description": "Canal de la categoría General: Latino Channel TV (1080p). · Ref #5218"
  },
  {
    "id": "ch-1449",
    "number": 1449,
    "name": "Law & Crime (720p)",
    "category": "Investigacion",
    "url": "https://a-cdn.klowdtv.com/live3/law_720p/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Law & Crime (720p). · Ref #5222"
  },
  {
    "id": "ch-1450",
    "number": 1450,
    "name": "LaXitosa Panama (360p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://stmvideo2.livecastv.com/lax953/lax953/playlist.m3u8",
    "description": "Canal de la categoría Music: LaXitosa Panama (360p) [Not 24/7]. · Ref #5223"
  },
  {
    "id": "ch-1451",
    "number": 1451,
    "name": "Laxmi TV Gujarati (576p)",
    "category": "Peliculas",
    "url": "http://27.124.71.27/Sun_Bangla/index.m3u8",
    "description": "Canal de la categoría Movies: Laxmi TV Gujarati (576p). · Ref #5224"
  },
  {
    "id": "ch-1452",
    "number": 1452,
    "name": "Lazio Style Channel HD (720p)",
    "category": "Deportes",
    "url": "https://distribution.sportitalialive.it/origin/laziostyle_abr/playlist.m3u8",
    "description": "Canal de la categoría Sports: Lazio Style Channel HD (720p). · Ref #5225"
  },
  {
    "id": "ch-1453",
    "number": 1453,
    "name": "Le miracle de l'amour",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60549c238c3f21000753d3e0.m3u8",
    "description": "Canal de la categoría Series: Le miracle de l'amour. · Ref #5237"
  },
  {
    "id": "ch-1454",
    "number": 1454,
    "name": "Le sorelle McLeod",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60a2837f8154ab0007c4dcdf.m3u8",
    "description": "Canal de la categoría Series: Le sorelle McLeod. · Ref #5240"
  },
  {
    "id": "ch-1455",
    "number": 1455,
    "name": "Lego Channel (1080p)",
    "category": "Infantiles",
    "url": "https://dltiqboxjw21d.cloudfront.net/index.m3u8",
    "description": "Canal de la categoría Kids: Lego Channel (1080p). · Ref #5247"
  },
  {
    "id": "ch-1456",
    "number": 1456,
    "name": "LEGO Kids TV",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-60fb01a24795a6000762fe83.m3u8",
    "description": "Canal de la categoría Kids: LEGO Kids TV. · Ref #5248"
  },
  {
    "id": "ch-1457",
    "number": 1457,
    "name": "Leominster TV Educational (720p)",
    "category": "Investigacion",
    "url": "https://livestream.telvue.com/leominster2/f7b44cfafd5c52223d5498196c8a2e7b.sdp/playlist.m3u8",
    "description": "Canal de la categoría Education: Leominster TV Educational (720p). · Ref #5256"
  },
  {
    "id": "ch-1458",
    "number": 1458,
    "name": "Les Annees fac",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60afae68a7fc50000737186d.m3u8",
    "description": "Canal de la categoría Series: Les Annees fac. · Ref #5260"
  },
  {
    "id": "ch-1459",
    "number": 1459,
    "name": "Les filles d'a cote",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60549d97cd7b090007c73314.m3u8",
    "description": "Canal de la categoría Series: Les filles d'a cote. · Ref #5261"
  },
  {
    "id": "ch-1460",
    "number": 1460,
    "name": "Les Nouveaux Detectives",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f8edb6df1ebb800072edf10.m3u8",
    "description": "Canal de la categoría Series: Les Nouveaux Detectives. · Ref #5262"
  },
  {
    "id": "ch-1461",
    "number": 1461,
    "name": "LibelulaChile TV (720p)",
    "category": "LatinosVariedades",
    "url": "https://radio.libelulachile.cl:8443/memfs/cc535559-8b6e-4149-9e93-837d8aeeb91f.m3u8",
    "description": "Canal de la categoría Entertainment;Music: LibelulaChile TV (720p). · Ref #5268"
  },
  {
    "id": "ch-1462",
    "number": 1462,
    "name": "Liceum TV (576p)",
    "category": "Investigacion",
    "url": "http://193.225.32.62:8890/live.m3u8",
    "description": "Canal de la categoría Culture;Education: Liceum TV (576p). · Ref #5272"
  },
  {
    "id": "ch-1463",
    "number": 1463,
    "name": "Lifetime Latin America Mexico (1080p)",
    "category": "LatinosVariedades",
    "url": "https://streaming.onnethn.com/LIFETIME/index.m3u8",
    "description": "Canal de la categoría Entertainment: Lifetime Latin America Mexico (1080p). · Ref #5282"
  },
  {
    "id": "ch-1464",
    "number": 1464,
    "name": "Lifetime Movies (1080p)",
    "category": "Peliculas",
    "url": "https://chunk.tvnow247.today/api/proxy/playlist?token=eyJjaGFubmVsSWQiOiIzODkiLCJjaGFpbiI6ImNhc3QiLCJlZ3Jlc3NJZCI6IjE5NV82M18zXzYzXzEzMzkiLCJ0cyI6MTc5NjkzMzY5NTk4MX0",
    "description": "Canal de la categoría Movies: Lifetime Movies (1080p). · Ref #5283"
  },
  {
    "id": "ch-1465",
    "number": 1465,
    "name": "Little Stars Universe",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-51c75f7bb6f26ba1cd00002f.m3u8",
    "description": "Canal de la categoría Kids: Little Stars Universe. · Ref #5300"
  },
  {
    "id": "ch-1466",
    "number": 1466,
    "name": "Logi",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/logi/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Logi. · Ref #5332"
  },
  {
    "id": "ch-1467",
    "number": 1467,
    "name": "Logos TV Kids (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://streamer1.streamhost.org/salive/logoskidsH/playlist.m3u8",
    "description": "Canal de la categoría Kids;Religious: Logos TV Kids (720p) [Not 24/7]. · Ref #5337"
  },
  {
    "id": "ch-1468",
    "number": 1468,
    "name": "Lollywood HD TV",
    "category": "Peliculas",
    "url": "https://stream.berosat.live/hls/lollywood-hd/lollywood-hd.m3u8",
    "description": "Canal de la categoría Movies: Lollywood HD TV. · Ref #5341"
  },
  {
    "id": "ch-1469",
    "number": 1469,
    "name": "Los archivos del FBI",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f1acbed25948a0007ffbe65.m3u8",
    "description": "Canal de la categoría Series: Los archivos del FBI. · Ref #5350"
  },
  {
    "id": "ch-1470",
    "number": 1470,
    "name": "Los Asesinatos de Midsomer",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f1aca8310a30e00074fab92.m3u8",
    "description": "Canal de la categoría Series: Los Asesinatos de Midsomer. · Ref #5351"
  },
  {
    "id": "ch-1471",
    "number": 1471,
    "name": "Lost Cartoon Treasures (480p)",
    "category": "Infantiles",
    "url": "https://playout.vidiyo.com/api/v1/streams/5102dc262c0f002feeae12cb460b930e92c05996e6aab9a08d48a72b103759df/playlist/480p.m3u8",
    "description": "Canal de la categoría Animation: Lost Cartoon Treasures (480p). · Ref #5353"
  },
  {
    "id": "ch-1472",
    "number": 1472,
    "name": "Louis La Brocante",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f8ed6d569d2d4000864a976.m3u8",
    "description": "Canal de la categoría Series: Louis La Brocante. · Ref #5359"
  },
  {
    "id": "ch-1473",
    "number": 1473,
    "name": "Love & Hip Hop",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d51ddf0369acdb278dfb05e.m3u8",
    "description": "Canal de la categoría Series: Love & Hip Hop. · Ref #5360"
  },
  {
    "id": "ch-1474",
    "number": 1474,
    "name": "Love Pets (1080p)",
    "category": "Investigacion",
    "url": "https://amg01576-blueskyeenterta-lovepetsemea-samsungse-ctamh.amagi.tv/playlist/amg01576-blueskyeenterta-lovepetsemea-samsungse/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Love Pets (1080p). · Ref #5367"
  },
  {
    "id": "ch-1475",
    "number": 1475,
    "name": "Love The Planet (1080p)",
    "category": "Investigacion",
    "url": "https://amg01821-lovetvchannels-lovetheplanetuksamsung-samsunguk-apopw.amagi.tv/playlist/amg01821-lovetvchannels-lovetheplanetuksamsung-samsunguk/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Love The Planet (1080p). · Ref #5368"
  },
  {
    "id": "ch-1476",
    "number": 1476,
    "name": "Loverseny kozvetites (420p)",
    "category": "Deportes",
    "url": "http://87.229.103.60:1935/liverelay/loverseny2.sdp/playlist.m3u8",
    "description": "Canal de la categoría Sports: Loverseny kozvetites (420p). · Ref #5374"
  },
  {
    "id": "ch-1477",
    "number": 1477,
    "name": "Lucas & Friends",
    "category": "Infantiles",
    "url": "https://app.viloud.tv/hls/channel/01e3b17a3605b7c0389411ae3d5dfd6e.m3u8",
    "description": "Canal de la categoría Kids: Lucas & Friends. · Ref #5392"
  },
  {
    "id": "ch-1478",
    "number": 1478,
    "name": "Lucky Dog (720p)",
    "category": "Investigacion",
    "url": "https://d3j95sejv6mybj.cloudfront.net/Lucky_Dog.m3u8",
    "description": "Canal de la categoría Documentary: Lucky Dog (720p). · Ref #5393"
  },
  {
    "id": "ch-1479",
    "number": 1479,
    "name": "Luksusfellen Sverige",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c1e0f1d6d97900076ea16f.m3u8",
    "description": "Canal de la categoría Series: Luksusfellen Sverige. · Ref #5397"
  },
  {
    "id": "ch-1480",
    "number": 1480,
    "name": "Luys TV (1080p)",
    "category": "Investigacion",
    "url": "https://b01c02nl.mediatriple.net/videoonlylive/mtpayqrfkgirxelive/broadcast_5e91c5ac96898.smil/playlist.m3u8",
    "description": "Canal de la categoría Culture: Luys TV (1080p). · Ref #5404"
  },
  {
    "id": "ch-1481",
    "number": 1481,
    "name": "M3U World 4K (1080p)",
    "category": "Investigacion",
    "url": "https://m3uworld4k.paid4k.workers.dev/index.m3u8",
    "description": "Canal de la categoría Documentary;Relax: M3U World 4K (1080p). · Ref #5414"
  },
  {
    "id": "ch-1482",
    "number": 1482,
    "name": "M4 Sport (1080p)",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/uatlmvixrr/index.m3u8",
    "description": "Canal de la categoría Sports: M4 Sport (1080p). · Ref #5415"
  },
  {
    "id": "ch-1483",
    "number": 1483,
    "name": "M5 (1080p)",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/test_m_5_hun_atk_1200/playlist.m3u8",
    "description": "Canal de la categoría Education: M5 (1080p). · Ref #5416"
  },
  {
    "id": "ch-1484",
    "number": 1484,
    "name": "M Sports (1080p)",
    "category": "Deportes",
    "url": "https://cdn.rabta.stream/M-Sports/index.m3u8",
    "description": "Canal de la categoría Sports: M Sports (1080p). · Ref #5426"
  },
  {
    "id": "ch-1485",
    "number": 1485,
    "name": "M-Net Kids (720p)",
    "category": "Infantiles",
    "url": "http://ares.mnet.mk/hls/mnet-kids.m3u8",
    "description": "Canal de la categoría Kids: M-Net Kids (720p). · Ref #5430"
  },
  {
    "id": "ch-1486",
    "number": 1486,
    "name": "M-Net Sport (720p)",
    "category": "Deportes",
    "url": "http://ares.mnet.mk/hls/mnet-sport.m3u8",
    "description": "Canal de la categoría Sports: M-Net Sport (720p). · Ref #5431"
  },
  {
    "id": "ch-1487",
    "number": 1487,
    "name": "Maah TV (720p)",
    "category": "Peliculas",
    "url": "https://hls.maahtv.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Maah TV (720p). · Ref #5433"
  },
  {
    "id": "ch-1488",
    "number": 1488,
    "name": "MacGyver",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63eb9dc84e83e70008abea92.m3u8",
    "description": "Canal de la categoría Classic: MacGyver. · Ref #5436"
  },
  {
    "id": "ch-1489",
    "number": 1489,
    "name": "MacGyver LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63eb95baa99571000898a078.m3u8",
    "description": "Canal de la categoría Classic: MacGyver LatAm. · Ref #5437"
  },
  {
    "id": "ch-1490",
    "number": 1490,
    "name": "Made In Hollywood (720p)",
    "category": "Peliculas",
    "url": "https://connection3-ent-nz.samsung.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Made In Hollywood (720p). · Ref #5443"
  },
  {
    "id": "ch-1491",
    "number": 1491,
    "name": "MadeinBO TV (1080p)",
    "category": "Deportes",
    "url": "https://srvx1.selftv.video/dmchannel/live/playlist.m3u8",
    "description": "Canal de la categoría Sports: MadeinBO TV (1080p). · Ref #5444"
  },
  {
    "id": "ch-1492",
    "number": 1492,
    "name": "MagellanTV Now (1080p)",
    "category": "Investigacion",
    "url": "https://amg00376-magellan-amg00376c5-samsung-au-1708.playouts.now.amagi.tv/playlist/amg00376-magellantv-magellantvnowww-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Documentary: MagellanTV Now (1080p). · Ref #5451"
  },
  {
    "id": "ch-1493",
    "number": 1493,
    "name": "Magnificent Movies Network",
    "category": "Peliculas",
    "url": "https://mmn1.b-cdn.net/hls/MMN-HLS.m3u8",
    "description": "Canal de la categoría Movies;Shop: Magnificent Movies Network. · Ref #5460"
  },
  {
    "id": "ch-1494",
    "number": 1494,
    "name": "Magyar Mozi TV",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/mozi/index.m3u8",
    "description": "Canal de la categoría Movies: Magyar Mozi TV. · Ref #5461"
  },
  {
    "id": "ch-1495",
    "number": 1495,
    "name": "Maha Movie (576p)",
    "category": "Peliculas",
    "url": "https://fta.ektv.in/live/48/48_0.m3u8",
    "description": "Canal de la categoría Movies: Maha Movie (576p). · Ref #5462"
  },
  {
    "id": "ch-1496",
    "number": 1496,
    "name": "Mahua Play (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.ottlive.co.in/mahuaplay/index.m3u8",
    "description": "Canal de la categoría Movies: Mahua Play (1080p). · Ref #5473"
  },
  {
    "id": "ch-1497",
    "number": 1497,
    "name": "Maincast Sport",
    "category": "Deportes",
    "url": "srt://87.245.216.208:5001",
    "description": "Canal de la categoría Sports: Maincast Sport. · Ref #5476"
  },
  {
    "id": "ch-1498",
    "number": 1498,
    "name": "Malchin TV (1080p)",
    "category": "Investigacion",
    "url": "https://cdn4.skygo.mn/live/disk1/Malchin/DASH-FTA/Malchin.mpd",
    "description": "Canal de la categoría Culture: Malchin TV (1080p). · Ref #5491"
  },
  {
    "id": "ch-1499",
    "number": 1499,
    "name": "Mama (576p)",
    "category": "Infantiles",
    "url": "http://flussonic.linkintel.ru/mama/index.m3u8",
    "description": "Canal de la categoría Kids: Mama (576p). · Ref #5494"
  },
  {
    "id": "ch-1500",
    "number": 1500,
    "name": "Manas TV (1080p)",
    "category": "Investigacion",
    "url": "http://212.42.111.152:8080/hls/manas.m3u8",
    "description": "Canal de la categoría Culture;Education;Entertainment: Manas TV (1080p). · Ref #5505"
  },
  {
    "id": "ch-1501",
    "number": 1501,
    "name": "Manavision (480p)",
    "category": "Investigacion",
    "url": "https://play.once.net.ec/play/Ily2oYdd3E1fi9wK2zORoRovFU9P5xM0g3CNVK2MT0M/.m3u8",
    "description": "Canal de la categoría Culture: Manavision (480p). · Ref #5506"
  },
  {
    "id": "ch-1502",
    "number": 1502,
    "name": "Mangas (720p)",
    "category": "Infantiles",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/mangas/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Animation: Mangas (720p). · Ref #5508"
  },
  {
    "id": "ch-1503",
    "number": 1503,
    "name": "Manoranjan Grand (720p)",
    "category": "Peliculas",
    "url": "https://cdn.pishow.tv/ott/live/1011/master.m3u8",
    "description": "Canal de la categoría Movies: Manoranjan Grand (720p). · Ref #5516"
  },
  {
    "id": "ch-1504",
    "number": 1504,
    "name": "Manoranjan Movies (576p)",
    "category": "Peliculas",
    "url": "https://fta.ektv.in/live/47/47_0.m3u8",
    "description": "Canal de la categoría Movies: Manoranjan Movies (576p). · Ref #5517"
  },
  {
    "id": "ch-1505",
    "number": 1505,
    "name": "Maraya (1080p)",
    "category": "Peliculas",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx008/playlist.m3u8",
    "description": "Canal de la categoría Series: Maraya (1080p). · Ref #5524"
  },
  {
    "id": "ch-1506",
    "number": 1506,
    "name": "Marquee Sports Network (576p)",
    "category": "Deportes",
    "url": "https://tvsen6.aynaott.com/MarqueeSportsNetwork/index.m3u8",
    "description": "Canal de la categoría Sports: Marquee Sports Network (576p). · Ref #5540"
  },
  {
    "id": "ch-1507",
    "number": 1507,
    "name": "Married with Children",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66bb3212fe11e5000883ea6b.m3u8",
    "description": "Canal de la categoría Series: Married with Children. · Ref #5541"
  },
  {
    "id": "ch-1508",
    "number": 1508,
    "name": "Master Chefs Academy TV (720p)",
    "category": "Investigacion",
    "url": "https://platform-iuoamc.uk/iptv/mca-tv/index.m3u8",
    "description": "Canal de la categoría Cooking;Education: Master Chefs Academy TV (720p). · Ref #5557"
  },
  {
    "id": "ch-1509",
    "number": 1509,
    "name": "MasterChef",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6077045b6031bd00078de127.m3u8",
    "description": "Canal de la categoría Series: MasterChef. · Ref #5561"
  },
  {
    "id": "ch-1510",
    "number": 1510,
    "name": "Match4 (1080p)",
    "category": "Deportes",
    "url": "http://141.94.193.53/Match4_HD/index.m3u8",
    "description": "Canal de la categoría Sports: Match4 (1080p). · Ref #5565"
  },
  {
    "id": "ch-1511",
    "number": 1511,
    "name": "Match! Arena (720p)",
    "category": "Deportes",
    "url": "http://31.148.48.15/Match_Arena_HD/index.m3u8",
    "description": "Canal de la categoría Sports: Match! Arena (720p). · Ref #5566"
  },
  {
    "id": "ch-1512",
    "number": 1512,
    "name": "Match! Boets (576p)",
    "category": "Deportes",
    "url": "http://31.148.48.15/Match_Boec/index.m3u8",
    "description": "Canal de la categoría Sports: Match! Boets (576p). · Ref #5567"
  },
  {
    "id": "ch-1513",
    "number": 1513,
    "name": "Match! Igra (720p)",
    "category": "Deportes",
    "url": "http://31.148.48.15/Match_Igra_HD/index.m3u8",
    "description": "Canal de la categoría Sports: Match! Igra (720p). · Ref #5568"
  },
  {
    "id": "ch-1514",
    "number": 1514,
    "name": "Match! Planeta (576p)",
    "category": "Deportes",
    "url": "https://fs.uplink.kz/match_planeta/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Sports: Match! Planeta (576p). · Ref #5569"
  },
  {
    "id": "ch-1515",
    "number": 1515,
    "name": "Match! Premier (576p)",
    "category": "Deportes",
    "url": "http://185.23.80.23:8080/MATCH_PREMIER/index.m3u8",
    "description": "Canal de la categoría Sports: Match! Premier (576p). · Ref #5570"
  },
  {
    "id": "ch-1516",
    "number": 1516,
    "name": "Match! Strana (720p)",
    "category": "Deportes",
    "url": "http://31.148.48.15/Match_Strana/index.m3u8",
    "description": "Canal de la categoría Sports: Match! Strana (720p). · Ref #5571"
  },
  {
    "id": "ch-1517",
    "number": 1517,
    "name": "Match! Ultra (1080p)",
    "category": "Deportes",
    "url": "http://31.148.5.241/kanal_3/index.m3u8",
    "description": "Canal de la categoría Sports: Match! Ultra (1080p). · Ref #5572"
  },
  {
    "id": "ch-1518",
    "number": 1518,
    "name": "Matlock",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60f754f98185580007eb0754.m3u8",
    "description": "Canal de la categoría Series: Matlock. · Ref #5575"
  },
  {
    "id": "ch-1519",
    "number": 1519,
    "name": "Matlock CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63da365f60bc8f0008a50f44.m3u8",
    "description": "Canal de la categoría Series: Matlock CA. · Ref #5576"
  },
  {
    "id": "ch-1520",
    "number": 1520,
    "name": "Maverick Black Cinema (1080p)",
    "category": "Peliculas",
    "url": "https://maverick-maverick-black-cinema-3-us.roku.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Maverick Black Cinema (1080p). · Ref #5579"
  },
  {
    "id": "ch-1521",
    "number": 1521,
    "name": "MAX4 (1080p)",
    "category": "Peliculas",
    "url": "http://141.94.193.53/MAX4_HD/index.m3u8",
    "description": "Canal de la categoría Movies: MAX4 (1080p). · Ref #5581"
  },
  {
    "id": "ch-1522",
    "number": 1522,
    "name": "MAX Anime (1080p)",
    "category": "Infantiles",
    "url": "https://cdnlive.klicgo.net/maxanime/live/playlist.m3u8",
    "description": "Canal de la categoría Animation: MAX Anime (1080p). · Ref #5582"
  },
  {
    "id": "ch-1523",
    "number": 1523,
    "name": "Max Sport 1 (720p)",
    "category": "Deportes",
    "url": "http://213.91.179.28:8000/play/a0as",
    "description": "Canal de la categoría Sports: Max Sport 1 (720p). · Ref #5584"
  },
  {
    "id": "ch-1524",
    "number": 1524,
    "name": "Max Sport 2 (720p)",
    "category": "Deportes",
    "url": "http://213.91.179.28:8000/play/a0at",
    "description": "Canal de la categoría Sports: Max Sport 2 (720p). · Ref #5585"
  },
  {
    "id": "ch-1525",
    "number": 1525,
    "name": "Max Sport 3 (720p)",
    "category": "Deportes",
    "url": "http://213.91.179.28:8000/play/a0ar",
    "description": "Canal de la categoría Sports: Max Sport 3 (720p). · Ref #5586"
  },
  {
    "id": "ch-1526",
    "number": 1526,
    "name": "Max Sport 4",
    "category": "Deportes",
    "url": "http://213.91.179.28:8000/play/a05n",
    "description": "Canal de la categoría Sports: Max Sport 4. · Ref #5587"
  },
  {
    "id": "ch-1527",
    "number": 1527,
    "name": "Maxcine 2 (720p)",
    "category": "Peliculas",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-209163/playlist.m3u8",
    "description": "Canal de la categoría Movies: Maxcine 2 (720p). · Ref #5589"
  },
  {
    "id": "ch-1528",
    "number": 1528,
    "name": "Maxcine (720p)",
    "category": "Peliculas",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-208138/playlist.m3u8",
    "description": "Canal de la categoría Movies: Maxcine (720p). · Ref #5590"
  },
  {
    "id": "ch-1529",
    "number": 1529,
    "name": "Maxcine Comedy (720p)",
    "category": "Peliculas",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-208730/playlist.m3u8",
    "description": "Canal de la categoría Movies: Maxcine Comedy (720p). · Ref #5591"
  },
  {
    "id": "ch-1530",
    "number": 1530,
    "name": "Maxcine Family (720p)",
    "category": "Peliculas",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-208817/playlist.m3u8",
    "description": "Canal de la categoría Movies: Maxcine Family (720p). · Ref #5592"
  },
  {
    "id": "ch-1531",
    "number": 1531,
    "name": "Maxcine Kids (720p)",
    "category": "Infantiles",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-209909/playlist.m3u8",
    "description": "Canal de la categoría Movies: Maxcine Kids (720p). · Ref #5593"
  },
  {
    "id": "ch-1532",
    "number": 1532,
    "name": "MBC 3 (1080p)",
    "category": "Infantiles",
    "url": "http://edge01.cdn.omxx.net/live/ar/sa/mbc/mbc_3/index.m3u8",
    "description": "Canal de la categoría Kids: MBC 3 (1080p). · Ref #5606"
  },
  {
    "id": "ch-1533",
    "number": 1533,
    "name": "MBC America (1080p)",
    "category": "Investigacion",
    "url": "https://cdn-us-east-prod-ingest-infra-dacast-com.akamaized.net/624ff8f9-db18-da92-4d42-896fa2ff3eb3/source/index.m3u8",
    "description": "Canal de la categoría Culture;Entertainment;Music: MBC America (1080p). · Ref #5611"
  },
  {
    "id": "ch-1534",
    "number": 1534,
    "name": "MBC Drama USA (1080p)",
    "category": "Peliculas",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-drama-usa/ea2f5db904aff224b7066e59c7f585a2/index.m3u8",
    "description": "Canal de la categoría Series: MBC Drama USA (1080p). · Ref #5616"
  },
  {
    "id": "ch-1535",
    "number": 1535,
    "name": "MBC Masr Drama (1080p)",
    "category": "Peliculas",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr-drama/567b703c19ede6598222de81b0e4508b/index.m3u8",
    "description": "Canal de la categoría Series: MBC Masr Drama (1080p). · Ref #5623"
  },
  {
    "id": "ch-1536",
    "number": 1536,
    "name": "MBC Max (1080p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/sa/mbc/mbc_max/index.m3u8",
    "description": "Canal de la categoría Movies: MBC Max (1080p). · Ref #5625"
  },
  {
    "id": "ch-1537",
    "number": 1537,
    "name": "MBC+ Drama (1080p)",
    "category": "Peliculas",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-plus-drama/e37251ec2aac8f6c98f75cd0fa37cd28/index.m3u8",
    "description": "Canal de la categoría Movies: MBC+ Drama (1080p). · Ref #5630"
  },
  {
    "id": "ch-1538",
    "number": 1538,
    "name": "MCI Television (1080p)",
    "category": "Peliculas",
    "url": "https://video.ejeserver.com/live/mcitelevision.m3u8",
    "description": "Canal de la categoría Family;General;Movies: MCI Television (1080p). · Ref #5637"
  },
  {
    "id": "ch-1539",
    "number": 1539,
    "name": "McLeod's Daughters (1080p)",
    "category": "Peliculas",
    "url": "https://amg00627-amg00627c5-samsung-nz-2807.playouts.now.amagi.tv/playlist/amg00627-banijayfast-mcleodsdaughters-samsungnz/playlist.m3u8",
    "description": "Canal de la categoría Series: McLeod's Daughters (1080p). · Ref #5638"
  },
  {
    "id": "ch-1540",
    "number": 1540,
    "name": "McLeods Tochter",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66c6fcfc6838ee00085beb1a.m3u8",
    "description": "Canal de la categoría Series: McLeods Tochter. · Ref #5639"
  },
  {
    "id": "ch-1541",
    "number": 1541,
    "name": "MCN6 Arts Channel (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://d18fcxaqfnwjhj.cloudfront.net/CDN_Ingest/MCN6_COMEDY.smil/Playlist.m3u8",
    "description": "Canal de la categoría Culture;Education: MCN6 Arts Channel (1080p) [Not 24/7]. · Ref #5643"
  },
  {
    "id": "ch-1542",
    "number": 1542,
    "name": "MCN6 Music Channel (1080p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://d18fcxaqfnwjhj.cloudfront.net/CDN_Ingest/MCN6_MUSIC.smil/Playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids;Music: MCN6 Music Channel (1080p) [Not 24/7]. · Ref #5645"
  },
  {
    "id": "ch-1543",
    "number": 1543,
    "name": "MCPSS TV (720p)",
    "category": "Investigacion",
    "url": "https://5b200f5268ceb.streamlock.net/MCPSS/MCPSS247.smil/playlist.m3u8",
    "description": "Canal de la categoría Education: MCPSS TV (720p). · Ref #5648"
  },
  {
    "id": "ch-1544",
    "number": 1544,
    "name": "Med.TV (720p)",
    "category": "Investigacion",
    "url": "https://med-tv-it.fast.rakuten.tv/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-hls-aes128-medtv-1-restreaming/bitok/eyJzdGlkIjoiMGUzYjU2OWQtYTY3NC00ZDQxLThmZmMtNjA2NWU5YzMwNTViIiwibWt0IjoiaXQiLCJjaCI6IjUiLCJwdGYiOjV9/hls/main.m3u8",
    "description": "Canal de la categoría Culture: Med.TV (720p). · Ref #5659"
  },
  {
    "id": "ch-1545",
    "number": 1545,
    "name": "MediBizTV (720p)",
    "category": "Investigacion",
    "url": "https://43wrzjnpqoxe-hls-live.wmncdn.net/marinebiztvlive/marinebiztvlive/playlist.m3u8",
    "description": "Canal de la categoría Education;News;Science: MediBizTV (720p). · Ref #5673"
  },
  {
    "id": "ch-1546",
    "number": 1546,
    "name": "Medium (Germany)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6578808014fbe400086e21bc.m3u8",
    "description": "Canal de la categoría Movies;Series: Medium (Germany). · Ref #5676"
  },
  {
    "id": "ch-1547",
    "number": 1547,
    "name": "Medium (Sweden)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68f0f642a25ba0aab3e64e66.m3u8",
    "description": "Canal de la categoría Series: Medium (Sweden). · Ref #5677"
  },
  {
    "id": "ch-1548",
    "number": 1548,
    "name": "Medium (Sweden) DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68f0f54ca362b63a8df4d5a9.m3u8",
    "description": "Canal de la categoría Series: Medium (Sweden) DK. · Ref #5678"
  },
  {
    "id": "ch-1549",
    "number": 1549,
    "name": "Medium (Sweden) NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68f0f602a362b63a8df4efb4.m3u8",
    "description": "Canal de la categoría Series: Medium (Sweden) NO. · Ref #5679"
  },
  {
    "id": "ch-1550",
    "number": 1550,
    "name": "Mega 2 (1080p)",
    "category": "Investigacion",
    "url": "http://15.204.196.147:22880/MEGA2-MEGAMEDIA-EE.UU-PROVEEDOR/index.m3u8",
    "description": "Canal de la categoría Culture: Mega 2 (1080p). · Ref #5682"
  },
  {
    "id": "ch-1551",
    "number": 1551,
    "name": "Mega (Chile) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://tr.live.clarovtrcdn.vtrplay.com/megahdchi/vxfmt=dp/playlist.m3u8?device_profile=STB_HLS_VCAS_LIVE_HD",
    "description": "Canal de la categoría General: Mega (Chile) (1080p). · Ref #5683"
  },
  {
    "id": "ch-1552",
    "number": 1552,
    "name": "Mega Cine TV (1080p)",
    "category": "Peliculas",
    "url": "https://cnn.hostlagarto.com/megacinetv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Mega Cine TV (1080p). · Ref #5685"
  },
  {
    "id": "ch-1553",
    "number": 1553,
    "name": "Mega Extreno HD (720p)",
    "category": "Peliculas",
    "url": "https://stream-cdn-iad3.vaughnsoft.net/play/live_mega_extremo.flv",
    "description": "Canal de la categoría Movies: Mega Extreno HD (720p). · Ref #5686"
  },
  {
    "id": "ch-1554",
    "number": 1554,
    "name": "Mega Ficcion (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.196.147:22880/MEGAFICCION-MEGAMEDIA-EE.UU-PROVEEDOR/index.m3u8",
    "description": "Canal de la categoría Series: Mega Ficcion (1080p). · Ref #5687"
  },
  {
    "id": "ch-1555",
    "number": 1555,
    "name": "Mega TV (Paraguay) (1080p)",
    "category": "LatinosVariedades",
    "url": "https://www.desde-paraguay.com/mega.m3u8",
    "description": "Canal de la categoría News: Mega TV (Paraguay) (1080p). · Ref #5689"
  },
  {
    "id": "ch-1556",
    "number": 1556,
    "name": "MEGOGO Sport",
    "category": "Deportes",
    "url": "http://194.213.121.1:4321/udp/228.0.0.19:1234",
    "description": "Canal de la categoría Sports: MEGOGO Sport. · Ref #5699"
  },
  {
    "id": "ch-1557",
    "number": 1557,
    "name": "Mehran TV (576p)",
    "category": "Investigacion",
    "url": "http://103.250.28.74:8000/play/a00m/index.m3u8",
    "description": "Canal de la categoría Culture: Mehran TV (576p). · Ref #5700"
  },
  {
    "id": "ch-1558",
    "number": 1558,
    "name": "Mei Ah Movie Channel (1080p)",
    "category": "Peliculas",
    "url": "http://103.172.187.30:12000/stream/mytv/null-2/master.m3u8",
    "description": "Canal de la categoría Movies: Mei Ah Movie Channel (1080p). · Ref #5701"
  },
  {
    "id": "ch-1559",
    "number": 1559,
    "name": "Memorias TV Film (1080p)",
    "category": "Peliculas",
    "url": "http://190.60.41.52:25000/play/a052/index.m3u8",
    "description": "Canal de la categoría Movies: Memorias TV Film (1080p). · Ref #5711"
  },
  {
    "id": "ch-1560",
    "number": 1560,
    "name": "Memorias TV Series (1080p)",
    "category": "Peliculas",
    "url": "http://190.60.41.52:25000/play/a053/index.m3u8",
    "description": "Canal de la categoría Series: Memorias TV Series (1080p). · Ref #5712"
  },
  {
    "id": "ch-1561",
    "number": 1561,
    "name": "Memorias TV Toons (1080p)",
    "category": "Infantiles",
    "url": "http://190.60.41.52:25000/play/a054/index.m3u8",
    "description": "Canal de la categoría Kids: Memorias TV Toons (1080p). · Ref #5713"
  },
  {
    "id": "ch-1562",
    "number": 1562,
    "name": "Memorias TV Tropical (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.60.41.52:25000/play/a055/index.m3u8",
    "description": "Canal de la categoría Music: Memorias TV Tropical (1080p). · Ref #5714"
  },
  {
    "id": "ch-1563",
    "number": 1563,
    "name": "Meridiano TV (576p)",
    "category": "Deportes",
    "url": "http://181.78.8.199:8000/play/a0fr/index.m3u8",
    "description": "Canal de la categoría Sports: Meridiano TV (576p). · Ref #5721"
  },
  {
    "id": "ch-1564",
    "number": 1564,
    "name": "Merry Christmas from Viafree",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6304854ac6073d0007259fe1.m3u8",
    "description": "Canal de la categoría Movies: Merry Christmas from Viafree. · Ref #5723"
  },
  {
    "id": "ch-1565",
    "number": 1565,
    "name": "Merry Christmas from Viafree DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63048147b09fd60007847a08.m3u8",
    "description": "Canal de la categoría Movies: Merry Christmas from Viafree DK. · Ref #5724"
  },
  {
    "id": "ch-1566",
    "number": 1566,
    "name": "Merry Christmas from Viafree NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63047bd6b0726b000795341d.m3u8",
    "description": "Canal de la categoría Movies: Merry Christmas from Viafree NO. · Ref #5725"
  },
  {
    "id": "ch-1567",
    "number": 1567,
    "name": "Meta Film TV",
    "category": "Peliculas",
    "url": "https://metafilmhls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Meta Film TV. · Ref #5730"
  },
  {
    "id": "ch-1568",
    "number": 1568,
    "name": "Metro TV (Argentina) (720p)",
    "category": "LatinosVariedades",
    "url": "https://streamtv12.ddns.net:5443/LiveApp/streams/193945633734205616732920.m3u8",
    "description": "Canal de la categoría Entertainment: Metro TV (Argentina) (720p). · Ref #5734"
  },
  {
    "id": "ch-1569",
    "number": 1569,
    "name": "Metro TV (Honduras) (720p)",
    "category": "LatinosVariedades",
    "url": "https://s.emisoras.tv:8081/metrotv/index.m3u8",
    "description": "Canal de la categoría Entertainment: Metro TV (Honduras) (720p). · Ref #5735"
  },
  {
    "id": "ch-1570",
    "number": 1570,
    "name": "MeTV Toons",
    "category": "Infantiles",
    "url": "https://sr-live-weigel1.akamaized.net/out/v1/0d1dbf29e64e47bc991796cc24fbeb97/index_2.m3u8",
    "description": "Canal de la categoría Animation;Kids: MeTV Toons. · Ref #5741"
  },
  {
    "id": "ch-1571",
    "number": 1571,
    "name": "MGG TV",
    "category": "Deportes",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/mgg_tv/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: MGG TV. · Ref #5748"
  },
  {
    "id": "ch-1572",
    "number": 1572,
    "name": "MH One Movies (576p)",
    "category": "Peliculas",
    "url": "https://fta.ektv.in/live/639/master.m3u8",
    "description": "Canal de la categoría Movies: MH One Movies (576p). · Ref #5756"
  },
  {
    "id": "ch-1573",
    "number": 1573,
    "name": "Mi Musica Reggaeton (1080p)",
    "category": "LatinosVariedades",
    "url": "http://181.78.12.119:16123/play/ch53/index.m3u8",
    "description": "Canal de la categoría Music: Mi Musica Reggaeton (1080p). · Ref #5761"
  },
  {
    "id": "ch-1574",
    "number": 1574,
    "name": "Mi Musica Salsa (1080p)",
    "category": "LatinosVariedades",
    "url": "http://38.134.250.110:8000/play/a02m/index.m3u8",
    "description": "Canal de la categoría Music: Mi Musica Salsa (1080p). · Ref #5763"
  },
  {
    "id": "ch-1575",
    "number": 1575,
    "name": "Midpen Media Center Channel 28 (720p)",
    "category": "Investigacion",
    "url": "https://5c2974786200d.streamlock.net/live-chan28/ngrp:ch28_all/playlist.m3u8",
    "description": "Canal de la categoría Education: Midpen Media Center Channel 28 (720p). · Ref #5771"
  },
  {
    "id": "ch-1576",
    "number": 1576,
    "name": "Midpen Media Center Channel 30 (720p)",
    "category": "Investigacion",
    "url": "https://5c2974786200d.streamlock.net/live-chan30/ngrp:ch30_all/playlist.m3u8",
    "description": "Canal de la categoría Culture: Midpen Media Center Channel 30 (720p). · Ref #5773"
  },
  {
    "id": "ch-1577",
    "number": 1577,
    "name": "Midpen Media Center Channel 75 (720p)",
    "category": "Investigacion",
    "url": "https://5c2974786200d.streamlock.net/live-chan75/ngrp:ch75_all/playlist.m3u8",
    "description": "Canal de la categoría Culture: Midpen Media Center Channel 75 (720p). · Ref #5774"
  },
  {
    "id": "ch-1578",
    "number": 1578,
    "name": "Midsomer Murders (1080p)",
    "category": "Peliculas",
    "url": "https://all3media-midsomer-1-us.roku.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Midsomer Murders (1080p). · Ref #5775"
  },
  {
    "id": "ch-1579",
    "number": 1579,
    "name": "Milan TV (720p)",
    "category": "Deportes",
    "url": "http://team-tv.co:81/milan/index.m3u8",
    "description": "Canal de la categoría Sports: Milan TV (720p). · Ref #5781"
  },
  {
    "id": "ch-1580",
    "number": 1580,
    "name": "Military History (720p)",
    "category": "Investigacion",
    "url": "https://frndly.keralive.workers.dev/v1/master/840a24ccd7c75076211d060179b3ad0c64fdc6ca/militaryhistory_live_nr/ab44a8245afe413db1169317ee5cda08/index.m3u8?type=ae2",
    "description": "Canal de la categoría Documentary: Military History (720p). · Ref #5785"
  },
  {
    "id": "ch-1581",
    "number": 1581,
    "name": "MiMi TV (720p)",
    "category": "Infantiles",
    "url": "https://fl.biztv.media/MiMiTV_720/playlist.m3u8",
    "description": "Canal de la categoría Kids: MiMi TV (720p). · Ref #5789"
  },
  {
    "id": "ch-1582",
    "number": 1582,
    "name": "Minika Cocuk (720p)",
    "category": "Infantiles",
    "url": "https://rnttwmjcin.turknet.ercdn.net/lcpmvefbyo/minikago_cocuk/minikago_cocuk.m3u8",
    "description": "Canal de la categoría Kids: Minika Cocuk (720p). · Ref #5794"
  },
  {
    "id": "ch-1583",
    "number": 1583,
    "name": "Minika Go (720p)",
    "category": "Infantiles",
    "url": "https://rnttwmjcin.turknet.ercdn.net/lcpmvefbyo/minikago/minikago.m3u8",
    "description": "Canal de la categoría Kids: Minika Go (720p). · Ref #5795"
  },
  {
    "id": "ch-1584",
    "number": 1584,
    "name": "Minimax (Hungary)",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/minimax_hun/index.m3u8",
    "description": "Canal de la categoría Kids: Minimax (Hungary). · Ref #5796"
  },
  {
    "id": "ch-1585",
    "number": 1585,
    "name": "Minimax (Pakistan) (360p)",
    "category": "Infantiles",
    "url": "https://vodzong.mjunoon.tv:8087/streamtest/disckids-157-1/playlist.m3u8",
    "description": "Canal de la categoría Kids: Minimax (Pakistan) (360p). · Ref #5797"
  },
  {
    "id": "ch-1586",
    "number": 1586,
    "name": "Minimax (Romania) (576i)",
    "category": "Infantiles",
    "url": "https://rundle.tv/proxy5.php?src=https://atlantida1.aquax001.shop/minimaxy/usergendxny9zrnd.m3u8",
    "description": "Canal de la categoría Animation;Kids: Minimax (Romania) (576i). · Ref #5798"
  },
  {
    "id": "ch-1587",
    "number": 1587,
    "name": "Minimax CEE (576p)",
    "category": "Infantiles",
    "url": "http://88.212.15.50/live/test_minimax/playlist.m3u8",
    "description": "Canal de la categoría Kids: Minimax CEE (576p). · Ref #5799"
  },
  {
    "id": "ch-1588",
    "number": 1588,
    "name": "Ministerstvo idey (1080p)",
    "category": "Investigacion",
    "url": "https://live-minidey.cdnvideo.ru/minidey-srt/minidey/playlist.m3u8",
    "description": "Canal de la categoría Culture: Ministerstvo idey (1080p). · Ref #5801"
  },
  {
    "id": "ch-1589",
    "number": 1589,
    "name": "Mir Seriala (576p)",
    "category": "Peliculas",
    "url": "http://176.118.197.101/MirSeriala/index.m3u8",
    "description": "Canal de la categoría Series: Mir Seriala (576p). · Ref #5810"
  },
  {
    "id": "ch-1590",
    "number": 1590,
    "name": "Miras (406p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://alpha.tv.online.tm/hls/ch003.m3u8",
    "description": "Canal de la categoría Culture: Miras (406p) [Not 24/7]. · Ref #5815"
  },
  {
    "id": "ch-1591",
    "number": 1591,
    "name": "Mireasa (720p)",
    "category": "Peliculas",
    "url": "https://stream1.antenaplay.ro/live/MireasaExtra/playlist.m3u8",
    "description": "Canal de la categoría Series: Mireasa (720p). · Ref #5816"
  },
  {
    "id": "ch-1592",
    "number": 1592,
    "name": "Mirovoe kino (1080p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/mirovoe_kino/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Mirovoe kino (1080p). · Ref #5819"
  },
  {
    "id": "ch-1593",
    "number": 1593,
    "name": "Mission Impossible",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f77977bd924d80007eee60c.m3u8",
    "description": "Canal de la categoría Series: Mission Impossible. · Ref #5829"
  },
  {
    "id": "ch-1594",
    "number": 1594,
    "name": "Mission Impossible CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62ea43aa0c43540007f2db96.m3u8",
    "description": "Canal de la categoría Series: Mission Impossible CA. · Ref #5830"
  },
  {
    "id": "ch-1595",
    "number": 1595,
    "name": "Misterios sin resolver",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f610042272f68000867685b.m3u8",
    "description": "Canal de la categoría Series: Misterios sin resolver. · Ref #5832"
  },
  {
    "id": "ch-1596",
    "number": 1596,
    "name": "Mix Hollywood (1080p)",
    "category": "Peliculas",
    "url": "https://ml-pull-hwc.myco.io/MixTV/hls/index.m3u8",
    "description": "Canal de la categoría Movies: Mix Hollywood (1080p). · Ref #5837"
  },
  {
    "id": "ch-1597",
    "number": 1597,
    "name": "MLB (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5e66968a70f34c0007d050be.m3u8",
    "description": "Canal de la categoría Sports: MLB (720p). · Ref #5842"
  },
  {
    "id": "ch-1598",
    "number": 1598,
    "name": "MMA TV (576p)",
    "category": "Deportes",
    "url": "http://31.148.48.15/M1_Global/index.m3u8",
    "description": "Canal de la categoría Sports: MMA TV (576p). · Ref #5843"
  },
  {
    "id": "ch-1599",
    "number": 1599,
    "name": "MMA-TV.com (1080p)",
    "category": "Deportes",
    "url": "https://streams2.sofast.tv/vglive-sk-462904/playlist.m3u8",
    "description": "Canal de la categoría Sports: MMA-TV.com (1080p). · Ref #5844"
  },
  {
    "id": "ch-1600",
    "number": 1600,
    "name": "MN+ (720p)",
    "category": "Peliculas",
    "url": "https://cdn4.skygo.mn/live/disk1/MNplus91/HLSv3-FTA/MNplus91.m3u8",
    "description": "Canal de la categoría Movies: MN+ (720p). · Ref #5846"
  },
  {
    "id": "ch-1601",
    "number": 1601,
    "name": "MNB Sport (1080p)",
    "category": "Deportes",
    "url": "https://live.mnb.mn/hls/mnb_sport.stream.m3u8",
    "description": "Canal de la categoría Sports: MNB Sport (1080p). · Ref #5850"
  },
  {
    "id": "ch-1602",
    "number": 1602,
    "name": "Monroe Community Media Education Channel (1920p)",
    "category": "Investigacion",
    "url": "https://reflect-monroe-public-access.cablecast.tv/live-4/live/live.m3u8",
    "description": "Canal de la categoría Education: Monroe Community Media Education Channel (1920p). · Ref #5878"
  },
  {
    "id": "ch-1603",
    "number": 1603,
    "name": "Monster Jam (1080p)",
    "category": "Deportes",
    "url": "https://wurlspacemob.global.transmit.live/hls/6791101f0b2848c81efe74d7/v1/answermedia_monsterjam_1/vizio_us/latest/main/hls/playlist.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Monster Jam (1080p). · Ref #5881"
  },
  {
    "id": "ch-1604",
    "number": 1604,
    "name": "Monterrico TV",
    "category": "Deportes",
    "url": "https://h.jcp.live.opencaster.com/play_src/index.m3u8",
    "description": "Canal de la categoría Sports: Monterrico TV. · Ref #5885"
  },
  {
    "id": "ch-1605",
    "number": 1605,
    "name": "Montreal Greek TV (480p)",
    "category": "Investigacion",
    "url": "http://live.greektv.ca/hls1/greektv.m3u8",
    "description": "Canal de la categoría Culture: Montreal Greek TV (480p). · Ref #5888"
  },
  {
    "id": "ch-1606",
    "number": 1606,
    "name": "Moonbug Kids (1080p)",
    "category": "Infantiles",
    "url": "https://moonbug-rokuus.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Moonbug Kids (1080p). · Ref #5891"
  },
  {
    "id": "ch-1607",
    "number": 1607,
    "name": "More Than Sports TV (1080p)",
    "category": "Deportes",
    "url": "https://mts1.iptv-playoutcenter.de/mts/mts-web/playlist.m3u8",
    "description": "Canal de la categoría Sports: More Than Sports TV (1080p). · Ref #5899"
  },
  {
    "id": "ch-1608",
    "number": 1608,
    "name": "More True Crime",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6532e6a9bdf3cf000887ab29.m3u8",
    "description": "Canal de la categoría Series: More True Crime. · Ref #5900"
  },
  {
    "id": "ch-1609",
    "number": 1609,
    "name": "More TV Crime",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-639b558c73423d00071ce624.m3u8",
    "description": "Canal de la categoría Series: More TV Crime. · Ref #5901"
  },
  {
    "id": "ch-1610",
    "number": 1610,
    "name": "Mosfilm Gold Collection (576p)",
    "category": "Peliculas",
    "url": "http://31.222.235.15/mosfilm/index.m3u8",
    "description": "Canal de la categoría Movies: Mosfilm Gold Collection (576p). · Ref #5908"
  },
  {
    "id": "ch-1611",
    "number": 1611,
    "name": "Most Haunted (1080p)",
    "category": "Peliculas",
    "url": "https://amg00426-lds-amg00426c17-samsung-gb-10157.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Most Haunted (1080p). · Ref #5911"
  },
  {
    "id": "ch-1612",
    "number": 1612,
    "name": "Movie Bangla",
    "category": "Peliculas",
    "url": "http://alvetv.com/moviebanglatv/8080/index.m3u8",
    "description": "Canal de la categoría Movies: Movie Bangla. · Ref #5914"
  },
  {
    "id": "ch-1613",
    "number": 1613,
    "name": "Movie Music by Stingray (1080p)",
    "category": "Peliculas",
    "url": "https://lotus.stingray.com/manifest/cmusic-cme004-montreal/samsungtvplus/master.m3u8",
    "description": "Canal de la categoría Music: Movie Music by Stingray (1080p). · Ref #5915"
  },
  {
    "id": "ch-1614",
    "number": 1614,
    "name": "Movie Punjab (720p)",
    "category": "Peliculas",
    "url": "https://mumt01.tangotv.in/O5aw8Zn3MOVIEPUNJAB/index.m3u8",
    "description": "Canal de la categoría Movies: Movie Punjab (720p). · Ref #5916"
  },
  {
    "id": "ch-1615",
    "number": 1615,
    "name": "Movie Star (720p)",
    "category": "Peliculas",
    "url": "https://shift03.isp.bg/MovieStar/index.m3u8",
    "description": "Canal de la categoría Movies: Movie Star (720p). · Ref #5917"
  },
  {
    "id": "ch-1616",
    "number": 1616,
    "name": "MovieBox (1080p)",
    "category": "Peliculas",
    "url": "https://cdn4.skygo.mn/live/disk1/Moviebox/DASH-FTA/Moviebox.mpd",
    "description": "Canal de la categoría Movies: MovieBox (1080p). · Ref #5918"
  },
  {
    "id": "ch-1617",
    "number": 1617,
    "name": "Moviedome (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-615c1e5ce3039400070a0547.m3u8",
    "description": "Canal de la categoría Movies: Moviedome (720p). · Ref #5919"
  },
  {
    "id": "ch-1618",
    "number": 1618,
    "name": "Movies Action (1080p)",
    "category": "Peliculas",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx011/playlist.m3u8",
    "description": "Canal de la categoría Movies: Movies Action (1080p). · Ref #5920"
  },
  {
    "id": "ch-1619",
    "number": 1619,
    "name": "Movies Now HD (576p)",
    "category": "Peliculas",
    "url": "http://27.124.71.27/Movies_Now/index.m3u8",
    "description": "Canal de la categoría Movies: Movies Now HD (576p). · Ref #5921"
  },
  {
    "id": "ch-1620",
    "number": 1620,
    "name": "Movies Thriller (1080p)",
    "category": "Peliculas",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx012/playlist.m3u8",
    "description": "Canal de la categoría Movies: Movies Thriller (1080p). · Ref #5922"
  },
  {
    "id": "ch-1621",
    "number": 1621,
    "name": "Movies! (480p)",
    "category": "Peliculas",
    "url": "https://bozztv.com/dvrfl03/hdirect/hdirect-ovair1-movies!/index.m3u8",
    "description": "Canal de la categoría Movies: Movies! (480p). · Ref #5923"
  },
  {
    "id": "ch-1622",
    "number": 1622,
    "name": "Movies! KPVM-LD (480p)",
    "category": "Peliculas",
    "url": "https://2-fss-2.streamhoster.com/pl_120/206858-4412962-1/playlist.m3u8",
    "description": "Canal de la categoría Movies: Movies! KPVM-LD (480p). · Ref #5924"
  },
  {
    "id": "ch-1623",
    "number": 1623,
    "name": "MovieSphere (1080p)",
    "category": "Peliculas",
    "url": "https://amg00353-lionsgatestudio-moviesphere-xumo-zh5u0.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: MovieSphere (1080p). · Ref #5925"
  },
  {
    "id": "ch-1624",
    "number": 1624,
    "name": "MovieSphere AU (1080p)",
    "category": "Peliculas",
    "url": "https://amg00353-lionsgatefilmsi-moviesphereaus-samsungau-7qzhf.amagi.tv/playlist/amg00353-lionsgatefilmsi-moviesphereaus-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Movies: MovieSphere AU (1080p). · Ref #5926"
  },
  {
    "id": "ch-1625",
    "number": 1625,
    "name": "MovieSphere CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64a3d96f060e830008af6745.m3u8",
    "description": "Canal de la categoría Movies: MovieSphere CA. · Ref #5927"
  },
  {
    "id": "ch-1626",
    "number": 1626,
    "name": "MovieSphere UK (1080p)",
    "category": "Peliculas",
    "url": "https://moviesphereuk-samsunguk.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: MovieSphere UK (1080p). · Ref #5928"
  },
  {
    "id": "ch-1627",
    "number": 1627,
    "name": "MovieSphere Gold WFXT (1080p)",
    "category": "Peliculas",
    "url": "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01438-ewscrippscompan-ionmystery-tablo/playlist.m3u8",
    "description": "Canal de la categoría Movies: MovieSphere Gold WFXT (1080p). · Ref #5929"
  },
  {
    "id": "ch-1628",
    "number": 1628,
    "name": "Movify Kino (576p)",
    "category": "Peliculas",
    "url": "https://void.greenhosting.ru/MovifyKino_Mpeg4/index.m3u8",
    "description": "Canal de la categoría Classic;Movies: Movify Kino (576p). · Ref #5930"
  },
  {
    "id": "ch-1629",
    "number": 1629,
    "name": "Movistar Deportes (1080p)",
    "category": "Deportes",
    "url": "http://195.178.110.110/movistar/index.m3u8",
    "description": "Canal de la categoría Sports: Movistar Deportes (1080p). · Ref #5931"
  },
  {
    "id": "ch-1630",
    "number": 1630,
    "name": "Mozi+",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/mozi_plusz/index.m3u8",
    "description": "Canal de la categoría Movies: Mozi+. · Ref #5935"
  },
  {
    "id": "ch-1631",
    "number": 1631,
    "name": "Moziverzum",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/moziverzum/index.m3u8",
    "description": "Canal de la categoría Movies: Moziverzum. · Ref #5937"
  },
  {
    "id": "ch-1632",
    "number": 1632,
    "name": "Mpira TV (1080p)",
    "category": "Deportes",
    "url": "https://dm5q5evajzvnz.cloudfront.net/v1/manifest/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-svz5xbnmxjdsz/93a2b497-526d-4838-8e13-a059766eecb5/0.m3u8",
    "description": "Canal de la categoría Sports: Mpira TV (1080p). · Ref #5938"
  },
  {
    "id": "ch-1633",
    "number": 1633,
    "name": "Mr Bean Animated (1080p)",
    "category": "Infantiles",
    "url": "https://amg00627-amg00627c23-samsung-au-4110.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Mr Bean Animated (1080p). · Ref #5940"
  },
  {
    "id": "ch-1634",
    "number": 1634,
    "name": "Mr Bean Animated ES (1080p)",
    "category": "Infantiles",
    "url": "https://amg00627-amg00627c30-rakuten-es-3990.playouts.now.amagi.tv/playlist/amg00627-banijayfast-mrbeanescc-rakutenes/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Mr Bean Animated ES (1080p). · Ref #5941"
  },
  {
    "id": "ch-1635",
    "number": 1635,
    "name": "Mr Bean Animated FR (1080p)",
    "category": "Infantiles",
    "url": "https://amg00627-amg00627c31-rakuten-fr-3991.playouts.now.amagi.tv/playlist/amg00627-banijayfast-mrbeanfrcc-rakutenfr/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Mr Bean Animated FR (1080p). · Ref #5942"
  },
  {
    "id": "ch-1636",
    "number": 1636,
    "name": "Mr Bean Animated IT (1080p)",
    "category": "Infantiles",
    "url": "https://amg00627-amg00627c29-rakuten-it-3989.playouts.now.amagi.tv/playlist/amg00627-banijayfast-mrbeanitcc-rakutenit/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Mr Bean Animated IT (1080p). · Ref #5943"
  },
  {
    "id": "ch-1637",
    "number": 1637,
    "name": "Mr Bean Live Action (1080p)",
    "category": "Infantiles",
    "url": "https://amg00627-amg00627c39-samsung-gb-5569.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Comedy;Kids: Mr Bean Live Action (1080p). · Ref #5944"
  },
  {
    "id": "ch-1638",
    "number": 1638,
    "name": "MRTV Farmer",
    "category": "Investigacion",
    "url": "https://mrtvott.com/cache/MRTV-FARMER/master.m3u8",
    "description": "Canal de la categoría Documentary;Lifestyle: MRTV Farmer. · Ref #5949"
  },
  {
    "id": "ch-1639",
    "number": 1639,
    "name": "MRTV NRC",
    "category": "Investigacion",
    "url": "https://mrtvott.com/cache/MRTV-NRC-HD/master.m3u8",
    "description": "Canal de la categoría Culture: MRTV NRC. · Ref #5951"
  },
  {
    "id": "ch-1640",
    "number": 1640,
    "name": "MRTV Sports [Not 24/7]",
    "category": "Deportes",
    "url": "https://mrtvott.com/cache/MRTV-SPORT/master.m3u8",
    "description": "Canal de la categoría Sports: MRTV Sports [Not 24/7]. · Ref #5952"
  },
  {
    "id": "ch-1641",
    "number": 1641,
    "name": "MST3K (1080p)",
    "category": "Peliculas",
    "url": "https://mst3k-roku.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: MST3K (1080p). · Ref #5957"
  },
  {
    "id": "ch-1642",
    "number": 1642,
    "name": "MSTV (1080p)",
    "category": "Investigacion",
    "url": "https://reflect-mcsb-vod.cablecast.tv/live-16/live/live.m3u8",
    "description": "Canal de la categoría Education: MSTV (1080p). · Ref #5958"
  },
  {
    "id": "ch-1643",
    "number": 1643,
    "name": "MTV Are you the One?",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f6108d8cc331900075e98e4.m3u8",
    "description": "Canal de la categoría Series: MTV Are you the One?. · Ref #5984"
  },
  {
    "id": "ch-1644",
    "number": 1644,
    "name": "MTV Com o Ex",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61a528267e1b8b0007357920.m3u8",
    "description": "Canal de la categoría Series: MTV Com o Ex. · Ref #5997"
  },
  {
    "id": "ch-1645",
    "number": 1645,
    "name": "MTV Dating",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6851bb3426beced4f2f67ee6.m3u8",
    "description": "Canal de la categoría Series: MTV Dating. · Ref #5999"
  },
  {
    "id": "ch-1646",
    "number": 1646,
    "name": "MTV Dating CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64f8a0c230ab3300084369b8.m3u8",
    "description": "Canal de la categoría Series: MTV Dating CA. · Ref #6000"
  },
  {
    "id": "ch-1647",
    "number": 1647,
    "name": "MTV Dating LatAm (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6851b909954170e0128bc71d.m3u8",
    "description": "Canal de la categoría Series: MTV Dating LatAm (720p). · Ref #6001"
  },
  {
    "id": "ch-1648",
    "number": 1648,
    "name": "MTV en Espanol",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-5cf96d351652631e36d4331f.m3u8",
    "description": "Canal de la categoría Entertainment: MTV en Espanol. · Ref #6005"
  },
  {
    "id": "ch-1649",
    "number": 1649,
    "name": "MTV Flow Latino (720p)",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-5d3609cd6a6c78d7672f2a81.m3u8",
    "description": "Canal de la categoría Music: MTV Flow Latino (720p). · Ref #6009"
  },
  {
    "id": "ch-1650",
    "number": 1650,
    "name": "MTV Flow Latino LatAm (720p)",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-62b218fc511d4b00070ddc0c.m3u8",
    "description": "Canal de la categoría Music: MTV Flow Latino LatAm (720p). · Ref #6010"
  },
  {
    "id": "ch-1651",
    "number": 1651,
    "name": "MTV Teen Mom (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-620fd9f4afb9a80007a9c6d5.m3u8",
    "description": "Canal de la categoría Series: MTV Teen Mom (720p). · Ref #6033"
  },
  {
    "id": "ch-1652",
    "number": 1652,
    "name": "Mult (1080p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/Mult_HD/index.m3u8",
    "description": "Canal de la categoría Kids: Mult (1080p). · Ref #6040"
  },
  {
    "id": "ch-1653",
    "number": 1653,
    "name": "Mult International (576p)",
    "category": "Infantiles",
    "url": "https://fs.uplink.kz/mult/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Kids: Mult International (576p). · Ref #6041"
  },
  {
    "id": "ch-1654",
    "number": 1654,
    "name": "Mult i muzyka (576p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/Multimuzika/index.m3u8",
    "description": "Canal de la categoría Kids: Mult i muzyka (576p). · Ref #6042"
  },
  {
    "id": "ch-1655",
    "number": 1655,
    "name": "Multilandia (576p)",
    "category": "Infantiles",
    "url": "https://fs.uplink.kz/multilandia/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Kids: Multilandia (576p). · Ref #6048"
  },
  {
    "id": "ch-1656",
    "number": 1656,
    "name": "MultiPremier (1080p)",
    "category": "Peliculas",
    "url": "http://168.196.127.137:6001/play/a08n/index.m3u8",
    "description": "Canal de la categoría Movies: MultiPremier (1080p). · Ref #6057"
  },
  {
    "id": "ch-1657",
    "number": 1657,
    "name": "Multivision Sports (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://stream.digitalgt.com:3605/live/multivisionsportslive.m3u8",
    "description": "Canal de la categoría Sports: Multivision Sports (720p) [Not 24/7]. · Ref #6060"
  },
  {
    "id": "ch-1658",
    "number": 1658,
    "name": "MUTV (720p)",
    "category": "Deportes",
    "url": "https://fastly.live.brightcove.com/6374054671112/eu-west-1/6058004203001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoiYXplMnp5LmVncmVzcy55ODN1ZWIiLCJhY2NvdW50X2lkIjoiNjA1ODAwNDIwMzAwMSIsImVobiI6ImZhc3RseS5saXZlLmJyaWdodGNvdmUuY29tIiwiaXNzIjoiYmxpdmUtcGxheWJhY2stc291cmNlLWFwaSIsInN1YiI6InBhdGhtYXB0b2tlbiIsImF1ZCI6WyI2MDU4MDA0MjAzMDAxIl0sImp0aSI6IjYzNzQwNTQ2NzExMTIifQ.3FmuTna3DAmY7xlhK5fk6LMrosrtrR5VsU2QOgYO5y4/playlist-hls.m3u8",
    "description": "Canal de la categoría Sports: MUTV (720p). · Ref #6084"
  },
  {
    "id": "ch-1659",
    "number": 1659,
    "name": "Muzhskoe kino (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/muzhskoe_kino/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: Muzhskoe kino (576p). · Ref #6089"
  },
  {
    "id": "ch-1660",
    "number": 1660,
    "name": "Muzhskoy HD (1080p)",
    "category": "Peliculas",
    "url": "https://fonbet.mediacdn.ru/live/muzhskoi/playlist.m3u8",
    "description": "Canal de la categoría Movies: Muzhskoy HD (1080p). · Ref #6090"
  },
  {
    "id": "ch-1661",
    "number": 1661,
    "name": "MWD Movies [Not 24/7]",
    "category": "Peliculas",
    "url": "http://203.81.84.130/hls/mwd_movie/index.m3u8",
    "description": "Canal de la categoría Movies: MWD Movies [Not 24/7]. · Ref #6101"
  },
  {
    "id": "ch-1662",
    "number": 1662,
    "name": "My Cinema Europe",
    "category": "Peliculas",
    "url": "https://op-group1-densxvisionhd-1.dens.tv/h/h18/index.m3u8",
    "description": "Canal de la categoría Movies: My Cinema Europe. · Ref #6104"
  },
  {
    "id": "ch-1663",
    "number": 1663,
    "name": "My Kidz (720p)",
    "category": "Infantiles",
    "url": "https://cdn10jtedge.indihometv.com/atm/DASH/mykids/manifest.mpd",
    "description": "Canal de la categoría Kids: My Kidz (720p). · Ref #6106"
  },
  {
    "id": "ch-1664",
    "number": 1664,
    "name": "Mystery Science Theater 3000 (1080p)",
    "category": "Investigacion",
    "url": "https://d1c73nj8qxp55a.cloudfront.net/Mystery_Science_Theater_3000.m3u8",
    "description": "Canal de la categoría Comedy: Mystery Science Theater 3000 (1080p). · Ref #6114"
  },
  {
    "id": "ch-1665",
    "number": 1665,
    "name": "Mythbusters (1080p)",
    "category": "Peliculas",
    "url": "https://d2bog959vw5xq.cloudfront.net/playlist/amg00627-banijayfast-mythbusters-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Series: Mythbusters (1080p). · Ref #6116"
  },
  {
    "id": "ch-1666",
    "number": 1666,
    "name": "MyTime Movie Network (Brazil) (720p)",
    "category": "Peliculas",
    "url": "https://appletree-mytime-samsungbrazil.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: MyTime Movie Network (Brazil) (720p). · Ref #6117"
  },
  {
    "id": "ch-1667",
    "number": 1667,
    "name": "MyTime Movie Network (Mexico) (720p)",
    "category": "Peliculas",
    "url": "https://appletree-mytime-samsungmexico.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: MyTime Movie Network (Mexico) (720p). · Ref #6118"
  },
  {
    "id": "ch-1668",
    "number": 1668,
    "name": "MyTime Movie Network (Spain) (1080p)",
    "category": "Peliculas",
    "url": "https://appletree-mytimespain-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: MyTime Movie Network (Spain) (1080p). · Ref #6119"
  },
  {
    "id": "ch-1669",
    "number": 1669,
    "name": "MyTime Movie Network (United Kingdom) (1080p)",
    "category": "Peliculas",
    "url": "https://appletree-mytimeuk-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: MyTime Movie Network (United Kingdom) (1080p). · Ref #6120"
  },
  {
    "id": "ch-1670",
    "number": 1670,
    "name": "MyTime Movie Network East (1080p)",
    "category": "Peliculas",
    "url": "https://appletree-mytimeau-samsung.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: MyTime Movie Network East (1080p). · Ref #6121"
  },
  {
    "id": "ch-1671",
    "number": 1671,
    "name": "N24 Doku",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-60080e8a4bf36000076a81b1.m3u8",
    "description": "Canal de la categoría Documentary: N24 Doku. · Ref #6123"
  },
  {
    "id": "ch-1672",
    "number": 1672,
    "name": "N Sports (1080p)",
    "category": "Deportes",
    "url": "https://ogc-nsprt-tcl-roku-syndication.otteravision.com/ogc/nsprt/nsprt.m3u8",
    "description": "Canal de la categoría Sports: N Sports (1080p). · Ref #6124"
  },
  {
    "id": "ch-1673",
    "number": 1673,
    "name": "Nacional Tv Peru (720p)",
    "category": "LatinosVariedades",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/nacionaltv_peru.stream/playlist.m3u8",
    "description": "Canal de la categoría General: Nacional Tv Peru (720p). · Ref #6132"
  },
  {
    "id": "ch-1674",
    "number": 1674,
    "name": "Nano HD (1080p)",
    "category": "Investigacion",
    "url": "http://185.23.80.23:8080/NANO_HD/index.m3u8",
    "description": "Canal de la categoría Documentary: Nano HD (1080p). · Ref #6147"
  },
  {
    "id": "ch-1675",
    "number": 1675,
    "name": "Naruto (1080p)",
    "category": "Infantiles",
    "url": "https://d21vn5eki5qsdi.cloudfront.net/playlist.m3u8",
    "description": "Canal de la categoría Animation: Naruto (1080p). · Ref #6150"
  },
  {
    "id": "ch-1676",
    "number": 1676,
    "name": "Naruto Brazil",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f6df5a173d7340007c559f7.m3u8",
    "description": "Canal de la categoría Animation: Naruto Brazil. · Ref #6151"
  },
  {
    "id": "ch-1677",
    "number": 1677,
    "name": "Naruto Germany (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65d5fc39a25d5e00082895c4.m3u8",
    "description": "Canal de la categoría Animation: Naruto Germany (720p). · Ref #6152"
  },
  {
    "id": "ch-1678",
    "number": 1678,
    "name": "Naruto en espanol",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ee92e72fb286e0007285fec.m3u8",
    "description": "Canal de la categoría Animation: Naruto en espanol. · Ref #6153"
  },
  {
    "id": "ch-1679",
    "number": 1679,
    "name": "Naruto Shippuden",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-64c92f965580090008084968.m3u8",
    "description": "Canal de la categoría Animation: Naruto Shippuden. · Ref #6154"
  },
  {
    "id": "ch-1680",
    "number": 1680,
    "name": "Nash Bridges (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-666021cccb3ea10008406866.m3u8",
    "description": "Canal de la categoría Series: Nash Bridges (720p). · Ref #6156"
  },
  {
    "id": "ch-1681",
    "number": 1681,
    "name": "Nashe Novoe Kino (576p)",
    "category": "Peliculas",
    "url": "http://185.121.1.163:8083/NasheNovoeKino/index.m3u8",
    "description": "Canal de la categoría Movies: Nashe Novoe Kino (576p). · Ref #6159"
  },
  {
    "id": "ch-1682",
    "number": 1682,
    "name": "Nashua ETV (720p)",
    "category": "Investigacion",
    "url": "https://livestream.telvue.com/nashuanh2/f7b44cfafd5c52223d5498196c8a2e7b.sdp/playlist.m3u8",
    "description": "Canal de la categoría Education: Nashua ETV (720p). · Ref #6160"
  },
  {
    "id": "ch-1683",
    "number": 1683,
    "name": "Nashville CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65cf8d7428730900087c5907.m3u8",
    "description": "Canal de la categoría Series: Nashville CA. · Ref #6161"
  },
  {
    "id": "ch-1684",
    "number": 1684,
    "name": "Nat Geo People (576i)",
    "category": "Investigacion",
    "url": "http://92.114.85.87:8016/play/a003/index.m3u8",
    "description": "Canal de la categoría Culture: Nat Geo People (576i). · Ref #6164"
  },
  {
    "id": "ch-1685",
    "number": 1685,
    "name": "Natick Education Channel (720p)",
    "category": "Investigacion",
    "url": "https://livestream.telvue.com/natickpegasus1/f7b44cfafd5c52223d5498196c8a2e7b.sdp/playlist.m3u8",
    "description": "Canal de la categoría Education: Natick Education Channel (720p). · Ref #6166"
  },
  {
    "id": "ch-1686",
    "number": 1686,
    "name": "National Geographic (Bulgaria)",
    "category": "Investigacion",
    "url": "http://213.91.179.28:8000/play/a0ct",
    "description": "Canal de la categoría Documentary: National Geographic (Bulgaria). · Ref #6173"
  },
  {
    "id": "ch-1687",
    "number": 1687,
    "name": "National Geographic (Croatia) (1080p)",
    "category": "Investigacion",
    "url": "http://176.61.157.250/NationalGeographic/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Croatia) (1080p). · Ref #6174"
  },
  {
    "id": "ch-1688",
    "number": 1688,
    "name": "National Geographic (Czech Republic)",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_ngc/playlist.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Czech Republic). · Ref #6175"
  },
  {
    "id": "ch-1689",
    "number": 1689,
    "name": "National Geographic (Hungary)",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/ngc_hun/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Hungary). · Ref #6177"
  },
  {
    "id": "ch-1690",
    "number": 1690,
    "name": "National Geographic (Mexico) (1080p)",
    "category": "Investigacion",
    "url": "http://138.121.15.230:9002/NAT-GEO/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Mexico) (1080p). · Ref #6178"
  },
  {
    "id": "ch-1691",
    "number": 1691,
    "name": "National Geographic (Netherlands) HD (1080p)",
    "category": "Investigacion",
    "url": "http://46.32.176.50/NationalGeographicHD/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Netherlands) HD (1080p). · Ref #6179"
  },
  {
    "id": "ch-1692",
    "number": 1692,
    "name": "National Geographic (Poland) (576i)",
    "category": "Investigacion",
    "url": "http://92.114.85.87:8006/play/a00a/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Poland) (576i). · Ref #6180"
  },
  {
    "id": "ch-1693",
    "number": 1693,
    "name": "National Geographic (Romania) (576i)",
    "category": "Investigacion",
    "url": "https://rundle.tv/proxy5.php?src=https://onyx1.mofta001.cfd/ngeo/usergenrnd84oeigt.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Romania) (576i). · Ref #6181"
  },
  {
    "id": "ch-1694",
    "number": 1694,
    "name": "National Geographic (Romania) HD (1080i)",
    "category": "Investigacion",
    "url": "http://92.83.151.161:8808/play/a042/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Romania) HD (1080i). · Ref #6182"
  },
  {
    "id": "ch-1695",
    "number": 1695,
    "name": "National Geographic (Russia) (1080p)",
    "category": "Investigacion",
    "url": "http://dtv.vol.net.ua/National_Geographic-HD/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (Russia) (1080p). · Ref #6183"
  },
  {
    "id": "ch-1696",
    "number": 1696,
    "name": "National Geographic (United States) (720p)",
    "category": "Investigacion",
    "url": "http://212.5.144.156:8080/natgeo/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic (United States) (720p). · Ref #6184"
  },
  {
    "id": "ch-1697",
    "number": 1697,
    "name": "National Geographic Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://15.204.246.24:8080/NatGeoHD/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Latin America (1080p). · Ref #6185"
  },
  {
    "id": "ch-1698",
    "number": 1698,
    "name": "National Geographic Middle East (540p)",
    "category": "Investigacion",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_nat_geographic_hd/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Middle East (540p). · Ref #6186"
  },
  {
    "id": "ch-1699",
    "number": 1699,
    "name": "National Geographic Wild (Bulgaria)",
    "category": "Investigacion",
    "url": "http://213.91.179.28:8000/play/a0cu",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Bulgaria). · Ref #6187"
  },
  {
    "id": "ch-1700",
    "number": 1700,
    "name": "National Geographic Wild (Czech Republic)",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_ngw/playlist.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Czech Republic). · Ref #6188"
  },
  {
    "id": "ch-1701",
    "number": 1701,
    "name": "National Geographic Wild (Hungary)",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/ngw_hun/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Hungary). · Ref #6189"
  },
  {
    "id": "ch-1702",
    "number": 1702,
    "name": "National Geographic Wild (Poland) (576i)",
    "category": "Investigacion",
    "url": "http://92.114.85.87:8010/play/a005/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Poland) (576i). · Ref #6190"
  },
  {
    "id": "ch-1703",
    "number": 1703,
    "name": "National Geographic Wild (Romania)",
    "category": "Investigacion",
    "url": "https://flash1.bogulus1.cfd/wild/usergenr9qsi5gt.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Romania). · Ref #6191"
  },
  {
    "id": "ch-1704",
    "number": 1704,
    "name": "National Geographic Wild (Romania) HD (1080i)",
    "category": "Investigacion",
    "url": "https://rundle.tv/proxy5.php?src=https://flash1.bogulus1.cfd/wild/usergenr9qsi5gt.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Romania) HD (1080i). · Ref #6192"
  },
  {
    "id": "ch-1705",
    "number": 1705,
    "name": "National Geographic Wild (Russia) (576p)",
    "category": "Investigacion",
    "url": "https://fs.uplink.kz/nat_geo_wild/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Russia) (576p). · Ref #6193"
  },
  {
    "id": "ch-1706",
    "number": 1706,
    "name": "National Geographic Wild (Russia) HD",
    "category": "Investigacion",
    "url": "http://178.76.68.60:7442/50/mpegts",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Russia) HD. · Ref #6194"
  },
  {
    "id": "ch-1707",
    "number": 1707,
    "name": "National Geographic Wild (Ukraine) (1080p)",
    "category": "Investigacion",
    "url": "http://dtv.vol.net.ua/Nat-Geo-Wild_HD/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Wild (Ukraine) (1080p). · Ref #6195"
  },
  {
    "id": "ch-1708",
    "number": 1708,
    "name": "National Geographic Wild Middle East (720p)",
    "category": "Investigacion",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_nat_geo_wild_hd/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Wild Middle East (720p). · Ref #6196"
  },
  {
    "id": "ch-1709",
    "number": 1709,
    "name": "NatureTime AU (1080p)",
    "category": "Investigacion",
    "url": "https://amg00090-blueantllc-lovenature-au-samsungau-wggcn.amagi.tv/playlist/amg00090-blueantllc-lovenature-au-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Documentary: NatureTime AU (1080p). · Ref #6203"
  },
  {
    "id": "ch-1710",
    "number": 1710,
    "name": "NatureTime BR (720p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-681ba2ad93d3d19bcab47433.m3u8",
    "description": "Canal de la categoría Documentary: NatureTime BR (720p). · Ref #6204"
  },
  {
    "id": "ch-1711",
    "number": 1711,
    "name": "NatureTime ES (1080p)",
    "category": "Investigacion",
    "url": "https://shls-live-ak.akamaized.net/out/v1/b06a89a463764d3688cda337d40dc5bf/index.m3u8",
    "description": "Canal de la categoría Documentary: NatureTime ES (1080p). · Ref #6205"
  },
  {
    "id": "ch-1712",
    "number": 1712,
    "name": "NatureTime France (1080p)",
    "category": "Investigacion",
    "url": "https://bamusa-naturetime-emea-fra-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Documentary: NatureTime France (1080p). · Ref #6206"
  },
  {
    "id": "ch-1713",
    "number": 1713,
    "name": "NatureTime LATAM (684p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-681ba2729624e6275efe0044.m3u8",
    "description": "Canal de la categoría Documentary: NatureTime LATAM (684p). · Ref #6207"
  },
  {
    "id": "ch-1714",
    "number": 1714,
    "name": "NatureTime UK (1080p)",
    "category": "Investigacion",
    "url": "https://amg01515-amg01515c43-samsung-gb-9038.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Documentary: NatureTime UK (1080p). · Ref #6208"
  },
  {
    "id": "ch-1715",
    "number": 1715,
    "name": "Nauka (1080p)",
    "category": "Investigacion",
    "url": "http://31.148.48.15/Nauka_2.0/index.m3u8",
    "description": "Canal de la categoría Documentary: Nauka (1080p). · Ref #6209"
  },
  {
    "id": "ch-1716",
    "number": 1716,
    "name": "Nautical Channel (720p)",
    "category": "Deportes",
    "url": "https://a-cdn.klowdtv.com/live2/nautical_720p/playlist.m3u8",
    "description": "Canal de la categoría Sports: Nautical Channel (720p). · Ref #6210"
  },
  {
    "id": "ch-1717",
    "number": 1717,
    "name": "NBA AntenaPlay (576p)",
    "category": "Deportes",
    "url": "https://stream1.antenaplay.ro/promo/nba-meci/playlist.m3u8",
    "description": "Canal de la categoría Sports: NBA AntenaPlay (576p). · Ref #6216"
  },
  {
    "id": "ch-1718",
    "number": 1718,
    "name": "NBA TV (720p)",
    "category": "Deportes",
    "url": "http://23.237.104.106:8080/USA_NBA/index.m3u8",
    "description": "Canal de la categoría Sports: NBA TV (720p). · Ref #6217"
  },
  {
    "id": "ch-1719",
    "number": 1719,
    "name": "NBC Sports NOW (1080p)",
    "category": "Deportes",
    "url": "https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008",
    "description": "Canal de la categoría Sports: NBC Sports NOW (1080p). · Ref #6247"
  },
  {
    "id": "ch-1720",
    "number": 1720,
    "name": "NBS (720p)",
    "category": "Investigacion",
    "url": "https://media.joycorp.co.kr:4443/live/ngrp:live_all/playlist.m3u8",
    "description": "Canal de la categoría Education: NBS (720p). · Ref #6250"
  },
  {
    "id": "ch-1721",
    "number": 1721,
    "name": "NCIS",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63eb9fdda995710008991c54.m3u8",
    "description": "Canal de la categoría Series: NCIS. · Ref #6254"
  },
  {
    "id": "ch-1722",
    "number": 1722,
    "name": "NCIS CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62f4f5de1c100100075665ef.m3u8",
    "description": "Canal de la categoría Series: NCIS CA. · Ref #6255"
  },
  {
    "id": "ch-1723",
    "number": 1723,
    "name": "NCIS LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63eb947c4e83e70008ab877b.m3u8",
    "description": "Canal de la categoría Series: NCIS LatAm. · Ref #6256"
  },
  {
    "id": "ch-1724",
    "number": 1724,
    "name": "NCIS: Det bedste med Gibbs",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6901d952ec12c3c759fdc7cd.m3u8",
    "description": "Canal de la categoría Series: NCIS: Det bedste med Gibbs. · Ref #6257"
  },
  {
    "id": "ch-1725",
    "number": 1725,
    "name": "NCIS: Det bedste med Tony & Ziva",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68921b2f4fa995eff24df6c8.m3u8",
    "description": "Canal de la categoría Series: NCIS: Det bedste med Tony & Ziva. · Ref #6258"
  },
  {
    "id": "ch-1726",
    "number": 1726,
    "name": "NCIS: Los Angeles",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66a106c8a79dea0008aa5ef3.m3u8",
    "description": "Canal de la categoría Series: NCIS: Los Angeles. · Ref #6259"
  },
  {
    "id": "ch-1727",
    "number": 1727,
    "name": "NCM Educational & Kids Channel",
    "category": "Infantiles",
    "url": "https://reflect-npa.cablecast.tv/live-9/live/live.m3u8",
    "description": "Canal de la categoría Education;Kids: NCM Educational & Kids Channel. · Ref #6260"
  },
  {
    "id": "ch-1728",
    "number": 1728,
    "name": "Nei Monggol TV 2 Mongolian Culture Channel",
    "category": "Deportes",
    "url": "http://1.24.190.98:10080/hls/40/index.m3u8",
    "description": "Canal de la categoría Culture: Nei Monggol TV 2 Mongolian Culture Channel. · Ref #6285"
  },
  {
    "id": "ch-1729",
    "number": 1729,
    "name": "Neo TV (Argentina)",
    "category": "LatinosVariedades",
    "url": "https://videostream.shockmedia.com.ar:19360/neotvdigital/neotvdigital.m3u8",
    "description": "Canal de la categoría General: Neo TV (Argentina). · Ref #6289"
  },
  {
    "id": "ch-1730",
    "number": 1730,
    "name": "Neo TV (Peru) (720p)",
    "category": "LatinosVariedades",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/DigitalTV/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: Neo TV (Peru) (720p). · Ref #6290"
  },
  {
    "id": "ch-1731",
    "number": 1731,
    "name": "Nevskiy (1080p)",
    "category": "Peliculas",
    "url": "https://cdn-dvr.ntv.ru/Nevskiy/index.m3u8",
    "description": "Canal de la categoría Series: Nevskiy (1080p). · Ref #6300"
  },
  {
    "id": "ch-1732",
    "number": 1732,
    "name": "NEW K.MOVIES (1080p)",
    "category": "Peliculas",
    "url": "https://ads.its-newid.net/api/manifest.m3u8?ads.service_id=GB1700007PK&channel_id=newid_343&tp=samsung_tvplus",
    "description": "Canal de la categoría Movies: NEW K.MOVIES (1080p). · Ref #6302"
  },
  {
    "id": "ch-1733",
    "number": 1733,
    "name": "NewFlix",
    "category": "Peliculas",
    "url": "https://newfhls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: NewFlix. · Ref #6306"
  },
  {
    "id": "ch-1734",
    "number": 1734,
    "name": "Next HD (480p)",
    "category": "Peliculas",
    "url": "https://live.enhdtv.com:19360/nexthd/nexthd.m3u8",
    "description": "Canal de la categoría Movies;Music: Next HD (480p). · Ref #6388"
  },
  {
    "id": "ch-1735",
    "number": 1735,
    "name": "NFL Channel (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5ced7d5df64be98e07ed47b6.m3u8",
    "description": "Canal de la categoría Sports: NFL Channel (720p). · Ref #6392"
  },
  {
    "id": "ch-1736",
    "number": 1736,
    "name": "NH BollyFlix (1080p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/stvp-IN46000140Q",
    "description": "Canal de la categoría Movies: NH BollyFlix (1080p). · Ref #6396"
  },
  {
    "id": "ch-1737",
    "number": 1737,
    "name": "NH Tamil Gold (1080p)",
    "category": "Peliculas",
    "url": "https://d3arbp6l7f096k.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-gv6wgpbb4mgwk/playlist.m3u8?ads.ads_cdn=cf&ads.app_domain=APP_DOMAIN&ads.cdn=cf",
    "description": "Canal de la categoría Movies: NH Tamil Gold (1080p). · Ref #6398"
  },
  {
    "id": "ch-1738",
    "number": 1738,
    "name": "NHK World-Japan (1080p)",
    "category": "Investigacion",
    "url": "https://cdn.pishow.tv/ott/live/455/master.m3u8",
    "description": "Canal de la categoría Culture;News: NHK World-Japan (1080p). · Ref #6401"
  },
  {
    "id": "ch-1739",
    "number": 1739,
    "name": "NHK World-Japan HD (1080p)",
    "category": "Investigacion",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=106",
    "description": "Canal de la categoría Culture;News: NHK World-Japan HD (1080p). · Ref #6402"
  },
  {
    "id": "ch-1740",
    "number": 1740,
    "name": "NHL AntenaPlay (576p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://stream1.antenaplay.ro/promo/nhl-27-2812/chunklist.m3u8",
    "description": "Canal de la categoría Sports: NHL AntenaPlay (576p) [Not 24/7]. · Ref #6403"
  },
  {
    "id": "ch-1741",
    "number": 1741,
    "name": "NHL Network (1080p)",
    "category": "Deportes",
    "url": "https://nhl-firetv.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: NHL Network (1080p). · Ref #6404"
  },
  {
    "id": "ch-1742",
    "number": 1742,
    "name": "NHRA TV (1080p)",
    "category": "Deportes",
    "url": "https://d265y4sk8257lt.cloudfront.net/nh.m3u8",
    "description": "Canal de la categoría Sports: NHRA TV (1080p). · Ref #6405"
  },
  {
    "id": "ch-1743",
    "number": 1743,
    "name": "Nick Jr. (Croatia) (576p)",
    "category": "Infantiles",
    "url": "http://5.175.174.49:1234/stream/maxtvhr/nickjrhr/master.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. (Croatia) (576p). · Ref #6409"
  },
  {
    "id": "ch-1744",
    "number": 1744,
    "name": "Nick Jr. (Czech Republic)",
    "category": "Infantiles",
    "url": "http://88.212.15.50/live/test_nick_jr/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. (Czech Republic). · Ref #6410"
  },
  {
    "id": "ch-1745",
    "number": 1745,
    "name": "Nick Jr. (Germany)",
    "category": "Infantiles",
    "url": "http://94.130.48.67:8042/stream/111/index.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. (Germany). · Ref #6411"
  },
  {
    "id": "ch-1746",
    "number": 1746,
    "name": "Nick Jr. (Hungary)",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/nick_junior_hun/index.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. (Hungary). · Ref #6412"
  },
  {
    "id": "ch-1747",
    "number": 1747,
    "name": "Nick Jr. (Italy) (720p)",
    "category": "Infantiles",
    "url": "http://102.129.186.182:81/nick/index.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. (Italy) (720p). · Ref #6413"
  },
  {
    "id": "ch-1748",
    "number": 1748,
    "name": "Nick Jr. (Poland) (576i)",
    "category": "Infantiles",
    "url": "http://92.114.85.87:8013/play/a004/index.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. (Poland) (576i). · Ref #6414"
  },
  {
    "id": "ch-1749",
    "number": 1749,
    "name": "Nick Jr. (Romania) (576i)",
    "category": "Infantiles",
    "url": "http://91.235.165.117:8001/play/a038/index.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. (Romania) (576i). · Ref #6415"
  },
  {
    "id": "ch-1750",
    "number": 1750,
    "name": "Nick Jr. (United States) (720p)",
    "category": "Infantiles",
    "url": "http://212.5.144.156:8080/nickjr/index.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. (United States) (720p). · Ref #6416"
  },
  {
    "id": "ch-1751",
    "number": 1751,
    "name": "Nick Jr. Arabia (1080p)",
    "category": "Infantiles",
    "url": "http://85.237.89.159:3342/ar-s/Nick-jr/index.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. Arabia (1080p). · Ref #6417"
  },
  {
    "id": "ch-1752",
    "number": 1752,
    "name": "Nick Jr. Club (Germany) (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f3eb1c443f0671bc03ece8.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. Club (Germany) (720p). · Ref #6418"
  },
  {
    "id": "ch-1753",
    "number": 1753,
    "name": "Nick Jr. Club (United States) BR (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6824ce95f09106f4b18f4114.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. Club (United States) BR (720p). · Ref #6419"
  },
  {
    "id": "ch-1754",
    "number": 1754,
    "name": "Nick Jr. Club (United States) LatAm (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ddd7cb2cbb9010009b4fe32.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. Club (United States) LatAm (720p). · Ref #6420"
  },
  {
    "id": "ch-1755",
    "number": 1755,
    "name": "Nick Jr. Latin America (1080p)",
    "category": "Infantiles",
    "url": "https://streaming.onnethn.com/NICK_JR/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. Latin America (1080p). · Ref #6421"
  },
  {
    "id": "ch-1756",
    "number": 1756,
    "name": "Nick Jr. Pluto TV (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ca6748a37b88b269472dad9.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. Pluto TV (720p). · Ref #6422"
  },
  {
    "id": "ch-1757",
    "number": 1757,
    "name": "Nick Jr. Pluto TV CA",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62bdb75c3afd1200079146a6.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. Pluto TV CA. · Ref #6423"
  },
  {
    "id": "ch-1758",
    "number": 1758,
    "name": "Nick Schweiz",
    "category": "Infantiles",
    "url": "https://hostemea1236.s.gy/hostemea/nickschweiz/28/25/65/74/gg/locos.m3u8",
    "description": "Canal de la categoría Kids: Nick Schweiz. · Ref #6424"
  },
  {
    "id": "ch-1759",
    "number": 1759,
    "name": "Nick/Comedy Central +1",
    "category": "Infantiles",
    "url": "http://90.183.52.46:4000/play/a046/index.m3u8",
    "description": "Canal de la categoría Comedy;Kids: Nick/Comedy Central +1. · Ref #6425"
  },
  {
    "id": "ch-1760",
    "number": 1760,
    "name": "Nickelodeon (Brazil) (480p)",
    "category": "Infantiles",
    "url": "https://stmv2.srvif.com/nicktoons/nicktoons/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon (Brazil) (480p). · Ref #6427"
  },
  {
    "id": "ch-1761",
    "number": 1761,
    "name": "Nickelodeon (Bulgaria)",
    "category": "Infantiles",
    "url": "http://87.120.179.187:8000/play/a00x",
    "description": "Canal de la categoría Kids: Nickelodeon (Bulgaria). · Ref #6428"
  },
  {
    "id": "ch-1762",
    "number": 1762,
    "name": "Nickelodeon (Croatia) (720p)",
    "category": "Infantiles",
    "url": "http://5.175.174.49:1234/stream/maxtvhr/nickelodeonhr/master.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon (Croatia) (720p). · Ref #6429"
  },
  {
    "id": "ch-1763",
    "number": 1763,
    "name": "Nickelodeon (Czech Republic)",
    "category": "Infantiles",
    "url": "http://88.212.15.50/live/test_nickelodeon_hevc_25p/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon (Czech Republic). · Ref #6430"
  },
  {
    "id": "ch-1764",
    "number": 1764,
    "name": "Nickelodeon (France) (720p)",
    "category": "Infantiles",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nickelodeon/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon (France) (720p). · Ref #6431"
  },
  {
    "id": "ch-1765",
    "number": 1765,
    "name": "Nickelodeon (Germany)",
    "category": "Infantiles",
    "url": "https://ma.anixa.tv/clips/stream/nickelodeon/playlist.php",
    "description": "Canal de la categoría Kids: Nickelodeon (Germany). · Ref #6432"
  },
  {
    "id": "ch-1766",
    "number": 1766,
    "name": "Nickelodeon (Hungary)",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/test_nickelodeon_hu_1200_atk/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon (Hungary). · Ref #6433"
  },
  {
    "id": "ch-1767",
    "number": 1767,
    "name": "Nickelodeon (Italy)",
    "category": "Infantiles",
    "url": "http://185.227.34.104/stream/117/index.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon (Italy). · Ref #6434"
  },
  {
    "id": "ch-1768",
    "number": 1768,
    "name": "Nickelodeon (Netherlands)",
    "category": "Infantiles",
    "url": "http://185.77.12.179:9981/stream/channelid/788918401?profile=pass",
    "description": "Canal de la categoría Kids: Nickelodeon (Netherlands). · Ref #6435"
  },
  {
    "id": "ch-1769",
    "number": 1769,
    "name": "Nickelodeon (Netherlands) HD (1080i)",
    "category": "Infantiles",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fgeil.to%2Flive%2Fplay%2F3652339071",
    "description": "Canal de la categoría Kids: Nickelodeon (Netherlands) HD (1080i). · Ref #6436"
  },
  {
    "id": "ch-1770",
    "number": 1770,
    "name": "Nickelodeon (Poland) (1080p)",
    "category": "Infantiles",
    "url": "https://vavoorender-vuzs.onrender.com/manifest.m3u8?url=https://vavoo.to/vavoo-iptv/play/5189779876700e71d303b",
    "description": "Canal de la categoría Kids: Nickelodeon (Poland) (1080p). · Ref #6437"
  },
  {
    "id": "ch-1771",
    "number": 1771,
    "name": "Nickelodeon (Portugal) (1080p)",
    "category": "Infantiles",
    "url": "https://vavoorender-vuzs.onrender.com/manifest.m3u8?url=https://vavoo.to/vavoo-iptv/play/398241518529a84217dd1f",
    "description": "Canal de la categoría Kids: Nickelodeon (Portugal) (1080p). · Ref #6438"
  },
  {
    "id": "ch-1772",
    "number": 1772,
    "name": "Nickelodeon (Romania) (576i)",
    "category": "Infantiles",
    "url": "http://91.235.165.117:8001/play/a05z/index.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon (Romania) (576i). · Ref #6439"
  },
  {
    "id": "ch-1773",
    "number": 1773,
    "name": "Nickelodeon (United Kingdom) (1080p)",
    "category": "Infantiles",
    "url": "http://85.237.89.70:9590/uk-s/Nickelodeon/index.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon (United Kingdom) (1080p). · Ref #6440"
  },
  {
    "id": "ch-1774",
    "number": 1774,
    "name": "Nickelodeon Arabia (1080i)",
    "category": "Infantiles",
    "url": "http://85.237.89.159:3342/ar-s/Nickelodeon/index.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Arabia (1080i). · Ref #6441"
  },
  {
    "id": "ch-1775",
    "number": 1775,
    "name": "Nickelodeon Asia HD (1080i)",
    "category": "Infantiles",
    "url": "http://217.131.2.164:9999/stream/test/nickth/master.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Asia HD (1080i). · Ref #6442"
  },
  {
    "id": "ch-1776",
    "number": 1776,
    "name": "Nickelodeon Asia Indonesia (720p)",
    "category": "Infantiles",
    "url": "http://103.165.207.108:8000/play/a00v/index.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Asia Indonesia (720p). · Ref #6443"
  },
  {
    "id": "ch-1777",
    "number": 1777,
    "name": "Nickelodeon Clasico (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6824cda00101510f9eeaa011.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Clasico (720p). · Ref #6444"
  },
  {
    "id": "ch-1778",
    "number": 1778,
    "name": "Nickelodeon Classico (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6824ce10c5d53e1351ceb8d1.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Classico (720p). · Ref #6445"
  },
  {
    "id": "ch-1779",
    "number": 1779,
    "name": "Nickelodeon Classics (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f3eb800a1beb98767ca748.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Classics (720p). · Ref #6446"
  },
  {
    "id": "ch-1780",
    "number": 1780,
    "name": "Nickelodeon en espanol",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5d8d08395f39465da6fb3ec4.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon en espanol. · Ref #6447"
  },
  {
    "id": "ch-1781",
    "number": 1781,
    "name": "Nickelodeon Flanders",
    "category": "Infantiles",
    "url": "http://93.92.17.139:9981/stream/channelid/788918401?profile=pass",
    "description": "Canal de la categoría Kids: Nickelodeon Flanders. · Ref #6448"
  },
  {
    "id": "ch-1782",
    "number": 1782,
    "name": "Nickelodeon Global (576p)",
    "category": "Infantiles",
    "url": "http://62.210.114.45:4321/stream/nickelodeonruslithuania/master.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Global (576p). · Ref #6449"
  },
  {
    "id": "ch-1783",
    "number": 1783,
    "name": "Nickelodeon Junior (720p)",
    "category": "Infantiles",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nickelodeon_junior/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Junior (720p). · Ref #6450"
  },
  {
    "id": "ch-1784",
    "number": 1784,
    "name": "Nickelodeon Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://181.78.79.131:8000/play/a0qm",
    "description": "Canal de la categoría Kids: Nickelodeon Latin America (1080p). · Ref #6451"
  },
  {
    "id": "ch-1785",
    "number": 1785,
    "name": "Nickelodeon Pluto TV (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ca673e0d0bd6c2689c94ce3.m3u8",
    "description": "Canal de la categoría Animation;Kids: Nickelodeon Pluto TV (720p). · Ref #6452"
  },
  {
    "id": "ch-1786",
    "number": 1786,
    "name": "Nickelodeon Teen (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-60f5fabf0721880007cd50e3.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Teen (720p). · Ref #6453"
  },
  {
    "id": "ch-1787",
    "number": 1787,
    "name": "Nickelodeon Teen LatAm (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5fab09a8749b1a00077d35d2.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Teen LatAm (720p). · Ref #6454"
  },
  {
    "id": "ch-1788",
    "number": 1788,
    "name": "Nickelodeon Toons (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-645951c0e94c38000802d2cb.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Toons (720p). · Ref #6455"
  },
  {
    "id": "ch-1789",
    "number": 1789,
    "name": "Nickelodeon Toons LatAm (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-645952687cb4b100084ed52e.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon Toons LatAm (720p). · Ref #6456"
  },
  {
    "id": "ch-1790",
    "number": 1790,
    "name": "NickOnline HD (720p)",
    "category": "Infantiles",
    "url": "https://x1colegal.com/hls/stream.m3u8",
    "description": "Canal de la categoría Animation;Kids: NickOnline HD (720p). · Ref #6457"
  },
  {
    "id": "ch-1791",
    "number": 1791,
    "name": "NickOnline Bob Esponja (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://bob.x1co.com.br/hls/stream.m3u8",
    "description": "Canal de la categoría Animation;Kids: NickOnline Bob Esponja (720p) [Not 24/7]. · Ref #6458"
  },
  {
    "id": "ch-1792",
    "number": 1792,
    "name": "Nicktoons (Czech Republic)",
    "category": "Infantiles",
    "url": "http://88.212.15.50/live/test_nicktoons/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons (Czech Republic). · Ref #6461"
  },
  {
    "id": "ch-1793",
    "number": 1793,
    "name": "Nicktoons (France) (720p)",
    "category": "Infantiles",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nicktoons/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons (France) (720p). · Ref #6462"
  },
  {
    "id": "ch-1794",
    "number": 1794,
    "name": "Nicktoons (Germany)",
    "category": "Infantiles",
    "url": "http://94.130.48.67:8042/stream/112/index.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons (Germany). · Ref #6463"
  },
  {
    "id": "ch-1795",
    "number": 1795,
    "name": "Nicktoons (Hungary)",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/nicktoons_hungary/index.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons (Hungary). · Ref #6464"
  },
  {
    "id": "ch-1796",
    "number": 1796,
    "name": "Nicktoons (Poland) (576i)",
    "category": "Infantiles",
    "url": "http://92.114.85.87:8013/play/a008/index.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons (Poland) (576i). · Ref #6465"
  },
  {
    "id": "ch-1797",
    "number": 1797,
    "name": "Nicktoons (Romania) (576p)",
    "category": "Infantiles",
    "url": "http://91.235.165.117:8001/play/a061/index.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons (Romania) (576p). · Ref #6466"
  },
  {
    "id": "ch-1798",
    "number": 1798,
    "name": "Nicktoons (United States) (720p)",
    "category": "Infantiles",
    "url": "http://41.205.93.154/NICKTOONS/index.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons (United States) (720p). · Ref #6467"
  },
  {
    "id": "ch-1799",
    "number": 1799,
    "name": "Nicktoons (United States) CA",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-654ca7f92c1d3300086b608c.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons (United States) CA. · Ref #6468"
  },
  {
    "id": "ch-1800",
    "number": 1800,
    "name": "Nicktoons Adria (528p)",
    "category": "Infantiles",
    "url": "http://5.175.174.49:1234/stream/maxtvhr/nicktoonshr-1/master.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons Adria (528p). · Ref #6469"
  },
  {
    "id": "ch-1801",
    "number": 1801,
    "name": "Nicktoons Arabia (1080i)",
    "category": "Infantiles",
    "url": "http://85.237.89.159:3342/ar-s/OSN-Nick-Toons-HD/index.m3u8",
    "description": "Canal de la categoría Kids: Nicktoons Arabia (1080i). · Ref #6470"
  },
  {
    "id": "ch-1802",
    "number": 1802,
    "name": "Nigbati (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://viewmedia7219.bozztv.com/wmedia/viewmedia100/web_023/Stream/playlist.m3u8",
    "description": "Canal de la categoría Culture: Nigbati (720p) [Not 24/7]. · Ref #6477"
  },
  {
    "id": "ch-1803",
    "number": 1803,
    "name": "Nile Drama (576p)",
    "category": "Peliculas",
    "url": "http://185.9.2.18/chid_352/index.m3u8",
    "description": "Canal de la categoría Movies: Nile Drama (576p). · Ref #6480"
  },
  {
    "id": "ch-1804",
    "number": 1804,
    "name": "Ninja Kidz TV (1080p)",
    "category": "Infantiles",
    "url": "https://playworksdigital-ninjakidztv-1-us.vizio.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Ninja Kidz TV (1080p). · Ref #6485"
  },
  {
    "id": "ch-1805",
    "number": 1805,
    "name": "Nolly Africa (1080p)",
    "category": "Peliculas",
    "url": "https://amg02784-amg02784c2-amgplt0002.playout.now3.amagi.tv/ts-eu-w1-n2/playlist/amg02784-amg02784c2-amgplt0002/playlist.m3u8",
    "description": "Canal de la categoría Movies: Nolly Africa (1080p). · Ref #6500"
  },
  {
    "id": "ch-1806",
    "number": 1806,
    "name": "NonStop Kung Fu",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6728d33f030a2c0008edf4be.m3u8",
    "description": "Canal de la categoría Movies: NonStop Kung Fu. · Ref #6502"
  },
  {
    "id": "ch-1807",
    "number": 1807,
    "name": "NonStop Kung Fu DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6728d2be529ac9000830dc15.m3u8",
    "description": "Canal de la categoría Movies: NonStop Kung Fu DK. · Ref #6503"
  },
  {
    "id": "ch-1808",
    "number": 1808,
    "name": "NonStop Kung Fu NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6728d30cdaad7f000881d979.m3u8",
    "description": "Canal de la categoría Movies: NonStop Kung Fu NO. · Ref #6504"
  },
  {
    "id": "ch-1809",
    "number": 1809,
    "name": "Nordisk krim fra Viaplay",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64eca23c9c1e390008524ae6.m3u8",
    "description": "Canal de la categoría Series: Nordisk krim fra Viaplay. · Ref #6510"
  },
  {
    "id": "ch-1810",
    "number": 1810,
    "name": "Nosey (1080p)",
    "category": "Peliculas",
    "url": "https://nosey-intl-1-samsungau.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Nosey (1080p). · Ref #6521"
  },
  {
    "id": "ch-1811",
    "number": 1811,
    "name": "Nosey UK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dc2ba1a9c91420009db4858.m3u8",
    "description": "Canal de la categoría Series: Nosey UK. · Ref #6522"
  },
  {
    "id": "ch-1812",
    "number": 1812,
    "name": "NOST (720p)",
    "category": "Peliculas",
    "url": "https://a-cdn.klowdtv.com/live2/nost_720p/playlist.m3u8",
    "description": "Canal de la categoría Movies: NOST (720p). · Ref #6523"
  },
  {
    "id": "ch-1813",
    "number": 1813,
    "name": "Nostalgia (Bulgaria)",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a03q",
    "description": "Canal de la categoría Classic: Nostalgia (Bulgaria). · Ref #6524"
  },
  {
    "id": "ch-1814",
    "number": 1814,
    "name": "Nostalgia (Russia) (576p)",
    "category": "Peliculas",
    "url": "http://176.118.197.101/Nostalgiya/index.m3u8",
    "description": "Canal de la categoría Classic: Nostalgia (Russia) (576p). · Ref #6525"
  },
  {
    "id": "ch-1815",
    "number": 1815,
    "name": "Nostalgia TV (1080p)",
    "category": "Peliculas",
    "url": "https://hls02ns.antenaplay.ro/hls/nostalgia-hd/index.m3u8",
    "description": "Canal de la categoría Movies: Nostalgia TV (1080p). · Ref #6526"
  },
  {
    "id": "ch-1816",
    "number": 1816,
    "name": "Noticias RCN (720p)",
    "category": "Colombia",
    "url": "https://jmp2.uk/plu-67d9b0ebc290c9499046e88f.m3u8",
    "description": "Canal de la categoría News: Noticias RCN (720p). · Ref #6531"
  },
  {
    "id": "ch-1817",
    "number": 1817,
    "name": "Novela Channel (720p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://video1.getstreamhosting.com:1936/8284/8284/playlist.m3u8",
    "description": "Canal de la categoría Series: Novela Channel (720p) [Not 24/7]. · Ref #6550"
  },
  {
    "id": "ch-1818",
    "number": 1818,
    "name": "Novelisima (1080p)",
    "category": "Peliculas",
    "url": "http://138.59.177.78:9999/play/a0gg/index.m3u8",
    "description": "Canal de la categoría Series: Novelisima (1080p). · Ref #6551"
  },
  {
    "id": "ch-1819",
    "number": 1819,
    "name": "Novosilky TV (720p)",
    "category": "Peliculas",
    "url": "https://filmtvgroup.hopto.org:8080/NovosilkiTB/index.m3u8",
    "description": "Canal de la categoría Movies: Novosilky TV (720p). · Ref #6558"
  },
  {
    "id": "ch-1820",
    "number": 1820,
    "name": "NRWision (1080p)",
    "category": "Investigacion",
    "url": "https://fms.nrwision.de/live/ngrp:livestreamHD.stream/playlist.m3u8",
    "description": "Canal de la categoría Education: NRWision (1080p). · Ref #6584"
  },
  {
    "id": "ch-1821",
    "number": 1821,
    "name": "NTA International (576p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://api.visionip.tv/live/ASHTTP/visiontvuk-entertainment-ntai-hsslive-25f-4x3-MB/playlist.m3u8",
    "description": "Canal de la categoría Culture: NTA International (576p) [Not 24/7]. · Ref #6590"
  },
  {
    "id": "ch-1822",
    "number": 1822,
    "name": "NTV Series (576p)",
    "category": "Peliculas",
    "url": "https://cdn.ntv.ru/th_serial/playlist.m3u8",
    "description": "Canal de la categoría Series: NTV Series (576p). · Ref #6624"
  },
  {
    "id": "ch-1823",
    "number": 1823,
    "name": "NTV-Hit (576p)",
    "category": "Peliculas",
    "url": "http://178.134.1.158:8081/ntvhit/index.m3u8",
    "description": "Canal de la categoría Series: NTV-Hit (576p). · Ref #6631"
  },
  {
    "id": "ch-1824",
    "number": 1824,
    "name": "Numbers",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67f960c5441853fe50e7afc1.m3u8",
    "description": "Canal de la categoría Series: Numbers. · Ref #6643"
  },
  {
    "id": "ch-1825",
    "number": 1825,
    "name": "Numeros",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67f960680072d6b187a0682e.m3u8",
    "description": "Canal de la categoría Series: Numeros. · Ref #6644"
  },
  {
    "id": "ch-1826",
    "number": 1826,
    "name": "NYXT (1080p)",
    "category": "Investigacion",
    "url": "https://reflect-stream-bronxnet.cablecast.tv/live-10/live/live.m3u8",
    "description": "Canal de la categoría Culture: NYXT (1080p). · Ref #6652"
  },
  {
    "id": "ch-1827",
    "number": 1827,
    "name": "O Encantador de Caes",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-61099df8cee03b00074b2ecf.m3u8",
    "description": "Canal de la categoría Education: O Encantador de Caes. · Ref #6657"
  },
  {
    "id": "ch-1828",
    "number": 1828,
    "name": "O Reino Infantil",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f5c216df68f920007888315.m3u8",
    "description": "Canal de la categoría Kids: O Reino Infantil. · Ref #6658"
  },
  {
    "id": "ch-1829",
    "number": 1829,
    "name": "O! International (720p)",
    "category": "Infantiles",
    "url": "http://88.212.15.50/live/test_telekanal_o/playlist.m3u8",
    "description": "Canal de la categoría Kids: O! International (720p). · Ref #6659"
  },
  {
    "id": "ch-1830",
    "number": 1830,
    "name": "Oasis TV (Paraguay) (720p)",
    "category": "LatinosVariedades",
    "url": "https://video.hostingcaaguazu.com:19360/oasistv/oasistv.m3u8",
    "description": "Canal de la categoría Entertainment: Oasis TV (Paraguay) (720p). · Ref #6664"
  },
  {
    "id": "ch-1831",
    "number": 1831,
    "name": "Odisha TV (720p)",
    "category": "Investigacion",
    "url": "https://livetv.tarangplus.in/otv-origin/live/playlist.m3u8",
    "description": "Canal de la categoría Culture: Odisha TV (720p). · Ref #6680"
  },
  {
    "id": "ch-1832",
    "number": 1832,
    "name": "OF-TV Offenbach (720p)",
    "category": "Deportes",
    "url": "https://5864df9ceac85.streamlock.net/germanpictures-live/_definst_/mp4:streamschedule/playlist.m3u8",
    "description": "Canal de la categoría General: OF-TV Offenbach (720p). · Ref #6682"
  },
  {
    "id": "ch-1833",
    "number": 1833,
    "name": "Ofogh TV (1080p)",
    "category": "Investigacion",
    "url": "https://ncdn.telewebion.ir/ofogh/live/playlist.m3u8",
    "description": "Canal de la categoría Culture: Ofogh TV (1080p). · Ref #6683"
  },
  {
    "id": "ch-1834",
    "number": 1834,
    "name": "Oggy e as Baratas Tontas",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-63221bafdc6e110007b50270.m3u8",
    "description": "Canal de la categoría Kids: Oggy e as Baratas Tontas. · Ref #6684"
  },
  {
    "id": "ch-1835",
    "number": 1835,
    "name": "Oizmendi Telebista",
    "category": "Investigacion",
    "url": "https://zuzenean.oizmendi.eus/hls/z.m3u8",
    "description": "Canal de la categoría Culture: Oizmendi Telebista. · Ref #6694"
  },
  {
    "id": "ch-1836",
    "number": 1836,
    "name": "Okko Futbol (576p)",
    "category": "Deportes",
    "url": "http://178.124.179.122:8080/Setanta1/index.m3u8",
    "description": "Canal de la categoría Sports: Okko Futbol (576p). · Ref #6713"
  },
  {
    "id": "ch-1837",
    "number": 1837,
    "name": "Olelo 53 (720p)",
    "category": "Investigacion",
    "url": "https://cdn3.wowza.com/5/V2Y2VmhqMEFDTUkx/olelo/G0125_011/playlist.m3u8",
    "description": "Canal de la categoría Culture: Olelo 53 (720p). · Ref #6718"
  },
  {
    "id": "ch-1838",
    "number": 1838,
    "name": "Oli TV (Chile) (1080p)",
    "category": "LatinosVariedades",
    "url": "https://v4.tustreaming.cl/retroplaytv/index.m3u8",
    "description": "Canal de la categoría General: Oli TV (Chile) (1080p). · Ref #6721"
  },
  {
    "id": "ch-1839",
    "number": 1839,
    "name": "Oman Sports TV (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://partneta.cdn.mgmlcdn.com/omsport/smil:omsport.stream.smil/chunklist.m3u8",
    "description": "Canal de la categoría Sports: Oman Sports TV (1080p) [Not 24/7]. · Ref #6726"
  },
  {
    "id": "ch-1840",
    "number": 1840,
    "name": "Oman TV Cultural (1080p)",
    "category": "Investigacion",
    "url": "https://partwota.cdn.mgmlcdn.com/omcultural/smil:omcultural.stream.smil/chunklist.m3u8",
    "description": "Canal de la categoría Culture: Oman TV Cultural (1080p). · Ref #6728"
  },
  {
    "id": "ch-1841",
    "number": 1841,
    "name": "ON BiBi (1080p)",
    "category": "Infantiles",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=178",
    "description": "Canal de la categoría Kids: ON BiBi (1080p). · Ref #6753"
  },
  {
    "id": "ch-1842",
    "number": 1842,
    "name": "ON Cine",
    "category": "Peliculas",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=176",
    "description": "Canal de la categoría Series: ON Cine. · Ref #6754"
  },
  {
    "id": "ch-1843",
    "number": 1843,
    "name": "ON Golf (1080p)",
    "category": "Deportes",
    "url": "https://vmttv.dpdns.org/tv360/?id=vtvcab-23-golf-channel",
    "description": "Canal de la categoría Sports: ON Golf (1080p). · Ref #6757"
  },
  {
    "id": "ch-1844",
    "number": 1844,
    "name": "ON Kids (720p)",
    "category": "Infantiles",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=179",
    "description": "Canal de la categoría Kids: ON Kids (720p). · Ref #6759"
  },
  {
    "id": "ch-1845",
    "number": 1845,
    "name": "ON Movies (720p)",
    "category": "Peliculas",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=181",
    "description": "Canal de la categoría Movies: ON Movies (720p). · Ref #6761"
  },
  {
    "id": "ch-1846",
    "number": 1846,
    "name": "On Patrol: Live (1080p)",
    "category": "Peliculas",
    "url": "https://linear-1287.frequency.stream/mt/vizio/1287/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Series: On Patrol: Live (1080p). · Ref #6765"
  },
  {
    "id": "ch-1847",
    "number": 1847,
    "name": "ON Phim Viet (1080p)",
    "category": "Peliculas",
    "url": "https://vmttv.dpdns.org/tv360?id=175",
    "description": "Canal de la categoría Series: ON Phim Viet (1080p). · Ref #6766"
  },
  {
    "id": "ch-1848",
    "number": 1848,
    "name": "ON Sports HD (720p)",
    "category": "Deportes",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.208:9222",
    "description": "Canal de la categoría Sports: ON Sports HD (720p). · Ref #6767"
  },
  {
    "id": "ch-1849",
    "number": 1849,
    "name": "ON Sports+ (720p)",
    "category": "Deportes",
    "url": "http://antm.dynu.net:14285/rtp/232.84.1.220:9294",
    "description": "Canal de la categoría Entertainment;Sports: ON Sports+ (720p). · Ref #6768"
  },
  {
    "id": "ch-1850",
    "number": 1850,
    "name": "On The Case",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-62cd971cec90c20007081050.m3u8",
    "description": "Canal de la categoría Documentary: On The Case. · Ref #6770"
  },
  {
    "id": "ch-1851",
    "number": 1851,
    "name": "Onda TV (Peru) (1080p)",
    "category": "LatinosVariedades",
    "url": "https://v4.tustreaming.cl:2020/hls/ondatv/ondatv.m3u8",
    "description": "Canal de la categoría General: Onda TV (Peru) (1080p). · Ref #6782"
  },
  {
    "id": "ch-1852",
    "number": 1852,
    "name": "Ondambiental TV (360p)",
    "category": "Investigacion",
    "url": "https://stmv4.voxtvhd.com.br/ondastereo/ondastereo/playlist.m3u8",
    "description": "Canal de la categoría Culture;Music: Ondambiental TV (360p). · Ref #6784"
  },
  {
    "id": "ch-1853",
    "number": 1853,
    "name": "One 2 (1080p)",
    "category": "Deportes",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/one_2/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: One 2 (1080p). · Ref #6785"
  },
  {
    "id": "ch-1854",
    "number": 1854,
    "name": "One Golf (720p)",
    "category": "Deportes",
    "url": "http://162.250.201.58:6211/pk/ONEGOLF/index.m3u8",
    "description": "Canal de la categoría Sports: One Golf (720p). · Ref #6794"
  },
  {
    "id": "ch-1855",
    "number": 1855,
    "name": "One Nation TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://endour.net/hls/One_nationtv/index.m3u8",
    "description": "Canal de la categoría Culture: One Nation TV (720p) [Not 24/7]. · Ref #6796"
  },
  {
    "id": "ch-1856",
    "number": 1856,
    "name": "One Piece",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-69affcad8940750a23a7231a.m3u8",
    "description": "Canal de la categoría Animation: One Piece. · Ref #6798"
  },
  {
    "id": "ch-1857",
    "number": 1857,
    "name": "One Piece BR",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-624b1c8d4321e200073ee421.m3u8",
    "description": "Canal de la categoría Animation: One Piece BR. · Ref #6799"
  },
  {
    "id": "ch-1858",
    "number": 1858,
    "name": "One Piece CA",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62e94ec74823db0007277a8f.m3u8",
    "description": "Canal de la categoría Animation: One Piece CA. · Ref #6800"
  },
  {
    "id": "ch-1859",
    "number": 1859,
    "name": "One Piece FR",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6380c94947c72b0007ee9a13.m3u8",
    "description": "Canal de la categoría Animation: One Piece FR. · Ref #6801"
  },
  {
    "id": "ch-1860",
    "number": 1860,
    "name": "One Piece LatAm",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ff4b9ccf938f8000779eb99.m3u8",
    "description": "Canal de la categoría Animation: One Piece LatAm. · Ref #6802"
  },
  {
    "id": "ch-1861",
    "number": 1861,
    "name": "One Piece Spain",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-680ba8992472a7200a183eb5.m3u8",
    "description": "Canal de la categoría Animation: One Piece Spain. · Ref #6803"
  },
  {
    "id": "ch-1862",
    "number": 1862,
    "name": "One TV E-School Cambodia (1080p)",
    "category": "Investigacion",
    "url": "http://49.156.33.114:5080/live/streams/elearning.playlist.m3u8",
    "description": "Canal de la categoría Education: One TV E-School Cambodia (1080p). · Ref #6807"
  },
  {
    "id": "ch-1863",
    "number": 1863,
    "name": "Online TV Nusantara (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://5bf7b725107e5.streamlock.net/onlinetvnusantara/onlinetvnusantara/playlist.m3u8",
    "description": "Canal de la categoría Culture;General;Music;News: Online TV Nusantara (720p) [Not 24/7]. · Ref #6811"
  },
  {
    "id": "ch-1864",
    "number": 1864,
    "name": "ORF III HD (720p)",
    "category": "Investigacion",
    "url": "https://orf3.mdn.ors.at/orf/orf3/qxa/manifest.m3u8",
    "description": "Canal de la categoría Culture: ORF III HD (720p). · Ref #6835"
  },
  {
    "id": "ch-1865",
    "number": 1865,
    "name": "ORF Kids (720p)",
    "category": "Infantiles",
    "url": "https://web12.mdn.ors.at/orf/web12/qxa/manifest.mpd",
    "description": "Canal de la categoría Kids: ORF Kids (720p). · Ref #6836"
  },
  {
    "id": "ch-1866",
    "number": 1866,
    "name": "ORF Sport+",
    "category": "Deportes",
    "url": "https://test02.mdn.ors.at/orf/orfs/qxa/manifest.m3u8",
    "description": "Canal de la categoría Sports: ORF Sport+. · Ref #6837"
  },
  {
    "id": "ch-1867",
    "number": 1867,
    "name": "Orler TV (420p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://w1.mediastreaming.it/orlertv/livestream/playlist.m3u8",
    "description": "Canal de la categoría Culture: Orler TV (420p) [Not 24/7]. · Ref #6840"
  },
  {
    "id": "ch-1868",
    "number": 1868,
    "name": "Oscar Movies Bhojpuri (720p)",
    "category": "Peliculas",
    "url": "https://cdn.pishow.tv/ott/live/233/master.m3u8",
    "description": "Canal de la categoría Movies: Oscar Movies Bhojpuri (720p). · Ref #6849"
  },
  {
    "id": "ch-1869",
    "number": 1869,
    "name": "OSN Mezze (1080p)",
    "category": "Investigacion",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/mezze/index.m3u8",
    "description": "Canal de la categoría Documentary: OSN Mezze (1080p). · Ref #6854"
  },
  {
    "id": "ch-1870",
    "number": 1870,
    "name": "OSN Movies Action (1080p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/movies_action/index.m3u8",
    "description": "Canal de la categoría Movies: OSN Movies Action (1080p). · Ref #6855"
  },
  {
    "id": "ch-1871",
    "number": 1871,
    "name": "OSN Movies Hollywood (1080p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/movies_hollywood/index.m3u8",
    "description": "Canal de la categoría Movies: OSN Movies Hollywood (1080p). · Ref #6856"
  },
  {
    "id": "ch-1872",
    "number": 1872,
    "name": "OSN Series Prime (1080p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/crime/index.m3u8",
    "description": "Canal de la categoría Series: OSN Series Prime (1080p). · Ref #6857"
  },
  {
    "id": "ch-1873",
    "number": 1873,
    "name": "OUN (1080p)",
    "category": "Investigacion",
    "url": "https://live.knou.ac.kr/knou1/live1/playlist.m3u8",
    "description": "Canal de la categoría Education: OUN (1080p). · Ref #6871"
  },
  {
    "id": "ch-1874",
    "number": 1874,
    "name": "OuterSphere (1080p)",
    "category": "Peliculas",
    "url": "https://d3o593mz1glx8d.cloudfront.net/OuterSphere_US.m3u8",
    "description": "Canal de la categoría Movies;Series: OuterSphere (1080p). · Ref #6875"
  },
  {
    "id": "ch-1875",
    "number": 1875,
    "name": "Ovacion TV (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "http://cdn2.ujjina.com:1935/iptvovacion1/liveovacion1tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Ovacion TV (720p) [Not 24/7]. · Ref #6878"
  },
  {
    "id": "ch-1876",
    "number": 1876,
    "name": "Overtime (1080p)",
    "category": "Deportes",
    "url": "https://d1a8aq6t30gkqj.cloudfront.net/v1/amc_overtime_1/samsungheadend_us/latest/main/hls/playlist_hd.m3u8",
    "description": "Canal de la categoría Sports: Overtime (1080p). · Ref #6880"
  },
  {
    "id": "ch-1877",
    "number": 1877,
    "name": "Ozone TV",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/ozone/index.m3u8",
    "description": "Canal de la categoría Science: Ozone TV. · Ref #6888"
  },
  {
    "id": "ch-1878",
    "number": 1878,
    "name": "Pac-12 Insider (1080p)",
    "category": "Deportes",
    "url": "https://pac12-firetv.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Pac-12 Insider (1080p). · Ref #6892"
  },
  {
    "id": "ch-1879",
    "number": 1879,
    "name": "Paci Contemporary Channel (720p)",
    "category": "Investigacion",
    "url": "https://5f22d76e220e1.streamlock.net/pacicontemporarychannel/pacicontemporarychannel/playlist.m3u8",
    "description": "Canal de la categoría Culture: Paci Contemporary Channel (720p). · Ref #6893"
  },
  {
    "id": "ch-1880",
    "number": 1880,
    "name": "Paighan TV",
    "category": "Investigacion",
    "url": "https://cdn4.mjunoon.tv:8087/streamtest/107M/chunks.m3u8",
    "description": "Canal de la categoría Education;Religious: Paighan TV. · Ref #6899"
  },
  {
    "id": "ch-1881",
    "number": 1881,
    "name": "Pakapaka (1080p)",
    "category": "Infantiles",
    "url": "http://138.59.227.20:8000/play/a05t/index.m3u8",
    "description": "Canal de la categoría Kids: Pakapaka (1080p). · Ref #6900"
  },
  {
    "id": "ch-1882",
    "number": 1882,
    "name": "Palestine Edu (1080p)",
    "category": "Investigacion",
    "url": "https://pbc.furrera.ps/PalestineEDU/index.m3u8",
    "description": "Canal de la categoría Education: Palestine Edu (1080p). · Ref #6903"
  },
  {
    "id": "ch-1883",
    "number": 1883,
    "name": "Pamir TV (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "http://live.stream.cdn.pamirtv.com/ptv/d0dbe915091d400bd8ee7f27f0791303.sdp/index.m3u8",
    "description": "Canal de la categoría Culture;Music: Pamir TV (1080p) [Not 24/7]. · Ref #6912"
  },
  {
    "id": "ch-1884",
    "number": 1884,
    "name": "Paraguay TV (1080p)",
    "category": "LatinosVariedades",
    "url": "https://stream.paraguaytv.gov.py/memfs/bbe36fed-9b49-4d1d-adaa-4bd6d1b2e386.m3u8",
    "description": "Canal de la categoría General: Paraguay TV (1080p). · Ref #6932"
  },
  {
    "id": "ch-1885",
    "number": 1885,
    "name": "Paramount Movie Channel",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5cb0cae7a461406ffe3f5213.m3u8",
    "description": "Canal de la categoría Movies: Paramount Movie Channel. · Ref #6934"
  },
  {
    "id": "ch-1886",
    "number": 1886,
    "name": "Paramount Network (Netherlands)",
    "category": "Peliculas",
    "url": "http://195.184.91.188:8080/play/14/index.m3u8",
    "description": "Canal de la categoría Movies;Series: Paramount Network (Netherlands). · Ref #6935"
  },
  {
    "id": "ch-1887",
    "number": 1887,
    "name": "Paramount Network (United States) (1080p)",
    "category": "Peliculas",
    "url": "http://23.237.104.106:8080/USA_PARAMOUNT_NETWORK/index.m3u8",
    "description": "Canal de la categoría Movies;Series: Paramount Network (United States) (1080p). · Ref #6936"
  },
  {
    "id": "ch-1888",
    "number": 1888,
    "name": "Paramount+ Picks",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ff8c708653d080007361b14.m3u8",
    "description": "Canal de la categoría Movies: Paramount+ Picks. · Ref #6937"
  },
  {
    "id": "ch-1889",
    "number": 1889,
    "name": "Pardesi TV (720p)",
    "category": "Investigacion",
    "url": "http://stream.pardesitv.online/pardesi/tracks-v1a1/mono.m3u8",
    "description": "Canal de la categoría Culture: Pardesi TV (720p). · Ref #6941"
  },
  {
    "id": "ch-1890",
    "number": 1890,
    "name": "Patefona TV (720p)",
    "category": "Peliculas",
    "url": "https://tv.patefona.com/tv/live.m3u8",
    "description": "Canal de la categoría Classic;Culture: Patefona TV (720p). · Ref #6963"
  },
  {
    "id": "ch-1891",
    "number": 1891,
    "name": "Patriot (720p)",
    "category": "Peliculas",
    "url": "https://stream.smotrim.ru/hls2/static/playlist_4.m3u8",
    "description": "Canal de la categoría Movies: Patriot (720p). · Ref #6965"
  },
  {
    "id": "ch-1892",
    "number": 1892,
    "name": "Payam Javan TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://uni01rtmp.tulix.tv/kensecure/pjtv.stream/playlist.m3u8",
    "description": "Canal de la categoría Education: Payam Javan TV (720p) [Not 24/7]. · Ref #6968"
  },
  {
    "id": "ch-1893",
    "number": 1893,
    "name": "PBR RidePass (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-60d39387706fe50007fda8e8.m3u8",
    "description": "Canal de la categoría Sports: PBR RidePass (720p). · Ref #6977"
  },
  {
    "id": "ch-1894",
    "number": 1894,
    "name": "PBS KHET (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://khetdt.lls.pbs.org/out/v1/7ec7903413294b72bb64f83963d8ea9b/index.m3u8",
    "description": "Canal de la categoría Education: PBS KHET (1080p) [Not 24/7]. · Ref #6980"
  },
  {
    "id": "ch-1895",
    "number": 1895,
    "name": "PBS KQED (1080p)",
    "category": "Investigacion",
    "url": "https://kqeddt2.lls.pbs.org/kqeddt2-hls.m3u8",
    "description": "Canal de la categoría Education: PBS KQED (1080p). · Ref #6982"
  },
  {
    "id": "ch-1896",
    "number": 1896,
    "name": "PBS KVIE (1080p)",
    "category": "Investigacion",
    "url": "https://kviedt2.lls.pbs.org/kviedt2-hls.m3u8",
    "description": "Canal de la categoría Education: PBS KVIE (1080p). · Ref #6984"
  },
  {
    "id": "ch-1897",
    "number": 1897,
    "name": "PBS WEDQ (1080p)",
    "category": "Investigacion",
    "url": "https://wedqdt4.lls.pbs.org/wedqdt4-hls.m3u8",
    "description": "Canal de la categoría Education: PBS WEDQ (1080p). · Ref #6985"
  },
  {
    "id": "ch-1898",
    "number": 1898,
    "name": "PBS WJXT (720p)",
    "category": "Investigacion",
    "url": "https://dai.google.com/linear/hls/event/RDmbn03GRCOLNG1eetEKhg/master.m3u8",
    "description": "Canal de la categoría Education: PBS WJXT (720p). · Ref #6986"
  },
  {
    "id": "ch-1899",
    "number": 1899,
    "name": "PBS WNJT (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://wnjtdt.lls.pbs.org/out/v1/e62efd8d4f92403996425fc389df0ffd/index.m3u8",
    "description": "Canal de la categoría Education: PBS WNJT (1080p) [Not 24/7]. · Ref #6987"
  },
  {
    "id": "ch-1900",
    "number": 1900,
    "name": "PBS America (576p)",
    "category": "Investigacion",
    "url": "http://185.19.191.2:8090/PBS/index.m3u8",
    "description": "Canal de la categoría Education: PBS America (576p). · Ref #6988"
  },
  {
    "id": "ch-1901",
    "number": 1901,
    "name": "PBS Antiques Roadshow (1080p)",
    "category": "Peliculas",
    "url": "https://amg00953-pbsusa-antiroadshow-xumo-x6ud5.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: PBS Antiques Roadshow (1080p). · Ref #6989"
  },
  {
    "id": "ch-1902",
    "number": 1902,
    "name": "PBS Kids (720p)",
    "category": "Infantiles",
    "url": "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8",
    "description": "Canal de la categoría Education;Kids: PBS Kids (720p). · Ref #6990"
  },
  {
    "id": "ch-1903",
    "number": 1903,
    "name": "PBS Kids Alaska (1080p)",
    "category": "Infantiles",
    "url": "https://livestream.pbskids.org/out/v1/94b88ad58fc14f84a9382341f1c00b82/akst.m3u8",
    "description": "Canal de la categoría Education;Kids: PBS Kids Alaska (1080p). · Ref #6991"
  },
  {
    "id": "ch-1904",
    "number": 1904,
    "name": "PBS Kids Eastern/Central (720p)",
    "category": "Infantiles",
    "url": "https://2-fss-2.streamhoster.com/pl_140/amlst:200914-1298290/playlist.m3u8",
    "description": "Canal de la categoría Education;Kids: PBS Kids Eastern/Central (720p). · Ref #6992"
  },
  {
    "id": "ch-1905",
    "number": 1905,
    "name": "PBS Kids Hawaii (720p)",
    "category": "Infantiles",
    "url": "https://livestream.pbskids.org/out/v1/aa31792fee094b24b09045483f04d150/hast.m3u8",
    "description": "Canal de la categoría Education;Kids: PBS Kids Hawaii (720p). · Ref #6993"
  },
  {
    "id": "ch-1906",
    "number": 1906,
    "name": "PBS Kids Mountain (1080p)",
    "category": "Infantiles",
    "url": "https://livestream.pbskids.org/out/v1/3fe3030a2c8045a3932f4289d9eba3e6/mst.m3u8",
    "description": "Canal de la categoría Education;Kids: PBS Kids Mountain (1080p). · Ref #6994"
  },
  {
    "id": "ch-1907",
    "number": 1907,
    "name": "PBS Kids Pacific (1080p)",
    "category": "Infantiles",
    "url": "https://livestream.pbskids.org/out/v1/11f2e6b73eaa4887b3746cb863960e79/pst.m3u8",
    "description": "Canal de la categoría Education;Kids: PBS Kids Pacific (1080p). · Ref #6995"
  },
  {
    "id": "ch-1908",
    "number": 1908,
    "name": "PBS Nature (1080p)",
    "category": "Peliculas",
    "url": "https://d3mr43kyql7wgk.cloudfront.net/PBS_Nature.m3u8",
    "description": "Canal de la categoría Series: PBS Nature (1080p). · Ref #6996"
  },
  {
    "id": "ch-1909",
    "number": 1909,
    "name": "Pele",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/hop_pele/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Pele. · Ref #7012"
  },
  {
    "id": "ch-1910",
    "number": 1910,
    "name": "Peppa Pig",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5d14fb6c84dd37df3b4290c5.m3u8",
    "description": "Canal de la categoría Kids: Peppa Pig. · Ref #7021"
  },
  {
    "id": "ch-1911",
    "number": 1911,
    "name": "Pequeradio (1080p)",
    "category": "Infantiles",
    "url": "https://vps-9f1e2662.vps.ovh.net/hls/antenitatv.m3u8",
    "description": "Canal de la categoría Music: Pequeradio (1080p). · Ref #7023"
  },
  {
    "id": "ch-1912",
    "number": 1912,
    "name": "Peques TV (720p)",
    "category": "Infantiles",
    "url": "https://live-evg7.tv360.bitel.com.pe/bitel/pequestv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Peques TV (720p). · Ref #7024"
  },
  {
    "id": "ch-1913",
    "number": 1913,
    "name": "Perry Mason",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6197086891ddd4000739941a.m3u8",
    "description": "Canal de la categoría Series: Perry Mason. · Ref #7027"
  },
  {
    "id": "ch-1914",
    "number": 1914,
    "name": "Perry Mason CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63e20bd160bc8f0008b4c949.m3u8",
    "description": "Canal de la categoría Series: Perry Mason CA. · Ref #7028"
  },
  {
    "id": "ch-1915",
    "number": 1915,
    "name": "Persiana Cinema",
    "category": "Peliculas",
    "url": "https://cinehls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Persiana Cinema. · Ref #7031"
  },
  {
    "id": "ch-1916",
    "number": 1916,
    "name": "Persiana Docs",
    "category": "Investigacion",
    "url": "https://scihls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Documentary: Persiana Docs. · Ref #7033"
  },
  {
    "id": "ch-1917",
    "number": 1917,
    "name": "Persiana Family",
    "category": "Peliculas",
    "url": "https://familyhls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Persiana Family. · Ref #7034"
  },
  {
    "id": "ch-1918",
    "number": 1918,
    "name": "Persiana Fight",
    "category": "Deportes",
    "url": "https://fighthls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Sports: Persiana Fight. · Ref #7035"
  },
  {
    "id": "ch-1919",
    "number": 1919,
    "name": "Persiana Iranian",
    "category": "Peliculas",
    "url": "https://irhls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Persiana Iranian. · Ref #7037"
  },
  {
    "id": "ch-1920",
    "number": 1920,
    "name": "Persiana Junior",
    "category": "Infantiles",
    "url": "https://junhls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Kids: Persiana Junior. · Ref #7038"
  },
  {
    "id": "ch-1921",
    "number": 1921,
    "name": "Persiana Korea",
    "category": "Peliculas",
    "url": "https://korhls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Persiana Korea. · Ref #7039"
  },
  {
    "id": "ch-1922",
    "number": 1922,
    "name": "Persiana Latino",
    "category": "Peliculas",
    "url": "https://latinohls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Persiana Latino. · Ref #7040"
  },
  {
    "id": "ch-1923",
    "number": 1923,
    "name": "Persiana Medical",
    "category": "Investigacion",
    "url": "https://phd2hls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Education: Persiana Medical. · Ref #7041"
  },
  {
    "id": "ch-1924",
    "number": 1924,
    "name": "Persiana Nostalgia",
    "category": "Peliculas",
    "url": "https://noshls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Classic;Music: Persiana Nostalgia. · Ref #7042"
  },
  {
    "id": "ch-1925",
    "number": 1925,
    "name": "Persiana Plus",
    "category": "Peliculas",
    "url": "https://euhls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: Persiana Plus. · Ref #7043"
  },
  {
    "id": "ch-1926",
    "number": 1926,
    "name": "Persiana Series",
    "category": "Peliculas",
    "url": "https://onehls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Series: Persiana Series. · Ref #7045"
  },
  {
    "id": "ch-1927",
    "number": 1927,
    "name": "Persiana Teen",
    "category": "Infantiles",
    "url": "https://kphls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Kids: Persiana Teen. · Ref #7046"
  },
  {
    "id": "ch-1928",
    "number": 1928,
    "name": "Persiana Travel",
    "category": "Investigacion",
    "url": "https://ptravelhls.persiana.live/hls/stream.m3u8",
    "description": "Canal de la categoría Documentary: Persiana Travel. · Ref #7047"
  },
  {
    "id": "ch-1929",
    "number": 1929,
    "name": "Perviy otdel (1080p)",
    "category": "Peliculas",
    "url": "https://cdn-dvr.ntv.ru/Perviy_otdel/index.m3u8",
    "description": "Canal de la categoría Series: Perviy otdel (1080p). · Ref #7052"
  },
  {
    "id": "ch-1930",
    "number": 1930,
    "name": "Pes (1080p)",
    "category": "Peliculas",
    "url": "https://cdn-dvr.ntv.ru/Pes/index.m3u8",
    "description": "Canal de la categoría Series: Pes (1080p). · Ref #7055"
  },
  {
    "id": "ch-1931",
    "number": 1931,
    "name": "PFL MMA (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-64f6180130ab3300083d896b.m3u8",
    "description": "Canal de la categoría Sports: PFL MMA (720p). · Ref #7060"
  },
  {
    "id": "ch-1932",
    "number": 1932,
    "name": "PGA Tour (1080p)",
    "category": "Deportes",
    "url": "https://d11k1mnrgfposz.cloudfront.net/playlist.m3u8",
    "description": "Canal de la categoría Sports: PGA Tour (1080p). · Ref #7061"
  },
  {
    "id": "ch-1933",
    "number": 1933,
    "name": "Pingviins (720p)",
    "category": "Infantiles",
    "url": "https://sirius.greenhosting.ru/PingvinRu/video.m3u8",
    "description": "Canal de la categoría Animation;Kids: Pingviins (720p). · Ref #7077"
  },
  {
    "id": "ch-1934",
    "number": 1934,
    "name": "Pitaara (1080p)",
    "category": "Peliculas",
    "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/500a6b45f5ae41dda445d912b59eaa09/index.m3u8",
    "description": "Canal de la categoría Movies: Pitaara (1080p). · Ref #7079"
  },
  {
    "id": "ch-1935",
    "number": 1935,
    "name": "Pixel TV (720p)",
    "category": "Infantiles",
    "url": "https://cdn15.live-tv.cloud/ua_infinitas_tv/pixel-abr/playlist.m3u8",
    "description": "Canal de la categoría Kids: Pixel TV (720p). · Ref #7082"
  },
  {
    "id": "ch-1936",
    "number": 1936,
    "name": "PK Sports (720p)",
    "category": "Deportes",
    "url": "https://lbgo.bozztv.com/ssh101/ssh101/pksportshd/playlist.m3u8",
    "description": "Canal de la categoría Sports: PK Sports (720p). · Ref #7084"
  },
  {
    "id": "ch-1937",
    "number": 1937,
    "name": "Placid (1080p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://toy.vcdn.fyi/placid/index.m3u8",
    "description": "Canal de la categoría Animation: Placid (1080p) [Not 24/7]. · Ref #7086"
  },
  {
    "id": "ch-1938",
    "number": 1938,
    "name": "Platzi TV (1080p)",
    "category": "Investigacion",
    "url": "https://mdstrm.com/live-stream-playlist/629a63ae8df27c082901f78b.m3u8",
    "description": "Canal de la categoría Education: Platzi TV (1080p). · Ref #7092"
  },
  {
    "id": "ch-1939",
    "number": 1939,
    "name": "Plim Plim (1080p)",
    "category": "Infantiles",
    "url": "http://45.70.168.162:1503/play/a02a/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Plim Plim (1080p). · Ref #7102"
  },
  {
    "id": "ch-1940",
    "number": 1940,
    "name": "Plus TV (Ecuador) (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://plustv.streamseguro.com:5443/LiveApp/streams/streaming.m3u8",
    "description": "Canal de la categoría General: Plus TV (Ecuador) (720p) [Not 24/7]. · Ref #7106"
  },
  {
    "id": "ch-1941",
    "number": 1941,
    "name": "Plus TV (Panama) (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://vcp4.myplaytv.com:1936/plustv/plustv/playlist.m3u8",
    "description": "Canal de la categoría News: Plus TV (Panama) (720p) [Not 24/7]. · Ref #7107"
  },
  {
    "id": "ch-1942",
    "number": 1942,
    "name": "PLUSPLUS",
    "category": "Infantiles",
    "url": "http://194.213.121.1:4321/udp/228.0.3.61:1234",
    "description": "Canal de la categoría Kids: PLUSPLUS. · Ref #7109"
  },
  {
    "id": "ch-1943",
    "number": 1943,
    "name": "Pluto Classic Movie Westerns",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66dad50215d2c60008d7afbd.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto Classic Movie Westerns. · Ref #7110"
  },
  {
    "id": "ch-1944",
    "number": 1944,
    "name": "Pluto TV 90's Classics",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66b4990746762a00084c2f78.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV 90's Classics. · Ref #7111"
  },
  {
    "id": "ch-1945",
    "number": 1945,
    "name": "Pluto TV A La Mexicana",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dfcde52d28b09000a42d7a2.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV A La Mexicana. · Ref #7112"
  },
  {
    "id": "ch-1946",
    "number": 1946,
    "name": "Pluto TV Action",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-561d7d484dc7c8770484914a.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Action. · Ref #7113"
  },
  {
    "id": "ch-1947",
    "number": 1947,
    "name": "Pluto TV Action Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62ea3c2e4823db00072788ed.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Action Movies. · Ref #7114"
  },
  {
    "id": "ch-1948",
    "number": 1948,
    "name": "Pluto TV Adult Animation",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f68bd2135aeda9ddf0ef54.m3u8",
    "description": "Canal de la categoría Animation;Comedy: Pluto TV Adult Animation. · Ref #7115"
  },
  {
    "id": "ch-1949",
    "number": 1949,
    "name": "Pluto TV Adventure",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69d7ebb726eeec84158e28cb.m3u8",
    "description": "Canal de la categoría Entertainment;Outdoor;Series: Pluto TV Adventure. · Ref #7116"
  },
  {
    "id": "ch-1950",
    "number": 1950,
    "name": "Pluto TV Adventure CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-653bdb0fbdf3cf00089cc395.m3u8",
    "description": "Canal de la categoría Entertainment;Outdoor;Series: Pluto TV Adventure CA. · Ref #7117"
  },
  {
    "id": "ch-1951",
    "number": 1951,
    "name": "Pluto TV Alberto Sordi",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-661f8f01801af800083d9d81.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Alberto Sordi. · Ref #7118"
  },
  {
    "id": "ch-1952",
    "number": 1952,
    "name": "Pluto TV Alien Invasion (Germany)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-6462190b7cb4b1000862dd60.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Alien Invasion (Germany). · Ref #7119"
  },
  {
    "id": "ch-1953",
    "number": 1953,
    "name": "Pluto TV Alien Invasion (Sweden)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-650999b86a841400083bd1ab.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Alien Invasion (Sweden). · Ref #7120"
  },
  {
    "id": "ch-1954",
    "number": 1954,
    "name": "Pluto TV Aliens",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6806d65e84f24b70109485fa.m3u8",
    "description": "Canal de la categoría Documentary;Series: Pluto TV Aliens. · Ref #7121"
  },
  {
    "id": "ch-1955",
    "number": 1955,
    "name": "Pluto TV American True Crime",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-692ebafce72f03e07e7df985.m3u8",
    "description": "Canal de la categoría Documentary;Series: Pluto TV American True Crime. · Ref #7122"
  },
  {
    "id": "ch-1956",
    "number": 1956,
    "name": "Pluto TV Animais",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-6474aa984cfc2c0008883a92.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Animais. · Ref #7124"
  },
  {
    "id": "ch-1957",
    "number": 1957,
    "name": "Pluto TV Animales",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-600ae6a78d801e0007117d21.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Animales. · Ref #7125"
  },
  {
    "id": "ch-1958",
    "number": 1958,
    "name": "Pluto TV Animals",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5d767ae7b456c8cf265ce922.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Animals. · Ref #7126"
  },
  {
    "id": "ch-1959",
    "number": 1959,
    "name": "Pluto TV Animals GB",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5ddf8ea0d000120009bcad83.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Animals GB. · Ref #7127"
  },
  {
    "id": "ch-1960",
    "number": 1960,
    "name": "Pluto TV Animation",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-612f761008a9e50007984ba0.m3u8",
    "description": "Canal de la categoría Animation;Comedy: Pluto TV Animation. · Ref #7128"
  },
  {
    "id": "ch-1961",
    "number": 1961,
    "name": "Pluto TV Animaux",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-60925a44f0350600075a1fdc.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Animaux. · Ref #7129"
  },
  {
    "id": "ch-1962",
    "number": 1962,
    "name": "Pluto TV Anime",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5812b7d3249444e05d09cc49.m3u8",
    "description": "Canal de la categoría Animation: Pluto TV Anime. · Ref #7130"
  },
  {
    "id": "ch-1963",
    "number": 1963,
    "name": "Pluto TV Anime BR",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f12136385bccc00070142ed.m3u8",
    "description": "Canal de la categoría Animation: Pluto TV Anime BR. · Ref #7131"
  },
  {
    "id": "ch-1964",
    "number": 1964,
    "name": "Pluto TV Anime CA",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-68d25b620a0f3829b116bb6f.m3u8",
    "description": "Canal de la categoría Animation: Pluto TV Anime CA. · Ref #7132"
  },
  {
    "id": "ch-1965",
    "number": 1965,
    "name": "Pluto TV Anime LatAm",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5dcde17bf6591d0009839e02.m3u8",
    "description": "Canal de la categoría Animation: Pluto TV Anime LatAm. · Ref #7133"
  },
  {
    "id": "ch-1966",
    "number": 1966,
    "name": "Pluto TV Anime Acao",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-604b79c558393100078faeef.m3u8",
    "description": "Canal de la categoría Animation: Pluto TV Anime Acao. · Ref #7134"
  },
  {
    "id": "ch-1967",
    "number": 1967,
    "name": "Pluto TV Anime Movies",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67ed8f7e443f0671bc2b2368.m3u8",
    "description": "Canal de la categoría Animation: Pluto TV Anime Movies. · Ref #7136"
  },
  {
    "id": "ch-1968",
    "number": 1968,
    "name": "Pluto TV Aventura",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ddc266f80e3550009136843.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Aventura. · Ref #7137"
  },
  {
    "id": "ch-1969",
    "number": 1969,
    "name": "Pluto TV Aventure",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-611e7811eb9daf000764cbfd.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Aventure. · Ref #7138"
  },
  {
    "id": "ch-1970",
    "number": 1970,
    "name": "Pluto TV Bang Bang",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-663b9dc7cb3ea10008f1a0ce.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Bang Bang. · Ref #7139"
  },
  {
    "id": "ch-1971",
    "number": 1971,
    "name": "Pluto TV Brigade Criminelle",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-684bf01df7d8b74b625b7dd1.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Brigade Criminelle. · Ref #7140"
  },
  {
    "id": "ch-1972",
    "number": 1972,
    "name": "Pluto TV Britain at War",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-625e8cb585ef320007806caf.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Britain at War. · Ref #7141"
  },
  {
    "id": "ch-1973",
    "number": 1973,
    "name": "Pluto TV Britische Serien",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-677e5a3d7bffa6000808dbf2.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Britische Serien. · Ref #7142"
  },
  {
    "id": "ch-1974",
    "number": 1974,
    "name": "Pluto TV Bud & Terence (Germany)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64be7398e4391c0008cdedfe.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Bud & Terence (Germany). · Ref #7143"
  },
  {
    "id": "ch-1975",
    "number": 1975,
    "name": "Pluto TV Bud & Terence (Sweden)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65b917720d9ab4000833f323.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Bud & Terence (Sweden). · Ref #7144"
  },
  {
    "id": "ch-1976",
    "number": 1976,
    "name": "Pluto TV Bud & Terence (Sweden) DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65b915b1dc10a40008d53797.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Bud & Terence (Sweden) DK. · Ref #7145"
  },
  {
    "id": "ch-1977",
    "number": 1977,
    "name": "Pluto TV Bud & Terence (Sweden) NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65b916ec3af63d00084c5841.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Bud & Terence (Sweden) NO. · Ref #7146"
  },
  {
    "id": "ch-1978",
    "number": 1978,
    "name": "Pluto TV Catastrofes",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-645a309c5a0cd5000873f609.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Catastrofes. · Ref #7151"
  },
  {
    "id": "ch-1979",
    "number": 1979,
    "name": "Pluto TV Christmas tutto l'anno",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-612e05b885183d0007958101.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Christmas tutto l'anno. · Ref #7152"
  },
  {
    "id": "ch-1980",
    "number": 1980,
    "name": "Pluto TV Cine Accion",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dcb62e63d4d8f0009f36881.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Accion. · Ref #7153"
  },
  {
    "id": "ch-1981",
    "number": 1981,
    "name": "Pluto TV Cine Clasico",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-609059dc63be6e0007b4eca6.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Clasico. · Ref #7154"
  },
  {
    "id": "ch-1982",
    "number": 1982,
    "name": "Pluto TV Cine Classicos",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5fa1612a669ba0000702017b.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Classicos. · Ref #7155"
  },
  {
    "id": "ch-1983",
    "number": 1983,
    "name": "Pluto TV Cine Comedia (Germany)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f1ac8099c49f600076579b2.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Comedia (Germany). · Ref #7156"
  },
  {
    "id": "ch-1984",
    "number": 1984,
    "name": "Pluto TV Cine Comedia (United States)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f513564e4622a0007c578c0.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Comedia (United States). · Ref #7157"
  },
  {
    "id": "ch-1985",
    "number": 1985,
    "name": "Pluto TV Cine Comedia (United States) BR",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f12101f0b12f00007844c7c.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Comedia (United States) BR. · Ref #7158"
  },
  {
    "id": "ch-1986",
    "number": 1986,
    "name": "Pluto TV Cine Comedia (United States) LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dcdde78f080d900098550e4.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Comedia (United States) LatAm. · Ref #7159"
  },
  {
    "id": "ch-1987",
    "number": 1987,
    "name": "Pluto TV Cine Comedia Romantica",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62545ed3dab4380007582f7c.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Comedia Romantica. · Ref #7160"
  },
  {
    "id": "ch-1988",
    "number": 1988,
    "name": "Pluto TV Cine Crime",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6479ff764f5ba5000878dfe2.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Crime. · Ref #7161"
  },
  {
    "id": "ch-1989",
    "number": 1989,
    "name": "Pluto TV Cine Crimen",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-624af40c004f8000079b784d.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Crimen. · Ref #7162"
  },
  {
    "id": "ch-1990",
    "number": 1990,
    "name": "Pluto TV Cine de autor",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60cc807324d60a0007708dc8.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine de autor. · Ref #7163"
  },
  {
    "id": "ch-1991",
    "number": 1991,
    "name": "Pluto TV Cine Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f1210d14ae1f80007bafb1d.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Drama. · Ref #7164"
  },
  {
    "id": "ch-1992",
    "number": 1992,
    "name": "Pluto TV Cine Drama LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dcddfcb229eff00091b6bdf.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Drama LatAm. · Ref #7165"
  },
  {
    "id": "ch-1993",
    "number": 1993,
    "name": "Pluto TV Cine Estelar",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dcde437229eff00091b6c30.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Estelar. · Ref #7166"
  },
  {
    "id": "ch-1994",
    "number": 1994,
    "name": "Pluto TV Cine Familia",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f171f032cd22e0007f17f3d.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Familia. · Ref #7167"
  },
  {
    "id": "ch-1995",
    "number": 1995,
    "name": "Pluto TV Cine Familia LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dd6ddb30a1d8a000908ed4c.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Familia LatAm. · Ref #7168"
  },
  {
    "id": "ch-1996",
    "number": 1996,
    "name": "Pluto TV Cine Inspiracao",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5fa991b1f09e020007e78626.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Inspiracao. · Ref #7169"
  },
  {
    "id": "ch-1997",
    "number": 1997,
    "name": "Pluto TV Cine Inspirador",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6806d519fea7414f33f57016.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Inspirador. · Ref #7170"
  },
  {
    "id": "ch-1998",
    "number": 1998,
    "name": "Pluto TV Cine Romance",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f171f988ab9780007fa95ea.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Romance. · Ref #7171"
  },
  {
    "id": "ch-1999",
    "number": 1999,
    "name": "Pluto TV Cine Romance LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dd7ea2aeab5230009986735.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Romance LatAm. · Ref #7172"
  },
  {
    "id": "ch-2000",
    "number": 2000,
    "name": "Pluto TV Cine Romantico",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f1ac9a2d3611d0007a844bb.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Romantico. · Ref #7173"
  },
  {
    "id": "ch-2001",
    "number": 2001,
    "name": "Pluto TV Cine Sucessos",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f120e94a5714d00074576a1.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Sucessos. · Ref #7174"
  },
  {
    "id": "ch-2002",
    "number": 2002,
    "name": "Pluto TV Cine Suspenso",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ddc4e8bcbb9010009b4e84f.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Suspenso. · Ref #7175"
  },
  {
    "id": "ch-2003",
    "number": 2003,
    "name": "Pluto TV Cinema Italiano",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-608aa7d8359b270007861489.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cinema Italiano. · Ref #7176"
  },
  {
    "id": "ch-2004",
    "number": 2004,
    "name": "Pluto TV Cinema Orientale",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6786235bd648bf0008c2780a.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cinema Orientale. · Ref #7177"
  },
  {
    "id": "ch-2005",
    "number": 2005,
    "name": "Pluto TV Classic TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d134a74ca91eedee1630faa.m3u8",
    "description": "Canal de la categoría Classic: Pluto TV Classic TV. · Ref #7178"
  },
  {
    "id": "ch-2006",
    "number": 2006,
    "name": "Pluto TV Classic TV Variety",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68d25c623175a2780d051d3a.m3u8",
    "description": "Canal de la categoría Classic: Pluto TV Classic TV Variety. · Ref #7179"
  },
  {
    "id": "ch-2007",
    "number": 2007,
    "name": "Pluto TV Comedias Romanticas",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655b5d865812e80008843bd1.m3u8",
    "description": "Canal de la categoría Comedy;Movies: Pluto TV Comedias Romanticas. · Ref #7182"
  },
  {
    "id": "ch-2008",
    "number": 2008,
    "name": "Pluto TV Comedies Cultes",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67b4b2d976a934282e92d71c.m3u8",
    "description": "Canal de la categoría Comedy;Movies: Pluto TV Comedies Cultes. · Ref #7184"
  },
  {
    "id": "ch-2009",
    "number": 2009,
    "name": "Pluto TV Comedy Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62ea3d24b8e02600071fa296.m3u8",
    "description": "Canal de la categoría Comedy;Movies: Pluto TV Comedy Movies. · Ref #7187"
  },
  {
    "id": "ch-2010",
    "number": 2010,
    "name": "Pluto TV Competition",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-603fde9026ecbf0007752c2c.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Competition. · Ref #7189"
  },
  {
    "id": "ch-2011",
    "number": 2011,
    "name": "Pluto TV Conspiracy",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5d4ae94ef1a1bbb350ca41bb.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Conspiracy. · Ref #7190"
  },
  {
    "id": "ch-2012",
    "number": 2012,
    "name": "Pluto TV Crime",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5e7b6c60fd20c50007910bf5.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Crime. · Ref #7192"
  },
  {
    "id": "ch-2013",
    "number": 2013,
    "name": "Pluto TV Crime GB",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d767790d0438aceb41d03ae.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Crime GB. · Ref #7193"
  },
  {
    "id": "ch-2014",
    "number": 2014,
    "name": "Pluto TV Crime Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f31fd1b4c510e00071c3103.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Crime Drama. · Ref #7194"
  },
  {
    "id": "ch-2015",
    "number": 2015,
    "name": "Pluto TV Crime Drama CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e92708a7ce600007b2676a.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Crime Drama CA. · Ref #7195"
  },
  {
    "id": "ch-2016",
    "number": 2016,
    "name": "Pluto TV Crime Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f4d8594eb979c0007706de7.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Crime Movies. · Ref #7196"
  },
  {
    "id": "ch-2017",
    "number": 2017,
    "name": "Pluto TV Cult Films (Germany)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5c5c31f2f21b553c1f673fb0.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cult Films (Germany). · Ref #7199"
  },
  {
    "id": "ch-2018",
    "number": 2018,
    "name": "Pluto TV Cult Films (United States)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5c665db3e6c01b72c4977bc2.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cult Films (United States). · Ref #7200"
  },
  {
    "id": "ch-2019",
    "number": 2019,
    "name": "Pluto TV Danske klassikere",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67d2b814fe36d6e7b1d2318a.m3u8",
    "description": "Canal de la categoría Classic;Movies: Pluto TV Danske klassikere. · Ref #7201"
  },
  {
    "id": "ch-2020",
    "number": 2020,
    "name": "Pluto TV Dating (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-682318568e6c0f2f6c6e0038.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Dating (720p). · Ref #7202"
  },
  {
    "id": "ch-2021",
    "number": 2021,
    "name": "Pluto TV Deportes",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5dcde07af1c85b0009b18651.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Deportes. · Ref #7203"
  },
  {
    "id": "ch-2022",
    "number": 2022,
    "name": "Pluto TV Desenhos Classicos",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655e5c4d2c46f3000877a54b.m3u8",
    "description": "Canal de la categoría Classic: Pluto TV Desenhos Classicos. · Ref #7204"
  },
  {
    "id": "ch-2023",
    "number": 2023,
    "name": "Pluto TV Documentari",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-608aa8a5709d6b0007b132fe.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Documentari. · Ref #7208"
  },
  {
    "id": "ch-2024",
    "number": 2024,
    "name": "Pluto TV Dog el cazarrecompensas",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f9992c685a2a80007fa414a.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Dog el cazarrecompensas. · Ref #7209"
  },
  {
    "id": "ch-2025",
    "number": 2025,
    "name": "Pluto TV Dokumentar",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-62b1e2498261390007f25c98.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Dokumentar. · Ref #7210"
  },
  {
    "id": "ch-2026",
    "number": 2026,
    "name": "Pluto TV Dokumentar DK",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-62b30b0060a9ca0007d628b4.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Dokumentar DK. · Ref #7211"
  },
  {
    "id": "ch-2027",
    "number": 2027,
    "name": "Pluto TV Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5b4e92e4694c027be6ecece1.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Drama. · Ref #7212"
  },
  {
    "id": "ch-2028",
    "number": 2028,
    "name": "Pluto TV Drama Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62bdb0bcd707b9000739d2e5.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Drama Movies. · Ref #7213"
  },
  {
    "id": "ch-2029",
    "number": 2029,
    "name": "Pluto TV Dramas Coreanos",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6185a9a88b2ce30007de5128.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Dramas Coreanos. · Ref #7214"
  },
  {
    "id": "ch-2030",
    "number": 2030,
    "name": "Pluto TV Dramas Coreanos Teen",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6661d5424b10960008599fa3.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Dramas Coreanos Teen. · Ref #7215"
  },
  {
    "id": "ch-2031",
    "number": 2031,
    "name": "Pluto TV E-Sports",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5ff3934600d4c7000733ff49.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV E-Sports. · Ref #7216"
  },
  {
    "id": "ch-2032",
    "number": 2032,
    "name": "Pluto TV Esportes",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5f32d2db0af67400077f29c4.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Esportes. · Ref #7218"
  },
  {
    "id": "ch-2033",
    "number": 2033,
    "name": "Pluto TV Estrellas de Accion",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5e972a21ad709d00074195ba.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Estrellas de Accion. · Ref #7220"
  },
  {
    "id": "ch-2034",
    "number": 2034,
    "name": "Pluto TV Explore",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5ad9b8551b95267e225e59c1.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Explore. · Ref #7221"
  },
  {
    "id": "ch-2035",
    "number": 2035,
    "name": "Pluto TV Family Movie Club",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dc3fc6b9133f500099c7d98.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Family Movie Club. · Ref #7222"
  },
  {
    "id": "ch-2036",
    "number": 2036,
    "name": "Pluto TV Fantastic",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5b64a245a202b3337f09e51d.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Fantastic. · Ref #7223"
  },
  {
    "id": "ch-2037",
    "number": 2037,
    "name": "Pluto TV Fantasy & Horror",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-685041d936c9361b1921c26c.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Fantasy & Horror. · Ref #7224"
  },
  {
    "id": "ch-2038",
    "number": 2038,
    "name": "Pluto TV FBI",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693adae77f21340ef9746f56.m3u8",
    "description": "Canal de la categoría Series: Pluto TV FBI. · Ref #7225"
  },
  {
    "id": "ch-2039",
    "number": 2039,
    "name": "Pluto TV Ficcao Cientifica",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5fa15ad6367e170007cdd098.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Ficcao Cientifica. · Ref #7226"
  },
  {
    "id": "ch-2040",
    "number": 2040,
    "name": "Pluto TV Film (Germany)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-608aa17fb9f4490007e6419a.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film (Germany). · Ref #7227"
  },
  {
    "id": "ch-2041",
    "number": 2041,
    "name": "Pluto TV Film (Sweden)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c0afa0a09bbe00078f8378.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film (Sweden). · Ref #7228"
  },
  {
    "id": "ch-2042",
    "number": 2042,
    "name": "Pluto TV Film (Sweden) DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c09515fbb4b50007d221f5.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film (Sweden) DK. · Ref #7229"
  },
  {
    "id": "ch-2043",
    "number": 2043,
    "name": "Pluto TV Film (Sweden) NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c1e1e55deef000075aed0c.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film (Sweden) NO. · Ref #7230"
  },
  {
    "id": "ch-2044",
    "number": 2044,
    "name": "Pluto TV Film Azione",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-608aa20a2e7f270007c4878d.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film Azione. · Ref #7231"
  },
  {
    "id": "ch-2045",
    "number": 2045,
    "name": "Pluto TV Film Commedia",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-608aa512d67fd900072323db.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film Commedia. · Ref #7232"
  },
  {
    "id": "ch-2046",
    "number": 2046,
    "name": "Pluto TV Film Romantici",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-608aa4a4cc92820007b663af.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film Romantici. · Ref #7233"
  },
  {
    "id": "ch-2047",
    "number": 2047,
    "name": "Pluto TV Film Storici",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68750875759366af05a151ce.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film Storici. · Ref #7234"
  },
  {
    "id": "ch-2048",
    "number": 2048,
    "name": "Pluto TV Film Thriller",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-608aa5e995132a00075f7005.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Film Thriller. · Ref #7235"
  },
  {
    "id": "ch-2049",
    "number": 2049,
    "name": "Pluto TV Filmes Acao",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f120f41b7d403000783a6d6.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Filmes Acao. · Ref #7236"
  },
  {
    "id": "ch-2050",
    "number": 2050,
    "name": "Pluto TV Filmes Aventura",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66c79a4262e5510008ff68a5.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Filmes Aventura. · Ref #7237"
  },
  {
    "id": "ch-2051",
    "number": 2051,
    "name": "Pluto TV Filmes de Luta",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6806d62369aec5b19cd628c0.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Filmes de Luta. · Ref #7238"
  },
  {
    "id": "ch-2052",
    "number": 2052,
    "name": "Pluto TV Filmes Nacionais",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f5a545d0dbf7f0007c09408.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Filmes Nacionais. · Ref #7239"
  },
  {
    "id": "ch-2053",
    "number": 2053,
    "name": "Pluto TV Fishing",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-619e1874e0d3a7000729a036.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Pluto TV Fishing. · Ref #7240"
  },
  {
    "id": "ch-2054",
    "number": 2054,
    "name": "Pluto TV Food",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5dc280c9aa218c0009724b4b.m3u8",
    "description": "Canal de la categoría Cooking;Documentary: Pluto TV Food. · Ref #7241"
  },
  {
    "id": "ch-2055",
    "number": 2055,
    "name": "Pluto TV Food GB",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5ddf930548ff9b00090d5686.m3u8",
    "description": "Canal de la categoría Cooking;Documentary: Pluto TV Food GB. · Ref #7242"
  },
  {
    "id": "ch-2056",
    "number": 2056,
    "name": "Pluto TV Franchise Favorites",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68fbf8101d26140175db8b58.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Franchise Favorites. · Ref #7243"
  },
  {
    "id": "ch-2057",
    "number": 2057,
    "name": "Pluto TV Haialarm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69b015c5d29cc97de7da4af8.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Haialarm. · Ref #7248"
  },
  {
    "id": "ch-2058",
    "number": 2058,
    "name": "Pluto TV Handbold Highlights",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-68dfa431cc3c6cd904053100.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Handbold Highlights. · Ref #7249"
  },
  {
    "id": "ch-2059",
    "number": 2059,
    "name": "Pluto TV Handbold Live",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-6618f54baec96800081525ec.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Handbold Live. · Ref #7250"
  },
  {
    "id": "ch-2060",
    "number": 2060,
    "name": "Pluto TV Handboll Highlights",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-68dfa3e2cc3c6cd904052c41.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Handboll Highlights. · Ref #7251"
  },
  {
    "id": "ch-2061",
    "number": 2061,
    "name": "Pluto TV Handboll Live",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-686faf533ffa5e0c912688e7.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Handboll Live. · Ref #7252"
  },
  {
    "id": "ch-2062",
    "number": 2062,
    "name": "Pluto TV Harlequin",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68c01bed508ba507f0d0dd60.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Harlequin. · Ref #7253"
  },
  {
    "id": "ch-2063",
    "number": 2063,
    "name": "Pluto TV Harlequin DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68c01afa3efb41cd9759dafb.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Harlequin DK. · Ref #7254"
  },
  {
    "id": "ch-2064",
    "number": 2064,
    "name": "Pluto TV Harlequin NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68c01b9a6bdcf3b9a64febcc.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Harlequin NO. · Ref #7255"
  },
  {
    "id": "ch-2065",
    "number": 2065,
    "name": "Pluto TV Histoire (720p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-611e771e2f5f180007002224.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Histoire (720p). · Ref #7256"
  },
  {
    "id": "ch-2066",
    "number": 2066,
    "name": "Pluto TV Historia (Germany) (720p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-61cd7b49543066000713b620.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Historia (Germany) (720p). · Ref #7257"
  },
  {
    "id": "ch-2067",
    "number": 2067,
    "name": "Pluto TV History",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5a4d35dfa5c02e717a234f86.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV History. · Ref #7261"
  },
  {
    "id": "ch-2068",
    "number": 2068,
    "name": "Pluto TV Hometown Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69d6c7befde57cd5ba0160c3.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Hometown Drama. · Ref #7262"
  },
  {
    "id": "ch-2069",
    "number": 2069,
    "name": "Pluto TV Horror",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-569546031a619b8f07ce6e25.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Horror. · Ref #7263"
  },
  {
    "id": "ch-2070",
    "number": 2070,
    "name": "Pluto TV Horror CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62ea3f8a38acc80007072d26.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Horror CA. · Ref #7264"
  },
  {
    "id": "ch-2071",
    "number": 2071,
    "name": "Pluto TV Horror-Serien",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67ff7d9c7fc25e0e72451bc9.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Horror-Serien. · Ref #7265"
  },
  {
    "id": "ch-2072",
    "number": 2072,
    "name": "Pluto TV Icons",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64b585f84ea480000838e446.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Icons. · Ref #7267"
  },
  {
    "id": "ch-2073",
    "number": 2073,
    "name": "Pluto TV Invasion Alien",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-654a35ce346f420008d5c36e.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Invasion Alien. · Ref #7270"
  },
  {
    "id": "ch-2074",
    "number": 2074,
    "name": "Pluto TV Investigacao",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5f32cf37c9ff2b00082adbc8.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Investigacao. · Ref #7271"
  },
  {
    "id": "ch-2075",
    "number": 2075,
    "name": "Pluto TV Investigation",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63808dc806aa4700075f319a.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Investigation. · Ref #7272"
  },
  {
    "id": "ch-2076",
    "number": 2076,
    "name": "Pluto TV John Wayne",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655caaaac0fc8800086f5d99.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV John Wayne. · Ref #7273"
  },
  {
    "id": "ch-2077",
    "number": 2077,
    "name": "Pluto TV John Wayne DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655ca7aa635c3c000855d655.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV John Wayne DK. · Ref #7274"
  },
  {
    "id": "ch-2078",
    "number": 2078,
    "name": "Pluto TV John Wayne NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655ca99dfbc15b00081f209c.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV John Wayne NO. · Ref #7275"
  },
  {
    "id": "ch-2079",
    "number": 2079,
    "name": "Pluto TV Junior",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f12141b146d760007934ea7.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Junior. · Ref #7276"
  },
  {
    "id": "ch-2080",
    "number": 2080,
    "name": "Pluto TV Junior LatAm",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5dcde2ac4bc6c500094ab45b.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Junior LatAm. · Ref #7277"
  },
  {
    "id": "ch-2081",
    "number": 2081,
    "name": "Pluto TV Juniorklubben (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c0b7eb8929e40007ff5125.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Juniorklubben (720p). · Ref #7278"
  },
  {
    "id": "ch-2082",
    "number": 2082,
    "name": "Pluto TV Juniorklubben DK (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c09a78bd194c0008decc28.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Juniorklubben DK (720p). · Ref #7279"
  },
  {
    "id": "ch-2083",
    "number": 2083,
    "name": "Pluto TV Juniorklubben NO (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c1d459fbb4b50007d24647.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Juniorklubben NO (720p). · Ref #7280"
  },
  {
    "id": "ch-2084",
    "number": 2084,
    "name": "Pluto TV K-Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6475bfec536e0c0008858e9f.m3u8",
    "description": "Canal de la categoría Series: Pluto TV K-Drama. · Ref #7281"
  },
  {
    "id": "ch-2085",
    "number": 2085,
    "name": "Pluto TV Kids",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f1214a637c6fd00079c652f.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Kids. · Ref #7283"
  },
  {
    "id": "ch-2086",
    "number": 2086,
    "name": "Pluto TV Kids LatAm",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5dd6dae8ce788b0009eaf77b.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Kids LatAm. · Ref #7284"
  },
  {
    "id": "ch-2087",
    "number": 2087,
    "name": "Pluto TV Kids Classics (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-609e7e423e9173000706a681.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Kids Classics (720p). · Ref #7285"
  },
  {
    "id": "ch-2088",
    "number": 2088,
    "name": "Pluto TV Kids Classics FR (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-654a58dbf9cc82000868f0fb.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Kids Classics FR (720p). · Ref #7286"
  },
  {
    "id": "ch-2089",
    "number": 2089,
    "name": "Pluto TV Kids Club",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-66c8cae7fed35b0008580ec0.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Kids Club. · Ref #7287"
  },
  {
    "id": "ch-2090",
    "number": 2090,
    "name": "Pluto TV Klassiske tegnefilm (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f508992ebe80e2929b5c98.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Klassiske tegnefilm (720p). · Ref #7288"
  },
  {
    "id": "ch-2091",
    "number": 2091,
    "name": "Pluto TV Klassiske tegnefilmer (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f508f68ddd60c57dc44766.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Klassiske tegnefilmer (720p). · Ref #7289"
  },
  {
    "id": "ch-2092",
    "number": 2092,
    "name": "Pluto TV Komedi",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c0b36d18447e000717d686.m3u8",
    "description": "Canal de la categoría Comedy;Movies: Pluto TV Komedi. · Ref #7290"
  },
  {
    "id": "ch-2093",
    "number": 2093,
    "name": "Pluto TV Komedie",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c1e3a679a4390007c78136.m3u8",
    "description": "Canal de la categoría Comedy;Movies: Pluto TV Komedie. · Ref #7291"
  },
  {
    "id": "ch-2094",
    "number": 2094,
    "name": "Pluto TV Kult Comedies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66337de656fc840008ff7a65.m3u8",
    "description": "Canal de la categoría Comedy;Movies: Pluto TV Kult Comedies. · Ref #7292"
  },
  {
    "id": "ch-2095",
    "number": 2095,
    "name": "Pluto TV Kultfilm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63dbe7ed51f5d000083e9499.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Kultfilm. · Ref #7293"
  },
  {
    "id": "ch-2096",
    "number": 2096,
    "name": "Pluto TV Kultfilme",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dde47b63585b500099f74ec.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Kultfilme. · Ref #7294"
  },
  {
    "id": "ch-2097",
    "number": 2097,
    "name": "Pluto TV Kultfilmer",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63dbe8c8a9957100087798a3.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Kultfilmer. · Ref #7295"
  },
  {
    "id": "ch-2098",
    "number": 2098,
    "name": "Pluto TV Kultfilmer NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63dbe80f60bc8f0008aa7c78.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Kultfilmer NO. · Ref #7296"
  },
  {
    "id": "ch-2099",
    "number": 2099,
    "name": "Pluto TV Legami Letali",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64808a8c536e0c0008a276d1.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Legami Letali. · Ref #7297"
  },
  {
    "id": "ch-2100",
    "number": 2100,
    "name": "Pluto TV Lives",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d8beeb39b5d5d5f8c672530.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Lives. · Ref #7298"
  },
  {
    "id": "ch-2101",
    "number": 2101,
    "name": "Pluto TV Military",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5bb3fea0f711fd76340eebff.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Military. · Ref #7301"
  },
  {
    "id": "ch-2102",
    "number": 2102,
    "name": "Pluto TV Minuto Para Ganar",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5e46e64dc73db400094b5f0b.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Minuto Para Ganar. · Ref #7302"
  },
  {
    "id": "ch-2103",
    "number": 2103,
    "name": "Pluto TV Misterios",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5fac52f142044f00078e2a51.m3u8",
    "description": "Canal de la categoría Education: Pluto TV Misterios. · Ref #7303"
  },
  {
    "id": "ch-2104",
    "number": 2104,
    "name": "Pluto TV Misterios LatAm",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5dcde2f53449c50009b2b4dc.m3u8",
    "description": "Canal de la categoría Education: Pluto TV Misterios LatAm. · Ref #7304"
  },
  {
    "id": "ch-2105",
    "number": 2105,
    "name": "Pluto TV Misterios Medicos",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f230e416b68ff00075b0139.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Misterios Medicos. · Ref #7305"
  },
  {
    "id": "ch-2106",
    "number": 2106,
    "name": "Pluto TV Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5c5c3b948002db3c3e0b262e.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Movies. · Ref #7310"
  },
  {
    "id": "ch-2107",
    "number": 2107,
    "name": "Pluto TV Movies GB",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ad8d3a31b95267e225e4e09.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Movies GB. · Ref #7311"
  },
  {
    "id": "ch-2108",
    "number": 2108,
    "name": "Pluto TV Mystery",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-617aad99b68ef100072608cd.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Mystery. · Ref #7312"
  },
  {
    "id": "ch-2109",
    "number": 2109,
    "name": "Pluto TV Natura",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-60802b37709d6b0007b0c549.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Natura. · Ref #7313"
  },
  {
    "id": "ch-2110",
    "number": 2110,
    "name": "Pluto TV Naturaleza",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5dd85eac039bba0009e86d1d.m3u8",
    "description": "Canal de la categoría Documentary;Outdoor: Pluto TV Naturaleza. · Ref #7314"
  },
  {
    "id": "ch-2111",
    "number": 2111,
    "name": "Pluto TV Nature",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5be1c3f9851dd5632e2c91b2.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Nature. · Ref #7315"
  },
  {
    "id": "ch-2112",
    "number": 2112,
    "name": "Pluto TV Natureza",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5f1213ba0ecebc00070e170f.m3u8",
    "description": "Canal de la categoría Education: Pluto TV Natureza. · Ref #7316"
  },
  {
    "id": "ch-2113",
    "number": 2113,
    "name": "Pluto TV Negocio Fechado",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-64ad7394798def00087b2bfe.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Negocio Fechado. · Ref #7317"
  },
  {
    "id": "ch-2114",
    "number": 2114,
    "name": "Pluto TV Netmovies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-663b9de4f999220008230fa8.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Netmovies. · Ref #7318"
  },
  {
    "id": "ch-2115",
    "number": 2115,
    "name": "Pluto TV Notti di Passione",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6911c9704316999535eb21cf.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Notti di Passione. · Ref #7319"
  },
  {
    "id": "ch-2116",
    "number": 2116,
    "name": "Pluto TV Novelas",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5cf96c0222df39f1a338d163.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Novelas. · Ref #7320"
  },
  {
    "id": "ch-2117",
    "number": 2117,
    "name": "Pluto TV Novelas BR",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f512365abe1f50007d3ff56.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Novelas BR. · Ref #7321"
  },
  {
    "id": "ch-2118",
    "number": 2118,
    "name": "Pluto TV Novelas LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dcde0cc2efd2700090b7ff4.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Novelas LatAm. · Ref #7322"
  },
  {
    "id": "ch-2119",
    "number": 2119,
    "name": "Pluto TV Novelas de Mexico",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6474a7958e3c0a0008b97cae.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Novelas de Mexico. · Ref #7323"
  },
  {
    "id": "ch-2120",
    "number": 2120,
    "name": "Pluto TV Novelas de Otros Continentes",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-686eed4c677f2f98b4a1ccd4.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Novelas de Otros Continentes. · Ref #7324"
  },
  {
    "id": "ch-2121",
    "number": 2121,
    "name": "Pluto TV Novelas de Venezuela",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6474a86917f5e100089a0c1c.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Novelas de Venezuela. · Ref #7325"
  },
  {
    "id": "ch-2122",
    "number": 2122,
    "name": "Pluto TV Nuestro Cine",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5defde6d6c07b50009cf0757.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Nuestro Cine. · Ref #7326"
  },
  {
    "id": "ch-2123",
    "number": 2123,
    "name": "Pluto TV Overnaturlig",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c1e74354d923000731bf7c.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Overnaturlig. · Ref #7327"
  },
  {
    "id": "ch-2124",
    "number": 2124,
    "name": "Pluto TV Paisagens por Stingray (720p)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-604a8dedbca75b0007b1c753.m3u8",
    "description": "Canal de la categoría Education: Pluto TV Paisagens por Stingray (720p). · Ref #7328"
  },
  {
    "id": "ch-2125",
    "number": 2125,
    "name": "Pluto TV Paranormal",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5adf96e3e738977e2c31cb04.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Paranormal. · Ref #7329"
  },
  {
    "id": "ch-2126",
    "number": 2126,
    "name": "Pluto TV Paranormal CA",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-62e92a58f3e4290007290c96.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Paranormal CA. · Ref #7330"
  },
  {
    "id": "ch-2127",
    "number": 2127,
    "name": "Pluto TV PetrolHeads",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-65a7b0814a10d800085ff2df.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV PetrolHeads. · Ref #7332"
  },
  {
    "id": "ch-2128",
    "number": 2128,
    "name": "Pluto TV Polar",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f8ed4dbf6bb0800071ffbcb.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Polar. · Ref #7333"
  },
  {
    "id": "ch-2129",
    "number": 2129,
    "name": "Pluto TV Policial",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-678fdf9e3de7c8cf948e8824.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Policial. · Ref #7334"
  },
  {
    "id": "ch-2130",
    "number": 2130,
    "name": "Pluto TV Polizeiserien",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64be64445dc166000899ce75.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Polizeiserien. · Ref #7335"
  },
  {
    "id": "ch-2131",
    "number": 2131,
    "name": "Pluto TV Psycho",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65ce480a78df2200131c597b.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Psycho. · Ref #7336"
  },
  {
    "id": "ch-2132",
    "number": 2132,
    "name": "Pluto TV Reaction",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-617b37b361e0fd0008cfd8c5.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Reaction. · Ref #7337"
  },
  {
    "id": "ch-2133",
    "number": 2133,
    "name": "Pluto TV Retro Action Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69a9ae4d3bd16a4ed04240d7.m3u8",
    "description": "Canal de la categoría Classic;Movies: Pluto TV Retro Action Movies. · Ref #7344"
  },
  {
    "id": "ch-2134",
    "number": 2134,
    "name": "Pluto TV Retro Crime Action",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69aee8a1acb7eb0bb68df641.m3u8",
    "description": "Canal de la categoría Classic: Pluto TV Retro Crime Action. · Ref #7345"
  },
  {
    "id": "ch-2135",
    "number": 2135,
    "name": "Pluto TV Retro Crime Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-630f1e6073bd1800082107f0.m3u8",
    "description": "Canal de la categoría Classic: Pluto TV Retro Crime Drama. · Ref #7346"
  },
  {
    "id": "ch-2136",
    "number": 2136,
    "name": "Pluto TV Retro Kid",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6408b41b83f58900081d91ad.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Retro Kid. · Ref #7347"
  },
  {
    "id": "ch-2137",
    "number": 2137,
    "name": "Pluto TV Retro Toons",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-611e6a9b4bb5790007a6f0f8.m3u8",
    "description": "Canal de la categoría Animation;Kids: Pluto TV Retro Toons. · Ref #7348"
  },
  {
    "id": "ch-2138",
    "number": 2138,
    "name": "Pluto TV Retro Toons GB",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5c5c2b9d8002db3c3e0b1c6d.m3u8",
    "description": "Canal de la categoría Animation;Kids: Pluto TV Retro Toons GB. · Ref #7349"
  },
  {
    "id": "ch-2139",
    "number": 2139,
    "name": "Pluto TV Romance",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5a66795ef91fef2c7031c599.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Romance. · Ref #7350"
  },
  {
    "id": "ch-2140",
    "number": 2140,
    "name": "Pluto TV Romantik",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63a19da6847a090007f230da.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Romantik. · Ref #7351"
  },
  {
    "id": "ch-2141",
    "number": 2141,
    "name": "Pluto TV Romantik DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63a1c954d3897300079fcb12.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Romantik DK. · Ref #7352"
  },
  {
    "id": "ch-2142",
    "number": 2142,
    "name": "Pluto TV Romantikk",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63a19bb5e6914b000721b5c0.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Romantikk. · Ref #7353"
  },
  {
    "id": "ch-2143",
    "number": 2143,
    "name": "Pluto TV Sanctuary",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63eb57d6c111bc0008fe2658.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Sanctuary. · Ref #7354"
  },
  {
    "id": "ch-2144",
    "number": 2144,
    "name": "Pluto TV Sci-Fi",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5b4fc274694c027be6ed3eea.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Sci-Fi. · Ref #7356"
  },
  {
    "id": "ch-2145",
    "number": 2145,
    "name": "Pluto TV Sci-Fi CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66166cb1307fa30008f275e7.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Sci-Fi CA. · Ref #7357"
  },
  {
    "id": "ch-2146",
    "number": 2146,
    "name": "Pluto TV Sci-Fi LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f2817d3d7573a00080f9175.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Sci-Fi LatAm. · Ref #7358"
  },
  {
    "id": "ch-2147",
    "number": 2147,
    "name": "Pluto TV Sci-fi Series",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-619247c34a270700077c8415.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Sci-fi Series. · Ref #7359"
  },
  {
    "id": "ch-2148",
    "number": 2148,
    "name": "Pluto TV Science",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-563a970aa1a1f7fe7c9daad7.m3u8",
    "description": "Canal de la categoría Documentary;Science: Pluto TV Science. · Ref #7360"
  },
  {
    "id": "ch-2149",
    "number": 2149,
    "name": "Pluto TV Serie",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dc190f7bfed110009d934c3.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Serie. · Ref #7361"
  },
  {
    "id": "ch-2150",
    "number": 2150,
    "name": "Pluto TV Serie IT",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60b9ff2722bfa400072676ef.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Serie IT. · Ref #7362"
  },
  {
    "id": "ch-2151",
    "number": 2151,
    "name": "Pluto TV Serie Crime",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-608aa777b907770007e5d05d.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Serie Crime. · Ref #7363"
  },
  {
    "id": "ch-2152",
    "number": 2152,
    "name": "Pluto TV Serie Sci-Fi",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67ed14aaf7c5d70b9089c3bf.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Serie Sci-Fi. · Ref #7364"
  },
  {
    "id": "ch-2153",
    "number": 2153,
    "name": "Pluto TV Series",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dcde1317578340009b751d0.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series. · Ref #7365"
  },
  {
    "id": "ch-2154",
    "number": 2154,
    "name": "Pluto TV Series Acao",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6474ab1da51cb80008bfb5f4.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series Acao. · Ref #7366"
  },
  {
    "id": "ch-2155",
    "number": 2155,
    "name": "Pluto TV Series Comedia",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655e5bc94261ca000810cb17.m3u8",
    "description": "Canal de la categoría Comedy;Series: Pluto TV Series Comedia. · Ref #7367"
  },
  {
    "id": "ch-2156",
    "number": 2156,
    "name": "Pluto TV Series Criminais",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6474ab5cdc7a760008745008.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series Criminais. · Ref #7368"
  },
  {
    "id": "ch-2157",
    "number": 2157,
    "name": "Pluto TV Series criminales",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65cf6ab58145cb0008129ca8.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series criminales. · Ref #7369"
  },
  {
    "id": "ch-2158",
    "number": 2158,
    "name": "Pluto TV Series de Accion",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6479ff1c17f5e10008ad2797.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series de Accion. · Ref #7370"
  },
  {
    "id": "ch-2159",
    "number": 2159,
    "name": "Pluto TV Series de Comedia",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655f626d57fe4a00085c7c3e.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series de Comedia. · Ref #7371"
  },
  {
    "id": "ch-2160",
    "number": 2160,
    "name": "Pluto TV Series de Crimen",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655f62ff954b020008c91ec6.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series de Crimen. · Ref #7372"
  },
  {
    "id": "ch-2161",
    "number": 2161,
    "name": "Pluto TV Series de Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-655f636d954b020008c93299.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series de Drama. · Ref #7373"
  },
  {
    "id": "ch-2162",
    "number": 2162,
    "name": "Pluto TV Series de Otros Continentes",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6806d570c178637410ae4962.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series de Otros Continentes. · Ref #7374"
  },
  {
    "id": "ch-2163",
    "number": 2163,
    "name": "Pluto TV Series de Sci-Fi",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65662f8a2c46f300088a84cc.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series de Sci-Fi. · Ref #7375"
  },
  {
    "id": "ch-2164",
    "number": 2164,
    "name": "Pluto TV Series Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65f060d84e01740008d7421f.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series Drama. · Ref #7376"
  },
  {
    "id": "ch-2165",
    "number": 2165,
    "name": "Pluto TV Series Fantastiques",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-625ec7a1c853fd00073b38fd.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series Fantastiques. · Ref #7377"
  },
  {
    "id": "ch-2166",
    "number": 2166,
    "name": "Pluto TV Series Latinas",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dd837642c6e9300098ad484.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series Latinas. · Ref #7378"
  },
  {
    "id": "ch-2167",
    "number": 2167,
    "name": "Pluto TV Series Novelescas",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-691627e4a29a6123e400b3e0.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series Novelescas. · Ref #7379"
  },
  {
    "id": "ch-2168",
    "number": 2168,
    "name": "Pluto TV Series Retro",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5de802659167b10009e7deba.m3u8",
    "description": "Canal de la categoría Classic: Pluto TV Series Retro. · Ref #7380"
  },
  {
    "id": "ch-2169",
    "number": 2169,
    "name": "Pluto TV Series Sci-Fi",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63d2ba2f60bc8f0008981a0e.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Series Sci-Fi. · Ref #7381"
  },
  {
    "id": "ch-2170",
    "number": 2170,
    "name": "Pluto TV Sherlock",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dc2c00abfed110009d97243.m3u8",
    "description": "Canal de la categoría Classic: Pluto TV Sherlock. · Ref #7382"
  },
  {
    "id": "ch-2171",
    "number": 2171,
    "name": "Pluto TV Sitcoms",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d767ab2b456c8cf265ce921.m3u8",
    "description": "Canal de la categoría Comedy;Series: Pluto TV Sitcoms. · Ref #7385"
  },
  {
    "id": "ch-2172",
    "number": 2172,
    "name": "Pluto TV Sitcoms GB",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62f53dc6ee9a0400071dc22b.m3u8",
    "description": "Canal de la categoría Comedy;Series: Pluto TV Sitcoms GB. · Ref #7386"
  },
  {
    "id": "ch-2173",
    "number": 2173,
    "name": "Pluto TV Snooker 900 (Sweden) (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-68ac56363efb41cd979a8005.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Snooker 900 (Sweden) (720p). · Ref #7387"
  },
  {
    "id": "ch-2174",
    "number": 2174,
    "name": "Pluto TV Snooker 900 (Sweden) DK (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-68ac55bb3efb41cd979a65ec.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Snooker 900 (Sweden) DK (720p). · Ref #7388"
  },
  {
    "id": "ch-2175",
    "number": 2175,
    "name": "Pluto TV Snooker 900 (Sweden) NO (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-68ac55fe3efb41cd979a6877.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Snooker 900 (Sweden) NO (720p). · Ref #7389"
  },
  {
    "id": "ch-2176",
    "number": 2176,
    "name": "Pluto TV Snooker 900 (United States)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-639b4f75d3d35c0007d37b30.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Snooker 900 (United States). · Ref #7390"
  },
  {
    "id": "ch-2177",
    "number": 2177,
    "name": "Pluto TV Space (Germany)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-61409f8d6feb30000766b675.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Space (Germany). · Ref #7391"
  },
  {
    "id": "ch-2178",
    "number": 2178,
    "name": "Pluto TV Space (Germany) GB",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5dbc2f98777f2e0009934ae7.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Space (Germany) GB. · Ref #7392"
  },
  {
    "id": "ch-2179",
    "number": 2179,
    "name": "Pluto TV Space (Sweden)",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-61b86c6ef30f5d0007e4c6d1.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Space (Sweden). · Ref #7393"
  },
  {
    "id": "ch-2180",
    "number": 2180,
    "name": "Pluto TV Sport (Germany)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-608030eff4b6f70007e1684c.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Sport (Germany). · Ref #7394"
  },
  {
    "id": "ch-2181",
    "number": 2181,
    "name": "Pluto TV Sport (Sweden)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-62cd74e38f6f0d000798cd93.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Sport (Sweden). · Ref #7395"
  },
  {
    "id": "ch-2182",
    "number": 2182,
    "name": "Pluto TV Sport (Sweden) DK",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-6357f3de3643ba0007bc0b50.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Sport (Sweden) DK. · Ref #7396"
  },
  {
    "id": "ch-2183",
    "number": 2183,
    "name": "Pluto TV Sport (Sweden) NO",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-6357f33cb51d2d00077927c6.m3u8",
    "description": "Canal de la categoría Sports: Pluto TV Sport (Sweden) NO. · Ref #7397"
  },
  {
    "id": "ch-2184",
    "number": 2184,
    "name": "Pluto TV Spotlight",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ba3fb9c4b078e0f37ad34e8.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Spotlight. · Ref #7398"
  },
  {
    "id": "ch-2185",
    "number": 2185,
    "name": "Pluto TV Staff Picks",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f4d863b98b41000076cd061.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Staff Picks. · Ref #7399"
  },
  {
    "id": "ch-2186",
    "number": 2186,
    "name": "Pluto TV Star Trek (Germany)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6152ee71bf99590007893a11.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Star Trek (Germany). · Ref #7400"
  },
  {
    "id": "ch-2187",
    "number": 2187,
    "name": "Pluto TV Star Trek (Sweden)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c1979dfa307000070bbe4d.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Star Trek (Sweden). · Ref #7401"
  },
  {
    "id": "ch-2188",
    "number": 2188,
    "name": "Pluto TV Star Trek: Animation",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-69492467ae33e24d916e56cf.m3u8",
    "description": "Canal de la categoría Animation: Pluto TV Star Trek: Animation. · Ref #7402"
  },
  {
    "id": "ch-2189",
    "number": 2189,
    "name": "Pluto TV Storage Wars (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6887aaf4e3703b7d42b71a1e.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Storage Wars (720p). · Ref #7403"
  },
  {
    "id": "ch-2190",
    "number": 2190,
    "name": "Pluto TV Storia",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-65253fdf3fd33c00080214a3.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Storia. · Ref #7404"
  },
  {
    "id": "ch-2191",
    "number": 2191,
    "name": "Pluto TV Super Kids",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-652557d93fd33c000802f995.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Super Kids. · Ref #7405"
  },
  {
    "id": "ch-2192",
    "number": 2192,
    "name": "Pluto TV Tecknade klassiker (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f5095a3481170e6843d95d.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Tecknade klassiker (720p). · Ref #7406"
  },
  {
    "id": "ch-2193",
    "number": 2193,
    "name": "Pluto TV Tecknat (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c0b6f028e94c000782684a.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Tecknat (720p). · Ref #7407"
  },
  {
    "id": "ch-2194",
    "number": 2194,
    "name": "Pluto TV Teen (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-63eb944dc111bc0008fe7021.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Teen (720p). · Ref #7408"
  },
  {
    "id": "ch-2195",
    "number": 2195,
    "name": "Pluto TV Teen FR (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f8eb99ff17815000784a3b0.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Teen FR (720p). · Ref #7409"
  },
  {
    "id": "ch-2196",
    "number": 2196,
    "name": "Pluto TV Teen IT (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-63eb573ba99571000897135b.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Teen IT (720p). · Ref #7410"
  },
  {
    "id": "ch-2197",
    "number": 2197,
    "name": "Pluto TV Tegnefilm (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c09938e0d3a700072b68b1.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Tegnefilm (720p). · Ref #7411"
  },
  {
    "id": "ch-2198",
    "number": 2198,
    "name": "Pluto TV Tegnefilm NO (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c1e914bf8c520007a93ff1.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Tegnefilm NO (720p). · Ref #7412"
  },
  {
    "id": "ch-2199",
    "number": 2199,
    "name": "Pluto TV Telenovelas Clasicas",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-662a69daa0a74e00087a1c72.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Telenovelas Clasicas. · Ref #7413"
  },
  {
    "id": "ch-2200",
    "number": 2200,
    "name": "Pluto TV Terror",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5c6dc88fcd232425a6e0f06e.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Terror. · Ref #7415"
  },
  {
    "id": "ch-2201",
    "number": 2201,
    "name": "Pluto TV Terror Trash",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66aa67493a4ad2000806d91b.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Terror Trash. · Ref #7416"
  },
  {
    "id": "ch-2202",
    "number": 2202,
    "name": "Pluto TV The Twilight Zone",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67352ed93a61d4000881f9fa.m3u8",
    "description": "Canal de la categoría Classic;Series: Pluto TV The Twilight Zone. · Ref #7417"
  },
  {
    "id": "ch-2203",
    "number": 2203,
    "name": "Pluto TV Thrillers",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5b4e69e08291147bd04a9fd7.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Thrillers. · Ref #7418"
  },
  {
    "id": "ch-2204",
    "number": 2204,
    "name": "Pluto TV Toons FR (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f8eba14a4ffb8000764e950.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Toons FR (720p). · Ref #7419"
  },
  {
    "id": "ch-2205",
    "number": 2205,
    "name": "Pluto TV Toto",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65253f9881f942000833ccd5.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Toto. · Ref #7420"
  },
  {
    "id": "ch-2206",
    "number": 2206,
    "name": "Pluto TV Tough Jobs",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-600acaff5f2d6e000745effb.m3u8",
    "description": "Canal de la categoría Documentary;Series: Pluto TV Tough Jobs. · Ref #7421"
  },
  {
    "id": "ch-2207",
    "number": 2207,
    "name": "Pluto TV Trending Now",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-673247127d5da5000817b4d6.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Trending Now. · Ref #7422"
  },
  {
    "id": "ch-2208",
    "number": 2208,
    "name": "Pluto TV True Crime",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5812be1c249444e05d09cc50.m3u8",
    "description": "Canal de la categoría Documentary;Series: Pluto TV True Crime. · Ref #7423"
  },
  {
    "id": "ch-2209",
    "number": 2209,
    "name": "Pluto TV True Crime CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e9289f8d467f0007fbc701.m3u8",
    "description": "Canal de la categoría Documentary;Series: Pluto TV True Crime CA. · Ref #7424"
  },
  {
    "id": "ch-2210",
    "number": 2210,
    "name": "Pluto TV Turbo",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-6014761dfb91870008ea6463.m3u8",
    "description": "Canal de la categoría Auto;Documentary: Pluto TV Turbo. · Ref #7425"
  },
  {
    "id": "ch-2211",
    "number": 2211,
    "name": "Pluto TV Ungdomsserier (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f3fc1707d2ba4121bd34a8.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Ungdomsserier (720p). · Ref #7426"
  },
  {
    "id": "ch-2212",
    "number": 2212,
    "name": "Pluto TV Ungdomsserier DK (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f3fb1cdea1c5e0d588ac1b.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Ungdomsserier DK (720p). · Ref #7427"
  },
  {
    "id": "ch-2213",
    "number": 2213,
    "name": "Pluto TV Ungdomsserier NO (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-67f3fb7d07d2ba4121bd0c8b.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Ungdomsserier NO (720p). · Ref #7428"
  },
  {
    "id": "ch-2214",
    "number": 2214,
    "name": "Pluto TV Varldskrigen",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-677d3ad04bd63600082f7c54.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Varldskrigen. · Ref #7429"
  },
  {
    "id": "ch-2215",
    "number": 2215,
    "name": "Pluto TV Verdenskrigene",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-677d397b60fbeb00084b0bff.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Verdenskrigene. · Ref #7431"
  },
  {
    "id": "ch-2216",
    "number": 2216,
    "name": "Pluto TV Verdenskrigene NO",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-677d3a424bd63600082f7baf.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Verdenskrigene NO. · Ref #7432"
  },
  {
    "id": "ch-2217",
    "number": 2217,
    "name": "Pluto TV Vida Real",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5f32d4d9ec194100070c7449.m3u8",
    "description": "Canal de la categoría Education: Pluto TV Vida Real. · Ref #7435"
  },
  {
    "id": "ch-2218",
    "number": 2218,
    "name": "Pluto TV Vida Real LatAm",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5df265697ec3510009df1ef0.m3u8",
    "description": "Canal de la categoría Education: Pluto TV Vida Real LatAm. · Ref #7436"
  },
  {
    "id": "ch-2219",
    "number": 2219,
    "name": "Pluto TV Western",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-630dd3b2605f140007e002f5.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Western. · Ref #7437"
  },
  {
    "id": "ch-2220",
    "number": 2220,
    "name": "Pluto TV Western ES",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6385e82900ab2e000768a058.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Western ES. · Ref #7438"
  },
  {
    "id": "ch-2221",
    "number": 2221,
    "name": "Pluto TV Western IT",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e7fb67478a5b0007e6c50c.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Western IT. · Ref #7439"
  },
  {
    "id": "ch-2222",
    "number": 2222,
    "name": "Pluto TV Western Serien",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-682453215c646751955e1204.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Western Serien. · Ref #7440"
  },
  {
    "id": "ch-2223",
    "number": 2223,
    "name": "Pluto TV Westerns",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5b4e94282d4ec87bdcbb87cd.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Westerns. · Ref #7441"
  },
  {
    "id": "ch-2224",
    "number": 2224,
    "name": "Pluto TV Westerns CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62bdacc96a3751000811842d.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Westerns CA. · Ref #7442"
  },
  {
    "id": "ch-2225",
    "number": 2225,
    "name": "Pluto TV Wild West",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68c017bf337652ee75db201f.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Wild West. · Ref #7443"
  },
  {
    "id": "ch-2226",
    "number": 2226,
    "name": "Pluto TV Wild West DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68c01732b3900870ec74766f.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Wild West DK. · Ref #7444"
  },
  {
    "id": "ch-2227",
    "number": 2227,
    "name": "Pluto TV Wild West NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68c01785b3900870ec7480e4.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Wild West NO. · Ref #7445"
  },
  {
    "id": "ch-2228",
    "number": 2228,
    "name": "Pluto TV Wipeout",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6909e5c3a3a4b49706b8373b.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Wipeout. · Ref #7446"
  },
  {
    "id": "ch-2229",
    "number": 2229,
    "name": "Pluto TV Zombies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65786888b228b7000843ad9a.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Zombies. · Ref #7447"
  },
  {
    "id": "ch-2230",
    "number": 2230,
    "name": "Pocket Films",
    "category": "Peliculas",
    "url": "https://vglivessai.akamaized.net/sg/v1/manifest/611d79b11b77e2f571934fd80ca1413453772ac7/b8ada260-bb81-472b-b7c1-3a79213a84b8/e02a0ce5-6c42-4cca-bb53-e5cfecff74a9/0.m3u8",
    "description": "Canal de la categoría Movies: Pocket Films. · Ref #7454"
  },
  {
    "id": "ch-2231",
    "number": 2231,
    "name": "pocket.watch (1080p)",
    "category": "Infantiles",
    "url": "https://dl74gpgmnb7i8.cloudfront.net/pocketwatch_GameOn.m3u8",
    "description": "Canal de la categoría Kids: pocket.watch (1080p). · Ref #7455"
  },
  {
    "id": "ch-2232",
    "number": 2232,
    "name": "PokerGo",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5fc54366b04b2300072e31af.m3u8",
    "description": "Canal de la categoría Sports: PokerGo. · Ref #7464"
  },
  {
    "id": "ch-2233",
    "number": 2233,
    "name": "Polar TV (Chile) (1080p)",
    "category": "LatinosVariedades",
    "url": "https://polartv.webredirect.org/memfs/319ac83c-e602-4e91-8104-2b5501380b5e.m3u8",
    "description": "Canal de la categoría General: Polar TV (Chile) (1080p). · Ref #7465"
  },
  {
    "id": "ch-2234",
    "number": 2234,
    "name": "Polsat Film HD",
    "category": "Peliculas",
    "url": "http://92.63.196.180:8080/live/74173747597177/7vfxky4rjx3j/10208.m3u8?token=Q0FaWEpZFFsXAwNWUFMEBwJXAwMDVlpTBgVTVwEHAQNeWgoACVVXVQAVGEZGFUdTUl9qWwIVAlBSAQBdGENHQ10RbVBdEwxDAgANUAJVFxoRRlxfAxUCUU4RQA1QQwheTQ9eFRtUThVQRVoFWT5RU0VbVldEDVYUDl8cRlsPbVRdDlNXXRMMQwQVGEZcEkUUCVxAXgobGgMLR0IFQAQQClYWXlUVE1UOQFlAFkxDDxRjfhceRFJAFQddQw1bDxAKGg4BTAETGkNcRGsWUBJBRFZTWFcUFQJDUhEcRlkASm9bDFxXXFJCCFpZR0YPQwQUHxBYXQheTA4QbEANUEMIXk0PXkQ=",
    "description": "Canal de la categoría Movies: Polsat Film HD. · Ref #7474"
  },
  {
    "id": "ch-2235",
    "number": 2235,
    "name": "Polsat JimJam (576i)",
    "category": "Infantiles",
    "url": "http://92.114.85.87:8014/play/a00d/index.m3u8",
    "description": "Canal de la categoría Kids: Polsat JimJam (576i). · Ref #7476"
  },
  {
    "id": "ch-2236",
    "number": 2236,
    "name": "Polsat Seriale (1080p)",
    "category": "Peliculas",
    "url": "http://57.128.210.196:8080/196/index.m3u8",
    "description": "Canal de la categoría Series: Polsat Seriale (1080p). · Ref #7483"
  },
  {
    "id": "ch-2237",
    "number": 2237,
    "name": "Polsat Seriale HD (1080i)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8014/play/a00a/index.m3u8",
    "description": "Canal de la categoría Series: Polsat Seriale HD (1080i). · Ref #7484"
  },
  {
    "id": "ch-2238",
    "number": 2238,
    "name": "Polsat Sport Fight",
    "category": "Deportes",
    "url": "http://92.114.85.87:8016/play/a00b/index.m3u8",
    "description": "Canal de la categoría Sports: Polsat Sport Fight. · Ref #7488"
  },
  {
    "id": "ch-2239",
    "number": 2239,
    "name": "Polsat Sport Premium 1",
    "category": "Deportes",
    "url": "http://46.149.222.219:18002/polsatsportpremium1",
    "description": "Canal de la categoría Sports: Polsat Sport Premium 1. · Ref #7489"
  },
  {
    "id": "ch-2240",
    "number": 2240,
    "name": "Polsat Sport Premium 2",
    "category": "Deportes",
    "url": "http://46.149.222.219:18002/polsatsportpremium2",
    "description": "Canal de la categoría Sports: Polsat Sport Premium 2. · Ref #7490"
  },
  {
    "id": "ch-2241",
    "number": 2241,
    "name": "Polsat Viasat Explore",
    "category": "Investigacion",
    "url": "http://92.114.85.87:8014/play/a00g/index.m3u8",
    "description": "Canal de la categoría Documentary: Polsat Viasat Explore. · Ref #7491"
  },
  {
    "id": "ch-2242",
    "number": 2242,
    "name": "Polsat Viasat History (1080p)",
    "category": "Investigacion",
    "url": "http://185.227.34.179:8080/polsat-viasat-history-hd/index.m3u8",
    "description": "Canal de la categoría Documentary: Polsat Viasat History (1080p). · Ref #7492"
  },
  {
    "id": "ch-2243",
    "number": 2243,
    "name": "Polsat Viasat Nature",
    "category": "Investigacion",
    "url": "http://92.114.85.87:8016/play/a004/index.m3u8",
    "description": "Canal de la categoría Documentary: Polsat Viasat Nature. · Ref #7493"
  },
  {
    "id": "ch-2244",
    "number": 2244,
    "name": "Pooya TV (1080p)",
    "category": "Infantiles",
    "url": "https://ncdn.telewebion.ir/pooya/live/playlist.m3u8",
    "description": "Canal de la categoría Kids: Pooya TV (1080p). · Ref #7497"
  },
  {
    "id": "ch-2245",
    "number": 2245,
    "name": "Pooya TV Plus (576p)",
    "category": "Infantiles",
    "url": "https://ncdn.telewebion.ir/javaneh/live/playlist.m3u8",
    "description": "Canal de la categoría Kids: Pooya TV Plus (576p). · Ref #7498"
  },
  {
    "id": "ch-2246",
    "number": 2246,
    "name": "Popcorn Central (1080p)",
    "category": "Peliculas",
    "url": "https://oly-ftvpc.otteravision.com/oly/ftvpc/ftvpc.m3u8",
    "description": "Canal de la categoría Movies: Popcorn Central (1080p). · Ref #7502"
  },
  {
    "id": "ch-2247",
    "number": 2247,
    "name": "Premier Sports 2 (1080p)",
    "category": "Deportes",
    "url": "https://amg19223-amg19223c4-amgplt0351.playout.now3.amagi.tv/playlist/amg19223-amg19223c4-amgplt0351/playlist.m3u8",
    "description": "Canal de la categoría Sports: Premier Sports 2 (1080p). · Ref #7543"
  },
  {
    "id": "ch-2248",
    "number": 2248,
    "name": "Premier Sports (1080p)",
    "category": "Deportes",
    "url": "https://amg19223-amg19223c3-amgplt0351.playout.now3.amagi.tv/playlist/amg19223-amg19223c3-amgplt0351/playlist.m3u8",
    "description": "Canal de la categoría Sports: Premier Sports (1080p). · Ref #7544"
  },
  {
    "id": "ch-2249",
    "number": 2249,
    "name": "Prensa Latina TV (1080p)",
    "category": "LatinosVariedades",
    "url": "https://eu1.servers10.com:8081/8192/index.m3u8",
    "description": "Canal de la categoría News: Prensa Latina TV (1080p). · Ref #7545"
  },
  {
    "id": "ch-2250",
    "number": 2250,
    "name": "Presumiendo Mexico (720p)",
    "category": "Investigacion",
    "url": "https://60417ddeaf0d9.streamlock.net/telemetrika/smil:telemetrika.smil/playlist.m3u8",
    "description": "Canal de la categoría Culture: Presumiendo Mexico (720p). · Ref #7549"
  },
  {
    "id": "ch-2251",
    "number": 2251,
    "name": "Prima Sport 1 (576p)",
    "category": "Deportes",
    "url": "http://91.235.165.117:8001/play/a07x/index.m3u8",
    "description": "Canal de la categoría Sports: Prima Sport 1 (576p). · Ref #7564"
  },
  {
    "id": "ch-2252",
    "number": 2252,
    "name": "Prima Sport 2 (576p)",
    "category": "Deportes",
    "url": "http://91.235.165.117:8001/play/a07y/index.m3u8",
    "description": "Canal de la categoría Sports: Prima Sport 2 (576p). · Ref #7565"
  },
  {
    "id": "ch-2253",
    "number": 2253,
    "name": "Prima Sport 3 (576p)",
    "category": "Deportes",
    "url": "http://91.235.165.117:8001/play/a07z/index.m3u8",
    "description": "Canal de la categoría Sports: Prima Sport 3 (576p). · Ref #7566"
  },
  {
    "id": "ch-2254",
    "number": 2254,
    "name": "Prima Sport 4 (576p)",
    "category": "Deportes",
    "url": "http://91.235.165.117:8001/play/a080/index.m3u8",
    "description": "Canal de la categoría Sports: Prima Sport 4 (576p). · Ref #7567"
  },
  {
    "id": "ch-2255",
    "number": 2255,
    "name": "Prima Sport 4 HD",
    "category": "Deportes",
    "url": "https://rundle.tv/proxy5.php?src=https%3A%2F%2Fpulse1.sanseny001.shop%2Fpuk4%2Fusergendx3j2x4tqrnd-got.htm",
    "description": "Canal de la categoría Sports: Prima Sport 4 HD. · Ref #7568"
  },
  {
    "id": "ch-2256",
    "number": 2256,
    "name": "Prima Sport Czechia",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/prima_sport/live_mq?offsetSeconds=0",
    "description": "Canal de la categoría Sports: Prima Sport Czechia. · Ref #7569"
  },
  {
    "id": "ch-2257",
    "number": 2257,
    "name": "Prime (Syria) (1080p)",
    "category": "Deportes",
    "url": "https://cdn.bestream.io/prime/prime.m3u8",
    "description": "Canal de la categoría General;Sports: Prime (Syria) (1080p). · Ref #7578"
  },
  {
    "id": "ch-2258",
    "number": 2258,
    "name": "Primired (1080p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cdn.40mediagroup.com/live/c7eds/Primired/SA_LIVE_hls_enc/master.m3u8",
    "description": "Canal de la categoría Entertainment;Movies;Series: Primired (1080p) [Not 24/7]. · Ref #7583"
  },
  {
    "id": "ch-2259",
    "number": 2259,
    "name": "Pro Cinema (480p)",
    "category": "Peliculas",
    "url": "https://live.colatvromania.com/procinema/manifest",
    "description": "Canal de la categoría Movies: Pro Cinema (480p). · Ref #7589"
  },
  {
    "id": "ch-2260",
    "number": 2260,
    "name": "Prokino (360p)",
    "category": "Peliculas",
    "url": "http://dtv.vol.net.ua/ProKino/index.m3u8",
    "description": "Canal de la categoría Movies: Prokino (360p). · Ref #7599"
  },
  {
    "id": "ch-2261",
    "number": 2261,
    "name": "Pronto-socorro: Historias De Emergencia",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-61bb72a7bf8c520007a8fd27.m3u8",
    "description": "Canal de la categoría Education: Pronto-socorro: Historias De Emergencia. · Ref #7604"
  },
  {
    "id": "ch-2262",
    "number": 2262,
    "name": "PSD TV (720p)",
    "category": "Investigacion",
    "url": "https://reflect-broadcast-psdschools.cablecast.tv/live-6/live/live.m3u8",
    "description": "Canal de la categoría Education: PSD TV (720p). · Ref #7610"
  },
  {
    "id": "ch-2263",
    "number": 2263,
    "name": "PTV Sports (1080p)",
    "category": "Deportes",
    "url": "http://103.250.28.74:8000/play/a019/index.m3u8",
    "description": "Canal de la categoría Sports: PTV Sports (1080p). · Ref #7635"
  },
  {
    "id": "ch-2264",
    "number": 2264,
    "name": "Public Movies (576p)",
    "category": "Peliculas",
    "url": "https://fta.ektv.in/live/239/master.m3u8",
    "description": "Canal de la categoría Movies: Public Movies (576p). · Ref #7638"
  },
  {
    "id": "ch-2265",
    "number": 2265,
    "name": "Punjabi Shorts (1080p)",
    "category": "Peliculas",
    "url": "https://gtc.ottlive.co.in/punjabshort/index.m3u8",
    "description": "Canal de la categoría Movies: Punjabi Shorts (1080p). · Ref #7654"
  },
  {
    "id": "ch-2266",
    "number": 2266,
    "name": "Puto TV Classic TV Crime Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-696e61287d2afdec4ff2cb75.m3u8",
    "description": "Canal de la categoría Classic: Puto TV Classic TV Crime Drama. · Ref #7672"
  },
  {
    "id": "ch-2267",
    "number": 2267,
    "name": "Qausain TV (720p)",
    "category": "Investigacion",
    "url": "https://acasmedia3.acangroup.org/qausaintv/qausaintv_output/playlist.m3u8",
    "description": "Canal de la categoría Culture: Qausain TV (720p). · Ref #7680"
  },
  {
    "id": "ch-2268",
    "number": 2268,
    "name": "QTV-3",
    "category": "Peliculas",
    "url": "http://119.166.53.110:85/tsfile/live/1002_1.m3u8?authid=0&key=txiptv&playlive=1",
    "description": "Canal de la categoría Movies: QTV-3. · Ref #7698"
  },
  {
    "id": "ch-2269",
    "number": 2269,
    "name": "QTV-6",
    "category": "Infantiles",
    "url": "http://119.166.53.110:85/tsfile/live/0002_1.m3u8?authid=0&key=txiptv&playlive=1",
    "description": "Canal de la categoría Kids;Lifestyle: QTV-6. · Ref #7701"
  },
  {
    "id": "ch-2270",
    "number": 2270,
    "name": "Quantum (1080p)",
    "category": "Infantiles",
    "url": "https://cdn.kift.live/live/quantumtvla/index.m3u8",
    "description": "Canal de la categoría Animation;Entertainment;General;Series: Quantum (1080p). · Ref #7705"
  },
  {
    "id": "ch-2271",
    "number": 2271,
    "name": "R Channel",
    "category": "Investigacion",
    "url": "http://180.180.243.239/streams/3/hls",
    "description": "Canal de la categoría Education: R Channel. · Ref #7734"
  },
  {
    "id": "ch-2272",
    "number": 2272,
    "name": "RACER International (1080p)",
    "category": "Deportes",
    "url": "https://amg00378-mavtv-amg00378c2-rakuten-us-1048.playouts.now.amagi.tv/playlist/amg00378-mavtvfast-motorsportsnetwork-rakutenus/playlist.m3u8",
    "description": "Canal de la categoría Sports: RACER International (1080p). · Ref #7743"
  },
  {
    "id": "ch-2273",
    "number": 2273,
    "name": "Racer Network (1080p)",
    "category": "Deportes",
    "url": "https://amg00378-mavtv-amg00378c2-samsung-au-1790.playouts.now.amagi.tv/playlist/amg00378-mavtvfast-motorsportsnetwork-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Sports: Racer Network (1080p). · Ref #7744"
  },
  {
    "id": "ch-2274",
    "number": 2274,
    "name": "Racer Select (1080p)",
    "category": "Deportes",
    "url": "https://amg00378-amg00378c4-freelivesports-emea-5637.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Racer Select (1080p). · Ref #7745"
  },
  {
    "id": "ch-2275",
    "number": 2275,
    "name": "Radio 3 (720p)",
    "category": "Investigacion",
    "url": "https://rtvelivestream.rtve.es/rtvesec/rne/rne3_main.m3u8",
    "description": "Canal de la categoría Culture: Radio 3 (720p). · Ref #7753"
  },
  {
    "id": "ch-2276",
    "number": 2276,
    "name": "Radio Suyai TV (1080p)",
    "category": "Investigacion",
    "url": "https://cl-2.backend.energeek.cl/RadioSuyai-Neo/index.m3u8",
    "description": "Canal de la categoría Culture;Music: Radio Suyai TV (1080p). · Ref #7859"
  },
  {
    "id": "ch-2277",
    "number": 2277,
    "name": "Radio Tropical (480p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://videoserver.tmcreativos.com:19360/raditropical/raditropical.m3u8",
    "description": "Canal de la categoría Music: Radio Tropical (480p) [Not 24/7]. · Ref #7876"
  },
  {
    "id": "ch-2278",
    "number": 2278,
    "name": "Radio Turrialba TV Sports (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://live-stream.iblups.com/live/a5ae024a1bbc4a05a68debbc9d379db6bb6a6da3.m3u8",
    "description": "Canal de la categoría Sports: Radio Turrialba TV Sports (720p) [Not 24/7]. · Ref #7877"
  },
  {
    "id": "ch-2279",
    "number": 2279,
    "name": "Radio TV Serie A",
    "category": "Deportes",
    "url": "https://tinyurl.com/RadioTVSerieA",
    "description": "Canal de la categoría Sports: Radio TV Serie A. · Ref #7882"
  },
  {
    "id": "ch-2280",
    "number": 2280,
    "name": "Radio Universitaria San Andres (720p)",
    "category": "Investigacion",
    "url": "https://edge.enhdtv.com/8054/index.m3u8",
    "description": "Canal de la categoría Culture;Education;Entertainment: Radio Universitaria San Andres (720p). · Ref #7885"
  },
  {
    "id": "ch-2281",
    "number": 2281,
    "name": "Radost Moya (576p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/Radost_moya/index.m3u8",
    "description": "Canal de la categoría Kids: Radost Moya (576p). · Ref #7910"
  },
  {
    "id": "ch-2282",
    "number": 2282,
    "name": "Rai Movie HD (1080p)",
    "category": "Peliculas",
    "url": "http://team-tv.co:81/raimovie/index.m3u8",
    "description": "Canal de la categoría Movies: Rai Movie HD (1080p). · Ref #7931"
  },
  {
    "id": "ch-2283",
    "number": 2283,
    "name": "Rai Yoyo (720p)",
    "category": "Infantiles",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rai_yoyo/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Rai Yoyo (720p). · Ref #7939"
  },
  {
    "id": "ch-2284",
    "number": 2284,
    "name": "Raizal TV (1080p)",
    "category": "Investigacion",
    "url": "http://190.60.41.52:25000/play/a03f/index.m3u8",
    "description": "Canal de la categoría Culture: Raizal TV (1080p). · Ref #7942"
  },
  {
    "id": "ch-2285",
    "number": 2285,
    "name": "Raj Digital Plus (1080p)",
    "category": "Peliculas",
    "url": "https://livestream.rajtv.tv/hlslive/Admin/px08241087/live/RajTV_Digital_plus/master_1.m3u8",
    "description": "Canal de la categoría Movies: Raj Digital Plus (1080p). · Ref #7943"
  },
  {
    "id": "ch-2286",
    "number": 2286,
    "name": "Rakuten TV Action Movies Austria (720p)",
    "category": "Peliculas",
    "url": "https://0f846627524f4dd2995e93581379db82.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/Samsung-at_RakutenActionMovies-1/playlist.m3u8",
    "description": "Canal de la categoría Movies: Rakuten TV Action Movies Austria (720p). · Ref #7955"
  },
  {
    "id": "ch-2287",
    "number": 2287,
    "name": "Rakuten TV Comedy Movies Austria (720p)",
    "category": "Peliculas",
    "url": "https://7ed752b220a441b7b22bdf697c6c4df8.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/Samsung-at_RakutenComedyMovies-1/playlist.m3u8",
    "description": "Canal de la categoría Movies: Rakuten TV Comedy Movies Austria (720p). · Ref #7956"
  },
  {
    "id": "ch-2288",
    "number": 2288,
    "name": "Rakuten TV Drama Movies Austria (720p)",
    "category": "Peliculas",
    "url": "https://df1aa472ff5b4780a8d91fe319778b4d.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/Samsung-at_RakutenTVShows-1/playlist.m3u8",
    "description": "Canal de la categoría Movies: Rakuten TV Drama Movies Austria (720p). · Ref #7957"
  },
  {
    "id": "ch-2289",
    "number": 2289,
    "name": "Rakuten TV Family Movies Austria (720p)",
    "category": "Peliculas",
    "url": "https://9fa8baba055e4a52b0a8d1ae7d78bed8.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/Samsung-at_RakutenFamily-1/playlist.m3u8",
    "description": "Canal de la categoría Family;Movies: Rakuten TV Family Movies Austria (720p). · Ref #7958"
  },
  {
    "id": "ch-2290",
    "number": 2290,
    "name": "Rakuten TV Family Movies Switzerland (720p)",
    "category": "Peliculas",
    "url": "https://a24daf1125344b9cab66eed2fcff8821.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/Samsung-ch_RakutenFamily-1/playlist.m3u8",
    "description": "Canal de la categoría Family;Movies: Rakuten TV Family Movies Switzerland (720p). · Ref #7959"
  },
  {
    "id": "ch-2291",
    "number": 2291,
    "name": "Rakuten Viki Poland (720p)",
    "category": "Peliculas",
    "url": "https://fd18f1cadd404894a31a3362c5f319bd.mediatailor.us-east-1.amazonaws.com/v1/master/04fd913bb278d8775298c26fdca9d9841f37601f/RakutenTV-eu_RakutenViki-1/playlist.m3u8",
    "description": "Canal de la categoría Entertainment;Series: Rakuten Viki Poland (720p). · Ref #7960"
  },
  {
    "id": "ch-2292",
    "number": 2292,
    "name": "Rally TV (1080p)",
    "category": "Deportes",
    "url": "https://rally-tv-live.akamaized.net/hls/live/2117704/RallyTV-Pri/master.m3u8",
    "description": "Canal de la categoría Sports: Rally TV (1080p). · Ref #7961"
  },
  {
    "id": "ch-2293",
    "number": 2293,
    "name": "Rawhide",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-634f307c7a068e00072c9982.m3u8",
    "description": "Canal de la categoría Movies;Series: Rawhide. · Ref #7976"
  },
  {
    "id": "ch-2294",
    "number": 2294,
    "name": "Rawhide CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65660223635c3c00086c2578.m3u8",
    "description": "Canal de la categoría Movies;Series: Rawhide CA. · Ref #7977"
  },
  {
    "id": "ch-2295",
    "number": 2295,
    "name": "RCN HD2 (1080p)",
    "category": "Colombia",
    "url": "http://181.78.14.26:4000/play/a07m/index.m3u8",
    "description": "Canal de la categoría General: RCN HD2 (1080p). · Ref #7993"
  },
  {
    "id": "ch-2296",
    "number": 2296,
    "name": "RCN Mas (1080p)",
    "category": "Colombia",
    "url": "http://45.224.96.220:18000/play/a098/index.m3u8",
    "description": "Canal de la categoría Entertainment: RCN Mas (1080p). · Ref #7994"
  },
  {
    "id": "ch-2297",
    "number": 2297,
    "name": "RCN Novelas (1080p)",
    "category": "Colombia",
    "url": "https://cdnlive.klicgo.net/rcnnovelas/live/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: RCN Novelas (1080p). · Ref #7995"
  },
  {
    "id": "ch-2298",
    "number": 2298,
    "name": "Real Madrid TV (1080p)",
    "category": "Deportes",
    "url": "http://90.163.85.113:8093/stream/26/index.m3u8",
    "description": "Canal de la categoría Sports: Real Madrid TV (1080p). · Ref #8010"
  },
  {
    "id": "ch-2299",
    "number": 2299,
    "name": "Real Madrid TV English",
    "category": "Deportes",
    "url": "http://88.212.15.50/live/real_madrid_tv/index.m3u8",
    "description": "Canal de la categoría Sports: Real Madrid TV English. · Ref #8011"
  },
  {
    "id": "ch-2300",
    "number": 2300,
    "name": "Real Madrid TV English HD (1080p)",
    "category": "Deportes",
    "url": "https://rmtv.akamaized.net/hls/live/2043154/rmtv-en-web/master.m3u8",
    "description": "Canal de la categoría Sports: Real Madrid TV English HD (1080p). · Ref #8012"
  },
  {
    "id": "ch-2301",
    "number": 2301,
    "name": "Realitatea Sportiva (720p)",
    "category": "Deportes",
    "url": "https://stream.realitatea.net/realitatea/sportiva_md/ts:playlist.m3u8",
    "description": "Canal de la categoría Sports: Realitatea Sportiva (720p). · Ref #8020"
  },
  {
    "id": "ch-2302",
    "number": 2302,
    "name": "Red Apple 21 (480p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://cs.ebmcdn.net/eastbay-live-hs-1/fcps/mp4:fcps/playlist.m3u8",
    "description": "Canal de la categoría Education: Red Apple 21 (480p) [Not 24/7]. · Ref #8030"
  },
  {
    "id": "ch-2303",
    "number": 2303,
    "name": "Red Bull TV (1080p)",
    "category": "Deportes",
    "url": "https://3ea22335.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWdiX1JlZEJ1bGxUVl9ITFM/playlist.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Red Bull TV (1080p). · Ref #8031"
  },
  {
    "id": "ch-2304",
    "number": 2304,
    "name": "Red Bull TV AU (1080p)",
    "category": "Deportes",
    "url": "https://db34cc6127ac459db55cab5f97cd66b9.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-680-WORBAUENFAST-WHALETVPLUS/680/whaletvplus/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Red Bull TV AU (1080p). · Ref #8032"
  },
  {
    "id": "ch-2305",
    "number": 2305,
    "name": "Red Bull TV BR (1080p)",
    "category": "Deportes",
    "url": "https://d03ae6b5c6724c24867e97a3dc04934a.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-1026-WORBBRPTFAST-WHALETVPLUS/1026/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Red Bull TV BR (1080p). · Ref #8033"
  },
  {
    "id": "ch-2306",
    "number": 2306,
    "name": "Red Bull TV DE (1080p)",
    "category": "Deportes",
    "url": "https://46cfeb23c7f74853bba7a256655a3119.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-582-WORBDACHDEFAST-WHALETVPLUS/582/whaletvplus/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Red Bull TV DE (1080p). · Ref #8034"
  },
  {
    "id": "ch-2307",
    "number": 2307,
    "name": "Red Bull TV ES (1080p)",
    "category": "Deportes",
    "url": "https://886bd3fbc782459f8de7555d32d7e9ce.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-957-WORBLATAMESFAST-WHALETVPLUS/957/whaletvplus/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Red Bull TV ES (1080p). · Ref #8035"
  },
  {
    "id": "ch-2308",
    "number": 2308,
    "name": "Red Bull TV SD (1080p)",
    "category": "Deportes",
    "url": "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Red Bull TV SD (1080p). · Ref #8036"
  },
  {
    "id": "ch-2309",
    "number": 2309,
    "name": "Red Bull TV UK (1080p)",
    "category": "Deportes",
    "url": "https://1a3566cb46914c5499fbc86fbc4ac87e.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-932-WORBUKENFAST-WHALETVPLUS/932/whaletvplus/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Red Bull TV UK (1080p). · Ref #8037"
  },
  {
    "id": "ch-2310",
    "number": 2310,
    "name": "Red Bull TV US (1080p)",
    "category": "Deportes",
    "url": "https://0b73ace69ebb45eaa249bb87837cb958.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-644-WORBUSENFAST-LG_US/644/lgtv/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Outdoor;Sports: Red Bull TV US (1080p). · Ref #8038"
  },
  {
    "id": "ch-2311",
    "number": 2311,
    "name": "Rede Minas (720p)",
    "category": "Investigacion",
    "url": "https://8hzcavccys.zoeweb.tv/redeminas/ngrp:redeminas_all/playlist.m3u8",
    "description": "Canal de la categoría Education: Rede Minas (720p). · Ref #8062"
  },
  {
    "id": "ch-2312",
    "number": 2312,
    "name": "Reelz (720p)",
    "category": "Investigacion",
    "url": "https://a-cdn.klowdtv.com/live2/reelz_720p/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Reelz (720p). · Ref #8072"
  },
  {
    "id": "ch-2313",
    "number": 2313,
    "name": "Reelz Famous & Infamous (1080p)",
    "category": "Investigacion",
    "url": "https://linear-190.frequency.stream/mt/vizio/190/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Reelz Famous & Infamous (1080p). · Ref #8073"
  },
  {
    "id": "ch-2314",
    "number": 2314,
    "name": "Reino Infantil",
    "category": "Infantiles",
    "url": "https://www.khuwemultimedia.com/hls/reinoinfantiltv/reinoinfantiltv.m3u8",
    "description": "Canal de la categoría Kids: Reino Infantil. · Ref #8086"
  },
  {
    "id": "ch-2315",
    "number": 2315,
    "name": "Retro (576p)",
    "category": "Peliculas",
    "url": "http://176.118.197.101/Retro/index.m3u8",
    "description": "Canal de la categoría Classic: Retro (576p). · Ref #8115"
  },
  {
    "id": "ch-2316",
    "number": 2316,
    "name": "Retro Cartoon (720p)",
    "category": "Infantiles",
    "url": "https://stmv1.video.brstream.com.br/retrotv/retrotv/chunklist_w1069200121.m3u8",
    "description": "Canal de la categoría Classic: Retro Cartoon (720p). · Ref #8116"
  },
  {
    "id": "ch-2317",
    "number": 2317,
    "name": "RetroCrush (1080p)",
    "category": "Infantiles",
    "url": "https://linear-899.frequency.stream/dist/cineverse/899/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Animation;Classic: RetroCrush (1080p). · Ref #8120"
  },
  {
    "id": "ch-2318",
    "number": 2318,
    "name": "Retrox TV (720p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://lbgo.bozztv.com/ssh101/ssh101/retyroxtv/playlist.m3u8",
    "description": "Canal de la categoría Classic: Retrox TV (720p) [Not 24/7]. · Ref #8122"
  },
  {
    "id": "ch-2319",
    "number": 2319,
    "name": "Riah TV (720p)",
    "category": "Peliculas",
    "url": "https://tv.riahstudio.com/live.m3u8",
    "description": "Canal de la categoría Classic;Comedy;Movies: Riah TV (720p). · Ref #8140"
  },
  {
    "id": "ch-2320",
    "number": 2320,
    "name": "RiC (1080p)",
    "category": "Infantiles",
    "url": "https://rictv.iptv-playoutcenter.de/rictv/rictv-web/playlist.m3u8",
    "description": "Canal de la categoría Family;Kids: RiC (1080p). · Ref #8144"
  },
  {
    "id": "ch-2321",
    "number": 2321,
    "name": "Right Now TV (720p)",
    "category": "Deportes",
    "url": "https://a-cdn.klowdtv.com/live2/rightnowtv_720p/playlist.m3u8",
    "description": "Canal de la categoría Entertainment;Sports: Right Now TV (720p). · Ref #8152"
  },
  {
    "id": "ch-2322",
    "number": 2322,
    "name": "RING",
    "category": "Infantiles",
    "url": "http://213.91.179.28:8000/play/a06e",
    "description": "Canal de la categoría Kids: RING. · Ref #8160"
  },
  {
    "id": "ch-2323",
    "number": 2323,
    "name": "Rinjani TV",
    "category": "Investigacion",
    "url": "https://rinjanitv.cloud/hls/tvkabel.m3u8",
    "description": "Canal de la categoría Education: Rinjani TV. · Ref #8161"
  },
  {
    "id": "ch-2324",
    "number": 2324,
    "name": "RL PRO TV (480p)",
    "category": "Investigacion",
    "url": "https://stream.berosat.live:19360/rlpro-tv/rlpro-tv.m3u8",
    "description": "Canal de la categoría Documentary: RL PRO TV (480p). · Ref #8169"
  },
  {
    "id": "ch-2325",
    "number": 2325,
    "name": "Rodnoe Kino (576p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Rodnoe_kino/index.m3u8",
    "description": "Canal de la categoría Movies: Rodnoe Kino (576p). · Ref #8193"
  },
  {
    "id": "ch-2326",
    "number": 2326,
    "name": "Rotana Cinema KSA (540p)",
    "category": "Peliculas",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_cinema/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Movies: Rotana Cinema KSA (540p). · Ref #8206"
  },
  {
    "id": "ch-2327",
    "number": 2327,
    "name": "Rotana Classic (540p)",
    "category": "Peliculas",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_classic/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Classic: Rotana Classic (540p). · Ref #8207"
  },
  {
    "id": "ch-2328",
    "number": 2328,
    "name": "RSV Honduras (720p)",
    "category": "LatinosVariedades",
    "url": "https://stmv2.srvif.com/rsvhonduras/rsvhonduras/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: RSV Honduras (720p). · Ref #8227"
  },
  {
    "id": "ch-2329",
    "number": 2329,
    "name": "RT Documentary Russian (1080p)",
    "category": "Investigacion",
    "url": "https://rt-doc.rttv.com/dvr/rtdru/playlist.m3u8",
    "description": "Canal de la categoría Documentary: RT Documentary Russian (1080p). · Ref #8234"
  },
  {
    "id": "ch-2330",
    "number": 2330,
    "name": "RT en Espanol (1080p)",
    "category": "LatinosVariedades",
    "url": "http://15.204.246.24:8080/RTHD/index.m3u8",
    "description": "Canal de la categoría News: RT en Espanol (1080p). · Ref #8235"
  },
  {
    "id": "ch-2331",
    "number": 2331,
    "name": "RTB 3",
    "category": "Investigacion",
    "url": "https://edge13.vedge.infomaniak.com/livecast/ik:rtb3-1/manifest.m3u8",
    "description": "Canal de la categoría Culture: RTB 3. · Ref #8241"
  },
  {
    "id": "ch-2332",
    "number": 2332,
    "name": "RTP (Bolivia) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.181.61.93:8000/play/a00n/index.m3u8",
    "description": "Canal de la categoría General: RTP (Bolivia) (1080p). · Ref #8293"
  },
  {
    "id": "ch-2333",
    "number": 2333,
    "name": "RTP (Peru) (720p)",
    "category": "LatinosVariedades",
    "url": "https://live-evg7.tv360.bitel.com.pe/bitel/rtp/playlist.m3u8",
    "description": "Canal de la categoría General: RTP (Peru) (720p). · Ref #8295"
  },
  {
    "id": "ch-2334",
    "number": 2334,
    "name": "RTS 2 (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://webtvstream.bhtelecom.ba/rts2.m3u8",
    "description": "Canal de la categoría Culture: RTS 2 (720p) [Not 24/7]. · Ref #8314"
  },
  {
    "id": "ch-2335",
    "number": 2335,
    "name": "RTSH Shqip (1080p)",
    "category": "Peliculas",
    "url": "http://178.33.11.6:8696/live/rtshshqip/playlist.m3u8",
    "description": "Canal de la categoría Movies: RTSH Shqip (1080p). · Ref #8321"
  },
  {
    "id": "ch-2336",
    "number": 2336,
    "name": "RTSH Sport (1080p)",
    "category": "Deportes",
    "url": "http://178.33.11.6:8696/live/rtshsport/playlist.m3u8",
    "description": "Canal de la categoría Sports: RTSH Sport (1080p). · Ref #8322"
  },
  {
    "id": "ch-2337",
    "number": 2337,
    "name": "RTV (Ecuador) (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://sv72.ecuaradiotv.net/rtvhd/live/manifest.m3u8",
    "description": "Canal de la categoría General: RTV (Ecuador) (720p) [Not 24/7]. · Ref #8333"
  },
  {
    "id": "ch-2338",
    "number": 2338,
    "name": "RU.TV Kids (720p)",
    "category": "Infantiles",
    "url": "https://rutvkids.ru/live/efir/index.m3u8",
    "description": "Canal de la categoría Kids: RU.TV Kids (720p). · Ref #8371"
  },
  {
    "id": "ch-2339",
    "number": 2339,
    "name": "Rugrats",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ea7215005d66d0007e8128a.m3u8",
    "description": "Canal de la categoría Kids: Rugrats. · Ref #8374"
  },
  {
    "id": "ch-2340",
    "number": 2340,
    "name": "Runtime (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6086d3f420fc8500075f8dbf.m3u8",
    "description": "Canal de la categoría Movies: Runtime (720p). · Ref #8378"
  },
  {
    "id": "ch-2341",
    "number": 2341,
    "name": "Runtime Espanol (720p)",
    "category": "Peliculas",
    "url": "https://run-rt-uh-roku.otteravision.com/run/rt_uh/rt_uh.m3u8",
    "description": "Canal de la categoría Movies: Runtime Espanol (720p). · Ref #8379"
  },
  {
    "id": "ch-2342",
    "number": 2342,
    "name": "Russia-K (576p)",
    "category": "Investigacion",
    "url": "http://31.148.5.241/kanal_6/index.m3u8",
    "description": "Canal de la categoría Culture: Russia-K (576p). · Ref #8397"
  },
  {
    "id": "ch-2343",
    "number": 2343,
    "name": "Russia-K +2 (1080p)",
    "category": "Investigacion",
    "url": "https://stream.smotrim.ru/hls2/russia_k_dubl1/playlist_5.m3u8",
    "description": "Canal de la categoría Culture: Russia-K +2 (1080p). · Ref #8398"
  },
  {
    "id": "ch-2344",
    "number": 2344,
    "name": "Russia-K +4 (1080p)",
    "category": "Investigacion",
    "url": "https://stream.smotrim.ru/hls2/russia_k_dubl2/playlist_5.m3u8",
    "description": "Canal de la categoría Culture: Russia-K +4 (1080p). · Ref #8399"
  },
  {
    "id": "ch-2345",
    "number": 2345,
    "name": "Russia-K +7 (1080p)",
    "category": "Investigacion",
    "url": "https://stream.smotrim.ru/hls2/russia_k_dubl3/playlist_5.m3u8",
    "description": "Canal de la categoría Culture: Russia-K +7 (1080p). · Ref #8400"
  },
  {
    "id": "ch-2346",
    "number": 2346,
    "name": "Russia-K HD (1080p)",
    "category": "Investigacion",
    "url": "https://live.smotrim.ru/vgtrk/0/kultura-hd/index.m3u8",
    "description": "Canal de la categoría Culture: Russia-K HD (1080p). · Ref #8401"
  },
  {
    "id": "ch-2347",
    "number": 2347,
    "name": "Russian Extreme (576p)",
    "category": "Deportes",
    "url": "http://31.148.48.15/Russkiy_Ekstrim/index.m3u8",
    "description": "Canal de la categoría Sports: Russian Extreme (576p). · Ref #8402"
  },
  {
    "id": "ch-2348",
    "number": 2348,
    "name": "Russkiy Bestseller (576p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Russkiy_Bestseller/index.m3u8",
    "description": "Canal de la categoría Movies: Russkiy Bestseller (576p). · Ref #8403"
  },
  {
    "id": "ch-2349",
    "number": 2349,
    "name": "Russkiy Detektiv (576p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Russkiy_Detektiv/index.m3u8",
    "description": "Canal de la categoría Movies: Russkiy Detektiv (576p). · Ref #8404"
  },
  {
    "id": "ch-2350",
    "number": 2350,
    "name": "Russkiy Illusion (576p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Russkiy_illusion/index.m3u8",
    "description": "Canal de la categoría Movies: Russkiy Illusion (576p). · Ref #8405"
  },
  {
    "id": "ch-2351",
    "number": 2351,
    "name": "Russkiy roman (1080p)",
    "category": "Peliculas",
    "url": "http://31.148.48.15/Russkiy_Roman_HD/index.m3u8",
    "description": "Canal de la categoría Movies: Russkiy roman (1080p). · Ref #8406"
  },
  {
    "id": "ch-2352",
    "number": 2352,
    "name": "Ryan and Friends (1080p)",
    "category": "Infantiles",
    "url": "https://ryanandfriends-samsungau.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Ryan and Friends (1080p). · Ref #8419"
  },
  {
    "id": "ch-2353",
    "number": 2353,
    "name": "Ryongnamsan Television (1080i) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://live.koryocdn.org/ryongnamsan/index.m3u8",
    "description": "Canal de la categoría Education: Ryongnamsan Television (1080i) [Not 24/7]. · Ref #8422"
  },
  {
    "id": "ch-2354",
    "number": 2354,
    "name": "Ryzhiy (576p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/Rizhiy/index.m3u8",
    "description": "Canal de la categoría Kids: Ryzhiy (576p). · Ref #8423"
  },
  {
    "id": "ch-2355",
    "number": 2355,
    "name": "Saban TV (720p)",
    "category": "Peliculas",
    "url": "https://radyotelekomtv.com/player/m3u8/f602c115ad39b05b388785cd07bb0027/f602c115ad39b05b388785cd07bb0027.m3u8",
    "description": "Canal de la categoría Movies: Saban TV (720p). · Ref #8434"
  },
  {
    "id": "ch-2356",
    "number": 2356,
    "name": "Safari TV (576p)",
    "category": "Investigacion",
    "url": "https://fta.ektv.in/live/410/master.m3u8",
    "description": "Canal de la categoría Documentary: Safari TV (576p). · Ref #8459"
  },
  {
    "id": "ch-2357",
    "number": 2357,
    "name": "Salira TV (720p)",
    "category": "Investigacion",
    "url": "https://live.salira.tv/p/3870/hybrid/play.m3u8",
    "description": "Canal de la categoría Culture;Lifestyle: Salira TV (720p). · Ref #8474"
  },
  {
    "id": "ch-2358",
    "number": 2358,
    "name": "Salsa Gorda Television (1080p)",
    "category": "LatinosVariedades",
    "url": "https://stmv1.voxtvhd.com.br/salsagorda/salsagorda/playlist.m3u8",
    "description": "Canal de la categoría Music: Salsa Gorda Television (1080p). · Ref #8475"
  },
  {
    "id": "ch-2359",
    "number": 2359,
    "name": "Salsa Latina FM (720p)",
    "category": "LatinosVariedades",
    "url": "https://tv.streamingmedia.com.co/live/salsa-latina-fm/index.m3u8",
    "description": "Canal de la categoría Music: Salsa Latina FM (720p). · Ref #8476"
  },
  {
    "id": "ch-2360",
    "number": 2360,
    "name": "Salto 2 (720p)",
    "category": "Investigacion",
    "url": "https://d11lnfpmek70tc.cloudfront.net/nlpo/clr-nlpo/bad78523/index.m3u8",
    "description": "Canal de la categoría Culture: Salto 2 (720p). · Ref #8479"
  },
  {
    "id": "ch-2361",
    "number": 2361,
    "name": "San Marino RTV Sport (720p)",
    "category": "Deportes",
    "url": "https://d2hrvno5bw6tg2.cloudfront.net/smrtv-ch02/smil:ch-02.smil/master.m3u8",
    "description": "Canal de la categoría Sports: San Marino RTV Sport (720p). · Ref #8501"
  },
  {
    "id": "ch-2362",
    "number": 2362,
    "name": "Sanskar TV (1080p)",
    "category": "Investigacion",
    "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/bc57af15b4df4200af5fa4c1d6ab0a72/index.m3u8",
    "description": "Canal de la categoría Culture;Religious: Sanskar TV (1080p). · Ref #8525"
  },
  {
    "id": "ch-2363",
    "number": 2363,
    "name": "Santa Cecilia TV (1080p)",
    "category": "Investigacion",
    "url": "https://5fb29de4928ea.streamlock.net/2063/2063/playlist.m3u8",
    "description": "Canal de la categoría Education: Santa Cecilia TV (1080p). · Ref #8528"
  },
  {
    "id": "ch-2364",
    "number": 2364,
    "name": "Saphire (1080p)",
    "category": "Peliculas",
    "url": "http://77.232.131.211/Sapfir/manifest.m3u8",
    "description": "Canal de la categoría Series: Saphire (1080p). · Ref #8535"
  },
  {
    "id": "ch-2365",
    "number": 2365,
    "name": "Sat 7 Kids (1080p)",
    "category": "Infantiles",
    "url": "https://svs.itworkscdn.net/sat7kidslive/sat7kids.smil/playlist_dvr.m3u8",
    "description": "Canal de la categoría Kids;Religious: Sat 7 Kids (1080p). · Ref #8545"
  },
  {
    "id": "ch-2366",
    "number": 2366,
    "name": "Saudi Thaqafiya TV (1080p)",
    "category": "Investigacion",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-thaqafeyyah/28c0d2a20dbf1dc049ce15d3973f494b/index.m3u8",
    "description": "Canal de la categoría Culture: Saudi Thaqafiya TV (1080p). · Ref #8552"
  },
  {
    "id": "ch-2367",
    "number": 2367,
    "name": "Savri Maranan",
    "category": "Peliculas",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/savri/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Series: Savri Maranan. · Ref #8556"
  },
  {
    "id": "ch-2368",
    "number": 2368,
    "name": "Scares by Shudder (1080p)",
    "category": "Peliculas",
    "url": "https://aka-live1050.delivery.roku.com/bf4fff9b-e81f-4dcb-baaf-71b75e091599/t2-origin/out/v1/live.m3u8",
    "description": "Canal de la categoría Movies: Scares by Shudder (1080p). · Ref #8576"
  },
  {
    "id": "ch-2369",
    "number": 2369,
    "name": "Sci Fi (Serbia) (720p)",
    "category": "Peliculas",
    "url": "https://webtvstream.bhtelecom.ba/sci-fi.m3u8",
    "description": "Canal de la categoría Series: Sci Fi (Serbia) (720p). · Ref #8581"
  },
  {
    "id": "ch-2370",
    "number": 2370,
    "name": "Science & Vie TV (720p)",
    "category": "Investigacion",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/science_et_vie/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Science: Science & Vie TV (720p). · Ref #8582"
  },
  {
    "id": "ch-2371",
    "number": 2371,
    "name": "Scorpion",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63a1c9c2847a090007f248da.m3u8",
    "description": "Canal de la categoría Series: Scorpion. · Ref #8588"
  },
  {
    "id": "ch-2372",
    "number": 2372,
    "name": "Scorpion DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63a1caefc8d285000799e8af.m3u8",
    "description": "Canal de la categoría Series: Scorpion DK. · Ref #8589"
  },
  {
    "id": "ch-2373",
    "number": 2373,
    "name": "Scorpion NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-63a1c959d9dd51000825d659.m3u8",
    "description": "Canal de la categoría Series: Scorpion NO. · Ref #8590"
  },
  {
    "id": "ch-2374",
    "number": 2374,
    "name": "ScreamIN (1080p)",
    "category": "Peliculas",
    "url": "https://rakutenaa-zylo-screamin-rakuten-p11ej.amagi.tv/playlist/rakutenAA-zylo-screamin-rakuten/playlist.m3u8",
    "description": "Canal de la categoría Movies: ScreamIN (1080p). · Ref #8592"
  },
  {
    "id": "ch-2375",
    "number": 2375,
    "name": "Senal Colombia (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/SENAL-COLOMBIA/index.m3u8",
    "description": "Canal de la categoría General: Senal Colombia (1080p). · Ref #8623"
  },
  {
    "id": "ch-2376",
    "number": 2376,
    "name": "Senal U",
    "category": "Investigacion",
    "url": "https://live20.bozztv.com/giatv/giatv-canal30tda/canal30tda/chunks.m3u8",
    "description": "Canal de la categoría Culture: Senal U. · Ref #8626"
  },
  {
    "id": "ch-2377",
    "number": 2377,
    "name": "SensaCine TV x Pluto",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-676e7b4a4bd636000819c6a7.m3u8",
    "description": "Canal de la categoría Movies: SensaCine TV x Pluto. · Ref #8634"
  },
  {
    "id": "ch-2378",
    "number": 2378,
    "name": "Sensing Murder",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5e9ed47c26ebb000074af566.m3u8",
    "description": "Canal de la categoría Documentary: Sensing Murder. · Ref #8637"
  },
  {
    "id": "ch-2379",
    "number": 2379,
    "name": "Sercem TV (1080p)",
    "category": "Investigacion",
    "url": "https://canli.sercemtv.com.tr/hls/0/stream.m3u8",
    "description": "Canal de la categoría Culture;General;Religious: Sercem TV (1080p). · Ref #8643"
  },
  {
    "id": "ch-2380",
    "number": 2380,
    "name": "Serie Max (720p)",
    "category": "Peliculas",
    "url": "https://video1.getstreamhosting.com:1936/8330/8330/playlist.m3u8",
    "description": "Canal de la categoría Series: Serie Max (720p). · Ref #8645"
  },
  {
    "id": "ch-2381",
    "number": 2381,
    "name": "Series by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f8ed2d1c34c2300073bf02c.m3u8",
    "description": "Canal de la categoría Series: Series by Pluto TV. · Ref #8646"
  },
  {
    "id": "ch-2382",
    "number": 2382,
    "name": "ServusTV (576p)",
    "category": "Peliculas",
    "url": "https://wer.hopslan.com/servuz1/index.m3u8",
    "description": "Canal de la categoría Movies: ServusTV (576p). · Ref #8648"
  },
  {
    "id": "ch-2383",
    "number": 2383,
    "name": "Setanta Sports 3 (1080p)",
    "category": "Deportes",
    "url": "http://85.117.61.84/setanta3/index.m3u8",
    "description": "Canal de la categoría Sports: Setanta Sports 3 (1080p). · Ref #8651"
  },
  {
    "id": "ch-2384",
    "number": 2384,
    "name": "Setanta Sports+ Georgia (1080p)",
    "category": "Deportes",
    "url": "http://85.117.61.84/setanta2/index.m3u8",
    "description": "Canal de la categoría Sports: Setanta Sports+ Georgia (1080p). · Ref #8652"
  },
  {
    "id": "ch-2385",
    "number": 2385,
    "name": "Shams TV (Afghanistan) (1080p)",
    "category": "Investigacion",
    "url": "https://fflive-darya-educationtv.b-cdn.net/master.m3u8",
    "description": "Canal de la categoría Education: Shams TV (Afghanistan) (1080p). · Ref #8675"
  },
  {
    "id": "ch-2386",
    "number": 2386,
    "name": "Shef (1080p)",
    "category": "Peliculas",
    "url": "https://cdn-dvr.ntv.ru/Shef/index.m3u8",
    "description": "Canal de la categoría Series: Shef (1080p). · Ref #8695"
  },
  {
    "id": "ch-2387",
    "number": 2387,
    "name": "Shemaroo Filmi Gaane (1080p)",
    "category": "Peliculas",
    "url": "https://prod-runn.cdn.runn.tv/shemaroo/stream/smrfgn/playlist.m3u8",
    "description": "Canal de la categoría Movies;Music: Shemaroo Filmi Gaane (1080p). · Ref #8700"
  },
  {
    "id": "ch-2388",
    "number": 2388,
    "name": "Shemaroo Josh (576p)",
    "category": "Peliculas",
    "url": "https://cdn.pishow.tv/ott/live/337/master.m3u8",
    "description": "Canal de la categoría Movies: Shemaroo Josh (576p). · Ref #8701"
  },
  {
    "id": "ch-2389",
    "number": 2389,
    "name": "Shin-chan (720p)",
    "category": "Infantiles",
    "url": "https://live20.bozztv.com/giatvplayout7/giatv-210780/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Shin-chan (720p). · Ref #8707"
  },
  {
    "id": "ch-2390",
    "number": 2390,
    "name": "ShowVen TV (720p)",
    "category": "Investigacion",
    "url": "https://cdnbarinas.tvzamora.com/showven/index.m3u8",
    "description": "Canal de la categoría Culture;Music: ShowVen TV (720p). · Ref #8720"
  },
  {
    "id": "ch-2391",
    "number": 2391,
    "name": "Shubh Cinema TV (720p)",
    "category": "Peliculas",
    "url": "https://d393sxaxig6bax.cloudfront.net/out/v1/589cf2cf44bf42bb941e817a2240d62e/index.m3u8",
    "description": "Canal de la categoría Movies: Shubh Cinema TV (720p). · Ref #8725"
  },
  {
    "id": "ch-2392",
    "number": 2392,
    "name": "Siembra TV (Venezuela) (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://cloud2.streaminglivehd.com:1936/siembratv/siembratv/playlist.m3u8",
    "description": "Canal de la categoría General: Siembra TV (Venezuela) (720p) [Not 24/7]. · Ref #8741"
  },
  {
    "id": "ch-2393",
    "number": 2393,
    "name": "SKI TV (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://d2xeo83q8fcni6.cloudfront.net/v1/master/9d062541f2ff39b5c0f48b743c6411d25f62fc25/SkiTV-SportsTribal/193.m3u8",
    "description": "Canal de la categoría Sports: SKI TV (1080p) [Not 24/7]. · Ref #8781"
  },
  {
    "id": "ch-2394",
    "number": 2394,
    "name": "Skjonnhetsfellen Danmark",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-643810f2e8a4aa0008ccf575.m3u8",
    "description": "Canal de la categoría Series: Skjonnhetsfellen Danmark. · Ref #8782"
  },
  {
    "id": "ch-2395",
    "number": 2395,
    "name": "Skoraya pomoshch (1080p)",
    "category": "Peliculas",
    "url": "https://cdn-dvr.ntv.ru/Skoraja_pomosh/index.m3u8",
    "description": "Canal de la categoría Series: Skoraya pomoshch (1080p). · Ref #8785"
  },
  {
    "id": "ch-2396",
    "number": 2396,
    "name": "Skwad Play (1080p)",
    "category": "Infantiles",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=71",
    "description": "Canal de la categoría Kids: Skwad Play (1080p). · Ref #8786"
  },
  {
    "id": "ch-2397",
    "number": 2397,
    "name": "Sky Cinema Action",
    "category": "Peliculas",
    "url": "http://109.169.87.42:8080/stream/26/index.m3u8",
    "description": "Canal de la categoría Movies: Sky Cinema Action. · Ref #8787"
  },
  {
    "id": "ch-2398",
    "number": 2398,
    "name": "Sky Cinema Collection",
    "category": "Peliculas",
    "url": "http://109.169.87.42:8080/stream/18/index.m3u8",
    "description": "Canal de la categoría Movies: Sky Cinema Collection. · Ref #8788"
  },
  {
    "id": "ch-2399",
    "number": 2399,
    "name": "Sky Cinema Due",
    "category": "Peliculas",
    "url": "http://109.169.87.42:8080/stream/10/index.m3u8",
    "description": "Canal de la categoría Movies: Sky Cinema Due. · Ref #8789"
  },
  {
    "id": "ch-2400",
    "number": 2400,
    "name": "Sky Cinema Family",
    "category": "Peliculas",
    "url": "http://109.169.87.42:8080/stream/22/index.m3u8",
    "description": "Canal de la categoría Movies: Sky Cinema Family. · Ref #8790"
  },
  {
    "id": "ch-2401",
    "number": 2401,
    "name": "Sky Cinema Suspense",
    "category": "Peliculas",
    "url": "http://109.169.87.42:8080/stream/30/index.m3u8",
    "description": "Canal de la categoría Movies: Sky Cinema Suspense. · Ref #8791"
  },
  {
    "id": "ch-2402",
    "number": 2402,
    "name": "Sky Cinema Uno",
    "category": "Peliculas",
    "url": "http://109.169.87.42:8080/stream/2/index.m3u8",
    "description": "Canal de la categoría Movies: Sky Cinema Uno. · Ref #8792"
  },
  {
    "id": "ch-2403",
    "number": 2403,
    "name": "Sky Kids (720p)",
    "category": "Infantiles",
    "url": "http://85.237.89.70:9590/uk-s/Sky-Kids-HD/index.m3u8",
    "description": "Canal de la categoría Kids: Sky Kids (720p). · Ref #8794"
  },
  {
    "id": "ch-2404",
    "number": 2404,
    "name": "Sky Racing 1 (720p)",
    "category": "Deportes",
    "url": "https://636ffd31f0e12.streamlock.net/RacingStream1/RacingStream1/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sky Racing 1 (720p). · Ref #8805"
  },
  {
    "id": "ch-2405",
    "number": 2405,
    "name": "Sky Sport F1 (Germany)",
    "category": "Deportes",
    "url": "http://94.130.48.67:8042/stream/51/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sport F1 (Germany). · Ref #8807"
  },
  {
    "id": "ch-2406",
    "number": 2406,
    "name": "Sky Sport F1 (Italy)",
    "category": "Deportes",
    "url": "https://vuvuu-geil-m3u8.yaskar661.workers.dev/?url=https%3A%2F%2Fvavoo.to%2Fvavoo-iptv%2Fplay%2F22890389722acc4573933d",
    "description": "Canal de la categoría Sports: Sky Sport F1 (Italy). · Ref #8808"
  },
  {
    "id": "ch-2407",
    "number": 2407,
    "name": "Sky Sport Golf",
    "category": "Deportes",
    "url": "http://94.130.48.67:8042/stream/56/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sport Golf. · Ref #8809"
  },
  {
    "id": "ch-2408",
    "number": 2408,
    "name": "Sky Sport Mix",
    "category": "Deportes",
    "url": "http://94.130.48.67:8042/stream/53/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sport Mix. · Ref #8810"
  },
  {
    "id": "ch-2409",
    "number": 2409,
    "name": "Sky Sport News",
    "category": "Deportes",
    "url": "http://94.130.48.67:8042/stream/49/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sport News. · Ref #8811"
  },
  {
    "id": "ch-2410",
    "number": 2410,
    "name": "Sky Sport Tennis",
    "category": "Deportes",
    "url": "http://94.130.48.67:8042/stream/55/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sport Tennis. · Ref #8812"
  },
  {
    "id": "ch-2411",
    "number": 2411,
    "name": "Sky Sport Top Event",
    "category": "Deportes",
    "url": "http://94.130.48.67:8042/stream/50/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sport Top Event. · Ref #8813"
  },
  {
    "id": "ch-2412",
    "number": 2412,
    "name": "Sky Sports 1 (1080p)",
    "category": "Deportes",
    "url": "http://45.228.234.9:8000/play/a06b/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sports 1 (1080p). · Ref #8814"
  },
  {
    "id": "ch-2413",
    "number": 2413,
    "name": "Sky Sports 2 (1080p)",
    "category": "Deportes",
    "url": "http://200.115.120.1:8000/play/ca82266/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sports 2 (1080p). · Ref #8815"
  },
  {
    "id": "ch-2414",
    "number": 2414,
    "name": "Sky Sports F1 (720p)",
    "category": "Deportes",
    "url": "https://cdn.stmify.com/out/v1/SKY_SPORTS_F1/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sports F1 (720p). · Ref #8816"
  },
  {
    "id": "ch-2415",
    "number": 2415,
    "name": "Sky Sports Football",
    "category": "Deportes",
    "url": "https://zzytv.ddns.net/stream/Sky-Sports-Football-HD.ts",
    "description": "Canal de la categoría Sports: Sky Sports Football. · Ref #8817"
  },
  {
    "id": "ch-2416",
    "number": 2416,
    "name": "Sky Sports News (Ireland) (720p)",
    "category": "Deportes",
    "url": "http://92.118.39.47:8081/skyarena/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sports News (Ireland) (720p). · Ref #8818"
  },
  {
    "id": "ch-2417",
    "number": 2417,
    "name": "Sky Sports News (United Kingdom) (576p)",
    "category": "Deportes",
    "url": "https://cdn.stmify.com/out/v1/SKY_SPORTS_PREMIER_LEAGUE/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sports News (United Kingdom) (576p). · Ref #8819"
  },
  {
    "id": "ch-2418",
    "number": 2418,
    "name": "Sky Sports NFL (720p)",
    "category": "Deportes",
    "url": "https://cdn.stmify.com/out/v1/SKY_SPORTS_ACTION/index.m3u8",
    "description": "Canal de la categoría Sports: Sky Sports NFL (720p). · Ref #8820"
  },
  {
    "id": "ch-2419",
    "number": 2419,
    "name": "SkyShowtime 1",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https%3A%2F%2Fthor1.syndula001.cfd%2Fschi1%2Fusergendxn430rnd-got.htm",
    "description": "Canal de la categoría Movies: SkyShowtime 1. · Ref #8821"
  },
  {
    "id": "ch-2420",
    "number": 2420,
    "name": "SkyShowtime 2",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https%3A%2F%2Fthor1.syndula001.cfd%2Fschi2%2Fusergendxj85trnd-got.htm",
    "description": "Canal de la categoría Movies: SkyShowtime 2. · Ref #8822"
  },
  {
    "id": "ch-2421",
    "number": 2421,
    "name": "SL 1",
    "category": "Peliculas",
    "url": "https://slonehls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: SL 1. · Ref #8823"
  },
  {
    "id": "ch-2422",
    "number": 2422,
    "name": "SL 2",
    "category": "Peliculas",
    "url": "https://sltwohls.wns.live/hls/stream.m3u8",
    "description": "Canal de la categoría Movies: SL 2. · Ref #8824"
  },
  {
    "id": "ch-2423",
    "number": 2423,
    "name": "Slopes TV (720p)",
    "category": "Deportes",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=2241",
    "description": "Canal de la categoría Sports: Slopes TV (720p). · Ref #8830"
  },
  {
    "id": "ch-2424",
    "number": 2424,
    "name": "SMCTV Channel 24 (720p)",
    "category": "Investigacion",
    "url": "https://livestream.telvue.com/santamariactv2/f7b44cfafd5c52223d5498196c8a2e7b.sdp/playlist.m3u8",
    "description": "Canal de la categoría Education: SMCTV Channel 24 (720p). · Ref #8837"
  },
  {
    "id": "ch-2425",
    "number": 2425,
    "name": "Smithsonian Channel Pluto TV",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-6298bd10d88ef000073f16b7.m3u8",
    "description": "Canal de la categoría Documentary: Smithsonian Channel Pluto TV. · Ref #8839"
  },
  {
    "id": "ch-2426",
    "number": 2426,
    "name": "Smithsonian Channel Pluto TV LatAm",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-63a084934734f30007457b2c.m3u8",
    "description": "Canal de la categoría Documentary: Smithsonian Channel Pluto TV LatAm. · Ref #8840"
  },
  {
    "id": "ch-2427",
    "number": 2427,
    "name": "Smithsonian Channel Selects",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5f21ea08007a49000762d349.m3u8",
    "description": "Canal de la categoría Science: Smithsonian Channel Selects. · Ref #8841"
  },
  {
    "id": "ch-2428",
    "number": 2428,
    "name": "Smotrim 100% Detskoe (1080p)",
    "category": "Infantiles",
    "url": "https://stream.smotrim.ru/hls2/fasttv05/playlist_3.m3u8",
    "description": "Canal de la categoría Kids: Smotrim 100% Detskoe (1080p). · Ref #8843"
  },
  {
    "id": "ch-2429",
    "number": 2429,
    "name": "Smotrim 100% Fakty (1080p)",
    "category": "Investigacion",
    "url": "https://stream.smotrim.ru/hls2/fasttv06/playlist_3.m3u8",
    "description": "Canal de la categoría Documentary: Smotrim 100% Fakty (1080p). · Ref #8844"
  },
  {
    "id": "ch-2430",
    "number": 2430,
    "name": "Smotrim 100% Gorkogo (1080p)",
    "category": "Peliculas",
    "url": "https://stream.smotrim.ru/hls2/fasttv07/playlist_3.m3u8",
    "description": "Canal de la categoría Movies: Smotrim 100% Gorkogo (1080p). · Ref #8845"
  },
  {
    "id": "ch-2431",
    "number": 2431,
    "name": "Smotrim 100% Klassika (1080p)",
    "category": "Peliculas",
    "url": "https://stream.smotrim.ru/hls2/fasttv03/playlist_3.m3u8",
    "description": "Canal de la categoría Classic;Movies: Smotrim 100% Klassika (1080p). · Ref #8847"
  },
  {
    "id": "ch-2432",
    "number": 2432,
    "name": "Smotrim 100% Lyubov (1080p)",
    "category": "Peliculas",
    "url": "https://stream.smotrim.ru/hls2/fasttv01/playlist_2.m3u8",
    "description": "Canal de la categoría Series: Smotrim 100% Lyubov (1080p). · Ref #8848"
  },
  {
    "id": "ch-2433",
    "number": 2433,
    "name": "Smotrim 100% Muzhskoe (1080p)",
    "category": "Peliculas",
    "url": "https://stream.smotrim.ru/hls2/fasttv02/playlist_3.m3u8",
    "description": "Canal de la categoría Series: Smotrim 100% Muzhskoe (1080p). · Ref #8849"
  },
  {
    "id": "ch-2434",
    "number": 2434,
    "name": "Smotrim Chestnyy Detektiv (1080p)",
    "category": "Peliculas",
    "url": "https://live-vgtrksmotrim.cdnvideo.ru/vgtrksmotrim/smotrim-live-01.smil/playlist.m3u8",
    "description": "Canal de la categoría Series: Smotrim Chestnyy Detektiv (1080p). · Ref #8853"
  },
  {
    "id": "ch-2435",
    "number": 2435,
    "name": "Smurf TV (1080p)",
    "category": "Infantiles",
    "url": "https://ta-sg1.vidinfra.com/ta-sg1/97bf70b4-9756-4e85-9012-11a984082df0/master.m3u8",
    "description": "Canal de la categoría Kids: Smurf TV (1080p). · Ref #8855"
  },
  {
    "id": "ch-2436",
    "number": 2436,
    "name": "Sol TV (Bolivia) (720p)",
    "category": "LatinosVariedades",
    "url": "http://190.211.140.91:8081/SVTranscoder/SOLTVabr.stream/playlist.m3u8",
    "description": "Canal de la categoría General: Sol TV (Bolivia) (720p). · Ref #8867"
  },
  {
    "id": "ch-2437",
    "number": 2437,
    "name": "Sol TV (Guatemala) (720p)",
    "category": "LatinosVariedades",
    "url": "https://cdn.streamhispanatv.net:3409/live/soltvlive.m3u8",
    "description": "Canal de la categoría General: Sol TV (Guatemala) (720p). · Ref #8868"
  },
  {
    "id": "ch-2438",
    "number": 2438,
    "name": "Solnce (576p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/Solnce/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Solnce (576p). · Ref #8871"
  },
  {
    "id": "ch-2439",
    "number": 2439,
    "name": "SolTV (El Salvador) (720p)",
    "category": "LatinosVariedades",
    "url": "https://videostream.shockmedia.com.ar/hls/canalsoltv/canalsoltv.m3u8",
    "description": "Canal de la categoría General: SolTV (El Salvador) (720p). · Ref #8875"
  },
  {
    "id": "ch-2440",
    "number": 2440,
    "name": "Somos Entre Rios (360p)",
    "category": "Investigacion",
    "url": "https://live20.bozztv.com/akamaissh101/ssh101/somosentrerios/playlist.m3u8",
    "description": "Canal de la categoría Culture;Family;General: Somos Entre Rios (360p). · Ref #8880"
  },
  {
    "id": "ch-2441",
    "number": 2441,
    "name": "Sonar Bangla (360p)",
    "category": "Peliculas",
    "url": "https://samitaorigin.tangotv.in/SONARBANGLA/SAMITAORIGIN/index.m3u8",
    "description": "Canal de la categoría Movies: Sonar Bangla (360p). · Ref #8882"
  },
  {
    "id": "ch-2442",
    "number": 2442,
    "name": "Soneri Cinema (360p)",
    "category": "Peliculas",
    "url": "https://samitaorigin.tangotv.in/SONERICINEMA/SAMITAORIGIN/index.m3u8",
    "description": "Canal de la categoría Movies: Soneri Cinema (360p). · Ref #8884"
  },
  {
    "id": "ch-2443",
    "number": 2443,
    "name": "Sonic TV (720p)",
    "category": "Infantiles",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=2260",
    "description": "Canal de la categoría Animation: Sonic TV (720p). · Ref #8887"
  },
  {
    "id": "ch-2444",
    "number": 2444,
    "name": "Sony Canal Novelas",
    "category": "Peliculas",
    "url": "https://a89829b8dca2471ab52ea9a57bc28a35.mediatailor.us-east-1.amazonaws.com/v1/master/0fb304b2320b25f067414d481a779b77db81760d/CanelaTV_SonyCanalNovelas/playlist.m3u8",
    "description": "Canal de la categoría Movies: Sony Canal Novelas. · Ref #8893"
  },
  {
    "id": "ch-2445",
    "number": 2445,
    "name": "Sony Max (720p)",
    "category": "Peliculas",
    "url": "https://drk6xq0vhn.gpcdn.net/hls/set_max_m4fb8dz2wp6kr9s_720/index.m3u8",
    "description": "Canal de la categoría Movies: Sony Max (720p). · Ref #8901"
  },
  {
    "id": "ch-2446",
    "number": 2446,
    "name": "Sony Movies (Brazil) (720p)",
    "category": "Peliculas",
    "url": "http://45.177.114.115/SONY_MOVIES/index.m3u8",
    "description": "Canal de la categoría Movies: Sony Movies (Brazil) (720p). · Ref #8902"
  },
  {
    "id": "ch-2447",
    "number": 2447,
    "name": "Sony Movies (United States) (720p)",
    "category": "Peliculas",
    "url": "https://a-cdn.klowdtv.com/live1/smc_720p/playlist.m3u8",
    "description": "Canal de la categoría Movies: Sony Movies (United States) (720p). · Ref #8903"
  },
  {
    "id": "ch-2448",
    "number": 2448,
    "name": "Sony Movies Latin America (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/sonymovies/index.m3u8",
    "description": "Canal de la categoría Movies: Sony Movies Latin America (1080p). · Ref #8904"
  },
  {
    "id": "ch-2449",
    "number": 2449,
    "name": "Sony One Blacklist (1080p)",
    "category": "Peliculas",
    "url": "https://06cb85ad6ccb4a6b97f561e62d16ad3f.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-822-FR-SONYONETHEBLACKLIST-LG_FR/playlist.m3u8",
    "description": "Canal de la categoría Series: Sony One Blacklist (1080p). · Ref #8905"
  },
  {
    "id": "ch-2450",
    "number": 2450,
    "name": "Sony One Favoris (1080p)",
    "category": "Peliculas",
    "url": "https://49d735318d6b4c30a24a7997ea594e1b.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-820-FR-SONYONEFAVORIS-LG_FR/playlist.m3u8",
    "description": "Canal de la categoría Movies: Sony One Favoris (1080p). · Ref #8906"
  },
  {
    "id": "ch-2451",
    "number": 2451,
    "name": "Sony One Hits Action (1080p)",
    "category": "Peliculas",
    "url": "https://5098a8b860504a3690fd2e7c0a18d68f.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-817-FR-SONYONEHITSACTION-LG_FR/playlist.m3u8",
    "description": "Canal de la categoría Movies: Sony One Hits Action (1080p). · Ref #8907"
  },
  {
    "id": "ch-2452",
    "number": 2452,
    "name": "Sony One Hits Comedie (1080p)",
    "category": "Peliculas",
    "url": "https://7aa9671895264ec9a384dfed1b992171.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-818-FR-SONYONEHITSCOMDIE-LG_FR/playlist.m3u8",
    "description": "Canal de la categoría Movies: Sony One Hits Comedie (1080p). · Ref #8908"
  },
  {
    "id": "ch-2453",
    "number": 2453,
    "name": "SOS Kanal Plus (1080p)",
    "category": "Deportes",
    "url": "https://edge-rs-04.maksnet.tv/soskanalplus/soskanalplus.stream/playlist.m3u8",
    "description": "Canal de la categoría Sports: SOS Kanal Plus (1080p). · Ref #8919"
  },
  {
    "id": "ch-2454",
    "number": 2454,
    "name": "South Park",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62bdb1c5e25122000798ac79.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park. · Ref #8923"
  },
  {
    "id": "ch-2455",
    "number": 2455,
    "name": "South Park Armageddon",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-660bff7dc8311c0008b4bdb4.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park Armageddon. · Ref #8924"
  },
  {
    "id": "ch-2456",
    "number": 2456,
    "name": "South Park Armageddon DK",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-660bff28516d260008479e23.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park Armageddon DK. · Ref #8925"
  },
  {
    "id": "ch-2457",
    "number": 2457,
    "name": "South Park Armageddon NO",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-660bff5724e1d000085b7c07.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park Armageddon NO. · Ref #8926"
  },
  {
    "id": "ch-2458",
    "number": 2458,
    "name": "South Park En Francais",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62bdb919d36cbd0007e6ab8a.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park En Francais. · Ref #8927"
  },
  {
    "id": "ch-2459",
    "number": 2459,
    "name": "South Park Rockin' Out",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-664f13aff9992200084a3532.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park Rockin' Out. · Ref #8928"
  },
  {
    "id": "ch-2460",
    "number": 2460,
    "name": "South Park Rockin' Out DK",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-664f132c8ea5560008ce4d86.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park Rockin' Out DK. · Ref #8929"
  },
  {
    "id": "ch-2461",
    "number": 2461,
    "name": "South Park Rockin' Out NO",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-664f1370f78a8500092df452.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park Rockin' Out NO. · Ref #8930"
  },
  {
    "id": "ch-2462",
    "number": 2462,
    "name": "South Park Version Original",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-63d7a8e5a9957100086bfc23.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park Version Original. · Ref #8931"
  },
  {
    "id": "ch-2463",
    "number": 2463,
    "name": "South Park: Butters Collection (Germany)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-646b14a0e94c3800082a8d3a.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Butters Collection (Germany). · Ref #8932"
  },
  {
    "id": "ch-2464",
    "number": 2464,
    "name": "South Park: Butters Collection (Sweden)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65d881d566eec8000887f6bb.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Butters Collection (Sweden). · Ref #8933"
  },
  {
    "id": "ch-2465",
    "number": 2465,
    "name": "South Park: Butters Collection (Sweden) DK",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65d87a66ec9fda0008a5ac11.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Butters Collection (Sweden) DK. · Ref #8934"
  },
  {
    "id": "ch-2466",
    "number": 2466,
    "name": "South Park: Butters Collection (Sweden) NO",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65d87fcb66eec8000887f4aa.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Butters Collection (Sweden) NO. · Ref #8935"
  },
  {
    "id": "ch-2467",
    "number": 2467,
    "name": "South Park: Cartman Collection",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df4934f7f0af0008c32545.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Cartman Collection. · Ref #8936"
  },
  {
    "id": "ch-2468",
    "number": 2468,
    "name": "South Park: Colecao Cartman",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df71008b24c80008f04281.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Colecao Cartman. · Ref #8937"
  },
  {
    "id": "ch-2469",
    "number": 2469,
    "name": "South Park: Colecao Kenny",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df704366eec8000898e32f.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Colecao Kenny. · Ref #8938"
  },
  {
    "id": "ch-2470",
    "number": 2470,
    "name": "South Park: Colecao Kyle",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df713dec9fda0008b7a81d.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Colecao Kyle. · Ref #8939"
  },
  {
    "id": "ch-2471",
    "number": 2471,
    "name": "South Park: Colecao Stan",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df70b0f7f0af0008c3b316.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Colecao Stan. · Ref #8940"
  },
  {
    "id": "ch-2472",
    "number": 2472,
    "name": "South Park: Coleccion Cartman",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df731cec9fda0008b7aa8d.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Coleccion Cartman. · Ref #8941"
  },
  {
    "id": "ch-2473",
    "number": 2473,
    "name": "South Park: Coleccion Kenny",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df7272ec9fda0008b7a970.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Coleccion Kenny. · Ref #8942"
  },
  {
    "id": "ch-2474",
    "number": 2474,
    "name": "South Park: Coleccion Kyle",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df73520d4561000817c29b.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Coleccion Kyle. · Ref #8943"
  },
  {
    "id": "ch-2475",
    "number": 2475,
    "name": "South Park: Coleccion Stan",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df72db18036500081a8292.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Coleccion Stan. · Ref #8944"
  },
  {
    "id": "ch-2476",
    "number": 2476,
    "name": "South Park: Into the Stars",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-664f0eea0120f40008bf97d6.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Into the Stars. · Ref #8945"
  },
  {
    "id": "ch-2477",
    "number": 2477,
    "name": "South Park: Into the Stars DK",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-664f0eaa8ce31100088036bd.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Into the Stars DK. · Ref #8946"
  },
  {
    "id": "ch-2478",
    "number": 2478,
    "name": "South Park: Into the Stars NO",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-664f0ecc41af640008e37b43.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Into the Stars NO. · Ref #8947"
  },
  {
    "id": "ch-2479",
    "number": 2479,
    "name": "South Park: Kenny Collection",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df47f428730900089f83ac.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Kenny Collection. · Ref #8948"
  },
  {
    "id": "ch-2480",
    "number": 2480,
    "name": "South Park: Kyle Collection",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df49b30d45610008172c5b.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Kyle Collection. · Ref #8949"
  },
  {
    "id": "ch-2481",
    "number": 2481,
    "name": "South Park: Original Version",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-646b150a15939400089e2702.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Original Version. · Ref #8950"
  },
  {
    "id": "ch-2482",
    "number": 2482,
    "name": "South Park: Stan Collection",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65df48ba28730900089f8480.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Stan Collection. · Ref #8951"
  },
  {
    "id": "ch-2483",
    "number": 2483,
    "name": "South Park: Welcome to Canada!",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-663115d923e24f000843b49c.m3u8",
    "description": "Canal de la categoría Animation;Comedy: South Park: Welcome to Canada!. · Ref #8952"
  },
  {
    "id": "ch-2484",
    "number": 2484,
    "name": "South Station (1080p)",
    "category": "Peliculas",
    "url": "https://cc-yw7ztecy8do3q.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-yw7ztecy8do3q/SS_IN.m3u8",
    "description": "Canal de la categoría Movies: South Station (1080p). · Ref #8953"
  },
  {
    "id": "ch-2485",
    "number": 2485,
    "name": "Spacetoon Arabic (576p)",
    "category": "Infantiles",
    "url": "https://live-uae-next.spacetoongo.com/ST_MENA_NEXT/hls/r9p2hjipmw2kl.m3u8",
    "description": "Canal de la categoría Animation;Kids: Spacetoon Arabic (576p). · Ref #8965"
  },
  {
    "id": "ch-2486",
    "number": 2486,
    "name": "Spacetoon Turkey (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://live-tr-next.spacetoongo.com/ST_TR_NEXT/hls/h7qefeiwfbjn1.m3u8",
    "description": "Canal de la categoría Animation;Kids: Spacetoon Turkey (720p) [Not 24/7]. · Ref #8966"
  },
  {
    "id": "ch-2487",
    "number": 2487,
    "name": "Spektrum (Czech Republic)",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_spektrum/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Spektrum (Czech Republic). · Ref #8975"
  },
  {
    "id": "ch-2488",
    "number": 2488,
    "name": "Spektrum (Hungary)",
    "category": "Investigacion",
    "url": "http://88.212.7.14/live/spektrum_hun/index.m3u8",
    "description": "Canal de la categoría Documentary: Spektrum (Hungary). · Ref #8976"
  },
  {
    "id": "ch-2489",
    "number": 2489,
    "name": "Spike Pluto TV",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5812bcc8237a6ff45d16c407.m3u8",
    "description": "Canal de la categoría Documentary: Spike Pluto TV. · Ref #8981"
  },
  {
    "id": "ch-2490",
    "number": 2490,
    "name": "Spiler 1",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/spiler1/index.m3u8",
    "description": "Canal de la categoría Sports: Spiler 1. · Ref #8982"
  },
  {
    "id": "ch-2491",
    "number": 2491,
    "name": "Spiler 2",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/spiler2/index.m3u8",
    "description": "Canal de la categoría Sports: Spiler 2. · Ref #8983"
  },
  {
    "id": "ch-2492",
    "number": 2492,
    "name": "SpongeBob Schwammkopf (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5d00e8adaab96b5635b2a005.m3u8",
    "description": "Canal de la categoría Kids: SpongeBob Schwammkopf (720p). · Ref #8986"
  },
  {
    "id": "ch-2493",
    "number": 2493,
    "name": "SpongeBob SquarePants (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-63f87d057533d80008ab9549.m3u8",
    "description": "Canal de la categoría Kids: SpongeBob SquarePants (720p). · Ref #8987"
  },
  {
    "id": "ch-2494",
    "number": 2494,
    "name": "Sport1 (Czech Republic)",
    "category": "Deportes",
    "url": "http://88.212.15.50/live/test_sport1_25p/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sport1 (Czech Republic). · Ref #8988"
  },
  {
    "id": "ch-2495",
    "number": 2495,
    "name": "Sport1 (Czech Republic) HD",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/sport1_cz_avc_25p/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sport1 (Czech Republic) HD. · Ref #8989"
  },
  {
    "id": "ch-2496",
    "number": 2496,
    "name": "Sport1 (Germany) (540p)",
    "category": "Deportes",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/sport1/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sport1 (Germany) (540p). · Ref #8990"
  },
  {
    "id": "ch-2497",
    "number": 2497,
    "name": "Sport 1 (Hungary)",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/sport1_hun/index.m3u8",
    "description": "Canal de la categoría Sports: Sport 1 (Hungary). · Ref #8991"
  },
  {
    "id": "ch-2498",
    "number": 2498,
    "name": "Sport 1 (Slovakia)",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-sport1-sk/live_fullhd",
    "description": "Canal de la categoría Sports: Sport 1 (Slovakia). · Ref #8992"
  },
  {
    "id": "ch-2499",
    "number": 2499,
    "name": "Sport2",
    "category": "Deportes",
    "url": "http://88.212.15.50/live/test_sport_2/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sport2. · Ref #8993"
  },
  {
    "id": "ch-2500",
    "number": 2500,
    "name": "Sport2 HD",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/sport2_cz_avc_25p/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sport2 HD. · Ref #8994"
  },
  {
    "id": "ch-2501",
    "number": 2501,
    "name": "Sport 2 (Hungary)",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/sport2_hun/index.m3u8",
    "description": "Canal de la categoría Sports: Sport 2 (Hungary). · Ref #8995"
  },
  {
    "id": "ch-2502",
    "number": 2502,
    "name": "Sport 2 (Slovakia)",
    "category": "Deportes",
    "url": "http://rpprod.hbbtv.cdn.cra.cz:8080/hbbTV/cme-sk-sport2-sk/live_fullhd",
    "description": "Canal de la categoría Sports: Sport 2 (Slovakia). · Ref #8996"
  },
  {
    "id": "ch-2503",
    "number": 2503,
    "name": "Sport (Kyrgyzstan) (480p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://st2.mediabay.tv/KG_KTRK-Sport/index.m3u8",
    "description": "Canal de la categoría Sports: Sport (Kyrgyzstan) (480p) [Not 24/7]. · Ref #8997"
  },
  {
    "id": "ch-2504",
    "number": 2504,
    "name": "Sport (Slovakia) (1080p)",
    "category": "Deportes",
    "url": "http://88.212.15.50/live/test_rtvs_sport_hevc/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sport (Slovakia) (1080p). · Ref #8998"
  },
  {
    "id": "ch-2505",
    "number": 2505,
    "name": "Sport Extra (576p)",
    "category": "Deportes",
    "url": "http://91.235.165.117:8001/play/a087/index.m3u8",
    "description": "Canal de la categoría Sports: Sport Extra (576p). · Ref #8999"
  },
  {
    "id": "ch-2506",
    "number": 2506,
    "name": "Sport Total FM (576i)",
    "category": "Deportes",
    "url": "https://livesptfm.com/SPTFM/Live/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sport Total FM (576i). · Ref #9000"
  },
  {
    "id": "ch-2507",
    "number": 2507,
    "name": "Sport TV1",
    "category": "Deportes",
    "url": "http://znty.dyndns.org:5010/hls/stv1.m3u8",
    "description": "Canal de la categoría Sports: Sport TV1. · Ref #9001"
  },
  {
    "id": "ch-2508",
    "number": 2508,
    "name": "Sport TV2",
    "category": "Deportes",
    "url": "http://znty.dyndns.org:5010/hls/stv2.m3u8",
    "description": "Canal de la categoría Sports: Sport TV2. · Ref #9002"
  },
  {
    "id": "ch-2509",
    "number": 2509,
    "name": "Sport TV5",
    "category": "Deportes",
    "url": "http://znty.dyndns.org:5010/hls/stv5.m3u8",
    "description": "Canal de la categoría Sports: Sport TV5. · Ref #9003"
  },
  {
    "id": "ch-2510",
    "number": 2510,
    "name": "Sport TV6",
    "category": "Deportes",
    "url": "http://zntx.dyndns.org:8085/hls/stv6.m3u8",
    "description": "Canal de la categoría Sports: Sport TV6. · Ref #9004"
  },
  {
    "id": "ch-2511",
    "number": 2511,
    "name": "Sport TV7",
    "category": "Deportes",
    "url": "http://zntx.dyndns.org:8085/hls/stv7.m3u8",
    "description": "Canal de la categoría Sports: Sport TV7. · Ref #9005"
  },
  {
    "id": "ch-2512",
    "number": 2512,
    "name": "Sport TV (1080p)",
    "category": "Deportes",
    "url": "http://178.124.179.122:8080/SportTV/mpegts",
    "description": "Canal de la categoría Sports: Sport TV (1080p). · Ref #9006"
  },
  {
    "id": "ch-2513",
    "number": 2513,
    "name": "Sport TV+",
    "category": "Deportes",
    "url": "http://znty.dyndns.org:5010/hls/sportv+.m3u8",
    "description": "Canal de la categoría Sports: Sport TV+. · Ref #9007"
  },
  {
    "id": "ch-2514",
    "number": 2514,
    "name": "Sport+ Qazaqstan (1080p)",
    "category": "Deportes",
    "url": "https://fs.uplink.kz/sport+/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Sports: Sport+ Qazaqstan (1080p). · Ref #9008"
  },
  {
    "id": "ch-2515",
    "number": 2515,
    "name": "Sportitalia (1080p)",
    "category": "Deportes",
    "url": "https://edge-001.streamup.eu/sportitalia/sihd_abr/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sportitalia (1080p). · Ref #9010"
  },
  {
    "id": "ch-2516",
    "number": 2516,
    "name": "Sportitalia Solocalcio (1080p)",
    "category": "Deportes",
    "url": "https://distribution.sportitalialive.it/sportitalia/sisolocalcio_abr/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sportitalia Solocalcio (1080p). · Ref #9012"
  },
  {
    "id": "ch-2517",
    "number": 2517,
    "name": "Sportivnyy (1080p)",
    "category": "Deportes",
    "url": "https://live-3.otcnet.ru/sportivny/index.m3u8",
    "description": "Canal de la categoría Sports: Sportivnyy (1080p). · Ref #9013"
  },
  {
    "id": "ch-2518",
    "number": 2518,
    "name": "Sports First TV (1080p)",
    "category": "Deportes",
    "url": "https://do5w74cshknmq.cloudfront.net/scheduler/scheduleMaster/442.m3u8",
    "description": "Canal de la categoría Sports: Sports First TV (1080p). · Ref #9014"
  },
  {
    "id": "ch-2519",
    "number": 2519,
    "name": "Sports Television (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://live.koryocdn.org/sports/index.m3u8",
    "description": "Canal de la categoría Sports: Sports Television (1080p) [Not 24/7]. · Ref #9015"
  },
  {
    "id": "ch-2520",
    "number": 2520,
    "name": "SportsGrid (1080p)",
    "category": "Deportes",
    "url": "https://sportsgrid-tribal.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: SportsGrid (1080p). · Ref #9016"
  },
  {
    "id": "ch-2521",
    "number": 2521,
    "name": "SportsMax News (1080p)",
    "category": "Deportes",
    "url": "http://181.79.86.130:8000/play/a081/index.m3u8",
    "description": "Canal de la categoría Sports: SportsMax News (1080p). · Ref #9017"
  },
  {
    "id": "ch-2522",
    "number": 2522,
    "name": "SporTV 2 (1080p)",
    "category": "Deportes",
    "url": "http://195.178.110.110/sportv2/index.m3u8",
    "description": "Canal de la categoría Sports: SporTV 2 (1080p). · Ref #9018"
  },
  {
    "id": "ch-2523",
    "number": 2523,
    "name": "SporTV 3 (1080p)",
    "category": "Deportes",
    "url": "http://195.178.110.110/sportv3/index.m3u8",
    "description": "Canal de la categoría Sports: SporTV 3 (1080p). · Ref #9019"
  },
  {
    "id": "ch-2524",
    "number": 2524,
    "name": "Sporty TV",
    "category": "Deportes",
    "url": "https://dash2.antik.sk/live/sporty_tv/index.m3u8",
    "description": "Canal de la categoría Sports: Sporty TV. · Ref #9020"
  },
  {
    "id": "ch-2525",
    "number": 2525,
    "name": "Sqala TV (720p)",
    "category": "Deportes",
    "url": "https://live-evg8.tv360.bitel.com.pe/bitel/studiotvhuanta/playlist.m3u8",
    "description": "Canal de la categoría Sports: Sqala TV (720p). · Ref #9022"
  },
  {
    "id": "ch-2526",
    "number": 2526,
    "name": "Squirrel 2 (576p)",
    "category": "Peliculas",
    "url": "https://squirrel.cdn.plenitas.pro/squirreldos/hls/master.m3u8",
    "description": "Canal de la categoría Series: Squirrel 2 (576p). · Ref #9024"
  },
  {
    "id": "ch-2527",
    "number": 2527,
    "name": "Squirrel (576p)",
    "category": "Peliculas",
    "url": "https://squirrel.cdn.plenitas.pro/squirrel-es/hls/master.m3u8",
    "description": "Canal de la categoría Movies;Series: Squirrel (576p). · Ref #9025"
  },
  {
    "id": "ch-2528",
    "number": 2528,
    "name": "St Lucie Public Schools",
    "category": "Investigacion",
    "url": "https://reflect-stlucie-ps-fl.cablecast.tv/live-1/live/stream-1/WIFI-1896k-720p.m3u8",
    "description": "Canal de la categoría Education: St Lucie Public Schools. · Ref #9034"
  },
  {
    "id": "ch-2529",
    "number": 2529,
    "name": "Stadium (1080p)",
    "category": "Deportes",
    "url": "https://wurl120sports.global.transmit.live/hls/6865b0ce3b41686108809e5a/v1/stadium_gracenote/vizio_us/latest/main/hls/playlist.m3u8",
    "description": "Canal de la categoría Sports: Stadium (1080p). · Ref #9035"
  },
  {
    "id": "ch-2530",
    "number": 2530,
    "name": "Star Action (720p)",
    "category": "Peliculas",
    "url": "http://85.237.89.159:3342/ar-s/STAR-Action-HD/index.m3u8",
    "description": "Canal de la categoría Movies: Star Action (720p). · Ref #9037"
  },
  {
    "id": "ch-2531",
    "number": 2531,
    "name": "Star Channel (Bulgaria)",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a0c9",
    "description": "Canal de la categoría Movies: Star Channel (Bulgaria). · Ref #9040"
  },
  {
    "id": "ch-2532",
    "number": 2532,
    "name": "Star Channel (Chile) (720p)",
    "category": "Peliculas",
    "url": "http://138.121.15.230:9002/STAR-CHANNEL/index.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Channel (Chile) (720p). · Ref #9041"
  },
  {
    "id": "ch-2533",
    "number": 2533,
    "name": "Star Channel (Colombia) (1080p)",
    "category": "Colombia",
    "url": "http://190.61.47.54:8000/play/a035/index.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Channel (Colombia) (1080p). · Ref #9042"
  },
  {
    "id": "ch-2534",
    "number": 2534,
    "name": "Star Channel (Greece) (1080p)",
    "category": "Peliculas",
    "url": "http://livestar.siliconweb.com/starvod/star4/star4.m3u8",
    "description": "Canal de la categoría Entertainment: Star Channel (Greece) (1080p). · Ref #9044"
  },
  {
    "id": "ch-2535",
    "number": 2535,
    "name": "Star Channel (Portugal)",
    "category": "Peliculas",
    "url": "http://znty.dyndns.org:5010/hls/fox.m3u8",
    "description": "Canal de la categoría Entertainment: Star Channel (Portugal). · Ref #9045"
  },
  {
    "id": "ch-2536",
    "number": 2536,
    "name": "Star Channel International (720p)",
    "category": "Peliculas",
    "url": "https://livestar.siliconweb.com/starvod/star_int/star_int.m3u8",
    "description": "Canal de la categoría Entertainment: Star Channel International (720p). · Ref #9046"
  },
  {
    "id": "ch-2537",
    "number": 2537,
    "name": "Star Channel Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.246.24:8080/STARCHANNELHD/index.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Channel Latin America (1080p). · Ref #9047"
  },
  {
    "id": "ch-2538",
    "number": 2538,
    "name": "Star Channel Latin America South",
    "category": "Peliculas",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/51.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Channel Latin America South. · Ref #9048"
  },
  {
    "id": "ch-2539",
    "number": 2539,
    "name": "Star Cinema",
    "category": "Peliculas",
    "url": "https://dash2.antik.sk/live/test_star_cinema_atktv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Star Cinema. · Ref #9049"
  },
  {
    "id": "ch-2540",
    "number": 2540,
    "name": "Star Crime (Bulgaria)",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a0cs",
    "description": "Canal de la categoría Series: Star Crime (Bulgaria). · Ref #9051"
  },
  {
    "id": "ch-2541",
    "number": 2541,
    "name": "Star Family (1080p)",
    "category": "Peliculas",
    "url": "https://dash2.antik.sk/live/test_star_family_atktv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Star Family (1080p). · Ref #9053"
  },
  {
    "id": "ch-2542",
    "number": 2542,
    "name": "Star Life (Bulgaria)",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a0cr",
    "description": "Canal de la categoría Series: Star Life (Bulgaria). · Ref #9056"
  },
  {
    "id": "ch-2543",
    "number": 2543,
    "name": "Star Maa Movies HD (720p)",
    "category": "Peliculas",
    "url": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:maamovies.smil/chunklist_b2628000.m3u8",
    "description": "Canal de la categoría Movies: Star Maa Movies HD (720p). · Ref #9059"
  },
  {
    "id": "ch-2544",
    "number": 2544,
    "name": "Star Movies",
    "category": "Peliculas",
    "url": "http://znty.dyndns.org:5010/hls/foxm.m3u8",
    "description": "Canal de la categoría Movies: Star Movies. · Ref #9060"
  },
  {
    "id": "ch-2545",
    "number": 2545,
    "name": "Star Movies Middle East (720p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/qa/bein/bein_star_movies_hd/index.m3u8",
    "description": "Canal de la categoría Movies: Star Movies Middle East (720p). · Ref #9061"
  },
  {
    "id": "ch-2546",
    "number": 2546,
    "name": "Star Sports Khel (1080p)",
    "category": "Deportes",
    "url": "http://103.175.73.12:8080/live/151/151_0.m3u8",
    "description": "Canal de la categoría Sports: Star Sports Khel (1080p). · Ref #9064"
  },
  {
    "id": "ch-2547",
    "number": 2547,
    "name": "Star Tamil Television (360p)",
    "category": "Peliculas",
    "url": "https://edge4-moblive.yuppcdn.net/trans1sd/smil:strtml19.smil/playlist.m3u8?dvr=",
    "description": "Canal de la categoría Movies: Star Tamil Television (360p). · Ref #9065"
  },
  {
    "id": "ch-2548",
    "number": 2548,
    "name": "Star Trek",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f99ac4fded33000078f29ab.m3u8",
    "description": "Canal de la categoría Series: Star Trek. · Ref #9066"
  },
  {
    "id": "ch-2549",
    "number": 2549,
    "name": "Star Trek LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ec5761aabe4690007f6e047.m3u8",
    "description": "Canal de la categoría Series: Star Trek LatAm. · Ref #9067"
  },
  {
    "id": "ch-2550",
    "number": 2550,
    "name": "Star Trek US",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5efbd39f8c4ce900075d7698.m3u8",
    "description": "Canal de la categoría Series: Star Trek US. · Ref #9068"
  },
  {
    "id": "ch-2551",
    "number": 2551,
    "name": "Star Trek Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6400c2a6cb41a40008dbe5bc.m3u8",
    "description": "Canal de la categoría Movies: Star Trek Movies. · Ref #9069"
  },
  {
    "id": "ch-2552",
    "number": 2552,
    "name": "Star Trek Movies DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6400c281dff38e00083f59da.m3u8",
    "description": "Canal de la categoría Movies: Star Trek Movies DK. · Ref #9070"
  },
  {
    "id": "ch-2553",
    "number": 2553,
    "name": "Star Trek Movies NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6400c228498393000878a9b7.m3u8",
    "description": "Canal de la categoría Movies: Star Trek Movies NO. · Ref #9071"
  },
  {
    "id": "ch-2554",
    "number": 2554,
    "name": "Star Trek: Deep Space Nine",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-65c69bbfd77d450008c7ffee.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Trek: Deep Space Nine. · Ref #9072"
  },
  {
    "id": "ch-2555",
    "number": 2555,
    "name": "Star Trek: The Next Generation",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-695c32e61ca20bb8ca802eb9.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Trek: The Next Generation. · Ref #9073"
  },
  {
    "id": "ch-2556",
    "number": 2556,
    "name": "Star Trek: The Original Series (Germany)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-69776b58036e883f39e5ab8a.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Trek: The Original Series (Germany). · Ref #9074"
  },
  {
    "id": "ch-2557",
    "number": 2557,
    "name": "Star Trek: The Original Series (Sweden)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693ade4d569386f93f235bb6.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Trek: The Original Series (Sweden). · Ref #9075"
  },
  {
    "id": "ch-2558",
    "number": 2558,
    "name": "Star Trek: The Original Series (Sweden) DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693add137e308621c051e733.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Trek: The Original Series (Sweden) DK. · Ref #9076"
  },
  {
    "id": "ch-2559",
    "number": 2559,
    "name": "Star Trek: The Original Series (Sweden) NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693addd62bf6cf7414c4b2fc.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Trek: The Original Series (Sweden) NO. · Ref #9077"
  },
  {
    "id": "ch-2560",
    "number": 2560,
    "name": "Star Trek: Voyager",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-634dacf51d90320007fcd5fa.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Trek: Voyager. · Ref #9078"
  },
  {
    "id": "ch-2561",
    "number": 2561,
    "name": "START Air (1080p)",
    "category": "Peliculas",
    "url": "http://176.118.197.101/START_AIR/index.m3u8",
    "description": "Canal de la categoría Movies: START Air (1080p). · Ref #9092"
  },
  {
    "id": "ch-2562",
    "number": 2562,
    "name": "Start Triumf (1080p)",
    "category": "Deportes",
    "url": "https://bl.webcaster.pro/media/playlist/free_fe8dc1b768a84b8b0333db826471f17e_hd/33_85479982/1080p/8666c3e935faf6ef47ffd601e8e48868/4821408969.m3u8",
    "description": "Canal de la categoría Sports: Start Triumf (1080p). · Ref #9093"
  },
  {
    "id": "ch-2563",
    "number": 2563,
    "name": "START World (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/start_world/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: START World (576p). · Ref #9094"
  },
  {
    "id": "ch-2564",
    "number": 2564,
    "name": "Starz West (720p)",
    "category": "Peliculas",
    "url": "http://23.237.104.106:8080/USA_STARZ_WEST/index.m3u8",
    "description": "Canal de la categoría Movies: Starz West (720p). · Ref #9095"
  },
  {
    "id": "ch-2565",
    "number": 2565,
    "name": "Starz Encore Spanish (720p)",
    "category": "Peliculas",
    "url": "http://168.228.44.241:9998/play/a0e1/index.m3u8",
    "description": "Canal de la categoría Movies: Starz Encore Spanish (720p). · Ref #9097"
  },
  {
    "id": "ch-2566",
    "number": 2566,
    "name": "Starz Kids & Family (1080p)",
    "category": "Infantiles",
    "url": "http://23.237.104.106:8080/USA_STARZ_FAMILY/index.m3u8",
    "description": "Canal de la categoría Kids: Starz Kids & Family (1080p). · Ref #9098"
  },
  {
    "id": "ch-2567",
    "number": 2567,
    "name": "Stingray Romance Latino (1080p)",
    "category": "LatinosVariedades",
    "url": "https://lotus.stingray.com/manifest/ose-202ads-montreal/samsungtvplus/master.m3u8",
    "description": "Canal de la categoría Music: Stingray Romance Latino (1080p). · Ref #9124"
  },
  {
    "id": "ch-2568",
    "number": 2568,
    "name": "Storie Criminali",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-66177d18c8311c0008d077d0.m3u8",
    "description": "Canal de la categoría Documentary: Storie Criminali. · Ref #9133"
  },
  {
    "id": "ch-2569",
    "number": 2569,
    "name": "Stories by AMC (1080p)",
    "category": "Peliculas",
    "url": "https://amc-amcpresents-1-us.xumo.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: Stories by AMC (1080p). · Ref #9134"
  },
  {
    "id": "ch-2570",
    "number": 2570,
    "name": "StoryChannel TV (720p)",
    "category": "Investigacion",
    "url": "https://136044159.r.cdnsun.net/storychannel.m3u8",
    "description": "Canal de la categoría Culture: StoryChannel TV (720p). · Ref #9139"
  },
  {
    "id": "ch-2571",
    "number": 2571,
    "name": "Strongman (720p)",
    "category": "Deportes",
    "url": "https://rightsboosterltd-scl-2-eu.rakuten.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Strongman (720p). · Ref #9145"
  },
  {
    "id": "ch-2572",
    "number": 2572,
    "name": "Strongman UK (720p)",
    "category": "Deportes",
    "url": "https://rightsboosterltd-scl-1-eu.rakuten.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Strongman UK (720p). · Ref #9146"
  },
  {
    "id": "ch-2573",
    "number": 2573,
    "name": "Strongman Champions League (1080p)",
    "category": "Deportes",
    "url": "https://rightsboosterltd-scl-1-us.xumo.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Strongman Champions League (1080p). · Ref #9147"
  },
  {
    "id": "ch-2574",
    "number": 2574,
    "name": "STS kids (1080p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/STS_Kids_HD/index.m3u8",
    "description": "Canal de la categoría Kids: STS kids (1080p). · Ref #9150"
  },
  {
    "id": "ch-2575",
    "number": 2575,
    "name": "Studio One + (720p)",
    "category": "Peliculas",
    "url": "https://cdn.pishow.tv/ott/live/276/master.m3u8",
    "description": "Canal de la categoría Movies: Studio One + (720p). · Ref #9155"
  },
  {
    "id": "ch-2576",
    "number": 2576,
    "name": "STVE Telebasica (1080p)",
    "category": "Investigacion",
    "url": "https://streamingcws30.com/suyapa/videosuyapa/playlist.m3u8",
    "description": "Canal de la categoría Education: STVE Telebasica (1080p). · Ref #9169"
  },
  {
    "id": "ch-2577",
    "number": 2577,
    "name": "STZ TV (1080p)",
    "category": "Investigacion",
    "url": "https://cdn.live.br1.jmvstream.com/webtv/AVJ-12952/playlist/playlist.m3u8",
    "description": "Canal de la categoría Culture;News: STZ TV (1080p). · Ref #9170"
  },
  {
    "id": "ch-2578",
    "number": 2578,
    "name": "Sundance TV (576i)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8003/play/a004/index.m3u8",
    "description": "Canal de la categoría Movies: Sundance TV (576i). · Ref #9191"
  },
  {
    "id": "ch-2579",
    "number": 2579,
    "name": "Super Q Panama (1080p)",
    "category": "LatinosVariedades",
    "url": "https://vcp8.myplaytv.com:1936/superq/superq/playlist.m3u8",
    "description": "Canal de la categoría Music: Super Q Panama (1080p). · Ref #9205"
  },
  {
    "id": "ch-2580",
    "number": 2580,
    "name": "Super Simple Songs (1080p)",
    "category": "Infantiles",
    "url": "https://janson-supersimplesongs-1-us.roku.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Super Simple Songs (1080p). · Ref #9206"
  },
  {
    "id": "ch-2581",
    "number": 2581,
    "name": "Super Toons (1080p)",
    "category": "Infantiles",
    "url": "https://d3bxvshzgfq6in.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-8a0c583l9gryw/feed/samsung/streams/SUPERTOONS_EN/master.m3u8?token=737aa2c3f17862a448f403cd2ac2b5ef1a0c413e1cf080a13a19cea99119221f",
    "description": "Canal de la categoría Kids: Super Toons (1080p). · Ref #9208"
  },
  {
    "id": "ch-2582",
    "number": 2582,
    "name": "Super TV (Italy) (720p)",
    "category": "Peliculas",
    "url": "http://wms.shared.streamshow.it/supertv/mp4:supertv/playlist.m3u8",
    "description": "Canal de la categoría General;Series: Super TV (Italy) (720p). · Ref #9212"
  },
  {
    "id": "ch-2583",
    "number": 2583,
    "name": "Super! (720p)",
    "category": "Infantiles",
    "url": "https://495c5a85d9074f29acffeaea9e0215eb.msvdn.net/super/super_main/super_main_hbbtv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Super! (720p). · Ref #9216"
  },
  {
    "id": "ch-2584",
    "number": 2584,
    "name": "Super! iCarly",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-609401db8cf51c00084b592e.m3u8",
    "description": "Canal de la categoría Kids: Super! iCarly. · Ref #9217"
  },
  {
    "id": "ch-2585",
    "number": 2585,
    "name": "Super! Pop",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6093f7b5bb49b90007cecaad.m3u8",
    "description": "Canal de la categoría Kids: Super! Pop. · Ref #9218"
  },
  {
    "id": "ch-2586",
    "number": 2586,
    "name": "Super! SpongeBob (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-6093f9281db477000759fce0.m3u8",
    "description": "Canal de la categoría Kids: Super! SpongeBob (720p). · Ref #9219"
  },
  {
    "id": "ch-2587",
    "number": 2587,
    "name": "SuperGeroi (1080p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/Malish_TV/index.m3u8",
    "description": "Canal de la categoría Kids: SuperGeroi (1080p). · Ref #9221"
  },
  {
    "id": "ch-2588",
    "number": 2588,
    "name": "Supernatural Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f24662bebe0f0000767de32.m3u8",
    "description": "Canal de la categoría Series: Supernatural Drama. · Ref #9223"
  },
  {
    "id": "ch-2589",
    "number": 2589,
    "name": "Superscreen TV (412p)",
    "category": "Investigacion",
    "url": "https://video1.getstreamhosting.com:1936/8398/8398/playlist.m3u8",
    "description": "Canal de la categoría Culture;Family: Superscreen TV (412p). · Ref #9224"
  },
  {
    "id": "ch-2590",
    "number": 2590,
    "name": "SuperTennis",
    "category": "Deportes",
    "url": "http://57.128.225.206/stream/7/index.m3u8",
    "description": "Canal de la categoría Sports: SuperTennis. · Ref #9225"
  },
  {
    "id": "ch-2591",
    "number": 2591,
    "name": "Suriyan TV (576p)",
    "category": "Peliculas",
    "url": "https://hlslive.olidigital.in/suriyantv/suriyantv/index.m3u8",
    "description": "Canal de la categoría Movies: Suriyan TV (576p). · Ref #9237"
  },
  {
    "id": "ch-2592",
    "number": 2592,
    "name": "Survivor (1080p)",
    "category": "Peliculas",
    "url": "https://amg00627-amg00627c16-samsung-nz-2811.playouts.now.amagi.tv/playlist/amg00627-banijayfast-survivor-samsungnz/playlist.m3u8",
    "description": "Canal de la categoría Series: Survivor (1080p). · Ref #9238"
  },
  {
    "id": "ch-2593",
    "number": 2593,
    "name": "Suspilne. Donbas",
    "category": "Deportes",
    "url": "http://138.201.201.47/playlist.php?id=suspilne-donbas",
    "description": "Canal de la categoría General: Suspilne. Donbas. · Ref #9244"
  },
  {
    "id": "ch-2594",
    "number": 2594,
    "name": "Suyai TV (1080p)",
    "category": "Investigacion",
    "url": "https://trun.suyaitv.cl/memfs/1255a743-cd41-40a8-86c4-d264ee16ebf3.m3u8",
    "description": "Canal de la categoría Culture: Suyai TV (1080p). · Ref #9269"
  },
  {
    "id": "ch-2595",
    "number": 2595,
    "name": "SvampBob Fyrkant (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c0ba0816e2fd00086cb6b1.m3u8",
    "description": "Canal de la categoría Kids: SvampBob Fyrkant (720p). · Ref #9271"
  },
  {
    "id": "ch-2596",
    "number": 2596,
    "name": "SvampeBob Firkant (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c09ac98a80a4000703f992.m3u8",
    "description": "Canal de la categoría Kids: SvampeBob Firkant (720p). · Ref #9272"
  },
  {
    "id": "ch-2597",
    "number": 2597,
    "name": "SvampeBob Firkant NO (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-61c1d59a244e500007581861.m3u8",
    "description": "Canal de la categoría Kids: SvampeBob Firkant NO (720p). · Ref #9273"
  },
  {
    "id": "ch-2598",
    "number": 2598,
    "name": "Swerve Combat (1080p)",
    "category": "Deportes",
    "url": "https://linear-253.frequency.stream/mt/roku/253/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Sports: Swerve Combat (1080p). · Ref #9295"
  },
  {
    "id": "ch-2599",
    "number": 2599,
    "name": "Swerve Sports (720p)",
    "category": "Deportes",
    "url": "https://a-cdn.klowdtv.com/live3/swervewomenssports_720p/playlist.m3u8",
    "description": "Canal de la categoría Sports: Swerve Sports (720p). · Ref #9296"
  },
  {
    "id": "ch-2600",
    "number": 2600,
    "name": "SYFY (720p)",
    "category": "Peliculas",
    "url": "http://23.237.104.106:8080/USA_SYFY/index.m3u8",
    "description": "Canal de la categoría Movies;Series: SYFY (720p). · Ref #9303"
  },
  {
    "id": "ch-2601",
    "number": 2601,
    "name": "T Sports 7 (240p)",
    "category": "Deportes",
    "url": "https://live-us1.thaimomo.com/live-as/chtsport-1/playlist.m3u8",
    "description": "Canal de la categoría Sports: T Sports 7 (240p). · Ref #9320"
  },
  {
    "id": "ch-2602",
    "number": 2602,
    "name": "T Sports (1080p)",
    "category": "Deportes",
    "url": "https://tvsen5.aynaott.com/TnMn5kZz8aLm/index.m3u8",
    "description": "Canal de la categoría Sports: T Sports (1080p). · Ref #9321"
  },
  {
    "id": "ch-2603",
    "number": 2603,
    "name": "T+E (720p)",
    "category": "Peliculas",
    "url": "http://185.246.209.113/T+E/index.m3u8",
    "description": "Canal de la categoría Series: T+E (720p). · Ref #9322"
  },
  {
    "id": "ch-2604",
    "number": 2604,
    "name": "Taha TV (576p)",
    "category": "Infantiles",
    "url": "https://stream.starmenajo.com/hls/app/live/ts:fhd.m3u8",
    "description": "Canal de la categoría Kids: Taha TV (576p). · Ref #9332"
  },
  {
    "id": "ch-2605",
    "number": 2605,
    "name": "Talent TV (720p)",
    "category": "Deportes",
    "url": "http://live.talenttv.lk:8080/hls/x8kd5n3tm8e8lsv/index.m3u8",
    "description": "Canal de la categoría Sports: Talent TV (720p). · Ref #9340"
  },
  {
    "id": "ch-2606",
    "number": 2606,
    "name": "talkSPORT (1080p)",
    "category": "Deportes",
    "url": "https://af7a8b4e.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctZ2JfdGFsa1NQT1JUX0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Sports: talkSPORT (1080p). · Ref #9342"
  },
  {
    "id": "ch-2607",
    "number": 2607,
    "name": "Tamasha (1080p)",
    "category": "Peliculas",
    "url": "https://ncdn.telewebion.ir/hdtest/live/playlist.m3u8",
    "description": "Canal de la categoría Movies: Tamasha (1080p). · Ref #9346"
  },
  {
    "id": "ch-2608",
    "number": 2608,
    "name": "Tamyr (576p)",
    "category": "Infantiles",
    "url": "https://bsttv.bonus-tv.ru/cdn/tamyr/playlist.m3u8",
    "description": "Canal de la categoría Kids: Tamyr (576p). · Ref #9350"
  },
  {
    "id": "ch-2609",
    "number": 2609,
    "name": "TCM Middle East (1080p)",
    "category": "Peliculas",
    "url": "http://edge01.cdn.omxx.net/live/ar/ae/osn/osn_tcm/index.m3u8",
    "description": "Canal de la categoría Movies: TCM Middle East (1080p). · Ref #9402"
  },
  {
    "id": "ch-2610",
    "number": 2610,
    "name": "TDI Colombia (1080p)",
    "category": "Colombia",
    "url": "https://live.amelbatv.co:81/tdicolombiatv/index.m3u8",
    "description": "Canal de la categoría General: TDI Colombia (1080p). · Ref #9404"
  },
  {
    "id": "ch-2611",
    "number": 2611,
    "name": "TDM Sports (720p)",
    "category": "Deportes",
    "url": "https://live3.tdm.com.mo/ch4/sport_ch4.live/playlist.m3u8",
    "description": "Canal de la categoría Sports: TDM Sports (720p). · Ref #9410"
  },
  {
    "id": "ch-2612",
    "number": 2612,
    "name": "Teatr (576p)",
    "category": "Investigacion",
    "url": "http://31.148.48.15/Sochi_HD/index.m3u8",
    "description": "Canal de la categoría Culture: Teatr (576p). · Ref #9418"
  },
  {
    "id": "ch-2613",
    "number": 2613,
    "name": "Teatro TV (720p)",
    "category": "Investigacion",
    "url": "https://m.iostream.it/hls/teatrotv/teatrotv.m3u8",
    "description": "Canal de la categoría Culture: Teatro TV (720p). · Ref #9419"
  },
  {
    "id": "ch-2614",
    "number": 2614,
    "name": "Teen Mom",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-6127e12ed140e900077e7b6f.m3u8",
    "description": "Canal de la categoría Documentary: Teen Mom. · Ref #9423"
  },
  {
    "id": "ch-2615",
    "number": 2615,
    "name": "Teenage Mutant Ninja Turtles (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62619405c733e8000732d1fe.m3u8",
    "description": "Canal de la categoría Animation;Kids: Teenage Mutant Ninja Turtles (720p). · Ref #9424"
  },
  {
    "id": "ch-2616",
    "number": 2616,
    "name": "TeenNick (Poland) (576i)",
    "category": "Infantiles",
    "url": "http://92.114.85.87:8010/play/a009/index.m3u8",
    "description": "Canal de la categoría Kids: TeenNick (Poland) (576i). · Ref #9425"
  },
  {
    "id": "ch-2617",
    "number": 2617,
    "name": "TeenNick (United States) (432p)",
    "category": "Infantiles",
    "url": "http://tvsen7.aynascope.net/teennick/index.m3u8",
    "description": "Canal de la categoría Kids: TeenNick (United States) (432p). · Ref #9426"
  },
  {
    "id": "ch-2618",
    "number": 2618,
    "name": "Tele Amiga (720p)",
    "category": "Investigacion",
    "url": "http://200.122.223.13:55000/play/tele-amiga-ses-6/index.m3u8",
    "description": "Canal de la categoría Culture: Tele Amiga (720p). · Ref #9442"
  },
  {
    "id": "ch-2619",
    "number": 2619,
    "name": "Tele Dominicana TV (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://vdopanel.jlahozconsulting.com/p/3417/hybrid/play.m3u8",
    "description": "Canal de la categoría Music: Tele Dominicana TV (720p) [Not 24/7]. · Ref #9449"
  },
  {
    "id": "ch-2620",
    "number": 2620,
    "name": "Tele Mocoa Canal 10 (720p)",
    "category": "Colombia",
    "url": "https://live.amelbatv.co:81/telemocoalive/index.m3u8",
    "description": "Canal de la categoría General: Tele Mocoa Canal 10 (720p). · Ref #9457"
  },
  {
    "id": "ch-2621",
    "number": 2621,
    "name": "Tele UV [Not 24/7]",
    "category": "Investigacion",
    "url": "https://58fe359775f31.streamlock.net/tvuv/myStream/playlist.m3u8",
    "description": "Canal de la categoría Education: Tele UV [Not 24/7]. · Ref #9474"
  },
  {
    "id": "ch-2622",
    "number": 2622,
    "name": "Teleantioquia (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/TELEANTIOQUIA/index.m3u8",
    "description": "Canal de la categoría General: Teleantioquia (1080p). · Ref #9483"
  },
  {
    "id": "ch-2623",
    "number": 2623,
    "name": "Teleantioquia Plus (1080p)",
    "category": "Colombia",
    "url": "http://200.122.223.13:55000/play/teleantioquia-go-tdt/index.m3u8",
    "description": "Canal de la categoría General: Teleantioquia Plus (1080p). · Ref #9484"
  },
  {
    "id": "ch-2624",
    "number": 2624,
    "name": "Telecafe (Colombia) (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/TELECAFE/index.m3u8",
    "description": "Canal de la categoría General: Telecafe (Colombia) (1080p). · Ref #9493"
  },
  {
    "id": "ch-2625",
    "number": 2625,
    "name": "Telecafe (Russia) (720p)",
    "category": "Colombia",
    "url": "https://cdn4.skygo.mn/live/disk1/Telecafe/HLSv3-FTA/Telecafe.m3u8",
    "description": "Canal de la categoría Cooking: Telecafe (Russia) (720p). · Ref #9494"
  },
  {
    "id": "ch-2626",
    "number": 2626,
    "name": "Telecaribe (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/TELECARIBE/index.m3u8",
    "description": "Canal de la categoría General: Telecaribe (1080p). · Ref #9498"
  },
  {
    "id": "ch-2627",
    "number": 2627,
    "name": "Telecaribe Plus (720p)",
    "category": "Colombia",
    "url": "https://liveingesta118.cdnmedia.tv/telecaribetvlive/smil:rtmp02.smil/playlist.m3u8",
    "description": "Canal de la categoría General: Telecaribe Plus (720p). · Ref #9499"
  },
  {
    "id": "ch-2628",
    "number": 2628,
    "name": "Telecentro (Venezuela) (480p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://streamtv.intervenhosting.net:3531/live/telecentrovelive.m3u8",
    "description": "Canal de la categoría General: Telecentro (Venezuela) (480p) [Not 24/7]. · Ref #9503"
  },
  {
    "id": "ch-2629",
    "number": 2629,
    "name": "Telecine Action (1080p)",
    "category": "Peliculas",
    "url": "http://46.151.196.223:14326",
    "description": "Canal de la categoría Movies: Telecine Action (1080p). · Ref #9506"
  },
  {
    "id": "ch-2630",
    "number": 2630,
    "name": "Telecine Cult",
    "category": "Peliculas",
    "url": "http://45.185.15.154:9080/stream/64/index.m3u8",
    "description": "Canal de la categoría Movies: Telecine Cult. · Ref #9507"
  },
  {
    "id": "ch-2631",
    "number": 2631,
    "name": "Telecine Fun",
    "category": "Peliculas",
    "url": "http://45.185.15.154:9080/stream/63/index.m3u8",
    "description": "Canal de la categoría Movies: Telecine Fun. · Ref #9508"
  },
  {
    "id": "ch-2632",
    "number": 2632,
    "name": "Telecine Premium",
    "category": "Peliculas",
    "url": "http://45.185.15.154:9080/stream/28/index.m3u8",
    "description": "Canal de la categoría Movies: Telecine Premium. · Ref #9509"
  },
  {
    "id": "ch-2633",
    "number": 2633,
    "name": "Telecine Touch",
    "category": "Peliculas",
    "url": "http://45.185.15.154:9080/stream/29/index.m3u8",
    "description": "Canal de la categoría Movies: Telecine Touch. · Ref #9510"
  },
  {
    "id": "ch-2634",
    "number": 2634,
    "name": "Telecyan (720p)",
    "category": "Peliculas",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-211227/playlist.m3u8",
    "description": "Canal de la categoría Comedy;Series: Telecyan (720p). · Ref #9517"
  },
  {
    "id": "ch-2635",
    "number": 2635,
    "name": "Telefuturo (Paraguay) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://158.172.217.18:8000/play/a0ns/index.m3u8",
    "description": "Canal de la categoría General: Telefuturo (Paraguay) (1080p). · Ref #9531"
  },
  {
    "id": "ch-2636",
    "number": 2636,
    "name": "Telemundo Al Dia (720p)",
    "category": "LatinosVariedades",
    "url": "https://d3f4oii5n0oeqi.cloudfront.net/11701/88814573/hls/master.m3u8?ads.xumo_channelId=88814573",
    "description": "Canal de la categoría General: Telemundo Al Dia (720p). · Ref #9576"
  },
  {
    "id": "ch-2637",
    "number": 2637,
    "name": "Telemundo Corpus Christi (720p)",
    "category": "LatinosVariedades",
    "url": "https://content.uplynk.com/channel/b6a96ed39d694ae1b738faa98cf7dd3f.m3u8",
    "description": "Canal de la categoría Entertainment: Telemundo Corpus Christi (720p). · Ref #9577"
  },
  {
    "id": "ch-2638",
    "number": 2638,
    "name": "Telemundo Internacional (1080p)",
    "category": "LatinosVariedades",
    "url": "http://138.121.15.230:9002/TELEMUNDO/index.m3u8",
    "description": "Canal de la categoría General: Telemundo Internacional (1080p). · Ref #9578"
  },
  {
    "id": "ch-2639",
    "number": 2639,
    "name": "Telemundo Internacional Central America (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.60.46.156:8089/TELEMUNDO/index.m3u8",
    "description": "Canal de la categoría General: Telemundo Internacional Central America (1080p). · Ref #9579"
  },
  {
    "id": "ch-2640",
    "number": 2640,
    "name": "Telemundo Telenovelas Clasicas",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5cf96cc422df39f1a338d165.m3u8",
    "description": "Canal de la categoría Series: Telemundo Telenovelas Clasicas. · Ref #9580"
  },
  {
    "id": "ch-2641",
    "number": 2641,
    "name": "TeleNostalgia (1080p)",
    "category": "Peliculas",
    "url": "http://38.134.250.110:8000/play/a01q/index.m3u8",
    "description": "Canal de la categoría Classic: TeleNostalgia (1080p). · Ref #9589"
  },
  {
    "id": "ch-2642",
    "number": 2642,
    "name": "Telepace 2 (1080p)",
    "category": "Investigacion",
    "url": "https://zkpywrbgdbeg-hls-live.mariatvcdn.it/teleradiopace2/254c9b5c52a73a94ef0f6169cbd05dc2.sdp/playlist.m3u8",
    "description": "Canal de la categoría Culture;Religious: Telepace 2 (1080p). · Ref #9595"
  },
  {
    "id": "ch-2643",
    "number": 2643,
    "name": "Telepace 3 (1080p)",
    "category": "Investigacion",
    "url": "https://932y4273djv8-hls-live.mariatvcdn.it/teleradiopace3/d2274c22e9ee09eb2eda01ed0496f8f5.sdp/playlist.m3u8",
    "description": "Canal de la categoría Education;Religious: Telepace 3 (1080p). · Ref #9596"
  },
  {
    "id": "ch-2644",
    "number": 2644,
    "name": "Telepacifico (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/TELEPACIFICO/index.m3u8",
    "description": "Canal de la categoría General: Telepacifico (1080p). · Ref #9599"
  },
  {
    "id": "ch-2645",
    "number": 2645,
    "name": "Teletoon+ HD (1080i)",
    "category": "Infantiles",
    "url": "http://92.114.85.87:8009/play/a006/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Teletoon+ HD (1080i). · Ref #9631"
  },
  {
    "id": "ch-2646",
    "number": 2646,
    "name": "Teletubbies (720p)",
    "category": "Infantiles",
    "url": "https://dv8lsrd8fecw9.cloudfront.net/master.m3u8",
    "description": "Canal de la categoría Kids: Teletubbies (720p). · Ref #9633"
  },
  {
    "id": "ch-2647",
    "number": 2647,
    "name": "Televisao Academica (576i)",
    "category": "Investigacion",
    "url": "https://stream-hls.castr-cdn.com/696393a1681ed8469d37aba8/live_9fb9b070eeea11f088034b4b9dd1fd84/index.m3u8",
    "description": "Canal de la categoría Education: Televisao Academica (576i). · Ref #9646"
  },
  {
    "id": "ch-2648",
    "number": 2648,
    "name": "Ten Sports Pakistan",
    "category": "Deportes",
    "url": "http://121.91.61.106:8000/play/a04h/index.m3u8",
    "description": "Canal de la categoría Sports: Ten Sports Pakistan. · Ref #9685"
  },
  {
    "id": "ch-2649",
    "number": 2649,
    "name": "Tennis Channel 2 (1080p)",
    "category": "Deportes",
    "url": "https://mumbai-edge.smartplaytv.in/Tennis2/index.m3u8",
    "description": "Canal de la categoría Sports: Tennis Channel 2 (1080p). · Ref #9690"
  },
  {
    "id": "ch-2650",
    "number": 2650,
    "name": "Tennis Channel (1080p)",
    "category": "Deportes",
    "url": "https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01444-tennischannelth-tennischannelnl-samsungnl/playlist.m3u8",
    "description": "Canal de la categoría Sports: Tennis Channel (1080p). · Ref #9691"
  },
  {
    "id": "ch-2651",
    "number": 2651,
    "name": "Tennis Channel +2 (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-681109b688b9d85d0938c6ba.m3u8",
    "description": "Canal de la categoría Sports: Tennis Channel +2 (720p). · Ref #9692"
  },
  {
    "id": "ch-2652",
    "number": 2652,
    "name": "TERRA (720p)",
    "category": "Investigacion",
    "url": "http://31.148.48.15/Terra_HD/index.m3u8",
    "description": "Canal de la categoría Documentary: TERRA (720p). · Ref #9695"
  },
  {
    "id": "ch-2653",
    "number": 2653,
    "name": "Terra Mater WILD (1080p)",
    "category": "Investigacion",
    "url": "https://53ff3982.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9UZXJyYU1hdGVyV2lsZF9ITFM/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Terra Mater WILD (1080p). · Ref #9696"
  },
  {
    "id": "ch-2654",
    "number": 2654,
    "name": "TeveColombia (720p) [Not 24/7]",
    "category": "Colombia",
    "url": "https://cloud6.livescast.com:3900/live/tevecolombialive.m3u8",
    "description": "Canal de la categoría Entertainment: TeveColombia (720p) [Not 24/7]. · Ref #9701"
  },
  {
    "id": "ch-2655",
    "number": 2655,
    "name": "TF1 Series Films (1080p)",
    "category": "Peliculas",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/tf1_series_films/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Movies: TF1 Series Films (1080p). · Ref #9706"
  },
  {
    "id": "ch-2656",
    "number": 2656,
    "name": "TG Junior (720p)",
    "category": "Infantiles",
    "url": "https://d3i6upqaqzosi1.cloudfront.net/tg/jr_us/tg_jr_us.m3u8",
    "description": "Canal de la categoría Kids: TG Junior (720p). · Ref #9709"
  },
  {
    "id": "ch-2657",
    "number": 2657,
    "name": "Thalaa TV (1080p)",
    "category": "Peliculas",
    "url": "https://streams2.sofast.tv/ptnr-khabriya/title-THALAA-TV-TAM_Khabriya/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/c9d5c8a0-8c52-47bc-954d-e64a11314de2/manifest.m3u8",
    "description": "Canal de la categoría Movies: Thalaa TV (1080p). · Ref #9718"
  },
  {
    "id": "ch-2658",
    "number": 2658,
    "name": "The Addams Family",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d81607ab737153ea3c1c80e.m3u8",
    "description": "Canal de la categoría Series: The Addams Family. · Ref #9725"
  },
  {
    "id": "ch-2659",
    "number": 2659,
    "name": "The Amazing Race",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f21e8a6e2f12b000755afdb.m3u8",
    "description": "Canal de la categoría Series: The Amazing Race. · Ref #9726"
  },
  {
    "id": "ch-2660",
    "number": 2660,
    "name": "The Andy Griffith Show",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60f75178e7f8aa0007e9c259.m3u8",
    "description": "Canal de la categoría Classic: The Andy Griffith Show. · Ref #9727"
  },
  {
    "id": "ch-2661",
    "number": 2661,
    "name": "The Andy Griffith Show CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e9145ec07f2a00070e68dc.m3u8",
    "description": "Canal de la categoría Classic: The Andy Griffith Show CA. · Ref #9728"
  },
  {
    "id": "ch-2662",
    "number": 2662,
    "name": "The Archive (1080p)",
    "category": "Peliculas",
    "url": "https://linear-1080.frequency.stream/dist/cineverse/1080/hls/master/playlist.m3u8",
    "description": "Canal de la categoría Classic: The Archive (1080p). · Ref #9729"
  },
  {
    "id": "ch-2663",
    "number": 2663,
    "name": "The Asylum (1080p)",
    "category": "Peliculas",
    "url": "https://d1i3g4v4xlfhad.cloudfront.net/The_Asylum.m3u8",
    "description": "Canal de la categoría Series: The Asylum (1080p). · Ref #9730"
  },
  {
    "id": "ch-2664",
    "number": 2664,
    "name": "The Beverly Hillbillies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6565fefdc917a50008485cc6.m3u8",
    "description": "Canal de la categoría Classic;Comedy: The Beverly Hillbillies. · Ref #9731"
  },
  {
    "id": "ch-2665",
    "number": 2665,
    "name": "The Bob Ross Channel (1080p)",
    "category": "Peliculas",
    "url": "https://wurlcineverse.global.transmit.live/hls/678863ef58870f59fceabf94/v1/cinedigm_entertainment_corp_thebobrosschannel_1/vizio_us/latest/main/hls/playlist.m3u8",
    "description": "Canal de la categoría Series: The Bob Ross Channel (1080p). · Ref #9732"
  },
  {
    "id": "ch-2666",
    "number": 2666,
    "name": "The Carol Burnett Show (1080p)",
    "category": "Peliculas",
    "url": "https://vizioaaaa-carol-burnett-vizio-xam92.amagi.tv/playlist/vizioAAAA-carol-burnett-vizio/playlist.m3u8",
    "description": "Canal de la categoría Classic: The Carol Burnett Show (1080p). · Ref #9737"
  },
  {
    "id": "ch-2667",
    "number": 2667,
    "name": "The Challenge",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d48685da7e9f476aa8a1888.m3u8",
    "description": "Canal de la categoría Series: The Challenge. · Ref #9738"
  },
  {
    "id": "ch-2668",
    "number": 2668,
    "name": "The Challenge CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64f8a22a3efb510008245df0.m3u8",
    "description": "Canal de la categoría Series: The Challenge CA. · Ref #9739"
  },
  {
    "id": "ch-2669",
    "number": 2669,
    "name": "The Chat Show Channel (1080p)",
    "category": "Peliculas",
    "url": "https://amg00426-littledotstudio-thechatshow-samsungnz-uqmtt.amagi.tv/playlist/amg00426-littledotstudio-thechatshow-samsungnz/playlist.m3u8",
    "description": "Canal de la categoría Comedy;Series: The Chat Show Channel (1080p). · Ref #9740"
  },
  {
    "id": "ch-2670",
    "number": 2670,
    "name": "The Conners",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-66e2a94d167a8b000813485d.m3u8",
    "description": "Canal de la categoría Comedy;Series: The Conners. · Ref #9742"
  },
  {
    "id": "ch-2671",
    "number": 2671,
    "name": "The Cycling Channel",
    "category": "Deportes",
    "url": "https://cyclingtv.playout.vju.tv/cyclingtv/main.m3u8",
    "description": "Canal de la categoría Sports: The Cycling Channel. · Ref #9746"
  },
  {
    "id": "ch-2672",
    "number": 2672,
    "name": "The Explorers (1080p)",
    "category": "Investigacion",
    "url": "https://sofast-yupptv.vgcdn.net/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/4804aca3-dd54-43d1-8caa-0b836a76d9e9/manifest.m3u8",
    "description": "Canal de la categoría Documentary: The Explorers (1080p). · Ref #9752"
  },
  {
    "id": "ch-2673",
    "number": 2673,
    "name": "The Indonesia Channel (1080p)",
    "category": "Investigacion",
    "url": "https://restreamer.indonusa.id:8443/d5f4ad43-1b5a-4b0f-8bef-5b37224ed221.m3u8",
    "description": "Canal de la categoría Culture;Education: The Indonesia Channel (1080p). · Ref #9759"
  },
  {
    "id": "ch-2674",
    "number": 2674,
    "name": "The Judge Judy Channel (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6283d51144ad8f0007fa382d.m3u8",
    "description": "Canal de la categoría Series: The Judge Judy Channel (720p). · Ref #9763"
  },
  {
    "id": "ch-2675",
    "number": 2675,
    "name": "The Judge Judy Channel CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62e92e536f28870007fa9b3a.m3u8",
    "description": "Canal de la categoría Series: The Judge Judy Channel CA. · Ref #9764"
  },
  {
    "id": "ch-2676",
    "number": 2676,
    "name": "The Jungle Book (1080p)",
    "category": "Infantiles",
    "url": "https://cc-4bhi5osabejc9.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-4bhi5osabejc9/junglebook.m3u8",
    "description": "Canal de la categoría Kids: The Jungle Book (1080p). · Ref #9765"
  },
  {
    "id": "ch-2677",
    "number": 2677,
    "name": "The L Word – Wenn Frauen lieben",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-68d2759a59fd82da3226492d.m3u8",
    "description": "Canal de la categoría Series: The L Word – Wenn Frauen lieben. · Ref #9766"
  },
  {
    "id": "ch-2678",
    "number": 2678,
    "name": "The L Word",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693ae4ee25e9a6646b198fb0.m3u8",
    "description": "Canal de la categoría Series: The L Word. · Ref #9767"
  },
  {
    "id": "ch-2679",
    "number": 2679,
    "name": "The L Word DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693ae48864476d678e9b6235.m3u8",
    "description": "Canal de la categoría Series: The L Word DK. · Ref #9768"
  },
  {
    "id": "ch-2680",
    "number": 2680,
    "name": "The L Word NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-693ae4b616c2bba998852c21.m3u8",
    "description": "Canal de la categoría Series: The L Word NO. · Ref #9769"
  },
  {
    "id": "ch-2681",
    "number": 2681,
    "name": "The Loop (1080p)",
    "category": "Peliculas",
    "url": "https://tgn.bozztv.com/watc57/watc57-theloop/watc57-theloop/index.m3u8",
    "description": "Canal de la categoría Classic;Series: The Loop (1080p). · Ref #9770"
  },
  {
    "id": "ch-2682",
    "number": 2682,
    "name": "The Love Boat",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f7794a788d29000079d2f07.m3u8",
    "description": "Canal de la categoría Classic: The Love Boat. · Ref #9771"
  },
  {
    "id": "ch-2683",
    "number": 2683,
    "name": "The Movie Club (1080p)",
    "category": "Peliculas",
    "url": "https://mumbai-edge.smartplaytv.in/TheMovieClub/index.m3u8",
    "description": "Canal de la categoría Movies: The Movie Club (1080p). · Ref #9776"
  },
  {
    "id": "ch-2684",
    "number": 2684,
    "name": "The Movie Club +2 (1080p)",
    "category": "Peliculas",
    "url": "https://d3gnyty2vddhsg.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-ytipwjqub3kf8/TMC2_IN.m3u8?ads.ads_cdn=cf&ads.cdn=cf",
    "description": "Canal de la categoría Movies: The Movie Club +2 (1080p). · Ref #9777"
  },
  {
    "id": "ch-2685",
    "number": 2685,
    "name": "The Nest (1080p)",
    "category": "Investigacion",
    "url": "https://fast-channels.sinclairstoryline.com/THENEST/index.m3u8",
    "description": "Canal de la categoría Documentary;Entertainment: The Nest (1080p). · Ref #9779"
  },
  {
    "id": "ch-2686",
    "number": 2686,
    "name": "The New Detectives",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5aea40b35126c2157123aa64.m3u8",
    "description": "Canal de la categoría Series: The New Detectives. · Ref #9780"
  },
  {
    "id": "ch-2687",
    "number": 2687,
    "name": "The New Detectives CA",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62bdabbc5611f2000761ca30.m3u8",
    "description": "Canal de la categoría Series: The New Detectives CA. · Ref #9781"
  },
  {
    "id": "ch-2688",
    "number": 2688,
    "name": "The New Detectives LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ea71d48af1d0b0007d837f4.m3u8",
    "description": "Canal de la categoría Series: The New Detectives LatAm. · Ref #9782"
  },
  {
    "id": "ch-2689",
    "number": 2689,
    "name": "The Pet Collective Mexico (720p)",
    "category": "LatinosVariedades",
    "url": "https://the-pet-collective-international-mx.samsung.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Family: The Pet Collective Mexico (720p). · Ref #9791"
  },
  {
    "id": "ch-2690",
    "number": 2690,
    "name": "The Rifleman",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5e825550e758c700077b0aef.m3u8",
    "description": "Canal de la categoría Series: The Rifleman. · Ref #9802"
  },
  {
    "id": "ch-2691",
    "number": 2691,
    "name": "The Twilight Zone",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6512d6c92ce8e40008bd5c81.m3u8",
    "description": "Canal de la categoría Movies;Series: The Twilight Zone. · Ref #9803"
  },
  {
    "id": "ch-2692",
    "number": 2692,
    "name": "The Twilight Zone DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6512ec9f3a0d700008db4f0c.m3u8",
    "description": "Canal de la categoría Movies;Series: The Twilight Zone DK. · Ref #9804"
  },
  {
    "id": "ch-2693",
    "number": 2693,
    "name": "The Twilight Zone NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6512d3a0bdcb19000799cc82.m3u8",
    "description": "Canal de la categoría Movies;Series: The Twilight Zone NO. · Ref #9805"
  },
  {
    "id": "ch-2694",
    "number": 2694,
    "name": "The Walking Dead Universe (1080p)",
    "category": "Peliculas",
    "url": "https://amc-twdfanexperience-1-us.vizio.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: The Walking Dead Universe (1080p). · Ref #9811"
  },
  {
    "id": "ch-2695",
    "number": 2695,
    "name": "The Wild Wild West",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-664e640a0120f40008be4582.m3u8",
    "description": "Canal de la categoría Movies;Series: The Wild Wild West. · Ref #9814"
  },
  {
    "id": "ch-2696",
    "number": 2696,
    "name": "Thikrayat TV (1080p)",
    "category": "Peliculas",
    "url": "https://m3u8-byte.alwaysdata.net/live/3.m3u8",
    "description": "Canal de la categoría Classic: Thikrayat TV (1080p). · Ref #9823"
  },
  {
    "id": "ch-2697",
    "number": 2697,
    "name": "This Old House (1080p)",
    "category": "Peliculas",
    "url": "https://thisoldhouse-2-us.roku.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Series: This Old House (1080p). · Ref #9825"
  },
  {
    "id": "ch-2698",
    "number": 2698,
    "name": "Three's Company",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5ef3977e5d773400077de284.m3u8",
    "description": "Canal de la categoría Series: Three's Company. · Ref #9828"
  },
  {
    "id": "ch-2699",
    "number": 2699,
    "name": "Three's Company CA (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-64ca723a2bc49300081a8966.m3u8",
    "description": "Canal de la categoría Series: Three's Company CA (720p). · Ref #9829"
  },
  {
    "id": "ch-2700",
    "number": 2700,
    "name": "Thrill (540p)",
    "category": "Peliculas",
    "url": "https://cdn10jtedge.indihometv.com/atm/DASH/thrill/manifest.mpd",
    "description": "Canal de la categoría Movies: Thrill (540p). · Ref #9830"
  },
  {
    "id": "ch-2701",
    "number": 2701,
    "name": "Tigo Sports (Bolivia) (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a27r/index.m3u8",
    "description": "Canal de la categoría Sports: Tigo Sports (Bolivia) (1080p). · Ref #9838"
  },
  {
    "id": "ch-2702",
    "number": 2702,
    "name": "Tigo Sports (Honduras) (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2r7/index.m3u8",
    "description": "Canal de la categoría Sports: Tigo Sports (Honduras) (1080p). · Ref #9839"
  },
  {
    "id": "ch-2703",
    "number": 2703,
    "name": "Tigo Sports+ (1280p)",
    "category": "Deportes",
    "url": "https://stmv7.voxtvhd.com.br/xxvideo/xxvideo/playlist.m3u8",
    "description": "Canal de la categoría Sports: Tigo Sports+ (1280p). · Ref #9840"
  },
  {
    "id": "ch-2704",
    "number": 2704,
    "name": "Tiguerito TV (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://ss2.tvrdomi.com:1936/tigueritostv/tigueritostv/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Tiguerito TV (720p) [Not 24/7]. · Ref #9841"
  },
  {
    "id": "ch-2705",
    "number": 2705,
    "name": "TiJi (576p)",
    "category": "Infantiles",
    "url": "http://flussonic.linkintel.ru/tiji/index.m3u8",
    "description": "Canal de la categoría Kids: TiJi (576p). · Ref #9842"
  },
  {
    "id": "ch-2706",
    "number": 2706,
    "name": "Timeless TV",
    "category": "Peliculas",
    "url": "https://timelesstv1.b-cdn.net/hls/TimelessTV.m3u8",
    "description": "Canal de la categoría Classic;Shop: Timeless TV. · Ref #9847"
  },
  {
    "id": "ch-2707",
    "number": 2707,
    "name": "Tiny House Nation (1080p)",
    "category": "Peliculas",
    "url": "https://42bea5f2.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fVGlueUhvdXNlTmF0aW9uX0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Series: Tiny House Nation (1080p). · Ref #9853"
  },
  {
    "id": "ch-2708",
    "number": 2708,
    "name": "Tiny Pop (1080p)",
    "category": "Infantiles",
    "url": "https://amg01753-narrativeuk-amg01753c1-lg-gb-1830.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-tinypop-lggb/playlist.m3u8",
    "description": "Canal de la categoría Kids: Tiny Pop (1080p). · Ref #9854"
  },
  {
    "id": "ch-2709",
    "number": 2709,
    "name": "Tivibu Spor (1080p)",
    "category": "Deportes",
    "url": "https://raw.githubusercontent.com/yaskar661-lgtm/stream/refs/heads/main/filbox/tivibusporhd.m3u8",
    "description": "Canal de la categoría Sports: Tivibu Spor (1080p). · Ref #9862"
  },
  {
    "id": "ch-2710",
    "number": 2710,
    "name": "TJK TV 2 (1080p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://tjktv-live.tjk.org/tjktv2/tjktv2.m3u8",
    "description": "Canal de la categoría Sports: TJK TV 2 (1080p) [Not 24/7]. · Ref #9865"
  },
  {
    "id": "ch-2711",
    "number": 2711,
    "name": "TJK TV (1080p)",
    "category": "Deportes",
    "url": "https://tjktv-live.tjk.org/tjktv.m3u8",
    "description": "Canal de la categoría Sports: TJK TV (1080p). · Ref #9866"
  },
  {
    "id": "ch-2712",
    "number": 2712,
    "name": "TL+ (1080p)",
    "category": "Infantiles",
    "url": "https://cdn.40mediagroup.com/live/c7eds/TLMasSV/SA_LIVE_hls_enc/master.m3u8",
    "description": "Canal de la categoría Animation;Entertainment;Series: TL+ (1080p). · Ref #9869"
  },
  {
    "id": "ch-2713",
    "number": 2713,
    "name": "TL+ Santa Ana (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://cdn.40mediagroup.com/live/c7eds/TLMasSV_SantaAna/SA_LIVE_hls_enc/mono.ts.m3u8",
    "description": "Canal de la categoría Animation;Entertainment;Family;General;Series: TL+ Santa Ana (720p) [Not 24/7]. · Ref #9870"
  },
  {
    "id": "ch-2714",
    "number": 2714,
    "name": "Tlnovelas Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://138.121.15.230:9002/TELENOVELAS/index.m3u8",
    "description": "Canal de la categoría Series: Tlnovelas Latin America (1080p). · Ref #9882"
  },
  {
    "id": "ch-2715",
    "number": 2715,
    "name": "Tlnovelas Mexico (1080p)",
    "category": "Peliculas",
    "url": "http://167.249.23.102:8000/play/a0g8/index.m3u8",
    "description": "Canal de la categoría Series: Tlnovelas Mexico (1080p). · Ref #9883"
  },
  {
    "id": "ch-2716",
    "number": 2716,
    "name": "TMF (1080p)",
    "category": "Peliculas",
    "url": "https://tmf-nl-nl.fast.rakuten.tv/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-hls-aes128-yourchannels-10-restreaming/bitok/eyJzdGlkIjoiMzUzNGNiZTAtNWY4MS00ZmU4LWE1NGYtYjgyMjJmMTM3ZmZjIiwibWt0IjoibmwiLCJjaCI6IjEwIiwicHRmIjo1fQ%3D%3D/mpgmedia/TMF/TMF_NL/TMF_NL.m3u8",
    "description": "Canal de la categoría Classic;Music: TMF (1080p). · Ref #9891"
  },
  {
    "id": "ch-2717",
    "number": 2717,
    "name": "TNT Kids TV (288p)",
    "category": "Infantiles",
    "url": "https://restreamer1.tnt.ba/hls/tntkids.m3u8",
    "description": "Canal de la categoría Kids: TNT Kids TV (288p). · Ref #9911"
  },
  {
    "id": "ch-2718",
    "number": 2718,
    "name": "TNT Novelas (1080p)",
    "category": "Peliculas",
    "url": "http://158.172.155.130:8000/play/a0at/index.m3u8",
    "description": "Canal de la categoría Series: TNT Novelas (1080p). · Ref #9918"
  },
  {
    "id": "ch-2719",
    "number": 2719,
    "name": "TNT Novelas Brazil (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/TNT_NOVELAS/playlist.m3u8",
    "description": "Canal de la categoría Series: TNT Novelas Brazil (720p). · Ref #9919"
  },
  {
    "id": "ch-2720",
    "number": 2720,
    "name": "TNT Series Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://168.196.127.137:6001/play/a095/index.m3u8",
    "description": "Canal de la categoría Series: TNT Series Latin America (1080p). · Ref #9920"
  },
  {
    "id": "ch-2721",
    "number": 2721,
    "name": "TNT Series Latin America Brazil (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/TNT_SERIES/playlist.m3u8",
    "description": "Canal de la categoría Series: TNT Series Latin America Brazil (720p). · Ref #9921"
  },
  {
    "id": "ch-2722",
    "number": 2722,
    "name": "TNT Series Latin America South",
    "category": "Peliculas",
    "url": "https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/TNTseries.stream/chunks.m3u8",
    "description": "Canal de la categoría Series: TNT Series Latin America South. · Ref #9922"
  },
  {
    "id": "ch-2723",
    "number": 2723,
    "name": "TNT Sports (Argentina)",
    "category": "Deportes",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/86.m3u8",
    "description": "Canal de la categoría Sports: TNT Sports (Argentina). · Ref #9923"
  },
  {
    "id": "ch-2724",
    "number": 2724,
    "name": "TNT Sports (Argentina) SD (576p)",
    "category": "Deportes",
    "url": "http://181.78.79.131:8000/play/a0mo",
    "description": "Canal de la categoría Sports: TNT Sports (Argentina) SD (576p). · Ref #9924"
  },
  {
    "id": "ch-2725",
    "number": 2725,
    "name": "TNT Sports (Chile) (480p)",
    "category": "Deportes",
    "url": "http://205.235.6.29:8000/play/a0xa/index.m3u8",
    "description": "Canal de la categoría Sports: TNT Sports (Chile) (480p). · Ref #9925"
  },
  {
    "id": "ch-2726",
    "number": 2726,
    "name": "TNT Sports Premium ArgentinaHD (1080p)",
    "category": "Deportes",
    "url": "http://181.78.79.131:8000/play/a0q9",
    "description": "Canal de la categoría Sports: TNT Sports Premium ArgentinaHD (1080p). · Ref #9926"
  },
  {
    "id": "ch-2727",
    "number": 2727,
    "name": "TNT Sports Premium HD",
    "category": "Deportes",
    "url": "https://play-fulltv.com.ar/playtvpre/tntsportschile.m3u8",
    "description": "Canal de la categoría Sports: TNT Sports Premium HD. · Ref #9927"
  },
  {
    "id": "ch-2728",
    "number": 2728,
    "name": "Todo Novelas (1080p)",
    "category": "Peliculas",
    "url": "https://dtsszjrztq9ti.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-yshah5p4v45g1/ToDoNovelas_ES.m3u8",
    "description": "Canal de la categoría Series: Todo Novelas (1080p). · Ref #9934"
  },
  {
    "id": "ch-2729",
    "number": 2729,
    "name": "Tokusato",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ff609de50ab210008025c1b.m3u8",
    "description": "Canal de la categoría Animation: Tokusato. · Ref #9937"
  },
  {
    "id": "ch-2730",
    "number": 2730,
    "name": "Tolly TV (1080p)",
    "category": "Peliculas",
    "url": "https://streams2.sofast.tv/ptnr-khabriya/title-TOLLY-TV-TEL_Khabriya/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/9bb55dff-7a74-43aa-bcf7-ea537e8b9e92/manifest.m3u8",
    "description": "Canal de la categoría Movies: Tolly TV (1080p). · Ref #9939"
  },
  {
    "id": "ch-2731",
    "number": 2731,
    "name": "Tom And Jerry (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-208314/playlist.m3u8",
    "description": "Canal de la categoría Kids: Tom And Jerry (720p) [Not 24/7]. · Ref #9942"
  },
  {
    "id": "ch-2732",
    "number": 2732,
    "name": "Tooku (1080p)",
    "category": "Infantiles",
    "url": "http://live-saha.cdnvideo.ru/saha/tooky/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Tooku (1080p). · Ref #9946"
  },
  {
    "id": "ch-2733",
    "number": 2733,
    "name": "Toon Time (576p)",
    "category": "Infantiles",
    "url": "https://playout.vidiyo.com/api/v1/streams/m9a4ueygv2dtetpxmjicauwey8mn3e0c/playlist/1080p.m3u8",
    "description": "Canal de la categoría Animation: Toon Time (576p). · Ref #9947"
  },
  {
    "id": "ch-2734",
    "number": 2734,
    "name": "Toonami Aftermath (480p)",
    "category": "Infantiles",
    "url": "http://api.toonamiaftermath.com:3000/est/playlist.m3u8",
    "description": "Canal de la categoría Animation: Toonami Aftermath (480p). · Ref #9948"
  },
  {
    "id": "ch-2735",
    "number": 2735,
    "name": "Toonami Aftermath West (480p)",
    "category": "Infantiles",
    "url": "http://api.toonamiaftermath.com:3000/pst/playlist.m3u8",
    "description": "Canal de la categoría Animation: Toonami Aftermath West (480p). · Ref #9949"
  },
  {
    "id": "ch-2736",
    "number": 2736,
    "name": "Tooncast (1080p)",
    "category": "Infantiles",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/69.m3u8",
    "description": "Canal de la categoría Animation;Kids: Tooncast (1080p). · Ref #9950"
  },
  {
    "id": "ch-2737",
    "number": 2737,
    "name": "Tooncast Brazil (720p)",
    "category": "Infantiles",
    "url": "http://170.83.16.50/TOONCAST/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Tooncast Brazil (720p). · Ref #9951"
  },
  {
    "id": "ch-2738",
    "number": 2738,
    "name": "Tooncast Brasil",
    "category": "Infantiles",
    "url": "https://srv2.zcast.com.br/guilherme3439/guilherme3439/playlist.m3u8",
    "description": "Canal de la categoría Kids: Tooncast Brasil. · Ref #9952"
  },
  {
    "id": "ch-2739",
    "number": 2739,
    "name": "ToonGoggles (720p)",
    "category": "Infantiles",
    "url": "https://amg01329-otterainc-toongoggles-samsungau-ad-4c.amagi.tv/playlist/amg01329-otterainc-toongoggles-samsungau/playlist.m3u8",
    "description": "Canal de la categoría Kids: ToonGoggles (720p). · Ref #9953"
  },
  {
    "id": "ch-2740",
    "number": 2740,
    "name": "Top Latino TV",
    "category": "LatinosVariedades",
    "url": "http://38.87.224.20:2220/play/a02b/index.m3u8",
    "description": "Canal de la categoría Music: Top Latino TV. · Ref #9959"
  },
  {
    "id": "ch-2741",
    "number": 2741,
    "name": "Tortues Ninja TV (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62e9566e27ce19000732ec85.m3u8",
    "description": "Canal de la categoría Kids: Tortues Ninja TV (720p). · Ref #9970"
  },
  {
    "id": "ch-2742",
    "number": 2742,
    "name": "Tosh.0",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5dae084727c8af0009fe40a4.m3u8",
    "description": "Canal de la categoría Series: Tosh.0. · Ref #9971"
  },
  {
    "id": "ch-2743",
    "number": 2743,
    "name": "Total Crime (1080p)",
    "category": "Investigacion",
    "url": "https://aegis-cloudfront-1.tubi.video/b062c287-a170-47df-99e4-f5dcd441ee59/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Total Crime (1080p). · Ref #9973"
  },
  {
    "id": "ch-2744",
    "number": 2744,
    "name": "Totally Turtles",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5d0c16d686454ead733d08f8.m3u8",
    "description": "Canal de la categoría Kids: Totally Turtles. · Ref #9975"
  },
  {
    "id": "ch-2745",
    "number": 2745,
    "name": "Totally Turtles CA (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-62e95265c9fd030007268fb9.m3u8",
    "description": "Canal de la categoría Kids: Totally Turtles CA (720p). · Ref #9976"
  },
  {
    "id": "ch-2746",
    "number": 2746,
    "name": "Tour Spot TV (1280p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://fox.hostlagarto.com:8081/toursporttv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Tour Spot TV (1280p) [Not 24/7]. · Ref #9984"
  },
  {
    "id": "ch-2747",
    "number": 2747,
    "name": "Tout le monde deteste Chris",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-67b4b4a21a5ca760802d25fd.m3u8",
    "description": "Canal de la categoría Series: Tout le monde deteste Chris. · Ref #9985"
  },
  {
    "id": "ch-2748",
    "number": 2748,
    "name": "TR Sport (480p)",
    "category": "Deportes",
    "url": "https://livetr.teleromagna.it/mia/live/playlist.m3u8",
    "description": "Canal de la categoría Sports: TR Sport (480p). · Ref #9989"
  },
  {
    "id": "ch-2749",
    "number": 2749,
    "name": "Trace Latina (1080p)",
    "category": "LatinosVariedades",
    "url": "https://channels.trace.plus/Traceprod/LATINA_hd/index.m3u8",
    "description": "Canal de la categoría Music: Trace Latina (1080p). · Ref #10003"
  },
  {
    "id": "ch-2750",
    "number": 2750,
    "name": "Trace Sport Stars (1080p)",
    "category": "Deportes",
    "url": "https://lightning-tracesport-samsungau.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Trace Sport Stars (1080p). · Ref #10009"
  },
  {
    "id": "ch-2751",
    "number": 2751,
    "name": "Trace Sport Stars SD",
    "category": "Deportes",
    "url": "https://channels.trace.plus/Traceprod/TRACE_SPORT_STARS_sd/index.m3u8",
    "description": "Canal de la categoría Sports: Trace Sport Stars SD. · Ref #10010"
  },
  {
    "id": "ch-2752",
    "number": 2752,
    "name": "TraLaLa DSN",
    "category": "Infantiles",
    "url": "https://hls01ns.antenaplay.ro/hls/tralala-desene-animate-hd/index.m3u8",
    "description": "Canal de la categoría Kids: TraLaLa DSN. · Ref #10022"
  },
  {
    "id": "ch-2753",
    "number": 2753,
    "name": "TraLaLa TV",
    "category": "Infantiles",
    "url": "https://hls01ns.antenaplay.ro/hls/tralala-hd/index.m3u8",
    "description": "Canal de la categoría Kids: TraLaLa TV. · Ref #10023"
  },
  {
    "id": "ch-2754",
    "number": 2754,
    "name": "Trece (Colombia) (1080p)",
    "category": "Colombia",
    "url": "http://190.60.46.228:8888/play/a030/index.m3u8",
    "description": "Canal de la categoría General: Trece (Colombia) (1080p). · Ref #10043"
  },
  {
    "id": "ch-2755",
    "number": 2755,
    "name": "Trece (Paraguay)",
    "category": "LatinosVariedades",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/82.m3u8",
    "description": "Canal de la categoría General: Trece (Paraguay). · Ref #10044"
  },
  {
    "id": "ch-2756",
    "number": 2756,
    "name": "Trishul Broadcasting Network (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://live.suricloud.com/hls/tbntv/index.m3u8",
    "description": "Canal de la categoría Culture: Trishul Broadcasting Network (720p) [Not 24/7]. · Ref #10054"
  },
  {
    "id": "ch-2757",
    "number": 2757,
    "name": "Tropical Moon Cumbia TV (720p)",
    "category": "LatinosVariedades",
    "url": "https://srv2.tropicalmoonmedia.com/cumbiatv/cumbiatv/playlist.m3u8",
    "description": "Canal de la categoría Music: Tropical Moon Cumbia TV (720p). · Ref #10061"
  },
  {
    "id": "ch-2758",
    "number": 2758,
    "name": "Tropical Moon Eventos TV (720p)",
    "category": "LatinosVariedades",
    "url": "https://srv2.tropicalmoonmedia.com/eventostv/eventostv/playlist.m3u8",
    "description": "Canal de la categoría General: Tropical Moon Eventos TV (720p). · Ref #10062"
  },
  {
    "id": "ch-2759",
    "number": 2759,
    "name": "Tropical Moon Urban TV [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://sistemastr.tropicalmoonmedia.com/live/D8E123ACA054EF85B153C354A481A406/4.m3u8",
    "description": "Canal de la categoría Music: Tropical Moon Urban TV [Not 24/7]. · Ref #10063"
  },
  {
    "id": "ch-2760",
    "number": 2760,
    "name": "Tropicalia 93.9 FM",
    "category": "LatinosVariedades",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/67.m3u8",
    "description": "Canal de la categoría Music: Tropicalia 93.9 FM. · Ref #10064"
  },
  {
    "id": "ch-2761",
    "number": 2761,
    "name": "TRT (Venezuela) (410p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://vcp12.myplaytv.com/trt/trt/playlist.m3u8",
    "description": "Canal de la categoría General: TRT (Venezuela) (410p) [Not 24/7]. · Ref #10069"
  },
  {
    "id": "ch-2762",
    "number": 2762,
    "name": "TRT Belgesel (720p)",
    "category": "Investigacion",
    "url": "https://tv-trtbelgesel.medya.trt.com.tr/master.m3u8",
    "description": "Canal de la categoría Documentary: TRT Belgesel (720p). · Ref #10072"
  },
  {
    "id": "ch-2763",
    "number": 2763,
    "name": "TRT Cocuk (1440p)",
    "category": "Infantiles",
    "url": "https://tv-trtcocuk.medya.trt.com.tr/master.m3u8",
    "description": "Canal de la categoría Kids: TRT Cocuk (1440p). · Ref #10073"
  },
  {
    "id": "ch-2764",
    "number": 2764,
    "name": "TRT Diyanet Cocuk (720p)",
    "category": "Infantiles",
    "url": "https://tv-trtdiyanetcocuk.medya.trt.com.tr/master.m3u8",
    "description": "Canal de la categoría Kids: TRT Diyanet Cocuk (720p). · Ref #10074"
  },
  {
    "id": "ch-2765",
    "number": 2765,
    "name": "TRT EBA (720p)",
    "category": "Investigacion",
    "url": "https://tv-e-okul01.medya.trt.com.tr/master.m3u8",
    "description": "Canal de la categoría Education: TRT EBA (720p). · Ref #10075"
  },
  {
    "id": "ch-2766",
    "number": 2766,
    "name": "True Crime (1080p)",
    "category": "Peliculas",
    "url": "https://b6cca454.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9UcnVlQ3JpbWVVS2Zyb21DQlNSZWFsaXR5X0hMUw/playlist.m3u8",
    "description": "Canal de la categoría Series: True Crime (1080p). · Ref #10086"
  },
  {
    "id": "ch-2767",
    "number": 2767,
    "name": "True Crime by Pluto TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f914f4b36d67d0007a91a04.m3u8",
    "description": "Canal de la categoría Series: True Crime by Pluto TV. · Ref #10087"
  },
  {
    "id": "ch-2768",
    "number": 2768,
    "name": "True crime fran Viaplay",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-645cb7857cb4b1000859c57c.m3u8",
    "description": "Canal de la categoría Series: True crime fran Viaplay. · Ref #10088"
  },
  {
    "id": "ch-2769",
    "number": 2769,
    "name": "TSN The Ocho (1080p)",
    "category": "Deportes",
    "url": "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8",
    "description": "Canal de la categoría Sports: TSN The Ocho (1080p). · Ref #10100"
  },
  {
    "id": "ch-2770",
    "number": 2770,
    "name": "Turf Movil (720p)",
    "category": "Deportes",
    "url": "https://tvturf4.janus.cl/playlist/stream.m3u8?d=w&id=",
    "description": "Canal de la categoría Sports: Turf Movil (720p). · Ref #10116"
  },
  {
    "id": "ch-2771",
    "number": 2771,
    "name": "Turkmenistan Sport (406p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://alpha.tv.online.tm/hls/ch004.m3u8",
    "description": "Canal de la categoría Sports: Turkmenistan Sport (406p) [Not 24/7]. · Ref #10124"
  },
  {
    "id": "ch-2772",
    "number": 2772,
    "name": "Turma da Monica (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f997e44949bc70007a6941e.m3u8",
    "description": "Canal de la categoría Kids: Turma da Monica (720p). · Ref #10125"
  },
  {
    "id": "ch-2773",
    "number": 2773,
    "name": "TUTV (1080p)",
    "category": "Investigacion",
    "url": "https://livestream.telvue.com/templeuni1/f7b44cfafd5c52223d5498196c8a2e7b.sdp/playlist.m3u8",
    "description": "Canal de la categoría Education: TUTV (1080p). · Ref #10128"
  },
  {
    "id": "ch-2774",
    "number": 2774,
    "name": "TV2 Kids",
    "category": "Infantiles",
    "url": "http://88.212.7.14/live/tv2_kids/index.m3u8",
    "description": "Canal de la categoría Kids: TV2 Kids. · Ref #10145"
  },
  {
    "id": "ch-2775",
    "number": 2775,
    "name": "TV 2 Sport",
    "category": "Deportes",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=1278410942",
    "description": "Canal de la categoría Sports: TV 2 Sport. · Ref #10148"
  },
  {
    "id": "ch-2776",
    "number": 2776,
    "name": "TV 21 (576p)",
    "category": "Peliculas",
    "url": "http://178.134.1.158:8081/TVXXI/index.m3u8",
    "description": "Canal de la categoría Movies: TV 21 (576p). · Ref #10209"
  },
  {
    "id": "ch-2777",
    "number": 2777,
    "name": "TV1000 Russian Kino Global",
    "category": "Peliculas",
    "url": "http://213.91.179.28:8000/play/a0bx",
    "description": "Canal de la categoría Movies: TV1000 Russian Kino Global. · Ref #10223"
  },
  {
    "id": "ch-2778",
    "number": 2778,
    "name": "TV Arberia 3 Femije (720p)",
    "category": "Infantiles",
    "url": "https://ssh101.bozztv.com/ssh101/rtvarberia3/playlist.m3u8",
    "description": "Canal de la categoría Kids: TV Arberia 3 Femije (720p). · Ref #10239"
  },
  {
    "id": "ch-2779",
    "number": 2779,
    "name": "TV Bahoriston (1080p)",
    "category": "Infantiles",
    "url": "https://live.teleradiocom.tj/3/3m.m3u8",
    "description": "Canal de la categoría Kids: TV Bahoriston (1080p). · Ref #10250"
  },
  {
    "id": "ch-2780",
    "number": 2780,
    "name": "TV BUAP (1080p)",
    "category": "Investigacion",
    "url": "https://tvenvivo.buap.mx/livestream/stream/index.m3u8",
    "description": "Canal de la categoría Education: TV BUAP (1080p). · Ref #10267"
  },
  {
    "id": "ch-2781",
    "number": 2781,
    "name": "TV Chile (1080p)",
    "category": "LatinosVariedades",
    "url": "https://cdnbarinas.tvzamora.com/tvchile/index.m3u8",
    "description": "Canal de la categoría General: TV Chile (1080p). · Ref #10285"
  },
  {
    "id": "ch-2782",
    "number": 2782,
    "name": "TV Cuatro 4.2 (1080p)",
    "category": "Investigacion",
    "url": "https://5f2c1b0d880e5.streamlock.net/tv42/tv42.smil/.m3u8",
    "description": "Canal de la categoría Culture: TV Cuatro 4.2 (1080p). · Ref #10301"
  },
  {
    "id": "ch-2783",
    "number": 2783,
    "name": "TV Cuatro 4.3 (1080p)",
    "category": "Deportes",
    "url": "https://5ca3e84a76d30.streamlock.net/tv43gto/tv43gto.smil/.m3u8",
    "description": "Canal de la categoría Sports: TV Cuatro 4.3 (1080p). · Ref #10302"
  },
  {
    "id": "ch-2784",
    "number": 2784,
    "name": "TV Cuatro 4.4 (1080p)",
    "category": "Investigacion",
    "url": "https://5ca3e84a76d30.streamlock.net/tv44gto/tv44gto.smil/.m3u8",
    "description": "Canal de la categoría Education: TV Cuatro 4.4 (1080p). · Ref #10303"
  },
  {
    "id": "ch-2785",
    "number": 2785,
    "name": "TV das Artes (360p)",
    "category": "Investigacion",
    "url": "http://tv02.logicahost.com.br:1935/tvdasartes/tvdasartes/playlist.m3u8",
    "description": "Canal de la categoría Culture: TV das Artes (360p). · Ref #10307"
  },
  {
    "id": "ch-2786",
    "number": 2786,
    "name": "TV Land Drama",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d40bebc5e3d2750a2239d7e.m3u8",
    "description": "Canal de la categoría Movies: TV Land Drama. · Ref #10365"
  },
  {
    "id": "ch-2787",
    "number": 2787,
    "name": "TV Life America (720p)",
    "category": "Investigacion",
    "url": "https://streaming.cloudecast.com/hls/tvlifeamerica/index.m3u8",
    "description": "Canal de la categoría Culture: TV Life America (720p). · Ref #10372"
  },
  {
    "id": "ch-2788",
    "number": 2788,
    "name": "TV Mackenzie (480p)",
    "category": "Investigacion",
    "url": "https://player.internetaovivo.com:8443/live_tvmackenzieabr/tvmackenzieabr/playlist.m3u8",
    "description": "Canal de la categoría Education: TV Mackenzie (480p). · Ref #10381"
  },
  {
    "id": "ch-2789",
    "number": 2789,
    "name": "TV Maya (480p)",
    "category": "Investigacion",
    "url": "https://5ca9af4645e15.streamlock.net/mayas/videomayas/playlist.m3u8",
    "description": "Canal de la categoría Education: TV Maya (480p). · Ref #10400"
  },
  {
    "id": "ch-2790",
    "number": 2790,
    "name": "TV Peru (1080p)",
    "category": "LatinosVariedades",
    "url": "http://181.224.200.5:2277/play/a0dx/index.m3u8",
    "description": "Canal de la categoría General: TV Peru (1080p). · Ref #10439"
  },
  {
    "id": "ch-2791",
    "number": 2791,
    "name": "TV Peru Noticias (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.93.224.42/TV-PERU-NOTICIAS/index.m3u8",
    "description": "Canal de la categoría News: TV Peru Noticias (1080p). · Ref #10440"
  },
  {
    "id": "ch-2792",
    "number": 2792,
    "name": "TV Peruanisima (720p)",
    "category": "LatinosVariedades",
    "url": "https://k20.usastreams.com:8081/tvperuanisima/index.m3u8",
    "description": "Canal de la categoría Music: TV Peruanisima (720p). · Ref #10441"
  },
  {
    "id": "ch-2793",
    "number": 2793,
    "name": "TV Series (480p)",
    "category": "Peliculas",
    "url": "https://stmv1.srvif.com/tvserie/tvserie/playlist.m3u8",
    "description": "Canal de la categoría Series: TV Series (480p). · Ref #10478"
  },
  {
    "id": "ch-2794",
    "number": 2794,
    "name": "TV UFG (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "http://flash.softhost.com.br:1935/ufg/tvufgweb/playlist.m3u8",
    "description": "Canal de la categoría Education: TV UFG (720p) [Not 24/7]. · Ref #10518"
  },
  {
    "id": "ch-2795",
    "number": 2795,
    "name": "TV UFOP (1080p)",
    "category": "Investigacion",
    "url": "https://app.tvufop.com.br/hls/tvufop.m3u8",
    "description": "Canal de la categoría Culture;Education;Public: TV UFOP (1080p). · Ref #10519"
  },
  {
    "id": "ch-2796",
    "number": 2796,
    "name": "TV UG (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://5ca3e84a76d30.streamlock.net/universidadgto/videouniversidadgto/playlist.m3u8",
    "description": "Canal de la categoría Education: TV UG (1080p) [Not 24/7]. · Ref #10520"
  },
  {
    "id": "ch-2797",
    "number": 2797,
    "name": "TV UJAT (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://5e50264bd6766.streamlock.net/ujat/videoujat/playlist.m3u8",
    "description": "Canal de la categoría Education: TV UJAT (720p) [Not 24/7]. · Ref #10521"
  },
  {
    "id": "ch-2798",
    "number": 2798,
    "name": "TV Universidad",
    "category": "Investigacion",
    "url": "https://stratus.stream.cespi.unlp.edu.ar/hls/tvunlp.m3u8",
    "description": "Canal de la categoría Education: TV Universidad. · Ref #10525"
  },
  {
    "id": "ch-2799",
    "number": 2799,
    "name": "TV Usach (720p)",
    "category": "Investigacion",
    "url": "https://stv4.janus.cl/playlist/stream.m3u8",
    "description": "Canal de la categoría Education: TV Usach (720p). · Ref #10527"
  },
  {
    "id": "ch-2800",
    "number": 2800,
    "name": "TV Vita",
    "category": "Investigacion",
    "url": "https://dash3.antik.sk/live/test_vita/playlist.m3u8",
    "description": "Canal de la categoría Culture: TV Vita. · Ref #10532"
  },
  {
    "id": "ch-2801",
    "number": 2801,
    "name": "TVC (Ecuador) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://186.33.57.100:8000/play/a19k/index.m3u8",
    "description": "Canal de la categoría General: TVC (Ecuador) (1080p). · Ref #10560"
  },
  {
    "id": "ch-2802",
    "number": 2802,
    "name": "TVCARiB Cinema (720p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://cdn.mycloudstream.io/hls/live/broadcast/l3vslw4i/index.m3u8",
    "description": "Canal de la categoría Movies: TVCARiB Cinema (720p) [Not 24/7]. · Ref #10569"
  },
  {
    "id": "ch-2803",
    "number": 2803,
    "name": "TVCARiB Kids & Teens (720p) [Not 24/7]",
    "category": "Infantiles",
    "url": "https://cdn.mycloudstream.io/hls/live/broadcast/nro19k2h/index.m3u8",
    "description": "Canal de la categoría Kids: TVCARiB Kids & Teens (720p) [Not 24/7]. · Ref #10571"
  },
  {
    "id": "ch-2804",
    "number": 2804,
    "name": "TVCARiB Latino (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://cdn.mycloudstream.io/hls/live/broadcast/xn44vdc5/index.m3u8",
    "description": "Canal de la categoría Entertainment: TVCARiB Latino (720p) [Not 24/7]. · Ref #10572"
  },
  {
    "id": "ch-2805",
    "number": 2805,
    "name": "TVE RS (1080p)",
    "category": "Investigacion",
    "url": "https://streaming.procergs.com.br:8443/tve/stve/playlist.m3u8",
    "description": "Canal de la categoría Culture;Education: TVE RS (1080p). · Ref #10586"
  },
  {
    "id": "ch-2806",
    "number": 2806,
    "name": "TVE Star (576p)",
    "category": "Peliculas",
    "url": "https://rtvelivestream-rtveplayplus.rtve.es/rtvesec/int/star_main_576.m3u8",
    "description": "Canal de la categoría Series: TVE Star (576p). · Ref #10587"
  },
  {
    "id": "ch-2807",
    "number": 2807,
    "name": "TVE Star HD (1080p)",
    "category": "Peliculas",
    "url": "https://rtvelivestream-rtveplayplus.rtve.es/rtvesec/int/star_main_1080.m3u8",
    "description": "Canal de la categoría Series: TVE Star HD (1080p). · Ref #10588"
  },
  {
    "id": "ch-2808",
    "number": 2808,
    "name": "TVG Cativos",
    "category": "Infantiles",
    "url": "https://crtvg-xabarinr2-schlive.flumotion.cloud/crtvglive/smil:channel7PRG.smil/playlist.m3u8",
    "description": "Canal de la categoría Kids: TVG Cativos. · Ref #10592"
  },
  {
    "id": "ch-2809",
    "number": 2809,
    "name": "TVG Infantil (1080p)",
    "category": "Infantiles",
    "url": "https://crtvg-infantil-schlive.flumotion.cloud/crtvglive/smil:channel5PRG.smil/playlist.m3u8",
    "description": "Canal de la categoría Kids: TVG Infantil (1080p). · Ref #10593"
  },
  {
    "id": "ch-2810",
    "number": 2810,
    "name": "TVG Mocinos",
    "category": "Infantiles",
    "url": "https://crtvg-xabarinr3-schlive.flumotion.cloud/crtvglive/smil:channel8PRG.smil/playlist.m3u8",
    "description": "Canal de la categoría Kids: TVG Mocinos. · Ref #10595"
  },
  {
    "id": "ch-2811",
    "number": 2811,
    "name": "TVG Pequerrechos",
    "category": "Infantiles",
    "url": "https://crtvg-xabarinr1-schlive.flumotion.cloud/crtvglive/smil:channel6PRG.smil/playlist.m3u8",
    "description": "Canal de la categoría Kids: TVG Pequerrechos. · Ref #10596"
  },
  {
    "id": "ch-2812",
    "number": 2812,
    "name": "TVI Ficcao (720p)",
    "category": "Peliculas",
    "url": "https://raw.githubusercontent.com/thomraider12/canaistvpt/main/m3u8s/tvificcao.m3u8",
    "description": "Canal de la categoría Series: TVI Ficcao (720p). · Ref #10601"
  },
  {
    "id": "ch-2813",
    "number": 2813,
    "name": "TVK 2 (720p)",
    "category": "Investigacion",
    "url": "https://live.kh.malimarcdn.com/live/tvk2.stream/playlist.m3u8",
    "description": "Canal de la categoría Education: TVK 2 (720p). · Ref #10606"
  },
  {
    "id": "ch-2814",
    "number": 2814,
    "name": "TVLatinaSat (720p)",
    "category": "LatinosVariedades",
    "url": "https://www.latinasat.com.br/hls/live/stream/index.m3u8",
    "description": "Canal de la categoría General: TVLatinaSat (720p). · Ref #10613"
  },
  {
    "id": "ch-2815",
    "number": 2815,
    "name": "TVM El Salvador [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "http://201.247.102.189/tmp_hls/stream/index.m3u8",
    "description": "Canal de la categoría News: TVM El Salvador [Not 24/7]. · Ref #10618"
  },
  {
    "id": "ch-2816",
    "number": 2816,
    "name": "TVMatic Fight (720p)",
    "category": "Deportes",
    "url": "http://cdn.tvmatic.net/fight.m3u8",
    "description": "Canal de la categoría Sports: TVMatic Fight (720p). · Ref #10625"
  },
  {
    "id": "ch-2817",
    "number": 2817,
    "name": "TVN (Chile) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://15.204.246.24:8080/TVNHD/index.m3u8",
    "description": "Canal de la categoría General: TVN (Chile) (1080p). · Ref #10636"
  },
  {
    "id": "ch-2818",
    "number": 2818,
    "name": "TVOKids (720p)",
    "category": "Infantiles",
    "url": "https://fastly.live.brightcove.com/6369851620112/us-east-1/15364602001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoicGZncmlmLmVncmVzcy50N2M3emwiLCJhY2NvdW50X2lkIjoiMTUzNjQ2MDIwMDEiLCJlaG4iOiJmYXN0bHkubGl2ZS5icmlnaHRjb3ZlLmNvbSIsImlzcyI6ImJsaXZlLXBsYXliYWNrLXNvdXJjZS1hcGkiLCJzdWIiOiJwYXRobWFwdG9rZW4iLCJhdWQiOlsiMTUzNjQ2MDIwMDEiXSwianRpIjoiNjM2OTg1MTYyMDExMiJ9.zRE6fD9JwdbNLUIK5zgvlTAvXCQ3HeeE5p0yH0Pd3-Q/playlist-hls.m3u8",
    "description": "Canal de la categoría Kids: TVOKids (720p). · Ref #10654"
  },
  {
    "id": "ch-2819",
    "number": 2819,
    "name": "TVONE Nicaragua (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://hdbox.chunklistv.com/live?stream=tvone",
    "description": "Canal de la categoría Music: TVONE Nicaragua (720p) [Not 24/7]. · Ref #10658"
  },
  {
    "id": "ch-2820",
    "number": 2820,
    "name": "Tvoye Kino Action",
    "category": "Peliculas",
    "url": "http://194.213.121.1:4321/udp/228.0.3.174:1234",
    "description": "Canal de la categoría Movies: Tvoye Kino Action. · Ref #10660"
  },
  {
    "id": "ch-2821",
    "number": 2821,
    "name": "Tvoye Kino Hit",
    "category": "Peliculas",
    "url": "http://194.213.121.1:4321/udp/228.0.3.173:1234",
    "description": "Canal de la categoría Movies: Tvoye Kino Hit. · Ref #10661"
  },
  {
    "id": "ch-2822",
    "number": 2822,
    "name": "Tvoye Kino Relax",
    "category": "Peliculas",
    "url": "http://194.213.121.1:4321/udp/228.0.3.175:1234",
    "description": "Canal de la categoría Movies: Tvoye Kino Relax. · Ref #10662"
  },
  {
    "id": "ch-2823",
    "number": 2823,
    "name": "TVP Sport (720p)",
    "category": "Deportes",
    "url": "http://91.226.96.110:5555/tvpsport/index.m3u8",
    "description": "Canal de la categoría Sports: TVP Sport (720p). · Ref #10673"
  },
  {
    "id": "ch-2824",
    "number": 2824,
    "name": "TVR Cultural (1440p)",
    "category": "Investigacion",
    "url": "https://tvr-cultural.lg.mncdn.com/tvrcultural/smil:tvrcultural.smil/playlist.m3u8",
    "description": "Canal de la categoría Culture: TVR Cultural (1440p). · Ref #10686"
  },
  {
    "id": "ch-2825",
    "number": 2825,
    "name": "TVR Sport (1440p)",
    "category": "Deportes",
    "url": "https://tvr-sport.lg.mncdn.com/tvrsport/smil:tvrsport.smil/playlist.m3u8",
    "description": "Canal de la categoría General;Sports: TVR Sport (1440p). · Ref #10695"
  },
  {
    "id": "ch-2826",
    "number": 2826,
    "name": "TVRI Sport (1080p)",
    "category": "Deportes",
    "url": "http://202.150.172.59/TVRISport/index.m3u8",
    "description": "Canal de la categoría Sports: TVRI Sport (1080p). · Ref #10731"
  },
  {
    "id": "ch-2827",
    "number": 2827,
    "name": "TVRUS+ (576p)",
    "category": "Peliculas",
    "url": "http://91.235.255.32:8001/1:0:1:6AC:3138:13E:820000:0:0:0",
    "description": "Canal de la categoría Series: TVRUS+ (576p). · Ref #10735"
  },
  {
    "id": "ch-2828",
    "number": 2828,
    "name": "TVS (Venezuela) (720p)",
    "category": "LatinosVariedades",
    "url": "https://vcp10.myplaytv.com/tvs/tvs/playlist.m3u8",
    "description": "Canal de la categoría General: TVS (Venezuela) (720p). · Ref #10738"
  },
  {
    "id": "ch-2829",
    "number": 2829,
    "name": "TVS Bowling Network (720p)",
    "category": "Deportes",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsbowling/index.m3u8",
    "description": "Canal de la categoría Sports: TVS Bowling Network (720p). · Ref #10739"
  },
  {
    "id": "ch-2830",
    "number": 2830,
    "name": "TVS Boxing (360p)",
    "category": "Deportes",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsboxing/index.m3u8",
    "description": "Canal de la categoría Sports: TVS Boxing (360p). · Ref #10740"
  },
  {
    "id": "ch-2831",
    "number": 2831,
    "name": "TVS Cipher Network (360p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsmystery/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Cipher Network (360p). · Ref #10741"
  },
  {
    "id": "ch-2832",
    "number": 2832,
    "name": "TVS Classic Movies (288p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsclassicmovies/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Classic Movies (288p). · Ref #10742"
  },
  {
    "id": "ch-2833",
    "number": 2833,
    "name": "TVS Classic Sports (360p)",
    "category": "Deportes",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvs/index.m3u8",
    "description": "Canal de la categoría Sports: TVS Classic Sports (360p). · Ref #10743"
  },
  {
    "id": "ch-2834",
    "number": 2834,
    "name": "TVS Drive In Movie (360p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsdriveinmovie/index.m3u8",
    "description": "Canal de la categoría Movies: TVS Drive In Movie (360p). · Ref #10746"
  },
  {
    "id": "ch-2835",
    "number": 2835,
    "name": "TVS Film Noir Network (720p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/trn01/gusa-TVSFilmNoir/index.m3u8",
    "description": "Canal de la categoría Movies: TVS Film Noir Network (720p). · Ref #10748"
  },
  {
    "id": "ch-2836",
    "number": 2836,
    "name": "TVS Hi Tops (720p)",
    "category": "Infantiles",
    "url": "https://rpn.bozztv.com/gusa/gusa-hitops/index.m3u8",
    "description": "Canal de la categoría Kids: TVS Hi Tops (720p). · Ref #10750"
  },
  {
    "id": "ch-2837",
    "number": 2837,
    "name": "TVS Hollywood History (582p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvshollywoohistory/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Hollywood History (582p). · Ref #10751"
  },
  {
    "id": "ch-2838",
    "number": 2838,
    "name": "TVS Mainstreet (360p) [Not 24/7]",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsmainst/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Mainstreet (360p) [Not 24/7]. · Ref #10752"
  },
  {
    "id": "ch-2839",
    "number": 2839,
    "name": "TVS Nostalgia (472p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-nostalgia/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Nostalgia (472p). · Ref #10754"
  },
  {
    "id": "ch-2840",
    "number": 2840,
    "name": "TVS Nostalgia Movies (480p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsNostalgiaMovies/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Nostalgia Movies (480p). · Ref #10755"
  },
  {
    "id": "ch-2841",
    "number": 2841,
    "name": "TVS Pet Parade Network (360p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-petparadenetwork/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Pet Parade Network (360p). · Ref #10756"
  },
  {
    "id": "ch-2842",
    "number": 2842,
    "name": "TVS Pinball Network (480p)",
    "category": "Deportes",
    "url": "https://rpn.bozztv.com/gusa/gusa-TVSCartoonNetwork/index.m3u8",
    "description": "Canal de la categoría Kids: TVS Pinball Network (480p). · Ref #10757"
  },
  {
    "id": "ch-2843",
    "number": 2843,
    "name": "TVS Quiz Show Network (720p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsgameshow/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Quiz Show Network (720p). · Ref #10758"
  },
  {
    "id": "ch-2844",
    "number": 2844,
    "name": "TVS Retro (720p)",
    "category": "Peliculas",
    "url": "https://cdn.streamhispanatv.net:3531/live/tvsretrogtlive.m3u8",
    "description": "Canal de la categoría Classic: TVS Retro (720p). · Ref #10759"
  },
  {
    "id": "ch-2845",
    "number": 2845,
    "name": "TVS Sports (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvssports/index.m3u8",
    "description": "Canal de la categoría Sports: TVS Sports (720p) [Not 24/7]. · Ref #10761"
  },
  {
    "id": "ch-2846",
    "number": 2846,
    "name": "TVS Sports Bureau (720p)",
    "category": "Deportes",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvssportsbureau/index.m3u8",
    "description": "Canal de la categoría Sports: TVS Sports Bureau (720p). · Ref #10762"
  },
  {
    "id": "ch-2847",
    "number": 2847,
    "name": "TVS Talk Network (360p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-TVStalk/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Talk Network (360p). · Ref #10763"
  },
  {
    "id": "ch-2848",
    "number": 2848,
    "name": "TVS Tally Ho (360p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvstallyho/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Tally Ho (360p). · Ref #10764"
  },
  {
    "id": "ch-2849",
    "number": 2849,
    "name": "TVS Tavern (480p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tavern/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Tavern (480p). · Ref #10765"
  },
  {
    "id": "ch-2850",
    "number": 2850,
    "name": "TVS Turbo (360p)",
    "category": "Deportes",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvsturbo/index.m3u8",
    "description": "Canal de la categoría Sports: TVS Turbo (360p). · Ref #10768"
  },
  {
    "id": "ch-2851",
    "number": 2851,
    "name": "TVS Western Movie (270p)",
    "category": "Peliculas",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvswesternmovies/index.m3u8",
    "description": "Canal de la categoría Classic: TVS Western Movie (270p). · Ref #10770"
  },
  {
    "id": "ch-2852",
    "number": 2852,
    "name": "TVS Women Sports (720p)",
    "category": "Deportes",
    "url": "https://rpn.bozztv.com/gusa/gusa-tvswsn/index.m3u8",
    "description": "Canal de la categoría Sports: TVS Women Sports (720p). · Ref #10771"
  },
  {
    "id": "ch-2853",
    "number": 2853,
    "name": "TyC Sports (1080p)",
    "category": "Deportes",
    "url": "https://amg26268-amg26268c14-freelivesports-emea-10267.playouts.now.amagi.tv/ts-us-e2-n2/playlist/amg26268-sportsstudio-tycsports-freelivesportsemea/playlist.m3u8",
    "description": "Canal de la categoría Sports: TyC Sports (1080p). · Ref #10798"
  },
  {
    "id": "ch-2854",
    "number": 2854,
    "name": "TyC Sports USA",
    "category": "Deportes",
    "url": "http://45.170.130.224:8000/play/a020/index.m3u8",
    "description": "Canal de la categoría Sports: TyC Sports USA. · Ref #10799"
  },
  {
    "id": "ch-2855",
    "number": 2855,
    "name": "UAA TV (1080p)",
    "category": "Investigacion",
    "url": "https://5fe2654d6127d.streamlock.net/uaa2/videouaa2/playlist.m3u8",
    "description": "Canal de la categoría Culture;Education;Public: UAA TV (1080p). · Ref #10806"
  },
  {
    "id": "ch-2856",
    "number": 2856,
    "name": "UACJ-TV [Not 24/7]",
    "category": "Investigacion",
    "url": "https://5ca3e84a76d30.streamlock.net/uacj/videouacj/playlist.m3u8",
    "description": "Canal de la categoría Education: UACJ-TV [Not 24/7]. · Ref #10807"
  },
  {
    "id": "ch-2857",
    "number": 2857,
    "name": "UCL (1080p)",
    "category": "Investigacion",
    "url": "https://livedelta.cdn.antel.net.uy/out/u/url_canalu_2.m3u8?m=1670250741",
    "description": "Canal de la categoría Culture: UCL (1080p). · Ref #10812"
  },
  {
    "id": "ch-2858",
    "number": 2858,
    "name": "UCSG TV (1080p)",
    "category": "Investigacion",
    "url": "https://webcato.laouy.win/canal/index.m3u8",
    "description": "Canal de la categoría Education: UCSG TV (1080p). · Ref #10813"
  },
  {
    "id": "ch-2859",
    "number": 2859,
    "name": "UCTV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://59e8e1c60a2b2.streamlock.net/509/509.stream/playlist.m3u8",
    "description": "Canal de la categoría Education: UCTV (720p) [Not 24/7]. · Ref #10814"
  },
  {
    "id": "ch-2860",
    "number": 2860,
    "name": "UCV TV (720p)",
    "category": "Investigacion",
    "url": "https://unlimited2-cl-isp.dps.live/ucvtv2/ucvtv2.smil/playlist.m3u8",
    "description": "Canal de la categoría Culture: UCV TV (720p). · Ref #10815"
  },
  {
    "id": "ch-2861",
    "number": 2861,
    "name": "UEBI TV Online (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://ventaxtv.com:3575/live/uebilive.m3u8",
    "description": "Canal de la categoría Education: UEBI TV Online (720p) [Not 24/7]. · Ref #10817"
  },
  {
    "id": "ch-2862",
    "number": 2862,
    "name": "UMAGTV (720p)",
    "category": "Investigacion",
    "url": "https://tls-cl.cdnz.cl/umag1/ngrp:live_all/playlist.m3u8",
    "description": "Canal de la categoría Education: UMAGTV (720p). · Ref #10825"
  },
  {
    "id": "ch-2863",
    "number": 2863,
    "name": "UMSA TVU Internacional (720p)",
    "category": "Investigacion",
    "url": "https://edge.enhdtv.com/8026/index.m3u8",
    "description": "Canal de la categoría Documentary;Education;Science: UMSA TVU Internacional (720p). · Ref #10829"
  },
  {
    "id": "ch-2864",
    "number": 2864,
    "name": "UMSA TVU LP (720p)",
    "category": "Investigacion",
    "url": "https://edge.enhdtv.com/8190/index.m3u8",
    "description": "Canal de la categoría Culture;Education;News: UMSA TVU LP (720p). · Ref #10830"
  },
  {
    "id": "ch-2865",
    "number": 2865,
    "name": "Unbeaten (1080p)",
    "category": "Deportes",
    "url": "https://d1t5afz6qed3xk.cloudfront.net/Unbeaten.m3u8",
    "description": "Canal de la categoría Sports: Unbeaten (1080p). · Ref #10834"
  },
  {
    "id": "ch-2866",
    "number": 2866,
    "name": "Unga Mammor",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c1900995f417000731a002.m3u8",
    "description": "Canal de la categoría Series: Unga Mammor. · Ref #10841"
  },
  {
    "id": "ch-2867",
    "number": 2867,
    "name": "Unga Mammor NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61c1e1c445b45d0007aad03e.m3u8",
    "description": "Canal de la categoría Series: Unga Mammor NO. · Ref #10842"
  },
  {
    "id": "ch-2868",
    "number": 2868,
    "name": "UNIANDES TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://video.compuwebecuador.com:3323/live/uniandeslive.m3u8",
    "description": "Canal de la categoría Education: UNIANDES TV (720p) [Not 24/7]. · Ref #10844"
  },
  {
    "id": "ch-2869",
    "number": 2869,
    "name": "Unidentified (1080p)",
    "category": "Investigacion",
    "url": "https://d3ify425qsio2d.cloudfront.net/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Unidentified (1080p). · Ref #10849"
  },
  {
    "id": "ch-2870",
    "number": 2870,
    "name": "Unifranz (720p)",
    "category": "Investigacion",
    "url": "https://edge.enhdtv.com/8192/index.m3u8",
    "description": "Canal de la categoría Education;Entertainment;News: Unifranz (720p). · Ref #10851"
  },
  {
    "id": "ch-2871",
    "number": 2871,
    "name": "Unikum (576p)",
    "category": "Infantiles",
    "url": "http://31.148.48.15/Detskiy/index.m3u8",
    "description": "Canal de la categoría Kids: Unikum (576p). · Ref #10852"
  },
  {
    "id": "ch-2872",
    "number": 2872,
    "name": "Unique TV (576p)",
    "category": "Infantiles",
    "url": "https://fta.ektv.in/live/688/master.m3u8",
    "description": "Canal de la categoría Entertainment;Kids: Unique TV (576p). · Ref #10860"
  },
  {
    "id": "ch-2873",
    "number": 2873,
    "name": "Unison TV (1080p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://stream.unison.mx/hls/unisontvatem.m3u8",
    "description": "Canal de la categoría Education: Unison TV (1080p) [Not 24/7]. · Ref #10864"
  },
  {
    "id": "ch-2874",
    "number": 2874,
    "name": "Unisul TV (720p)",
    "category": "Investigacion",
    "url": "https://sitetv.brasilstream.com.br/hls/sitetv/index.m3u8?token=",
    "description": "Canal de la categoría Culture;Education: Unisul TV (720p). · Ref #10865"
  },
  {
    "id": "ch-2875",
    "number": 2875,
    "name": "Unitel (Bolivia) (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.181.61.93:8000/play/1909/index.m3u8",
    "description": "Canal de la categoría General: Unitel (Bolivia) (1080p). · Ref #10866"
  },
  {
    "id": "ch-2876",
    "number": 2876,
    "name": "Unitel (Bolivia) Cochabamba (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.181.61.93:8000/play/1913/index.m3u8",
    "description": "Canal de la categoría General: Unitel (Bolivia) Cochabamba (1080p). · Ref #10867"
  },
  {
    "id": "ch-2877",
    "number": 2877,
    "name": "Unitel (Bolivia) La Paz (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.181.61.93:8000/play/1910/index.m3u8",
    "description": "Canal de la categoría General: Unitel (Bolivia) La Paz (1080p). · Ref #10868"
  },
  {
    "id": "ch-2878",
    "number": 2878,
    "name": "Unitel (Bolivia) Tarija (1080p)",
    "category": "LatinosVariedades",
    "url": "https://edge.enhdtv.com/global/index.m3u8",
    "description": "Canal de la categoría General: Unitel (Bolivia) Tarija (1080p). · Ref #10869"
  },
  {
    "id": "ch-2879",
    "number": 2879,
    "name": "Unitel (Peru) (1080p)",
    "category": "LatinosVariedades",
    "url": "https://play.agenciastreaming.com:8081/uniteltv/index.m3u8",
    "description": "Canal de la categoría General: Unitel (Peru) (1080p). · Ref #10870"
  },
  {
    "id": "ch-2880",
    "number": 2880,
    "name": "UniTV Porto Alegre (480p)",
    "category": "Investigacion",
    "url": "http://unitvaovivo.ufrgs.br:8080/live.ogg",
    "description": "Canal de la categoría Education: UniTV Porto Alegre (480p). · Ref #10873"
  },
  {
    "id": "ch-2881",
    "number": 2881,
    "name": "Universal Cinema (1080p)",
    "category": "Peliculas",
    "url": "http://45.167.1.138:8000/play/a06m",
    "description": "Canal de la categoría Movies: Universal Cinema (1080p). · Ref #10877"
  },
  {
    "id": "ch-2882",
    "number": 2882,
    "name": "Universal Comedy (1080p)",
    "category": "Peliculas",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/universalcomedy/playlist.m3u8",
    "description": "Canal de la categoría Comedy;Movies;Series: Universal Comedy (1080p). · Ref #10878"
  },
  {
    "id": "ch-2883",
    "number": 2883,
    "name": "Universal Crime (1080p)",
    "category": "Peliculas",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/universalcrime/playlist.m3u8",
    "description": "Canal de la categoría Series: Universal Crime (1080p). · Ref #10879"
  },
  {
    "id": "ch-2884",
    "number": 2884,
    "name": "Univision Tlnovelas (1080p)",
    "category": "Peliculas",
    "url": "http://45.6.4.35/TELENOVELAS/index.m3u8",
    "description": "Canal de la categoría Series: Univision Tlnovelas (1080p). · Ref #10889"
  },
  {
    "id": "ch-2885",
    "number": 2885,
    "name": "Unsolved Mysteries (720p)",
    "category": "Peliculas",
    "url": "https://d31z96rdrmwfsp.cloudfront.net/master.m3u8",
    "description": "Canal de la categoría Series: Unsolved Mysteries (720p). · Ref #10894"
  },
  {
    "id": "ch-2886",
    "number": 2886,
    "name": "Unsolved Mysteries UK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5bd05b4694d45d266bc951f2.m3u8",
    "description": "Canal de la categoría Series: Unsolved Mysteries UK. · Ref #10895"
  },
  {
    "id": "ch-2887",
    "number": 2887,
    "name": "Upin & Ipin Channel (360p)",
    "category": "Infantiles",
    "url": "https://ta-sg1.vidinfra.com/ta-sg1/68569c4d-0568-4933-83b2-f3b3bc32fe45/master.m3u8",
    "description": "Canal de la categoría Kids: Upin & Ipin Channel (360p). · Ref #10900"
  },
  {
    "id": "ch-2888",
    "number": 2888,
    "name": "UPL.TV",
    "category": "Deportes",
    "url": "http://dtv.vol.net.ua/UPL-TV/index.m3u8",
    "description": "Canal de la categoría Sports: UPL.TV. · Ref #10901"
  },
  {
    "id": "ch-2889",
    "number": 2889,
    "name": "Urban Docs (720p)",
    "category": "Investigacion",
    "url": "https://streaming.sattvgo.com.br/URBAN_DOCS/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Urban Docs (720p). · Ref #10905"
  },
  {
    "id": "ch-2890",
    "number": 2890,
    "name": "Urban Kids (720p)",
    "category": "Infantiles",
    "url": "https://streaming.sattvgo.com.br/URBAN_KIDS/playlist.m3u8",
    "description": "Canal de la categoría Kids: Urban Kids (720p). · Ref #10906"
  },
  {
    "id": "ch-2891",
    "number": 2891,
    "name": "Urbano TV (720p)",
    "category": "LatinosVariedades",
    "url": "https://59ef525c24caa.streamlock.net/tvurbano/tvurbano/playlist.m3u8",
    "description": "Canal de la categoría Music: Urbano TV (720p). · Ref #10908"
  },
  {
    "id": "ch-2892",
    "number": 2892,
    "name": "USA Network (720p)",
    "category": "Deportes",
    "url": "http://200.32.231.178/USA_NETWORK/index.m3u8",
    "description": "Canal de la categoría Comedy;Movies;Series;Sports: USA Network (720p). · Ref #10912"
  },
  {
    "id": "ch-2893",
    "number": 2893,
    "name": "USMPTV (720p)",
    "category": "Investigacion",
    "url": "http://187.102.210.46/USMP/index.m3u8",
    "description": "Canal de la categoría Culture: USMPTV (720p). · Ref #10918"
  },
  {
    "id": "ch-2894",
    "number": 2894,
    "name": "UTalca TV (1080p)",
    "category": "Investigacion",
    "url": "https://unlimited1-us.dps.live/campustv/campustv.smil/campustv/livestream1/chunks.m3u8",
    "description": "Canal de la categoría Education: UTalca TV (1080p). · Ref #10920"
  },
  {
    "id": "ch-2895",
    "number": 2895,
    "name": "V gostyakh u skazki (576p)",
    "category": "Infantiles",
    "url": "https://fs.uplink.kz/v_gostyah_u_skazki/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Kids: V gostyakh u skazki (576p). · Ref #10937"
  },
  {
    "id": "ch-2896",
    "number": 2896,
    "name": "V Series",
    "category": "Peliculas",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=1612689771",
    "description": "Canal de la categoría Series: V Series. · Ref #10938"
  },
  {
    "id": "ch-2897",
    "number": 2897,
    "name": "V Sport Golf",
    "category": "Deportes",
    "url": "https://bygeremixd.alwaysdata.net/huhu/huhusito.php?id=343931295",
    "description": "Canal de la categoría Sports: V Sport Golf. · Ref #10939"
  },
  {
    "id": "ch-2898",
    "number": 2898,
    "name": "Vallenato Internacional (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://59a564764e2b6.streamlock.net/vallenato/vallenatom/playlist.m3u8",
    "description": "Canal de la categoría Music: Vallenato Internacional (720p) [Not 24/7]. · Ref #10947"
  },
  {
    "id": "ch-2899",
    "number": 2899,
    "name": "Varzesh TV (1082p)",
    "category": "Deportes",
    "url": "https://ncdn.telewebion.ir/varzesh/live/playlist.m3u8",
    "description": "Canal de la categoría Sports: Varzesh TV (1082p). · Ref #10962"
  },
  {
    "id": "ch-2900",
    "number": 2900,
    "name": "Velvet. European Movies (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.rostelekom-tv.xyz/live/LQ3j0n7j0Kq4OQm8.m3u8",
    "description": "Canal de la categoría Family;Movies: Velvet. European Movies (1080p). · Ref #10987"
  },
  {
    "id": "ch-2901",
    "number": 2901,
    "name": "Velvet. Golden Collection (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.rostelekom-tv.xyz/live/v804qFZr0QVQ1s9Z.m3u8",
    "description": "Canal de la categoría Classic;Movies: Velvet. Golden Collection (1080p). · Ref #10988"
  },
  {
    "id": "ch-2902",
    "number": 2902,
    "name": "Velvet. Mentovskiye Serialy (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.rostelekom-tv.xyz/live/tWQ0ge9rspBQhRst.m3u8",
    "description": "Canal de la categoría Series: Velvet. Mentovskiye Serialy (1080p). · Ref #10989"
  },
  {
    "id": "ch-2903",
    "number": 2903,
    "name": "Velvet. Scary (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.rostelekom-tv.xyz/live/NImhIFLevxCbtcP-.m3u8",
    "description": "Canal de la categoría Movies: Velvet. Scary (1080p). · Ref #10990"
  },
  {
    "id": "ch-2904",
    "number": 2904,
    "name": "Velvet. Series Hits (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.rostelekom-tv.xyz/live/DeWr3Sgw1Aj2lJd0.m3u8",
    "description": "Canal de la categoría Comedy;Family;Series: Velvet. Series Hits (1080p). · Ref #10991"
  },
  {
    "id": "ch-2905",
    "number": 2905,
    "name": "Velvet. Sovetskoe Kino (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.rostelekom-tv.xyz/live/nF4sFCa49nFPHSF_.m3u8",
    "description": "Canal de la categoría Classic;Movies: Velvet. Sovetskoe Kino (1080p). · Ref #10992"
  },
  {
    "id": "ch-2906",
    "number": 2906,
    "name": "Velvet. Svaty (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.rostelekom-tv.xyz/live/HSxyMqDlSVR54UTN.m3u8",
    "description": "Canal de la categoría Family;Series: Velvet. Svaty (1080p). · Ref #10993"
  },
  {
    "id": "ch-2907",
    "number": 2907,
    "name": "Velvet. World Series (1080p)",
    "category": "Peliculas",
    "url": "https://cdn.rostelekom-tv.xyz/live/2RR44py-yGlIWQIp.m3u8",
    "description": "Canal de la categoría Comedy;Family;Series: Velvet. World Series (1080p). · Ref #10994"
  },
  {
    "id": "ch-2908",
    "number": 2908,
    "name": "Verso TV",
    "category": "Investigacion",
    "url": "https://verso.coopcom.cl/live/SHf6GLCpn4hDSpWdzaDzgX0ciU82/index.m3u8",
    "description": "Canal de la categoría Culture: Verso TV. · Ref #11009"
  },
  {
    "id": "ch-2909",
    "number": 2909,
    "name": "Vevo Latino (1080p)",
    "category": "LatinosVariedades",
    "url": "https://amg00056-amg00056c13-rakuten-es-3246.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Music: Vevo Latino (1080p). · Ref #11018"
  },
  {
    "id": "ch-2910",
    "number": 2910,
    "name": "Viafree Movies",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62f64ec9eb1045000728cad6.m3u8",
    "description": "Canal de la categoría Movies: Viafree Movies. · Ref #11031"
  },
  {
    "id": "ch-2911",
    "number": 2911,
    "name": "Viafree Movies DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62bebc3459624e00078209c3.m3u8",
    "description": "Canal de la categoría Movies: Viafree Movies DK. · Ref #11032"
  },
  {
    "id": "ch-2912",
    "number": 2912,
    "name": "Viafree Movies NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62beb44e3afd120007915d1b.m3u8",
    "description": "Canal de la categoría Movies: Viafree Movies NO. · Ref #11033"
  },
  {
    "id": "ch-2913",
    "number": 2913,
    "name": "Viasat Epic Drama Czechia",
    "category": "Peliculas",
    "url": "http://88.212.7.14/live/test_epic_drama_atk_tv/playlist.m3u8",
    "description": "Canal de la categoría Series: Viasat Epic Drama Czechia. · Ref #11039"
  },
  {
    "id": "ch-2914",
    "number": 2914,
    "name": "Viasat Epic Drama Poland (1080p)",
    "category": "Peliculas",
    "url": "http://92.114.85.87:8001/play/a00x/index.m3u8",
    "description": "Canal de la categoría Series: Viasat Epic Drama Poland (1080p). · Ref #11040"
  },
  {
    "id": "ch-2915",
    "number": 2915,
    "name": "Viasat Epic Drama Romania (576i)",
    "category": "Peliculas",
    "url": "https://rundle.tv/proxy5.php?src=https://atlantida1.aquax001.shop/epi/usergendxt1v8klq6rnd.m3u8",
    "description": "Canal de la categoría Series: Viasat Epic Drama Romania (576i). · Ref #11041"
  },
  {
    "id": "ch-2916",
    "number": 2916,
    "name": "Viasat Epic Drama Ukraine (576p)",
    "category": "Peliculas",
    "url": "http://195.189.60.253/118/index.m3u8",
    "description": "Canal de la categoría Series: Viasat Epic Drama Ukraine (576p). · Ref #11042"
  },
  {
    "id": "ch-2917",
    "number": 2917,
    "name": "Viasat Explore (Bulgaria) (1080p)",
    "category": "Investigacion",
    "url": "https://shift03.isp.bg/ViasatExplorer_HD/index.m3u8",
    "description": "Canal de la categoría Documentary: Viasat Explore (Bulgaria) (1080p). · Ref #11043"
  },
  {
    "id": "ch-2918",
    "number": 2918,
    "name": "Viasat Explore (Czech Republic)",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_viasat_explore_atk_tv/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Viasat Explore (Czech Republic). · Ref #11044"
  },
  {
    "id": "ch-2919",
    "number": 2919,
    "name": "Viasat History (Bulgaria) (1080p)",
    "category": "Investigacion",
    "url": "https://shift03.isp.bg/ViasatHistory_HD/index.m3u8",
    "description": "Canal de la categoría Documentary: Viasat History (Bulgaria) (1080p). · Ref #11047"
  },
  {
    "id": "ch-2920",
    "number": 2920,
    "name": "Viasat History (Czech Republic)",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_viasat_history_atk_tv/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Viasat History (Czech Republic). · Ref #11048"
  },
  {
    "id": "ch-2921",
    "number": 2921,
    "name": "Viasat History (Hungary)",
    "category": "Investigacion",
    "url": "http://193.33.39.108:9007/play/a00p",
    "description": "Canal de la categoría Documentary: Viasat History (Hungary). · Ref #11049"
  },
  {
    "id": "ch-2922",
    "number": 2922,
    "name": "Viasat Kino (Romania) (576i)",
    "category": "Peliculas",
    "url": "http://91.235.165.117:8001/play/a055/index.m3u8",
    "description": "Canal de la categoría Movies: Viasat Kino (Romania) (576i). · Ref #11050"
  },
  {
    "id": "ch-2923",
    "number": 2923,
    "name": "Viasat Kino (Ukraine)",
    "category": "Peliculas",
    "url": "http://138.201.201.47/playlist.php?id=viasat_kino",
    "description": "Canal de la categoría Movies: Viasat Kino (Ukraine). · Ref #11051"
  },
  {
    "id": "ch-2924",
    "number": 2924,
    "name": "Viasat Kino (Ukraine) Balkan (1080p)",
    "category": "Peliculas",
    "url": "http://176.61.157.250/TV1000/index.m3u8",
    "description": "Canal de la categoría Movies: Viasat Kino (Ukraine) Balkan (1080p). · Ref #11052"
  },
  {
    "id": "ch-2925",
    "number": 2925,
    "name": "Viasat Kino (Ukraine) Bulgaria",
    "category": "Peliculas",
    "url": "http://85.14.32.26:8800/udp/239.100.10.100:5000",
    "description": "Canal de la categoría Movies: Viasat Kino (Ukraine) Bulgaria. · Ref #11053"
  },
  {
    "id": "ch-2926",
    "number": 2926,
    "name": "Viasat Kino Action",
    "category": "Peliculas",
    "url": "http://138.201.201.47/playlist.php?id=viasat_action",
    "description": "Canal de la categoría Movies: Viasat Kino Action. · Ref #11054"
  },
  {
    "id": "ch-2927",
    "number": 2927,
    "name": "Viasat Kino Comedy",
    "category": "Peliculas",
    "url": "http://138.201.201.47/playlist.php?id=viasat_comedy",
    "description": "Canal de la categoría Comedy;Movies: Viasat Kino Comedy. · Ref #11055"
  },
  {
    "id": "ch-2928",
    "number": 2928,
    "name": "Viasat Kino World",
    "category": "Peliculas",
    "url": "http://138.201.201.47/playlist.php?id=viasat_world",
    "description": "Canal de la categoría Movies: Viasat Kino World. · Ref #11056"
  },
  {
    "id": "ch-2929",
    "number": 2929,
    "name": "Viasat Nature (Bulgaria) (1080p)",
    "category": "Investigacion",
    "url": "https://shift03.isp.bg/ViasatNature_HD/index.m3u8",
    "description": "Canal de la categoría Documentary: Viasat Nature (Bulgaria) (1080p). · Ref #11057"
  },
  {
    "id": "ch-2930",
    "number": 2930,
    "name": "Viasat Nature (Czech Republic)",
    "category": "Investigacion",
    "url": "http://88.212.15.50/live/test_viasat_nature_atk_tv/playlist.m3u8",
    "description": "Canal de la categoría Documentary: Viasat Nature (Czech Republic). · Ref #11058"
  },
  {
    "id": "ch-2931",
    "number": 2931,
    "name": "Viasat Nature (Hungary)",
    "category": "Investigacion",
    "url": "http://193.33.39.108:9000/play/a05r",
    "description": "Canal de la categoría Documentary: Viasat Nature (Hungary). · Ref #11059"
  },
  {
    "id": "ch-2932",
    "number": 2932,
    "name": "viju Explore (576p)",
    "category": "Investigacion",
    "url": "https://fs.uplink.kz/viju_explore/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Documentary: viju Explore (576p). · Ref #11074"
  },
  {
    "id": "ch-2933",
    "number": 2933,
    "name": "viju History (576p)",
    "category": "Investigacion",
    "url": "http://178.124.179.122:8080/HistoryHD/index.m3u8",
    "description": "Canal de la categoría Documentary: viju History (576p). · Ref #11075"
  },
  {
    "id": "ch-2934",
    "number": 2934,
    "name": "viju Nature (576p)",
    "category": "Investigacion",
    "url": "https://fs.uplink.kz/viju_nature/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Documentary: viju Nature (576p). · Ref #11076"
  },
  {
    "id": "ch-2935",
    "number": 2935,
    "name": "viju TV1000 (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/viju_tv1000/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: viju TV1000 (576p). · Ref #11077"
  },
  {
    "id": "ch-2936",
    "number": 2936,
    "name": "viju TV1000 action (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/viju_tv1000_action/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: viju TV1000 action (576p). · Ref #11078"
  },
  {
    "id": "ch-2937",
    "number": 2937,
    "name": "viju TV1000 russkoe (576p)",
    "category": "Peliculas",
    "url": "https://fs.uplink.kz/viju_tv1000_russkoe/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Movies: viju TV1000 russkoe (576p). · Ref #11079"
  },
  {
    "id": "ch-2938",
    "number": 2938,
    "name": "viju+ Sport (576p)",
    "category": "Deportes",
    "url": "http://31.148.5.241/Viasat_Sport/index.m3u8",
    "description": "Canal de la categoría Sports: viju+ Sport (576p). · Ref #11080"
  },
  {
    "id": "ch-2939",
    "number": 2939,
    "name": "Vinh Long TV 2 (1080p)",
    "category": "Investigacion",
    "url": "https://1011154949.vnns.net/CDN-FPT02/THVL2-HD-1080p/playlist.m3u8",
    "description": "Canal de la categoría Culture;Entertainment: Vinh Long TV 2 (1080p). · Ref #11086"
  },
  {
    "id": "ch-2940",
    "number": 2940,
    "name": "Vinh Long TV 3 (720p)",
    "category": "Peliculas",
    "url": "https://dethich.pw/thvl3/index.m3u8",
    "description": "Canal de la categoría Entertainment;Movies: Vinh Long TV 3 (720p). · Ref #11087"
  },
  {
    "id": "ch-2941",
    "number": 2941,
    "name": "Vinh Long TV 4 (720p)",
    "category": "Deportes",
    "url": "https://dethich.pw/thvl4/index.m3u8",
    "description": "Canal de la categoría Culture;Entertainment;Sports;Travel: Vinh Long TV 4 (720p). · Ref #11088"
  },
  {
    "id": "ch-2942",
    "number": 2942,
    "name": "Vinh Long TV 5 (1080p)",
    "category": "Investigacion",
    "url": "https://freem3u.xyz/api/live/play.m3u8?vid=91",
    "description": "Canal de la categoría Culture;Entertainment;Music;News: Vinh Long TV 5 (1080p). · Ref #11089"
  },
  {
    "id": "ch-2943",
    "number": 2943,
    "name": "Vinx TV (1080p)",
    "category": "Deportes",
    "url": "https://live.enfoque.media:5443/live/streams/vinxtv.m3u8",
    "description": "Canal de la categoría Sports: Vinx TV (1080p). · Ref #11091"
  },
  {
    "id": "ch-2944",
    "number": 2944,
    "name": "Vision Latina Network (1080p)",
    "category": "LatinosVariedades",
    "url": "https://cdn-cloudfront.us-east-1.prod.ingest.aws-infra.dacast.com/live/c1804a4c-ccbf-46e5-87c3-0f8d4a94d9e3/master.m3u8",
    "description": "Canal de la categoría General: Vision Latina Network (1080p). · Ref #11101"
  },
  {
    "id": "ch-2945",
    "number": 2945,
    "name": "Vital Drive",
    "category": "Deportes",
    "url": "https://autopilot.catcast.tv/content/37909/index.m3u8",
    "description": "Canal de la categoría Sports: Vital Drive. · Ref #11111"
  },
  {
    "id": "ch-2946",
    "number": 2946,
    "name": "Viva Nicaragua Canal 13 (720p)",
    "category": "LatinosVariedades",
    "url": "https://cdn.vivamediosni.com/viva_720p/index.m3u8",
    "description": "Canal de la categoría General: Viva Nicaragua Canal 13 (720p). · Ref #11116"
  },
  {
    "id": "ch-2947",
    "number": 2947,
    "name": "Viva Telenovelas (1080p)",
    "category": "Peliculas",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/viva/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Series: Viva Telenovelas (1080p). · Ref #11118"
  },
  {
    "id": "ch-2948",
    "number": 2948,
    "name": "Vive (576p)",
    "category": "Investigacion",
    "url": "http://200.59.191.177:8000/play/a0l6/index.m3u8",
    "description": "Canal de la categoría Education: Vive (576p). · Ref #11123"
  },
  {
    "id": "ch-2949",
    "number": 2949,
    "name": "VM Latino (1080p)",
    "category": "LatinosVariedades",
    "url": "http://45.163.139.42:8000/play/a03d/index.m3u8",
    "description": "Canal de la categoría Music: VM Latino (1080p). · Ref #11128"
  },
  {
    "id": "ch-2950",
    "number": 2950,
    "name": "Volleyball (1080p)",
    "category": "Deportes",
    "url": "https://fonbet.mediacdn.ru/live/volleyball/playlist.m3u8",
    "description": "Canal de la categoría Sports: Volleyball (1080p). · Ref #11142"
  },
  {
    "id": "ch-2951",
    "number": 2951,
    "name": "Vos TV (Nicaragua) (720p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "http://ott.streann.com:8080/loadbalancer/services/public/channels/59e60c4997381ef50d15c041/playlist.m3u8",
    "description": "Canal de la categoría General: Vos TV (Nicaragua) (720p) [Not 24/7]. · Ref #11145"
  },
  {
    "id": "ch-2952",
    "number": 2952,
    "name": "VTV6 (720p)",
    "category": "Deportes",
    "url": "https://dethich.pw/vtv6/index.m3u8",
    "description": "Canal de la categoría Sports: VTV6 (720p). · Ref #11171"
  },
  {
    "id": "ch-2953",
    "number": 2953,
    "name": "VTV (Honduras) (480p) [Not 24/7]",
    "category": "LatinosVariedades",
    "url": "https://d3q93l5bumjyoq.cloudfront.net/index.m3u8",
    "description": "Canal de la categoría General: VTV (Honduras) (480p) [Not 24/7]. · Ref #11177"
  },
  {
    "id": "ch-2954",
    "number": 2954,
    "name": "VTV (Indonesia) (720p)",
    "category": "Infantiles",
    "url": "https://flv.intechmedia.net/live/ch107.m3u8",
    "description": "Canal de la categoría Kids: VTV (Indonesia) (720p). · Ref #11178"
  },
  {
    "id": "ch-2955",
    "number": 2955,
    "name": "VTV (Indonesia) HD (1080p)",
    "category": "Infantiles",
    "url": "http://202.150.172.59/VTVHD/index.m3u8",
    "description": "Canal de la categoría Kids: VTV (Indonesia) HD (1080p). · Ref #11179"
  },
  {
    "id": "ch-2956",
    "number": 2956,
    "name": "VTV Plus (1080p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a1st/index.m3u8",
    "description": "Canal de la categoría Sports: VTV Plus (1080p). · Ref #11186"
  },
  {
    "id": "ch-2957",
    "number": 2957,
    "name": "Vyas Channel (576p)",
    "category": "Investigacion",
    "url": "https://playhls.media.nic.in/hls/live/vyas/vyas.m3u8",
    "description": "Canal de la categoría Education: Vyas Channel (576p). · Ref #11188"
  },
  {
    "id": "ch-2958",
    "number": 2958,
    "name": "W-Sport",
    "category": "Deportes",
    "url": "http://88.212.7.14/live/wsport_atk/index.m3u8",
    "description": "Canal de la categoría Sports: W-Sport. · Ref #11196"
  },
  {
    "id": "ch-2959",
    "number": 2959,
    "name": "Walker Texas Ranger",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-635659445b4c4700076d2ad1.m3u8",
    "description": "Canal de la categoría Series: Walker Texas Ranger. · Ref #11203"
  },
  {
    "id": "ch-2960",
    "number": 2960,
    "name": "WAPA-TV 4.2 (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://wapa.hostless.app/WAPA-TV-4-2.m3u8",
    "description": "Canal de la categoría Sports: WAPA-TV 4.2 (720p) [Not 24/7]. · Ref #11207"
  },
  {
    "id": "ch-2961",
    "number": 2961,
    "name": "Warner Channel (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/warner/index.m3u8",
    "description": "Canal de la categoría Movies: Warner Channel (1080p). · Ref #11209"
  },
  {
    "id": "ch-2962",
    "number": 2962,
    "name": "Warner Channel Brazil (720p)",
    "category": "Peliculas",
    "url": "https://streaming.sattvgo.com.br/WARNER_HD/playlist.m3u8",
    "description": "Canal de la categoría Movies: Warner Channel Brazil (720p). · Ref #11210"
  },
  {
    "id": "ch-2963",
    "number": 2963,
    "name": "Warner Channel Colombia (1080p)",
    "category": "Colombia",
    "url": "http://38.134.250.110:8000/play/a029/index.m3u8",
    "description": "Canal de la categoría Movies: Warner Channel Colombia (1080p). · Ref #11211"
  },
  {
    "id": "ch-2964",
    "number": 2964,
    "name": "Warner Channel South",
    "category": "Peliculas",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/68.m3u8",
    "description": "Canal de la categoría Movies: Warner Channel South. · Ref #11213"
  },
  {
    "id": "ch-2965",
    "number": 2965,
    "name": "Warner TV (Czech Republic)",
    "category": "Peliculas",
    "url": "http://88.212.15.50/live/warner_tv/index.m3u8",
    "description": "Canal de la categoría Movies: Warner TV (Czech Republic). · Ref #11214"
  },
  {
    "id": "ch-2966",
    "number": 2966,
    "name": "Warner TV (Romania) (576i)",
    "category": "Peliculas",
    "url": "http://91.235.165.117:8001/play/a08h/index.m3u8",
    "description": "Canal de la categoría Movies: Warner TV (Romania) (576i). · Ref #11215"
  },
  {
    "id": "ch-2967",
    "number": 2967,
    "name": "Warner TV Asia (720p)",
    "category": "Peliculas",
    "url": "https://cdn4.skygo.mn/live/disk1/Warner/HLSv3-FTA/Warner.m3u8",
    "description": "Canal de la categoría Movies: Warner TV Asia (720p). · Ref #11216"
  },
  {
    "id": "ch-2968",
    "number": 2968,
    "name": "Watch it KID! (720p)",
    "category": "Infantiles",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=2245",
    "description": "Canal de la categoría Kids: Watch it KID! (720p). · Ref #11225"
  },
  {
    "id": "ch-2969",
    "number": 2969,
    "name": "Watch it Scream! (720p)",
    "category": "Peliculas",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=2246",
    "description": "Canal de la categoría Movies: Watch it Scream! (720p). · Ref #11226"
  },
  {
    "id": "ch-2970",
    "number": 2970,
    "name": "WaterBear (1080p)",
    "category": "Investigacion",
    "url": "https://amg01415-waterbearnetwor-waterbear-samsunguk-1h0y8.amagi.tv/playlist/amg01415-waterbearnetwor-waterbear-samsunguk/playlist.m3u8",
    "description": "Canal de la categoría Documentary;Outdoor: WaterBear (1080p). · Ref #11227"
  },
  {
    "id": "ch-2971",
    "number": 2971,
    "name": "Wayanad Vision Movies (720p)",
    "category": "Peliculas",
    "url": "https://online.wayanadvision.in/hls/wvmovies.m3u8",
    "description": "Canal de la categoría Entertainment: Wayanad Vision Movies (720p). · Ref #11232"
  },
  {
    "id": "ch-2972",
    "number": 2972,
    "name": "We TV (1080p)",
    "category": "Peliculas",
    "url": "http://23.237.104.106:8080/USA_WE_TV/index.m3u8",
    "description": "Canal de la categoría Series: We TV (1080p). · Ref #11255"
  },
  {
    "id": "ch-2973",
    "number": 2973,
    "name": "WeatherSpy (Mexico) (720p)",
    "category": "LatinosVariedades",
    "url": "https://jukin-weatherspy-2-mx.samsung.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Weather: WeatherSpy (Mexico) (720p). · Ref #11260"
  },
  {
    "id": "ch-2974",
    "number": 2974,
    "name": "Wedding TV",
    "category": "Investigacion",
    "url": "https://stream.cp.ets-sistemi.it:1936/profservtv/profservtv/playlist.m3u8",
    "description": "Canal de la categoría Culture: Wedding TV. · Ref #11262"
  },
  {
    "id": "ch-2975",
    "number": 2975,
    "name": "wedotv Big Stories (1080p)",
    "category": "Investigacion",
    "url": "https://amg00735-videosolutionsa-wedobigdocs-ono-0urlz.amagi.tv/playlist/amg00735-videosolutionsa-wedobigdocs-ono/playlist.m3u8",
    "description": "Canal de la categoría Documentary: wedotv Big Stories (1080p). · Ref #11264"
  },
  {
    "id": "ch-2976",
    "number": 2976,
    "name": "Weeds & Nurse Jackie (720p)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-688a44cf5d73ec0a3f49718b.m3u8",
    "description": "Canal de la categoría Series: Weeds & Nurse Jackie (720p). · Ref #11267"
  },
  {
    "id": "ch-2977",
    "number": 2977,
    "name": "Western TV",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5e8df4bc16e34700077e77d3.m3u8",
    "description": "Canal de la categoría Classic: Western TV. · Ref #11276"
  },
  {
    "id": "ch-2978",
    "number": 2978,
    "name": "Westerns 4U (1080p)",
    "category": "Peliculas",
    "url": "http://181.224.255.210:8001/play/a0rq/index.m3u8",
    "description": "Canal de la categoría Classic: Westerns 4U (1080p). · Ref #11277"
  },
  {
    "id": "ch-2979",
    "number": 2979,
    "name": "Whiplash Cinema (480p)",
    "category": "Peliculas",
    "url": "https://cdn.whiplash.cc/whiplash-cinema/index.m3u8",
    "description": "Canal de la categoría Movies: Whiplash Cinema (480p). · Ref #11282"
  },
  {
    "id": "ch-2980",
    "number": 2980,
    "name": "Wiki TV (720p)",
    "category": "Investigacion",
    "url": "https://stream.wikitv.asia/live/ngrp:myStream_all/playlist.m3u8",
    "description": "Canal de la categoría Education: Wiki TV (720p). · Ref #11288"
  },
  {
    "id": "ch-2981",
    "number": 2981,
    "name": "Wild 'N Out",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5d48678d34ceb37d3c458a55.m3u8",
    "description": "Canal de la categoría Series: Wild 'N Out. · Ref #11289"
  },
  {
    "id": "ch-2982",
    "number": 2982,
    "name": "Wild at Heart",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-60817936fd2d70000763d2b2.m3u8",
    "description": "Canal de la categoría Series: Wild at Heart. · Ref #11290"
  },
  {
    "id": "ch-2983",
    "number": 2983,
    "name": "WildEarth (1080p)",
    "category": "Investigacion",
    "url": "https://dqga3jatxofgx.cloudfront.net/WildEarth.m3u8",
    "description": "Canal de la categoría Documentary;Education;Outdoor;Relax: WildEarth (1080p). · Ref #11292"
  },
  {
    "id": "ch-2984",
    "number": 2984,
    "name": "Wildfire",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62beb0de371e6c000775930c.m3u8",
    "description": "Canal de la categoría Series: Wildfire. · Ref #11293"
  },
  {
    "id": "ch-2985",
    "number": 2985,
    "name": "Wildfire DK",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62b9b63d3bbe9000073c0a2d.m3u8",
    "description": "Canal de la categoría Series: Wildfire DK. · Ref #11294"
  },
  {
    "id": "ch-2986",
    "number": 2986,
    "name": "Wildfire NO",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-62beb7d7fbf54600076abc7b.m3u8",
    "description": "Canal de la categoría Series: Wildfire NO. · Ref #11295"
  },
  {
    "id": "ch-2987",
    "number": 2987,
    "name": "Willow (720p)",
    "category": "Deportes",
    "url": "http://tvsen5.aynascope.net/willowhd/index.m3u8",
    "description": "Canal de la categoría Sports: Willow (720p). · Ref #11299"
  },
  {
    "id": "ch-2988",
    "number": 2988,
    "name": "Willow Sports (1080p)",
    "category": "Deportes",
    "url": "https://d36r8jifhgsk5j.cloudfront.net/Willow_TV.m3u8",
    "description": "Canal de la categoría Sports: Willow Sports (1080p). · Ref #11300"
  },
  {
    "id": "ch-2989",
    "number": 2989,
    "name": "Win Sports (1080p)",
    "category": "Deportes",
    "url": "http://138.121.15.230:9002/WIN-SPORT/index.m3u8",
    "description": "Canal de la categoría Sports: Win Sports (1080p). · Ref #11302"
  },
  {
    "id": "ch-2990",
    "number": 2990,
    "name": "Win+ Futbol (1080p)",
    "category": "Deportes",
    "url": "http://190.61.42.218:9000/play/a01s/index.m3u8",
    "description": "Canal de la categoría Sports: Win+ Futbol (1080p). · Ref #11303"
  },
  {
    "id": "ch-2991",
    "number": 2991,
    "name": "Wonder (1080p)",
    "category": "Investigacion",
    "url": "https://lds-wonder-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Science: Wonder (1080p). · Ref #11316"
  },
  {
    "id": "ch-2992",
    "number": 2992,
    "name": "World Channel (1080p)",
    "category": "Investigacion",
    "url": "https://world.lls.pbs.org/index.m3u8",
    "description": "Canal de la categoría Education: World Channel (1080p). · Ref #11320"
  },
  {
    "id": "ch-2993",
    "number": 2993,
    "name": "World Channel WGTV (1080p)",
    "category": "Investigacion",
    "url": "https://wgtvdt3.lls.pbs.org/wgtvdt3-cmaf-hls.m3u8",
    "description": "Canal de la categoría Education: World Channel WGTV (1080p). · Ref #11321"
  },
  {
    "id": "ch-2994",
    "number": 2994,
    "name": "World of Freesports (1080p)",
    "category": "Deportes",
    "url": "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: World of Freesports (1080p). · Ref #11324"
  },
  {
    "id": "ch-2995",
    "number": 2995,
    "name": "World Poker Tour (1080p)",
    "category": "Deportes",
    "url": "https://d2e00kr7m9coe4.cloudfront.net/scheduler/scheduleMaster/406.m3u8",
    "description": "Canal de la categoría Sports: World Poker Tour (1080p). · Ref #11325"
  },
  {
    "id": "ch-2996",
    "number": 2996,
    "name": "World Poker Tour Germany",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-5ad9b7aae738977e2c312132.m3u8",
    "description": "Canal de la categoría Sports: World Poker Tour Germany. · Ref #11326"
  },
  {
    "id": "ch-2997",
    "number": 2997,
    "name": "World Poker Tour Poland (1080p)",
    "category": "Deportes",
    "url": "https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/playlist.m3u8?ads.xumo_channelId=88883102",
    "description": "Canal de la categoría Sports: World Poker Tour Poland (1080p). · Ref #11327"
  },
  {
    "id": "ch-2998",
    "number": 2998,
    "name": "World Poker Tour UK (1080p)",
    "category": "Deportes",
    "url": "https://amg00477-samsungelectron-worldpokertour-samsunguk-81igb.amagi.tv/playlist/amg00477-samsungelectron-worldpokertour-samsunguk/playlist.m3u8",
    "description": "Canal de la categoría Sports: World Poker Tour UK (1080p). · Ref #11328"
  },
  {
    "id": "ch-2999",
    "number": 2999,
    "name": "World TV Guatemala (720p)",
    "category": "LatinosVariedades",
    "url": "https://183.giatvcdn.com/giatv/giatv-worldtvgt/worldtvgt/playlist.m3u8",
    "description": "Canal de la categoría General: World TV Guatemala (720p). · Ref #11330"
  },
  {
    "id": "ch-3000",
    "number": 3000,
    "name": "WPS-TV (360p)",
    "category": "Investigacion",
    "url": "https://2-fss-2.streamhoster.com/pl_120/amlst:203530-1426406/playlist.m3u8",
    "description": "Canal de la categoría Education: WPS-TV (360p). · Ref #11336"
  },
  {
    "id": "ch-3001",
    "number": 3001,
    "name": "Wu Tang Collection (720p)",
    "category": "Peliculas",
    "url": "https://dbrb49pjoymg4.cloudfront.net/10001/99991745/hls/master.m3u8?ads.xumo_channelId=99991745",
    "description": "Canal de la categoría Movies: Wu Tang Collection (720p). · Ref #11340"
  },
  {
    "id": "ch-3002",
    "number": 3002,
    "name": "XFC TV (720p)",
    "category": "Deportes",
    "url": "https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=2247",
    "description": "Canal de la categoría Sports: XFC TV (720p). · Ref #11352"
  },
  {
    "id": "ch-3003",
    "number": 3003,
    "name": "XHUNES-TDT (720p)",
    "category": "Investigacion",
    "url": "https://tv91.hostingnuclear.com:19360/xhunestv/xhunestv.m3u8",
    "description": "Canal de la categoría Education: XHUNES-TDT (720p). · Ref #11358"
  },
  {
    "id": "ch-3004",
    "number": 3004,
    "name": "XPTV US (720p)",
    "category": "Peliculas",
    "url": "https://janus.xpbroadcasting.com:8443/hls/xptvUS.m3u8",
    "description": "Canal de la categoría Series: XPTV US (720p). · Ref #11376"
  },
  {
    "id": "ch-3005",
    "number": 3005,
    "name": "Xtrema Accion",
    "category": "Peliculas",
    "url": "https://stmv6.voxtvhd.com.br/cineaccion/cineaccion/playlist.m3u8",
    "description": "Canal de la categoría Movies: Xtrema Accion. · Ref #11379"
  },
  {
    "id": "ch-3006",
    "number": 3006,
    "name": "Xtrema Cartoons",
    "category": "Infantiles",
    "url": "https://stmv6.voxtvhd.com.br/xtremacartoons/xtremacartoons/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Xtrema Cartoons. · Ref #11380"
  },
  {
    "id": "ch-3007",
    "number": 3007,
    "name": "Xtrema Cine Clasico",
    "category": "Peliculas",
    "url": "https://stmv6.voxtvhd.com.br/cineclasico/cineclasico/playlist.m3u8",
    "description": "Canal de la categoría Classic;Movies: Xtrema Cine Clasico. · Ref #11381"
  },
  {
    "id": "ch-3008",
    "number": 3008,
    "name": "Xtrema Terror",
    "category": "Peliculas",
    "url": "https://stmv6.voxtvhd.com.br/cineterror/cineterror/playlist.m3u8",
    "description": "Canal de la categoría Movies: Xtrema Terror. · Ref #11382"
  },
  {
    "id": "ch-3009",
    "number": 3009,
    "name": "Yalduti",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/yalduti/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Yalduti. · Ref #11390"
  },
  {
    "id": "ch-3010",
    "number": 3010,
    "name": "Yalduti Songs",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/yalduti_songs/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Yalduti Songs. · Ref #11391"
  },
  {
    "id": "ch-3011",
    "number": 3011,
    "name": "Yanbian Cinese Comprehensive Channel [Not 24/7]",
    "category": "Peliculas",
    "url": "https://srs.iybtv.cn/video/YBTV11/index.m3u8",
    "description": "Canal de la categoría General: Yanbian Cinese Comprehensive Channel [Not 24/7]. · Ref #11392"
  },
  {
    "id": "ch-3012",
    "number": 3012,
    "name": "Yaslyk (406p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://alpha.tv.online.tm/hls/ch002.m3u8",
    "description": "Canal de la categoría Education: Yaslyk (406p) [Not 24/7]. · Ref #11395"
  },
  {
    "id": "ch-3013",
    "number": 3013,
    "name": "Yemen Shabab Channel (576p)",
    "category": "Investigacion",
    "url": "http://edge01.cdn.omxx.net/live/ar/ye/xx/sheba/index.m3u8",
    "description": "Canal de la categoría Culture: Yemen Shabab Channel (576p). · Ref #11397"
  },
  {
    "id": "ch-3014",
    "number": 3014,
    "name": "YES",
    "category": "Deportes",
    "url": "https://customer-ujex1meek7koqd9x.cloudflarestream.com/4f0b316cdb0fbb7f8ca93860ed11d38b/manifest/video.m3u8",
    "description": "Canal de la categoría Culture;Entertainment;Sports: YES. · Ref #11400"
  },
  {
    "id": "ch-3015",
    "number": 3015,
    "name": "You Man Cartoon Channel (576p)",
    "category": "Infantiles",
    "url": "http://183.207.249.15/PLTV/4/224/3221225933/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: You Man Cartoon Channel (576p). · Ref #11412"
  },
  {
    "id": "ch-3016",
    "number": 3016,
    "name": "Yoyo",
    "category": "Infantiles",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/yoyo/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Kids: Yoyo. · Ref #11420"
  },
  {
    "id": "ch-3017",
    "number": 3017,
    "name": "Yu-Gi-Oh! (1080p)",
    "category": "Infantiles",
    "url": "https://amg01796-amg01796c19-rakuten-gb-7486.playouts.now.amagi.tv/playlist/amg01796-fastmediafast-yugioh2en-rakutengb/playlist.m3u8",
    "description": "Canal de la categoría Animation: Yu-Gi-Oh! (1080p). · Ref #11426"
  },
  {
    "id": "ch-3018",
    "number": 3018,
    "name": "ZB Cartoon (1080p)",
    "category": "Infantiles",
    "url": "https://server.zillarbarta.com/zbcatun/video.m3u8",
    "description": "Canal de la categoría Kids: ZB Cartoon (1080p). · Ref #11453"
  },
  {
    "id": "ch-3019",
    "number": 3019,
    "name": "ZB Cinema (1080p)",
    "category": "Peliculas",
    "url": "https://server.zillarbarta.com/ZBCINEMA/index.m3u8",
    "description": "Canal de la categoría Classic;Movies: ZB Cinema (1080p). · Ref #11454"
  },
  {
    "id": "ch-3020",
    "number": 3020,
    "name": "Zee Action (576p)",
    "category": "Peliculas",
    "url": "http://103.175.73.12:8080/live/270/270_0.m3u8",
    "description": "Canal de la categoría Movies: Zee Action (576p). · Ref #11465"
  },
  {
    "id": "ch-3021",
    "number": 3021,
    "name": "Zee Cine Classic (1080p)",
    "category": "Peliculas",
    "url": "https://amg00862-amg00862c8-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c8-amgplt0173/playlist.m3u8",
    "description": "Canal de la categoría Classic: Zee Cine Classic (1080p). · Ref #11470"
  },
  {
    "id": "ch-3022",
    "number": 3022,
    "name": "Zee Cinema HD (1080p)",
    "category": "Peliculas",
    "url": "https://j6nfugukcl.gpcdn.net/tile_5/master.m3u8",
    "description": "Canal de la categoría Movies: Zee Cinema HD (1080p). · Ref #11471"
  },
  {
    "id": "ch-3023",
    "number": 3023,
    "name": "Zee South Flix (1080p)",
    "category": "Peliculas",
    "url": "https://amg00862-amg00862c9-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c9-amgplt0173/playlist.m3u8",
    "description": "Canal de la categoría Movies: Zee South Flix (1080p). · Ref #11487"
  },
  {
    "id": "ch-3024",
    "number": 3024,
    "name": "zenith (1080p)",
    "category": "Investigacion",
    "url": "https://live.azenagroup.com/zenith/index.ll.m3u8",
    "description": "Canal de la categoría Culture;General: zenith (1080p). · Ref #11494"
  },
  {
    "id": "ch-3025",
    "number": 3025,
    "name": "Zhejiang Children's Channel",
    "category": "Infantiles",
    "url": "rtmp://splay-qukan.cztv.com/live/1792055184232041?auth_key=1886663369-8067bfcb3c684fe98dc7e8ab4b018582-0-3adb461e15e39f56e7a75b9b7f80377d",
    "description": "Canal de la categoría Kids: Zhejiang Children's Channel. · Ref #11497"
  },
  {
    "id": "ch-3026",
    "number": 3026,
    "name": "Zhejiang Education Technology Channel",
    "category": "Investigacion",
    "url": "rtmp://splay-qukan.cztv.com/live/1792059848292249?auth_key=1886667907-3d9b01248b784f0dad521e451a627376-0-810b24f67775043e86a4337d9660392c",
    "description": "Canal de la categoría Education: Zhejiang Education Technology Channel. · Ref #11499"
  },
  {
    "id": "ch-3027",
    "number": 3027,
    "name": "ZillarBarta News (720p)",
    "category": "Peliculas",
    "url": "https://server.zillarbarta.com/zillarbarta/index.m3u8",
    "description": "Canal de la categoría Classic;News: ZillarBarta News (720p). · Ref #11506"
  },
  {
    "id": "ch-3028",
    "number": 3028,
    "name": "Zoom (Colombia) (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/ZOOM/index.m3u8",
    "description": "Canal de la categoría Education: Zoom (Colombia) (1080p). · Ref #11521"
  },
  {
    "id": "ch-3029",
    "number": 3029,
    "name": "ZooMoo (1080p)",
    "category": "Infantiles",
    "url": "https://zoomoo-samsungau.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Kids: ZooMoo (1080p). · Ref #11524"
  }
];

const MequePlayer = (() => {
  let currentIndex = 0;
  let activeCategory = "Todos";
  let hlsInstance = null;

  const getVideoEl = () => document.getElementById("tv-video");
  const getListEl = () => document.getElementById("channel-list");
  const getTitleEl = () => document.getElementById("now-playing-title");
  const getDescEl = () => document.getElementById("now-playing-desc");
  const getBadgeEl = () => document.getElementById("now-playing-number");

  function getFilteredChannels() {
    if (activeCategory === "Todos") return MEQUE_CHANNELS;
    return MEQUE_CHANNELS.filter((ch) => ch.category === activeCategory);
  }

  function playStream(url) {
    const video = getVideoEl();
    if (!video || !url) return;

    if (hlsInstance) {
      hlsInstance.destroy();
      hlsInstance = null;
    }

    const isHls = /\.m3u8(?:$|[?#])/i.test(url);
    if (isHls && window.Hls && window.Hls.isSupported()) {
      hlsInstance = new window.Hls({ enableWorker: true });
      hlsInstance.loadSource(url);
      hlsInstance.attachMedia(video);
      hlsInstance.on(window.Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
    } else if (isHls && video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = url;
      video.play().catch(() => {});
    } else {
      video.src = url;
      video.play().catch(() => {});
    }
  }

  function selectChannelByIndex(index, filtered = getFilteredChannels()) {
    if (!filtered.length) return;
    currentIndex = ((index % filtered.length) + filtered.length) % filtered.length;
    const channel = filtered[currentIndex];

    if (getTitleEl()) getTitleEl().textContent = channel.name;
    if (getDescEl()) getDescEl().textContent = channel.description || "";
    if (getBadgeEl()) getBadgeEl().textContent = `CH ${String(channel.number).padStart(2, "0")}`;

    playStream(channel.url);
    renderChannels();
    if (window.MequeRemote) {
      window.MequeRemote.syncFocusToActiveChannel();
    }
  }

  function nextChannel() {
    const filtered = getFilteredChannels();
    selectChannelByIndex(currentIndex + 1, filtered);
  }

  function prevChannel() {
    const filtered = getFilteredChannels();
    selectChannelByIndex(currentIndex - 1, filtered);
  }

  function setCategory(category) {
    activeCategory = category;
    currentIndex = 0;
    renderCategories();
    renderChannels();
    const filtered = getFilteredChannels();
    if (filtered.length) selectChannelByIndex(0, filtered);
  }

  function renderCategories() {
    const container = document.getElementById("category-bar");
    if (!container) return;

    const categories = ["Todos", ...new Set(MEQUE_CHANNELS.map((c) => c.category))];
    container.innerHTML = "";

    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `focusable category-btn ${cat === activeCategory ? "active" : ""}`;
      btn.textContent = cat;
      btn.dataset.category = cat;
      btn.addEventListener("click", () => setCategory(cat));
      container.appendChild(btn);
    });
  }

  function renderChannels() {
    const list = getListEl();
    if (!list) return;

    const filtered = getFilteredChannels();
    list.innerHTML = "";

    filtered.forEach((channel, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `focusable channel-card ${idx === currentIndex ? "playing" : ""}`;
      card.dataset.index = String(idx);

      const logo = document.createElement("img");
      logo.src = channel.logo;
      logo.alt = channel.name;
      logo.className = "channel-logo";
      logo.loading = "lazy";

      const meta = document.createElement("div");
      meta.className = "channel-meta";

      const num = document.createElement("span");
      num.className = "channel-num";
      num.textContent = `CH ${String(channel.number).padStart(2, "0")}`;

      const title = document.createElement("strong");
      title.className = "channel-name";
      title.textContent = channel.name;

      const cat = document.createElement("span");
      cat.className = "channel-cat";
      cat.textContent = channel.category;

      meta.append(num, title, cat);
      card.append(logo, meta);
      card.addEventListener("click", () => selectChannelByIndex(idx, filtered));
      list.appendChild(card);
    });
  }

  function init() {
    renderCategories();
    renderChannels();
    const filtered = getFilteredChannels();
    if (filtered.length) selectChannelByIndex(0, filtered);
  }

  return {
    init,
    selectChannelByIndex,
    nextChannel,
    prevChannel,
    setCategory,
    getFilteredChannels
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  MequePlayer.init();
});
