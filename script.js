/* =========================================
   設定・データ定義
   ========================================= */

// 言語マップ
const langMap = [
    { code: 'ja', label: '日本語' },
    { code: 'en', label: 'English' },
    { code: 'zh_cn', label: '简体中文' },
    { code: 'zh_tw', label: '繁體中文' },
    { code: 'ko', label: '한국어' },
    { code: 'th', label: 'ภาษาไทย' },
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'fr', label: 'Français' },
    { code: 'es', label: 'Español' },
    { code: 'it', label: 'Italiano' }
];

// UI翻訳データ
const uiTranslations = {
    ja: {
        title: "Order List",
        note: "注文するときにスタッフに見せてください。新しく注文する時はリセットしてください。",
        clear: "リセット",
        btnLabel: "注文確認"
    },
    en: {
        title: "Order List",
        note: "Please show this screen to staff when ordering. Please reset for new orders.",
        clear: "Clear",
        btnLabel: "Order List"
    },
    zh_cn: {
        title: "订单列表",
        note: "下单时请向工作人员出示此屏幕。重新下单时请重置。",
        clear: "清空",
        btnLabel: "查看订单"
    },
    zh_tw: {
        title: "訂單列表",
        note: "點餐時請向工作人員出示此螢幕。重新點餐時請重置。",
        clear: "清空",
        btnLabel: "查看訂單"
    },
    ko: {
        title: "주문 목록",
        note: "주문 시 직원에게 이 화면을 보여주세요. 새 주문 시 리셋해주세요.",
        clear: "초기화",
        btnLabel: "주문 확인"
    },
    th: {
        title: "รายการสั่งซื้อ",
        note: "โปรดแสดงหน้าจอนี้ให้พนักงานดูเมื่อสั่งอาหาร และรีเซ็ตเมื่อต้องการสั่งรายการใหม่",
        clear: "ล้าง",
        btnLabel: "ดูรายการ"
    },
    vi: {
        title: "Danh sách đặt hàng",
        note: "Vui lòng đưa màn hình này cho nhân viên khi gọi món. Hãy đặt lại khi gọi món mới.",
        clear: "Xóa",
        btnLabel: "Xem đơn hàng"
    },
    fr: {
        title: "Liste de commande",
        note: "Veuillez montrer cet écran au personnel lors de la commande. Réinitialisez pour une nouvelle commande.",
        clear: "Effacer",
        btnLabel: "Voir la commande"
    },
    es: {
        title: "Lista de pedido",
        note: "Muestre esta pantalla al personal al pedir. Reinicie para un nuevo pedido.",
        clear: "Borrar",
        btnLabel: "Ver pedido"
    },
    it: {
        title: "Lista ordini",
        note: "Mostra questa schermata allo staff all'ordine. Resetta per un nuovo ordine.",
        clear: "Cancella",
        btnLabel: "Vedi ordine"
    }
};

let currentLang = 'ja';
let cart = [];

