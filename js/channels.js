// Lista curada de canales MEQUE TV (Filtrado: Colombia, Deportes, Infantiles, Investigacion)
const MEQUE_CHANNELS = [
  // ================= COLOMBIA =================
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
    "id": "ch-790",
    "number": 790,
    "name": "Discovery Kids Latin America Colombia (1080p)",
    "category": "Colombia",
    "url": "http://38.134.250.110:8000/play/a003/index.m3u8",
    "description": "Canal de la categoría Kids: Discovery Kids Latin America Colombia (1080p). · Ref #2976"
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
    "id": "ch-2620",
    "number": 2620,
    "name": "Tele Mocoa Canal 10 (720p)",
    "category": "Colombia",
    "url": "https://live.amelbatv.co:81/telemocoalive/index.m3u8",
    "description": "Canal de la categoría General: Tele Mocoa Canal 10 (720p). · Ref #9457"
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
    "id": "ch-2989",
    "number": 2989,
    "name": "Win Sports (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/WIN-SPORT/index.m3u8",
    "description": "Canal de la categoría Sports: Win Sports (1080p). · Ref #11302"
  },
  {
    "id": "ch-2990",
    "number": 2990,
    "name": "Win+ Futbol (1080p)",
    "category": "Colombia",
    "url": "http://190.61.42.218:9000/play/a01s/index.m3u8",
    "description": "Canal de la categoría Sports: Win+ Futbol (1080p). · Ref #11303"
  },
  {
    "id": "ch-3028",
    "number": 3028,
    "name": "Zoom (Colombia) (1080p)",
    "category": "Colombia",
    "url": "http://138.121.15.230:9002/ZOOM/index.m3u8",
    "description": "Canal de la categoría Education: Zoom (Colombia) (1080p). · Ref #11521"
  },

  // ================= DEPORTES =================
  {
    "id": "ch-325",
    "number": 325,
    "name": "beIN SPORTS XTRA en Espanol (1080p)",
    "category": "Deportes",
    "url": "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
    "description": "Canal de la categoría Sports: beIN SPORTS XTRA en Espanol (1080p). · Ref #1299"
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
    "id": "ch-961",
    "number": 961,
    "name": "ESPN Latin America Colombia (1080p)",
    "category": "Deportes",
    "url": "http://181.78.211.244:8005/play/a08q/index.m3u8",
    "description": "Canal de la categoría Sports: ESPN Latin America Colombia (1080p). · Ref #3405"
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
    "id": "ch-1027",
    "number": 1027,
    "name": "FIFA+ Hispanic America (720p)",
    "category": "Deportes",
    "url": "https://6c849fb3.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctbXhfRklGQVBsdXNTcGFuaXNoLTFfSExT/playlist.m3u8",
    "description": "Canal de la categoría Sports: FIFA+ Hispanic America (720p). · Ref #3638"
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
    "id": "ch-1146",
    "number": 1146,
    "name": "Golazo Network (720p)",
    "category": "Deportes",
    "url": "https://jmp2.uk/plu-63a0e33a45264d000850ed7e.m3u8",
    "description": "Canal de la categoría Sports: Golazo Network (720p). · Ref #4013"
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
    "id": "ch-2726",
    "number": 2726,
    "name": "TNT Sports Premium ArgentinaHD (1080p)",
    "category": "Deportes",
    "url": "http://181.78.79.131:8000/play/a0q9",
    "description": "Canal de la categoría Sports: TNT Sports Premium ArgentinaHD (1080p). · Ref #9926"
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

  // ================= INFANTILES =================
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
    "id": "ch-490",
    "number": 490,
    "name": "Cartoon Network Latin America",
    "category": "Infantiles",
    "url": "https://bantel-cdn1.iptvperu.tv:1936/btnscrtn/cartoonnetwork.stream/chunks.m3u8",
    "description": "Canal de la categoría Animation;Kids: Cartoon Network Latin America. · Ref #2021"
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
    "id": "ch-787",
    "number": 787,
    "name": "Discovery Kids Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://181.224.200.5:2277/play/a00o/index.m3u8",
    "description": "Canal de la categoría Kids: Discovery Kids Latin America (1080p). · Ref #2973"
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
    "id": "ch-816",
    "number": 816,
    "name": "Disney Jr. Latin America (1080p)",
    "category": "Infantiles",
    "url": "http://190.14.10.19:16000/play/a02d/index.m3u8",
    "description": "Canal de la categoría Animation;Kids: Disney Jr. Latin America (1080p). · Ref #3007"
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
    "id": "ch-1755",
    "number": 1755,
    "name": "Nick Jr. Latin America (1080p)",
    "category": "Infantiles",
    "url": "https://streaming.onnethn.com/NICK_JR/playlist.m3u8",
    "description": "Canal de la categoría Kids: Nick Jr. Latin America (1080p). · Ref #6421"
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
    "id": "ch-1881",
    "number": 1881,
    "name": "Pakapaka (1080p)",
    "category": "Infantiles",
    "url": "http://138.59.227.20:8000/play/a05t/index.m3u8",
    "description": "Canal de la categoría Kids: Pakapaka (1080p). · Ref #6900"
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
    "id": "ch-2314",
    "number": 2314,
    "name": "Reino Infantil",
    "category": "Infantiles",
    "url": "https://www.khuwemultimedia.com/hls/reinoinfantiltv/reinoinfantiltv.m3u8",
    "description": "Canal de la categoría Kids: Reino Infantil. · Ref #8086"
  },
  {
    "id": "ch-2736",
    "number": 2736,
    "name": "Tooncast (1080p)",
    "category": "Infantiles",
    "url": "http://45.184.109.10/live/69393EAE6ADBC65A68F942022362A202/69.m3u8",
    "description": "Canal de la categoría Animation;Kids: Tooncast (1080p). · Ref #9950"
  },

  // ================= INVESTIGACION / TECNOLOGIA =================
  {
    "id": "ch-48",
    "number": 48,
    "name": "A&E Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://138.121.15.230:9002/A&E/index.m3u8",
    "description": "Canal de la categoría Entertainment: A&E Latin America (1080p). · Ref #218"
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
    "id": "ch-442",
    "number": 442,
    "name": "Canal FDR (1080p)",
    "category": "Investigacion",
    "url": "https://v-us-01.wisestream.io/memfs/e4ade538-7924-4359-81ef-b9d4dd229e91.m3u8",
    "description": "Canal de la categoría Education;General: Canal FDR (1080p). · Ref #1867"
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
    "id": "ch-719",
    "number": 719,
    "name": "Da Vinci (576p)",
    "category": "Investigacion",
    "url": "https://fs.uplink.kz/da_vinci/mono.m3u8?token=onlinetv",
    "description": "Canal de la categoría Education: Da Vinci (576p). · Ref #2749"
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
    "id": "ch-1697",
    "number": 1697,
    "name": "National Geographic Latin America (1080p)",
    "category": "Investigacion",
    "url": "http://15.204.246.24:8080/NatGeoHD/index.m3u8",
    "description": "Canal de la categoría Documentary: National Geographic Latin America (1080p). · Ref #6185"
  },
  {
    "id": "ch-1938",
    "number": 1938,
    "name": "Platzi TV (1080p)",
    "category": "Investigacion",
    "url": "https://mdstrm.com/live-stream-playlist/629a63ae8df27c082901f78b.m3u8",
    "description": "Canal de la categoría Education: Platzi TV (1080p). · Ref #7092"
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
      logo.src = channel.logo || "https://via.placeholder.com/60x60?text=TV"; // Fallback por si no hay logo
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