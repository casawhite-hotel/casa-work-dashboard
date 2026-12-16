const P = (en, ar) => ({en, ar});
const DATA = {
  title: 'Casa White // Casa Cook',
  fact: P('Sunday 13 December 2026', 'الأحد ١٣ ديسمبر ٢٠٢٦'),
  intro: P('The whole programme on one page: what is done, what is still open, what comes next, the weekly target, and the day.',
           'البرنامج كله فى صفحة واحدة: اللى خلص، اللى لسه مفتوح، اللى جاى، تارجت الأسبوع، ويومك.'),

  todayLabel: P('Today', 'النهاردة'),
  todayDone: [
    [P('The weekly comp set', 'الكمب سيت الأسبوعى'),
     P('Sent this morning at 9:16: the workbook, a chart and a two-slide deck. We sit at 170, 162 and 162 USD, which is 8 percent above the market median at 30 days, 13 percent at 60 and level at 90. This is the weekly baseline for the daily refresh',
       'اتبعت الصبح ٩:١٦: الشيت والشارت وديك من شريحتين. إحنا على ١٧٠ و١٦٢ و١٦٢ دولار، يعنى ٨ فى المية فوق ميديان السوق على ٣٠ يوم، و١٣ على ٦٠، ومتساويين على ٩٠. ده أساس الأسبوع للنسخة اليومية')],
    [P('The course as a deck', 'الكورس كديك'),
     P('Casa_White_Ecom_Course_EN as a PDF and as PowerPoint', 'Casa_White_Ecom_Course_EN PDF وباوربوينت')],
  ],
  todayOpen: [
    [P('Nothing else is due today', 'مفيش حاجة تانية مستحقة النهاردة'),
     P('The daily market and comp set refresh is not built yet. The weekly run is what we have',
       'التحديث اليومى للسوق والكمب سيت لسه ما اتبناش. اللى عندنا هو الرن الأسبوعى')]
  ],

  tasksLabel: P('To do', 'المهام'),
  tasksTitle: P('Your tasks', 'مهامك'),
  tasksIntro: P('Tick a task when it is off your desk. The tick is saved in this browser, so it is still there tomorrow.',
                'علّم على المهمة لما تخلصها. التاك بيتحفظ فى المتصفح ده، فبيفضل موجود بكرة.'),
  tasks: [
    ['t1', P('Set up the daily market and comp set refresh', 'ظبط التحديث اليومى للسوق والكمب سيت'),
      P('The weekly run is delivered; a daily one is not built yet',
        'الرن الأسبوعى بيتسلم؛ لكن اليومى لسه ما اتبناش')],
    ['t2', P('Send the extranet report', 'ابعت تقرير الإكسترانت'),
      P('Bookings by country and by month, from Booking and Agoda', 'الحجوزات بالسوق وبالشهر، من Booking وAgoda')],
    ['t3', P('Get the meeting-room capacity and group rates', 'هات سعة القاعة وأسعار الجروبات'),
      P('Then the first MICE call', 'وبعدها أول مكالمة MICE')],
    ['t4', P('Approve the channel meetings', 'وافق على اجتماعات القنوات'),
      P('Which companies, online or visits, and which days', 'أنهى شركات، أونلاين ولا زيارات، وأنهى أيام')],
    ['t5', P('Start the corporate visits', 'ابدأ زيارات الشركات'),
      P('Events, telecom and banks first, from the visit plan', 'الإيفنتس والتليكوم والبنوك الأول، من خطة الزيارات')],
    ['t6', P('Check the channel manager', 'راجع الـchannel manager'),
      P('Expedia city, the Hotels.com duplicate, the 16 live channels to confirm', 'مدينة Expedia، تكرار Hotels.com، والـ١٦ قناة اللى محتاجين تأكيد')],
    ['t7', P('Decide on a booking engine', 'قرر البوكينج إنجن'),
      P('Without it, metasearch and Google Hotel Ads cannot list us', 'من غيره، الميتاسيرش وGoogle Hotel Ads مش هيقدروا يعرضونا')],
    ['t8', P('Chase the GIATA ID', 'تابع الـGIATA ID'),
      P('Travelwise is waiting on it', 'Travelwise مستنيينه')],
    ['t9', P('Give me the ADR and average stay', 'ابعتى الـADR ومتوسط الإقامة'),
      P('Then the weekly bookings target becomes real', 'والتارجت الأسبوعى يبقى حقيقى')],
    ['t10', P('Pick where the Egypt channels start', 'اختار نبدأ منين فى قنوات مصر'),
      P('Hotel only, or chalets too', 'الفندق بس ولا الشاليهات كمان')]
  ],
  taskFiles: { t1: 4, t2: 0, t3: 7, t4: 6, t5: 5, t6: 3, t7: 3, t8: 3, t9: 4, t10: 2 },
  openOf: P('open of', 'مفتوحين من'),
  allDone: P('All done', 'كله خلص'),

  daysLabel: P('A tick for each day', 'تاك لكل يوم'),
  daysIntro: P('This working week. Tick a day when its work is done.', 'أسبوع الشغل ده. علّم على اليوم لما شغله يخلص.'),
  days: [
    ['d1', P('Sun 13 Dec','الأحد ١٣ ديسمبر'), P('Target check; the comp set went out at 9:16 this morning','مراجعة التارجت؛ والكمب سيت اتبعت ٩:١٦ الصبح')],
    ['d2', P('Mon 14 Dec','الاتنين ١٤ ديسمبر'), P('Visits, one area','زيارات، منطقة واحدة')],
    ['d3', P('Tue 15 Dec','التلات ١٥ ديسمبر'), P('Visits, and channel follow-ups','زيارات، ومتابعة القنوات')],
    ['d4', P('Wed 16 Dec','الأربع ١٦ ديسمبر'), P('Visits, one area','زيارات، منطقة واحدة')],
    ['d5', P('Thu 17 Dec','الخميس ١٧ ديسمبر'), P('Visits, and the week in the trackers','زيارات، والأسبوع فى الشيتات')]
  ],

  targetLabel: P('Sample scenarios, not your approved target', 'سيناريوهات للمثال، مش تارجت معتمد'),
  targetTitle: P('The weekly target', 'تارجت الأسبوع'),
  targetFacts: [
    [P('This week, sample','الأسبوع ده، للمثال'), P('52 bookings in a low-season week','٥٢ حجز فى أسبوع لو')],
    [P('The year','السنة'), P('52.5M from OTAs, about 3,628 bookings over the eight months you named','٥٢.٥ مليون من الـOTAs، حوالى ٣٦٢٨ حجز على التمانية شهور اللى قلت عليهم')],
    [P('My arithmetic','حسابى'), P('52.5M divided by 4,823 EGP a night, our public December rate, and by 3 nights a stay, then split by the season weights','٥٢.٥ مليون مقسومة على ٤٨٢٣ جنيه فى الليلة، سعرنا العلنى فى ديسمبر، وعلى ٣ ليالٍ للإقامة، وبعدين متقسمة بأوزان المواسم')],
    [P('Currency','العملة'), P('I work in EGP','بشتغل بالجنيه')]
  ],
  targetRows: [
    [P('Low weeks: April, May, October, November','أسابيع اللو: أبريل ومايو وأكتوبر ونوفمبر'), '52'],
    [P('Mid weeks: June','أسابيع الميد: يونيو'), '105'],
    [P('High weeks: July and September','أسابيع الهاى: يوليو وسبتمبر'), '157'],
    [P('Peak weeks: August','أسابيع البيك: أغسطس'), '209']
  ],
  targetCaption: P('Sample scenarios, not your approved target and not actual bookings. They are 52.5M divided by 4,823 EGP a night, our public December rate, and by 3 nights a stay, split by the season weights. Real progress needs the actual bookings from your extranet.',
                    'سيناريوهات للمثال، مش تارجت معتمد ولا حجوزات فعلية. هى ٥٢.٥ مليون مقسومة على ٤٨٢٣ جنيه فى الليلة، سعرنا العلنى فى ديسمبر، وعلى ٣ ليالى إقامة، متقسمة بأوزان المواسم. التقدم الحقيقى محتاج حجوزات الإكسترانت الفعلية.'),
  calcLabel: P('Bookings so far this week','حجوزات الأسبوع لحد دلوقتى'),
  calcHint: P('Type this week\u2019s bookings to see where you stand.','اكتب حجوزات الأسبوع عشان تشوف انت فين.'),
  calcOf: P('of','من'),
  calcPct: P('percent','فى المية'),
  calcToGo: P('to go','فاضل'),
  calcOver: P('over the target','زيادة عن التارجت'),
  checkTitle: P('The check','المراجعة'),
  checkBody: P('At the end of each week, the bookings count from the extranet against that week\u2019s number. The count is still waiting on you.',
                'آخر كل أسبوع، عدد الحجوزات من الإكسترانت مقابل رقم الأسبوع. العدد لسه مستنى منك.'),

  trackerLabel: P('Week by week','أسبوع بأسبوع'),
  trackerTitle: P('The tracker','المتابعة'),
  trackerIntro: P('The target beside each week, so you can see where you stand.', 'التارجت جنب كل أسبوع، عشان تشوف انت فين.'),
  weeks: [
    [P('Week of Sun 13 Dec','أسبوع الأحد ١٣ ديسمبر'), P('Sample target 52 bookings, a low-season week','تارجت للمثال ٥٢ حجز، أسبوع لو')],
    [P('Week of Sun 20 Dec','أسبوع الأحد ٢٠ ديسمبر'), P('Sample target 52 bookings, a low-season week','تارجت للمثال ٥٢ حجز، أسبوع لو')],
    [P('Week of Sun 27 Dec','أسبوع الأحد ٢٧ ديسمبر'), P('Sample target 52 bookings, a low-season week','تارجت للمثال ٥٢ حجز، أسبوع لو')],
    [P('Week of Sun 3 Jan','أسبوع الأحد ٣ يناير'), P('Sample target 52 bookings, a low-season week','تارجت للمثال ٥٢ حجز، أسبوع لو')]
  ],

  doneLabel: P('All the work','الشغل كله'),
  doneTitle: P('Done','خلص'),
  done: [
    [P('All online channels','كل القنوات الأونلاين'), P('62 channels in one master sheet, with a four-phase plan','٦٢ قناة فى شيت واحد، ومعاهم خطة على ٤ مراحل')],
    [P('Where we are live','إحنا فين دلوقتى'), P('29 channels live, 16 need a channel-manager check, 4 absent: Kayak, Skyscanner, Priceline, Airbnb','٢٩ قناة شغالة، ١٦ محتاجة تأكيد من الـchannel manager، و٤ مش موجودين: Kayak وSkyscanner وPriceline وAirbnb')],
    [P('Egypt channels','قنوات مصر'), P('33 channels operating in Egypt, each with its source link','٣٣ قناة شغالة فى مصر، كل واحدة بلينك المصدر')],
    [P('Platform presence','وجودنا على المنصات'), P('Listed on 24 of the 41 platforms checked','موجودين على ٢٤ من ٤١ منصة اتفحصت')],
    [P('Comp set, first run','الكمب سيت، أول مرة'), P('15 hotels around us at 30, 60 and 90 days, a chart page and a table page, sent 9 Dec. This run is the baseline for a daily refresh','١٥ فندق حوالينا على ٣٠ و٦٠ و٩٠ يوم، صفحة شارت وصفحة جدول، اتبعت ٩ ديسمبر. الرن ده هو الأساس لنسخة يومية')],
    [P('Corporate targets','الشركات المستهدفة'), P('289 companies by sector: events 74, plus telecom, pharma and banks, with a documented coast history for 21','٢٨٩ شركة بالقطاع: إيفنتس ٧٤، ومعاهم تليكوم وفارما وبنوك، و٢١ منهم ليهم تاريخ موثّق على الساحل')],
    [P('Visit plan','خطة الزيارات'), P('264 visits over 39 days, one area a day, up to 8 a day, starting 6 Dec','٢٦٤ زيارة على ٣٩ يوم، منطقة واحدة كل يوم، ٨ زيارات بحد أقصى، بداية من ٦ ديسمبر')],
    [P('Corporate and MICE channels','قنوات الكوربوريت والـMICE'), P('29 channels ranked, with a call sheet: opener, three questions, the offer, the follow-up','٢٩ قناة مرتبة، ومعاها ورقة مكالمة: الافتتاحية، ٣ أسئلة، العرض، المتابعة')],
    [P('Direct inquiry form','فورم الحجز المباشر'), P('Live on the website with promo codes CEO@2027 at 20%, TA@2027 at 10% and Early-bird at 20%','شغال على الويب سايت بكودات CEO@2027 بـ٢٠٪ وTA@2027 بـ١٠٪ وEarly-bird بـ٢٠٪')],
    [P('The website','الويب سايت'), P('An installable web app with rooms, dining, leisure, location and contact, and the inquiry form that opens WhatsApp','ويب آب بتتثبت على الموبايل، فيها الأوض والديننج والأنشطة والموقع والتواصل، وفورم الاستفسار اللى بيفتح واتساب')],
    [P('Casa White 2027 sales','مبيعات كازا وايت ٢٠٢٧'), P('Your 16-sheet sales strategy template, and the daily, weekly and monthly plan behind the OTA target','قالب استراتيجية المبيعات بتاعك ١٦ شيت، وخطة يومية وأسبوعية وشهرية ورا تارجت الـOTA')],
    [P('Casa Cook 2027 strategy','استراتيجية كازا كوك ٢٠٢٧'), P('The same 16 sheets as your Casa White template, filled from the 2027 budget file','نفس الـ١٦ شيت بتوع قالب كازا وايت، متعبّية من ملف ميزانية ٢٠٢٧')],
    [P('GTM, 8 to 9 January','GTM، ٨ و٩ يناير'), P('A free Travel Trade Pass confirmed in your name, Hilton Grand Nile','تذكرة Trade Pass مجانية مؤكدة باسمك، هيلتون جراند نايل')]
  ],

  progressLabel: P('Still open','لسه مفتوح'),
  progressTitle: P('In progress','شغال دلوقتى'),
  progress: [
    [P('Source markets','أسواق المصدر'), P('Ten markets ranked on public Egypt and Red Sea 2025 data, kept as a market study. The real ranking needs our own bookings by country','١٠ أسواق مرتبة على بيانات علنية لمصر والبحر الأحمر ٢٠٢٥، كدراسة سوق. الترتيب الحقيقى محتاج حجوزاتنا بالسوق')],
    [P('Channel-manager check','مراجعة الـchannel manager'), P('16 live channels need confirming there. Expedia still lists us under Alexandria and Hotels.com carries a duplicate listing','١٦ قناة شغالة محتاجة تأكيد هناك. Expedia لسه كاتبانا تحت اسكندرية، وHotels.com عنده تكرار للفندق')],
    [P('Rate comparison','مقارنة الأسعار'), P('Booking about 91 USD and Expedia about 283 USD for the same night. Not a real gap until the room, plan, cancellation and tax match, so check the channel manager before changing any rate','Booking حوالى ٩١ دولار وExpedia حوالى ٢٨٣ دولار لنفس الليلة. مش فرق حقيقى لحد ما الأوضة والخطة والإلغاء والضريبة يتطابقوا، فشوف الـchannel manager قبل ما تغيّر أى سعر')]
  ],

  gapsTitle: P('Not started','ما بدأش'),
  gaps: [
    [P('No company has been contacted','مفيش شركة اتكلمت'), P('All 289 corporate targets are untouched. The visit plan exists, the visits have not happened','الـ٢٨٩ شركة كلهم زى ما هما. خطة الزيارات موجودة، والزيارات لسه ما حصلتش')],
    [P('No first MICE call yet','مفيش أول مكالمة MICE'), P('The call sheet and the opener are ready; nobody has been called','ورقة المكالمة والافتتاحية جاهزين؛ محدش اتكلم')],
    [P('The daily refresh is not built','التحديث اليومى ما اتبناش'), P('The weekly comp set is delivered; a daily market and comp set run is not','الكمب سيت الأسبوعى بيتسلم؛ لكن مفيش رن يومى للسوق والكمب سيت')],
    [P('No booking engine','مفيش بوكينج إنجن'), P('Inquiries go to WhatsApp, so metasearch and Google Hotel Ads cannot list us','الاستفسارات بتروح واتساب، فالميتاسيرش وGoogle Hotel Ads مش هيقدروا يعرضونا')],
    [P('Absent from four platforms','مش موجودين على ٤ منصات'), P('Kayak, Skyscanner, Priceline and Airbnb','Kayak وSkyscanner وPriceline وAirbnb')],
    [P('289 companies, not 500','٢٨٩ شركة، مش ٥٠٠'), P('You asked for 500. Sourced data reached 289','انت طلبت ٥٠٠. البيانات الموثقة وصلت ٢٨٩')],
    [P('No actuals for the target','مفيش أرقام فعلية للتارجت'), P('The weekly check needs the extranet numbers','المراجعة الأسبوعية محتاجة أرقام الإكسترانت')]
  ],

  weekLabel: P('The week','الأسبوع'),
  weekTitle: P('The schedule','السكادول'),
  anchors: [
    [P('Sunday morning','صبح الأحد'), P('The comp set, and the week\u2019s target check','الكمب سيت، ومراجعة تارجت الأسبوع')],
    [P('Sunday to Thursday','من الأحد للخميس'), P('Corporate visits, one area a day, up to 8','زيارات الشركات، منطقة واحدة كل يوم، ٨ بحد أقصى')],
    [P('Thursday','الخميس'), P('Close the week in the channel and visit trackers','اقفل الأسبوع فى شيتات القنوات والزيارات')],
    [P('Friday and Saturday','الجمعة والسبت'), P('Weekend','ويك إند')]
  ],
  eventsTitle: P('Upcoming events','أحداث جاية'),
  events: [
    [P('8 and 9 January 2027','٨ و٩ يناير ٢٠٢٧'), P('GTM Global Tourism Market, Hilton Grand Nile. Registered on the free Travel Trade Pass','GTM، هيلتون جراند نايل. مسجل بتذكرة Trade Pass مجانية')],
    [P('12 January 2027','١٢ يناير ٢٠٢٧'), P('HSMAI POWER-UP. Declined on 7 December as too expensive, not attending','HSMAI POWER-UP. اعتذرت عنه ٧ ديسمبر لأنه غالى، مش هحضر')]
  ],
  slotsTitle: P('My suggested day','اليوم المقترح'),
  slotsNote: P('This is my guess at a day that fits the work. Tell me your real hours and I fix it.','ده تخمينى ليوم يمشى مع الشغل. قولى مواعيدك الحقيقية وأنا أظبطه.'),
  slots: [
    [P('9:00','٩ الصبح'), P('Extranet and bookings check','الإكسترانت والحجوزات')],
    [P('10:00','١٠ الصبح'), P('Channels and partner follow-ups','متابعة القنوات والشركاء')],
    [P('12:00','١٢ الضهر'), P('Content: episodes, deck, website','كونتنت: حلقات، ديك، ويب سايت')],
    [P('15:00','٣ العصر'), P('Visits or calls','زيارات أو مكالمات')],
    [P('18:00','٦ المغرب'), P('Update this page','حدّث الصفحة دى')]
  ],

  filesLabel: P('Your files','ملفاتك'),
  filesTitle: P('The sheets','الشيتات'),
  files: [
    [P('All online channels, 62','كل القنوات الأونلاين، ٦٢'), 'https://docs.google.com/spreadsheets/d/1u3vP7jJolKDjZver2wqPzEReZood-TQC/edit?usp=drivesdk'],
    [P('Channels live now, 29','القنوات الشغالة دلوقتى، ٢٩'), 'https://docs.google.com/spreadsheets/d/1cf9_Kc22lez_T5RYOLUNeYvc_WyU8MmE/edit?usp=drivesdk'],
    [P('Egypt channels, 33','قنوات مصر، ٣٣'), 'https://docs.google.com/spreadsheets/d/1_pQIpUO1izqYvz8ZhMdC9sZJER_QrNwp/edit?usp=drivesdk'],
    [P('Platform presence','وجودنا على المنصات'), 'https://docs.google.com/spreadsheets/d/1gjZrjw5p9LlVazNgds1IYDaR1bibRkn2/edit?usp=drivesdk'],
    [P('Comp set, 9 Dec','الكمب سيت، ٩ ديسمبر'), 'https://docs.google.com/spreadsheets/d/1cT3rAVzODMnJB-amCabi2JutiauJ4tNM/edit?usp=drivesdk'],
    [P('Corporate targets, 289','الشركات المستهدفة، ٢٨٩'), 'https://docs.google.com/spreadsheets/d/1aqNd_Ci0LjY9aqy7K1AhXAe8HwTTdQ76/edit?usp=drivesdk'],
    [P('Corporate and MICE channels, 29','قنوات الكوربوريت والـMICE، ٢٩'), 'https://docs.google.com/spreadsheets/d/150XvQ0-cNeQxnqCP0VsC3zKQ-iXrOi10/edit?usp=drivesdk'],
    [P('MICE call sheet','ورقة مكالمة الـMICE'), 'https://docs.google.com/spreadsheets/d/1673m46fPPvgubKpvLqMuZVthwEDZ0Qdr/edit?usp=drivesdk'],
    [P('Casa Cook 2027 strategy','استراتيجية كازا كوك ٢٠٢٧'), 'https://docs.google.com/spreadsheets/d/1RRPfOG-bRGr8aNbObMl_-Gh8Ez6j6MSd/edit?usp=drivesdk'],
    [P('The hotel website','ويب سايت الفندق'), 'https://casawhite-hotel.github.io/']
  ],
  filesNote: P('The sheets open in your own Drive, so you need to be signed in as yourself.','الشيتات بتفتح فى الدرايف بتاعك، فمحتاج تكون داخل بحسابك.'),
  marketLabel: P('Market', 'السوق'),
  marketTitle: P('Market and comp set', 'السوق والكمب سيت'),
  marketIntro: P('Where we sit against the hotels around us, and what the market study can say today.',
                  'إحنا فين مقابل الفنادق اللى حوالينا، ودراسة السوق بتقول ايه النهاردة.'),
  compRows: [
    [P('The weekly run', 'الرن الأسبوعى'), P('Delivered this morning at 9:16: the workbook, a chart and a two-slide deck', 'اتبعت الصبح ٩:١٦: الشيت والشارت وديك من شريحتين')],
    [P('Hotels in the set', 'الفنادق فى الكمب سيت'), P('15 around us, 9 with a public rate now that TIME Marina is on Booking', '١٥ حوالينا، ٩ منهم ليهم سعر علنى بعد ما TIME Marina ظهرت على Booking')],
    [P('Our rate', 'سعرنا'), P('170, 162 and 162 USD at 30, 60 and 90 days', '١٧٠ و١٦٢ و١٦٢ دولار على ٣٠ و٦٠ و٩٠ يوم')],
    [P('Our position', 'موقعنا'), P('8 percent above the market median at 30 days, 13 at 60, level at 90', '٨ فى المية فوق ميديان السوق على ٣٠ يوم، و١٣ على ٦٠، ومتساويين على ٩٠')],
    [P('New this week', 'الجديد الأسبوع ده'), P('TIME Marina North Coast now on Booking at 92.5 USD, 1 km away; Aura at 90 days fell to 102', 'TIME Marina North Coast بقى على Booking بـ٩٢.٥ دولار، على بعد ١ كم؛ وAura على ٩٠ يوم نزل لـ١٠٢')]
  ],
  studyTitle: P('The market study', 'دراسة السوق'),
  studyRows: [
    [P('Source markets', 'أسواق المصدر'), P('Ten markets ranked on public Egypt and Red Sea 2025 data', '١٠ أسواق مرتبة على بيانات علنية لمصر والبحر الأحمر ٢٠٢٥')],
    [P('What is missing', 'الناقص'), P('Our own bookings by country, from the extranet. Without it the ranking stays my estimate', 'حجوزاتنا بالسوق، من الإكسترانت. من غيره الترتيب يفضل تقديرى')],
    [P('The daily refresh', 'التحديث اليومى'), P('Not built yet. The weekly run is what we have', 'ما اتبناش لسه. اللى عندنا هو الرن الأسبوعى')]
  ],
  marketNote: P('The comp set reads public rates only. Other platforms often show prices before tax and without the room basis, so they stay out of the median.',
                 'الكمب سيت بيقرا الأسعار العلنية بس. المنصات التانية غالباً بتعرض السعر قبل الضريبة ومن غير أساس الأوضة، فبتفضل برة الميديان.'),

  chartTitle: P('Ours against the market', 'إحنا مقابل السوق'),
  chartSub: P('US dollars a night, the same room basis, public rates', 'دولار فى الليلة، نفس أساس الأوضة، أسعار علنية'),
  legendOurs: P('Ours', 'إحنا'),
  legendMedian: P('Market median', 'ميديان السوق'),
  windows: [P('30 days','٣٠ يوم'), P('60 days','٦٠ يوم'), P('90 days','٩٠ يوم')],
  ours: [170, 162, 162],
  median: [157, 144, 162],
  positionTitle: P('Our position against the median', 'موقعنا مقابل الميديان'),
  positionNote: P('Above the line means we are dearer than the middle of the market.', 'فوق الخط يعنى إحنا أغلى من نص السوق.'),
  hotelsTitle: P('The hotels in the set', 'الفنادق فى الكمب سيت'),
  hotelsNote: P('Public rates in US dollars a night at 30, 60 and 90 days, cheapest first, from the 13 December workbook. Six hotels show no public rate at all; they are listed, not left out. TIME Marina is room only, so its bars are drawn but kept out of the median.',
                 'أسعار علنية بالدولار فى الليلة على ٣٠ و٦٠ و٩٠ يوم، من الأرخص للأغلى، من شيت ١٣ ديسمبر. ستة فنادق مفيش ليهم سعر علنى خالص؛ مكتوبين مش متشالين. TIME Marina روم فقط، فشرايطها موجودة بس مش داخلة فى الميديان.'),
  noRate: P('no public rate', 'مفيش سعر علنى'),
  ratesTitle: P('Fill in the rates here', 'املا الأسعار هنا'),
  ratesNote: P('Type a rate and it is saved into your Google Sheet, the "Casa White - dashboard rates" file in your Drive, and the bars above redraw from it. The sheet is the record now, so your phone and your laptop see the same numbers. If the sheet cannot be reached, the number is kept in this browser and the line under the table says so.', 'اكتب السعر وهيتحفظ فى شيت جوجل بتاعك، ملف "Casa White - dashboard rates" فى الدرايف، والشرايط فوق بتترسم منه. الشيت بقى هو السجل، فالموبايل واللابتوب بيشوفوا نفس الأرقام. لو الشيت مش متاح، الرقم بيتحفظ فى المتصفح والسطر تحت الجدول بيقول كده.'),
  hotelBars: [
    {n: P('Golden Lake Marina','جولدن ليك مارينا'), r:[71,71,71]},
    {n: P('TIME Marina North Coast','TIME Marina North Coast'), r:[92.5,92.5,130.5]},
    {n: P('Aura Resort Sidi Abd El-Rahman','أورا ريزورت سيدى عبد الرحمن'), r:[97,120,102]},
    {n: P('The G Hotel Seashell','ذا جى هوتيل سى شل'), r:[126,126,126]},
    {n: P('Rixos Premium Alamein','ريكسوس بريميوم العلمين'), r:[143.5,143.5,162]},
    {n: P('Casa White (us)','كازا وايت (إحنا)'), r:[170,162,162], us:true},
    {n: P('Address Beach Resort Marassi','أدريس بيتش ريزورت مراسى'), r:[170,170,170]},
    {n: P('Concha Beach New Alamein','كونشا بيتش العلمين الجديدة'), r:[206,null,null]},
    {n: P('My Otel North Coast','ماى أوتيل الساحل'), r:[228,228,228]},
    {n: P('Casa Cook North Coast','كازا كوك الساحل'), r:null},
    {n: P('Al Alamein Hotel','فندق العلمين'), r:null},
    {n: P('JAZ Almaza Beach Resort','جاز الماظة بيتش ريزورت'), r:null},
    {n: P('Ghazala Alamein Resort & Spa','غزالة العلمين ريزورت'), r:null},
    {n: P('Rhactus Hotel New Alamein','راكتوس العلمين الجديدة'), r:null},
    {n: P('Dayz Inn Alamein North Coast','دايز إن العلمين'), r:null}
  ],

  closing: P('Updated Sunday 13 December 2026, 13:00 Cairo time.','محدّثة الأحد ١٣ ديسمبر ٢٠٢٦، ١:٠٠ بتوقيت القاهرة.'),
  langLabel: P('Language','اللغة')
};

