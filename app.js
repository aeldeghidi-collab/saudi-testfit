{
/* ============ الاشتراطات: ملف config لكل مدينة ============
   كل قاعدة ليها مصدر (SRC) ودرجة توثيق:
   ok  = من مستند رسمي اتقرا فعلاً
   old = رسمي بس قديم، ممكن يكون اتعدّل
   news = من خبر أو منشور، مش من المستند الرسمي
   est = تقدير مؤقت، مالقيناش مصدر
   الأمانة ونظام البناء في كروكي القطعة (بلدي) ليهم الأولوية على أي رقم هنا. */
const SRC = {
  momah: {t:T("اشتراطات إنشاء المباني السكنية، وزارة البلديات والإسكان، قرار 4500943139/1 لسنة 1446هـ (2024)"), u:'https://momah.gov.sa/sites/default/files/2024-07/ashtratat%20a%27nsha%20almbany%20alsknyt%20almnshwrt%20%60ly%20mwq%60%20alwzart%20.pdf', s:'ok'},
  ryd3036: {t:T("ضوابط شوارع 30–36 م، الهيئة العليا لتطوير الرياض (2014، منقول في منتدى)"), u:'https://hawamer.com/vb/hawamer1439462', s:'news'},
  mdn2015: {t:T("نظام تعدد الأدوار في المدينة المنورة، جريدة المدينة 2015"), u:'https://www.al-madina.com/article/413124', s:'old'},
  mdn2024: {t:T("أمانة المدينة: 5 أدوار داخل الدائري الثاني وحتى 9 بشروط (منشور يناير 2024)"), u:'https://x.com/modern_11/status/1742482453732761847', s:'news'},
  jed2010: {t:T("أمانة جدة: 4 أدوار للعمائر ودورين وملحق للفلل، جريدة المدينة 2010"), u:'https://www.al-madina.com/article/37248', s:'old'},
  jed1446: {t:T("وثيقة أنظمة وضوابط البناء للمخطط المحلي لجدة 1446 (ماقدرناش نفتحها، لازم تتراجع)"), u:'https://www.jeddah.gov.sa/Business/LocalPlanning/Document/index.php', s:'est'},
  mt2022: {t:T("معايير تصنيف الفنادق، وزارة السياحة 2022 (بنود 14–16 للمواقف و107–115 للمساحات). ربط كل مساحة بعدد النجوم استنتاج من ترتيب البنود."), u:'https://cdn.mt.gov.sa/mtportal/mt-fe-production/content/policies-regulations/documents/classification-criteria/hotels-classification-criteria-ar-v01.pdf', s:'ok'},
  momahHot: {t:T("اشتراطات مرافق الضيافة السياحية، وزارة البلديات والإسكان 1446هـ (2025، معتمدة): الأدوار والارتدادات والمواقف حسب نظام البناء المحلي، ودراسة أثر مروري لكل الفنادق"), u:'https://momah.gov.sa/sites/default/files/2025-04/ashtratat%20mrafq%20aldyaft%20alsyahy%20m%60tmd.pdf', s:'ok'},
  rydTraffic: {t:T("الدليل الإجرائي للمتطلبات المرورية للمنشآت الحضرية الجديدة، الهيئة العليا لتطوير الرياض (جدول 1)"), u:'https://www.rcrc.gov.sa/publications/procedural-manual-for-traffic-requirements-of-the-new-urban-facilities-ar/', s:'old'},
  jedLP: {t:T("وثيقة أنظمة وضوابط البناء للمخطط المحلي لمحافظة جدة 1447هـ (2025): مواد 6 و9 و21 و22 و23"), u:'https://www.jeddah.gov.sa/Business/LocalPlanning/Document/index.php', s:'ok'},
  mdnAm: {t:T("أمانة المدينة المنورة: تقسيم المناطق السكنية لـ 4 فئات (يناير 2024)"), u:'https://www.amana-md.gov.sa', s:'ok'},
  mda1445: {t:T("اشتراطات وضوابط البناء في المدينة المنورة، هيئة تطوير منطقة المدينة المنورة، ربيع الأول 1445هـ (2023)"), u:'https://www.mda.gov.sa', s:'ok'},
  mdaHot: {t:T("مستنتج: اشتراطات الضيافة 1446 بتحيل للنظام المحلي، فطبقنا على الفندق أرقام التجاري في وثيقة المدينة 1445. الوثيقة نفسها بتقول إن مرافق الضيافة ليها اشتراطات منفصلة."), u:'https://www.mda.gov.sa', s:'est'},
  rydGeo: {t:T("البوابة المكانية لأمانة الرياض: نظام البناء للقطعة (مكتوب عليه أولي، والرسمي من خدمة طلب نظام البناء)"), u:'https://maps.alriyadh.gov.sa/geoportal/geomap', s:'ok'},
  rydT32: {t:T("أمانة الرياض: كود T3.2 المقطع السكني فلل صغيرة، إصدار 2.2"), u:'https://eservices.alriyadh.gov.sa/Documents/BuildingCodes/T3.2%20v2.2.pdf', s:'ok'},
  rydT42: {t:T("الكود العمراني لوادي حنيفة (الهيئة الملكية لمدينة الرياض): T4.2 المقطع الحضري، إصدار 1.0، ص 11"), u:'https://eservices.alriyadh.gov.sa/Documents/BuildingCodes/T4.2%20v1.0.pdf', s:'ok'},
  rydT41: {t:T("الكود العمراني لوادي حنيفة: T4.1 المقطع الحضري، إصدار 1.0، ص 11"), u:'https://eservices.alriyadh.gov.sa/Documents/BuildingCodes/T4.1%20v1.0.pdf', s:'ok'},
  rydT31: {t:T("الكود العمراني لوادي حنيفة: T3.1 فلل كبيرة، إصدار 2.2، ص 9"), u:'https://eservices.alriyadh.gov.sa/Documents/BuildingCodes/T3.1%20v2.2.pdf', s:'ok'},
  rydT52: {t:T("الكود العمراني لوادي حنيفة: T5.2 المقطع المركزي، إصدار 2.0، ص 9"), u:'https://eservices.alriyadh.gov.sa/Documents/BuildingCodes/T5.2%20v2.0.pdf', s:'ok'},
  rydNat: {t:T("الكود مالوش جدول منشور: النسب والارتدادات من اشتراطات المباني السكنية الوطنية 2024، والأدوار تقدير"), u:'https://balady.gov.sa/sites/default/files/2024-12/ashtratat%20a\'nsha%20almbany%20alsknyt%20almnshwrt%20%60ly%20mwq%60%20alwzart%20.pdf', s:'est'},
  rydHot: {t:T("نظام الفنادق المطوّر في الرياض (فنادق 4 نجوم وأكتر على شوارع 60 م وأكتر). اتنقل من قراءة في المتصفح من غير رابط للوثيقة"), s:'chk'},
  rydComp: {t:T("ضوابط المجمعات السكنية: معامل البناء 1.2 والارتداد خمس عرض الشارع. الأدوار مش منشورة (تقدير)"), s:'est'},
  rydNoPub: {t:T("كود موجود في البوابة المكانية بدون أرقام منشورة: الأرقام تقدير بأرقام م 111، والاستخدامات مستنتجة من اسم الكود"), u:'https://maps.alriyadh.gov.sa/geoportal/geomap', s:'est'},
  rydNews: {t:T("مقال المرسال (أغسطس 2023) بينقل عن أمانة الرياض. مش متأكد من البوابة، راجع نظام البناء الرسمي للقطعة"), u:'https://www.almrsal.com/post/1325496', s:'news'},
  rydTOD: {t:T("الدليل التطبيقي للكود العمراني للمسار الرياضي T5.3-TOD (مؤسسة المسار الرياضي 2022): حول محطات المترو على المسار الرياضي بس"), u:'https://www.sportsboulevard.sa', s:'ok'},
  est: {t:T("تقدير مؤقت، مفيش مصدر رسمي متاح"), u:'', s:'est'}
};
/* القيم الوطنية (momah) هي الحد الأدنى في كل المدن.
   covG = نسبة الدور الأرضي، cov = نسبة الأدوار المتكررة، annex = الملحق كنسبة من الدور اللي تحته.
   front: r × عرض الشارع وبحد أدنى min، ولو الشارع ≥ 30 م يبقى min30.
   side/rear: للجار، و side6 لو المبنى أكتر من 5 أدوار. sideSt: الارتداد من شارع جانبي. */
const BASE = {
  villa:  {label:T("فيلا سكنية"), minStreet:0, floors:[[0,2]], covG:0.75, cov:0.75, annex:0.70, maxH:14,
           front:{r:0.2,min:3,min30:6}, side:1.5, side6:1.5, rear:1.5, sideSt:{r:0.2,min:2},
           park:{unit:2, small:400}, eff:0.85, hRatio:1,
           src:{hRatio:'est', cov:'momah', front:'momah', floors:'momah', maxH:'momah', annex:'momah', park:'momah', side:'momah'}},
  apt:    {label:T("عمارة سكنية (شقق)"), minStreet:0, floors:[[0,3]], covG:0.65, cov:0.75, annex:0.70, maxH:0,
           front:{r:0.2,min:3,min30:6}, side:2, side6:3, rear:2, sideSt:{r:0.2,min:2},
           park:{unit:1.5}, eff:0.80, hRatio:1.5,
           src:{hRatio:'est', cov:'momah', front:'momah', floors:'est', maxH:'momah', annex:'momah', park:'momah', side:'momah'}},
  mixed:  {label:T("تجاري سكني"), minStreet:30, floors:[[30,4],[36,5],[40,6],[60,8]], covG:0.65, cov:0.75, annex:0.70, maxH:0,
           front:{r:0.2,min:6,min30:6}, side:2, side6:3, rear:2, sideSt:{r:0.2,min:2},
           park:{unit:1.5, retail:45, shop:1}, eff:0.80, hRatio:1.5,
           src:{hRatio:'est', cov:'momah', front:'est', floors:'est', maxH:'est', annex:'momah', park:'momah', side:'momah', minStreet:'est'}},
  office: {label:T("مكتبي"), minStreet:30, floors:[[30,4],[36,5],[40,6],[60,8]], covG:0.65, cov:0.75, annex:0, maxH:0,
           front:{r:0.2,min:6,min30:6}, side:2, side6:3, rear:2, sideSt:{r:0.2,min:2},
           park:{office:45, retail:45, shop:1}, eff:0.82, hRatio:1.5,
           src:{hRatio:'est', cov:'momah', front:'est', floors:'est', maxH:'est', park:'momah', side:'momah', minStreet:'est'}},
  hotel:  {label:T("فندق"), minStreet:30, floors:[[30,6],[36,8],[40,10],[60,12]], covG:0.65, cov:0.75, annex:0, maxH:0,
           front:{r:0.2,min:6,min30:6}, side:2, side6:3, rear:2, sideSt:{r:0.2,min:2},
           park:{room:'star'}, eff:0.65, hRatio:1.5,
           src:{hRatio:'est', cov:'momahHot', front:'momahHot', floors:'est', maxH:'est', park:'mt2022', room:'mt2022', side:'momah', minStreet:'est'}}
};
/* تصنيف الفنادق (وزارة السياحة 2022): مساحة الغرفة المزدوجة والجناح شاملة الحمام والممر الداخلي، ونسبة المواقف من عدد الوحدات */
const STAR = {1:{room:16, suite:32, park:0.3}, 2:{room:18, suite:32, park:0.3}, 3:{room:22, suite:38, park:0.5}, 4:{room:30, suite:48, park:0.8}, 5:{room:45, suite:85, park:0.8}};
const clone = o => JSON.parse(JSON.stringify(o));
function city(name, note, patch, zones){ const u = clone(BASE); for (const k in patch) { const p = patch[k]; if (p.src) { Object.assign(u[k].src, p.src); delete p.src; } Object.assign(u[k], p); } return {name, note, uses:u, zones}; }
/* جدة، الشوارع التجارية الرئيسية (جدول 4): [أقل عرض شارع، الأدوار، أقل مساحة أرض، أقصى أدوار بمعامل البناء] */
const JED_MAIN = [[0,5,0,6],[0,5,2000,9],[0,5,3000,10],[32,6,3000,12],[52,7,3000,99]];
/* المدينة، الطرق التجارية الرئيسية: 7 أدوار، و9 بشروط، و11 بشروط أكبر (ص 15–16) */
const MDA_MAIN = [{area:800, front:20, street:0, floors:9, cov:0.50, side:3}, {area:1200, front:30, street:0, floors:11, cov:0.50, side:3}];
/* الرياض، المسار الرياضي T5.3-TOD: 4 لـ 8 أدوار، أرض 30×30 م على الأقل، تغطية لحد 75%، أرضي 5.4 م ومتكرر 4 م */
/* الرياض: كود نظام البناء بيحدد الاستخدامات والأدوار ومعامل البناء، مش عرض الشارع */
function RYD_CODE(name, uses, x, sk = 'rydGeo'){
  const z = {name, code:true};
  for (const u of Object.keys(BASE)) {
    const src = {floors:sk, cov:sk, far:sk, annex:sk, minStreet:sk}; if (x.front) Object.assign(src, {front:sk, side:sk}); if (x.park) src.park = sk;
    z[u] = uses.includes(u) ? Object.assign({minStreet:0}, clone(x), {src}) : {notAllowed:true, minStreet:0, src:{minStreet:sk}};
  }
  return z;
}
const RYD_ALL = [["غير محدد",0,638801],["لم يتم التحقق من اشترطات البناء للقطعة",425,175797],["بحاجة إلى التحقق من نظام البناء",275,58752],["س 231",6,48879],["T3.2 المقطع السكني فلل صغيرة",258,42906],["ورش",85,17391],["مستودعات",78,16219],["س 221",4,5568],["T4.2 (المقطع الحضري (بالارتداد النظامي",260,5360],["استراحات",168,4542],["م 111 للمخطط 2008",234,4292],["T3.3",296,4273],["ضوابط البناء على القطعة الأمامية المطلة لمسارات النقل العام",151,3484],["ضوابط البناء على القطعة الخلفية المظاهرة لمسارات النقل العام",147,3396],["ع/م 112",16,3324],["Civic Zone المناطق المدنية",264,3113],["T4.1 المقطع الحضري",259,3010],["صناعات خفيفة",132,2353],["T5.2 مختلط دورين",272,2338],["س 121 أ",3,2021],["س 222",5,1954],["س 232",7,1865],["ع/م 111",86,1758],["T3.1 المقطع السكني (فلل كبيرة)",257,1575],["ضوابط البناء على القطعة الأمامية المطلة على أعصاب الأنشطة الرئيسية",118,1428],["T2.1 مقطع المزارع (خارج نطاق المدينة)",255,1410],["تتطلب مراجعة الهيئة RCRC",267,1381],["SB-T4.1",282,1239],["معارض سيارات",146,1228],["(تجاري / سكني) فقط ضمن مخططات سكنية",114,1085],["ضوابط البناء على القطعة الخلفية المظاهرة لأعصاب الأنشطة",104,1062],["SB-T3.1",280,1041],["النظام المطور حالة 3",244,958],["تجاري فقط حسب المخطط التنظيمي المعتمد",159,926],["T5_1 مختلط أربعة أدوار يحتاج موافقة الهيئة",262,910],["تطبيق محضر اللجنة المفوضة 515 في منطقة المستودعات",76,898],["تطبيق محضر اللجنة المفوضة 515 في منطقة الورش",77,793],["الدليل التطبيقي للأراضي خارج نطاق مشروع المربع الجديد للمقطع السكني T3.2",302,775],["ضوابط القطع الخلفية المظاهرة لطريق الملك عبد الله.",241,763],["SB-T5.3",287,759],["ضوابط القطع الأمامية المطلة على محور طريق الملك عبد الله.",240,700],["تطبيق النظام القائم مع تطبيق دليل الألوان",299,692],["(تجاري/مكتبي) فقط ضمن المخططات الصناعية",160,643],["SB-T3.2",281,634],["T4.2",308,629],["القطع المطلة على طريق خريص",123,594],["ع/م 112 أ",17,563],["(تجاري / سكني) فقط ضمن مخططات صناعية",122,549],["T4_1 سكني مختلط ثلاثة أدوار يحتاج موافقة الهيئة",261,541],["ارتداد 20 متر جهة الشوارع عرض 40 م فأكثر",71,493],["س 121",2,458],["بحاجة للتخطيط",401,456],["ع/م 113",23,426],["T2.2 مقطع المزارع (داخل نطاق المدينة)",256,396],["القطع الواقعة في المنطقة الوسطية للعصب التجاري للجزء المحصور بين طريق الدائري الشمالي جنوباً الى طريق الملك سلمان شمالاً .",231,385],["باقي قطع منطقة ساحة الحراج ضمن مخطط 2861",120,381],["SB-T5.2",286,368],["م 111 مرفق تجاري على الصامت",75,364],["م 111 أ",9,363],["ع/م 125",38,344],["ع/م 113 أ",24,334],["(تجاري / مكتبي) فقط ضمن مخططات سكنية",111,324],["م 111 جـ",11,323],["كود م 213 ضمن محضر اللجنة المفوضة رقم 269",239,322],["SB-T4.2",283,313],["م 213",29,292],["T5_2 مختلط دورين يحتاج موافقة الهيئة",263,263],["القطع الواقعة في المنطقة الوسطية للعصب التجاري للجزء المحصور بين شارع العروبة شمالًا الى شارع المعذر جنوبًا – المنطقة المحصورة بينهما",237,257],["SB- Services",290,228],["تتطلب مراجعة الهيئة الملكية",276,214],["م 111 د",12,214],["مرفق تجاري داخل الحي",129,213],["م 212",28,211],["طريق جدة (منطقة التطوير الحضري)",416,210],["القطع المطلة على شارع العليا (الجهة الشرقية) للجزء المحصور بين طريق الدائري الشمالي جنوباً الى طريق الملك سلمان شمالاً",230,187],["T3.3 يتطلب مراجعة الهيئة الملكية",297,185],["مجمعات خاصة",418,177],["م 113",20,171],["القطع المطلة على شارع العليا (الجهة الشرقية) للجزء المحصور بين شارع المعذر جنوبا الي شارع العروبة شمالاً",226,165],["القطع المطلة على شارع العليا (الجهة الشرقية) للجزء المحصور بين طريق الدائري الشمالي شمالًا الى طريق العروبة جنوبًا",228,164],["Blocked يرجى مراجعة الأمانة",265,159],["القطع المطلة على طريق الملك فهد (الجهة الغربية) للجزء المحصور بين شارع العروبة شمالاً و شارع المعذر جنوبا",173,152],["ع/م 125 أ",39,146],["القطع المطلة على طريق الملك فهد (الجهة الغربية) للجزء المحصور بين طريق الدائري الشمالي جنوباً الى طريق الملك سلمان شمالاً",232,140],["منطقة التقسيم سكني / مكتبي فقط ضمن مخططات سكنية",113,139],["طريق الملك خالد (تقاطع طريق الملك خالد مع طريق جدة)",415,138],["النظام المطور حالة 1",243,138],["القطع المطلة على طريق الملك فهد (الجهة الغربية) للجزء المحصور بين طريق الدائري الشمالي شمالًا الى طريق العروبة جنوبًا",225,138],["T5.2",400,132],["المنطقة الوسطية للعصب التجاري للجزء المحصور بين شارع المعذر شمالًا الى شارع الوشم جنوبًا – المنطقة المحصورة بينهما",84,130],["SB-T5.1",284,130],["مركز تجاري حسب المخطط التنظيمي المعتمد",177,128],["ع/م 124",31,123],["القطع الواقعة في المنطقة الوسطية للعصب التجاري للجزء المحصور بين شارع المعذر شمالاً الي شارع الوشم جنوبا - جهة طريق الملك فهد",105,123],["م 137",46,117],["ع/م 213",30,110],["نظام البناء لطريق الخرج ضمن مخطط 196",176,110],["م 126",41,108],["ع/م 137",50,101],["القطع الواقعة في المنطقة الوسطية للعصب التجاري للجزء المحصور بين شارع العروبة شمالاً الي شارع المعذر جنوبا",227,100],["ص 1 4",180,100],["القطع الواقعة في المنطقة الوسطية للعصب التجاري للجزء المحصور بين شارع العروبة شمالًا الى شارع المعذر جنوبًا – جهة طريق الملك فهد",238,96],["تجاري ضمن مخططات معارض سيارات",183,95],["ع/م 113 جـ",26,90],["ع/م 126 أ",45,87],["الدليل التطبيقي للأراضي خارج نطاق مشروع المربع الجديد للمقطع السكني T3.1",300,87],["مصانع",103,82],["م 111 ب",10,80],["ع/م 112 ب",18,76],["م ش ط 2",175,75],["م 113 ب",22,75],["القطع المطلة على شارع وادي الزرقاء وشارع وادي الدواسر ضمن مخطط 2861",143,74],["ضوابط دمج القطعة الأمامية على محور طريق الملك عبد الله مع القطعة المظاهرة لها.",242,74],["ضوابط البناء للمنتجعات الترويحية ضمن المخططات المعتمد استعمالها استراحات ومنتزهات.",117,72],["الدليل التطبيقي للأراضي خارج نطاق مشروع المربع الجديد للمقطع المركزي T5.2",303,71],["م 139 أ",53,67],["ضوابط البناء على القطعة الأمامية المطلة على شارع المعذر (طريق الملك سعود)",106,64],["القطع المطلة على شارع العليا (الجهة الشرقية) للجزء المحصور بين شارع المعذر شمالاً الي شارع الوشم جنوبا",174,61],["م 112 ب",14,59],["م 125",33,54],["T3.1 تتطلب موافقة الهيئة الملكية",270,47],["م 112 جـ",15,47],["طريق الملك خالد (الجزء الشمالي)",413,44],["ع/م 125 ب",40,44],["م 138",51,40],["ع/م 139 أ",56,40],["T6.A1",419,39],["ع/م 139",55,39],["ع/م 113 ب",25,37],["ضوابط دمج القطعة الأمامية المطلة على أعصاب الأنشطة مع القطعة المظاهرة لها",107,33],["جامعات",402,33],["ع/م 124 أ",32,32],["الشريط الاوسط ضمن مخطط 3014",72,32],["م 113 أ",21,31],["ضوابط المحاور + الدليل التطبيقي للأراضي خارج نطاق مشروع المربع الجديد للمقطع السكني T3.1",301,27],["غير محدد",99,23],["ص م 4",407,22],["T6.A2",421,22],["م 125 أ",34,21],["SB-T5.1-TOD",285,21],["م 112 أ",13,18],["م 137 ب",48,17],["ع/م 113 د",27,17],["T6.A3",423,17],["T4 2 تتطلب موافقة الهيئة",271,16],["SB-T6",289,15],["م112",74,14],["تقاطع طريق المطار مع الدائري الشمالي",410,14],["ع/م 126",44,13],["القطع الواقعة في المنطقة الوسطية للعصب التجاري للجزء المحصور بين طريق الدائري الشمالي شمالاً الي طريق العروبة جنوبا - جهة طريق العليا",211,13],["طريق جدة (منطقة تطوير الأراضي الكبيرة)",408,12],["مرفق تعليمي",203,12],["غير محدد",110,12],["م 125 جـ",36,11],["ع/م 112 جـ",19,9],["النظام المطور حالة 6",246,8],["T5.1",309,7],["القطع المطلة على الميدان ضمن مخطط 3057",170,7],["SB-Community Type_Residential Neighborhood",292,6],["T3.2",307,5],["T6.A1 تتطلب مراجعة الهيئة الملكية",420,4],["ضوابط دمج القطعة الأمامية المطلة على المحور طريق الملك عبد الله مع القطعة المظاهرة لها",248,4],["القطعة الأمامية على محور طريق الملك عبدالله",250,4],["طريق صلبوخ (منطقة التطوير الحضري)",406,4],["ضوابط المحاور + موافقة الهيئة الملكية لمدينة الرياض",305,3],["ضوابط المحاور + الدليل التطبيقي للأراضي خارج نطاق مشروع المربع الجديد للمقطع المركزي T5.2",304,3],["طريق الملك سلمان (المركز الحضري)",409,2],["طريق الملك سلمان (المحور الرئيسي)",417,2],["طريق الملك سلمان (من طريق المطار إلى طريق الأمير فيصل بن بندر بن عبد العزيز )",405,2],["ع/م 137 ب",213,2],["القطع الواقعة في المنطقة الوسطية للعصب التجاري للجزء المحصور بين طريق الدائري الشمالي شمالاً الي طريق العروبة جنوبا - جهة طريق الملك فهد",229,2],["T6.A2 تتطلب مراجعة الهيئة الملكية",422,2],["م 126 ب",43,1],["SB-Subject to Subdivision",295,1],["طريق المطار (المحور الرئيسي)",411,1],["م 139",52,1],["م 126 أ",42,1],["SB-TRANSECT_SPECIAL-PLANNING-AREA",291,1],["القطعة المظاهرة الأولى لطريق الملك عبدالله",249,1],["(تجاري/مكتبي) ضمن مخططات مستودعات",112,1]];
/* كل أكواد نظام البناء في البوابة (186 كود، الرقم بين القوسين = عدد القطع). الأرقام الحقيقية معروفة لـ 4 بس، والباقي بنحسبه بأرقام م 111 كحد أدنى مع تنبيه */
const RYD_STATUS = {0:1, 99:1, 110:1, 425:1, 275:1};
function rydUses(n){
  if (/ورش|مستودع|صناع|استراح|مزارع|T2\.|خدمات|Services|مقابر|حكومي|Civic|مدني/.test(n) && !/تجاري|مكتبي/.test(n)) return [];
  if (/^س\s*1/.test(n) || /T3|فلل/.test(n)) return ['villa'];
  if (/^س/.test(n)) return ['villa','apt'];
  if (/^ع/.test(n)) return ['apt','mixed','office'];
  if (/T4/.test(n)) return ['villa','apt'];
  if (/T5|T6|طريق|محور|المحاور|أعصاب|عصب|مسارات|الحضري|المركز/.test(n)) return ['apt','mixed','office','hotel'];
  return ['villa','apt','mixed','office'];
}
/* أكواد ليها أرقام (من وثيقة الكود، أو من اشتراطات وطنية/خاصة) — الرقم = BUILDINGUSECODE في البوابة */
const NAT_APT = {floors:[[0,2]], covG:0.65, cov:0.75, annex:0.70, front:{r:0.2,min:3,min30:6}, side:2, side6:3, rear:2, sideSt:{r:0.2,min:2}, nopub:true, natl:true};
const RYD_OVR = {
  258: {grp:0, uses:['villa'], src:'rydT32', x:{floors:[[0,2]], covG:0.70, cov:0.70, annex:0.50, front:{r:0,min:0,min30:0}, side:2, side6:2, rear:2, minPlot:300, minFront:12, park:{unit:2, small:550}},
        note:T("T3.2: الواجهة من 0 لـ 2 م، والخلفي والجانبي مبسّطين لـ 2 م (الأرضي مسموح على الحد الخلفي وجنب واحد صامت). الدوبلكس: أرض 400 م² و200 م² للوحدة.")},
  260: {grp:0, uses:['apt'], src:'rydT42', x:{floors:[[0,3]], covG:0.75, cov:0.75, annex:0.10, front:{r:0,min:6,min30:6}, side:2, side6:2, rear:2, minPlot:400, minFront:20, park:{unit:1}},
        note:T("T4.2: من 3 لـ 12 شقة، الشقة 100 م² على الأقل. التغطية 75% بفناء داخلي و70% بحوش مفتوح. الأمامي العلوي 5 م. موقفين للشقة أكبر من 130 م². القطع 5,000 م² وأكتر محتاجة مراجعة الهيئة الملكية.")},
  259: {grp:0, uses:['apt'], src:'rydT41', x:{floors:[[0,3]], covG:0.75, cov:0.75, annex:0.10, front:{r:0,min:0,min30:0}, side:2, side6:2, rear:2, minPlot:400, minFront:20},
        note:T("T4.1: من 3 لـ 12 شقة، الشقة 100 م² على الأقل. التغطية 75% بفناء داخلي و70% بحوش مفتوح. 60% من الواجهة على 0–2 م من الحد، والعلوي من غير شروط. ملاحق 10% للخدمات المشتركة بس.")},
  257: {grp:0, uses:['villa'], src:'rydT31', x:{floors:[[0,2]], covG:0.60, cov:0.60, annex:0.50, front:{r:0,min:0,min30:0}, side:2, side6:2, rear:2, minPlot:1000, minFront:25},
        note:T("T3.1: التغطية 60% للأرض لحد 2,500 م² و40% للأكبر (شاملة الملاحق الأرضية). 30% من الواجهة على 0–2 م. الخلفي والجانبي الأيمن 2 م للعلوي، والأيسر على الصامت. لازم فناء داخلي لكل وحدة.")},
  272: {grp:0, uses:['apt','mixed','office'], src:'rydT52', x:{floors:[[0,2]], covG:0.75, cov:0.75, annex:0.50, front:{r:0,min:6,min30:6}, side:2, side6:2, rear:2},
        note:T("T5.2: التغطية 75% بفناء داخلي (الأفنية 6% من الأرض على الأقل وضلعها 5 م) و60% من غيره. دورين + 50% ملاحق، أو أرضي + ميزانين + أول + 50% ملاحق. الأمامي 6 م شامل الرصيف.")},
  6: {grp:2, uses:['villa','apt'], src:'rydNat', x:NAT_APT, note:T("مافيش جدول منشور للكود ده. النسب والارتدادات من الاشتراطات الوطنية 2024، وعدد الأدوار أرضي + أول تقدير لحد ما تطلب نظام البناء.")},
  4: {grp:2, uses:['villa','apt'], src:'rydNat', x:NAT_APT, note:T("مافيش جدول منشور للكود ده. النسب والارتدادات من الاشتراطات الوطنية 2024، وعدد الأدوار أرضي + أول تقدير لحد ما تطلب نظام البناء.")},
  234: {grp:2, uses:['villa','apt','mixed','office'], src:'rydNat', x:NAT_APT, note:T("مافيش جدول منشور للكود ده. النسب والارتدادات من الاشتراطات الوطنية 2024، وعدد الأدوار أرضي + أول تقدير لحد ما تطلب نظام البناء.")},
  78: {grp:0, uses:[], src:'rydGeo', x:{}, note:T("مستودعات: قليلة الخطورة أرض 300 م² وتغطية 55% وأمامي 6 م. متوسطة الخطورة أرض 400 م² وتغطية 50% وأمامي 6 م وجانبي وخلفي 3 م وارتفاع 8 م على الأقل. البرنامج مابيصممش مستودعات.")},
  85: {grp:0, uses:[], src:'rydGeo', x:{}, note:T("ورش: أمامي 6 م، ومفيش جانبي ولا خلفي، والتغطية حسب نظام المنطقة. البرنامج مابيصممش ورش.")},
  168: {grp:0, uses:[], src:'rydGeo', x:{}, note:T("استراحات: تغطية الشاليهات 20% + 10% خيام، على شارع تجاري أو مخطط استراحات. البرنامج مابيصممش استراحات.")},
};
RYD_OVR[307] = RYD_OVR[258]; RYD_OVR[308] = RYD_OVR[260]; RYD_OVR[400] = RYD_OVR[272];   // نفس الكود بأرقام تانية في البوابة
function rydZones(){
  const z = {};
  for (const [n, id, cnt] of RYD_ALL) {
    const st = RYD_STATUS[id], uses = st ? ['villa','apt','mixed','office'] : rydUses(n);
    const villa = uses.length === 1 && uses[0] === 'villa';
    const x = villa ? {floors:[[0,2]], covG:0.70, cov:0.70, far:1.2, annex:0.50} : {floors:[[0,2]], covG:0.60, cov:0.60, far:1.2, annex:0.50, front:{r:0.2,min:2,min30:6}, side:2, side6:2, rear:2};
    Object.assign(x, st ? {status:n} : {nopub:true});
    const o = RYD_OVR[id], lbl = n + (st ? '' : ' (' + cnt.toLocaleString('en') + ')');
    const zz = o ? RYD_CODE(lbl + (o.tag || ''), o.uses, o.x, o.src) : RYD_CODE(lbl, uses, x, 'rydNoPub');
    if (o && o.note) for (const u in zz) if (zz[u] && typeof zz[u] === 'object') zz[u].note = o.note;
    if (o) { z['c' + id] = Object.assign(zz, {grp: o.grp}); continue; }
    zz.grp = st ? 1 : 2; z['c' + id] = zz;
  }
  return z;
}
const RYD_TOD = x => Object.assign({minStreet:0, floors:[[0,8]], covG:0.75, cov:0.75, annex:0, minPlot:900, minFront:30, front:{r:0,min:4,min30:4}, side:3, side6:3, rear:4, sideSt:{r:0,min:3}, tod:true,
  src:{floors:'rydTOD', cov:'rydTOD', front:'rydTOD', side:'rydTOD', park:'rydTOD', annex:'rydTOD', minStreet:'rydTOD'}}, x);
const CITIES = {
  riyadh: city(T("الرياض"), T("في الرياض كود نظام البناء هو اللي بيحدد الاستخدام والأدوار ونسبة البناء، مش عرض الشارع. اعرف الكود من البوابة المكانية للأمانة أو من الكروكي واختاره هنا."), {
    apt:{floors:[[0,3]], trafficU:100, src:{floors:'ryd3036', traffic:'rydTraffic'}},   // 3.5 دور = أرضي + 2 + ملحق، على شوارع 30–36 م
    mixed:{trafficU:100, src:{traffic:'rydTraffic'}},
    office:{trafficA:2250, src:{traffic:'rydTraffic'}}
  }, {
    /* أكواد نظام البناء من البوابة المكانية. كود جديد = سطر جديد هنا بنفس الشكل */
    s111:RYD_CODE(T("س 111: سكني فلل، أرضي + أول"), ['villa'], {floors:[[0,2]], covG:0.70, cov:0.70, far:1.2, annex:0.50}),
    m111:RYD_CODE(T("م 111: سكني أو تجاري أو مكاتب، أرضي + أول"), ['villa','apt','mixed','office'], {floors:[[0,2]], covG:0.60, cov:0.60, far:1.2, annex:0.50, front:{r:0.2,min:2,min30:6}, side:2, side6:2, rear:2}),
    /* م 112 من مقال، مش من البوابة: لازم يتأكد. س 221 (شقق ورا العمق التجاري) مالوش أرقام منشورة، فمش مضاف */
    m112:RYD_CODE(T("م 112: سكني أو تجاري أو مكاتب، أرضي + دورين (غير مؤكد)"), ['villa','apt','mixed','office'], {floors:[[0,3]], covG:0.60, cov:0.60, far:1.8, annex:0.50, front:{r:0.2,min:3,min30:6}, side:2, side6:2, rear:2, sideSt:{r:0.2,min:2}}, 'rydNews'),
    /* القطع على محاور النقل 40 م+ وأعصاب الأنشطة ونطاق 800 م من المحطات مابيظهرلهاش كود في البوابة: نظام معدّل. بنحسبها بأرقام م 111 كحد أدنى */
    special:Object.assign(RYD_CODE(T("نظام خاص (القطعة مالهاش كود في البوابة)"), ['villa','apt','mixed','office'], {floors:[[0,2]], covG:0.60, cov:0.60, far:1.2, annex:0.50, front:{r:0.2,min:2,min30:6}, side:2, side6:2, rear:2, special:true}), {grp:1}),
    gen:{name:T("كود تاني (حدود عامة تقديرية)"), grp:2},
    hotdev:Object.assign(RYD_CODE(T("نظام الفنادق المطوّر (4 نجوم وأكتر، شارع 60 م وأكتر)"), ['hotel'], {floors:[[0,15]], covG:0.40, cov:0.40, far:3, annex:0, minStreet:60, front:{r:0,min:12,min30:12}, side:12, side6:12, rear:12, sideSt:{r:0,min:12}, park:{room:1},
      note:T("الفنادق المطوّر: 15 دور جوه عمق 70 م من الشارع، والباقي دورين (مش متمثل في المجسم). موقف لكل غرفة 5 نجوم، ولكل غرفتين 4 نجوم. مايتطبقش في العصب وطريق الملك فهد وشارع العليا.")}, 'rydHot'), {grp:0}),
    compound:Object.assign(RYD_CODE(T("مجمع سكني مغلق (معامل 1.2)"), ['villa','apt'], {floors:[[0,2]], covG:0.60, cov:0.60, far:1.2, annex:0.50, front:{r:0.2,min:3,min30:6}, side:2, side6:2, rear:2, minPlot:20000, nopub:true,
      note:T("المجمع المغلق للاستثمار: 20,000 م² على الأقل والشوارع حواليه من كل الجهات. الأدوار والتغطية مش منشورة (تقدير).")}, 'rydComp'), {grp:2}),
    /* T5.3-TOD: لحد 400 م من محطة مترو على المسار الرياضي. الارتدادات فوق الدور التاني متدرجة ومش متمثلة في المجسم */
    tod:{name:T("المسار الرياضي، حوالين محطة مترو (T5.3)"),
      apt:RYD_TOD({park:{unit:0.5}}), mixed:RYD_TOD({park:{unit:0.5, retail:100}}), office:RYD_TOD({park:{office:43, retail:100}}), hotel:RYD_TOD({park:{room:0.5}})}
  }),
  jeddah: city(T("جدة"), T("من وثيقة المخطط المحلي 1447. التجاري والمكتبي والفندقي محسوبين على الشوارع التجارية الرئيسية. الشوارع التجارية المحلية ومناطق الفلل ليها نظام أقل."), {
    villa:{front:{r:0,min:4,min30:4}, side:1.5, side6:1.5, sideSt:{r:0,min:3}, src:{front:'jedLP', side:'jedLP', floors:'jedLP', cov:'jedLP'}},
    apt:{floors:[[0,4]], covG:0.65, cov:0.75, front:{r:0,min:4,min30:4}, side:2, side6:3, side9:4, sideSt:{r:0,min:3}, park:{unit:1, gfa:150},
         src:{floors:'jedLP', cov:'jedLP', front:'jedLP', side:'jedLP', park:'jedLP'}},
    mixed:{floors:JED_MAIN, minStreet:0, covG:0.60, cov:0.60, front:{r:0,min:5,min30:5}, side:2, side6:3, side9:4, sideSt:{r:0,min:3}, park:{unit:1, gfa:150, retail:25},
           src:{floors:'jedLP', cov:'jedLP', front:'jedLP', side:'jedLP', park:'jedLP'}},
    office:{floors:JED_MAIN, minStreet:0, covG:0.60, cov:0.60, front:{r:0,min:5,min30:5}, side:2, side6:3, side9:4, sideSt:{r:0,min:3}, park:{office:25, retail:25},
            src:{floors:'jedLP', cov:'jedLP', front:'jedLP', side:'jedLP', park:'jedLP'}},
    hotel:{floors:JED_MAIN, minStreet:0, covG:0.60, cov:0.60, front:{r:0,min:5,min30:5}, side:2, side6:3, side9:4, sideSt:{r:0,min:3}, park:{room:'star', room40:true}, traffic:100,
           src:{floors:'jedLP', cov:'jedLP', front:'jedLP', side:'jedLP', park:'jedLP', minStreet:'jedLP'}}
  }),
  madinah: city(T("المدينة المنورة"), T("من وثيقة هيئة تطوير المدينة 1445. اختار نطاق القطعة. الملحق العلوي ممنوع. المنطقة المركزية حول الحرم ليها نظام خاص ومش مغطاة هنا."), {
    villa:{covG:0.60, cov:0.60, annex:0, side:2, side6:2, rear:2, front:{r:0.2,min:3,min30:6}, minPlot:200, minFront:10, fhMax:3.3, src:{cov:'mda1445', front:'mda1445', side:'mda1445', annex:'mda1445'}},
    apt:{covG:0.60, cov:0.60, annex:0, front:{r:0.2,min:3,min30:6}, minPlot:200, minFront:10, fhMax:3.3, park:{unit:1}, src:{cov:'mda1445', front:'mda1445', side:'mda1445', floors:'mda1445', annex:'mda1445', park:'mda1445'}},
    mixed:{minStreet:30, covG:0.60, cov:0.60, annex:0, front:{r:0.2,min:3,min30:6}, minPlot:200, minFront:10, fhMax:3.3, park:{unit:1, retail:45, shop:1}, src:{minStreet:'mda1445', cov:'mda1445', front:'mda1445', floors:'mda1445', annex:'mda1445'}},
    office:{minStreet:30, covG:0.60, cov:0.60, front:{r:0.2,min:3,min30:6}, minPlot:200, minFront:10, src:{minStreet:'mda1445', cov:'mda1445', front:'mda1445', floors:'mda1445'}},
    hotel:{minStreet:30, covG:0.60, cov:0.60, front:{r:0.2,min:3,min30:6}, minPlot:200, minFront:10, src:{minStreet:'mdaHot', cov:'mdaHot', front:'mdaHot', floors:'mdaHot'}}
  }, {
    /* التجاري: مسموح على شوارع 24 م وأكتر جوه طريق الملك عبدالله (الدائري التاني)، و30 م برّه.
       على الشوارع التجارية 40 م وأكتر: ارتفاع المنطقة السكنية + دور. */
    high:{name:T("داخل الدائري الثاني (كثافة عالية)"),
      apt:{floors:[[0,5]], bonus:{area:800, front:20, street:20, floors:9, cov:0.50, side:3}, src:{bonus:'mda1445'}},
      mixed:{minStreet:24, floors:[[24,5],[40,6]]}, office:{minStreet:24, floors:[[24,5],[40,6]]}, hotel:{minStreet:24, floors:[[24,5],[40,6]]}},
    north:{name:T("شمال مخطط الإسكان العام"), apt:{floors:[[0,3]]},
      mixed:{floors:[[30,3],[40,4]]}, office:{floors:[[30,3],[40,4]]}, hotel:{floors:[[30,3],[40,4]]}},
    low:{name:T("كثافة منخفضة (لحد نطاق 1450هـ)"),
      apt:{floors:[[0,3]], bonus:{area:800, front:20, street:30, floors:5, cov:0.50, side:3}, src:{bonus:'mda1445'}},
      mixed:{floors:[[30,3],[40,4]]}, office:{floors:[[30,3],[40,4]]}, hotel:{floors:[[30,3],[40,4]]}},
    sub:{name:T("الضواحي السكنية"), apt:{floors:[[0,3],[30,4]]},
      mixed:{floors:[[30,4],[40,5]]}, office:{floors:[[30,4],[40,5]]}, hotel:{floors:[[30,4],[40,5]]}},
    main:{name:T("على طريق تجاري رئيسي (الـ 21 طريق المسماة)"),
      apt:{floors:[[0,7]], bonus:MDA_MAIN, src:{bonus:'mda1445'}},
      mixed:{minStreet:0, floors:[[0,7]], bonus:MDA_MAIN, src:{bonus:'mda1445'}},
      office:{minStreet:0, floors:[[0,7]], bonus:MDA_MAIN, src:{bonus:'mda1445'}},
      hotel:{minStreet:0, floors:[[0,7]], bonus:MDA_MAIN, src:{bonus:'mdaHot'}}}
  })
};
CITIES.riyadh.zoneLabel = T("كود نظام البناء");
const USE = {
  res:{name:T("سكني"), color:0xe9c896, css:'#e9c896', h:3.3},
  ret:{name:T("تجاري"), color:0xd6127e, css:'#d6127e', h:5.0},
  off:{name:T("مكاتب"), color:0x5aa9c9, css:'#5aa9c9', h:3.8},
  anx:{name:T("ملحق علوي"), color:0xf6e7c8, css:'#f6e7c8', h:3.3},
  hot:{name:T("فندقي"), color:0xb9a3d9, css:'#b9a3d9', h:3.4}
};

/* ============ الحالة ============ */
const $ = id => document.getElementById(id);
const DEF = {city:'riyadh', use:'apt', W:25, D:30, street:20, corner:false, street2:15, floors:0, trade:false, extra:2, util:100, wing:12, court:15, fh:3.3, m1:30, s1:70, m2:50, s2:110, m3:20, s3:150, cost:2200, bcost:2800, land:3500, pRes:6500, pRet:9000, pOff:7000, pHot:8000, star:4, zone:'m111', rawMap:null, rawFile:null, tTxt:'', bu:[], bs:[], bf:[], nb:1, splitDir:'x', gap:'', courtW:'', inner:'', wdir:'z', closeB:'1', pm:'rect', aA:'', aF:'', sN:'', sE:'', sS:'', sW:'', sSt:'S', sArea:'', sAng:90, cTxt:'', cZone:'auto', front:0, raw:null, shape:null, lat:'24.7136', lng:'46.6753', district:'', ov2:{}};
let S = clone(DEF);
try { const s = JSON.parse(localStorage.getItem('tf-state')||'null'); if (s) S = Object.assign(S, s); } catch(e){}
let options = [], sel = 0, lastInfo = null;

function rules(){
  const c = CITIES[S.city], r = clone(c.uses[S.use]);
  const z = c.zones && (c.zones[S.zone] || Object.values(c.zones)[0]), zp = z && z[S.use];
  if (zp) { const p = clone(zp); if (p.src) { Object.assign(r.src, p.src); delete p.src; } Object.assign(r, p); }
  const o = (S.ov2[S.city]||{})[S.use]; if (o) { Object.assign(r, o); r.edited = true; }
  return r;
}
// أقل عرض شارع من غير مستند رسمي = تقدير: بيظهر كتنبيه بس، ومابيمنعش الاستخدام
const minEst = r => !r.edited && (SRC[r.src.minStreet || 'est'] || SRC.est).s === 'est';
// الأدوار الإضافية بشروط: ممكن تبقى أكتر من درجة (المدينة 9 ثم 11)، بناخد أعلى درجة الشروط بتاعتها متحققة
function bonusOf(r){ let best = null; for (const b of [].concat(r.bonus || [])) if (plotArea() >= b.area && frontLen() >= b.front && +S.street >= b.street && (!best || b.floors > best.floors)) best = b; return best; }
const bonusOk = r => !!bonusOf(r);
const plotA = () => plotArea();
function tier(r){ let t = null; for (const e of r.floors) if (S.street >= e[0] && plotA() >= (e[2] || 0)) t = e; if (!t && minEst(r)) t = r.floors[0]; return t; }   // لو الحد الأدنى للشارع تقدير، أقل فئة بتتطبق
function maxFloors(r){ const t = tier(r); let f = t ? t[1] : 0; const B = bonusOf(r); if (B) f = Math.max(f, B.floors); return f; }
function frontSb(r, w){ return w >= 30 ? Math.max(r.front.min30, r.front.min) : Math.max(r.front.min, w * r.front.r); }
function stSb(r, w){ return Math.max(r.sideSt.min, w * r.sideSt.r); }

/* ============ محرك التوليد ============ */
const area = rs => rs.reduce((a,[,,w,d]) => a + w*d, 0);
function ring(x,z,w,d,cw,cd){ const t=(d-cd)/2, s=(w-cw)/2; return [[x,z,w,t],[x,z+d-t,w,t],[x,z+t,s,cd],[x+w-s,z+t,s,cd]]; }

function generate(){
  const nb = Math.max(1, Math.min(4, Math.round(+S.nb || 1)));
  if (nb > 1 && !S._in) return multiGen(nb);
  const info = infoNow(), {r, bw, bd, capG, cap, trade, x0, z0} = info;
  if ((bw < 6 || bd < 6) && !(info.poly && irreg()) || r.notAllowed) return {info, opts:[]};
  if (info.poly && irreg()) return {info, opts: polyShapes(info).map(o => build(o, info))};   // أرض غير منتظمة: كل الخيارات بتتبع شكلها
  const G = shapes(info, capG), U = shapes(info, cap), out = [];
  for (const k in U) out.push({name:k, desc:U[k].desc, upper:U[k].rects, ground:(G[k] || U[k]).rects});
  if (trade || S.use === 'mixed' || S.use === 'office' || S.use === 'hotel') {   // منصة + برج
    const d = Math.min(bd, capG / bw), k = Math.sqrt(Math.min(cap, bw*d) / (bw*d)), tw = bw*k, td = d*k;
    out.push({name:T("منصة + برج"), desc: trade ? T("أرضي كامل وفوقه برج نحيف: نفس المساحة على ارتفاع أكبر.") : T("دور أرضي كامل وفوقه برج أصغر بارتداد."), ground:[[x0,z0,bw,d]], upper:[[x0+(bw-tw)/2, z0+(d-td)/2, tw, td]]});
  }
  return {info, opts: out.map(o => build(o, info))};
}
// حدود الأرض والاشتراطات لاستخدام واحد (S.use الحالي)
function infoNow(){
  const r = rules(), W = +S.W, D = +S.D, plot = plotArea(), util = Math.min(1, Math.max(0.3, S.util/100));
  const mf = maxFloors(r), mfx = mf || r.floors[0][1], baseN = S.floors > 0 ? Math.min(+S.floors, mfx) : mfx;   // مايزيدش عن المسموح
  const bonus = bonusOk(r) && baseN > (tier(r)||[0,0])[1];
  if (bonus) { const B = bonusOf(r); r.cov = r.covG = Math.min(r.cov, B.cov); if (B.side) { r.side = Math.max(r.side, B.side); r.side6 = Math.max(r.side6, B.side); } }   // الأدوار الزيادة بشرط نسبة بناء أقل وارتداد جار أكبر
  // التعلية مقابل المساحة: نفس الـ GFA بتاع الأدوار المسموحة، بس على أدوار أكتر ومساحة دور أقل
  const trade = !!S.trade && S.use !== 'villa';
  const typH = S.use === 'office' ? USE.off.h : S.use === 'hotel' ? USE.hot.h : +S.fh, gH = (S.use === 'mixed' || S.use === 'office' || S.use === 'hotel') ? USE.ret.h : +S.fh;
  const wideSt = S.corner ? Math.max(+S.street, +S.street2) : +S.street;
  const Hmax = wideSt * r.hRatio;
  const nMaxH = Math.max(1, 1 + Math.floor((Hmax - gH - (r.annex ? +S.fh : 0)) / typH));
  const nF = trade ? baseN + Math.max(0, +S.extra) : baseN;
  const side = nF > 8 && r.side9 ? r.side9 : nF > 5 ? r.side6 : r.side;
  const fs = frontSb(r, +S.street), sl = S.corner ? Math.max(side, stSb(r, +S.street2)) : side;
  const x0 = sl, z0 = fs, bw = W - sl - side, bd = D - fs - r.rear;
  const capG = r.covG * plot * util;
  let capStd = r.cov * plot * util;
  if (r.far && baseN > 1) capStd = Math.max(0, Math.min(capStd, (r.far * plot - capG) / (baseN - 1)));   // معامل البناء بيقلل الأدوار العليا (الملحق مش محسوب)
  const budget = capG + Math.max(0, baseN - 1) * capStd;
  const cap = trade && nF > 1 ? Math.min(capStd, (budget - capG) / (nF - 1)) : capStd;
  const tMax = (tier(r)||[])[3];   // أقصى أدوار بمعامل البناء لو النظام محدده (جدة)
  const allowedN = trade ? Math.max(mf, tMax ? Math.min(tMax, 60) : nMaxH) : mf;
  const info = {r, plot, poly: polyLocal(), north: S.pm !== 'rect' && S.shape ? S.shape.north : null, fs, sl, side, x0, z0, bw, bd, cap, capG, capStd, budget, mf, nF, baseN, allowedN, tMax, bonus, trade, Hmax, nMaxH, typH, gH, blocked: (+S.street < r.minStreet && !minEst(r)) || !!r.notAllowed, narrowEst: +S.street < r.minStreet && minEst(r)};
  return info;
}

/* تقسيم الأرض لأكتر من مبنى: كل مبنى بياخد جزء من المساحة القابلة للبناء، وبينهم مسافة فاصلة.
   نسبة البناء ومعامل البناء بيتوزعوا بالتساوي، فالمجموع بيفضل في حدود الاشتراطات على الأرض كلها. */
// الفاصل = ارتداد الجار لكل مبنى من الناحيتين (2 × الجار). المستخدم يقدر يكبّره بس، مش يقلّله عن كده
const gapMin = side => 2 * side;
const gapOf = I => Math.max(gapMin(I.side), +S.gap > 0 ? +S.gap : 0);
// كل مبنى ممكن يبقى ليه استخدام مختلف: بنحسب اشتراطات كل استخدام لوحده، وحدود الأرض (الارتدادات) بتاخد الأشد
function withUse(k, fn){
  const save = {use: S.use, floors: S.floors}, bu = (S.bu || [])[k], bf = +(S.bf || [])[k];
  if (bu && BASE[bu]) S.use = bu; if (bf > 0) S.floors = bf; S._in = 1;
  try { return fn(); } finally { S.use = save.use; S.floors = save.floors; delete S._in; }
}
const bUse = k => ((S.bu || [])[k] && BASE[S.bu[k]]) ? S.bu[k] : S.use;
// النصيب = % من المساحة القابلة للبناء. آخر مبنى = 100% − الفواصل − باقي المباني، فالمجموع دايماً 100%
let gapPct = 0;
function shares(nb){
  const G = Math.min(60, gapPct), free = 100 - G, v = Array.from({length: nb - 1}, (_, k) => Math.max(0, parseFloat((S.bs || [])[k]) || 0));
  if (!v.some(x => x > 0)) return Array.from({length: nb}, () => 1 / nb);
  const eq = free / nb, w = v.map(x => x > 0 ? x : eq), last = Math.max(free * 0.05, free - w.reduce((a, b) => a + b, 0)), all = w.concat(last), t = all.reduce((a, b) => a + b, 0);
  return all.map(x => x / t);
}
// المبنى بيميل ناحية جاره: الأول يمين (+1)، الأخير شمال (−1)، اللي في النص مالوش ميل. كده الجناح الواحد بيبقى على الفاصل
// والمساحة المفتوحة بتروح للأطراف، فالمسافة الظاهرة بين المباني = الفاصل المطلوب بس
const pullOf = (k, nb) => nb < 2 ? 0 : k === 0 ? 1 : k === nb - 1 ? -1 : 0;
function multiGen(nb){
  const I = withUse(-1, infoNow), Is = Array.from({length: nb}, (_, k) => withUse(k, infoNow)), sh = shares(nb);
  const W = +S.W, D = +S.D, x0 = Math.max(...Is.map(J => J.x0)), z0 = Math.max(...Is.map(J => J.z0));
  const x1 = W - Math.max(...Is.map(J => W - J.x0 - J.bw)), z1 = D - Math.max(...Is.map(J => D - J.z0 - J.bd));
  const side = Math.max(...Is.map(J => J.side));
  Object.assign(I, {nb, x0, z0, bw: x1 - x0, bd: z1 - z0, side, uses: Is.map((J, k) => bUse(k)), shares: sh});
  const gap = gapOf({side}); I.gap = gap; I.gapLow = +S.gap > 0 && +S.gap < gapMin(side) - 1e-6;
  const bad = Is.map((J, k) => J.r.notAllowed ? k : -1).filter(k => k >= 0);
  if (bad.length) { I.useFail = bad.map(k => T`المبنى ${k + 1}: ${BASE[bUse(k)].label}`).join('، '); return {info: I, opts: []}; }
  const alongX = S.splitDir !== 'z';
  if (I.poly && irreg()) return multiPoly(I, Is, sh, gap, alongX);
  const len = alongX ? I.bw : I.bd, free = len - (nb - 1) * gap;
  I.split = {tot: len, areas: sh.map(f => f * free), gapA: (nb - 1) * gap};
  if (free < 6 * nb) { I.splitFail = true; return {info: I, opts: []}; }
  if (sh.some(f => f * free < 6)) { I.splitFail = I.shareFail = true; return {info: I, opts: []}; }
  let off = 0;
  const subs = Is.map((J, k) => { const part = free * sh[k], o = Object.assign({}, J, alongX ? {x0: x0 + off, bw: part, z0, bd: I.bd} : {z0: z0 + off, bd: part, x0, bw: I.bw}, {capG: J.capG * sh[k], cap: J.cap * sh[k], capStd: J.capStd * sh[k], budget: J.budget * sh[k], pull: alongX ? pullOf(k, nb) : 0}); off += part + gap; return o; });
  const SH = subs.map((J, k) => withUse(k, () => ({G: shapes(J, J.capG), U: shapes(J, J.cap)})));
  const out = [];
  for (const name in SH[0].U) {
    if (!SH.every(x => x.U[name])) continue;
    const bs = subs.map((J, k) => withUse(k, () => build({name, desc: SH[k].U[name].desc, upper: SH[k].U[name].rects, ground: (SH[k].G[name] || SH[k].U[name]).rects}, J)));
    out.push(mergeB(bs, I, T`${nb} مباني — ${name}`, SH[0].U[name].desc, Is));
  }
  return {info: I, opts: out};
}
/* أرض غير منتظمة + أكتر من مبنى: بنقسم المساحة القابلة للبناء (بعد الارتدادات) بالمساحة حسب نصيب كل مبنى،
   والفاصل بين المباني بيتشال من حوالين خط التقسيم. المباني + الفواصل = 100% من المساحة القابلة للبناء. */
function polySplit(I, sh, gap, ax){
  const ok = buildable(I), P = I.poly, st = 0.5, T0 = Math.min(...P.map(p => ax ? p[0] : p[1])), T1 = Math.max(...P.map(p => ax ? p[0] : p[1])), U0 = Math.min(...P.map(p => ax ? p[1] : p[0])), U1 = Math.max(...P.map(p => ax ? p[1] : p[0]));
  const cols = [];
  for (let t = T0; t < T1; t += st) { let c = 0; for (let u = U0; u < U1; u += st) if (ax ? ok(t + st / 2, u + st / 2) : ok(u + st / 2, t + st / 2)) c++; cols.push(c * st * st); }
  const tot = cols.reduce((a, b) => a + b, 0); if (tot < 1) return null;
  const at = A => { let c = 0; for (let i = 0; i < cols.length; i++) { if (c + cols[i] >= A) return T0 + (i + (A - c) / Math.max(1e-9, cols[i])) * st; c += cols[i]; } return T1; };
  const areaIn = (a, b) => cols.reduce((s2, c, i) => { const x0 = T0 + i * st, x1 = x0 + st, o2 = Math.max(0, Math.min(b, x1) - Math.max(a, x0)); return s2 + c * o2 / st; }, 0);
  let acc = 0; const cuts = sh.slice(0, -1).map(f => at(tot * (acc += f)));
  const wins = sh.map((_, k) => ({ax, a: k ? cuts[k - 1] + gap / 2 : -1e9, b: k < sh.length - 1 ? cuts[k] - gap / 2 : 1e9}));
  const areas = wins.map(w => areaIn(w.a, w.b)), gapA = tot - areas.reduce((a, b) => a + b, 0);
  return {wins, tot, areas, gapA};
}
function multiPoly(I, Is, sh, gap, alongX){
  const sb = {fs: Math.max(...Is.map(J => J.fs)), side: Math.max(...Is.map(J => J.side)), sl: Math.max(...Is.map(J => J.sl)), rear: Math.max(...Is.map(J => J.r.rear))};
  I.sb = sb;
  const sp = polySplit(I, sh, gap, alongX);
  if (!sp || sp.areas.some(a => a < 80)) { I.splitFail = true; I.shareFail = !!sp && sp.areas.filter(a => a >= 80).length > 0; return {info: I, opts: []}; }
  I.split = sp;
  const subs = Is.map((J, k) => Object.assign({}, J, {sb, win: sp.wins[k], pull: alongX ? pullOf(k, Is.length) : 0, poly: I.poly, capG: J.capG * sh[k], cap: J.cap * sh[k], capStd: J.capStd * sh[k], budget: J.budget * sh[k]}));
  const SH = subs.map((J, k) => withUse(k, () => polyShapes(J))), out = [];
  for (const o0 of SH[0]) {
    const os = SH.map(L => L.find(x => x.name === o0.name)); if (os.some(x => !x)) continue;
    const bs = subs.map((J, k) => withUse(k, () => build(os[k], J)));
    out.push(mergeB(bs, I, T`${Is.length} مباني — ${o0.name}`, o0.desc, Is));
  }
  return {info: I, opts: out};
}
// دمج نتايج المباني في خيار واحد على مستوى الأرض
function mergeB(bs, I, name, desc, Is){
  const L = Math.max(...bs.map(b => b.floors.length));
  const floors = Array.from({length: L}, (_, k) => {
    const ps = bs.map((b, j) => b.floors[k] && Object.assign({}, b.floors[k], {bld: j})).filter(Boolean), f0 = ps[0];
    return {i: k, use: f0.use, h: f0.h, elev: Math.min(...ps.map(x => x.elev)), parts: ps, rects: [].concat(...ps.map(x => x.rects)), spaces: [].concat(...ps.map(x => x.spaces)), a: ps.reduce((s, x) => s + x.a, 0), nsa: ps.reduce((s, x) => s + x.nsa, 0), units: ps.reduce((s, x) => s + (x.units || 0), 0)};
  });
  const sum = f => bs.reduce((s, b) => s + f(b), 0), sumO = key => { const o = {}; for (const b of bs) for (const k in b[key]) o[k] = (o[k] || 0) + b[key][k]; return o; };
  const by = sumO('by'), nsa = sumO('nsa'), cnt = sumO('cnt');
  const gfa = sum(b => b.gfa), foot = sum(b => b.foot), need = sum(b => b.need), units = bs.reduce((s, b, k) => s + (I.uses[k] === 'hotel' ? 0 : b.units), 0), rooms = sum(b => b.rooms);
  const surf = I.fs >= 5.5 ? Math.floor(I.bw / 2.5) : 0, perB = Math.floor(I.plot * 0.85 / 30);
  const nB = Math.ceil(Math.max(0, need - surf) / Math.max(1, perB)), bArea = nB * I.plot;
  const cost = gfa * S.cost + bArea * S.bcost, landC = I.plot * S.land, rev = nsa.res*S.pRes + nsa.ret*S.pRet + nsa.off*S.pOff + nsa.hot*S.pHot;
  const sh = I.shares, covG = sh.reduce((s, f, k) => s + f * Is[k].r.covG, 0), far = Is.every(J => J.r.far) ? sh.reduce((s, f, k) => s + f * Is[k].r.far, 0) : 0;
  const gNoA = gfa - sum(b => (b.floors.find(f => f.use === 'anx') || {a: 0}).a);
  const blds = bs.map((b, k) => ({k, use: I.uses[k], label: BASE[I.uses[k]].label, share: sh[k], nF: b.floors.filter(f => f.use !== 'anx').length, anx: b.floors.some(f => f.use === 'anx'), height: b.height, gfa: b.gfa, foot: b.foot, nsa: b.nsa.res + b.nsa.ret + b.nsa.off + b.nsa.hot, units: b.units, rooms: b.rooms, shops: b.cnt.shop, offices: b.cnt.office, need: b.need, ok: b.checks.filter(c => !c.pl).every(c => c.ok)}));
  const checks = [
    {t: T("الاستخدامات مسموحة في كود الأرض"), ok: true, v: [...new Set(I.uses.map(u => BASE[u].label))].join('، ')},
    ...(far ? [{t: T("معامل البناء (الأرض كلها)"), ok: gNoA <= far * I.plot + 1, v: T`${(gNoA / I.plot).toFixed(2)} من ${f2(far)} (الملحق مش محسوب)`}] : []),
    {t: T("نسبة بناء الأرضي (الأرض كلها)"), ok: foot <= covG * I.plot + 0.5, v: T`${pct(foot / I.plot)} من ${pct(covG)}`},
    {t: T("المسافة بين المباني"), ok: I.gap >= 2 * I.side - 0.01, v: T`${f2(I.gap)} م. الحد الأدنى = ارتداد الجار ${f2(I.side)} م لكل مبنى من الناحيتين = ${f2(2 * I.side)} م`},
    ...[].concat(...bs.map((b, k) => b.checks.filter(c => !c.pl).map(c => Object.assign({}, c, {t: T`مبنى ${k + 1} (${BASE[I.uses[k]].label}): ` + c.t})))),
    {t: T("المواقف"), ok: nB <= 4, v: nB > 4 ? T`محتاج ${nB} بدروم` : T`${need} مطلوب`}
  ];
  const typMax = Math.max(0, ...floors.filter(f => f.i > 0 && f.use !== 'anx').map(f => f.a));
  return {name, desc, floors, foot, gfa, by, nsa, units, rooms, cnt, mix: {n: units, cnt: [cnt.u1 || 0, cnt.u2 || 0, cnt.u3 || 0]}, lifts: sum(b => b.lifts), core: bs[0].core, cores: [].concat(...bs.map(b => b.cores || [b.core])), nb: bs.length, blds,
    shops: cnt.shop || 0, need, surf, perB, nB, bArea, cost, landC, rev, profit: rev - cost - landC, height: Math.max(...bs.map(b => b.height)), far: gfa / I.plot, typMax, checks, ok: checks.every(c => c.ok)};
}

// مجموعات التخطيط: كل كتلة ليها core. الكتلة الكبيرة (فوق 1200 م² في الدور) بتتقسم لأجزاء لحد 40 م، كل جزء بسلم وأسانسير
// (مسافة الهروب لأقرب سلم بتفضل معقولة)
function lgroups(rs){
  const out = [];
  for (const g of islands(rs)) {
    if (g.reduce((s, r) => s + r[2] * r[3], 0) <= 1200) { out.push(g); continue; }
    const ps = [];
    for (const [x, z, w, d] of g) { const hor = w >= d, L = hor ? w : d, n = Math.max(1, Math.ceil(L / 40)); for (let i = 0; i < n; i++) ps.push(hor ? [x + i * w / n, z, w / n, d] : [x, z + i * d / n, w, d / n]); }
    // نجمع الأجزاء اللي جنب بعض لحد حوالي 900 م² لكل core
    ps.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const left = ps.slice();
    while (left.length) {
      const grp = [left.shift()]; let A = grp[0][2] * grp[0][3], grow = true;
      while (grow && A < 900) { grow = false; for (let i = 0; i < left.length; i++) if (grp.some(r => islands([r, left[i]]).length === 1) && A + left[i][2] * left[i][3] <= 1300) { A += left[i][2] * left[i][3]; grp.push(left.splice(i, 1)[0]); grow = true; break; } }
      out.push(grp);
    }
  }
  return out;
}
// تجميع المستطيلات اللي لازقة في بعض (كتلة واحدة)
function islands(rs){
  const n = rs.length, par = rs.map((_, i) => i), f = i => par[i] === i ? i : (par[i] = f(par[i]));
  const touch = (a, b) => a[0] <= b[0] + b[2] + .05 && b[0] <= a[0] + a[2] + .05 && a[1] <= b[1] + b[3] + .05 && b[1] <= a[1] + a[3] + .05 &&
    (Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]) > .5 || Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]) > .5);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (touch(rs[i], rs[j])) par[f(i)] = f(j);
  const g = {}; rs.forEach((r, i) => (g[f(i)] = g[f(i)] || []).push(r)); return Object.values(g);
}
/* أرض غير منتظمة: المساحة القابلة للبناء = نقط جوه الأرض وبعيدة عن كل ضلع بقدر ارتداده
   (ضلع الشارع = الارتداد الأمامي، الضلع اللي ورا = الخلفي، والباقي = الجار) */
