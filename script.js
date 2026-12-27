/* ============ الإعدادات ============ */
var CONFIG = {
  imgbbKey: 'b5e894aa997ed15c3c3f48cd5bed35d5',
  whatsappNumber: '201035936160',
  vodafoneNumber: '01066836899',
  price: '50 جنيه',
  pricePerSubject: 50,
  maxImageBytes: 32 * 1024 * 1024
};

/* ============ البيانات ============ */
var DATA = {
  first: {
    name: 'أولى بكالوريا',
    previewLabel: 'السنة التمهيدية — 7 مواد أساسية',
    previewTitle: 'مشروع الصف الأول (بكالوريا مصرية)',
    subjects: [
      'اللغة العربية',
      'التربية الدينية',
      'اللغة الأجنبية الأولى',
      'الرياضيات',
      'العلوم المتكاملة',
      'الفلسفة والمنطق',
      'التاريخ'
    ]
  },
  second: {
    name: 'ثانية بكالوريا',
    previewLabel: 'سنة الشهادة — 4 مسارات تخصصية',
    previewTitle: 'مشروع الصف الثاني (حسب المسار)',
    paths: {
      'مسار الطب وعلوم الحياة': {
        mandatory: ['اللغة العربية', 'اللغة الأجنبية الأولى', 'التاريخ'],
        elective: ['الفيزياء', 'الرياضيات']
      },
      'مسار الهندسة وعلوم الحاسب': {
        mandatory: ['اللغة العربية', 'اللغة الأجنبية الأولى', 'التاريخ'],
        elective: ['الكيمياء', 'البرمجة والذكاء الاصطناعي']
      },
      'مسار الأعمال': {
        mandatory: ['اللغة العربية', 'اللغة الأجنبية الأولى', 'التاريخ'],
        elective: ['المحاسبة', 'إدارة الأعمال']
      },
      'مسار الآداب والفنون': {
        mandatory: ['اللغة العربية', 'اللغة الأجنبية الأولى', 'التاريخ'],
        elective: ['علم النفس', 'اللغة الأجنبية الثانية']
      }
    }
  }
};

