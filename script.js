// ຂໍ້ມູນສິນຄ້າທັງໝົດ 90 ລາຍການ ຈາກ convenience_store_dataset/products.json
const products = [
  {
    "id": 1,
    "name": "มันฝรั่งแผ่นทอดกรอบ รสซาวครีมและหัวหอม",
    "category": "snacks",
    "brand": "Pringles",
    "size": "42 g",
    "price": 13000,
    "img": "convenience_store_dataset/images/001_pringles.jpg",
    "featured": "bestseller"
  },
  {
    "id": 2,
    "name": "ชีโตส รสอเมริกันชีส",
    "category": "snacks",
    "brand": "Cheetos",
    "size": "64 g",
    "price": 16000,
    "img": "convenience_store_dataset/images/002_cheetos_corn_snack_american.jpg",
    "featured": "popular"
  },
  {
    "id": 3,
    "name": "Lay's Rock Potato Chips Larb Tod Flavor",
    "category": "snacks",
    "brand": "Lay's",
    "size": "1 ชิ้น",
    "price": 19500,
    "img": "convenience_store_dataset/images/003_lay_s_lay_s_rock_potato_chip.jpg",
    "featured": null
  },
  {
    "id": 4,
    "name": "เลย์ รสกระเพรา อบ",
    "category": "snacks",
    "brand": "Lay's",
    "size": "44 g",
    "price": 23000,
    "img": "convenience_store_dataset/images/004_lay_s.jpg",
    "featured": "bestseller"
  },
  {
    "id": 5,
    "name": "ปลาเส้นปรุงรส",
    "category": "snacks",
    "brand": "TARO",
    "size": "38g",
    "price": 26000,
    "img": "convenience_store_dataset/images/005_taro_fish_snack_spicy_flavor.jpg",
    "featured": null
  },
  {
    "id": 6,
    "name": "ช็อกโกแลตลาวาเค้ก",
    "category": "snacks",
    "brand": "7-11",
    "size": "75 g",
    "price": 13000,
    "img": "convenience_store_dataset/images/006_7_11.jpg",
    "featured": null
  },
  {
    "id": 7,
    "name": "Classic Potato Chips Salt",
    "category": "snacks",
    "brand": "Lay's",
    "size": "69",
    "price": 16000,
    "img": "convenience_store_dataset/images/007_lay_s_original_flavor_potato.jpg",
    "featured": "bestseller"
  },
  {
    "id": 8,
    "name": "พายไส้สับปะรด",
    "category": "snacks",
    "brand": "EZY BAKE",
    "size": "85 g",
    "price": 19500,
    "img": "convenience_store_dataset/images/008_ezy_bake.jpg",
    "featured": null
  },
  {
    "id": 9,
    "name": "Grilled Salmon w Salt Onigiri",
    "category": "snacks",
    "brand": "Ezygo",
    "size": "1 ชิ้น",
    "price": 23000,
    "img": "convenience_store_dataset/images/009_ezygo_grilled_salmon_w_salt.jpg",
    "featured": null
  },
  {
    "id": 10,
    "name": "ริโคลา ออริจินอล",
    "category": "snacks",
    "brand": "Ricola",
    "size": "175 g",
    "price": 26000,
    "img": "convenience_store_dataset/images/010_ricola.jpg",
    "featured": null
  },
  {
    "id": 11,
    "name": "โปเตโต้ คริปส์ ชีสซี่ ชีส พริงเกิลส์",
    "category": "snacks",
    "brand": "Pringles",
    "size": "134 g",
    "price": 13000,
    "img": "convenience_store_dataset/images/011_pringles_pringles_cheesy_che.jpg",
    "featured": "popular"
  },
  {
    "id": 12,
    "name": "อีซี่เทส แซนวิชครัวซองค์ ใส้กรอกชีส",
    "category": "snacks",
    "brand": "EZY TASTE",
    "size": "109 g",
    "price": 16000,
    "img": "convenience_store_dataset/images/012_ezy_taste.jpg",
    "featured": null
  },
  {
    "id": 13,
    "name": "บัตเตอร์คุกกี้ สูตรเดนมาร์ค",
    "category": "snacks",
    "brand": "imperial",
    "size": "500 g",
    "price": 19500,
    "img": "convenience_store_dataset/images/013_imperial.jpg",
    "featured": null
  },
  {
    "id": 14,
    "name": "Konjac Snack with Original Mala Flavor",
    "category": "snacks",
    "brand": "Muek Groob Brand",
    "size": "28475",
    "price": 23000,
    "img": "convenience_store_dataset/images/014_muek_groob_brand_konjac_snac.jpg",
    "featured": null
  },
  {
    "id": 15,
    "name": "ถั่วลิสงอบเกลือ",
    "category": "snacks",
    "brand": "Tong Garden",
    "size": "80 g",
    "price": 26000,
    "img": "convenience_store_dataset/images/015_tong_garden.jpg",
    "featured": null
  },
  {
    "id": 16,
    "name": "เปี๊ยะไส้เค็ม",
    "category": "snacks",
    "brand": "ทั่วไป",
    "size": "1 ชิ้น",
    "price": 13000,
    "img": "convenience_store_dataset/images/016_item.jpg",
    "featured": null
  },
  {
    "id": 17,
    "name": "ลูกอมคูลลิ่งพีช",
    "category": "snacks",
    "brand": "Playmore",
    "size": "22 g",
    "price": 16000,
    "img": "convenience_store_dataset/images/017_playmore.jpg",
    "featured": "popular"
  },
  {
    "id": 18,
    "name": "พริงเกิลส์ รสซาวครีมและหัวหอม",
    "category": "snacks",
    "brand": "Pringles",
    "size": "107 g",
    "price": 19500,
    "img": "convenience_store_dataset/images/018_pringles_pringles_sour_cream.jpg",
    "featured": null
  },
  {
    "id": 19,
    "name": "ขนมธัญอบกรอบ รสออริจินัล ต้นตำหรับ - 56 g",
    "category": "snacks",
    "brand": "Sunbites",
    "size": "56 g",
    "price": 23000,
    "img": "convenience_store_dataset/images/019_sunbites_56_g.jpg",
    "featured": null
  },
  {
    "id": 20,
    "name": "ปลาสวรรค์ไลท์ รสออริจินอล",
    "category": "snacks",
    "brand": "Taro",
    "size": "22 g",
    "price": 26000,
    "img": "convenience_store_dataset/images/020_taro.jpg",
    "featured": null
  },
  {
    "id": 21,
    "name": "โกโก้ครั้นช์บาร์",
    "category": "snacks",
    "brand": "Nestlé",
    "size": "25g",
    "price": 13000,
    "img": "convenience_store_dataset/images/021_nestl_koko_krunch.jpg",
    "featured": null
  },
  {
    "id": 22,
    "name": "คุกกี้อาร์เซนอล",
    "category": "snacks",
    "brand": "Arsenal",
    "size": "180 g",
    "price": 16000,
    "img": "convenience_store_dataset/images/022_arsenal.jpg",
    "featured": null
  },
  {
    "id": 23,
    "name": "เทรลมิกซ์ กราโนล่า (ธัญพืชอบกรอบ) เดลลี่ มี",
    "category": "snacks",
    "brand": "DAILY ME",
    "size": "250 g",
    "price": 19500,
    "img": "convenience_store_dataset/images/023_daily_me_granola_trail_mixes.jpg",
    "featured": null
  },
  {
    "id": 24,
    "name": "คิทแคทพิ้งก์ไอศกรีม สตอเบอร์รี่ชีสเค้ก",
    "category": "snacks",
    "brand": "KitKat",
    "size": "64 g",
    "price": 23000,
    "img": "convenience_store_dataset/images/024_kitkat.jpg",
    "featured": "bestseller"
  },
  {
    "id": 25,
    "name": "ข้าวตังหน้าหมูหยองพริกเผา",
    "category": "snacks",
    "brand": "Chao sua",
    "size": "100 g",
    "price": 26000,
    "img": "convenience_store_dataset/images/025_chao_sua.jpg",
    "featured": null
  },
  {
    "id": 26,
    "name": "Nestle Pure Life",
    "category": "beverages",
    "brand": "Nestlé",
    "size": "600 mL",
    "price": 10000,
    "img": "convenience_store_dataset/images/026_nestl_nestle_pure_life.jpg",
    "featured": "bestseller"
  },
  {
    "id": 27,
    "name": "Crystal",
    "category": "beverages",
    "brand": "Crystal",
    "size": "1.5L",
    "price": 13000,
    "img": "convenience_store_dataset/images/027_crystal_crystal.jpg",
    "featured": null
  },
  {
    "id": 28,
    "name": "Water",
    "category": "beverages",
    "brand": "Namthip",
    "size": "550ml",
    "price": 16000,
    "img": "convenience_store_dataset/images/028_namthip_water.jpg",
    "featured": null
  },
  {
    "id": 29,
    "name": "ซันชายน์แดรี่ สูตรโปรตีนสูง ช็อกโกแลต",
    "category": "beverages",
    "brand": "Sunshine Dairy",
    "size": "340 mL",
    "price": 19500,
    "img": "convenience_store_dataset/images/029_sunshine_dairy_high_protein.jpg",
    "featured": "popular"
  },
  {
    "id": 30,
    "name": "น้ำดื่มตราคริสตัล600มล",
    "category": "beverages",
    "brand": "Crystal",
    "size": "ุ600ml",
    "price": 23000,
    "img": "convenience_store_dataset/images/030_crystal_eau.jpg",
    "featured": null
  },
  {
    "id": 31,
    "name": "Hooray protein shake รสช็อกโกแลต",
    "category": "beverages",
    "brand": "HooRay!",
    "size": "340 ml",
    "price": 10000,
    "img": "convenience_store_dataset/images/031_hooray_protein_shake.jpg",
    "featured": null
  },
  {
    "id": 32,
    "name": "Singha Drinking Water",
    "category": "beverages",
    "brand": "SINGHA",
    "size": "1.5L",
    "price": 13000,
    "img": "convenience_store_dataset/images/032_singha_drinking_water.jpg",
    "featured": null
  },
  {
    "id": 33,
    "name": "น้ำมะพร้าว",
    "category": "beverages",
    "brand": "Cocomax",
    "size": "350 ml",
    "price": 16000,
    "img": "convenience_store_dataset/images/033_cocomax_cocomax_coconut_wate.jpg",
    "featured": "popular"
  },
  {
    "id": 34,
    "name": "แลคตาซอยสูตรไม่เติมน้ำตาลทราย",
    "category": "beverages",
    "brand": "lactasoy",
    "size": "300 ml",
    "price": 19500,
    "img": "convenience_store_dataset/images/034_lactasoy_lactasoy_unsweetene.jpg",
    "featured": "bestseller"
  },
  {
    "id": 35,
    "name": "โทฟุซัง สูตรโปรตีนสูง รสช็อกโกแลต",
    "category": "beverages",
    "brand": "Tofusan",
    "size": "350 ml",
    "price": 23000,
    "img": "convenience_store_dataset/images/035_tofusan_high_protein_complet.jpg",
    "featured": null
  },
  {
    "id": 36,
    "name": "น้ำผักผลไม้รวมผสมผักใบเขียว 40%",
    "category": "beverages",
    "brand": "Unif",
    "size": "250 ml",
    "price": 10000,
    "img": "convenience_store_dataset/images/036_unif_mixed_green_juice_unif.jpg",
    "featured": null
  },
  {
    "id": 37,
    "name": "โทฟุซัง สูตรโปรตีนสูง รสงาดำ",
    "category": "beverages",
    "brand": "TOFUSAN",
    "size": "350 mL",
    "price": 13000,
    "img": "convenience_store_dataset/images/037_tofusan_black_white_sesame_h.jpg",
    "featured": null
  },
  {
    "id": 38,
    "name": "น้ำดื่มสิงห์",
    "category": "beverages",
    "brand": "NSF",
    "size": "600 ml",
    "price": 16000,
    "img": "convenience_store_dataset/images/038_nsf.jpg",
    "featured": null
  },
  {
    "id": 39,
    "name": "นมอัลมอนด์",
    "category": "beverages",
    "brand": "137 Degrees",
    "size": "1L",
    "price": 19500,
    "img": "convenience_store_dataset/images/039_137_degrees_almond_milk_unsw.jpg",
    "featured": null
  },
  {
    "id": 40,
    "name": "ดีน่าแบล็ค",
    "category": "beverages",
    "brand": "Dutch Mill",
    "size": "230 ml",
    "price": 23000,
    "img": "convenience_store_dataset/images/040_dutch_mill_dna_black_soymilk.jpg",
    "featured": null
  },
  {
    "id": 41,
    "name": "Agua",
    "category": "beverages",
    "brand": "Nestlé",
    "size": "1 ชิ้น",
    "price": 10000,
    "img": "convenience_store_dataset/images/041_nestl_agua.jpg",
    "featured": null
  },
  {
    "id": 42,
    "name": "นมเปรี้ยว บีทาเก้นไลท์",
    "category": "beverages",
    "brand": "betagen",
    "size": "300 ml",
    "price": 13000,
    "img": "convenience_store_dataset/images/042_betagen.jpg",
    "featured": null
  },
  {
    "id": 43,
    "name": "ไมโล พร้อมดื่ม",
    "category": "beverages",
    "brand": "Milo",
    "size": "165 ml",
    "price": 16000,
    "img": "convenience_store_dataset/images/043_milo_milo_uht_milk_chocolate.jpg",
    "featured": "bestseller"
  },
  {
    "id": 44,
    "name": "เบอร์ดี้ โรบัสต้า ซีโร่",
    "category": "beverages",
    "brand": "Ajinomoto",
    "size": "180 ml",
    "price": 19500,
    "img": "convenience_store_dataset/images/044_ajinomoto_birdy_robusta_zero.jpg",
    "featured": null
  },
  {
    "id": 45,
    "name": "เนสวีต้าสูตรดั้งเดิม",
    "category": "beverages",
    "brand": "Nestlé",
    "size": "25 g",
    "price": 23000,
    "img": "convenience_store_dataset/images/045_nestl_oat_meal_drink.jpg",
    "featured": null
  },
  {
    "id": 46,
    "name": "โอ๊ตไซด์ น้ำนมข้าวโอ๊ต รสจืด",
    "category": "beverages",
    "brand": "OATSIDE",
    "size": "1000 ml",
    "price": 10000,
    "img": "convenience_store_dataset/images/046_oatside_12000992_oatside_oat.jpg",
    "featured": "popular"
  },
  {
    "id": 47,
    "name": "ชาไทยพร้อมดื่ม",
    "category": "beverages",
    "brand": "Tiger",
    "size": "250 ml",
    "price": 13000,
    "img": "convenience_store_dataset/images/047_tiger_thai_tea.jpg",
    "featured": null
  },
  {
    "id": 48,
    "name": "Coca-Cola Zero Sugar",
    "category": "beverages",
    "brand": "Coca-Cola",
    "size": "325 mL",
    "price": 16000,
    "img": "convenience_store_dataset/images/048_coca_cola_coca_cola_zero.jpg",
    "featured": "bestseller"
  },
  {
    "id": 49,
    "name": "Soda water",
    "category": "beverages",
    "brand": "Singha",
    "size": "1 ชิ้น",
    "price": 19500,
    "img": "convenience_store_dataset/images/049_singha_soda_water.jpg",
    "featured": null
  },
  {
    "id": 50,
    "name": "ดีน่าสูตรงาดำสองเท่า",
    "category": "beverages",
    "brand": "DNA",
    "size": "180 ml per box",
    "price": 23000,
    "img": "convenience_store_dataset/images/050_dna.jpg",
    "featured": null
  },
  {
    "id": 51,
    "name": "Mama Pork flavored instant noodle",
    "category": "instant_noodles",
    "brand": "MAMA",
    "size": "60 g",
    "price": 4500,
    "img": "convenience_store_dataset/images/051_mama_mama_pork_flavored_inst.jpg",
    "featured": "bestseller"
  },
  {
    "id": 52,
    "name": "Tom Yum Flavour Mama Brand",
    "category": "instant_noodles",
    "brand": "MAMA",
    "size": "60 g",
    "price": 6500,
    "img": "convenience_store_dataset/images/052_mama_tom_yum_flavour_mama_br.jpg",
    "featured": "popular"
  },
  {
    "id": 53,
    "name": "บะหมี่กึ่งสำเร็จรูป รสสไปซี่ชีส - 63 g",
    "category": "instant_noodles",
    "brand": "MAMA",
    "size": "63g",
    "price": 8500,
    "img": "convenience_store_dataset/images/053_mama_63_g.jpg",
    "featured": null
  },
  {
    "id": 54,
    "name": "Yum yum tomyum seafood cream",
    "category": "instant_noodles",
    "brand": "Ajinomoto",
    "size": "60 g",
    "price": 10500,
    "img": "convenience_store_dataset/images/054_ajinomoto_yum_yum_tomyum_sea.jpg",
    "featured": null
  },
  {
    "id": 55,
    "name": "Nissin cup noodles Tom  Yum Shrimp",
    "category": "instant_noodles",
    "brand": "Nissin",
    "size": "77 g",
    "price": 12500,
    "img": "convenience_store_dataset/images/055_nissin_nissin_cup_noodles_to.jpg",
    "featured": "bestseller"
  },
  {
    "id": 56,
    "name": "บะหมี่กึ่งสำเร็จรูป รสหมูสับ",
    "category": "instant_noodles",
    "brand": "มาม่า",
    "size": "60 g",
    "price": 4500,
    "img": "convenience_store_dataset/images/056_item.jpg",
    "featured": null
  },
  {
    "id": 57,
    "name": "ไวไวควิกรสต้มโคล้ง",
    "category": "instant_noodles",
    "brand": "waiwai",
    "size": "60 g per cup",
    "price": 6500,
    "img": "convenience_store_dataset/images/057_waiwai.jpg",
    "featured": null
  },
  {
    "id": 58,
    "name": "มาม่า คัพ รสต้มยำกุ้ง",
    "category": "instant_noodles",
    "brand": "MAMA",
    "size": "42 g, 1 cup",
    "price": 8500,
    "img": "convenience_store_dataset/images/058_mama.jpg",
    "featured": null
  },
  {
    "id": 59,
    "name": "บะหมี่กึ่งสำเร็จรูป รสแกงเขียวหวานไก่",
    "category": "instant_noodles",
    "brand": "MAMA",
    "size": "60 g",
    "price": 10500,
    "img": "convenience_store_dataset/images/059_mama.jpg",
    "featured": null
  },
  {
    "id": 60,
    "name": "ไวไวรสต้มยำสูตรดั้งเดิม",
    "category": "instant_noodles",
    "brand": "waiwai",
    "size": "80 g",
    "price": 12500,
    "img": "convenience_store_dataset/images/060_waiwai.jpg",
    "featured": null
  },
  {
    "id": 61,
    "name": "มาม่าเย็นตาโฟต้มยำหม้อไฟ",
    "category": "instant_noodles",
    "brand": "MAMA",
    "size": "60 g",
    "price": 4500,
    "img": "convenience_store_dataset/images/061_mama.jpg",
    "featured": null
  },
  {
    "id": 62,
    "name": "Spicy Gourmet Noodles",
    "category": "instant_noodles",
    "brand": "indomie",
    "size": "83 g",
    "price": 6500,
    "img": "convenience_store_dataset/images/062_indomie_spicy_gourmet_noodle.jpg",
    "featured": "popular"
  },
  {
    "id": 63,
    "name": "Little kids smiles",
    "category": "essentials",
    "brand": "Colgate",
    "size": "75ml",
    "price": 29000,
    "img": "convenience_store_dataset/images/063_colgate_little_kids_smiles.jpg",
    "featured": null
  },
  {
    "id": 64,
    "name": "Crest Plus",
    "category": "essentials",
    "brand": "Crest",
    "size": "119g",
    "price": 36000,
    "img": "convenience_store_dataset/images/064_crest_crest_plus.jpg",
    "featured": null
  },
  {
    "id": 65,
    "name": "Jordan Tandpasta Milde Fruitsmaak 6-12 Jaar 50 ml",
    "category": "essentials",
    "brand": "Jordan",
    "size": "50 ml",
    "price": 42000,
    "img": "convenience_store_dataset/images/065_jordan_jordan_tandpasta_mild.jpg",
    "featured": null
  },
  {
    "id": 66,
    "name": "Frisk Pust",
    "category": "essentials",
    "brand": "Solidox",
    "size": "1 ชิ้น",
    "price": 49000,
    "img": "convenience_store_dataset/images/066_solidox_frisk_pust.jpg",
    "featured": null
  },
  {
    "id": 67,
    "name": "Colgate Triple Acción Blancura",
    "category": "essentials",
    "brand": "Colgate",
    "size": "1 ชิ้น",
    "price": 55000,
    "img": "convenience_store_dataset/images/067_colgate_colgate_triple_acci.jpg",
    "featured": "bestseller"
  },
  {
    "id": 68,
    "name": "white ON deep clean & white",
    "category": "essentials",
    "brand": "Bielenda",
    "size": "75 ml",
    "price": 29000,
    "img": "convenience_store_dataset/images/068_bielenda_white_on_deep_clean.jpg",
    "featured": null
  },
  {
    "id": 69,
    "name": "Brosse à dents clignotante Enfants 3+",
    "category": "essentials",
    "brand": "Auchan",
    "size": "1 pièce (0.03 kg)",
    "price": 36000,
    "img": "convenience_store_dataset/images/069_auchan_brosse_dents_clignota.jpg",
    "featured": null
  },
  {
    "id": 70,
    "name": "Brosse à dents Classique souple",
    "category": "essentials",
    "brand": "Auchan",
    "size": "4 pièces (0.047 kg)",
    "price": 42000,
    "img": "convenience_store_dataset/images/070_auchan_brosse_dents_classiqu.jpg",
    "featured": null
  },
  {
    "id": 71,
    "name": "Brosse à dents Classique Médium",
    "category": "essentials",
    "brand": "Auchan",
    "size": "4 pièces (0.047 kg)",
    "price": 49000,
    "img": "convenience_store_dataset/images/071_auchan_brosse_dents_classiqu.jpg",
    "featured": null
  },
  {
    "id": 72,
    "name": "Brosse à dents Blancheur Médium",
    "category": "essentials",
    "brand": "Auchan",
    "size": "1 pièce (0.018 kg)",
    "price": 55000,
    "img": "convenience_store_dataset/images/072_auchan_brosse_dents_blancheu.jpg",
    "featured": null
  },
  {
    "id": 73,
    "name": "Brosse à dents Classique souple",
    "category": "essentials",
    "brand": "Auchan",
    "size": "1 pièce (0.011 kg)",
    "price": 29000,
    "img": "convenience_store_dataset/images/073_auchan_brosse_dents_classiqu.jpg",
    "featured": null
  },
  {
    "id": 74,
    "name": "Brosse à dents",
    "category": "essentials",
    "brand": "Auchan",
    "size": "1 pièce (0.014 kg)",
    "price": 36000,
    "img": "convenience_store_dataset/images/074_auchan_brosse_dents.jpg",
    "featured": null
  },
  {
    "id": 75,
    "name": "Brosse à dents Classique Médium",
    "category": "essentials",
    "brand": "Auchan",
    "size": "1 pièce (0.011 kg)",
    "price": 42000,
    "img": "convenience_store_dataset/images/075_auchan_brosse_dents_classiqu.jpg",
    "featured": null
  },
  {
    "id": 76,
    "name": "Brosse à dents sensitive",
    "category": "essentials",
    "brand": "Auchan",
    "size": "1 pièce (0.014 kg)",
    "price": 49000,
    "img": "convenience_store_dataset/images/076_auchan_brosse_dents_sensitiv.jpg",
    "featured": null
  },
  {
    "id": 77,
    "name": "Brosse à dents bambou souple",
    "category": "essentials",
    "brand": "Auchan",
    "size": "1 pièce (0.007 kg)",
    "price": 55000,
    "img": "convenience_store_dataset/images/077_auchan_brosse_dents_bambou_s.jpg",
    "featured": null
  },
  {
    "id": 78,
    "name": "Brosse à dents bambou medium",
    "category": "essentials",
    "brand": "Auchan",
    "size": "1 pièce (0.007 kg)",
    "price": 29000,
    "img": "convenience_store_dataset/images/078_auchan_brosse_dents_bambou_m.jpg",
    "featured": null
  },
  {
    "id": 79,
    "name": "Garnier Fructis Keratin Sleek Shampoo",
    "category": "essentials",
    "brand": "Garnier",
    "size": "200ml",
    "price": 36000,
    "img": "convenience_store_dataset/images/079_garnier_garnier_fructis_kera.jpg",
    "featured": "popular"
  },
  {
    "id": 80,
    "name": "Shampoo & Conditioner Anti-Dandruff",
    "category": "essentials",
    "brand": "Wash & Go",
    "size": "400 ml",
    "price": 42000,
    "img": "convenience_store_dataset/images/080_wash_go_shampoo_conditioner.jpg",
    "featured": null
  },
  {
    "id": 81,
    "name": "Classic",
    "category": "condoms",
    "brand": "Intimy",
    "size": "*28",
    "price": 51500,
    "img": "convenience_store_dataset/images/081_intimy_classic.jpg",
    "featured": null
  },
  {
    "id": 82,
    "name": "Skyn Original Non-Latex Condom",
    "category": "condoms",
    "brand": "SXwell Belgium",
    "size": "40",
    "price": 61000,
    "img": "convenience_store_dataset/images/082_sxwell_belgium_skyn_original.jpg",
    "featured": null
  },
  {
    "id": 83,
    "name": "Not Out",
    "category": "condoms",
    "brand": "Skore",
    "size": "10",
    "price": 71000,
    "img": "convenience_store_dataset/images/083_skore_not_out.jpg",
    "featured": null
  },
  {
    "id": 84,
    "name": "Durex Nude No Latex condooms, 10st",
    "category": "condoms",
    "brand": "Durex",
    "size": "Medisch hulpmiddel - 10 stuks",
    "price": 80500,
    "img": "convenience_store_dataset/images/084_durex_durex_nude_no_latex_co.jpg",
    "featured": null
  },
  {
    "id": 85,
    "name": "Gefühlsecht Ultra",
    "category": "condoms",
    "brand": "Durex",
    "size": "10 Stück",
    "price": 90500,
    "img": "convenience_store_dataset/images/085_durex_gef_hlsecht_ultra.jpg",
    "featured": null
  },
  {
    "id": 86,
    "name": "Lego Speed Champions 77255",
    "category": "toys",
    "brand": "LEGO",
    "size": "1 ชิ้น",
    "price": 84000,
    "img": "convenience_store_dataset/images/086_lego_lego_speed_champions_77.jpg",
    "featured": "popular"
  },
  {
    "id": 87,
    "name": "EVE & WALL•E",
    "category": "toys",
    "brand": "LEGO",
    "size": "155pcs",
    "price": 103500,
    "img": "convenience_store_dataset/images/087_lego_eve_wall_e.jpg",
    "featured": "bestseller"
  },
  {
    "id": 88,
    "name": "Ice Cream Trip with Bluey",
    "category": "toys",
    "brand": "LEGO",
    "size": "1 ชิ้น",
    "price": 123000,
    "img": "convenience_store_dataset/images/088_lego_ice_cream_trip_with_blu.jpg",
    "featured": null
  },
  {
    "id": 89,
    "name": "Monarchs",
    "category": "toys",
    "brand": "Theory11",
    "size": "1 ชิ้น",
    "price": 142500,
    "img": "convenience_store_dataset/images/089_theory11_monarchs.jpg",
    "featured": null
  },
  {
    "id": 90,
    "name": "Cluedo",
    "category": "toys",
    "brand": "Hasbro European Services",
    "size": "1 ชิ้น",
    "price": 162000,
    "img": "convenience_store_dataset/images/090_hasbro_european_services_clu.jpg",
    "featured": null
  }
];