function buildable(I){
  const P = I.poly, n = P.length, B = I.sb || {fs: I.fs, side: I.side, sl: I.sl, rear: I.r.rear}, Wn = I.win;
  const E = P.map((p, i) => { const q = P[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L;
    const d = i === 0 || ny < -0.9 ? B.fs : ny > 0.7 ? B.rear : (S.corner && nx < -0.7 ? B.sl : B.side); return {p, dx, dy, L2: L * L, d}; });
  const inside = (x, y) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  return (x, y) => { if (Wn) { const t = Wn.ax ? x : y; if (t < Wn.a || t > Wn.b) return false; } if (!inside(x, y)) return false; for (const e of E) { let t = ((x - e.p[0]) * e.dx + (y - e.p[1]) * e.dy) / e.L2; t = Math.max(0, Math.min(1, t)); if (Math.hypot(x - e.p[0] - t * e.dx, y - e.p[1] - t * e.dy) < e.d - 1e-6) return false; } return true; };
}
// حد البناء للرسم: كل ضلع بيتزق لجوه بقدر ارتداده، والأركان = تقاطع الخطوط المزقوقة
function insetPoly(I){
  const P = I.poly, n = P.length, B = I.sb || {fs: I.fs, side: I.side, sl: I.sl, rear: I.r.rear};
  let A = 0; for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n]; A += p[0] * q[1] - q[0] * p[1]; }
  const sg = A > 0 ? 1 : -1;
  const L = P.map((p, i) => { const q = P[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy) || 1, nx = dy / len, ny = -dx / len;
    const d = i === 0 || ny < -0.9 ? B.fs : ny > 0.7 ? B.rear : (S.corner && nx < -0.7 ? B.sl : B.side), ix = -sg * dy / len, iy = sg * dx / len;
    return {p: [p[0] + ix * d, p[1] + iy * d], dx, dy}; });
  const out = [];
  for (let i = 0; i < n; i++) { const a = L[(i + n - 1) % n], b = L[i], den = a.dx * b.dy - a.dy * b.dx;
    if (Math.abs(den) < 1e-9) { out.push(b.p); continue; }
    const t = ((b.p[0] - a.p[0]) * b.dy - (b.p[1] - a.p[1]) * b.dx) / den; out.push([a.p[0] + a.dx * t, a.p[1] + a.dy * t]); }
  return out.every(q => q.every(isFinite)) ? out : null;
}
// شرايح بعمق dep من الشارع لورا، كل شريحة بتاخد أعرض جزء جوه المساحة القابلة للبناء، وبين الشرايح gap
function polyBands(I, dep, gap){
  const ok = buildable(I), P = I.poly, xs = P.map(p => p[0]), Y1 = Math.max(...P.map(p => p[1])), X0 = Math.min(...xs), X1 = Math.max(...xs), st = 0.25, bands = [];
  const ivs = (z, h) => { const rows = [z + .02]; for (let y = z + 1.5; y < z + h - .02; y += 1.5) rows.push(y); rows.push(z + h - .02);
    const out = []; let a = null;
    for (let x = X0; x <= X1 + 1e-9; x += st) { const g = rows.every(y => ok(x, y)); if (g && a === null) a = x; if (a !== null && (!g || x + st > X1 + 1e-9)) { const b = g ? x : x - st; if (b - a >= 12) out.push([a, b]); a = null; } }
    return out; };
  let z = (I.sb || I).fs;
  while (z + 6 <= Y1) {
    let got = null;
    for (let h = Math.min(dep, Y1 - z); h >= 6; h -= 1) { const iv = ivs(z, h); if (iv.length) { got = {z, h, iv}; break; } }
    if (!got) { z += 1; continue; }
    bands.push(got); z += got.h + gap;
  }
  return bands;
}
// نقص من الشرايح اللي ورا لحد ما المساحة توصل للمسموح (cap)
function bandsCap(bands, cap){
  const out = []; let A = 0;
  for (const b of bands) {
    const w = b.iv.reduce((s, [a, c]) => s + c - a, 0), a = w * b.h;
    if (A + a <= cap + .01) { out.push(...b.iv.map(([x0, x1]) => [x0, b.z, x1 - x0, b.h])); A += a; continue; }
    const h = (cap - A) / w; if (h >= 6) out.push(...b.iv.map(([x0, x1]) => [x0, b.z, x1 - x0, h]));
    break;
  }
  return out;
}
/* مبنى واحد متصل: الشرايح بيربطها "عمود فقري" (جناح طولي) على جنب واحد، فالأفنية بتبقى تجاويف مفتوحة
   على الناحية التانية (شكل مشط / E) بدل أبراج منفصلة. بنختار مكان العمود اللي يربط أكبر عدد من الشرايح. */
