// The generated message is always a request, never a confirmation.
export const words = {
  en: {
    title: 'Visit planner',
    first: 'First visit',
    close: 'Close planner',
    back: 'Back',
    next: 'Continue',
    startOver: 'Start over',
    review: 'Create my brief',
    step: ['Visit type', 'Questions', 'Preferences', 'Your brief'],
    heading: [
      'What brings you in?',
      'What would you like to ask?',
      'When suits you?',
      'Your visit brief',
    ],
    intro: [
      'Choose one topic. If you’re unsure, start with a first visit.',
      'Keep the questions that matter to you. You can also skip this step.',
      'Choose the day and time you’d like to request. Your dentist will confirm availability.',
      'Copy the request for your dentist and take your question list with you.',
    ],
    note: 'Nothing is sent or booked here. Your choices stay on this page.',
    photo: ['A place to start', 'For your dentist', 'Your preference', 'Ready to take along'],
    questionCount: (n) => (n === 1 ? '1 question selected' : n + ' questions selected'),
    custom: {
      first: [
        'What will happen during my first visit?',
        'Should I bring any past dental records?',
        'How often should I come back for check-ups?',
      ],
      clean: [
        'Does this visit include both a check-up and a cleaning?',
        'How can I clean hard-to-reach areas at home?',
        'What can make a cleaning more comfortable?',
      ],
      align: [
        'Would clear aligners suit my teeth and bite?',
        'How often would I need reviews during treatment?',
        'What would I need to do after the last tray?',
      ],
      repair: [
        'What are my options for restoring this tooth?',
        'Which materials could you use, and why?',
        'How many appointments might I need?',
      ],
      brighten: [
        'Is whitening suitable for my teeth?',
        'Would whitening affect the colour of existing dental work?',
        'What can I expect in terms of sensitivity?',
      ],
    },
    common: [
      'Could I have an itemised estimate before we start?',
      'Is there anything I should do before the appointment?',
      'Can we agree on a signal if I need a break?',
    ],
    day: 'Preferred day',
    time: 'Time of day',
    days: ['Any weekday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    times: ['Any time', 'Morning', 'Afternoon'],
    topics: {
      first: 'arrange my first dental visit',
      clean: 'arrange a check-up and cleaning',
      align: 'discuss clear aligners',
      repair: 'discuss options for restoring a tooth',
      brighten: 'discuss teeth whitening',
    },
    message(service, day, time) {
      const preferred = day
        ? this.days[day] + (time === 1 ? ' mornings' : time === 2 ? ' afternoons' : 's')
        : time === 1
          ? 'Weekday mornings'
          : time === 2
            ? 'Weekday afternoons'
            : 'Weekdays';
      return `Hello, I’d like to ${this.topics[service]}. ${preferred} work well for me. Could you suggest an available appointment? Thank you.`;
    },
    request: 'Appointment request',
    questions: 'Questions for my visit',
    copy: 'Copy request',
    copied: 'Request copied',
    manual: 'Select and copy the text below.',
    print: 'Print brief',
    download: 'Save as text',
    downloaded: 'Text file prepared',
    noBooking: 'This is a personal planning note. No appointment has been made.',
    add: 'Choose questions',
    changes: 'Edit questions',
  },
  de: {
    title: 'Besuchsplaner',
    first: 'Erster Besuch',
    close: 'Planer schließen',
    back: 'Zurück',
    next: 'Weiter',
    startOver: 'Neu beginnen',
    review: 'Zur Übersicht',
    step: ['Anliegen', 'Fragen', 'Wunschzeit', 'Übersicht'],
    heading: [
      'Was führt Sie zu uns?',
      'Was möchten Sie fragen?',
      'Wann passt es Ihnen?',
      'Ihre Übersicht',
    ],
    intro: [
      'Wählen Sie ein Anliegen. Falls Sie unsicher sind, wählen Sie „Erster Besuch“.',
      'Wählen Sie die Fragen, die Sie interessieren. Sie können diesen Schritt auch überspringen.',
      'Ihre Wunschzeit erscheint in der Anfrage. Es werden keine freien Termine angezeigt.',
      'Kopieren Sie die Anfrage für Ihre Praxis und nehmen Sie Ihre Fragen zum Termin mit.',
    ],
    note: 'Es wird nichts versendet oder gebucht. Ihre Auswahl bleibt auf dieser Seite.',
    photo: ['Ihr Anliegen', 'Für das Gespräch', 'Ihre Wunschzeit', 'Zum Mitnehmen'],
    questionCount: (n) => (n === 1 ? '1 Frage ausgewählt' : n + ' Fragen ausgewählt'),
    custom: {
      first: [
        'Wie läuft der erste Termin ab?',
        'Soll ich Unterlagen aus meiner bisherigen Praxis mitbringen?',
        'In welchen Abständen empfehlen Sie mir eine Kontrolle?',
      ],
      clean: [
        'Sind Kontrolle und Zahnreinigung im Termin enthalten?',
        'Wie erreiche ich beim Putzen auch schwierige Stellen?',
        'Wie lässt sich die Zahnreinigung angenehmer gestalten?',
      ],
      align: [
        'Passen transparente Schienen zu meiner Zahn- und Kieferstellung?',
        'Wie häufig sind Kontrollen nötig?',
        'Was muss ich nach der letzten Schiene beachten?',
      ],
      repair: [
        'Welche Möglichkeiten gibt es, den Zahn zu erhalten?',
        'Welche Materialien kommen infrage und warum?',
        'Wie viele Termine brauche ich voraussichtlich?',
      ],
      brighten: [
        'Eignen sich meine Zähne für eine Aufhellung?',
        'Wie wirkt sich die Aufhellung auf die Farbe von Füllungen oder Kronen aus?',
        'Könnten meine Zähne empfindlicher werden?',
      ],
    },
    common: [
      'Kann ich vorab eine genaue Kostenaufstellung erhalten?',
      'Sollte ich vor dem Termin etwas beachten?',
      'Können wir ein Zeichen für eine Pause vereinbaren?',
    ],
    day: 'Wunschtag',
    time: 'Tageszeit',
    days: ['Jeder Wochentag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'],
    times: ['Jederzeit', 'Vormittags', 'Nachmittags'],
    topics: {
      first: 'gern einen ersten Besuch in Ihrer Praxis vereinbaren',
      clean: 'gern einen Termin zur Kontrolle und Zahnreinigung vereinbaren',
      align: 'mich gern zu transparenten Zahnschienen beraten lassen',
      repair: 'mich gern zu den Möglichkeiten einer Zahnreparatur beraten lassen',
      brighten: 'mich gern zur Zahnaufhellung beraten lassen',
    },
    message(service, day, time) {
      const preferred = day ? this.days[day] + 's' : 'Unter der Woche';
      return `Guten Tag, ich möchte ${this.topics[service]}. ${preferred} passt es mir${['', ' vormittags', ' nachmittags'][time]} gut. Hätten Sie einen passenden Termin für mich? Vielen Dank.`;
    },
    request: 'Terminanfrage',
    questions: 'Meine Fragen',
    copy: 'Anfrage kopieren',
    copied: 'Anfrage kopiert',
    manual: 'Markieren und kopieren Sie den Text unten.',
    print: 'Drucken',
    download: 'Text speichern',
    downloaded: 'Textdatei erstellt',
    noBooking: 'Diese Übersicht dient zur Vorbereitung. Es wurde kein Termin vereinbart.',
    add: 'Fragen auswählen',
    changes: 'Fragen ändern',
  },
  ar: {
    title: 'تخطيط الزيارة',
    first: 'زيارة أولى',
    close: 'إغلاق المخطّط',
    back: 'رجوع',
    next: 'متابعة',
    startOver: 'البدء من جديد',
    review: 'إعداد الملخّص',
    step: ['نوع الزيارة', 'الأسئلة', 'الوقت المناسب', 'الملخّص'],
    heading: ['ما سبب زيارتك؟', 'ماذا تودّ أن تسأل؟', 'ما الوقت الذي يناسبك؟', 'ملخّص زيارتك'],
    intro: [
      'اختر موضوعًا واحدًا. إن لم تكن متأكدًا، فاختر «زيارة أولى».',
      'اختر الأسئلة التي تهمّك لطرحها على طبيب الأسنان. يمكنك أيضًا تخطّي هذه الخطوة.',
      'اختر الوقت الذي تفضّله لإضافته إلى طلبك. هذه الخيارات لا تعني توافر مواعيد.',
      'انسخ نصّ الطلب لإرساله إلى عيادتك وخذ قائمة أسئلتك معك إلى الموعد.',
    ],
    note: 'لن يُرسل أي طلب أو يُحجز أي موعد. تبقى اختياراتك في هذه الصفحة.',
    photo: ['موضوع الزيارة', 'للنقاش مع الطبيب', 'الوقت المفضّل', 'جاهز للزيارة'],
    questionCount: (n) =>
      ['لم تختر أي أسئلة', 'سؤال واحد', 'سؤالان', '٣ أسئلة', '٤ أسئلة', '٥ أسئلة', '٦ أسئلة'][n],
    custom: {
      first: [
        'ماذا تتضمّن الزيارة الأولى؟',
        'هل أحضر تقارير أو صورًا سابقة لأسناني؟',
        'كم مرّة تنصحونني بإجراء فحص دوري؟',
      ],
      clean: [
        'هل يشمل الموعد الفحص والتنظيف معًا؟',
        'كيف أنظّف المناطق التي يصعب الوصول إليها؟',
        'كيف يمكن جعل جلسة التنظيف أكثر راحة؟',
      ],
      align: [
        'هل يناسب التقويم الشفّاف وضع أسناني وإطباق الفكّين؟',
        'كم مرّة سأحتاج إلى زيارة العيادة أثناء العلاج؟',
        'ما الذي ينبغي فعله بعد الانتهاء من آخر قالب؟',
      ],
      repair: [
        'ما الخيارات المتاحة لترميم السنّ؟',
        'ما المواد التي يمكن استخدامها ولماذا؟',
        'كم زيارة قد أحتاج إليها؟',
      ],
      brighten: [
        'هل يناسب التبييض أسناني؟',
        'هل يؤثّر التبييض على لون الحشوات أو التيجان الموجودة؟',
        'هل يُحتمل أن تزداد حساسية أسناني؟',
      ],
    },
    common: [
      'هل يمكنني الحصول على تفاصيل التكلفة قبل البدء؟',
      'هل عليّ الاستعداد للموعد بطريقة معيّنة؟',
      'هل يمكن أن نتّفق على إشارة إذا احتجت إلى استراحة؟',
    ],
    day: 'اليوم المفضّل',
    time: 'الفترة المفضّلة',
    days: ['أيّ يوم عمل', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
    times: ['أيّ وقت', 'صباحًا', 'بعد الظهر'],
    topics: {
      first: 'حجز موعد لزيارة أولى',
      clean: 'حجز موعد لفحص أسناني وتنظيفها',
      align: 'الاستفسار عن التقويم الشفّاف',
      repair: 'مناقشة خيارات ترميم أحد الأسنان',
      brighten: 'الاستفسار عن تبييض الأسنان',
    },
    message(service, day, time) {
      const preferred = day ? 'يوم ' + this.days[day] : 'أيّ يوم عمل';
      return `مرحبًا، أودّ ${this.topics[service]}. يناسبني ${preferred}${['', ' صباحًا', ' بعد الظهر'][time]}. هل يمكنكم اقتراح موعد متاح؟ شكرًا لكم.`;
    },
    request: 'نصّ طلب الموعد',
    questions: 'أسئلتي للزيارة',
    copy: 'نسخ الطلب',
    copied: 'تم نسخ الطلب',
    manual: 'حدّد النص أدناه وانسخه.',
    print: 'طباعة الملخّص',
    download: 'حفظ كنصّ',
    downloaded: 'أُعدّ الملف النصّي',
    noBooking: 'هذا ملخّص شخصي للتحضير للزيارة. لم يُحجز أي موعد.',
    add: 'اختيار الأسئلة',
    changes: 'تعديل الأسئلة',
  },
};