let lang = 'en';
let openEp = null;
try { lang = localStorage.getItem('cw-lang') || 'en'; } catch(e){}
try { const qp = new URLSearchParams(location.search).get('lang'); if (qp === 'ar' || qp === 'en') lang = qp; } catch(e){}
const t = (pair) => pair ? (lang === 'ar' ? pair.ar : pair.en) : '';
const te = (pair) => pair ? pair.en : '';
const store = {
  get(){ try { return JSON.parse(localStorage.getItem('cw-ticks') || '{}'); } catch(e){ return {}; } },
  set(o){ try { localStorage.setItem('cw-ticks', JSON.stringify(o)); } catch(e){} }
};
const rateStore = {
  get(){ try { return JSON.parse(localStorage.getItem('cw-rates') || '{}'); } catch(e){ return {}; } },
  set(o){ try { localStorage.setItem('cw-rates', JSON.stringify(o)); } catch(e){} }
};

const RATES_API = 'https://script.google.com/macros/s/AKfycbxOpfwDTZwToA1WURBUJZju9akwqhZFQFtjFzTsCEM1SYbsostmsz2Haqy_YewpRady/exec';
const RATES_TOKEN = '88b71597c8f321ada7b25d1fb3e0ba78';
const sheet = { rows: {}, daily: {}, loaded: false, status: '', pending: {} };
let targetTab = 'booking';
const hotelKey = (h) => (h && h.n) ? h.n.en : '';
function sheetValue(h, i){
  const k = hotelKey(h);
  const p = sheet.pending[k + '-' + i];
  if (p !== undefined) return (p === '' || p === null) ? null : Number(p);
  const row = sheet.rows[k];
  if (row && row[i] !== null && row[i] !== undefined && row[i] !== '') return Number(row[i]);
  return null;
}
async function sheetLoad(){
  if (!RATES_API) return;
  try {
    const r = await fetch(RATES_API + '?t=' + Date.now(), { cache: 'no-store' });
    const j = await r.json();
    if (j && j.ok) {
      if (j.rows) {
        const m = {};
        j.rows.forEach(x => { m[x.hotel] = [x.d30, x.d60, x.d90]; });
        sheet.rows = m;
      }
      if (j.daily) {
        const d = {};
        j.daily.forEach(x => { d[isoDate(x.date)] = x; });
        sheet.daily = d;
      }
      sheet.loaded = true;
      const pg = document.body.dataset.page;
      if ((pg === 'market' || pg === 'target') && !Object.keys(sheet.pending).length) render();
    }
  } catch (e) {}
}
function setRateStatus(msg){
  sheet.status = msg;
  const el = document.getElementById('rstatus');
  if (el) el.textContent = msg;
}
function isoDate(v){
  if (!v) return '';
  const str = String(v);
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const d = new Date(str);
  if (isNaN(d.getTime())) return str;
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
async function saveDaily(date, cells){
  if (!RATES_API) return;
  setRateStatus(t(P('Saving to your sheet...', 'بيتحفظ فى الشيت...')));
  try {
    const r = await fetch(RATES_API, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ token: RATES_TOKEN, type: 'daily', date: date, cells: cells })
    });
    const j = await r.json();
    if (j && j.ok) {
      const row = sheet.daily[date] || { date: date };
      Object.keys(cells).forEach(k => { row[k] = cells[k]; });
      sheet.daily[date] = row;
      const d = new Date();
      setRateStatus(t(P('Saved to your Google Sheet at ', 'اتحفظ فى شيت جوجل الساعة ')) + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2));
    } else {
      setRateStatus(t(P('The sheet did not accept it. Kept in this browser.', 'الشيت مش قبلها. اتحفظت فى المتصفح.')));
    }
  } catch (e) {
    setRateStatus(t(P('No answer from the sheet. Kept in this browser.', 'الشيت مردّش. اتحفظت فى المتصفح.')));
  }
}
async function sheetSave(hotel, vals){
  if (!RATES_API) return;
  setRateStatus(t(P('Saving to your sheet...', 'بيتحفظ فى الشيت...')));
  try {
    const r = await fetch(RATES_API, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ token: RATES_TOKEN, hotel: hotel, d30: vals[0], d60: vals[1], d90: vals[2] })
    });
    const j = await r.json();
    if (j && j.ok) {
      sheet.rows[hotel] = [vals[0], vals[1], vals[2]];
      [0,1,2].forEach(i => { delete sheet.pending[hotel + '-' + i]; });
      const d = new Date();
      const hh = ('0' + d.getHours()).slice(-2), mm = ('0' + d.getMinutes()).slice(-2);
      setRateStatus(t(P('Saved to your Google Sheet at ', 'اتحفظ فى شيت جوجل الساعة ')) + hh + ':' + mm);
      if (document.body.dataset.page === 'market') render();
    } else {
      setRateStatus(t(P('The sheet did not accept it. Kept in this browser.', 'الشيت مش قبلها. اتحفظت فى المتصفح.')));
    }
  } catch (e) {
    setRateStatus(t(P('No answer from the sheet. Kept in this browser.', 'الشيت مردّش. اتحفظت فى المتصفح.')));
  }
}

