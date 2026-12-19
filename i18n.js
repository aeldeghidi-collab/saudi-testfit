/* ترجمة الواجهة: المفتاح هو النص العربي في الكود. القيمة [عربي فصيح أو null للإبقاء، إنجليزي] */
(function(){
let lang = location.hash === '#en' ? 'en' : location.hash === '#ar' ? 'ar' : 'ar'; try { const v = localStorage.getItem('tf-lang'); if (v && !/^#(en|ar)$/.test(location.hash)) lang = v; } catch(e) {}
const D = {
"رقم القطعة مش موجود في المخطط ده (فيه {} قطعة).": ["رقم القطعة غير موجود في هذا المخطط (به {} قطعة).", "This parcel number isn't in that plan ({} parcels)."],
"مفيش قطع مسجلة قريبة من الموقع ده في بيانات الرياض. اختار الكود يدوي.": ["لا توجد قطع مسجلة قريبة من هذا الموقع في بيانات الرياض. اختر الكود يدوياً.", "No registered parcels near this location in the Riyadh data. Pick the code manually."],
"حدد موقع القطعة على الخريطة الأول.": ["حدد موقع القطعة على الخريطة أولاً.", "Set the plot location on the map first."],
" — أقرب قطعة على بعد {} م": [" — أقرب قطعة على بعد {} م", " — nearest parcel {} m away"],
". القطعة بعيدة عن الموقع، اتأكد إنها قطعتك أو دوّر برقم المخطط والقطعة.": [". القطعة بعيدة عن الموقع، تأكد أنها قطعتك أو ابحث برقم المخطط والقطعة.", ". That parcel is far from the location; check it's yours or search by plan and parcel number."],
"بدوّر على كود القطعة…": ["جارٍ البحث عن كود القطعة…", "Looking up the parcel code…"],
"اكتب رقم المخطط ورقم القطعة.": ["أدخل رقم المخطط ورقم القطعة.", "Enter the plan and parcel numbers."],
"غيّرت الكود يدوي. الكود اللي في البوابة كان مختلف.": ["تم تغيير الكود يدوياً، والكود في البوابة مختلف.", "You changed the code manually; the portal code was different."],
"رقم المخطط ده مش موجود في بيانات الرياض.": ["رقم المخطط غير موجود في بيانات الرياض.", "That plan number isn't in the Riyadh data."],
"الكود من بيانات البوابة: {} — قطعة {} مخطط {}{}": ["الكود من بيانات البوابة: {} — قطعة {} مخطط {}{}", "Code from portal data: {} — parcel {} plan {}{}"],
"بيانات أكواد الرياض ماتحملتش. اختار الكود يدوي.": ["تعذر تحميل بيانات أكواد الرياض. اختر الكود يدوياً.", "Couldn't load the Riyadh code data. Pick the code manually."],
"رقم المخطط": [null, "Plan no."],
"رقم القطعة": [null, "Parcel no."],
"هات الكود من رقم المخطط والقطعة": ["احضر الكود من رقم المخطط والقطعة", "Get code from plan and parcel no."],
"هات الكود من الموقع": ["احضر الكود من الموقع", "Get code from location"],
"الكود العمراني لوادي حنيفة (الهيئة الملكية لمدينة الرياض): T4.2 المقطع الحضري، إصدار 1.0، ص 11": [null, "Wadi Hanifa urban code (Royal Commission for Riyadh City): T4.2 urban transect v1.0, p. 11"],
"الكود العمراني لوادي حنيفة: T4.1 المقطع الحضري، إصدار 1.0، ص 11": [null, "Wadi Hanifa urban code: T4.1 urban transect v1.0, p. 11"],
"الكود العمراني لوادي حنيفة: T3.1 فلل كبيرة، إصدار 2.2، ص 9": [null, "Wadi Hanifa urban code: T3.1 large villas v2.2, p. 9"],
"الكود العمراني لوادي حنيفة: T5.2 المقطع المركزي، إصدار 2.0، ص 9": [null, "Wadi Hanifa urban code: T5.2 central transect v2.0, p. 9"],
"T4.1: من 3 لـ 12 شقة، الشقة 100 م² على الأقل. التغطية 75% بفناء داخلي و70% بحوش مفتوح. 60% من الواجهة على 0–2 م من الحد، والعلوي من غير شروط. ملاحق 10% للخدمات المشتركة بس.": ["T4.1: من 3 إلى 12 شقة، والشقة 100 م² على الأقل. التغطية 75% مع فناء داخلي و70% مع حوش مفتوح. 60% من الواجهة على بعد 0–2 م من الحد، والعلوي دون شروط. ملاحق 10% للخدمات المشتركة فقط.", "T4.1: 3 to 12 flats, each at least 100 m². Coverage 75% with an inner court, 70% with an open yard. 60% of the facade within 0–2 m of the line; upper floors free. 10% annexes for shared services only."],
"T3.1: التغطية 60% للأرض لحد 2,500 م² و40% للأكبر (شاملة الملاحق الأرضية). 30% من الواجهة على 0–2 م. الخلفي والجانبي الأيمن 2 م للعلوي، والأيسر على الصامت. لازم فناء داخلي لكل وحدة.": ["T3.1: التغطية 60% للأرض حتى 2,500 م² و40% للأكبر (شاملة الملاحق الأرضية). 30% من الواجهة على بعد 0–2 م. الخلفي والجانبي الأيمن 2 م للعلوي، والأيسر على الصامت. يلزم فناء داخلي لكل وحدة.", "T3.1: coverage 60% up to 2,500 m², 40% above (incl. ground annexes). 30% of the facade within 0–2 m. Rear and right side 2 m for upper floors, left side blind. Each unit needs an inner court."],
"T5.2: التغطية 75% بفناء داخلي (الأفنية 6% من الأرض على الأقل وضلعها 5 م) و60% من غيره. دورين + 50% ملاحق، أو أرضي + ميزانين + أول + 50% ملاحق. الأمامي 6 م شامل الرصيف.": ["T5.2: التغطية 75% مع فناء داخلي (الأفنية 6% من الأرض على الأقل وضلعها 5 م) و60% بدونه. دوران + 50% ملاحق، أو أرضي + ميزانين + أول + 50% ملاحق. الارتداد الأمامي 6 م شاملاً الرصيف.", "T5.2: coverage 75% with an inner court (courts ≥ 6% of plot, side ≥ 5 m), 60% without. 2 floors + 50% annexes, or ground + mezzanine + first + 50% annexes. Front 6 m incl. sidewalk."],
"نظام الفنادق المطوّر في الرياض (فنادق 4 نجوم وأكتر على شوارع 60 م وأكتر). اتنقل من قراءة في المتصفح من غير رابط للوثيقة": ["نظام الفنادق المطوّر في الرياض (فنادق 4 نجوم فأكثر على شوارع 60 م فأكثر). منقول من قراءة في المتصفح دون رابط للوثيقة", "Riyadh developed hotel system (4-star+ hotels on 60 m+ streets). Taken from a browser reading, no document link"],
"مجمع سكني مغلق (معامل 1.2)": ["مجمع سكني مغلق (معامل البناء 1.2)", "Gated residential compound (FAR 1.2)"],
"الفنادق المطوّر: 15 دور جوه عمق 70 م من الشارع، والباقي دورين (مش متمثل في المجسم). موقف لكل غرفة 5 نجوم، ولكل غرفتين 4 نجوم. مايتطبقش في العصب وطريق الملك فهد وشارع العليا.": ["الفنادق المطوّر: 15 دوراً ضمن عمق 70 م من الشارع، والباقي دوران (غير ممثل في المجسم). موقف لكل غرفة في فئة 5 نجوم، ولكل غرفتين في فئة 4 نجوم. لا يطبق في العصب وطريق الملك فهد وشارع العليا.", "Developed hotels: 15 floors within 70 m of the street, 2 floors beyond (not modelled in 3D). 1 space per room at 5-star, 1 per 2 rooms at 4-star. Not applied on the commercial spine, King Fahd Rd or Olaya St."],
"راجع": ["للمراجعة", "Verify"],
"ضوابط المجمعات السكنية: معامل البناء 1.2 والارتداد خمس عرض الشارع. الأدوار مش منشورة (تقدير)": ["ضوابط المجمعات السكنية: معامل البناء 1.2 والارتداد خمس عرض الشارع. الأدوار غير منشورة (تقدير)", "Residential compound rules: FAR 1.2, setback one-fifth of street width. Floors not published (estimate)"],
"أمانة الرياض: كود T4.2 المقطع الحضري، إصدار 1.0، ص 7 و11 و25. اتقرا بالعين من صور الصفحات، راجع ص 11": ["أمانة الرياض: كود T4.2 المقطع الحضري، إصدار 1.0، ص 7 و11 و25. قُرئ بالنظر من صور الصفحات، يرجى مراجعة ص 11", "Riyadh Amanah: T4.2 urban transect code v1.0, pp. 7, 11, 25. Read by eye from page images; check p. 11"],
"مافيش جدول منشور للكود ده. النسب والارتدادات من الاشتراطات الوطنية 2024، وعدد الأدوار أرضي + أول تقدير لحد ما تطلب نظام البناء.": ["لا يوجد جدول منشور لهذا الكود. النسب والارتدادات من الاشتراطات الوطنية 2024، وعدد الأدوار (أرضي + أول) تقديري حتى طلب نظام البناء.", "No published table for this code. Coverage and setbacks from the 2024 national rules; ground + 1 floors is an estimate until you request the building system."],
"T4.2: من 3 لـ 12 شقة، الشقة 100 م² على الأقل. التغطية 75% بفناء داخلي و70% بحوش مفتوح. الأمامي العلوي 5 م. موقفين للشقة أكبر من 130 م². القطع 5,000 م² وأكتر محتاجة مراجعة الهيئة الملكية.": ["T4.2: من 3 إلى 12 شقة، والشقة 100 م² على الأقل. التغطية 75% مع فناء داخلي و70% مع حوش مفتوح. الارتداد الأمامي العلوي 5 م. موقفان للشقة الأكبر من 130 م². القطع من 5,000 م² فأكثر تتطلب مراجعة الهيئة الملكية.", "T4.2: 3 to 12 flats, each at least 100 m². Coverage 75% with an inner court, 70% with an open yard. Upper front setback 5 m. 2 spaces for flats over 130 m². Plots of 5,000 m²+ need Royal Commission review."],
"ورش: أمامي 6 م، ومفيش جانبي ولا خلفي، والتغطية حسب نظام المنطقة. البرنامج مابيصممش ورش.": ["ورش: ارتداد أمامي 6 م، ولا ارتداد جانبي أو خلفي، والتغطية حسب نظام المنطقة. البرنامج لا يصمم الورش.", "Workshops: 6 m front setback, no side or rear setback, coverage per the area system. The app does not design workshops."],
"تنبيه: الكود ده مالوش جدول منشور. النسب والارتدادات من الاشتراطات الوطنية 2024، والأدوار تقدير.": ["تنبيه: لا يوجد جدول منشور لهذا الكود. النسب والارتدادات من الاشتراطات الوطنية 2024، والأدوار تقديرية.", "Warning: no published table for this code. Coverage and setbacks from the 2024 national rules; floors are an estimate."],
"ملاحظات الكود": [null, "Code notes"],
"نظام الفنادق المطوّر (4 نجوم وأكتر، شارع 60 م وأكتر)": ["نظام الفنادق المطوّر (4 نجوم فأكثر، شارع 60 م فأكثر)", "Developed hotel system (4-star+, 60 m+ street)"],
"تنبيه: أدوار وتغطية المجمعات مش منشورة، فدي تقدير.": ["تنبيه: أدوار المجمعات وتغطيتها غير منشورة، فهذه تقديرات.", "Warning: compound floors and coverage are not published; these are estimates."],
"المجمع المغلق للاستثمار: 20,000 م² على الأقل والشوارع حواليه من كل الجهات. الأدوار والتغطية مش منشورة (تقدير).": ["المجمع المغلق للاستثمار: 20,000 م² على الأقل وتحيط به الشوارع من كل الجهات. الأدوار والتغطية غير منشورة (تقدير).", "Investment gated compound: at least 20,000 m², streets on all sides. Floors and coverage not published (estimate)."],
"رسمي، لازم مراجعة": ["رسمي، يلزم المراجعة", "Official, needs checking"],
"مستودعات: قليلة الخطورة أرض 300 م² وتغطية 55% وأمامي 6 م. متوسطة الخطورة أرض 400 م² وتغطية 50% وأمامي 6 م وجانبي وخلفي 3 م وارتفاع 8 م على الأقل. البرنامج مابيصممش مستودعات.": ["مستودعات: منخفضة الخطورة أرض 300 م² وتغطية 55% وارتداد أمامي 6 م. متوسطة الخطورة أرض 400 م² وتغطية 50% وأمامي 6 م وجانبي وخلفي 3 م وارتفاع 8 م على الأقل. البرنامج لا يصمم المستودعات.", "Warehouses: low-risk plot 300 m², coverage 55%, front 6 m. Medium-risk plot 400 m², coverage 50%, front 6 m, side and rear 3 m, height at least 8 m. The app does not design warehouses."],
"T3.2: الواجهة من 0 لـ 2 م، والخلفي والجانبي مبسّطين لـ 2 م (الأرضي مسموح على الحد الخلفي وجنب واحد صامت). الدوبلكس: أرض 400 م² و200 م² للوحدة.": ["T3.2: الارتداد الأمامي من 0 إلى 2 م، والخلفي والجانبي مبسطان إلى 2 م (يسمح للأرضي على الحد الخلفي وجانب واحد صامت). الدوبلكس: أرض 400 م² و200 م² للوحدة.", "T3.2: front setback 0–2 m; rear and side simplified to 2 m (ground floor may sit on the rear line and one blind side). Duplex: 400 m² plot, 200 m² per unit."],
"استراحات: تغطية الشاليهات 20% + 10% خيام، على شارع تجاري أو مخطط استراحات. البرنامج مابيصممش استراحات.": ["استراحات: تغطية الشاليهات 20% مع 10% للخيام، على شارع تجاري أو في مخطط استراحات. البرنامج لا يصمم الاستراحات.", "Rest houses: chalet coverage 20% + 10% tents, on a commercial street or a rest-house plan. The app does not design rest houses."],
"الكود مالوش جدول منشور: النسب والارتدادات من اشتراطات المباني السكنية الوطنية 2024، والأدوار تقدير": ["لا يوجد جدول منشور للكود: النسب والارتدادات من اشتراطات المباني السكنية الوطنية 2024، والأدوار تقديرية", "No published table for the code: coverage and setbacks from the 2024 national residential rules; floors estimated"],
"أمانة الرياض: كود T3.2 المقطع السكني فلل صغيرة، إصدار 2.2": [null, "Riyadh Amanah: T3.2 residential transect, small villas, v2.2"],
"أكواد أرقامها معروفة": [null, "Codes with known numbers"],
"حالة القطعة في البوابة (لازم تتأكد)": ["حالة القطعة في البوابة (يلزم التحقق)", "Parcel status on the portal (verify)"],
"أكواد مالهاش أرقام منشورة (تقدير بأرقام م 111)": ["أكواد بلا أرقام منشورة (تقدير بأرقام م 111)", "Codes with no published numbers (estimated with M 111)"],
"حالة نظام البناء": [null, "Building system status"],
"البوابة مش محددة نظام بناء نهائي للقطعة. الأرقام دي م 111 كحد أدنى، واطلب نظام البناء الرسمي للقطعة قبل أي قرار.": ["لم تحدد البوابة نظام بناء نهائياً للقطعة. الأرقام هنا أرقام م 111 كحد أدنى، ويلزم طلب نظام البناء الرسمي قبل أي قرار.", "The portal has no final building system for this parcel. Numbers use M 111 as a minimum; request the official building system before deciding."],
"أرقام الكود": [null, "Code numbers"],
"الكود ده مالوش أرقام منشورة. الحسبة بأرقام م 111 (أرضي + أول، معامل 1.2) كحد أدنى تقديري، والرسمي من خدمة طلب نظام البناء.": ["لا توجد أرقام منشورة لهذا الكود. الحساب بأرقام م 111 (أرضي + أول، معامل 1.2) كحد أدنى تقديري، والرسمي من خدمة طلب نظام البناء.", "This code has no published numbers. Calculated with M 111 (ground + 1, FAR 1.2) as an estimated minimum; get the official numbers from the building-system request service."],
"كود موجود في البوابة المكانية بدون أرقام منشورة: الأرقام تقدير بأرقام م 111، والاستخدامات مستنتجة من اسم الكود": ["كود موجود في البوابة المكانية بلا أرقام منشورة: الأرقام تقديرية بأرقام م 111، والاستخدامات مستنتجة من اسم الكود", "Code listed on the Riyadh geoportal with no published numbers: numbers estimated from M 111, uses inferred from the code name"],
"تنبيه: البوابة مش محددة نظام بناء للقطعة دي. الحسبة بأرقام م 111 كحد أدنى لحد ما تطلب النظام الرسمي.": ["تنبيه: لم تحدد البوابة نظام بناء لهذه القطعة. الحساب بأرقام م 111 كحد أدنى حتى طلب النظام الرسمي.", "Warning: the portal has no building system for this parcel. Using M 111 as a minimum until you request the official one."],
"تنبيه: الكود ده مالوش أرقام منشورة. الحسبة بأرقام م 111 كحد أدنى، والاستخدامات مستنتجة من اسم الكود.": ["تنبيه: لا توجد أرقام منشورة لهذا الكود. الحساب بأرقام م 111 كحد أدنى، والاستخدامات مستنتجة من اسم الكود.", "Warning: this code has no published numbers. Using M 111 as a minimum; uses are inferred from the code name."],
"اسحب الأسهم الدهبي على جناب الدور بالماوس أو بصباعك علشان ترجّع أي جنب. مساحة الدور بتقص من الخلف. الأرقام والمخطط بيتحسبوا من جديد.": ["اسحب الأسهم الذهبية على جوانب الدور بالفأرة أو باللمس لإرجاع أي جانب. تقليل مساحة الدور يقص من الخلف. تُعاد الأرقام والمخطط تلقائياً.", "Drag the gold arrows on the floor's sides (mouse or touch) to pull any side in. Reducing the area trims from the back. Numbers and plans update."],
"تراجع أمامي": ["ارتداد أمامي", "Front setback"],
"تراجع خلفي": ["ارتداد خلفي", "Back setback"],
"تراجع جانبي يمين": ["ارتداد جانبي أيمن", "Right-side setback"],
"تراجع جانبي شمال": ["ارتداد جانبي أيسر", "Left-side setback"],
"شكل المبنى": [null, "Building shape"],
"للأرض اللي مش مستطيلة. كل تغيير بيطلع تصميم جديد.": ["للأرض غير المستطيلة. كل تغيير يُنتج تصميماً جديداً.", "for non-rectangular plots. Every change makes a new design."],
"عرض الفناء": [null, "Courtyard width"],
"8 م": [null, "8 m"],
"10 م": [null, "10 m"],
"12 م": [null, "12 m"],
"15 م": [null, "15 m"],
"18 م": [null, "18 m"],
"20 م": [null, "20 m"],
"25 م": [null, "25 m"],
"30 م": [null, "30 m"],
"أجنحة داخلية": [null, "Inner wings"],
"تلقائي (أكبر عدد)": [null, "Auto (most)"],
"من غير": ["بدون", "None"],
"اتجاه الأجنحة الداخلية": [null, "Inner wing direction"],
"عمودي على الشارع": [null, "Perpendicular to street"],
"موازي للشارع": [null, "Parallel to street"],
"الجناح الخلفي": [null, "Back wing"],
"مفتوح (شكل U)": [null, "Open (U shape)"],
"مبنى واحد بفناء": [null, "Single building, one courtyard"],
"مبنى واحد بأفنية": [null, "Single building, courtyards"],
"مبنى واحد متصل بيلف على حدود الأرض (بيمشي مع ميل الحدود) حوالين فناء كبير في النص. كل جناح ليه سلم وأسانسير، وكل الشقق على واجهة.": ["مبنى واحد متصل يلتف على حدود الأرض (يتبع ميل الحدود) حول فناء كبير في الوسط. لكل جناح درج ومصعد، وكل الشقق على واجهة.", "One connected building wrapping the plot edges (following their angle) around a large central courtyard. Each wing has stairs and a lift, and every unit has a facade."],
"مبنى واحد متصل بشكل الأرض: سور من الأجنحة على الحدود، وأجنحة جوه بتقسم النص لأفنية إضاءة. مساحة أكبر من الفناء الواحد، وبرضه مبنى واحد مش مباني منفصلة.": ["مبنى واحد متصل بشكل الأرض: أجنحة على الحدود، وأجنحة داخلية تقسم الوسط إلى أفنية إضاءة. مساحة أكبر من الفناء الواحد، ويبقى مبنى واحداً لا مباني منفصلة.", "One connected building shaped like the plot: wings along the edges plus inner wings that split the middle into light courts. More area than one courtyard, still one building."],
"مساحة الدور:": [null, "Floor area:"],
"تراجع من الواجهة:": ["الارتداد من الواجهة:", "Front stepback:"],
"قطاع (قص المبنى):": [null, "Section (cut the building):"],
"مستوى التفاصيل (LOD)": ["مستوى التفاصيل", "Level of detail (LOD)"],
"LOD 100 — كتل": ["المستوى 100 — كتل", "LOD 100 — Massing"],
"LOD 200 — واجهات": ["المستوى 200 — واجهات", "LOD 200 — Facades"],
"LOD 300 — حيطان وشبابيك وأبواب حقيقية": ["المستوى 300 — جدران ونوافذ وأبواب حقيقية", "LOD 300 — Real walls, windows and doors"],
"LOD 400 — فرش وتشطيب": ["المستوى 400 — أثاث وتشطيبات", "LOD 400 — Furniture and finishes"],
"مستوى التشطيب": [null, "Finish level"],
"هيكل خرساني": [null, "Concrete frame"],
"عظم (طوب من غير تشطيب)": ["عظم (طوب بدون تشطيب)", "Shell (bare blockwork)"],
"تشطيب كامل": [null, "Fully finished"],
"الفرش (furniture)": ["الأثاث", "Furniture"],
"نمط العرض": [null, "Visual style"],
"واقعي": [null, "Realistic"],
"واقعي بحواف": ["واقعي مع الحواف", "Realistic with edges"],
"أبيض معماري": [null, "White architectural"],
"قطاع (قص المبنى): ": ["قطاع (قص المبنى): ", "Section (cut the building): "],
"اتجاه القطاع": [null, "Section direction"],
"عرضي (موازي للشارع)": [null, "Cross (parallel to street)"],
"طولي (عمودي على الشارع)": [null, "Long (perpendicular to street)"],
"دوس على أي دور في المجسم علشان تعدّله.": ["اضغط على أي دور في المجسم لتعديله.", "Tap any floor in the model to edit it."],
"استخدام الدور": [null, "Floor use"],
"مساحة الدور: ": [null, "Floor area: "],
"تراجع من الواجهة: ": ["الارتداد من الواجهة: ", "Front stepback: "],
"ارتفاع الدور": [null, "Floor height"],
"طبّق على الأدوار اللي فوقه كمان": ["طبّق على الأدوار التي فوقه أيضاً", "Apply to the floors above too"],
"+ دور": [null, "+ Floor"],
"− دور": [null, "− Floor"],
"اعزل الدور": [null, "Isolate floor"],
"رجّع كل الأدوار": ["أظهر كل الأدوار", "Show all floors"],
"رجّع الأصل": ["استعادة الأصل", "Reset"],
"مساحة الدور بتقص من الخلف. التراجع بيرجّع الدور من ناحية الشارع. الأرقام والمخطط بيتحسبوا من جديد.": ["تقليل مساحة الدور يقص من الخلف. الارتداد يُرجع الدور من جهة الشارع. تُعاد الأرقام والمخطط تلقائياً.", "Reducing the area trims from the back. Stepback pulls the floor away from the street. Numbers and plans update."],
"{} م² — {} وحدة — ارتفاع {} م — منسوب {} م": ["{} م² — {} وحدة — الارتفاع {} م — المنسوب {} م", "{} m² — {} units — height {} m — level {} m"],
"مقفول": ["مغلق", "Off"],
"قفل": ["إغلاق", "Close"],
"جودة سينمائية (ظل تلامس، توهج، تنعيم حواف)": ["جودة سينمائية (ظلال التلامس، التوهج، تنعيم الحواف)", "Cinematic quality (contact shadows, bloom, anti-aliasing)"],
"مساءً": [null, "PM"],
"صباحاً": [null, "AM"],
"تحكم أكتر": [null, "More controls"],
"الشمس: ": [null, "Sun: "],
"الشهر": [null, "Month"],
"يناير": [null, "January"],
"فبراير": [null, "February"],
"مارس": [null, "March"],
"أبريل": [null, "April"],
"مايو": [null, "May"],
"يونيو": [null, "June"],
"يوليو": [null, "July"],
"أغسطس": [null, "August"],
"سبتمبر": [null, "September"],
"أكتوبر": [null, "October"],
"نوفمبر": [null, "November"],
"ديسمبر": [null, "December"],
"فك الأدوار عن بعض": ["فصل الأدوار عن بعضها", "Explode floors"],
"تفاصيل (بلكونات، معدات السطح، عربيات)": ["التفاصيل (الشرفات، معدات السطح، السيارات)", "Details (balconies, roof equipment, cars)"],
"صورة عالية الدقة": [null, "High-res image"],
"ملف GLB": [null, "GLB file"],
"الـ GLB بيفتح في Blender وSketchUp وأي برنامج 3D.": ["يُفتح ملف GLB في Blender وSketchUp وأي برنامج ثلاثي الأبعاد.", "The GLB opens in Blender, SketchUp and any 3D app."],
"ارتفاع الشمس": [null, "sun altitude"],
"النوع": [null, "Type"],
"العدد": [null, "Count"],
"% فعلي": [null, "% actual"],
"% مطلوب": [null, "% target"],
"% من المساحة": [null, "% of area"],
"نسبة عدد الشقق من كل نوع (%)": ["نسبة عدد الشقق من كل نوع (%)", "Share of unit count per type (%)"],
"متوسط المساحة الصافية للشقة (م²)": [null, "Average net unit area (m²)"],
"المجموع 100% ✓": [null, "Total 100% ✓"],
"المجموع {}% مش 100%. البرنامج هيعاملها كنسب (مثلاً 30/50/20 زي 3/5/2)، بس الأوضح تخليها 100%.": ["المجموع {}% وليس 100%. سيعاملها البرنامج كنسب (مثلاً 30/50/20 مثل 3/5/2)، والأوضح أن تجعلها 100%.", "Total is {}%, not 100%. The app treats them as ratios (e.g. 30/50/20 = 3/5/2), but 100% is clearer."],
"مفيش شقق في الخيار ده.": ["لا توجد شقق في هذا الخيار.", "No apartments in this option."],
"النتيجة في الخيار المختار: {} شقة": ["النتيجة في الخيار المختار: {} شقة", "Result in the selected option: {} units"],
"{} شقة ({} من العدد، المطلوب {}) — {} من المساحة": ["{} شقة ({} من العدد، المطلوب {}) — {} من المساحة", "{} units ({} of count, target {}) — {} of area"],
"الشقق الكبيرة بتاخد من المساحة أكتر من نسبتها في العدد. العدد الفعلي ممكن يختلف شوية عن المطلوب لأن المخطط بيظبط الشقق على طول كل جناح.": ["تأخذ الشقق الكبيرة من المساحة أكثر من نسبتها في العدد. قد يختلف العدد الفعلي قليلاً عن المطلوب لأن المخطط يضبط الشقق على طول كل جناح.", "Larger units take a bigger share of the area than of the count. The actual count can differ a little from the target because the plan fits units along each wing."],
"مبنى واحد متصل على شكل مشط من الأرضي للسطح: أجنحة مربوطة بجناح طولي، وبينها أفنية مفتوحة ومشجرة.": ["مبنى واحد متصل على شكل مشط من الدور الأرضي حتى السطح: أجنحة يربطها جناح طولي، وبينها أفنية مفتوحة ومشجرة.", "One connected comb-shaped building from ground to roof: wings joined by a spine, with open landscaped courtyards between."],
"منصة أرضية بتملا المساحة القابلة للبناء، وفوقها مبنى واحد متصل على شكل مشط: أجنحة مربوطة بجناح طولي وبينها أفنية إضاءة.": ["منصة أرضية تملأ المساحة القابلة للبناء، وفوقها مبنى واحد متصل على شكل مشط: أجنحة يربطها جناح طولي وبينها أفنية إضاءة.", "A podium fills the buildable area; above it, one connected comb-shaped building: wings joined by a spine, with light courts between."],
"أجنحة منفصلة على عرض الأرض بينها أفنية واسعة، وكل جناح ليه سلم وأسانسير.": ["أجنحة منفصلة بعرض الأرض بينها أفنية واسعة، ولكل جناح درج ومصعد.", "Separate wings across the plot with wide courtyards, each with its own stair and lift."],
"نصيب أحد المباني صغير قوي بعد الفواصل. قلّل نصيب المباني التانية علشان آخر مبنى ياخد مساحة كفاية.": ["نصيب أحد المباني صغير جداً بعد الفواصل. قلّل نصيب المباني الأخرى ليحصل المبنى الأخير على مساحة كافية.", "One building's share is too small after the gaps. Lower the other shares so the last building gets enough area."],
"لكل مبنى استخدامه واشتراطاته. النصيب = % من المساحة القابلة للبناء بعد الارتدادات. آخر مبنى بيتحسب لوحده، فالمباني + الفواصل = 100%. الأدوار من القايمة لحد المسموح لاستخدام كل مبنى.": ["لكل مبنى استخدامه واشتراطاته. النصيب = نسبة من المساحة القابلة للبناء بعد الارتدادات. يُحسب المبنى الأخير تلقائياً، فالمباني مع الفواصل = 100%. الأدوار تُختار من القائمة حتى الحد المسموح لاستخدام كل مبنى.", "Each building has its own use and rules. Share = % of the buildable area after setbacks. The last building is calculated automatically, so buildings + gaps = 100%. Floors are picked from the list, up to the maximum allowed for each building's use."],
"فاصل": [null, "Gap"],
"فاصل: {}": [null, "Gap: {}"],
"مبنى {}: {}%": [null, "Building {}: {}%"],
" = 100% من المساحة القابلة للبناء": [null, " = 100% of the buildable area"],
"{} (الأقصى)": ["{} (الحد الأقصى)", "{} (max)"],
"الأقصى المسموح ({})": ["الحد الأقصى المسموح ({})", "Maximum allowed ({})"],
"الأقصى المسموح": ["الحد الأقصى المسموح", "Maximum allowed"],
"الكود بيسمح لحد {} أدوار للاستخدام ده على الشارع ده.": ["يسمح النظام بحد أقصى {} أدوار لهذا الاستخدام على هذا الشارع.", "The code allows up to {} floors for this use on this street."],
"غسيل": ["غرفة الغسيل", "Laundry"],
"مخزن": [null, "Storage"],
"صالة": [null, "Hall"],
"سفرة": ["غرفة الطعام", "Dining"],
"يتبع شكل الأرض": [null, "Follows plot shape"],
"الأرضي بيملا المساحة القابلة للبناء بعد ارتداد كل ضلع، والأدوار العليا شرايح بينها أفنية إضاءة.": ["يملأ الدور الأرضي المساحة القابلة للبناء بعد ارتداد كل ضلع، والأدوار العليا شرائح بينها أفنية إضاءة.", "Ground floor fills the buildable area after each edge's setback; upper floors are strips with light courts between."],
"أجنحة متوازية": [null, "Parallel wings"],
"أجنحة على عرض الأرض بينها أفنية، وكل جناح ليه سلم وأسانسير.": ["أجنحة على عرض الأرض بينها أفنية، ولكل جناح درج ومصعد.", "Wings across the plot with courtyards between, each with its own stair and lift."],
"زي الاستخدام الرئيسي": ["مثل الاستخدام الرئيسي", "Same as main use"],
"لكل مبنى استخدامه واشتراطاته. النصيب = جزء المبنى من المساحة المسموح بناؤها (فاضي = بالتساوي). الأدوار فاضي = أقصى المسموح لاستخدامه.": ["لكل مبنى استخدامه واشتراطاته. النصيب = حصة المبنى من المساحة المسموح ببنائها (فارغ = بالتساوي). الأدوار فارغ = الحد الأقصى المسموح لاستخدامه.", "Each building has its own use and rules. Share = the building's part of the allowed buildable area (empty = equal). Floors empty = the maximum allowed for its use."],
"النصيب %": [null, "Share %"],
"أدوار": [null, "Floors"],
"المباني": [null, "Buildings"],
"المبنى": [null, "Building"],
"النصيب": [null, "Share"],
"مواقف": [null, "Parking"],
"{} غرفة": [null, "{} rooms"],
"{} مكتب": [null, "{} offices"],
"{} شقة": [null, "{} apartments"],
" + {} محل": [null, " + {} shops"],
"المبنى {}: {}": [null, "Building {}: {}"],
"الاستخدام ده مش مسموح في كود الأرض: {}. غيّر استخدام المبنى.": ["هذا الاستخدام غير مسموح في كود الأرض: {}. غيّر استخدام المبنى.", "This use isn't allowed by the plot's code: {}. Change the building's use."],
"الاستخدامات مسموحة في كود الأرض": ["الاستخدامات مسموح بها في كود الأرض", "Uses allowed by the plot's code"],
"معامل البناء (الأرض كلها)": [null, "FAR (whole plot)"],
"نسبة بناء الأرضي (الأرض كلها)": ["نسبة البناء في الدور الأرضي (الأرض كلها)", "Ground coverage (whole plot)"],
"مبنى {} ({}): ": [null, "Building {} ({}): "],
"مشاريعي": [null, "My projects"],
"مشاريعي المحفوظة": [null, "My saved projects"],
"اسم المشروع": [null, "Project name"],
"المشروع المفتوح بيتحفظ لوحده مع كل تعديل. الملفات بتتحفظ على الجهاز ده بس، فصدّر المشروع لو عايز تحفظه على جوجل درايف أو تبعته.": ["يُحفظ المشروع المفتوح تلقائياً مع كل تعديل. الحفظ على هذا الجهاز فقط، لذا صدّر المشروع لحفظه على جوجل درايف أو مشاركته.", "The open project saves automatically with every change. Saving is on this device only, so export a project to keep it on Google Drive or share it."],
"مشروع جديد": [null, "New project"],
"استيراد ملف مشروع": [null, "Import project file"],
"إغلاق": [null, "Close"],
"تكبير الخريطة": [null, "Enlarge map"],
"تصغير الخريطة": [null, "Shrink map"],
"مساحة التخزين على الجهاز مش كفاية. صدّر مشاريع قديمة وامسحها.": ["مساحة التخزين على الجهاز غير كافية. صدّر المشاريع القديمة ثم احذفها.", "Device storage is full. Export old projects, then delete them."],
"المشروع المفتوح: {}": [null, "Open project: {}"],
"مفيش مشروع مفتوح. اكتب اسم واضغط احفظ علشان التعديلات تتحفظ.": ["لا يوجد مشروع مفتوح. اكتب اسماً واضغط احفظ لتُحفظ التعديلات.", "No project is open. Enter a name and tap Save to keep your changes."],
"احفظ الاسم": [null, "Save name"],
"فتح": [null, "Open"],
"إعادة تسمية": [null, "Rename"],
"نسخة": [null, "Duplicate"],
"تصدير": [null, "Export"],
"حذف": [null, "Delete"],
"لسه مفيش مشاريع محفوظة.": ["لا توجد مشاريع محفوظة بعد.", "No saved projects yet."],
" (نسخة)": [null, " (copy)"],
"تمسح \"{}\"؟ ده مش هيترجع إلا لو كنت صدّرته.": ["هل تريد حذف \"{}\"؟ لا يمكن استرجاعه إلا إذا كنت صدّرته.", "Delete \"{}\"? It can't be recovered unless you exported it."],
" (مستورد)": [null, " (imported)"],
"الملف ده مش ملف مشروع صالح.": ["هذا الملف ليس ملف مشروع صالحاً.", "This isn't a valid project file."],
"اضغط على ركن 1، وبعده ركن 2 على نفس الواجهة، وكمّل على باقي الأركان.": ["اضغط على الركن الأول، ثم الركن الثاني على الواجهة نفسها، ثم بقية الأركان.", "Tap corner 1, then corner 2 on the same frontage, then the remaining corners."],
"اضغط على الخريطة تحط الموقع. أو \"ارسم حدود الأرض\" واضغط على كل الأركان بالترتيب، أول ضلع هو الواجهة.": ["اضغط على الخريطة لتحديد الموقع، أو اختر \"ارسم حدود الأرض\" واضغط على كل الأركان بالترتيب. الضلع الأول هو الواجهة.", "Tap the map to set the location, or choose \"Draw plot boundary\" and tap every corner in order. The first edge is the frontage."],
"ركن {}. كمّل على باقي الأركان بالترتيب.": ["الركن {}. أكمل بقية الأركان بالترتيب.", "Corner {}. Continue with the other corners in order."],
"ركن {}. كمّل، أو اضغط \"خلّص الرسم\" أو على أول ركن.": ["الركن {}. أكمل، أو اضغط \"إنهاء الرسم\" أو على الركن الأول.", "Corner {}. Continue, or tap \"Finish drawing\" or the first corner."],
"خلّص الرسم": ["إنهاء الرسم", "Finish drawing"],
"ابحث عن حي أو مكان، أو الصق رابط جوجل ماب أو إحداثيات": ["ابحث عن حي أو مكان، أو الصق رابط خرائط جوجل أو إحداثيات", "Search a district or place, or paste a Google Maps link or coordinates"],
"بحث": [null, "Search"],
"بيدوّر...": ["جارٍ البحث...", "Searching..."],
"اتحدد الموقع من الرابط أو الإحداثيات.": ["حُدِّد الموقع من الرابط أو الإحداثيات.", "Location set from the link or coordinates."],
"الرابط المختصر ده مش بيتفتح من هنا. افتحه في جوجل ماب وانسخ الرابط الكامل من شريط العنوان، أو اضغط مطوّل على المكان وانسخ الإحداثيات والصقها هنا.": ["لا يمكن فتح هذا الرابط المختصر من هنا. افتحه في خرائط جوجل وانسخ الرابط الكامل من شريط العنوان، أو اضغط مطولاً على المكان وانسخ الإحداثيات والصقها هنا.", "This short link can't be opened from here. Open it in Google Maps and copy the full link from the address bar, or long-press the place, copy the coordinates and paste them here."],
"مفيش نتايج. جرّب اسم الحي أو الشارع، أو الصق رابط جوجل ماب.": ["لا توجد نتائج. جرّب اسم الحي أو الشارع، أو الصق رابط خرائط جوجل.", "No results. Try the district or street name, or paste a Google Maps link."],
"الموقع برا الرياض وجدة والمدينة. الاشتراطات المستخدمة دلوقتي: {}، وتقدر تغيّرها من \"الاشتراطات\".": ["الموقع خارج الرياض وجدة والمدينة. الاشتراطات المستخدمة حالياً: {}، ويمكن تغييرها من \"الاشتراطات\".", "The location is outside Riyadh, Jeddah and Madinah. Regulations in use: {}; change them under \"Regulations\"."],
"أضلاع وزوايا (أي عدد أضلاع)": ["أضلاع وزوايا (أي عدد من الأضلاع)", "Sides and angles (any number)"],
"كل ضلع في سطر: الطول، والزاوية الداخلية في آخره": ["كل ضلع في سطر: الطول، ثم الزاوية الداخلية في نهايته", "One side per line: length, then the interior angle at its end"],
"25, 90": ["٢٥، ٩٠", "25, 90"],
"أول ضلع هو الواجهة على الشارع، وبعدين لف حوالين الأرض. لو الأضلاع مقفلتش، البرنامج بيقفلها بضلع أخير ويقولك طوله.": ["الضلع الأول هو الواجهة على الشارع، ثم تابع حول الأرض. إذا لم تنغلق الأضلاع يضيف البرنامج ضلع إقفال ويعرض طوله.", "The first side is the street frontage; then go around the plot. If the sides don't close, a closing side is added and its length shown."],
"اكتب ضلعين على الأقل، والزوايا لازم تعمل شكل مقفول من غير تقاطع.": ["اكتب ضلعين على الأقل، ويجب أن تكوّن الزوايا شكلاً مغلقاً بلا تقاطع.", "Enter at least two sides; the angles must form a closed shape with no crossing."],
"الأضلاع مقفلتش، فاتضاف ضلع إقفال طوله {} م. راجع الأطوال والزوايا.": ["لم تنغلق الأضلاع، فأُضيف ضلع إقفال طوله {} م. راجع الأطوال والزوايا.", "The sides didn't close, so a closing side of {} m was added. Check the lengths and angles."],
"عدد المباني على الأرض": [null, "Buildings on the plot"],
"مبنى واحد": [null, "One building"],
"2 مباني": ["مبنيان", "2 buildings"],
"3 مباني": ["3 مبانٍ", "3 buildings"],
"4 مباني": ["4 مبانٍ", "4 buildings"],
"اتجاه التقسيم": [null, "Split direction"],
"جنب بعض على الشارع": ["متجاورة على الشارع", "Side by side on the street"],
"ورا بعض في العمق": ["متتالية في العمق", "One behind another"],
"المسافة بين المباني (م)": [null, "Gap between buildings (m)"],
"المسافة بين المباني": [null, "Gap between buildings"],
"{} م. الحد الأدنى = ارتداد الجار {} م لكل مبنى من الناحيتين = {} م": ["{} م. الحد الأدنى = ارتداد الجار {} م لكل مبنى من الجهتين = {} م", "{} m. Minimum = neighbor setback {} m for each building on both sides = {} m"],
"الحد الأدنى {} م = ارتداد الجار {} م لكل مبنى من الناحيتين. سيبها فاضية للحد الأدنى، أو اكتب رقم أكبر.": ["الحد الأدنى {} م = ارتداد الجار {} م لكل مبنى من الجهتين. اتركها فارغة للحد الأدنى، أو أدخل رقماً أكبر.", "Minimum {} m = neighbor setback {} m for each building on both sides. Leave empty for the minimum, or enter a larger value."],
" الرقم اللي كتبته أقل من الحد الأدنى، فاستخدمنا {} م.": [" الرقم المدخل أقل من الحد الأدنى، لذلك استُخدم {} م.", " Your value is below the minimum, so {} m is used."],
"تلقائي {}": [null, "Auto {}"],
"تلقائي": [null, "Auto"],
"تلقائي = {} م (ارتداد الجار {} م لكل مبنى من الناحيتين، وأقل حاجة 6 م). الرقم تقديري لأن الاشتراطات المتاحة مابتحددوش.": ["تلقائي = {} م (ارتداد الجار {} م لكل مبنى من الجهتين، وبحد أدنى 6 م). الرقم تقديري لأن الاشتراطات المتاحة لا تحدده.", "Auto = {} m (neighbor setback {} m on each side of each building, minimum 6 m). Estimated: the available regulations don't specify it."],
"الأرض مش مكفية عدد المباني ده بعد الارتدادات والمسافة بينهم. قلّل عدد المباني أو غيّر اتجاه التقسيم.": ["الأرض لا تكفي هذا العدد من المباني بعد الارتدادات والمسافات بينها. قلّل عدد المباني أو غيّر اتجاه التقسيم.", "The plot can't fit this many buildings after setbacks and gaps. Reduce the number or change the split direction."],
"{} مباني — {}": ["{} مبانٍ — {}", "{} buildings — {}"],
"المسافة بين المباني (تقدير)": [null, "Gap between buildings (estimate)"],
"{} م. الاشتراطات المتاحة مابتحددش رقم، فاعتبرنا كل مبنى ليه ارتداد جار {} م من الناحيتين (مجموع {} م، وأقل حاجة 6 م)": ["{} م. الاشتراطات المتاحة لا تحدد رقماً، فاعتُبر لكل مبنى ارتداد جار {} م من الجهتين (المجموع {} م، وبحد أدنى 6 م)", "{} m. The available regulations give no number, so each building keeps a {} m neighbor setback on both sides (total {} m, minimum 6 m)"],
"{} — أرض غير منتظمة ({} م²) — شارع {} م — {}": [null, "{} — irregular plot ({} m²) — {} m street — {}"],
"الأرض: {}×{} م = {} م²": [null, "Plot: {}×{} m = {} m²"],
" — شارع {} م{}": [null, " — street {} m{}"],
"الأرض: غير منتظمة {} م² (التصميم على مستطيل {}×{} م)": ["الأرض: غير منتظمة {} م² (التصميم على مستطيل {}×{} م)", "Plot: irregular {} m² (design uses a {}×{} m rectangle)"],
"طريقة تحديد حدود الأرض": [null, "Plot boundary input"],
"طريقة تحديد الحدود": [null, "Boundary input"],
"الواجهة × العمق": [null, "Frontage × depth"],
"أطوال الأضلاع من الصك": [null, "Side lengths from the title deed"],
"المساحة بس": ["المساحة فقط", "Area only"],
"إحداثيات الأركان (كروكي)": ["إحداثيات الأركان (الكروكي)", "Corner coordinates (survey sketch)"],
"ملف DXF أو KML": ["ملف أوتوكاد أو ملف جوجل إيرث", "DXF or KML file"],
"رسم على الخريطة": [null, "Draw on the map"],
"مساحة الأرض (م²)": [null, "Plot area (m²)"],
"طول الواجهة (م)": [null, "Frontage length (m)"],
"اختياري": [null, "Optional"],
"اكتب الأطوال زي ما هي مكتوبة في الصك.": ["اكتب الأطوال كما هي مكتوبة في الصك.", "Enter the lengths exactly as written in the title deed."],
"شمالاً (م)": [null, "North (m)"],
"جنوباً (م)": [null, "South (m)"],
"شرقاً (م)": [null, "East (m)"],
"غرباً (م)": [null, "West (m)"],
"الشارع على ضلع": ["الشارع على الضلع", "Street is on the"],
"الشمال": [null, "North side"],
"الشرق": [null, "East side"],
"الجنوب": [null, "South side"],
"الغرب": [null, "West side"],
"المساحة في الصك (م²)": [null, "Deed area (m²)"],
"زاوية الركن الجنوبي الغربي (°)": [null, "South-west corner angle (°)"],
"بتتستخدم بس لو المساحة فاضية. 90 يعني الركن قايم.": ["تُستخدم فقط إذا كانت المساحة فارغة. 90 تعني أن الركن قائم.", "Used only if the area is empty. 90 means a right-angled corner."],
"إحداثيات الأركان بالترتيب، كل ركن في سطر": ["إحداثيات الأركان بالترتيب، كل ركن في سطر", "Corner coordinates in order, one corner per line"],
"E N أو lat, lng": ["شرقي شمالي، أو عرض، طول", "E N or lat, lng"],
"نطاق UTM": ["نطاق الإسقاط", "UTM zone"],
"تلقائي حسب المدينة": [null, "Auto from city"],
"بيقبل إحداثيات UTM (شرقي وشمالي) من الكروكي، أو خطوط عرض وطول. ممكن تلصقها من Excel على طول.": ["يقبل الإحداثيات الشرقية والشمالية من الكروكي، أو خطوط العرض والطول. يمكن لصقها مباشرة من جدول.", "Accepts UTM easting and northing from the survey sketch, or latitude and longitude. You can paste straight from Excel."],
"ملف حدود الأرض": [null, "Boundary file"],
"الحدود المقفولة في الملف": ["الحدود المغلقة في الملف", "Closed boundaries in the file"],
"DXF من المساح (polyline مقفولة) أو KML من Google Earth. لو الإحداثيات UTM الموقع بيتحط لوحده.": ["ملف أوتوكاد من المسّاح بخط مغلق، أو ملف من جوجل إيرث. إذا كانت الإحداثيات جغرافية يُحدَّد الموقع تلقائياً.", "DXF from the surveyor (closed polyline) or KML from Google Earth. If the coordinates are UTM, the location is set automatically."],
"صحّح الأطوال من الصك": ["صحّح الأطوال من الصك", "Correct lengths from the deed"],
"الضلع اللي على الشارع": ["الضلع المطل على الشارع", "Side on the street"],
"ده أكبر مستطيل جوه الأرض لازق في الشارع، والتصميم بيتعمل عليه.": ["هذا أكبر مستطيل داخل الأرض ملاصق للشارع، ويُبنى عليه التصميم.", "This is the largest rectangle inside the plot along the street; the design uses it."],
"اتحددت. الأطوال تحت، ولو عندك الصك صحّحها من زرار \"صحّح الأطوال من الصك\".": ["تم التحديد. الأطوال بالأسفل، وإذا كان لديك الصك صحّحها من زر \"صحّح الأطوال من الصك\".", "Done. Lengths are below; if you have the deed, fix them with \"Correct lengths from the deed\"."],
"اكتب مساحة الأرض.": [null, "Enter the plot area."],
"الأطوال دي مش بتقفل شكل رباعي. راجعها.": ["هذه الأطوال لا تكوّن شكلاً رباعياً مغلقاً. راجعها.", "These lengths don't close a four-sided shape. Check them."],
"محتاج 3 أركان على الأقل.": ["يلزم 3 أركان على الأقل.", "At least 3 corners are needed."],
"المساحة صغيرة قوي، راجع الأرقام.": ["المساحة صغيرة جداً، راجع الأرقام.", "The area is too small; check the numbers."],
"الأرقام مش شبه إحداثيات UTM ولا خطوط طول وعرض.": ["الأرقام لا تشبه إحداثيات شرقية وشمالية ولا خطوط طول وعرض.", "These numbers don't look like UTM or latitude/longitude."],
"اكتب إحداثيات الأركان.": [null, "Enter the corner coordinates."],
"اختار ملف DXF أو KML.": ["اختر ملف أوتوكاد أو ملف جوجل إيرث.", "Choose a DXF or KML file."],
"اضغط \"ارسم حدود الأرض\" وحدد 4 أركان على الخريطة.": ["اضغط \"ارسم حدود الأرض\" وحدد 4 أركان على الخريطة.", "Tap \"Draw plot boundary\" and mark 4 corners on the map."],
"مش لاقي حدود مقفولة في الملف.": ["لا توجد حدود مغلقة في الملف.", "No closed boundary found in the file."],
"الضلع {}–{} ({} م)": [null, "Side {}–{} ({} m)"],
"الشارع": [null, "Street"],
"مساحة الأرض: <b>{} م²</b>": [null, "Plot area: <b>{} m²</b>"],
"المستطيل المستخدم في التصميم: <b>{} × {} م</b> ({} من الأرض)": [null, "Design rectangle: <b>{} × {} m</b> ({} of the plot)"],
"الزوايا: {}": [null, "Angles: {}"],
"المساحة المكتوبة مش ممكنة بالأطوال دي. استخدمت أقرب شكل ليها، راجع الصك.": ["المساحة المكتوبة غير ممكنة بهذه الأطوال، فاستُخدم أقرب شكل لها. راجع الصك.", "The area isn't possible with these lengths, so the closest shape was used. Check the deed."],
"الشكل اتظبط على مساحة الصك (زاوية الركن الجنوبي الغربي {}°).": ["ضُبط الشكل على مساحة الصك (زاوية الركن الجنوبي الغربي {}°).", "Shape fitted to the deed area (south-west corner angle {}°)."],
"مفترضين الأرض مستطيلة. لو عندك الأطوال استخدم \"أطوال الأضلاع من الصك\".": ["يُفترض أن الأرض مستطيلة. إذا كانت الأطوال متوفرة استخدم \"أطوال الأضلاع من الصك\".", "The plot is assumed rectangular. If you have the lengths, use \"Side lengths from the title deed\"."],
"الأرض مش مستطيلة: المبنى بيتصمم جوه أكبر مستطيل، والنسب (التغطية ومعامل البناء) بتتحسب على مساحة الأرض الكاملة.": ["الأرض غير مستطيلة: يُصمَّم المبنى داخل أكبر مستطيل، وتُحسب النسب (التغطية ومعامل البناء) على مساحة الأرض الكاملة.", "The plot isn't rectangular: the building is designed inside the largest rectangle, and ratios (coverage, FAR) use the full plot area."],
"الموقع على الخريطة اتحط من الإحداثيات.": ["حُدِّد الموقع على الخريطة من الإحداثيات.", "Map location set from the coordinates."],
"حدود {}: {} م² ({} أركان)": [null, "Boundary {}: {} m² ({} corners)"],
"أطوال الأضلاع": [null, "Side lengths"],
" (أولها الواجهة)": [" (أولها الواجهة)", " (first is the frontage)"],
"المستطيل المستخدم في التصميم": [null, "Design rectangle"],
"الشمال من بيانات الأرض": [null, "North from plot data"],
"إجمالي البناء م²": [null, "Gross floor area m²"],
" (×{} أدوار)": [" (×{} أدوار)", " (×{} floors)"],
" (المختار)": [null, " (selected)"],
" نجوم": [null, " stars"],
" — {} وحدة": [null, " — {} units"],
"(1 لو الأرض ≤ {} م²)": ["(1 إذا كانت الأرض ≤ {} م²)", "(1 if plot ≤ {} m²)"],
"1 لكل {} م² تجاري": [null, "1 per {} m² retail"],
"1 لكل {} م² مكاتب": [null, "1 per {} m² office"],
"{} ({} م²)": [null, "{} ({} m²)"],
"{} × {} م": [null, "{} × {} m"],
"{} لكل غرفة": [null, "{} per room"],
"{} لكل وحدة": [null, "{} per unit"],
"{} — {} — {}×{} م": [null, "{} — {} — {}×{} m"],
"{} — {}×{} م ({} م²) — شارع {} م — {}": [null, "{} — {}×{} m ({} m²) — {} m street — {}"],
"أقل عرض شارع": ["الحد الأدنى لعرض الشارع", "Minimum street width"],
"إجمالي البناء": [null, "Gross floor area"],
"الأبعاد": [null, "Dimensions"],
"الأبعاد بالمتر. الحيطان والأبواب تقريبية.": ["الأبعاد بالمتر. الجدران والأبواب تقريبية.", "Dimensions in metres. Walls and doors are approximate."],
"الأدوار المسموحة": ["الأدوار المسموح بها", "Allowed floors"],
"الأرقام دي دراسة مبدئية (test-fit) مبنية على الاشتراطات المتاحة. المرجع النهائي هو نظام البناء الرسمي للقطعة من الأمانة.": ["هذه الأرقام دراسة مبدئية مبنية على الاشتراطات المتاحة. المرجع النهائي هو نظام البناء الرسمي للقطعة من الأمانة.", "These figures are a preliminary test-fit based on available regulations. The plot's official building code from the Amanah is the final reference."],
"الأسانسيرات (تقدير)": ["المصاعد (تقدير)", "Lifts (estimate)"],
"الإحداثيات": [null, "Coordinates"],
"الإصدار": [null, "Revision"],
"الارتداد الأمامي": [null, "Front setback"],
"الاستخدام والاشتراطات": [null, "Use and regulations"],
"الاشتراطات المطبقة": [null, "Applied regulations"],
"الاشتراطات تتراجع مع كروكي القطعة.": ["تُراجع الاشتراطات مع مخطط القطعة.", "Check regulations against the plot sketch."],
"البدرومات": ["الأقبية", "Basements"],
"البند": [null, "Item"],
"التاريخ": [null, "Date"],
"التوثيق": [null, "Status"],
"الحسابات — {}": [null, "Calculations — {}"],
"الحي": [null, "District"],
"الدراسة المالية المبدئية": [null, "Preliminary financials"],
"الشرط": [null, "Requirement"],
"الشمال تقريبي": [null, "North is approximate"],
"الصافي": [null, "Net"],
"الغرف": [null, "Rooms"],
"القيمة": [null, "Value"],
"اللوحة": [null, "Drawing"],
"المؤشر": [null, "Metric"],
"المجسم — {}": [null, "3D model — {}"],
"المحلات": [null, "Shops"],
"المدينة": [null, "City"],
"المساحات بالدور": ["المساحات حسب الدور", "Areas by floor"],
"المساحة": [null, "Area"],
"المساحة الصافية": [null, "Net area"],
"المشروع": [null, "Project"],
"المصادر": [null, "Sources"],
"المصدر": [null, "Source"],
"المطابقة للاشتراطات": [null, "Compliance"],
"المقياس": [null, "Scale"],
"المكاتب": [null, "Offices"],
"المنسوب": [null, "Level"],
"المواقف المطلوبة": [null, "Required parking"],
"الموقع": [null, "Location"],
"النتيجة": [null, "Result"],
"تقدير": [null, "Estimate"],
"تقرير دراسة الأرض": [null, "Land study report"],
"جاري التجهيز…": ["جارٍ التجهيز…", "Preparing…"],
"حسب تصنيف الفندق": [null, "by hotel class"],
"حصلت مشكلة في التصدير: ": ["حدثت مشكلة في التصدير: ", "Export failed: "],
"دراسة الأرض — مخطط مبدئي": [null, "Land study — preliminary plan"],
"دراسة الأرض — ياقوت": [null, "Land study — Yaqoot"],
"رسمي": [null, "Official"],
"رقم اللوحة": [null, "Sheet no."],
"شارع": [null, "Street"],
"عرض الشارع": [null, "Street width"],
"قطعة": [null, "Plot"],
"م": [null, "m"],
"مخطط مبدئي للدراسة، مش للتنفيذ.": ["مخطط مبدئي للدراسة، وليس للتنفيذ.", "Preliminary study plan, not for construction."],
"مدخلات الأرض": [null, "Plot inputs"],
"مساحة الدور (GFA)": ["مساحة الدور (إجمالي البناء)", "Floor area (GFA)"],
"مساحة الدور الأرضي": [null, "Ground floor area"],
"معدّل يدوي": ["معدّل يدويًا", "Edited manually"],
"مفتاح الألوان": [null, "Legend"],
"ممنوع / مفيش": ["ممنوع / لا يوجد", "Not allowed / none"],
"ياقوت الرواد للتطوير — دراسة الأرض": [null, "Yaqoot Pioneers Development — Land study"],
" على ورق A3": [" على ورق مقاس أ3", " on A3"],
"المخطط PDF": ["تحميل المخطط", "Plans PDF"],
"التقرير PDF": ["تحميل التقرير", "Report PDF"],
"التقرير الكامل PDF": ["تحميل التقرير الكامل", "Full report PDF"],
"نظام خاص (القطعة مالهاش كود في البوابة)": ["نظام خاص (القطعة بلا كود في البوابة)", "Special system (no code shown on the geoportal)"],
"نظام البناء الخاص": [null, "Special building system"],
"الأرقام دي أقل حاجة (م 111). القطعة غالباً عليها نظام أعلى، فاطلب نظامها الرسمي من خدمة طلب نظام البناء.": ["هذه الأرقام هي الحد الأدنى (م 111). غالبًا للقطعة نظام أعلى، فاطلب نظامها الرسمي من خدمة طلب نظام البناء.", "These are minimum numbers (M 111). The plot likely has a higher system; request its official building code."],
"م 112: سكني أو تجاري أو مكاتب، أرضي + دورين (غير مؤكد)": ["م 112: سكني أو تجاري أو مكاتب، أرضي + دوران (غير مؤكد)", "M 112: residential, commercial or offices, ground + 2 (unverified)"],
"مقال المرسال (أغسطس 2023) بينقل عن أمانة الرياض. مش متأكد من البوابة، راجع نظام البناء الرسمي للقطعة": ["مقال المرسال (أغسطس 2023) نقلًا عن أمانة الرياض. غير مؤكد من البوابة، راجع نظام البناء الرسمي للقطعة", "Almrsal article (Aug 2023) citing Riyadh Amanah. Not confirmed on the geoportal; check the plot's official building code"],
"{} من {} (الملحق مش محسوب)": ["{} من {} (الملحق غير محسوب)", "{} of {} (annex not counted)"],
"لأ": ["لا", "No"],
"كود نظام البناء ده مابيسمحش بـ {}. غيّر الاستخدام أو الكود.": ["كود نظام البناء هذا لا يسمح بـ {}. غيّر الاستخدام أو الكود.", "This building code does not allow {}. Change the use or the code."],
"البوابة المكانية لأمانة الرياض: نظام البناء للقطعة (مكتوب عليه أولي، والرسمي من خدمة طلب نظام البناء)": ["البوابة المكانية لأمانة الرياض: نظام البناء للقطعة (موصوف بأنه أولي، والرسمي من خدمة طلب نظام البناء)", "Riyadh Amanah geoportal: plot building code (marked preliminary; the official one comes from the Building System Request service)"],
"س 111: سكني فلل، أرضي + أول": ["س 111: سكني فلل، أرضي + أول", "S 111: residential villas, ground + first"],
"م 111: سكني أو تجاري أو مكاتب، أرضي + أول": ["م 111: سكني أو تجاري أو مكاتب، أرضي + أول", "M 111: residential, commercial or offices, ground + first"],
"كود تاني (حدود عامة تقديرية)": ["كود آخر (حدود عامة تقديرية)", "Other code (general estimated limits)"],
"كود نظام البناء": [null, "Building code"],
"الاستخدام مسموح في الكود": ["الاستخدام مسموح به في الكود", "Use allowed by the code"],
"في الرياض كود نظام البناء هو اللي بيحدد الاستخدام والأدوار ونسبة البناء، مش عرض الشارع. اعرف الكود من البوابة المكانية للأمانة أو من الكروكي واختاره هنا.": ["في الرياض يحدد كود نظام البناء الاستخدام والأدوار ونسبة البناء، وليس عرض الشارع. اعرف الكود من البوابة المكانية للأمانة أو من المخطط واختره هنا.", "In Riyadh the building code, not street width, sets the use, floors and coverage. Find the code in the Amanah geoportal or the plot sketch and pick it here."],
"ارتدادات الأدوار العليا (T5.3)": ["ارتدادات الأدوار العليا (المسار الرياضي)", "Upper-floor setbacks (T5.3)"],
"الدليل التطبيقي للكود العمراني للمسار الرياضي T5.3-TOD (مؤسسة المسار الرياضي 2022): حول محطات المترو على المسار الرياضي بس": ["الدليل التطبيقي للكود العمراني للمسار الرياضي، نطاق التطوير حول محطات النقل (مؤسسة المسار الرياضي 2022): يطبق حول محطات المترو على المسار الرياضي فقط", "Sports Boulevard urban code application guide T5.3-TOD (Sports Boulevard Foundation, 2022): applies only around metro stations on the Sports Boulevard"],
"عام (حسب كروكي القطعة)": ["عام (حسب مخطط القطعة)", "General (per plot sketch)"],
"أقل عدد أدوار (T5.3)": ["الحد الأدنى لعدد الأدوار (المسار الرياضي)", "Minimum floors (T5.3)"],
"المسار الرياضي، حوالين محطة مترو (T5.3)": ["المسار الرياضي، حول محطة مترو", "Sports Boulevard, near a metro station (T5.3)"],
"{} من 4 على الأقل": ["{} من 4 على الأقل", "{} of at least 4"],
"من الدور التالت للسادس: أمامي 5.5–7.5 م وخلفي 7.5 م. السابع والتامن: 7.5 م من كل ناحية وخلفي 11.5 م. المجسم مش بيرسم التدرج ده.": ["من الدور الثالث إلى السادس: أمامي 5.5–7.5 م وخلفي 7.5 م. السابع والثامن: 7.5 م من كل جهة وخلفي 11.5 م. المجسم لا يرسم هذا التدرج.", "Floors 3–6: front 5.5–7.5 m, rear 7.5 m. Floors 7–8: 7.5 m on all sides, rear 11.5 m. The 3D model does not draw this stepping."],
"على طريق تجاري رئيسي (الـ 21 طريق المسماة)": ["على طريق تجاري رئيسي (الطرق الـ 21 المسماة)", "On a main commercial road (the 21 named roads)"],
"ارتداد الجار للأدوار الإضافية": [null, "Neighbor setback for bonus floors"],
"ارتفاع الدور المتكرر": [null, "Typical floor height"],
"من وثيقة هيئة تطوير المدينة 1445. اختار نطاق القطعة. الملحق العلوي ممنوع. المنطقة المركزية حول الحرم ليها نظام خاص ومش مغطاة هنا.": ["من وثيقة هيئة تطوير المدينة 1445. اختر نطاق القطعة. الملحق العلوي ممنوع. المنطقة المركزية حول الحرم لها نظام خاص غير مشمول هنا.", "From the Madinah Development Authority code 1445. Pick the plot's zone. Roof annexes are not allowed. The central area around the Haram has its own rules and is not covered."],
"اشتراطات وضوابط البناء في المدينة المنورة، هيئة تطوير منطقة المدينة المنورة، ربيع الأول 1445هـ (2023)": [null, "Building Requirements and Regulations in Madinah, Madinah Region Development Authority, Rabi I 1445H (2023)"],
"مستنتج: اشتراطات الضيافة 1446 بتحيل للنظام المحلي، فطبقنا على الفندق أرقام التجاري في وثيقة المدينة 1445. الوثيقة نفسها بتقول إن مرافق الضيافة ليها اشتراطات منفصلة.": ["استنتاج: اشتراطات الضيافة 1446 تحيل إلى النظام المحلي، فطُبقت على الفندق أرقام التجاري في وثيقة المدينة 1445. والوثيقة نفسها تنص على أن مرافق الضيافة لها اشتراطات منفصلة.", "Inferred: hospitality rules 1446 defer to the local code, so hotels use the commercial numbers from the Madinah 1445 code. That code says hospitality facilities have separate rules."],
"عرض الشارع (تقدير)": ["عرض الشارع (تقدير)", "Street width (estimate)"],
"مفيش حد أدنى رسمي متاح. {} م رقم تقديري للمراجعة مع الأمانة": ["لا يوجد حد أدنى رسمي متاح. {} م رقم تقديري يُراجع مع الأمانة", "No official minimum found. {} m is an estimate to confirm with the Amanah"],
"تنبيه: الشارع أقل من {} م. الرقم ده تقدير مش شرط رسمي، فراجع الأمانة.": ["تنبيه: الشارع أقل من {} م. هذا الرقم تقديري وليس شرطًا رسميًا، فيُرجى مراجعة الأمانة.", "Note: street is under {} m. This is an estimate, not an official rule; confirm with the Amanah."],
"رجوع": ["رجوع", "Back"],
"الموقع وحدود الأرض": ["الموقع وحدود الأرض", "Location and plot boundary"],
"شوف التصميم": ["اعرض التصميم", "See the design"],
"حدّد الأرض على الخريطة، وخد خيارات تصميم مطابقة للاشتراطات بالمجسم والمخطط والأرقام.": ["حدّد الأرض على الخريطة، واحصل على خيارات تصميم مطابقة للاشتراطات بالمجسم والمخطط والأرقام.", "Mark the plot on the map and get code-compliant design options with 3D, plans and numbers."],
"ابدأ دراسة: حدّد الأرض": ["ابدأ الدراسة: حدّد الأرض", "Start: mark the plot"],
"الاشتراطات اتغيرت لـ {} حسب الموقع.": ["تم تغيير الاشتراطات إلى {} حسب الموقع.", "Regulations switched to {} based on location."],
"ياقوت الرواد للتطوير": ["ياقوت الرواد للتطوير", "Yaqoot Pioneers Development"],
"الدليل الإجرائي للمتطلبات المرورية للمنشآت الحضرية الجديدة، الهيئة العليا لتطوير الرياض (جدول 1)": ["الدليل الإجرائي للمتطلبات المرورية للمنشآت الحضرية الجديدة، الهيئة العليا لتطوير مدينة الرياض (الجدول 1)", "Procedural manual for traffic requirements of new urban facilities, High Commission for the Development of Riyadh (table 1)"],
"مطلوبة ({} وحدة من {})": ["مطلوبة ({} وحدة من {})", "Required ({} of {} units)"],
"مش مطلوبة (أقل من {} وحدة)": ["غير مطلوبة (أقل من {} وحدة)", "Not required (under {} units)"],
"مطلوبة ({} م² من {})": ["مطلوبة ({} م² من {})", "Required ({} of {} m²)"],
"مش مطلوبة (أقل من {} م²)": ["غير مطلوبة (أقل من {} م²)", "Not required (under {} m²)"],
"اشتراطات مرافق الضيافة السياحية، وزارة البلديات والإسكان 1446هـ (2025، معتمدة): الأدوار والارتدادات والمواقف حسب نظام البناء المحلي، ودراسة أثر مروري لكل الفنادق": ["اشتراطات مرافق الضيافة السياحية، وزارة البلديات والإسكان 1446هـ (2025، معتمدة): الأدوار والارتدادات والمواقف وفق نظام البناء المحلي، ودراسة أثر مروري لجميع الفنادق", "Tourism hospitality facilities requirements, Ministry of Municipalities and Housing 1446H (2025, approved): floors, setbacks and parking per local building code; traffic impact study for all hotels"],
"مطلوبة لكل الفنادق (اشتراطات الضيافة 1446)": ["مطلوبة لجميع الفنادق (اشتراطات الضيافة 1446هـ)", "Required for all hotels (hospitality rules 1446H)"],
"الأنشطة الإضافية (مطاعم، محلات، صالات)": ["الأنشطة الإضافية (مطاعم، محلات، صالات)", "Added activities (restaurants, shops, halls)"],
"لحد 50% من المساحة المرخصة": ["حتى 50% من المساحة المرخصة", "Up to 50% of licensed area"],
"وثيقة أنظمة وضوابط البناء للمخطط المحلي لمحافظة جدة 1447هـ (2025): مواد 6 و9 و21 و22 و23": ["وثيقة أنظمة وضوابط البناء للمخطط المحلي لمحافظة جدة 1447هـ (2025): المواد 6 و9 و21 و22 و23", "Jeddah Local Plan building regulations 1447H (2025): articles 6, 9, 21, 22, 23"],
"أمانة المدينة المنورة: تقسيم المناطق السكنية لـ 4 فئات (يناير 2024)": ["أمانة منطقة المدينة المنورة: تقسيم المناطق السكنية إلى 4 فئات (يناير 2024)", "Madinah Amanah: residential areas split into 4 categories (Jan 2024)"],
"من وثيقة المخطط المحلي 1447. التجاري والمكتبي والفندقي محسوبين على الشوارع التجارية الرئيسية. الشوارع التجارية المحلية ومناطق الفلل ليها نظام أقل.": ["من وثيقة المخطط المحلي 1447هـ. الاستخدام التجاري والمكتبي والفندقي محسوب على الشوارع التجارية الرئيسية، وللشوارع التجارية المحلية ومناطق الفلل نظام أقل.", "From the 1447H Local Plan. Commercial, office and hotel uses assume main commercial streets; local commercial streets and villa areas have lower limits."],
"اختار نطاق القطعة. المنطقة المركزية حول الحرم ليها نظام خاص ومش مغطاة هنا. الفنادق ليها اشتراطات منفصلة.": ["اختر نطاق القطعة. للمنطقة المركزية حول الحرم نظام خاص غير مشمول هنا، وللفنادق اشتراطات منفصلة.", "Pick the plot's zone. The central area around the Haram has its own system, not covered here. Hotels have separate rules."],
"داخل الدائري الثاني (كثافة عالية)": ["داخل الطريق الدائري الثاني (كثافة عالية)", "Inside 2nd ring road (high density)"],
"شمال مخطط الإسكان العام": ["شمال مخطط الإسكان العام", "North of public housing plan"],
"كثافة منخفضة (لحد نطاق 1450هـ)": ["كثافة منخفضة (حتى نطاق 1450هـ)", "Low density (within 1450H boundary)"],
"الضواحي السكنية": ["الضواحي السكنية", "Residential suburbs"],
"نطاق القطعة": ["نطاق القطعة", "Plot zone"],
"مطلوبة من {} غرفة": ["مطلوبة من {} غرفة فأكثر", "Required from {} rooms"],
"أقل مساحة أرض": ["الحد الأدنى لمساحة الأرض", "Minimum plot area"],
"{} من {} م²": ["{} من {} م²", "{} of {} m²"],
"أقل واجهة": ["الحد الأدنى للواجهة", "Minimum frontage"],
"أقصى أدوار بمعامل البناء": ["أقصى عدد للطوابق بمعامل البناء", "Max floors with FAR"],
"بدون حد": ["بلا حد أقصى", "No limit"],
"أمانة الرياض بتحدد الأدوار من \"نظام البناء\" في كروكي كل قطعة. أكواد T2.1 لـ T5.2 خاصة بوادي حنيفة بس. الأرقام هنا حدود عامة.": ["تحدد أمانة الرياض عدد الأدوار من \"نظام البناء\" في كروكي كل قطعة. رموز ت2.1 إلى ت5.2 خاصة بوادي حنيفة فقط. الأرقام هنا حدود عامة.", "Riyadh Amanah sets floors from the \"building system\" on each plot sketch. Codes T2.1 to T5.2 apply to Wadi Hanifa only. Numbers here are general limits."],
"معايير تصنيف الفنادق، وزارة السياحة 2022 (بنود 14–16 للمواقف و107–115 للمساحات). ربط كل مساحة بعدد النجوم استنتاج من ترتيب البنود.": ["معايير تصنيف الفنادق، وزارة السياحة 2022 (البنود 14–16 للمواقف و107–115 للمساحات). ربط كل مساحة بعدد النجوم مستنتج من ترتيب البنود.", "Hotel classification criteria, Ministry of Tourism 2022 (items 14–16 parking, 107–115 areas). Mapping each area to a star rating is inferred from item order."],
"اشتراطات الفنادق، وزارة البلديات والإسكان 1443هـ (الارتداد والارتفاع ونسبة البناء حسب نظام البناء المحلي، ودراسة مرورية من 4 نجوم)": ["اشتراطات الفنادق، وزارة البلديات والإسكان 1443هـ (الارتدادات والارتفاع ونسبة البناء وفق نظام البناء المحلي، ودراسة مرورية للفئة 4 نجوم فأعلى)", "Hotel requirements, Ministry of Municipalities and Housing 1443H (setbacks, height and coverage per local building code; traffic study from 4 stars)"],
"تصنيف الفندق": ["تصنيف الفندق", "Hotel rating"],
"نجمة واحدة": ["نجمة واحدة", "1 star"],
"نجمتين": ["نجمتان", "2 stars"],
"3 نجوم": ["3 نجوم", "3 stars"],
"4 نجوم": ["4 نجوم", "4 stars"],
"5 نجوم": ["5 نجوم", "5 stars"],
"بيحدد مساحة الغرفة والجناح ونسبة المواقف حسب معايير وزارة السياحة.": ["يحدد مساحة الغرفة والجناح ونسبة المواقف وفق معايير وزارة السياحة.", "Sets room and suite size and parking ratio per Ministry of Tourism criteria."],
"غرف لذوي الإعاقة (1%)": ["غرف لذوي الإعاقة (1%)", "Accessible rooms (1%)"],
"{} غرفة على الأقل": ["{} غرفة على الأقل", "Minimum: {}"],
"مصعد خدمة": ["مصعد خدمة", "Service lift"],
"مطلوب لأن المبنى أكتر من دورين": ["مطلوب لأن المبنى أكثر من دورين", "Required: building over 2 floors"],
"مش مطلوب": ["غير مطلوب", "Not required"],
"دراسة مرورية": ["دراسة مرورية", "Traffic study"],
"مطلوبة من 4 نجوم": ["مطلوبة للفئة 4 نجوم فأعلى", "Required from 4 stars"],
"مش مطلوبة": ["غير مطلوبة", "Not required"],
"الغرفة / الجناح": ["الغرفة / الجناح", "Room / suite"],
"{} / {} م²": ["{} / {} م²", "{} / {} m²"],
"مواقف لكل غرفة": ["مواقف لكل غرفة", "Parking per room"],
"معامل البناء": [null, "FAR"],
"اشتراطات إنشاء المباني السكنية، وزارة البلديات والإسكان، قرار 4500943139/1 لسنة 1446هـ (2024)": [
"اشتراطات إنشاء المباني السكنية، وزارة البلديات والإسكان، القرار 4500943139/1 لعام 1446هـ (2024)",
"Residential Building Requirements, Ministry of Municipalities and Housing, decision 4500943139/1, 1446 AH (2024)"
],
"ضوابط شوارع 30–36 م، الهيئة العليا لتطوير الرياض (2014، منقول في منتدى)": [
"ضوابط شوارع 30–36 م، الهيئة العليا لتطوير مدينة الرياض (2014، منقولة عن منتدى)",
"Rules for 30–36 m streets, High Commission for the Development of Riyadh (2014, via forum post)"
],
"نظام تعدد الأدوار في المدينة المنورة، جريدة المدينة 2015": [
"نظام تعدد الأدوار في المدينة المنورة، صحيفة المدينة 2015",
"Madinah multi-floor system, Al-Madina newspaper, 2015"
],
"أمانة المدينة: 5 أدوار داخل الدائري الثاني وحتى 9 بشروط (منشور يناير 2024)": [
null,
"Madinah Amanah: 5 floors inside the 2nd ring road, up to 9 with conditions (post, Jan 2024)"
],
"أمانة جدة: 4 أدوار للعمائر ودورين وملحق للفلل، جريدة المدينة 2010": [
"أمانة جدة: 4 أدوار للعمائر، ودوران وملحق للفلل، صحيفة المدينة 2010",
"Jeddah Amanah: 4 floors for apartment buildings, 2 floors + annex for villas, Al-Madina, 2010"
],
"وثيقة أنظمة وضوابط البناء للمخطط المحلي لجدة 1446 (ماقدرناش نفتحها، لازم تتراجع)": [
"وثيقة أنظمة وضوابط البناء للمخطط المحلي لجدة 1446 (تعذّر الاطلاع عليها، وتحتاج إلى مراجعة)",
"Jeddah Local Plan building regulations 1446 (could not be accessed, needs review)"
],
"تقدير مؤقت، مفيش مصدر رسمي متاح": [
"تقدير مؤقت، لا يتوفر مصدر رسمي",
"Temporary estimate, no official source available"
],
"فيلا سكنية": [
null,
"Residential villa"
],
"عمارة سكنية (شقق)": [
null,
"Apartment building"
],
"تجاري سكني": [
null,
"Commercial-residential"
],
"مكتبي": [
null,
"Office"
],
"فندق": [
null,
"Hotel"
],
"الرياض": [
null,
"Riyadh"
],
"جدة": [
null,
"Jeddah"
],
"وثيقة المخطط المحلي 1446 هي المرجع، وماقدرناش نوصل لنصها. الأدوار هنا من مصدر 2010.": [
"وثيقة المخطط المحلي 1446 هي المرجع، وتعذّر الوصول إلى نصها. الأدوار هنا من مصدر عام 2010.",
"The 1446 Local Plan document is the reference, but its text was not accessible. Floors here come from a 2010 source."
],
"المدينة المنورة": [
null,
"Madinah"
],
"الأرقام لنطاق داخل الدائري الثاني. المناطق التانية ليها أدوار أقل، وحول الحرم ليه نظام خاص.": [
"الأرقام لنطاق داخل الدائري الثاني. المناطق الأخرى أدوارها أقل، ومنطقة الحرم لها نظام خاص.",
"Numbers apply inside the 2nd ring road. Other zones allow fewer floors, and the Haram area has its own system."
],
"سكني": [
null,
"Residential"
],
"تجاري": [
null,
"Retail"
],
"مكاتب": [
null,
"Office"
],
"ملحق علوي": [
null,
"Roof annex"
],
"فندقي": [
null,
"Hotel"
],
"منصة + برج": [
"منصة وبرج",
"Podium + tower"
],
"أرضي كامل وفوقه برج نحيف: نفس المساحة على ارتفاع أكبر.": [
"دور أرضي كامل يعلوه برج نحيف: المساحة نفسها على ارتفاع أكبر.",
"Full ground floor with a slim tower above: same area, more height."
],
"دور أرضي كامل وفوقه برج أصغر بارتداد.": [
"دور أرضي كامل يعلوه برج أصغر بارتداد.",
"Full ground floor with a smaller set-back tower above."
],
"بلوك واحد": [
"كتلة واحدة",
"Single block"
],
"مستطيل واحد على الواجهة بأقصى مساحة.": [
null,
"One rectangle on the frontage at maximum area."
],
"فناء داخلي": [
null,
"Courtyard"
],
"حلقة حوالين فناء في النص: إضاءة وتهوية لكل الشقق.": [
"حلقة حول فناء في الوسط: إضاءة وتهوية لكل الشقق.",
"A ring around a central courtyard: light and air for every unit."
],
"شكل U": [
"شكل حرف U",
"U-shape"
],
"واجهة كاملة وجناحين لورا، والفناء مفتوح على الخلف.": [
"واجهة كاملة وجناحان إلى الخلف، والفناء مفتوح من الخلف.",
"Full frontage with two rear wings, courtyard open to the back."
],
"شكل L": [
"شكل حرف L",
"L-shape"
],
"واجهة على الشارع وجناح جانبي، ومساحة مفتوحة كبيرة.": [
"واجهة على الشارع وجناح جانبي ومساحة مفتوحة كبيرة.",
"Street frontage with a side wing and a large open area."
],
"بلوكين": [
"كتلتان",
"Two blocks"
],
"مبنيين على الواجهة والخلف بينهم ممر مفتوح.": [
"مبنيان على الواجهة والخلف بينهما ممر مفتوح.",
"Two buildings, front and back, with an open passage between."
],
"غرفة": [
null,
"1-bed"
],
"غرفتين": [
"غرفتان",
"2-bed"
],
"3 غرف": [
null,
"3-bed"
],
"ملحق": [
null,
"Annex"
],
"فيلا": [
null,
"Villa"
],
"عرض الشارع يسمح بالاستخدام": [
"عرض الشارع يسمح بهذا الاستخدام",
"Street width allows this use"
],
"أقل عرض {} م": [
"الحد الأدنى للعرض {} م",
"Minimum width {} m"
],
"عدد الأدوار بالتعلية": [
"عدد الأدوار مع التعلية",
"Floors with extra height"
],
"عدد الأدوار": [
null,
"Number of floors"
],
"{} من {} مسموح": [
"{} من {} مسموح بها",
"{} of {} allowed"
],
"الارتفاع مقابل عرض الشارع": [
"الارتفاع بالنسبة لعرض الشارع",
"Height vs street width"
],
"{} من {} م ({}× الشارع)": [
"{} من {} م ({} × عرض الشارع)",
"{} of {} m ({} × street width)"
],
"الـ GFA مايزيدش عن الأصلي": [
"إجمالي البناء لا يتجاوز الأصلي",
"Total built area does not exceed the original"
],
"{} م² من {} م² + الملحق": [
"{} م² من {} م² إضافة إلى الملحق",
"{} m² of {} m² plus annex"
],
"مساحة الدور المتكرر معقولة": [
"مساحة الدور المتكرر مناسبة",
"Typical floor area is reasonable"
],
"{} م²": [
null,
"{} m²"
],
"نسبة بناء الأرضي": [
"نسبة البناء في الدور الأرضي",
"Ground floor coverage"
],
"{} من {}": [
null,
"{} of {}"
],
"نسبة بناء الأدوار المتكررة": [
"نسبة البناء في الأدوار المتكررة",
"Typical floor coverage"
],
"أقصى ارتفاع": [
null,
"Maximum height"
],
"{} من {} م": [
null,
"{} of {} m"
],
"تصنيف المبنى": [
null,
"Building category"
],
"فوق 23 م: مبنى مرتفع وليه اشتراطات إضافية": [
"أعلى من 23 م: مبنى مرتفع له اشتراطات إضافية",
"Above 23 m: high-rise with extra requirements"
],
"لحد 23 م: مبنى سكني عادي": [
"حتى 23 م: مبنى سكني عادي",
"Up to 23 m: standard residential building"
],
"المواقف": [
null,
"Parking"
],
"محتاج {} بدروم": [
"يحتاج إلى {} قبو",
"Needs {} basements"
],
"{} مطلوب": [
null,
"{} required"
],
" مليون": [
null,
" M"
],
" ر.س": [
null,
" SAR"
],
"قديم": [
null,
"old"
],
"خبر": [
"منشور",
"news"
],
"؟": [
null,
"?"
],
"أدوار مسموحة": [
"الأدوار المسموح بها",
"Allowed floors"
],
" + ملحق": [
null,
" + annex"
],
" (بشروط)": [
null,
" (conditional)"
],
"نسبة البناء": [
null,
"Coverage"
],
"{} أرضي / {} متكرر": [
null,
"{} ground / {} typical"
],
"ارتداد أمامي": [
null,
"Front setback"
],
" م": [
null,
" m"
],
"جار / خلفي": [
"الجار / الخلفي",
"Side / rear"
],
"{} / {} م": [
null,
"{} / {} m"
],
"أقصى ارتفاع بالتعلية": [
"أقصى ارتفاع مع التعلية",
"Max height with extra floors"
],
"مساحة الأرض": [
null,
"Plot area"
],
" م²": [
null,
" m²"
],
"أقصى footprint أرضي": [
"أقصى مسطح للدور الأرضي",
"Max ground footprint"
],
" <b>انت معدّل الاشتراطات دي يدوي.</b>": [
" <b>عدّلتَ هذه الاشتراطات يدويًا.</b>",
" <b>You edited these rules manually.</b>"
],
"الاستخدام ده محتاج شارع {} م على الأقل في {}.": [
"هذا الاستخدام يحتاج إلى شارع بعرض {} م على الأقل في {}.",
"This use needs a street at least {} m wide in {}."
],
"فاضي = الحد الأقصى ({})": [
"فارغ = الحد الأقصى ({})",
"Empty = maximum ({})"
],
"{} ({} أدوار)": [
null,
"{} ({} floors)"
],
"الفلل ليها أقصى ارتفاع 14 م، فالتعلية مش متاحة.": [
"أقصى ارتفاع للفلل 14 م، لذلك التعلية غير متاحة.",
"Villas are capped at 14 m, so extra height is not available."
],
"نفس مساحة البناء الكلية على أدوار أكتر. الشارع {} م يسمح بارتفاع {} م ({}× العرض)، يعني لحد {} أدوار.": [
"مساحة البناء الإجمالية نفسها على أدوار أكثر. الشارع بعرض {} م يسمح بارتفاع {} م ({} × العرض)، أي حتى {} أدوار.",
"Same total built area on more floors. A {} m street allows {} m height ({} × width), i.e. up to {} floors."
],
"<p class=\"empty\">الأرض صغيرة بعد الارتدادات. كبّر الأبعاد أو قلل الارتدادات.</p>": [
"<p class=\"empty\">الأرض صغيرة بعد الارتدادات. كبّر الأبعاد أو قلّل الارتدادات.</p>",
"<p class=\"empty\">The plot is too small after setbacks. Enlarge it or reduce setbacks.</p>"
],
"<em>أعلى ربح</em>": [
"<em>الأعلى ربحًا</em>",
"<em>Most profitable</em>"
],
"<em class=\"bad\">مخالف</em>": [
null,
"<em class=\"bad\">Non-compliant</em>"
],
" غرفة": [
null,
" rooms"
],
" مكتب": [
null,
" offices"
],
" شقة": [
null,
" units"
],
"<button class=\"opt{}\" data-i=\"{}\">\n      {}<div class=\"ot\"><b>{}</b>{}{}</div>\n      <div class=\"om\"><span>GFA {} م²</span><span>{}</span></div></button>": [
"<button class=\"opt{}\" data-i=\"{}\">\n      {}<div class=\"ot\"><b>{}</b>{}{}</div>\n      <div class=\"om\"><span>إجمالي البناء {} م²</span><span>{}</span></div></button>",
"<button class=\"opt{}\" data-i=\"{}\">\n      {}<div class=\"ot\"><b>{}</b>{}{}</div>\n      <div class=\"om\"><span>GFA {} m²</span><span>{}</span></div></button>"
],
"{}×{} م": [
null,
"{}×{} m"
],
"شارع {} م": [
null,
"Street {} m"
],
"{} أدوار": [
null,
"{} floors"
],
"{} م² GFA": [
"{} م² إجمالي البناء",
"{} m² GFA"
],
"GFA فوق الأرض": [
"إجمالي البناء فوق الأرض",
"GFA above ground"
],
"المساحة البيعية NSA": [
"المساحة الصافية القابلة للبيع",
"Net sellable area"
],
"عدد الغرف": [
null,
"Rooms"
],
"{} ({} جناح)": [
null,
"{} ({} suites)"
],
"عدد المكاتب": [
null,
"Offices"
],
"الوحدات": [
null,
"Units"
],
"عدد الشقق": [
null,
"Apartments"
],
"عدد المحلات": [
null,
"Shops"
],
"الارتفاع": [
null,
"Height"
],
"الأدوار": [
null,
"Floors"
],
"مساحة الدور المتكرر": [
null,
"Typical floor area"
],
"مواقف مطلوبة": [
null,
"Parking required"
],
"بدرومات": [
"أدوار القبو",
"Basements"
],
" ({} م²)": [
null,
" ({} m²)"
],
"أسانسيرات (تقدير)": [
"المصاعد (تقدير)",
"Elevators (est.)"
],
"مساحة الـ core": [
"مساحة نواة الخدمات",
"Core area"
],
" م²/دور": [
null,
" m²/floor"
],
"تكلفة الإنشاء": [
null,
"Construction cost"
],
"تكلفة الأرض": [
null,
"Land cost"
],
"الإيراد المتوقع": [
null,
"Expected revenue"
],
"صافي الربح": [
null,
"Net profit"
],
"هامش الربح": [
null,
"Profit margin"
],
"تكلفة م² بيعي": [
"تكلفة المتر المربع القابل للبيع",
"Cost per sellable m²"
],
"<div><span><i style=\"display:inline-block;width:10px;height:10px;border-radius:2px;background:{}\"></i> {} — {} م²</span><b>{}</b></div>": [
null,
"<div><span><i style=\"display:inline-block;width:10px;height:10px;border-radius:2px;background:{}\"></i> {} — {} m²</span><b>{}</b></div>"
],
"<h4>توزيع الشقق ({} شقة)</h4>\n    <div class=\"mixb\">{}</div>\n    <div class=\"kpi\">{}</div>": [
null,
"<h4>Unit mix ({} units)</h4>\n    <div class=\"mixb\">{}</div>\n    <div class=\"kpi\">{}</div>"
],
"<div class=\"trade\"><b>التعلية مقابل المساحة</b><br>{} أدوار × {} م² ⟵ {} أدوار × {} م². أقصى ارتفاع للشارع ده {} م يعني لحد {} أدوار.</div>": [
"<div class=\"trade\"><b>التعلية مقابل المساحة</b><br>{} أدوار × {} م² ⟵ {} أدوار × {} م². أقصى ارتفاع لهذا الشارع {} م، أي حتى {} أدوار.</div>",
"<div class=\"trade\"><b>Height for area</b><br>{} floors × {} m² ⟶ {} floors × {} m². Max height for this street is {} m, i.e. up to {} floors.</div>"
],
"أرضي": [
null,
"Ground"
],
"دور ": [
null,
"Floor "
],
"<div><span>{}</span><i style=\"width:{}%;background:{}\"></i><b>{} م²</b></div>": [
null,
"<div><span>{}</span><i style=\"width:{}%;background:{}\"></i><b>{} m²</b></div>"
],
"<tr><td>بدروم {}</td><td>مواقف</td><td>{}</td><td>—</td><td>{} موقف</td><td>-{}</td></tr>": [
"<tr><td>قبو {}</td><td>مواقف</td><td>{}</td><td>—</td><td>{} موقف</td><td>-{}</td></tr>",
"<tr><td>Basement {}</td><td>Parking</td><td>{}</td><td>—</td><td>{} spaces</td><td>-{}</td></tr>"
],
"<h3>{}</h3><p class=\"desc\">{}</p>{}\n    <p class=\"gloss\"><b>GFA</b> إجمالي مسطحات البناء بالحيطان والسلالم والممرات. <b>NSA</b> الصافي اللي بيتباع أو يتأجر. <b>FAR</b> = GFA ÷ مساحة الأرض.</p>\n    <div class=\"kpi\">{}</div>\n    <h4>المطابقة للاشتراطات</h4><ul class=\"chk\">{}</ul>\n    {}\n    <h4>المساحات بالدور</h4><div class=\"bars\">{}</div>\n    <div class=\"scroll\"><table class=\"ft\"><thead><tr><th>الدور</th><th>الاستخدام</th><th>GFA</th><th>NSA</th><th>شقق</th><th>المنسوب</th></tr></thead><tbody>\n      {}\n      {}\n    </tbody></table></div>\n    <h4>المواقف</h4><div class=\"kpi\"><div><span>مطلوب</span><b>{}</b></div><div><span>سطحي في الارتداد</span><b>{}</b></div><div><span>في البدرومات</span><b>{}</b></div><div><span>سعة البدروم الواحد</span><b>{}</b></div></div>\n    <h4>دراسة مالية مبدئية</h4><div class=\"kpi fin\">{}</div>": [
"<h3>{}</h3><p class=\"desc\">{}</p>{}\n    <p class=\"gloss\"><b>إجمالي البناء</b>: كل مسطحات البناء شاملة الجدران والسلالم والممرات. <b>المساحة الصافية</b>: ما يُباع أو يُؤجَّر فقط. <b>معامل البناء</b> = إجمالي البناء ÷ مساحة الأرض.</p>\n    <div class=\"kpi\">{}</div>\n    <h4>المطابقة للاشتراطات</h4><ul class=\"chk\">{}</ul>\n    {}\n    <h4>المساحات حسب الدور</h4><div class=\"bars\">{}</div>\n    <div class=\"scroll\"><table class=\"ft\"><thead><tr><th>الدور</th><th>الاستخدام</th><th>إجمالي البناء</th><th>الصافي</th><th>الوحدات</th><th>المنسوب</th></tr></thead><tbody>\n      {}\n      {}\n    </tbody></table></div>\n    <h4>المواقف</h4><div class=\"kpi\"><div><span>المطلوب</span><b>{}</b></div><div><span>سطحية في الارتداد</span><b>{}</b></div><div><span>في القبو</span><b>{}</b></div><div><span>سعة القبو الواحد</span><b>{}</b></div></div>\n    <h4>دراسة مالية مبدئية</h4><div class=\"kpi fin\">{}</div>",
"<h3>{}</h3><p class=\"desc\">{}</p>{}\n    <p class=\"gloss\"><b>GFA</b> gross floor area incl. walls, stairs and corridors. <b>NSA</b> net area that can be sold or leased. <b>FAR</b> = GFA ÷ plot area.</p>\n    <div class=\"kpi\">{}</div>\n    <h4>Compliance</h4><ul class=\"chk\">{}</ul>\n    {}\n    <h4>Area by floor</h4><div class=\"bars\">{}</div>\n    <div class=\"scroll\"><table class=\"ft\"><thead><tr><th>Floor</th><th>Use</th><th>GFA</th><th>NSA</th><th>Units</th><th>Level</th></tr></thead><tbody>\n      {}\n      {}\n    </tbody></table></div>\n    <h4>Parking</h4><div class=\"kpi\"><div><span>Required</span><b>{}</b></div><div><span>Surface in setback</span><b>{}</b></div><div><span>In basements</span><b>{}</b></div><div><span>Spaces per basement</span><b>{}</b></div></div>\n    <h4>Preliminary financials</h4><div class=\"kpi fin\">{}</div>"
],
"الارتفاع م": [
"الارتفاع (م)",
"Height (m)"
],
"GFA م²": [
"إجمالي البناء م²",
"GFA m²"
],
"وحدات": [
null,
"Units"
],
"ربح": [
null,
"Profit"
],
"مطابق": [
null,
"Compliant"
],
"<table><thead><tr><th>المؤشر</th>{}</tr></thead>\n    <tbody>{}</tbody></table>": [
null,
"<table><thead><tr><th>Metric</th>{}</tr></thead>\n    <tbody>{}</tbody></table>"
],
"دراسة Test-fit — {} — {}": [
"دراسة أرض — {} — {}",
"Site study — {} — {}"
],
"الموقع: {} ({}, {})": [
null,
"Location: {} ({}, {})"
],
" + شارع جانبي ": [
null,
" + side street "
],
"الأرض: {}×{} م = {} م² — شارع {} م{}": [
null,
"Plot: {}×{} m = {} m² — street {} m{}"
],
"الخيار: {}": [
null,
"Option: {}"
],
"الأدوار: {}{} — الارتفاع {} م": [
null,
"Floors: {}{} — height {} m"
],
"GFA: {} م² — NSA: {} م² — FAR {}": [
"إجمالي البناء: {} م² — المساحة الصافية: {} م² — معامل البناء {}",
"GFA: {} m² — NSA: {} m² — FAR {}"
],
"الوحدات: {} — مواقف مطلوبة {} — بدرومات {}": [
"الوحدات: {} — المواقف المطلوبة {} — أدوار القبو {}",
"Units: {} — parking required {} — basements {}"
],
"التكلفة: {} — الإيراد: {} — الربح: {}": [
null,
"Cost: {} — revenue: {} — profit: {}"
],
"المطابقة: {}": [
null,
"Compliance: {}"
],
"* الاشتراطات تقريبية وتحتاج مراجعة مع الأمانة.": [
"* الاشتراطات تقريبية وتحتاج إلى مراجعة الأمانة.",
"* Rules are approximate and need Amanah review."
],
"نسبة بناء الأرضي (0-1)": [
null,
"Ground coverage (0-1)"
],
"نسبة بناء الأدوار المتكررة (0-1)": [
null,
"Typical coverage (0-1)"
],
"ارتداد الجار م (لحد 5 أدوار)": [
"ارتداد الجار بالمتر (حتى 5 أدوار)",
"Side setback m (up to 5 floors)"
],
"ارتداد الجار م (أكتر من 5 أدوار)": [
"ارتداد الجار بالمتر (أكثر من 5 أدوار)",
"Side setback m (over 5 floors)"
],
"ارتداد خلفي م": [
"الارتداد الخلفي بالمتر",
"Rear setback m"
],
"ارتداد أمامي كنسبة من عرض الشارع": [
"الارتداد الأمامي نسبةً إلى عرض الشارع",
"Front setback as ratio of street width"
],
"أقل ارتداد أمامي م": [
"أقل ارتداد أمامي بالمتر",
"Minimum front setback m"
],
"الارتداد الأمامي لشارع 30 م أو أكتر": [
"الارتداد الأمامي لشارع بعرض 30 م أو أكثر",
"Front setback for streets 30 m or wider"
],
"الملحق كنسبة من الدور اللي تحته (0 = مفيش)": [
"الملحق نسبةً إلى الدور الذي تحته (0 = لا يوجد)",
"Annex as ratio of floor below (0 = none)"
],
"أقصى ارتفاع م (0 = مفيش حد)": [
"أقصى ارتفاع بالمتر (0 = بلا حد)",
"Max height m (0 = no limit)"
],
"أقصى ارتفاع بالتعلية = عرض الشارع ×": [
"أقصى ارتفاع مع التعلية = عرض الشارع ×",
"Max height with extra floors = street width ×"
],
"أقل عرض شارع م": [
"أقل عرض شارع بالمتر",
"Minimum street width m"
],
"كفاءة الدور (0-1)": [
null,
"Floor efficiency (0-1)"
],
"<p class=\"note\">{} — {}. التعديل بيتحفظ على الجهاز ده بس. استخدمه لما الكروكي بتاع القطعة يقول أرقام مختلفة.</p>\n    {}\n    <label>الأدوار حسب عرض الشارع (عرض:أدوار, …)<input id=\"r_floors\" value=\"{}\"></label>": [
"<p class=\"note\">{} — {}. يُحفظ التعديل على هذا الجهاز فقط. استخدمه عندما يذكر كروكي القطعة أرقامًا مختلفة.</p>\n    {}\n    <label>الأدوار حسب عرض الشارع (العرض:الأدوار، …)<input id=\"r_floors\" value=\"{}\"></label>",
"<p class=\"note\">{} — {}. Edits are saved on this device only. Use them when the plot sketch states different numbers.</p>\n    {}\n    <label>Floors by street width (width:floors, …)<input id=\"r_floors\" value=\"{}\"></label>"
],
"كل الأدوار": [
null,
"All floors"
],
"الأرضي": [
null,
"Ground"
],
"لحد {}": [
"حتى {}",
"Up to {}"
],
"الدور الأرضي": [
null,
"Ground floor"
],
"الدور ": [
null,
"Floor "
],
"{} — {} — {} م²{} — منسوب {} م": [
"{} — {} — {} م²{} — المنسوب {} م",
"{} — {} — {} m²{} — level {} m"
],
"الملحق العلوي": [
null,
"Roof annex"
],
"{} — {} — {} م²": [
null,
"{} — {} — {} m²"
],
"<span><i style=\"background:{}\"></i>{}: {} — {} م²</span>": [
null,
"<span><i style=\"background:{}\"></i>{}: {} — {} m²</span>"
],
"ركن {} من 4": [
"الركن {} من 4",
"Corner {} of 4"
],
"الواجهة {} م والعمق {} م. عدّلهم يدوي لو محتاج.": [
"الواجهة {} م والعمق {} م. عدّلهما يدويًا عند الحاجة.",
"Frontage {} m, depth {} m. Adjust manually if needed."
],
"اتنسخ ✓": [
"تم النسخ ✓",
"Copied ✓"
],
"النسخ مش متاح": [
"النسخ غير متاح",
"Copy not available"
],
"انسخ الملخص": [
null,
"Copy summary"
],
"اضغط على ركن 1، وبعده ركن 2 على نفس الواجهة.": [
"اضغط على الركن الأول، ثم الركن الثاني على الواجهة نفسها.",
"Tap corner 1, then corner 2 on the same frontage."
],
"اضغط على الخريطة تحط الموقع.": [
"اضغط على الخريطة لتحديد الموقع.",
"Tap the map to set the location."
],
"خريطة عادية": [
null,
"Street map"
],
"قمر صناعي": [
null,
"Satellite"
],
"مش قادر أوصل لموقعك. اسمح بالـ location من المتصفح.": [
"تعذّر الوصول إلى موقعك. اسمح بتحديد الموقع من المتصفح.",
"Could not get your location. Allow location access in the browser."
],
"<p class=\"empty\">الجهاز ده مش بيدعم WebGL للعرض الـ 3D.</p>": [
"<p class=\"empty\">هذا الجهاز لا يدعم العرض المجسم.</p>",
"<p class=\"empty\">This device does not support the 3D view.</p>"
],
"شقة غرفة": [
null,
"1-bed apt"
],
"شقة غرفتين": [
"شقة غرفتين",
"2-bed apt"
],
"شقة 3 غرف": [
null,
"3-bed apt"
],
"غرفة فندقية": [
null,
"Hotel room"
],
"جناح": [
null,
"Suite"
],
"محل": [
null,
"Shop"
],
"مكتب": [
null,
"Office"
],
"لوبي": [
"ردهة المدخل",
"Lobby"
],
"سلم + أسانسير": [
"درج ومصعد",
"Stair + lift"
],
"ممر": [
null,
"Corridor"
],
"مطعم": [
null,
"Restaurant"
],
"استقبال": [
null,
"Reception"
],
"خدمات": [
null,
"Services"
],
"1 غرفة": [
null,
"1 bed"
],
"2 غرفة": [
"غرفتان",
"2 bed"
],
"حمام": [
null,
"Bath"
],
"مدخل": [
null,
"Entry"
],
"جلسة + نوم": [
"جلسة ونوم",
"Lounge + bed"
],
"نوم": [
null,
"Bed"
],
"مطبخ": [
null,
"Kitchen"
],
"معيشة": [
null,
"Living"
],
"نوم ": [
null,
"Bed "
],
"<rect x=\"{}\" y=\"{}\" width=\"{}\" height=\"{}\" fill=\"#e4e6e8\"/><text x=\"{}\" y=\"-2\" font-size=\"1.4\" text-anchor=\"middle\" fill=\"#6b7177\">شارع {} م</text>": [
null,
"<rect x=\"{}\" y=\"{}\" width=\"{}\" height=\"{}\" fill=\"#e4e6e8\"/><text x=\"{}\" y=\"-2\" font-size=\"1.4\" text-anchor=\"middle\" fill=\"#6b7177\">Street {} m</text>"
],
"<text x=\"{}\" y=\"{}\" font-size=\"{}\" text-anchor=\"middle\" fill=\"{}\">{} م²</text>": [
null,
"<text x=\"{}\" y=\"{}\" font-size=\"{}\" text-anchor=\"middle\" fill=\"{}\">{} m²</text>"
],
"<g transform=\"translate({} {})\">{}<text x=\"0\" y=\"-0.8\" font-size=\"0.7\">0</text><text x=\"10\" y=\"-0.8\" font-size=\"0.7\" text-anchor=\"end\">10 م</text></g>": [
null,
"<g transform=\"translate({} {})\">{}<text x=\"0\" y=\"-0.8\" font-size=\"0.7\">0</text><text x=\"10\" y=\"-0.8\" font-size=\"0.7\" text-anchor=\"end\">10 m</text></g>"
],
"نواة": [
null,
"Core"
],
"ش": [
null,
"N"
],
"دراسة الأرض": [
null,
"Site Study"
],
"English": [
null,
"العربية"
],
"جديد": [
null,
"New"
],
"المدينة والاستخدام": [
null,
"City and use"
],
"الاشتراطات": [
"الاشتراطات",
"Regulations"
],
"الاستخدام": [
null,
"Use"
],
"عدّل الاشتراطات": [
"تعديل الاشتراطات",
"Edit regulations"
],
"مصادر الاشتراطات": [
null,
"Regulation sources"
],
"قطعة الأرض والموقع": [
null,
"Plot and location"
],
"الواجهة (م)": [
null,
"Frontage (m)"
],
"العمق (م)": [
null,
"Depth (m)"
],
"عرض الشارع (م)": [
null,
"Street width (m)"
],
"شارع جانبي (م)": [
null,
"Side street (m)"
],
"قطعة زاوية على شارعين": [
null,
"Corner plot on two streets"
],
"الحي / المخطط / القطعة": [
null,
"District / plan / plot"
],
"مثال: حي النرجس، مخطط 3000، قطعة 12": [
null,
"e.g. Al Narjis, plan 3000, plot 12"
],
"ارسم حدود الأرض": [
null,
"Draw plot boundary"
],
"موقعي": [
null,
"My location"
],
"اضغط على الخريطة تحط الموقع. أو \"ارسم حدود الأرض\" واضغط 4 أركان، أول ضلع هو الواجهة.": [
"اضغط على الخريطة لتحديد الموقع، أو اختر \"ارسم حدود الأرض\" واضغط على 4 أركان. الضلع الأول هو الواجهة.",
"Tap the map to set the location, or choose \"Draw plot boundary\" and tap 4 corners. The first edge is the frontage."
],
"خط العرض": [
null,
"Latitude"
],
"خط الطول": [
null,
"Longitude"
],
"خرائط جوجل:": [
null,
"Google Maps:"
],
"البرنامج": [
"البرنامج المعماري",
"Program"
],
"عدد الأدوار الأساسي": [
null,
"Base number of floors"
],
"توزيع الشقق: النسبة % والمساحة الصافية م²": [
null,
"Unit mix: share % and net area m²"
],
"غرفة %": [
null,
"1-bed %"
],
"غرفتين %": [
"غرفتان %",
"2-bed %"
],
"3 غرف %": [
null,
"3-bed %"
],
"م²": [
null,
"m²"
],
"التعلية مقابل المساحة": [
null,
"Height for area"
],
"علّي المبنى وقلّل مساحة الدور": [
"ارفع المبنى وقلّل مساحة الدور",
"Go taller with smaller floors"
],
"أدوار زيادة:": [
"أدوار إضافية:",
"Extra floors:"
],
"تعديل التصميم": [
null,
"Design controls"
],
"استغلال المساحة المسموحة:": [
null,
"Use of allowed area:"
],
"عمق الجناح:": [
null,
"Wing depth:"
],
"جناح 15 م أو أكتر بيعمل ممر في النص وشقق على الجنبين. أقل من كده ممر من جنب واحد.": [
"الجناح بعمق 15 م أو أكثر يكون فيه ممر في الوسط وشقق على الجانبين، والأقل من ذلك ممر من جانب واحد.",
"Wings 15 m or deeper get a central corridor with units on both sides; shallower wings get a single-loaded corridor."
],
"أقل مساحة للفناء:": [
null,
"Minimum courtyard:"
],
"ارتفاع الدور السكني:": [
null,
"Residential floor height:"
],
"الأسعار (ر.س / م²)": [
null,
"Prices (SAR / m²)"
],
"تكلفة البناء": [
null,
"Construction cost"
],
"تكلفة البدروم": [
"تكلفة القبو",
"Basement cost"
],
"سعر الأرض": [
null,
"Land price"
],
"بيع السكني": [
"سعر بيع السكني",
"Residential sale"
],
"بيع التجاري": [
"سعر بيع التجاري",
"Retail sale"
],
"بيع المكاتب": [
"سعر بيع المكاتب",
"Office sale"
],
"قيمة م² الفندقي": [
"قيمة المتر الفندقي",
"Hotel value per m²"
],
"الإعدادات": [
null,
"Settings"
],
"المجسم": [
null,
"3D"
],
"المخطط": [
null,
"Plan"
],
"الأرقام": [
null,
"Numbers"
],
"مقارنة": [
null,
"Compare"
],
"منظور": [
null,
"Perspective"
],
"من فوق": [
"من أعلى",
"Top"
],
"واجهة": [
null,
"Front"
],
"من الشارع": [
null,
"Street view"
],
"مباني الجيران": [
null,
"Neighbors"
],
"الدور": [
null,
"Floor"
],
"أسماء الغرف": [
null,
"Room names"
],
"صورة المخطط": [
null,
"SVG"
],
"DXF للأوتوكاد": [
"ملف أوتوكاد",
"DXF for AutoCAD"
],
"مخطط مبدئي (schematic): الحيطان والأبعاد للتصور والدراسة، مش مخطط تنفيذي.": [
"مخطط مبدئي: الجدران والأبعاد للتصور والدراسة، وليس مخططًا تنفيذيًا.",
"Schematic plan: walls and dimensions are for study, not construction."
],
"مقارنة الخيارات": [
null,
"Compare options"
],
"العلامات جنب كل اشتراط: ✓ من مستند رسمي، \"قديم\" رسمي بس ممكن يكون اتعدّل، \"خبر\" من مصدر غير رسمي، \"؟\" تقدير. كروكي القطعة من بلدي هو المرجع النهائي.": [
"العلامات بجانب كل اشتراط: ✓ من مستند رسمي، \"قديم\" رسمي لكن قد يكون عُدّل، \"منشور\" من مصدر غير رسمي، \"؟\" تقدير. كروكي القطعة من منصة بلدي هو المرجع النهائي.",
"Badges next to each rule: ✓ official document, \"old\" official but may have changed, \"news\" unofficial source, \"?\" estimate. The plot sketch from Balady is the final reference."
],
"تعديل الاشتراطات": [
null,
"Edit regulations"
],
"احفظ": [
"حفظ",
"Save"
],
"رجّع الافتراضي": [
"استعادة الافتراضي",
"Reset to default"
],
"إلغاء": [
null,
"Cancel"
]
};
function fill(t, vals){ let i = 0; return t.replace(/\{\}/g, () => { const v = vals[i++]; return v == null ? '' : v; }); }
function pick(k){ const e = D[k]; if (!e) return null; return lang === 'en' ? e[1] : (e[0] == null ? k : e[0]); }
// T('نص') أو T`نص ${x}`
window.T = function(s, ...vals){
  if (Array.isArray(s) && s.raw) { const k = s.join('{}'), t = pick(k); return fill(t == null ? k : t, vals); }
  const t = pick(s); return t == null ? s : t;
};
window.LANG = lang;
document.documentElement.lang = lang; document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
// النصوص الثابتة في الصفحة
function dom(){
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes) { const k = n.nodeValue.trim(); if (!k) continue; const t = pick(k); if (t != null && t !== k) n.nodeValue = n.nodeValue.replace(k, t); }
  for (const el of document.querySelectorAll('[placeholder],[aria-label],img[alt]')) for (const a of ['placeholder','aria-label','alt']) { const v = el.getAttribute(a); const t = v && pick(v.trim()); if (t && t !== v) el.setAttribute(a, t); }
  const tt = pick(document.title); if (tt) document.title = tt;
  const b = document.getElementById('langT');
  if (b) b.onclick = () => { const n = lang === 'en' ? 'ar' : 'en'; try { localStorage.setItem('tf-lang', n); } catch(e) {} location.hash = n; location.reload(); };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dom); else dom();
})();
