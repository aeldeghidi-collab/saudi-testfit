# Saudi Test-fit

أداة test-fit لقطع الأراضي في السعودية. بتشتغل كـ PWA على Android واللاب توب من نفس الكود.

## بتعمل إيه
- تختار المدينة: الرياض، جدة، المدينة المنورة.
- تختار الاستخدام: فيلا، عمارة شقق، تجاري سكني، مكتبي.
- تحدد الموقع على الخريطة، أو ترسم حدود الأرض بـ 4 أركان.
- بتطلع لحد 6 design options: بلوك، فناء داخلي، U، L، بلوكين، منصة + برج.
- لكل option: GFA وNSA وFAR والوحدات والمواقف والبدرومات ودراسة ربح مبدئية.
- موديل 3D تفاعلي بالماوس أو اللمس.

## الاشتراطات
موجودة في `app.js` في `BASE` و`CITIES`. **الأرقام تقريبية** ولازم تتراجع مع كود كل أمانة قبل أي استخدام رسمي.
تقدر تعدلها من جوه البرنامج بزرار "عدّل الاشتراطات"، والتعديل بيتحفظ على الجهاز.

## التشغيل محلي
```
python3 -m http.server 8000
```
وافتح http://localhost:8000

## النشر
GitHub Actions بينشر على GitHub Pages مع كل push على `main` (`.github/workflows/pages.yml`).
لازم تفعّل Pages مرة واحدة: Settings → Pages → Source = GitHub Actions.

## المكتبات
- Three.js r149 (`lib/three.min.js`، MIT)
- OrbitControls من أمثلة Three.js، متحوّل لـ script عادي (`lib/orbit.js`)
- Leaflet 1.9.4 (`lib/leaflet/`، BSD-2)
- خرائط: OpenStreetMap وEsri World Imagery

## Android APK
`.github/workflows/android.yml` بيغلّف الـ app بـ Capacitor ويبني APK مع كل تعديل على ملفات الـ app، وبينشره كـ Release.
آخر نسخة: https://github.com/aeldeghidi-collab/saudi-testfit/releases/latest/download/saudi-testfit.apk

- الـ APK متوقع بـ debug key. علشان Google Play محتاجين release keystore في GitHub Secrets.
- لو التحديث رفض يتسطب فوق النسخة القديمة، امسح القديمة الأول.