const GATE = { user: 'mina', hash: '929a130a0ce845e474a39dac23de7ac717567ee8a246771f7997ba59f9328aa6' };
function authed(){ try { return localStorage.getItem('cw-auth') === 'ok'; } catch(e){ return false; } }
async function sha256(s){
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
}
function gateView(){
  return `<div class="gate">
    <h1>${DATA.title}</h1>
    <p class="fact">${t(DATA.fact)}</p>
    <p class="caption">${t(P('This page is private. Sign in to open it.', 'الصفحة دى خاصة. سجّل الدخول تفتحها.'))}</p>
    <form id="gateform" novalidate>
      <label for="gu">${t(P('Username', 'اسم المستخدم'))}</label>
      <input id="gu" name="username" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false">
      <label for="gp">${t(P('Password', 'كلمة السر'))}</label>
      <input id="gp" name="password" type="password" autocomplete="current-password">
      <button class="btn sel" type="submit">${t(P('Sign in', 'دخول'))}</button>
      <p class="gerr" id="gerr" role="alert"></p>
    </form>
  </div>`;
}
function wireGate(){
  const f = document.getElementById('gateform');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const u = (document.getElementById('gu').value || '').trim().toLowerCase();
    const p = document.getElementById('gp').value || '';
    const err = document.getElementById('gerr');
    let ok = false;
    try { ok = (u === GATE.user) && ((await sha256(p)) === GATE.hash); } catch(e2){ ok = false; }
    if (ok) {
      try { localStorage.setItem('cw-auth', 'ok'); } catch(e3){}
      render();
    } else {
      err.textContent = t(P('That username or password is not right.', 'الاسم أو كلمة السر مش صح.'));
      document.getElementById('gp').value = '';
    }
  });
}