// メニューデータ (CSV形式)
// 構成: price, ja, en, zh_cn, zh_tw, ko, th, vi, fr, es, it
// カテゴリ行は先頭に # をつける
const rawData = `
#串焼き・焼き物,Skewers / Grilled,串烧 / 烤物,串燒 / 烤物,꼬치구이 / 구이,เสียบไม้ / ย่าง,Xiên nướng / Đồ nướng,Brochettes / Grillades,Brochetas / A la parrilla,Spiedini / Alla griglia
180,アミレバー,Ami-Liver (Liver in Caul Fat),网油包肝,網油包肝,아미레버 (그물지방 간),ตับหมูห่อมัน,Gan heo bọc mỡ chài,Foie en crépine,Hígado en redaño,Fegato in rete
90,皮,Chicken Skin,鸡皮,雞皮,닭껍질,หนังไก่,Da gà,Peau de poulet,Piel de pollo,Pelle di pollo
200,シロコロ,Shirokoro (Tubular Intestine),圆肠 (大肠),圓腸 (大腸),시로코로 (대창),ไส้หมูทรงกระบอก,Ruột già hình ống,Intestin tubulaire,Intestino tubular,Intestino tubolare
280,つくね,Tsukune (Chicken Meatballs),鸡肉丸,雞肉丸,츠쿠네 (닭고기 완자),ลูกชิ้นไก่,Thịt gà viên,Boulettes de poulet,Albóndigas de pollo,Polpette di pollo
280,豚巻きバンネギ,Pork-wrapped Scallions,猪肉卷万能葱,豬肉捲萬能蔥,파 돼지고기 말이,หมูพันต้นหอมญี่ปุ่น,Thịt heo cuộn hành,Porc aux ciboules,Cerdo con cebolleta,Maiale con cipollotto
280,豚巻きレタス,Pork-wrapped Lettuce,猪肉卷生菜,豬肉捲生菜,양상추 돼지고기 말이,หมูพันผักกาดแก้ว,Thịt heo cuộn xà lách,Porc à la laitue,Cerdo con lechuga,Maiale con lattuga
280,豚巻きトマト,Pork-wrapped Tomato,猪肉卷番茄,豬肉捲番茄,토마토 돼지고기 말이,หมูพันมะเขือเทศ,Thịt heo cuộn cà chua,Porc aux tomates,Cerdo con tomate,Maiale con pomodoro
280,豚巻きアスパラ,Pork-wrapped Asparagus,猪肉卷芦笋,豬肉捲蘆筍,아스파라거스 돼지고기 말이,หมูพันหน่อไม้ฝรั่ง,Thịt heo cuộn măng tây,Porc aux asperges,Cerdo con espárragos,Maiale con asparagi
90,テッポー,Teppo (Rectum),直肠,直腸,텟포 (직장),ไส้ตรงหมู,Thú linh (Trực tràng),Rectum de porc,Recto de cerdo,Retto di maiale
90,ハツ,Heart,鸡心,雞心,염통 (심장),หัวใจไก่,Tim,Cœur,Corazón,Cuore
180,からしハツ,Spicy Heart (Mustard flavor),芥末鸡心,芥末雞心,겨자 염통,หัวใจไก่รสมัสตาร์ด,Tim sốt mù tạt,Cœur à la moutarde,Corazón con mostaza,Cuore alla senape
180,ねぎま,Negima (Chicken & Scallion),葱肉串,蔥肉串,네기마 (파 닭꼬치),ไก่ย่างเสียบไม้ใส่ต้นหอม,Gà xiên hành,Brochette de poulet et poireau,Brocheta de pollo y puerro,Spiedino di pollo e porro
180,ぼんじり,Bonjiri (Chicken Tail),鸡屁股,雞尾肉,본지리 (닭 엉덩이살),ตูดไก่,Phao câu gà,Canyon (Croupion),Obispillo,Coda di pollo
250,豚カルビ,Pork Kalbi (Short Ribs),猪五花肉,豬五花肉,돼지 갈비,หมูสามชั้น,Sườn heo,Plat de côtes de porc,Costilla de cerdo,Costine di maiale
180,ハツモト,Hatsumoto (Aorta),鸡心管,雞心管,하츠모토 (동맥),ขั้วหัวใจ,Cuống tim,Aorte de poulet,Aorta de pollo,Aorta di pollo
180,せせり,Seseri (Chicken Neck),鸡颈肉,雞頸肉,세세리 (닭 목살),เนื้อคอไก่,Cổ gà,Cou de poulet,Cuello de pollo,Collo di pollo
180,ささみ,Sasami (Chicken Tenderloin),鸡胸肉,雞里肌,사사미 (닭 안심),สันในไก่,Ức gà,Filet de poulet,Solomillo de pollo,Filetto di pollo
250,手羽先,Chicken Wings,手羽先 (鸡翅),手羽先 (雞翅),테바사키 (닭날개),ปีกไก่,Cánh gà,Ailes de poulet,Alitas de pollo,Ali di pollo
250,ぶりぶり丸チョウ,Plump Marucho (Small Intestine),肥美小肠,肥美小腸,통통한 마루초 (소창),ไส้หวาน,Ruột non béo,Intestin grêle (gras),Intestino delgado graso,Intestino tenue grasso
180,しいたけ,Shiitake Mushroom,香菇,香菇,표고버섯,เห็ดหอม,Nấm hương,Champignon Shiitake,Seta Shiitake,Fungo Shiitake
180,エリンギ,Eringi Mushroom,杏鲍菇,杏鮑菇,새송이버섯,เห็ดออรินจิ,Nấm đùi gà,Pleurote du panicaut,Seta de cardo,Fungo cardoncello
180,ししとう,Shishito Pepper,小青椒,小青椒,꽈리고추,พริกชิชิโต,Ớt Shishito,Piment Shishito,Pimiento Shishito,Peperone Shishito
250,アボカド,Avocado,牛油果,酪梨,아보카도,อะโวคาโด,Bơ,Avocat,Aguacate,Avocado
250,アスパラ,Asparagus,芦笋,蘆筍,아스파라거스,หน่อไม้ฝรั่ง,Măng tây,Asperges,Espárragos,Asparagi
200,厚揚げ,Atsuage (Deep-fried Tofu),厚炸豆腐,厚炸豆腐,아츠아게 (튀김 두부),เต้าหู้ทอด,Đậu phụ chiên,Tofu frit,Tofu frito,Tofu fritto
250,マッシュルーム,Mushroom,蘑菇,蘑菇,양송이버섯,เห็ดแชมปิญอง,Nấm mỡ,Champignon,Champiñón,Fungo
200,銀杏,Ginkgo Nuts,银杏,銀杏,은행,แปะก๊วย,Bạch quả,Noix de ginkgo,Nueces de ginkgo,Noci di ginkgo
200,皮付き長芋,Unpeeled Yam,带皮长山药,帶皮長山藥,껍질째 구운 마,มันมือเสือติดเปลือก,Khoai mỡ nguyên vỏ,Igname avec peau,Ñame con piel,Igname con buccia
200,ナス,Eggplant,茄子,茄子,가지,มะเขือม่วง,Cà tím,Aubergine,Berenjena,Melanzana
200,アスパラ,Asparagus,芦笋,蘆筍,아스파라거스,หน่อไม้ฝรั่ง,Măng tây,Asperges,Espárragos,Asparagi
780,五本盛り,5 Skewer Assortment,烤串五串拼盘,烤串五串拼盤,모듬 꼬치 5종,ชุดเสียบไม้ 5 อย่าง,Set 5 xiên nướng,Assortiment de 5 brochettes,Surtido de 5 brochetas,Assortimento di 5 spiedini

#一品・揚げ物,A la carte / Fried,单品 / 炸物,單品 / 炸物,일품요리 / 튀김,อาหารจานเดียว / ของทอด,Món gọi riêng / Đồ chiên,À la carte / Fritures,A la carta / Fritos,A la carte / Fritti
580,日替わり煮込み,Daily Stew (Nikomi),今日炖菜,今日燉菜,오늘의 니코미 (조림),ต้มตุ๋นประจำวัน,Món hầm trong ngày,Ragoût du jour,Estofado del día,Stufato del giorno
780,やみつき塩からあげ5ピース,Addictive Salted Fried Chicken (5pcs),上瘾盐味炸鸡 (5块),上癮鹽味炸雞 (5塊),중독성 소금 가라아게 (5조각),ไก่ทอดเกลือรสเด็ด (5 ชิ้น),Gà chiên muối gây nghiện (5 miếng),Poulet frit au sel (5 pcs),Pollo frito a la sal (5 pzs),Pollo fritto al sale (5 pz)
680,唐揚げ4ピース,Fried Chicken (4pcs),炸鸡 (4块),炸雞 (4塊),가라아게 (4조각),ไก่ทอด (4 ชิ้น),Gà chiên (4 miếng),Poulet frit (4 pcs),Pollo frito (4 pzs),Pollo fritto (4 pz)
880,唐揚げ6ピース,Fried Chicken (6pcs),炸鸡 (6块),炸雞 (6塊),가라아게 (6조각),ไก่ทอด (6 ชิ้น),Gà chiên (6 miếng),Poulet frit (6 pcs),Pollo frito (6 pzs),Pollo fritto (6 pz)
0,唐揚げ100n+80,Fried Chicken (Variable Quantity),炸鸡 (数量可变),炸雞 (數量可變),가라아게 (수량 변동),ไก่ทอด (ตามจำนวน),Gà chiên (Số lượng tùy chọn),Poulet frit (Quantité variable),Pollo frito (Cantidad variable),Pollo fritto (Quantità variabile)
650,レッチリ4ピース,Red Chili Fried Chicken (4pcs),红辣炸鸡 (4块),紅辣炸雞 (4塊),레드 칠리 가라아게 (4조각),ไก่ทอดเรดชิลี (4 ชิ้น),Gà chiên ớt đỏ (4 miếng),Poulet frit au piment rouge (4 pcs),Pollo frito al chile rojo (4 pzs),Pollo fritto al peperoncino rosso (4 pz)
280,レッチリ1ピース,Red Chili Fried Chicken (1pc),红辣炸鸡 (1块),紅辣炸雞 (1塊),레드 칠리 가라아게 (1조각),ไก่ทอดเรดชิลี (1 ชิ้น),Gà chiên ớt đỏ (1 miếng),Poulet frit au piment rouge (1 pc),Pollo frito al chile rojo (1 pza),Pollo fritto al peperoncino rosso (1 pz)
850,レッチリ5ピース,Red Chili Fried Chicken (5pcs),红辣炸鸡 (5块),紅辣炸雞 (5塊),레드 칠리 가라아게 (5조각),ไก่ทอดเรดชิลี (5 ชิ้น),Gà chiên ớt đỏ (5 miếng),Poulet frit au piment rouge (5 pcs),Pollo frito al chile rojo (5 pzs),Pollo fritto al peperoncino rosso (5 pz)
950,レッチリ6ピース,Red Chili Fried Chicken (6pcs),红辣炸鸡 (6块),紅辣炸雞 (6塊),레드 칠리 가라아게 (6조각),ไก่ทอดเรดชิลี (6 ชิ้น),Gà chiên ớt đỏ (6 miếng),Poulet frit au piment rouge (6 pcs),Pollo frito al chile rojo (6 pzs),Pollo fritto al peperoncino rosso (6 pz)
800,手羽先素揚げ5ピース,Fried Chicken Wings (No Batter) (5pcs),素炸鸡翅 (5块),素炸雞翅 (5塊),테바사키 스아게 (튀김옷 없는 닭날개 튀김) 5조각,ปีกไก่ทอดกรอบ (5 ชิ้น),Cánh gà chiên mộc (5 miếng),Ailes de poulet frites nature (5 pcs),Alitas de pollo fritas sin rebozar (5 pzs),Ali di pollo fritte al naturale (5 pz)
700,手羽先素揚げ4ピース,Fried Chicken Wings (No Batter) (4pcs),素炸鸡翅 (4块),素炸雞翅 (4塊),테바사키 스아게 (4조각),ปีกไก่ทอดกรอบ (4 ชิ้น),Cánh gà chiên mộc (4 miếng),Ailes de poulet frites nature (4 pcs),Alitas de pollo fritas sin rebozar (4 pzs),Ali di pollo fritte al naturale (4 pz)
900,手羽先素揚げ6ピース,Fried Chicken Wings (No Batter) (6pcs),素炸鸡翅 (6块),素炸雞翅 (6塊),테바사키 스아게 (6조각),ปีกไก่ทอดกรอบ (6 ชิ้น),Cánh gà chiên mộc (6 miếng),Ailes de poulet frites nature (6 pcs),Alitas de pollo fritas sin rebozar (6 pzs),Ali di pollo fritte al naturale (6 pz)
480,フライドポテト,French Fries,薯条,薯條,감자튀김,เฟรนช์ฟรายส์,Khoai tây chiên,Frites,Papas fritas,Patatine fritte
680,フライドポテトデカ盛り,French Fries (Mega Size),特大份薯条,特大份薯條,감자튀김 (대형),เฟรนช์ฟรายส์จานยักษ์,Khoai tây chiên khổng lồ,Frites (Portion géante),Papas fritas (Porción gigante),Patatine fritte (Porzione gigante)
580,チリポテト,Chili Fries,辣味薯条,辣味薯條,칠리 감자튀김,เฟรนช์ฟรายส์รสเผ็ด,Khoai tây chiên vị ớt,Frites au piment,Papas al chile,Patatine al peperoncino
780,チリポテトデカ盛り,Chili Fries (Mega Size),特大份辣味薯条,特大份辣味薯條,칠리 감자튀김 (대형),เฟรนช์ฟรายส์รสเผ็ดจานยักษ์,Khoai tây chiên vị ớt khổng lồ,Frites au piment (Portion géante),Papas al chile (Porción gigante),Patatine al peperoncino (Porzione gigante)
480,厚焼き玉子プレーン,Thick Omelet (Plain),厚烧鸡蛋 (原味),厚燒雞蛋 (原味),아츠야키 타마고 (계란말이),ไข่ม้วนญี่ปุ่น,Trứng cuộn dày (Thường),Omelette épaisse nature,Tortilla gruesa natural,Frittata spessa semplice
580,厚焼き玉子めんたい,Thick Omelet (Spicy Cod Roe),厚烧鸡蛋 (明太子),厚燒雞蛋 (明太子),아츠야키 타마고 (명란),ไข่ม้วนรสไข่ปลาเมนไท,Trứng cuộn dày (Trứng cá tuyết),Omelette épaisse au mentaiko,Tortilla gruesa con huevas de bacalao,Frittata spessa al mentaiko
580,厚焼き玉子チーズ,Thick Omelet (Cheese),厚烧鸡蛋 (芝士),厚燒雞蛋 (起司),아츠야키 타마고 (치즈),ไข่ม้วนรสชีส,Trứng cuộn dày (Phô mai),Omelette épaisse au fromage,Tortilla gruesa con queso,Frittata spessa al formaggio
580,厚焼き玉子そぼろ,Thick Omelet (Minced Meat),厚烧鸡蛋 (肉末),厚燒雞蛋 (肉燥),아츠야키 타마고 (소보로),ไข่ม้วนรสไก่สับ,Trứng cuộn dày (Thịt băm),Omelette épaisse à la viande hachée,Tortilla gruesa con carne picada,Frittata spessa con carne macinata
580,厚焼き玉子ギョク,Thick Omelet (Gyoku Style),厚烧鸡蛋 (玉),厚燒雞蛋 (玉),아츠야키 타마고 (교쿠),ไข่ม้วนทรงเครื่อง,Trứng cuộn dày kiểu Gyoku,Omelette épaisse style Gyoku,Tortilla gruesa estilo Gyoku,Frittata spessa stile Gyoku
1180,熟成地鶏の溶岩スモーク,Smoked Aged Chicken on Lava Stone,熟成土鸡熔岩烟熏,熟成土雞熔岩煙燻,숙성 토종닭 용암 스모크,ไก่รมควันหินภูเขาไฟ,Gà hun khói đá nham thạch,Poulet fumé sur pierre de lave,Pollo ahumado en piedra volcánica,Pollo affumicato su pietra lavica
1280,厚切り牛タンの溶岩焼き,Thick-sliced Beef Tongue Lava Grill,厚切牛舌熔岩烧,厚切牛舌熔岩燒,두꺼운 우설 용암 구이,ลิ้นวัวย่างหินภูเขาไฟ,Lưỡi bò nướng đá nham thạch,Langue de bœuf grillée sur pierre de lave,Lengua de ternera a la piedra,Lingua di manzo alla griglia su pietra
780,自家製タルタルのチキン南蛮,Chicken Nanban with Homemade Tartar Sauce,自制塔塔酱南蛮鸡,自製塔塔醬南蠻雞,치킨 난반 (수제 타르타르 소스),ไก่นัมบังซอสทาร์ทาร์,Gà Nanban sốt Tartar,Poulet Nanban sauce tartare maison,Pollo Nanban con salsa tártara casera,Pollo Nanban con salsa tartara
880,MIXホルモンまぜ刺,Mixed Hormon Sashimi (Parboiled),混合内脏刺身,混合內臟刺身,모듬 호르몬 사시미,เครื่องในรวมดิบ (ลวก),Sashimi nội tạng thập cẩm,Sashimi d'abats variés,Sashimi de menudillos variados,Sashimi misto di frattaglie
380,ホタテの磯辺焼き,Grilled Scallop in Seaweed,扇贝矶边烧 (海苔卷),扇貝磯邊燒 (海苔捲),가리비 이소베야키 (김말이 구이),หอยเชลล์ย่างสาหร่าย,Sò điệp nướng rong biển,Coquilles Saint-Jacques grillées aux algues,Vieiras a la parrilla con algas,Capesante grigliate con alghe

#刺身・サラダ,Sashimi / Salad,刺身 / 沙拉,刺身 / 沙拉,사시미 / 샐러드,ซาซิมิ / สลัด,Sashimi / Salad,Sashimi / Salade,Sashimi / Ensalada,Sashimi / Insalata
680,ホタテの刺身,Scallop Sashimi,扇贝刺身,扇貝刺身,가리비 사시미,ซาซิมิหอยเชลล์,Sashimi sò điệp,Sashimi de coquilles Saint-Jacques,Sashimi de vieiras,Sashimi di capesante
780,鯨のお刺身,Whale Sashimi,鲸鱼刺身,鯨魚刺身,고래 고기 사시미,ซาซิมิเนื้อวาฬ,Sashimi cá voi,Sashimi de baleine,Sashimi de ballena,Sashimi di balena
680,新鮮国産野菜のサラダ,Fresh Domestic Vegetable Salad,新鲜国产蔬菜沙拉,新鮮國產蔬菜沙拉,신선한 국산 야채 샐러드,สลัดผักสดในประเทศ,Salad rau củ nội địa,Salade de légumes frais locaux,Ensalada de verduras frescas locales,Insalata di verdure fresche locali
680,自家製タルタルとブロッコリーのサラダ,Broccoli Salad with Homemade Tartar,自制塔塔酱西兰花沙拉,自製塔塔醬花椰菜沙拉,브로콜리 타르타르 샐러드,สลัดบรอกโคลีซอสทาร์ทาร์,Salad bông cải xanh sốt Tartar,Salade de brocoli sauce tartare,Ensalada de brócoli con salsa tártara,Insalata di broccoli con salsa tartara
680,ささみとアボカドのめんたいまよサラダ,Chicken & Avocado Salad with Spicy Cod Roe Mayo,鸡胸肉牛油果明太优沙拉,雞里肌酪梨明太子美乃滋沙拉,닭 안심 아보카도 명란 마요 샐러드,สลัดไก่และอะโวคาโดซอสไข่ปลา,Salad gà bơ sốt trứng cá tuyết,Salade poulet avocat mentaiko mayo,Ensalada de pollo y aguacate con mayonesa de mentaiko,Insalata di pollo e avocado con maionese al mentaiko
580,オニ玉サラダ,Onion & Egg Salad,洋葱鸡蛋沙拉,洋蔥雞蛋沙拉,양파 계란 샐러드,สลัดหอมหัวใหญ่ไข่,Salad hành tây trứng,Salade d'oignons et œufs,Ensalada de cebolla y huevo,Insalata di cipolle e uova
580,ピリ辛そぼろと豆腐のサラダ,Spicy Minced Meat & Tofu Salad,香辣肉末豆腐沙拉,香辣肉燥豆腐沙拉,매콤한 소보로 두부 샐러드,สลัดเต้าหู้หมูสับรสเผ็ด,Salad đậu phụ thịt băm cay,Salade de tofu et viande hachée épicée,Ensalada de tofu y carne picada picante,Insalata di tofu e carne macinata piccante
680,万喜風ゴマサラダ,Manki-style Sesame Salad,万喜风味芝麻沙拉,萬喜風味芝麻沙拉,만키 스타일 참깨 샐러드,สลัดงาสไตล์มังกิ,Salad mè kiểu Manki,Salade au sésame style Manki,Ensalada de sésamo estilo Manki,Insalata al sesamo stile Manki
680,チョレギサラダ,Choregi Salad (Korean Style),韩式生菜沙拉,韓式生菜沙拉,초레기 샐러드,สลัดเกาหลี,Salad Choregi,Salade Choregi (Coréenne),Ensalada Choregi,Insalata Choregi

#スピードメニュー,Quick Menu,速食菜单,速食菜單,스피드 메뉴,เมนูทานเล่น,Món ăn nhanh,Menu rapide,Menú rápido,Menu veloce
300,冷やっこ,Hiyayakko (Chilled Tofu),冷奴 (凉拌豆腐),冷奴 (涼拌豆腐),히야얏코 (냉두부),เต้าหู้เย็น,Đậu phụ lạnh,Tofu froid,Tofu frío,Tofu freddo
300,マキ卵,Maki Tamago (Rolled Egg),卷鸡蛋,捲雞蛋,마키 타마고 (계란말이),ไข่ม้วน,Trứng cuộn,Omelette roulée,Huevo enrollado,Uovo arrotolato
380,冷トマト,Chilled Tomato,冷番茄,冷番茄,토마토 슬라이스,มะเขือเทศเย็น,Cà chua lạnh,Tomate froide,Tomate frío,Pomodoro freddo
480,ガツ刺し,Gatsu Sashimi (Pork Stomach),猪肚刺身,豬肚刺身,가츠 사시미 (돼지 위),ซาซิมิกระเพาะหมู,Sashimi bao tử heo,Sashimi d'estomac de porc,Sashimi de estómago de cerdo,Sashimi di stomaco di maiale
480,ガツポン酢,Gatsu Ponzu (Pork Stomach with Ponzu),橙醋拌猪肚,橙醋拌豬肚,가츠 폰즈,ยำกระเพาะหมูซอสพอนสึ,Bao tử heo sốt Ponzu,Estomac de porc sauce Ponzu,Estómago de cerdo con Ponzu,Stomaco di maiale con Ponzu
480,ガツキムチ,Gatsu Kimchi (Pork Stomach with Kimchi),泡菜拌猪肚,泡菜拌豬肚,가츠 김치,กิมจิกระเพาะหมู,Kim chi bao tử heo,Kimchi d'estomac de porc,Kimchi de estómago de cerdo,Kimchi di stomaco di maiale
480,青唐コブクロ,Kobukuro with Green Chili (Uterus),青椒拌猪子宫,青椒拌豬子宮,청양고추 코부쿠로 (암뽕),มดลูกหมูพริกเขียว,Tràng heo ớt xanh,Utérus de porc au piment vert,Útero de cerdo con chile verde,Utero di maiale al peperoncino verde
380,女帝てる子のぬか漬け,Empress Teruko's Pickles (Nukazuke),女帝辉子的米糠渍菜,女帝輝子的米糠漬菜,여제 테루코의 누카즈케,ผักดองรำข้าวสูตรเจ๊เทรูโกะ,Dưa muối cám gạo của Teruko,Légumes marinés au son de riz (Teruko),Encurtidos de salvado de arroz (Teruko),Verdure sottaceto in crusca di riso (Teruko)
380,セロリと白菜のゆず漬け,Celery & Cabbage Yuzu Pickles,柚子腌芹菜白菜,柚子醃芹菜白菜,샐러리 배추 유자 절임,ผักดองยูซุเซเลอรี่และผักกาดขาว,Cần tây và cải thảo ngâm Yuzu,Céleri et chou chinois au yuzu,Apio y col china al yuzu,Sedano e cavolo cinese allo yuzu
480,漬物盛り合わせ,Pickles Assortment,渍菜拼盘,漬菜拼盤,모듬 절임 (츠케모노),ชุดผักดองรวม,Dưa muối thập cẩm,Assortiment de légumes marinés,Surtido de encurtidos,Assortimento di sottaceti
480,明太マヨささみ,Chicken Tenderloin with Spicy Cod Roe Mayo,明太优拌鸡胸肉,明太子美乃滋拌雞里肌,명란 마요 사사미 (닭 안심),สันในไก่ซอสไข่ปลามาโย,Ức gà sốt trứng cá tuyết mayo,Poulet mentaiko mayo,Pollo con mayonesa de mentaiko,Pollo con maionese al mentaiko
300,キムチ,Kimchi,泡菜,泡菜,김치,กิมจิ,Kim chi,Kimchi,Kimchi,Kimchi
480,チャンジャ,Changja (Spicy Cod Entrails),韩式辣味鳕鱼内脏,韓式辣味鱈魚內臟,창란젓,ยำเครื่องในปลาค็อด,Ruột cá tuyết muối cay,Entrailles de morue épicées,Entrañas de bacalao picantes,Interiori di merluzzo piccanti
780,くじら刺し,Whale Sashimi,鲸鱼刺身,鯨魚刺身,고래 사시미,ซาซิมิเนื้อวาฬ,Sashimi cá voi,Sashimi de baleine,Sashimi de ballena,Sashimi di balena
380,バリバリキャベツ,Crunchy Cabbage,脆脆卷心菜,脆脆高麗菜,아삭아삭 양배추,กะหล่ำปลีกรอบ,Bắp cải giòn,Chou croquant,Repollo crujiente,Cavolo croccante
380,バリバリきゅうり,Crunchy Cucumber,脆脆黄瓜,脆脆小黃瓜,아삭아삭 오이,แตงกวากรอบ,Dưa chuột giòn,Concombre croquant,Pepino crujiente,Cetriolo croccante
780,ちょいつま,Small Appetizer Platter,小菜拼盘,小菜拼盤,간단 안주,ชุดของว่างเล็กน้อย,Đĩa nhắm nhỏ,Petits amuse-gueules,Plato de aperitivos pequeños,Piatto di piccoli antipasti

#鍋・ご飯もの,Hot Pot / Rice,火锅 / 米饭,火鍋 / 米飯,전골 / 밥,หม้อไฟ / ข้าว,Lẩu / Cơm,Fondue / Riz,Olla / Arroz,Stufato / Riso
980,青春の塩もつ鍋,"Youth" Salted Offal Hot Pot,青春盐味内脏火锅,青春鹽味內臟火鍋,청춘 소금 모츠나베,หม้อไฟเครื่องในรสเกลือ "วัยรุ่น",Lẩu lòng vị muối "Thanh xuân",Fondue d'abats salée "Jeunesse",Olla de menudillos a la sal "Juventud",Stufato di frattaglie al sale "Giovinezza"
1280,情熱の味噌もつ,Passion Miso Offal Hot Pot,热情味噌内脏火锅,熱情味噌內臟火鍋,정열의 된장 모츠나베,หม้อไฟเครื่องในรสมิโซะ "แพชชั่น",Lẩu lòng vị Miso "Nhiệt huyết",Fondue d'abats au miso "Passion",Olla de menudillos al miso "Pasión",Stufato di frattaglie al miso "Passione"
1480,火吹き辛辛もつ鍋,Fire-breathing Spicy Offal Hot Pot,喷火激辣内脏火锅,噴火激辣內臟火鍋,불을 뿜는 매운 모츠나베,หม้อไฟเครื่องในรสเผ็ดจัด,Lẩu lòng siêu cay,Fondue d'abats très épicée,Olla de menudillos picante,Stufato di frattaglie piccante
900,青春の塩ちゃんこ鍋,"Youth" Salted Chanko Nabe (Sumo Stew),青春盐味相扑火锅,青春鹽味相撲火鍋,청춘 소금 창코나베,หม้อไฟจังโกะรสเกลือ "วัยรุ่น",Lẩu Chanko vị muối "Thanh xuân",Chanko Nabe salé "Jeunesse",Chanko Nabe a la sal "Juventud",Chanko Nabe al sale "Giovinezza"
1200,情熱の味噌ちゃんこ鍋,Passion Miso Chanko Nabe,热情味噌相扑火锅,熱情味噌相撲火鍋,정열의 된장 창코나베,หม้อไฟจังโกะรสมิโซะ "แพชชั่น",Lẩu Chanko vị Miso "Nhiệt huyết",Chanko Nabe au miso "Passion",Chanko Nabe al miso "Pasión",Chanko Nabe al miso "Passione"
1400,火吹き辛辛ちゃんこ鍋,Fire-breathing Spicy Chanko Nabe,喷火激辣相扑火锅,噴火激辣相撲火鍋,불을 뿜는 매운 창코나베,หม้อไฟจังโกะรสเผ็ดจัด,Lẩu Chanko siêu cay,Chanko Nabe très épicé,Chanko Nabe picante,Chanko Nabe piccante
500,トッピングマルチョウ,Topping: Marucho (Small Intestine),配菜：小肠,配菜：小腸,토핑: 마루초 (소창),ท็อปปิ้ง: ไส้หวาน,Thêm: Ruột non,Garniture: Intestin grêle,Topping: Intestino delgado,Topping: Intestino tenue
500,トッピングつくね,Topping: Tsukune (Meatballs),配菜：鸡肉丸,配菜：雞肉丸,토핑: 츠쿠네,ท็อปปิ้ง: ลูกชิ้นไก่,Thêm: Thịt viên,Garniture: Boulettes,Topping: Albóndigas,Topping: Polpette
500,トッピング鶏肉,Topping: Chicken,配菜：鸡肉,配菜：雞肉,토핑: 닭고기,ท็อปปิ้ง: ไก่,Thêm: Thịt gà,Garniture: Poulet,Topping: Pollo,Topping: Pollo
500,トッピング豚肉,Topping: Pork,配菜：猪肉,配菜：豬肉,토핑: 돼지고기,ท็อปปิ้ง: หมู,Thêm: Thịt heo,Garniture: Porc,Topping: Cerdo,Topping: Maiale
500,野菜セット,Vegetable Set,蔬菜拼盘,蔬菜拼盤,야채 세트,ชุดผัก,Set rau,Assortiment de légumes,Set de verduras,Set di verdure
500,きのこセット,Mushroom Set,菌菇拼盘,菌菇拼盤,버섯 세트,ชุดเห็ด,Set nấm,Assortiment de champignons,Set de setas,Set di funghi
300,追加スープ,Extra Soup,加汤,加湯,육수 추가,ซุปเพิ่ม,Thêm súp,Soupe supplémentaire,Sopa extra,Zuppa extra
600,雑炊セット,Porridge Set (Rice for soup),杂烩粥套餐,雜燴粥套餐,죽 세트,ชุดข้าวต้ม,Set cháo,Set riz pour soupe (Zosui),Set de arroz caldoso,Set di riso per zuppa
600,ラーメンセット,Ramen Set,拉面套餐,拉麵套餐,라면 사리 세트,ชุดราเม็ง,Set mì Ramen,Set Ramen,Set de Ramen,Set di Ramen
700,チーズリゾット,Cheese Risotto,Cheese Risotto Set,芝士炖饭,起司燉飯,치즈 리조또,ชีสริซอตโต,Cơm Risotto phô mai,Risotto au fromage,Risotto de queso,Risotto al formaggio
680,そぼろ丼,Soboro Don (Minced Meat Rice Bowl),肉末盖饭,肉燥蓋飯,소보로 덮밥,ข้าวหน้าไก่สับ,Cơm thịt băm,Bol de riz à la viande hachée,Cuenco de arroz con carne picada,Ciotola di riso con carne macinata
580,TKG,TKG (Rice with Raw Egg),生鸡蛋拌饭,生雞蛋拌飯,TKG (계란 간장밥),ข้าวราดไข่ดิบ (TKG),Cơm trộn trứng sống,Riz à l'œuf cru (TKG),Arroz con huevo crudo (TKG),Riso con uovo crudo (TKG)
800,鶏飯,Keihan (Chicken Rice Soup),鸡饭 (茶泡饭风味),雞飯 (茶泡飯風味),케이한 (닭고기 국밥),ข้าวหน้าไก่สไตล์อามามิ,Cơm gà (Keihan),Riz au poulet (Keihan),Arroz con pollo (Keihan),Riso con pollo (Keihan)
880,キーマカレー,Keema Curry,肉末咖喱,肉末咖哩,키마 카레,แกงกะหรี่คีมา,Cà ri thịt băm,Curry Keema,Curry Keema,Curry Keema
950,チーズキーマカレー,Cheese Keema Curry,芝士肉末咖喱,起司肉末咖哩,치즈 키마 카레,แกงกะหรี่คีมาชีส,Cà ri thịt băm phô mai,Curry Keema au fromage,Curry Keema con queso,Curry Keema al formaggio
300,白湯スープ,Paitan Soup (White Chicken Broth),白汤,白湯,백탕 (파이탄) 스프,ซุปไก่ข้น,Súp Paitan,Soupe Paitan (Bouillon blanc),Sopa Paitan,Zuppa Paitan
800,白湯ラーメン,Paitan Ramen,白汤拉面,白湯拉麵,파이탄 라멘,ราเม็งซุปไก่ข้น,Mì Ramen Paitan,Ramen Paitan,Ramen Paitan,Ramen Paitan

#甘味・コース,Sweet / Course,甜点 / 套餐,甜點 / 套餐,디저트 / 코스,ของหวาน / คอร์ส,Tráng miệng / Set,Dessert / Menu,Postre / Menú,Dolce / Menu
780,ふわとろはちみつチーズ,Fluffy Honey Cheese,松软蜂蜜芝士,鬆軟蜂蜜起司,폭신폭신 벌꿀 치즈,ชีสน้ำผึ้งเนื้อนุ่ม,Phô mai mật ong mềm,Fromage au miel moelleux,Queso con miel esponjoso,Formaggio al miele soffice
280,バニラアイス,Vanilla Ice Cream,香草冰淇淋,香草冰淇淋,바닐라 아이스크림,ไอศกรีมวานิลลา,Kem vani,Glace vanille,Helado de vainilla,Gelato alla vaniglia
680,おさつハニーバター,Otsu Honey Butter,红薯蜂蜜黄油,红薯蜂蜜奶油,고구마 허니 버터,มันเทศเนยน้ำผึ้ง,Khoai lang bơ mật ong,Patate douce au beurre de miel,Mantequilla de miel de batata,Burro al miele di patata dolce680,大人のアフォガード,Adult Affogato,大人的阿法奇朵,大人的阿法奇朵,어른의 아포가토,อัฟโฟกาโตผู้ใหญ่,Affogato,Affogato (Adulte),Affogato,Affogato

#ハイボール,Highball,威士忌苏打,威士忌蘇打,하이볼,ไฮบอล,Highball,Highball,Highball,Highball
520,強炭酸角ハイボール,Highball (Kaku Whisky - Strong Fizz),强碳酸角瓶威士忌苏打,強碳酸角瓶威士忌蘇打,강탄산 가쿠 하이볼,คาคุไฮบอล (โซดาซ่าพิเศษ),Kaku Highball (Gas mạnh),Highball Kaku (Gazeux fort),Highball Kaku (Muy carbonatado),Highball Kaku (Molto gassato)
950,強炭酸メガハイボール,Mega Highball (Strong Fizz),强碳酸特大威士忌苏打,強碳酸特大威士忌蘇打,강탄산 메가 하이볼,เมกะไฮบอล (แก้วยักษ์),Mega Highball,Mega Highball,Mega Highball,Mega Highball
520,陸ハイボール,Riku Highball (Kirin Whisky),陆威士忌苏打,陸威士忌蘇打,리쿠 하이볼,ริคุไฮบอล,Riku Highball,Highball Riku,Highball Riku,Highball Riku
580,コーラハイボール,Coke Highball,可乐威士忌苏打,可樂威士忌蘇打,콜라 하이볼,โค้กไฮบอล,Coke Highball,Highball Coca,Highball con Cola,Highball alla Cola
580,ジンジャーハイボール,Ginger Highball,姜汁威士忌苏打,薑汁威士忌蘇打,진저 하이볼,จิงเจอร์ไฮบอล,Ginger Highball,Highball Ginger Ale,Highball con Ginger Ale,Highball al Ginger Ale
580,翠ジンソーダ,Sui Gin Soda,翠金酒苏打,翠琴酒蘇打,스이 진 소다,ซุยจินโซดา,Sui Gin Soda,Soda Gin Sui,Sui Gin Soda,Sui Gin Soda
600,翠ジンレモン,Sui Gin Lemon,翠金酒柠檬,翠琴酒檸檬,스이 진 레몬,ซุยจินเลมอน,Sui Gin Chanh,Gin Sui Citron,Sui Gin Limón,Sui Gin Limone
580,茉莉花,Jasmine Shochu (JJ),茉莉花烧酒,茉莉花燒酒,마츠리카 (자스민 소주),เหล้าจัสมิน,Rượu hoa nhài,Shochu au jasmin,Shochu de jazmín,Shochu al gelsomino
580,ビーフィータ,Beefeater Gin,必富达金酒,必富達琴酒,비피터 진,บีฟีตเตอร์,Rượu Beefeater,Gin Beefeater,Ginebra Beefeater,Gin Beefeater

#サワー・酎ハイ,Sour / Shochu,沙瓦 / 烧酒,沙瓦 / 燒酒,사워 / 츄하이,ซาว่า / ชูไฮ,Sour / Chu-hi,Sour / Chu-hi,Sour / Chu-hi,Sour / Chu-hi
580,生絞りグレープフルーツサワー,Fresh Squeezed Grapefruit Sour,鲜榨西柚沙瓦,鮮榨葡萄柚沙瓦,생자몽 사워,ซาว่าเกรปฟรุตสด,Sour bưởi tươi,Sour pamplemousse pressé,Sour de pomelo exprimido,Sour al pompelmo spremuto
490,レモンサワー,Lemon Sour,柠檬沙瓦,檸檬沙瓦,레몬 사워,เลมอนซาว่า,Lemon Sour,Sour citron,Sour de limón,Sour al limone
490,ウーロンハイ,Oolong High (Shochu & Oolong Tea),乌龙茶配烧酒,烏龍茶配燒酒,우롱 하이,อูหลงไฮ,Oolong High,Shochu au thé Oolong,Shochu con té Oolong,Shochu al tè Oolong
490,シークワーサーサワ,Shikuwasa Sour (Okinawan Citrus),香檬沙瓦,香檬沙瓦,시쿠와사 사워,ชิคุวาสะซาว่า,Shikuwasa Sour,Sour Shikuwasa,Sour de Shikuwasa,Sour allo Shikuwasa
490,生茶ハイ,Namacha High (Green Tea Shochu),生茶配烧酒,生茶配燒酒,나마차 하이 (녹차),ชาเขียวไฮ,Trà xanh High,Shochu au thé vert,Shochu con té verde,Shochu al tè verde
490,ラムネサワー,Ramune Sour (Soda Pop Flavor),弹珠汽水沙瓦,彈珠汽水沙瓦,라무네 사워,รามูเนะซาว่า,Ramune Sour,Sour Ramune,Sour de Ramune,Sour al Ramune
490,ジャスミンハイ,Jasmine High (Jasmine Tea Shochu),茉莉花茶配烧酒,茉莉花茶配燒酒,자스민 하이,จัสมินไฮ,Trà nhài High,Shochu au jasmin,Shochu con té de jazmín,Shochu al tè al gelsomino
490,午後ティーハイ,Afternoon Tea High (Tea Liqueur),午后红茶配烧酒,午後紅茶配燒酒,오후의 홍차 하이,อาฟเตอร์นูนทีไฮ,Trà chiều High,Shochu au thé noir,Shochu con té negro,Shochu al tè nero
490,ゆずサワー,Yuzu Sour,柚子沙瓦,柚子沙瓦,유자 사워,ยูซุซาว่า,Yuzu Sour,Sour Yuzu,Sour de Yuzu,Sour allo Yuzu
580,トマトハイ,Tomato High (Tomato Shochu),番茄烧酒,番茄燒酒,토마토 하이,มะเขือเทศไฮ,Cà chua High,Shochu à la tomate,Shochu con tomate,Shochu al pomodoro
490,南高梅サワー,Nanko Plum Sour,南高梅沙瓦,南高梅沙瓦,난코우메 (매실) 사워,บ๊วยซาว่า,Mơ Nanko Sour,Sour prune Nanko,Sour de ciruela Nanko,Sour alla prugna Nanko
490,水割南高梅入り,Shochu & Water with Nanko Plum,南高梅烧酒水割,南高梅燒酒水割,미즈와리 (매실 추가),โชจูผสมน้ำใส่บ๊วย,Shochu pha nước thêm mơ,Shochu à l'eau (avec prune),Shochu con agua (con ciruela),Shochu con acqua (con prugna)
490,カルピスサワー,Calpis Sour,可尔必思沙瓦,可爾必思沙瓦,칼피스 사워,คาลพิสซาว่า,Calpis Sour,Sour Calpis,Sour de Calpis,Sour al Calpis
490,お湯割南高梅入り,Shochu & Hot Water with Nanko Plum,南高梅烧酒汤割,南高梅燒酒湯割,오유와리 (매실 추가),โชจูผสมน้ำร้อนใส่บ๊วย,Shochu pha nước nóng thêm mơ,Shochu à l'eau chaude (avec prune),Shochu con agua caliente (con ciruela),Shochu con acqua calda (con prugna)
950,メガ,Mega Size Upgrade,特大杯,特大杯,메가 사이즈,ไซส์เมกะ,Size khổng lồ,Taille Mega,Tamaño Mega,Formato Mega
600,フランジア,Franzia (Wine),弗朗齐亚 (葡萄酒),弗朗齊亞 (葡萄酒),프란지아 (와인),ไวน์ฟรานเซีย,Rượu Franzia,Vin Franzia,Vino Franzia,Vino Franzia
550,ロックワイン,Wine on the Rock,加冰红酒,加冰紅酒,와인 락,ไวน์ออนเดอะร็อก,Rượu vang đá,Vin sur glace,Vino con hielo,Vino con ghiaccio
550,ホットワイン,Hot Wine (Mulled Wine),热红酒,熱紅酒,뱅쇼 (따뜻한 와인),ไวน์ร้อน,Rượu vang nóng,Vin chaud,Vino caliente,Vino caldo
580,カリモーチョ,Kalimotxo (Red Wine & Coke),卡里莫求 (红酒加可乐),卡里莫求 (紅酒加可樂),칼리모초,คาลิโมโช,Kalimotxo,Kalimotxo,Kalimotxo,Kalimotxo
580,オペレータ,Operator (White Wine & Ginger Ale),白葡萄酒姜汁,白葡萄酒薑汁,오퍼레이터,โอเปอเรเตอร์,Operator,Operator,Operator,Operator
580,キティ,Kitty (Red Wine & Ginger Ale),红葡萄酒姜汁,紅葡萄酒薑汁,키티,คิตตี้,Kitty,Kitty,Kitty,Kitty
580,キール,Kir (White Wine & Cassis),基尔酒,基爾酒,키르,คีร์,Kir,Kir,Kir,Kir
580,ロマンティックハーモニ,Romantic Harmony,浪漫和谐,浪漫和諧,로맨틱 하모니,โรแมนติกฮาร์โมนี,Romantic Harmony,Romantic Harmony,Romantic Harmony,Romantic Harmony
580,スプリッツァ,Spritzer (White Wine & Soda),白葡萄酒苏打,白葡萄酒蘇打,스프리처,สปรินทร์,Spritzer,Spritzer,Spritzer,Spritzer
580,満期風アメリカンレモネード,Manki-style American Lemonade,万喜风味美式柠檬水,萬喜風味美式檸檬水,만키 스타일 아메리칸 레모네이드,อเมริกันเลมอนเนดสไตล์มังกิ,American Lemonade kiểu Manki,Limonade américaine style Manki,Limonada americana estilo Manki,Limonata americana stile Manki
0,コールドプレスレモンサワー,Cold Press Lemon Sour,冷压柠檬沙瓦,冷壓檸檬沙瓦,콜드 프레스 레몬 사워,โคลด์เพรสเลมอนซาว่า,Sour chanh ép lạnh,Sour citron pressé à froid,Sour de limón prensado en frío,Sour al limone spremuto a freddo
580,生レモンサワー,Fresh Lemon Sour,鲜柠檬沙瓦,鮮檸檬沙瓦,생레몬 사워,เลมอนซาว่าสด,Sour chanh tươi,Sour citron frais,Sour de limón fresco,Sour al limone fresco
580,塩レモンサワー,Salty Lemon Sour,盐柠檬沙瓦,鹽檸檬沙瓦,소금 레몬 사워,เลมอนซาว่ารสเค็ม,Sour chanh muối,Sour citron salé,Sour de limón salado,Sour al limone salato
580,蜂蜜レモンサワー,Honey Lemon Sour,蜂蜜柠檬沙瓦,蜂蜜檸檬沙瓦,꿀 레몬 사워,เลมอนซาว่าน้ำผึ้ง,Sour chanh mật ong,Sour citron miel,Sour de limón y miel,Sour al limone e miele
600,コーヒー焼酎,Coffee Shochu,咖啡烧酒,咖啡燒酒,커피 소주,กาแฟโชจู,Rượu Shochu cà phê,Shochu au café,Shochu de café,Shochu al caffè
600,万喜秘蔵の酒,Manki's Secret Sake,万喜秘藏之酒,萬喜秘藏之酒,만키 비장의 술,เหล้าสูตรลับมังกิ,Rượu bí truyền Manki,Saké secret de Manki,Sake secreto de Manki,Sake segreto di Manki
600,ガリガリくんサワー,Gari-Gari Kun Sour (Soda Popsicle Sour),嘎力嘎力君沙瓦 (冰棍),嘎力嘎力君沙瓦 (冰棒),가리가리군 사워 (아이스바),การิการิคุงซาว่า (ไอศกรีมแท่ง),Sour kem đá Gari-Gari Kun,Sour avec glace à l'eau,Sour con polo de soda,Sour con ghiacciolo

#カクテル,Cocktail,鸡尾酒,雞尾酒,칵테일,ค็อกเทล,Cocktail,Cocktail,Cóctel,Cocktail
580,カシスソーダ,Cassis Soda,黑醋栗苏打,黑醋栗蘇打,카시스 소다,คาสซิสโซดา,Soda Cassis,Cassis Soda,Soda de Cassis,Cassis Soda
580,カシスオレンジ,Cassis Orange,黑醋栗橙汁,黑醋栗柳橙,카시스 오렌지,คาสซิสส้ม,Cam Cassis,Cassis Orange,Cassis Naranja,Cassis Arancia
580,カシスウーロン,Cassis Oolong,黑醋栗乌龙茶,黑醋栗烏龍茶,카시스 우롱,คาสซิสอูหลง,Trà Oolong Cassis,Cassis Oolong,Cassis Oolong,Cassis Oolong
580,カシスカルピス,Cassis Calpis,黑醋栗可尔必思,黑醋栗可爾必思,카시스 칼피스,คาสซิสคาลพิส,Calpis Cassis,Cassis Calpis,Cassis Calpis,Cassis Calpis
580,カシスジンジャ,Cassis Ginger,黑醋栗姜汁,黑醋栗薑汁,카시스 진저,คาสซิสจิงเจอร์,Gừng Cassis,Cassis Ginger Ale,Cassis Ginger Ale,Cassis Ginger Ale
580,カシスグレープ,Cassis Grapefruit,黑醋栗西柚,黑醋栗葡萄柚,카시스 자몽,คาสซิสเกรปฟรุต,Bưởi Cassis,Cassis Pamplemousse,Cassis Pomelo,Cassis Pompelmo
580,カシス紅茶,Cassis Tea,黑醋栗红茶,黑醋栗紅茶,카시스 홍차,คาสซิสชา,Trà đen Cassis,Thé au Cassis,Té de Cassis,Tè al Cassis
580,カシスラムネ,Cassis Ramune,黑醋栗弹珠汽水,黑醋栗彈珠汽水,카시스 라무네,คาสซิสรามูเนะ,Ramune Cassis,Ramune Cassis,Ramune Cassis,Ramune Cassis
580,ライチラムネ,Lychee Ramune,荔枝弹珠汽水,荔枝彈珠汽水,리치 라무네,ลิ้นจี่รามูเนะ,Ramune vải,Ramune Litchi,Ramune Lichi,Ramune Litchi
580,ライチソーダ,Lychee Soda,荔枝苏打,荔枝蘇打,리치 소다,ลิ้นจี่โซดา,Soda vải,Soda Litchi,Soda Lichi,Soda Litchi
580,ライチオレンジ,Lychee Orange,荔枝橙汁,荔枝柳橙,리치 오렌지,ลิ้นจี่ส้ม,Cam vải,Orange Litchi,Naranja Lichi,Arancia Litchi
580,ライチウーロン,Lychee Oolong,荔枝乌龙茶,荔枝烏龍茶,리치 우롱,ลิ้นจี่อูหลง,Trà Oolong vải,Oolong Litchi,Oolong Lichi,Oolong Litchi
580,ライチカルピス,Lychee Calpis,荔枝可尔必思,荔枝可爾必思,리치 칼피스,ลิ้นจี่คาลพิส,Calpis vải,Calpis Litchi,Calpis Lichi,Calpis Litchi
580,ライチジンジャ,Lychee Ginger,荔枝姜汁,荔枝薑汁,리치 진저,ลิ้นจี่จิงเจอร์,Gừng vải,Ginger Ale Litchi,Ginger Ale Lichi,Ginger Ale Litchi
580,ライチグレープ,Lychee Grapefruit,荔枝西柚,荔枝葡萄柚,리치 자몽,ลิ้นจี่เกรปฟรุต,Bưởi vải,Pamplemousse Litchi,Pomelo Lichi,Pompelmo Litchi
580,ライチ紅茶,Lychee Tea,荔枝红茶,荔枝紅茶,리치 홍차,ลิ้นจี่ชา,Trà đen vải,Thé au Litchi,Té de Lichi,Tè al Litchi
580,ピーチソーダ,Peach Soda,桃子苏打,桃子蘇打,피치 소다,พีชโซดา,Soda đào,Soda Pêche,Soda de Melocotón,Soda alla Pesca
580,ピーチオレンジ,Peach Orange,桃子橙汁,桃子柳橙,피치 오렌지,พีชส้ม,Cam đào,Orange Pêche,Naranja Melocotón,Arancia Pesca
580,ピーチウーロン,Peach Oolong,桃子乌龙茶,桃子烏龍茶,피치 우롱,พีชอูหลง,Trà Oolong đào,Oolong Pêche,Oolong Melocotón,Oolong Pesca
580,ピーチカルピス,Peach Calpis,桃子可尔必思,桃子可爾必思,피치 칼피스,พีชคาลพิส,Calpis đào,Calpis Pêche,Calpis Melocotón,Calpis Pesca
580,ピーチジンジャ,Peach Ginger,桃子姜汁,桃子薑汁,피치 진저,พีชจิงเจอร์,Gừng đào,Ginger Ale Pêche,Ginger Ale Melocotón,Ginger Ale Pesca
580,ピーチグレープ,Peach Grapefruit,桃子西柚,桃子葡萄柚,피치 자몽,พีชเกรปฟรุต,Bưởi đào,Pamplemousse Pêche,Pomelo Melocotón,Pompelmo Pesca
580,ピーチ紅茶,Peach Tea,桃子红茶,桃子紅茶,피치 홍차,พีชชา,Trà đen đào,Thé Pêche,Té Melocotón,Tè alla Pesca
580,ピーチラムネ,Peach Ramune,桃子弹珠汽水,桃子彈珠汽水,피치 라무네,พีชรามูเนะ,Ramune đào,Ramune Pêche,Ramune Melocotón,Ramune Pesca
580,あんずソーダ,Apricot Soda,杏子苏打,杏子蘇打,살구 소다,แอพริคอตโซดา,Soda mơ,Soda Abricot,Soda de Albaricoque,Soda all'Albicocca
580,あんずオレンジ,Apricot Orange,杏子橙汁,杏子柳橙,살구 오렌지,แอพริคอตส้ม,Cam mơ,Orange Abricot,Naranja Albaricoque,Arancia Albicocca
580,あんずウーロン,Apricot Oolong,杏子乌龙茶,杏子烏龍茶,살구 우롱,แอพริคอตอูหลง,Trà Oolong mơ,Oolong Abricot,Oolong Albaricoque,Oolong Albicocca
580,あんずカルピス,Apricot Calpis,杏子可尔必思,杏子可爾必思,살구 칼피스,แอพริคอตคาลพิส,Calpis mơ,Calpis Abricot,Calpis Albaricoque,Calpis Albicocca
580,あんずジンジャ,Apricot Ginger,杏子姜汁,杏子薑汁,살구 진저,แอพริคอตจิงเจอร์,Gừng mơ,Ginger Ale Abricot,Ginger Ale Albaricoque,Ginger Ale Albicocca
580,あんずグレープ,Apricot Grapefruit,杏子西柚,杏子葡萄柚,살구 자몽,แอพริคอตเกรปฟรุต,Bưởi mơ,Pamplemousse Abricot,Pomelo Albaricoque,Pompelmo Albicocca
580,あんず紅茶,Apricot Tea,杏子红茶,杏子紅茶,살구 홍차,แอพริคอตชา,Trà đen mơ,Thé Abricot,Té Albaricoque,Tè all'Albicocca
580,あんずラムネ,Apricot Ramune,杏子弹珠汽水,杏子彈珠汽水,살구 라무네,แอพริคอตรามูเนะ,Ramune mơ,Ramune Abricot,Ramune Albaricoque,Ramune Albicocca
580,ディーゼル,Diesel (Beer & Coke),柴油 (啤酒加可乐),柴油 (啤酒加可樂),디젤,ดีเซล,Diesel,Diesel,Diesel,Diesel
580,シャンディガフ,Shandy Gaff (Beer & Ginger Ale),香迪加夫,香迪加夫,샹디가프,แชนดี้กาฟ,Shandy Gaff,Panaché (Shandy Gaff),Shandy Gaff,Shandy Gaff
580,初恋ビール,First Love Beer (Beer & Calpis),初恋啤酒,初戀啤酒,첫사랑 맥주,เบียร์รักแรก,Bia mối tình đầu,Bière Premier Amour,Cerveza Primer Amor,Birra Primo Amore
580,レッドアイ,Red Eye (Beer & Tomato Juice),红眼,紅眼,레드 아이,เรดอาย,Red Eye,Red Eye,Red Eye,Red Eye

#ビール・ホッピー,Beer / Hoppy,啤酒 / Hoppy,啤酒 / Hoppy,맥주 / 호피,เบียร์ / ฮอปปี้,Bia / Hoppy,Bière / Hoppy,Cerveza / Hoppy,Birra / Hoppy
590,ハートランド,Heartland Beer,Heartland 啤酒,Heartland 啤酒,하트랜드 맥주,เบียร์ฮาร์ทแลนด์,Bia Heartland,Bière Heartland,Cerveza Heartland,Birra Heartland
620,ドラフトギネス,Draft Guinness,吉尼斯黑啤,健力士黑啤,드래프트 기네스,เบียร์กินเนสส์สด,Bia Guinness tươi,Guinness pression,Guinness de barril,Guinness alla spina
790,赤星,Sapporo Lager "Akaboshi",札幌赤星啤酒,札幌赤星啤酒,삿포로 아카보시,เบียร์ซัปโปโร อาคาโบชิ,Bia Sapporo Akaboshi,Bière Sapporo Akaboshi,Cerveza Sapporo Akaboshi,Birra Sapporo Akaboshi
790,アサヒスーパードライ,Asahi Super Dry,朝日超爽啤酒,朝日超爽啤酒,아사히 슈퍼 드라이,อาซาฮี ซุปเปอร์ ดราย,Bia Asahi Super Dry,Asahi Super Dry,Asahi Super Dry,Asahi Super Dry
790,一番絞り,Kirin Ichiban Shibori,麒麟一番榨啤酒,麒麟一番榨啤酒,기린 이치반 시보리,คิริน อิชิบัน,Bia Kirin Ichiban,Kirin Ichiban,Kirin Ichiban,Kirin Ichiban
490,オールフリー,Suntory All-Free (Non-Alcoholic),三得利无醇啤酒,三得利無醇啤酒,산토리 올 프리 (무알콜),ซันโทรี่ ออลฟรี,Bia không cồn All-Free,All-Free (Sans alcool),All-Free (Sin alcohol),All-Free (Analcolica)
550,ホッピーセット,Hoppy Set (Beer-flavored drink + Shochu),Hoppy 套餐,Hoppy 套餐,호피 세트,ชุดฮอปปี้,Set Hoppy,Set Hoppy,Set Hoppy,Set Hoppy
280,ホッピー外,Hoppy (Mixer only),Hoppy (外),Hoppy (外),호피 (음료만),ฮอปปี้ (เฉพาะน้ำ),Hoppy (Chỉ nước),Hoppy (Boisson),Hoppy (Bebida),Hoppy (Bevanda)
250,中,Naka (Shochu Refill),Hoppy (中 - 烧酒),Hoppy (中 - 燒酒),나카 (소주 리필),นากะ (เติมโชจู),Naka (Thêm rượu),Naka (Recharge shochu),Naka (Relleno shochu),Naka (Ricarica shochu)

#梅酒・日本酒,Plum Wine / Sake,梅酒 / 清酒,梅酒 / 清酒,매실주 / 사케,เหล้าบ๊วย / สาเก,Rượu mơ / Sake,Vin de prune / Saké,Vino de ciruela / Sake,Vino di prugna / Sake
650,焙煎樽仕込梅酒,Roasted Barrel-Aged Umeshu,焙煎桶酿梅酒,焙煎桶釀梅酒,배전통 숙성 매실주,เหล้าบ๊วยถังไม้,Rượu mơ ủ thùng gỗ,Umeshu vieilli en fût,Umeshu envejecido en barril,Umeshu invecchiato in botte
580,梅酒,Umeshu (Plum Wine),梅酒,梅酒,매실주,เหล้าบ๊วย,Rượu mơ,Vin de prune (Umeshu),Vino de ciruela,Vino di prugna
650,ハチミツ梅酒,Honey Umeshu,蜂蜜梅酒,蜂蜜梅酒,꿀 매실주,เหล้าบ๊วยน้ำผึ้ง,Rượu mơ mật ong,Umeshu au miel,Umeshu con miel,Umeshu al miele
650,鳳凰美田梅酒,Houou Biden Umeshu,凤凰美田梅酒,鳳凰美田梅酒,호오비덴 매실주,เหล้าบ๊วยโฮโอ บิเดน,Rượu mơ Houou Biden,Umeshu Houou Biden,Umeshu Houou Biden,Umeshu Houou Biden
580,シンルチュウ,Xing Lu Chu (Apricot Liqueur),杏露酒,杏露酒,살구주 (신루츄),เหล้าแอปริคอต,Rượu mơ Xing Lu Chu,Liqueur d'abricot,Licor de albaricoque,Liquore all'albicocca
580,ライキチュウ,Lai Chi Chu (Lychee Liqueur),荔枝酒,荔枝酒,라이치주,เหล้าลิ้นจี่,Rượu vải,Liqueur de litchi,Licor de lichi,Liquore al litchi
880,ど辛山本,Dokara Yamamoto (Sake),超辣山本 (清酒),超辣山本 (清酒),도카라 야마모토,สาเก โดคาระ ยามาโมโตะ,Sake Dokara Yamamoto,Saké Dokara Yamamoto,Sake Dokara Yamamoto,Sake Dokara Yamamoto
880,玉乃光94,Tamanohikari 94 (Sake),玉乃光94,玉乃光94,타마노히카리 94,สาเก ทามาโนฮิคาริ,Sake Tamanohikari 94,Saké Tamanohikari 94,Sake Tamanohikari 94,Sake Tamanohikari 94
880,伯楽星,Hakurakusei (Sake),伯乐星,伯樂星,하쿠라쿠세이,สาเก ฮาคุราคุเซ,Sake Hakurakusei,Saké Hakurakusei,Sake Hakurakusei,Sake Hakurakusei
880,大七,Daishichi (Sake),大七,大七,다이시치,สาเก ไดชิชิ,Sake Daishichi,Saké Daishichi,Sake Daishichi,Sake Daishichi
800,九頭龍,Kuzuryu (Sake),九头龙,九頭龍,쿠즈류,สาเก คุซุริว,Sake Kuzuryu,Saké Kuzuryu,Sake Kuzuryu,Sake Kuzuryu
900,鳳凰美田,Houou Biden (Sake),凤凰美田,鳳凰美田,호오비덴,สาเก โฮโอ บิเดน,Sake Houou Biden,Saké Houou Biden,Sake Houou Biden,Sake Houou Biden
1300,花陽浴,Hanaabi (Sake),花阳浴,花陽浴,하나아비,สาเก ฮานาอาบิ,Sake Hanaabi,Saké Hanaabi,Sake Hanaabi,Sake Hanaabi
1300,雅楽代,Utashiro (Sake),雅乐代,雅樂代,우타시로,สาเก อุตาชิโระ,Sake Utashiro,Saké Utashiro,Sake Utashiro,Sake Utashiro
1300,醸し人九平次,Kamoshibito Kuheiji (Sake),酿人九平次,釀人九平次,카모시비토 쿠헤이지,สาเก คาโมชิบิโตะ คุเฮจิ,Sake Kamoshibito Kuheiji,Saké Kamoshibito Kuheiji,Sake Kamoshibito Kuheiji,Sake Kamoshibito Kuheiji
1600,十四代,Juyondai (Sake),十四代,十四代,쥬욘다이,สาเก จู욘ได,Sake Juyondai,Saké Juyondai,Sake Juyondai,Sake Juyondai
1300,農口尚彦研究所,Noguchi Naohiko Institute (Sake),农口尚彦研究所,農口尚彥研究所,노구치 나오히코 연구소,สาเก โ노กุจิ นาโอฮิโกะ,Sake Noguchi Naohiko,Saké Noguchi Naohiko,Sake Noguchi Naohiko,Sake Noguchi Naohiko
1500,飛露喜,Hiroki (Sake),飞露喜,飛露喜,히로키,สาเก ฮิโรกิ,Sake Hiroki,Saké Hiroki,Sake Hiroki,Sake Hiroki

#焼酎,Shochu,烧酒,燒酒,소주,โชจู,Shochu,Shochu,Shochu,Shochu
500,二階堂,Nikaido (Barley Shochu),二阶堂 (麦),二階堂 (麥),니카이도,โชจู นิไคโด,Shochu Nikaido,Shochu Nikaido,Shochu Nikaido,Shochu Nikaido
500,兼八,Kanehachi (Barley Shochu),兼八 (麦),兼八 (麥),카네하치,โชจู คาเนฮาชิ,Shochu Kanehachi,Shochu Kanehachi,Shochu Kanehachi,Shochu Kanehachi
500,自然麦,Jinenmugi (Barley Shochu),自然麦 (麦),自然麥 (麥),지넨무기,โชจู จิเน็นมุกิ,Shochu Jinenmugi,Shochu Jinenmugi,Shochu Jinenmugi,Shochu Jinenmugi
500,中々,Nakanaka (Barley Shochu),中中 (麦),中中 (麥),나카나카,โชจู นากานากะ,Shochu Nakanaka,Shochu Nakanaka,Shochu Nakanaka,Shochu Nakanaka
500,佐藤麦,Sato Mugi (Barley Shochu),佐藤麦 (麦),佐藤麥 (麥),사토 무기,โชจู ซาโต้ มุกิ,Shochu Sato Mugi,Shochu Sato Mugi,Shochu Sato Mugi,Shochu Sato Mugi
500,佐藤黒,Sato Kuro (Potato Shochu),佐藤黑 (芋),佐藤黑 (芋),사토 쿠로,โชจู ซาโต้ คุโระ,Shochu Sato Kuro,Shochu Sato Kuro,Shochu Sato Kuro,Shochu Sato Kuro
500,川越,Kawagoe (Potato Shochu),川越 (芋),川越 (芋),카와고에,โชจู คาวาโกเอะ,Shochu Kawagoe,Shochu Kawagoe,Shochu Kawagoe,Shochu Kawagoe
500,明るい農村,Akarui Nouson (Potato Shochu),明亮农村 (芋),明亮農村 (芋),아카루이 노손,โชจู อาคารุอิ โนซอน,Shochu Akarui Nouson,Shochu Akarui Nouson,Shochu Akarui Nouson,Shochu Akarui Nouson
500,萬膳,Manzen (Potato Shochu),万膳 (芋),萬膳 (芋),만젠,โชจู มันเซ็น,Shochu Manzen,Shochu Manzen,Shochu Manzen,Shochu Manzen
500,佐藤白,Sato Shiro (Potato Shochu),佐藤白 (芋),佐藤白 (芋),사토 시로,โชจู ซาโต้ ชิโร่,Shochu Sato Shiro,Shochu Sato Shiro,Shochu Sato Shiro,Shochu Sato Shiro
500,富乃宝山,Tomino Hozan (Potato Shochu),富乃宝山 (芋),富乃寶山 (芋),토미노 호잔,โชจู โทมิโนะ โฮซัง,Shochu Tomino Hozan,Shochu Tomino Hozan,Shochu Tomino Hozan,Shochu Tomino Hozan
500,白波,Shiranami (Potato Shochu),白波 (芋),白波 (芋),시라나미,โชจู ชิรานามิ,Shochu Shiranami,Shochu Shiranami,Shochu Shiranami,Shochu Shiranami
500,日南娘,Hinamusume (Potato Shochu),日南娘 (芋),日南娘 (芋),히나무스메,โชจู ฮินามุสึเมะ,Shochu Hinamusume,Shochu Hinamusume,Shochu Hinamusume,Shochu Hinamusume
500,三岳,Mitake (Potato Shochu),三岳 (芋),三岳 (芋),미타케,โชจู มิตาเกะ,Shochu Mitake,Shochu Mitake,Shochu Mitake,Shochu Mitake
500,山猪,Yamajishi (Potato Shochu),山猪 (芋),山豬 (芋),야마지시,โชจู ยามาจิชิ,Shochu Yamajishi,Shochu Yamajishi,Shochu Yamajishi,Shochu Yamajishi
500,鰐塚,Wanizuka (Potato Shochu),鳄冢 (芋),鱷塚 (芋),와니즈카,โชจู วานิซุกะ,Shochu Wanizuka,Shochu Wanizuka,Shochu Wanizuka,Shochu Wanizuka
500,赤霧島,Akakirishima (Potato Shochu),赤雾岛 (芋),赤霧島 (芋),아카키리시마,โชจู อาคาคิริชิมะ,Shochu Akakirishima,Shochu Akakirishima,Shochu Akakirishima,Shochu Akakirishima
500,幻の露,Maboroshi no Tsuyu (Potato Shochu),幻之露 (芋),幻之露 (芋),마보로시노 츠유,โชจู มาโบโรชิ โนะ สึยุ,Shochu Maboroshi no Tsuyu,Shochu Maboroshi no Tsuyu,Shochu Maboroshi no Tsuyu,Shochu Maboroshi no Tsuyu
500,田倉,Takura (Potato Shochu),田仓 (芋),田倉 (芋),타쿠라,โชจู ทาคุระ,Shochu Takura,Shochu Takura,Shochu Takura,Shochu Takura
500,よろしく千萬,Yoroshiku Senman (Rice Shochu),宜有千万 (米),宜有千萬 (米),요로시쿠 센만,โชจู โยโรชิคุ เซ็นมัน,Shochu Yoroshiku Senman,Shochu Yoroshiku Senman,Shochu Yoroshiku Senman,Shochu Yoroshiku Senman
500,山せみ,Yamasemi (Rice Shochu),山翡翠 (米),山翡翠 (米),야마세미,โชจู ยามาเซมิ,Shochu Yamasemi,Shochu Yamasemi,Shochu Yamasemi,Shochu Yamasemi
500,朝日,Asahi (Brown Sugar Shochu),朝日 (黑糖),朝日 (黑糖),아사히,โชจู อาซาฮี (น้ำตาลทรายแดง),Shochu Asahi,Shochu Asahi,Shochu Asahi,Shochu Asahi
500,まんこい,Mankoi (Brown Sugar Shochu),Mankoi (黑糖),Mankoi (黑糖),만코이,โชจู มันโคอิ,Shochu Mankoi,Shochu Mankoi,Shochu Mankoi,Shochu Mankoi
500,鬼火,Onibi (Roasted Potato Shochu),鬼火 (烤芋),鬼火 (烤芋),오니비,โชจู โอนิบิ,Shochu Onibi,Shochu Onibi,Shochu Onibi,Shochu Onibi
500,黒瀬,Kurose (Roasted Potato Shochu),黑濑 (烤芋),黑瀨 (烤芋),쿠로세,โชจู คุโรเสะ,Shochu Kurose,Shochu Kurose,Shochu Kurose,Shochu Kurose
500,ちらんtea酎,Chiran Tea Chu (Tea Shochu),知览茶烧酒,知覽茶燒酒,치란 티 츄,โชจูชา จิรัน,Shochu Trà Chiran,Shochu Thé Chiran,Shochu Té Chiran,Shochu Tè Chiran
500,鍛高譚,Tantakatan (Shiso Shochu),锻炼高谭 (紫苏),鍛鍊高譚 (紫蘇),탄타카탄,โชจู ทันตากะตัน,Shochu Tantakatan,Shochu Tantakatan,Shochu Tantakatan,Shochu Tantakatan
500,黒胡麻,Kurogoma (Black Sesame Shochu),黑芝麻烧酒,黑芝麻燒酒,쿠로고마 (검은깨),โชจูงาดำ,Shochu Mè đen,Shochu Sésame noir,Shochu Sésamo negro,Shochu Sesamo nero
500,春雨カリ,Harusame Kari (Awamori),春雨Kari (泡盛),春雨Kari (泡盛),하루사메 카리,อาวาโมริ ฮารุซาเมะ คาริ,Awamori Harusame Kari,Awamori Harusame Kari,Awamori Harusame Kari,Awamori Harusame Kari
800,神秘の島,Shinpi no Shima (Shochu),神秘之岛,神秘之島,신비의 섬,โชจู ชินปิ โนะ ชิมะ,Shochu Shinpi no Shima,Shochu Shinpi no Shima,Shochu Shinpi no Shima,Shochu Shinpi no Shima
800,魔王,Mao (Potato Shochu),魔王 (芋),魔王 (芋),마오,โชจู มาโอ,Shochu Mao,Shochu Mao,Shochu Mao,Shochu Mao
800,村尾,Murao (Potato Shochu),村尾 (芋),村尾 (芋),무라오,โชจู มุราโอะ,Shochu Murao,Shochu Murao,Shochu Murao,Shochu Murao
1000,森伊蔵,Moriizo (Potato Shochu),森伊藏 (芋),森伊藏 (芋),모리이조,โชจู โมริอิโซ,Shochu Moriizo,Shochu Moriizo,Shochu Moriizo,Shochu Moriizo
1000,農口,Noguchi (Sake),农口 (清酒),農口 (清酒),노구치,สาเก โนกุจิ,Sake Noguchi,Saké Noguchi,Sake Noguchi,Sake Noguchi
1000,十四代乙焼酎,Juyondai Otsu Shochu,十四代乙烧酒,十四代乙燒酒,쥬욘다이 오츠 쇼추,โชจู จู욘ได โอตสึ,Shochu Juyondai Otsu,Shochu Juyondai Otsu,Shochu Juyondai Otsu,Shochu Juyondai Otsu

#ボトル各種,Bottle Selection,瓶装烧酒,瓶裝燒酒,보틀,ขวด,Chai,Bouteille,Botella,Bottiglia
3800,自然麦ボトル,Jinenmugi Bottle,自然麦 (瓶),自然麥 (瓶),지넨무기 (보틀),โชจู จิเน็นมุกิ (ขวด),Shochu Jinenmugi (Chai),Shochu Jinenmugi (Bouteille),Shochu Jinenmugi (Botella),Shochu Jinenmugi (Bottiglia)
3800,宜しく千萬ボトル,Yoroshiku Senman Bottle,宜有千万 (瓶),宜有千萬 (瓶),요로시쿠 센만 (보틀),โชจู โยโรชิคุ เซ็นมัน (ขวด),Shochu Yoroshiku Senman (Chai),Shochu Yoroshiku Senman (Bouteille),Shochu Yoroshiku Senman (Botella),Shochu Yoroshiku Senman (Bottiglia)
3800,幻の露ボトル,Maboroshi no Tsuyu Bottle,幻之露 (瓶),幻之露 (瓶),마보로시노 츠유 (보틀),โชจู มาโบโรชิ โนะ สึยุ (ขวด),Shochu Maboroshi no Tsuyu (Chai),Shochu Maboroshi no Tsuyu (Bouteille),Shochu Maboroshi no Tsuyu (Botella),Shochu Maboroshi no Tsuyu (Bottiglia)
3800,富乃宝山ボトル,Tomino Hozan Bottle,富乃宝山 (瓶),富乃寶山 (瓶),토미노 호잔 (보틀),โชจู โทมิโนะ โฮซัง (ขวด),Shochu Tomino Hozan (Chai),Shochu Tomino Hozan (Bouteille),Shochu Tomino Hozan (Botella),Shochu Tomino Hozan (Bottiglia)
3800,吉兆宝山ボトル,Kitcho Hozan Bottle,吉兆宝山 (瓶),吉兆寶山 (瓶),킷쵸 호잔 (보틀),โชจู คิตโช โฮซัง (ขวด),Shochu Kitcho Hozan (Chai),Shochu Kitcho Hozan (Bouteille),Shochu Kitcho Hozan (Botella),Shochu Kitcho Hozan (Bottiglia)
3800,明るい農村ボトル,Akarui Nouson Bottle,明亮农村 (瓶),明亮農村 (瓶),아카루이 노손 (보틀),โชจู อาคารุอิ โนซอน (ขวด),Shochu Akarui Nouson (Chai),Shochu Akarui Nouson (Bouteille),Shochu Akarui Nouson (Botella),Shochu Akarui Nouson (Bottiglia)

#ソフトドリンク,Soft Drinks,软饮料,軟飲料,소프트 드링크,เครื่องดื่มไม่มีแอลกอฮอล์,Nước ngọt,Boissons gazeuses,Bebidas sin alcohol,Bevande analcoliche
350,ウーロン茶,Oolong Tea,乌龙茶,烏龍茶,우롱차,ชาอูหลง,Trà Oolong,Thé Oolong,Té Oolong,Tè Oolong
350,オレンジジュース,Orange Juice,橙汁,柳橙汁,오렌지 주스,น้ำส้ม,Nước cam,Jus d'orange,Zumo de naranja,Succo d'arancia
350,生茶,Namacha (Green Tea),生茶 (绿茶),生茶 (綠茶),나마차 (녹차),ชาเขียว,Trà xanh,Thé vert,Té verde,Tè verde
350,ジンジャーエール,Ginger Ale,姜汁汽水,薑汁汽水,진저에일,จิงเจอร์เอล,Ginger Ale,Ginger Ale,Ginger Ale,Ginger Ale
350,ジャスミン茶,Jasmine Tea,茉莉花茶,茉莉花茶,자스민차,ชามะลิ,Trà nhài,Thé au jasmin,Té de jazmín,Tè al gelsomino
350,コーラ,Coca-Cola,可乐,可樂,콜라,โคคาโคล่า,Coca-Cola,Coca,Cola,Cola
350,午後の紅茶,Afternoon Tea (Black Tea),午后红茶,午後紅茶,오후의 홍차,ชานม/ชาดำ,Trà chiều,Thé noir,Té negro,Tè nero
400,ラムネ,Ramune (Soda),弹珠汽水,彈珠汽水,라무네,รามูเนะ,Ramune,Ramune,Ramune,Ramune
400,生グレープフルーツ,Fresh Grapefruit Juice,鲜榨西柚汁,鮮榨葡萄柚汁,생자몽 주스,น้ำเกรปฟรุตสด,Nước bưởi tươi,Jus de pamplemousse frais,Zumo de pomelo fresco,Succo di pompelmo fresco
400,ゆず茶,Yuzu Tea,柚子茶,柚子茶,유자차,ชายูซุ,Trà Yuzu,Thé au Yuzu,Té de Yuzu,Tè allo Yuzu
400,自家製はちみつレモン,Homemade Honey Lemon,自制蜂蜜柠檬,自製蜂蜜檸檬,수제 꿀 레몬,น้ำผึ้งมะนาวโฮมเมด,Chanh mật ong nhà làm,Citron au miel maison,Miel con limón casero,Miele e limone fatto in casa
400,コールドプレスレモネード,Cold Press Lemonade,冷压柠檬水,冷壓檸檬水,콜드 프레스 레모네이드,โคลด์เพรสเลมอนเนด,Nước chanh ép lạnh,Limonade pressée à froid,Limonada prensada en frío,Limonata spremuta a freddo
`;