function combCap(I, bands, cap, sw){
  if (bands.length < 2) return bandsCap(bands, cap);
  const ok = buildable(I), main = b => b.iv.reduce((m, v) => v[1] - v[0] > m[1] - m[0] ? v : m);
  const fits = (x, z0, h) => { for (let z = z0 + .05; z <= z0 + h - .05 + 1e-9; z += Math.max(.5, (h - .1) / 4)) for (let x2 = x + .05; x2 <= x + sw - .05 + 1e-9; x2 += (sw - .1) / 4) if (!ok(x2, z)) return false; return true; };
  const link = (x, i) => { const a = main(bands[i]), b = main(bands[i + 1]), z = bands[i].z + bands[i].h, h = bands[i + 1].z - z;
    return x >= Math.max(a[0], b[0]) - 1e-6 && x + sw <= Math.min(a[1], b[1]) + 1e-6 && (h < .05 || fits(x, z, h)); };
  const cands = []; for (const b of bands) { const m = main(b); cands.push(m[0], m[1] - sw); }
  let best = null;
  for (const x of cands) { let n = 0; for (let i = 0; i < bands.length - 1; i++) { if (link(x, i)) n++; else break; } if (!best || n > best[1]) best = [x, n]; }
  const out = []; let A = 0;
  for (let i = 0; i < bands.length; i++) {
    const b = bands[i], w = b.iv.reduce((s2, [a, c]) => s2 + c - a, 0);
    if (i > 0) {   // العمود بين الشريحة اللي فاتت ودي
      if (!best || i > best[1]) break;   // الشرايح اللي مش مربوطة مش بتتحسب: المبنى يفضل قطعة واحدة
      const z = bands[i - 1].z + bands[i - 1].h, h = b.z - z;
      if (A + sw * h + 6 * w > cap + .01) break;
      if (h > .05) { out.push([best[0], z, sw, h]); A += sw * h; }
    }
    if (A + w * b.h <= cap + .01) { out.push(...b.iv.map(([x0, x1]) => [x0, b.z, x1 - x0, b.h])); A += w * b.h; continue; }
    const h = (cap - A) / w; if (h >= 6) out.push(...b.iv.map(([x0, x1]) => [x0, b.z, x1 - x0, h]));
    break;
  }
  return out;
}
/* مبنى واحد بيلف على حدود الأرض حوالين فناء كبير في النص (perimeter block):
   جناح على الشارع + جناح ورا + جناحين على الجنبين بيمشوا مع ميل حدود الأرض (كل ~15 م خطوة).
   لو المساحة أكبر من المسموح بنقلل عمق الجناح لحد 10 م، وبعدها بنقص من الجناح الخلفي. */
function ringShape(I, dep, court, cap, inner = 0){
  const ok = buildable(I), P = I.poly, xs = P.map(p => p[0]), Y1 = Math.max(...P.map(p => p[1])), X0 = Math.min(...xs), X1 = Math.max(...xs), st = 0.25;
  const span = (z, h) => { const rows = [z + .02]; for (let y = z + 1.5; y < z + h - .02; y += 1.5) rows.push(y); rows.push(z + h - .02);
    let best = null, a = null; for (let x = X0; x <= X1 + 1e-9; x += st) { const g = rows.every(y => ok(x, y)); if (g && a === null) a = x; if (a !== null && (!g || x + st > X1 + 1e-9)) { const b = g ? x : x - st; if (!best || b - a > best[1] - best[0]) best = [a, b]; a = null; } }
    return best && best[1] - best[0] >= 12 ? best : null; };
  for (let d = dep; d >= 10; d -= 1) {
    let zf = (I.sb || I).fs, F = null; while (zf + d <= Y1 && !(F = span(zf, d))) zf += .5;
    if (!F) return null;
    let zb = Y1 - d, B = null; while (zb > zf + d && !(B = span(zb, d))) zb -= .5;
    const out = [[F[0], zf, F[1] - F[0], d]];
    if (!B || zb - (zf + d) < court) {   // الأرض مش عميقة كفاية لفناء: جناحين بس (أمامي وخلفي) أو بلوك واحد
      if (B && zb - (zf + d) >= 8) out.push([B[0], zb, B[1] - B[0], d]);
    } else {
      if (S.closeB !== '0') out.push([B[0], zb, B[1] - B[0], d]);   // الجناح الخلفي (ممكن يتساب مفتوح: شكل U)
      const z1 = zf + d, L = zb - z1, n = Math.max(1, Math.round(L / 15)), hz = S.wdir === 'x', lw = [], rw = [];
      for (let k = 0; k < n; k++) { const a = z1 + k * L / n, h = L / n, M = span(a, h); if (!M) continue;
        if (M[1] - M[0] >= 2 * d + court) { const l = [M[0], a, d, h], r = [M[1] - d, a, d, h]; out.push(l, r); lw.push(l); rw.push(r);
          // الفناء عريض: أجنحة جوه بتربط الأمامي بالخلفي وبتقسم الفناء لأفنية (كل فناء ≥ court)، والمبنى يفضل واحد متصل
          const k = Math.min(inner, Math.floor((M[1] - M[0] - 2 * d - court) / (d + court)));
          if (k > 0 && !hz) { const gap = (M[1] - M[0] - (k + 2) * d) / (k + 1); for (let j = 1; j <= k; j++) out.push([M[0] + j * (d + gap), a, d, h]); } }
        else { const w = Math.min(M[1] - M[0], d); out.push([I.pull > 0 ? M[1] - w : M[0], a, w, h]); } }
      // أجنحة داخلية موازية للشارع: بتربط الجناحين الجانبيين، وبينها أفنية بالعرض المطلوب
      if (hz && inner > 0) { let k = 0;
        for (let z = z1 + court; z + d <= zb - court + .01 && k < inner; z += d + court) {
          const ov = r => r[1] < z + d - .01 && r[1] + r[3] > z + .01, Ls = lw.filter(ov), Rs = rw.filter(ov); if (!Ls.length || !Rs.length) continue;
          const a = Math.max(...Ls.map(r => r[0] + r[2])), b = Math.min(...Rs.map(r => r[0])); if (b - a >= 6) { out.push([a, z, b - a, d]); k++; } } }
    }
    const A = area(out);
    if (A <= cap + .01 || d === 10) {
      if (A <= cap + .01) return out;
      // لسه أكبر: نقص الجناح الخلفي والجنبي من ورا
      return trim(out, cap);
    }
  }
  return null;
}
function polyShapes(I){
  const dep = Math.max(12, +S.wing || 12), out = [];
  const stack = polyBands(I, dep, 0), bars = polyBands(I, dep, Math.max(6, 2 * I.side, dep * 0.6));
  // الأدوار العليا لازم يبقى بين الشرايح فناء إضاءة (6 م على الأقل، تقديري) عشان كل شقة يبقى ليها شباك
  // الفناء بين الأجنحة على قد الارتفاع: 8 م على الأقل أو ثلث ارتفاع المبنى (تقدير للإضاءة والخصوصية)
  const lit = polyBands(I, dep, +S.courtW > 0 ? +S.courtW : Math.max(8, (I.nF || 1) * (I.typH || 3.3) / 3));
  const sw = Math.max(9, Math.min(dep, 12));
  const mk = (name, desc, b, bu, comb) => { const g = comb ? combCap(I, b, I.capG, sw) : bandsCap(b, I.capG), u = comb ? combCap(I, bu || b, I.cap, sw) : bandsCap(bu || b, I.cap); if (u.length && g.length) out.push({name, desc, ground: g, upper: u}); };
  // المنصة الأرضية (أرضي مقفول) بس للتجاري والمكاتب والفندق. السكني: الأرضي نفس شكل الأدوار، والأفنية مفتوحة ومشجرة
  const podium = /mixed|office|hotel/.test(S.use);
  mk(T("يتبع شكل الأرض"), podium ? T("منصة أرضية بتملا المساحة القابلة للبناء، وفوقها مبنى واحد متصل على شكل مشط: أجنحة مربوطة بجناح طولي وبينها أفنية إضاءة.") : T("مبنى واحد متصل على شكل مشط من الأرضي للسطح: أجنحة مربوطة بجناح طولي، وبينها أفنية مفتوحة ومشجرة."), podium ? stack : lit, lit, true);
  // مبنى واحد بشكل الأرض حوالين فناء: الأرضي والمتكرر نفس الشكل (والتجاري/المكاتب: أرضي مقفول بالمنصة)
  { const court = +S.courtW > 0 ? +S.courtW : Math.max(12, (I.nF || 1) * (I.typH || 3.3) / 2), inn = S.inner === '' || S.inner == null ? 9 : +S.inner, u = ringShape(I, dep, court, I.cap), g = podium ? combCap(I, stack, I.capG, sw) : ringShape(I, dep, court, I.capG);
    if (u && g && u.length > 2) out.unshift({name: T("مبنى واحد بفناء"), desc: T("مبنى واحد متصل بيلف على حدود الأرض (بيمشي مع ميل الحدود) حوالين فناء كبير في النص. كل جناح ليه سلم وأسانسير، وكل الشقق على واجهة."), ground: g, upper: u});
    const u2 = ringShape(I, dep, court, I.cap, inn), g2 = podium ? combCap(I, stack, I.capG, sw) : ringShape(I, dep, court, I.capG, inn);
    if (u2 && g2 && inn > 0 && area(u2) > area(u || []) * 1.03) out.unshift({name: T("مبنى واحد بأفنية"), desc: T("مبنى واحد متصل بشكل الأرض: سور من الأجنحة على الحدود، وأجنحة جوه بتقسم النص لأفنية إضاءة. مساحة أكبر من الفناء الواحد، وبرضه مبنى واحد مش مباني منفصلة."), ground: g2, upper: u2}); }
  if (bars.length > 1) mk(T("أجنحة متوازية"), T("أجنحة منفصلة على عرض الأرض بينها أفنية واسعة، وكل جناح ليه سلم وأسانسير."), bars);
  return out;
}

// الأشكال لمساحة دور معينة (cap)
function shapes(I, cap){
  const {x0, z0, bw, bd} = I, out = {}, wing = Math.max(6, +S.wing || 12);
  const add = (k, desc, rects) => { if (rects.every(([,,w,d]) => w >= 4 && d >= 4)) out[k] = {desc, rects}; };
  { const d = Math.min(bd, cap / bw); add(T("بلوك واحد"), T("مستطيل واحد على الواجهة بأقصى مساحة."), [[x0,z0,bw,d]]); }
  { const full = bw*bd, courtA = Math.max(full - cap, full*(+S.court||15)/100, 36), k = Math.sqrt(Math.min(0.9, courtA/full)), cw = bw*k, cd = bd*k;
    if ((bw-cw)/2 >= 6 && (bd-cd)/2 >= 6) add(T("فناء داخلي"), T("حلقة حوالين فناء في النص: إضاءة وتهوية لكل الشقق."), ring(x0,z0,bw,bd,cw,cd)); }
  { const wd = Math.min(wing, bw/3);
    if (bw >= 2*wd + 6) { const L = Math.min(bd - wd, (cap - bw*wd) / (2*wd));
      if (L >= 6) add(T("شكل U"), T("واجهة كاملة وجناحين لورا، والفناء مفتوح على الخلف."), [[x0,z0,bw,wd],[x0,z0+wd,wd,L],[x0+bw-wd,z0+wd,wd,L]]); } }
  { const wd = Math.min(wing, bw/2.2);
    if (bw >= wd + 6) { const L = Math.min(bd - wd, (cap - bw*wd) / wd);
      if (L >= 6) add(T("شكل L"), T("واجهة على الشارع وجناح جانبي، ومساحة مفتوحة كبيرة."), [[x0,z0,bw,wd],[I.pull > 0 ? x0+bw-wd : x0,z0+wd,wd,L]]); } }
  { const gap = Math.max(6, Math.min(10, bd*0.2)); let d = Math.min(wing + 2, (bd-gap)/2);
    if (d >= 8) { d = Math.min(d, cap/(2*bw));
      if (d >= 6) add(T("بلوكين"), T("مبنيين على الواجهة والخلف بينهم ممر مفتوح."), [[x0,z0,bw,d],[x0,z0+bd-d,bw,d]]); } }
  return out;
}

// لو المساحة أكبر من المسموح، نقصّر عمق كل جزء من الخلف بنفس النسبة
function trim(rs, cap){ const a = area(rs); if (a <= cap + 0.01) return rs; const k = cap / a; return rs.map(([x,z,w,d]) => [x, z, w, d*k]); }

const MIX = [['m1','s1',T("غرفة")],['m2','s2',T("غرفتين")],['m3','s3',T("3 غرف")]];
function unitMix(nsa){
  const ps = MIX.map(([m]) => Math.max(0, +S[m]||0)), tot = ps.reduce((a,b) => a+b, 0) || 1;
  const avg = MIX.reduce((a,[m,sz],i) => a + ps[i]/tot * Math.max(25, +S[sz]||100), 0);
  const n = Math.floor(nsa / avg);
  const raw = ps.map(p => n * p / tot), cnt = raw.map(Math.floor);
  let left = n - cnt.reduce((a,b) => a+b, 0);
  raw.map((v,i) => [v - cnt[i], i]).sort((a,b) => b[0]-a[0]).forEach(([,i]) => { if (left > 0) { cnt[i]++; left--; } });
  return {n, avg, cnt};
}