const categories = [
  { key: 'snacks', name: 'ເຂົ້າໜົມ', icon: '🍿', img: 'convenience_store_dataset/images/001_pringles.jpg' },
  { key: 'beverages', name: 'ເຄື່ອງດື່ມ', icon: '🥤', img: 'convenience_store_dataset/images/048_coca_cola_coca_cola_zero.jpg' },
  { key: 'instant_noodles', name: 'ໝີ່ສຳເລັດຮູບ', icon: '🍜', img: 'convenience_store_dataset/images/051_mama_mama_pork_flavored_inst.jpg' },
  { key: 'essentials', name: 'ເຄື່ອງໃຊ້ຈຳເປັນ', icon: '🧴', img: 'convenience_store_dataset/images/067_colgate_colgate_triple_acci.jpg' },
  { key: 'condoms', name: 'ຖົງຢາງອະນາໄມ', icon: '🛡️', img: 'convenience_store_dataset/images/084_durex_durex_nude_no_latex_co.jpg' },
  { key: 'toys', name: 'ເຄື່ອງຫຼິ້ນ', icon: '🧸', img: 'convenience_store_dataset/images/087_lego_eve_wall_e.jpg' }
];

const slider = document.getElementById('slider');
const cartNum = document.getElementById('cart-num');
const lobbyView = document.getElementById('lobby-view');
const categoryView = document.getElementById('category-view');
const categoryGrid = document.getElementById('category-grid');
const categoryProducts = document.getElementById('category-products');
const catTitle = document.getElementById('cat-title');
const catCount = document.getElementById('cat-count');
const catSwitchTabs = document.getElementById('cat-switch-tabs');

