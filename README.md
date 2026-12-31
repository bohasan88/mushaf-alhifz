# مصحف الحفظ

تطبيق ويب للقرآن الكريم يساعد على الحفظ: صفحات المصحف، تلاوة كاملة بصوت خالد الجهيم مع تظليل الآية المقروءة، تكرار الآيات بالعدد أو بلا توقف، أوامر صوتية، وثمانية تفاسير.

المصادر مكتوبة داخل التطبيق في صفحة الإعدادات.

## النسخ التلقائي / Automatic backup

`auto.js` يحفظ بيانات التطبيق مشفّرة في gist سري بحساب صاحبها ويرجعها على جهاز جديد. لا تشيله مع أي تحديث.
Keep it in every update: `auto.js` must load before `app.js` with `data-app="mushaf" data-key="mushafi2"`, and stay in the `sw.js` list with its hash. Settings show its state in `<div data-autobk></div>`. The same code is used by su3rati, tamreeni and mushaf-alhifz.
