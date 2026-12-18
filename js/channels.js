// Lista curada MEQUE TV — Español / Subtitulado (Colombia · Deportes · Infantiles · Investigación · Películas · Series · Novelas · Música)
const MEQUE_CHANNELS = [

  // ═══════════════════════════════════════════════════════════════
  // 🇨🇴 COLOMBIA (prioridad máxima)
  // ═══════════════════════════════════════════════════════════════
  {
    "id": "ch-211",
    "number": 211,
    "name": "ATV Colombia",
    "category": "Colombia",
    "url": "https://movil.ejeserver.com/live/atvcol.m3u8",
    "description": "Canal de la categoría General: ATV Colombia. · Ref #975"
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
    "id": "ch-432",
    "number": 432,
    "name": "Canal 12 Valledupar (1080p)",
    "category": "Colombia",
    "url": "http://181.78.8.199:8000/play/a0e4/index.m3u8",
    "description": "Canal de la categoría General: Canal 12 Valledupar (1080p). · Ref #1778"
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
    "id": "ch-446",
    "number": 446,
    "name": "Canal RCN (1080p)",
    "category": "Colombia",
    "url": "http://38.134.250.110:8000/play/a00i/index.m3u8",
    "description": "Canal de la categoría General: Canal RCN (1080p). · Ref #1905"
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
    "id": "ch-641",
    "number": 641,
    "name": "Citytv Bogota (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/CITY-TV/index.m3u8",
    "description": "Canal de la categoría General: Citytv Bogota (1080p). · Ref #2436"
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
    "id": "ch-892",
    "number": 892,
    "name": "E! Latin America Colombia (1080p)",
    "category": "Colombia",
    "url": "http://38.134.250.110:8000/play/a00x/index.m3u8",
    "description": "Canal de la categoría Entertainment;News: E! Latin America Colombia (1080p). · Ref #3185"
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
    "id": "ch-2375",
    "number": 2375,
    "name": "Senal Colombia (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/SENAL-COLOMBIA/index.m3u8",
    "description": "Canal de la categoría General: Senal Colombia (1080p). · Ref #8623"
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
    "id": "ch-2610",
    "number": 2610,
    "name": "TDI Colombia (1080p)",
    "category": "Colombia",
    "url": "https://live.amelbatv.co:81/tdicolombiatv/index.m3u8",
    "description": "Canal de la categoría General: TDI Colombia (1080p). · Ref #9404"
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
    "id": "ch-2644",
    "number": 2644,
    "name": "Telepacifico (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/TELEPACIFICO/index.m3u8",
    "description": "Canal de la categoría General: Telepacifico (1080p). · Ref #9599"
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
    "id": "ch-2754",
    "number": 2754,
    "name": "Trece (Colombia) (1080p)",
    "category": "Colombia",
    "url": "http://190.60.46.228:8888/play/a030/index.m3u8",
    "description": "Canal de la categoría General: Trece (Colombia) (1080p). · Ref #10043"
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
    "id": "ch-3028",
    "number": 3028,
    "name": "Zoom (Colombia) (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/ZOOM/index.m3u8",
    "description": "Canal de la categoría Education: Zoom (Colombia) (1080p). · Ref #11521"
  },

  // ═══════════════════════════════════════════════════════════════
  // ⚽ DEPORTES (Win Sports · ESPN · DSports · Fox Sports)
  // ═══════════════════════════════════════════════════════════════
  {
    "id": "ch-252",
    "number": 252,
    "name": "AyM Sports (1080p)",
    "category": "Deportes",
    "url": "http://168.196.127.137:6001/play/a06v/index.m3u8",
    "description": "Canal de la categoría Sports: AyM Sports (1080p). · Ref #1065"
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
    "id": "ch-345",
    "number": 345,
    "name": "Bicolor+ (720p)",
    "category": "Deportes",
    "url": "https://live-evg10.tv360.bitel.com.pe/bitel/bicolorfree_abr/playlist.m3u8",
    "description": "Canal de la categoría Sports: Bicolor+ (720p). · Ref #1401"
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
    "id": "ch-532",
    "number": 532,
    "name": "CDN Deportes (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "https://hls.tvabierta.net/hls/036.m3u8",
    "description": "Canal de la categoría Sports: CDN Deportes (720p) [Not 24/7]. · Ref #2169"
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
    "id": "ch-753",
    "number": 753,
    "name": "DeporTV (1080p)",
    "category": "Deportes",
    "url": "http://158.172.155.130:8000/play/a09y/index.m3u8",
    "description": "Canal de la categoría Sports: DeporTV (1080p). · Ref #2891"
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
    "id": "ch-917",
    "number": 917,
    "name": "El Canal del Futbol (576p)",
    "category": "Deportes",
    "url": "http://186.33.57.100:8000/play/a2bk/index.m3u8",
    "description": "Canal de la categoría Sports: El Canal del Futbol (576p). · Ref #3251"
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
    "id": "ch-942",
    "number": 942,
    "name": "ESPN 2 Latin America Colombia (1080p)",
    "category": "Deportes",
    "url": "http://38.211.118.56:50002/play/a0fa/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN 2 Latin America Colombia (1080p). · Ref #3386"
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
    "id": "ch-1098",
    "number": 1098,
    "name": "Fox Deportes (720p)",
    "category": "Deportes",
    "url": "https://live-manifest.production-public.tubi.io/live/d906efca-1302-4e29-b0d9-9a1d7a305d69/playlist.m3u8",
    "description": "Canal de la categoría Sports: Fox Deportes (720p). · Ref #3797"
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
    "id": "ch-1146",
    "number": 1146,
    "name": "Golazo Network (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-63a0e33a45264d000850ed7e.m3u8",
    "description": "Canal de la categoría Sports: Golazo Network (720p). · Ref #4013"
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
    "id": "ch-1604",
    "number": 1604,
    "name": "Monterrico TV",
    "category": "Deportes",
    "url": "https://h.jcp.live.opencaster.com/play_src/index.m3u8",
    "description": "Canal de la categoría Sports: Monterrico TV. · Ref #5885"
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
    "id": "ch-1875",
    "number": 1875,
    "name": "Ovacion TV (720p) [Not 24/7]",
    "category": "Deportes",
    "url": "http://cdn2.ujjina.com:1935/iptvovacion1/liveovacion1tv/playlist.m3u8",
    "description": "Canal de la categoría Sports: Ovacion TV (720p) [Not 24/7]. · Ref #6878"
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

  // ═══════════════════════════════════════════════════════════════
  // 🧒 INFANTILES (Plim Plim · Discovery Kids · BabyTV · Nick · Disney)
  // ═══════════════════════════════════════════════════════════════
  {
    "id": "ch-20",
    "number": 20,
    "name": "13 Kids (1080p)",
    "category": "Infantiles",
    "url": "https://origin.dpsgo.com/ssai/event/LhHrVtyeQkKZ-Ye_xEU75g/master.m3u8",
    "description": "Canal de la categoría Kids: 13 Kids (1080p). · Ref #112"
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
    "id": "ch-63",
    "number": 63,
    "name": "ADN TV+ (720p)",
    "category": "Infantiles",
    "url": "https://d3b73b34o7cvkq.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-gz2sgqzp076kf/adn.m3u8",
    "description": "Canal de la categoría Animation: ADN TV+ (720p). · Ref #368"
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
    "id": "ch-356",
    "number": 356,
    "name": "Bob Esponja (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f1aca0b4e448e00075e7c5e.m3u8",
    "description": "Canal de la categoría Kids: Bob Esponja (720p). · Ref #1475"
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
    "id": "ch-380",
    "number": 380,
    "name": "Botflix Kids (1080p)",
    "category": "Infantiles",
    "url": "https://hls.botflix.tv/kids/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Botflix Kids (1080p). · Ref #1521"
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
    "id": "ch-494",
    "number": 494,
    "name": "Cartoon Network Latin America South Pacific (1080p)",
    "category": "Infantiles",
    "url": "https://cdnbarinas.tvzamora.com/cartoon_network/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Latin America South Pacific (1080p). · Ref #2025"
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
    "id": "ch-642",
    "number": 642,
    "name": "Clan (1080p)",
    "category": "Infantiles",
    "url": "https://lge-lgla2.otteravision.com/lge/lgcla/lgcla.m3u8",
    "description": "Canal de la categoría Kids;Public: Clan (1080p). · Ref #2447"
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
    "id": "ch-787",
    "number": 787,
    "name": "Discovery Kids Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://181.224.200.5:2277/play/a00o/index.m3u8",
    "description": "Canal de la categoría Kids: Discovery Kids Latin America (1080p). · Ref #2973"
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
    "id": "ch-809",
    "number": 809,
    "name": "Disney Channel Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://15.204.246.24:8080/DisneyHD/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Channel Latin America (1080p). · Ref #2999"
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
    "id": "ch-816",
    "number": 816,
    "name": "Disney Jr. Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://190.14.10.19:16000/play/a02d/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Jr. Latin America (1080p). · Ref #3007"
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
    "id": "ch-870",
    "number": 870,
    "name": "Drake & Josh",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-65a67c494a10d800085cab06.m3u8",
    "description": "Canal de la categoría Kids: Drake & Josh. · Ref #3113"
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
    "id": "ch-918",
    "number": 918,
    "name": "El Chavo TV (720p)",
    "category": "Infantiles",
    "url": "https://183.giatvcdn.com/giatvplayout7/giatv-211465/playlist.m3u8",
    "description": "Canal de la categoría Kids: El Chavo TV (720p). · Ref #3254"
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
    "id": "ch-1275",
    "number": 1275,
    "name": "iCarly",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-620ff46e0a576e0007dc2f89.m3u8",
    "description": "Canal de la categoría Series: iCarly. · Ref #4462"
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
    "id": "ch-1441",
    "number": 1441,
    "name": "Las Tortugas Ninja (720p)",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-63dd5d7a4e83e700088fbca8.m3u8",
    "description": "Canal de la categoría Animation: Las Tortugas Ninja (720p). · Ref #5207"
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
    "id": "ch-1678",
    "number": 1678,
    "name": "Naruto en espanol",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ee92e72fb286e0007285fec.m3u8",
    "description": "Canal de la categoría Animation: Naruto en espanol. · Ref #6153"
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
    "id": "ch-1780",
    "number": 1780,
    "name": "Nickelodeon en espanol",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5d8d08395f39465da6fb3ec4.m3u8",
    "description": "Canal de la categoría Kids: Nickelodeon en espanol. · Ref #6447"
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
    "id": "ch-1828",
    "number": 1828,
    "name": "O Reino Infantil",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5f5c216df68f920007888315.m3u8",
    "description": "Canal de la categoría Kids: O Reino Infantil. · Ref #6658"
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
    "id": "ch-1881",
    "number": 1881,
    "name": "Pakapaka (1080p)",
    "category": "Infantiles",
    "url": "http://138.59.227.20:8000/play/a05t/index.m3u8",
    "description": "Canal de la categoría Kids: Pakapaka (1080p). · Ref #6900"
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
    "id": "ch-1912",
    "number": 1912,
    "name": "Peques TV (720p)",
    "category": "Infantiles",
    "url": "https://live-evg7.tv360.bitel.com.pe/bitel/pequestv/playlist.m3u8",
    "description": "Canal de la categoría Kids: Peques TV (720p). · Ref #7024"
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
    "id": "ch-2080",
    "number": 2080,
    "name": "Pluto TV Junior LatAm",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5dcde2ac4bc6c500094ab45b.m3u8",
    "description": "Canal de la categoría Kids: Pluto TV Junior LatAm. · Ref #7277"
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
    "id": "ch-2339",
    "number": 2339,
    "name": "Rugrats",
    "category": "Infantiles",
    "url": "https://jmp2.uk/plu-5ea7215005d66d0007e8128a.m3u8",
    "description": "Canal de la categoría Kids: Rugrats. · Ref #8374"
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
    "id": "ch-2646",
    "number": 2646,
    "name": "Teletubbies (720p)",
    "category": "Infantiles",
    "url": "https://dv8lsrd8fecw9.cloudfront.net/master.m3u8",
    "description": "Canal de la categoría Kids: Teletubbies (720p). · Ref #9633"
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
    "id": "ch-2736",
    "number": 2736,
    "name": "Tooncast (1080p)",
    "category": "Infantiles",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/69.m3u8",
    "description": "Canal de la categoría Animation;Kids: Tooncast (1080p). · Ref #9950"
  },
  {
    "id": "ch-3006",
    "number": 3006,
    "name": "Xtrema Cartoons",
    "category": "Infantiles",
    "url": "https://stmv6.voxtvhd.com.br/xtremacartoons/xtremacartoons/playlist.m3u8",
    "description": "Canal de la categoría Animation;Kids: Xtrema Cartoons. · Ref #11380"
  },

  // ═══════════════════════════════════════════════════════════════
  // 🔬 INVESTIGACIÓN / TECNOLOGÍA (Paquete Discovery + NatGeo + History)
  // ═══════════════════════════════════════════════════════════════
  {
    "id": "ch-143",
    "number": 143,
    "name": "Animal Planet Latin America HD (1080p)",
    "category": "Investigacion",
    "url": "https://cdnbarinas.tvzamora.com/animal_planet/index.m3u8",
    "description": "Canal de la categoría Documentary: Animal Planet Latin America HD (1080p). · Ref #737"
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
    "id": "ch-678",
    "number": 678,
    "name": "Cosmos TV (720p)",
    "category": "Investigacion",
    "url": "https://video.hostingcaaguazu.com:19360/cosmostv/cosmostv.m3u8",
    "description": "Canal de la categoría Science: Cosmos TV (720p). · Ref #2634"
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
    "id": "ch-780",
    "number": 780,
    "name": "Discovery Channel Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://45.171.64.30:6060/play/a032/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery Channel Latin America (1080p). · Ref #2966"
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
    "id": "ch-791",
    "number": 791,
    "name": "Discovery Science Latin America (1080p)",
    "category": "Investigacion",
    "url": "https://cdnbarinas.tvzamora.com/dscience/index.m3u8",
    "description": "Canal de la categoría Science: Discovery Science Latin America (1080p). · Ref #2977"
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
    "id": "ch-797",
    "number": 797,
    "name": "Discovery World (1080p)",
    "category": "Investigacion",
    "url": "http://168.196.127.137:6001/play/a097/index.m3u8",
    "description": "Canal de la categoría Entertainment: Discovery World (1080p). · Ref #2985"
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
    "id": "ch-1009",
    "number": 1009,
    "name": "EXC TV (720p) [Not 24/7]",
    "category": "Investigacion",
    "url": "https://vcp.myplaytv.com/explosioncreativa/explosioncreativa/playlist.m3u8",
    "description": "Canal de la categoría Science: EXC TV (720p) [Not 24/7]. · Ref #3541"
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
    "id": "ch-1242",
    "number": 1242,
    "name": "History Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://15.204.246.24:8080/HistoryHD/index.m3u8",
    "description": "Canal de la categoría Documentary: History Latin America (1080p). · Ref #4291"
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
    "id": "ch-1595",
    "number": 1595,
    "name": "Misterios sin resolver",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f610042272f68000867685b.m3u8",
    "description": "Canal de la categoría Series: Misterios sin resolver. · Ref #5832"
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
    "id": "ch-1957",
    "number": 1957,
    "name": "Pluto TV Animales",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-600ae6a78d801e0007117d21.m3u8",
    "description": "Canal de la categoría Documentary: Pluto TV Animales. · Ref #7125"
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
    "id": "ch-2110",
    "number": 2110,
    "name": "Pluto TV Naturaleza",
    "category": "Investigacion",
    "url": "https://jmp2.uk/plu-5dd85eac039bba0009e86d1d.m3u8",
    "description": "Canal de la categoría Documentary;Outdoor: Pluto TV Naturaleza. · Ref #7314"
  },

  // ═══════════════════════════════════════════════════════════════
  // 🎬 PELÍCULAS (HBO · Cinemax · AMC · AXN · Star · Warner · Cine Latino)
  // ═══════════════════════════════════════════════════════════════
  {
    "id": "ch-115",
    "number": 115,
    "name": "AMC en Espanol (1080p)",
    "category": "Peliculas",
    "url": "https://amc-amcespanol-1-us.vizio.wurl.tv/playlist.m3u8",
    "description": "Canal de la categoría Entertainment: AMC en Espanol (1080p). · Ref #648"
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
    "id": "ch-575",
    "number": 575,
    "name": "Cine Hispano (1080p)",
    "category": "Peliculas",
    "url": "http://bantel-cdn1.iptvperu.tv:1935/btnscrtn/cinehispano.stream/playlist.m3u8",
    "description": "Canal de la categoría Movies: Cine Hispano (1080p). · Ref #2336"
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
    "id": "ch-585",
    "number": 585,
    "name": "Cine Sony (720p)",
    "category": "Peliculas",
    "url": "http://186.148.196.82:8001/play/a0a4",
    "description": "Canal de la categoría Movies: Cine Sony (720p). · Ref #2346"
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
    "id": "ch-596",
    "number": 596,
    "name": "Cinecanal (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.246.24:8080/CinecanalHD/index.m3u8",
    "description": "Canal de la categoría Movies: Cinecanal (1080p). · Ref #2357"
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
    "id": "ch-1047",
    "number": 1047,
    "name": "Filmax (576p)",
    "category": "Peliculas",
    "url": "https://s3.ideationtec.live/Filmax/Filmax.m3u8",
    "description": "Canal de la categoría Movies: Filmax (576p). · Ref #3660"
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
    "id": "ch-1208",
    "number": 1208,
    "name": "HBO Latin America (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/hbohd/index.m3u8",
    "description": "Canal de la categoría Movies: HBO Latin America (1080p). · Ref #4199"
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
    "id": "ch-1213",
    "number": 1213,
    "name": "HBO Pop Latin America (1080p)",
    "category": "Peliculas",
    "url": "https://cdnbarinas.tvzamora.com/hbopop/index.m3u8",
    "description": "Canal de la categoría Comedy: HBO Pop Latin America (1080p). · Ref #4204"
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
    "id": "ch-1552",
    "number": 1552,
    "name": "Mega Cine TV (1080p)",
    "category": "Peliculas",
    "url": "https://cnn.hostlagarto.com/megacinetv/playlist.m3u8",
    "description": "Canal de la categoría Movies: Mega Cine TV (1080p). · Ref #5685"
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
    "id": "ch-1668",
    "number": 1668,
    "name": "MyTime Movie Network (Spain) (1080p)",
    "category": "Peliculas",
    "url": "https://appletree-mytimespain-rakuten.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Movies: MyTime Movie Network (Spain) (1080p). · Ref #6119"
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
    "id": "ch-1984",
    "number": 1984,
    "name": "Pluto TV Cine Comedia (United States)",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f513564e4622a0007c578c0.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Comedia (United States). · Ref #7157"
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
    "id": "ch-1998",
    "number": 1998,
    "name": "Pluto TV Cine Romance",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f171f988ab9780007fa95ea.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Cine Romance. · Ref #7171"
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
    "id": "ch-2146",
    "number": 2146,
    "name": "Pluto TV Sci-Fi LatAm",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5f2817d3d7573a00080f9175.m3u8",
    "description": "Canal de la categoría Movies;Series: Pluto TV Sci-Fi LatAm. · Ref #7358"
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
    "id": "ch-2220",
    "number": 2220,
    "name": "Pluto TV Western ES",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6385e82900ab2e000768a058.m3u8",
    "description": "Canal de la categoría Movies: Pluto TV Western ES. · Ref #7438"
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
    "id": "ch-2537",
    "number": 2537,
    "name": "Star Channel Latin America (1080p)",
    "category": "Peliculas",
    "url": "http://15.204.246.24:8080/STARCHANNELHD/index.m3u8",
    "description": "Canal de la categoría Movies;Series: Star Channel Latin America (1080p). · Ref #9047"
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
    "id": "ch-3005",
    "number": 3005,
    "name": "Xtrema Accion",
    "category": "Peliculas",
    "url": "https://stmv6.voxtvhd.com.br/cineaccion/cineaccion/playlist.m3u8",
    "description": "Canal de la categoría Movies: Xtrema Accion. · Ref #11379"
  },
  {
    "id": "ch-3008",
    "number": 3008,
    "name": "Xtrema Terror",
    "category": "Peliculas",
    "url": "https://stmv6.voxtvhd.com.br/cineterror/cineterror/playlist.m3u8",
    "description": "Canal de la categoría Movies: Xtrema Terror. · Ref #11382"
  },

  // ═══════════════════════════════════════════════════════════════
  // 📺 SERIES & NOVELAS (Tlnovelas · TNT · AMC Series · Lifetime)
  // ═══════════════════════════════════════════════════════════════
  {
    "id": "ch-56",
    "number": 56,
    "name": "Acapulco Shore",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-61a52615cbef2500072876e2.m3u8",
    "description": "Canal de la categoría Series: Acapulco Shore. · Ref #325"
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
    "id": "ch-209",
    "number": 209,
    "name": "Atreseries Internacional (1080i)",
    "category": "Peliculas",
    "url": "http://45.5.117.57:8999/play/a0gk/index.m3u8",
    "description": "Canal de la categoría Series: Atreseries Internacional (1080i). · Ref #965"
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
    "id": "ch-512",
    "number": 512,
    "name": "CBS en espanol",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-668c5cb4f01dbe0008dd4082.m3u8",
    "description": "Canal de la categoría Entertainment: CBS en espanol. · Ref #2103"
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
    "id": "ch-700",
    "number": 700,
    "name": "CSI: Miami en espanol",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-632b5950b515b000079e6b81.m3u8",
    "description": "Canal de la categoría Entertainment: CSI: Miami en espanol. · Ref #2686"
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
    "id": "ch-1434",
    "number": 1434,
    "name": "La Rosa de Guadalupe (360p)",
    "category": "Peliculas",
    "url": "https://app.viloud.tv/hls/channel/9c88161fe675b59d4b008c776f033960.m3u8",
    "description": "Canal de la categoría Series: La Rosa de Guadalupe (360p). · Ref #5156"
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
    "id": "ch-1648",
    "number": 1648,
    "name": "MTV en Espanol",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-5cf96d351652631e36d4331f.m3u8",
    "description": "Canal de la categoría Entertainment: MTV en Espanol. · Ref #6005"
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
    "id": "ch-2102",
    "number": 2102,
    "name": "Pluto TV Minuto Para Ganar",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-5e46e64dc73db400094b5f0b.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Minuto Para Ganar. · Ref #7302"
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
    "id": "ch-2121",
    "number": 2121,
    "name": "Pluto TV Novelas de Venezuela",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6474a86917f5e100089a0c1c.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Novelas de Venezuela. · Ref #7325"
  },
  {
    "id": "ch-2129",
    "number": 2129,
    "name": "Pluto TV Dramas Coreanos",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-6185a9a88b2ce30007de5128.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Dramas Coreanos. · Ref #7214"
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
    "id": "ch-2199",
    "number": 2199,
    "name": "Pluto TV Telenovelas Clasicas",
    "category": "Peliculas",
    "url": "https://jmp2.uk/plu-662a69daa0a74e00087a1c72.m3u8",
    "description": "Canal de la categoría Series: Pluto TV Telenovelas Clasicas. · Ref #7413"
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
    "id": "ch-2718",
    "number": 2718,
    "name": "TNT Novelas (1080p)",
    "category": "Peliculas",
    "url": "http://158.172.155.130:8000/play/a0at/index.m3u8",
    "description": "Canal de la categoría Series: TNT Novelas (1080p). · Ref #9918"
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
    "id": "ch-2728",
    "number": 2728,
    "name": "Todo Novelas (1080p)",
    "category": "Peliculas",
    "url": "https://dtsszjrztq9ti.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-yshah5p4v45g1/ToDoNovelas_ES.m3u8",
    "description": "Canal de la categoría Series: Todo Novelas (1080p). · Ref #9934"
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
    "id": "ch-2947",
    "number": 2947,
    "name": "Viva Telenovelas (1080p)",
    "category": "Peliculas",
    "url": "https://r.il.cdn-redge.media/livehls/oil/freetv/live/viva/live.livx/playlist.m3u8",
    "description": "Canal de la categoría Series: Viva Telenovelas (1080p). · Ref #11118"
  },

  // ═══════════════════════════════════════════════════════════════
  // 🎵 MÚSICA (Bandamax · Cumbia · Salsa · Reggaetón · Vallenato · MTV Flow)
  // ═══════════════════════════════════════════════════════════════
  {
    "id": "ch-281",
    "number": 281,
    "name": "Bandamax (1080p)",
    "category": "LatinosVariedades",
    "url": "http://181.78.106.127:5000/play/ca064/index.m3u8",
    "description": "Canal de la categoría Music: Bandamax (1080p). · Ref #1138"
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
    "id": "ch-714",
    "number": 714,
    "name": "Cumbia Mix (720p)",
    "category": "LatinosVariedades",
    "url": "https://cloud.tvomix.com/CUMBIAMIX/index.m3u8",
    "description": "Canal de la categoría Music: Cumbia Mix (720p). · Ref #2723"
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
    "id": "ch-1562",
    "number": 1562,
    "name": "Memorias TV Tropical (1080p)",
    "category": "LatinosVariedades",
    "url": "http://190.60.41.52:25000/play/a055/index.m3u8",
    "description": "Canal de la categoría Music: Memorias TV Tropical (1080p). · Ref #5714"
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
    "id": "ch-1649",
    "number": 1649,
    "name": "MTV Flow Latino (720p)",
    "category": "LatinosVariedades",
    "url": "https://jmp2.uk/plu-5d3609cd6a6c78d7672f2a81.m3u8",
    "description": "Canal de la categoría Music: MTV Flow Latino (720p). · Ref #6009"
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
    "id": "ch-2579",
    "number": 2579,
    "name": "Super Q Panama (1080p)",
    "category": "LatinosVariedades",
    "url": "https://vcp8.myplaytv.com:1936/superq/superq/playlist.m3u8",
    "description": "Canal de la categoría Music: Super Q Panama (1080p). · Ref #9205"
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
    "id": "ch-2749",
    "number": 2749,
    "name": "Trace Latina (1080p)",
    "category": "LatinosVariedades",
    "url": "https://channels.trace.plus/Traceprod/LATINA_hd/index.m3u8",
    "description": "Canal de la categoría Music: Trace Latina (1080p). · Ref #10003"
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
    "id": "ch-2760",
    "number": 2760,
    "name": "Tropicalia 93.9 FM",
    "category": "LatinosVariedades",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/67.m3u8",
    "description": "Canal de la categoría Music: Tropicalia 93.9 FM. · Ref #10064"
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
    "id": "ch-2891",
    "number": 2891,
    "name": "Urbano TV (720p)",
    "category": "LatinosVariedades",
    "url": "https://59ef525c24caa.streamlock.net/tvurbano/tvurbano/playlist.m3u8",
    "description": "Canal de la categoría Music: Urbano TV (720p). · Ref #10908"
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
    "id": "ch-2909",
    "number": 2909,
    "name": "Vevo Latino (1080p)",
    "category": "LatinosVariedades",
    "url": "https://amg00056-amg00056c13-rakuten-es-3246.playouts.now.amagi.tv/playlist.m3u8",
    "description": "Canal de la categoría Music: Vevo Latino (1080p). · Ref #11018"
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
    "id": "ch-2949",
    "number": 2949,
    "name": "VM Latino (1080p)",
    "category": "LatinosVariedades",
    "url": "http://45.163.139.42:8000/play/a03d/index.m3u8",
    "description": "Canal de la categoría Music: VM Latino (1080p). · Ref #11128"
  }
];

// ═══════════════════════════════════════════════════════════════
// ⚙️ PLAYER (idéntico al original)
// ═══════════════════════════════════════════════════════════════
const MequePlayer = (() => {
  let currentIndex = 0;
  let activeCategory = "Todos";
  let hlsInstance = null;

  const getVideoEl = () => document.getElementById("tv-video");
  const getListEl  = () => document.getElementById("channel-list");
  const getTitleEl = () => document.getElementById("now-playing-title");
  const getDescEl  = () => document.getElementById("now-playing-desc");
  const getBadgeEl = () => document.getElementById("now-playing-number");

  function getFilteredChannels() {
    if (activeCategory === "Todos") return MEQUE_CHANNELS;
    return MEQUE_CHANNELS.filter((ch) => ch.category === activeCategory);
  }

  function playStream(url) {
    const video = getVideoEl();
    if (!video || !url) return;
    if (hlsInstance) { hlsInstance.destroy(); hlsInstance = null; }

    const isHls = /\.m3u8(?:$|[?#])/i.test(url);
    if (isHls && window.Hls && window.Hls.isSupported()) {
      hlsInstance = new window.Hls({ enableWorker: true });
      hlsInstance.loadSource(url);
      hlsInstance.attachMedia(video);
      hlsInstance.on(window.Hls.Events.MANIFEST_PARSED, () => { video.play().catch(() => {}); });
    } else if (isHls && video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = url; video.play().catch(() => {});
    } else {
      video.src = url; video.play().catch(() => {});
    }
  }

  function selectChannelByIndex(index, filtered = getFilteredChannels()) {
    if (!filtered.length) return;
    currentIndex = ((index % filtered.length) + filtered.length) % filtered.length;
    const channel = filtered[currentIndex];
    if (getTitleEl()) getTitleEl().textContent = channel.name;
    if (getDescEl())  getDescEl().textContent  = channel.description || "";
    if (getBadgeEl()) getBadgeEl().textContent = `CH ${String(channel.number).padStart(2, "0")}`;
    playStream(channel.url);
    renderChannels();
    if (window.MequeRemote) window.MequeRemote.syncFocusToActiveChannel();
  }

  function nextChannel() { selectChannelByIndex(currentIndex + 1, getFilteredChannels()); }
  function prevChannel() { selectChannelByIndex(currentIndex - 1, getFilteredChannels()); }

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

      const meta = document.createElement("div");
      meta.className = "channel-meta";

      const num   = document.createElement("span");  num.className   = "channel-num";   num.textContent   = `CH ${String(channel.number).padStart(2, "0")}`;
      const title = document.createElement("strong");title.className = "channel-name"; title.textContent = channel.name;
      const cat   = document.createElement("span");  cat.className   = "channel-cat";  cat.textContent   = channel.category;

      meta.append(num, title, cat);
      card.append(meta);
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

  return { init, selectChannelByIndex, nextChannel, prevChannel, setCategory, getFilteredChannels };
})();

document.addEventListener("DOMContentLoaded", () => { MequePlayer.init(); });