let cart = (JSON.parse(localStorage.getItem('cart_mart')) || []).filter(item =>
  products.some(p => p.id === item.id)
);

const modalOverlay = document.getElementById('modal-overlay');
const modalImg = document.getElementById('modal-img');
const modalMeta = document.getElementById('modal-meta');
const modalName = document.getElementById('modal-name');
const modalUnitPrice = document.getElementById('modal-unit-price');
const modalSave = document.getElementById('modal-save');
const modalTiers = document.getElementById('modal-tiers');
const modalQtyInput = document.getElementById('modal-qty-input');
const modalSubtotal = document.getElementById('modal-subtotal');

let currentModalProduct = null;

function roundLak(val) {
  return Math.max(500, Math.round(val / 500) * 500);
}

function formatLak(val) {
  return Math.round(val).toLocaleString() + ' ກີບ';
}

function getWholesaleTiers(basePrice) {
  const tier1 = basePrice;
  const tier2 = roundLak(basePrice * 0.9);
  const tier3 = roundLak(basePrice * 0.85);
  return [
    { min: 1, label: '1 - 5 ຊິ້ນ', price: tier1 },
    { min: 6, label: '6 - 11 ຊິ້ນ', price: tier2 },
    { min: 12, label: '12+ ຊິ້ນ', price: tier3 }
  ];
}

