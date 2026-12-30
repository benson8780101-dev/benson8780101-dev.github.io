// 約旦聖經足跡：鄰國篇「敘利亞」（2026-12-30 開始做，計畫見 計畫_鄰國篇敘利亞_20261230.md）
// 跟 data.js 不一樣的地方：
// - 每段文字直接寫 { zh, en, pt } 三語（葡文不另外放 data-pt.js）；另外 8 種語言照舊用語言包（工具/build_langpacks.js）
// - 章節有 region: "sy"：不算進約旦的稱號、印章數和證書，有自己的「敘利亞篇」證書（cert.js）
// - 蓋章一樣要到現場（GPS）；位置不確定的照約旦規則做隱藏關卡（hidden: true）
// - 每站的 howto 一定要寫「目前狀況」提醒；不寫政治立場、不寫哪一方控制哪裡
// - STORY_LINKS：敘利亞的站和約旦的站在故事上接起來，兩邊頁面都會出現「🔗 故事接續」
// 座標來源：OpenBible.info 聖經地理資料庫（CC BY 4.0）。中文地名照和合本。
// 這個檔案要在 data.js 後面載入。

(function () {
  const W = window;

  W.CHAPTERS.push(
    {
      id: "sy1",
      region: "sy",
      no: 1,
      title: { zh: "巴珊之地", en: "The Land of Bashan", pt: "A Terra de Basã" },
      intro: {
        zh: "從約旦北邊過了邊境，就是聖經裡的「巴珊」：黑色玄武岩鋪成的肥沃高原，以壯碩的牛羊和橡樹出名。以色列人進迦南前，在這裡打敗了巨人噩王；摩西把這片地分給瑪拿西半個支派。",
        en: "Just across Jordan's northern border lies biblical 'Bashan': a fertile plateau of black basalt, famous for its sturdy cattle, sheep and oaks. Before entering Canaan, the Israelites defeated the giant king Og here, and Moses gave this land to the half-tribe of Manasseh.",
        pt: "Logo depois da fronteira norte da Jordânia fica a \"Basã\" da Bíblia: um planalto fértil de basalto negro, famoso pelo gado forte, pelas ovelhas e pelos carvalhos. Antes de entrar em Canaã, os israelitas derrotaram aqui o rei gigante Ogue, e Moisés deu esta terra à meia tribo de Manassés."
      },
      badge: "🐂",
      food: {dish: {zh: "浩蘭的麥子：碎麥番茄牛肉飯 burghul（برغل）", en: "Hauran wheat: burghul with tomato and beef", pt: "Trigo do Haurã: burghul com tomate e carne"}, text: {zh: "摩西之歌說以色列吃「巴珊所出的公綿羊和山羊，與上好的麥子」。巴珊就是今天的浩蘭平原，火山土非常肥沃，從羅馬時代就是「糧倉」，到今天還是敘利亞重要的小麥產區。當地人把小麥煮熟、曬乾再壓碎，做成 burghul 碎麥，可以放很久，是農家最日常的主食。點一盤 burghul bi banadoura（番茄碎麥飯），常配燉肉或優格。這裡的肉多半是羊肉，不吃羊肉的話，可以問有沒有牛肉或雞肉。", en: "The Song of Moses says Israel ate 'rams of the breed of Bashan, and goats, with the finest of the wheat.' Bashan is today's Hauran plain, whose volcanic soil is so fertile that it has been a 'breadbasket' since Roman times, and it is still one of Syria's key wheat regions. Locals boil the wheat, dry it in the sun and crack it into burghul, which keeps for a long time and is the everyday staple of farm families. Order burghul bi banadoura (burghul with tomato), often served with stewed meat or yogurt. The meat here is mostly lamb; if you don't eat lamb, ask whether there's beef or chicken.", pt: "O Cântico de Moisés diz que Israel comeu \"carneiros de Basã; também machos de bode, com o melhor do trigo\". Basã é a atual planície do Haurã, cujo solo vulcânico é tão fértil que ela é um \"celeiro\" desde a época romana, e até hoje é uma das principais regiões de trigo da Síria. Os moradores cozinham o trigo, secam-no ao sol e o quebram em burghul, que dura muito tempo e é o alimento de todo dia das famílias do campo. Peça um burghul bi banadoura (burghul com tomate), muitas vezes servido com carne ensopada ou iogurte. A carne aqui costuma ser de cordeiro; se você não come cordeiro, pergunte se há carne de boi ou frango."}, verses: ["Deut 32:14"]},
      required: ["edrei", "ashtaroth"],
      bonus: ["golan", "tob", "hauran", "argob", "kenath", "mountbashan", "salecah", "bosra"]
    },
    {
      id: "sy2",
      region: "sy",
      no: 2,
      title: { zh: "大馬士革：從掃羅到保羅", en: "Damascus: From Saul to Paul", pt: "Damasco: de Saulo a Paulo" },
      intro: {
        zh: "大馬士革是世界上最古老、一直有人住的城市之一。亞伯拉罕的管家從這裡來；亞蘭王在這裡跟以色列打了好幾代的仗；乃縵將軍覺得這裡的河比約旦河好。到了新約，一個要來抓基督徒的人在城外被大光照倒，進城以後成了另一個人：掃羅成了保羅。這一章的必去站都在舊城裡和城外半小時車程內，住在城裡就走得完。",
        en: "Damascus is one of the oldest continuously inhabited cities in the world. Abraham's steward came from here; the kings of Aram fought Israel from here for generations; General Naaman thought its rivers better than the Jordan. In the New Testament, a man coming to arrest Christians was struck down by a great light outside the city and entered it a different man: Saul became Paul. This chapter's must-see stops are all in the Old City or within half an hour's drive, so you can do them all while staying in the city.",
        pt: "Damasco é uma das cidades mais antigas do mundo habitadas sem interrupção. O mordomo de Abraão veio daqui; daqui os reis de Arã lutaram contra Israel por gerações; o general Naamã achava os rios daqui melhores que o Jordão. No Novo Testamento, um homem que vinha prender cristãos foi derrubado por uma grande luz fora da cidade e entrou nela outra pessoa: Saulo se tornou Paulo. As paradas obrigatórias deste capítulo ficam todas na Cidade Velha ou a meia hora de carro, então dá para fazer todas hospedado na cidade."
      },
      badge: "✨",
      food: {dish: {zh: "大馬士革的早餐 fatteh（فتة）", en: "Damascus breakfast fatteh", pt: "Fatteh, o café da manhã de Damasco"}, text: {zh: "掃羅在大馬士革三天看不見、不吃也不喝；亞拿尼亞為他按手、他受洗以後，「吃過飯就健壯了」。在大馬士革，最有代表性的一餐就是早餐的 fatteh：把烤脆的阿拉伯餅撕碎鋪底，放上熱的鷹嘴豆，淋大蒜優格和芝麻醬，最上面淋一勺用澄清奶油 samneh 煎過的松子。舊城直街附近就有老字號的 fatteh 店，早上最熱鬧。", en: "After three days in Damascus unable to see, eating and drinking nothing, Saul had hands laid on him by Ananias and was baptized; then 'he took food and was strengthened.' In Damascus the most iconic meal is breakfast fatteh: toasted flatbread torn into pieces as the base, warm chickpeas on top, garlic yogurt and tahini poured over, and a spoonful of pine nuts fried in clarified butter (samneh) to finish. Long-established fatteh shops near Straight Street in the Old City are busiest in the morning.", pt: "Depois de três dias em Damasco sem ver, sem comer nem beber, Saulo recebeu a imposição de mãos de Ananias e foi batizado; então, \"ao comer, ele se fortaleceu\". Em Damasco a refeição mais típica é o fatteh do café da manhã: pão árabe tostado e partido em pedaços como base, grão-de-bico quente por cima, iogurte com alho e tahine, e no fim uma colherada de pinoli fritos em manteiga clarificada (samneh). As casas tradicionais de fatteh perto da Rua Direita, na Cidade Velha, ficam mais cheias de manhã."}, verses: ["Acts 9:19"]},
      required: ["damascus", "straightst", "ananias", "paulwindow", "roadconv"],
      bonus: ["abana", "hermon", "helbon", "abilene", "johnhead"]
    },
    {
      id: "sy3",
      region: "sy",
      no: 3,
      title: { zh: "奧龍特河谷：以色列的北界", en: "The Orontes Valley: Israel's Northern Border", pt: "O vale do Orontes: a fronteira norte de Israel" },
      intro: {
        zh: "從大馬士革往北，奧龍特河谷是古代帝國南來北往的大路。摩西劃的應許之地北界「哈馬口、西達達、西斐崙、哈薩以難」都在這一帶；猶大最後一個王在利比拉被審判；撒迦利亞從哈得拉開始預言，最後講到騎驢的王。這一章沒有必去站，全部是加分站：蓋滿就是金色證書，不去也能領敘利亞篇證書。這一帶有不少站在沙漠邊緣或靠近邊境，一定要跟當地嚮導去，嚮導說不適合就不要去。",
        en: "North of Damascus, the Orontes valley was the great road of ancient empires. The northern border Moses marked for the promised land—'the entrance of Hamath, Zedad, Ziphron, Hazar Enan'—runs through this region; Judah's last king was judged at Riblah; Zechariah's prophecy begins at Hadrach and ends with a King riding a donkey. This chapter has no required stops—all are bonus stops: collect them all for the gold certificate, or skip them and still earn the Syria certificate. Several stops here are on the desert edge or near borders, so always go with a local guide, and don't go if your guide says it isn't suitable.",
        pt: "Ao norte de Damasco, o vale do Orontes era a grande estrada dos impérios antigos. A fronteira norte que Moisés traçou para a terra prometida — \"a entrada de Hamate, Zedade, Zifrom, Hazar-Enã\" — passa por esta região; o último rei de Judá foi julgado em Ribla; a profecia de Zacarias começa em Hadraque e termina com um rei montado num jumento. Este capítulo não tem paradas obrigatórias — todas são bônus: complete todas para o certificado dourado, ou pule-as e ganhe mesmo assim o certificado da Síria. Várias paradas aqui ficam na beira do deserto ou perto de fronteiras, então vá sempre com um guia local, e não vá se o guia disser que não é adequado."
      },
      badge: "🌊",
      food: {dish: {zh: "哈馬的起司甜點 halawet el-jibn（حلاوة الجبن）", en: "Hama's cheese sweet, halawet el-jibn", pt: "Doce de queijo de Hama, halawet el-jibn"}, text: {zh: "約伯對神說：「你不是倒出我來好像奶，使我凝結如同奶餅嗎？」把奶凝結成起司，是古人最熟悉的畫面。哈馬和霍姆斯以 halawet el-jibn 出名：把白起司和粗麥粉一起加熱，揉成又軟又有彈性的皮，捲進濃縮奶油 ashta，淋糖漿、撒開心果，再加一點玫瑰水或橙花水。哈馬的甜點店多在水車附近，看完水車剛好來一捲。", en: "Job said to God, 'Haven't you poured me out like milk, and curdled me like cheese?' Milk curdling into cheese was a sight everyone in the ancient world knew. Hama and Homs are famous for halawet el-jibn: white cheese and semolina heated together into a soft, stretchy dough, rolled around clotted cream (ashta), drizzled with syrup, sprinkled with pistachios and scented with a little rose or orange-blossom water. Hama's sweet shops cluster near the waterwheels—perfect for a roll after you've seen them.", pt: "Jó disse a Deus: \"Por acaso não me derramaste como o leite, e como o queijo me coalhaste?\" O leite coalhando em queijo era uma cena que todos conheciam no mundo antigo. Hama e Homs são famosas pela halawet el-jibn: queijo branco e semolina aquecidos juntos até virar uma massa macia e elástica, enrolada com creme (ashta), regada com calda, salpicada de pistache e perfumada com um pouco de água de rosas ou de flor de laranjeira. As docerias de Hama ficam perto das noras — ótimo para um rolinho depois de vê-las."}, verses: ["Job 10:10"]},
      required: [],
      bonus: ["hamath", "riblah", "zedad", "ziphron", "hazarenan", "hadrach", "tahtim"]
    },
    {
      id: "sy4",
      region: "sy",
      no: 4,
      title: { zh: "大河那邊：幼發拉底河與北方", en: "Beyond the River: The Euphrates and the North", pt: "Além do Rio: o Eufrates e o norte" },
      intro: {
        zh: "神應許亞伯拉罕的地，要延伸到「幼發拉底大河」。這一章從沙漠中的達莫、所羅門國土最遠的提弗薩，走到北國以色列被擄去的歌散、巴蘭的家鄉毗奪、改變中東局勢的迦基米施，再到亞述王誇口時點名的城、迦南眾神的北方之山，最後是海上的亞發島。這一章沒有必去站，全部是加分站：蓋滿就是金色證書，不去也能領敘利亞篇證書。很多站在沙漠深處或緊貼邊境，一定要跟當地嚮導去，嚮導說不適合就不要去。",
        en: "The land God promised Abraham was to reach 'the river Euphrates.' This chapter goes from Tadmor in the desert and Tiphsah, the farthest point of Solomon's realm, to Gozan where northern Israel was exiled, Pethor the hometown of Balaam and Carchemish where the fate of the Middle East was decided, then to the cities an Assyrian king named in his boasts, the northern mountain of the Canaanite gods, and finally the island of Arvad. This chapter has no required stops—all are bonus stops: collect them all for the gold certificate, or skip them and still earn the Syria certificate. Many stops are deep in the desert or right against borders, so always go with a local guide, and don't go if your guide says it isn't suitable.",
        pt: "A terra que Deus prometeu a Abraão chegaria até \"o rio Eufrates\". Este capítulo vai de Tadmor, no deserto, e Tifsa, o ponto mais distante do reino de Salomão, até Gozã, para onde o Israel do norte foi exilado, Petor, a terra de Balaão, e Carquemis, onde se decidiu o destino do Oriente Médio; depois às cidades que um rei assírio citou nas suas bravatas, ao monte do norte dos deuses cananeus e, por fim, à ilha de Arvade. Este capítulo não tem paradas obrigatórias — todas são bônus: complete todas para o certificado dourado, ou pule-as e ganhe mesmo assim o certificado da Síria. Muitas paradas ficam no meio do deserto ou coladas a fronteiras, então vá sempre com um guia local, e não vá se o guia disser que não é adequado."
      },
      badge: "🌅",
      food: {dish: {zh: "阿勒坡辣椒核桃醬 muhammara（محمرة）", en: "Aleppo pepper and walnut dip (muhammara)", pt: "Pasta de pimenta de Alepo e nozes (muhammara)"}, text: {zh: "雅歌說：「我下入核桃園……要看葡萄發芽沒有，石榴開花沒有。」北敘利亞的 muhammara 把核桃和石榴湊在一起：烤紅椒、阿勒坡辣椒片、核桃、麵包粉，再用石榴糖漿調出酸甜。阿勒坡辣椒（فلفل حلبي）溫和、帶果香，是北方餐桌的招牌香料。配阿拉伯餅蘸著吃，也可以當烤肉的醬。", en: "The Song of Songs says, 'I went down into the nut tree grove … to see whether the vine budded, and the pomegranates were in flower.' (The Hebrew word, egoz, means walnut.) Northern Syria's muhammara brings walnuts and pomegranates together: roasted red peppers, Aleppo pepper flakes, walnuts and breadcrumbs, balanced sweet-and-sour with pomegranate molasses. Aleppo pepper (filfil ḥalabi) is mild and fruity, the signature spice of the northern table. Scoop it up with flatbread, or use it as a sauce for grilled meat.", pt: "O Cântico dos Cânticos diz: \"Desci ao jardim das nogueiras… para ver se as videiras estavam floridas, e se as romãzeiras brotavam.\" A muhammara do norte da Síria junta nozes e romã: pimentão vermelho assado, pimenta de Alepo em flocos, nozes e farinha de rosca, equilibrados em agridoce com melaço de romã. A pimenta de Alepo (filfil ḥalabi) é suave e frutada, o tempero típico da mesa do norte. Coma com pão árabe ou use como molho para carne grelhada."}, verses: ["Song 6:11"]},
      required: [],
      bonus: ["tadmor", "tiphsah", "gozan", "pethor", "carchemish", "arpad", "rezeph", "betheden", "zaphon", "arvad"]
    }
  );

  Object.assign(W.STATIONS, {
    edrei: {
      name: { zh: "以得來（德拉）", en: "Edrei (Daraa)", pt: "Edrei (Daraa)" },
      place: { zh: "德拉城，敘利亞南部，離約旦邊境只有幾公里", en: "The city of Daraa in southern Syria, a few kilometers from the Jordanian border", pt: "A cidade de Daraa, no sul da Síria, a poucos quilômetros da fronteira com a Jordânia" },
      lat: 32.6189, lng: 36.1021, radius: 3000,
      certainty: "likely",
      verses: ["Num 21:33-34"],
      story: {
        zh: "以色列人快走完曠野的路時，先打敗了亞摩利王西宏，接著轉向北方，往巴珊去。巴珊王噩帶著全軍出來，在以得來迎戰。神對摩西說：「不要怕他！」以色列人就擊殺噩王，得了他的地。噩是巨人「利乏音人」留下的最後一個，他的鐵床長九肘（約四公尺），後來放在亞捫人的拉巴，就是約旦第 3 章的安曼城堡。以得來就是今天的德拉，是敘利亞南部離約旦最近的城市。",
        en: "Near the end of their desert journey, the Israelites defeated Sihon king of the Amorites, then turned north toward Bashan. Og king of Bashan came out with his whole army to fight them at Edrei. God told Moses, 'Don't fear him!' Israel struck down Og and took his land. Og was the last of the giant 'Rephaim'; his iron bed was nine cubits (about four meters) long and was later kept in Rabbah of the Ammonites—the Amman Citadel of Jordan's Chapter 3. Edrei is today's Daraa, the city in southern Syria closest to Jordan.",
        pt: "Perto do fim da caminhada pelo deserto, os israelitas derrotaram Seom, rei dos amorreus, e depois viraram para o norte, rumo a Basã. Ogue, rei de Basã, saiu com todo o seu exército para lutar contra eles em Edrei. Deus disse a Moisés: \"Não tenhas medo dele!\" Israel derrotou Ogue e tomou a sua terra. Ogue era o último dos gigantes \"refains\"; a sua cama de ferro tinha nove côvados (cerca de quatro metros) e mais tarde ficou guardada em Rabá dos amonitas — a Cidadela de Amã, do Capítulo 3 da Jordânia. Edrei é a atual Daraa, a cidade do sul da Síria mais próxima da Jordânia."
      },
      reflect: {
        zh: "面對像巨人一樣的對手，神對摩西說的第一句話是「不要怕他」。你現在面對的「巨人」是什麼？",
        en: "Facing a giant of an enemy, God's first words to Moses were 'Don't fear him.' What 'giant' are you facing right now?",
        pt: "Diante de um inimigo gigante, as primeiras palavras de Deus a Moisés foram \"Não tenhas medo dele\". Qual é o \"gigante\" que você está enfrentando agora?"
      },
      mission: {
        zh: "🧭 任務：找一個看得到南方的地方，想像以色列人從約旦那邊的高原一路北上。你剛剛走過的邊境公路，三千多年前就是從曠野通往巴珊的大路。",
        en: "🧭 Mission: Find a spot looking south and picture the Israelites marching north across the plateau from today's Jordan. The border road you just traveled was, over three thousand years ago, the great route from the wilderness into Bashan.",
        pt: "🧭 Missão: procure um lugar de onde dê para olhar para o sul e imagine os israelitas subindo pelo planalto vindos da atual Jordânia. A estrada da fronteira por onde você acabou de passar era, há mais de três mil anos, a grande rota do deserto até Basã."
      },
      quiz: {
        q: { zh: "在以得來出來跟以色列人交戰的是哪一位王？", en: "Which king came out to fight Israel at Edrei?", pt: "Qual rei saiu para lutar contra Israel em Edrei?" },
        options: [
          { zh: "摩押王巴勒", en: "Balak king of Moab", pt: "Balaque, rei de Moabe" },
          { zh: "巴珊王噩", en: "Og king of Bashan", pt: "Ogue, rei de Basã" },
          { zh: "亞捫王哈嫩", en: "Hanun king of the Ammonites", pt: "Hanum, rei dos amonitas" }
        ],
        answer: 1
      },
      howto: {
        zh: "德拉在約旦賈比爾（Jaber）／敘利亞納西布（Nassib）邊境北邊約 10 公里，從安曼開車約 1.5～2 小時（不含過境排隊）。⚠️ 目前狀況：邊境開放時間、簽證和保險規定常常改變，敘利亞也仍有旅遊警示。出發前查約旦和敘利亞雙方的最新規定、自己國家外交部的警示，並請當地有經驗的旅行社安排。",
        en: "Daraa is about 10 km north of the Jaber (Jordan) / Nassib (Syria) border crossing, roughly 1.5–2 hours' drive from Amman, not counting border queues. ⚠️ Current conditions: border hours, visa and insurance rules change often, and travel warnings for Syria remain in place. Before going, check the latest rules on both sides, your own foreign ministry's advice, and arrange the trip with an experienced local agency.",
        pt: "Daraa fica uns 10 km ao norte da fronteira de Jaber (Jordânia) / Nassib (Síria), a cerca de 1h30–2h de carro de Amã, sem contar as filas da fronteira. ⚠️ Situação atual: os horários da fronteira e as regras de visto e seguro mudam com frequência, e continuam valendo alertas de viagem para a Síria. Antes de ir, confira as regras mais recentes dos dois lados e os alertas do seu país, e organize a viagem com uma agência local experiente."
      },
      photo: null
    },

    ashtaroth: {
      name: { zh: "亞斯他錄（阿什塔拉丘）", en: "Ashtaroth (Tell Ashtara)", pt: "Astarote (Tell Ashtara)" },
      place: { zh: "阿什塔拉丘（Tell Ashtara），德拉北邊約 25 公里的古代土丘", en: "Tell Ashtara, an ancient mound about 25 km north of Daraa", pt: "Tell Ashtara, uma colina antiga a cerca de 25 km ao norte de Daraa" },
      lat: 32.8042, lng: 36.0158, radius: 800,
      certainty: "yes",
      verses: ["Deut 1:4"],
      story: {
        zh: "聖經說巴珊王噩「住亞斯他錄和以得來」：以得來是他打仗的地方，亞斯他錄是他的京城。城名跟迦南人拜的生育女神「亞斯他錄」一樣，可見這裡曾是拜她的中心。更早在亞伯拉罕的時候，東方四王就在附近的「亞特律加寧」打敗了巨人利乏音人（創 14:5）。三千多年前的埃及外交信件（阿瑪納書信）也提到這座城，叫「Ashtartu」。今天只剩一座長滿草的土丘，名字卻幾乎沒變。",
        en: "The Bible says Og king of Bashan 'lived in Ashtaroth and Edrei': Edrei was where he fought, Ashtaroth was his royal city. The city shares its name with Ashtaroth, the Canaanite fertility goddess, so it was likely a center of her worship. Even earlier, in Abraham's day, four eastern kings defeated the giant Rephaim at nearby 'Ashteroth-karnaim' (Gen 14:5). Egyptian diplomatic letters from over three thousand years ago (the Amarna letters) also mention the city as 'Ashtartu.' Today it is just a grassy mound—but the name has barely changed.",
        pt: "A Bíblia diz que Ogue, rei de Basã, \"habitava em Astarote e em Edrei\": Edrei foi onde ele lutou; Astarote era a sua cidade real. A cidade tem o mesmo nome de Astarote, a deusa cananeia da fertilidade, por isso provavelmente era um centro do seu culto. Bem antes, nos dias de Abraão, quatro reis do oriente derrotaram os gigantes refains ali perto, em \"Asterote-Carnaim\" (Gn 14:5). Cartas diplomáticas egípcias de mais de três mil anos (as cartas de Amarna) também citam a cidade como \"Ashtartu\". Hoje é só uma colina coberta de mato — mas o nome quase não mudou."
      },
      reflect: {
        zh: "噩王的京城用一位女神來命名，人們以為這樣能帶來豐收和平安。今天的人又把安全感寄託在什麼「名字」上？",
        en: "Og's capital was named after a goddess, as if that would guarantee harvests and safety. What 'names' do people trust for their security today?",
        pt: "A capital de Ogue tinha o nome de uma deusa, como se isso garantisse colheitas e segurança. Em que \"nomes\" as pessoas confiam hoje para se sentir seguras?"
      },
      mission: {
        zh: "🧭 任務：站在土丘旁，看看四周平坦的黑土地。想一想：一座看起來這麼普通的土丘，為什麼能讓三千年前的人覺得「巨人的京城」不可能被打下來？",
        en: "🧭 Mission: Stand by the mound and look at the flat black farmland around it. Why might such an ordinary-looking hill have seemed, three thousand years ago, like an unbeatable 'city of giants'?",
        pt: "🧭 Missão: fique ao lado da colina e observe a terra negra e plana ao redor. Por que uma colina tão comum teria parecido, há três mil anos, uma \"cidade de gigantes\" impossível de conquistar?"
      },
      quiz: {
        q: { zh: "亞斯他錄這個城名，跟哪一位迦南神明的名字一樣？", en: "Ashtaroth shares its name with which Canaanite deity?", pt: "Astarote tem o mesmo nome de qual divindade cananeia?" },
        options: [
          { zh: "生育女神亞斯他錄", en: "Ashtaroth, the fertility goddess", pt: "Astarote, a deusa da fertilidade" },
          { zh: "非利士人的神大袞", en: "Dagon, god of the Philistines", pt: "Dagom, deus dos filisteus" },
          { zh: "摩押人的神基抹", en: "Chemosh, god of Moab", pt: "Quemós, deus de Moabe" }
        ],
        answer: 0
      },
      howto: {
        zh: "土丘在謝赫薩阿德（Al-Shaykh Saad）南邊，從德拉沿往大馬士革方向的公路北上約 30～40 分鐘。遺址沒有圍欄或遊客設施，在農田中間，請不要踩進田裡。⚠️ 目前狀況：敘利亞仍有旅遊警示，南部局勢變化快。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社安排。",
        en: "The mound lies south of Al-Shaykh Saad, about 30–40 minutes north of Daraa on the road toward Damascus. There is no fence or visitor facility; it sits among farm fields, so please don't walk into the crops. ⚠️ Current conditions: travel warnings for Syria remain in place, and the situation in the south changes quickly. Check your own foreign ministry's latest advice before going, and arrange the trip with an experienced local agency.",
        pt: "A colina fica ao sul de Al-Shaykh Saad, a uns 30–40 minutos ao norte de Daraa pela estrada para Damasco. Não há cerca nem estrutura para visitantes; ela fica no meio de plantações, então não entre nas lavouras. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria, e a situação no sul muda rápido. Antes de ir, confira os alertas mais recentes do seu país e organize a viagem com uma agência local experiente."
      },
      photo: null
    },

    golan: {
      name: { zh: "巴珊的哥蘭（逃城）", en: "Golan in Bashan (A City of Refuge)", pt: "Golã em Basã (Cidade de Refúgio)" },
      place: { zh: "學者推測在薩赫姆・朱蘭（Sahem al-Jawlan），雅爾穆克河谷北邊的村子", en: "Probably Sahem al-Jawlan, a village north of the Yarmouk valley", pt: "Provavelmente Sahem al-Jawlan, uma vila ao norte do vale do Yarmuk" },
      lat: 32.7811, lng: 35.9347, radius: 1500,
      certainty: "likely",
      verses: ["Deut 4:43"],
      story: {
        zh: "摩西在約旦河東分出三座「逃城」：南邊曠野平原的比悉、中間基列的拉末、北邊巴珊的哥蘭。不小心殺了人的人，可以逃到這裡，不被死者的家人私下報仇，等候公正的審判。哥蘭是三座裡最北的一座，給住在巴珊的人用。後來這一帶希臘文叫「高蘭尼提斯」，今天「戈蘭」這個地區名稱就是從這座城來的。城的確切位置還不確定，多數學者推測在薩赫姆・朱蘭。",
        en: "Moses set apart three 'cities of refuge' east of the Jordan: Bezer on the wilderness plateau in the south, Ramoth in Gilead in the middle, and Golan in Bashan in the north. Someone who killed another person by accident could flee here and be safe from private revenge until a fair trial. Golan, the northernmost of the three, served the people of Bashan. Later the Greeks called this area 'Gaulanitis,' and today's regional name 'Golan' comes from this town. Its exact location is still uncertain; most scholars suggest Sahem al-Jawlan.",
        pt: "Moisés separou três \"cidades de refúgio\" a leste do Jordão: Bezer, no planalto do deserto ao sul; Ramote, em Gileade, no meio; e Golã, em Basã, ao norte. Quem matasse alguém sem querer podia fugir para lá e ficar a salvo da vingança particular até um julgamento justo. Golã, a mais ao norte das três, servia o povo de Basã. Mais tarde os gregos chamaram a região de \"Gaulanítide\", e o nome regional \"Golã\" de hoje vem desta cidade. A localização exata ainda é incerta; a maioria dos estudiosos sugere Sahem al-Jawlan."
      },
      reflect: {
        zh: "神在律法裡為「犯了錯、但不是故意的人」預備了一座城。你身邊有沒有人需要一個「逃城」？你能成為那樣的地方嗎？",
        en: "In the Law, God prepared a city for people who did wrong without meaning to. Is there someone around you who needs a 'city of refuge'? Could you be that place for them?",
        pt: "Na Lei, Deus preparou uma cidade para quem errou sem querer. Há alguém perto de você precisando de uma \"cidade de refúgio\"? Você poderia ser esse lugar para essa pessoa?"
      },
      mission: {
        zh: "🧭 任務：逃城要讓人「一路跑得到」。看看地圖：從這裡到約旦的拉末（第 1 章）和比悉，三座城是怎麼分散在河東的南、中、北？",
        en: "🧭 Mission: A city of refuge had to be within running distance. Look at the map: how are Golan, Ramoth (Jordan, Chapter 1) and Bezer spread across the north, middle and south of the land east of the Jordan?",
        pt: "🧭 Missão: uma cidade de refúgio precisava estar ao alcance de quem corria. Olhe o mapa: como Golã, Ramote (Jordânia, Capítulo 1) e Bezer se espalham pelo norte, centro e sul da terra a leste do Jordão?"
      },
      quiz: {
        q: { zh: "哥蘭是給哪一種人逃去避難的城？", en: "Who could flee to Golan for refuge?", pt: "Quem podia fugir para Golã em busca de refúgio?" },
        options: [
          { zh: "逃避兵役的人", en: "People avoiding military service", pt: "Quem fugia do serviço militar" },
          { zh: "不小心誤殺了人的人", en: "Someone who killed a person by accident", pt: "Quem matou alguém sem querer" },
          { zh: "欠債還不起的人", en: "People who couldn't pay their debts", pt: "Quem não conseguia pagar dívidas" }
        ],
        answer: 1
      },
      howto: {
        zh: "薩赫姆・朱蘭在德拉西北約 25 公里，靠近雅爾穆克河谷，路況和檢查哨狀況常常改變，要請熟悉當地的司機帶路。村裡沒有遊客設施，請尊重村民隱私。⚠️ 目前狀況：這一帶靠近幾國交界，局勢比南部其他地方更敏感；敘利亞仍有旅遊警示。出發前一定要查自己國家外交部的最新警示，並請當地有經驗的旅行社判斷能不能去。",
        en: "Sahem al-Jawlan is about 25 km northwest of Daraa near the Yarmouk valley. Roads and checkpoints change often, so go with a driver who knows the area. There are no visitor facilities; please respect villagers' privacy. ⚠️ Current conditions: this area is close to several borders and more sensitive than other parts of the south, and travel warnings for Syria remain in place. Always check your foreign ministry's latest advice and let an experienced local agency judge whether a visit is possible.",
        pt: "Sahem al-Jawlan fica uns 25 km a noroeste de Daraa, perto do vale do Yarmuk. Estradas e postos de controle mudam com frequência, então vá com um motorista que conheça a região. Não há estrutura para visitantes; respeite a privacidade dos moradores. ⚠️ Situação atual: a área fica perto de várias fronteiras e é mais sensível que outras partes do sul, e continuam valendo alertas de viagem para a Síria. Confira sempre os alertas mais recentes do seu país e deixe uma agência local experiente avaliar se a visita é possível."
      },
      photo: null
    },

    tob: {
      name: { zh: "陀伯地（耶弗他的避難處）", en: "The Land of Tob (Jephthah's Refuge)", pt: "A Terra de Tobe (Refúgio de Jefté)" },
      place: { zh: "學者推測在塔伊貝（Et-Tayibeh），德拉東邊、靠近約旦邊境的村子（敘利亞有好幾個同名的塔伊貝）", en: "Probably Et-Tayibeh, a village east of Daraa near the Jordanian border (Syria has several villages with this name)", pt: "Provavelmente Et-Tayibeh, uma vila a leste de Daraa, perto da fronteira com a Jordânia (há várias vilas com esse nome na Síria)" },
      lat: 32.5633, lng: 36.2439, radius: 1500,
      certainty: "likely",
      verses: ["Judg 11:3"],
      story: {
        zh: "耶弗他是基列人，因為母親是妓女，被同父異母的兄弟趕出家門：「你不可在我們父家承受產業。」他逃到北邊的陀伯地，身邊聚集了一群「匪徒」。後來亞捫人來攻打基列，當初看不起他的基列長老，竟然跑到陀伯來求他回去帶兵。耶弗他回到基列的米斯巴（約旦第 2 章的隱藏關卡），成了以色列的士師。後來大衛的時候，亞捫人也曾僱用陀伯的兵來對抗大衛（撒下 10:6）。",
        en: "Jephthah was a Gileadite, but because his mother was a prostitute, his half-brothers drove him out: 'You will not inherit in our father's house.' He fled north to the land of Tob, where a band of 'worthless fellows' gathered around him. Later, when the Ammonites attacked Gilead, the same elders who had looked down on him came to Tob to beg him to lead their army. Jephthah returned to Mizpah of Gilead (a hidden level in Jordan's Chapter 2) and became a judge of Israel. In David's time, the Ammonites also hired soldiers from Tob to fight him (2 Sam 10:6).",
        pt: "Jefté era gileadita, mas, como a sua mãe era prostituta, os meios-irmãos o expulsaram: \"Não herdarás na casa de nosso pai.\" Ele fugiu para o norte, para a terra de Tobe, onde um bando de homens \"levianos\" se juntou a ele. Mais tarde, quando os amonitas atacaram Gileade, os mesmos anciãos que o desprezavam foram a Tobe implorar que ele comandasse o exército. Jefté voltou a Mispá de Gileade (fase secreta do Capítulo 2 da Jordânia) e se tornou juiz de Israel. Nos dias de Davi, os amonitas também contrataram soldados de Tobe para lutar contra ele (2Sm 10:6)."
      },
      reflect: {
        zh: "被家人趕走的人，後來成了全族的拯救者。你有沒有被人看不起、被推開的經驗？神會怎麼用那段日子？",
        en: "The man thrown out by his own family later rescued the whole clan. Have you ever been looked down on or pushed away? How might God use that season?",
        pt: "O homem expulso pela própria família depois salvou todo o clã. Você já foi desprezado ou rejeitado? Como Deus poderia usar esse tempo?"
      },
      mission: {
        zh: "🧭 任務：往南看向約旦的方向。耶弗他從這裡回家的路，就是往南穿過邊境、回到基列山地。想一想：他走這段路時，心裡是什麼感覺？",
        en: "🧭 Mission: Look south toward Jordan. Jephthah's road home ran south across today's border into the hills of Gilead. What do you think he felt as he walked it?",
        pt: "🧭 Missão: olhe para o sul, na direção da Jordânia. O caminho de Jefté de volta para casa seguia para o sul, cruzando a fronteira de hoje até as colinas de Gileade. O que você acha que ele sentiu nesse caminho?"
      },
      quiz: {
        q: { zh: "耶弗他為什麼會住到陀伯地？", en: "Why did Jephthah end up living in the land of Tob?", pt: "Por que Jefté foi morar na terra de Tobe?" },
        options: [
          { zh: "被同父異母的兄弟趕出家門", en: "His half-brothers drove him out", pt: "Os meios-irmãos o expulsaram de casa" },
          { zh: "被亞捫人擄走", en: "The Ammonites captured him", pt: "Os amonitas o capturaram" },
          { zh: "去那裡做生意", en: "He went there to trade", pt: "Ele foi lá para negociar" }
        ],
        answer: 0
      },
      howto: {
        zh: "塔伊貝在德拉東邊約 15 公里，離約旦邊境不遠。村子沒有遊客設施，在村外農田邊停一下就好，請尊重村民隱私。學者對陀伯在哪一個塔伊貝還有不同看法，所以這裡標「很可能」。⚠️ 目前狀況：敘利亞仍有旅遊警示，南部局勢變化快。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社安排。",
        en: "Et-Tayibeh is about 15 km east of Daraa, not far from the Jordanian border. The village has no visitor facilities; a short stop by the fields outside it is enough, and please respect villagers' privacy. Scholars still debate which Tayibeh is Tob, so this site is marked 'probable.' ⚠️ Current conditions: travel warnings for Syria remain in place, and the situation in the south changes quickly. Check your own foreign ministry's latest advice before going, and arrange the trip with an experienced local agency.",
        pt: "Et-Tayibeh fica uns 15 km a leste de Daraa, não muito longe da fronteira com a Jordânia. A vila não tem estrutura para visitantes; basta uma parada rápida junto aos campos fora dela, e respeite a privacidade dos moradores. Os estudiosos ainda discutem qual Tayibeh é Tobe, por isso o local está marcado como \"provável\". ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria, e a situação no sul muda rápido. Antes de ir, confira os alertas mais recentes do seu país e organize a viagem com uma agência local experiente."
      },
      photo: null
    },

    hauran: {
      name: { zh: "浩蘭平原", en: "The Hauran Plain", pt: "A Planície de Haurã" },
      place: { zh: "敘利亞南部的玄武岩大平原，德拉、布斯拉一帶都算", en: "The great basalt plain of southern Syria, including the areas around Daraa and Bosra", pt: "A grande planície de basalto do sul da Síria, incluindo as regiões de Daraa e Bosra" },
      lat: 32.7301, lng: 36.3681, radius: 25000,
      certainty: "area",
      verses: ["Ezek 47:16"],
      story: {
        zh: "以西結在被擄的日子裡看見一個異象：神要重新分地給以色列十二支派，並且清楚畫出地界，北邊的地界就經過「浩蘭」。浩蘭是一大片火山灰變成的黑色沃土，羅馬時代是帝國的「穀倉」，大量小麥從這裡運出去；到今天還是敘利亞重要的麥田。在被擄、失去一切的時候，神給以西結看的，是一張「將來還要回家」的地圖。",
        en: "In exile, Ezekiel saw a vision: God would divide the land again among the twelve tribes of Israel, and He traced the borders precisely—the northern line passed along 'the Hauran.' The Hauran is a wide plain of black soil formed from volcanic ash. In Roman times it was a 'breadbasket' of the empire, shipping out huge amounts of wheat, and it is still one of Syria's key wheat regions. When Ezekiel had lost everything in exile, God showed him a map of a future homecoming.",
        pt: "No exílio, Ezequiel teve uma visão: Deus dividiria de novo a terra entre as doze tribos de Israel e traçou as fronteiras com precisão — a linha norte passava por \"Haurã\". Haurã é uma ampla planície de terra negra formada por cinzas vulcânicas. No tempo dos romanos era um \"celeiro\" do império, de onde saíam enormes quantidades de trigo, e ainda é uma das principais regiões de trigo da Síria. Quando Ezequiel tinha perdido tudo no exílio, Deus lhe mostrou o mapa de uma volta para casa."
      },
      reflect: {
        zh: "以西結在最黑暗的時候，拿到一張「將來的地圖」。你現在需要神給你看見什麼樣的將來？",
        en: "In his darkest time, Ezekiel received a 'map of the future.' What kind of future do you need God to show you right now?",
        pt: "No seu tempo mais escuro, Ezequiel recebeu um \"mapa do futuro\". Que tipo de futuro você precisa que Deus lhe mostre agora?"
      },
      mission: {
        zh: "🧭 任務：這是區域站，在平原上任何地方都能蓋章。抓一把（或看一看）路邊的土：黑色的土就是火山灰，難怪這裡的麥子長得好。",
        en: "🧭 Mission: This is a regional stop—you can stamp anywhere on the plain. Pick up (or just look at) a handful of roadside soil: the black earth is volcanic ash, which is why wheat grows so well here.",
        pt: "🧭 Missão: esta é uma parada regional — dá para carimbar em qualquer lugar da planície. Pegue (ou só observe) um punhado de terra da beira da estrada: a terra negra é cinza vulcânica, e por isso o trigo cresce tão bem aqui."
      },
      quiz: {
        q: { zh: "浩蘭平原在羅馬時代最有名的是出產什麼？", en: "What was the Hauran plain most famous for producing in Roman times?", pt: "O que a planície de Haurã mais produzia no tempo dos romanos?" },
        options: [
          { zh: "葡萄酒", en: "Wine", pt: "Vinho" },
          { zh: "小麥", en: "Wheat", pt: "Trigo" },
          { zh: "乳香", en: "Frankincense", pt: "Incenso" }
        ],
        answer: 1
      },
      howto: {
        zh: "從約旦納西布邊境進入敘利亞後，往北、往東開的路大多經過浩蘭平原，德拉、布斯拉、亞斯他錄都在範圍裡，經過時就能蓋章。⚠️ 目前狀況：敘利亞仍有旅遊警示，南部各地狀況不同、變化快。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社安排路線。",
        en: "After entering Syria at the Nassib border, most roads north and east cross the Hauran plain; Daraa, Bosra and Ashtaroth are all inside it, so you can stamp as you pass. ⚠️ Current conditions: travel warnings for Syria remain in place, and conditions differ and change quickly across the south. Check your own foreign ministry's latest advice before going, and have an experienced local agency plan the route.",
        pt: "Depois de entrar na Síria pela fronteira de Nassib, a maioria das estradas para o norte e o leste atravessa a planície de Haurã; Daraa, Bosra e Astarote ficam dentro dela, então dá para carimbar de passagem. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria, e as condições variam e mudam rápido no sul. Antes de ir, confira os alertas mais recentes do seu país e peça a uma agência local experiente que planeje o roteiro."
      },
      photo: null
    },

    argob: {
      name: { zh: "亞珥歌伯／特拉可尼（拉賈熔岩區）", en: "Argob / Trachonitis (the Lajat)", pt: "Argobe / Traconites (o Lajat)" },
      place: { zh: "拉賈（Lajat）：德拉東北邊一大片凝固的熔岩高地", en: "The Lajat: a vast plateau of hardened lava northeast of Daraa", pt: "O Lajat: um enorme planalto de lava endurecida a nordeste de Daraa" },
      lat: 32.9695, lng: 36.4554, radius: 15000,
      certainty: "area",
      verses: ["Deut 3:4", "Luke 3:1"],
      story: {
        zh: "以色列人打敗噩王後，奪了「亞珥歌伯的全境」六十座城，城牆高、有門有閂。亞珥歌伯就是這片熔岩高地：黑色岩石亂成一片，很難行軍，卻很好防守。瑪拿西的子孫睚珥佔了這裡，把它叫做「哈倭特・睚珥」。所羅門時，基列的拉末（約旦第 1 章）的官員還管著「巴珊的亞珥歌伯地的大城六十座」（王上 4:13）。到了新約，這片地叫「特拉可尼」（希臘文「崎嶇之地」）。路加寫耶穌出來傳道的年代時，特別記下希律的「兄弟腓力作以土利亞和特拉可尼地方分封的王」。",
        en: "After defeating Og, Israel took 'all the region of Argob'—sixty cities with high walls, gates and bars. Argob is this lava plateau: a jumble of black rock that is hard to march through but easy to defend. Jair of Manasseh captured it and named it 'Havvoth-jair.' In Solomon's day, the official at Ramoth-gilead (Jordan, Chapter 1) still governed 'the sixty great cities of Argob' (1 Kgs 4:13). By New Testament times it was called 'Trachonitis' (Greek for 'rough country'). When Luke dated the start of Jesus' ministry, he noted that 'Herod's brother Philip was tetrarch of the region of Ituraea and Trachonitis.'",
        pt: "Depois de derrotar Ogue, Israel tomou \"toda a região de Argobe\" — sessenta cidades com muros altos, portas e trancas. Argobe é este planalto de lava: um amontoado de rochas negras difícil de atravessar com um exército, mas fácil de defender. Jair, de Manassés, o conquistou e o chamou de \"Havote-Jair\". Nos dias de Salomão, o oficial de Ramote de Gileade (Jordânia, Capítulo 1) ainda governava \"as sessenta grandes cidades de Argobe\" (1Rs 4:13). No Novo Testamento a região se chamava \"Traconites\" (\"terra áspera\", em grego). Quando Lucas datou o início do ministério de Jesus, registrou que \"seu irmão Filipe era o tetrarca da Itureia e da província de Traconites\"."
      },
      reflect: {
        zh: "這片崎嶇的黑石地，連路加都拿來當作福音故事的「時間座標」。神的故事是寫在真實的地圖和真實的歷史裡的。這對你的信仰有什麼意義？",
        en: "Luke used even this rough black land as a 'time stamp' for the gospel story. God's story is written into real maps and real history. What does that mean for your faith?",
        pt: "Lucas usou até esta terra áspera e negra como um \"marcador de tempo\" da história do evangelho. A história de Deus está escrita em mapas reais e numa história real. O que isso significa para a sua fé?"
      },
      mission: {
        zh: "🧭 任務：這是區域站，在熔岩區邊上就能蓋章。看看那些黑色石塊，想像六十座用這種石頭蓋的城。很多老村子的房子，到今天還是用整塊玄武岩做門和屋頂。",
        en: "🧭 Mission: This is a regional stop; you can stamp at the edge of the lava field. Look at the black boulders and imagine sixty cities built from them. In many old villages here, houses still have doors and roofs made of single slabs of basalt.",
        pt: "🧭 Missão: esta é uma parada regional; dá para carimbar na borda do campo de lava. Olhe as pedras negras e imagine sessenta cidades construídas com elas. Em muitas vilas antigas daqui, as casas ainda têm portas e telhados feitos de uma só laje de basalto."
      },
      quiz: {
        q: { zh: "以色列人在亞珥歌伯奪了幾座城？", en: "How many cities did Israel take in Argob?", pt: "Quantas cidades Israel tomou em Argobe?" },
        options: [
          { zh: "十二座", en: "Twelve", pt: "Doze" },
          { zh: "四十座", en: "Forty", pt: "Quarenta" },
          { zh: "六十座", en: "Sixty", pt: "Sessenta" }
        ],
        answer: 2
      },
      howto: {
        zh: "拉賈在德拉和大馬士革之間的公路東邊，往舍赫巴（Shahba）的路上就看得到熔岩區邊緣。熔岩區裡面路很難走、沒有手機訊號，不要自己走進去，在邊上看就好。⚠️ 目前狀況：敘利亞仍有旅遊警示，拉賈一帶和南部其他地方一樣狀況變化快。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社安排。",
        en: "The Lajat lies east of the Daraa–Damascus highway; on the road toward Shahba you can see the edge of the lava field. Inside, the ground is very rough and there is no phone signal—don't walk in on your own; view it from the edge. ⚠️ Current conditions: travel warnings for Syria remain in place, and conditions around the Lajat change quickly, as elsewhere in the south. Check your own foreign ministry's latest advice before going, and arrange the trip with an experienced local agency.",
        pt: "O Lajat fica a leste da rodovia Daraa–Damasco; na estrada para Shahba dá para ver a borda do campo de lava. Lá dentro o terreno é muito irregular e não há sinal de celular — não entre sozinho; observe da borda. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria, e as condições no Lajat mudam rápido, como no resto do sul. Antes de ir, confira os alertas mais recentes do seu país e organize a viagem com uma agência local experiente."
      },
      photo: "argob"
    },

    kenath: {
      name: { zh: "基納（卡納瓦特）", en: "Kenath (Qanawat)", pt: "Quenate (Qanawat)" },
      place: { zh: "卡納瓦特（Qanawat）的羅馬遺跡，蘇韋達東北邊約 7 公里", en: "The Roman ruins of Qanawat, about 7 km northeast of Suwayda", pt: "As ruínas romanas de Qanawat, cerca de 7 km a nordeste de Suwayda" },
      lat: 32.7562, lng: 36.6190, radius: 1000,
      certainty: "likely",
      verses: ["Num 32:42"],
      story: {
        zh: "以色列人分地時，瑪拿西支派的挪巴「去佔了基納和基納的鄉村，就按自己的名稱基納為挪巴」。有趣的是，「挪巴」這個新名字沒有留下來，三千年後，這座城還是叫「卡納瓦特」，跟原本的「基納」幾乎一樣。到了羅馬時代，它叫「卡納塔」，是新約「低加坡里」（十座希臘化城市）之一，跟約旦第 1 章的加大拉、傑拉什是同一群城市。今天還留著神廟、柱子，和後來改成教會的大會堂。",
        en: "When Israel divided the land, Nobah of the tribe of Manasseh 'went and took Kenath and its villages, and called it Nobah, after his own name.' Interestingly, the new name 'Nobah' didn't stick: three thousand years later the town is still called 'Qanawat,' almost the same as the original 'Kenath.' In Roman times it was 'Canatha,' one of the New Testament 'Decapolis' (ten Hellenistic cities), in the same group as Gadara and Jerash in Jordan's Chapter 1. Temples, columns and a great hall later turned into a church still stand today.",
        pt: "Na divisão da terra, Noba, da tribo de Manassés, \"foi e tomou Quenate e suas aldeias, e a chamou Noba, segundo o seu nome\". O curioso é que o novo nome \"Noba\" não pegou: três mil anos depois a cidade ainda se chama \"Qanawat\", quase igual ao original \"Quenate\". No tempo dos romanos era \"Canata\", uma das cidades da \"Decápolis\" do Novo Testamento (dez cidades helenísticas), do mesmo grupo de Gadara e Jerash, do Capítulo 1 da Jordânia. Templos, colunas e um grande salão depois transformado em igreja ainda estão de pé."
      },
      reflect: {
        zh: "挪巴想把自己的名字留在城上，結果沒留下來。你最想把自己的名字留在什麼上面？有什麼是比留名更長久的？",
        en: "Nobah tried to put his name on a city, and it didn't last. Where do you most want your name to remain? What lasts longer than a name?",
        pt: "Noba tentou deixar o seu nome numa cidade, e não durou. Onde você mais gostaria que o seu nome ficasse? O que dura mais do que um nome?"
      },
      mission: {
        zh: "🧭 任務：在遺跡裡找一找柱子和門楣上的雕刻：有些是羅馬神廟的花紋，有些是後來加上去的十字架。同一塊石頭，經歷了好幾個時代。",
        en: "🧭 Mission: Look for carvings on the columns and lintels in the ruins: some are Roman temple decorations, others are crosses added later. The same stones have lived through several ages.",
        pt: "🧭 Missão: procure entalhes nas colunas e vergas das ruínas: alguns são decorações de templos romanos, outros são cruzes acrescentadas depois. As mesmas pedras atravessaram várias épocas."
      },
      quiz: {
        q: { zh: "挪巴佔了基納之後，把城改成什麼名字？", en: "After capturing Kenath, what did Nobah rename it?", pt: "Depois de tomar Quenate, que nome Noba deu à cidade?" },
        options: [
          { zh: "睚珥", en: "Jair", pt: "Jair" },
          { zh: "挪巴，就是他自己的名字", en: "Nobah—his own name", pt: "Noba — o seu próprio nome" },
          { zh: "瑪拿西", en: "Manasseh", pt: "Manassés" }
        ],
        answer: 1
      },
      howto: {
        zh: "卡納瓦特在蘇韋達城東北邊約 7 公里，遺跡就在村子裡。⚠️ 目前狀況：蘇韋達省近年發生過衝突，狀況跟南部其他地方不同，而且變化很快；敘利亞仍有旅遊警示。出發前一定要查自己國家外交部的最新警示，並請當地有經驗的旅行社判斷能不能去。",
        en: "Qanawat is about 7 km northeast of the city of Suwayda, and the ruins are inside the village. ⚠️ Current conditions: Suwayda province has seen clashes in recent years; conditions there differ from the rest of the south and change quickly, and travel warnings for Syria remain in place. Always check your foreign ministry's latest advice and let an experienced local agency judge whether a visit is possible.",
        pt: "Qanawat fica uns 7 km a nordeste da cidade de Suwayda, e as ruínas ficam dentro da vila. ⚠️ Situação atual: a província de Suwayda teve confrontos nos últimos anos; as condições lá são diferentes do resto do sul e mudam rápido, e continuam valendo alertas de viagem para a Síria. Confira sempre os alertas mais recentes do seu país e deixe uma agência local experiente avaliar se a visita é possível."
      },
      photo: "kenath"
    },

    mountbashan: {
      name: { zh: "巴珊山（阿拉伯山）", en: "Mount Bashan (Jebel al-Arab)", pt: "Monte de Basã (Jebel al-Arab)" },
      place: { zh: "阿拉伯山（Jebel al-Arab，又叫德魯茲山）：蘇韋達一帶的火山山脈，最高約 1,800 公尺", en: "Jebel al-Arab (also called Jebel Druze): the volcanic range around Suwayda, rising to about 1,800 m", pt: "Jebel al-Arab (também chamado Jebel Druze): a cadeia vulcânica em torno de Suwayda, com até cerca de 1.800 m" },
      lat: 32.6667, lng: 36.7333, radius: 15000,
      certainty: "area",
      verses: ["Ps 68:15"],
      story: {
        zh: "詩篇 68 篇說：「巴珊山是神的山；巴珊山是多峰多嶺的山。」接著問：「你們多峰多嶺的山哪，為何斜看神所願居住的山？」巴珊山一大片火山錐，冬天常常積雪，比耶路撒冷的錫安山高大雄偉多了。詩人好像在說：高大的山啊，你們不用嫉妒那座小山；神選擇住在哪裡，不是看誰比較高、比較壯觀。很多學者認為詩篇說的巴珊山，就是今天的阿拉伯山。",
        en: "Psalm 68 says, 'The mountains of Bashan are majestic mountains; the mountains of Bashan are rugged.' Then it asks, 'Why do you look in envy, you rugged mountains, at the mountain where God chooses to reign?' Bashan's range of volcanic cones, often snowy in winter, is far higher and grander than Mount Zion in Jerusalem. The poet seems to say: you mighty mountains, don't be jealous of that small hill—God doesn't choose where to dwell by who is tallest or most impressive. Many scholars think the psalm's 'mountain of Bashan' is today's Jebel al-Arab.",
        pt: "O Salmo 68 diz: \"O monte de Deus é como o monte de Basã; é um monte bem alto, como o monte de Basã.\" E pergunta: \"Por que olhais com inveja, ó montes altos? A este monte Deus desejou para ser sua habitação.\" A cadeia de cones vulcânicos de Basã, muitas vezes com neve no inverno, é bem mais alta e imponente que o monte Sião, em Jerusalém. O poeta parece dizer: montes grandiosos, não tenham inveja daquele morro pequeno — Deus não escolhe onde morar por quem é mais alto ou mais impressionante. Muitos estudiosos acham que o \"monte de Basã\" do salmo é o atual Jebel al-Arab."
      },
      reflect: {
        zh: "神選了一座不起眼的小山，沒選雄偉的巴珊山。你有沒有覺得自己太普通、比不上別人？神看重的是什麼？",
        en: "God chose a modest hill instead of majestic Bashan. Do you ever feel too ordinary compared with others? What does God value?",
        pt: "Deus escolheu um morro modesto em vez do majestoso Basã. Você às vezes se sente comum demais perto dos outros? O que Deus valoriza?"
      },
      mission: {
        zh: "🧭 任務：這是區域站，看得到山脈就能蓋章。數一數你看得到幾個「峰」：詩篇說它是「多峰多嶺的山」。",
        en: "🧭 Mission: This is a regional stop; you can stamp wherever the range is in view. Count how many peaks you can see—the psalm calls it a mountain 'of many peaks.'",
        pt: "🧭 Missão: esta é uma parada regional; dá para carimbar onde a cadeia estiver à vista. Conte quantos cumes você consegue ver — o salmo o chama de \"monte bem alto\", de muitos picos."
      },
      quiz: {
        q: { zh: "詩篇 68 篇說，多峰多嶺的巴珊山「斜看」（嫉妒）哪一座山？", en: "In Psalm 68, the rugged mountains of Bashan look with envy at which mountain?", pt: "No Salmo 68, os montes altos de Basã olham com inveja para qual monte?" },
        options: [
          { zh: "神所願居住的山（錫安）", en: "The mountain where God chooses to dwell (Zion)", pt: "O monte que Deus escolheu para habitar (Sião)" },
          { zh: "黑門山", en: "Mount Hermon", pt: "O monte Hermom" },
          { zh: "尼波山", en: "Mount Nebo", pt: "O monte Nebo" }
        ],
        answer: 0
      },
      howto: {
        zh: "阿拉伯山在蘇韋達城周圍，從浩蘭平原往東看就看得到。冬天山上可能下雪、路面結冰。⚠️ 目前狀況：蘇韋達省近年發生過衝突，狀況跟南部其他地方不同，而且變化很快；敘利亞仍有旅遊警示。出發前一定要查自己國家外交部的最新警示，並請當地有經驗的旅行社判斷能不能去；從遠處的平原上看得到山，也能蓋章。",
        en: "Jebel al-Arab surrounds the city of Suwayda and can be seen looking east from the Hauran plain. In winter there may be snow and ice on the mountain roads. ⚠️ Current conditions: Suwayda province has seen clashes in recent years; conditions there differ from the rest of the south and change quickly, and travel warnings for Syria remain in place. Always check your foreign ministry's latest advice and let an experienced local agency judge whether a visit is possible; you can also stamp from the plain where the mountains are in view.",
        pt: "O Jebel al-Arab fica em torno da cidade de Suwayda e pode ser visto olhando para o leste a partir da planície de Haurã. No inverno pode haver neve e gelo nas estradas da montanha. ⚠️ Situação atual: a província de Suwayda teve confrontos nos últimos anos; as condições lá são diferentes do resto do sul e mudam rápido, e continuam valendo alertas de viagem para a Síria. Confira sempre os alertas mais recentes do seu país e deixe uma agência local experiente avaliar se a visita é possível; também dá para carimbar da planície, de onde se veem as montanhas."
      },
      photo: "mountbashan"
    },

    salecah: {
      name: { zh: "撒迦（薩爾哈德）", en: "Salecah (Salkhad)", pt: "Salcá (Salkhad)" },
      place: { zh: "薩爾哈德（Salkhad）：蘇韋達南邊一座火山錐上的古城堡", en: "Salkhad: an old castle on a volcanic cone south of Suwayda", pt: "Salkhad: um castelo antigo sobre um cone vulcânico ao sul de Suwayda" },
      lat: 32.4939, lng: 36.7105, radius: 1500,
      certainty: "likely",
      verses: ["Deut 3:10"],
      story: {
        zh: "摩西回顧以色列人打下的地：「基列全地、巴珊全地，直到撒迦和以得來，都是巴珊王噩國內的城邑。」以得來在西邊，撒迦在東邊，兩座城一東一西，標出了巴珊的範圍。後來迦得支派住在巴珊地「直到撒迦」（代上 5:11）。撒迦就是今天的薩爾哈德，城建在一座死火山的火山錐上，山頂有中世紀的城堡，往東一望就是沙漠。它是巴珊的最東邊，也是以色列人在河東得地的東邊盡頭。",
        en: "Moses recalled the land Israel had taken: 'all of Gilead, and all of Bashan, as far as Salecah and Edrei, cities of the kingdom of Og in Bashan.' Edrei in the west and Salecah in the east marked out the extent of Bashan. Later the tribe of Gad lived in Bashan 'as far as Salecah' (1 Chr 5:11). Salecah is today's Salkhad, built on the cone of an extinct volcano, with a medieval castle on top and the desert stretching away to the east. It was the eastern edge of Bashan—and the eastern limit of the land Israel took east of the Jordan.",
        pt: "Moisés relembrou a terra que Israel tinha tomado: \"todo Gileade, e todo Basã até Salcá e Edrei, cidades do reino de Ogue em Basã\". Edrei, a oeste, e Salcá, a leste, marcavam a extensão de Basã. Mais tarde a tribo de Gade habitou em Basã \"até Salcá\" (1Cr 5:11). Salcá é a atual Salkhad, construída sobre o cone de um vulcão extinto, com um castelo medieval no alto e o deserto se estendendo para o leste. Era o limite leste de Basã — e o limite leste da terra que Israel tomou a leste do Jordão."
      },
      reflect: {
        zh: "撒迦是「邊界」：再過去就是沙漠。你的生活裡有沒有需要設下的界線，讓你守住神給你的東西？",
        en: "Salecah was a boundary: beyond it lay the desert. Are there boundaries you need to set in your life to protect what God has given you?",
        pt: "Salcá era uma fronteira: depois dela vinha o deserto. Há limites que você precisa estabelecer na sua vida para proteger o que Deus lhe deu?"
      },
      mission: {
        zh: "🧭 任務：找一個看得到東方的地方。綠色的農地在哪裡結束、沙漠從哪裡開始？那條線，大概就是三千年前巴珊的東界。",
        en: "🧭 Mission: Find a spot with a view to the east. Where does the green farmland end and the desert begin? That line is roughly the eastern border of Bashan three thousand years ago.",
        pt: "🧭 Missão: procure um lugar com vista para o leste. Onde termina a terra verde de cultivo e começa o deserto? Essa linha é mais ou menos a fronteira leste de Basã de três mil anos atrás."
      },
      quiz: {
        q: { zh: "申命記說巴珊王噩的國「直到撒迦和」哪一座城？", en: "Deuteronomy says Og's kingdom reached 'as far as Salecah and' which city?", pt: "Deuteronômio diz que o reino de Ogue ia \"até Salcá e\" qual cidade?" },
        options: [
          { zh: "希實本", en: "Heshbon", pt: "Hesbom" },
          { zh: "大馬士革", en: "Damascus", pt: "Damasco" },
          { zh: "以得來", en: "Edrei", pt: "Edrei" }
        ],
        answer: 2
      },
      howto: {
        zh: "薩爾哈德在蘇韋達城南邊約 30 公里，城堡在城中央的火山錐上，從城裡就看得到。⚠️ 目前狀況：蘇韋達省近年發生過衝突，狀況跟南部其他地方不同，而且變化很快；敘利亞仍有旅遊警示。出發前一定要查自己國家外交部的最新警示，並請當地有經驗的旅行社判斷能不能去。",
        en: "Salkhad is about 30 km south of the city of Suwayda; the castle sits on the volcanic cone in the middle of town and can be seen from the streets. ⚠️ Current conditions: Suwayda province has seen clashes in recent years; conditions there differ from the rest of the south and change quickly, and travel warnings for Syria remain in place. Always check your foreign ministry's latest advice and let an experienced local agency judge whether a visit is possible.",
        pt: "Salkhad fica uns 30 km ao sul da cidade de Suwayda; o castelo fica no cone vulcânico no centro da cidade e pode ser visto das ruas. ⚠️ Situação atual: a província de Suwayda teve confrontos nos últimos anos; as condições lá são diferentes do resto do sul e mudam rápido, e continuam valendo alertas de viagem para a Síria. Confira sempre os alertas mais recentes do seu país e deixe uma agência local experiente avaliar se a visita é possível."
      },
      photo: "salecah"
    },

    bosra: {
      name: { zh: "布斯拉（延伸站）", en: "Bosra (Bonus Stop)", pt: "Bosra (Parada Extra)" },
      place: { zh: "布斯拉古城（Busra al-Sham），聯合國世界遺產，德拉東邊約 40 公里", en: "The ancient city of Bosra (Busra al-Sham), a UNESCO World Heritage Site about 40 km east of Daraa", pt: "A cidade antiga de Bosra (Busra al-Sham), Patrimônio Mundial da UNESCO, a cerca de 40 km a leste de Daraa" },
      lat: 32.5181, lng: 36.4814, radius: 1200,
      certainty: "tradition",
      verses: ["Gal 1:17"],
      story: {
        zh: "聖經沒有直接提到布斯拉，所以這是「延伸站」。它原本是拿巴天王國北方的大城（南方的京城是約旦的佩特拉），西元 106 年羅馬併吞拿巴天，改設「阿拉伯行省」，首府就放在布斯拉。保羅在大馬士革路上遇見主以後，說自己「往阿拉伯去，後又回到大馬士革」：這個「阿拉伯」指的就是拿巴天人的地，可能包括這一帶。後來布斯拉很早就有主教。伊斯蘭的傳統也說，少年穆罕默德跟商隊來到這裡，遇見一位叫巴希拉的基督徒修士。今天最壯觀的是保存完整的羅馬劇場，外面被後來的城堡整個包起來。",
        en: "The Bible doesn't mention Bosra directly, so this is a 'bonus stop.' It was the great northern city of the Nabataean kingdom (whose southern capital was Petra in Jordan). In AD 106 Rome annexed the Nabataeans and created the 'Province of Arabia,' with Bosra as its capital. After meeting the Lord on the Damascus road, Paul says he 'went away into Arabia, and returned again to Damascus'—that 'Arabia' was Nabataean land, possibly including this area. Bosra later had a bishop very early. Islamic tradition also tells that the young Muhammad came here with a caravan and met a Christian monk named Bahira. The highlight today is a superbly preserved Roman theater, completely wrapped inside a later fortress.",
        pt: "A Bíblia não cita Bosra diretamente, por isso esta é uma \"parada extra\". Ela era a grande cidade do norte do reino nabateu (cuja capital no sul era Petra, na Jordânia). Em 106 d.C., Roma anexou os nabateus e criou a \"Província da Arábia\", com capital em Bosra. Depois de encontrar o Senhor no caminho de Damasco, Paulo diz que \"partiu para a Arábia, e voltou outra vez a Damasco\" — essa \"Arábia\" era a terra dos nabateus, talvez incluindo esta região. Bosra teve bispo bem cedo. A tradição islâmica também conta que o jovem Maomé veio aqui com uma caravana e encontrou um monge cristão chamado Bahira. O destaque hoje é um teatro romano muito bem conservado, todo envolvido por uma fortaleza construída depois."
      },
      reflect: {
        zh: "保羅遇見主以後，沒有馬上去耶路撒冷，而是先到「阿拉伯」安靜一段時間。你最近有沒有給自己一段安靜、跟神獨處的時間？",
        en: "After meeting the Lord, Paul didn't rush to Jerusalem; he first went quietly into 'Arabia.' Have you given yourself a quiet season alone with God lately?",
        pt: "Depois de encontrar o Senhor, Paulo não correu para Jerusalém; primeiro foi em silêncio para a \"Arábia\". Você tem se dado um tempo quieto, a sós com Deus?"
      },
      mission: {
        zh: "🧭 任務：坐在羅馬劇場的石階上，小聲說一句話，請同伴坐在最上面聽聽看。羅馬人的劇場設計，讓舞台上的聲音傳得到幾千人的耳朵。",
        en: "🧭 Mission: Sit on the stone steps of the Roman theater and say something softly while a friend listens from the top row. Roman theaters were designed so a voice on stage could reach thousands of ears.",
        pt: "🧭 Missão: sente-se nos degraus de pedra do teatro romano e diga algo baixinho enquanto um amigo escuta da última fileira. Os teatros romanos eram feitos para que uma voz no palco chegasse a milhares de ouvidos."
      },
      quiz: {
        q: { zh: "羅馬併吞拿巴天王國後，布斯拉成了哪一個行省的首府？", en: "After Rome annexed the Nabataean kingdom, Bosra became the capital of which province?", pt: "Depois que Roma anexou o reino nabateu, Bosra virou capital de qual província?" },
        options: [
          { zh: "敘利亞行省", en: "The Province of Syria", pt: "A Província da Síria" },
          { zh: "阿拉伯行省", en: "The Province of Arabia", pt: "A Província da Arábia" },
          { zh: "猶太行省", en: "The Province of Judea", pt: "A Província da Judeia" }
        ],
        answer: 1
      },
      howto: {
        zh: "布斯拉在德拉東邊約 40 公里，離約旦邊境不遠，劇場和古城在現代城鎮旁邊。遺跡很大，最好預留 2～3 小時，帶水和帽子。⚠️ 目前狀況：古蹟開放時間和門票規定可能改變，敘利亞仍有旅遊警示，南部局勢變化快。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社安排。",
        en: "Bosra is about 40 km east of Daraa, not far from the Jordanian border; the theater and old city sit beside the modern town. The site is large—allow 2–3 hours and bring water and a hat. ⚠️ Current conditions: opening hours and ticket rules may change, travel warnings for Syria remain in place, and the situation in the south changes quickly. Check your own foreign ministry's latest advice before going, and arrange the trip with an experienced local agency.",
        pt: "Bosra fica uns 40 km a leste de Daraa, não muito longe da fronteira com a Jordânia; o teatro e a cidade antiga ficam ao lado da cidade moderna. O sítio é grande — reserve 2–3 horas e leve água e chapéu. ⚠️ Situação atual: horários e regras de ingresso podem mudar, continuam valendo alertas de viagem para a Síria, e a situação no sul muda rápido. Antes de ir, confira os alertas mais recentes do seu país e organize a viagem com uma agência local experiente."
      },
      photo: "bosra"
    },

    // ===== 第 B 章：大馬士革（2026-12-30）。必去站都在舊城和城外半小時車程內 =====
    damascus: {
      name: { zh: "大馬士革古城", en: "The Old City of Damascus", pt: "A Cidade Velha de Damasco" },
      place: { zh: "大馬士革舊城，城牆圍起來的老城區，聯合國世界遺產", en: "The walled Old City of Damascus, a UNESCO World Heritage Site", pt: "A Cidade Velha murada de Damasco, Patrimônio Mundial da UNESCO" },
      lat: 33.5108, lng: 36.3080, radius: 1000,
      certainty: "yes",
      verses: ["Gen 15:2", "Acts 9:2"],
      story: {
        zh: "大馬士革是世界上最古老、一直有人住的城市之一。聖經很早就提到它：亞伯拉罕追趕擄走羅得的四王，一直追到「大馬士革北邊的何把」；他還沒有兒子時，打算讓「大馬士革人以利以謝」繼承家業。後來這裡是亞蘭（敘利亞）的京城，亞蘭王和以色列打了好幾代的仗。到了新約，城裡有好幾間猶太會堂，也已經有跟隨耶穌的人。掃羅就是拿著大祭司的文書，要來把這些「信奉這道的人」綁回耶路撒冷——沒想到，他自己在這座城裡改變了一生。",
        en: "Damascus is one of the oldest continuously inhabited cities in the world, and the Bible mentions it very early. Abraham chased the four kings who had captured Lot all the way to 'Hobah, which is on the left hand (north) of Damascus'; and before he had a son, he expected 'Eliezer of Damascus' to inherit his household. Later it was the capital of Aram (Syria), whose kings fought Israel for generations. By New Testament times the city had several synagogues—and followers of Jesus too. Saul came carrying letters from the high priest to bring anyone 'of the Way' back to Jerusalem in chains. Instead, it was his own life that changed in this city.",
        pt: "Damasco é uma das cidades mais antigas do mundo habitadas sem interrupção, e a Bíblia fala dela muito cedo. Abraão perseguiu os quatro reis que tinham levado Ló até \"Hobá, que fica à esquerda (ao norte) de Damasco\"; e, antes de ter filho, achava que \"Eliézer de Damasco\" herdaria a sua casa. Depois, ela foi a capital de Arã (Síria), cujos reis lutaram contra Israel por gerações. Nos tempos do Novo Testamento, a cidade tinha várias sinagogas — e também seguidores de Jesus. Saulo veio com cartas do sumo sacerdote para levar presos a Jerusalém os que fossem \"do Caminho\". Mas foi a vida dele que mudou nesta cidade."
      },
      reflect: {
        zh: "掃羅進大馬士革時，以為自己是來「抓人」的；結果是神來「抓住」他。你有沒有哪一次，原本的計畫被神完全翻轉？",
        en: "Saul entered Damascus thinking he had come to seize others; instead, God seized him. Has God ever completely turned one of your plans around?",
        pt: "Saulo entrou em Damasco achando que vinha prender os outros; em vez disso, foi Deus quem o alcançou. Deus já virou de ponta-cabeça algum plano seu?"
      },
      mission: {
        zh: "🧭 任務：在舊城的巷子裡找一扇古老的門或一段老城牆，摸摸看。想一想：從亞伯拉罕、乃縵到保羅，這座城看過多少人來來去去？",
        en: "🧭 Mission: In the Old City's alleys, find an ancient doorway or a stretch of old wall and touch it. From Abraham to Naaman to Paul—how many people has this city watched come and go?",
        pt: "🧭 Missão: nos becos da Cidade Velha, encontre uma porta antiga ou um trecho de muralha e toque nele. De Abraão a Naamã e a Paulo — quantas pessoas esta cidade já viu chegar e partir?"
      },
      quiz: {
        q: { zh: "亞伯拉罕還沒有兒子時，以為誰會繼承他的家業？", en: "Before he had a son, who did Abraham expect to inherit his household?", pt: "Antes de ter filho, quem Abraão achava que herdaria a sua casa?" },
        options: [
          { zh: "他的姪子羅得", en: "His nephew Lot", pt: "Seu sobrinho Ló" },
          { zh: "大馬士革人以利以謝", en: "Eliezer of Damascus", pt: "Eliézer de Damasco" },
          { zh: "撒拉的使女夏甲", en: "Sarah's servant Hagar", pt: "Agar, a serva de Sara" }
        ],
        answer: 1
      },
      howto: {
        zh: "舊城大約東西 1.5 公里、南北 1 公里，倭馬亞清真寺在中間偏北，直街橫穿南半邊。走路逛最方便，巷子很窄、很容易迷路，可以先在離線地圖存好位置。舊城裡任何地方都能蓋這一站。⚠️ 目前狀況：敘利亞仍有旅遊警示，各地狀況隨時會變。出發前查自己國家外交部的最新警示，住宿和行程請當地有經驗的旅行社安排。",
        en: "The Old City is about 1.5 km east to west and 1 km north to south; the Umayyad Mosque sits a little north of center and Straight Street crosses the southern half. Walking is easiest. The alleys are narrow and confusing, so save locations on an offline map first. You can stamp this stop anywhere inside the Old City. ⚠️ Current conditions: travel warnings for Syria remain in place, and the situation can change at any time. Check your own foreign ministry's latest advice before going, and book lodging and plans through an experienced local agency.",
        pt: "A Cidade Velha tem cerca de 1,5 km de leste a oeste e 1 km de norte a sul; a Mesquita dos Omíadas fica um pouco ao norte do centro, e a Rua Direita atravessa a metade sul. O melhor é andar a pé. Os becos são estreitos e confusos, então salve os lugares num mapa offline antes. Você pode carimbar esta parada em qualquer lugar da Cidade Velha. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria, e a situação pode mudar a qualquer momento. Antes de ir, confira os alertas mais recentes do seu país e reserve hospedagem e passeios com uma agência local experiente."
      },
      photo: "damascus"
    },

    straightst: {
      name: { zh: "直街", en: "Straight Street", pt: "A Rua Direita" },
      place: { zh: "舊城裡從西門（Bab al-Jabiya）到東門（Bab Sharqi）的大街，約 1.5 公里", en: "The Old City's main street from the West Gate (Bab al-Jabiya) to the East Gate (Bab Sharqi), about 1.5 km", pt: "A rua principal da Cidade Velha, do Portão Oeste (Bab al-Jabiya) ao Portão Leste (Bab Sharqi), cerca de 1,5 km" },
      lat: 33.5092, lng: 36.3114, radius: 300,
      points: [{ lat: 33.5094, lng: 36.3010 }, { lat: 33.5098, lng: 36.3160 }],
      certainty: "yes",
      verses: ["Acts 9:11"],
      story: {
        zh: "掃羅在城外被大光照倒，起來時眼睛什麼都看不見，被人牽著手進了大馬士革。他三天看不見、不吃也不喝。主在異象中對亞拿尼亞說：「起來！往直街去，在猶大的家裡，訪問一個大數人，名叫掃羅。他正禱告。」直街是羅馬人規劃的東西向大道，在彎彎曲曲的舊城巷子裡，它真的特別「直」。兩千年後，這條街還在原來的位置，街上還看得到羅馬時代的拱門，兩旁擠滿了小店。",
        en: "Struck down by a great light outside the city, Saul got up unable to see and was led by the hand into Damascus. For three days he was blind and neither ate nor drank. Then the Lord said to Ananias in a vision, 'Arise, and go to the street which is called Straight, and inquire in the house of Judah for one named Saul, a man of Tarsus. For behold, he is praying.' Straight Street was the Romans' planned east–west avenue, and among the Old City's twisting alleys it really is remarkably straight. Two thousand years later it still runs in the same place, with a Roman-era arch still standing and little shops crowded along both sides.",
        pt: "Derrubado por uma grande luz fora da cidade, Saulo se levantou sem conseguir ver e foi levado pela mão até Damasco. Por três dias ficou cego e não comeu nem bebeu. Então o Senhor disse a Ananias numa visão: \"Levanta-te, e vai à rua chamada Direita, e pergunta na casa de Judas por um chamado Saulo, de Tarso\"; porque ele estava orando. A Rua Direita era a avenida leste–oeste planejada pelos romanos e, no meio dos becos tortos da Cidade Velha, ela é mesmo bem reta. Dois mil anos depois, continua no mesmo lugar, com um arco da época romana ainda de pé e lojinhas apertadas dos dois lados."
      },
      reflect: {
        zh: "掃羅在看不見的三天裡做了什麼？他在禱告。當你的眼前一片黑、看不到下一步時，你會怎麼做？",
        en: "What did Saul do during his three dark days? He prayed. When everything ahead of you goes dark and you can't see the next step, what do you do?",
        pt: "O que Saulo fez nos três dias no escuro? Ele orou. Quando tudo à sua frente fica escuro e você não enxerga o próximo passo, o que você faz?"
      },
      mission: {
        zh: "🧭 任務：從直街的一頭走到另一頭（或走一段），數數看經過幾條岔出去的彎曲小巷。想像亞拿尼亞走在這條街上，一邊走一邊想：「我真的要去找那個人嗎？」",
        en: "🧭 Mission: Walk Straight Street from one end to the other (or part of it) and count how many winding side alleys branch off. Picture Ananias walking this street, wondering, 'Do I really have to go find that man?'",
        pt: "🧭 Missão: percorra a Rua Direita de uma ponta à outra (ou um trecho) e conte quantos becos tortos saem dela. Imagine Ananias andando por esta rua e pensando: \"Eu tenho mesmo que ir procurar aquele homem?\""
      },
      quiz: {
        q: { zh: "主叫亞拿尼亞去直街找掃羅，掃羅住在誰的家裡？", en: "When the Lord sent Ananias to Straight Street, whose house was Saul staying in?", pt: "Quando o Senhor mandou Ananias à Rua Direita, em casa de quem Saulo estava?" },
        options: [
          { zh: "巴拿巴的家", en: "The house of Barnabas", pt: "Na casa de Barnabé" },
          { zh: "硝皮匠西門的家", en: "The house of Simon the tanner", pt: "Na casa de Simão, o curtidor" },
          { zh: "猶大的家", en: "The house of Judah", pt: "Na casa de Judas" }
        ],
        answer: 2
      },
      howto: {
        zh: "直街就是今天的 Medhat Pasha 市集街（西段，有屋頂）和 Bab Sharqi 街（東段）。從西門或東門進去都可以，整條街走完約 20～30 分鐘；羅馬拱門在中段偏東。街上兩頭和中間都能蓋章。人多時注意隨身物品。⚠️ 目前狀況：敘利亞仍有旅遊警示。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社或嚮導同行。",
        en: "Straight Street is today's Medhat Pasha souq (the covered western part) and Bab Sharqi Street (the eastern part). Enter from either the West or East Gate; walking the whole street takes about 20–30 minutes, and the Roman arch is a bit east of the middle. You can stamp at either end or in the middle. Watch your belongings in crowds. ⚠️ Current conditions: travel warnings for Syria remain in place. Check your own foreign ministry's latest advice before going, and travel with an experienced local agency or guide.",
        pt: "A Rua Direita é hoje o mercado Medhat Pasha (a parte oeste, coberta) e a rua Bab Sharqi (a parte leste). Entre pelo Portão Oeste ou pelo Leste; percorrer a rua inteira leva uns 20–30 minutos, e o arco romano fica um pouco a leste do meio. Dá para carimbar nas duas pontas ou no meio. Cuidado com seus pertences quando estiver cheio. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria. Antes de ir, confira os alertas mais recentes do seu país e viaje com uma agência ou um guia local experiente."
      },
      photo: "straightst"
    },

    ananias: {
      name: { zh: "亞拿尼亞的家（傳統地點）", en: "The House of Ananias (Traditional Site)", pt: "A Casa de Ananias (Local Tradicional)" },
      place: { zh: "舊城東邊、東門附近的地下小教堂", en: "An underground chapel near the East Gate in the eastern Old City", pt: "Uma capela subterrânea perto do Portão Leste, na parte leste da Cidade Velha" },
      lat: 33.5114, lng: 36.3175, radius: 200,
      certainty: "tradition",
      verses: ["Acts 9:13-15", "Acts 9:17"],
      story: {
        zh: "主叫亞拿尼亞去找掃羅，亞拿尼亞嚇壞了：「主啊，我聽見許多人說：這人怎樣在耶路撒冷多多苦害你的聖徒。」他知道掃羅就是來抓他們的人。主說：「你只管去！他是我所揀選的器皿。」亞拿尼亞去了，把手按在掃羅身上，第一句話是：「兄弟掃羅」。掃羅的眼睛像有鱗片掉下來，又能看見了，就起來受了洗。這間地下小教堂，傳統上就是亞拿尼亞的家；考古學家在這裡找到過拜占庭時期教堂的遺跡，可見很早就有人在這裡紀念他。",
        en: "When the Lord told Ananias to go find Saul, Ananias was terrified: 'Lord, I have heard from many about this man, how much evil he did to your saints at Jerusalem.' He knew Saul was the man coming to arrest them. The Lord said, 'Go your way, for he is my chosen vessel.' Ananias went, laid his hands on Saul, and his first words were, 'Brother Saul.' Something like scales fell from Saul's eyes, he could see again, and he got up and was baptized. By tradition this little underground chapel is Ananias's house; remains of a Byzantine-era church have been found here, showing that people remembered him at this spot very early.",
        pt: "Quando o Senhor mandou Ananias procurar Saulo, Ananias ficou apavorado: \"Senhor, eu ouvi de muitos sobre este homem, quantos males ele tem feito aos teus santos em Jerusalém.\" Ele sabia que Saulo era quem vinha prendê-los. O Senhor disse: \"Vai, porque este me é um vaso escolhido.\" Ananias foi, pôs as mãos sobre Saulo, e as suas primeiras palavras foram: \"Irmão Saulo\". Caiu dos olhos de Saulo algo como escamas, ele voltou a ver, levantou-se e foi batizado. Segundo a tradição, esta pequena capela subterrânea é a casa de Ananias; foram encontrados aqui restos de uma igreja da época bizantina, sinal de que ele era lembrado neste lugar desde muito cedo."
      },
      reflect: {
        zh: "亞拿尼亞怕得要命，還是去了；他開口的第一句話是「兄弟」。有沒有一個你害怕、不想靠近的人，神可能正要你去叫他一聲「兄弟」或「姊妹」？",
        en: "Ananias was terrified, but he went—and his first word was 'Brother.' Is there someone you fear or avoid whom God may be asking you to call 'brother' or 'sister'?",
        pt: "Ananias estava apavorado, mas foi — e a sua primeira palavra foi \"Irmão\". Existe alguém de quem você tem medo ou que evita, a quem Deus talvez esteja pedindo que você chame de \"irmão\" ou \"irmã\"?"
      },
      mission: {
        zh: "🧭 任務：走下階梯進到小教堂，安靜坐一分鐘。在心裡說出一個人的名字，在名字前面加上「兄弟」或「姊妹」，為他禱告。",
        en: "🧭 Mission: Walk down the steps into the chapel and sit quietly for a minute. Silently say someone's name with 'Brother' or 'Sister' in front of it, and pray for them.",
        pt: "🧭 Missão: desça os degraus até a capela e fique em silêncio por um minuto. Diga em pensamento o nome de alguém com \"Irmão\" ou \"Irmã\" na frente e ore por essa pessoa."
      },
      quiz: {
        q: { zh: "亞拿尼亞見到掃羅時，開口說的第一句話是什麼？", en: "What were Ananias's first words when he met Saul?", pt: "Quais foram as primeiras palavras de Ananias ao encontrar Saulo?" },
        options: [
          { zh: "「你這逼迫人的！」", en: "'You persecutor!'", pt: "\"Seu perseguidor!\"" },
          { zh: "「兄弟掃羅」", en: "'Brother Saul'", pt: "\"Irmão Saulo\"" },
          { zh: "「平安歸與這家」", en: "'Peace to this house'", pt: "\"Paz a esta casa\"" }
        ],
        answer: 1
      },
      howto: {
        zh: "從東門（Bab Sharqi）進舊城，往北轉進 Hanania 街，走幾分鐘就到，入口是一個小院子，往下走階梯進教堂。開放時間不固定，中午和宗教節日可能關門，可以先問旅館或嚮導。這是仍在使用的教堂，請輕聲、穿著端莊。⚠️ 目前狀況：敘利亞仍有旅遊警示。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社或嚮導同行。",
        en: "Enter the Old City by the East Gate (Bab Sharqi) and turn north into Hanania Street; it's a few minutes' walk. The entrance is a small courtyard, with steps down into the chapel. Opening hours vary and it may close at midday or on holy days, so ask your hotel or guide first. It is a working church: please keep your voice low and dress modestly. ⚠️ Current conditions: travel warnings for Syria remain in place. Check your own foreign ministry's latest advice before going, and travel with an experienced local agency or guide.",
        pt: "Entre na Cidade Velha pelo Portão Leste (Bab Sharqi) e vire para o norte na rua Hanania; são poucos minutos a pé. A entrada é um pequeno pátio, com degraus que descem até a capela. O horário varia e ela pode fechar ao meio-dia ou em dias santos, então pergunte antes no hotel ou ao guia. É uma igreja em uso: fale baixo e vista-se com modéstia. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria. Antes de ir, confira os alertas mais recentes do seu país e viaje com uma agência ou um guia local experiente."
      },
      photo: "ananias"
    },

    paulwindow: {
      name: { zh: "保羅縋筐的城牆（聖保羅小教堂，傳統地點）", en: "Where Paul Was Let Down the Wall (St. Paul's Chapel, Traditional Site)", pt: "Onde Paulo Desceu pela Muralha (Capela de São Paulo, Local Tradicional)" },
      place: { zh: "舊城東南角的凱桑門（Bab Kisan）", en: "Bab Kisan, the gate at the southeast corner of the Old City", pt: "Bab Kisan, o portão no canto sudeste da Cidade Velha" },
      lat: 33.5066, lng: 36.3156, radius: 200,
      certainty: "tradition",
      verses: ["2 Cor 11:32-33"],
      story: {
        zh: "掃羅受洗以後，馬上在大馬士革的會堂裡傳講耶穌是神的兒子，聽見的人都很驚奇：這不就是來抓基督徒的那個人嗎？過了些日子，有人計謀要殺他，晝夜在城門守著。門徒就在夜間用筐子，從城牆上的窗口把他縋了下去。多年後保羅寫信給哥林多教會，列出自己受過的苦，最後一件就是這件：「在大馬士革的亞哩達王手下的提督把守大馬士革城，要捉拿我，我就從窗戶中，在筐子裡，從城牆上被人縋下去。」亞哩達就是佩特拉的拿巴天王。傳統上，保羅就是從凱桑門這一帶被縋下去的；今天的小教堂用舊城門的石頭蓋成。",
        en: "Right after his baptism, Saul began preaching in the synagogues of Damascus that Jesus is the Son of God, and everyone was amazed: wasn't this the man who came to arrest Christians? After some days, there was a plot to kill him, and the gates were watched day and night. So the disciples lowered him in a basket at night through an opening in the wall. Years later, listing his sufferings for the church in Corinth, Paul ended with this one: 'In Damascus the governor under King Aretas guarded the city of the Damascenes desiring to arrest me. Through a window I was let down in a basket by the wall.' Aretas was the Nabataean king of Petra. By tradition Paul was let down near Bab Kisan; today's chapel is built from the stones of the old gate.",
        pt: "Logo depois do batismo, Saulo começou a pregar nas sinagogas de Damasco que Jesus é o Filho de Deus, e todos ficavam espantados: não era este o homem que veio prender os cristãos? Passados alguns dias, houve um plano para matá-lo, e as portas eram vigiadas dia e noite. Então os discípulos o desceram à noite num cesto por uma abertura da muralha. Anos depois, ao listar os seus sofrimentos para a igreja de Corinto, Paulo terminou com este: em Damasco, o governador do rei Aretas guardava a cidade para prendê-lo, e ele foi descido num cesto por uma janela da muralha. Aretas era o rei nabateu de Petra. Segundo a tradição, Paulo foi descido perto de Bab Kisan; a capela de hoje foi construída com as pedras do antigo portão."
      },
      reflect: {
        zh: "保羅列出自己的「苦難清單」時，最後一件不是英勇的事，而是半夜坐在筐子裡狼狽逃跑。他說：「我若必須自誇，就誇那關乎我軟弱的事。」你願意讓別人看見你的哪一個「筐子時刻」？",
        en: "When Paul listed his hardships, the last one wasn't heroic at all—it was fleeing at night in a basket. He said, 'If I must boast, I will boast of the things that concern my weakness.' Which 'basket moment' of yours would you let others see?",
        pt: "Quando Paulo listou as suas dificuldades, a última não foi nada heroica — foi fugir de noite num cesto. Ele disse que, se fosse preciso gloriar-se, se gloriaria da sua fraqueza. Qual \"momento do cesto\" seu você deixaria os outros verem?"
      },
      mission: {
        zh: "🧭 任務：站在城牆外抬頭看，估估看城牆大概有幾層樓高。想像自己坐在一個大籃子裡，在黑夜中被慢慢放下去。",
        en: "🧭 Mission: Stand outside the wall and look up—how many stories tall is it? Imagine sitting in a big basket, being lowered slowly through the dark.",
        pt: "🧭 Missão: fique do lado de fora da muralha e olhe para cima — quantos andares ela tem? Imagine-se sentado num cesto grande, sendo descido devagar no escuro."
      },
      quiz: {
        q: { zh: "保羅在大馬士革是怎麼逃過追捕的？", en: "How did Paul escape arrest in Damascus?", pt: "Como Paulo escapou de ser preso em Damasco?" },
        options: [
          { zh: "坐在筐子裡，從城牆的窗口被縋下去", en: "He was let down in a basket through a window in the wall", pt: "Foi descido num cesto por uma janela da muralha" },
          { zh: "趁天使打開監獄的門逃出來", en: "An angel opened the prison doors", pt: "Um anjo abriu as portas da prisão" },
          { zh: "混在商隊裡從城門出去", en: "He slipped out the gate with a caravan", pt: "Saiu pela porta escondido numa caravana" }
        ],
        answer: 0
      },
      howto: {
        zh: "凱桑門在舊城東南角城牆上，從東門（Bab Sharqi）沿城牆往南走約 10 分鐘。小教堂開放時間不固定，可以先問旅館或嚮導；就算沒開，在城門外看城牆也能蓋章。⚠️ 目前狀況：敘利亞仍有旅遊警示。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社或嚮導同行。",
        en: "Bab Kisan is in the southeast corner of the Old City wall, about a 10-minute walk south along the wall from the East Gate (Bab Sharqi). The chapel's hours vary, so ask your hotel or guide; even if it's closed, you can stamp from outside the gate while looking at the wall. ⚠️ Current conditions: travel warnings for Syria remain in place. Check your own foreign ministry's latest advice before going, and travel with an experienced local agency or guide.",
        pt: "Bab Kisan fica no canto sudeste da muralha da Cidade Velha, a uns 10 minutos a pé para o sul, junto à muralha, a partir do Portão Leste (Bab Sharqi). O horário da capela varia, então pergunte no hotel ou ao guia; mesmo fechada, dá para carimbar do lado de fora do portão, olhando a muralha. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria. Antes de ir, confira os alertas mais recentes do seu país e viaje com uma agência ou um guia local experiente."
      },
      photo: "paulwindow"
    },

    roadconv: {
      name: { zh: "歸主之路（Kawkab，傳統地點）", en: "The Road of Conversion (Kawkab, Traditional Site)", pt: "O Caminho da Conversão (Kawkab, Local Tradicional)" },
      place: { zh: "大馬士革西南約 20 公里的 Kawkab 山丘，山上有紀念保羅的修道院", en: "Kawkab hill, about 20 km southwest of Damascus, with a monastery remembering Paul", pt: "A colina de Kawkab, a cerca de 20 km a sudoeste de Damasco, com um mosteiro em memória de Paulo" },
      lat: 33.3808, lng: 36.1819, radius: 1500,
      certainty: "tradition",
      verses: ["Acts 9:3-5"],
      story: {
        zh: "掃羅快到大馬士革的時候，忽然從天上發光，四面照著他。他仆倒在地，聽見有聲音說：「掃羅！掃羅！你為什麼逼迫我？」他問：「主啊，你是誰？」回答是：「我就是你所逼迫的耶穌。」逼迫教會，就是逼迫耶穌自己。聖經沒有說這件事發生在哪一段路上，只說「將到大馬士革」。從耶路撒冷來的路從西南邊接近城市，所以有好幾個傳統地點：城外西南的 Kawkab 山丘是其中之一，上面有一間 1960 年代建的修道院；另一個是東門外的塔巴雷（Tabbaleh）紀念堂。",
        en: "As Saul drew near Damascus, a light from heaven suddenly shone around him. He fell to the ground and heard a voice: 'Saul, Saul, why do you persecute me?' He asked, 'Who are you, Lord?' The answer: 'I am Jesus, whom you are persecuting.' To persecute the church was to persecute Jesus himself. The Bible doesn't say on which stretch of road this happened—only that he 'got close to Damascus.' The road from Jerusalem approached the city from the southwest, so there are several traditional sites: Kawkab hill southwest of the city is one, with a monastery built in the 1960s; another is the Tabbaleh memorial outside the East Gate.",
        pt: "Quando Saulo se aproximava de Damasco, de repente uma luz do céu brilhou ao seu redor. Ele caiu por terra e ouviu uma voz: \"Saulo, Saulo, por que me persegues?\" Ele perguntou: \"Quem és, Senhor?\" A resposta: \"Eu sou Jesus, a quem tu persegues.\" Perseguir a igreja era perseguir o próprio Jesus. A Bíblia não diz em que trecho da estrada isso aconteceu — só que ele \"chegando perto de Damasco\". A estrada que vinha de Jerusalém chegava à cidade pelo sudoeste, por isso há vários locais tradicionais: a colina de Kawkab, a sudoeste da cidade, é um deles, com um mosteiro construído nos anos 1960; outro é o memorial de Tabbaleh, fora do Portão Leste."
      },
      reflect: {
        zh: "耶穌沒有問掃羅「你為什麼逼迫教會？」，而是問「你為什麼逼迫我？」。你怎麼對待身邊的人，耶穌會不會也當作是對待祂自己？",
        en: "Jesus didn't ask Saul, 'Why do you persecute the church?' but 'Why do you persecute me?' Could the way you treat the people around you be, in Jesus' eyes, the way you treat him?",
        pt: "Jesus não perguntou a Saulo: \"Por que persegues a igreja?\", e sim: \"Por que me persegues?\" Será que o jeito como você trata as pessoas ao seu redor é, aos olhos de Jesus, o jeito como você trata a ele?"
      },
      mission: {
        zh: "🧭 任務：從山丘上往東北看大馬士革的方向。想像掃羅帶著逮捕令，滿心要去抓人——下一刻卻趴在地上，被人牽著手進城。",
        en: "🧭 Mission: From the hill, look northeast toward Damascus. Picture Saul with arrest warrants in hand, determined to seize people—and a moment later lying on the ground, led into the city by the hand.",
        pt: "🧭 Missão: do alto da colina, olhe para o nordeste, na direção de Damasco. Imagine Saulo com as ordens de prisão na mão, decidido a prender gente — e, logo depois, caído no chão, levado pela mão até a cidade."
      },
      quiz: {
        q: { zh: "天上的聲音問掃羅：「你為什麼逼迫……？」後面接的是什麼？", en: "The voice from heaven asked Saul, 'Why do you persecute…?' What came next?", pt: "A voz do céu perguntou a Saulo: \"Por que persegues…?\" O que vinha depois?" },
        options: [
          { zh: "「……我的教會」", en: "'…my church'", pt: "\"…a minha igreja\"" },
          { zh: "「……我的門徒」", en: "'…my disciples'", pt: "\"…os meus discípulos\"" },
          { zh: "「……我」", en: "'…me'", pt: "\"…a mim\"" }
        ],
        answer: 2
      },
      howto: {
        zh: "Kawkab 在大馬士革西南約 20 公里，開車約 30～40 分鐘，修道院在山丘上。這條路再往西南就接近邊境地區，請只跟當地嚮導去，不要自己往更遠的地方開。⚠️ 目前狀況：大馬士革西南邊的情勢變化快，敘利亞也仍有旅遊警示。出發前查自己國家外交部的最新警示；如果嚮導說當天不適合去，舊城東門外的塔巴雷紀念堂也是傳統地點，可以先在那裡讀經文（但要到 Kawkab 才能蓋章）。",
        en: "Kawkab is about 20 km southwest of Damascus, a 30–40 minute drive; the monastery is on the hilltop. Farther southwest this road approaches border areas, so go only with a local guide and don't drive on beyond. ⚠️ Current conditions: the situation southwest of Damascus changes quickly, and travel warnings for Syria remain in place. Check your own foreign ministry's latest advice before going. If your guide says it isn't a good day, the Tabbaleh memorial outside the Old City's East Gate is another traditional site where you can read the passage (but the stamp is only at Kawkab).",
        pt: "Kawkab fica a uns 20 km a sudoeste de Damasco, a 30–40 minutos de carro; o mosteiro fica no alto da colina. Mais para o sudoeste, esta estrada se aproxima de áreas de fronteira, então vá só com um guia local e não siga adiante. ⚠️ Situação atual: a situação a sudoeste de Damasco muda rápido, e continuam valendo alertas de viagem para a Síria. Antes de ir, confira os alertas mais recentes do seu país. Se o guia disser que o dia não é bom, o memorial de Tabbaleh, fora do Portão Leste da Cidade Velha, é outro local tradicional onde você pode ler o texto (mas o carimbo é só em Kawkab)."
      },
      photo: null
    },

    abana: {
      name: { zh: "亞罷拿河與法珥法河", en: "The Rivers Abanah and Pharpar", pt: "Os Rios Abana e Farpar" },
      place: { zh: "亞罷拿＝流過大馬士革的巴拉達河（Barada）；法珥法＝城南的阿瓦吉河（Awaj）。兩條河都能蓋章", en: "Abanah = the Barada, which flows through Damascus; Pharpar = the Awaj, south of the city. You can stamp at either river", pt: "Abana = o rio Barada, que passa por Damasco; Farpar = o rio Awaj, ao sul da cidade. Dá para carimbar em qualquer um dos dois" },
      lat: 33.5135, lng: 36.3050, radius: 1500,
      points: [{ lat: 33.4167, lng: 36.1333 }],
      certainty: "likely",
      verses: ["2 Kgs 5:12"],
      story: {
        zh: "亞蘭的元帥乃縵長了大痲瘋，到以色列找先知以利沙。以利沙只叫人告訴他：去約旦河洗七次。乃縵氣得轉身就走：「大馬士革的河亞罷拿和法珥法豈不比以色列的一切水更好嗎？我在那裡沐浴不得潔淨嗎？」他說的沒錯——在乾燥的地方，這兩條從黑門山流下來的河，讓大馬士革成了沙漠邊的一片綠洲；跟又窄又混濁的約旦河比起來，確實「更好」。可是醫治不在河水好不好，而在他肯不肯照神的話去做。巴拉達河今天還流過大馬士革，夏天常常只剩細細的水流。",
        en: "Naaman, commander of Aram's army, had leprosy and came to Israel to find the prophet Elisha. Elisha simply sent word: go wash seven times in the Jordan. Naaman stormed off: 'Aren't Abanah and Pharpar, the rivers of Damascus, better than all the waters of Israel? Couldn't I wash in them and be clean?' He had a point. In a dry land, these two rivers flowing down from Mount Hermon made Damascus an oasis on the edge of the desert—far 'better' than the narrow, muddy Jordan. But the healing didn't depend on the river; it depended on whether he would do what God said. The Barada still flows through Damascus, though in summer it is often just a thin stream.",
        pt: "Naamã, comandante do exército de Arã, tinha lepra e foi a Israel procurar o profeta Eliseu. Eliseu só mandou dizer: vá se lavar sete vezes no Jordão. Naamã foi embora furioso: \"Abana e Farpar, rios de Damasco, não são melhores que todas as águas de Israel? Se me lavar neles, não serei também limpo?\" Ele tinha razão num ponto: numa terra seca, esses dois rios que descem do monte Hermom faziam de Damasco um oásis à beira do deserto — bem \"melhores\" que o Jordão, estreito e barrento. Mas a cura não dependia do rio, e sim de ele fazer o que Deus disse. O Barada ainda passa por Damasco, embora no verão muitas vezes seja só um fio de água."
      },
      reflect: {
        zh: "乃縵心裡已經想好神「應該」怎麼醫治他。你是不是也對神該怎麼幫你，有自己的劇本？",
        en: "Naaman had already decided how God 'should' heal him. Do you have your own script for how God ought to help you?",
        pt: "Naamã já tinha decidido como Deus \"deveria\" curá-lo. Você também tem o seu próprio roteiro de como Deus deveria ajudar você?"
      },
      mission: {
        zh: "🧭 任務：找一段看得到巴拉達河的地方，看看水量多大。比一比你在約旦看到的約旦河：哪一條「比較好」？乃縵最後是在哪一條得醫治的？",
        en: "🧭 Mission: Find a spot where you can see the Barada and check how much water it has. Compare it with the Jordan you saw in Jordan: which one is 'better'? And in which one was Naaman finally healed?",
        pt: "🧭 Missão: procure um lugar de onde se veja o Barada e observe quanta água ele tem. Compare com o Jordão que você viu na Jordânia: qual é o \"melhor\"? E em qual Naamã foi curado no fim?"
      },
      quiz: {
        q: { zh: "乃縵說大馬士革的哪兩條河「比以色列的一切水更好」？", en: "Which two rivers of Damascus did Naaman say were 'better than all the waters of Israel'?", pt: "Quais dois rios de Damasco Naamã disse serem \"melhores do que todas as águas de Israel\"?" },
        options: [
          { zh: "亞罷拿和法珥法", en: "Abanah and Pharpar", pt: "Abana e Farpar" },
          { zh: "雅博和亞嫩", en: "Jabbok and Arnon", pt: "Jaboque e Arnom" },
          { zh: "基順和雅穆克", en: "Kishon and Yarmuk", pt: "Quisom e Yarmuk" }
        ],
        answer: 0
      },
      howto: {
        zh: "巴拉達河在舊城北邊流過，從舊城北牆附近、或往西到市中心的河道都能蓋章，走路就到。阿瓦吉河在城南、往黑門山方向的鄉間，比較遠，請跟嚮導去。⚠️ 目前狀況：敘利亞仍有旅遊警示；城南往西南邊境的方向情勢變化快。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社或嚮導同行。",
        en: "The Barada flows past the north side of the Old City; you can stamp near the Old City's north wall or along the channel west toward downtown, all within walking distance. The Awaj is farther, in the countryside south of the city toward Mount Hermon—go with a guide. ⚠️ Current conditions: travel warnings for Syria remain in place, and areas south and southwest of the city toward the border change quickly. Check your own foreign ministry's latest advice before going, and travel with an experienced local agency or guide.",
        pt: "O Barada passa pelo lado norte da Cidade Velha; dá para carimbar perto da muralha norte ou ao longo do canal, para o oeste, rumo ao centro — tudo a pé. O Awaj fica mais longe, no campo ao sul da cidade, na direção do monte Hermom; vá com um guia. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria, e as áreas ao sul e sudoeste da cidade, rumo à fronteira, mudam rápido. Antes de ir, confira os alertas mais recentes do seu país e viaje com uma agência ou um guia local experiente."
      },
      photo: "abana"
    },

    hermon: {
      name: { zh: "黑門山（示尼珥）", en: "Mount Hermon (Senir)", pt: "O Monte Hermom (Senir)" },
      place: { zh: "大馬士革西南的高山，晴天在城裡就看得到；範圍很大，看得到山的地方都能蓋章", en: "The high mountain southwest of Damascus, visible from the city on clear days; this is a wide area—anywhere you can see the mountain counts", pt: "A montanha alta a sudoeste de Damasco, visível da cidade em dias claros; a área é grande — vale qualquer lugar de onde se veja a montanha" },
      lat: 33.45, lng: 36.0, radius: 32000,
      certainty: "area",
      verses: ["Ps 133:3", "Deut 3:9"],
      story: {
        zh: "黑門山高約 2,800 公尺，是這一帶最高的山，冬天山頂積雪，到初夏還白白的。山上的雪水滲進地底，流出來就成了約旦河的源頭，也成了大馬士革的河。古代不同的民族給它不同的名字：「這黑門山，西頓人稱為西連，亞摩利人稱為示尼珥。」摩西說以色列人在約旦河東奪過來的，是「亞嫩谷直到黑門山之地」——一南一北，正好是約旦和敘利亞兩本足跡的兩頭。詩篇用它來形容弟兄和睦同居的美好：「又好比黑門的甘露降在錫安山；因為在那裡有耶和華所命定的福。」",
        en: "Mount Hermon rises about 2,800 meters, the highest mountain in the region; its summit is snow-capped in winter and stays white into early summer. Its snowmelt soaks into the ground and comes out as the springs of the Jordan River—and as the rivers of Damascus. Ancient peoples gave it different names: 'The Sidonians call Hermon Sirion, and the Amorites call it Senir.' Moses said the land Israel took east of the Jordan ran 'from the valley of the Arnon to Mount Hermon'—one in the south, one in the north, just like the two ends of this trail's Jordan and Syria sections. A psalm uses it to describe how good it is when brothers live together in unity: 'like the dew of Hermon, that comes down on the hills of Zion: for there Yahweh gives the blessing.'",
        pt: "O monte Hermom tem cerca de 2.800 metros, a montanha mais alta da região; o seu cume fica coberto de neve no inverno e continua branco até o começo do verão. A neve derretida se infiltra no chão e sai como as nascentes do rio Jordão — e como os rios de Damasco. Povos antigos lhe deram nomes diferentes: os sidônios chamavam o Hermom de Siriom, e os amorreus o chamavam de Senir. Moisés disse que a terra que Israel tomou a leste do Jordão ia \"desde o ribeiro de Arnom até o monte de Hermom\" — um no sul, outro no norte, como as duas pontas das seções Jordânia e Síria desta trilha. Um salmo o usa para descrever como é bom os irmãos viverem unidos: é como o orvalho do Hermom, que desce sobre os montes de Sião, porque ali o SENHOR ordena a bênção."
      },
      reflect: {
        zh: "黑門山的雪水流到很遠的地方，滋潤了別人的土地。你得到的「福」，有沒有流出去，成為別人的滋潤？",
        en: "Hermon's snowmelt flows far away and waters other people's land. Is the 'blessing' you've received flowing on to refresh someone else?",
        pt: "A neve derretida do Hermom corre para longe e rega a terra de outras pessoas. A \"bênção\" que você recebeu está correndo adiante para refrescar alguém?"
      },
      mission: {
        zh: "🧭 任務：找一個看得到黑門山的地方（晴天從大馬士革城裡的高處就看得到），看看山頂有沒有雪。為一段你希望「和睦同居」的關係禱告。",
        en: "🧭 Mission: Find a place where you can see Mount Hermon (on clear days it's visible from high points in Damascus) and check whether the summit has snow. Pray for a relationship where you long to see unity.",
        pt: "🧭 Missão: procure um lugar de onde se veja o monte Hermom (em dias claros dá para vê-lo de pontos altos de Damasco) e repare se há neve no cume. Ore por um relacionamento em que você deseja ver união."
      },
      quiz: {
        q: { zh: "亞摩利人怎麼稱呼黑門山？", en: "What did the Amorites call Mount Hermon?", pt: "Como os amorreus chamavam o monte Hermom?" },
        options: [
          { zh: "示尼珥", en: "Senir", pt: "Senir" },
          { zh: "毗斯迦", en: "Pisgah", pt: "Pisga" },
          { zh: "基利心", en: "Gerizim", pt: "Gerizim" }
        ],
        answer: 0
      },
      howto: {
        zh: "這是範圍很大的區域站，大馬士革城裡和西南邊的郊區都在範圍內。晴天時，從城裡的高處（例如城北的卡辛山 Mount Qasioun 山腳、或旅館頂樓）往西南看就看得到，冬天到春天有積雪最明顯。⚠️ 目前狀況：黑門山山頂和周圍是軍事管制區，請絕對不要嘗試上山或靠近，遠遠看就好。敘利亞仍有旅遊警示，出發前查自己國家外交部的最新警示。",
        en: "This is a wide-area stop; Damascus itself and its southwestern outskirts are within range. On clear days you can see the mountain to the southwest from high points in the city (for example the foot of Mount Qasioun north of the city, or a hotel rooftop); it's most striking from winter to spring when it's snow-covered. ⚠️ Current conditions: the summit of Mount Hermon and its surroundings are a military restricted zone—never try to climb it or go near it; just look from afar. Travel warnings for Syria remain in place, so check your own foreign ministry's latest advice before going.",
        pt: "Esta é uma parada de área ampla; a própria Damasco e os arredores a sudoeste estão dentro do alcance. Em dias claros, dá para ver a montanha a sudoeste de pontos altos da cidade (por exemplo, o pé do monte Qasioun, ao norte da cidade, ou o terraço de um hotel); fica mais bonita do inverno à primavera, quando está coberta de neve. ⚠️ Situação atual: o cume do Hermom e os arredores são zona militar restrita — nunca tente subir nem chegar perto; olhe só de longe. Continuam valendo alertas de viagem para a Síria, então confira os alertas mais recentes do seu país antes de ir."
      },
      photo: "hermon"
    },

    helbon: {
      name: { zh: "黑本（哈爾本村）", en: "Helbon (Halbun)", pt: "Helbom (Halbun)" },
      place: { zh: "哈爾本村，大馬士革北邊約 25 公里的山谷", en: "The village of Halbun, in a valley about 25 km north of Damascus", pt: "A vila de Halbun, num vale a cerca de 25 km ao norte de Damasco" },
      lat: 33.6667, lng: 36.25, radius: 1500,
      certainty: "likely",
      verses: ["Ezek 27:18"],
      story: {
        zh: "先知以西結描寫大港推羅的繁華，列出各國帶來的貨物，像一份古代的貿易清單。輪到大馬士革時，它帶來的是「黑本酒和白羊毛」。黑本酒在古代很有名，連波斯王的餐桌上都有；它的產地，就是大馬士革北邊山谷裡的哈爾本村，名字三千年來幾乎沒變。以西結列這份清單，不是為了誇推羅，而是要說：這麼富有、這麼熱鬧的城，也會像一艘滿載的大船沉進海裡。",
        en: "The prophet Ezekiel describes the splendor of the great port of Tyre by listing the goods every nation brought—like an ancient trade ledger. When he comes to Damascus, its goods are 'the wine of Helbon, and white wool.' Helbon wine was famous in the ancient world, served even at the Persian king's table; it came from the village of Halbun in a valley north of Damascus, whose name has barely changed in three thousand years. Ezekiel's list wasn't written to praise Tyre, though, but to say that even a city so rich and busy would sink like a fully loaded ship into the sea.",
        pt: "O profeta Ezequiel descreve o esplendor do grande porto de Tiro listando as mercadorias que cada nação trazia — como um antigo livro de comércio. Quando chega a Damasco, as suas mercadorias são \"vinho de Helbom, e lã branca\". O vinho de Helbom era famoso no mundo antigo, servido até na mesa do rei da Pérsia; vinha da vila de Halbun, num vale ao norte de Damasco, cujo nome quase não mudou em três mil anos. Mas a lista de Ezequiel não foi escrita para elogiar Tiro, e sim para dizer que até uma cidade tão rica e movimentada afundaria no mar como um navio carregado."
      },
      reflect: {
        zh: "推羅擁有全世界最好的貨物，卻還是沉了。你最近最在意、最想「擁有」的東西是什麼？它能讓你不沉下去嗎？",
        en: "Tyre had the finest goods in the world, and still it sank. What have you most wanted to 'have' lately? Can it keep you from sinking?",
        pt: "Tiro tinha as melhores mercadorias do mundo e mesmo assim afundou. O que você mais tem querido \"ter\" ultimamente? Isso pode impedir você de afundar?"
      },
      mission: {
        zh: "🧭 任務：在村子裡或山谷邊找一棵果樹或一片葡萄藤，想一想：三千年前，這裡的葡萄酒裝上駱駝，一路運到海邊的推羅，再上船運到各國。",
        en: "🧭 Mission: In the village or along the valley, find a fruit tree or a grapevine. Imagine: three thousand years ago, wine from here was loaded onto camels, carried to the port of Tyre, and shipped to the nations.",
        pt: "🧭 Missão: na vila ou na beira do vale, encontre uma árvore frutífera ou uma videira. Imagine: há três mil anos, o vinho daqui era carregado em camelos até o porto de Tiro e embarcado para as nações."
      },
      quiz: {
        q: { zh: "以西結說，大馬士革用什麼跟推羅交易？", en: "According to Ezekiel, what did Damascus trade with Tyre?", pt: "Segundo Ezequiel, o que Damasco negociava com Tiro?" },
        options: [
          { zh: "香柏木和銅", en: "Cedar wood and bronze", pt: "Madeira de cedro e bronze" },
          { zh: "黑本酒和白羊毛", en: "Wine of Helbon and white wool", pt: "Vinho de Helbom e lã branca" },
          { zh: "乳香和金子", en: "Frankincense and gold", pt: "Incenso e ouro" }
        ],
        answer: 1
      },
      howto: {
        zh: "哈爾本在大馬士革北邊的卡拉蒙山區（Qalamoun）邊緣，從市區開車約 40 分鐘，村子安靜、沒有遊客設施。⚠️ 目前狀況：敘利亞仍有旅遊警示，山區道路和檢查哨的情形可能改變。出發前查自己國家外交部的最新警示，請當地嚮導同行，不要自己開進山區。",
        en: "Halbun lies on the edge of the Qalamoun mountains north of Damascus, about 40 minutes' drive from the city; it's a quiet village with no visitor facilities. ⚠️ Current conditions: travel warnings for Syria remain in place, and mountain roads and checkpoints can change. Check your own foreign ministry's latest advice before going, travel with a local guide, and don't drive into the mountains on your own.",
        pt: "Halbun fica na borda das montanhas de Qalamoun, ao norte de Damasco, a uns 40 minutos de carro da cidade; é uma vila tranquila, sem estrutura para visitantes. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria, e as estradas de montanha e os postos de controle podem mudar. Antes de ir, confira os alertas mais recentes do seu país, viaje com um guia local e não entre nas montanhas dirigindo por conta própria."
      },
      photo: null
    },

    abilene: {
      name: { zh: "亞比利尼（巴拉達河谷）", en: "Abilene (The Barada Valley)", pt: "Abilene (O Vale do Barada)" },
      place: { zh: "巴拉達河谷的蘇格瓦迪巴拉達（Souq Wadi Barada），古城亞比拉（Abila）所在", en: "Souq Wadi Barada in the Barada valley, site of the ancient town of Abila", pt: "Souq Wadi Barada, no vale do Barada, onde ficava a antiga cidade de Abila" },
      lat: 33.6242, lng: 36.1056, radius: 2000,
      certainty: "likely",
      verses: ["Luke 3:1", "Luke 3:2"],
      story: {
        zh: "路加寫施洗約翰開始傳道時，特別把年代寫得清清楚楚：凱撒提庇留在位第十五年、彼拉多作猶太巡撫、希律作加利利分封的王……還有「呂撒聶作亞比利尼分封的王」。亞比利尼是以亞比拉城為中心的小地區，就在大馬士革西北的巴拉達河谷。路加連這麼小的地方都寫進去，是要讀的人知道：這不是傳說，是在真實歷史、真實地圖上發生的事。考古學家也在河谷的岩壁上找到羅馬時代的道路和刻字，提到呂撒聶這個名字。",
        en: "When Luke tells when John the Baptist began preaching, he dates it carefully: in the fifteenth year of Tiberius Caesar, with Pontius Pilate governor of Judea, Herod tetrarch of Galilee… and 'Lysanias tetrarch of Abilene.' Abilene was a small district centered on the town of Abila, in the Barada valley northwest of Damascus. By including even such a small place, Luke wants his readers to know this isn't legend—it happened in real history, on a real map. Archaeologists have also found a Roman road cut into the valley's cliffs, with inscriptions that mention the name Lysanias.",
        pt: "Quando Lucas conta quando João Batista começou a pregar, ele data tudo com cuidado: no décimo quinto ano de Tibério César, sendo Pôncio Pilatos governador da Judeia, Herodes tetrarca da Galileia… e Lisânias tetrarca de Abilene. Abilene era um pequeno distrito com centro na cidade de Abila, no vale do Barada, a noroeste de Damasco. Ao incluir até um lugar tão pequeno, Lucas quer que os leitores saibam que isso não é lenda — aconteceu na história real, num mapa real. Os arqueólogos também encontraram uma estrada romana escavada nos penhascos do vale, com inscrições que citam o nome Lisânias."
      },
      reflect: {
        zh: "路加用一串皇帝、巡撫、分封王的名字來定時間，然後說：「神的話臨到……約翰。」大人物都列在前面，但神的話卻臨到曠野裡的一個人。你覺得神今天會把話說給誰聽？",
        en: "Luke lists an emperor, a governor and tetrarchs to fix the date—then says, 'the word of God came to John… in the wilderness.' The powerful are named first, but God's word came to one man in the desert. To whom do you think God speaks today?",
        pt: "Lucas cita um imperador, um governador e tetrarcas para marcar a data — e então diz que a palavra de Deus veio a João, no deserto. Os poderosos aparecem primeiro, mas a palavra de Deus veio a um homem no deserto. A quem você acha que Deus fala hoje?"
      },
      mission: {
        zh: "🧭 任務：在河谷裡看看兩旁的岩壁，想像羅馬士兵在峭壁上鑿出一條路。在本子上寫下今天的日期，再加一句「在＿＿＿作＿＿＿的時候」，像路加一樣替你的旅程定個時間。",
        en: "🧭 Mission: In the valley, look at the cliffs on either side and imagine Roman soldiers cutting a road into the rock. Write today's date in your notebook and add a line like Luke's—'when ___ was ___'—to date your own journey.",
        pt: "🧭 Missão: no vale, olhe os penhascos dos dois lados e imagine soldados romanos abrindo uma estrada na rocha. Escreva a data de hoje no caderno e acrescente uma frase como a de Lucas — \"sendo ___ o ___\" — para datar a sua própria viagem."
      },
      quiz: {
        q: { zh: "路加說呂撒聶是哪裡分封的王？", en: "According to Luke, Lysanias was tetrarch of where?", pt: "Segundo Lucas, Lisânias era tetrarca de onde?" },
        options: [
          { zh: "以土利亞", en: "Ituraea", pt: "Itureia" },
          { zh: "亞比利尼", en: "Abilene", pt: "Abilene" },
          { zh: "加利利", en: "Galilee", pt: "Galileia" }
        ],
        answer: 1
      },
      howto: {
        zh: "蘇格瓦迪巴拉達在大馬士革西北約 25 公里，沿巴拉達河谷往上游開車約 40 分鐘。河谷風景好，但沒有遊客設施。⚠️ 目前狀況：這一帶前幾年曾有衝突，道路和檢查哨的情形可能改變；敘利亞也仍有旅遊警示。出發前查自己國家外交部的最新警示，請當地嚮導同行。",
        en: "Souq Wadi Barada is about 25 km northwest of Damascus, roughly a 40-minute drive up the Barada valley. The valley is scenic, but there are no visitor facilities. ⚠️ Current conditions: this area saw fighting in recent years, and roads and checkpoints can change; travel warnings for Syria also remain in place. Check your own foreign ministry's latest advice before going, and travel with a local guide.",
        pt: "Souq Wadi Barada fica a uns 25 km a noroeste de Damasco, cerca de 40 minutos de carro subindo o vale do Barada. O vale é bonito, mas não há estrutura para visitantes. ⚠️ Situação atual: esta área teve combates nos últimos anos, e as estradas e os postos de controle podem mudar; continuam valendo também alertas de viagem para a Síria. Antes de ir, confira os alertas mais recentes do seu país e viaje com um guia local."
      },
      photo: null
    },

    johnhead: {
      name: { zh: "施洗約翰的紀念祠（倭馬亞清真寺內，傳統地點）", en: "The Shrine of John the Baptist (Inside the Umayyad Mosque, Traditional Site)", pt: "O Santuário de João Batista (Dentro da Mesquita dos Omíadas, Local Tradicional)" },
      place: { zh: "大馬士革舊城的倭馬亞清真寺，禮拜大殿裡的綠色圓頂紀念祠", en: "The Umayyad Mosque in Old Damascus: a green-domed shrine inside the prayer hall", pt: "A Mesquita dos Omíadas, na Damasco antiga: um santuário de cúpula verde dentro da sala de oração" },
      lat: 33.5116, lng: 36.3066, radius: 200,
      certainty: "tradition",
      verses: ["Mark 6:29"],
      story: {
        zh: "施洗約翰在希律的堡壘裡被斬首（約旦第 6 章的馬蓋耳斯堡），他的門徒來把屍首領去，葬在墳墓裡。聖經沒有說他的頭後來在哪裡。倭馬亞清真寺這塊地，原本是羅馬的神廟，四世紀改成「施洗約翰教堂」，傳說約翰的頭就安放在這裡。八世紀初教堂改建成清真寺，紀念祠卻一直保留到今天。穆斯林也尊敬約翰（阿拉伯文叫葉哈雅 Yahya），把他當作先知；2001 年，教宗若望保祿二世到這裡參訪，是第一位走進清真寺的教宗。",
        en: "John the Baptist was beheaded in Herod's fortress (Machaerus, Jordan's Chapter 6), and his disciples came, took his body and laid it in a tomb. The Bible doesn't say where his head ended up. The site of the Umayyad Mosque was once a Roman temple; in the fourth century it became the 'Church of John the Baptist,' and tradition says John's head was kept here. In the early eighth century the church was rebuilt as a mosque, but the shrine has remained to this day. Muslims also honor John (Yahya in Arabic) as a prophet. In 2001 Pope John Paul II visited here—the first pope ever to enter a mosque.",
        pt: "João Batista foi decapitado na fortaleza de Herodes (Maqueronte, Capítulo 6 da Jordânia), e os seus discípulos vieram, levaram o corpo e o puseram num sepulcro. A Bíblia não diz onde foi parar a cabeça. O terreno da Mesquita dos Omíadas já foi um templo romano; no século IV virou a \"Igreja de João Batista\", e a tradição diz que a cabeça de João era guardada aqui. No começo do século VIII a igreja foi reconstruída como mesquita, mas o santuário permanece até hoje. Os muçulmanos também honram João (Yahya, em árabe) como profeta. Em 2001, o papa João Paulo II esteve aqui — o primeiro papa a entrar numa mesquita."
      },
      reflect: {
        zh: "約翰說：「他必興旺，我必衰微。」他一生都在指向耶穌，不在乎自己被記住。如果有人記得你，你希望他們因為你而想起誰？",
        en: "John said, 'He must increase, but I must decrease.' His whole life pointed to Jesus, not to himself. If people remember you, whom do you hope they'll think of because of you?",
        pt: "João disse: \"A ele convém crescer, porém a mim diminuir.\" A sua vida inteira apontava para Jesus, não para si mesmo. Se as pessoas se lembrarem de você, em quem você espera que elas pensem por sua causa?"
      },
      mission: {
        zh: "🧭 任務：在大殿裡安靜看看紀念祠和四周禮拜的人。這座建築當過神廟、教堂、清真寺，同一塊地上有那麼多人在尋求神。為今天在這座城裡的人禱告。",
        en: "🧭 Mission: In the prayer hall, quietly look at the shrine and the people praying around it. This building has been a temple, a church and a mosque—so many people seeking God on the same ground. Pray for the people of this city today.",
        pt: "🧭 Missão: na sala de oração, observe em silêncio o santuário e as pessoas orando ao redor. Este prédio já foi templo, igreja e mesquita — tanta gente buscando a Deus no mesmo chão. Ore pelas pessoas desta cidade hoje."
      },
      quiz: {
        q: { zh: "倭馬亞清真寺在改成清真寺之前，是一間紀念誰的教堂？", en: "Before it became a mosque, the Umayyad Mosque was a church dedicated to whom?", pt: "Antes de virar mesquita, a Mesquita dos Omíadas era uma igreja dedicada a quem?" },
        options: [
          { zh: "使徒保羅", en: "The apostle Paul", pt: "O apóstolo Paulo" },
          { zh: "施洗約翰", en: "John the Baptist", pt: "João Batista" },
          { zh: "先知以利沙", en: "The prophet Elisha", pt: "O profeta Eliseu" }
        ],
        answer: 1
      },
      howto: {
        zh: "倭馬亞清真寺在舊城中間偏北，從直街往北走約 5 分鐘。外國遊客通常從北邊的入口進去，可能要買門票；女性會拿到連帽長袍，男女都請穿長褲、遮住肩膀，進大殿要脫鞋。禮拜時間（特別是週五中午）不適合參觀。這裡是穆斯林禮拜的地方，請安靜、尊重，拍照前先看規定。⚠️ 目前狀況：敘利亞仍有旅遊警示。出發前查自己國家外交部的最新警示，並請當地有經驗的旅行社或嚮導同行。",
        en: "The Umayyad Mosque is a little north of the center of the Old City, about a 5-minute walk north of Straight Street. Foreign visitors usually enter by the northern entrance and may need a ticket; women are given a hooded robe, and everyone should wear long trousers and cover their shoulders. Shoes come off in the prayer hall. Prayer times—especially Friday midday—are not good times to visit. This is a place of Muslim worship: please be quiet and respectful, and check the rules before taking photos. ⚠️ Current conditions: travel warnings for Syria remain in place. Check your own foreign ministry's latest advice before going, and travel with an experienced local agency or guide.",
        pt: "A Mesquita dos Omíadas fica um pouco ao norte do centro da Cidade Velha, a uns 5 minutos a pé ao norte da Rua Direita. Os visitantes estrangeiros normalmente entram pela entrada norte e podem precisar de ingresso; as mulheres recebem uma túnica com capuz, e todos devem usar calça comprida e cobrir os ombros. Na sala de oração, tiram-se os sapatos. Os horários de oração — principalmente sexta-feira ao meio-dia — não são bons para visitar. É um lugar de culto muçulmano: fique em silêncio, seja respeitoso e veja as regras antes de fotografar. ⚠️ Situação atual: continuam valendo alertas de viagem para a Síria. Antes de ir, confira os alertas mais recentes do seu país e viaje com uma agência ou um guia local experiente."
      },
      photo: "johnhead"
    },

    hamath: {
      name: { zh: "哈馬（大城哈馬）", en: "Hamath (Hama)", pt: "Hamate (Hama)" },
      place: { zh: "哈馬城，奧龍特河畔，以巨大的古老水車出名", en: "The city of Hama on the Orontes River, famous for its giant ancient waterwheels", pt: "A cidade de Hama, às margens do rio Orontes, famosa pelas enormes rodas-d'água antigas" },
      lat: 35.1350, lng: 36.7500, radius: 3000,
      certainty: "yes",
      verses: ["Amos 6:2", "2 Kgs 14:25"],
      story: {
        zh: "哈馬是奧龍特河谷的大城，聖經裡常常拿它當以色列北邊的記號。神給以色列的應許之地，北界就劃到「哈馬口」。先知阿摩司對自以為安穩的以色列人說：「從那裡往大城哈馬去……看那些比你們的國還強嗎？」意思是：連這麼大的城都會倒，你們憑什麼覺得自己不會？在耶羅波安二世的時候，以色列的國土一度擴張到最大，「從哈馬口直到亞拉巴海」，正應驗了先知約拿說的話——就是後來被大魚吞下去的那位約拿。今天哈馬最出名的是奧龍特河上一座座巨大的木頭水車（noria），有的直徑超過 20 公尺，轉起來會發出低沉的嘎吱聲，已經轉了好幾百年。",
        en: "Hamath was the great city of the Orontes valley, and the Bible often uses it as the marker of Israel's north. The northern border of the land God promised Israel ran to 'the entrance of Hamath.' The prophet Amos told complacent Israelites, 'Go to Hamath the great… are they better than these kingdoms?' In other words: even a city this great can fall—what makes you think you won't? Under Jeroboam II, Israel's territory briefly reached its widest, 'from the entrance of Hamath to the sea of the Arabah,' fulfilling the word of the prophet Jonah—the same Jonah who was later swallowed by the great fish. Today Hama is best known for the giant wooden waterwheels (norias) on the Orontes; some are over 20 meters across, groan deeply as they turn, and have been turning for centuries.",
        pt: "Hamate era a grande cidade do vale do Orontes, e a Bíblia muitas vezes a usa como marco do norte de Israel. A fronteira norte da terra que Deus prometeu a Israel ia até \"a entrada de Hamate\". O profeta Amós disse aos israelitas acomodados: \"ide à grande Hamate… por acaso são aqueles reinos melhores que estes?\" Ou seja: até uma cidade tão grande pode cair — por que vocês acham que não vão cair? No tempo de Jeroboão II, o território de Israel chegou por um tempo à sua maior extensão, \"desde a entrada de Hamate até o mar da planície\", cumprindo a palavra do profeta Jonas — o mesmo Jonas que depois foi engolido pelo grande peixe. Hoje Hama é mais conhecida pelas enormes rodas-d'água de madeira (norias) no Orontes; algumas têm mais de 20 metros de diâmetro, rangem fundo ao girar e giram há séculos."
      },
      reflect: {
        zh: "阿摩司提醒以色列：國力最強盛的時候，正是最容易忘記神的時候。你人生中「最順的時候」，跟神的關係是更近還是更遠？",
        en: "Amos warned Israel that the height of their power was exactly when they most easily forgot God. In the 'best times' of your life, has your relationship with God grown closer or more distant?",
        pt: "Amós alertou Israel de que o auge do seu poder era justamente quando mais facilmente se esqueciam de Deus. Nos \"melhores momentos\" da sua vida, o seu relacionamento com Deus ficou mais perto ou mais distante?"
      },
      mission: {
        zh: "🧭 任務：站在水車旁邊聽它轉動的聲音，數數它轉一圈要幾秒。幾百年來它一直把河水舀上來澆灌田地——想一想，有什麼是你可以天天、慢慢、不放棄地做下去的？",
        en: "🧭 Mission: Stand beside a waterwheel, listen to it turn, and count how many seconds one turn takes. For centuries it has lifted river water to irrigate the fields—what is something you could keep doing daily, slowly, without giving up?",
        pt: "🧭 Missão: fique ao lado de uma roda-d'água, escute-a girar e conte quantos segundos leva uma volta. Há séculos ela levanta a água do rio para irrigar os campos — o que você poderia continuar fazendo todos os dias, devagar, sem desistir?"
      },
      quiz: {
        q: { zh: "耶羅波安二世把以色列的邊界收回到「從哈馬口直到亞拉巴海」，這應驗了哪位先知的話？", en: "Jeroboam II restored Israel's border 'from the entrance of Hamath to the sea of the Arabah.' Whose prophecy did this fulfill?", pt: "Jeroboão II restituiu os termos de Israel \"desde a entrada de Hamate até o mar da planície\". Isso cumpriu a palavra de qual profeta?" },
        options: [{ zh: "以利亞", en: "Elijah", pt: "Elias" }, { zh: "以賽亞", en: "Isaiah", pt: "Isaías" }, { zh: "約拿", en: "Jonah", pt: "Jonas" }],
        answer: 2
      },
      howto: {
        zh: "水車在舊城沿著奧龍特河的河岸，市中心走路就到；哈馬離大馬士革約 210 公里，走高速公路經過荷姆斯，車程約 2.5～3 小時。在哈馬城裡任何地方都能蓋章。⚠️ 目前狀況：敘利亞仍有旅遊警示，城際公路沿線有檢查哨，情況隨時會變。出發前查你國家外交部的最新警示，透過有經驗的當地旅行社安排車子和住宿，不要自己開車跨城。",
        en: "The waterwheels line the banks of the Orontes in the old town, within walking distance of the center. Hama is about 210 km from Damascus by highway via Homs, roughly 2.5–3 hours by car. You can stamp anywhere in the city. ⚠️ Current situation: Travel warnings for Syria remain in place, there are checkpoints along the intercity highways, and conditions can change at any time. Check your foreign ministry's latest advice before you go, arrange vehicles and lodging through an experienced local agency, and don't drive between cities on your own.",
        pt: "As rodas-d'água ficam nas margens do Orontes, na parte antiga da cidade, a uma caminhada do centro. Hama fica a cerca de 210 km de Damasco pela rodovia, passando por Homs, cerca de 2h30 a 3 horas de carro. Você pode carimbar em qualquer lugar da cidade. ⚠️ Situação atual: os alertas de viagem para a Síria continuam valendo, há postos de controle ao longo das rodovias entre as cidades e a situação pode mudar a qualquer momento. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, organize carro e hospedagem com uma agência local experiente e não dirija sozinho entre as cidades."
      },
      photo: "hamath"
    },

    riblah: {
      name: { zh: "利比拉（猶大亡國的審判地）", en: "Riblah (Where Judah's Last King Was Judged)", pt: "Ribla (onde o último rei de Judá foi julgado)" },
      place: { zh: "Ribla 村一帶，荷姆斯西南的奧龍特河谷，靠近黎巴嫩邊境", en: "Around the village of Ribla in the Orontes valley southwest of Homs, near the Lebanese border", pt: "Na região da aldeia de Ribla, no vale do Orontes, a sudoeste de Homs, perto da fronteira com o Líbano" },
      lat: 34.4500, lng: 36.5600, radius: 3000,
      certainty: "likely",
      verses: ["2 Kgs 25:6-7"],
      story: {
        zh: "利比拉在奧龍特河谷，位置剛好卡在南北大路上，所以古代的大帝國把這裡當作前線指揮部。埃及法老尼哥在這裡把猶大王約哈斯關起來；二十多年後，巴比倫王尼布甲尼撒也在這裡坐鎮，等他的軍隊攻破耶路撒冷。猶大最後一個王西底家趁夜逃出城，在耶利哥平原被追上，「帶他到在利比拉的巴比倫王那裡審判他」。巴比倫王在他眼前殺了他的兒子們，然後剜了他的眼睛，用銅鍊鎖著帶到巴比倫。西底家看見的最後一幕，就是他的兒子死在利比拉。從大衛開始的猶大王國，在這裡結束。",
        en: "Riblah sits in the Orontes valley right on the great north–south road, so ancient empires used it as a forward headquarters. Pharaoh Neco imprisoned King Jehoahaz of Judah here; some twenty years later, Nebuchadnezzar king of Babylon set up here too, waiting for his army to break Jerusalem. Zedekiah, Judah's last king, fled the city by night, was overtaken on the plains of Jericho, and 'they carried him up to the king of Babylon to Riblah; and they gave judgment on him.' The king of Babylon killed his sons before his eyes, then put out his eyes and carried him to Babylon in bronze fetters. The last thing Zedekiah ever saw was his sons dying at Riblah. The kingdom of Judah that began with David ended here.",
        pt: "Ribla fica no vale do Orontes, bem na grande estrada norte–sul, por isso os impérios antigos a usavam como quartel-general avançado. O faraó Neco prendeu aqui Jeoacaz, rei de Judá; uns vinte anos depois, Nabucodonosor, rei da Babilônia, também se instalou aqui, esperando seu exército romper Jerusalém. Zedequias, o último rei de Judá, fugiu da cidade à noite, foi alcançado nas planícies de Jericó, e \"trouxeram-no ao rei da Babilônia a Ribla, e proferiram contra ele sentença\". O rei da Babilônia matou os filhos dele diante dos seus olhos, depois lhe tirou os olhos e o levou acorrentado com correntes de bronze para a Babilônia. A última coisa que Zedequias viu foram seus filhos morrendo em Ribla. O reino de Judá, que começou com Davi, terminou aqui."
      },
      reflect: {
        zh: "先知耶利米勸了西底家很多年，西底家都知道神的話，卻一直怕人、不敢照著做。你有沒有一件「明明知道該做、卻因為怕別人怎麼想而一直沒做」的事？",
        en: "The prophet Jeremiah pleaded with Zedekiah for years; Zedekiah knew God's word but feared people too much to act on it. Is there something you know you should do but keep putting off because of what others might think?",
        pt: "O profeta Jeremias insistiu com Zedequias por anos; Zedequias conhecia a palavra de Deus, mas temia demais as pessoas para obedecer. Existe algo que você sabe que deveria fazer, mas vive adiando por medo do que os outros vão pensar?"
      },
      mission: {
        zh: "🧭 任務：看看四周的河谷，想像巴比倫大軍的營帳排滿這片平原。為一個今天正在失去家園、或者因為戰爭跟家人分開的人禱告。",
        en: "🧭 Mission: Look around the valley and imagine the tents of the Babylonian army filling this plain. Pray for someone who is losing their home today, or who has been separated from family by war.",
        pt: "🧭 Missão: olhe ao redor do vale e imagine as tendas do exército babilônico enchendo esta planície. Ore por alguém que está perdendo o lar hoje, ou que foi separado da família pela guerra."
      },
      quiz: {
        q: { zh: "猶大最後一個王西底家在利比拉被巴比倫王審判以後，發生了什麼事？", en: "After Zedekiah, Judah's last king, was judged by the king of Babylon at Riblah, what happened to him?", pt: "Depois que Zedequias, o último rei de Judá, foi julgado pelo rei da Babilônia em Ribla, o que aconteceu com ele?" },
        options: [{ zh: "被放回耶路撒冷當附庸王", en: "He was sent back to Jerusalem as a vassal king", pt: "Foi mandado de volta a Jerusalém como rei vassalo" }, { zh: "眼睛被剜，用銅鍊鎖著帶到巴比倫", en: "His eyes were put out and he was taken to Babylon in bronze fetters", pt: "Teve os olhos tirados e foi levado acorrentado para a Babilônia" }, { zh: "逃到埃及去了", en: "He escaped to Egypt", pt: "Fugiu para o Egito" }],
        answer: 1
      },
      howto: {
        zh: "Ribla 村在荷姆斯西南約 35 公里、古賽爾（al-Qusayr）南邊，奧龍特河谷的農田裡，沒有遊客設施；在村子一帶就能蓋章。⚠️ 目前狀況：這一帶靠近黎巴嫩邊境，過去幾年有戰事，邊境附近的狀況變化很快；敘利亞也仍有旅遊警示。出發前查你國家外交部的最新警示，只跟當地嚮導去，嚮導說不適合就不要去。",
        en: "The village of Ribla lies about 35 km southwest of Homs, south of al-Qusayr, among the farmland of the Orontes valley; there are no visitor facilities. You can stamp around the village. ⚠️ Current situation: This area is close to the Lebanese border and saw fighting in recent years, and conditions near the border change quickly; travel warnings for Syria also remain in place. Check your foreign ministry's latest advice before you go, go only with a local guide, and if your guide says it isn't suitable, don't go.",
        pt: "A aldeia de Ribla fica a cerca de 35 km a sudoeste de Homs, ao sul de al-Qusayr, entre as plantações do vale do Orontes; não há estrutura para visitantes. Você pode carimbar na região da aldeia. ⚠️ Situação atual: esta área fica perto da fronteira com o Líbano e teve combates nos últimos anos, e a situação perto da fronteira muda rápido; os alertas de viagem para a Síria também continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, vá só com um guia local e, se o guia disser que não é adequado, não vá."
      },
      photo: null
    },

    zedad: {
      name: { zh: "西達達（薩達德）", en: "Zedad (Sadad)", pt: "Zedade (Sadad)" },
      place: { zh: "薩達德村，荷姆斯東南約 60 公里的沙漠邊緣，敘利亞正教會的古老村莊", en: "The village of Sadad, on the desert edge about 60 km southeast of Homs, an ancient Syriac Orthodox village", pt: "A aldeia de Sadad, na beira do deserto, a cerca de 60 km a sudeste de Homs, uma antiga aldeia ortodoxa siríaca" },
      lat: 34.3128, lng: 36.9258, radius: 2000,
      certainty: "likely",
      verses: ["Num 34:8", "Ezek 47:15"],
      story: {
        zh: "以色列人還在曠野的時候，神就把應許之地的四界告訴摩西。北界是這樣劃的：從大海劃到何珥山，「從何珥山劃到哈馬口，通到西達達」。好幾百年後，以色列已經亡國、百姓被擄到巴比倫，先知以西結看見異象：有一天神要把這地重新分給以色列的眾支派，北界一樣「直到西達達口」。一個邊界上的小地名，在摩西和以西結的口中各出現一次，中間隔了將近九百年——神的應許沒有忘記。今天的薩達德是一個敘利亞正教會的村子，村民從很早就信基督，教會的禮拜到今天還用古敘利亞文，就是耶穌當年說的亞蘭語的一支。",
        en: "While the Israelites were still in the wilderness, God told Moses the four borders of the promised land. The north border ran from the great sea to Mount Hor, and 'from Mount Hor you shall mark out to the entrance of Hamath; and the border shall pass by Zedad.' Centuries later, after Israel had fallen and the people had been exiled to Babylon, the prophet Ezekiel saw a vision: one day God would divide the land again among the tribes of Israel, and the north border would again run 'to the entrance of Zedad.' One small border place name, spoken once by Moses and once by Ezekiel, nearly nine hundred years apart—God had not forgotten his promise. Today Sadad is a Syriac Orthodox village whose people became Christians very early; its church still worships in Classical Syriac, a branch of the Aramaic that Jesus spoke.",
        pt: "Quando os israelitas ainda estavam no deserto, Deus disse a Moisés as quatro fronteiras da terra prometida. A fronteira norte ia do grande mar ao monte de Hor, e \"do monte de Hor assinalareis à entrada de Hamate, e serão as saídas daquele termo a Zedade\". Séculos depois, quando Israel já tinha caído e o povo tinha sido levado para a Babilônia, o profeta Ezequiel teve uma visão: um dia Deus dividiria de novo a terra entre as tribos de Israel, e a fronteira norte de novo iria \"a Zedade\". Um pequeno nome de fronteira, dito uma vez por Moisés e outra por Ezequiel, com quase novecentos anos de diferença — Deus não tinha esquecido a sua promessa. Hoje Sadad é uma aldeia ortodoxa siríaca cujo povo se tornou cristão muito cedo; a sua igreja ainda celebra em siríaco clássico, um ramo do aramaico que Jesus falava."
      },
      reflect: {
        zh: "以西結講這段話的時候，以色列人正在被擄的地方，什麼都沒有了，神卻跟他們講「將來的邊界」。你現在有沒有一個看起來已經失去、卻還在等神應許的事？",
        en: "When Ezekiel said this, the Israelites were in exile with nothing left, yet God spoke to them about 'future borders.' Is there something in your life that looks lost, but you are still waiting on God's promise for it?",
        pt: "Quando Ezequiel disse isso, os israelitas estavam no exílio sem nada, e mesmo assim Deus lhes falou de \"fronteiras futuras\". Existe algo na sua vida que parece perdido, mas pelo qual você ainda espera a promessa de Deus?"
      },
      mission: {
        zh: "🧭 任務：如果村裡的教會開著，進去安靜坐一下；如果有機會聽到古敘利亞文的禱告或詩歌，聽聽看它的聲音。為這個在沙漠邊緣守了將近兩千年信仰的小村子禱告。",
        en: "🧭 Mission: If the village church is open, go in and sit quietly for a while; if you get a chance to hear prayers or hymns in Syriac, listen to how it sounds. Pray for this small village that has kept its faith on the edge of the desert for nearly two thousand years.",
        pt: "🧭 Missão: se a igreja da aldeia estiver aberta, entre e fique sentado em silêncio um pouco; se tiver a chance de ouvir orações ou hinos em siríaco, escute como soa. Ore por esta pequena aldeia que guarda a fé na beira do deserto há quase dois mil anos."
      },
      quiz: {
        q: { zh: "聖經裡提到西達達，是在講什麼？", en: "When the Bible mentions Zedad, what is it describing?", pt: "Quando a Bíblia menciona Zedade, o que está descrevendo?" },
        options: [{ zh: "應許之地的北界", en: "The northern border of the promised land", pt: "A fronteira norte da terra prometida" }, { zh: "保羅宣教經過的城市", en: "A city Paul passed through on his travels", pt: "Uma cidade por onde Paulo passou nas suas viagens" }, { zh: "以利亞躲藏的地方", en: "A place where Elijah hid", pt: "Um lugar onde Elias se escondeu" }],
        answer: 0
      },
      howto: {
        zh: "薩達德在大馬士革—荷姆斯高速公路東邊約 25 公里的沙漠邊緣，從荷姆斯開車約 1 小時、從大馬士革約 2 小時。村子很小，在村子一帶就能蓋章。教會是當地人禮拜的地方，參觀前先問，穿著端莊、說話小聲。⚠️ 目前狀況：薩達德往東就是沙漠，過去幾年有戰事，村子也曾經受損；敘利亞仍有旅遊警示。出發前查你國家外交部的最新警示，透過當地旅行社或嚮導安排，不要往東邊的沙漠深處開。",
        en: "Sadad lies on the desert edge about 25 km east of the Damascus–Homs highway, about 1 hour by car from Homs and 2 hours from Damascus. The village is small, and you can stamp anywhere around it. The church is a place of local worship: ask before visiting, dress modestly and speak quietly. ⚠️ Current situation: East of Sadad is open desert; there was fighting here in recent years and the village itself was damaged, and travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, arrange your visit through a local agency or guide, and don't drive deeper into the desert to the east.",
        pt: "Sadad fica na beira do deserto, a cerca de 25 km a leste da rodovia Damasco–Homs, cerca de 1 hora de carro de Homs e 2 horas de Damasco. A aldeia é pequena e você pode carimbar em qualquer lugar por perto. A igreja é um lugar de culto da comunidade: pergunte antes de visitar, vista-se com modéstia e fale baixo. ⚠️ Situação atual: a leste de Sadad é deserto aberto; houve combates aqui nos últimos anos e a própria aldeia foi danificada, e os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, organize a visita com uma agência ou um guia local e não entre mais fundo no deserto, para o leste."
      },
      photo: null
    },

    ziphron: {
      name: { zh: "西斐崙（北界上的一站）", en: "Ziphron (A Point on the Northern Border)", pt: "Zifrom (um ponto da fronteira norte)" },
      place: { zh: "位置不確定：有人認為是薩達德東邊的 Huwwarin 一帶", en: "Location uncertain: some suggest the area of Huwwarin, east of Sadad", pt: "Localização incerta: alguns sugerem a região de Huwwarin, a leste de Sadad" },
      hidden: true,
      certainty: "unknown",
      verses: ["Num 34:9"],
      story: {
        zh: "在摩西劃的北界上，西達達的下一站是西斐崙，然後「直到哈薩以難」。整本聖經只在這裡提到西斐崙一次，所以它到底在哪裡，沒有人能確定；有學者推測是薩達德東邊沙漠邊緣的 Huwwarin 村一帶，但證據不多。一個只出現一次、連位置都找不到的地名，神也把它寫進應許裡。在神的地圖上，沒有一個小地方是多餘的。因為位置不確定，這是隱藏關卡。",
        en: "On the northern border Moses marked out, the next point after Zedad is Ziphron, and then it 'shall end at Hazar Enan.' Ziphron is mentioned only this once in the entire Bible, so no one can be sure where it was; some scholars suggest the area of the village of Huwwarin on the desert edge east of Sadad, but the evidence is thin. A place name that appears only once and can't even be located—God still wrote it into his promise. On God's map, no small place is unnecessary. Because the location is uncertain, this is a hidden level.",
        pt: "Na fronteira norte traçada por Moisés, o ponto seguinte a Zedade é Zifrom, e depois \"serão seus limites em Hazar-Enã\". Zifrom aparece só esta vez em toda a Bíblia, por isso ninguém sabe ao certo onde ficava; alguns estudiosos sugerem a região da aldeia de Huwwarin, na beira do deserto a leste de Sadad, mas as evidências são poucas. Um nome que aparece uma única vez e nem se sabe onde fica — mesmo assim Deus o escreveu na sua promessa. No mapa de Deus, nenhum lugar pequeno é desnecessário. Como a localização é incerta, esta é uma fase secreta."
      },
      reflect: {
        zh: "西斐崙在聖經裡只出現一次，卻沒有被漏掉。你有沒有覺得自己像一個「只出現一次、沒人記得」的小地方？神怎麼看你？",
        en: "Ziphron appears only once in the Bible, yet it wasn't left out. Have you ever felt like a small place that 'appears once and no one remembers'? How does God see you?",
        pt: "Zifrom aparece só uma vez na Bíblia, mas não foi deixado de fora. Você já se sentiu como um lugar pequeno que \"aparece uma vez e ninguém lembra\"? Como Deus vê você?"
      },
      mission: {
        zh: "🔒 隱藏任務：讀完民數記 34 章 1～12 節，把以色列四邊的邊界照順序列出來（南、西、北、東），再回來答題。",
        en: "🔒 Hidden mission: Read Numbers 34:1–12 and list Israel's four borders in order (south, west, north, east), then come back for the quiz.",
        pt: "🔒 Missão secreta: leia Números 34:1–12 e anote as quatro fronteiras de Israel em ordem (sul, oeste, norte, leste); depois volte para o quiz."
      },
      quiz: {
        q: { zh: "在民數記 34 章，北界經過西斐崙以後，終點在哪裡？", en: "In Numbers 34, after passing Ziphron, where does the northern border end?", pt: "Em Números 34, depois de passar por Zifrom, onde termina a fronteira norte?" },
        options: [{ zh: "大馬士革", en: "Damascus", pt: "Damasco" }, { zh: "哈薩以難", en: "Hazar Enan", pt: "Hazar-Enã" }, { zh: "幼發拉底河", en: "The Euphrates", pt: "O Eufrates" }],
        answer: 1
      },
      howto: {
        zh: "這是隱藏關卡：確切位置不知道，不需要到現場。答對上面的問答就能解鎖印章。⚠️ 目前狀況：推測的 Huwwarin 一帶在沙漠邊緣，不建議特地前往；敘利亞仍有旅遊警示，出發前查你國家外交部的最新警示。",
        en: "This is a hidden level: the exact location is unknown, so you don't need to visit. Answer the quiz correctly to unlock the stamp. ⚠️ Current situation: The suggested area around Huwwarin is on the desert edge, and a special trip there is not recommended; travel warnings for Syria remain in place, so check your foreign ministry's latest advice before you go.",
        pt: "Esta é uma fase secreta: a localização exata é desconhecida, então não é preciso ir até lá. Acerte o quiz para ganhar o carimbo. ⚠️ Situação atual: a região sugerida, perto de Huwwarin, fica na beira do deserto, e não se recomenda ir até lá de propósito; os alertas de viagem para a Síria continuam valendo, então veja as orientações mais recentes do ministério das Relações Exteriores do seu país antes de ir."
      },
      photo: null
    },

    hazarenan: {
      name: { zh: "哈薩以難（北界的盡頭）", en: "Hazar Enan (The End of the Northern Border)", pt: "Hazar-Enã (o fim da fronteira norte)" },
      place: { zh: "蓋爾亞廷（al-Qaryatayn）綠洲小城，荷姆斯東南的沙漠中，學者推測的地點之一", en: "The oasis town of al-Qaryatayn in the desert southeast of Homs, one of the locations scholars have proposed", pt: "A cidade-oásis de al-Qaryatayn, no deserto a sudeste de Homs, um dos locais propostos pelos estudiosos" },
      lat: 34.2294, lng: 37.2406, radius: 3000,
      certainty: "likely",
      verses: ["Num 34:10", "Ezek 47:17"],
      story: {
        zh: "「哈薩以難」的意思是「泉源的村莊」。摩西劃的北界走到這裡就結束了，接著東界從這裡轉向南，經過基尼烈湖（加利利海）的東邊，順著約旦河一路下到鹽海（死海）。以西結的異象也說，北界「往大馬士革地界上的哈薩以難」。學者推測它可能就是沙漠中的綠洲蓋爾亞廷：在一片乾地裡有泉水的地方，自然會成為邊界上的地標。蓋爾亞廷附近有一座古老的修道院「聖以利安修道院」，好幾百年來是基督徒和穆斯林鄰居都會去的地方；2015 年它在戰爭中被毀，後來當地人又開始修復。",
        en: "'Hazar Enan' means 'village of springs.' The northern border Moses marked out ends here; then the eastern border turns south from here, passes east of the Sea of Kinnereth (Galilee), and follows the Jordan all the way down to the Salt Sea (the Dead Sea). Ezekiel's vision also says the northern border runs to 'Hazar Enon at the border of Damascus.' Scholars suggest it may be the desert oasis of al-Qaryatayn: in a dry land, a place with springs naturally becomes a landmark on a border. Near al-Qaryatayn stands the ancient Monastery of Saint Elian, for centuries a place both Christians and their Muslim neighbors visited; it was destroyed in the war in 2015, and local people have since begun restoring it.",
        pt: "\"Hazar-Enã\" significa \"aldeia das fontes\". A fronteira norte traçada por Moisés termina aqui; depois a fronteira leste vira para o sul a partir daqui, passa a leste do mar de Quinerete (Galileia) e segue o Jordão até o mar Salgado (o mar Morto). A visão de Ezequiel também diz que a fronteira norte vai \"até Haser-Enom, ao limite de Damasco\". Os estudiosos sugerem que pode ser o oásis de al-Qaryatayn, no deserto: numa terra seca, um lugar com fontes naturalmente vira um marco de fronteira. Perto de al-Qaryatayn fica o antigo Mosteiro de Santo Eliano, por séculos um lugar que cristãos e seus vizinhos muçulmanos visitavam; ele foi destruído na guerra em 2015, e a população local começou depois a restaurá-lo."
      },
      reflect: {
        zh: "在沙漠裡，有泉水的地方就成了地標。在你身邊的人眼中，你像不像一個「有泉水的地方」？別人在你這裡能得到安慰和力量嗎？",
        en: "In the desert, a place with springs becomes a landmark. To the people around you, are you like 'a place with springs'? Do others find comfort and strength with you?",
        pt: "No deserto, um lugar com fontes vira um marco. Para as pessoas ao seu redor, você é como \"um lugar com fontes\"? Os outros encontram consolo e força em você?"
      },
      mission: {
        zh: "🧭 任務：找一找綠洲裡的水源、水渠或椰棗樹，看看四周的沙漠，感受「泉源的村莊」這個名字。為一個在身心靈都很乾渴的人禱告。",
        en: "🧭 Mission: Look for a water source, an irrigation channel or date palms in the oasis, then look out at the desert around it and feel the name 'village of springs.' Pray for someone who is thirsty in body, mind or spirit.",
        pt: "🧭 Missão: procure uma fonte, um canal de irrigação ou tamareiras no oásis, depois olhe o deserto ao redor e sinta o nome \"aldeia das fontes\". Ore por alguém que está com sede no corpo, na mente ou no espírito."
      },
      quiz: {
        q: { zh: "「哈薩以難」這個名字是什麼意思？", en: "What does the name 'Hazar Enan' mean?", pt: "O que significa o nome \"Hazar-Enã\"?" },
        options: [{ zh: "高山的城", en: "City of the mountain", pt: "Cidade da montanha" }, { zh: "國王的路", en: "Road of the king", pt: "Estrada do rei" }, { zh: "泉源的村莊", en: "Village of springs", pt: "Aldeia das fontes" }],
        answer: 2
      },
      howto: {
        zh: "蓋爾亞廷在荷姆斯東南約 85 公里、薩達德再往東約 30 公里的沙漠裡，車程約 1.5 小時；在城裡一帶就能蓋章。⚠️ 目前狀況：這裡在沙漠深處，過去幾年戰事很激烈，現在的路況、檢查哨和安全狀況都可能隨時改變；敘利亞也仍有旅遊警示。出發前查你國家外交部的最新警示，一定要透過當地旅行社和嚮導安排，嚮導說不適合就不要去，絕對不要自己開進沙漠。",
        en: "Al-Qaryatayn is in the desert about 85 km southeast of Homs, roughly 30 km farther east than Sadad, about 1.5 hours by car; you can stamp anywhere around the town. ⚠️ Current situation: This is deep in the desert and saw heavy fighting in recent years; roads, checkpoints and security can change at any time, and travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, arrange the trip through a local agency and guide, don't go if your guide says it isn't suitable, and never drive into the desert on your own.",
        pt: "Al-Qaryatayn fica no deserto, a cerca de 85 km a sudeste de Homs, uns 30 km mais a leste que Sadad, cerca de 1h30 de carro; você pode carimbar em qualquer lugar da cidade. ⚠️ Situação atual: fica no meio do deserto e teve combates pesados nos últimos anos; estradas, postos de controle e segurança podem mudar a qualquer momento, e os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, organize a viagem com uma agência e um guia locais, não vá se o guia disser que não é adequado e nunca entre no deserto dirigindo sozinho."
      },
      photo: null
    },

    hadrach: {
      name: { zh: "哈得拉地（Tell Afis 遺址）", en: "The Land of Hadrach (Tell Afis)", pt: "A terra de Hadraque (Tell Afis)" },
      place: { zh: "Tell Afis 古丘，阿勒坡西南約 45 公里，伊德利卜省", en: "The ancient mound of Tell Afis, about 45 km southwest of Aleppo, in Idlib province", pt: "O antigo monte de Tell Afis, a cerca de 45 km a sudoeste de Alepo, na província de Idlib" },
      lat: 35.9050, lng: 36.7986, radius: 1500,
      certainty: "likely",
      verses: ["Zech 9:1"],
      story: {
        zh: "撒迦利亞書第 9 章一開頭說：「耶和華的默示應驗在哈得拉地、大馬士革。」接著先知一路往南點名推羅、西頓、非利士的城——神的審判要掃過以色列北邊的列國。然後畫面突然一轉，出現了整本聖經最有名的預言之一：「看哪，你的王來到你這裡！他是公義的，並且施行拯救，謙謙和和地騎著驢。」這正是耶穌騎驢進耶路撒冷時應驗的話。哈得拉在聖經裡只出現這一次，從前沒人知道它在哪裡；直到 1903 年，考古學家在 Tell Afis 發現一塊亞蘭文石碑，是哈馬王撒庫爾立的，上面記著他在「哈茲拉克」（就是哈得拉）被敵軍圍困、向神求救。這塊石碑現在收藏在巴黎羅浮宮。",
        en: "Zechariah 9 opens: 'Yahweh's word is against the land of Hadrach, and will rest upon Damascus.' The prophet then names Tyre, Sidon and the Philistine cities as he moves south—God's judgment sweeping across the nations north of Israel. Then the picture suddenly changes, and one of the most famous prophecies in the Bible appears: 'Behold, your King comes to you! He is righteous, and having salvation; lowly, and riding on a donkey.' These are the words fulfilled when Jesus rode a donkey into Jerusalem. Hadrach appears only this once in the Bible, and for a long time no one knew where it was—until in 1903 archaeologists at Tell Afis found an Aramaic stele set up by Zakkur, king of Hamath, recording how he was besieged by enemy armies at 'Hazrach' (Hadrach) and cried out to his god. The stele is now in the Louvre in Paris.",
        pt: "Zacarias 9 começa assim: \"Revelação da palavra do SENHOR contra terra de Hadraque e de Damasco.\" Depois o profeta cita Tiro, Sidom e as cidades dos filisteus, descendo para o sul — o juízo de Deus varrendo as nações ao norte de Israel. Então a cena muda de repente, e surge uma das profecias mais famosas da Bíblia: \"Eis que o teu rei virá a ti, justo e salvador, humilde, e montado sobre um asno.\" São as palavras que se cumpriram quando Jesus entrou em Jerusalém montado num jumento. Hadraque só aparece esta vez na Bíblia, e por muito tempo ninguém sabia onde ficava — até que, em 1903, arqueólogos encontraram em Tell Afis uma estela em aramaico erguida por Zakur, rei de Hamate, contando como ele foi cercado por exércitos inimigos em \"Hazrac\" (Hadraque) e clamou ao seu deus. A estela está hoje no Museu do Louvre, em Paris."
      },
      reflect: {
        zh: "撒迦利亞第 9 章先講審判列國，接著馬上講「謙謙和和騎著驢」的王。神的大能和祂的溫柔，你比較常想到哪一個？",
        en: "Zechariah 9 first speaks of judgment on the nations, then immediately of a King 'lowly, and riding on a donkey.' God's power or his gentleness—which do you think of more often?",
        pt: "Zacarias 9 fala primeiro do juízo sobre as nações e logo depois de um rei \"humilde, e montado sobre um asno\". O poder de Deus ou a sua mansidão — em qual você pensa com mais frequência?"
      },
      mission: {
        zh: "🧭 任務：站在古丘上往南看——撒迦利亞的預言就是從這裡一路往南，最後停在一位騎驢進耶路撒冷的王。讀撒迦利亞書 9 章 9 節，然後為「和平」禱告。",
        en: "🧭 Mission: Stand on the mound and look south—Zechariah's prophecy travels south from here and ends with a King riding a donkey into Jerusalem. Read Zechariah 9:9, then pray for peace.",
        pt: "🧭 Missão: fique no alto do monte e olhe para o sul — a profecia de Zacarias desce daqui para o sul e termina com um rei entrando em Jerusalém montado num jumento. Leia Zacarias 9:9 e depois ore pela paz."
      },
      quiz: {
        q: { zh: "在 Tell Afis 發現、證實「哈得拉」所在的古物是什麼？", en: "What ancient object found at Tell Afis confirmed where 'Hadrach' was?", pt: "Que objeto antigo encontrado em Tell Afis confirmou onde ficava \"Hadraque\"?" },
        options: [{ zh: "一卷死海古卷", en: "A Dead Sea Scroll", pt: "Um manuscrito do mar Morto" }, { zh: "哈馬王撒庫爾的亞蘭文石碑", en: "An Aramaic stele of Zakkur, king of Hamath", pt: "Uma estela em aramaico de Zakur, rei de Hamate" }, { zh: "一枚羅馬錢幣", en: "A Roman coin", pt: "Uma moeda romana" }],
        answer: 1
      },
      howto: {
        zh: "Tell Afis 在阿勒坡—大馬士革高速公路旁，阿勒坡西南約 45 公里、薩拉基布（Saraqib）北邊；是考古遺址，沒有遊客設施，石碑本身在巴黎羅浮宮。⚠️ 目前狀況：伊德利卜省是過去幾年戰事最激烈的地區之一，可能還有沒清除的爆裂物，安全狀況變化很快；敘利亞也仍有旅遊警示。出發前一定要查你國家外交部的最新警示，只跟有經驗的當地嚮導去，嚮導說不適合就不要去，不要走進田野或廢墟。這是加分站，不去也沒關係。",
        en: "Tell Afis is beside the Aleppo–Damascus highway, about 45 km southwest of Aleppo and north of Saraqib. It is an archaeological site with no visitor facilities, and the stele itself is in the Louvre in Paris. ⚠️ Current situation: Idlib province saw some of the heaviest fighting of recent years; there may still be unexploded ordnance, and security changes quickly. Travel warnings for Syria also remain in place. Be sure to check your foreign ministry's latest advice before you go, go only with an experienced local guide, don't go if your guide says it isn't suitable, and don't walk into fields or ruins. This is a bonus stop—it's fine to skip it.",
        pt: "Tell Afis fica ao lado da rodovia Alepo–Damasco, a cerca de 45 km a sudoeste de Alepo, ao norte de Saraqib. É um sítio arqueológico sem estrutura para visitantes, e a estela está no Museu do Louvre, em Paris. ⚠️ Situação atual: a província de Idlib teve alguns dos combates mais pesados dos últimos anos; ainda pode haver explosivos não detonados, e a segurança muda rápido. Os alertas de viagem para a Síria também continuam valendo. Não deixe de ver as orientações mais recentes do ministério das Relações Exteriores do seu país antes de ir, vá só com um guia local experiente, não vá se o guia disser que não é adequado e não entre em campos ou ruínas. Esta é uma parada bônus — tudo bem deixá-la de lado."
      },
      photo: null
    },

    tahtim: {
      name: { zh: "他停合示地（加低斯？）", en: "The Land of Tahtim Hodshi (Kadesh?)", pt: "A terra baixa de Hodsi (Cades?)" },
      place: { zh: "位置不確定：有學者認為是荷姆斯西南、奧龍特河畔的古城加低斯（Tell Nebi Mend）", en: "Location uncertain: some scholars suggest the ancient city of Kadesh on the Orontes (Tell Nebi Mend), southwest of Homs", pt: "Localização incerta: alguns estudiosos sugerem a antiga cidade de Cades, junto ao Orontes (Tell Nebi Mend), a sudoeste de Homs" },
      hidden: true,
      certainty: "unknown",
      verses: ["2 Sam 24:6"],
      story: {
        zh: "大衛晚年下令數點以色列的百姓。約押帶著軍長們過了約旦河，從亞羅珥開始（約旦第 7 章那座亞嫩谷邊的城），經過迦得、雅謝、基列，「又到了他停合示地，又到了但雅安，繞到西頓」——這是大衛王國最北的一段。「他停合示」是希伯來文的音譯，意思不太清楚，從來沒人找到這個地方。有學者根據希臘文舊約的讀法，認為原文應該是「赫人之地的加低斯」：就是奧龍特河畔的古城加低斯。主前 1274 年，埃及法老拉美西斯二世和赫人在加低斯打了一場古代最有名的大戰，雙方都說自己贏了，後來簽了歷史上最早留下全文的和平條約之一。但數點百姓這件事，大衛事後很自責：他倚靠的是兵的數目，而不是神。",
        en: "Late in his life David ordered a census of Israel. Joab and the army commanders crossed the Jordan, starting at Aroer (the city on the rim of the Arnon in Jordan's chapter 7), passing through Gad, Jazer and Gilead, 'and to the land of Tahtim Hodshi; and they came to Dan Jaan, and around to Sidon'—the northernmost stretch of David's kingdom. 'Tahtim Hodshi' is a transliteration of Hebrew whose meaning is unclear, and the place has never been found. Following the reading of the Greek Old Testament, some scholars think the original said 'Kadesh in the land of the Hittites': the ancient city of Kadesh on the Orontes. In 1274 BC, Pharaoh Ramesses II and the Hittites fought one of antiquity's most famous battles at Kadesh; both sides claimed victory, and they later signed one of the earliest peace treaties whose full text survives. But David regretted the census afterward: he had trusted in the number of his soldiers rather than in God.",
        pt: "No fim da vida, Davi mandou recensear Israel. Joabe e os chefes do exército atravessaram o Jordão, começando em Aroer (a cidade à beira do Arnom, no capítulo 7 da Jordânia), passando por Gade, Jazer e Gileade, \"e à terra baixa de Hodsi: e dali vieram a Dã-Jaã e ao redor de Sídon\" — o trecho mais ao norte do reino de Davi. \"Hodsi\" (no hebraico, \"Tatim-Hodsi\") é um nome de sentido incerto, e o lugar nunca foi encontrado. Seguindo a leitura do Antigo Testamento grego, alguns estudiosos acham que o original dizia \"Cades, na terra dos heteus\": a antiga cidade de Cades, junto ao Orontes. Em 1274 a.C., o faraó Ramsés II e os hititas travaram em Cades uma das batalhas mais famosas da Antiguidade; os dois lados disseram ter vencido, e depois assinaram um dos primeiros tratados de paz cujo texto completo chegou até nós. Mas Davi se arrependeu do recenseamento: tinha confiado no número de soldados, e não em Deus."
      },
      reflect: {
        zh: "大衛數點百姓，是想知道自己「有多少」。你有沒有一直在數的東西（存款、追蹤人數、成就），讓你心裡比較安穩，卻不是因為倚靠神？",
        en: "David counted the people to know how much he 'had.' Is there something you keep counting (savings, followers, achievements) that makes you feel secure, but not because you're trusting God?",
        pt: "Davi contou o povo para saber quanto \"tinha\". Existe algo que você vive contando (dinheiro guardado, seguidores, conquistas) que lhe dá segurança, mas não porque você confia em Deus?"
      },
      mission: {
        zh: "🔒 隱藏任務：讀完撒母耳記下 24 章，看看大衛最後在哪裡築壇、為什麼他說「我不肯用白得之物作燔祭」，再回來答題。",
        en: "🔒 Hidden mission: Read 2 Samuel 24 to see where David finally built an altar and why he said he would not offer a sacrifice that cost him nothing, then come back for the quiz.",
        pt: "🔒 Missão secreta: leia 2 Samuel 24 para ver onde Davi finalmente construiu um altar e por que disse que não ofereceria um sacrifício que nada lhe custasse; depois volte para o quiz."
      },
      quiz: {
        q: { zh: "約押帶人數點以色列百姓，是從約旦河東的哪座城開始的？", en: "Joab's census of Israel began at which city east of the Jordan?", pt: "O recenseamento de Joabe começou em qual cidade a leste do Jordão?" },
        options: [{ zh: "亞羅珥", en: "Aroer", pt: "Aroer" }, { zh: "希實本", en: "Heshbon", pt: "Hesbom" }, { zh: "拉巴", en: "Rabbah", pt: "Rabá" }],
        answer: 0
      },
      howto: {
        zh: "這是隱藏關卡：確切位置不知道，不需要到現場。答對上面的問答就能解鎖印章。⚠️ 目前狀況：學者推測的加低斯（Tell Nebi Mend）在荷姆斯西南、靠近黎巴嫩邊境，不建議特地前往；敘利亞仍有旅遊警示，出發前查你國家外交部的最新警示。",
        en: "This is a hidden level: the exact location is unknown, so you don't need to visit. Answer the quiz correctly to unlock the stamp. ⚠️ Current situation: The Kadesh that scholars suggest (Tell Nebi Mend) lies southwest of Homs near the Lebanese border, and a special trip there is not recommended; travel warnings for Syria remain in place, so check your foreign ministry's latest advice before you go.",
        pt: "Esta é uma fase secreta: a localização exata é desconhecida, então não é preciso ir até lá. Acerte o quiz para ganhar o carimbo. ⚠️ Situação atual: a Cades sugerida pelos estudiosos (Tell Nebi Mend) fica a sudoeste de Homs, perto da fronteira com o Líbano, e não se recomenda ir até lá de propósito; os alertas de viagem para a Síria continuam valendo, então veja as orientações mais recentes do ministério das Relações Exteriores do seu país antes de ir."
      },
      photo: "tahtim"
    },

    tadmor: {
      name: { zh: "達莫（帕米拉）", en: "Tadmor (Palmyra)", pt: "Tadmor (Palmira)" },
      place: { zh: "帕米拉古城，敘利亞沙漠正中央的綠洲，荷姆斯東邊約 150 公里", en: "The ancient city of Palmyra, an oasis in the middle of the Syrian desert, about 150 km east of Homs", pt: "A antiga cidade de Palmira, um oásis no meio do deserto sírio, a cerca de 150 km a leste de Homs" },
      lat: 34.5470, lng: 38.2740, radius: 2000,
      certainty: "yes",
      verses: ["2 Chr 8:4"],
      story: {
        zh: "歷代志說：「所羅門建造曠野裡的達莫，又建造哈馬所有的積貨城。」達莫在沙漠正中央的一片綠洲上，是從幼發拉底河到地中海的商隊一定要停的水源。所羅門在這裡築城，就是要管住這條沙漠商路。一千年後，達莫成了羅馬時代最富有的商隊城市之一，希臘文名字叫「帕米拉」（棕櫚之城），留下長長的柱廊大街、劇場和巨大的貝爾神廟；第三世紀的女王芝諾比雅甚至起兵對抗羅馬。2015 年，極端組織佔領這裡，炸毀了貝爾神廟和凱旋門，殺害了守護古蹟幾十年的老考古學家。今天的帕米拉，有一半是兩千年的遺跡，一半是新的傷痕。",
        en: "Chronicles says: 'He built Tadmor in the wilderness, and all the storage cities, which he built in Hamath.' Tadmor sits on an oasis in the middle of the desert, the water source every caravan between the Euphrates and the Mediterranean had to stop at. Solomon built a city here to control this desert trade route. A thousand years later, Tadmor had become one of the richest caravan cities of the Roman age, known by its Greek name 'Palmyra' (city of palms), leaving long colonnaded streets, a theater and the vast Temple of Bel; in the third century Queen Zenobia even rose up against Rome. In 2015 an extremist group seized the city, blew up the Temple of Bel and the monumental arch, and killed the elderly archaeologist who had guarded the ruins for decades. Today Palmyra is half two-thousand-year-old ruins and half new scars.",
        pt: "Crônicas diz: \"E edificou a Tadmor no deserto, e todas as cidades de armazéns que edificou em Hamate.\" Tadmor fica num oásis no meio do deserto, a fonte de água onde toda caravana entre o Eufrates e o Mediterrâneo tinha de parar. Salomão construiu uma cidade aqui para controlar essa rota comercial do deserto. Mil anos depois, Tadmor tinha se tornado uma das cidades de caravanas mais ricas da época romana, conhecida pelo nome grego \"Palmira\" (cidade das palmeiras), deixando longas avenidas com colunatas, um teatro e o enorme Templo de Bel; no século III, a rainha Zenóbia chegou a se levantar contra Roma. Em 2015, um grupo extremista tomou a cidade, explodiu o Templo de Bel e o arco monumental e matou o velho arqueólogo que havia guardado as ruínas por décadas. Hoje Palmira é metade ruínas de dois mil anos e metade cicatrizes novas."
      },
      reflect: {
        zh: "那位老考古學家一輩子守護別人眼中「只是一堆石頭」的古城，最後連命都給了出去。你願意一輩子守護的是什麼？",
        en: "That elderly archaeologist spent his life guarding a city that others saw as 'just a pile of stones,' and in the end gave his life for it. What would you be willing to guard for a lifetime?",
        pt: "Aquele velho arqueólogo passou a vida guardando uma cidade que outros viam como \"só um monte de pedras\" e, no fim, deu a vida por ela. O que você estaria disposto a guardar a vida inteira?"
      },
      mission: {
        zh: "🧭 任務：找一棵棗椰樹或一處水源，想像三千年前的駱駝商隊走了好幾天沙漠，終於看到這片綠洲。為今天還在重建家園的帕米拉居民禱告。",
        en: "🧭 Mission: Find a date palm or a water source, and imagine a camel caravan three thousand years ago, after days in the desert, finally catching sight of this oasis. Pray for the people of Palmyra who are still rebuilding their homes today.",
        pt: "🧭 Missão: encontre uma tamareira ou uma fonte de água e imagine uma caravana de camelos, há três mil anos, depois de dias no deserto, finalmente avistando este oásis. Ore pelos moradores de Palmira que ainda estão reconstruindo suas casas hoje."
      },
      quiz: {
        q: { zh: "根據歷代志，達莫是誰在曠野裡建造的？", en: "According to Chronicles, who built Tadmor in the wilderness?", pt: "Segundo Crônicas, quem edificou Tadmor no deserto?" },
        options: [{ zh: "大衛", en: "David", pt: "Davi" }, { zh: "所羅門", en: "Solomon", pt: "Salomão" }, { zh: "希律王", en: "King Herod", pt: "O rei Herodes" }],
        answer: 1
      },
      howto: {
        zh: "帕米拉離荷姆斯約 150 公里、大馬士革約 230 公里，中間是一整片沙漠，車程 2.5～3.5 小時；遺址區很大，在古城和旁邊的新城一帶都能蓋章。⚠️ 目前狀況：帕米拉在沙漠深處，過去幾年經歷佔領和戰事，路況、檢查哨和安全狀況隨時會變，遺址區也可能還有沒清除的爆裂物；敘利亞仍有旅遊警示。出發前查你國家外交部的最新警示，一定要透過當地旅行社和嚮導安排，嚮導說不適合就不要去，只走已經開放的路線，絕對不要自己開進沙漠。",
        en: "Palmyra is about 150 km from Homs and 230 km from Damascus, with open desert in between—2.5 to 3.5 hours by car. The site is large; you can stamp anywhere around the ancient city and the modern town beside it. ⚠️ Current situation: Palmyra is deep in the desert and went through occupation and fighting in recent years; roads, checkpoints and security can change at any time, and there may still be unexploded ordnance around the site. Travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, arrange the trip through a local agency and guide, don't go if your guide says it isn't suitable, stay on routes that are open, and never drive into the desert on your own.",
        pt: "Palmira fica a cerca de 150 km de Homs e 230 km de Damasco, com deserto aberto no caminho — 2h30 a 3h30 de carro. O sítio é grande; você pode carimbar em qualquer lugar da cidade antiga e da cidade nova ao lado. ⚠️ Situação atual: Palmira fica no meio do deserto e passou por ocupação e combates nos últimos anos; estradas, postos de controle e segurança podem mudar a qualquer momento, e ainda pode haver explosivos não detonados no sítio. Os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, organize a viagem com uma agência e um guia locais, não vá se o guia disser que não é adequado, ande só pelos caminhos liberados e nunca entre no deserto dirigindo sozinho."
      },
      photo: "tadmor"
    },

    tiphsah: {
      name: { zh: "提弗薩（所羅門國土的最遠點）", en: "Tiphsah (The Farthest Point of Solomon's Realm)", pt: "Tifsa (o ponto mais distante do reino de Salomão)" },
      place: { zh: "幼發拉底河中游的古渡口，大約在今天阿薩德湖（水庫）南岸的 Dibseh 一帶；古渡口可能已經沉在水下", en: "An ancient crossing on the middle Euphrates, roughly around Dibseh on the south shore of today's Lake Assad (a reservoir); the old crossing may now be under water", pt: "Uma antiga travessia no médio Eufrates, mais ou menos na região de Dibseh, na margem sul do atual lago Assad (uma represa); a velha travessia pode estar hoje debaixo d'água" },
      lat: 35.9500, lng: 38.2000, radius: 8000,
      certainty: "area",
      verses: ["1 Kgs 4:24"],
      story: {
        zh: "列王紀說，所羅門「管理大河西邊的諸王，以及從提弗薩直到迦薩的全地，四境盡都平安」。迦薩在南邊的地中海岸，提弗薩在北邊的幼發拉底河上——這兩個地名就是所羅門王國的兩端。提弗薩的意思是「渡口」，是大軍和商隊過幼發拉底河的地方；希臘人叫它「塔普薩庫斯」，後來亞歷山大大帝的軍隊也從這裡過河。神很早就對亞伯拉罕和摩西說過，應許之地要延伸到「幼發拉底大河」；到了所羅門，這句話第一次幾乎完全實現。今天這段河被水壩攔成了大湖，古渡口的確切位置已經找不到了，所以這是一個範圍站。",
        en: "Kings says Solomon 'had dominion over all on this side the River, from Tiphsah even to Gaza… and he had peace on all sides around him.' Gaza is on the Mediterranean coast in the south, Tiphsah on the Euphrates in the north—these two names mark the two ends of Solomon's kingdom. Tiphsah means 'crossing'; it was where armies and caravans forded the Euphrates. The Greeks called it Thapsacus, and later the army of Alexander the Great crossed the river here too. Long before, God had told Abraham and Moses that the promised land would reach 'the river Euphrates'; under Solomon, those words came true almost completely for the first time. Today this stretch of the river has been dammed into a great lake, and the exact place of the old crossing can no longer be found, so this is an area stop.",
        pt: "Reis diz que Salomão \"senhoreava em toda a região que estava da outra parte do rio, desde Tifsa até Gaza… e teve paz por todos os lados em derredor seu\". Gaza fica no litoral do Mediterrâneo, no sul, e Tifsa no Eufrates, no norte — esses dois nomes marcam as duas pontas do reino de Salomão. Tifsa significa \"travessia\"; era onde exércitos e caravanas atravessavam o Eufrates. Os gregos a chamavam de Tápsaco, e mais tarde o exército de Alexandre, o Grande, também atravessou o rio aqui. Muito antes, Deus tinha dito a Abraão e a Moisés que a terra prometida chegaria até \"o rio Eufrates\"; com Salomão, essas palavras se cumpriram quase por completo pela primeira vez. Hoje este trecho do rio foi represado e virou um grande lago, e o lugar exato da antiga travessia já não pode ser encontrado, por isso esta é uma parada de área."
      },
      reflect: {
        zh: "所羅門的國土最大、「四境盡都平安」，但他晚年的心卻偏離了神。你覺得「擁有很多」和「心裡平安」是一樣的嗎？",
        en: "Solomon's realm was at its largest, with 'peace on all sides,' yet in his later years his heart turned away from God. Do you think 'having a lot' and 'having peace in your heart' are the same thing?",
        pt: "O reino de Salomão estava no seu auge, com \"paz por todos os lados\", mas na velhice o coração dele se desviou de Deus. Você acha que \"ter muito\" e \"ter paz no coração\" são a mesma coisa?"
      },
      mission: {
        zh: "🧭 任務：找一個看得到湖水或河水的地方，想像三千年前的大軍和駱駝隊在這裡排隊過河。讀創世記 15 章 18 節，看看神很早就應許了什麼。",
        en: "🧭 Mission: Find a place where you can see the lake or river, and imagine armies and camel trains three thousand years ago lining up to cross here. Read Genesis 15:18 and see what God promised long ago.",
        pt: "🧭 Missão: encontre um lugar de onde se veja o lago ou o rio e imagine exércitos e caravanas de camelos, há três mil anos, fazendo fila para atravessar aqui. Leia Gênesis 15:18 e veja o que Deus prometeu muito tempo antes."
      },
      quiz: {
        q: { zh: "列王紀說所羅門的國土「從提弗薩直到」哪裡？", en: "Kings says Solomon's realm stretched 'from Tiphsah even to' where?", pt: "Reis diz que o reino de Salomão ia \"desde Tifsa até\" onde?" },
        options: [{ zh: "迦薩", en: "Gaza", pt: "Gaza" }, { zh: "大馬士革", en: "Damascus", pt: "Damasco" }, { zh: "巴比倫", en: "Babylon", pt: "Babilônia" }],
        answer: 0
      },
      howto: {
        zh: "這是範圍站：阿薩德湖南岸 Dibseh 一帶都算，從阿勒坡往東約 100 公里，車程約 2 小時，沒有遊客設施。⚠️ 目前狀況：幼發拉底河沿岸各地的狀況差別很大、變化很快，有些地方過去幾年戰事激烈；敘利亞仍有旅遊警示。出發前查你國家外交部的最新警示，只跟有經驗的當地嚮導去，嚮導說不適合就不要去，不要靠近水壩和軍事設施。這是加分站，不去也沒關係。",
        en: "This is an area stop: anywhere around Dibseh on the south shore of Lake Assad counts. It is about 100 km east of Aleppo, roughly 2 hours by car, with no visitor facilities. ⚠️ Current situation: Conditions along the Euphrates vary widely from place to place and change quickly, and some areas saw heavy fighting in recent years; travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, go only with an experienced local guide, don't go if your guide says it isn't suitable, and stay away from dams and military sites. This is a bonus stop—it's fine to skip it.",
        pt: "Esta é uma parada de área: vale qualquer lugar na região de Dibseh, na margem sul do lago Assad. Fica a cerca de 100 km a leste de Alepo, cerca de 2 horas de carro, sem estrutura para visitantes. ⚠️ Situação atual: a situação ao longo do Eufrates varia muito de um lugar para outro e muda rápido, e algumas áreas tiveram combates pesados nos últimos anos; os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, vá só com um guia local experiente, não vá se o guia disser que não é adequado e fique longe de represas e instalações militares. Esta é uma parada bônus — tudo bem deixá-la de lado."
      },
      photo: null
    },

    gozan: {
      name: { zh: "歌散的哈博河邊（Tell Halaf）", en: "The Habor, the River of Gozan (Tell Halaf)", pt: "Habor, junto ao rio de Gozã (Tell Halaf)" },
      place: { zh: "Tell Halaf 古丘，哈布爾河源頭附近，緊鄰土耳其邊境的 Ras al-Ayn", en: "The ancient mound of Tell Halaf near the source of the Khabur River, by Ras al-Ayn on the Turkish border", pt: "O antigo monte de Tell Halaf, perto da nascente do rio Khabur, junto a Ras al-Ayn, na fronteira com a Turquia" },
      lat: 36.8268, lng: 40.0397, radius: 1500,
      certainty: "yes",
      verses: ["2 Kgs 17:6"],
      story: {
        zh: "主前 722 年，亞述攻下北國以色列的首都撒馬利亞，「將以色列人擄到亞述，把他們安置在哈臘與歌散的哈博河邊，並米底亞人的城邑」。這就是「失落的十個支派」的起點：他們被分散到亞述帝國各地，從此再也沒有以一個民族的身分回來。其實更早之前，住在約旦河東的流便、迦得和瑪拿西半支派，就已經先被亞述王擄到「哈臘、哈博、哈拉與歌散河邊」了——他們正是約旦那一半土地上的以色列人。歌散就是今天的 Tell Halaf，亞述文叫「古札納」。二十世紀初德國人在這裡挖出巨大的石雕，運到柏林，二戰時博物館被炸，石雕碎成幾千片，後來又花了好多年一片一片拼回來。",
        en: "In 722 BC Assyria captured Samaria, capital of the northern kingdom of Israel, 'and carried Israel away to Assyria, and placed them in Halah, and on the Habor, the river of Gozan, and in the cities of the Medes.' This was the beginning of the 'ten lost tribes': scattered across the Assyrian Empire, they never returned as a people. In fact, even earlier, the tribes of Reuben, Gad and half of Manasseh who lived east of the Jordan had already been carried off by an Assyrian king 'to Halah, and Habor, and Hara, and to the river of Gozan'—they were the Israelites of the Jordanian half of the land. Gozan is today's Tell Halaf, called Guzana in Assyrian. In the early twentieth century German excavators dug up huge stone sculptures here and took them to Berlin; in World War II the museum was bombed and the statues shattered into thousands of pieces, which were later pieced back together over many years.",
        pt: "Em 722 a.C., a Assíria tomou Samaria, capital do reino do norte de Israel, \"e transportou a Israel a Assíria, e os pôs em Hala, e em Habor, junto ao rio de Gozã, e nas cidades dos medos\". Foi o começo das \"dez tribos perdidas\": espalhadas pelo Império Assírio, nunca voltaram como povo. Na verdade, ainda antes, as tribos de Rúben, Gade e a meia tribo de Manassés, que viviam a leste do Jordão, já tinham sido levadas por um rei assírio \"até Hala, Habor, Hara, e ao rio Gozã\" — eram os israelitas da metade jordaniana da terra. Gozã é a atual Tell Halaf, chamada Guzana em assírio. No início do século XX, escavadores alemães desenterraram aqui enormes esculturas de pedra e as levaram para Berlim; na Segunda Guerra Mundial, o museu foi bombardeado e as estátuas se partiram em milhares de pedaços, que depois foram remontados durante muitos anos."
      },
      reflect: {
        zh: "被炸碎的石雕，有人願意花好多年一片一片拼回來。你生命中有沒有「碎掉的地方」？你相信神願意一片一片把它拼回來嗎？",
        en: "Someone was willing to spend years piecing the shattered statues back together, fragment by fragment. Is there a 'shattered place' in your life? Do you believe God is willing to piece it back together, one fragment at a time?",
        pt: "Alguém se dispôs a passar anos remontando as estátuas despedaçadas, pedaço por pedaço. Existe um \"lugar despedaçado\" na sua vida? Você acredita que Deus está disposto a remontá-lo, um pedaço de cada vez?"
      },
      mission: {
        zh: "🧭 任務：找到哈布爾河或它的水道，想像被擄的以色列家庭第一次站在這條陌生的河邊。讀詩篇 137 篇 1 節，為今天離鄉背井的難民禱告。",
        en: "🧭 Mission: Find the Khabur River or one of its channels, and imagine Israelite families in exile standing by this strange river for the first time. Read Psalm 137:1, and pray for refugees who have had to leave their homes today.",
        pt: "🧭 Missão: encontre o rio Khabur ou um dos seus canais e imagine famílias israelitas exiladas paradas pela primeira vez à beira deste rio estranho. Leia o Salmo 137:1 e ore pelos refugiados que hoje tiveram de deixar suas casas."
      },
      quiz: {
        q: { zh: "亞述攻下撒馬利亞以後，把以色列人安置在哪條河邊？", en: "After Assyria captured Samaria, by which river did it settle the Israelites?", pt: "Depois que a Assíria tomou Samaria, junto a que rio ela pôs os israelitas?" },
        options: [{ zh: "約旦河", en: "The Jordan", pt: "O Jordão" }, { zh: "歌散的哈博河", en: "The Habor, the river of Gozan", pt: "Habor, o rio de Gozã" }, { zh: "尼羅河", en: "The Nile", pt: "O Nilo" }],
        answer: 1
      },
      howto: {
        zh: "Tell Halaf 在敘利亞東北角的 Ras al-Ayn 旁邊，緊貼土耳其邊境，離大馬士革約 700 公里；原本的大石雕現在在柏林佩加蒙博物館附近的展館和阿勒坡博物館。⚠️ 目前狀況：這一帶是邊境地區，過去幾年有戰事，管控單位和安全狀況變化很大；敘利亞仍有旅遊警示。出發前查你國家外交部的最新警示，只跟有經驗的當地嚮導去，嚮導說不適合就不要去，不要靠近邊境。這是加分站，不去也沒關係。",
        en: "Tell Halaf is next to Ras al-Ayn in Syria's far northeast, right against the Turkish border, about 700 km from Damascus; the original great sculptures are now in museums in Berlin and Aleppo. ⚠️ Current situation: This is a border area that saw fighting in recent years, and who controls it and how safe it is can change a lot; travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, go only with an experienced local guide, don't go if your guide says it isn't suitable, and stay away from the border. This is a bonus stop—it's fine to skip it.",
        pt: "Tell Halaf fica ao lado de Ras al-Ayn, no extremo nordeste da Síria, colado à fronteira com a Turquia, a cerca de 700 km de Damasco; as grandes esculturas originais estão hoje em museus de Berlim e de Alepo. ⚠️ Situação atual: é uma área de fronteira que teve combates nos últimos anos, e quem a controla e o nível de segurança podem mudar muito; os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, vá só com um guia local experiente, não vá se o guia disser que não é adequado e fique longe da fronteira. Esta é uma parada bônus — tudo bem deixá-la de lado."
      },
      photo: "gozan"
    },

    pethor: {
      name: { zh: "毗奪（巴蘭的家鄉）", en: "Pethor (Balaam's Hometown)", pt: "Petor (a terra de Balaão)" },
      place: { zh: "位置不確定：大河（幼發拉底河）邊，學者推測在 Tell Ahmar 附近、亞述文獻裡的「Pitru」", en: "Location uncertain: by the River (the Euphrates); scholars suggest 'Pitru' of the Assyrian records, near Tell Ahmar", pt: "Localização incerta: junto ao Rio (o Eufrates); os estudiosos sugerem a \"Pitru\" dos registros assírios, perto de Tell Ahmar" },
      hidden: true,
      certainty: "unknown",
      verses: ["Num 22:5"],
      story: {
        zh: "以色列人快到約旦河的時候，摩押王巴勒很害怕，「差遣使者往大河邊的毗奪去，到比珥的兒子巴蘭本鄉那裡」，請這位有名的先見來咒詛以色列。從毗奪到摩押要走好幾百公里，巴蘭一路南下，路上還被自己的驢子攔住、開口說話。到了摩押的山頂（約旦第三條支線「水與祝福」裡的「巴蘭的祝福」站），他三次想咒詛，三次說出口的都是祝福。申命記後來說，神「使那咒詛的言語變為祝福」。亞述文獻提到幼發拉底河邊、Tell Ahmar 附近有一座「Pitru」，學者推測就是毗奪，但確切位置還沒找到，所以這是隱藏關卡。",
        en: "As the Israelites drew near the Jordan, Balak king of Moab was terrified and 'sent messengers to Balaam the son of Beor, to Pethor, which is by the River,' asking the famous seer to curse Israel. From Pethor to Moab is several hundred kilometers; Balaam traveled south, and on the way his own donkey blocked his path and spoke. On the heights of Moab (the 'Balaam's Blessings' stop on Jordan's third side route, 'Water and Blessing') he tried three times to curse, and three times what came out was blessing. Deuteronomy later says God 'turned the curse into a blessing.' Assyrian records mention a 'Pitru' by the Euphrates near Tell Ahmar, which scholars suggest is Pethor, but the exact site has not been found, so this is a hidden level.",
        pt: "Quando os israelitas se aproximavam do Jordão, Balaque, rei de Moabe, ficou apavorado e \"enviou mensageiros a Balaão filho de Beor, a Petor, que está junto ao rio\", pedindo ao famoso vidente que amaldiçoasse Israel. De Petor a Moabe são várias centenas de quilômetros; Balaão foi para o sul, e no caminho a própria jumenta lhe barrou a passagem e falou. Nas alturas de Moabe (a parada \"As bênçãos de Balaão\" da terceira rota secundária da Jordânia, \"Água e bênção\"), ele tentou amaldiçoar três vezes, e as três vezes o que saiu foi bênção. Deuteronômio diz depois que Deus transformou a maldição em bênção. Registros assírios mencionam uma \"Pitru\" junto ao Eufrates, perto de Tell Ahmar, que os estudiosos sugerem ser Petor, mas o lugar exato ainda não foi encontrado, por isso esta é uma fase secreta."
      },
      reflect: {
        zh: "巴勒花大錢請人來咒詛，神卻讓每一句都變成祝福。有沒有哪一句別人對你說的「咒詛」，你願意交給神，讓祂轉成祝福？",
        en: "Balak paid a fortune to have Israel cursed, yet God turned every word into blessing. Is there a 'curse' someone has spoken over you that you are willing to hand to God, so he can turn it into blessing?",
        pt: "Balaque pagou uma fortuna para amaldiçoar Israel, mas Deus transformou cada palavra em bênção. Existe alguma \"maldição\" que alguém falou sobre você que você está disposto a entregar a Deus, para que ele a transforme em bênção?"
      },
      mission: {
        zh: "🔒 隱藏任務：讀民數記 22～24 章，數一數巴蘭一共祝福了以色列幾次，再回來答題。",
        en: "🔒 Hidden mission: Read Numbers 22–24 and count how many times Balaam blessed Israel in all, then come back for the quiz.",
        pt: "🔒 Missão secreta: leia Números 22–24 e conte quantas vezes, ao todo, Balaão abençoou Israel; depois volte para o quiz."
      },
      quiz: {
        q: { zh: "摩押王巴勒派使者到大河邊的毗奪，去請誰？", en: "Balak king of Moab sent messengers to Pethor by the River to summon whom?", pt: "Balaque, rei de Moabe, enviou mensageiros a Petor, junto ao rio, para chamar quem?" },
        options: [{ zh: "以利亞", en: "Elijah", pt: "Elias" }, { zh: "約伯", en: "Job", pt: "Jó" }, { zh: "巴蘭", en: "Balaam", pt: "Balaão" }],
        answer: 2
      },
      howto: {
        zh: "這是隱藏關卡：確切位置不知道，不需要到現場。答對上面的問答就能解鎖印章。⚠️ 目前狀況：推測的 Tell Ahmar 一帶在幼發拉底河邊、靠近水壩，不建議特地前往；敘利亞仍有旅遊警示，出發前查你國家外交部的最新警示。",
        en: "This is a hidden level: the exact location is unknown, so you don't need to visit. Answer the quiz correctly to unlock the stamp. ⚠️ Current situation: The suggested area around Tell Ahmar is on the Euphrates near a dam, and a special trip there is not recommended; travel warnings for Syria remain in place, so check your foreign ministry's latest advice before you go.",
        pt: "Esta é uma fase secreta: a localização exata é desconhecida, então não é preciso ir até lá. Acerte o quiz para ganhar o carimbo. ⚠️ Situação atual: a região sugerida, perto de Tell Ahmar, fica junto ao Eufrates, perto de uma represa, e não se recomenda ir até lá de propósito; os alertas de viagem para a Síria continuam valendo, então veja as orientações mais recentes do ministério das Relações Exteriores do seu país antes de ir."
      },
      photo: null
    },

    carchemish: {
      name: { zh: "迦基米施（改變中東的一場仗）", en: "Carchemish (The Battle That Changed the Middle East)", pt: "Carquemis (a batalha que mudou o Oriente Médio)" },
      place: { zh: "傑拉布盧斯（Jarablus），幼發拉底河邊；古城遺址大半在對岸的土耳其境內", en: "Jarablus on the Euphrates; most of the ancient city's ruins are just across the border in Turkey", pt: "Jarablus, às margens do Eufrates; a maior parte das ruínas da cidade antiga fica logo do outro lado da fronteira, na Turquia" },
      lat: 36.8180, lng: 38.0120, radius: 2000,
      certainty: "yes",
      verses: ["Jer 46:2"],
      story: {
        zh: "主前 609 年，埃及法老尼哥北上幼發拉底河去幫亞述，猶大的好王約西亞出兵攔他，在米吉多被殺；尼哥回程把約西亞的兒子約哈斯鎖在利比拉，另立約雅敬作王。四年後（主前 605 年），尼哥的大軍在迦基米施跟巴比倫王子尼布甲尼撒決戰。耶利米記下了結果：埃及軍隊「安營在幼發拉底河邊的迦基米施，是巴比倫王尼布甲尼撒……所打敗的」。這一仗結束了埃及在亞洲的勢力，從此巴比倫獨霸中東。同一年，巴比倫第一次把一批猶大的年輕人帶走，其中一個少年名叫但以理。一場在遙遠河邊的戰爭，改變了一個少年的一生，也開始了七十年的被擄。",
        en: "In 609 BC Pharaoh Neco marched north to the Euphrates to help Assyria; Josiah, Judah's good king, went out to stop him and was killed at Megiddo. On his way back Neco put Josiah's son Jehoahaz in bonds at Riblah and set up Jehoiakim as king. Four years later (605 BC), Neco's army met the Babylonian crown prince Nebuchadnezzar in a decisive battle at Carchemish. Jeremiah recorded the outcome: the Egyptian army 'was by the river Euphrates in Carchemish, which Nebuchadnezzar king of Babylon struck.' The battle ended Egypt's power in Asia, and from then on Babylon ruled the Middle East alone. That same year Babylon carried off its first group of young men from Judah, among them a boy named Daniel. One war by a distant river changed one boy's life and began seventy years of exile.",
        pt: "Em 609 a.C., o faraó Neco subiu ao Eufrates para ajudar a Assíria; Josias, o bom rei de Judá, saiu para detê-lo e foi morto em Megido. Na volta, Neco prendeu Jeoacaz, filho de Josias, em Ribla e pôs Jeoaquim como rei. Quatro anos depois (605 a.C.), o exército de Neco enfrentou o príncipe herdeiro babilônico Nabucodonosor numa batalha decisiva em Carquemis. Jeremias registrou o resultado: o exército egípcio \"estava junto ao rio Eufrates em Carquemis, ao qual Nabucodonosor rei da Babilônia feriu\". A batalha acabou com o poder do Egito na Ásia, e daí em diante a Babilônia dominou sozinha o Oriente Médio. No mesmo ano, a Babilônia levou o primeiro grupo de jovens de Judá, entre eles um rapaz chamado Daniel. Uma guerra junto a um rio distante mudou a vida de um rapaz e deu início a setenta anos de exílio."
      },
      reflect: {
        zh: "但以理被帶走的時候大概只是十幾歲，局勢完全不是他能決定的，但他在異鄉「立志不以王的膳污穢自己」。在你沒辦法控制的處境裡，有什麼是你還可以「立志」的？",
        en: "Daniel was probably in his teens when he was taken, and the events were completely out of his control, yet in a foreign land he 'purposed in his heart that he would not defile himself.' In a situation you can't control, what can you still 'purpose in your heart'?",
        pt: "Daniel provavelmente era adolescente quando foi levado, e os acontecimentos estavam totalmente fora do seu controle, mas em terra estrangeira ele \"propôs em seu coração não se contaminar\". Numa situação que você não pode controlar, o que você ainda pode \"propor no coração\"?"
      },
      mission: {
        zh: "🧭 任務：從河邊遠遠看向對岸的古丘，想像兩支帝國大軍在這片平原上對陣。為一個因為戰爭被迫離開家、在異鄉長大的年輕人禱告。",
        en: "🧭 Mission: From the riverside, look across at the ancient mound on the far side, and imagine two imperial armies facing each other on this plain. Pray for a young person who was forced from home by war and is growing up in a foreign land.",
        pt: "🧭 Missão: da beira do rio, olhe de longe para o antigo monte do outro lado e imagine dois exércitos imperiais frente a frente nesta planície. Ore por um jovem que foi obrigado a deixar sua casa por causa da guerra e está crescendo em terra estrangeira."
      },
      quiz: {
        q: { zh: "在迦基米施打敗埃及法老尼哥軍隊的是誰？", en: "Who defeated the army of Pharaoh Neco at Carchemish?", pt: "Quem derrotou o exército do faraó Neco em Carquemis?" },
        options: [{ zh: "亞述王西拿基立", en: "Sennacherib king of Assyria", pt: "Senaqueribe, rei da Assíria" }, { zh: "巴比倫王尼布甲尼撒", en: "Nebuchadnezzar king of Babylon", pt: "Nabucodonosor, rei da Babilônia" }, { zh: "波斯王古列", en: "Cyrus king of Persia", pt: "Ciro, rei da Pérsia" }],
        answer: 1
      },
      howto: {
        zh: "傑拉布盧斯在阿勒坡東北約 120 公里，幼發拉底河西岸，就在土耳其邊界上；主要遺址在邊界另一邊，從敘利亞這邊只能遠看。在傑拉布盧斯鎮上一帶就能蓋章。⚠️ 目前狀況：這裡是邊境地區，過去幾年戰事激烈，管控單位和安全狀況變化很大；敘利亞仍有旅遊警示。出發前查你國家外交部的最新警示，只跟有經驗的當地嚮導去，嚮導說不適合就不要去，絕對不要靠近邊境圍欄。這是加分站，不去也沒關係。",
        en: "Jarablus is about 120 km northeast of Aleppo on the west bank of the Euphrates, right on the Turkish border; the main ruins lie on the other side of the border and can only be seen from a distance from the Syrian side. You can stamp around the town of Jarablus. ⚠️ Current situation: This is a border area that saw heavy fighting in recent years, and who controls it and how safe it is can change a lot; travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, go only with an experienced local guide, don't go if your guide says it isn't suitable, and never approach the border fence. This is a bonus stop—it's fine to skip it.",
        pt: "Jarablus fica a cerca de 120 km a nordeste de Alepo, na margem oeste do Eufrates, bem na fronteira com a Turquia; as principais ruínas ficam do outro lado da fronteira e só podem ser vistas de longe do lado sírio. Você pode carimbar na região da cidade de Jarablus. ⚠️ Situação atual: é uma área de fronteira que teve combates pesados nos últimos anos, e quem a controla e o nível de segurança podem mudar muito; os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, vá só com um guia local experiente, não vá se o guia disser que não é adequado e nunca se aproxime da cerca da fronteira. Esta é uma parada bônus — tudo bem deixá-la de lado."
      },
      photo: null
    },

    arpad: {
      name: { zh: "亞珥拔（Tell Rifaat）", en: "Arpad (Tell Rifaat)", pt: "Arpade (Tell Rifaat)" },
      place: { zh: "Tell Rifaat 古丘，阿勒坡北邊約 35 公里", en: "The ancient mound of Tell Rifaat, about 35 km north of Aleppo", pt: "O antigo monte de Tell Rifaat, a cerca de 35 km ao norte de Alepo" },
      lat: 36.4725, lng: 37.0947, radius: 1500,
      certainty: "likely",
      verses: ["Isa 36:19"],
      story: {
        zh: "亞珥拔曾是一個亞蘭小王國的首都，主前 740 年左右被亞述王提革拉毘列色攻下。後來亞述大軍包圍耶路撒冷，亞述王的將軍拉伯沙基站在城牆外，對城上的百姓大喊：「哈馬和亞珥拔的神在哪裡呢？……他們曾救撒馬利亞脫離我的手嗎？」意思是：那麼多國家的神都救不了他們，你們的神也一樣。希西家王聽了，撕裂衣服、披上麻布，進到耶和華的殿禱告。那一夜，亞述大軍遭到神的擊打，西拿基立只好撤兵回國。亞珥拔被當成「神救不了」的例子，耶路撒冷卻成了「神真的救了」的見證。",
        en: "Arpad was once the capital of a small Aramean kingdom, captured around 740 BC by the Assyrian king Tiglath-pileser. Later, when the Assyrian army besieged Jerusalem, the Assyrian commander Rabshakeh stood outside the walls and shouted to the people on them: 'Where are the gods of Hamath and Arpad?… Have they delivered Samaria from my hand?' In other words: the gods of so many nations couldn't save them, and yours won't either. When King Hezekiah heard it, he tore his clothes, put on sackcloth and went into the house of the LORD to pray. That night the Assyrian army was struck down by God, and Sennacherib had to withdraw and go home. Arpad was held up as an example of 'the gods couldn't save,' but Jerusalem became a testimony that 'God really did save.'",
        pt: "Arpade foi a capital de um pequeno reino arameu, tomada por volta de 740 a.C. pelo rei assírio Tiglate-Pileser. Mais tarde, quando o exército assírio cercou Jerusalém, o comandante assírio Rabsaqué ficou do lado de fora dos muros e gritou para o povo que estava sobre eles: \"Onde estão os deuses de Hamate e de Arpade?… Por acaso eles livraram a Samaria das minhas mãos?\" Ou seja: os deuses de tantas nações não conseguiram salvá-las, e o de vocês também não vai. Quando o rei Ezequias ouviu isso, rasgou as roupas, vestiu-se de pano de saco e entrou na casa do SENHOR para orar. Naquela noite, o exército assírio foi ferido por Deus, e Senaqueribe teve de recuar e voltar para casa. Arpade foi usada como exemplo de \"os deuses não conseguiram salvar\", mas Jerusalém se tornou testemunho de que \"Deus salvou de verdade\"."
      },
      reflect: {
        zh: "拉伯沙基用「別人的失敗」來嚇耶路撒冷。有沒有人（或你心裡的聲音）用「別人都失敗了」來告訴你「你也不會成功」？希西家的做法是先去禱告，你呢？",
        en: "Rabshakeh used 'other people's failures' to frighten Jerusalem. Has someone (or a voice inside you) used 'everyone else failed' to tell you 'you won't succeed either'? Hezekiah's response was to go and pray first. What about you?",
        pt: "Rabsaqué usou \"o fracasso dos outros\" para assustar Jerusalém. Alguém (ou uma voz dentro de você) já usou \"todo mundo fracassou\" para lhe dizer \"você também não vai conseguir\"? A resposta de Ezequias foi ir orar primeiro. E você?"
      },
      mission: {
        zh: "🧭 任務：站在古丘旁，大聲（或在心裡）讀以賽亞書 37 章 20 節希西家的禱告，把一件你正在害怕的事，像希西家「把書信展開在耶和華面前」一樣交給神。",
        en: "🧭 Mission: Stand by the mound and read Hezekiah's prayer in Isaiah 37:20 aloud (or silently), and hand one thing you fear over to God, just as Hezekiah spread the letter out before the LORD.",
        pt: "🧭 Missão: fique ao lado do monte e leia em voz alta (ou em silêncio) a oração de Ezequias em Isaías 37:20, e entregue a Deus uma coisa que você teme, assim como Ezequias estendeu a carta diante do SENHOR."
      },
      quiz: {
        q: { zh: "拉伯沙基問「哈馬和亞珥拔的神在哪裡呢？」，是想讓耶路撒冷的人怎麼樣？", en: "When Rabshakeh asked, 'Where are the gods of Hamath and Arpad?', what did he want the people of Jerusalem to do?", pt: "Quando Rabsaqué perguntou \"Onde estão os deuses de Hamate e de Arpade?\", o que ele queria que o povo de Jerusalém fizesse?" },
        options: [{ zh: "害怕、不再信靠神，向亞述投降", en: "Become afraid, stop trusting God and surrender to Assyria", pt: "Ficar com medo, deixar de confiar em Deus e se render à Assíria" }, { zh: "去拜哈馬和亞珥拔的神", en: "Go and worship the gods of Hamath and Arpad", pt: "Ir adorar os deuses de Hamate e de Arpade" }, { zh: "派軍隊去救亞珥拔", en: "Send an army to rescue Arpad", pt: "Mandar um exército para salvar Arpade" }],
        answer: 0
      },
      howto: {
        zh: "Tell Rifaat 在阿勒坡北邊約 35 公里，車程約 45 分鐘；古丘在小鎮旁邊，沒有遊客設施。⚠️ 目前狀況：阿勒坡北邊這一帶過去幾年戰事激烈，可能還有沒清除的爆裂物，管控和安全狀況變化很快；敘利亞仍有旅遊警示。出發前查你國家外交部的最新警示，只跟有經驗的當地嚮導去，嚮導說不適合就不要去，不要走進田野或廢墟。這是加分站，不去也沒關係。",
        en: "Tell Rifaat is about 35 km north of Aleppo, roughly 45 minutes by car; the mound is beside the small town, with no visitor facilities. ⚠️ Current situation: The area north of Aleppo saw heavy fighting in recent years; there may still be unexploded ordnance, and control and security change quickly. Travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, go only with an experienced local guide, don't go if your guide says it isn't suitable, and don't walk into fields or ruins. This is a bonus stop—it's fine to skip it.",
        pt: "Tell Rifaat fica a cerca de 35 km ao norte de Alepo, cerca de 45 minutos de carro; o monte fica ao lado da pequena cidade, sem estrutura para visitantes. ⚠️ Situação atual: a região ao norte de Alepo teve combates pesados nos últimos anos; ainda pode haver explosivos não detonados, e o controle e a segurança mudam rápido. Os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, vá só com um guia local experiente, não vá se o guia disser que não é adequado e não entre em campos ou ruínas. Esta é uma parada bônus — tudo bem deixá-la de lado."
      },
      photo: null
    },

    rezeph: {
      name: { zh: "利色（魯薩法）", en: "Rezeph (Resafa)", pt: "Rezefe (Resafa)" },
      place: { zh: "魯薩法古城，拉卡西南約 40 公里的沙漠中", en: "The ancient city of Resafa in the desert about 40 km southwest of Raqqa", pt: "A antiga cidade de Resafa, no deserto, a cerca de 40 km a sudoeste de Raqqa" },
      lat: 35.6278, lng: 38.7564, radius: 1500,
      certainty: "likely",
      verses: ["2 Kgs 19:12"],
      story: {
        zh: "亞述王西拿基立第一次恐嚇沒有用，又寫了一封信給希西家：「我列祖所毀滅的，就是歌散、哈蘭、利色……這些國的神何曾拯救這些國呢？」利色就是今天沙漠裡的魯薩法。希西家收到信，做了一件很簡單的事：他「上耶和華的殿，將書信在耶和華面前展開」，然後禱告。後來的利色成了拜占庭時代有名的朝聖城「塞爾吉奧波利斯」，紀念為信仰殉道的軍官聖塞爾吉。城裡沒有河，人們挖了巨大的地下蓄水池，在沙漠中央存下整年的雨水。今天整座城的白色石牆，還靜靜地立在沙漠裡。",
        en: "When his first threat failed, the Assyrian king Sennacherib wrote Hezekiah a letter: 'Have the gods of the nations delivered them, which my fathers have destroyed, Gozan, and Haran, and Rezeph…?' Rezeph is today's Resafa in the desert. When Hezekiah received the letter, he did something very simple: he 'went up to the house of Yahweh, and spread it before Yahweh,' and prayed. Later Rezeph became the famous Byzantine pilgrimage city of Sergiopolis, honoring Saint Sergius, an officer martyred for his faith. With no river, the people dug enormous underground cisterns to store a whole year's rain in the middle of the desert. Today the white stone walls of the whole city still stand quietly in the desert.",
        pt: "Quando a primeira ameaça falhou, o rei assírio Senaqueribe escreveu uma carta a Ezequias: \"Livraram-nas os deuses das nações, que meus pais destruíram, a saber, Gozã, e Harã, e Rezefe…?\" Rezefe é a atual Resafa, no deserto. Quando Ezequias recebeu a carta, fez algo muito simples: subiu à casa do SENHOR e a estendeu diante do SENHOR, e orou. Mais tarde, Rezefe tornou-se a famosa cidade bizantina de peregrinação Sergiópolis, em honra de São Sérgio, um oficial martirizado pela fé. Sem rio, o povo cavou enormes cisternas subterrâneas para guardar a chuva de um ano inteiro no meio do deserto. Hoje as muralhas de pedra branca da cidade inteira ainda estão de pé, em silêncio, no deserto."
      },
      reflect: {
        zh: "收到威脅的信，希西家沒有先回信，也沒有先開會，而是把信「展開在耶和華面前」。你最近收到什麼讓你不安的「信」（訊息、帳單、消息）？你願意也把它展開在神面前嗎？",
        en: "When Hezekiah received the threatening letter, he didn't reply first or call a meeting first—he 'spread it before Yahweh.' What unsettling 'letter' (a message, a bill, some news) have you received lately? Will you spread it out before God too?",
        pt: "Quando Ezequias recebeu a carta ameaçadora, não respondeu primeiro nem convocou uma reunião primeiro — ele a estendeu diante do SENHOR. Que \"carta\" inquietante (uma mensagem, uma conta, uma notícia) você recebeu ultimamente? Você também vai estendê-la diante de Deus?"
      },
      mission: {
        zh: "🧭 任務：找到古城的大蓄水池，往下看它有多深。想像在沒有河的沙漠裡，人們怎樣一滴一滴把雨水存起來。為一個在「乾旱」裡等待的人禱告。",
        en: "🧭 Mission: Find the city's great cisterns and look down to see how deep they are. Imagine how, in a desert with no river, people stored rainwater drop by drop. Pray for someone who is waiting in a 'drought.'",
        pt: "🧭 Missão: encontre as grandes cisternas da cidade e olhe para baixo para ver como são fundas. Imagine como, num deserto sem rio, as pessoas guardavam a água da chuva gota a gota. Ore por alguém que está esperando numa \"seca\"."
      },
      quiz: {
        q: { zh: "希西家收到西拿基立那封提到利色的威脅信以後，做了什麼？", en: "After Hezekiah received Sennacherib's threatening letter mentioning Rezeph, what did he do?", pt: "Depois que Ezequias recebeu a carta ameaçadora de Senaqueribe que mencionava Rezefe, o que ele fez?" },
        options: [{ zh: "馬上寫信投降", en: "Immediately wrote back to surrender", pt: "Escreveu na hora para se render" }, { zh: "派人去埃及求救", en: "Sent to Egypt for help", pt: "Mandou pedir ajuda ao Egito" }, { zh: "把信展開在耶和華面前禱告", en: "Spread the letter before the LORD and prayed", pt: "Estendeu a carta diante do SENHOR e orou" }],
        answer: 2
      },
      howto: {
        zh: "魯薩法在拉卡西南約 40 公里的沙漠中，從幼發拉底河邊的公路岔進去約 25 公里；遺址很大，在城牆一帶都能蓋章。⚠️ 目前狀況：這一帶在沙漠中，過去幾年戰事激烈，管控單位、路況和安全狀況變化很大；敘利亞仍有旅遊警示。出發前查你國家外交部的最新警示，一定要透過當地旅行社和嚮導安排，嚮導說不適合就不要去，絕對不要自己開進沙漠。這是加分站，不去也沒關係。",
        en: "Resafa lies in the desert about 40 km southwest of Raqqa, about 25 km off the road along the Euphrates; the site is large, and you can stamp anywhere around the walls. ⚠️ Current situation: This area is in the desert and saw heavy fighting in recent years; who controls it, road conditions and security can change a lot, and travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, arrange the trip through a local agency and guide, don't go if your guide says it isn't suitable, and never drive into the desert on your own. This is a bonus stop—it's fine to skip it.",
        pt: "Resafa fica no deserto, a cerca de 40 km a sudoeste de Raqqa, uns 25 km fora da estrada que acompanha o Eufrates; o sítio é grande, e você pode carimbar em qualquer lugar perto das muralhas. ⚠️ Situação atual: esta região fica no deserto e teve combates pesados nos últimos anos; quem a controla, as estradas e a segurança podem mudar muito, e os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, organize a viagem com uma agência e um guia locais, não vá se o guia disser que não é adequado e nunca entre no deserto dirigindo sozinho. Esta é uma parada bônus — tudo bem deixá-la de lado."
      },
      photo: "rezeph"
    },

    betheden: {
      name: { zh: "伯伊甸（Til Barsip，Tell Ahmar）", en: "Beth Eden (Til Barsip, Tell Ahmar)", pt: "Bete-Éden (Til Barsip, Tell Ahmar)" },
      place: { zh: "Tell Ahmar 古丘，幼發拉底河東岸，提斯林水壩南邊", en: "The ancient mound of Tell Ahmar on the east bank of the Euphrates, south of the Tishrin Dam", pt: "O antigo monte de Tell Ahmar, na margem leste do Eufrates, ao sul da represa de Tishrin" },
      lat: 36.6747, lng: 38.1194, radius: 1500,
      certainty: "likely",
      verses: ["Amos 1:5"],
      story: {
        zh: "阿摩司書一開頭，先知先審判以色列四周的列國，第一個就是亞蘭：「我必折斷大馬士革的門閂，剪除亞文平原的居民和伯伊甸掌權的。」伯伊甸在亞述文獻裡叫「比特阿第尼」，是幼發拉底河邊的一個亞蘭王國，首都就是 Til Barsip（今天的 Tell Ahmar）。主前 856 年，亞述王撒縵以色三世攻下這裡，把城改名叫「撒縵以色港」，當作渡河攻打西方的基地。西拿基立的信也提到「屬提拉撒的伊甸人」被亞述滅掉。阿摩司的意思是：神不只是以色列的神，祂也鑒察列國的殘暴和不義。考古學家在這裡發現了亞述王宮的大幅彩色壁畫。",
        en: "At the start of the book of Amos, the prophet first pronounces judgment on the nations around Israel, beginning with Aram: 'I will break the bar of Damascus, and cut off the inhabitant from the valley of Aven, and him who holds the scepter from the house of Eden.' Beth Eden, called Bit Adini in Assyrian records, was an Aramean kingdom on the Euphrates whose capital was Til Barsip (today's Tell Ahmar). In 856 BC the Assyrian king Shalmaneser III captured it and renamed the city 'Port of Shalmaneser,' a base for crossing the river to attack the west. Sennacherib's letter also mentions 'the children of Eden that were in Telassar' destroyed by Assyria. Amos's point: God is not only Israel's God; he also sees the cruelty and injustice of the nations. Archaeologists found large painted murals from an Assyrian palace here.",
        pt: "No começo do livro de Amós, o profeta primeiro anuncia juízo sobre as nações ao redor de Israel, começando por Arã: \"E quebrarei o ferrolho de Damasco, e exterminarei o morador do vale de Áven, e o dono do cetro de Bete-Éden.\" Bete-Éden, chamada Bit Adini nos registros assírios, era um reino arameu às margens do Eufrates cuja capital era Til Barsip (a atual Tell Ahmar). Em 856 a.C., o rei assírio Salmaneser III a tomou e rebatizou a cidade de \"Porto de Salmaneser\", uma base para atravessar o rio e atacar o oeste. A carta de Senaqueribe também menciona \"os filhos de Éden que estavam em Telassar\", destruídos pela Assíria. O que Amós quer dizer: Deus não é só o Deus de Israel; ele também vê a crueldade e a injustiça das nações. Arqueólogos encontraram aqui grandes murais pintados de um palácio assírio."
      },
      reflect: {
        zh: "阿摩司先講列國的罪，以色列人聽了一定點頭稱是；但講到第二章，矛頭就轉向以色列自己。你是不是也比較容易看見別人的錯，比較難看見自己的？",
        en: "Amos first spoke about the sins of the nations, and the Israelites surely nodded in agreement—but by chapter 2 he turned to Israel itself. Do you also find it easier to see other people's faults than your own?",
        pt: "Amós falou primeiro dos pecados das nações, e os israelitas certamente concordaram — mas no capítulo 2 ele se voltou para o próprio Israel. Você também acha mais fácil ver os erros dos outros do que os seus?"
      },
      mission: {
        zh: "🧭 任務：從古丘望向幼發拉底河，想像亞述大軍在這裡渡河往西。讀阿摩司書 1～2 章，留意神審判列國之後，最後講到了誰。",
        en: "🧭 Mission: From the mound, look out over the Euphrates and imagine the Assyrian army crossing here to march west. Read Amos 1–2 and notice whom God finally turns to after judging the nations.",
        pt: "🧭 Missão: do alto do monte, olhe para o Eufrates e imagine o exército assírio atravessando aqui para marchar para o oeste. Leia Amós 1–2 e repare a quem Deus se volta no fim, depois de julgar as nações."
      },
      quiz: {
        q: { zh: "亞述王撒縵以色三世攻下 Til Barsip 以後，把它當作什麼用？", en: "After the Assyrian king Shalmaneser III captured Til Barsip, what did he use it for?", pt: "Depois que o rei assírio Salmaneser III tomou Til Barsip, para que ele a usou?" },
        options: [{ zh: "渡過幼發拉底河攻打西方的基地", en: "A base for crossing the Euphrates to attack the west", pt: "Uma base para atravessar o Eufrates e atacar o oeste" }, { zh: "亞述的新首都", en: "Assyria's new capital", pt: "A nova capital da Assíria" }, { zh: "關以色列俘虜的監獄", en: "A prison for Israelite captives", pt: "Uma prisão para cativos israelitas" }],
        answer: 0
      },
      howto: {
        zh: "Tell Ahmar 在阿勒坡東北約 110 公里、幼發拉底河東岸，提斯林水壩下游；沒有遊客設施，壁畫原件在阿勒坡博物館。⚠️ 目前狀況：水壩一帶和幼發拉底河沿岸過去幾年戰事激烈，管控單位和安全狀況變化很大；敘利亞仍有旅遊警示。出發前查你國家外交部的最新警示，只跟有經驗的當地嚮導去，嚮導說不適合就不要去，不要靠近水壩和軍事設施。這是加分站，不去也沒關係。",
        en: "Tell Ahmar is about 110 km northeast of Aleppo on the east bank of the Euphrates, downstream of the Tishrin Dam; there are no visitor facilities, and the original murals are in the Aleppo Museum. ⚠️ Current situation: The dam area and the banks of the Euphrates saw heavy fighting in recent years, and who controls them and how safe they are can change a lot; travel warnings for Syria remain in place. Check your foreign ministry's latest advice before you go, go only with an experienced local guide, don't go if your guide says it isn't suitable, and stay away from dams and military sites. This is a bonus stop—it's fine to skip it.",
        pt: "Tell Ahmar fica a cerca de 110 km a nordeste de Alepo, na margem leste do Eufrates, rio abaixo da represa de Tishrin; não há estrutura para visitantes, e os murais originais estão no Museu de Alepo. ⚠️ Situação atual: a região da represa e as margens do Eufrates tiveram combates pesados nos últimos anos, e quem as controla e o nível de segurança podem mudar muito; os alertas de viagem para a Síria continuam valendo. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país, vá só com um guia local experiente, não vá se o guia disser que não é adequado e fique longe de represas e instalações militares. Esta é uma parada bônus — tudo bem deixá-la de lado."
      },
      photo: "betheden"
    },

    zaphon: {
      name: { zh: "北方的山（撒分山，亞克拉山）", en: "The Mountain of the North (Mount Zaphon, Jebel Aqra)", pt: "O monte do norte (monte Zafom, Jebel Aqra)" },
      place: { zh: "亞克拉山，地中海岸最北端、拉塔基亞北邊，山頂在土耳其邊界上；範圍很大，看得到山就算", en: "Jebel Aqra on the far northern Mediterranean coast, north of Latakia, with its summit on the Turkish border; a large area—anywhere you can see the mountain counts", pt: "O Jebel Aqra, no extremo norte do litoral mediterrâneo, ao norte de Latakia, com o cume na fronteira com a Turquia; uma área grande — vale qualquer lugar de onde se veja o monte" },
      lat: 35.9519, lng: 35.9694, radius: 15000,
      certainty: "likely",
      verses: ["Ps 48:2", "Isa 14:13"],
      story: {
        zh: "亞克拉山從海邊直接拔高到一千七百多公尺，古代水手遠遠就看得見。迦南人和烏加列人（烏加列古城就在南邊不遠）相信，這座「撒分山」是他們的風暴之神巴力住的聖山，眾神在山上開會。所以以賽亞書描寫巴比倫王的狂傲時說，他心裡想：「我要坐在聚會的山上，在北方的極處」——他想坐上眾神的位子。詩篇 48 篇卻大膽地說：「錫安山——大君王的城，在北面居高華美」。「北面」在希伯來文就是「撒分」。詩人的意思是：真正的「眾神之山」不是這座高聳的山，而是那位真神同在的、不怎麼高的錫安山。",
        en: "Jebel Aqra rises straight from the sea to more than 1,700 meters, and ancient sailors could see it from far away. The Canaanites and the people of Ugarit (the ancient city of Ugarit is not far to the south) believed this 'Mount Zaphon' was the sacred mountain where their storm god Baal lived and where the gods met in council. So when Isaiah describes the arrogance of the king of Babylon, he says the king thought in his heart, 'I will sit on the mountain of assembly, in the far north!'—he wanted to take the seat of the gods. Psalm 48, though, boldly says: 'Mount Zion, on the north sides, the city of the great King.' 'North' in Hebrew is 'zaphon.' The psalmist's point: the true 'mountain of the gods' is not this towering peak, but the not-so-tall Mount Zion where the true God dwells.",
        pt: "O Jebel Aqra se ergue direto do mar até mais de 1.700 metros, e os marinheiros antigos o viam de muito longe. Os cananeus e o povo de Ugarit (a antiga cidade de Ugarit fica não muito longe, ao sul) acreditavam que este \"monte Zafom\" era o monte sagrado onde morava Baal, o deus da tempestade, e onde os deuses se reuniam em conselho. Por isso, quando Isaías descreve a arrogância do rei da Babilônia, diz que ele pensava no coração: \"me sentarei no monte da congregação, nas regiões distantes do norte\" — ele queria ocupar o lugar dos deuses. O Salmo 48, porém, diz com ousadia: \"o monte de Sião, nas terras do norte; a cidade do grande Rei\". \"Norte\" em hebraico é \"zafom\". O que o salmista quer dizer: o verdadeiro \"monte dos deuses\" não é este pico imponente, mas o monte Sião, nada tão alto, onde habita o Deus verdadeiro."
      },
      reflect: {
        zh: "錫安山其實不高，卻因為神同在而「居高華美」。你覺得自己的生活很平凡、不起眼嗎？神同在的地方，會有什麼不同？",
        en: "Mount Zion isn't actually tall, yet because God dwells there it is 'beautiful in elevation.' Do you feel your life is ordinary and unremarkable? What difference does God's presence make?",
        pt: "O monte Sião nem é alto, mas por Deus habitar ali é \"belo de se ver\". Você sente que sua vida é comum e sem nada de especial? Que diferença faz a presença de Deus?"
      },
      mission: {
        zh: "🧭 任務：找一個看得到亞克拉山的地方（例如巴西特海灘或卡薩布 Kassab 一帶），看看山頂有沒有雲。讀詩篇 48 篇，把詩人對錫安的讚美，當作你對神同在的讚美。",
        en: "🧭 Mission: Find a place where you can see Jebel Aqra (such as Ras al-Bassit beach or around Kassab) and see whether there are clouds on the summit. Read Psalm 48, and make the psalmist's praise of Zion your own praise of God's presence.",
        pt: "🧭 Missão: encontre um lugar de onde se veja o Jebel Aqra (como a praia de Ras al-Bassit ou a região de Kassab) e veja se há nuvens no cume. Leia o Salmo 48 e faça do louvor do salmista a Sião o seu próprio louvor pela presença de Deus."
      },
      quiz: {
        q: { zh: "詩篇 48 篇說，真正「在北面居高華美」的是哪座山？", en: "According to Psalm 48, which mountain is truly 'beautiful in elevation… on the north sides'?", pt: "Segundo o Salmo 48, qual monte é de fato \"belo de se ver… nas terras do norte\"?" },
        options: [{ zh: "黑門山", en: "Mount Hermon", pt: "O monte Hermom" }, { zh: "錫安山", en: "Mount Zion", pt: "O monte Sião" }, { zh: "撒分山", en: "Mount Zaphon", pt: "O monte Zafom" }],
        answer: 1
      },
      howto: {
        zh: "這是範圍站：拉塔基亞北邊約 50 公里的巴西特海灘、卡薩布一帶都看得到山，也都在範圍內。拉塔基亞到巴西特車程約 1 小時。⚠️ 目前狀況：亞克拉山頂在土耳其邊界上，是軍事管制區，絕對不要上山或靠近邊界，只在遠處看就好；敘利亞仍有旅遊警示，出發前查你國家外交部的最新警示，透過當地旅行社或嚮導安排。",
        en: "This is an area stop: the Ras al-Bassit beach and the Kassab area, about 50 km north of Latakia, both have views of the mountain and are within range. From Latakia to Ras al-Bassit is about 1 hour by car. ⚠️ Current situation: The summit of Jebel Aqra is on the Turkish border and is a military restricted zone—never climb it or approach the border; just look from a distance. Travel warnings for Syria remain in place, so check your foreign ministry's latest advice before you go and arrange your trip through a local agency or guide.",
        pt: "Esta é uma parada de área: a praia de Ras al-Bassit e a região de Kassab, cerca de 50 km ao norte de Latakia, têm vista do monte e estão dentro da área. De Latakia a Ras al-Bassit são cerca de 1 hora de carro. ⚠️ Situação atual: o cume do Jebel Aqra fica na fronteira com a Turquia e é zona militar restrita — nunca suba nem se aproxime da fronteira; olhe só de longe. Os alertas de viagem para a Síria continuam valendo, então veja as orientações mais recentes do ministério das Relações Exteriores do seu país antes de ir e organize a viagem com uma agência ou um guia local."
      },
      photo: "zaphon"
    },

    arvad: {
      name: { zh: "亞發（艾爾瓦德島）", en: "Arvad (Arwad Island)", pt: "Arvade (ilha de Arwad)" },
      place: { zh: "艾爾瓦德島，塔爾圖斯外海約 3 公里，敘利亞唯一有人住的島", en: "Arwad Island, about 3 km off Tartus, Syria's only inhabited island", pt: "A ilha de Arwad, a cerca de 3 km de Tartus, a única ilha habitada da Síria" },
      lat: 34.8561, lng: 35.8583, radius: 800,
      certainty: "yes",
      verses: ["Ezek 27:8", "Ezek 27:11"],
      story: {
        zh: "創世記的萬族表裡，迦南的後代有「亞瓦底人」，就是住在亞發島上的人。亞發是腓尼基人的海島城邦，島很小，整座島都蓋滿了房子，四周圍著巨石城牆。以西結把推羅描寫成一艘華美的大船時說：「西頓和亞發的居民作你盪槳的」，又說「亞發人和你的軍隊都在你四圍的牆上」——亞發人是古代最好的水手和守城兵。但以西結的重點是：連這樣精良的水手和兵，也救不了驕傲的推羅。今天的艾爾瓦德島還住著幾千人，大多靠打魚和造木船為生，島上的老碼頭仍然用傳統方法造船。",
        en: "In the Table of Nations in Genesis, among the descendants of Canaan are 'the Arvadites'—the people who lived on the island of Arvad. Arvad was a Phoenician island city-state; the island is tiny, covered entirely with houses and ringed by massive stone walls. When Ezekiel describes Tyre as a splendid great ship, he says, 'The inhabitants of Sidon and Arvad were your rowers,' and 'The men of Arvad with your army were on your walls all around'—the men of Arvad were the finest sailors and wall-guards of the ancient world. But Ezekiel's point is that even such skilled sailors and soldiers could not save proud Tyre. Today a few thousand people still live on Arwad, most of them making a living from fishing and building wooden boats; the old harbor still builds boats the traditional way.",
        pt: "Na Tábua das Nações de Gênesis, entre os descendentes de Canaã estão \"os arvadeus\" — o povo que vivia na ilha de Arvade. Arvade era uma cidade-estado insular fenícia; a ilha é minúscula, toda coberta de casas e cercada por muralhas de pedras enormes. Quando Ezequiel descreve Tiro como um grande navio esplêndido, diz: \"Os moradores de Sidom e de Arvade eram teus remadores\", e \"Os filhos de Arvade e teu exército estavam sobre teus muros ao redor\" — os homens de Arvade eram os melhores marinheiros e guardas de muralha do mundo antigo. Mas o ponto de Ezequiel é que nem marinheiros e soldados tão hábeis conseguiriam salvar a orgulhosa Tiro. Hoje alguns milhares de pessoas ainda vivem em Arwad, a maioria vivendo da pesca e da construção de barcos de madeira; o velho porto ainda constrói barcos do jeito tradicional."
      },
      reflect: {
        zh: "推羅有最好的水手、最好的兵、最美的船，卻還是沉了。你最依靠的「水手和兵」（能力、人脈、存款）是什麼？如果它們都救不了你，你還剩下什麼？",
        en: "Tyre had the best sailors, the best soldiers and the most beautiful ship, and still it sank. What are the 'sailors and soldiers' you rely on most (skills, connections, savings)? If none of them could save you, what would you have left?",
        pt: "Tiro tinha os melhores marinheiros, os melhores soldados e o navio mais bonito, e mesmo assim afundou. Quais são os \"marinheiros e soldados\" em que você mais confia (habilidades, contatos, economias)? Se nenhum deles pudesse salvar você, o que lhe restaria?"
      },
      mission: {
        zh: "🧭 任務：在島上找一段古老的巨石城牆，再到碼頭看看正在造的木船。坐船回岸的時候，回頭看這座小島，讀以西結書 27 章 8 節。",
        en: "🧭 Mission: Find a stretch of the ancient stone wall on the island, then go to the harbor and look at the wooden boats being built. On the boat back to shore, look back at the little island and read Ezekiel 27:8.",
        pt: "🧭 Missão: encontre um trecho da antiga muralha de pedras na ilha e depois vá ao porto ver os barcos de madeira em construção. No barco de volta, olhe para trás para a pequena ilha e leia Ezequiel 27:8."
      },
      quiz: {
        q: { zh: "以西結說，亞發的居民在推羅這艘大船上做什麼？", en: "According to Ezekiel, what did the inhabitants of Arvad do on the great ship of Tyre?", pt: "Segundo Ezequiel, o que os moradores de Arvade faziam no grande navio de Tiro?" },
        options: [{ zh: "盪槳", en: "They were the rowers", pt: "Eram os remadores" }, { zh: "掌舵", en: "They were the pilots", pt: "Eram os pilotos" }, { zh: "修補船縫", en: "They caulked the seams", pt: "Calafetavam as frestas" }],
        answer: 0
      },
      howto: {
        zh: "從塔爾圖斯的漁港搭小船到島上，約 15～20 分鐘，船班很多；島上可以走路逛完，古城牆和小城堡都在。在島上任何地方都能蓋章。⚠️ 目前狀況：敘利亞仍有旅遊警示，海岸一帶的狀況也可能隨時改變。出發前查你國家外交部的最新警示，透過當地旅行社或嚮導安排；天氣不好、浪大時不要搭船。",
        en: "Take a small boat from the fishing port of Tartus to the island, about 15–20 minutes, with frequent departures; the island can be explored on foot, including the old walls and the small castle. You can stamp anywhere on the island. ⚠️ Current situation: Travel warnings for Syria remain in place, and conditions along the coast can also change at any time. Check your foreign ministry's latest advice before you go and arrange the trip through a local agency or guide; don't take the boat in bad weather or rough seas.",
        pt: "Pegue um barquinho no porto pesqueiro de Tartus até a ilha, cerca de 15 a 20 minutos, com saídas frequentes; dá para conhecer a ilha a pé, incluindo as velhas muralhas e o pequeno castelo. Você pode carimbar em qualquer lugar da ilha. ⚠️ Situação atual: os alertas de viagem para a Síria continuam valendo, e a situação no litoral também pode mudar a qualquer momento. Antes de ir, veja as orientações mais recentes do ministério das Relações Exteriores do seu país e organize a viagem com uma agência ou um guia local; não pegue o barco com mau tempo ou mar agitado."
      },
      photo: "arvad"
    }
  });

  // 故事接續：a ↔ b 兩站，note 說明兩站怎麼接起來
  W.STORY_LINKS = [
    {
      a: "edrei", b: "citadel",
      note: {
        zh: "在以得來被打敗的巴珊王噩，他九肘長的大鐵床，後來放在亞捫人的拉巴——就是今天安曼城堡所在的山。",
        en: "Og, the king of Bashan defeated at Edrei, had an iron bed nine cubits long that was later kept in Rabbah of the Ammonites—the hill where the Amman Citadel stands today.",
        pt: "Ogue, o rei de Basã derrotado em Edrei, tinha uma cama de ferro de nove côvados que mais tarde ficou guardada em Rabá dos amonitas — a colina onde hoje está a Cidadela de Amã."
      }
    },
    {
      a: "golan", b: "bezer",
      note: {
        zh: "河東的三座逃城：北邊巴珊的哥蘭、中間基列的拉末、南邊曠野平原的比悉。",
        en: "The three cities of refuge east of the Jordan: Golan in Bashan in the north, Ramoth in Gilead in the middle, and Bezer on the wilderness plateau in the south.",
        pt: "As três cidades de refúgio a leste do Jordão: Golã, em Basã, ao norte; Ramote, em Gileade, no meio; e Bezer, no planalto do deserto, ao sul."
      }
    },
    {
      a: "golan", b: "ramoth",
      note: {
        zh: "哥蘭和基列的拉末都是摩西分定的逃城，一北一中，讓誤殺人的人都跑得到。",
        en: "Golan and Ramoth-gilead were both cities of refuge set apart by Moses—one in the north, one in the middle—so anyone who killed by accident could reach one.",
        pt: "Golã e Ramote de Gileade foram cidades de refúgio separadas por Moisés — uma ao norte, outra no meio —, para que quem matasse sem querer pudesse chegar a uma delas."
      }
    },
    {
      a: "argob", b: "ramoth",
      note: {
        zh: "所羅門時，駐在基列拉末的官員，管的就是「巴珊的亞珥歌伯地的大城六十座」（王上 4:13）。",
        en: "In Solomon's day, the official based at Ramoth-gilead governed 'the region of Argob in Bashan, sixty great cities' (1 Kgs 4:13).",
        pt: "Nos dias de Salomão, o oficial sediado em Ramote de Gileade governava \"a região de Argobe, em Basã, sessenta grandes cidades\" (1Rs 4:13)."
      }
    },
    {
      a: "tob", b: "mizpahgilead",
      note: {
        zh: "被趕到陀伯地的耶弗他，後來被基列長老請回來，在基列的米斯巴當上首領。",
        en: "Jephthah, driven out to the land of Tob, was later called back by the elders of Gilead and made their leader at Mizpah of Gilead.",
        pt: "Jefté, expulso para a terra de Tobe, foi depois chamado de volta pelos anciãos de Gileade e feito chefe em Mispá de Gileade."
      }
    },
    {
      a: "bosra", b: "petra",
      note: {
        zh: "拿巴天王國一南一北的兩座大城：南邊的京城佩特拉、北邊的布斯拉；保羅說他「往阿拉伯去」，指的就是拿巴天人的地。",
        en: "The two great cities of the Nabataean kingdom: Petra, the capital in the south, and Bosra in the north. When Paul says he 'went into Arabia,' he means Nabataean land.",
        pt: "As duas grandes cidades do reino nabateu: Petra, a capital no sul, e Bosra, no norte. Quando Paulo diz que \"partiu para a Arábia\", fala da terra dos nabateus."
      }
    },
    {
      a: "abana", b: "naaman",
      note: {
        zh: "乃縵嫌約旦河不如大馬士革的亞罷拿河和法珥法河，最後還是下到約旦河沐浴七回，得了醫治。",
        en: "Naaman thought the Jordan no match for Damascus's rivers Abanah and Pharpar—yet in the end he went down into the Jordan, washed seven times and was healed.",
        pt: "Naamã achava o Jordão inferior aos rios de Damasco, Abana e Farpar — mas no fim desceu ao Jordão, lavou-se sete vezes e foi curado."
      }
    },
    {
      a: "johnhead", b: "machaerus",
      note: {
        zh: "施洗約翰在約旦的馬蓋耳斯堡被斬首；傳說他的頭後來安放在大馬士革，就是今天倭馬亞清真寺裡的紀念祠。",
        en: "John the Baptist was beheaded at Machaerus in Jordan; tradition says his head was later kept in Damascus, at the shrine now inside the Umayyad Mosque.",
        pt: "João Batista foi decapitado em Maqueronte, na Jordânia; a tradição diz que a sua cabeça foi depois guardada em Damasco, no santuário que hoje fica dentro da Mesquita dos Omíadas."
      }
    },
    {
      a: "paulwindow", b: "petra",
      note: {
        zh: "在大馬士革要捉拿保羅的，是「亞哩達王手下的提督」；亞哩達四世就是京城在佩特拉的拿巴天王。",
        en: "The man trying to arrest Paul in Damascus was 'the governor under King Aretas'—Aretas IV, the Nabataean king whose capital was Petra.",
        pt: "Quem tentava prender Paulo em Damasco era o governador do rei Aretas — Aretas IV, o rei nabateu cuja capital era Petra."
      }
    },
    {
      a: "hermon", b: "arnon",
      note: {
        zh: "摩西說以色列人在約旦河東奪過來的，是「亞嫩谷直到黑門山之地」：南邊的界在約旦，北邊的界在敘利亞。",
        en: "Moses said the land Israel took east of the Jordan ran 'from the valley of the Arnon to Mount Hermon': the southern edge in Jordan, the northern edge in Syria.",
        pt: "Moisés disse que a terra que Israel tomou a leste do Jordão ia desde o ribeiro de Arnom até o monte de Hermom: o limite sul na Jordânia, o limite norte na Síria."
      }
    },
    {
      a: "abilene", b: "bethany",
      note: {
        zh: "路加用「呂撒聶作亞比利尼分封的王」等一串名字定下年代，接著說神的話臨到約翰；約翰就在約旦河外的伯大尼施洗。",
        en: "Luke dates the moment with names like 'Lysanias tetrarch of Abilene,' then says the word of God came to John—who baptized at Bethany beyond the Jordan.",
        pt: "Lucas data o momento com nomes como \"Lisânias tetrarca de Abilene\" e então diz que a palavra de Deus veio a João — que batizava em Betânia, além do Jordão."
      }
    },
    {
      a: "damascus", b: "kingshighway",
      note: {
        zh: "創世記 14 章，東方四王沿著約旦河東的大路南下，擄走了羅得；亞伯拉罕一路追趕，直追到大馬士革北邊的何把。很多學者認為那條路就是君王大道。",
        en: "In Genesis 14 four kings from the east marched south along the great road east of the Jordan and carried off Lot; Abraham chased them all the way to Hobah, north of Damascus. Many scholars think that road was the King's Highway.",
        pt: "Em Gênesis 14, quatro reis do oriente desceram pela grande estrada a leste do Jordão e levaram Ló; Abraão os perseguiu até Hobá, ao norte de Damasco. Muitos estudiosos acham que essa estrada era a Estrada do Rei."
      }
    },
    {
      a: "bosra", b: "damascus",
      note: {
        zh: "保羅說他歸主以後「往阿拉伯去，後又回到大馬士革」（加 1:17）：布斯拉一帶的拿巴天人之地，可能就是他去的「阿拉伯」。",
        en: "Paul says that after his conversion he 'went away into Arabia, and returned again to Damascus' (Gal 1:17): the Nabataean land around Bosra may be the 'Arabia' he meant.",
        pt: "Paulo diz que, depois da conversão, partiu para a Arábia e voltou outra vez a Damasco (Gl 1:17): a terra nabateia em volta de Bosra pode ser a \"Arábia\" de que ele fala."
      }
    },
    {
      a: "hamath", b: "deadsea",
      note: {
        zh: "耶羅波安二世把以色列的邊界收回到「從哈馬口直到亞拉巴海」：北邊從敘利亞的哈馬，南邊一直到約旦的死海。",
        en: "Jeroboam II restored Israel's border 'from the entrance of Hamath to the sea of the Arabah': from Hamath in Syria in the north all the way to the Dead Sea in Jordan in the south.",
        pt: "Jeroboão II restituiu os termos de Israel \"desde a entrada de Hamate até o mar da planície\": de Hamate, na Síria, ao norte, até o mar Morto, na Jordânia, ao sul."
      }
    },
    {
      a: "hazarenan", b: "deadsea",
      note: {
        zh: "摩西劃的北界在哈薩以難結束；東界從這裡轉向南，順著約旦河一路下到鹽海，就是死海。",
        en: "The northern border Moses marked out ends at Hazar Enan; from there the eastern border turns south and follows the Jordan all the way down to the Salt Sea—the Dead Sea.",
        pt: "A fronteira norte traçada por Moisés termina em Hazar-Enã; dali a fronteira leste vira para o sul e segue o Jordão até o mar Salgado — o mar Morto."
      }
    },
    {
      a: "tahtim", b: "aroer",
      note: {
        zh: "大衛數點百姓，約押從約旦的亞羅珥開始，一路往北到「他停合示地」，再繞到西頓。",
        en: "For David's census, Joab started at Aroer in Jordan and went north all the way to 'the land of Tahtim Hodshi,' then around to Sidon.",
        pt: "No recenseamento de Davi, Joabe começou em Aroer, na Jordânia, e foi para o norte até \"a terra baixa de Hodsi\", e depois ao redor de Sídon."
      }
    },
    {
      a: "hadrach", b: "damascus",
      note: {
        zh: "撒迦利亞書 9:1 把兩個地方放在同一句：「耶和華的默示應驗在哈得拉地、大馬士革。」",
        en: "Zechariah 9:1 puts both places in one sentence: 'Yahweh's word is against the land of Hadrach, and will rest upon Damascus.'",
        pt: "Zacarias 9:1 coloca os dois lugares na mesma frase: \"Revelação da palavra do SENHOR contra terra de Hadraque e de Damasco.\""
      }
    },
    {
      a: "riblah", b: "hamath",
      note: {
        zh: "利比拉在「哈馬地」：列王紀下 25:21 說，巴比倫王在哈馬地的利比拉擊殺了猶大的首領。",
        en: "Riblah lay 'in the land of Hamath': 2 Kings 25:21 says the king of Babylon struck down Judah's leaders at Riblah in the land of Hamath.",
        pt: "Ribla ficava \"na terra de Hamate\": 2 Reis 25:21 diz que o rei da Babilônia feriu os chefes de Judá em Ribla, na terra de Hamate."
      }
    },
    {
      a: "pethor", b: "balaam",
      note: {
        zh: "巴蘭從大河邊的家鄉毗奪，一路南下幾百公里到摩押的山頂；他想咒詛以色列，說出口的卻是祝福。",
        en: "Balaam traveled several hundred kilometers south from his hometown of Pethor by the River to the heights of Moab; he meant to curse Israel, but what came out was blessing.",
        pt: "Balaão viajou várias centenas de quilômetros para o sul, de Petor, sua terra junto ao rio, até as alturas de Moabe; queria amaldiçoar Israel, mas o que saiu foi bênção."
      }
    },
    {
      a: "tadmor", b: "hamath",
      note: {
        zh: "歷代志下 8:4 把兩個地方放在同一句：所羅門建造曠野裡的達莫，又建造哈馬所有的積貨城。",
        en: "2 Chronicles 8:4 puts both places in one sentence: Solomon built Tadmor in the wilderness, and all the storage cities in Hamath.",
        pt: "2 Crônicas 8:4 coloca os dois lugares na mesma frase: Salomão edificou Tadmor no deserto e todas as cidades de armazéns em Hamate."
      }
    },
    {
      a: "carchemish", b: "riblah",
      note: {
        zh: "法老尼哥北上幼發拉底河時，在利比拉鎖禁了猶大王約哈斯；四年後，他的大軍在迦基米施被巴比倫打敗。",
        en: "On his way north to the Euphrates, Pharaoh Neco put King Jehoahaz of Judah in bonds at Riblah; four years later his army was defeated by Babylon at Carchemish.",
        pt: "A caminho do Eufrates, o faraó Neco prendeu Jeoacaz, rei de Judá, em Ribla; quatro anos depois, seu exército foi derrotado pela Babilônia em Carquemis."
      }
    },
    {
      a: "gozan", b: "heshbon",
      note: {
        zh: "住在約旦河東的流便、迦得和瑪拿西半支派，最早被亞述王擄到「哈臘、哈博、哈拉與歌散河邊」（代上 5:26）。",
        en: "The tribes of Reuben, Gad and half of Manasseh who lived east of the Jordan were the first carried off by an Assyrian king, 'to Halah, and Habor, and Hara, and to the river of Gozan' (1 Chronicles 5:26).",
        pt: "As tribos de Rúben, Gade e a meia tribo de Manassés, que viviam a leste do Jordão, foram as primeiras levadas por um rei assírio, \"até Hala, Habor, Hara, e ao rio Gozã\" (1 Crônicas 5:26)."
      }
    },
    {
      a: "arpad", b: "hamath",
      note: {
        zh: "亞述將軍拉伯沙基在耶路撒冷城外喊：「哈馬和亞珥拔的神在哪裡呢？」",
        en: "Outside Jerusalem the Assyrian commander Rabshakeh shouted: 'Where are the gods of Hamath and Arpad?'",
        pt: "Do lado de fora de Jerusalém, o comandante assírio Rabsaqué gritou: \"Onde estão os deuses de Hamate e de Arpade?\""
      }
    },
    {
      a: "rezeph", b: "gozan",
      note: {
        zh: "西拿基立給希西家的信，把歌散和利色列在同一串「被我列祖毀滅」的名單裡（王下 19:12）。",
        en: "Sennacherib's letter to Hezekiah put Gozan and Rezeph in the same list of places 'which my fathers have destroyed' (2 Kings 19:12).",
        pt: "A carta de Senaqueribe a Ezequias pôs Gozã e Rezefe na mesma lista de lugares \"que meus pais destruíram\" (2 Reis 19:12)."
      }
    }
  ];

  // 敘利亞篇證書：經文、證書上的稱號
  W.SY_INFO = {
    verses: ["Acts 9:18"],
    title: { zh: "大馬士革路上的旅人", en: "Traveler on the Damascus Road", pt: "Viajante no Caminho de Damasco" }
  };

  // Google 地圖導航（名稱都要先在 Google 地圖試過）；沒寫的用座標
  Object.assign(W.NAV, {});
})();