/* ============ مواضيع المشروعات البحثية ============
   المصدر: قائمة الأسئلة البحثية المقترحة لكل مادة الصادرة مع دليل المشروعات البحثية
   للبكالوريا المصرية (وزارة التربية والتعليم، ديسمبر 2026).
   القوائم منقولة كما نُشرت في فهارس المواد (شبابيك، أفرح) مع مراجعة عناوين كل مادة.
   أي مادة مكتوب عليها pending معناها إن الوزارة ما نشرتش ليها قائمة مواضيع،
   فالطالب بيكتب موضوعه بنفسه زي ما هو في ورقة المدرسة.
   عشان تضيف قائمة مادة جديدة: ضيف مفتاح 'first::اسم المادة' أو 'second::اسم المادة'
   وجوّاه groups، وامسح pending.
*/
var TOPICS = {
  'second::اللغة العربية': {
    groups: [{
      label: '',
      items: [
        'التحول الرقمي والهوية',
        'الذكاء الاصطناعي واللغة',
        'العامية والفصحى في الإعلانات',
        'الأدب وصورة المجتمع المصري',
        'القراءة الناقدة',
        'الخطأ اللغوي والفكر العلمي',
        'البلاغة والخطاب الإعلامي التفاعلي',
        'الحوار والمناظرة والتسامح',
        'صورة الوطن في الشعر والنثر',
        'رحلة البطل في الرواية'
      ]
    }]
  },

  'second::اللغة الأجنبية الأولى': {
    groups: [{
      label: '',
      items: [
        'History Told Through School Life — تاريخ المدرسة كما يرويه من عاشوه',
        'Food as a Historical Archive — الطعام كأرشيف تاريخي',
        'A School Day That Supports Sleep — يوم دراسي يحمي وقت النوم',
        'A Calmer Examination Week — أسبوع امتحانات أقل ضغطًا',
        'Movement Within a Crowded School — الحركة داخل مدرسة مزدحمة',
        'The Reading Escape Room — غرفة الهروب القرائية',
        'The Mini Arts Festival — مهرجان الفنون المصغّر',
        'Choosing What to Share — اختيار ما نشاركه',
        "Where a School's Electricity Goes — أين تذهب كهرباء المدرسة",
        'Trees or Shade Structures — الأشجار أم المظلات'
      ]
    }]
  },

  'second::التاريخ': {
    groups: [{
      label: '',
      items: [
        'دور مصر في مساندة دول المغرب العربي واليمن',
        'عوامل خروج العدوان الثلاثي من مصر',
        'موقف بريطانيا وفرنسا من إعادة قناة السويس',
        'أحمس الأول وطرد الهكسوس',
        'دور مصر في مواجهة المغول',
        'أثر ثورة ١٩١٩ على المجتمع المصري',
        'أثر ثورة ١٩٥٢ على المجتمع المصري',
        'الإرادة الشعبية ومواجهة الاحتلال البريطاني',
        'أثر الحرب العالمية الأولى على مصر',
        'تلاحم الشعب والجيش لاستعادة الأرض'
      ]
    }]
  },

  'second::الرياضيات': {
    groups: [{
      label: '',
      items: [
        'توظيف كثيرات الحدود والمقادير الكسرية في نمذجة وتحسين كفاءة نقل البيانات في الشبكات الرقمية',
        'توظيف المتتابعات والمتسلسلات في نمذجة استهلاك الكهرباء وترشيد الطاقة',
        'توظيف الأعداد المركبة والمعادلات التربيعية في نمذجة تغير الجهد الكهربائي وتحليل مخاطر تلف الأجهزة المنزلية والإلكترونية',
        'توظيف معادلات المستقيمات والدوائر في النمذجة الرياضية لتحديد المواقع المثلى لأبراج الاتصالات وتحسين التغطية الجغرافية',
        'توظيف الدوال المثلثية في النمذجة الرياضية لحركة أمواج البحر ودراسة تأثيرها في تآكل السواحل',
        'توظيف الدوال الأسية واللوغاريتمات في بناء نموذج رياضي لتناقص تركيز دواء محدد في جسم المريض مع مرور الزمن',
        'توظيف التكامل المحدد في النمذجة الرياضية لحساب الطاقة الكهربائية الناتجة عن الألواح الشمسية وتحليل تغير القدرة وتحديد فترات الإنتاج الأعلى',
        'توظيف المتغيرات العشوائية والاحتمالات والقيمة المتوقعة والتباين في تحليل العلاقة بين عمر المريض واحتمالية نجاح نوع محدد من العمليات الجراحية أو حدوث مضاعفات خلال فترة زمنية محددة',
        'توظيف التفاضل والتكامل في النمذجة الرياضية لتحسين كفاءة الري بالتنقيط وترشيد استهلاك المياه',
        'توظيف كثيرات الحدود والمعادلات التربيعية في النمذجة الرياضية للفواصل الزمنية بين قمم النبضات في إشارات تخطيط القلب (ECG)'
      ]
    }]
  },

  'second::الفيزياء': {
    groups: [{
      label: '',
      items: [
        'المشية الاصطناعية وكفاءة الأطراف الصناعية (عزم القوة)',
        'الطول المحوري للعين والعدسات المصححة',
        'المجالات الكهرومغناطيسية وأداء شبكات الواي فاي',
        'زاوية ميل شفرات توربينات الرياح والقوة الدافعة المستحثة',
        'النطاقات الطيفية الشمسية والخلايا أحادية ومتعددة البلورات',
        'طول البندول والكتلة والقدرة الكهربائية المتولدة',
        'الشق المزدوج والحيود ومحزوز الحيود وقوة الفصل',
        'الحركة والاحتكاك والتدحرج على السطوح المائلة',
        'الجاذبية الأرضية والكواكب والأقمار الصناعية',
        'العزل الصوتي باستخدام مستشعرات الهاتف الذكي'
      ]
    }]
  },

  'second::الكيمياء': {
    groups: [
      {
        label: 'مشروعات المنهج (١٢)',
        items: [
          'تغيرات الحالة والحرارة الكامنة في اختيار مادة تبريد مناسبة لحفظ اللقاحات ونقلها للمناطق النائية',
          'قوانين الغازات والضغوط الجزئية في أسطوانات الغوص وضغط إطارات السيارات',
          'الخواص الجامعة للمحاليل وتصميم سائل تبريد مناسب لمحركات السيارات',
          'الضغط الأسموزي والمحاليل الغروية في تحلية مياه البحر وتنقية المياه العكرة',
          'بنية البلورات الأيونية',
          'الإنثالبي وقانون هس وطاقة الرابطة',
          'الخلايا الكهروكيميائية والبطاريات',
          'التحلل الكهربائي وتطبيقاته',
          'سرعة التفاعل والعوامل المؤثرة فيها',
          'الاتزان الكيميائي ومبدأ لوشاتيليه',
          'الاتزان الأيوني والمحاليل المنظمة',
          'حاصل الإذابة واتزان الذوبانية'
        ]
      },
      {
        label: 'مشروعات تطبيقية (١٠)',
        items: [
          'تحليل جودة مياه الشرب المحلية ومقارنتها بالمواصفات القياسية',
          'تصميم مرشح مائي طبيعي متعدد الطبقات',
          'إنتاج الإيثانول الحيوي من المخلفات النباتية',
          'كيمياء المنظفات وتأثيرها البيئي',
          'معدل صدأ الحديد وطرق الحماية',
          'تقدير فيتامين C في العصائر',
          'كيمياء حفظ الأغذية الطبيعية',
          'كيمياء التربة الزراعية',
          'المؤشرات الطبيعية للحموضة',
          'كيمياء البطاريات وإعادة التدوير'
        ]
      }
    ]
  },

  'second::البرمجة والذكاء الاصطناعي': {
    groups: [{
      label: '',
      items: [
        'قانون مور وطاقة الخوادم',
        'الحوسبة الطرفية والمدن الذكية',
        'التسلسل الهيكلي لتقنيات الذكاء الاصطناعي',
        'المراجعة البشرية وأخطاء الذكاء الاصطناعي',
        'تنوع البيانات والتحيز في الذكاء الاصطناعي التوليدي',
        'آليات التشفير والمصادقة وتأمين الاتصال عبر الإنترنت',
        'الصلاحيات الأقل وحماية الملفات المدرسية',
        'عزل الجهاز المصاب وانتشار الفيروس',
        'الهيكلية ثلاثية الطبقات وحماية البيانات',
        'تصميم تجربة المستخدم والتحسين التكراري'
      ]
    }]
  },

  'second::المحاسبة': {
    groups: [{
      label: '',
      items: [
        'تصميم الدورة المحاسبية لنشاط تجاري صغير',
        'إعداد القوائم المالية المبسطة لمنشأة فردية',
        'تبويب وتصنيف عناصر المركز المالي',
        'التسويات الجردية في نهاية الفترة (المصروفات المستحقة والمدفوعة مقدمًا والإهلاك والديون المعدومة)',
        'حساب وتسجيل إهلاك الأصول غير المتداولة بطريقة القسط الثابت',
        'إعداد مذكرة تسوية البنك',
        'المحاسبة عن الخصم التجاري والخصم النقدي في عمليات الشراء والبيع',
        'اتفاقية الشراكة وتوزيع الأرباح والخسائر بين الشركاء',
        'تسويات الأرباح بين الشركاء: فائدة رأس المال ورواتب الشركاء وجدول التوزيع النهائي',
        'الشهرة عند انضمام شريك جديد أو انسحاب شريك'
      ]
    }]
  },

  'second::إدارة الأعمال': {
    groups: [{
      label: '',
      items: [
        'دراسة خلق القيمة وتلبية احتياجات العملاء',
        'دراسة دور منظمة الأعمال في المجتمع وأثر قراراتها',
        'اختيار الهيكل القانوني الأنسب لمشروع صغير',
        'مقارنة فرص نمو المشروعات الصغيرة وتحدياتها',
        'تحليل التوازن بين أهداف المنظمة ومصالح أصحاب المصلحة',
        'تقييم الأخلاقيات والمسؤولية الاجتماعية في قرار تجاري',
        'تحليل البيئة الداخلية وأثرها في قدرة المنظمة على التكيف',
        'تحليل تأثير العوامل الخارجية باستخدام PESTEL',
        'دراسة أساليب القيادة وأثرها في أداء فريق العمل',
        'تحليل فاعلية اتخاذ القرار وتطبيق وظائف الإدارة'
      ]
    }]
  },

  'second::علم النفس': {
    groups: [{
      label: '',
      items: [
        'تأثير مقاطع الفيديو القصيرة على مدى الانتباه والتحصيل الدراسي للمراهقين',
        'الاحتراق الدراسي وضغوط الامتحانات لدى طلاب المرحلة الثانوية: الأسباب واستراتيجيات المواجهة',
        'التنمر الإلكتروني وآثاره النفسية والاجتماعية على المراهقين',
        'دور الأنشطة الرياضية والفنية في تعزيز الصحة النفسية وتعديل المزاج لدى الطلاب',
        'تأثير القدوة والمؤثرين الرقميين على تشكيل القيم والهوية لدى الشباب',
        'التنشئة الأسرية وأثر أساليب المعاملة الوالدية في تنمية الاستقلالية والثقة بالنفس',
        'سيكولوجية الشائعات الرقمية وسبل مواجهتها بالوعي النقدي',
        'العمل التطوعي ودوره في تنمية الانتماء والمسؤولية المجتمعية لدى طلاب الثانوي',
        'التسويف الأكاديمي «المماطلة»: دوافعه النفسية وحلوله السلوكية',
        'التكيف الاجتماعي لطلاب المرحلة الثانوية مع نظام البكالوريا والمسارات التخصصية'
      ]
    }]
  },

  'second::اللغة الأجنبية الثانية': {
    groups: [
      {
        label: 'فرنساوي (١٠ مواضيع)',
        items: [
          'يوميات صباحي — Mon journal du matin',
          'سوبر ماركت أم سوق شعبي؟ — Supermarché ou souk ?',
          'هل يتغير ستايلي مع المناسبة؟ — Mon style change-t-il avec l’occasion ?',
          'يوم عمل أم نهاية أسبوع؟ — Jour de travail ou week-end ?',
          'صورة تُحفظ أكثر؟ — Une image pour mieux retenir ?',
          'كيف نصل إلى الأثر؟ — Comment aller au monument ?',
          'الطقس وأنشطتنا — Il fait beau, il pleut… et nous ?',
          'بلاستيك أقل في الفصل — Moins de plastique en classe',
          'شاشة أقل مساءً — Moins d’écran le soir',
          'أي مهنة لغدٍ؟ — Quel métier pour demain ?'
        ]
      },
      {
        label: 'ألماني',
        pending: true,
        note: 'قائمة مواضيع الألماني مش منشورة كاملة — اكتب موضوعك زي ما هو في ورقة المدرسة (مثال منشور: مشروع «أهرامات الجيزة — Die Pyramiden von Gizeh»).'
      }
    ]
  },

  /* ===== أولى بكالوريا: الوزارة لسه ما نشرتش قوايم مواضيع ليها ===== */
  'first::اللغة العربية': { pending: true },
  'first::التربية الدينية': { pending: true },
  'first::اللغة الأجنبية الأولى': { pending: true },
  'first::الرياضيات': { pending: true },
  'first::العلوم المتكاملة': { pending: true },
  'first::الفلسفة والمنطق': { pending: true },
  'first::التاريخ': { pending: true }
};

