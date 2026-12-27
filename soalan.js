/* BANK SOALAN
   Susunan bahasa dalam setiap [...]: Rumi, Jawi, English, Mandarin, Tamil, Arab.
   Setiap soalan: { s: soalan, j: [BETUL, salah, salah, salah] }.
   Jawapan pertama SENTIASA jawapan betul; permainan akan mengacaknya.
   Nombor atau teks yang sama dalam semua bahasa boleh ditulis sebagai '1957'. */

const URUTAN_BAHASA = ['ms', 'jawi', 'en', 'zh', 'ta', 'ar'];

const T = {
  kl: ['Kuala Lumpur', 'کوالا لومڤور', 'Kuala Lumpur', '吉隆坡', 'கோலாலம்பூர்', 'كوالالمبور'],
  ipoh: ['Ipoh', 'ايڤوه', 'Ipoh', '怡保', 'ஈப்போ', 'إيبوه'],
  kuching: ['Kuching', 'کوچيڠ', 'Kuching', '古晋', 'கூச்சிங்', 'كوتشينغ'],
  jb: ['Johor Bahru', 'جوهر بهرو', 'Johor Bahru', '新山', 'ஜொகூர் பாரு', 'جوهور باهرو'],
  sarawak: ['Sarawak', 'سراوق', 'Sarawak', '砂拉越', 'சரவாக்', 'ساراواك'],
  sabah: ['Sabah', 'سابه', 'Sabah', '沙巴', 'சபா', 'صباح'],
  pahang: ['Pahang', 'ڤهڠ', 'Pahang', '彭亨', 'பகாங்', 'باهانج'],
  johor: ['Johor', 'جوهر', 'Johor', '柔佛', 'ஜொகூர்', 'جوهور'],
  perlis: ['Perlis', 'ڤرليس', 'Perlis', '玻璃市', 'பெர்லிஸ்', 'برليس'],
  melaka: ['Melaka', 'ملاک', 'Melaka', '马六甲', 'மலாக்கா', 'ملقا'],
  penang: ['Pulau Pinang', 'ڤولاو ڤينڠ', 'Penang', '槟城', 'பினாங்கு', 'بينانغ'],
  n9: ['Negeri Sembilan', 'نݢري سمبيلن', 'Negeri Sembilan', '森美兰', 'நெகிரி செம்பிலான்', 'نيجري سمبيلان'],
  kedah: ['Kedah', 'قدح', 'Kedah', '吉打', 'கெடா', 'قدح'],
  perak: ['Perak', 'ڤيراق', 'Perak', '霹雳', 'பேராக்', 'بيراك'],
  marikh: ['Marikh', 'مريخ', 'Mars', '火星', 'செவ்வாய்', 'المريخ'],
  zuhrah: ['Zuhrah', 'زهره', 'Venus', '金星', 'வெள்ளி', 'الزهرة'],
  sejat: ['Penyejatan', 'ڤڽجتن', 'Evaporation', '蒸发', 'ஆவியாதல்', 'التبخر']
};