// =========================================
// 初期化・パース処理
// =========================================

function init() {
    createLangButtons();
    if(rawData.trim().length > 0) {
        renderMenu();
        updateUiText(currentLang);
    }
}

// 言語ボタン生成
function createLangButtons() {
    const container = document.getElementById('lang-buttons');
    langMap.forEach((lang) => {
        const btn = document.createElement('button');
        btn.textContent = lang.label;
        btn.onclick = () => switchLang(lang.code);
        btn.id = `btn-${lang.code}`;
        // デフォルトで日本語をアクティブに
        if (lang.code === currentLang) btn.classList.add('active');
        container.appendChild(btn);
    });
}

// CSVデータパース処理
function parseMenuData(text) {
    const lines = text.split('\n');
    const menu = [];
    
    let currentCategory = {};
    // カテゴリ初期化
    langMap.forEach(l => { currentCategory[l.code] = "Others"; });

    lines.forEach((line, lineIndex) => {
        line = line.trim();
        if (!line) return;

        const parts = line.split(',');

        // カテゴリ行 (#ja,en,zh...)
        if (line.startsWith('#')) {
            parts[0] = parts[0].substring(1); // #を除去
            
            langMap.forEach((lang, index) => {
                currentCategory[lang.code] = parts[index] || parts[0]; 
            });
            
            menu.push({ type: 'header', names: {...currentCategory} });
        } else {
            // 商品行
            const item = { 
                id: lineIndex, 
                type: 'item', 
                price: parts[0], 
                names: {} 
            };
            
            langMap.forEach((lang, index) => {
                item.names[lang.code] = parts[index + 1] || parts[1];
            });
            
            menu.push(item);
        }
    });
    return menu;
}