var TOPIC_PENDING_NOTE = 'الوزارة نشرت قوايم مواضيع المشروعات لثانية بكالوريا في ديسمبر ٢٠٢٦، وأولى بكالوريا لسه مفيش ليها قايمة منشورة. اكتب موضوع المشروع زي ما هو مكتوب في ورقة المدرسة.';

var NAME_ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس'];
var STORAGE_KEY = 'bahthak_orders';
var THEME_KEY = 'bahthak_theme';

var state = {
  step: 1,
  maxStep: 1,
  year: null,
  yearLabel: '',
  subjects: [],
  topics: {},
  activePath: 'all',
  searchQuery: '',
  students: 0,
  shotFile: null,
  shotPreviewUrl: '',
  order: null
};

var $ = function (id) { return document.getElementById(id); };

/* ============ الإشعارات (Toast) ============ */
function showToast(msg, type) {
  var wrap = $('toast-wrap');
  if (!wrap) return;
  var el = document.createElement('div');
  el.className = 'toast' + (type ? ' toast-' + type : '');
  var ico = document.createElement('i');
  ico.className = type === 'err'
    ? 'fas fa-circle-exclamation'
    : (type === 'info' ? 'fas fa-circle-info' : 'fas fa-circle-check');
  var txt = document.createElement('span');
  txt.textContent = msg;
  el.appendChild(ico);
  el.appendChild(txt);
  wrap.appendChild(el);
  requestAnimationFrame(function () { el.classList.add('is-in'); });
  setTimeout(function () {
    el.classList.remove('is-in');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
  }, 2600);
}

/* ============ النسخ للحافظة ============ */
function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showToast(successMsg || 'تم النسخ');
    }).catch(function () {
      fallbackCopy(text, successMsg);
    });
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg || 'تم النسخ');
  } catch (e) {
    showToast('تعذّر النسخ تلقائياً', 'err');
  }
  document.body.removeChild(ta);
}

/* ============ المظهر (داكن / فاتح) ============ */
(function () {
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
  applyTheme(saved === 'light' ? 'light' : 'dark');

  var btn = $('theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var next = cur === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }
})();

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  var icon = $('theme-icon');
  if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  var meta = $('theme-meta');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#080b10' : '#f4f6fa');
}

/* ============ المعاينة التفاعلية في الهيرو ============ */
(function () {
  var currentPreview = 'first';
  var tabs = document.querySelectorAll('.studio-tab');

  function renderPreview(yearKey) {
    currentPreview = yearKey;
    var info = DATA[yearKey];
    $('preview-label').textContent = info.previewLabel;
    $('preview-title').textContent = info.previewTitle;
    var box = $('preview-tags');
    box.innerHTML = '';
    var items = yearKey === 'first'
      ? info.subjects
      : Object.keys(info.paths).map(function (k) { return k.replace('مسار ', ''); });
    items.forEach(function (label) {
      var s = document.createElement('span');
      s.textContent = label;
      box.appendChild(s);
    });
    tabs.forEach(function (t) {
      var on = t.dataset.preview === yearKey;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { renderPreview(t.dataset.preview); });
  });

  var startBtn = $('preview-start');
  if (startBtn) {
    startBtn.addEventListener('click', function () {
      selectYear(currentPreview);
      var orderEl = $('order');
      if (orderEl) orderEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  renderPreview('first');

  // إمالة ثلاثية الأبعاد لطيفة على الشاشات التي تدعم الماوس
  var card = $('tilt-card');
  if (card && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(1100px) rotateY(' + (x * -5.5).toFixed(2) + 'deg) rotateX(' + (y * 5.5).toFixed(2) + 'deg)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)';
    });
  }
})();

/* ============ الخطوات ============ */
function goStep(n) {
  if (n >= 4 && topicsReadyCount() !== state.subjects.length) n = 3;
  state.step = n;
  if (n > state.maxStep) state.maxStep = n;

  document.querySelectorAll('.panel').forEach(function (p) { p.classList.remove('is-active'); });
  var panel = $('step-' + n);
  if (panel) panel.classList.add('is-active');

  document.querySelectorAll('.step-item').forEach(function (s) {
    var i = Number(s.dataset.step);
    s.classList.toggle('is-active', i === n);
    s.classList.toggle('is-done', i < n);
    s.disabled = i > state.maxStep || (n === 4 && i !== 4);
  });

  var fill = $('stepper-fill');
  if (fill) fill.style.width = ((n - 1) / 4 * 100) + '%';

  var grid = $('workbench-grid');
  if (grid) grid.classList.toggle('is-done-step', n === 5);

  if (n === 3) renderTopics();
  if (n === 4) fillSummary();
  updateLiveSummary();

  if (panel) {
    var box = panel.getBoundingClientRect();
    var outOfView = box.top < 78 || box.top > window.innerHeight * 0.55;
    if (outOfView) {
      var stepper = $('stepper');
      if (stepper) stepper.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

document.querySelectorAll('.step-item').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var target = Number(btn.dataset.step);
    if (target <= state.maxStep && state.step !== 5) {
      goStep(target);
    }
  });
});

/* ============ اختيار السنة ============ */
function selectYear(yearKey) {
  if (state.year && state.year !== yearKey) {
    state.subjects = [];
    state.topics = {};
  }
  state.year = yearKey;
  state.yearLabel = DATA[yearKey].name;
  state.activePath = yearKey === 'second' ? Object.keys(DATA.second.paths)[0] : 'all';
  state.searchQuery = '';
  if ($('subject-search')) $('subject-search').value = '';
  renderPathTabs();
  renderSubjects();
  updatePickBar();
  goStep(2);
}

document.querySelectorAll('.choice').forEach(function (btn) {
  btn.addEventListener('click', function () {
    selectYear(btn.dataset.year);
  });
});

/* ============ عرض المسارات والمواد ============ */
function renderPathTabs() {
  var tabsWrap = $('path-tabs');
  if (!tabsWrap) return;
  tabsWrap.innerHTML = '';

  if (state.year !== 'second') {
    tabsWrap.hidden = true;
    return;
  }

  tabsWrap.hidden = false;
  var allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'path-tab' + (state.activePath === 'all' ? ' is-on' : '');
  allBtn.textContent = 'كل المسارات';
  allBtn.addEventListener('click', function () {
    state.activePath = 'all';
    renderPathTabs();
    renderSubjects();
  });
  tabsWrap.appendChild(allBtn);

  Object.keys(DATA.second.paths).forEach(function (pathName) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'path-tab' + (state.activePath === pathName ? ' is-on' : '');
    b.textContent = pathName.replace('مسار ', '');
    b.addEventListener('click', function () {
      state.activePath = pathName;
      renderPathTabs();
      renderSubjects();
    });
    tabsWrap.appendChild(b);
  });
}

function makeChip(text, kind) {
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip' + (state.subjects.indexOf(text) !== -1 ? ' is-on' : '');
  b.dataset.subject = text;

  var label = document.createElement('span');
  label.className = 'chip-name';
  label.textContent = text;

  var right = document.createElement('span');
  right.className = 'chip-right';

  if (kind) {
    var tag = document.createElement('span');
    tag.className = 'chip-kind';
    tag.textContent = kind;
    right.appendChild(tag);
  }

  var price = document.createElement('span');
  price.className = 'chip-price mono';
  price.textContent = CONFIG.pricePerSubject + ' ج';
  right.appendChild(price);

  var chk = document.createElement('span');
  chk.className = 'chip-check';
  chk.innerHTML = '<i class="fas fa-check"></i>';
  right.appendChild(chk);

  b.appendChild(label);
  b.appendChild(right);

  b.addEventListener('click', function () { toggleSubject(text); });
  return b;
}

function matchesSearch(name) {
  var q = state.searchQuery.trim().toLowerCase();
  if (!q) return true;
  return name.toLowerCase().indexOf(q) !== -1;
}

