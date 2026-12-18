(function () {
  'use strict';

  /* ============================================================
     Данные опросника
     ============================================================ */

  // 100 утверждений в порядке, заданном спецификацией (перемежение шкал)
  const QUESTIONS = [
    '«Я часто терпеливо переношу сложные или несправедливые обстоятельства, веря, что со временем всё само наладится.»',
    '«В близких отношениях я нередко подстраиваюсь под настроение, вкусы и ожидания партнёра так сильно, что теряю ощущение себя.»',
    '«Чтобы не тратить лишние силы, я привыкла приглушать свои чувства и не ждать от себя слишком многого.»',
    '«Мне жизненно важно постоянно быть в кругу людей и в курсе событий, иначе я теряю опору.»',
    '«Когда мне делают комплименты или пытаются порадовать, я нередко обесцениваю это или отмахиваюсь.»',
    '«Я умею отпускать контроль и доверять людям без жёсткого надзора и жёстких правил.»',
    '«Через оттачивание навыков и кропотливый труд мне проще чувствовать опору и ценность, чем через открытое проявление чувств.»',
    '«В разговоре я нередко делюсь личными переживаниями или уязвимыми деталями, о чём позже жалею.»',
    '«Я редко испытываю страх «разоблачения» — если чего-то не знаю или не умею, признаю это без стыда.»',
    '«Я отвечаю честно и осознанно, даже если некоторые формулировки кажутся похожими друг на друга.»',
    '«В трудные периоды мне проще ждать подходящего момента или помощи со стороны, чем самой менять положение дел.»',
    '«Если ради любви или дружбы приходится идти на серьёзные жертвы, я воспринимаю это как естественную плату за близость.»',
    '«Я хорошо чувствую свои эмоциональные отклики и умею замечать, что именно возвращает мне силы.»',
    '«С возрастом я всё яснее вижу скрытые мотивы людей и умею сохранять спокойную внутреннюю дистанцию.»',
    '«Я умею принимать удовольствие, отдых и тёплые слова без чувства вины и внутренней настороженности.»',
    '«Мысль о старении вызывает у меня тревогу или внутреннее сопротивление.»',
    '«Нередко я трачу слишком много времени и сил на доработку деталей, из-за чего откладываю завершение или отдых.»',
    '«Я редко попадаю в ситуации, когда меня втягивают во что-то нежелательное из-за излишней доверчивости.»',
    '«Иногда мне кажется, что я ношу непривычную или тесноватую для себя роль, но ещё не готова сбросить её открыто.»',
    '«Если вы сейчас читаете этот вопрос, пожалуйста, выберите вариант «Совершенно не согласна» (1).»',
    '«Если я добросовестно справляюсь с чужими поручениями и трудностями, рано или поздно это должно быть справедливо оценено.»',
    '«В значимых разговорах я ясно обозначаю свою точку зрения, даже когда она отличается от мнения близких.»',
    '«Даже когда вокруг происходит что-то важное, внутри меня часто сохраняется тишина и эмоциональная отстранённость.»',
    '«Иногда я отстраняюсь от близких и знакомых так сильно, что между нами образуется холодная стена.»',
    '«Внутри меня часто накапливается глухая тяжесть или недовольство, которым трудно найти выход.»',
    '«Когда кто-то пытается выйти из-под моего влияния или сделать по-своему, я часто чувствую раздражение или угрозу.»',
    '«Я не боюсь выглядеть новичком или сделать что-то неловко, когда осваиваю новое.»',
    '«Когда мне обещают быструю помощь или лёгкий путь, я склонна верить этому, даже если внутренний голос подсказывает осторожность.»',
    '«Я чувствую, что во мне скрыто гораздо больше способностей и глубины, чем проявляется в моей обычной жизни.»',
    '«Я внимательно читаю каждое утверждение перед тем, как выбрать вариант ответа.»',
    '«Столкнувшись с неблагоприятной ситуацией, я предпочитаю действовать сама и не ждать, пока кто-то придёт и всё изменит.»',
    '«Когда мне больно или некомфортно в отношениях, я чаще замалчиваю это, чтобы не создавать напряжения.»',
    '«Мне кажется, что мои внутренние ресурсы сейчас «уснули» и ждут особого толчка или подходящих условий.»',
    '«Принимая важные решения, я предпочитаю полагаться на общепринятые правила и мнение большинства.»',
    '«Мне кажется, что «просто радоваться жизни» — не про меня или сейчас неуместно.»',
    '«Я спокойно отношусь к своему возрасту и принимаю изменения во внешности и статусе как естественный этап жизни.»',
    '«Когда отношения или личная жизнь кажутся сложными и непредсказуемыми, мне проще сбежать в понятную и управляемую работу.»',
    '«Я склонна быстро доверять новым знакомым и открываться им раньше, чем успею узнать их поближе.»',
    '«Мне бывает страшно показать свои сильные стороны или настоящие идеи, чтобы не оказаться под пристальным оценивающим взглядом.»',
    '«Для проверки внимания в этом пункте отметьте, пожалуйста, «Полностью согласна» (5).»',
    '«Мне свойственно мириться с нехваткой внимания, ресурсов или признания в надежде на грядущие перемены к лучшему.»',
    '«Я способна заботиться о близких, не отказываясь при этом от собственных интересов и личного пространства.»',
    '«Я редко чувствую себя эмоционально «замороженной» — чаще я способна живо реагировать на события и людей.»',
    '«У меня есть собственные негласные правила и границы, которые я не готова менять ради чужого одобрения.»',
    '«Я спокойно смеюсь и позволяю себе быть лёгкой, когда для этого есть повод.»',
    '«Мне бывает непросто признать собственные уязвимости или слабости, потому что важно выглядеть сильной и безупречной.»',
    '«Мне трудно считать работу законченной, если в ней остаются даже мелкие недочёты или шероховатости.»',
    '«Мне бывает непросто сказать «стоп» или защитить свои границы, когда кто-то настойчиво вторгается в моё время, пространство или дела.»',
    '«Я спокойно проявляю свои таланты и знания, не боясь, что окружающие увидят во мне несоответствие или «обман».»',
    '«Заполняя длинные анкеты, я иногда начинаю отвечать на автомате, не вчитываясь в детали.»',
    '«Я умею вовремя уйти из ситуации, где приходится долго терпеть дискомфорт без реальных признаков изменений.»',
    '«Мне легче молча соответствовать чужим ожиданиям, чем рисковать быть непонятой или отвергнутой.»',
    '«Иногда мне легче ни к чему не стремиться и ни на что не надеяться, чем снова тратить силы на включённость.»',
    '«Мне бывает трудно сблизиться с другими людьми, даже когда мне хочется тепла и участия.»',
    '«Если день проходит слишком гладко и беззаботно, я чувствую внутреннее напряжение вместо покоя.»',
    '«Мне важно удерживать контроль над происходящим и не упускать рычаги влияния, даже если это создаёт напряжение вокруг.»',
    '«Когда внутри накапливается тревога или эмоциональное напряжение, я часто ухожу с головой в дела, навыки или сложные задачи.»',
    '«Прежде чем доверять людям или соглашаться на заманчивые предложения, я обычно присматриваюсь и проверяю надёжность.»',
    '«Порой мне кажется, что окружающие видят лишь мою внешнюю роль или «оболочку», не замечая того, какая я на самом деле.»',
    '«Пожалуйста, выберите здесь вариант «Скорее согласна» (4), чтобы подтвердить внимательное прохождение опроса.»',
    '«В глубине души я часто рассчитываю на счастливый случай или значимую встречу, которая перевернёт мою жизнь.»',
    '«Со временем я замечаю, что в отношениях накапливается усталость и обида из-за того, что мой собственный голос звучит слишком тихо.»',
    '«У меня часто возникает ощущение, что мои живые желания и энергия как будто поставлены на паузу.»',
    '«Я умею сочетать самостоятельность и мудрую взвешенность с готовностью быть открытой в нужных отношениях.»',
    '«Даже когда происходит что-то хорошее, мне бывает трудно по-настоящему порадоваться и расслабиться.»',
    '«Я остро реагирую на возрастные перемены и боюсь потерять привлекательность, свежесть или значимость.»',
    '«Я спокойно принимаю результат, который выполнен «достаточно хорошо», а не идеально, если он решает задачу.»',
    '«Если человек говорит уверенно и красиво, я нередко верю его словам, не сверяясь с реальными фактами.»',
    '«Когда мне удаётся что-то значимое, меня нередко охватывает тревога, что скоро обнаружится, будто я не так уж хороша в этом.»',
    '«Я стараюсь оценивать каждый пункт отдельно, а не повторять предыдущий ответ по инерции.»',
    '«Даже когда мне тяжело, я продолжаю выполнять большую часть рутины, надеясь, что терпение окупится.»',
    '«Ради сохранения близких отношений я часто отодвигаю собственные желания и потребности на второй план.»',
    '«Мне бывает сложно почувствовать яркие эмоции — ни сильной радости, ни острого отклика на происходящее.»',
    '«Мне комфортно жить в своём ритме и опираться на собственный опыт, даже если окружающие не разделяют мой выбор.»',
    '«Я часто ловлю себя на том, что мысленно ищу подвох или причину, почему приятное событие скоро закончится.»',
    '«Меня не пугает, когда рядом с кем-то или с возрастом меняется баланс внимания и влияния.»',
    '«Мне важно быть признанной как мастер своего дела или человек, который умеет справляться с самым сложным.»',
    '«Я часто отклоняюсь от намеченного пути или правил ради чужой просьбы или любопытства, а потом оказываюсь в неловкой или рискованной ситуации.»',
    '«Я готова открыто заявлять о своих возможностях, даже если пока не уверена на сто процентов, как всё сложится.»',
    '«В этом вопросе отметьте, пожалуйста, «Скорее не согласна» (2).»',
    '«Я редко строю планы в расчёте на «чудо» или внешнее спасение — привычнее опираться на понятные шаги.»',
    '«Мне бывает трудно открыто высказать своё несогласие, если боюсь обидеть значимого человека или испортить с ним контакт.»',
    '«Я легко откликаюсь на то, что меня увлекает, и чувствую живой интерес к жизни.»',
    '«В сложных ситуациях я чаще прислушиваюсь к своей интуиции и внутреннему чутью, чем к советам со стороны.»',
    '«Я легко позволяю себе радоваться мелочам и делюсь хорошим настроением с окружающими.»',
    '«В отношениях и в деле я нередко сравниваю себя с другими, чтобы убедиться, что остаюсь на высоте или впереди.»',
    '«Ошибки или неидеальные шаги вызывают у меня сильный дискомфорт, даже если никто другой их не замечает.»',
    '«Я хорошо чувствую, где проходят мои личные границы, и вовремя останавливаю тех, кто пытается их продавить.»',
    '«Я часто держу свои смелые замыслы и ресурсы при себе, дожидаясь более безопасного или подходящего момента.»',
    '«Мне легко сохранять сосредоточенность до конца заполнения опросника.»',
    '«Мне бывает трудно признать, что затянутое ожидание уже истощает меня, пока сохраняется хоть слабая надежда на перемены.»',
    '«Я умею спокойно отказать другому человеку, даже если знаю, что это может вызвать его недовольство.»',
    '«Нередко я живу в режиме «переждать этот этап», словно настоящая жизнь начнётся только когда-нибудь потом.»',
    '«Я легко чувствую себя в уединении и не боюсь оставаться наедине с собой.»',
    '«Мне привычнее сохранять серьёзность и сдержанность, чем проявлять открытую радость или восторг.»',
    '«Мне бывает тяжело спокойно принимать чужой успех или расцвет, если кажется, что это затмевает мои позиции.»',
    '«Я умею отложить задачи и не доводить их до совершенства, когда понимаю, что цена слишком высока.»',
    '«Мне бывает трудно заподозрить недобрые намерения или скрытую выгоду у человека, который выглядит приветливым.»',
    '«Мне бывает неловко, когда кто-то пытается «разглядеть» меня глубже привычного образа или заглянуть за кулисы моих решений.»',
    '«Если вы читаете этот пункт вдумчиво, выберите вариант «Затрудняюсь ответить» (3).»'
  ];

  // Варианты ответа 5-балльной шкалы Ликерта
  const LIKERT = [
    { value: 1, text: 'Совершенно не согласна' },
    { value: 2, text: 'Скорее не согласна' },
    { value: 3, text: 'Затрудняюсь ответить' },
    { value: 4, text: 'Скорее согласна' },
    { value: 5, text: 'Полностью согласна' }
  ];

  // 9 шкал архетипов: пункты (1-based) и реверс-пункты
  const SCALES = [
    {
      id: 1,
      name: 'Золушка',
      focus: 'терпеливое ожидание и надежда',
      items: [1, 11, 21, 31, 41, 51, 61, 71, 81, 91],
      reverse: [31, 51, 81],
      short: 'Терпеливое ожидание, вера в справедливость и надежда на лучшее.',
      desc: 'Вы умеете выдерживать сложные и несправедливые обстоятельства, верить в лучшее и доводить начатое до конца. Эта стойкость помогает не сдаваться, но иногда превращается в привычку ждать внешнего спасения вместо собственных шагов. Полезный вопрос себе: чего именно я жду — и что могу сделать уже сейчас?',
      resource: 'Стойкость, верность, умение выдерживать и доводить до конца.',
      risk: 'Пассивное ожидание, откладывание собственных решений.'
    },
    {
      id: 2,
      name: 'Русалочка',
      focus: 'жертвенное слияние и потеря голоса',
      items: [2, 12, 22, 32, 42, 52, 62, 72, 82, 92],
      reverse: [22, 42, 92],
      short: 'Жертвенная близость и потеря собственного голоса.',
      desc: 'Близость для вас связана с готовностью отдавать, подстраиваться и жертвовать. Вы тонко чувствуете другого и умеете создавать глубокую связь, но собственные желания и голос могут уходить на второй план. Со временем это оборачивается усталостью и обидой — поэтому так важно возвращать себе право говорить о своих потребностях.',
      resource: 'Чуткость, способность к глубокой привязанности и заботе.',
      risk: 'Растворение в партнёре и накопленная обида.'
    },
    {
      id: 3,
      name: 'Спящая красавица',
      focus: 'замороженная витальность',
      items: [3, 13, 23, 33, 43, 53, 63, 73, 83, 93],
      reverse: [13, 43, 83],
      short: 'Силы и чувства будто на паузе, жизнь словно ждёт подходящего момента.',
      desc: 'Вы словно экономите силы и держите чувства в спящем режиме, пока не появятся безопасные условия. Это может быть защитой после усталости или разочарований, а также источником ощущения, что жизнь проходит мимо. Пробуждение обычно начинается с малого — с того, что возвращает интерес, тепло и энергию.',
      resource: 'Бережность к себе, способность восстанавливаться и тонко чувствовать.',
      risk: 'Ощущение паузы в жизни и трудность проявляться.'
    },
    {
      id: 4,
      name: 'Баба Яга',
      focus: 'отшельничество и мудрость',
      items: [4, 14, 24, 34, 44, 54, 64, 74, 84, 94],
      reverse: [4, 34, 64],
      short: 'Автономия, интуиция и мудрая внутренняя дистанция.',
      desc: 'У вас сильная связь с собственной автономией, интуицией и внутренними правилами. Вы умеете держать дистанцию, видеть скрытые мотивы и не нуждаетесь в постоянном одобрении. Обратная сторона — риск уйти в изоляцию и холодность; близость становится доступной, когда ясные границы сочетаются с открытостью.',
      resource: 'Автономия, интуиция, ясные границы, внутренняя мудрость.',
      risk: 'Изоляция, холодность, трудность впускать близость.'
    },
    {
      id: 5,
      name: 'Царевна Несмеяна',
      focus: 'закрытость и обесценивание радости',
      items: [5, 15, 25, 35, 45, 55, 65, 75, 85, 95],
      reverse: [15, 45, 85],
      short: 'Закрытость, недоверие к радости и привычка искать подвох.',
      desc: 'Радость, отдых и удовольствие вызывают у вас настороженность: вы склонны искать подвох и обесценивать хорошее. За этим часто стоит опыт, в котором расслабляться было небезопасно. Серьёзность и глубина — ваш ресурс, а способность по-настоящему радоваться можно возвращать постепенно, начиная с малого.',
      resource: 'Глубина, серьёзность, способность выдерживать сложное.',
      risk: 'Недоверие к радости и поиск подвоха.'
    },
    {
      id: 6,
      name: 'Мачеха',
      focus: 'контроль и страх старения',
      items: [6, 16, 26, 36, 46, 56, 66, 76, 86, 96],
      reverse: [6, 36, 76],
      short: 'Контроль, сравнение с другими и страх утраты значимости.',
      desc: 'Вам важно контролировать происходящее, быть на высоте и сохранять влияние. Это даёт энергию, требовательность и способность вести за собой, но может превращаться в напряжение, сравнение и страх потерять значимость с возрастом. Задача — опираться на собственную ценность, не зависящую от внешних сравнений.',
      resource: 'Энергия, требовательность, лидерство, умение держать фокус.',
      risk: 'Контроль, сравнение, страх возраста и утраты значимости.'
    },
    {
      id: 7,
      name: 'Марья Искусница',
      focus: 'перфекционизм и бегство в мастерство',
      items: [7, 17, 27, 37, 47, 57, 67, 77, 87, 97],
      reverse: [27, 67, 97],
      short: 'Опора на мастерство, перфекционизм и бегство в дело.',
      desc: 'Опора для вас — мастерство, компетентность и кропотливый труд. Вы умеете справляться со сложным и доводить дело до высокого уровня, но перфекционизм может отнимать отдых и близость, а работа — становиться убежищем от чувств. Хороший результат там, где «достаточно хорошо» освобождает место для жизни.',
      resource: 'Мастерство, трудолюбие, компетентность.',
      risk: 'Перфекционизм, трудоголизм, бегство от чувств в дело.'
    },
    {
      id: 8,
      name: 'Красная Шапочка',
      focus: 'наивное доверие и нарушение границ',
      items: [8, 18, 28, 38, 48, 58, 68, 78, 88, 98],
      reverse: [18, 58, 88],
      short: 'Наивное доверие, открытость и размытые границы.',
      desc: 'Вы открыты, доверчивы и быстро устанавливаете тёплый контакт. Это делает вас обаятельной и живой, но границы могут размываться: чужие просьбы, обещания и обаяние легко уводят с собственного пути. Опора — замечать сигналы осторожности и проверять реальность, не теряя доверия к людям.',
      resource: 'Открытость, теплота, лёгкость контакта.',
      risk: 'Размытые границы и доверие без проверки.'
    },
    {
      id: 9,
      name: 'Царевна-лягушка',
      focus: 'скрытый потенциал и страх разоблачения',
      items: [9, 19, 29, 39, 49, 59, 69, 79, 89, 99],
      reverse: [9, 49, 79],
      short: 'Скрытый потенциал и страх показать себя настоящую.',
      desc: 'В вас скрыто больше глубины, способностей и силы, чем видно окружающим. Вы бережёте свои замыслы, пока не почувствуете безопасность, и боитесь, что при близком рассмотрении обнаружатся несоответствия. Постепенное, дозированное проявление себя позволяет талантам выходить из тени без страха разоблачения.',
      resource: 'Глубина, скрытые таланты, осторожная мудрость.',
      risk: 'Страх разоблачения и откладывание проявления себя.'
    }
  ];

  // Шкала внимательности: пункты, где ответ должен совпасть с инструкцией
  const CHECK_ITEMS = { 20: 1, 40: 5, 60: 4, 80: 2, 100: 3 };
  const CHECK_TOTAL = Object.keys(CHECK_ITEMS).length;

  const TOTAL = QUESTIONS.length;
  const SCORE_MIN = 10;
  const SCORE_MAX = 50;
  const STORAGE_KEY = 'fairy-tale-archetypes-v1';

  /* ============================================================
     Ссылки на DOM-элементы
     ============================================================ */
  const $ = (selector) => document.querySelector(selector);

  const screens = {
    welcome: $('#screen-welcome'),
    quiz: $('#screen-quiz'),
    results: $('#screen-results')
  };

  const questionsEl = $('#questions');
  const progressEl = $('#progress');
  const progressFill = $('#progress-fill');
  const quizPosEl = $('#quiz-pos');
  const quizCountEl = $('#quiz-count');
  const pageLiveEl = $('#page-live');
  const formErrorEl = $('#form-error');
  const navHintEl = $('#nav-hint');
  const backBtn = $('#btn-back');
  const nextBtn = $('#btn-next');

  const resumeBlock = $('#resume-block');
  const resumeText = $('#resume-text');
  const modeField = $('#mode-field');
  const startRow = $('#start-row');
  const startBtn = $('#btn-start');
  const resumeBtn = $('#btn-resume');
  const resetBtn = $('#btn-reset');

  const validityBadge = $('#validity-badge');
  const resultsDate = $('#results-date');
  const resultsLead = $('#results-lead');
  const warningEl = $('#warning');
  const warningText = $('#warning-text');
  const topCardsEl = $('#top-cards');
  const chartEl = $('#chart');
  const detailsEl = $('#details');
  const attentionText = $('#attention-text');
  const attentionBadge = $('#attention-badge');
  const retakeBtn = $('#btn-retake');
  const printBtn = $('#btn-print');

  /* ============================================================
     Состояние приложения
     ============================================================ */
  const answers = new Array(TOTAL).fill(null);
  const state = {
    screen: 'welcome',
    mode: 10,      // 10 — страницами по 10 вопросов, 1 — по одному вопросу
    page: 0,       // индекс текущей страницы
    finished: false
  };

  const ICON_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
  const ICON_ALERT = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16.5v.01"/></svg>';
  const ICON_CHEVRON = '<svg class="d-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  /* ============================================================
     Сохранение прогресса (localStorage)
     ============================================================ */
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        answers: answers,
        mode: state.mode,
        page: state.page,
        finished: state.finished,
        updated: Date.now()
      }));
    } catch (err) { /* хранилище недоступно — работаем без сохранения */ }
  }

  function restore() {
    let raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return false;
    }
    if (!raw) return false;

    let data;
    try {
      data = JSON.parse(raw);
    } catch (err) {
      return false;
    }
    if (!data || !Array.isArray(data.answers) || data.answers.length !== TOTAL) return false;

    data.answers.forEach((value, index) => {
      if (Number.isInteger(value) && value >= 1 && value <= 5) answers[index] = value;
    });
    state.mode = data.mode === 1 ? 1 : 10;
    state.page = Number.isInteger(data.page) ? data.page : 0;
    state.finished = Boolean(data.finished);
    return answers.some((value) => value !== null);
  }

  function hasAllAnswers() {
    return answers.every((value) => value !== null);
  }

  function answeredCount() {
    return answers.reduce((count, value) => count + (value !== null ? 1 : 0), 0);
  }

  /* ============================================================
     Переключение экранов
     ============================================================ */
  function showScreen(name) {
    Object.keys(screens).forEach((key) => {
      screens[key].hidden = key !== name;
    });
    state.screen = name;
    window.scrollTo(0, 0);
  }

  /* ============================================================
     Экран приветствия
     ============================================================ */
  function getSelectedMode() {
    const checked = document.querySelector('input[name="mode"]:checked');
    return checked && Number(checked.value) === 1 ? 1 : 10;
  }

  function setModeUI(mode) {
    document.querySelectorAll('input[name="mode"]').forEach((radio) => {
      radio.checked = Number(radio.value) === mode;
    });
    document.querySelectorAll('.mode').forEach((label) => {
      const radio = label.querySelector('input');
      label.classList.toggle('is-active', Boolean(radio && radio.checked));
    });
  }

  function updateWelcomeUI(hasProgress) {
    resumeBlock.hidden = !hasProgress;
    modeField.hidden = hasProgress;
    startRow.hidden = hasProgress;
    if (hasProgress) {
      resumeText.textContent = 'Отвечено ' + answeredCount() + ' из ' + TOTAL + ' утверждений';
    }
  }

  function resetAll() {
    answers.fill(null);
    state.page = 0;
    state.finished = false;
    try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
    updateWelcomeUI(false);
    showScreen('welcome');
  }

  /* ============================================================
     Опросник: отрисовка страницы
     ============================================================ */
  function renderPage() {
    const perPage = state.mode;
    const totalPages = Math.ceil(TOTAL / perPage);
    state.page = Math.max(0, Math.min(state.page, totalPages - 1));

    const start = state.page * perPage;
    const end = Math.min(start + perPage, TOTAL);

    // Разметка вопросов текущей страницы
    let html = '';
    for (let index = start; index < end; index++) {
      const num = index + 1;
      const current = answers[index];
      const single = perPage === 1;

      const optionsHtml = LIKERT.map((option) => {
        const selected = current === option.value;
        return (
          '<label class="option' + (selected ? ' is-selected' : '') + '">' +
            '<input type="radio" name="q' + num + '" value="' + option.value + '"' + (selected ? ' checked' : '') + '>' +
            '<span class="opt-num">' + option.value + '</span>' +
            '<span class="opt-text">' + option.text + '</span>' +
          '</label>'
        );
      }).join('');

      html +=
        '<article class="question' + (single ? ' question--single' : '') + '" data-index="' + index + '" id="q-' + index + '">' +
          '<div class="q-head">' +
            '<span class="q-num" aria-hidden="true">' + String(num).padStart(2, '0') + '</span>' +
            '<p class="q-text" id="q-text-' + num + '">' + QUESTIONS[index] + '</p>' +
          '</div>' +
          '<div class="options" role="radiogroup" aria-labelledby="q-text-' + num + '">' + optionsHtml + '</div>' +
        '</article>';
    }
    questionsEl.innerHTML = html;

    // Заголовок прогресса
    quizPosEl.textContent = perPage === 1
      ? 'Вопрос ' + (start + 1) + ' из ' + TOTAL
      : 'Вопросы ' + (start + 1) + '–' + end + ' из ' + TOTAL;

    navHintEl.textContent = perPage === 1
      ? 'Клавиши 1–5 — быстрый выбор'
      : 'Нужно ответить на все вопросы страницы';

    backBtn.disabled = state.page === 0;
    nextBtn.textContent = end >= TOTAL ? 'Показать результаты' : 'Далее';

    // Сброс ошибки и обновление прогресса
    hideError();
    updateProgress();

    // Озвучивание новой страницы для скринридеров
    pageLiveEl.textContent = perPage === 1
      ? 'Вопрос ' + (start + 1) + ' из ' + TOTAL
      : 'Вопросы ' + (start + 1) + '–' + end + ' из ' + TOTAL;

    window.scrollTo(0, 0);
  }

  function updateProgress() {
    const count = answeredCount();
    const percent = Math.round((count / TOTAL) * 100);
    progressFill.style.width = percent + '%';
    progressEl.setAttribute('aria-valuenow', String(count));
    quizCountEl.textContent = 'Отвечено ' + count + ' из ' + TOTAL;
  }

  function showError(message) {
    formErrorEl.textContent = message;
    formErrorEl.hidden = false;
  }

  function hideError() {
    formErrorEl.hidden = true;
  }

  /* ============================================================
     Опросник: ответы и навигация
     ============================================================ */
  function setAnswer(index, value) {
    answers[index] = value;

    const article = questionsEl.querySelector('.question[data-index="' + index + '"]');
    if (article) {
      article.classList.remove('is-missing');
      article.querySelectorAll('.option').forEach((option) => {
        const input = option.querySelector('input');
        option.classList.toggle('is-selected', Number(input.value) === value);
      });
    }

    hideError();
    updateProgress();
    save();
  }

  function selectValue(index, value) {
    const article = questionsEl.querySelector('.question[data-index="' + index + '"]');
    if (!article) return;
    const input = article.querySelector('input[value="' + value + '"]');
    if (!input) return;
    input.checked = true;
    setAnswer(index, value);
  }

  function markMissing(indexes) {
    indexes.forEach((index) => {
      const article = questionsEl.querySelector('.question[data-index="' + index + '"]');
      if (article) article.classList.add('is-missing');
    });
  }

  function goNext() {
    const perPage = state.mode;
    const start = state.page * perPage;
    const end = Math.min(start + perPage, TOTAL);

    // Проверяем, что на текущей странице отвечено на все вопросы
    const missing = [];
    for (let index = start; index < end; index++) {
      if (answers[index] === null) missing.push(index);
    }

    if (missing.length > 0) {
      markMissing(missing);
      showError(
        end >= TOTAL && missing.length === TOTAL - answeredCount()
          ? 'Чтобы увидеть результаты, ответьте на все оставшиеся вопросы.'
          : 'Ответьте, пожалуйста, на все вопросы на этой странице, чтобы продолжить.'
      );
      const first = questionsEl.querySelector('.question[data-index="' + missing[0] + '"]');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (end >= TOTAL) {
      finish();
      return;
    }

    state.page += 1;
    save();
    renderPage();
  }

  function goBack() {
    if (state.page <= 0) return;
    state.page -= 1;
    save();
    renderPage();
  }

  function finish() {
    // Страховка: если где-то остались пустые ответы — возвращаем пользователя к ним
    const firstMissing = answers.findIndex((value) => value === null);
    if (firstMissing !== -1) {
      state.page = Math.floor(firstMissing / state.mode);
      renderPage();
      markMissing([firstMissing]);
      showError('Остались вопросы без ответа — мы вернули вас к ним.');
      const target = questionsEl.querySelector('.question[data-index="' + firstMissing + '"]');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    state.finished = true;
    save();
    renderResults();
    showScreen('results');
  }

  /* ============================================================
     Подсчёт результатов
     ============================================================ */

  // Суммирует баллы по шкалам с учётом реверс-пунктов: 6 - сырой балл
  function computeResults() {
    const scored = SCALES.map((scale) => {
      let score = 0;
      scale.items.forEach((itemNumber) => {
        const raw = answers[itemNumber - 1];
        const value = scale.reverse.indexOf(itemNumber) !== -1 ? 6 - raw : raw;
        score += value;
      });
      return {
        id: scale.id,
        name: scale.name,
        focus: scale.focus,
        short: scale.short,
        desc: scale.desc,
        resource: scale.resource,
        risk: scale.risk,
        score: score,
        percent: Math.round((score / SCORE_MAX) * 100)
      };
    });

    // Сортировка по убыванию выраженности (при равенстве сохраняется порядок шкал)
    scored.sort((a, b) => b.score - a.score);

    // Проверка внимательности: считаем несовпадения с инструкцией
    const failedChecks = Object.keys(CHECK_ITEMS)
      .map(Number)
      .filter((itemNumber) => answers[itemNumber - 1] !== CHECK_ITEMS[itemNumber]);

    return { scored: scored, failedChecks: failedChecks };
  }

  function pad2(number) {
    return String(number).padStart(2, '0');
  }

  function renderResults() {
    const result = computeResults();
    const scored = result.scored;
    const failed = result.failedChecks;
    const isValid = failed.length < 2; // не более одной ошибки — результат валиден

    /* --- Шапка: бейдж достоверности и дата --- */
    validityBadge.className = 'badge ' + (isValid ? 'badge-ok' : 'badge-warn');
    validityBadge.innerHTML = (isValid ? ICON_CHECK : ICON_ALERT) +
      '<span>' + (isValid ? 'Проверка внимательности пройдена' : 'Есть замечания по внимательности') + '</span>';

    resultsDate.textContent = new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric', month: 'long', year: 'numeric'
    }).format(new Date());

    resultsLead.textContent =
      'Сильнее всего у вас звучат сценарии «' + scored[0].name + '» и «' + scored[1].name + '». ' +
      'Баллы показывают, насколько привычен каждый сценарий: это карта стратегий, а не оценка «хорошо» или «плохо».';

    /* --- Предупреждение о невнимательном прохождении --- */
    warningEl.hidden = isValid;
    if (!isValid) {
      warningText.textContent =
        failed.length + ' из ' + CHECK_TOTAL + ' проверочных пунктов не совпали с инструкцией. ' +
        'Скорее всего, опросник пройден слишком быстро — его стоит пройти заново, чтобы результат был надёжнее.';
    }

    /* --- Ведущие архетипы (топ-2) --- */
    topCardsEl.innerHTML = scored.slice(0, 2).map((scale, index) => (
      '<article class="top-card">' +
        '<span class="top-rank">' + (index === 0 ? 'Ведущий архетип' : 'Второй по выраженности') + '</span>' +
        '<h3>' + scale.name + '</h3>' +
        '<div class="top-score"><b>' + scale.score + '</b><span>/ ' + SCORE_MAX + ' · ' + scale.percent + '%</span></div>' +
        '<p>' + scale.short + '</p>' +
        '<p class="top-focus">' + scale.focus + '</p>' +
      '</article>'
    )).join('');

    /* --- Диаграмма: горизонтальные полосы от 10 до 50 баллов --- */
    chartEl.innerHTML = scored.map((scale, index) => (
      '<div class="bar-row">' +
        '<div class="bar-top">' +
          '<span class="bar-name"><span class="bar-rank">' + pad2(index + 1) + '</span>' + scale.name + '</span>' +
          '<span class="bar-score"><b>' + scale.score + '</b> / ' + SCORE_MAX + ' · ' + scale.percent + '%</span>' +
        '</div>' +
        '<div class="bar-track" role="img" aria-label="' + scale.name + ': ' + scale.score + ' из ' + SCORE_MAX + ' баллов">' +
          '<div class="bar-fill" style="--w:' + scale.percent + '%"></div>' +
        '</div>' +
      '</div>'
    )).join('');

    /* --- Подробные раскрывающиеся карточки --- */
    detailsEl.innerHTML = scored.map((scale, index) => (
      '<details class="detail"' + (index === 0 ? ' open' : '') + '>' +
        '<summary>' +
          '<span class="d-rank">' + pad2(index + 1) + '</span>' +
          '<span class="d-name">' + scale.name + '</span>' +
          '<span class="d-score"><b>' + scale.score + '</b> / ' + SCORE_MAX + ' · ' + scale.percent + '%</span>' +
          ICON_CHEVRON +
        '</summary>' +
        '<div class="d-body">' +
          '<div class="d-bar" aria-hidden="true"><div style="--w:' + scale.percent + '%"></div></div>' +
          '<p class="d-desc">' + scale.desc + '</p>' +
          '<dl class="d-meta">' +
            '<div><dt>Ресурс сценария</dt><dd>' + scale.resource + '</dd></div>' +
            '<div><dt>Зона роста</dt><dd>' + scale.risk + '</dd></div>' +
          '</dl>' +
        '</div>' +
      '</details>'
    )).join('');

    /* --- Шкала внимательности --- */
    const passed = CHECK_TOTAL - failed.length;
    attentionText.textContent = failed.length === 0
      ? 'Все ' + CHECK_TOTAL + ' проверочных пунктов совпали с инструкцией — вы отвечали внимательно.'
      : failed.length === 1
        ? 'Один проверочный пункт не совпал с инструкцией. Для достоверности результата это допустимо.'
        : failed.length + ' из ' + CHECK_TOTAL + ' проверочных пунктов не совпали с инструкцией. Результат стоит интерпретировать с осторожностью.';
    attentionBadge.className = 'badge ' + (isValid ? 'badge-ok' : 'badge-warn');
    attentionBadge.innerHTML = (isValid ? ICON_CHECK : ICON_ALERT) + '<span>' + passed + ' из ' + CHECK_TOTAL + '</span>';
  }

  /* ============================================================
     Обработчики событий
     ============================================================ */

  // Выбор варианта ответа (делегирование)
  questionsEl.addEventListener('change', (event) => {
    const input = event.target.closest('input[type="radio"]');
    if (!input) return;
    const article = input.closest('.question');
    if (!article) return;
    setAnswer(Number(article.dataset.index), Number(input.value));
  });

  // Кнопки навигации
  backBtn.addEventListener('click', goBack);
  nextBtn.addEventListener('click', goNext);

  // Клавиатура: 1–5 — выбрать ответ, Enter — далее
  document.addEventListener('keydown', (event) => {
    if (state.screen !== 'quiz') return;
    if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;

    const target = event.target;
    const inButton = target && target.closest && target.closest('button');

    if (event.key === 'Enter' && !inButton) {
      event.preventDefault();
      goNext();
      return;
    }

    if (!/^[1-5]$/.test(event.key)) return;

    // В обычном режиме клавиши работают для вопроса, внутри которого находится фокус,
    // а в режиме «по одному вопросу» — ещё и для текущего вопроса без фокуса.
    let article = target && target.closest ? target.closest('.question') : null;
    if (!article && state.mode === 1) {
      article = questionsEl.querySelector('.question[data-index="' + state.page + '"]');
    }
    if (!article) return;

    event.preventDefault();
    selectValue(Number(article.dataset.index), Number(event.key));
  });

  // Формат прохождения
  document.querySelectorAll('input[name="mode"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      state.mode = getSelectedMode();
      setModeUI(state.mode);
    });
  });

  // Старт нового прохождения
  startBtn.addEventListener('click', () => {
    state.mode = getSelectedMode();
    answers.fill(null);
    state.page = 0;
    state.finished = false;
    save();
    showScreen('quiz');
    renderPage();
  });

  // Продолжение незавершённого прохождения
  resumeBtn.addEventListener('click', () => {
    const firstUnanswered = answers.findIndex((value) => value === null);
    if (firstUnanswered === -1) {
      finish();
      return;
    }
    state.page = Math.floor(firstUnanswered / state.mode);
    showScreen('quiz');
    renderPage();
  });

  // Сброс из блока «продолжить»
  resetBtn.addEventListener('click', () => {
    if (!window.confirm('Начать заново? Текущие ответы будут удалены.')) return;
    resetAll();
  });

  // Пройти заново с экрана результатов
  retakeBtn.addEventListener('click', () => {
    if (!window.confirm('Начать заново? Текущие ответы и результат будут удалены.')) return;
    resetAll();
  });

  // Печать / сохранение в PDF
  printBtn.addEventListener('click', () => {
    window.print();
  });

  // Перед печатью раскрываем все подробные карточки
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('#details details').forEach((detail) => {
      detail.open = true;
    });
  });

  /* ============================================================
     Запуск приложения
     ============================================================ */
  function init() {
    const hasProgress = restore();
    setModeUI(state.mode);
    updateWelcomeUI(hasProgress);

    // Если тест уже был завершён — сразу показываем результаты
    if (hasProgress && state.finished && hasAllAnswers()) {
      renderResults();
      showScreen('results');
    } else {
      showScreen('welcome');
    }
  }

  init();
})();