// =========================================
// 描画処理
// =========================================

function renderMenu() {
    const container = document.getElementById('menu-container');
    container.innerHTML = ''; 
    const menuList = parseMenuData(rawData);

    menuList.forEach(item => {
        if (item.type === 'header') {
            const header = document.createElement('div');
            header.className = 'category-header';
            header.textContent = item.names[currentLang] || item.names['ja'];
            container.appendChild(header);
        } else {
            const card = document.createElement('div');
            card.className = 'menu-item';
            
            // クリックでカート追加
            card.onclick = () => addToCart(item);

            const displayName = item.names[currentLang] || item.names['ja'];
            let displayPrice = `¥${item.price}`;
            if (item.price === '0') displayPrice = 'Ask';

            card.innerHTML = `
                <div class="item-name">${displayName}</div>
                <div class="item-price">${displayPrice}</div>
            `;
            container.appendChild(card);
        }
    });
}

// UIテキスト更新（ここが今回追加したキモ）
function updateUiText(lang) {
    const texts = uiTranslations[lang] || uiTranslations['ja'];
    
    // 注文ボタンのテキスト（アイコン + 数値 + テキスト）
    const btn = document.getElementById('view-order-btn');
    const count = document.getElementById('order-count').textContent;
    btn.innerHTML = `<span id="order-count">${count}</span> ${texts.btnLabel}`;
    
    // モーダル内のテキスト
    document.querySelector('.modal-header h2').textContent = texts.title;
    document.querySelector('.modal-note').innerHTML = texts.note + "<br><span style='font-size:0.8em; color:#888;'>スタッフにこの画面を見せてください</span>"; 
    // ※日本人スタッフ向けに日本語も小さく残しておくのが親切
    
    document.querySelector('.clear-btn').textContent = texts.clear;
}