function renderSubjects() {
  var box = $('subjects');
  box.innerHTML = '';
  var totalShown = 0;

  if (state.year === 'first') {
    var list = DATA.first.subjects.filter(matchesSearch);
    if (list.length) {
      var wrap = document.createElement('div');
      wrap.className = 'path';
      var t = document.createElement('div');
      t.className = 'path-title';
      t.textContent = 'المواد الأساسية (7 مواد)';
      var chips = document.createElement('div');
      chips.className = 'chips';
      list.forEach(function (s) { chips.appendChild(makeChip(s, '')); });
      wrap.appendChild(t);
      wrap.appendChild(chips);
      box.appendChild(wrap);
      totalShown = list.length;
    }
  } else if (state.year === 'second') {
    var hasSearch = state.searchQuery.trim() !== '';
    Object.keys(DATA.second.paths).forEach(function (pathName) {
      if (!hasSearch && state.activePath !== 'all' && state.activePath !== pathName) return;
      var p = DATA.second.paths[pathName];
      var mList = p.mandatory.filter(matchesSearch);
      var eList = p.elective.filter(matchesSearch);
      if (!mList.length && !eList.length) return;

      var wrap = document.createElement('div');
      wrap.className = 'path';

      var t = document.createElement('div');
      t.className = 'path-title';
      t.textContent = pathName;
      wrap.appendChild(t);

      if (mList.length) {
        var tagM = document.createElement('p');
        tagM.className = 'chip-tag';
        tagM.textContent = 'مواد إجبارية';
        var chipsM = document.createElement('div');
        chipsM.className = 'chips';
        mList.forEach(function (s) { chipsM.appendChild(makeChip(s, 'إجباري')); });
        wrap.appendChild(tagM);
        wrap.appendChild(chipsM);
        totalShown += mList.length;
      }

      if (eList.length) {
        var tagE = document.createElement('p');
        tagE.className = 'chip-tag';
        tagE.textContent = 'مواد اختيارية';
        if (mList.length) tagE.style.marginTop = '14px';
        var chipsE = document.createElement('div');
        chipsE.className = 'chips';
        eList.forEach(function (s) { chipsE.appendChild(makeChip(s, 'اختياري')); });
        wrap.appendChild(tagE);
        wrap.appendChild(chipsE);
        totalShown += eList.length;
      }

      box.appendChild(wrap);
    });
  }

  $('empty-search').hidden = totalShown > 0;
}

$('subject-search').addEventListener('input', function () {
  state.searchQuery = this.value;
  renderSubjects();
});

$('clear-subjects').addEventListener('click', function () {
  state.subjects = [];
  syncChipStates();
  updatePickBar();
  showToast('تم مسح المواد المختارة', 'info');
});

function syncChipStates() {
  document.querySelectorAll('.chip').forEach(function (el) {
    el.classList.toggle('is-on', state.subjects.indexOf(el.dataset.subject) !== -1);
  });
}

function totalPrice() {
  return CONFIG.pricePerSubject * state.subjects.length;
}

function priceText() {
  var n = state.subjects.length;
  var t = totalPrice();
  return n > 1 ? (t + ' جنيه (' + CONFIG.pricePerSubject + ' × ' + n + ')') : (t + ' جنيه');
}

function toggleSubject(name) {
  var i = state.subjects.indexOf(name);
  if (i === -1) state.subjects.push(name);
  else {
    state.subjects.splice(i, 1);
    if (state.topics[name]) delete state.topics[name];
  }
  syncChipStates();
  updatePickBar();
  if (state.step === 3) renderTopics();
  if (state.step === 4) fillSummary();
}

function updatePickBar() {
  var n = state.subjects.length;
  var box = $('pick-count');
  var hint = $('pick-hint');
  var btn = $('go-pay');
  var clr = $('clear-subjects');

  if (!n) {
    box.textContent = 'مفيش مواد مختارة';
    if (hint) hint.textContent = 'اختار مادة واحدة على الأقل للمتابعة';
  } else {
    var labelHtml = n === 1
      ? '<b>مادة واحدة</b>'
      : (n === 2
        ? '<b>مادتين</b>'
        : ('<b>' + n + '</b> ' + (n <= 10 ? 'مواد' : 'مادة')));
    box.innerHTML = labelHtml + ' — <b class="mono">' + totalPrice() + ' جنيه</b>';
    if (hint) hint.textContent = n > 1 ? (CONFIG.pricePerSubject + ' × ' + n + ' جنيه') : 'جاهز للمتابعة للدفع';
  }
  btn.disabled = n === 0;
  if (clr) clr.hidden = n === 0;
  updateLiveSummary();
}

function fillSummary() {
  var txt = state.subjects.join('، ') || '—';
  $('sum-year').textContent = state.yearLabel || '—';
  $('sum-subject').textContent = txt;
  $('sum-price').textContent = priceText();
  var payAmt = $('pay-amount-val');
  if (payAmt) payAmt.textContent = totalPrice() + ' جنيه';
  fillTopicRows($('sum-topics'), state.subjects);
}

/* ============ خطوة الموضوع ============ */
function topicKey(subject) { return state.year + '::' + subject; }

function topicInfo(subject) { return TOPICS[topicKey(subject)] || null; }

function topicValue(subject) {
  var t = state.topics[subject];
  return t && t.value ? t.value : '';
}

function topicsReadyCount() {
  return state.subjects.filter(function (s) { return !!topicValue(s); }).length;
}

function buildTopicGroup(sub, group) {
  var g = document.createElement('div');
  g.className = 'topic-group';

  if (group.pending) {
    var note = document.createElement('p');
    note.className = 'topic-note';
    note.textContent = group.note || TOPIC_PENDING_NOTE;
    g.appendChild(note);
    return g;
  }

  if (group.label) {
    var lb = document.createElement('p');
    lb.className = 'topic-group-label';
    lb.textContent = group.label;
    g.appendChild(lb);
  }

  var list = document.createElement('div');
  list.className = 'topic-list';

  group.items.forEach(function (item, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'topic-opt';
    b.dataset.topic = item;

    var num = document.createElement('span');
    num.className = 'topic-opt-n mono';
    num.textContent = String(i + 1);

    var txt = document.createElement('span');
    txt.className = 'topic-opt-t';
    txt.textContent = item;

    var chk = document.createElement('span');
    chk.className = 'topic-opt-check';
    chk.innerHTML = '<i class="fas fa-check"></i>';

    b.appendChild(num);
    b.appendChild(txt);
    b.appendChild(chk);

    b.addEventListener('click', function () {
      var cur = state.topics[sub];
      if (cur && cur.mode === 'list' && cur.value === item) {
        delete state.topics[sub];
      } else {
        state.topics[sub] = { mode: 'list', value: item };
      }
      syncTopicUI(sub);
      updateTopicBar();
    });

    list.appendChild(b);
  });

  g.appendChild(list);
  return g;
}