// تراجع من الواجهة: بنقص من كل الأجزاء اللي قريبة من الشارع، واللي يفضل أقل من 3 م بيتشال
function stepFront(rs, d){ const z0 = Math.min(...rs.map(r => r[1])) + d; return rs.map(([x, z, w, dd]) => { const nz = Math.max(z, z0); return [x, nz, w, dd - (nz - z)]; }).filter(r => r[3] >= 3); }
// قص الدور من أي جنب (أمامي s / خلفي b / يمين l / شمال r) بالمتر من حدود الدور، واللي يفضل أقل من 3 م بيتشال
function bboxOf(rs){ return [Math.min(...rs.map(r => r[0])), Math.min(...rs.map(r => r[1])), Math.max(...rs.map(r => r[0] + r[2])), Math.max(...rs.map(r => r[1] + r[3]))]; }
function clipSides(rs, ov){
  if (!rs.length) return rs;
  const [x0, z0, x1, z1] = bboxOf(rs), X0 = x0 + (+ov.l || 0), Z0 = z0 + (+ov.s || 0), X1 = x1 - (+ov.r || 0), Z1 = z1 - (+ov.b || 0);
  return rs.map(([x, z, w, d]) => { const a = Math.max(x, X0), b = Math.max(z, Z0), c = Math.min(x + w, X1), e = Math.min(z + d, Z1); return [a, b, c - a, e - b]; }).filter(r => r[2] >= 3 && r[3] >= 3);
}
function geom(o, I){
  const r = I.r, floors = [];
  let elev = 0;
  for (let i = 0; i < I.nF; i++) {
    let use = 'res';
    if (S.use === 'mixed') use = i === 0 ? 'ret' : 'res';
    if (S.use === 'office') use = i === 0 ? 'ret' : 'off';
    if (S.use === 'hotel') use = 'hot';
    // تعديلات الدور من المجسم (Properties): الاستخدام، مساحة الدور %، تراجع من الواجهة، ارتفاع الدور
    const ov = (S.fl || {})[i] || {};
    if (ov.u && USE[ov.u] && ov.u !== 'anx') use = ov.u;
    let rects = i === 0 ? trim(o.ground, I.capG) : trim(o.upper, I.cap);
    if (+ov.s > 0 || +ov.b > 0 || +ov.l > 0 || +ov.r > 0) rects = clipSides(rects, ov);
    if (+ov.p > 0 && +ov.p < 100) rects = trim(rects, area(rects) * ov.p / 100);
    const h = +ov.h > 0 ? +ov.h : i === 0 ? I.gH : (use === 'res' ? +S.fh : USE[use].h);
    floors.push({i, use, rects, h, elev, a: area(rects)});
    elev += h;
  }
  if (r.annex > 0 && I.nF > 0) {   // ملحق علوي على الجزء الخلفي من آخر دور، بارتداد 1.5 م من الشارع
    const top = floors[floors.length-1].rects, tA = area(top), target = tA * r.annex;
    const big = top.reduce((a,b) => a[2]*a[3] >= b[2]*b[3] ? a : b);
    const [x,z,w,d] = big; const nd = Math.min(d - 1.5, target / w);
    if (nd > 3) { floors.push({i: I.nF, use:'anx', rects:[[x, z + d - nd, w, nd]], h: +S.fh, elev, a: w*nd}); elev += +S.fh; }
  }
  // الـ core: سلم + أسانسير في نص أكبر جزء
  // كل كتلة منفصلة (مجموعة مستطيلات لازقة في بعض) ليها core خاص بيها في نص أكبر جزء فيها
  const biggest = g => g.reduce((a,b) => a[2]*a[3] >= b[2]*b[3] ? a : b);
  const coreOf = R => { const cw = Math.min(7, R[2]*0.4), cd = Math.min(5, R[3]*0.45); return [R[0] + (R[2]-cw)/2, R[1] + (R[3]-cd)/2, cw, cd]; };
  const inAny = (c, g) => { const x = c[0] + c[2]/2, z = c[1] + c[3]/2; return g.some(R => x >= R[0] - .01 && x <= R[0] + R[2] + .01 && z >= R[1] - .01 && z <= R[1] + R[3] + .01); };
  // مبنى صغير: core واحد في نص أكبر جزء. مبنى كبير متصل (مشط أو حلقة): core في كل جناح طوله ≥ 24 م، وكل ~55 م سلم (مسافة الهروب)
  const coresOf = g => { if (area(g) <= 1500) return [coreOf(biggest(g))];
    const cs = []; for (const R of g) { const L = Math.max(R[2], R[3]); if (L < 24 || R[2] * R[3] < 250) continue; const n = Math.max(1, Math.round(L / 55)), hor = R[2] >= R[3];
      for (let k = 0; k < n; k++) { const sub = hor ? [R[0] + k * R[2] / n, R[1], R[2] / n, R[3]] : [R[0], R[1] + k * R[3] / n, R[2], R[3] / n]; cs.push(coreOf(sub)); } }
    return cs.length ? cs : [coreOf(biggest(g))]; };
  const cores = [].concat(...lgroups((floors[1] || floors[0]).rects).map(coresOf)), core = cores[0];
  // المخطط: كل دور بيتقسم لـ core وممرات ووحدات، والأرقام بتتحسب منه
  const MIXD = [{t:'u1', a:+S.s1, p:+S.m1, beds:1}, {t:'u2', a:+S.s2, p:+S.m2, beds:2}, {t:'u3', a:+S.s3, p:+S.m3, beds:3}].filter(m => m.p > 0 && m.a >= 25);
  const KIND = {res:'res', ret:'ret', off:'off', hot:'hotel', anx:'anx'};
  const SELL = ['u1','u2','u3','room','suite','shop','office','villa'];
  const by = {res:0, ret:0, off:0, hot:0}, nsa = {res:0, ret:0, off:0, hot:0}, cnt = {u1:0, u2:0, u3:0, room:0, suite:0, shop:0, office:0};
  Plan.resetHotel();
  for (const f of floors) {
    by[f.use === 'anx' ? 'res' : f.use] += f.a;
    if (S.use === 'villa') {
      f.spaces = f.rects.map(R => ({type: f.use === 'anx' ? 'annex' : 'villa', rect:R, area:R[2]*R[3], label: f.use === 'anx' ? T("ملحق") : T("فيلا"), en: f.use === 'anx' ? 'ANNEX' : 'VILLA', sub:[]}));
    } else { if (f.use === 'hot') Plan.setHotel(STAR[S.star] || STAR[4]); f.spaces = [].concat(...lgroups(f.rects).map(g => Plan.layout(Object.assign({}, f, {rects: g}), (cs => cs.length ? cs : coreOf(biggest(g)))(cores.filter(c => inAny(c, g))), KIND[f.use], MIXD.length ? MIXD : [{t:'u2', a:110, p:1, beds:2}], f.i === 0))); }
    f.nsa = 0; f.units = 0;
    for (const sp of f.spaces) {
      if (SELL.includes(sp.type)) { f.nsa += sp.area * 0.93; }        // 7% حيطان داخلية
      if (sp.type in cnt) { cnt[sp.type]++; if (/^u|room|suite/.test(sp.type)) f.units++; }
    }
    if (f.use === 'anx') f.nsa = f.a * 0.85;
    nsa[f.use === 'anx' ? 'res' : f.use] += f.nsa;
  }
  const rooms = cnt.room + cnt.suite, units = S.use === 'villa' ? 1 : S.use === 'hotel' ? rooms : cnt.u1 + cnt.u2 + cnt.u3;
  const nF = floors.filter(f => f.use !== 'anx').length;
  const lifts = S.use === 'hotel' ? Math.max(1, Math.ceil(rooms / 70)) + (nF > 2 ? 1 : 0) : nF >= 4 ? Math.max(1, Math.ceil(units / 40)) + (elev > 23 ? 1 : 0) : 0;
  return {floors, elev, core, cores, by, nsa, cnt, units, lifts: lifts ? Math.max(lifts, cores.length) : 0};
}
function build(o, I){
  const r = I.r, parts = o.parts ? o.parts.map(p => geom(p, p.I)) : [geom(o, I)];
  // دمج المباني: كل دور = مجموع الأدوار المقابلة في كل المباني
  const floors = parts[0].floors.map((f, k) => { const fs = parts.map(p => p.floors[k]).filter(Boolean); return Object.assign({}, f, {rects: [].concat(...fs.map(x => x.rects)), spaces: [].concat(...fs.map(x => x.spaces)), a: fs.reduce((s, x) => s + x.a, 0), nsa: fs.reduce((s, x) => s + x.nsa, 0), units: fs.reduce((s, x) => s + x.units, 0)}); });
  const elev = parts[0].elev, core = parts[0].core, cores = [].concat(...parts.map(p => p.cores || [p.core]));
  const sum = key => { const o2 = {}; for (const p of parts) for (const k in p[key]) o2[k] = (o2[k] || 0) + p[key][k]; return o2; };
  const by = sum('by'), nsa = sum('nsa'), cnt = sum('cnt');
  const foot = floors.length ? floors[0].a : 0, gfa = floors.reduce((a,f) => a + f.a, 0);
  const rooms = cnt.room + cnt.suite;
  const units = parts.reduce((s, p) => s + p.units, 0);
  const mix = {n: units, cnt: [cnt.u1, cnt.u2, cnt.u3]};
  const lifts = parts.reduce((s, p) => s + p.lifts, 0);
  const p = r.park;
  const shops = cnt.shop;
  const star = STAR[S.star] || STAR[4];
  const roomPark = !p.room ? 0 : Math.max(p.room === 'star' ? rooms*star.park : rooms*p.room, p.room40 ? Math.min(rooms, 40) + Math.max(0, rooms - 40)/2 : 0);
  const pu = p.small && I.plot <= p.small ? 1 : p.unit;   // الفيلا: موقف واحد لو الأرض 400 م² أو أقل
  const need = Math.ceil(Math.ceil(p.unit ? Math.max(units*pu, p.gfa ? by.res/p.gfa : 0) : 0) + (p.retail ? by.ret/p.retail : 0) + (p.shop ? shops*p.shop : 0) + (p.office ? by.off/p.office : 0) + roomPark);
  const surf = I.fs >= 5.5 ? Math.floor(I.bw / 2.5) : 0;
  const perB = Math.floor(I.plot * 0.85 / 30);
  const nB = S.use === 'villa' && need <= Math.max(2, surf) ? 0 : Math.ceil(Math.max(0, need - surf) / Math.max(1, perB));
  const bArea = nB * I.plot;
  const cost = gfa * S.cost + bArea * S.bcost, landC = I.plot * S.land;
  const rev = nsa.res*S.pRes + nsa.ret*S.pRet + nsa.off*S.pOff + nsa.hot*S.pHot;
  const profit = rev - cost - landC;
  const typMax = Math.max(0, ...floors.filter(f => f.i > 0 && f.use !== 'anx').map(f => f.a));
  const gNoA = gfa - (floors.find(f => f.use === 'anx')||{a:0}).a;
  const checks = [
    ...(r.special ? [{t:T("نظام البناء الخاص"), ok:true, v:T("الأرقام دي أقل حاجة (م 111). القطعة غالباً عليها نظام أعلى، فاطلب نظامها الرسمي من خدمة طلب نظام البناء.")}] : []),
    ...(r.note ? [{t:T("ملاحظات الكود"), ok:true, v:r.note}] : []),
    ...(r.status ? [{t:T("حالة نظام البناء"), ok:true, v:T("البوابة مش محددة نظام بناء نهائي للقطعة. الأرقام دي م 111 كحد أدنى، واطلب نظام البناء الرسمي للقطعة قبل أي قرار.")}] : []),
    ...(r.nopub && !r.note ? [{t:T("أرقام الكود"), ok:true, v:T("الكود ده مالوش أرقام منشورة. الحسبة بأرقام م 111 (أرضي + أول، معامل 1.2) كحد أدنى تقديري، والرسمي من خدمة طلب نظام البناء.")}] : []),
    ...(r.notAllowed ? [{t:T("الاستخدام مسموح في الكود"), ok:false, v:T("لأ")}] : []),
    ...(r.far ? [{pl:1, t:T("معامل البناء"), ok: gNoA <= r.far * I.plot + 1, v: T`${(gNoA / I.plot).toFixed(2)} من ${r.far} (الملحق مش محسوب)`}] : []),
    ...(r.minStreet ? [minEst(r) ? {t:T("عرض الشارع (تقدير)"), ok:true, v: T`مفيش حد أدنى رسمي متاح. ${r.minStreet} م رقم تقديري للمراجعة مع الأمانة`} : {t:T("عرض الشارع يسمح بالاستخدام"), ok: !I.blocked, v: T`أقل عرض ${r.minStreet} م`}] : []),
    {t: I.trade ? T("عدد الأدوار بالتعلية") : T("عدد الأدوار"), ok: I.nF <= I.allowedN, v: T`${I.nF} من ${I.allowedN} مسموح`},
    ...(I.trade ? [I.tMax ? {t:T("أقصى أدوار بمعامل البناء"), ok: I.nF <= I.tMax, v: T`${I.nF} من ${I.tMax >= 99 ? T("بدون حد") : I.tMax}`} : {t:T("الارتفاع مقابل عرض الشارع"), ok: elev <= I.Hmax + 0.01, v: T`${elev.toFixed(1)} من ${I.Hmax.toFixed(1)} م (${r.hRatio}× الشارع)`},
                   {t:T("الـ GFA مايزيدش عن الأصلي"), ok: gfa - (floors.find(f => f.use === 'anx')||{a:0}).a <= I.budget + 1, v: T`${n0(gfa)} م² من ${n0(I.budget)} م² + الملحق`},
                   {t:T("مساحة الدور المتكرر معقولة"), ok: typMax >= 120, v: T`${n0(typMax)} م²`}] : []),
    {pl:1, t:T("نسبة بناء الأرضي"), ok: foot <= r.covG * I.plot + 0.5, v: T`${pct(foot/I.plot)} من ${pct(r.covG)}`},
    {pl:1, t:T("نسبة بناء الأدوار المتكررة"), ok: typMax <= r.cov * I.plot + 0.5, v: T`${pct(typMax/I.plot)} من ${pct(r.cov)}`},
    ...(r.maxH ? [{t:T("أقصى ارتفاع"), ok: elev <= r.maxH, v: T`${elev.toFixed(1)} من ${r.maxH} م`}] : []),
    ...(S.use !== 'villa' ? [{t:T("تصنيف المبنى"), ok:true, v: elev > 23 ? T("فوق 23 م: مبنى مرتفع وليه اشتراطات إضافية") : T("لحد 23 م: مبنى سكني عادي")}] : []),
    ...(S.use === 'hotel' ? [
      {t:T("غرف لذوي الإعاقة (1%)"), ok:true, v: T`${Math.max(1, Math.ceil(rooms * 0.01))} غرفة على الأقل`},
      {t:T("الأنشطة الإضافية (مطاعم، محلات، صالات)"), ok:true, v: T("لحد 50% من المساحة المرخصة")},
      {t:T("مصعد خدمة"), ok:true, v: I.nF > 2 ? T("مطلوب لأن المبنى أكتر من دورين") : T("مش مطلوب")},
      {t:T("دراسة مرورية"), ok:true, v: T("مطلوبة لكل الفنادق (اشتراطات الضيافة 1446)")}] : []),
    ...(r.trafficU ? [{t:T("دراسة مرورية"), ok:true, v: units >= r.trafficU ? T`مطلوبة (${units} وحدة من ${r.trafficU})` : T`مش مطلوبة (أقل من ${r.trafficU} وحدة)`}] : []),
    ...(r.trafficA ? [{t:T("دراسة مرورية"), ok:true, v: gfa >= r.trafficA ? T`مطلوبة (${n0(gfa)} م² من ${n0(r.trafficA)})` : T`مش مطلوبة (أقل من ${n0(r.trafficA)} م²)`}] : []),
    ...(I.bonus && bonusOf(r).side ? [{t:T("ارتداد الجار للأدوار الإضافية"), ok: I.side >= bonusOf(r).side, v: T`${I.side} من ${bonusOf(r).side} م`}] : []),
    ...(r.fhMax ? [{t:T("ارتفاع الدور المتكرر"), ok: I.typH <= r.fhMax + 0.001, v: T`${(+I.typH).toFixed(2)} من ${r.fhMax} م`}] : []),
    ...(r.tod ? [{t:T("ارتدادات الأدوار العليا (T5.3)"), ok:true, v: T("من الدور التالت للسادس: أمامي 5.5–7.5 م وخلفي 7.5 م. السابع والتامن: 7.5 م من كل ناحية وخلفي 11.5 م. المجسم مش بيرسم التدرج ده.")},
                 {t:T("أقل عدد أدوار (T5.3)"), ok: I.nF >= 4, v: T`${I.nF} من 4 على الأقل`}] : []),
    ...(r.minPlot ? [{t:T("أقل مساحة أرض"), ok: I.plot >= r.minPlot, v: T`${n0(I.plot)} من ${r.minPlot} م²`}] : []),
    ...(r.minFront ? [{t:T("أقل واجهة"), ok: frontLen() >= r.minFront - 0.01, v: T`${f2(frontLen())} من ${r.minFront} م`}] : []),
    ...(parts.length > 1 ? [{pl:1, t:T("المسافة بين المباني"), ok: I.gap >= 2 * I.side - 0.01, v: T`${f2(I.gap)} م. الحد الأدنى = ارتداد الجار ${f2(I.side)} م لكل مبنى من الناحيتين = ${f2(2 * I.side)} م`}] : []),
    {pl:1, t:T("المواقف"), ok: nB <= 4, v: nB > 4 ? T`محتاج ${nB} بدروم` : T`${need} مطلوب`}
  ];
  return Object.assign({}, o, {floors, foot, gfa, by, nsa, units, rooms, cnt, mix, lifts, core, cores, nb: parts.length, shops, need, surf, perB, nB, bArea, cost, landC, rev, profit, height: elev, far: gfa/I.plot, typMax, checks, ok: checks.every(c => c.ok)});
}

/* ============ تنسيق ============ */
const n0 = v => Math.round(v).toLocaleString('en-US');
const pct = v => Math.round(v*100) + '%';
const sar = v => (Math.abs(v) >= 1e6 ? (v/1e6).toFixed(1) + T(" مليون") : n0(v)) + T(" ر.س");
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

Object.assign(CITIES.riyadh.zones, rydZones());
/* ============ كود الرياض تلقائي من الموقع أو رقم المخطط والقطعة (offline) ============
   data/ryd/index.json: قطع كل مخطط متقسمة لمربعات 0.05° بحدودها. data/ryd/bNNN.json: قطع المخطط (رقم القطعة، الموقع، الكود) */
const RYD_KNOWN = {1:'s111', 8:'m111', 93:'m112', 288:'tod'};
const RYD = {idx: null, b: {}};
const rydHash = s => { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x % RYD.idx.nb; };
async function rydIdx(){ if (!RYD.idx) RYD.idx = await (await fetch('data/ryd/index.json')).json(); return RYD.idx; }
async function rydBucket(i){ if (!RYD.b[i]) RYD.b[i] = fetch(`data/ryd/b${String(i).padStart(3, '0')}.json`).then(r => r.json()); return RYD.b[i]; }
const rydRows = (P, f) => { const [a, b] = P.o; for (const r of P.r) f(r[0], a + r[1] / 1e5, b + r[2] / 1e5, r[3]); };
function rydDist(a1, o1, a2, o2){ const k = 111320; return Math.hypot((a1 - a2) * k, (o1 - o2) * k * Math.cos(a1 * Math.PI / 180)); }
async function rydByPoint(lat, lng){
  const I = await rydIdx();
  for (const e of [0.0008, 0.004, 0.02]) {
    const cs = I.c.filter(c => lat >= c[1] - e && lat <= c[3] + e && lng >= c[2] - e && lng <= c[4] + e);
    if (!cs.length) continue;
    const plans = [...new Set(cs.map(c => c[0]))]; let best = null;
    for (const pl of plans) { const P = (await rydBucket(rydHash(pl)))[pl]; if (!P) continue;
      rydRows(P, (no, a, b, code) => { const d = rydDist(lat, lng, a, b); if (!best || d < best.dist) best = {plan: pl, parcel: no, lat: a, lng: b, code, dist: d}; }); }
    if (best) { const c = cs.find(c => c[0] === best.plan && best.lat >= c[1] - 1e-4 && best.lat <= c[3] + 1e-4) || cs[0]; best.district = I.d[c[5]]; return best; }
  }
  return null;
}
const rydNorm = x => String(x || '').replace(/[\s\u200f\u200e]/g, '').replace(/[\\_]/g, '/').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
async function rydByNo(plan, parcel){
  await rydIdx(); const pl = String(plan).trim(), P = (await rydBucket(rydHash(pl)))[pl]; if (!P) return {err: 'plan'};
  const q = rydNorm(parcel); let hit = null, n = 0;
  rydRows(P, (no, a, b, code) => { n++; if (!hit && rydNorm(no) === q) hit = {plan: pl, parcel: no, lat: a, lng: b, code, dist: 0}; });
  if (!hit) return {err: 'parcel', n};
  const r = await rydByPoint(hit.lat, hit.lng); hit.district = r && r.district; return hit;
}
function rydZoneOf(code){ const z = CITIES.riyadh.zones; if (code == null || code < 0) return 'special'; if (RYD_KNOWN[code]) return RYD_KNOWN[code]; return z['c' + code] ? 'c' + code : 'special'; }
function rydApply(r, how){
  const el = $('rydRes'); if (!r || r.err) { el.className = 'warn'; el.textContent = !r ? T("مفيش قطع مسجلة قريبة من الموقع ده في بيانات الرياض. اختار الكود يدوي.") : r.err === 'plan' ? T("رقم المخطط ده مش موجود في بيانات الرياض.") : T`رقم القطعة مش موجود في المخطط ده (فيه ${r.n} قطعة).`; return; }
  const k = rydZoneOf(r.code), z = CITIES.riyadh.zones[k];
  S.zone = k; S.zoneMan = false; S.rydHit = {plan: r.plan, parcel: r.parcel, d: Math.round(r.dist), district: r.district};
  if (r.district) { S.district = r.district; $('district').value = r.district; }
  fillZones(); $('zone').value = k;
  const far = r.dist > 40;
  el.className = far || (z && (z.apt || z.villa || {}).status) ? 'warn' : 'note';
  el.textContent = T`الكود من بيانات البوابة: ${z ? z.name : k} — قطعة ${r.parcel || '؟'} مخطط ${r.plan || '؟'}${r.district ? ' — ' + r.district : ''}` + (how === 'pt' ? T` — أقرب قطعة على بعد ${Math.round(r.dist)} م` : '') + (far ? T(". القطعة بعيدة عن الموقع، اتأكد إنها قطعتك أو دوّر برقم المخطط والقطعة.") : '');
  if (how === 'no' && map) { const ll = L.latLng(r.lat, r.lng); map.setView(ll, 18); setLoc(ll, true); }
  render();
}
let rydT = 0;
function rydAuto(){
  if (S.city !== 'riyadh' || S.zoneMan || !(+S.lat && +S.lng)) return;
  clearTimeout(rydT); rydT = setTimeout(() => { $('rydRes').className = 'note'; $('rydRes').textContent = T("بدوّر على كود القطعة…"); rydByPoint(+S.lat, +S.lng).then(r => rydApply(r, 'pt')).catch(() => { $('rydRes').textContent = T("بيانات أكواد الرياض ماتحملتش. اختار الكود يدوي."); }); }, 400);
}

/* ============ الواجهة ============ */
function fillZones(){
  const z = CITIES[S.city].zones; $('zoneRow').hidden = !z; $('rydBox').hidden = S.city !== 'riyadh';
  $('zoneLbl').textContent = CITIES[S.city].zoneLabel || T("نطاق القطعة");
  const G = [T("أكواد أرقامها معروفة"), T("حالة القطعة في البوابة (لازم تتأكد)"), T("أكواد مالهاش أرقام منشورة (تقدير بأرقام م 111)")];
  const opt = ([k,v]) => `<option value="${k}">${v.name}</option>`, E = z ? Object.entries(z) : [];
  $('zone').innerHTML = !z ? '' : E.some(([,v]) => v.grp) ? G.map((g, i) => `<optgroup label="${g}">${E.filter(([,v]) => (v.grp || 0) === i).map(opt).join('')}</optgroup>`).join('') : E.map(opt).join('');
  // لو النطاق مش موجود في المدينة الجديدة: أول نطاق يسمح بالاستخدام الحالي
  if (z && !z[S.zone]) S.zone = Object.keys(z).find(k => !(z[k][S.use] || {}).notAllowed) || Object.keys(z)[0];
  if (z) $('zone').value = S.zone;
}
function fillInputs(){
  $('city').innerHTML = Object.entries(CITIES).map(([k,c]) => `<option value="${k}">${c.name}</option>`).join('');
  fillZones();
  $('use').innerHTML = Object.entries(BASE).map(([k,u]) => `<option value="${k}">${u.label}</option>`).join('');
  for (const k of ['city','use','lat','lng','district', ...['W','D','street','street2','floors','extra','util','wing','court','fh','m1','s1','m2','s2','m3','s3','cost','bcost','land','pRes','pRet','pOff','pHot','star']]) $(k).value = S[k];
  $('corner').checked = S.corner; $('trade').checked = S.trade;
  for (const k of PLOTK.concat(MBK)) $(k).value = S[k] == null ? '' : S[k];
  plotUI(); bldUI();
}
const MBK = ['nb','splitDir','gap','courtW','inner','wdir','closeB'];
// قايمة الأدوار: من 1 لحد أقصى المسموح بس (مفيش كتابة حرة)
function floorOpts(el, mf, cur, maxLbl){
  const want = [['0', maxLbl]].concat(Array.from({length: mf}, (_, i) => [String(i + 1), String(i + 1)]));
  if (el.options.length !== want.length || el.options[0].text !== maxLbl) el.innerHTML = want.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
  el.value = +cur > 0 && +cur <= mf ? String(+cur) : '0';
  return +el.value;
}
function bldUI(){
  const nb = +S.nb || 1, box = $('bldRows'); box.hidden = nb <= 1; if (nb <= 1) { box.innerHTML = ''; return; }
  for (const k of ['bu','bs','bf']) if (!Array.isArray(S[k])) S[k] = [];
  const opts = `<option value="">${T("زي الاستخدام الرئيسي")}</option>` + Object.entries(BASE).map(([k, u]) => `<option value="${k}">${u.label}</option>`).join('');
  box.innerHTML = `<p class="hint">${T("لكل مبنى استخدامه واشتراطاته. النصيب = % من المساحة القابلة للبناء بعد الارتدادات. آخر مبنى بيتحسب لوحده، فالمباني + الفواصل = 100%. الأدوار من القايمة لحد المسموح لاستخدام كل مبنى.")}</p>` +
    Array.from({length: nb}, (_, k) => `<div class="brow"><b>${k + 1}</b><select data-k="${k}" data-f="bu">${opts}</select><input data-k="${k}" data-f="bs" type="number" inputmode="decimal" placeholder="${T("النصيب %")}"${k === nb - 1 ? ' readonly' : ''}><select data-k="${k}" data-f="bf"></select></div>` + (k < nb - 1 ? `<div class="brow gaprow"><b></b><span>${T("فاصل")}</span><input class="gp" readonly tabindex="-1"><span></span></div>` : '')).join('') +
    `<p class="hint" id="splitSum"></p>`;
  for (const el of box.querySelectorAll('[data-f]')) { el.value = S[el.dataset.f][+el.dataset.k] || ''; el.oninput = el.onchange = () => {
    const k = +el.dataset.k; S[el.dataset.f][k] = el.value;
    if (el.dataset.f === 'bs' && k < nb - 1) S.bs[nb - 1] = '';   // آخر مبنى بيتحسب لوحده علشان المجموع يبقى 100%
    try { localStorage.setItem('tf-state', JSON.stringify(S)); } catch(e){} schedP(); render(); }; }
}
const PLOTK = ['tTxt','pm','aA','aF','sN','sE','sS','sW','sSt','sArea','sAng','cTxt','cZone'];
function readInputs(){
  const pc = S.city;
  for (const k of ['city','use','lat','lng','district','zone']) S[k] = $(k).value;
  if (pc !== S.city) fillZones();
  for (const k of ['W','D','street','street2','floors','extra','util','wing','court','fh','m1','s1','m2','s2','m3','s3','cost','bcost','land','pRes','pRet','pOff','pHot','star']) S[k] = Math.max(0, parseFloat($(k).value) || 0);
  S.corner = $('corner').checked; S.trade = $('trade').checked;
  for (const k of PLOTK.concat(MBK)) S[k] = $(k).value;
  if (S.shape && S.pm !== 'rect') { S.W = S.shape.W; S.D = S.shape.D; }
  try { localStorage.setItem('tf-state', JSON.stringify(S)); } catch(e){} schedP();
}

function thumb(o, I){
  const W = +S.W, D = +S.D, top = o.floors.filter(f => f.use !== 'anx').slice(-1)[0];
  const r = (rs, c, op) => rs.map(([x,z,w,d]) => `<rect x="${x}" y="${z}" width="${w}" height="${d}" fill="${c}" fill-opacity="${op}"/>`).join('');
  const P = I.poly, xs = P ? P.map(p => p[0]) : [0, W], ys = P ? P.map(p => p[1]) : [0, D], bx = Math.min(...xs) - 1, by = Math.min(...ys) - 1, bw = Math.max(...xs) - bx + 1, bh = Math.max(...ys) - by + 1;
  return `<svg viewBox="${bx} ${by} ${bw} ${bh}" preserveAspectRatio="xMidYMid meet">${P ? `<polygon points="${P.map(p => p.join(',')).join(' ')}" class="pl"/>` : `<rect x="0" y="0" width="${W}" height="${D}" class="pl"/>`}
    <rect x="${I.x0}" y="${I.z0}" width="${I.bw}" height="${I.bd}" class="sb"/>${r((o.floors[0]||{rects:[]}).rects,'#2fb3b5',.45)}${top ? r(top.rects,'#0b2830',.8) : ''}</svg>`;
}