const BANK = {
  sains: [
    { s: ['Apakah proses tumbuhan membuat makanan?', 'اڤاکه ڤروسيس تومبوهن ممبوات ماکنن؟', 'What process do plants use to make food?', '植物制造食物的过程叫什么？', 'தாவரங்கள் உணவு தயாரிக்கும் செயல்முறை எது?', 'ما العملية التي تصنع بها النباتات غذاءها؟'],
      j: [['Fotosintesis', 'فوتوسينتيسيس', 'Photosynthesis', '光合作用', 'ஒளிச்சேர்க்கை', 'البناء الضوئي'], ['Pernafasan', 'ڤرنافسن', 'Respiration', '呼吸作用', 'சுவாசம்', 'التنفس'], T.sejat, ['Pencernaan', 'ڤنچرناءن', 'Digestion', '消化', 'செரிமானம்', 'الهضم']] },
    { s: ['Organ manakah yang mengepam darah?', 'اورݢن ماناکه يڠ مڠڤم داره؟', 'Which organ pumps blood?', '哪个器官负责输送血液？', 'இரத்தத்தை உந்தும் உறுப்பு எது?', 'أي عضو يضخ الدم؟'],
      j: [['Jantung', 'جنتوڠ', 'Heart', '心脏', 'இதயம்', 'القلب'], ['Paru-paru', 'ڤارو٢', 'Lungs', '肺', 'நுரையீரல்', 'الرئتان'], ['Buah pinggang', 'بواه ڤيڠݢڠ', 'Kidneys', '肾脏', 'சிறுநீரகம்', 'الكليتان'], ['Otak', 'اوتق', 'Brain', '大脑', 'மூளை', 'الدماغ']] },
    { s: ['Pada aras laut, air mendidih pada suhu berapa?', 'ڤد ارس لاءوت، اءير منديديه ڤد سوهو براڤ؟', 'At sea level, at what temperature does water boil?', '在海平面，水的沸点是多少？', 'கடல் மட்டத்தில் நீர் எந்த வெப்பநிலையில் கொதிக்கும்?', 'عند مستوى سطح البحر، عند أي درجة يغلي الماء؟'], j: ['100 °C', '0 °C', '50 °C', '80 °C'] },
    { s: ['Planet manakah paling dekat dengan Matahari?', 'ڤلانيت ماناکه ڤاليڠ دکت دڠن ماتاهاري؟', 'Which planet is closest to the Sun?', '哪颗行星离太阳最近？', 'சூரியனுக்கு மிக அருகில் உள்ள கோள் எது?', 'أي كوكب هو الأقرب إلى الشمس؟'],
      j: [['Utarid', 'عطارد', 'Mercury', '水星', 'புதன்', 'عطارد'], T.zuhrah, ['Bumi', 'بومي', 'Earth', '地球', 'பூமி', 'الأرض'], T.marikh] },
    { s: ['Haiwan manakah ialah mamalia?', 'هايوان ماناکه اياله ماماليا؟', 'Which animal is a mammal?', '哪种动物是哺乳动物？', 'எந்த விலங்கு பாலூட்டி?', 'أي حيوان من الثدييات؟'],
      j: [['Paus', 'ڤاوس', 'Whale', '鲸', 'திமிங்கலம்', 'الحوت'], ['Jerung', 'جروڠ', 'Shark', '鲨鱼', 'சுறா', 'القرش'], ['Buaya', 'بوايا', 'Crocodile', '鳄鱼', 'முதலை', 'التمساح'], ['Penguin', 'ڤيڠݢوين', 'Penguin', '企鹅', 'பென்குயின்', 'البطريق']] },
    { s: ['Gas manakah yang diperlukan manusia untuk bernafas?', 'ݢس ماناکه يڠ دڤرلوکن ماءنسي اونتوق برنافس؟', 'Which gas do humans need to breathe?', '人类呼吸需要哪种气体？', 'மனிதர்கள் சுவாசிக்கத் தேவையான வாயு எது?', 'أي غاز يحتاجه الإنسان للتنفس؟'],
      j: [['Oksigen', 'اوکسيݢن', 'Oxygen', '氧气', 'ஆக்சிஜன்', 'الأكسجين'], ['Karbon dioksida', 'کربون دياوکسيدا', 'Carbon dioxide', '二氧化碳', 'கார்பன் டை ஆக்சைடு', 'ثاني أكسيد الكربون'], ['Nitrogen', 'نيتروݢن', 'Nitrogen', '氮气', 'நைட்ரஜன்', 'النيتروجين'], ['Hidrogen', 'هيدروݢن', 'Hydrogen', '氢气', 'ஹைட்ரஜன்', 'الهيدروجين']] },
    { s: ['Haiwan manakah ialah herbivor?', 'هايوان ماناکه اياله هربيۏور؟', 'Which animal is a herbivore?', '哪种动物是草食动物？', 'எந்த விலங்கு தாவர உண்ணி?', 'أي حيوان من آكلات الأعشاب؟'],
      j: [['Lembu', 'لمبو', 'Cow', '牛', 'மாடு', 'البقرة'], ['Harimau', 'هاريماو', 'Tiger', '老虎', 'புலி', 'النمر'], ['Helang', 'هلڠ', 'Eagle', '老鹰', 'கழுகு', 'النسر'], ['Ular', 'اولر', 'Snake', '蛇', 'பாம்பு', 'الأفعى']] },
    { s: ['Apakah satelit semula jadi Bumi?', 'اڤاکه ساتليت سمولا جادي بومي؟', "What is Earth's natural satellite?", '地球的天然卫星是什么？', 'பூமியின் இயற்கைத் துணைக்கோள் எது?', 'ما القمر الطبيعي الذي يدور حول الأرض؟'],
      j: [['Bulan', 'بولن', 'The Moon', '月球', 'நிலா', 'القمر'], ['Matahari', 'ماتاهاري', 'The Sun', '太阳', 'சூரியன்', 'الشمس'], T.marikh, T.zuhrah] },
    { s: ['Apakah proses air bertukar menjadi wap?', 'اڤاکه ڤروسيس اءير برتوکر منجادي واڤ؟', 'What is the process of water turning into vapour?', '水变成水蒸气的过程叫什么？', 'நீர் ஆவியாக மாறும் செயல்முறை எது?', 'ما عملية تحول الماء إلى بخار؟'],
      j: [T.sejat, ['Pembekuan', 'ڤمبکوان', 'Freezing', '凝固', 'உறைதல்', 'التجمد'], ['Peleburan', 'ڤلبورن', 'Melting', '熔化', 'உருகுதல்', 'الانصهار'], ['Kondensasi', 'کوندينساسي', 'Condensation', '凝结', 'ஒடுக்கம்', 'التكثف']] },
    { s: ['Berapakah bilangan kaki serangga?', 'براڤاکه بيلڠن کاکي سرڠݢ؟', 'How many legs does an insect have?', '昆虫有几条腿？', 'பூச்சிக்கு எத்தனை கால்கள்?', 'كم عدد أرجل الحشرة؟'], j: ['6', '4', '8', '10'] }
  ],

  geografi: [
    { s: ['Apakah ibu negara Malaysia?', 'اڤاکه ايبو نݢارا مليسيا؟', 'What is the capital of Malaysia?', '马来西亚的首都是哪里？', 'மலேசியாவின் தலைநகரம் எது?', 'ما عاصمة ماليزيا؟'], j: [T.kl, T.ipoh, T.kuching, T.jb] },
    { s: ['Negeri manakah paling luas di Malaysia?', 'نݢري ماناکه ڤاليڠ لواس دمليسيا؟', 'Which is the largest state in Malaysia?', '马来西亚面积最大的州是哪个？', 'மலேசியாவின் மிகப்பெரிய மாநிலம் எது?', 'ما أكبر ولاية في ماليزيا؟'], j: [T.sarawak, T.sabah, T.pahang, T.johor] },
    { s: ['Negeri manakah paling kecil di Malaysia?', 'نݢري ماناکه ڤاليڠ کچيل دمليسيا؟', 'Which is the smallest state in Malaysia?', '马来西亚面积最小的州是哪个？', 'மலேசியாவின் மிகச்சிறிய மாநிலம் எது?', 'ما أصغر ولاية في ماليزيا؟'], j: [T.perlis, T.melaka, T.penang, T.n9] },
    { s: ['Apakah gunung tertinggi di Malaysia?', 'اڤاکه ݢونوڠ ترتيڠݢي دمليسيا؟', 'What is the highest mountain in Malaysia?', '马来西亚最高的山是哪座？', 'மலேசியாவின் மிக உயரமான மலை எது?', 'ما أعلى جبل في ماليزيا؟'],
      j: [['Gunung Kinabalu', 'ݢونوڠ کينابالو', 'Mount Kinabalu', '京那巴鲁山', 'கினபாலு மலை', 'جبل كينابالو'], ['Gunung Tahan', 'ݢونوڠ تاهن', 'Mount Tahan', '大汉山', 'தகான் மலை', 'جبل تاهان'], ['Gunung Ledang', 'ݢونوڠ ليدڠ', 'Mount Ledang', '金山', 'லேடாங் மலை', 'جبل ليدانغ'], ['Gunung Jerai', 'ݢونوڠ جراي', 'Mount Jerai', '日莱峰', 'ஜெராய் மலை', 'جبل جيراي']] },
    { s: ['Apakah sungai terpanjang di Malaysia?', 'اڤاکه سوڠاي ترڤنجڠ دمليسيا؟', 'What is the longest river in Malaysia?', '马来西亚最长的河流是哪条？', 'மலேசியாவின் மிக நீளமான ஆறு எது?', 'ما أطول نهر في ماليزيا؟'],
      j: [['Sungai Rajang', 'سوڠاي راجڠ', 'Rajang River', '拉让江', 'ராஜாங் ஆறு', 'نهر راجانغ'], ['Sungai Pahang', 'سوڠاي ڤهڠ', 'Pahang River', '彭亨河', 'பகாங் ஆறு', 'نهر باهانج'], ['Sungai Kinabatangan', 'سوڠاي کيناباتڠن', 'Kinabatangan River', '京那巴当岸河', 'கினபாத்தாங்கான் ஆறு', 'نهر كيناباتانغان'], ['Sungai Perak', 'سوڠاي ڤيراق', 'Perak River', '霹雳河', 'பேராக் ஆறு', 'نهر بيراك']] },
    { s: ['Berapakah bilangan negeri di Malaysia?', 'براڤاکه بيلڠن نݢري دمليسيا؟', 'How many states are there in Malaysia?', '马来西亚有多少个州？', 'மலேசியாவில் எத்தனை மாநிலங்கள் உள்ளன?', 'كم عدد ولايات ماليزيا؟'], j: ['13', '9', '11', '14'] },
    { s: ['Apakah ibu negeri Kedah?', 'اڤاکه ايبو نݢري قدح؟', 'What is the capital of Kedah?', '吉打州的首府是哪里？', 'கெடா மாநிலத்தின் தலைநகரம் எது?', 'ما عاصمة ولاية قدح؟'],
      j: [['Alor Setar', 'الور ستار', 'Alor Setar', '亚罗士打', 'அலோர் ஸ்டார்', 'ألور ستار'], ['Kangar', 'کاڠر', 'Kangar', '加央', 'கங்கார்', 'كانجار'], ['Kota Bharu', 'کوت بهارو', 'Kota Bharu', '哥打巴鲁', 'கோத்தா பாரு', 'كوتا بهارو'], ['Kuala Terengganu', 'کوالا ترڠݢانو', 'Kuala Terengganu', '瓜拉登嘉楼', 'கோலா திரெங்கானு', 'كوالا ترغكانو']] },
    { s: ['Apakah ibu negeri Sabah?', 'اڤاکه ايبو نݢري سابه؟', 'What is the capital of Sabah?', '沙巴州的首府是哪里？', 'சபா மாநிலத்தின் தலைநகரம் எது?', 'ما عاصمة ولاية صباح؟'],
      j: [['Kota Kinabalu', 'کوت کينابالو', 'Kota Kinabalu', '亚庇', 'கோத்தா கினபாலு', 'كوتا كينابالو'], T.kuching, ['Sandakan', 'سنداکن', 'Sandakan', '山打根', 'சண்டாக்கான்', 'سانداكان'], ['Miri', 'ميري', 'Miri', '美里', 'மீரி', 'ميري']] },
    { s: ['Di bandar manakah letaknya Menara Berkembar Petronas?', 'دبندر ماناکه لتقڽ منارا برکمبر ڤيتروناس؟', 'In which city are the Petronas Twin Towers?', '国油双峰塔位于哪座城市？', 'பெட்ரோனாஸ் இரட்டைக் கோபுரம் எந்த நகரில் உள்ளது?', 'في أي مدينة يقع برجا بتروناس التوأم؟'], j: [T.kl, T.jb, T.ipoh, T.kuching] },
    { s: ['Pulau Langkawi terletak dalam negeri manakah?', 'ڤولاو لڠکاوي ترلتق دالم نݢري ماناکه؟', 'Langkawi Island is in which state?', '兰卡威岛属于哪个州？', 'லங்காவித் தீவு எந்த மாநிலத்தில் உள்ளது?', 'في أي ولاية تقع جزيرة لنكاوي؟'], j: [T.kedah, T.perlis, T.penang, T.perak] }
  ],

  sejarah: [
    { s: ['Pada tahun berapakah Tanah Melayu mencapai kemerdekaan?', 'ڤد تاهون براڤاکه تانه ملايو منچاڤاي کمرديکاءن؟', 'In which year did Malaya gain independence?', '马来亚在哪一年独立？', 'மலாயா எந்த ஆண்டில் சுதந்திரம் பெற்றது?', 'في أي عام نالت الملايو استقلالها؟'], j: ['1957', '1946', '1963', '1969'] },
    { s: ['Pada tahun berapakah Malaysia ditubuhkan?', 'ڤد تاهون براڤاکه مليسيا دتوبوهکن؟', 'In which year was Malaysia formed?', '马来西亚在哪一年成立？', 'மலேசியா எந்த ஆண்டில் உருவானது?', 'في أي عام تأسست ماليزيا؟'], j: ['1963', '1957', '1965', '1969'] },
    { s: ['Siapakah Perdana Menteri pertama Malaysia?', 'سياڤاکه ڤردان منتري ڤرتام مليسيا؟', 'Who was the first Prime Minister of Malaysia?', '马来西亚第一任首相是谁？', 'மலேசியாவின் முதல் பிரதமர் யார்?', 'من كان أول رئيس وزراء لماليزيا؟'],
      j: [['Tunku Abdul Rahman', 'تونکو عبدالرحمن', 'Tunku Abdul Rahman', '东姑阿都拉曼', 'துங்கு அப்துல் ரஹ்மான்', 'تونكو عبد الرحمن'], ['Tun Abdul Razak', 'تون عبدالرزاق', 'Tun Abdul Razak', '敦阿都拉萨', 'துன் அப்துல் ரசாக்', 'تون عبد الرزاق'], ['Tun Hussein Onn', 'تون حسين عون', 'Tun Hussein Onn', '敦胡先翁', 'துன் ஹுசேன் ஓன்', 'تون حسين عون'], ['Tun Mahathir', 'تون محاضير', 'Tun Mahathir', '敦马哈迪', 'துன் மகாதீர்', 'تون مهاتير']] },
    { s: ['Siapakah pengasas Kesultanan Melayu Melaka?', 'سياڤاکه ڤڠاسس کسلطانن ملايو ملاک؟', 'Who founded the Melaka Sultanate?', '马六甲王朝的开创者是谁？', 'மலாக்கா சுல்தானகத்தை நிறுவியவர் யார்?', 'من أسس سلطنة ملقا؟'],
      j: [['Parameswara', 'ڤرميسوارا', 'Parameswara', '拜里米苏拉', 'பரமேஸ்வரா', 'باراميسوارا'], ['Hang Tuah', 'هڠ تواه', 'Hang Tuah', '汉都亚', 'ஹாங் துவா', 'هانغ تواه'], ['Tun Perak', 'تون ڤيراق', 'Tun Perak', '敦霹雳', 'துன் பேராக்', 'تون بيراك'], ['Sultan Mansur Shah', 'سلطان منصور شاه', 'Sultan Mansur Shah', '苏丹满速沙', 'சுல்தான் மன்சூர் ஷா', 'السلطان منصور شاه']] },
    { s: ['Pada tahun berapakah Portugis menawan Melaka?', 'ڤد تاهون براڤاکه ڤورتوݢيس مناون ملاک؟', 'In which year did the Portuguese capture Melaka?', '葡萄牙人在哪一年攻占马六甲？', 'போர்த்துகீசியர் மலாக்காவை எந்த ஆண்டில் கைப்பற்றினர்?', 'في أي عام استولى البرتغاليون على ملقا؟'], j: ['1511', '1641', '1786', '1824'] },
    { s: ['Bilakah Hari Malaysia disambut?', 'بيلاکه هاري مليسيا دسمبوت؟', 'When is Malaysia Day celebrated?', '马来西亚日是哪一天？', 'மலேசியா தினம் எப்போது கொண்டாடப்படுகிறது?', 'متى يُحتفل بيوم ماليزيا؟'],
      j: [['16 September', '16 سيڤتيمبر', '16 September', '9月16日', 'செப்டம்பர் 16', '16 سبتمبر'], ['31 Ogos', '31 اوݢوس', '31 August', '8月31日', 'ஆகஸ்ட் 31', '31 أغسطس'], ['1 Mei', '1 مي', '1 May', '5月1日', 'மே 1', '1 مايو'], ['1 Januari', '1 جانواري', '1 January', '1月1日', 'ஜனவரி 1', '1 يناير']] },
    { s: ['Berapakah bilangan prinsip Rukun Negara?', 'براڤاکه بيلڠن ڤرينسيڤ روکون نݢارا؟', 'How many principles are in the Rukun Negara?', '国家原则共有几项？', 'ருக்குன் நெகாராவில் எத்தனை கோட்பாடுகள் உள்ளன?', 'كم عدد مبادئ «روكون نيغارا»؟'], j: ['5', '3', '4', '7'] },
    { s: ['Berapakah bilangan jalur pada Jalur Gemilang?', 'براڤاکه بيلڠن جالور ڤد جالور ݢميلڠ؟', 'How many stripes are on the Malaysian flag?', '马来西亚国旗上有多少条条纹？', 'மலேசியக் கொடியில் எத்தனை கோடுகள் உள்ளன?', 'كم عدد الخطوط في علم ماليزيا؟'], j: ['14', '11', '12', '13'] },
    { s: ['Apakah lagu kebangsaan Malaysia?', 'اڤاکه لاݢو کبڠساءن مليسيا؟', 'What is the national anthem of Malaysia?', '马来西亚的国歌是什么？', 'மலேசியாவின் தேசிய கீதம் எது?', 'ما النشيد الوطني لماليزيا؟'],
      j: [['Negaraku', 'نݢاراکو', 'Negaraku', 'Negaraku（我的国家）', 'நெகாராகூ', 'نيغاراكو'], ['Rasa Sayang', 'راس سايڠ', 'Rasa Sayang', 'Rasa Sayang', 'ராசா சாயாங்', 'راسا سايانغ'], ['Keranamu Malaysia', 'کرانامو مليسيا', 'Keranamu Malaysia', 'Keranamu Malaysia', 'கெரானாமு மலேசியா', 'كيرانامو ماليزيا'], ['Jalur Gemilang', 'جالور ݢميلڠ', 'Jalur Gemilang', 'Jalur Gemilang', 'ஜாலுர் கெமிலாங்', 'جالور غيميلانغ']] },
    { s: ['Apakah bunga kebangsaan Malaysia?', 'اڤاکه بوڠا کبڠساءن مليسيا؟', 'What is the national flower of Malaysia?', '马来西亚的国花是什么？', 'மலேசியாவின் தேசிய மலர் எது?', 'ما الزهرة الوطنية لماليزيا؟'],
      j: [['Bunga raya', 'بوڠا راي', 'Hibiscus', '大红花', 'செம்பருத்தி', 'الكركديه'], ['Orkid', 'اورکيد', 'Orchid', '兰花', 'ஆர்க்கிட்', 'الأوركيد'], ['Ros', 'روس', 'Rose', '玫瑰', 'ரோஜா', 'الورد'], ['Melur', 'ملور', 'Jasmine', '茉莉花', 'மல்லிகை', 'الياسمين']] }
  ],

  /* Soalan Bahasa Inggeris kekal dalam Bahasa Inggeris */
  inggeris: [
    { s: 'What is the opposite of "hot"?', j: ['cold', 'warm', 'dry', 'big'] },
    { s: 'Which word means the same as "big"?', j: ['large', 'tiny', 'short', 'thin'] },
    { s: 'What is the past tense of "go"?', j: ['went', 'goed', 'gone', 'going'] },
    { s: 'What is the plural of "child"?', j: ['children', 'childs', 'childes', 'childrens'] },
    { s: 'She ___ to school every day.', j: ['goes', 'go', 'going', 'gone'] },
    { s: 'What is the opposite of "happy"?', j: ['sad', 'glad', 'kind', 'funny'] },
    { s: 'I would like an ___.', j: ['apple', 'banana', 'mango', 'pear'] },
    { s: 'Which day comes after Monday?', j: ['Tuesday', 'Sunday', 'Thursday', 'Wednesday'] },
    { s: 'What is a baby cat called?', j: ['kitten', 'puppy', 'calf', 'chick'] },
    { s: 'The book is ___ the table.', j: ['on', 'at', 'of', 'to'] }
  ]
};