function getUnitPrice(product, qty) {
  const tiers = getWholesaleTiers(product.price);
  if (qty >= 12) return tiers[2].price;
  if (qty >= 6) return tiers[1].price;
  return tiers[0].price;
}

function createCardHTML(p, showBadge) {
  let badgeHTML = '';
  if (showBadge && p.featured === 'bestseller') {
    badgeHTML = '<span class="badge">🔥 ຂາຍດີ</span>';
  } else if (showBadge && p.featured === 'popular') {
    badgeHTML = '<span class="badge">⭐ ຍອດນິຍົມ</span>';
  }

  const wholesale6 = getWholesaleTiers(p.price)[1].price;

  return `
    <div class="card" onclick="openProductModal(${p.id})">
      <div class="pic">
        ${badgeHTML}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="info">
        <h3>${p.name}</h3>
        <p class="spec">${p.brand} · ${p.size}</p>
        <p class="price">${formatLak(p.price)}</p>
        <p class="wholesale-hint">ລາຄາສົ່ງ 6+ ຊິ້ນ: ${formatLak(wholesale6)}</p>
        <button type="button" onclick="event.stopPropagation(); openProductModal(${p.id})">ເລືອກຈຳນວນ / ລາຄາສົ່ງ</button>
      </div>
    </div>
  `;
}

// ສະແດງສິນຄ້າຂາຍດີ ແລະ ຍອດນິຍົມ ໃນໜ້າ Lobby
function showFeatured(filter) {
  slider.innerHTML = '';
  const list = products.filter(p => {
    if (!p.featured) return false;
    if (filter === 'all') return true;
    return p.featured === filter;
  });

  list.forEach(p => {
    slider.innerHTML += createCardHTML(p, true);
  });
  slider.scrollLeft = 0;
}

// ສະແດງກາດໝວດໝູ່ທັງ 6 ໝວດ ໃນໜ້າ Lobby
function renderCategories() {
  categoryGrid.innerHTML = '';
  categories.forEach(cat => {
    const count = products.filter(p => p.category === cat.key).length;
    const btn = document.createElement('button');
    btn.className = 'cat-card';
    btn.innerHTML = `
      <img src="${cat.img}" alt="${cat.name}">
      <div>
        <h3>${cat.icon} ${cat.name}</h3>
        <p>${count} ລາຍການ</p>
      </div>
    `;
    btn.onclick = () => openCategory(cat.key);
    categoryGrid.appendChild(btn);
  });
}

// ເປີດໜ້າສະແດງສິນຄ້າຂອງໝວດໝູ່ທີ່ເລືອກ
function openCategory(catKey) {
  const cat = categories.find(c => c.key === catKey);
  if (!cat) return;

  const list = products.filter(p => p.category === catKey);
  catTitle.innerText = cat.icon + ' ' + cat.name;
  catCount.innerText = 'ທັງໝົດ ' + list.length + ' ລາຍການ';

  catSwitchTabs.innerHTML = '';
  categories.forEach(c => {
    const tabBtn = document.createElement('button');
    tabBtn.innerText = c.icon + ' ' + c.name;
    if (c.key === catKey) tabBtn.className = 'active';
    tabBtn.onclick = () => openCategory(c.key);
    catSwitchTabs.appendChild(tabBtn);
  });

  categoryProducts.innerHTML = '';
  list.forEach(p => {
    categoryProducts.innerHTML += createCardHTML(p, false);
  });

  lobbyView.classList.add('hidden');
  categoryView.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToLobby() {
  categoryView.classList.add('hidden');
  lobbyView.classList.remove('hidden');
}

document.getElementById('back-lobby').onclick = function () {
  backToLobby();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

document.getElementById('logo-home').onclick = function () {
  backToLobby();
};

document.querySelectorAll('.menu a[data-nav="lobby"]').forEach(a => {
  a.addEventListener('click', function () {
    backToLobby();
  });
});

// ໜ້າຕ່າງລາຍລະອຽດສິນຄ້າ + ເລືອກຈຳນວນ + ລາຄາສົ່ງ
function openProductModal(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;
  currentModalProduct = p;

  modalImg.src = p.img;
  modalImg.alt = p.name;
  modalMeta.innerText = p.brand + ' · ' + p.size;
  modalName.innerText = p.name;
  modalQtyInput.value = 1;

  updateModalSummary();
  modalOverlay.classList.add('show');
}

function closeProductModal() {
  modalOverlay.classList.remove('show');
  currentModalProduct = null;
}

function updateModalSummary() {
  if (!currentModalProduct) return;
  let qty = parseInt(modalQtyInput.value, 10);
  if (isNaN(qty) || qty < 1) qty = 1;
  modalQtyInput.value = qty;

  const tiers = getWholesaleTiers(currentModalProduct.price);
  const unitPrice = getUnitPrice(currentModalProduct, qty);
  const subtotal = unitPrice * qty;
  const saved = (currentModalProduct.price - unitPrice) * qty;

  modalUnitPrice.innerText = formatLak(unitPrice) + ' / ຊິ້ນ';
  if (saved > 0) {
    modalSave.innerText = 'ລາຄາສົ່ງ (ປະຢັດ ' + formatLak(saved) + ')';
    modalSave.classList.remove('hidden');
  } else {
    modalSave.innerText = 'ລາຄາປີກ (ຊື້ 6+ ຊິ້ນ ໄດ້ລາຄາສົ່ງ)';
    modalSave.classList.remove('hidden');
  }

  modalTiers.innerHTML = '';
  tiers.forEach((tier, idx) => {
    const isActive =
      (idx === 0 && qty < 6) ||
      (idx === 1 && qty >= 6 && qty < 12) ||
      (idx === 2 && qty >= 12);

    const div = document.createElement('div');
    div.className = 'tier-item' + (isActive ? ' active' : '');
    div.innerHTML = `
      <div class="t-qty">${tier.label}</div>
      <div class="t-price">${formatLak(tier.price)}</div>
    `;
    div.onclick = () => {
      modalQtyInput.value = tier.min;
      updateModalSummary();
    };
    modalTiers.appendChild(div);
  });

  modalSubtotal.innerText = formatLak(subtotal);
}

document.getElementById('close-modal').onclick = closeProductModal;
modalOverlay.onclick = function (e) {
  if (e.target === modalOverlay) closeProductModal();
};

document.getElementById('modal-qty-minus').onclick = function () {
  let qty = parseInt(modalQtyInput.value, 10) || 1;
  if (qty > 1) {
    modalQtyInput.value = qty - 1;
    updateModalSummary();
  }
};

document.getElementById('modal-qty-plus').onclick = function () {
  let qty = parseInt(modalQtyInput.value, 10) || 1;
  modalQtyInput.value = qty + 1;
  updateModalSummary();
};

modalQtyInput.oninput = updateModalSummary;

document.querySelectorAll('.quick-qty button').forEach(btn => {
  btn.onclick = function () {
    modalQtyInput.value = parseInt(btn.dataset.qty, 10) || 1;
    updateModalSummary();
  };
});

document.getElementById('modal-add-cart').onclick = function () {
  if (!currentModalProduct) return;
  let qty = parseInt(modalQtyInput.value, 10) || 1;
  if (qty < 1) qty = 1;
  addCart(currentModalProduct.id, qty);
  closeProductModal();
  openCart();
};

// ກະຕ່າສິນຄ້າ
function addCart(id, qty = 1) {
  let found = cart.find(item => item.id === id);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({ id: id, qty: qty });
  }
  updateCart();
}

function changeQty(id, n) {
  let item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += n;
  if (item.qty <= 0) {
    removeItem(id);
    return;
  }
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  cart = cart.filter(item => products.some(p => p.id === item.id));
  localStorage.setItem('cart_mart', JSON.stringify(cart));

  let box = document.getElementById('cart-items');
  let count = 0;
  let total = 0;
  box.innerHTML = '';

  if (cart.length === 0) {
    box.innerHTML = '<p class="empty">ຍັງບໍ່ມີສິນຄ້າໃນກະຕ່າ</p>';
  }

  cart.forEach(function (item) {
    let p = products.find(prod => prod.id === item.id);
    if (!p) return;
    let unitPrice = getUnitPrice(p, item.qty);
    let isWholesale = unitPrice < p.price;
    count += item.qty;
    total += unitPrice * item.qty;

    box.innerHTML += `
      <div class="item">
        <img src="${p.img}" alt="${p.name}">
        <div class="detail">
          <h4>${p.name}</h4>
          <p>${formatLak(unitPrice)}${isWholesale ? ' (ລາຄາສົ່ງ)' : ''}</p>
        </div>
        <div class="qty">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="remove" onclick="removeItem(${item.id})">✕</button>
      </div>
    `;
  });

  cartNum.innerText = count;
  document.getElementById('total').innerText = formatLak(total);
}

showFeatured('all');
renderCategories();
updateCart();

// ປຸ່ມເລື່ອນຊ້າຍ-ຂວາ
document.getElementById('next').onclick = function () {
  slider.scrollLeft += 280;
};
document.getElementById('prev').onclick = function () {
  slider.scrollLeft -= 280;
};

// ເລື່ອນເອງທຸກ 3 ວິ, ຮອດທ້າຍແລ້ວກັບໄປເລີ່ມໃໝ່
setInterval(function () {
  if (lobbyView.classList.contains('hidden') || slider.matches(':hover')) return;

  if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
    slider.scrollLeft = 0;
  } else {
    slider.scrollLeft += 280;
  }
}, 3000);