function buildTopicBlock(sub, index) {
  var info = topicInfo(sub);
  var wrap = document.createElement('div');
  wrap.className = 'topic-block';
  wrap.dataset.subject = sub;

  var head = document.createElement('div');
  head.className = 'topic-head';

  var n = document.createElement('span');
  n.className = 'topic-n mono';
  n.textContent = String(index + 1);

  var title = document.createElement('h3');
  title.className = 'topic-subject';
  title.textContent = sub;

  var total = 0;
  if (info && info.groups) {
    info.groups.forEach(function (g) { if (g.items) total += g.items.length; });
  }

  var badge = document.createElement('span');
  badge.className = 'topic-badge' + (total ? '' : ' is-free');
  badge.textContent = total ? (total + ' موضوع') : 'اكتب موضوعك';

  head.appendChild(n);
  head.appendChild(title);
  head.appendChild(badge);
  wrap.appendChild(head);

  if (info && info.groups) {
    info.groups.forEach(function (group) { wrap.appendChild(buildTopicGroup(sub, group)); });
  } else {
    var note = document.createElement('p');
    note.className = 'topic-note';
    note.textContent = (info && info.note) || TOPIC_PENDING_NOTE;
    wrap.appendChild(note);
  }

  var cur = state.topics[sub];
  var freeMode = !info || !info.groups || (cur && cur.mode === 'free');

  var free = document.createElement('div');
  free.className = 'topic-free';

  var input = document.createElement('input');
  input.type = 'text';
  input.className = 'topic-free-input';
  input.placeholder = 'اكتب موضوع المشروع زي ما هو مكتوب في ورقة المدرسة';
  input.value = cur && cur.mode === 'free' ? cur.value : '';
  input.hidden = !freeMode;

  input.addEventListener('input', function () {
    var v = input.value.trim();
    if (v) {
      state.topics[sub] = { mode: 'free', value: v };
    } else if (state.topics[sub] && state.topics[sub].mode === 'free') {
      delete state.topics[sub];
    }
    syncTopicUI(sub, input);
    updateTopicBar();
  });

  if (info && info.groups) {
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'topic-free-toggle' + (freeMode ? ' is-open' : '');
    toggle.innerHTML = '<i class="fas fa-pen"></i> <span>موضوعي مش في القائمة؟ اكتبه</span>';
    toggle.addEventListener('click', function () {
      var opening = input.hidden;
      input.hidden = !opening;
      toggle.classList.toggle('is-open', opening);
      if (opening) {
        try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
      }
    });
    free.appendChild(toggle);
  }

  free.appendChild(input);
  wrap.appendChild(free);
  return wrap;
}

function syncTopicUI(sub, skipInput) {
  var cur = state.topics[sub];
  document.querySelectorAll('.topic-block').forEach(function (block) {
    if (block.dataset.subject !== sub) return;

    block.querySelectorAll('.topic-opt').forEach(function (b) {
      b.classList.toggle('is-on', !!cur && cur.mode === 'list' && cur.value === b.dataset.topic);
    });

    var input = block.querySelector('.topic-free-input');
    if (input && input !== skipInput) {
      if (cur && cur.mode === 'free') {
        if (input.value.trim() !== cur.value) input.value = cur.value;
      } else {
        input.value = '';
      }
    }
  });
}

function renderTopics() {
  var box = $('topic-blocks');
  if (!box) return;
  box.innerHTML = '';

  if (!state.subjects.length) {
    var empty = document.createElement('p');
    empty.className = 'empty-search';
    empty.textContent = 'اختار مادة الأول عشان تظهرلك مواضيعها.';
    box.appendChild(empty);
    updateTopicBar();
    return;
  }

  state.subjects.forEach(function (sub, i) { box.appendChild(buildTopicBlock(sub, i)); });
  updateTopicBar();
}

function updateTopicBar() {
  var total = state.subjects.length;
  var ready = topicsReadyCount();
  var box = $('topic-count');
  var hint = $('topic-hint');
  var btn = $('go-pay2');

  if (box) {
    if (!total) {
      box.textContent = 'مفيش مواد مختارة';
    } else if (ready === total) {
      box.innerHTML = 'كل المواضيع اتحددت — <b>' + total + '</b> مادة جاهزة';
    } else {
      box.innerHTML = '<b>' + ready + '</b> من <b>' + total + '</b> مواضيع اتحددت';
    }
  }

  if (hint) {
    hint.textContent = (total && ready === total)
      ? 'جاهز للمتابعة للدفع'
      : 'اختار موضوع واحد لكل مادة عشان تكمّل';
  }

  if (btn) btn.disabled = !total || ready !== total;
  updateLiveSummary();
}

var topicPayBtn = $('go-pay2');
if (topicPayBtn) {
  topicPayBtn.addEventListener('click', function () {
    if (!state.subjects.length || topicsReadyCount() !== state.subjects.length) return;
    fillSummary();
    goStep(4);
  });
}

function topicFor(order, subject) {
  if (order && order.topics) {
    for (var i = 0; i < order.topics.length; i++) {
      if (order.topics[i].subject === subject) return order.topics[i].topic || '';
    }
  }
  return '';
}

function fillTopicRows(box, subjects) {
  if (!box) return;
  box.innerHTML = '';
  subjects.forEach(function (s) {
    var row = document.createElement('div');
    row.className = 'topic-mini-row';
    var n = document.createElement('b');
    n.textContent = s;
    var t = document.createElement('span');
    t.textContent = topicValue(s) || '—';
    row.appendChild(n);
    row.appendChild(t);
    box.appendChild(row);
  });
}

/* ============ الملخص الجانبي الحي ============ */
function updateLiveSummary() {
  var total = totalPrice();
  var lp = $('live-price');
  if (lp) lp.textContent = total + ' ج.م';

  var ly = $('live-year');
  if (ly) ly.textContent = state.yearLabel || 'لم يتم الاختيار';

  var lsc = $('live-sub-count');
  if (lsc) lsc.textContent = String(state.subjects.length);

  var chipsWrap = $('live-chips');
  if (chipsWrap) {
    chipsWrap.innerHTML = '';
    if (!state.subjects.length) {
      var em = document.createElement('span');
      em.className = 'live-empty';
      em.textContent = 'اختر المواد من الخطوة 2';
      chipsWrap.appendChild(em);
    } else {
      state.subjects.forEach(function (sub) {
        var pill = document.createElement('span');
        pill.className = 'live-chip';
        var name = document.createElement('span');
        name.textContent = sub;
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.setAttribute('aria-label', 'إزالة ' + sub);
        rm.innerHTML = '<i class="fas fa-xmark"></i>';
        rm.addEventListener('click', function () {
          toggleSubject(sub);
          if (state.subjects.length === 0 && state.step >= 3) goStep(2);
        });
        pill.appendChild(name);
        pill.appendChild(rm);
        chipsWrap.appendChild(pill);
      });
    }
  }

  var lt = $('live-topics');
  if (lt) {
    lt.innerHTML = '';
    var picked = state.subjects.filter(function (s) { return !!topicValue(s); });
    if (!picked.length) {
      var emT = document.createElement('span');
      emT.className = 'live-empty';
      emT.textContent = 'اختار الموضوع من الخطوة 3';
      lt.appendChild(emT);
    } else {
      picked.forEach(function (s) {
        var pill = document.createElement('span');
        pill.className = 'live-chip live-topic-chip';
        pill.textContent = s + ': ' + topicValue(s);
        lt.appendChild(pill);
      });
    }
  }

  var lst = $('live-students');
  if (lst) lst.textContent = state.students ? (state.students + ' طلاب') : 'لم يُحدد (3–5)';

  var names = document.querySelectorAll('.st-name');
  var namesOk = state.students > 0 && names.length === state.students;
  names.forEach(function (inp) { if (!isQuadName(inp.value)) namesOk = false; });

  var phoneVal = toLatinDigits($('phone') ? $('phone').value : '').replace(/[^0-9]/g, '');
  var payOk = !!state.shotFile && /^01[0-9]{9}$/.test(phoneVal);

  var cYear = $('chk-year');
  var cSub = $('chk-sub');
  var cTopic = $('chk-topic');
  var cStu = $('chk-stu');
  var cPay = $('chk-pay');
  if (cYear) cYear.classList.toggle('is-ok', !!state.year);
  if (cSub) cSub.classList.toggle('is-ok', state.subjects.length > 0);
  if (cTopic) cTopic.classList.toggle('is-ok', state.subjects.length > 0 && topicsReadyCount() === state.subjects.length);
  if (cStu) cStu.classList.toggle('is-ok', namesOk);
  if (cPay) cPay.classList.toggle('is-ok', payOk);
}

$('go-pay').addEventListener('click', function () {
  if (!state.subjects.length) return;
  renderTopics();
  goStep(3);
});