function render(){
  const {info, opts: o0} = generate(), opts = o0.map((o, i) => [o, i]).sort((a, b) => (b[0].ok - a[0].ok) || (a[1] - b[1])).map(x => x[0]); options = opts; lastInfo = info; if (sel >= opts.length) sel = 0;   // المطابق الأول
  const I = info, r = I.r;
  const key = k => (k === 'cov' && I.bonus) ? 'bonus' : k;
  const st = k => SRC[r.src[key(k)] || 'est'].s;
  const tag = k => r.edited ? '' : `<i class="v ${st(k)}" title="${esc(SRC[r.src[key(k)]||'est'].t)}">${{ok:'✓',old:T("قديم"),news:T("خبر"),est:T("؟"),chk:T("راجع")}[st(k)]}</i>`;
  $('ruleTxt').innerHTML = [
    [T("أدوار مسموحة"), I.mf + (r.annex ? T(" + ملحق") : '') + (I.bonus ? T(" (بشروط)") : ''), 'floors'], [T("نسبة البناء"), T`${pct(r.covG)} أرضي / ${pct(r.cov)} متكرر`, 'cov'],
    [T("ارتداد أمامي"), I.fs.toFixed(1) + T(" م"), 'front'], [T("جار / خلفي"), T`${I.side} / ${r.rear} م`, 'side'],
    ...(I.trade ? [I.tMax ? [T("أقصى أدوار بمعامل البناء"), I.tMax >= 99 ? T("بدون حد") : String(I.tMax), 'floors'] : [T("أقصى ارتفاع بالتعلية"), I.Hmax.toFixed(1) + T(" م"), 'hRatio']] : [[T("مساحة الأرض"), n0(I.plot) + T(" م²"), '']]), [T("أقصى footprint أرضي"), n0(I.capG) + T(" م²"), 'cov'],
    ...(S.use === 'hotel' ? [[T("الغرفة / الجناح"), T`${(STAR[S.star]||STAR[4]).room} / ${(STAR[S.star]||STAR[4]).suite} م²`, 'room'], [T("مواقف لكل غرفة"), String((STAR[S.star]||STAR[4]).park), 'park']] : [])
  ].map(([a,b,k]) => `<div><span>${a} ${k ? tag(k) : ''}</span><b>${b}</b></div>`).join('');
  const used = [...new Set(Object.values(r.src))];
  $('srcs').innerHTML = `<p class="note">${esc(CITIES[S.city].note)}${r.edited ? T(" <b>انت معدّل الاشتراطات دي يدوي.</b>") : ''}</p><ul>${used.map(k => { const x = SRC[k]; return `<li><i class="v ${x.s}">${{ok:'✓',old:T("قديم"),news:T("خبر"),est:T("؟"),chk:T("راجع")}[x.s]}</i> ${x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>` : esc(x.t)}</li>`; }).join('')}</ul>`;
  $('warn').textContent = r.notAllowed ? T`كود نظام البناء ده مابيسمحش بـ ${r.label}. غيّر الاستخدام أو الكود.` + (r.note ? ' ' + r.note : '') : I.blocked ? T`الاستخدام ده محتاج شارع ${r.minStreet} م على الأقل في ${CITIES[S.city].name}.` : I.narrowEst ? T`تنبيه: الشارع أقل من ${r.minStreet} م. الرقم ده تقدير مش شرط رسمي، فراجع الأمانة.` : r.status ? T("تنبيه: البوابة مش محددة نظام بناء للقطعة دي. الحسبة بأرقام م 111 كحد أدنى لحد ما تطلب النظام الرسمي.") : r.natl ? T("تنبيه: الكود ده مالوش جدول منشور. النسب والارتدادات من الاشتراطات الوطنية 2024، والأدوار تقدير.") : r.nopub && r.minPlot >= 20000 ? T("تنبيه: أدوار وتغطية المجمعات مش منشورة، فدي تقدير.") : r.nopub ? T("تنبيه: الكود ده مالوش أرقام منشورة. الحسبة بأرقام م 111 كحد أدنى، والاستخدامات مستنتجة من اسم الكود.") : '';
  $('starRow').hidden = S.use !== 'hotel'; $('mixRow').hidden = S.use === 'hotel' || S.use === 'villa' || S.use === 'office';
  { const tot = (+S.m1 || 0) + (+S.m2 || 0) + (+S.m3 || 0);
    $('mixSum').textContent = tot === 100 ? T("المجموع 100% ✓") : T`المجموع ${tot}% مش 100%. البرنامج هيعاملها كنسب (مثلاً 30/50/20 زي 3/5/2)، بس الأوضح تخليها 100%.`;
    $('mixSum').classList.toggle('bad', tot !== 100); }
  const mfMain = withUse(-1, () => { const r2 = rules(); return maxFloors(r2) || r2.floors[0][1]; });
  S.floors = floorOpts($('floors'), mfMain, S.floors, T`الأقصى المسموح (${mfMain})`); mfNow = mfMain;
  $('floorsHint').textContent = T`الكود بيسمح لحد ${mfMain} أدوار للاستخدام ده على الشارع ده.`;
  if (+S.nb > 1) {
    const nb = +S.nb;
    document.querySelectorAll('#bldRows select[data-f="bf"]').forEach(el => { const k = +el.dataset.k, mk = withUse(k, () => { const r2 = rules(); return maxFloors(r2) || r2.floors[0][1]; }); S.bf[k] = floorOpts(el, mk, S.bf[k], T`${mk} (الأقصى)`) || ''; });
    const sp = I.split;
    if (sp && sp.tot > 0) {
      const pc = sp.areas.map(a => Math.round(a / sp.tot * 100)), gp = 100 - pc.reduce((a, b) => a + b, 0);
      gapPct = sp.gapA / sp.tot * 100;
      document.querySelectorAll('#bldRows input[data-f="bs"]').forEach(el => { const k = +el.dataset.k; if (k === nb - 1) el.value = pc[k]; else el.placeholder = pc[k] + '%'; });
      const gps = document.querySelectorAll('#bldRows .gp'); gps.forEach((el, i) => el.value = (i === gps.length - 1 ? gp - Math.round(gp / gps.length) * (gps.length - 1) : Math.round(gp / gps.length)) + '%');
      const parts = []; pc.forEach((v, k) => { parts.push(T`مبنى ${k + 1}: ${v}%`); if (k < nb - 1) parts.push(T`فاصل: ${gps[k] ? gps[k].value : ''}`); });
      $('splitSum').textContent = parts.join(' + ') + T` = 100% من المساحة القابلة للبناء` + (I.poly && irreg() ? T` (${n0(sp.tot)} م²)` : '') + '.';
    }
  }
  $('extraLbl').textContent = T`${S.extra} (${I.baseN + +S.extra} أدوار)`;
  $('utilLbl').textContent = S.util + '%'; $('wingLbl').textContent = S.wing + T(" م"); $('courtLbl').textContent = S.court + '%'; $('fhLbl').textContent = (+S.fh).toFixed(1) + T(" م");
  const vil = S.use === 'villa'; $('trade').disabled = $('extra').disabled = vil;
  $('tradeHint').textContent = vil ? T("الفلل ليها أقصى ارتفاع 14 م، فالتعلية مش متاحة.") : T`نفس مساحة البناء الكلية على أدوار أكتر. الشارع ${I.Hmax / I.r.hRatio} م يسمح بارتفاع ${I.Hmax.toFixed(1)} م (${I.r.hRatio}× العرض)، يعني لحد ${I.nMaxH} أدوار.`;
  $('maps').href = `https://www.google.com/maps?q=${encodeURIComponent(S.lat)},${encodeURIComponent(S.lng)}`;
  $('maps').textContent = `${S.lat}, ${S.lng}`;

  $('splitRow').hidden = $('gapRow').hidden = +S.nb <= 1; $('shapeCtl').hidden = !irreg();
  if (+S.nb > 1) $('gapHint').textContent = T`الحد الأدنى ${f2(2 * I.side)} م = ارتداد الجار ${f2(I.side)} م لكل مبنى من الناحيتين. سيبها فاضية للحد الأدنى، أو اكتب رقم أكبر.` + (I.gapLow ? T` الرقم اللي كتبته أقل من الحد الأدنى، فاستخدمنا ${f2(I.gap)} م.` : '');
  if (+S.nb > 1) { $('gap').placeholder = T`تلقائي ${f2(2 * I.side)}`; $('gap').min = f2(2 * I.side); }
  if (!opts.length && I.useFail) { $('opts').innerHTML = `<p class="empty">${T`الاستخدام ده مش مسموح في كود الأرض: ${I.useFail}. غيّر استخدام المبنى.`}</p>`; $('res').innerHTML=''; draw(null, I); return; }
  if (!opts.length && I.splitFail) { $('opts').innerHTML = `<p class="empty">${I.shareFail ? T("نصيب أحد المباني صغير قوي بعد الفواصل. قلّل نصيب المباني التانية علشان آخر مبنى ياخد مساحة كفاية.") : T("الأرض مش مكفية عدد المباني ده بعد الارتدادات والمسافة بينهم. قلّل عدد المباني أو غيّر اتجاه التقسيم.")}</p>`; $('res').innerHTML=''; draw(null, I); return; }
  if (!opts.length) { $('opts').innerHTML = T("<p class=\"empty\">الأرض صغيرة بعد الارتدادات. كبّر الأبعاد أو قلل الارتدادات.</p>"); $('res').innerHTML=''; draw(null, I); return; }
  // المطابق الأول، و"أعلى ربح" بيتحسب بين المطابق بس
  const okI = opts.map((o, i) => i).filter(i => opts[i].ok), best = okI.length ? okI.reduce((a, i) => opts[i].profit > opts[a].profit ? i : a, okI[0]) : -1;
  $('opts').innerHTML = opts.map((o,i) => T`<button class="opt${i===sel?' on':''}" data-i="${i}">
      ${thumb(o, I)}<div class="ot"><b>${esc(o.name)}</b>${i===best?T("<em>أعلى ربح</em>"):''}${o.ok?'':T("<em class=\"bad\">مخالف</em>")}</div>
      <div class="om"><span>GFA ${n0(o.gfa)} م²</span><span>${S.use==='villa'?T("فيلا"):S.use==='hotel'?o.units+T(" غرفة"):S.use==='office'?o.cnt.office+T(" مكتب"):o.units+T(" شقة")}</span></div></button>`).join('');
  for (const b of document.querySelectorAll('.opt')) b.onclick = () => { sel = +b.dataset.i; isoF = selF = -1; $('props').hidden = true; render(); };
  results(opts[sel], I);
  mixRes(opts[sel]);
  compare(opts);
  draw(opts[sel], I);
  renderPlan();
  const o = opts[sel];
  $('chips').innerHTML = [CITIES[S.city].name, BASE[S.use].label, irreg() ? T`${n0(plotArea())} م²` : T`${S.W}×${S.D} م`, T`شارع ${S.street} م`, T`${o.floors.length} أدوار`, T`${n0(o.gfa)} م² GFA`].map(t => `<span>${esc(t)}</span>`).join('');
}

// نتيجة توزيع الشقق في الخيار المختار: عدد كل نوع، ونصيبه من المساحة الصافية للشقق
function mixRes(o){
  const box = $('mixRes'); if (!box) return;
  const c = (o && o.mix && o.mix.cnt) || [0, 0, 0], sz = [+S.s1, +S.s2, +S.s3], A = c.map((n, i) => n * sz[i]), tA = A.reduce((a, b) => a + b, 0), n = c.reduce((a, b) => a + b, 0);
  const rv = [+S.m1 || 0, +S.m2 || 0, +S.m3 || 0], rt = rv.reduce((a, b) => a + b, 0) || 1, rq = rv.map(v => v / rt);
  if (!n) { box.innerHTML = `<span class="hint">${T("مفيش شقق في الخيار ده.")}</span>`; return; }
  const row = (cells, h) => `<div class="mr${h ? ' mh' : ''}">${cells.map(c => `<span>${c}</span>`).join('')}</div>`;
  box.innerHTML = `<b>${T`النتيجة في الخيار المختار: ${n} شقة`}</b>` + row([T("النوع"), T("العدد"), T("% فعلي"), T("% مطلوب"), T("% من المساحة")], 1) +
    MIX.map(([m, s2, l], i) => row([l, c[i], pct(c[i] / n), pct(rq[i]), pct(tA ? A[i] / tA : 0)])).join('') +
    `<p class="hint">${T("الشقق الكبيرة بتاخد من المساحة أكتر من نسبتها في العدد. العدد الفعلي ممكن يختلف شوية عن المطلوب لأن المخطط بيظبط الشقق على طول كل جناح.")}</p>`;
}
function bldTable(o){
  if (!o.blds) return '';
  return `<h4>${T("المباني")}</h4><div class="scroll"><table class="ft"><thead><tr><th>${T("المبنى")}</th><th>${T("الاستخدام")}</th><th>${T("النصيب")}</th><th>${T("الأدوار")}</th><th>${T("الارتفاع")}</th><th>GFA</th><th>NSA</th><th>${T("الوحدات")}</th><th>${T("مواقف")}</th></tr></thead><tbody>` +
    o.blds.map(b => `<tr><td>${b.k + 1}</td><td>${esc(b.label)}</td><td>${pct(b.share)}</td><td>${b.nF}${b.anx ? T(" + ملحق") : ''}</td><td>${b.height.toFixed(1)}</td><td>${n0(b.gfa)}</td><td>${n0(b.nsa)}</td><td>${bUnits(b)}</td><td>${n0(b.need)}</td></tr>`).join('') + '</tbody></table></div>';
}
const bUnits = b => b.use === 'hotel' ? T`${n0(b.rooms)} غرفة` : b.use === 'office' ? T`${n0(b.offices)} مكتب` : b.use === 'villa' ? '1' : T`${n0(b.units)} شقة` + (b.shops ? T` + ${b.shops} محل` : '');
function results(o, I){
  const kpi = [
    [T("GFA فوق الأرض"), n0(o.gfa) + T(" م²")], [T("المساحة البيعية NSA"), n0(o.nsa.res + o.nsa.ret + o.nsa.off + o.nsa.hot) + T(" م²")],
    ...(S.use === 'hotel' ? [[T("عدد الغرف"), T`${n0(o.rooms)} (${o.cnt.suite} جناح)`]] : S.use === 'office' ? [[T("عدد المكاتب"), n0(o.cnt.office)]] : [[S.use === 'villa' ? T("الوحدات") : T("عدد الشقق"), n0(o.units)]]),
    ...(o.cnt.shop ? [[T("عدد المحلات"), n0(o.cnt.shop)]] : []), [T("معامل البناء"), o.far.toFixed(2)],
    [T("نسبة البناء"), pct(o.foot / I.plot)], [T("الارتفاع"), o.height.toFixed(1) + T(" م")],
    [T("الأدوار"), (o.blds ? Math.max(...o.blds.map(b => b.nF)) : I.nF) + (o.floors.some(f => f.use === 'anx') ? T(" + ملحق") : '')], [T("مساحة الدور المتكرر"), n0(o.typMax) + T(" م²")],
    [T("مواقف مطلوبة"), n0(o.need)], [T("بدرومات"), o.nB + (o.nB ? T` (${n0(o.bArea)} م²)` : '')],
    [T("أسانسيرات (تقدير)"), o.lifts || '—'], [T("مساحة الـ core"), n0(((o.floors[1] || o.floors[0]).spaces.find(x => x.type === 'core') || {area: 0}).area) + T(" م²/دور")]
  ];
  const fin = [[T("تكلفة الإنشاء"), sar(o.cost)], [T("تكلفة الأرض"), sar(o.landC)], [T("الإيراد المتوقع"), sar(o.rev)], [T("صافي الربح"), sar(o.profit)], [T("هامش الربح"), o.rev ? pct(o.profit / o.rev) : '—'], [T("تكلفة م² بيعي"), sar((o.cost + o.landC) / Math.max(1, o.nsa.res + o.nsa.ret + o.nsa.off + o.nsa.hot))]];
  const maxA = Math.max(...o.floors.map(f => f.a), 1);
  const colors = ['#9fe0d6', '#2fb3b5', '#0b2830'];
  const mixHtml = S.use === 'villa' || S.use === 'office' || S.use === 'hotel' ? '' : T`<h4>توزيع الشقق (${n0(o.units)} شقة)</h4>
    <div class="mixb">${o.mix.cnt.map((c,i) => `<i style="width:${o.units ? c/o.units*100 : 0}%;background:${colors[i]}"></i>`).join('')}</div>
    <div class="kpi">${MIX.map(([m,sz,l],i) => T`<div><span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${colors[i]}"></i> ${l} — ${n0(+S[sz])} م²</span><b>${o.mix.cnt[i]}</b></div>`).join('')}</div>`;
  const tradeHtml = I.trade ? T`<div class="trade"><b>التعلية مقابل المساحة</b><br>${I.baseN} أدوار × ${n0(I.capStd)} م² ⟵ ${I.nF} أدوار × ${n0(o.typMax)} م². أقصى ارتفاع للشارع ده ${I.Hmax.toFixed(1)} م يعني لحد ${I.nMaxH} أدوار.</div>` : '';
  $('res').innerHTML = T`<h3>${esc(o.name)}</h3><p class="desc">${esc(o.desc)}</p>${tradeHtml}
    <p class="gloss"><b>GFA</b> إجمالي مسطحات البناء بالحيطان والسلالم والممرات. <b>NSA</b> الصافي اللي بيتباع أو يتأجر. <b>FAR</b> = GFA ÷ مساحة الأرض.</p>
    <div class="kpi">${kpi.map(([a,b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
    ${bldTable(o)}
    <h4>المطابقة للاشتراطات</h4><ul class="chk">${o.checks.map(c => `<li class="${c.ok?'ok':'no'}"><i>${c.ok?'✓':'✕'}</i>${c.t}<small>${c.v}</small></li>`).join('')}</ul>
    ${mixHtml}
    <h4>المساحات بالدور</h4><div class="bars">${o.floors.map(f => T`<div><span>${f.use==='anx'?T("ملحق"):f.i===0?T("أرضي"):T("دور ")+f.i}</span><i style="width:${Math.max(4, f.a/maxA*100)}%;background:${USE[f.use].css}"></i><b>${n0(f.a)} م²</b></div>`).join('')}</div>
    <div class="scroll"><table class="ft"><thead><tr><th>الدور</th><th>الاستخدام</th><th>GFA</th><th>NSA</th><th>شقق</th><th>المنسوب</th></tr></thead><tbody>
      ${o.floors.slice().reverse().map(f => `<tr><td>${f.use==='anx'?T("ملحق"):f.i===0?T("أرضي"):T("دور ")+f.i}</td><td>${USE[f.use].name}</td><td>${n0(f.a)}</td><td>${n0(f.nsa)}</td><td>${f.units||'—'}</td><td>+${f.elev.toFixed(1)}</td></tr>`).join('')}
      ${Array.from({length:o.nB}, (_,b) => T`<tr><td>بدروم ${b+1}</td><td>مواقف</td><td>${n0(I.plot)}</td><td>—</td><td>${o.perB} موقف</td><td>-${(3.3*(b+1)).toFixed(1)}</td></tr>`).join('')}
    </tbody></table></div>
    <h4>المواقف</h4><div class="kpi"><div><span>مطلوب</span><b>${n0(o.need)}</b></div><div><span>سطحي في الارتداد</span><b>${n0(Math.min(o.surf, o.need))}</b></div><div><span>في البدرومات</span><b>${n0(Math.max(0, o.need - o.surf))}</b></div><div><span>سعة البدروم الواحد</span><b>${n0(o.perB)}</b></div></div>
    <h4>دراسة مالية مبدئية</h4><div class="kpi fin">${fin.map(([a,b],i) => `<div class="${i===3?(o.profit>=0?'pos':'neg'):''}"><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;
}

function compare(opts){
  const rows = [[T("الأدوار"), o => o.floors.length], [T("الارتفاع م"), o => o.height.toFixed(1)], [T("GFA م²"), o => n0(o.gfa)], [T("وحدات"), o => n0(o.units)], [T("معامل البناء"), o => o.far.toFixed(2)], [T("بدرومات"), o => o.nB], [T("ربح"), o => sar(o.profit)], [T("مطابق"), o => o.ok ? '✓' : '✕']];
  $('cmp').innerHTML = T`<table><thead><tr><th>المؤشر</th>${opts.map(o => `<th>${esc(o.name)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([a,f]) => `<tr><td>${a}</td>${opts.map(o => `<td>${f(o)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function summaryText(){
  const o = options[sel]; if (!o) return '';
  const I = generate().info;
  return [T`دراسة Test-fit — ${CITIES[S.city].name} — ${BASE[S.use].label}`, T`الموقع: ${S.district || '-'} (${S.lat}, ${S.lng})`,
    (irreg() ? T`الأرض: غير منتظمة ${n0(I.plot)} م² (التصميم على مستطيل ${S.W}×${S.D} م)` : T`الأرض: ${S.W}×${S.D} م = ${n0(I.plot)} م²`) + T` — شارع ${S.street} م${S.corner ? T(" + شارع جانبي ") + S.street2 + T(" م") : ''}`,
    T`الخيار: ${o.name}`, T`الأدوار: ${I.nF}${I.r.annex ? T(" + ملحق") : ''} — الارتفاع ${o.height.toFixed(1)} م`,
    T`GFA: ${n0(o.gfa)} م² — NSA: ${n0(o.nsa.res+o.nsa.ret+o.nsa.off+o.nsa.hot)} م² — FAR ${o.far.toFixed(2)}`,
    T`الوحدات: ${o.units} — مواقف مطلوبة ${o.need} — بدرومات ${o.nB}`,
    T`التكلفة: ${sar(o.cost + o.landC)} — الإيراد: ${sar(o.rev)} — الربح: ${sar(o.profit)}`,
    T`المطابقة: ${o.checks.map(c => (c.ok ? '✓ ' : '✕ ') + c.t).join(' | ')}`, T`* الاشتراطات تقريبية وتحتاج مراجعة مع الأمانة.`].join('\n');
}

/* ============ تعديل الاشتراطات ============ */
function openRules(){
  const r = rules();
  const F = [['covG',T("نسبة بناء الأرضي (0-1)"),r.covG],['cov',T("نسبة بناء الأدوار المتكررة (0-1)"),r.cov],['side',T("ارتداد الجار م (لحد 5 أدوار)"),r.side],['side6',T("ارتداد الجار م (أكتر من 5 أدوار)"),r.side6],['rear',T("ارتداد خلفي م"),r.rear],['fr',T("ارتداد أمامي كنسبة من عرض الشارع"),r.front.r],['fmin',T("أقل ارتداد أمامي م"),r.front.min],['f30',T("الارتداد الأمامي لشارع 30 م أو أكتر"),r.front.min30],['annex',T("الملحق كنسبة من الدور اللي تحته (0 = مفيش)"),r.annex],['maxH',T("أقصى ارتفاع م (0 = مفيش حد)"),r.maxH],['hRatio',T("أقصى ارتفاع بالتعلية = عرض الشارع ×"),r.hRatio],['minStreet',T("أقل عرض شارع م"),r.minStreet],['eff',T("كفاءة الدور (0-1)"),r.eff]];
  $('rulesForm').innerHTML = T`<p class="note">${CITIES[S.city].name} — ${BASE[S.use].label}. التعديل بيتحفظ على الجهاز ده بس. استخدمه لما الكروكي بتاع القطعة يقول أرقام مختلفة.</p>
    ${F.map(([k,l,v]) => `<label>${l}<input id="r_${k}" type="number" step="any" inputmode="decimal" value="${v}"></label>`).join('')}
    <label>الأدوار حسب عرض الشارع (عرض:أدوار, …)<input id="r_floors" value="${r.floors.map(a => a.join(':')).join(', ')}"></label>`;
  $('dlg').showModal();
}
function saveRules(reset){
  const o = S.ov2[S.city] = S.ov2[S.city] || {};
  if (reset) delete o[S.use];
  else {
    const g = k => parseFloat($('r_' + k).value);
    const fl = $('r_floors').value.split(',').map(s => s.split(':').map(Number)).filter(a => a.length >= 2 && a.every(isFinite)).sort((a,b) => a[0]-b[0]);
    const r = rules();
    o[S.use] = {covG:g('covG'), cov:g('cov'), side:g('side'), side6:g('side6'), rear:g('rear'), front:{r:g('fr'), min:g('fmin'), min30:g('f30')}, annex:g('annex'), maxH:g('maxH'), hRatio:g('hRatio'), minStreet:g('minStreet'), eff:g('eff'), floors: fl.length ? fl : r.floors};
  }
  try { localStorage.setItem('tf-state', JSON.stringify(S)); } catch(e){} schedP();
  $('dlg').close(); render();
}

/* ============ 3D ============ */
let lod = 400, fin = 'full', furn = true, vstyle = 'real', sec = 0, secDir = 'z', isoF = -1, selF = -1, mfNow = 99;
const PROXY = new THREE.MeshBasicMaterial();
let dirty = 2, fxOn = true, explode = false, detail = true, sunH = 15, sunM = new Date().getMonth(), siteW = 0, siteD = 0, scene, cam, ren, ctl, grp, sun, cutMax = 99, lastFit = '', lastTotal = 0, showCtx = true;
const view = $('view'), meshes = [], TEX = {};
const BAY = 3.6;
function canvasTex(w, h, paint){ const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }
let GL = null;   // بنسجل أماكن الزجاج علشان نعمل خريطة لمعان (roughness/metalness) للانعكاسات
function glass(g, x, y, w, h){ if (GL) GL.push([x, y, w, h]); const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, '#5f7a88'); gr.addColorStop(.45, '#2d4552'); gr.addColorStop(.55, '#8fa9b6'); gr.addColorStop(1, '#30495a'); g.fillStyle = gr; g.fillRect(x, y, w, h); }
// واجهة لكل نوع: bay واحد عرضه 3.6 م ودور واحد
function facade(kind){
  if (TEX[kind]) return TEX[kind];
  GL = [];
  const t = facade0(kind), rects = GL; GL = null;
  // خريطة الخامة: الحيطة خشنة ومطفية، الزجاج ناعم وعاكس (G = roughness، B = metalness)
  t.rm = canvasTex(256, 256, (g, w, h) => { g.fillStyle = 'rgb(0,225,0)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(0,18,235)'; for (const [x, y, ww, hh] of rects) g.fillRect(x, y, ww, hh); });
  t.rm.encoding = THREE.LinearEncoding;
  return t;
}
function facade0(kind){
  const wall = {res:'#e6d5b8', anx:'#efe4cf', hot:'#dcd3e6', off:'#d3e0e5', ret:'#e3d9cb', nb:'#e7e5df'}[kind] || '#eee';
  return TEX[kind] = canvasTex(1024, 1024, (g0, w, h) => { const g = g0; g.scale(4, 4); w = 256; h = 256;
    g.fillStyle = wall; g.fillRect(0, 0, w, h);
    if (kind === 'ret') { glass(g, 10, 60, w - 20, h - 64); g.fillStyle = '#13242e'; g.fillRect(0, 0, w, 50); g.fillStyle = '#d6127e'; g.fillRect(30, 18, w - 60, 14); g.fillStyle = '#c9c2b8'; g.fillRect(w/2 - 3, 60, 6, h - 64); return; }
    if (kind === 'off') { glass(g, 0, 22, w, h - 22); g.fillStyle = '#9fb3bd'; for (let x = 0; x <= w; x += 64) g.fillRect(x - 3, 0, 6, h); g.fillRect(0, 0, w, 22); return; }
    if (kind === 'hot') { glass(g, 40, 40, w - 80, h - 60); g.fillStyle = '#cbbfdc'; g.fillRect(0, 0, 26, h); g.fillRect(w - 26, 0, 26, h); g.fillStyle = '#fff'; g.fillRect(w/2 - 2, 40, 4, h - 60); return; }
    // سكني: شباك + عتبة + كورنيشة
    // سكني: حجر فاتح + شباك بإطار غامق وعتبة وظل + خط بين الأدوار + أكتاف بين الشبابيك
    const nz = (a, b) => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${a},${Math.random() * b})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } };
    nz('120,100,70', .08);
    g.fillStyle = '#d5c3a1'; g.fillRect(0, 0, 14, h); g.fillRect(w - 14, 0, 14, h);           // أكتاف
    g.fillStyle = '#cdbb98'; g.fillRect(0, h - 18, w, 18); g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(0, h - 18, w, 3);   // خط الدور
    g.fillStyle = '#6d5d45'; g.fillRect(50, 46, w - 100, h - 88);                               // إطار
    glass(g, 58, 54, w - 116, h - 104);
    g.fillStyle = '#6d5d45'; g.fillRect(w/2 - 3, 54, 6, h - 104); g.fillRect(58, 54 + (h - 104) * .32, w - 116, 5);   // قواطع
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(58, 54, w - 116, 8);                              // ظل الإطار
    g.fillStyle = '#efe6d4'; g.fillRect(44, h - 46, w - 88, 9); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(44, h - 37, w - 88, 4);   // عتبة
  });
}
function faceMat(kind, rep, color){
  const f = facade(kind), r = Math.max(1, Math.round(rep)), t = f.clone(), m = f.rm.clone(); t.needsUpdate = m.needsUpdate = true; t.repeat.set(r, 1); m.repeat.set(r, 1);
  return new THREE.MeshStandardMaterial({map:t, roughnessMap:m, metalnessMap:m, color: color || 0xffffff, roughness:1, metalness:1, envMapIntensity:1.1});
}
function init3d(){
  if (THREE.ColorManagement) THREE.ColorManagement.legacyMode = false;   // الألوان hex تتقري sRGB صح (من غيرها كل حاجة بتطلع باهتة)
  ren = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
  ren.setPixelRatio(Math.min(2, devicePixelRatio)); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.physicallyCorrectLights = false;
  ren.outputEncoding = THREE.sRGBEncoding; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 0.82;
  view.appendChild(ren.domElement);
  scene = new THREE.Scene();
  scene.background = canvasTex(4, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7fb2cf'); gr.addColorStop(.6, '#cfe3ea'); gr.addColorStop(1, '#f1ede2'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  scene.fog = new THREE.Fog(0xe9ece4, 250, 700);
  cam = new THREE.PerspectiveCamera(38, 1, 0.3, 2000);
  ctl = new THREE.OrbitControls(cam, ren.domElement); ctl.enableDamping = true; ctl.maxPolarAngle = Math.PI * 0.495;
  scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x9a8f78, 0.9));
  sun = new THREE.DirectionalLight(0xfff1dc, 2.2); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshStandardMaterial({color:0xd3cfbf, roughness:1}));
  g.rotation.x = -Math.PI/2; g.position.y = -0.06; g.receiveShadow = true; scene.add(g);
  // انعكاسات: السما نفسها بتتعكس في الزجاج (environment map من تدرج السما)
  try {
    const pm = new THREE.PMREMGenerator(ren), sk = new THREE.Scene(), geo = new THREE.SphereGeometry(100, 32, 16), col = [], c = new THREE.Color(), pos = geo.attributes.position;
    const top = new THREE.Color(0x5d96c4), hor = new THREE.Color(0xdfe9ec), gnd = new THREE.Color(0x8c8270);
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 100; if (y >= 0) c.copy(hor).lerp(top, Math.pow(y, .6)); else c.copy(hor).lerp(gnd, Math.min(1, -y * 4)); col.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    sk.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.BackSide})));
    const sunBall = new THREE.Mesh(new THREE.SphereGeometry(6, 16, 8), new THREE.MeshBasicMaterial({color: new THREE.Color(6, 5.6, 5)})); sunBall.position.set(-50, 60, -40); sk.add(sunBall);
    scene.environment = pm.fromScene(sk, 0.02).texture;
  } catch(e) {}
  initFx();
  if (window.BIM) { BIM.MD.onReady = () => { if (options && options.length) render(); }; BIM.loadModels(); }   // الموديلات الحقيقية (أثاث وعربيات) في الخلفية
  const ro = new ResizeObserver(size); ro.observe(view); size();
  ctl.addEventListener('change', () => dirty = 2);
  (function loop(){ requestAnimationFrame(loop); ctl.update(); if (dirty > 0) { dirty--; frame(); } })();   // بنرسم بس لما حاجة تتغير (الجودة العالية تقيلة)
  let down = null;
  ren.domElement.addEventListener('pointerdown', e => { if (dragStart(e)) { down = null; e.stopImmediatePropagation(); return; } down = [e.clientX, e.clientY]; }, true);
  ren.domElement.addEventListener('pointermove', dragMove);
  ren.domElement.addEventListener('pointerup', e => { if (drag) { dragEnd(); return; } if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) pick(e); });
  ren.domElement.addEventListener('pointercancel', dragEnd);
}
function size(){ dirty = 3; const w = view.clientWidth, h = view.clientHeight; if (!w || !h) return; ren.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); if (fx) { fx.comp.setPixelRatio(ren.getPixelRatio()); fx.comp.setSize(w, h); } }
/* post-processing: ظل التلامس بين الكتل (SSAO) + توهج خفيف (bloom) + tone mapping + تنعيم الحواف (SMAA).
   لو المكتبة مش موجودة أو الجهاز مش قادر، بيرجع للرسم العادي */