// 言語切り替え
function switchLang(lang) {
    currentLang = lang;
    
    // ボタンのアクティブ切り替え
    document.querySelectorAll('.lang-switcher button').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.getElementById(`btn-${lang}`);
    if(activeBtn) activeBtn.classList.add('active');

    // メニュー再描画
    renderMenu();
    // UIテキスト更新
    updateUiText(lang);
    
    // カートが開いていれば再描画（現在言語名を更新するため）
    if(!document.getElementById('cart-modal').classList.contains('hidden')){
        renderCartItems();
    }
}

// =========================================
// カート・注文ロジック
// =========================================

// カートに追加（重複チェック付き）
function addToCart(item) {
    // 既にカートにあるか探す
    const existingItem = cart.find(i => i.id === item.id);

    if (existingItem) {
        // あれば数量を増やす
        existingItem.count++;
    } else {
        // なければ新しく追加（countプロパティを付与）
        cart.push({ ...item, count: 1 });
    }
    
    updateCartButton();
    // 振動フィードバック（対応ブラウザのみ）
    if(navigator.vibrate) navigator.vibrate(50);
}

// 数量を変更する (+/-)
function changeQuantity(index, delta) {
    const item = cart[index];
    item.count += delta;

    if (item.count <= 0) {
        // 0以下になったら確認してから削除
        const texts = uiTranslations[currentLang] || uiTranslations['ja'];
        // 削除確認メッセージも簡易的に翻訳（英語/日本語のみに簡略化するか、辞書に追加推奨だが今回はシンプルに）
        if(confirm('Remove this item? / 削除しますか？')){
             cart.splice(index, 1);
        } else {
            item.count = 1; // キャンセルなら1に戻す
        }
    }
    renderCartItems();
    updateCartButton();
}