const COURSE_MEDIA = {
  mode: 'repo',
  base: 'media/',
  ar: [],
  en: [
    {n:1, file:'ep01.mp4', deck:'media/docs/ep/ep01.pptx', title:P('A day as E-Commerce Manager','يوم فى شغل مدير التجارة الإلكترونية')},
    {n:2, file:'ep02.mp4', deck:'media/docs/ep/ep02.pptx', title:P('Conversion is not one number','الكونفرجن مش رقم واحد')},
    {n:3, file:'ep03.mp4', deck:'media/docs/ep/ep03.pptx', title:P('One public rate','سعر علنى واحد')},
    {n:4, file:'ep04.mp4', deck:'media/docs/ep/ep04.pptx', title:P('Your OTA page','صفحتك على الأوتا')},
    {n:5, file:'ep05.mp4', deck:'media/docs/ep/ep05.pptx', title:P('Availability and restrictions','الإتاحة والشروط')},
    {n:6, file:'ep06.mp4', deck:'media/docs/ep/ep06.pptx', title:P('Who to contract with','تتعاقد مع مين')},
    {n:7, file:'ep07.mp4', deck:'media/docs/ep/ep07.pptx', title:P('Before you sign','قبل ما توقّع')},
    {n:8, file:'ep08.mp4', deck:'media/docs/ep/ep08.pptx', title:P('Bed banks','البد بانكس')},
    {n:9, file:'ep09.mp4', deck:'media/docs/ep/ep09.pptx', title:P('The true cost of a channel','التكلفة الحقيقية للقناة')},
    {n:10, file:'ep10.mp4', deck:'media/docs/ep/ep10.pptx', title:P('A five-number weekly report','تقرير أسبوعى بخمس أرقام')}
  ],
  docs: [
    {title:P('Course PDF, English, 74 pages','PDF الكورس، إنجليزى، ٧٤ صفحة'), href:'media/docs/course-en.pdf', meta:'PDF \u00b7 7.2 MB'}
  ],
  deckHref: 'media/docs/deck.pptx'
};
const PAGES = [
  ['home','index.html',P('Home','الرئيسية')],
  ['overview','overview.html',P('Overview','نظرة عامة')],
  ['tasks','tasks.html',P('Today tasks','مهام النهاردة')],
  ['market','market.html',P('Comp set','الكمب سيت')],
  ['target','target.html',P('Target','التارجت')],
  ['schedule','schedule.html',P('Schedule','السكادول')],
  ['course','course.html',P('Course','الكورس')],
  ['regs','registrations.html',P('Registrations','التسجيلات')],
  ['rooms','rooms-2027.html',P('Rooms 2027','غرف ٢٠٢٧')],
  ['files','files.html',P('Files','الملفات')]
];