/* ============ رجوع ============ */
document.querySelectorAll('[data-back]').forEach(function (b) {
  b.addEventListener('click', function () { goStep(Number(b.dataset.back)); });
});

/* ============ عدد الطلاب والأسماء الرباعية ============ */
function countNameParts(v) {
  var t = (v || '').trim().replace(/\s+/g, ' ');
  if (!t) return 0;
  return t.split(' ').length;
}

function isQuadName(v) {
  var t = (v || '').trim().replace(/\s+/g, ' ');
  if (!t || /[0-9٠-٩۰-۹]/.test(t)) return false;
  return t.split(' ').length >= 4;
}

function renderNames(count) {
  var box = $('names');
  var old = {};
  box.querySelectorAll('.st-name').forEach(function (inp) { old[inp.dataset.i] = inp.value; });
  box.innerHTML = '';

  for (var i = 0; i < count; i++) {
    var lab = document.createElement('label');
    lab.className = 'field name-field';

    var row = document.createElement('div');
    row.className = 'field-label-row';

    var sp = document.createElement('span');
    sp.className = 'field-label';
    sp.innerHTML = '<i class="fas fa-user"></i> اسم الطالب ' + NAME_ORD[i];

    var counter = document.createElement('span');
    counter.className = 'word-badge mono';
    counter.textContent = '0/4';

    row.appendChild(sp);
    row.appendChild(counter);

    var inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'st-name';
    inp.dataset.i = String(i);
    inp.placeholder = 'الاسم رباعي (4 أجزاء)';
    inp.autocomplete = 'off';
    if (old[i]) inp.value = old[i];

    var err = document.createElement('span');
    err.className = 'name-err';
    err.textContent = 'اكتب الاسم رباعي (4 أجزاء بدون أرقام)';

    lab.appendChild(row);
    lab.appendChild(inp);
    lab.appendChild(err);
    box.appendChild(lab);

    (function (inputEl, badgeEl) {
      function refreshBadge(force) {
        var hasDigit = /[0-9٠-٩۰-۹]/.test(inputEl.value);
        var parts = countNameParts(inputEl.value);
        var ok = isQuadName(inputEl.value);
        badgeEl.textContent = hasDigit ? 'بدون أرقام' : (Math.min(parts, 4) + '/4');
        badgeEl.classList.toggle('is-ok', ok);
        badgeEl.classList.toggle('is-bad', hasDigit || (!ok && force));
        checkName(inputEl, force);
        updateLiveSummary();
      }
      inputEl.addEventListener('input', function () { refreshBadge(false); });
      inputEl.addEventListener('blur', function () { refreshBadge(inputEl.value.trim() !== ''); });
      refreshBadge(false);
    })(inp, counter);
  }
  updateLiveSummary();
}

function checkName(inp, force) {
  var ok = isQuadName(inp.value);
  var hasVal = inp.value.trim() !== '';
  var show = !ok && (force || hasVal);
  var field = inp.closest('.field');
  if (field) {
    field.classList.toggle('bad', show);
    field.classList.toggle('good', ok);
  }
  return ok;
}

function validateNames() {
  var inputs = document.querySelectorAll('.st-name');
  var firstBad = null;
  var all = inputs.length > 0;
  inputs.forEach(function (inp) {
    var ok = checkName(inp, true);
    var badge = inp.closest('.field').querySelector('.word-badge');
    if (badge) {
      badge.classList.toggle('is-ok', ok);
      badge.classList.toggle('is-bad', !ok);
    }
    if (!ok) { all = false; if (!firstBad) firstBad = inp; }
  });
  if (firstBad) {
    firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
    try { firstBad.focus({ preventScroll: true }); } catch (e) { firstBad.focus(); }
  }
  return all;
}

function studentNames() {
  var out = [];
  document.querySelectorAll('.st-name').forEach(function (inp) {
    out.push(inp.value.trim().replace(/\s+/g, ' '));
  });
  return out;
}

document.querySelectorAll('.count-opt').forEach(function (b) {
  b.addEventListener('click', function () {
    state.students = Number(b.dataset.count);
    document.querySelectorAll('.count-opt').forEach(function (o) { o.classList.toggle('is-on', o === b); });
    $('count-err').classList.remove('show');
    renderNames(state.students);
  });
});

/* ============ نسخ رقم فودافون كاش ============ */
$('copy-vf').addEventListener('click', function () {
  var btn = this;
  copyText(CONFIG.vodafoneNumber, 'تم نسخ رقم فودافون كاش: ' + CONFIG.vodafoneNumber);
  btn.classList.add('is-copied');
  btn.innerHTML = '<i class="fas fa-check"></i><span>تم النسخ</span>';
  setTimeout(function () {
    btn.classList.remove('is-copied');
    btn.innerHTML = '<i class="far fa-copy"></i><span>نسخ</span>';
  }, 1800);
});

/* ============ رفع الصورة (سحب وإفلات + معاينة) ============ */
function setBad(id, bad) {
  var el = $(id);
  var field = el ? el.closest('.field') : null;
  if (field) field.classList.toggle('bad', bad);
}

function shortName(n) {
  if (!n || n.length <= 32) return n;
  return n.slice(0, 31) + '…';
}

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function clearShotFile() {
  if (state.shotPreviewUrl) {
    try { URL.revokeObjectURL(state.shotPreviewUrl); } catch (e) {}
  }
  state.shotFile = null;
  state.shotPreviewUrl = '';
  $('shot').value = '';
  $('drop-empty').hidden = false;
  $('drop-preview').hidden = true;
  $('preview-img').src = '';
  $('file-hint').textContent = '—';
  $('file-size').textContent = '—';
  updateLiveSummary();
}

function handleShotFile(f) {
  if (!f) {
    clearShotFile();
    return;
  }
  if (!f.type || f.type.indexOf('image/') !== 0) {
    showToast('اختار ملف صورة فقط (JPG / PNG / WEBP)', 'err');
    setBad('shot', true);
    return;
  }
  if (f.size > CONFIG.maxImageBytes) {
    showToast('حجم الصورة أكبر من 32 ميجابايت', 'err');
    setBad('shot', true);
    return;
  }

  if (state.shotPreviewUrl) {
    try { URL.revokeObjectURL(state.shotPreviewUrl); } catch (e) {}
  }
  state.shotFile = f;
  state.shotPreviewUrl = URL.createObjectURL(f);

  setBad('shot', false);
  $('drop-empty').hidden = true;
  $('drop-preview').hidden = false;
  $('preview-img').src = state.shotPreviewUrl;
  $('file-hint').textContent = shortName(f.name);
  $('file-size').textContent = formatBytes(f.size);
  updateLiveSummary();
}

$('shot').addEventListener('change', function () {
  handleShotFile(this.files[0]);
});

$('file-remove').addEventListener('click', function (e) {
  e.preventDefault();
  e.stopPropagation();
  clearShotFile();
});

// السحب والإفلات
var dropzone = $('dropzone');
['dragenter', 'dragover'].forEach(function (ev) {
  dropzone.addEventListener(ev, function (e) {
    e.preventDefault();
    e.stopPropagation();
    dropzone.classList.add('is-drag');
  });
});
['dragleave', 'drop'].forEach(function (ev) {
  dropzone.addEventListener(ev, function (e) {
    e.preventDefault();
    e.stopPropagation();
    dropzone.classList.remove('is-drag');
  });
});
dropzone.addEventListener('drop', function (e) {
  var dt = e.dataTransfer;
  if (dt && dt.files && dt.files.length) {
    handleShotFile(dt.files[0]);
  }
});

/* ============ رقم الموبايل ============ */
function toLatinDigits(v) {
  return (v || '')
    .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
    .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
}