/* KOSA KATA: digunakan untuk topik "Kosa Kata Bergambar" dan "Kenali Jawi".
   Susunan: Rumi, Jawi, English, Mandarin, Tamil, Arab, Iban, Kadazandusun */
const KOSA_BAHASA = ['ms', 'jawi', 'en', 'zh', 'ta', 'ar', 'iban', 'kd'];
const KOSA_KATA = [
  ['🐱', 'Kucing', 'کوچيڠ', 'Cat', '猫', 'பூனை', 'قطة', 'Mayau', 'Tusing'],
  ['🐶', 'Anjing', 'انجيڠ', 'Dog', '狗', 'நாய்', 'كلب', 'Ukui', 'Tasu'],
  ['🐦', 'Burung', 'بوروڠ', 'Bird', '鸟', 'பறவை', 'طائر', 'Burung', 'Tombolog'],
  ['🐟', 'Ikan', 'ايکن', 'Fish', '鱼', 'மீன்', 'سمكة', 'Ikan', 'Sada'],
  ['🐔', 'Ayam', 'ايم', 'Chicken', '鸡', 'கோழி', 'دجاجة', 'Manuk', 'Manuk'],
  ['🏠', 'Rumah', 'رومه', 'House', '房子', 'வீடு', 'بيت', 'Rumah', 'Walai'],
  ['💧', 'Air', 'اءير', 'Water', '水', 'தண்ணீர்', 'ماء', 'Ai', 'Waig'],
  ['☀️', 'Matahari', 'ماتاهاري', 'Sun', '太阳', 'சூரியன்', 'شمس', 'Mata panas', 'Tadau'],
  ['🌙', 'Bulan', 'بولن', 'Moon', '月亮', 'நிலா', 'قمر', 'Bulan', 'Wulan'],
  ['⭐', 'Bintang', 'بينتڠ', 'Star', '星星', 'நட்சத்திரம்', 'نجمة', 'Bintang', 'Rombituon'],
  ['📖', 'Buku', 'بوکو', 'Book', '书', 'புத்தகம்', 'كتاب', 'Bup', 'Buuk'],
  ['👁️', 'Mata', 'مات', 'Eye', '眼睛', 'கண்', 'عين', 'Mata', 'Mato'],
  ['🔥', 'Api', 'اڤي', 'Fire', '火', 'நெருப்பு', 'نار', 'Api', 'Tapui']
];