// ກອງສິນຄ້າຂາຍດີ / ຍອດນິຍົມ ໃນໜ້າ Lobby
let lobbyTabs = document.querySelectorAll('#lobby-tabs button');
lobbyTabs.forEach(function (tab) {
  tab.onclick = function () {
    lobbyTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    showFeatured(tab.dataset.filter);
  };
});

// ເມນູມືຖື
let menu = document.querySelector('.menu');
document.querySelector('.burger').onclick = function () {
  menu.classList.toggle('show');
};
document.querySelectorAll('.menu a').forEach(function (a) {
  a.onclick = () => menu.classList.remove('show');
});

// ເປີດ-ປິດ ກະຕ່າ
let cartBox = document.getElementById('cart-box');
let overlay = document.getElementById('overlay');

function openCart() {
  cartBox.classList.add('show');
  overlay.classList.add('show');
}
function closeCart() {
  cartBox.classList.remove('show');
  overlay.classList.remove('show');
}

document.querySelector('.cart').onclick = openCart;
document.getElementById('close-cart').onclick = closeCart;
overlay.onclick = closeCart;

// =====================================================================
// ຕັ້ງຄ່າຮ້ານຄ້າ ແລະ ບັນຊີ BCEL ONE (ແກ້ໄຂຂໍ້ມູນຂອງຮ້ານໄດ້ທີ່ນີ້)
// =====================================================================
const SHOP_CONFIG = {
  whatsappNumber: '8562059230201', // ເບີ WhatsApp ຂອງຮ້ານ (ບໍ່ຕ້ອງໃສ່ +)
  shopName: 'RAIN MART',
  bcelAccountName: 'RAIN MART LAOS',
  bcelAccountNumber: '010-12-00-01234567-001',
  bcelMerchantId: 'mch5c2f040410202', // Merchant ID / MCID ຂອງ BCEL OnePay
  bcelMcc: '5411',                     // 5411 = ຮ້ານສະດວກຊື້ / Supermarket
  // ຖ້າຮ້ານມີຂໍ້ຄວາມ Static QR ຈາກແອັບ BCEL One, ສາມາດວາງໃສ່ດ້ານລຸ່ມນີ້ໄດ້ເລີຍ
  // ລະບົບຈະແຊກຍອດເງິນ (LAK) ແລະ ຄຳນວນ CRC ໃໝ່ໃຫ້ອັດຕະໂນມັດ!
  bcelBaseQr: '',
  // ໃສ່ Google Maps API Key ຂອງຮ້ານທີ່ນີ້ ເພື່ອເປີດໃຊ້ Google Maps JavaScript API + Places Autocomplete ແທ້
  // (ຖ້າຍັງບໍ່ໄດ້ໃສ່ ລະບົບຈະສະແດງແຜນທີ່ຖະໜົນ/ດາວທຽມແບບບໍ່ຕິດ 403 ໃຫ້ໃຊ້ງານໄດ້ທັນທີ)
  googleMapsApiKey: ''
};

// ຄຳນວນຍອດລວມໃນກະຕ່າ
function getCartTotal() {
  let total = 0;
  cart.forEach(item => {
    const p = products.find(prod => prod.id === item.id);
    if (!p) return;
    total += getUnitPrice(p, item.qty) * item.qty;
  });
  return total;
}

function getDeposit20(total) {
  return roundLak(total * 0.2);
}

// =====================================================================
// EMVCo / LaoQR / BCEL ONE Dynamic QR Builder
// =====================================================================
function tlv(tag, value) {
  const str = String(value);
  const len = String(str.length).padStart(2, '0');
  return tag + len + str;
}