let fx = null;
const TONE = {uniforms: {tDiffuse: {value: null}, exposure: {value: 0.82}}, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float exposure; varying vec2 vUv;
    vec3 RRTAndODTFit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
    vec3 aces(vec3 c){ const mat3 I = mat3(vec3(0.59719,0.07600,0.02840),vec3(0.35458,0.90834,0.13383),vec3(0.04823,0.01566,0.83777)); const mat3 O = mat3(vec3(1.60475,-0.10208,-0.00327),vec3(-0.53108,1.10813,-0.07276),vec3(-0.07367,-0.00605,1.07602)); c *= exposure / 0.6; c = I * c; c = RRTAndODTFit(c); c = O * c; return clamp(c, 0.0, 1.0); }
    vec3 srgb(vec3 c){ return mix(pow(c, vec3(0.41666)) * 1.055 - vec3(0.055), c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308)))); }
    void main(){ vec4 t = texture2D(tDiffuse, vUv); gl_FragColor = vec4(srgb(aces(t.rgb)), t.a); }`};
function initFx(){
  if (!THREE.EffectComposer || !THREE.SSAOPass) return;
  try {
    const w = Math.max(1, view.clientWidth), h = Math.max(1, view.clientHeight);
    const rt = new THREE.WebGLRenderTarget(w, h, {type: THREE.HalfFloatType, samples: 4, stencilBuffer: true});
    const comp = new THREE.EffectComposer(ren, rt);
    const ao = new THREE.SSAOPass(scene, cam, w, h); ao.kernelRadius = 1.2; ao.minDistance = 0.0004; ao.maxDistance = 0.02; ao.output = THREE.SSAOPass.OUTPUT.Default;
    const bloom = new THREE.UnrealBloomPass(new THREE.Vector2(w, h), 0.08, 0.4, 2.5);   // توهج خفيف بس على اللمعان القوي (انعكاس الشمس)
    const tone = new THREE.ShaderPass(TONE);
    const smaa = new THREE.SMAAPass(w * ren.getPixelRatio(), h * ren.getPixelRatio());
    const rp = new THREE.RenderPass(scene, cam); rp.enabled = false;   // بيشتغل بدل الـ SSAO لما القطاع شغال (الـ SSAO مش بيشوف القص)
    comp.addPass(rp); comp.addPass(ao); comp.addPass(bloom); comp.addPass(tone); comp.addPass(smaa);
    fx = {comp, ao, bloom, tone, rp};
  } catch(e) { fx = null; }
}
function frame(){
  if (fx && fxOn) { const tm = ren.toneMapping, oe = ren.outputEncoding; ren.toneMapping = THREE.NoToneMapping; ren.outputEncoding = THREE.LinearEncoding;
    try { fx.comp.render(); } catch(e) { fx = null; } ren.toneMapping = tm; ren.outputEncoding = oe; }
  else ren.render(scene, cam);
}
function mesh(geo, mat, x, y, z, shadow = true){ const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; grp.add(m); return m; }
function slab(w, h, d, color, x, y, z, o = {}){ return mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial(Object.assign({color, roughness:.9}, o)), x + w/2, y + h/2, z + d/2, !o.transparent); }
// كتلة دور بواجهات: +x, -x, top, bottom, +z, -z
function floorBox(w, h, d, kind, x, y, z, tint){
  const top = new THREE.MeshStandardMaterial({color:0xc9c0ae, roughness:.95});
  const mats = [faceMat(kind, d / BAY, tint), faceMat(kind, d / BAY, tint), top, top, faceMat(kind, w / BAY, tint), faceMat(kind, w / BAY, tint)];
  return mesh(new THREE.BoxGeometry(w, h, d), mats, x + w/2, y + h/2, z + d/2);
}
// معدات السطح: وحدات تكييف وخزانات مياه (شكل السطح السعودي المعتاد)، بـ InstancedMesh علشان الموبايل
function roofKit(rects, y){
  const ac = [], tk = [];
  for (const [x, z, w, d] of rects) { if (w < 6 || d < 6) continue;
    for (let u = x + 2; u < x + w - 2; u += 4.5) { ac.push([u, z + 1.6]); if (d > 10) ac.push([u + 1.5, z + d - 1.8]); }
    for (let u = x + 3; u < x + w - 3; u += 14) tk.push([u, z + d / 2]); }
  const put = (geo, mat, pts, yy) => { if (!pts.length) return; const im = new THREE.InstancedMesh(geo, mat, pts.length), M = new THREE.Matrix4();
    pts.forEach(([a, b], i) => { M.makeTranslation(a, yy, b); im.setMatrixAt(i, M); }); im.castShadow = true; im.receiveShadow = true; grp.add(im); };
  put(new THREE.BoxGeometry(1, .8, .7), new THREE.MeshStandardMaterial({color:0xd9dcdf, roughness:.6, metalness:.3}), ac, y + .4);
  put(new THREE.CylinderGeometry(.75, .75, 1.6, 12), new THREE.MeshStandardMaterial({color:0xf2f2ee, roughness:.5}), tk, y + .8);
}
// شجرة: جذع + تاج من كذا كرة بدرجات أخضر (شكل طبيعي أكتر)
const TREE = {};
function tree(x, z, s = 1){
  if (!TREE.trunk) { TREE.trunk = new THREE.CylinderGeometry(.1, .2, 2.6, 8); TREE.ball = new THREE.IcosahedronGeometry(1, 2); TREE.bark = new THREE.MeshStandardMaterial({color:0x6b4f36, roughness:.95});
    TREE.leaf = [0x4f7d3c, 0x5f8f45, 0x6c9a4e, 0x47723a].map(c => new THREE.MeshStandardMaterial({color:c, roughness:.85, flatShading:true})); }
  const k = Math.abs(Math.sin(x * 12.9898 + z * 78.233)) , t = mesh(TREE.trunk, TREE.bark, x, 1.3 * s, z); t.scale.setScalar(s);
  const out = [t];
  for (let i = 0; i < 4; i++) { const a = i * 2.1 + k * 6, r = i ? .7 * s : 0, sz = (i ? 1.05 : 1.4) * s * (0.85 + k * .3);
    const c = mesh(TREE.ball, TREE.leaf[(i + Math.floor(k * 4)) % 4], x + Math.cos(a) * r, (3.3 + (i ? .35 : .8)) * s, z + Math.sin(a) * r); c.scale.set(sz, sz * .9, sz); out.push(c); }
  return out;
}
// عربية: شاسيه بحواف + كابينة زجاج عاكس + 4 عجل
const CAR = {};
function car(x, z, rotY){
  // موديل عربية حقيقي (Kenney Car Kit) لو اتحمّل، وإلا الشكل البسيط
  const MDc = window.BIM && BIM.MD; if (MDc && MDc.ready) { const k = BIM.CARS[Math.floor(Math.abs(x * 13 + z * 7)) % BIM.CARS.length], md = MDc.list['c:' + k];
    if (md) { const g = new THREE.Group(), sc = 4.4 / Math.max(md.sx, md.sz); for (const pt of md.parts) { const m = new THREE.Mesh(pt.geo, pt.mat); m.castShadow = m.receiveShadow = true; m.userData.keepGeo = true; g.add(m); }
      g.scale.setScalar(sc); g.position.set(x, 0, z); g.rotation.y = rotY; g.userData.keepGeo = true; grp.add(g); return; } }
  if (!CAR.body) { CAR.body = new THREE.BoxGeometry(1.8, .62, 4.3); CAR.cab = new THREE.BoxGeometry(1.62, .55, 2.25); CAR.wheel = new THREE.CylinderGeometry(.34, .34, .24, 16); CAR.wheel.rotateZ(Math.PI / 2);
    CAR.glass = new THREE.MeshStandardMaterial({color:0x1d2a33, roughness:.05, metalness:.9}); CAR.tyre = new THREE.MeshStandardMaterial({color:0x111111, roughness:.9}); }
  const col = [0xf2f2f2, 0x2b2f33, 0x9aa3aa, 0x8c1c24, 0x1e3f66, 0xd8d0c0][Math.floor(Math.abs(x*13 + z*7)) % 6];
  const g = new THREE.Group(), paint = new THREE.MeshStandardMaterial({color:col, roughness:.25, metalness:.6});
  const b = new THREE.Mesh(CAR.body, paint); b.position.y = .62;
  const c = new THREE.Mesh(CAR.cab, CAR.glass); c.position.set(0, 1.2, -.15);
  const r = new THREE.Mesh(new THREE.BoxGeometry(1.6, .06, 2.1), paint); r.position.set(0, 1.49, -.15);
  g.add(b, c, r);
  for (const [wx, wz] of [[-.85, 1.35], [.85, 1.35], [-.85, -1.35], [.85, -1.35]]) { const w = new THREE.Mesh(CAR.wheel, CAR.tyre); w.position.set(wx, .34, wz); g.add(w); }
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  g.position.set(x, 0, z); g.rotation.y = rotY; grp.add(g);
}
function dashed(pts, color, y = .08){ const g = new THREE.BufferGeometry().setFromPoints(pts.map(([x,z]) => new THREE.Vector3(x, y, z))); const l = new THREE.Line(g, new THREE.LineDashedMaterial({color, dashSize:1, gapSize:.6})); l.computeLineDistances(); grp.add(l); }
function street(x, z, len, wid, alongX){
  const asphalt = new THREE.MeshStandardMaterial({color:0x2b3035, roughness:.95}), walk = new THREE.MeshStandardMaterial({color:0xcfcac0, roughness:.9});
  const sw = Math.min(3, wid * 0.15);
  if (alongX) {
    slab(len, .03, wid - 2*sw, 0x2b3035, x, 0, z + sw); slab(len, .15, sw, 0xcfcac0, x, 0, z); slab(len, .15, sw, 0xcfcac0, x, 0, z + wid - sw);
    for (let u = x; u < x + len; u += 6) slab(3, .035, .15, 0xffffff, u, 0, z + wid/2 - .075);
  } else {
    slab(wid - 2*sw, .03, len, 0x2b3035, x + sw, 0, z); slab(sw, .15, len, 0xcfcac0, x, 0, z); slab(sw, .15, len, 0xcfcac0, x + wid - sw, 0, z);
    for (let v = z; v < z + len; v += 6) slab(.15, .035, 3, 0xffffff, x + wid/2 - .075, 0, v);
  }
  return sw;
}
function clear(){
  if (!grp) return;
  grp.traverse(o => { if (o.userData.keepGeo) return; if (o.geometry) o.geometry.dispose(); if (o.userData.bim || o.material === PROXY || o.isLineSegments) return; const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; ms.forEach(m => { if (m.map) m.map.dispose(); if (m.roughnessMap) m.roughnessMap.dispose(); m.dispose(); }); });
  scene.remove(grp);
}
function draw(o, I){
  dirty = 3;
  if (!ren) return;
  clear();
  grp = new THREE.Group(); meshes.length = 0;
  const st = +S.street, P = I.poly && irreg() ? I.poly : null;
  // حدود الموقع: للأرض غير المنتظمة بناخد حدود الشكل الحقيقي (مش المستطيل) علشان الشارع والجيران مايدخلوش عليه
  const X0 = P ? Math.min(...P.map(p => p[0])) : 0, X1 = P ? Math.max(...P.map(p => p[0])) : +S.W, Y1 = P ? Math.max(...P.map(p => p[1])) : +S.D;
  const W = X1 - X0, D = Y1; siteW = W; siteD = D;
  grp.position.set(-(X0 + X1) / 2, 0, -D/2); scene.add(grp);
  // الموقع: أرضية القطعة (لاندسكيب) وحد الارتداد
  const ground = 0xa9c483;
  if (P) {
    const g = new THREE.ShapeGeometry(new THREE.Shape(P.map(([x, z]) => new THREE.Vector2(x, z)))); g.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: ground, roughness:.95, side:THREE.DoubleSide})); m.position.y = .1; m.receiveShadow = true; grp.add(m);
    const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(P.concat([P[0]]).map(([x, z]) => new THREE.Vector3(x, .16, z))), new THREE.LineBasicMaterial({color:0x13242e})); grp.add(ln);
    const off = insetPoly(I); if (off) dashed(off.concat([off[0]]), 0x1b8f96, .15);
  } else { slab(W, .1, D, ground, 0, 0, 0); dashed([[I.x0,I.z0],[I.x0+I.bw,I.z0],[I.x0+I.bw,I.z0+I.bd],[I.x0,I.z0+I.bd],[I.x0,I.z0]], 0x1b8f96, .13); }
  const sw = street(X0 - 60, -st, W + 120, st, true);
  for (let x = X0 + 2; x < X1; x += 8) tree(x, -sw/2, .9);
  if (detail) for (let x = X0 - 20, k = 0; x < X1 + 20; x += 6.2, k++) if ((k * 7) % 5 > 1) car(x, -sw - 1.3, Math.PI / 2);   // عربيات راكنة جنب الرصيف
  if (S.corner) { const s2 = +S.street2; street(X0 - s2, -st, D + st + 40, s2, false); for (let z = 3; z < D; z += 8) tree(X0 - 1.2, z, .9); }
  // مباني الجيران للسياق: برا حدود الأرض كلها
  if (showCtx) {
    const nb = (x, z, w, d, n) => slab(w, n * 3.3, d, 0xe4e1da, x, 0, z, {transparent:true, opacity:.6});
    const hs = [2, 3, 2, 4, 3], wn = Math.min(W, 40), dn = Math.min(D, 40);
    nb(X0 - wn - 4, 3, wn, dn * 0.8, hs[0]); nb(X1 + 4, 3, wn, dn * 0.8, hs[1]);
    nb(X0 + 2, D + 4, Math.max(6, W - 4), dn * 0.6, hs[2]);
    for (let k = -1; k <= 1; k++) nb(X0 + k*(wn + 6) + 2, -st - 6 - dn*0.6, wn - 2, dn*0.6, hs[3 + (k & 1)]);
  }
  if (o) {
    const total = o.floors.length; $('cut').max = total; if (total !== lastTotal || lastFit !== `${W}x${D}`) { $('cut').value = total; lastTotal = total; }
    cutMax = +$('cut').value; $('cutLbl').textContent = cutMax >= total ? T("كل الأدوار") : T`لحد ${cutMax === 1 ? T("الأرضي") : T("دور ") + (cutMax-1)}`;
    for (let b = 0; b < o.nB; b++) slab(W - .4, 3.1, D - .4, 0x8b979e, .2, -3.3*(b+1), .2, {transparent:true, opacity:.18});
    // مواقف سطحية في الارتداد الأمامي
    if (I.fs >= 5.5) for (let k = 0; k < Math.min(o.surf, o.need); k++) { const x = I.x0 + 1.25 + k * 2.6; if (x > W - 1.5) break; car(x, I.fs / 2, (k % 2) * Math.PI); }
    // أشجار في الأجزاء المفتوحة جوه الأرض (الأفنية والارتدادات)
    if (P) { const ok = buildable(Object.assign({}, I, {sb: {fs: 2, side: 1.5, sl: 1.5, rear: 1.5}, win: null})), G = (o.floors[0] || {rects: []}).rects; let nT = 0;
      for (let z = 4; z < D && nT < 90; z += 7) for (let x = X0 + 3; x < X1 && nT < 90; x += 7) { const xx = x + (z % 2) * 2.5; if (ok(xx, z) && !G.some(([a, b, c, d]) => xx > a - 2 && xx < a + c + 2 && z > b - 2 && z < b + d + 2)) { tree(xx, z, .8); nT++; } } }
    // الأدوار المعروضة: لحد شريط الأدوار، أو دور واحد معزول
    if (isoF >= o.floors.length) isoF = -1; if (selF >= o.floors.length) selF = -1;
    const c0 = grp.children.length;
    const shown = isoF >= 0 && o.floors[isoF] ? [o.floors[isoF]] : o.floors.slice(0, cutMax);
    const EX = f => explode ? f.i * 3.5 : 0;   // فك الأدوار: كل دور بيترفع 3.5 م زيادة علشان تشوف كل دور لوحده
    const bimOn = lod >= 300 && window.BIM, acc = bimOn ? new BIM.Acc() : null;
    const roofOpen = bimOn && (isoF >= 0 || cutMax < total);   // لو بنقص الأدوار أو بنعزل دور: من غير سقف علشان تشوف جوه
    shown.forEach(F => {
      if (bimOn) BIM.floor(acc, F, F.elev + EX(F), {lod, fin, furn, roof: !(roofOpen && F === shown[shown.length - 1])});   // كل دور ليه سقف (اللي فوقه بيغطيه)، إلا آخر دور لما بنشوف جوه
      (F.parts || [F]).forEach(f0 => {
        const f = explode ? Object.assign({}, f0, {elev: f0.elev + EX(f0)}) : f0;
        const kind = f.use === 'anx' ? 'anx' : f.use, h = f.h;
        for (const [x,z,w,d] of f.rects) {
          if (bimOn) {   // صندوق شفاف للاختيار بس (الموديل نفسه متجمع في BIM)
            const m = mesh(new THREE.BoxGeometry(w, h, d), PROXY, x + w/2, f.elev + h/2, z + d/2, false); m.visible = false; m.userData = {f: f0}; meshes.push(m); continue; }
          const m = lod <= 100 ? slab(w, h - .05, d, USE[kind].color, x, f.elev, z, {roughness:.8}) : floorBox(w, h - .3, d, kind, x, f.elev + .1, z, f.i === 0 && kind === 'res' ? 0xcbbd9f : null);
          m.userData = {f: f0}; meshes.push(m);
          if (lod <= 100) continue;
          slab(w + .3, .3, d + .3, 0xe4d9c4, x - .15, f.elev + h - .2, z - .15);      // البلاطة
          // بلكونات للسكني على الواجهة الأمامية
          if (detail && (f.use === 'res') && f.i > 0 && w > 7) for (let u = x + 1; u + 2.8 < x + w - 1; u += BAY * 2) {
            slab(2.8, .15, 1.2, 0xe4d9c4, u, f.elev + .1, z - 1.2);
            slab(2.8, 1.0, .05, 0x9fc3d1, u, f.elev + .25, z - 1.2, {transparent:true, opacity:.45});
          }
          if (f.use === 'ret' || (f.i === 0 && (f.use === 'hot' || f.use === 'off'))) slab(w, .25, 2, 0x13242e, x, f.elev + h - 1.2, z - 2);   // مظلة المحلات
        }
      });
    });
    // السطح: بلاطة + دروة + غرفة السلم + معدات (كل مبنى على ارتفاعه)
    const roofAt = (rects, y, core) => {
      if (detail && lod > 100) roofKit(rects, y);
      if (lod > 100) for (const [x,z,w,d] of rects) { slab(w, 1, .2, 0xe4d9c4, x, y, z); slab(w, 1, .2, 0xe4d9c4, x, y, z + d - .2); slab(.2, 1, d, 0xe4d9c4, x, y, z); slab(.2, 1, d, 0xe4d9c4, x + w - .2, y, z); }
      for (const c of core) if (c) slab(c[2], 3, c[3], 0xb9ad97, c[0], y, c[1]);
    };
    // السطح الأساسي = آخر دور متكرر (مش الملحق)، والملحق ليه دروة لوحده
    const shownM = shown.filter(f => f.use !== 'anx'), top = shownM[shownM.length - 1], anx = shown.find(f => f.use === 'anx');
    if (!roofOpen && anx && lod > 100) { const y = anx.elev + EX(anx) + anx.h + .1; if (bimOn) for (const [x,z,w,d] of anx.rects) acc.box('slab', x - .05, y - .1, z - .05, x + w + .05, y + .15, z + d + .05); for (const [x,z,w,d] of anx.rects) { slab(w, 1, .2, 0xe4d9c4, x, y, z); slab(w, 1, .2, 0xe4d9c4, x, y, z + d - .2); slab(.2, 1, d, 0xe4d9c4, x, y, z); slab(.2, 1, d, 0xe4d9c4, x + w - .2, y, z); } }
    if (!roofOpen && top && o.blds) {
      o.blds.forEach((b, j) => { let t = null; for (const F of shownM) for (const p of F.parts) if (p.bld === j) t = p; if (!t) return; roofAt(t.rects, t.elev + EX(t) + t.h + .1, [o.cores[j]]); });
    } else if (!roofOpen && top) roofAt(top.rects, top.elev + EX(top) + top.h + .1, o.cores || [o.core]);
    if (acc) for (const m of acc.meshes(vstyle, vstyle !== 'real')) grp.add(m);
    for (let k = c0; k < grp.children.length; k++) grp.children[k].userData.b = 1;   // أجزاء المبنى (القطاع بيقصها هي بس)
    // الدور المختار: إطار دهبي حواليه
    const SF = selF >= 0 && o.floors[selF];
    if (SF && shown.includes(SF)) for (const [x,z,w,d] of SF.rects) {
      const y = SF.elev + EX(SF), g = new THREE.BoxGeometry(w + .4, SF.h + .1, d + .4);
      const l = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({color:0xe5c158})); l.position.set(x + w/2, y + SF.h/2, z + d/2); grp.add(l);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color:0xe5c158, transparent:true, opacity:.16, depthWrite:false})); m.position.copy(l.position); grp.add(m);
    }
    HANDLES = [];
    if (SF && shown.includes(SF) && SF.use !== 'anx' && SF.rects.length) addHandles(SF, SF.elev + EX(SF) + SF.h);
    applySec();
    // الشمس والظل على قد المشروع
    const s = Math.max(W, D) + o.height;
    placeSun(s, I);
    Object.assign(sun.shadow.camera, {left:-s, right:s, top:s, bottom:-s, near:1, far:s*5}); sun.shadow.camera.updateProjectionMatrix();
  }
  const key = `${W}x${D}`; if (key !== lastFit) { lastFit = key; fit(); }
}
/* الشمس الحقيقية: ارتفاعها واتجاهها من خط عرض الأرض والشهر والساعة (توقيت شمسي تقريبي).
   الشمال في المشهد جاي من بيانات الأرض (لو مش معروف بنفترض الشارع ناحية الشمال). */
function sunDir(lat, month, hour){
  const R = Math.PI / 180, N = [17, 47, 75, 105, 135, 162, 198, 228, 258, 288, 318, 344][month], dec = 23.44 * Math.sin(R * 360 / 365 * (284 + N)) * R, phi = lat * R, H = (hour - 12) * 15 * R;
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi)) + Math.PI;   // من الشمال مع عقارب الساعة
  return {alt, az};
}
function placeSun(s, I){
  dirty = 3;
  const lat = parseFloat(S.lat) || 24.7, {alt, az} = sunDir(lat, sunM, sunH), nd = ((I && I.north) || 0) * Math.PI / 180;
  const N = [Math.sin(nd), -Math.cos(nd)], E = [Math.cos(nd), Math.sin(nd)], h = [N[0] * Math.cos(az) + E[0] * Math.sin(az), N[1] * Math.cos(az) + E[1] * Math.sin(az)];
  const a = Math.max(alt, 0.05), r = s * 2;
  sun.position.set(h[0] * r * Math.cos(a), r * Math.sin(a), h[1] * r * Math.cos(a)); sun.target.position.set(0, 0, 0);
  sun.intensity = alt <= 0 ? 0.25 : 0.5 + 1.3 * Math.min(1, Math.sin(alt) * 1.6);
  sun.color.setHSL(0.09, alt < 0.25 ? 0.75 : 0.35, alt < 0.25 ? 0.62 : 0.9);
  const hh = Math.floor(sunH), mm = Math.round((sunH - hh) * 60);
  $('sunLbl').textContent = `${hh > 12 ? hh - 12 : hh}:${String(mm).padStart(2, '0')} ${hh >= 12 ? T("مساءً") : T("صباحاً")} — ${T("ارتفاع الشمس")} ${Math.max(0, Math.round(alt * 180 / Math.PI))}°`;
}
function fit(kind){
  dirty = 3;
  const o = options[sel], hgt = o ? o.height : 10, s = Math.max(siteW || +S.W, siteD || +S.D, 20, hgt * 0.9) / Math.min(1, cam.aspect * 0.9);
  if (scene.fog) { scene.fog.near = s * 4; scene.fog.far = s * 12; }
  cam.near = Math.max(0.3, s * 0.01); cam.far = s * 14; cam.updateProjectionMatrix();   // مدى العمق على قد المشروع (دقة الـ SSAO)   // الضباب على قد المشروع، علشان المجسم مايبانش باهت
  if (kind === 'top') cam.position.set(0, s * 2.4, 0.01);
  else if (kind === 'front') cam.position.set(0, hgt * 0.45, -s * 2.1);
  else if (kind === 'street') cam.position.set(-Math.min(s * 0.35, (siteW || +S.W) * 0.3), 1.7, -(siteD || +S.D)/2 - (+S.street) + 1.5);
  else { const k = cam.aspect < 1 ? 0.78 : 1; cam.position.set(-s * 1.05 * k, s * 0.85 * k, -s * 1.2 * k); }
  ctl.target.set(0, kind === 'street' ? hgt * 0.5 : Math.min(hgt * 0.35, 12), 0); ctl.update();
  for (const b of document.querySelectorAll('[data-view]')) b.classList.toggle('on', b.dataset.view === (kind || '3d'));
}
/* قطاع (section box): مستوى قص رأسي على المبنى بس (الأرض والشارع مش بيتقصوا) */
const SECP = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
function applySec(){
  dirty = 3;
  if (!grp) return;
  const on = sec > 0, P = on ? [SECP] : null;
  if (on) { const lo = secDir === 'z' ? 0 : -siteW / 2, len = secDir === 'z' ? siteD : siteW;
    if (secDir === 'z') { SECP.normal.set(0, 0, 1); SECP.constant = -(-siteD / 2 + len * sec / 100); }
    else { SECP.normal.set(1, 0, 0); SECP.constant = -(lo + len * sec / 100); } }
  ren.localClippingEnabled = on;
  if (fx) { fx.ao.enabled = !on; fx.rp.enabled = on; }
  grp.traverse(m => { if (!m.material || m === grp) return; if (!m.userData.b) return; (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => { x.clippingPlanes = P; x.clipShadows = true; x.needsUpdate = true; }); });
  poche(on);
  $('secL').textContent = on ? sec + '%' : T("مقفول");
}
/* تلوين مكان القص (poche) زي Revit: stencil بيعدّ الوشوش الأمامية والخلفية لكل جسم مقصوص،
   والأماكن اللي جوه المادة بتتلوّن بمستوى رمادي غامق على مستوى القطع */
let capG = null, capP = null;
const STN = side => new THREE.MeshBasicMaterial({side, colorWrite:false, depthWrite:false, depthTest:false, stencilWrite:true, stencilFunc:THREE.AlwaysStencilFunc,
  stencilFail: side === THREE.BackSide ? THREE.IncrementWrapStencilOp : THREE.DecrementWrapStencilOp, stencilZFail: side === THREE.BackSide ? THREE.IncrementWrapStencilOp : THREE.DecrementWrapStencilOp, stencilZPass: side === THREE.BackSide ? THREE.IncrementWrapStencilOp : THREE.DecrementWrapStencilOp, clippingPlanes:[SECP]});
const STB = STN(THREE.BackSide), STF = STN(THREE.FrontSide);
const CAPM = new THREE.MeshStandardMaterial({color:0x3b4146, roughness:.9, side:THREE.DoubleSide, stencilWrite:true, stencilRef:0, stencilFunc:THREE.NotEqualStencilFunc, stencilFail:THREE.ReplaceStencilOp, stencilZFail:THREE.ReplaceStencilOp, stencilZPass:THREE.ReplaceStencilOp});
function poche(on){
  if (capG) { grp && grp.remove(capG); capG = null; } if (capP) { scene.remove(capP); capP = null; }
  if (!on || !grp) return;
  capG = new THREE.Group();
  grp.children.forEach(m => { if (!m.isMesh || m.isInstancedMesh || !m.userData.b || !m.userData.bim) return; const M = m.material; if (M.transparent) return;
    for (const mt of [STB, STF]) { const c = new THREE.Mesh(m.geometry, mt); c.renderOrder = 1; c.userData.keepGeo = true; capG.add(c); } });
  grp.add(capG);
  capP = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), CAPM); capP.renderOrder = 2;
  const n = SECP.normal, q = new THREE.Vector3().copy(n).multiplyScalar(-SECP.constant);
  capP.position.copy(q); capP.lookAt(q.clone().sub(n));   // الوش ناحية الجزء المقصوص (ناحية الكاميرا)
  capP.onAfterRender = r => r.clearStencil();
  scene.add(capP);
}
const ray = new THREE.Raycaster(), mv = new THREE.Vector2();
/* ============ سحب حدود الدور بالماوس: 4 أسهم دهبي على جناب الدور المختار ============ */
let HANDLES = [], drag = null;
const HMAT = new THREE.MeshBasicMaterial({color: 0xe5c158, depthTest: false, transparent: true, opacity: .95}), HMAT2 = new THREE.MeshBasicMaterial({color: 0xd2493a, transparent: true, opacity: .28, depthWrite: false, side: THREE.DoubleSide});
const SIDES = {s: {ax: 'z', sg: 1, n: "تراجع أمامي"}, b: {ax: 'z', sg: -1, n: "تراجع خلفي"}, l: {ax: 'x', sg: 1, n: "تراجع جانبي يمين"}, r: {ax: 'x', sg: -1, n: "تراجع جانبي شمال"}};
function addHandles(F, y){
  const [x0, z0, x1, z1] = bboxOf(F.rects), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, sz = Math.max(1.6, Math.min(4, Math.max(x1 - x0, z1 - z0) / 22)), off = sz * 1.6;
  const at = {s: [cx, z0 - off], b: [cx, z1 + off], l: [x0 - off, cz], r: [x1 + off, cz]};
  for (const k in SIDES) {
    const g = new THREE.ConeGeometry(sz * .75, sz * 1.8, 20); g.rotateX(Math.PI / 2);   // السهم بيشاور لجوه الدور
    const m = new THREE.Mesh(g, HMAT); m.renderOrder = 10; m.position.set(at[k][0], y + .4, at[k][1]);
    const sd = SIDES[k]; m.lookAt(m.position.x + (sd.ax === 'x' ? sd.sg : 0), m.position.y, m.position.z + (sd.ax === 'z' ? sd.sg : 0));
    m.userData = {hd: k, box: [x0, z0, x1, z1], y, F}; grp.add(m); HANDLES.push(m);
  }
}
function rayAt(e){ const r = ren.domElement.getBoundingClientRect(); mv.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(mv, cam); }
function dragStart(e){
  if (!HANDLES.length) return false;
  rayAt(e); const h = ray.intersectObjects(HANDLES, false)[0]; if (!h) return false;
  const u = h.object.userData, pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -u.y), p0 = new THREE.Vector3();
  if (!ray.ray.intersectPlane(pl, p0)) return false;
  const [x0, z0, x1, z1] = u.box, sd = SIDES[u.hd], ext = sd.ax === 'x' ? x1 - x0 : z1 - z0;
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(sd.ax === 'x' ? z1 - z0 + 2 : x1 - x0 + 2, u.F.h + 2), HMAT2);
  if (sd.ax === 'x') wall.rotation.y = Math.PI / 2;
  wall.position.set(sd.ax === 'x' ? (sd.sg > 0 ? x0 : x1) : (x0 + x1) / 2, u.y - u.F.h / 2, sd.ax === 'z' ? (sd.sg > 0 ? z0 : z1) : (z0 + z1) / 2); grp.add(wall);
  drag = {k: u.hd, sd, pl, p0, m: h.object, m0: h.object.position.clone(), w0: wall.position.clone(), wall, ext, v: 0, base: +flv(u.F.i)[u.hd] || 0};
  ctl.enabled = false; ren.domElement.setPointerCapture(e.pointerId); return true;
}
function dragMove(e){
  if (!drag) return; rayAt(e); const p = new THREE.Vector3(); if (!ray.ray.intersectPlane(drag.pl, p)) return;
  const ax = drag.sd.ax, d = Math.round((p[ax] - drag.p0[ax]) * drag.sd.sg * 2) / 2;
  const v = Math.max(-drag.base, Math.min(drag.ext - 3, d)); drag.v = v;
  drag.m.position[ax] = drag.m0[ax] + v * drag.sd.sg; drag.wall.position[ax] = drag.w0[ax] + v * drag.sd.sg;
  const tip = $('tip'); tip.hidden = false; tip.textContent = T(drag.sd.n) + ': ' + (drag.base + v).toFixed(1) + T(" م"); dirty = 2;
}
function dragEnd(){
  if (!drag) return; const d = drag; drag = null; ctl.enabled = true; grp.remove(d.wall);
  const nv = Math.round((d.base + d.v) * 2) / 2; if (Math.abs(d.v) < .25) { dirty = 2; return; }
  setFl(d.k, nv > 0 ? nv : null);
}
function pick(e){
  const r = ren.domElement.getBoundingClientRect();
  mv.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
  ray.setFromCamera(mv, cam);
  const hit = ray.intersectObjects(meshes, false)[0];
  const tip = $('tip');
  if (!hit) { tip.hidden = true; return; }
  const f = hit.object.userData.f, o = options[sel];
  tip.hidden = false;
  tip.textContent = T`${f.use === 'anx' ? T("ملحق علوي") : f.i === 0 ? T("الدور الأرضي") : T("الدور ") + f.i} — ${USE[f.use].name} — ${n0(f.a)} م²${f.units ? ' — ' + f.units + (S.use === 'hotel' ? T(" غرفة") : T(" شقة")) : ''} — منسوب ${f.elev.toFixed(1)} م`;
  selF = o ? o.floors.findIndex(F => F.i === f.i) : -1; selB = f.bld == null ? -1 : f.bld;
  props(); draw(o, lastInfo);
}
/* ============ Properties: تعديل الدور من المجسم ============ */
let selB = -1;
const flv = i => ((S.fl || {})[i] || {});
function props(){
  const o = options[sel], F = o && selF >= 0 ? o.floors[selF] : null, box = $('props');
  if (!F) { box.hidden = true; return; }
  box.hidden = false;
  const i = F.i, v = flv(i), anx = F.use === 'anx', nF = o.floors.filter(f => f.use !== 'anx').length;
  $('pTitle').textContent = anx ? T("الملحق العلوي") : i === 0 ? T("الدور الأرضي") : T("الدور ") + i;
  $('pInfo').textContent = T`${n0(F.a)} م² — ${F.units || 0} وحدة — ارتفاع ${F.h.toFixed(1)} م — منسوب ${F.elev.toFixed(1)} م`;
  $('pUse').innerHTML = ['res','ret','off','hot'].map(k => `<option value="${k}">${USE[k].name}</option>`).join(''); $('pUse').value = anx ? 'res' : F.use; $('pUse').disabled = anx;
  $('pArea').value = v.p || 100; $('pAreaL').textContent = (v.p || 100) + '%';
  $('pSet').value = v.s || 0; $('pSetL').textContent = (+v.s || 0).toFixed(1) + T(" م");
  const hs = [0, 3.0, 3.2, 3.3, 3.5, 3.8, 4.0, 4.5, 5.0, 5.5, 6.0];
  $('pH').innerHTML = hs.map(x => `<option value="${x}">${x ? x.toFixed(1) + T(" م") : T("تلقائي")}</option>`).join(''); $('pH').value = String(+v.h || 0);
  const sd = ['s','b','l','r'].filter(k => +v[k] > 0).map(k => T(SIDES[k].n) + ' ' + (+v[k]).toFixed(1) + T(" م"));
  $('pSides').textContent = sd.length ? sd.join(' • ') : '';
  $('pIso').textContent = isoF === selF ? T("رجّع كل الأدوار") : T("اعزل الدور");
  for (const k of ['pArea','pSet','pH','pUse']) $(k).disabled = anx;
  $('pDel').disabled = nF <= 1; $('pAdd').disabled = nF >= mfNow;
}
// بنكتب التعديل على الدور ده (ولو مختار: على الأدوار اللي فوقه كمان) وبنعيد التصميم
function setFl(key, val){
  const o = options[sel], F = o && o.floors[selF]; if (!F || F.use === 'anx') return;
  S.fl = S.fl || {};
  const nF = o.floors.filter(f => f.use !== 'anx').length, to = $('pUp').checked ? nF - 1 : F.i;
  for (let i = F.i; i <= to; i++) { const v = Object.assign({}, S.fl[i]); if (val === null) delete v[key]; else v[key] = val; if (Object.keys(v).length) S.fl[i] = v; else delete S.fl[i]; }
  saveS(); render(); props();
}
function addFloor(dlt){
  const o = options[sel]; if (!o) return;
  const nF = o.floors.filter(f => f.use !== 'anx').length;
  if (+S.nb > 1 && selB >= 0) { S.bf = S.bf || []; const cur = +S.bf[selB] || nF; S.bf[selB] = String(Math.max(1, cur + dlt)); }
  else S.floors = Math.max(1, Math.min(mfNow, nF + dlt));
  if (dlt < 0 && selF >= nF - 1) selF = Math.max(0, nF - 2);
  if (isoF >= 0) isoF = selF;
  saveS(); bldUI(); render(); props();
}
function saveS(){ try { localStorage.setItem('tf-state', JSON.stringify(S)); } catch(e){} schedP(); }

/* ============ المخطط ============ */
const fname = f => f.use === 'anx' ? T("الملحق العلوي") : f.i === 0 ? T("الدور الأرضي") : T("الدور ") + f.i;
function renderPlan(){
  const o = options[sel], box = $('planBox'), selEl = $('planFloor');
  if (!o) { box.innerHTML = ''; return; }
  const I = Object.assign({}, lastInfo, {W:S.W, D:S.D, street:S.street});
  const cur = Math.min(+selEl.value || (o.floors.length > 1 ? 1 : 0), o.floors.length - 1);
  selEl.innerHTML = o.floors.map((f,k) => `<option value="${k}">${fname(f)}</option>`).join('');
  selEl.value = cur;
  const f = o.floors[cur];
  box.innerHTML = Out.toSVG(Out.sheet(f.spaces, I, sheetMeta(o, f, cur)), LOGO_URL);
  const c = {}; for (const sp of f.spaces) if (!['corr'].includes(sp.type)) { c[sp.type] = c[sp.type] || {n:0, a:0, l:sp.label}; c[sp.type].n++; c[sp.type].a += sp.area; }
  $('pstats').innerHTML = Object.entries(c).map(([t,v]) => T`<span><i style="background:${Plan.FILL[t]}"></i>${esc(v.l)}: ${v.n} — ${n0(v.a)} م²</span>`).join('');
}
/* ============ المخرجات: لوحات المخطط، PDF، DXF، التقرير ============ */
let LOGO_URL = null;
Out.logoURL().then(u => { LOGO_URL = u; if (options.length) renderPlan(); });
const today = () => new Date().toISOString().slice(0, 10);
function sheetMeta(o, f, k){
  const c = {}; for (const sp of f.spaces) if (sp.type !== 'corr') c[sp.type] = sp.label;
  const zn = CITIES[S.city].zones && (CITIES[S.city].zones[S.zone] || {}).name;
  return {rtl: LANG !== 'en', north: lastInfo && lastInfo.north, rooms: $('planRooms').checked, project: irreg() ? T`${CITIES[S.city].name} — ${S.district || T("قطعة")} — ${n0(plotArea())} م²` : T`${CITIES[S.city].name} — ${S.district || T("قطعة")} — ${S.W}×${S.D} م`,
    site: `${(+S.lat).toFixed(5)}, ${(+S.lng).toFixed(5)} — ${T("شارع")} ${S.street} ${T("م")}`, use: BASE[S.use].label + (zn ? ' — ' + zn : ''),
    title: `${fname(f)} — ${o.name}`, area: n0(f.a) + T(" م²") + (f.units ? T` — ${f.units} وحدة` : ''), no: String(101 + k), date: today(), legend: Object.entries(c)};
}
const planI = () => Object.assign({}, lastInfo, {W:S.W, D:S.D, street:S.street});
// الأدوار المختلفة بس (الأدوار المتكررة بنفس التقسيم بتطلع لوحة واحدة)
function uniqFloors(o){
  const sig = f => f.use + '|' + f.spaces.map(p => p.type + p.rect.map(v => v.toFixed(1)).join(',')).join(';');
  const out = []; let last = null;
  o.floors.forEach((f, k) => { const g = sig(f); if (g !== last) out.push({f, k, n:1}); else out[out.length - 1].n++; last = g; });
  return out;
}
const fileBase = () => `yaqoot-${S.city}-${S.use}-${S.W}x${S.D}`;
async function busy(btn, job){
  const t = btn.textContent; btn.disabled = true; btn.textContent = T("جاري التجهيز…");
  try { await job(); } catch(e) { console.error(e); alert(T("حصلت مشكلة في التصدير: ") + e.message); }
  finally { btn.disabled = false; btn.textContent = t; }
}
async function plansPdf(){
  const o = options[sel]; if (!o) return;
  await document.fonts.ready; const logo = await Out.logoImg(), I = planI();
  const pages = uniqFloors(o).map(({f, k, n}) => { const m = sheetMeta(o, f, k); if (n > 1) m.title += T` (×${n} أدوار)`; return {c: Out.sheetCanvas(Out.sheet(f.spaces, I, m), logo), w:Out.A3.w, h:Out.A3.h, land:true}; });
  await Out.save(fileBase() + '-plans.pdf', await Out.pdfFrom(pages));
}
function plansDxf(){
  const o = options[sel]; if (!o) return;
  const I = planI();
  const sheets = o.floors.map((f, k) => { const sh = Out.sheet(f.spaces, I, sheetMeta(o, f, k)); return {items: sh.model, W:+S.W, street:S.street, name: f.use === 'anx' ? 'ROOF ANNEX' : f.i === 0 ? 'GROUND FLOOR' : 'FLOOR ' + f.i}; });
  return Out.save(fileBase() + '.dxf', new Blob([Out.dxf(sheets)], {type:'application/dxf'}));
}
// صورة للمجسم بحجم ثابت، من غير ما نغيّر اللي على الشاشة
function snap3d(o, steep){
  if (!ren || !o) return null;
  const pos = cam.position.clone(), tg = ctl.target.clone(), cv = $('cut').value, pr = ren.getPixelRatio();
  ren.setPixelRatio(1); ren.setSize(1500, 950, false); cam.aspect = 1500 / 950; cam.updateProjectionMatrix();
  $('cut').value = 99; draw(o, lastInfo); fit(); if (steep) { const sz = Math.max(+S.W, +S.D, 20, o.height * 0.9) / Math.min(1, cam.aspect * 0.9); cam.position.set(-sz * 0.5, sz * 1.5, -sz * 0.9); ctl.target.set(0, o.height * 0.25, 0); ctl.update(); } ren.render(scene, cam);
  const c = document.createElement('canvas'); c.width = 1500; c.height = 950; c.getContext('2d').drawImage(ren.domElement, 0, 0, 1500, 950);
  ren.setPixelRatio(pr); $('cut').value = cv; draw(options[sel], lastInfo); size(); cam.position.copy(pos); ctl.target.copy(tg); ctl.update();
  if (!view.clientWidth) { ren.setSize(1500, 950, false); cam.aspect = 1500 / 950; cam.updateProjectionMatrix(); }
  return c;
}
const TAGN = {ok:T("رسمي"), old:T("قديم"), news:T("خبر"), est:T("تقدير"), chk:T("رسمي، لازم مراجعة")};
async function reportPdf(){
  const o = options[sel]; if (!o) return;
  await document.fonts.ready;
  const I = lastInfo, r = I.r, logo = await Out.logoImg(), rtl = LANG !== 'en', R = new Out.Report(rtl);
  let pn = 0; const head = T("تقرير دراسة الأرض");
  const newPage = () => { R.page(); R.header(head, logo, ++pn); };
  R.onBreak = newPage;
  const nsa = o.nsa.res + o.nsa.ret + o.nsa.off + o.nsa.hot;
  const zn = CITIES[S.city].zones && (CITIES[S.city].zones[S.zone] || {}).name;
  // 1) الغلاف
  newPage();
  R.text(T("تقرير دراسة الأرض"), R.xs(), 42, 9, {w:700, c:COL_NAVY});
  R.text(T`${CITIES[S.city].name} — ${BASE[S.use].label}${zn ? ' — ' + zn : ''}`, R.xs(), 52, 4.6, {c:'#33434b'});
  R.text(irreg() ? T`${S.district || T("قطعة")} — أرض غير منتظمة (${n0(I.plot)} م²) — شارع ${S.street} م — ${today()}` : T`${S.district || T("قطعة")} — ${S.W}×${S.D} م (${n0(I.plot)} م²) — شارع ${S.street} م — ${today()}`, R.xs(), 59, 3.4, {c:'#6b7a80'});
  R.y = 66;
  const s0 = snap3d(o); if (s0) R.image(s0, 105, T`المجسم — ${o.name}`);
  R.kpis([[T("مساحة الأرض"), n0(I.plot) + T(" م²")], [T("إجمالي البناء"), n0(o.gfa) + T(" م²")], [T("المساحة الصافية"), n0(nsa) + T(" م²")], [T("الأدوار"), I.nF + (o.floors.some(f => f.use === 'anx') ? T(" + ملحق") : '')],
    [S.use === 'hotel' ? T("الغرف") : S.use === 'office' ? T("المكاتب") : T("الوحدات"), n0(S.use === 'office' ? o.cnt.office : o.units)], [T("معامل البناء"), o.far.toFixed(2)], [T("المواقف"), n0(o.need)], [T("صافي الربح"), sar(o.profit)]]);
  R.para(T("الأرقام دي دراسة مبدئية (test-fit) مبنية على الاشتراطات المتاحة. المرجع النهائي هو نظام البناء الرسمي للقطعة من الأمانة."), 2.9, '#6b7a80');
  // 2) المدخلات والاشتراطات
  newPage();
  R.h2(T("مدخلات الأرض"));
  R.table(null, [[T("المدينة"), CITIES[S.city].name], ...(zn ? [[CITIES[S.city].zoneLabel || T("نطاق القطعة"), zn]] : []), [T("الاستخدام"), BASE[S.use].label], [T("الحي"), S.district || '—'],
    ...plotRows(I), [T("عرض الشارع"), S.street + T(" م") + (S.corner ? T(" + شارع جانبي ") + S.street2 + T(" م") : '')], [T("الإحداثيات"), `${S.lat}, ${S.lng}`],
    ...(S.use === 'hotel' ? [[T("تصنيف الفندق"), S.star + T(" نجوم")]] : [])], [{w:.35, al:'s'}, {w:.65, al:'s'}], {bold0:true});
  R.h2(T("الاشتراطات المطبقة"));
  const key = k => (k === 'cov' && I.bonus) ? 'bonus' : k, src = k => SRC[r.src[key(k)] || 'est'] || SRC.est;
  const rr = [[T("الأدوار المسموحة"), I.mf + (r.annex ? T(" + ملحق") : '') + (I.bonus ? T(" (بشروط)") : ''), 'floors'], [T("نسبة البناء"), T`${pct(r.covG)} أرضي / ${pct(r.cov)} متكرر`, 'cov'],
    ...(r.far ? [[T("معامل البناء"), String(r.far), 'far']] : []), [T("الارتداد الأمامي"), I.fs.toFixed(1) + T(" م"), 'front'], [T("الجار / الخلفي"), T`${I.side} / ${r.rear} م`, 'side'],
    [T("الملحق العلوي"), r.annex ? pct(r.annex) : T("ممنوع / مفيش"), 'annex'], [T("أقل عرض شارع"), r.minStreet ? r.minStreet + T(" م") : '—', 'minStreet'], [T("المواقف"), parkTxt(r), 'park']];
  R.table([T("البند"), T("القيمة"), T("التوثيق"), T("المصدر")], rr.map(([a, b, k]) => [a, b, r.edited ? T("معدّل يدوي") : TAGN[src(k).s], src(k).t]), [{w:.2}, {w:.2}, {w:.11, al:'c'}, {w:.49}], {sz:2.6});
  R.h2(T("المصادر"));
  for (const k of [...new Set(Object.values(r.src))]) { const x = SRC[k]; if (x) R.para(`[${TAGN[x.s]}] ${x.t}${x.u ? ' — ' + x.u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : ''}`, 2.7); }
  R.para(CITIES[S.city].note, 2.8, '#6b7a80');
  // 3) الحسابات
  newPage();
  R.h2(T`الحسابات — ${o.name}`);
  R.para(o.desc, 3);
  R.table([T("المؤشر"), T("القيمة")], [[T("إجمالي البناء فوق الأرض"), n0(o.gfa) + T(" م²")], [T("المساحة الصافية"), n0(nsa) + T(" م²")], [T("مساحة الدور الأرضي"), n0(o.foot) + T(" م²") + ' (' + pct(o.foot / I.plot) + ')'], [T("مساحة الدور المتكرر"), n0(o.typMax) + T(" م²")],
    [T("الارتفاع"), o.height.toFixed(1) + T(" م")], [T("معامل البناء"), o.far.toFixed(2)], [T("الوحدات"), n0(o.units)], ...(o.cnt.shop ? [[T("المحلات"), n0(o.cnt.shop)]] : []),
    [T("المواقف المطلوبة"), n0(o.need)], [T("البدرومات"), o.nB ? T`${o.nB} (${n0(o.bArea)} م²)` : '0'], [T("الأسانسيرات (تقدير)"), String(o.lifts || '—')]], [{w:.55}, {w:.45, al:'e'}], {bold0:true});
  if (o.blds) { R.h2(T("المباني")); R.table([T("المبنى"), T("الاستخدام"), T("النصيب"), T("الأدوار"), T("الارتفاع"), T("إجمالي البناء"), T("الوحدات"), T("مواقف")], o.blds.map(b => [String(b.k + 1), b.label, pct(b.share), b.nF + (b.anx ? T(" + ملحق") : ''), b.height.toFixed(1) + T(" م"), n0(b.gfa) + T(" م²"), bUnits(b), n0(b.need)]), [{w:.07, al:'c'}, {w:.22}, {w:.09}, {w:.11}, {w:.1}, {w:.15}, {w:.16}, {w:.1}], {sz:2.6}); }
  R.h2(T("المطابقة للاشتراطات"));
  R.table([T("الشرط"), T("النتيجة"), ''], o.checks.map(c => [c.t, c.v, c.ok ? '✓' : '✕']), [{w:.38}, {w:.54}, {w:.08, al:'c'}], {sz:2.6});
  R.h2(T("المساحات بالدور"));
  R.table([T("الدور"), T("الاستخدام"), T("إجمالي البناء"), T("الصافي"), T("الوحدات"), T("المنسوب")], o.floors.slice().reverse().map(f => [fname(f), USE[f.use].name, n0(f.a), n0(f.nsa), f.units || '—', '+' + f.elev.toFixed(1)]), [{w:.22}, {w:.18}, {w:.17, al:'c'}, {w:.15, al:'c'}, {w:.13, al:'c'}, {w:.15, al:'c'}], {sz:2.7});
  // 4) المقارنة
  newPage();
  R.h2(T("الدراسة المالية المبدئية"));
  R.table(null, [[T("تكلفة الإنشاء"), sar(o.cost)], [T("تكلفة الأرض"), sar(o.landC)], [T("الإيراد المتوقع"), sar(o.rev)], [T("صافي الربح"), sar(o.profit)], [T("هامش الربح"), o.rev ? pct(o.profit / o.rev) : '—']], [{w:.55}, {w:.45, al:'e'}], {bold0:true});
  R.h2(T("مقارنة الخيارات"));
  const rows = [[T("الأدوار"), x => x.floors.length], [T("الارتفاع م"), x => x.height.toFixed(1)], [T("إجمالي البناء م²"), x => n0(x.gfa)], [T("الوحدات"), x => n0(x.units)], [T("معامل البناء"), x => x.far.toFixed(2)], [T("المواقف"), x => n0(x.need)], [T("بدرومات"), x => x.nB], [T("صافي الربح"), x => sar(x.profit)], [T("مطابق"), x => x.ok ? '✓' : '✕']];
  const cw = .7 / options.length;
  R.table([T("المؤشر"), ...options.map(x => x.name)], rows.map(([a, f]) => [a, ...options.map(f)]), [{w:.3}, ...options.map(() => ({w:cw, al:'c'}))], {sz:2.5, bold0:true});
  R.y += 2; R.grid(options.map(x => [snap3d(x, true), x.name + (x === o ? T(" (المختار)") : '')]).filter(v => v[0]), 52);
  // 5) المخططات على A3
  const I2 = planI();
  for (const {f, k, n} of uniqFloors(o)) { const m = sheetMeta(o, f, k); if (n > 1) m.title += T` (×${n} أدوار)`; R.pages.push({c: Out.sheetCanvas(Out.sheet(f.spaces, I2, m), logo), w:Out.A3.w, h:Out.A3.h, land:true}); }
  await Out.save(fileBase() + '-report.pdf', await Out.pdfFrom(R.pages));
}
const COL_NAVY = '#0b2830';
const PM_N = {rect:"الواجهة × العمق", sides:"أطوال الأضلاع من الصك", trav:"أضلاع وزوايا (أي عدد أضلاع)", area:"المساحة بس", coords:"إحداثيات الأركان (كروكي)", file:"ملف DXF أو KML", map:"رسم على الخريطة"};
function plotRows(I){
  const sh = S.pm !== 'rect' && S.shape, rows = [[T("طريقة تحديد الحدود"), T(PM_N[S.pm] || PM_N.rect)]];
  if (!sh) return rows.concat([[T("الأبعاد"), T`${S.W} × ${S.D} م`], [T("المساحة"), n0(I.plot) + T(" م²")]]);
  rows.push([T("المساحة"), n0(I.plot) + T(" م²")]);
  if (S.pm !== 'area') rows.push([T("أطوال الأضلاع"), sh.edges.map(f2).join(' / ') + T(" م") + T(" (أولها الواجهة)")]);
  rows.push([T("المستطيل المستخدم في التصميم"), T`${S.W} × ${S.D} م`]);
  return rows;
}
function parkTxt(r){ const p = r.park || {}, a = []; if (p.unit) a.push(T`${p.unit} لكل وحدة`); if (p.small) a.push(T`(1 لو الأرض ≤ ${p.small} م²)`); if (p.retail) a.push(T`1 لكل ${p.retail} م² تجاري`); if (p.office) a.push(T`1 لكل ${p.office} م² مكاتب`); if (p.room === 'star') a.push(T("حسب تصنيف الفندق")); else if (p.room) a.push(T`${p.room} لكل غرفة`); return a.join('، ') || '—'; }

/* ============ الخريطة ============ */
let map, mk, polyL, drawing = false, pts = [], sat = false, osmL, satL;
function initMap(){
  if (!window.L) return;
  const c = [parseFloat(S.lat) || 24.7136, parseFloat(S.lng) || 46.6753];
  map = L.map('map', {zoomControl:true}).setView(c, 18);
  osmL = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'&copy; OpenStreetMap'}).addTo(map);
  satL = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, attribution:'Imagery &copy; Esri'});
  mk = L.marker(c).addTo(map);
  map.on('click', e => {
    if (!drawing) return setLoc(e.latlng);
    // الضغط جنب أول ركن بيقفل الشكل
    if (pts.length >= 3 && map.latLngToContainerPoint(L.latLng(pts[0])).distanceTo(e.containerPoint) < 18) return finishDraw();
    addPt(e.latlng);
  });
}
const CITY_C = {riyadh:[24.7136,46.6753], jeddah:[21.5433,39.1728], madinah:[24.4672,39.6111]};
function setLoc(ll, quiet){
  S.lat = ll.lat.toFixed(6); S.lng = ll.lng.toFixed(6); $('lat').value = S.lat; $('lng').value = S.lng;
  mk.setLatLng(ll); readInputs();
  // المدينة بتتحدد لوحدها من الموقع لو القطعة جوه نطاق 120 كم من مركزها
  let best = null, bd = 120000;
  for (const k in CITY_C) { const d = map.distance(ll, L.latLng(CITY_C[k])); if (d < bd) { bd = d; best = k; } }
  if (best && best !== S.city) { S.city = best; $('city').value = best; fillZones(); readInputs(); $('mHint').textContent = T`الاشتراطات اتغيرت لـ ${CITIES[best].name} حسب الموقع.`; }
  else if (!best) $('mHint').textContent = T`الموقع برا الرياض وجدة والمدينة. الاشتراطات المستخدمة دلوقتي: ${CITIES[S.city].name}، وتقدر تغيّرها من "الاشتراطات".`;
  if (!quiet) render();
  if (!quiet) { S.zoneMan = false; rydAuto(); }
}
function addPt(ll){
  pts.push([ll.lat, ll.lng]);
  if (polyL) map.removeLayer(polyL);
  polyL = (pts.length < 3 ? L.polyline(pts, {color:'#1b8f96', weight:3}) : L.polygon(pts, {color:'#1b8f96', weight:2})).addTo(map);
  $('mHint').textContent = pts.length < 3 ? T`ركن ${pts.length}. كمّل على باقي الأركان بالترتيب.` : T`ركن ${pts.length}. كمّل، أو اضغط "خلّص الرسم" أو على أول ركن.`;
  $('mDone').hidden = pts.length < 3;
}
function finishDraw(){
  if (pts.length < 3) return;
  drawing = false; $('mDraw').classList.remove('on'); $('mDone').hidden = true;
  S.pm = 'map'; S.rawMap = {ll: pts.slice(), xy: Plot.llToXY(pts)}; S.front = 0; $('pm').value = 'map';
  $('mHint').textContent = T("اتحددت. الأطوال تحت، ولو عندك الصك صحّحها من زرار \"صحّح الأطوال من الصك\".");
  plotChanged();
}
/* ============ المشاريع المحفوظة (على الجهاز) + ملف مشروع للتصدير ============ */
const PKEY = 'tf-projects';
let curPid = null; try { curPid = localStorage.getItem('tf-cur'); } catch(e) {}
const loadP = () => { try { return JSON.parse(localStorage.getItem(PKEY) || '[]'); } catch(e) { return []; } };
function saveP(list){ try { localStorage.setItem(PKEY, JSON.stringify(list)); return true; } catch(e) { alert(T("مساحة التخزين على الجهاز مش كفاية. صدّر مشاريع قديمة وامسحها.")); return false; } }
function setCur(id){ curPid = id; try { id ? localStorage.setItem('tf-cur', id) : localStorage.removeItem('tf-cur'); } catch(e) {} }
let pTimer = 0;
// المشروع المفتوح بيتحفظ لوحده بعد كل تعديل
function schedP(){ if (!curPid) return; clearTimeout(pTimer); pTimer = setTimeout(() => { const L = loadP(), p = L.find(x => x.id === curPid); if (!p) return setCur(null); p.S = clone(S); p.t = Date.now(); saveP(L); }, 700); }
const pid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const defName = () => [S.district, CITIES[S.city].name, BASE[S.use].label, n0(plotArea()) + T(" م²")].filter(Boolean).join(' — ');
const fdate = t => new Date(t).toLocaleDateString(LANG === 'en' ? 'en-GB' : 'ar-EG', {year:'numeric', month:'short', day:'numeric'});
function prjUI(){
  const L = loadP().sort((a, b) => b.t - a.t), cur = L.find(p => p.id === curPid);
  $('prjCur').textContent = cur ? T`المشروع المفتوح: ${cur.name}` : T("مفيش مشروع مفتوح. اكتب اسم واضغط احفظ علشان التعديلات تتحفظ.");
  $('prjName').value = cur ? cur.name : defName();
  $('prjSave').textContent = cur ? T("احفظ الاسم") : T("احفظ");
  $('prjList').innerHTML = L.length ? L.map(p => `<div class="pi${p.id === curPid ? ' cur' : ''}" data-id="${p.id}"><b>${esc(p.name)}</b><small>${esc([CITIES[p.S.city] ? CITIES[p.S.city].name : '', fdate(p.t)].join(' — '))}</small>
    <div class="acts"><button type="button" data-a="open" class="pri">${T("فتح")}</button><button type="button" data-a="ren">${T("إعادة تسمية")}</button><button type="button" data-a="dup">${T("نسخة")}</button><button type="button" data-a="exp">${T("تصدير")}</button><button type="button" data-a="del">${T("حذف")}</button></div></div>`).join('') : `<p class="hint">${T("لسه مفيش مشاريع محفوظة.")}</p>`;
  for (const b of $('prjList').querySelectorAll('button')) b.onclick = () => prjAct(b.dataset.a, b.closest('.pi').dataset.id);
}
function openProject(st, id){
  S = Object.assign(clone(DEF), clone(st)); setCur(id); fileCands = null; drawing = false;
  try { localStorage.setItem('tf-state', JSON.stringify(S)); } catch(e){}
  fillInputs();
  if (map) { const ll = [parseFloat(S.lat), parseFloat(S.lng)]; if (ll.every(isFinite)) { mk.setLatLng(ll); map.setView(ll, 18); } }
  plotChanged({init:true}); if (map && polyL) map.fitBounds(polyL.getBounds(), {maxZoom:19, padding:[20, 20]});
  render();
}
async function prjAct(a, id){
  const L = loadP(), p = L.find(x => x.id === id); if (!p) return;
  if (a === 'open') { openProject(p.S, p.id); $('prj').close(); go('v3d'); return; }
  if (a === 'ren') { const n = prompt(T("اسم المشروع"), p.name); if (n && n.trim()) { p.name = n.trim(); saveP(L); } }
  if (a === 'dup') { const c = {id: pid(), name: p.name + T(" (نسخة)"), t: Date.now(), S: clone(p.S)}; L.push(c); saveP(L); }
  if (a === 'del') { if (confirm(T`تمسح "${p.name}"؟ ده مش هيترجع إلا لو كنت صدّرته.`)) { saveP(L.filter(x => x.id !== id)); if (curPid === id) setCur(null); } }
  if (a === 'exp') { const data = JSON.stringify({app: 'yaqoot-testfit', v: 1, name: p.name, t: p.t, S: p.S}); await Out.save(`yaqoot-${p.S.city}-${p.S.use}-${new Date(p.t).toISOString().slice(0, 10)}-${p.id.slice(-4)}.yaqoot`, new Blob([data], {type: 'application/json'})); }
  prjUI();
}
function prjSave(){
  const name = ($('prjName').value || '').trim() || defName(), L = loadP(), p = curPid && L.find(x => x.id === curPid);
  if (p) { p.name = name; p.S = clone(S); p.t = Date.now(); }
  else { const n = {id: pid(), name, t: Date.now(), S: clone(S)}; L.push(n); setCur(n.id); }
  saveP(L); prjUI();
}
async function prjImport(f){
  try {
    const j = JSON.parse(await f.text());
    if (!j || !j.S || !j.S.city) throw 0;
    const L = loadP(); let name = String(j.name || f.name.replace(/\.[^.]+$/, '')); if (L.some(x => x.name === name)) name += T(" (مستورد)");
    const n = {id: pid(), name, t: Date.now(), S: j.S}; L.push(n); if (!saveP(L)) return;
    openProject(n.S, n.id); $('prj').close(); go('v3d');
  } catch(e) { alert(T("الملف ده مش ملف مشروع صالح.")); }
}

/* ============ البحث ورابط جوجل ماب ============ */
function goLoc(lat, lng, label){
  $('qRes').innerHTML = label ? `<p>${esc(label)}</p>` : '';
  const ll = L.latLng(lat, lng);
  if (map) { map.setView(ll, 18); setLoc(ll); } else { S.lat = lat.toFixed(6); S.lng = lng.toFixed(6); $('lat').value = S.lat; $('lng').value = S.lng; render(); S.zoneMan = false; rydAuto(); }
}
async function search(){
  const v = $('q').value.trim(); if (!v) return;
  const res = $('qRes'), r = Plot.parseLink(v);
  if (r && r.lat != null) return goLoc(r.lat, r.lng, T("اتحدد الموقع من الرابط أو الإحداثيات."));
  if (r && r.short) {
    // الروابط المختصرة محتاجة تتفتح علشان نوصل للرابط الكامل: ده ينفع في الـ APK بس (المتصفح بيمنعه)
    const cap = window.Capacitor, H = cap && cap.isNativePlatform && cap.isNativePlatform() && cap.Plugins && cap.Plugins.CapacitorHttp;
    if (H) { try { const x = await H.request({url: v, method: 'GET'}); const r2 = Plot.parseLink(String(x.url || '')) || Plot.parseLink(String(x.data || '').slice(0, 200000).match(/https:\/\/www\.google\.[^"'\s]*@-?\d[^"'\s]*/)?.[0] || ''); if (r2 && r2.lat != null) return goLoc(r2.lat, r2.lng, T("اتحدد الموقع من الرابط أو الإحداثيات.")); } catch(e) {} }
    res.innerHTML = `<p class="bad">${T("الرابط المختصر ده مش بيتفتح من هنا. افتحه في جوجل ماب وانسخ الرابط الكامل من شريط العنوان، أو اضغط مطوّل على المكان وانسخ الإحداثيات والصقها هنا.")}</p>`; return;
  }
  res.innerHTML = `<p>${T("بيدوّر...")}</p>`;
  let list = [];
  try {
    const u = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&countrycodes=sa&accept-language=' + (LANG === 'en' ? 'en' : 'ar') + '&q=' + encodeURIComponent(v);
    const j = await (await fetch(u)).json(); list = j.map(x => ({lat: +x.lat, lng: +x.lon, name: x.display_name}));
  } catch(e) {
    try { const j = await (await fetch('https://photon.komoot.io/api/?limit=6&lat=24&lon=45&q=' + encodeURIComponent(v))).json(); list = j.features.map(f => ({lat: f.geometry.coordinates[1], lng: f.geometry.coordinates[0], name: [f.properties.name, f.properties.city, f.properties.state].filter(Boolean).join('، ')})); } catch(e2) {}
  }
  if (!list.length) { res.innerHTML = `<p class="bad">${T("مفيش نتايج. جرّب اسم الحي أو الشارع، أو الصق رابط جوجل ماب.")}</p>`; return; }
  res.innerHTML = list.map((x, i) => `<button type="button" data-i="${i}">${esc(x.name)}</button>`).join('');
  for (const b of res.querySelectorAll('button')) b.onclick = () => { const x = list[+b.dataset.i]; goLoc(x.lat, x.lng, x.name); };
}

/* ============ حدود الأرض: طرق الإدخال ============ */
const UTMZ = {riyadh:38, jeddah:37, madinah:37};
const SIDE_N = {N:"شمال", E:"شرق", S:"جنوب", W:"غرب"};
let fileCands = null;
const irreg = () => S.pm !== 'rect' && S.shape && Math.abs(S.shape.area - S.W * S.D) > 1;
const polyLocal = () => S.pm !== 'rect' && S.shape ? S.shape.P.map(([x, y]) => [x - S.shape.x0, y]) : null;
const plotArea = () => S.pm !== 'rect' && S.shape ? S.shape.area : +S.W * +S.D;
const frontLen = () => S.pm !== 'rect' && S.shape ? S.shape.edges[0] : +S.W;
const f2 = v => (Math.round(v * 100) / 100).toString();
function shapeNow(){
  const m = S.pm;
  if (m === 'rect') return null;
  if (m === 'area') {
    const A = +S.aA; if (!(A >= 20)) return {err:'area'};
    const F = +S.aF > 0 ? +S.aF : Math.sqrt(A), Dd = A / F;
    const sh = Plot.shapeFromXY([[0,0],[F,0],[F,Dd],[0,Dd]], 0, false); if (sh.err) return sh;
    sh.area = A; sh.est = true; return sh;
  }
  if (m === 'trav') return Plot.fromTrav(S.tTxt || '');
  if (m === 'sides') return Plot.fromSides([+S.sS, +S.sE, +S.sN, +S.sW], S.sSt, {area: +S.sArea, angle: +S.sAng});
  S.raw = m === 'map' ? S.rawMap : m === 'file' ? S.rawFile : null;
  if (m === 'coords') {
    if (!S.cTxt.trim()) return {err:'empty'};
    const c = Plot.parseCoords(S.cTxt); if (c.err) return c;
    if (c.kind === 'll') S.raw = {ll: c.ll, xy: Plot.llToXY(c.ll)};
    else { const z = +S.cZone || UTMZ[S.city] || 38; S.raw = {xy: c.en, ll: c.en.map(([e, n]) => Plot.utmToLL(e, n, z))}; }
  }
  if (!S.raw) return {err: m === 'file' ? 'nofile' : m === 'map' ? 'nomap' : 'empty'};
  if (S.front >= S.raw.xy.length) S.front = 0;
  return Plot.shapeFromXY(S.raw.xy, S.front, !!S.raw.ll);
}
const PERR = {trav:"اكتب ضلعين على الأقل، والزوايا لازم تعمل شكل مقفول من غير تقاطع.", area:"اكتب مساحة الأرض.", sides:"الأطوال دي مش بتقفل شكل رباعي. راجعها.", pts:"محتاج 3 أركان على الأقل.", small:"المساحة صغيرة قوي، راجع الأرقام.", range:"الأرقام مش شبه إحداثيات UTM ولا خطوط طول وعرض.", empty:"اكتب إحداثيات الأركان.", nofile:"اختار ملف DXF أو KML.", nomap:"اضغط \"ارسم حدود الأرض\" وحدد 4 أركان على الخريطة.", nopoly:"مش لاقي حدود مقفولة في الملف."};
// بيتنده بعد أي تغيير في بيانات الأرض: يحسب الشكل ويحدّث الواجهة والخريطة
function plotChanged(o = {}){
  const sh = shapeNow();
  S.shape = sh && !sh.err ? sh : null;
  if (S.shape) { S.W = S.shape.W; S.D = S.shape.D; $('W').value = S.W; $('D').value = S.D; }
  try { localStorage.setItem('tf-state', JSON.stringify(S)); } catch(e){} schedP();
  plotUI(sh && sh.err);
  if (map) {
    if (polyL && !drawing) { map.removeLayer(polyL); polyL = null; }
    if (S.shape && S.raw && S.raw.ll && (S.pm === 'coords' || S.pm === 'file' || S.pm === 'map')) {
      polyL = L.polygon(S.raw.ll, {color:'#1b8f96', weight:2}).addTo(map);
      if (!o.init) { const c = polyL.getBounds().getCenter(); map.fitBounds(polyL.getBounds(), {maxZoom:19, padding:[20, 20]}); setLoc(c, true); }
    }
  }
  if (!o.init) render();
}
function plotUI(err){
  const m = S.pm, sh = S.shape;
  for (const el of document.querySelectorAll('[data-pm]')) el.hidden = !el.dataset.pm.split(' ').includes(m);
  $('W').readOnly = $('D').readOnly = m !== 'rect';
  $('wdHint').hidden = m === 'rect';
  // الضلع اللي على الشارع (للمضلعات)
  const fr = (m === 'coords' || m === 'file' || m === 'map') && sh;
  $('frontRow').hidden = !fr;
  if (fr) { const n = S.raw.xy.length, L0 = Plot.edges(S.raw.xy); $('front').innerHTML = Array.from({length:n}, (_, i) => `<option value="${i}">${T`الضلع ${i + 1}–${(i + 1) % n + 1} (${f2(L0[i])} م)`}</option>`).join(''); $('front').value = S.front; }
  $('fCandRow').hidden = !(m === 'file' && fileCands && fileCands.length > 1);
  $('toSides').hidden = !(m === 'map' && sh && S.raw && S.raw.xy.length >= 3);
  if (err) { $('pPrev').innerHTML = ''; $('pInfo').innerHTML = `<span class="bad">${T(PERR[err] || PERR.empty)}</span>`; return; }
  if (!sh) { $('pPrev').innerHTML = ''; $('pInfo').innerHTML = ''; return; }
  $('pPrev').innerHTML = Plot.preview(sh, {street: T("الشارع"), n: T("ش")});
  const use = sh.W * sh.D, lines = [T`مساحة الأرض: <b>${n0(sh.area)} م²</b>`, T`المستطيل المستخدم في التصميم: <b>${S.W} × ${S.D} م</b> (${pct(use / sh.area)} من الأرض)`];
  if (sh.n > 3 && m !== 'area') lines.push(T`الزوايا: ${sh.angles.map(a => Math.round(a) + '°').join(LANG === 'en' ? ', ' : '، ')}`);
  if (m === 'sides' && sh.note === 'area') lines.push(`<span class="bad">${T("المساحة المكتوبة مش ممكنة بالأطوال دي. استخدمت أقرب شكل ليها، راجع الصك.")}</span>`);
  if (m === 'sides' && +S.sArea > 0 && !sh.note) lines.push(T`الشكل اتظبط على مساحة الصك (زاوية الركن الجنوبي الغربي ${Math.round(sh.sw)}°).`);
  if (m === 'trav' && sh.closing > 0) lines.push(`<span class="warn2">${T`الأضلاع مقفلتش، فاتضاف ضلع إقفال طوله ${f2(sh.closing)} م. راجع الأطوال والزوايا.`}</span>`);
  if (m === 'area') lines.push(`<span class="warn2">${T("مفترضين الأرض مستطيلة. لو عندك الأطوال استخدم \"أطوال الأضلاع من الصك\".")}</span>`);
  if (use / sh.area < 0.9 && m !== 'area') lines.push(`<span class="warn2">${T("الأرض مش مستطيلة: المبنى بيتصمم جوه أكبر مستطيل، والنسب (التغطية ومعامل البناء) بتتحسب على مساحة الأرض الكاملة.")}</span>`);
  if (m === 'coords' && S.raw && S.raw.ll) lines.push(T("الموقع على الخريطة اتحط من الإحداثيات."));
  $('pInfo').innerHTML = lines.map(l => `<div>${l}</div>`).join('');
}
async function readPlotFile(f){
  const txt = await f.text(), kml = /\.kml$/i.test(f.name) || /<kml/i.test(txt.slice(0, 500));
  const r = kml ? Plot.parseKML(txt) : Plot.parseDXF(txt);
  if (r.err) { fileCands = null; S.rawFile = null; S.shape = null; plotUI(r.err); return; }
  const z = UTMZ[S.city] || 38;
  fileCands = r.cands.map(c => kml ? {ll: c.ll, xy: Plot.llToXY(c.ll), area: c.area} : {xy: c.pts, ll: c.utm ? c.pts.map(([e, n]) => Plot.utmToLL(e, n, z)) : null, area: c.area});
  $('fCand').innerHTML = fileCands.map((c, i) => `<option value="${i}">${T`حدود ${i + 1}: ${n0(c.area)} م² (${c.xy.length} أركان)`}</option>`).join('');
  S.rawFile = fileCands[0]; S.front = 0; plotChanged();
}
function toSidesMode(){
  if (!S.raw || S.raw.xy.length < 3) return;
  if (S.raw.xy.length !== 4) { S.tTxt = Plot.toTrav(S.raw.xy, S.front); S.pm = 'trav'; $('tTxt').value = S.tTxt; $('pm').value = 'trav'; return plotChanged(); }
  const o = Plot.toSides(S.raw.xy, S.front); if (!o) return;
  Object.assign(S, {sN: o.N, sE: o.E, sS: o.S, sW: o.W, sSt: o.street, sArea: '', sAng: o.ang, pm: 'sides'});
  for (const k of ['sN','sE','sS','sW','sSt','sArea','sAng','pm']) $(k).value = S[k];
  plotChanged();
}
function syncMap(){ if (!map) return; const ll = [parseFloat(S.lat), parseFloat(S.lng)]; if (ll.every(isFinite)) { mk.setLatLng(ll); } }

/* ============ ربط الأحداث ============ */
fillInputs();
$('rFind').onclick = () => { const pl = $('rPlan').value.trim(), pc = $('rParcel').value.trim(); if (!pl || !pc) { $('rydRes').className = 'warn'; $('rydRes').textContent = T("اكتب رقم المخطط ورقم القطعة."); return; }
  $('rydRes').className = 'note'; $('rydRes').textContent = T("بدوّر على كود القطعة…"); rydByNo(pl, pc).then(r => rydApply(r, 'no')).catch(() => { $('rydRes').textContent = T("بيانات أكواد الرياض ماتحملتش. اختار الكود يدوي."); }); };
$('rHere').onclick = () => { S.zoneMan = false; if (!(+S.lat && +S.lng)) { $('rydRes').className = 'warn'; $('rydRes').textContent = T("حدد موقع القطعة على الخريطة الأول."); return; } rydAuto(); };
for (const el of document.querySelectorAll('#inputs input:not(#rPlan):not(#rParcel), #inputs select, #inputs textarea')) {
  if (el.id === 'pFile' || el.id === 'front' || el.id === 'fCand' || el.id === 'q' || el.closest('#bldRows')) continue;
  el.addEventListener('input', () => { readInputs(); if (el.id === 'nb') bldUI(); if (PLOTK.includes(el.id)) { if (el.id === 'pm') S.front = 0; plotChanged(); } else render(); if (el.id === 'lat' || el.id === 'lng') { syncMap(); S.zoneMan = false; rydAuto(); } if (el.id === 'zone') { S.zoneMan = true; $('rydRes').textContent = S.rydHit ? T("غيّرت الكود يدوي. الكود اللي في البوابة كان مختلف.") : ''; } });
}
$('pFile').onchange = e => { const f = e.target.files[0]; if (f) readPlotFile(f); };
$('front').onchange = () => { S.front = +$('front').value; plotChanged(); };
$('fCand').onchange = () => { S.rawFile = fileCands[+$('fCand').value]; S.front = 0; plotChanged(); };
$('toSides').onclick = toSidesMode;
$('qGo').onclick = search;
$('q').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); search(); } });
$('q').addEventListener('paste', () => setTimeout(() => { const r = Plot.parseLink($('q').value); if (r && r.lat != null) search(); }, 0));
$('cut').oninput = () => render();
const narrow = () => matchMedia('(max-width:900px)').matches;
function tab(t){
  if (t === 'side' && !narrow()) t = 'v3d';
  document.body.classList.toggle('side', t === 'side');
  for (const b of document.querySelectorAll('#tabs button')) b.classList.toggle('on', b.dataset.tab === t);
  for (const p of document.querySelectorAll('.pane')) p.classList.toggle('on', p.id === 'p-' + t);
  if (t === 'v3d' && ren) setTimeout(size, 0);
  if (t === 'side' && map) setTimeout(() => map.invalidateSize(), 60);
}
/* التنقل: شاشة البداية والتبويبات بتتسجل في الـ history، فزرار الرجوع (وزرار الموبايل) يرجّع خطوة */
let cur = 'home';
function go(v, push = true){
  if (v === cur) return;
  cur = v;
  document.body.classList.toggle('home-on', v === 'home');
  $('back').hidden = v === 'home';
  if (v !== 'home') tab(v);
  if (v === 'side' || (v !== 'home' && !narrow())) { if (map) setTimeout(() => map.invalidateSize(), 60); }
  if (v === 'side') { $('secSite').open = true; $('inputs').scrollTop = 0; window.scrollTo(0, 0); }
  if (push) history.pushState({v}, '');
}
addEventListener('popstate', e => go((e.state && e.state.v) || 'home', false));
$('back').onclick = () => { if (history.state && history.state.v && history.state.v !== 'home') history.back(); else go('home'); };
$('homeBtn').onclick = () => go('home');
for (const b of document.querySelectorAll('[data-go]')) b.onclick = () => go(b.dataset.go);
for (const b of document.querySelectorAll('#tabs button')) b.onclick = () => go(b.dataset.tab);
$('goDesign').onclick = () => go('v3d');
$('planFloor').onchange = renderPlan; $('planRooms').onchange = renderPlan;
$('dlPdf').onclick = e => busy(e.currentTarget, plansPdf);
$('dlRep').onclick = e => busy(e.currentTarget, reportPdf);
$('dlRep2').onclick = e => busy(e.currentTarget, reportPdf);
$('dlDxf').onclick = e => busy(e.currentTarget, plansDxf);
$('vtT').onclick = () => { const p = $('vtools'); p.hidden = !p.hidden; $('vtT').classList.toggle('on', !p.hidden); };
$('sunM').value = sunM; $('sunH').value = sunH;
$('sunH').oninput = () => { sunH = +$('sunH').value; if (options[sel]) placeSun(Math.max(siteW, siteD) + options[sel].height, lastInfo); };
$('sunM').onchange = () => { sunM = +$('sunM').value; $('sunH').oninput(); };
$('explode').onchange = () => { explode = $('explode').checked; render(); };
$('detail').onchange = () => { detail = $('detail').checked; render(); };
$('fxOn').onchange = () => { fxOn = $('fxOn').checked; dirty = 3; };
// LOD والتشطيب والفرش ونمط العرض والقطاع (بتتحفظ على الجهاز)
try { const v = JSON.parse(localStorage.getItem('tf-3d') || '{}'); if (v.lod) lod = +v.lod; if (v.fin) fin = v.fin; if (v.furn != null) furn = v.furn; if (v.vstyle) vstyle = v.vstyle; } catch(e) {}
const save3d = () => { try { localStorage.setItem('tf-3d', JSON.stringify({lod, fin, furn, vstyle})); } catch(e) {} };
$('lod').value = lod; $('fin').value = fin; $('furn').checked = furn; $('vstyle').value = vstyle;
const lodUI = () => { $('fin').disabled = lod < 300; $('furn').disabled = lod < 400 || fin !== 'full'; };
lodUI();
$('lod').onchange = () => { lod = +$('lod').value; lodUI(); save3d(); render(); };
$('fin').onchange = () => { fin = $('fin').value; lodUI(); save3d(); render(); };
$('furn').onchange = () => { furn = $('furn').checked; save3d(); render(); };
$('vstyle').onchange = () => { vstyle = $('vstyle').value; save3d(); render(); };
$('sec').oninput = () => { sec = +$('sec').value; applySec(); };
$('secDir').onchange = () => { secDir = $('secDir').value; applySec(); };
$('pX').onclick = () => { selF = -1; $('props').hidden = true; render(); };
$('pUse').onchange = () => setFl('u', $('pUse').value);
$('pArea').oninput = () => { $('pAreaL').textContent = $('pArea').value + '%'; };
$('pArea').onchange = () => setFl('p', +$('pArea').value >= 100 ? null : +$('pArea').value);
$('pSet').oninput = () => { $('pSetL').textContent = (+$('pSet').value).toFixed(1) + T(" م"); };
$('pSet').onchange = () => setFl('s', +$('pSet').value > 0 ? +$('pSet').value : null);
$('pH').onchange = () => setFl('h', +$('pH').value > 0 ? +$('pH').value : null);
$('pAdd').onclick = () => addFloor(1);
$('pDel').onclick = () => addFloor(-1);
$('pIso').onclick = () => { isoF = isoF === selF ? -1 : selF; render(); props(); };
$('pReset').onclick = () => { const o = options[sel], F = o && o.floors[selF]; if (!F || !S.fl) return; const nF = o.floors.filter(f => f.use !== 'anx').length, to = $('pUp').checked ? nF - 1 : F.i; for (let i = F.i; i <= to; i++) delete S.fl[i]; saveS(); render(); props(); };
$('png3d').onclick = () => { const pr = ren.getPixelRatio(); ren.setPixelRatio(Math.min(4, pr * 2)); size(); frame();
  ren.domElement.toBlob(b => { ren.setPixelRatio(pr); size(); frame(); if (b) Out.save(`yaqoot-3d-${S.city}-${today()}.png`, b); }, 'image/png'); };
$('glb3d').onclick = async () => {
  if (!THREE.GLTFExporter) await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'lib/GLTFExporter.js'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
  new THREE.GLTFExporter().parse(grp, r => Out.save(`yaqoot-3d-${S.city}-${today()}.glb`, new Blob([r], {type: 'model/gltf-binary'})), e => alert(String(e)), {binary: true});
};
$('ctxT').onclick = () => { showCtx = !showCtx; $('ctxT').classList.toggle('on', showCtx); render(); };
$('ctxT').classList.add('on');
for (const b of document.querySelectorAll('[data-view]')) b.onclick = () => fit(b.dataset.view);
$('editRules').onclick = openRules;
$('rSave').onclick = e => { e.preventDefault(); saveRules(false); };
$('rReset').onclick = e => { e.preventDefault(); saveRules(true); };
$('rClose').onclick = e => { e.preventDefault(); $('dlg').close(); };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(summaryText()); $('copy').textContent = T("اتنسخ ✓"); } catch(e) { $('copy').textContent = T("النسخ مش متاح"); } setTimeout(() => $('copy').textContent = T("انسخ الملخص"), 1800); };
const openPrj = () => { prjUI(); $('prj').showModal(); };
$('prjOpen').onclick = openPrj; $('prjOpen2').onclick = openPrj;
$('prjSave').onclick = prjSave;
$('prjClose').onclick = () => $('prj').close();
$('prjNew').onclick = () => { $('resetAll').click(); prjUI(); };
$('prjImp').onclick = () => $('prjFile').click();
$('prjFile').onchange = e => { const f = e.target.files[0]; if (f) prjImport(f); e.target.value = ''; };
$('mFull').onclick = () => { const on = document.body.classList.toggle('mapfull'); $('mFull').textContent = on ? T("تصغير الخريطة") : T("تكبير الخريطة"); if (map) setTimeout(() => map.invalidateSize(), 80); };
$('resetAll').onclick = () => { setCur(null); S = clone(DEF); fileCands = null; if (polyL && map) { map.removeLayer(polyL); polyL = null; } syncMap(); try { localStorage.removeItem('tf-state'); } catch(e){} fillInputs(); render(); };
try { initMap(); } catch(e) {}
if (S.poly && !S.rawMap) { S.rawMap = {ll:S.poly, xy:Plot.llToXY(S.poly)}; delete S.poly; }
plotChanged({init:true});
if (map) {
  $('mDone').onclick = finishDraw;
  $('mDraw').onclick = () => { drawing = !drawing; pts = []; $('mDone').hidden = true; if (polyL) { map.removeLayer(polyL); polyL = null; } $('mDraw').classList.toggle('on', drawing); $('mHint').textContent = drawing ? T("اضغط على ركن 1، وبعده ركن 2 على نفس الواجهة، وكمّل على باقي الأركان.") : T("اضغط على الخريطة تحط الموقع."); };
  $('mSat').onclick = () => { sat = !sat; map.removeLayer(sat ? osmL : satL); (sat ? satL : osmL).addTo(map); $('mSat').textContent = sat ? T("خريطة عادية") : T("قمر صناعي"); };
  $('mGps').onclick = () => navigator.geolocation ? navigator.geolocation.getCurrentPosition(p => { const ll = L.latLng(p.coords.latitude, p.coords.longitude); map.setView(ll, 18); setLoc(ll); }, () => { $('mHint').textContent = T("مش قادر أوصل لموقعك. اسمح بالـ location من المتصفح."); }) : 0;
} else { $('map').hidden = true; for (const id of ['mDraw','mSat','mGps']) $(id).hidden = true; }
window.TF = {S: () => S, info: () => lastInfo, opts: () => options, map: () => map, ev: s => eval(s)};   // للاختبارات
history.replaceState({v:'home'}, ''); document.body.classList.add('home-on');
if (window.ResizeObserver && map) new ResizeObserver(() => map.invalidateSize()).observe($('map'));
try { init3d(); } catch(e) { view.innerHTML = T("<p class=\"empty\">الجهاز ده مش بيدعم WebGL للعرض الـ 3D.</p>"); }
render();
}