// カートボタンと合計金額の更新
function updateCartButton() {
    const btn = document.getElementById('view-order-btn');
    const countSpan = document.getElementById('order-count');
    
    // 総数量を計算
    const totalCount = cart.reduce((sum, item) => sum + item.count, 0);
    countSpan.textContent = totalCount;
    
    if (totalCount > 0) {
        btn.classList.remove('hidden');
    } else {
        btn.classList.add('hidden');
    }
    
    // 合計金額計算 (単価 x 数量)
    let totalPrice = 0;
    cart.forEach(item => {
        const price = parseInt(item.price) || 0;
        totalPrice += price * item.count;
    });
    document.getElementById('cart-total-price').textContent = `¥${totalPrice.toLocaleString()}`;
}

// モーダルを開く
function openCart() {
    document.getElementById('cart-modal').classList.remove('hidden');
    renderCartItems();
}

// モーダルを閉じる
function closeCart() {
    document.getElementById('cart-modal').classList.add('hidden');
}

// カート内アイテム描画（数量変更・日本語併記対応版）
function renderCartItems() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';

    cart.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = 'cart-row';
        
        // 現在の言語での名前
        const currentName = item.names[currentLang] || item.names['ja'];
        // 日本語の名前（スタッフ用）
        const jaName = item.names['ja'];
        
        // 小計
        const subtotal = (parseInt(item.price) || 0) * item.count;

        row.innerHTML = `
            <div class="cart-names">
                <span class="cart-name-ja">${jaName}</span>
                <span class="cart-name-main">${currentName}</span>
            </div>
            
            <div class="cart-controls">
                <div class="quantity-control">
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <span>${item.count}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>
                <div class="cart-price">¥${subtotal.toLocaleString()}</div>
            </div>
        `;
        container.appendChild(row);
    });
}

function clearCart() {
    const texts = uiTranslations[currentLang] || uiTranslations['ja'];
    if(confirm('Clear list? / リセットしますか？')) {
        cart = [];
        updateCartButton();
        closeCart();
    }
}

// アプリケーション開始
init();