function crc16Ccitt(str) {
  let crc = 0xffff;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function parseEmvTlv(payload) {
  const tags = [];
  let i = 0;
  while (i + 4 <= payload.length) {
    const tag = payload.slice(i, i + 2);
    const len = parseInt(payload.slice(i + 2, i + 4), 10);
    if (isNaN(len) || i + 4 + len > payload.length) break;
    const val = payload.slice(i + 4, i + 4 + len);
    tags.push({ tag, val });
    i += 4 + len;
  }
  return tags;
}

function buildBcelOneQrPayload(amountLak, orderRef) {
  const cleanAmount = String(Math.round(amountLak));
  const cleanRef = String(orderRef).replace(/[^A-Za-z0-9]/g, '').slice(0, 20);

  // ກໍລະນີຮ້ານໃສ່ Base Static QR ຂອງ BCEL One ໄວ້ໃນ SHOP_CONFIG.bcelBaseQr
  if (SHOP_CONFIG.bcelBaseQr && SHOP_CONFIG.bcelBaseQr.startsWith('000201')) {
    const parsed = parseEmvTlv(SHOP_CONFIG.bcelBaseQr).filter(
      t => t.tag !== '63' && t.tag !== '54' && t.tag !== '01' && t.tag !== '53'
    );
    const result = [];
    let inserted53 = false;
    parsed.forEach(item => {
      result.push(item);
      if (item.tag === '00') {
        result.push({ tag: '01', val: '12' }); // Dynamic QR
      }
      if (item.tag === '52') {
        result.push({ tag: '53', val: '418' }); // LAK
        result.push({ tag: '54', val: cleanAmount });
        inserted53 = true;
      }
    });
    if (!inserted53) {
      result.push({ tag: '53', val: '418' });
      result.push({ tag: '54', val: cleanAmount });
    }
    const existing62 = result.find(t => t.tag === '62');
    if (!existing62) {
      result.push({ tag: '62', val: tlv('01', cleanRef) });
    }
    const body = result.map(t => tlv(t.tag, t.val)).join('') + '6304';
    return body + crc16Ccitt(body);
  }

  // ສ້າງມາດຕະຖານ LaoQR / BCEL OnePay (ISO 4217 Currency 418 = LAK)
  const merchantAccInfo =
    tlv('00', 'A005266284662577') + // BCEL OnePay / LaoQR AID
    tlv('01', '27710418') +         // BCEL Bank / LAK Acquirer Code
    tlv('02', SHOP_CONFIG.bcelMerchantId);

  const additionalData =
    tlv('01', cleanRef) +
    tlv('05', cleanRef);

  const body =
    tlv('00', '01') +
    tlv('01', '12') + // 12 = Dynamic QR ທີ່ລະບຸຍອດເງິນ
    tlv('38', merchantAccInfo) +
    tlv('52', SHOP_CONFIG.bcelMcc) +
    tlv('53', '418') + // 418 = Lao Kip (LAK)
    tlv('54', cleanAmount) +
    tlv('58', 'LA') +
    tlv('59', SHOP_CONFIG.shopName.slice(0, 25)) +
    tlv('60', 'VIENTIANE') +
    tlv('62', additionalData) +
    '6304';

  return body + crc16Ccitt(body);
}

// =====================================================================
// ໜ້າຕ່າງ Checkout (ເລືອກສະຖານທີ່ຈັດສົ່ງ -> ຊຳລະເງິນ -> WhatsApp)
// =====================================================================
const checkoutOverlay = document.getElementById('checkout-overlay');
const checkoutStep1 = document.getElementById('checkout-step-1');
const checkoutStep2 = document.getElementById('checkout-step-2');
const pillStep1 = document.getElementById('pill-step-1');
const pillStep2 = document.getElementById('pill-step-2');

const zoneVientianeBtn = document.getElementById('zone-vientiane');
const zoneProvinceBtn = document.getElementById('zone-province');
const vientianeFields = document.getElementById('vientiane-fields');
const provinceFields = document.getElementById('province-fields');

const custNameInput = document.getElementById('cust-name');
const custPhoneInput = document.getElementById('cust-phone');
const vteDistrictSelect = document.getElementById('vte-district');
const vteDetailInput = document.getElementById('vte-detail');
const provSelect = document.getElementById('prov-select');
const shippingCompanySelect = document.getElementById('shipping-company');
const provBranchInput = document.getElementById('prov-branch');
const provNoteInput = document.getElementById('prov-note');
const step1Error = document.getElementById('step1-error');
const pinStatus = document.getElementById('pin-status');

const payCardCod = document.getElementById('pay-card-cod');
const payCardDeposit = document.getElementById('pay-card-deposit');
const payCardFull = document.getElementById('pay-card-full');
const codBadge = document.getElementById('cod-badge');
const codDesc = document.getElementById('cod-desc');
const depositAmountBadge = document.getElementById('deposit-amount-badge');
const depositDesc = document.getElementById('deposit-desc');
const fullAmountBadge = document.getElementById('full-amount-badge');
const bcelQrPanel = document.getElementById('bcel-qr-panel');
const bcelQrCanvas = document.getElementById('bcel-qr-canvas');
const qrOrderRefEl = document.getElementById('qr-order-ref');
const qrAmountLabelEl = document.getElementById('qr-amount-label');
const qrPayAmountEl = document.getElementById('qr-pay-amount');
const qrRemainRowEl = document.getElementById('qr-remain-row');
const qrRemainAmountEl = document.getElementById('qr-remain-amount');
const btnOpenBcel = document.getElementById('btn-open-bcel');
const btnDownloadQr = document.getElementById('btn-download-qr');
const btnCopyAcc = document.getElementById('btn-copy-acc');

document.getElementById('bcel-acc-name').innerText = SHOP_CONFIG.bcelAccountName;
document.getElementById('bcel-acc-num').innerText = SHOP_CONFIG.bcelAccountNumber;

// ພິກັດກາງຂອງແຕ່ລະເມືອງໃນ ນະຄອນຫຼວງວຽງຈັນ
const VTE_DISTRICT_CENTERS = {
  'ເມືອງຈັນທະບູລີ': { lat: 17.9757, lng: 102.6130, zoom: 15 },
  'ເມືອງສີໂຄດຕະບອງ': { lat: 17.9810, lng: 102.5670, zoom: 14 },
  'ເມືອງໄຊເສດຖາ': { lat: 17.9735, lng: 102.6480, zoom: 14 },
  'ເມືອງສີສັດຕະນາກ': { lat: 17.9430, lng: 102.6310, zoom: 14 },
  'ເມືອງນາຊາຍທອງ': { lat: 18.1200, lng: 102.4900, zoom: 13 },
  'ເມືອງໄຊທານີ': { lat: 18.0800, lng: 102.7200, zoom: 13 },
  'ເມືອງຫາດຊາຍຟອງ': { lat: 17.8800, lng: 102.6900, zoom: 13 },
  'ເມືອງສັງທອງ': { lat: 18.1700, lng: 102.2700, zoom: 12 },
  'ເມືອງປາກງື່ມ': { lat: 18.0800, lng: 102.9800, zoom: 12 }
};

// State ຂອງການສັ່ງຊື້
const checkoutState = {
  zone: 'vientiane', // 'vientiane' | 'province'
  lat: 17.9757,
  lng: 102.6331,
  pinMoved: false,
  mapType: 'road',   // 'road' | 'sat'
  paymentMethod: 'cod', // 'cod' | 'deposit20' | 'full'
  orderRef: '',
  currentQrPayload: ''
};

const centerPinOverlay = document.getElementById('center-pin-overlay');
const vteMapSection = document.getElementById('vte-map-section');
const vteMapPrompt = document.getElementById('vte-map-prompt');
const mapSearchInput = document.getElementById('map-search-input');
const mapSearchBtn = document.getElementById('btn-map-search');
const mapSearchResults = document.getElementById('map-search-results');
const btnMapRoad = document.getElementById('btn-map-road');
const btnMapSat = document.getElementById('btn-map-sat');

let vteMap = null;          // Leaflet instance (fallback when no Google API Key)
let vteRoadLayer = null;
let vteSatLayer = null;
let googleMap = null;       // Official Google Maps instance
let googleMapsLoading = false;

function updatePinReadout(lat, lng, userAction) {
  checkoutState.lat = lat;
  checkoutState.lng = lng;
  if (userAction) checkoutState.pinMoved = true;

  const coordsText = lat.toFixed(5) + ', ' + lng.toFixed(5);
  pinStatus.innerHTML = userAction
    ? '✅ ປັກໝຸດແລ້ວ: <b>' + coordsText + '</b> (<a href="https://www.google.com/maps?q=' + coordsText.replace(/\s+/g, '') + '" target="_blank" style="color:#e11d48;text-decoration:underline;">ເບິ່ງໃນ Google Maps</a>)'
    : '📍 ຕຳແໜ່ງໝຸດ: ' + coordsText + ' (ລາກແຜນທີ່ໃຫ້ໝຸດສີແດງຕົງກັບເຮືອນຂອງທ່ານ)';
}

function moveMapTo(lat, lng, zoom, userAction = true) {
  if (googleMap) {
    googleMap.panTo({ lat, lng });
    if (zoom) googleMap.setZoom(zoom);
  } else if (vteMap) {
    vteMap.setView([lat, lng], zoom || vteMap.getZoom(), { animate: true });
  }
  updatePinReadout(lat, lng, userAction);
}

function setMapLayerType(type) {
  checkoutState.mapType = type;
  btnMapRoad.classList.toggle('active', type === 'road');
  btnMapSat.classList.toggle('active', type === 'sat');

  if (googleMap && window.google && window.google.maps) {
    googleMap.setMapTypeId(type === 'sat' ? 'hybrid' : 'roadmap');
    return;
  }
  if (vteMap && vteRoadLayer && vteSatLayer) {
    if (type === 'sat') {
      if (vteMap.hasLayer(vteRoadLayer)) vteMap.removeLayer(vteRoadLayer);
      if (!vteMap.hasLayer(vteSatLayer)) vteSatLayer.addTo(vteMap);
    } else {
      if (vteMap.hasLayer(vteSatLayer)) vteMap.removeLayer(vteSatLayer);
      if (!vteMap.hasLayer(vteRoadLayer)) vteRoadLayer.addTo(vteMap);
    }
  }
}

btnMapRoad.onclick = () => setMapLayerType('road');
btnMapSat.onclick = () => setMapLayerType('sat');

// ສະແດງ/ເຊື່ອງແຜນທີ່ຕາມການເລືອກເມືອງ
function syncVteMapVisibility(shouldPanToDistrict = false) {
  const district = vteDistrictSelect.value;
  const hasDistrict = Boolean(district);
  vteMapSection.classList.toggle('hidden', !hasDistrict);
  vteMapPrompt.classList.toggle('hidden', hasDistrict);

  if (!hasDistrict) return;

  const target = VTE_DISTRICT_CENTERS[district];
  if (shouldPanToDistrict && target) {
    checkoutState.lat = target.lat;
    checkoutState.lng = target.lng;
  }

  initVientianeMap();

  setTimeout(() => {
    if (vteMap) vteMap.invalidateSize();
    if (shouldPanToDistrict && target) {
      moveMapTo(target.lat, target.lng, target.zoom, true);
    }
  }, 150);
}

// ເລືອກເມືອງ -> ສະແດງແຜນທີ່ ແລະ ເລື່ອນໄປເມືອງນັ້ນທັນທີ
vteDistrictSelect.addEventListener('change', function () {
  syncVteMapVisibility(true);
});

// ໂຫຼດ Google Maps JavaScript API ແທ້ (ເມື່ອຮ້ານໃສ່ SHOP_CONFIG.googleMapsApiKey)
function initOfficialGoogleMap() {
  if (googleMap) {
    if (window.google && window.google.maps) {
      window.google.maps.event.trigger(googleMap, 'resize');
      googleMap.setCenter({ lat: checkoutState.lat, lng: checkoutState.lng });
    }
    return;
  }

  const mapEl = document.getElementById('vientiane-map');
  googleMap = new window.google.maps.Map(mapEl, {
    center: { lat: checkoutState.lat, lng: checkoutState.lng },
    zoom: 14,
    mapTypeId: checkoutState.mapType === 'sat' ? 'hybrid' : 'roadmap',
    disableDefaultUI: true,
    zoomControl: true,
    gestureHandling: 'greedy',
    restriction: {
      latLngBounds: { north: 18.30, south: 17.70, east: 103.10, west: 102.20 },
      strictBounds: false
    }
  });

  googleMap.addListener('dragstart', function () {
    centerPinOverlay.classList.add('dragging');
  });

  googleMap.addListener('idle', function () {
    centerPinOverlay.classList.remove('dragging');
    const c = googleMap.getCenter();
    if (c) updatePinReadout(c.lat(), c.lng(), true);
  });

  // Google Places Autocomplete ຈຳກັດສະເພາະປະເທດລາວ / ວຽງຈັນ
  if (window.google.maps.places && window.google.maps.places.Autocomplete) {
    const vteBounds = new window.google.maps.LatLngBounds(
      { lat: 17.75, lng: 102.30 },
      { lat: 18.25, lng: 103.05 }
    );
    const autocomplete = new window.google.maps.places.Autocomplete(mapSearchInput, {
      bounds: vteBounds,
      componentRestrictions: { country: 'la' },
      fields: ['geometry', 'name']
    });
    autocomplete.addListener('place_changed', function () {
      const place = autocomplete.getPlace();
      if (place.geometry && place.geometry.location) {
        const loc = place.geometry.location;
        moveMapTo(loc.lat(), loc.lng(), 17, true);
      }
    });
  }
}

function loadGoogleMapsScript() {
  if (window.google && window.google.maps) {
    initOfficialGoogleMap();
    return;
  }
  if (googleMapsLoading) return;
  googleMapsLoading = true;

  window.__onRainMartGoogleMapsReady = function () {
    googleMapsLoading = false;
    initOfficialGoogleMap();
  };

  const script = document.createElement('script');
  script.src =
    'https://maps.googleapis.com/maps/api/js?key=' +
    encodeURIComponent(SHOP_CONFIG.googleMapsApiKey) +
    '&libraries=places&language=lo&callback=__onRainMartGoogleMapsReady';
  script.async = true;
  script.defer = true;
  script.onerror = function () {
    googleMapsLoading = false;
    initFallbackGoogleTileMap();
  };
  document.head.appendChild(script);
}

// ແຜນທີ່ສຳຮອງ (ໃຊ້ພາບ Google Maps Road / Hybrid Satellite ບໍ່ຕິດ 403 Access Blocked)
function initFallbackGoogleTileMap() {
  if (typeof L === 'undefined') {
    pinStatus.innerText = '⚠️ ບໍ່ສາມາດໂຫຼດແຜນທີ່ໄດ້ ກະລຸນາກວດສອບອິນເຕີເນັດ';
    return;
  }
  if (vteMap) {
    setTimeout(() => vteMap.invalidateSize(), 120);
    return;
  }

  const vteBounds = L.latLngBounds([17.70, 102.20], [18.30, 103.10]);
  vteMap = L.map('vientiane-map', {
    center: [checkoutState.lat, checkoutState.lng],
    zoom: 14,
    minZoom: 11,
    maxZoom: 20,
    maxBounds: vteBounds,
    maxBoundsViscosity: 0.75
  });

  vteRoadLayer = L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=lo', {
    subdomains: ['0', '1', '2', '3'],
    maxZoom: 20,
    attribution: '&copy; Google Maps'
  });

  vteSatLayer = L.tileLayer('https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=lo', {
    subdomains: ['0', '1', '2', '3'],
    maxZoom: 20,
    attribution: '&copy; Google Satellite'
  });

  if (checkoutState.mapType === 'sat') {
    vteSatLayer.addTo(vteMap);
  } else {
    vteRoadLayer.addTo(vteMap);
  }

  // ແບບ Grab / Loca: ລາກແຜນທີ່ ແລ້ວໝຸດຕົງກາງຈະຍົກຂຶ້ນ-ວາງລົງອັດຕະໂນມັດ
  vteMap.on('movestart', function () {
    centerPinOverlay.classList.add('dragging');
  });

  vteMap.on('moveend', function () {
    centerPinOverlay.classList.remove('dragging');
    const c = vteMap.getCenter();
    updatePinReadout(c.lat, c.lng, true);
  });

  // ກົດຈຸດໃດກໍໄດ້ໃນແຜນທີ່ ເພື່ອເລື່ອນໝຸດໄປຈຸດນັ້ນ
  vteMap.on('click', function (e) {
    vteMap.panTo(e.latlng, { animate: true });
  });

  setTimeout(() => vteMap.invalidateSize(), 150);
}