$('phone').addEventListener('input', function () {
  var v = toLatinDigits(this.value).replace(/[^0-9]/g, '');
  if (v.length > 11) v = v.slice(0, 11);
  if (v !== this.value) this.value = v;
  var ok = /^01[0-9]{9}$/.test(v);
  $('phone-counter').textContent = v.length + '/11';
  $('phone-counter').classList.toggle('is-ok', ok);
  $('phone-field').classList.toggle('good', ok);
  if (ok) setBad('phone', false);
  updateLiveSummary();
});

/* ============ رفع الصورة مع نسبة تقدم حقيقية ============ */
function uploadToImgBB(file, onProgress) {
  return new Promise(function (resolve, reject) {
    var fd = new FormData();
    fd.append('image', file);
    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://api.imgbb.com/1/upload?key=' + CONFIG.imgbbKey, true);
    xhr.upload.onprogress = function (e) {
      if (e.lengthComputable && onProgress) {
        var pct = Math.min(96, Math.round((e.loaded / e.total) * 100));
        onProgress(pct);
      }
    };
    xhr.onload = function () {
      try {
        var json = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300 && json && json.success && json.data && json.data.url) {
          resolve(json.data.url);
        } else {
          reject(new Error('upload failed'));
        }
      } catch (err) {
        reject(err);
      }
    };
    xhr.onerror = function () { reject(new Error('network error')); };
    xhr.ontimeout = function () { reject(new Error('timeout')); };
    xhr.timeout = 30000;
    xhr.send(fd);
  });
}