function navHtml(active){
  return '<nav class="sidenav" aria-label="Sections">' + PAGES.map(([id, href, label]) =>
    `<a href="${href}"${id === active ? ' aria-current="page"' : ''}>${t(label)}</a>`).join('') + '</nav>';
}
/* The cover, the hotel's front door: navy, the logo, a headline with the
   accent line, an arrival and departure pair like the hotel's own booking
   bar, and one card for each section that is actually live. */
function stayBar(){
  return `<form class="stay" id="stay" novalidate>
      <label class="stay-f"><span>${t(P('Arrival','الوصول'))}</span>
        <input type="date" id="arr" name="arrival"></label>
      <label class="stay-f"><span>${t(P('Departure','المغادرة'))}</span>
        <input type="date" id="dep" name="departure"></label>
      <label class="stay-f stay-g"><span>${t(P('Guests','الضيوف'))}</span>
        <select id="gst" name="guests">${[1,2,3,4].map(n => `<option value="${n}"${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <a class="stay-go" id="staygo" href="https://casawhite-hotel.github.io/#rooms" target="_blank" rel="noopener">${t(P('Check availability','شوف الإتاحة'))}</a>
      <p class="stay-note" id="staynote" aria-live="polite"></p>
    </form>`;
}
function wireStay(){
  const f = document.getElementById('stay');
  if (!f) return;
  const arr = document.getElementById('arr'), dep = document.getElementById('dep');
  const gst = document.getElementById('gst'), note = document.getElementById('staynote');
  const iso = (d) => d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  const today = iso(new Date());
  arr.min = today; dep.min = today;
  const update = () => {
    if (arr.value) { dep.min = arr.value; }
    if (arr.value && dep.value) {
      const n = Math.round((new Date(dep.value + 'T00:00:00') - new Date(arr.value + 'T00:00:00')) / 86400000);
      if (n > 0) {
        note.textContent = n + ' ' + t(P('nights','ليالى')) + ' \u00b7 ' + gst.value + ' ' + t(P('guests','ضيوف'));
      } else {
        note.textContent = t(P('The departure date has to be after the arrival date.','تاريخ المغادرة لازم يكون بعد الوصول.'));
      }
      return;
    }
    note.textContent = '';
  };
  [arr, dep, gst].forEach((el) => el.addEventListener('change', update));
  update();
}
function landingCards(){
  const all = store.get();
  const openTasks = DATA.tasks.filter(([k]) => !all[k]).length;
  const cards = [
    ['overview.html', P('Overview','نظرة عامة'),
      P('Today, the three numbers that matter, and the week ahead','النهاردة، التلات أرقام المهمة، والأسبوع الجاى'),
      P('Waiting on your extranet export','مستنية تصدير الإكسترانت')],
    ['tasks.html', P('Today tasks','مهام النهاردة'),
      P('Everything on the work list, with the file each one needs','كل اللى على لستة الشغل، مع ملف كل واحدة'),
      openTasks + ' ' + t(P('open','مفتوحة'))],
    ['market.html', P('Comp set','الكمب سيت'),
      P('Fifteen hotels around us, public rates at 30, 60 and 90 days','خمستاشر فندق حوالينا، أسعار علنية على ٣٠ و٦٠ و٩٠ يوم'),
      P('Median 157 / 144 / 162, ours 170 / 162 / 162','الميديان ١٥٧ / ١٤٤ / ١٦٢، إحنا ١٧٠ / ١٦٢ / ١٦٢')],
    ['target.html', P('Target','التارجت'),
      P('The weekly booking target and where we stand against it','تارجت الحجوزات الأسبوعى وإحنا فين منه'),
      P('52 bookings a week, sample','٥٢ حجز فى الأسبوع، مثال')],
    ['schedule.html', P('Schedule','السكادول'),
      P('The week, the events and a suggested day','الأسبوع، المناسبات، ويوم مقترح'),
      P('Next: GTM, 8-9 January','الجاى: GTM، ٨-٩ يناير')],
    ['course.html', P('Course','الكورس'),
      P('The E-Commerce Manager course: ten episodes, the deck and the two Arabic explainers','كورس مدير التجارة الإلكترونية: عشر حلقات، الديك، والشرحتين بالعربى'),
      P('10 episodes, a 74-slide deck','١٠ حلقات، ديك ٧٤ سلايد')],
    ['registrations.html', P('Registrations','التسجيلات'),
      P('Every inquiry sent from the rooms page, with its status','كل استفسار جاي من صفحة الغرف، وحالته'),
      P('Its own sign-in','بكلمة سر لوحدها')],
    ['rooms-2027.html', P('Rooms 2027','غرف ٢٠٢٧'),
      P('The 2027 rooms budget and the weekly run at the OTA target','ميزانية غرف ٢٠٢٧ والرن الأسبوعى على تارجت الأوتا'),
      P('Casa White and Casa Cook','كازا وايت وكازا كوك')],
    ['files.html', P('Files','الملفات'),
      P('Your sheets in Drive, one link each','شيتاتك فى الدرايف، لينك لكل واحد'),
      DATA.files.length + ' ' + t(P('files','ملفات'))]
  ];
  return cards.map(([href, title, desc, stat]) => `
        <a class="lp-card" href="${href}">
          <span class="lp-cap">${t(title)}</span>
          <p class="lp-desc">${t(desc)}</p>
          <span class="lp-stat">${typeof stat === 'string' ? stat : t(stat)}</span>
        </a>`).join('');
}
function landingView(){
  return `<div class="lp"><div class="lp-inner">
      <div class="lp-top">${sideLang()}<button class="lp-out" id="signout" type="button">${t(P('Sign out','خروج'))}</button></div>
      <div class="lp-copy">
        <img class="lp-logo" src="logo-white.png" alt="${DATA.title}">
        <h1 class="lp-h" dir="ltr"><span class="lp-l1">Casa White</span><span class="lp-l2">${t(P('Hotel work','شغل الفندق'))}</span></h1>
        <p class="lp-sub">${t(DATA.intro)}</p>
      </div>
      ${stayBar()}
      <div class="lp-cards">${landingCards()}</div>
      <footer class="lp-foot">${t(DATA.closing)}</footer>
    </div></div>`;
}
function langSwitch(){ return ''; }
function sideLang(){
  return `<div class="sidelang"><span>${t(DATA.langLabel)}</span>
    <button class="langbtn ${lang==='en'?'on':''}" data-lang="en" type="button">EN</button>
    <button class="langbtn ${lang==='ar'?'on':''}" data-lang="ar" type="button">ع</button></div>`;
}
function slot(source){
  return `<span class="slot"><span class="dash">\u2014</span><span class="src">${t(source)}</span></span>`;
}
function rows(items){
  return items.map(([n, d]) => `<div class="row"><div><span class="n">${t(n)}</span><span class="d">${t(d)}</span></div></div>`).join('');
}
function rowsVal(items){
  return items.map(([n, v]) => `<div class="row"><div><span class="n">${t(n)}</span></div><div class="v">${typeof v === 'string' ? v : t(v)}</div></div>`).join('');
}
function rowsFact(items){
  return items.map(([n, v]) => `<div class="row"><div><span class="n">${t(n)}</span></div><div class="v fv">${typeof v === 'string' ? v : t(v)}</div></div>`).join('');
}
function tickList(id, items, fileMap){
  const ticks = store.get();
  return `<ul class="list" data-group="${id}">` + items.map(([key, n, d]) => {
    const done = !!ticks[key];
    const fi = fileMap ? fileMap[key] : undefined;
    const link = (fi !== undefined && DATA.files[fi])
      ? `<a class="filelink" href="${DATA.files[fi][1]}" target="_blank" rel="noopener">${t(DATA.files[fi][0])}</a>`
      : '';
    return `<li class="${done ? 'done' : ''}" data-key="${key}">
      <button class="check" type="button" role="checkbox" aria-checked="${done}" aria-label="${t(n)}">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
      </button>
      <div><span class="n">${t(n)}</span><span class="d">${t(d)}</span>${link}</div>
    </li>`;
  }).join('') + '</ul>';
}
function openCount(all){ return DATA.tasks.filter(([k]) => !all[k]).length; }
function countLine(all){
  const total = DATA.tasks.length, open = openCount(all);
  return open === 0 ? t(DATA.allDone) : open + ' ' + t(DATA.openOf) + ' ' + total;
}
function header(){
  return `<h1>${DATA.title}</h1><p class="fact">${t(DATA.fact)}</p>`;
}

const RENDER = {
  overview(){
    const all = store.get();
    const openTasks = DATA.tasks.filter(([k]) => !all[k]).length;
    const daysDone = DATA.days.filter(([k]) => all[k]).length;
    const src = P('extranet export','تصدير الإكسترانت');
    const periods = [P('Yesterday','إمبارح'), P('This month','الشهر ده'), P('Last month','الشهر اللى فات'), P('Last 12 months','آخر ١٢ شهر')];
    const kpi = (title) => `<div class="card kpi"><span class="caps">${t(title)}</span>
      ${periods.map(pr => `<div class="krow"><span class="kname">${t(pr)}</span>${slot(src)}</div>`).join('')}</div>`;
    const dayNames = lang === 'ar' ? ['حد','اتنين','تلات','أربع','خميس','جمعة','سبت'] : ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const strip = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(2026, 11, 14 + i);
      strip.push([dayNames[d.getDay()], d.getDate()]);
    }
    const first = new Date(2026, 11, 1);
    const lead = first.getDay();
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push('<span class="calcell pad"></span>');
    for (let d = 1; d <= 31; d++) {
      const today = d === 13;
      cells.push(`<span class="calcell${today ? ' today' : ''}">${d}</span>`);
    }
    const chans = [P('Direct','مباشر'), 'Booking.com', 'Expedia', P('Other channels','قنوات تانية'), P('Total','الإجمالى')];
    return `<div class="pagehead"><span class="caps">${t(P('Overview','نظرة عامة'))}</span><h1>${t(P('Today at a glance','النهاردة فى نظرة'))}</h1></div>
      <div class="switcher">
        <div class="chips"><button class="chip on" type="button">Casa White</button><button class="chip" type="button">Casa Cook</button></div>
        <span class="stamp">${t(P('Last updated','آخر تحديث'))}: ${t(P('Sunday 13 December 2026, 13:00 Cairo','الأحد ١٣ ديسمبر ٢٠٢٦، ١:٠٠ القاهرة'))}</span>
      </div>
      <div class="cards three">${kpi(P('Revenue','الإيرادات'))}${kpi(P('Rooms booked','الغرف المحجوزة'))}${kpi(P('ADR','متوسط سعر الغرفة'))}</div>
      <p class="caption">${t(P('Those twelve numbers live in your extranet and your PMS. The dashboard has no connection to them, so the slots stay empty rather than showing a guess.','التناشر رقم دول فى الإكسترانت والـPMS بتاعك. الداشبورد مش متوصّل بيهم، فالمربعات فاضية بدل ما توريك تخمين.'))}</p>
      <div class="cards two">
        <div class="card"><span class="caps">${t(P('Open items','حاجات مفتوحة'))}</span>
          <div class="krow"><span class="kname">${t(P('Open tasks','مهام مفتوحة'))}</span><span class="kval" dir="ltr">${openTasks} / ${DATA.tasks.length}</span></div>
          <div class="krow"><span class="kname">${t(P('Days ticked','أيام متعلّمة'))}</span><span class="kval" dir="ltr">${daysDone} / ${DATA.days.length}</span></div>
          <div class="krow"><span class="kname">${t(P('Comp set refreshed','الكمب سيت اتحدّث'))}</span><span class="kval" dir="ltr">13 Dec</span></div>
          <div class="krow"><span class="kname">${t(P('Next event','أقرب مناسبة'))}</span><span class="kval">GTM, 8-9 Jan</span></div>
        </div>
        <div class="card"><span class="caps">${t(P('Alerts from the extranet','تنبيهات الإكسترانت'))}</span>
          ${[P('Push timeouts','مهلة الدفع'), P('Rate plans expiring','خطط أسعار بتنتهى'), P('Push errors','أخطاء دفع')].map(a =>
            `<div class="krow"><span class="kname">${t(a)}</span>${slot(src)}</div>`).join('')}
        </div>
      </div>
      <div class="card"><span class="caps">${t(P('The coming week','الأسبوع الجاى'))}</span>
        <div class="strip">${strip.map(([dn, dd]) => `<div class="daycell"><span class="dname">${dn}</span><span class="dnum">${dd}</span>${slot(P('bookings','حجوزات'))}</div>`).join('')}</div>
      </div>
      <div class="cards two">
        <div class="card"><span class="caps">${t(P('December 2026','ديسمبر ٢٠٢٦'))}</span>
          <div class="cal">${cells.join('')}</div>
          <p class="caption">${t(P('Closed days come from the extranet calendar; nothing here is marked yet.','أيام الإغلاق بتيجى من كالندر الإكسترانت؛ مفيش يوم متعلّم لسه.'))}</p>
        </div>
        <div class="card"><span class="caps">${t(P('Bookings by channel','الحجوزات بالقناة'))}</span>
          <div class="chips small">${['Today','Yesterday','7 days','30 days'].map((x, i) => `<button class="chip${i === 3 ? ' on' : ''}" type="button">${x}</button>`).join('')}</div>
          ${chans.map(c => `<div class="krow"><span class="kname">${typeof c === 'string' ? c : t(c)}</span>${slot(src)}</div>`).join('')}
        </div>
      </div>
      <footer>${t(DATA.closing)}</footer>`;
  },
  course(){
    const players = (list, folder) => list.map(ep => {
      let inner = '';
      if (openEp === ep.n) {
        if (COURSE_MEDIA.mode === 'repo' && ep.file) {
          const poster = COURSE_MEDIA.base + 'posters/' + folder + '/' + String(ep.file).replace(/\.mp4$/, '.jpg');
          inner = `<video class="player" controls autoplay preload="metadata" poster="${poster}" src="${COURSE_MEDIA.base}${folder}/${ep.file}"></video>`;
        } else if (COURSE_MEDIA.mode === 'drive' && ep.id) {
          inner = `<iframe class="player" src="https://drive.google.com/file/d/${ep.id}/preview" allow="autoplay; fullscreen" title="${te(ep.title)}"></iframe>`;
        } else {
          inner = slot(P('player waiting for the file','المشغّل مستنى الملف'));
        }
      }
      const deck = ep.deck ? `<a class="epdeck" href="${ep.deck}" download title="${te(P('This episode as PowerPoint','الحلقة دى باور بوينت'))}">PPTX</a>` : '';
      return `<div class="eprow${openEp === ep.n ? ' open' : ''}">
        <div class="ephead">
          <button class="epbtn" type="button" data-open="${ep.n}" aria-expanded="${openEp === ep.n ? 'true' : 'false'}">
            <span class="epn" dir="ltr">${ep.n}</span>
            <span class="ept">${te(ep.title)}</span>
            <span class="epchev">${openEp === ep.n ? '\u2212' : '+'}</span>
          </button>${deck}
        </div>${inner}</div>`;
    }).join('');
    const eps = [
      P('A day as E-Commerce Manager','يوم فى شغل مدير التجارة الإلكترونية'),
      P('Conversion is not one number','الكونفرجن مش رقم واحد'),
      P('One public rate','سعر علنى واحد'),
      P('Your OTA page','صفحتك على الأوتا'),
      P('Availability and restrictions','الإتاحة والشروط'),
      P('Who to contract with','تتعاقد مع مين'),
      P('Before you sign','قبل ما توقّع'),
      P('Bed banks','البد بانكس'),
      P('The true cost of a channel','التكلفة الحقيقية للقناة'),
      P('A five-number weekly report','تقرير أسبوعى بخمس أرقام')
    ];
    return `<div class="pagehead"><span class="caps">${te(P('Course','الكورس'))}</span><h1>${te(P('The E-Commerce Manager course','كورس مدير التجارة الإلكترونية'))}</h1>
      <p class="fact">${te(P('Ten short episodes, a 74-slide deck and the course PDF.','عشر حلقات قصيرة، ديك ٧٤ سلايد، و PDF الكورس.'))}</p></div>
      ${COURSE_MEDIA.ar.length ? `<div class="card"><span class="caps">${te(P('The ten episodes, Arabic','العشر حلقات، عربى'))}</span>${players(COURSE_MEDIA.ar, 'ar')}</div>` : ''}
      ${COURSE_MEDIA.en.length ? `<div class="card"><span class="caps">${te(P('The same ten episodes, English','نفس العشر حلقات، إنجليزى'))}</span>${players(COURSE_MEDIA.en, 'en')}</div>` : ''}
      ${(!COURSE_MEDIA.ar.length && !COURSE_MEDIA.en.length) ? `<div class="card"><span class="caps">${te(P('The ten episodes','العشر حلقات'))}</span>
        <ol class="eps">${eps.map(e => `<li>${te(e)}</li>`).join('')}</ol>
        <p class="caption">${te(P('The players go here once the files are hosted.','المشغلات بتتحط هنا أول ما الملفات تتستضاف.'))}</p>
      </div>` : ''}
      <div class="cards two">
        <div class="card"><span class="caps">${te(P('The deck','الديك'))}</span>
          <p>${te(P('74 slides, editable PowerPoint, English, with a written summary under each lesson.','٧٤ سلايد، باور بوينت قابل للتعديل، إنجليزى، وتحت كل درس ملخص مكتوب.'))}</p>
          ${COURSE_MEDIA.deckHref
            ? `<div class="krow"><span class="kname"><a href="${COURSE_MEDIA.deckHref}" target="_blank" rel="noopener">${te(P('Download the deck','نزّل الديك'))}</a></span><span class="kval">PPTX</span></div>`
            : slote(P('not linked yet: the file is not in your Drive','مش متوصّل: الملف مش فى الدرايف'))}
        </div>
        <div class="card"><span class="caps">${te(P('The documents','المستندات'))}</span>
          <p>${te(P('Course PDF, 74 pages, English.','PDF الكورس ٧٤ صفحة إنجليزى.'))}</p>
          ${COURSE_MEDIA.docs.length
            ? COURSE_MEDIA.docs.map(d => `<div class="krow"><span class="kname"><a href="${d.href}" target="_blank" rel="noopener">${te(d.title)}</a></span><span class="kval">${d.meta || ''}</span></div>`).join('')
            : slote(P('not linked yet: the files are not in your Drive','مش متوصّلين: الملفات مش فى الدرايف'))}
        </div>
      </div>
      <footer>${te(DATA.closing)}</footer>`;
  },
  tasks(){
    const all = store.get();
    return header() + langSwitch() +
      `<h2>${t(DATA.tasksTitle)}</h2>
       <p class="count" id="count">${countLine(all)}</p>
       <p>${t(DATA.tasksIntro)}</p>
       ${tickList('tasks', DATA.tasks, DATA.taskFiles)}
       <h2>${t(DATA.daysLabel)}</h2>
       <p>${t(DATA.daysIntro)}</p>
       ${tickList('days', DATA.days)}
       <footer>${t(DATA.closing)}</footer>`;
  },
  target(){
    const SEASON = { low: [4,5,10,11], mid: [6], high: [7,9], peak: [8] };
    const TARGETS = { low: null, mid: null, high: null, peak: null };
    const periodNames = {
      low: P('low season','موسم منخفض'),
      mid: P('mid season','موسم متوسط'),
      high: P('high season','موسم عالى'),
      peak: P('peak season','موسم الذروة')
    };
    const today = new Date();
    const monthNow = today.getMonth() + 1;
    let period = null;
    Object.keys(SEASON).forEach(k => { if (SEASON[k].indexOf(monthNow) >= 0) period = k; });
    const TGT = period ? TARGETS[period] : null;
    const wdNames = lang === 'ar'
      ? ['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت']
      : ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const monNames = lang === 'ar'
      ? ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']
      : ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const num = (v) => (v === '' || v === null || v === undefined || isNaN(Number(v))) ? 0 : Number(v);
    const chans = [
      ['booking', 'Booking.com', 'Booking.com', 'bookingRN', 'bookingRev'],
      ['expedia', 'Expedia', 'Expedia', 'expediaRN', 'expediaRev'],
      ['others', P('Other channels','قنوات تانية'), 'Other channels', 'othersRN', 'othersRev']
    ];
    const cur = chans.filter(c => c[0] === targetTab)[0] || chans[0];
    const weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
    const dayList = [];
    for (let i = 0; i < 7; i++) dayList.push(new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i));
    const rowOf = (d) => sheet.daily[iso(d)] || {};
    let rnTotal = 0, revTotal = 0, canRnTotal = 0, canRevTotal = 0;
    const perChan = {};
    chans.forEach(c => {
      let rn = 0, rev = 0;
      dayList.forEach(d => { const r = rowOf(d); rn += num(r[c[3]]); rev += num(r[c[4]]); });
      perChan[c[0]] = { rn: rn, rev: rev };
      rnTotal += rn; revTotal += rev;
    });
    dayList.forEach(d => { const r = rowOf(d); canRnTotal += num(r.cancelRN); canRevTotal += num(r.cancelRev); });
    const netRn = rnTotal - canRnTotal;
    const netRev = revTotal - canRevTotal;
    const left = TGT === null ? null : TGT - netRn;
    const pct = TGT ? Math.max(0, Math.min(100, Math.round(netRn / TGT * 100))) : 0;
    const tabs = chans.map(c => `<button class="chip${c[0] === targetTab ? ' on' : ''}" type="button" data-tab="${c[0]}">${typeof c[1] === 'string' ? c[1] : t(c[1])}</button>`).join('');
    const cellInput = (d, field, val) => `<td><input class="din" inputmode="numeric" data-d="${iso(d)}" data-f="${field}" value="${val === '' || val === null || val === undefined ? '' : val}"></td>`;
    const logRows = dayList.map(d => {
      const r = rowOf(d);
      const isToday = iso(d) === iso(today);
      return `<tr${isToday ? ' class="todayrow"' : ''}>
        <th><span class="ddate" dir="ltr">${d.getDate()} ${monNames[d.getMonth()]}</span><span class="dwd">${wdNames[d.getDay()]}</span></th>
        ${cellInput(d, cur[3], r[cur[3]])}
        ${cellInput(d, cur[4], r[cur[4]])}
        ${cellInput(d, 'cancelRN', r.cancelRN)}
        ${cellInput(d, 'cancelRev', r.cancelRev)}
      </tr>`;
    }).join('');
    const weekLabel = t(P('Week of','أسبوع')) + ' ' + weekStart.getDate() + ' ' + monNames[weekStart.getMonth()];
    return `<div class="pagehead"><span class="caps">${t(P('Target','التارجت'))}</span><h1>${t(P('The week against the target','الأسبوع مقابل التارجت'))}</h1></div>
      <div class="card countdown">
        <span class="caps">${t(P('This week','الأسبوع ده'))}: ${dayList[0].getDate()} ${monNames[dayList[0].getMonth()]} \u2013 ${dayList[6].getDate()} ${monNames[dayList[6].getMonth()]}</span>
        <div class="bigline"><span class="bignum" dir="ltr">${netRn}</span><span class="bigof">${TGT === null ? t(P('booked','محجوز')) : (t(P('of','من')) + ' <span dir="ltr">' + TGT + '</span>')}</span></div>
        ${TGT === null ? '' : `<div class="pbar"><i id="fill" style="width:${pct}%"></i></div>`}
        <p class="pos" id="pos">${TGT === null
          ? (period ? (t(P('The','تارجت')) + ' ' + t(periodNames[period]) + ' ' + t(P('target is not set yet','لسه متحددش'))) : t(P('This month is not in the season calendar you gave me','الشهر ده مش فى كالندر المواسم اللى بعتّه')))
          : (left > 0 ? (left + ' ' + t(P('still to go','فاضل'))) : (Math.abs(left) + ' ' + t(P('over the target','فوق التارجت'))))}</p>
        <p class="caption">${t(P('Net of cancellations. The target follows your season calendar: low in April, May, October and November; mid in June; high in July and September; peak in August.','بعد خصم الإلغاءات. التارجت بيتبع كالندر المواسم: منخفض فى أبريل ومايو وأكتوبر ونوفمبر؛ متوسط فى يونيو؛ عالى فى يوليو وسبتمبر؛ ذروة فى أغسطس.'))}</p>
        ${TGT === null ? `<p class="caption">${t(P('Send me the four bookings targets and the period this month belongs to, and the countdown starts working here.','ابعتلى الأربع تارجتات وفترة الشهر ده، والعداد يشتغل هنا.'))}</p>` : ''}
      </div>
      <div class="card">
        <span class="caps">${t(P('By channel','بالقناة'))}</span>
        <div class="chips">${tabs}</div>
        <div class="krow"><span class="kname">${t(P('Room nights','ليالى الغرف'))}</span><span class="kval" dir="ltr">${perChan[cur[0]].rn}</span></div>
        <div class="krow"><span class="kname">${t(P('Revenue','الإيرادات'))}</span><span class="kval" dir="ltr">${perChan[cur[0]].rev.toLocaleString()}</span></div>
        <div class="krow"><span class="kname">${t(P('Cancelled room nights','ليالى ملغية'))}</span><span class="kval" dir="ltr">${canRnTotal}</span></div>
        <div class="krow"><span class="kname">${t(P('Cancelled revenue','إيراد ملغى'))}</span><span class="kval" dir="ltr">${canRevTotal.toLocaleString()}</span></div>
      </div>
      <div class="card">
        <span class="caps">${t(P('Revenue, all channels','الإيرادات، كل القنوات'))}</span>
        <div class="krow"><span class="kname">${t(P('Gross revenue','إجمالى الإيرادات'))}</span><span class="kval" dir="ltr">${revTotal.toLocaleString()}</span></div>
        <div class="krow"><span class="kname">${t(P('Cancelled','ملغى'))}</span><span class="kval" dir="ltr">${canRevTotal ? "-" + canRevTotal.toLocaleString() : "0"}</span></div>
        <div class="krow"><span class="kname">${t(P('Net revenue','صافى الإيرادات'))}</span><span class="kval" dir="ltr">${netRev.toLocaleString()}</span></div>
        ${chans.map(c => `<div class="krow"><span class="kname">${typeof c[1] === 'string' ? c[1] : t(c[1])}</span><span class="kval" dir="ltr">${perChan[c[0]].rev.toLocaleString()}</span></div>`).join('')}
      </div>
      <div class="card">
        <span class="caps">${t(P('The daily log','السجل اليومى'))} \u00b7 ${weekLabel}</span>
        <p class="caption">${t(P('One line a day for the channel above. Type the numbers and they go to your sheet.','سطر لكل يوم للقناة اللى فوق. اكتب الأرقام وتروح للشيت.'))}</p>
        <table class="dlog"><thead><tr>
          <th></th>
          <th>${t(P('Room nights','ليالى'))}</th>
          <th>${t(P('Revenue','إيراد'))}</th>
          <th>${t(P('Cancelled RN','ملغى ليالى'))}</th>
          <th>${t(P('Cancelled rev','ملغى إيراد'))}</th>
        </tr></thead><tbody>${logRows}</tbody></table>
        <p class="caption" id="rstatus">${sheet.status || ''}</p>
      </div>
      ${rowsFact(DATA.targetFacts)}
      <footer>${t(DATA.closing)}</footer>`;
  },

  market(){
    const max = 200, barH = 160;
    let groups = '';
    DATA.windows.forEach((w, i) => {
      const ours = DATA.ours[i], med = DATA.median[i];
      groups += `<div class="bargroup">
        <div class="barpair">
          <div class="barcol"><span class="bv" dir="ltr">${ours}</span><div class="bar ours" style="height:${(ours / max) * barH}px"></div></div>
          <div class="barcol"><span class="bv" dir="ltr">${med}</span><div class="bar med" style="height:${(med / max) * barH}px"></div></div>
        </div>
        <div class="barlabel">${t(w)}</div>
      </div>`;
    });

    let devs = '';
    const anyDown = DATA.ours.some((o, i) => o < DATA.median[i]);
    DATA.ours.forEach((o, i) => {
      const pct = Math.round(((o - DATA.median[i]) / DATA.median[i]) * 100);
      const h = Math.min(76, Math.abs(pct) * 5);
      devs += `<div class="devcol">
        <div class="devtop">${pct >= 0 ? `<div class="devbar" style="height:${h}px"><span dir="ltr">${pct > 0 ? '+' : ''}${pct}%</span></div>` : ''}</div>
        <div class="devbottom">${pct < 0 ? `<div class="devbar down" style="height:${h}px"><span dir="ltr">${pct}%</span></div>` : ''}</div>
        <div class="barlabel">${t(DATA.windows[i])}</div>
      </div>`;
    });

    const maxPrice = 228;
    const wlab = lang === 'ar' ? ['٣٠ ي', '٦٠ ي', '٩٠ ي'] : ['30d', '60d', '90d'];
    const sv = rateStore.get();
    const effOf = (h, idx) => [0,1,2].map(i => {
      const fromSheet = sheetValue(h, i);
      if (fromSheet !== null) return fromSheet;
      const local = sv[idx + '-' + i];
      if (local !== undefined && local !== '') return Number(local);
      return (h.r && h.r[i] != null) ? h.r[i] : null;
    });
    const hotels = DATA.hotelBars.map((h, idx) => {
      const lbl = `<div class="hlabel${h.us ? ' us' : ''}">${t(h.n)}</div>`;
      const eff = effOf(h, idx);
      if (eff.every(v => v === null)) return `<div class="hrow">${lbl}<div class="hnone">${t(DATA.noRate)}</div></div>`;
      const lines = eff.map((v, i) => `<div class="hline">
        <span class="hw" dir="ltr">${wlab[i]}</span>
        <div class="htrack"><i class="${h.us ? 'us' : ''}" style="width:${v ? (v / maxPrice) * 100 : 0}%"></i></div>
        <span class="hval" dir="ltr">${v ? v : '\u2014'}</span>
      </div>`).join('');
      return `<div class="hrow">${lbl}${lines}</div>`;
    }).join('');

    return header() + langSwitch() +
      `<p class="intro">${t(DATA.marketIntro)}</p>
       <h2>${t(DATA.marketTitle)}</h2>
       <h3>${t(DATA.chartTitle)}</h3>
       <p class="caption">${t(DATA.chartSub)}</p>
       <div class="bars" role="img" aria-label="${t(DATA.chartTitle)}">${groups}</div>
       <div class="legend"><span><i style="background:var(--teal)"></i>${t(DATA.legendOurs)}</span><span><i style="background:#c9c6c7"></i>${t(DATA.legendMedian)}</span></div>
       <h3>${t(DATA.positionTitle)}</h3>
       <div class="dev${anyDown ? '' : ' posonly'}" role="img" aria-label="${t(DATA.positionTitle)}">${devs}</div>
       <p class="caption">${t(DATA.positionNote)}</p>
       <h3>${t(DATA.hotelsTitle)}</h3>
       <div class="hotels">${hotels}</div>
       <p class="caption">${t(DATA.hotelsNote)}</p>
       <h3>${t(DATA.ratesTitle)}</h3>
       <table class="rtable"><thead><tr><th></th><th dir="ltr">30d</th><th dir="ltr">60d</th><th dir="ltr">90d</th></tr></thead><tbody>
       ${DATA.hotelBars.map((h, idx) => `<tr><th>${t(h.n)}</th>` + effOf(h, idx).map((v, i) => {
         const val = (v === null) ? '' : v;
         return `<td><input class="rate" inputmode="decimal" data-h="${hotelKey(h)}" data-k="${idx}-${i}" value="${val}"></td>`;
       }).join('') + '</tr>').join('')}
       </tbody></table>
       <p class="caption" id="rstatus">${sheet.status || ''}</p>
       <p class="caption">${t(DATA.ratesNote)}</p>
       <h3>${t(P('What changed this week','اللى اتغير الأسبوع ده'))}</h3>
       ${rows([DATA.compRows[0], DATA.compRows[1], DATA.compRows[4]])}
       <p class="caption">${t(DATA.marketNote)}</p>
       <h3>${t(DATA.studyTitle)}</h3>
       ${rows(DATA.studyRows)}
       <footer>${t(DATA.closing)}</footer>`;
  },
  schedule(){
    return header() + langSwitch() +
      `<h2>${t(DATA.weekTitle)}</h2>
       ${rows(DATA.anchors)}
       <h3>${t(DATA.eventsTitle)}</h3>
       ${rows(DATA.events)}
       <div class="note"><b>${t(DATA.slotsTitle)}</b>${t(DATA.slotsNote)}</div>
       ${rows(DATA.slots)}
       <footer>${t(DATA.closing)}</footer>`;
  },
  files(){
    return header() + langSwitch() +
      `<h2>${t(DATA.filesTitle)}</h2>
       <div class="files">${DATA.files.map(([n, href]) => `<p><a href="${href}" target="_blank" rel="noopener">${t(n)}</a></p>`).join('')}</div>
       <p class="caption">${t(DATA.filesNote)}</p>
       <footer>${t(DATA.closing)}</footer>`;
  }
};

function updateCount(all){
  const el = document.getElementById('count');
  if (el) el.textContent = countLine(all);
}

function wire(){
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
    lang = b.getAttribute('data-lang');
    try { localStorage.setItem('cw-lang', lang); } catch(e){}
    render();
  }));
  document.querySelectorAll('ul.list li').forEach(li => {
    li.querySelector('.check').addEventListener('click', () => {
      const key = li.getAttribute('data-key');
      const all = store.get();
      if (all[key]) delete all[key]; else all[key] = true;
      store.set(all);
      const isDone = !!all[key];
      li.classList.toggle('done', isDone);
      li.querySelector('.check').setAttribute('aria-checked', isDone);
      if (li.closest('ul').getAttribute('data-group') === 'tasks') updateCount(all);
    });
  });
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    targetTab = b.getAttribute('data-tab');
    render();
  }));
  document.querySelectorAll('input.din').forEach(el => {
    el.addEventListener('change', () => {
      const date = el.getAttribute('data-d');
      const field = el.getAttribute('data-f');
      const raw = (el.value || '').trim();
      saveDaily(date, { [field]: raw === '' ? '' : Number(raw) });
    });
  });
  document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => {
    const n = Number(b.getAttribute('data-open'));
    openEp = (openEp === n ? null : n);
    render();
    const row = document.querySelector('.eprow.open');
    if (row) row.scrollIntoView({ block: 'center' });
  }));
  document.querySelectorAll('input.rate').forEach(el => {
    el.addEventListener('change', () => {
      const all = rateStore.get();
      const v = (el.value || '').trim();
      if (v === '') delete all[el.getAttribute('data-k')]; else all[el.getAttribute('data-k')] = v;
      rateStore.set(all);
      const hotel = el.getAttribute('data-h');
      const idx = Number(el.getAttribute('data-k').split('-')[0]);
      const row = Array.from(document.querySelectorAll('input.rate[data-k^="' + idx + '-"]'));
      const vals = [0,1,2].map(i => {
        const box = row.find(x => x.getAttribute('data-k') === idx + '-' + i);
        const raw = box ? (box.value || '').trim() : '';
        return raw === '' ? '' : Number(raw);
      });
      if (hotel && RATES_API) {
        [0,1,2].forEach(i => { sheet.pending[hotel + '-' + i] = vals[i]; });
        sheetSave(hotel, vals);
      }
      render();
    });
  });
  const input = document.getElementById('booked');
  if (input){
    const update = () => {
      const raw = (input.value || '').replace(/[^0-9]/g, '');
      const n = parseInt(raw, 10), target = 52;
      const pos = document.getElementById('pos'), fill = document.getElementById('fill');
      if (!Number.isFinite(n)) { pos.textContent = t(DATA.calcHint); fill.style.width = '0%'; return; }
      const pct = Math.round(n / target * 100), gap = target - n;
      fill.style.width = Math.max(0, Math.min(100, pct)) + '%';
      pos.textContent = n + ' ' + t(DATA.calcOf) + ' ' + target + ' \u00b7 ' + pct + ' ' + t(DATA.calcPct) + ' \u00b7 ' +
        (gap > 0 ? gap + ' ' + t(DATA.calcToGo) : Math.abs(gap) + ' ' + t(DATA.calcOver));
    };
    input.addEventListener('input', update);
    update();
  }
}

function render(){
  let p = document.body.dataset.page || 'home';
  const hashPage = (location.hash || '').replace('#','');
  if (p === 'landing' && hashPage && RENDER[hashPage]) p = hashPage;
  const rtl = lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  const app = document.getElementById('app');
  if (!authed()) {
    app.innerHTML = '<div class="wrap">' + gateView() + '</div>';
    wireGate();
    return;
  }
  if ((p === 'market' || p === 'target') && RATES_API && !sheet.loaded) sheetLoad();
  if (p === 'landing') {
    app.innerHTML = landingView();
    wire();
    wireStay();
    const lpOut = document.getElementById('signout');
    if (lpOut) lpOut.addEventListener('click', () => { try { localStorage.removeItem('cw-auth'); } catch(e){} render(); });
    return;
  }
  const out = '<button class="btn" id="signout" type="button">' + t(P('Sign out', 'خروج')) + '</button>';
  app.innerHTML = '<div class="app"><aside class="side"><div class="brand">Casa White <i>//</i> Casa Cook</div>'
    + navHtml(p) + '<div class="sidefoot">' + sideLang() + out + '</div></aside>'
    + '<main class="main"><div class="inner">' + (RENDER[p] ? RENDER[p]() : RENDER.overview()) + '</div></main></div>';
  wire();
  const so = document.getElementById('signout');
  if (so) so.addEventListener('click', () => { try { localStorage.removeItem('cw-auth'); } catch(e){} render(); });
}
window.addEventListener('hashchange', render);
render();