function initVientianeMap() {
  if (SHOP_CONFIG.googleMapsApiKey && SHOP_CONFIG.googleMapsApiKey.trim()) {
    loadGoogleMapsScript();
  } else {
    initFallbackGoogleTileMap();
  }
}

// ຄົ້ນຫາຊື່ບ້ານ / ສະຖານທີ່ໃນນະຄອນຫຼວງວຽງຈັນ
async function searchVientianePlace() {
  const q = mapSearchInput.value.trim();
  if (!q) {
    mapSearchResults.classList.add('hidden');
    return;
  }

  // ຖ້າໃຊ້ Google Maps API ແທ້ + Geocoder
  if (googleMap && window.google && window.google.maps) {
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode(
      {
        address: q + ', Vientiane, Laos',
        componentRestrictions: { country: 'LA' }
      },
      function (results, status) {
        if (status === 'OK' && results && results.length > 0) {
          const loc = results[0].geometry.location;
          moveMapTo(loc.lat(), loc.lng(), 17, true);
          mapSearchResults.classList.add('hidden');
        } else {
          mapSearchResults.innerHTML = '<div class="search-empty">ບໍ່ພົບສະຖານທີ່ນີ້ ລອງພິມຊື່ບ້ານ ຫຼື ເລືອກເມືອງແລ້ວລາກແຜນທີ່</div>';
          mapSearchResults.classList.remove('hidden');
        }
      }
    );
    return;
  }

  // ຄົ້ນຫາຜ່ານ Nominatim ຈຳກັດຂອບເຂດ ນະຄອນຫຼວງວຽງຈັນ
  mapSearchBtn.disabled = true;
  mapSearchBtn.innerText = '...';
  try {
    const url =
      'https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=la' +
      '&viewbox=102.20,18.30,103.10,17.70&bounded=1&q=' +
      encodeURIComponent(q);
    const resp = await fetch(url, { headers: { 'Accept-Language': 'lo,th,en' } });
    const data = await resp.json();

    mapSearchResults.innerHTML = '';
    if (!data || data.length === 0) {
      mapSearchResults.innerHTML =
        '<div class="search-empty">ບໍ່ພົບສະຖານທີ່ນີ້ — ລອງເລືອກເມືອງດ້ານເທິງ ແລ້ວລາກແຜນທີ່ປັກໝຸດເອງ</div>';
    } else {
      data.forEach(item => {
        const div = document.createElement('button');
        div.type = 'button';
        div.className = 'search-result-item';
        div.innerText = '📍 ' + item.display_name;
        div.onclick = () => {
          moveMapTo(parseFloat(item.lat), parseFloat(item.lon), 17, true);
          mapSearchResults.classList.add('hidden');
        };
        mapSearchResults.appendChild(div);
      });
    }
    mapSearchResults.classList.remove('hidden');
  } catch (err) {
    mapSearchResults.innerHTML =
      '<div class="search-empty">ຄົ້ນຫາບໍ່ສຳເລັດ — ກະລຸນາເລືອກເມືອງ ແລ້ວລາກແຜນທີ່ປັກໝຸດເອງ</div>';
    mapSearchResults.classList.remove('hidden');
  } finally {
    mapSearchBtn.disabled = false;
    mapSearchBtn.innerText = 'ຄົ້ນຫາ';
  }
}

mapSearchBtn.onclick = searchVientianePlace;
mapSearchInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    searchVientianePlace();
  }
});
document.addEventListener('click', function (e) {
  if (!e.target.closest('.map-search-wrap')) {
    mapSearchResults.classList.add('hidden');
  }
});

function setCheckoutZone(zone) {
  checkoutState.zone = zone;
  zoneVientianeBtn.classList.toggle('active', zone === 'vientiane');
  zoneProvinceBtn.classList.toggle('active', zone === 'province');
  vientianeFields.classList.toggle('hidden', zone !== 'vientiane');
  provinceFields.classList.toggle('hidden', zone !== 'province');
  step1Error.classList.add('hidden');

  if (zone === 'vientiane') {
    syncVteMapVisibility(false);
  }
}

zoneVientianeBtn.onclick = () => setCheckoutZone('vientiane');
zoneProvinceBtn.onclick = () => setCheckoutZone('province');

function showCheckoutStep(stepNum) {
  checkoutStep1.classList.toggle('hidden', stepNum !== 1);
  checkoutStep2.classList.toggle('hidden', stepNum !== 2);
  pillStep1.classList.toggle('active', stepNum === 1);
  pillStep1.classList.toggle('done', stepNum > 1);
  pillStep2.classList.toggle('active', stepNum === 2);
  document.getElementById('checkout-modal').scrollTop = 0;

  if (stepNum === 1 && checkoutState.zone === 'vientiane') {
    syncVteMapVisibility(false);
  }
}

function openCheckoutModal() {
  if (cart.length === 0) {
    alert('ກະລຸນາເລືອກສິນຄ້າກ່ອນ');
    return;
  }
  closeCart();
  checkoutState.orderRef = 'RM' + String(Date.now()).slice(-6);
  const total = getCartTotal();
  document.getElementById('step1-total').innerText = formatLak(total);
  step1Error.classList.add('hidden');
  showCheckoutStep(1);
  checkoutOverlay.classList.add('show');
  if (checkoutState.zone === 'vientiane') {
    setTimeout(() => syncVteMapVisibility(false), 120);
  }
}

function closeCheckoutModal() {
  checkoutOverlay.classList.remove('show');
}

document.getElementById('close-checkout').onclick = closeCheckoutModal;
checkoutOverlay.onclick = function (e) {
  if (e.target === checkoutOverlay) closeCheckoutModal();
};

// ກວດສອບຂໍ້ມູນຂັ້ນຕອນທີ 1 ກ່ອນໄປໜ້າຊຳລະເງິນ
document.getElementById('btn-to-payment').onclick = function () {
  const name = custNameInput.value.trim();
  const phone = custPhoneInput.value.trim();

  if (!name) {
    showStep1Error('ກະລຸນາປ້ອນຊື່ຜູ້ຮັບ');
    custNameInput.focus();
    return;
  }
  if (!phone) {
    showStep1Error('ກະລຸນາປ້ອນເບີໂທ ຫຼື ເບີ WhatsApp');
    custPhoneInput.focus();
    return;
  }

  if (checkoutState.zone === 'vientiane') {
    if (!vteDistrictSelect.value) {
      showStep1Error('ກະລຸນາເລືອກເມືອງໃນ ນະຄອນຫຼວງວຽງຈັນ');
      vteDistrictSelect.focus();
      return;
    }
  } else {
    if (!provSelect.value) {
      showStep1Error('ກະລຸນາເລືອກແຂວງປາຍທາງ');
      provSelect.focus();
      return;
    }
    if (!provBranchInput.value.trim()) {
      showStep1Error('ກະລຸນາປ້ອນສາຂາຂົນສົ່ງ ຫຼື ຈຸດຮັບເຄື່ອງ');
      provBranchInput.focus();
      return;
    }
  }

  step1Error.classList.add('hidden');
  preparePaymentStep();
  showCheckoutStep(2);
};

function showStep1Error(msg) {
  step1Error.innerText = '⚠️ ' + msg;
  step1Error.classList.remove('hidden');
}