/* ============ تأكيد الطلب ============ */
$('confirm').addEventListener('click', async function () {
  var btn = this;
  var phone = toLatinDigits($('phone').value).replace(/[^0-9]/g, '');
  var file = state.shotFile || ($('shot').files && $('shot').files[0]);

  if (!state.students) {
    $('count-err').classList.add('show');
    $('count-opts').scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('اختار عدد الطلاب الأول', 'err');
    return;
  }

  var phoneOk = /^01[0-9]{9}$/.test(phone);
  var fileOk = !!file;
  setBad('phone', !phoneOk);
  setBad('shot', !fileOk);

  if (!validateNames()) {
    showToast('تأكد من كتابة أسماء الطلاب رباعية', 'err');
    return;
  }

  if (!fileOk) {
    $('dropzone').scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('ارفع صورة سكرين التحويل الأول', 'err');
    return;
  }

  if (!phoneOk) {
    $('phone').scrollIntoView({ behavior: 'smooth', block: 'center' });
    try { $('phone').focus({ preventScroll: true }); } catch (e) { $('phone').focus(); }
    showToast('اكتب رقم موبايل صحيح مكون من 11 رقم ويبدأ بـ 01', 'err');
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>بنجهّز طلبك...</span>';
  $('upload-status').hidden = false;
  $('bar-fill').style.width = '12%';
  $('bar-pct').textContent = '12%';

  var shotUrl = '';
  var failed = false;
  try {
    shotUrl = await uploadToImgBB(file, function (pct) {
      var val = Math.max(12, pct);
      $('bar-fill').style.width = val + '%';
      $('bar-pct').textContent = val + '%';
    });
    $('bar-fill').style.width = '100%';
    $('bar-pct').textContent = '100%';
  } catch (e) {
    console.error(e);
    failed = true;
    $('bar-fill').style.width = '100%';
    $('bar-pct').textContent = '—';
  }

  state.order = {
    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
    phone: phone,
    year: state.yearLabel,
    subject: state.subjects.join('، '),
    subjects: state.subjects.slice(),
    topics: state.subjects.map(function (s) { return { subject: s, topic: topicValue(s) }; }),
    total: totalPrice(),
    students: studentNames(),
    shotUrl: shotUrl,
    failed: failed,
    date: new Date().toISOString()
  };
  saveOrder(state.order);
  updateHistoryBadge();
  fillDone(state.order);

  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-check-circle"></i> <span>تأكيد الطلب</span>';
  $('upload-status').hidden = true;
  $('bar-fill').style.width = '0%';

  if (failed) {
    showToast('تعذّر رفع الصورة تلقائياً — ابعتها في شات واتساب', 'info');
  } else {
    showToast('تم تجهيز طلبك بنجاح!');
  }

  goStep(5);
  startCountdown();
});

/* ============ العد التنازلي قبل فتح واتساب ============ */
var countTimer = null;
var RING_CIRC = 94.25;

function startCountdown() {
  var box = $('count');
  var num = $('count-n');
  var unit = $('count-u');
  var ring = $('count-ring-fg');
  var left = 3;

  clearInterval(countTimer);
  box.hidden = false;
  num.textContent = left;
  unit.textContent = 'ثواني';
  if (ring) ring.style.strokeDashoffset = '0';

  countTimer = setInterval(function () {
    left -= 1;
    if (left <= 0) {
      clearInterval(countTimer);
      box.hidden = true;
      openWhatsApp();
      return;
    }
    num.textContent = left;
    unit.textContent = left === 1 ? 'ثانية' : (left === 2 ? 'ثانيتين' : 'ثواني');
    if (ring) ring.style.strokeDashoffset = String(RING_CIRC * (1 - left / 3));
  }, 1000);
}

function stopCountdown() {
  clearInterval(countTimer);
  var box = $('count');
  if (box) box.hidden = true;
}

function openWhatsApp() {
  if (!state.order) return;
  var url = waUrl(state.order);
  var win = null;
  try { win = window.open(url, '_blank'); } catch (e) { win = null; }
  if (win && !win.closed) {
    $('wa-hint').textContent = 'واتساب فتح في تاب جديد. دوس إرسال جوه واتساب عشان الطلب يوصلنا.';
    return;
  }
  window.location.href = url;
}

$('count-stop').addEventListener('click', function () {
  stopCountdown();
  $('wa-hint').textContent = 'الطلب محفوظ. دوس الزرار عشان يتبعت. مش بيوصلنا غير لما تبعته.';
});

/* ============ ملء صفحة التأكيد ============ */
function fillDone(o) {
  $('order-id').textContent = o.id;
  $('out-year').textContent = o.year;
  $('out-subject').textContent = o.subject;
  $('out-price').textContent = (o.subjects && o.subjects.length > 1)
    ? (o.total + ' جنيه (' + CONFIG.pricePerSubject + ' × ' + o.subjects.length + ')')
    : (o.total + ' جنيه');
  $('out-count').textContent = o.students.length + ' طلاب';

  var outTopics = $('out-topics');
  if (outTopics) {
    outTopics.innerHTML = '';
    (o.topics || []).forEach(function (row) {
      var line = document.createElement('div');
      line.className = 'topic-mini-row';
      var nm = document.createElement('b');
      nm.textContent = row.subject;
      var tx = document.createElement('span');
      tx.textContent = row.topic || '—';
      line.appendChild(nm);
      line.appendChild(tx);
      outTopics.appendChild(line);
    });
  }

  var box = $('out-names');
  box.innerHTML = '';
  o.students.forEach(function (n, i) {
    var row = document.createElement('span');
    row.className = 'out-name';
    var num = document.createElement('b');
    num.className = 'out-name-n mono';
    num.textContent = String(i + 1);
    var txt = document.createElement('span');
    txt.textContent = n;
    row.appendChild(num);
    row.appendChild(txt);
    box.appendChild(row);
  });

  $('out-phone').textContent = o.phone;
  var outShot = $('out-shot');
  outShot.textContent = o.failed ? 'مش اترفع، ابعته في الواتساب' : 'تم الرفع بنجاح';
  outShot.className = o.failed ? 'shot-warn' : 'shot-ok';
  $('send-wa').href = waUrl(o);
}

/* ============ رسالة الواتساب ============ */
function waMessage(o) {
  var shot = o.shotUrl ? ('🖼️ *سكرين التحويل:*\n' + o.shotUrl) : '🖼️ *سكرين التحويل:* (هبعته في الشات)';
  var names = o.students.map(function (n, i) { return (i + 1) + '. ' + n; }).join('\n');
  var subjectsList = (o.subjects || []).map(function (x, i) {
    var t = topicFor(o, x);
    return (i + 1) + '. ' + x + (t ? (' — الموضوع: ' + t) : '');
  }).join('\n');
  return '🔔 *طلب مشروع جديد*\n\n' +
    '📋 *رقم الطلب:* ' + o.id + '\n' +
    '🎓 *السنة:* ' + o.year + '\n' +
    '📚 *المواد والمواضيع:*\n' + subjectsList + '\n' +
    '👥 *الطلاب:*\n' + names + '\n\n' +
    '💰 *السعر:* ' + o.total + ' جنيه (' + CONFIG.pricePerSubject + ' × ' + (o.subjects ? o.subjects.length : 1) + ')\n' +
    '📱 *هاتف التحويل:* ' + o.phone + '\n\n' +
    shot + '\n\n' +
    '✅ يرجى متابعة المشروع.';
}

function waUrl(o) {
  return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(waMessage(o));
}

$('send-wa').addEventListener('click', function (e) {
  if (!state.order) { e.preventDefault(); return; }
  stopCountdown();
  this.href = waUrl(state.order);
  this.target = '_blank';
});

$('copy-order-id').addEventListener('click', function () {
  if (!state.order) return;
  copyText(state.order.id, 'تم نسخ رقم الطلب: ' + state.order.id);
});

$('copy-wa-msg').addEventListener('click', function () {
  if (!state.order) return;
  copyText(waMessage(state.order), 'تم نسخ رسالة الطلب كاملة');
});

/* ============ طلب جديد ============ */
$('again').addEventListener('click', function () {
  stopCountdown();
  clearShotFile();
  state = {
    step: 1,
    maxStep: 1,
    year: null,
    yearLabel: '',
    subjects: [],
    topics: {},
    activePath: 'all',
    searchQuery: '',
    students: 0,
    shotFile: null,
    shotPreviewUrl: '',
    order: null
  };
  $('phone').value = '';
  $('phone-counter').textContent = '0/11';
  $('phone-counter').classList.remove('is-ok');
  $('phone-field').classList.remove('good');
  $('subject-search').value = '';
  setBad('phone', false);
  setBad('shot', false);
  $('count-err').classList.remove('show');
  $('wa-hint').textContent = 'مهم: دوس إرسال جوه واتساب. الطلب مش بيوصلنا غير لما تبعته بنفسك.';
  document.querySelectorAll('.count-opt').forEach(function (o) { o.classList.remove('is-on'); });
  renderNames(0);
  renderSubjects();
  updatePickBar();
  goStep(1);
});

/* ============ حفظ وعرض الطلبات السابقة ============ */
function loadOrders() {
  try {
    var list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function saveOrder(o) {
  try {
    var list = loadOrders();
    list.push(o);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error(e);
  }
}

function updateHistoryBadge() {
  var list = loadOrders();
  var badge = $('history-badge');
  if (!badge) return;
  if (list.length > 0) {
    badge.hidden = false;
    badge.textContent = list.length > 9 ? '9+' : String(list.length);
  } else {
    badge.hidden = true;
  }
}

function formatArabicDate(iso) {
  try {
    var d = new Date(iso);
    return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return '';
  }
}

function renderHistory() {
  var list = loadOrders().slice().reverse();
  var body = $('history-list');
  var foot = $('history-foot');
  body.innerHTML = '';

  if (!list.length) {
    foot.hidden = true;
    var empty = document.createElement('div');
    empty.className = 'drawer-empty';
    empty.innerHTML = '<i class="fas fa-box-open"></i><strong>مفيش طلبات محفوظة لسه</strong><span>أي طلب بتعمله هيظهر هنا تلقائياً</span>';
    body.appendChild(empty);
    return;
  }

  foot.hidden = false;
  list.forEach(function (o) {
    var card = document.createElement('article');
    card.className = 'h-card';

    var top = document.createElement('div');
    top.className = 'h-top';
    var idEl = document.createElement('strong');
    idEl.className = 'mono';
    idEl.dir = 'ltr';
    idEl.textContent = o.id || '—';
    var dt = document.createElement('span');
    dt.className = 'h-date';
    dt.textContent = formatArabicDate(o.date);
    top.appendChild(idEl);
    top.appendChild(dt);

    var yr = document.createElement('p');
    yr.className = 'h-meta';
    yr.textContent = (o.year || '') + ' • ' + (o.students ? o.students.length + ' طلاب' : '');

    var sub = document.createElement('p');
    sub.className = 'h-sub';
    sub.textContent = o.subject || (o.subjects || []).join('، ');

    var tp = document.createElement('p');
    tp.className = 'h-topics';
    tp.textContent = (o.topics || []).map(function (t) { return t.subject + ': ' + t.topic; }).join(' • ');

    var bot = document.createElement('div');
    bot.className = 'h-bot';
    var pr = document.createElement('strong');
    pr.className = 'mono h-price';
    pr.textContent = (o.total || 0) + ' ج.م';

    var actions = document.createElement('div');
    actions.className = 'h-actions';
    var cBtn = document.createElement('button');
    cBtn.type = 'button';
    cBtn.className = 'h-btn';
    cBtn.innerHTML = '<i class="far fa-copy"></i>';
    cBtn.title = 'نسخ رقم الطلب';
    cBtn.addEventListener('click', function () { copyText(o.id, 'تم نسخ رقم الطلب: ' + o.id); });

    var wBtn = document.createElement('a');
    wBtn.className = 'h-btn wa';
    wBtn.href = waUrl(o);
    wBtn.target = '_blank';
    wBtn.rel = 'noopener';
    wBtn.innerHTML = '<i class="fab fa-whatsapp"></i> واتساب';

    actions.appendChild(cBtn);
    actions.appendChild(wBtn);
    bot.appendChild(pr);
    bot.appendChild(actions);

    card.appendChild(top);
    card.appendChild(yr);
    card.appendChild(sub);
    if (tp.textContent) card.appendChild(tp);
    card.appendChild(bot);
    body.appendChild(card);
  });
}

function openHistory() {
  renderHistory();
  $('drawer-backdrop').hidden = false;
  requestAnimationFrame(function () {
    $('drawer-backdrop').classList.add('is-open');
    $('history-drawer').classList.add('is-open');
    $('history-drawer').setAttribute('aria-hidden', 'false');
  });
}

function closeHistory() {
  $('drawer-backdrop').classList.remove('is-open');
  $('history-drawer').classList.remove('is-open');
  $('history-drawer').setAttribute('aria-hidden', 'true');
  setTimeout(function () { $('drawer-backdrop').hidden = true; }, 260);
}

$('open-history').addEventListener('click', openHistory);
$('close-history').addEventListener('click', closeHistory);
$('drawer-backdrop').addEventListener('click', closeHistory);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && $('history-drawer').classList.contains('is-open')) closeHistory();
});

var clearArmed = false;
var clearTimer = null;
$('clear-history').addEventListener('click', function () {
  var btn = this;
  if (!clearArmed) {
    clearArmed = true;
    btn.innerHTML = '<i class="fas fa-triangle-exclamation"></i> اضغط تاني للتأكيد';
    clearTimer = setTimeout(function () {
      clearArmed = false;
      btn.innerHTML = '<i class="fas fa-trash-can"></i> مسح السجل';
    }, 3200);
    return;
  }
  clearTimeout(clearTimer);
  clearArmed = false;
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  btn.innerHTML = '<i class="fas fa-trash-can"></i> مسح السجل';
  updateHistoryBadge();
  renderHistory();
  showToast('تم مسح سجل الطلبات', 'info');
});

/* ============ الهيدر عند التمرير ============ */
(function () {
  var nav = $('nav');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 12); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ============ الأسئلة الشائعة ============ */
(function () {
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      items.forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ============ التهيئة الأولية ============ */
$('year').textContent = new Date().getFullYear();
updateHistoryBadge();
updateLiveSummary();