document.getElementById('btn-back-step1').onclick = function () {
  showCheckoutStep(1);
};

function preparePaymentStep() {
  const total = getCartTotal();
  const deposit = getDeposit20(total);
  const remain = total - deposit;

  // ສະຫຼຸບທີ່ຢູ່ຈັດສົ່ງ
  const name = custNameInput.value.trim();
  const phone = custPhoneInput.value.trim();
  if (checkoutState.zone === 'vientiane') {
    const detail = vteDetailInput.value.trim();
    document.getElementById('summary-address-text').innerText =
      `${name} (${phone}) · ນະຄອນຫຼວງວຽງຈັນ, ${vteDistrictSelect.value}` +
      (detail ? ` (${detail})` : '') +
      ` · ໝຸດ GPS: ${checkoutState.lat.toFixed(4)}, ${checkoutState.lng.toFixed(4)}`;
  } else {
    document.getElementById('summary-address-text').innerText =
      `${name} (${phone}) · ${provSelect.value} · ${shippingCompanySelect.value} (${provBranchInput.value.trim()})`;
  }

  // ອັບເດດຍອດໃນແຕ່ລະຕົວເລືອກ
  depositAmountBadge.innerText = formatLak(deposit);
  depositDesc.innerText = `ໂອນມັດຈຳ 20% (${formatLak(deposit)}) · ຄົງເຫຼືອປາຍທາງ ${formatLak(remain)}`;
  fullAmountBadge.innerText = formatLak(total);

  // ເງື່ອນໄຂ COD: ໄດ້ສະເພາະ ນະຄອນຫຼວງວຽງຈັນ
  const codRadio = payCardCod.querySelector('input[type="radio"]');
  if (checkoutState.zone === 'province') {
    payCardCod.classList.add('disabled');
    codRadio.disabled = true;
    codBadge.innerText = 'ສະເພາະນະຄອນຫຼວງວຽງຈັນ';
    codDesc.innerText = 'ຕ່າງແຂວງຮັບສະເພາະ ມັດຈຳ 20% ຫຼື ຈ່າຍຕົ້ນທາງ 100% ຜ່ານ BCEL One';
    if (checkoutState.paymentMethod === 'cod') {
      checkoutState.paymentMethod = 'deposit20';
    }
  } else {
    payCardCod.classList.remove('disabled');
    codRadio.disabled = false;
    codBadge.innerText = 'ຈ່າຍຕອນຮັບເຄື່ອງ';
    codDesc.innerText = 'ຊຳລະເງິນສົດ ຫຼື ໂອນໃຫ້ພະນັກງານຈັດສົ່ງເມື່ອໄດ້ຮັບສິນຄ້າ';
  }

  selectPaymentMethod(checkoutState.paymentMethod);
}

function selectPaymentMethod(method) {
  if (method === 'cod' && checkoutState.zone === 'province') {
    method = 'deposit20';
  }
  checkoutState.paymentMethod = method;

  document.querySelectorAll('.pay-card').forEach(card => {
    const input = card.querySelector('input[type="radio"]');
    const isSelected = input.value === method;
    input.checked = isSelected;
    card.classList.toggle('selected', isSelected);
  });

  const total = getCartTotal();
  const deposit = getDeposit20(total);
  const remain = total - deposit;

  if (method === 'cod') {
    bcelQrPanel.classList.add('hidden');
    document.getElementById('final-pay-label').innerText = 'ຍອດເກັບປາຍທາງ:';
    document.getElementById('step2-total').innerText = formatLak(total);
  } else {
    const payNow = method === 'deposit20' ? deposit : total;
    bcelQrPanel.classList.remove('hidden');
    qrOrderRefEl.innerText = 'Ref: ' + checkoutState.orderRef;
    qrAmountLabelEl.innerText =
      method === 'deposit20' ? 'ຍອດໂອນມັດຈຳ 20% (ກີບ)' : 'ຍອດໂອນເຕັມ 100% (ກີບ)';
    qrPayAmountEl.innerText = formatLak(payNow);

    if (method === 'deposit20') {
      qrRemainRowEl.classList.remove('hidden');
      qrRemainAmountEl.innerText = formatLak(remain);
      document.getElementById('final-pay-label').innerText = 'ຍອດໂອນມັດຈຳ 20%:';
    } else {
      qrRemainRowEl.classList.add('hidden');
      document.getElementById('final-pay-label').innerText = 'ຍອດໂອນຕົ້ນທາງ:';
    }
    document.getElementById('step2-total').innerText = formatLak(payNow);

    renderBcelQr(payNow, checkoutState.orderRef);
  }
}

document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
  radio.addEventListener('change', function () {
    selectPaymentMethod(this.value);
  });
});

function renderBcelQr(amountLak, orderRef) {
  const payload = buildBcelOneQrPayload(amountLak, orderRef);
  checkoutState.currentQrPayload = payload;
  btnOpenBcel.href = 'onepay://qr/' + encodeURIComponent(payload);

  if (typeof QRCode !== 'undefined' && QRCode.toCanvas) {
    QRCode.toCanvas(
      bcelQrCanvas,
      payload,
      {
        width: 210,
        margin: 2,
        color: { dark: '#111111', light: '#ffffff' }
      },
      function (err) {
        if (err) console.error('QR render error:', err);
      }
    );
  }
}

btnDownloadQr.onclick = function () {
  const link = document.createElement('a');
  link.download = 'BCEL-ONE-QR-' + checkoutState.orderRef + '.png';
  link.href = bcelQrCanvas.toDataURL('image/png');
  link.click();
};

btnCopyAcc.onclick = function () {
  const acc = SHOP_CONFIG.bcelAccountNumber;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(acc).then(() => {
      const old = btnCopyAcc.innerText;
      btnCopyAcc.innerText = '✅ ຄັດລອກແລ້ວ';
      setTimeout(() => (btnCopyAcc.innerText = old), 1800);
    });
  } else {
    alert('ເລກບັນຊີ BCEL: ' + acc);
  }
};

// ປຸ່ມຢືນຢັນ ແລະ ສົ່ງລາຍການທັງໝົດໄປ WhatsApp
document.getElementById('btn-confirm-wa').onclick = function () {
  if (cart.length === 0) return;

  const total = getCartTotal();
  const deposit = getDeposit20(total);
  const remain = total - deposit;
  const name = custNameInput.value.trim();
  const phone = custPhoneInput.value.trim();

  let text = `🛒 ອໍເດີໃໝ່ RAIN MART (${checkoutState.orderRef})\n`;
  text += `====================\n`;
  text += `📦 ລາຍການສິນຄ້າ:\n`;

  cart.forEach(function (item) {
    const p = products.find(prod => prod.id === item.id);
    if (!p) return;
    const unitPrice = getUnitPrice(p, item.qty);
    text += `- ${p.name} x${item.qty} (${formatLak(unitPrice * item.qty)})\n`;
  });

  text += `💰 ລວມມູນຄ່າສິນຄ້າ: ${formatLak(total)}\n`;
  text += `====================\n`;
  text += `👤 ຜູ້ຮັບ: ${name}\n`;
  text += `📞 ເບີໂທ: ${phone}\n`;

  if (checkoutState.zone === 'vientiane') {
    const mapsUrl = `https://www.google.com/maps?q=${checkoutState.lat.toFixed(6)},${checkoutState.lng.toFixed(6)}`;
    const detail = vteDetailInput.value.trim();
    text += `📍 ພື້ນທີ່: ນະຄອນຫຼວງວຽງຈັນ - ${vteDistrictSelect.value}\n`;
    if (detail) text += `🏠 ບ້ານ/ລາຍລະອຽດ: ${detail}\n`;
    text += `🗺️ ພິກັດບ້ານ (Google Maps): ${mapsUrl}\n`;
  } else {
    const note = provNoteInput.value.trim();
    text += `📍 ແຂວງປາຍທາງ: ${provSelect.value}\n`;
    text += `🚚 ຂົນສົ່ງ: ${shippingCompanySelect.value}\n`;
    text += `🏢 ສາຂາ/ຈຸດຮັບເຄື່ອງ: ${provBranchInput.value.trim()}\n`;
    if (note) text += `📝 ໝາຍເຫດ: ${note}\n`;
  }

  text += `====================\n`;
  if (checkoutState.paymentMethod === 'cod') {
    text += `💵 ການຊຳລະເງິນ: ຈ່າຍປາຍທາງ (COD)\n`;
    text += `➡️ ຍອດເກັບປາຍທາງ: ${formatLak(total)}`;
  } else if (checkoutState.paymentMethod === 'deposit20') {
    text += `💳 ການຊຳລະເງິນ: ມັດຈຳ 20% ຜ່ານ BCEL ONE\n`;
    text += `✅ ຍອດໂອນມັດຈຳແລ້ວ: ${formatLak(deposit)}\n`;
    text += `➡️ ຍອດຄົງເຫຼືອປາຍທາງ: ${formatLak(remain)}\n`;
    text += `📎 (ກຳລັງແນບສະລິບໂອນເງິນດ້ານລຸ່ມ)`;
  } else {
    text += `📱 ການຊຳລະເງິນ: ຈ່າຍຕົ້ນທາງ 100% ຜ່ານ BCEL ONE\n`;
    text += `✅ ຍອດໂອນເຕັມແລ້ວ: ${formatLak(total)}\n`;
    text += `📎 (ກຳລັງແນບສະລິບໂອນເງິນດ້ານລຸ່ມ)`;
  }

  window.open('https://wa.me/' + SHOP_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text));
};

// ປຸ່ມ "ສັ່ງຊື້ທາງ WhatsApp" ໃນກະຕ່າ -> ເປີດໜ້າຕ່າງ Checkout ກ່ອນ
document.getElementById('order').onclick = openCheckoutModal;
