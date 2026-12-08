(function(root){
  'use strict';
  const turn = root.A1BatchTurn;
  const {ask,request} = root.A1BatchForms;
  const error = (pattern, fragment, note, correction, code) => ({
    pattern,
    ...(fragment instanceof RegExp ? {fragmentPattern:fragment.source} : {fragment}),
    note, correction, code
  });
  const style = (from, to, note) => ({from, to, note});
  const box = '(?:it|this|this box|that box|the box|this one|that one|this heavy box)';
  const second = '(?:the (?:second|2nd) floor|floor (?:two|2))';
  const lobbyDoor = '(?:(?:the|our|this) (?:front |main |building )?door|the (?:front |main )?(?:entrance|entry) door|the door (?:to|of) (?:the|our) building)';
  const elevator = 'the (?:elevator|lift)';
  const left = '(?:(?:over )?(?:on|to) (?:your|the) left|on (?:your|the) left hand side)';
  const mailboxes = '(?:(?:the |our )?(?:mail ?boxes|letter ?boxes)|they)';
  const nearDoor = '(?:by|near|beside|next to|right by|right next to|just inside) '+lobbyDoor;
  const groundFloorEntrance = '(?:(?:the |our )?(?:building|main|front) entrance|(?:the|our) entrance(?: to (?:the|our) building)?|'+lobbyDoor+')';
  const positionByEntrance = '(?:right |just )?(?:by|near|beside|next to|inside) '+groundFloorEntrance;

  root.DIALOGUES.push({
    id:'a1-neighbor',topic:'new-neighbors',topicLabel:'Новые соседи',title:'Новый сосед',
    speaker:'Лео, новый сосед',level:'A1',length:'long',checking:'construction',
    context:'Ты Сэм. Ты возвращаешься домой и видишь у подъезда незнакомого человека с коробкой.',
    tone:'Доброжелательный разговор двух соседей при первой встрече.',
    authorSynopsis:'Сэм знакомится с Лео и помогает ему донести коробку. По дороге Лео узнает, где лифт и почтовые ящики.',
    reviewFunctions:[
      'Ответить на знакомство и назвать свое имя.',
      'Назвать свой этаж и спросить, где живет Лео.',
      'Предложить помощь с коробкой, которая уже у Лео.',
      'Предложить нести тяжелую коробку вдвоем.',
      'Указать на преграду у входа.',
      'Предложить поставить коробку и взять дверь на себя.',
      'Указать, с какой стороны лифт.',
      'Уточнить, куда поставить коробку в квартире.',
      'Сообщить, где почтовые ящики.',
      'Предложить соседу обращаться за помощью.'
    ],
    turns:[
      turn('Hi! I’m Leo. I just moved in.','Привет! Я Лео. Я только что сюда переехал.',
        'Приятно познакомиться. Я Сэм.','Nice to meet you. I’m Sam.',
        ['Hi, Leo. I’m Sam. Nice to meet you.','I’m Sam. Good to meet you.','Nice to meet you! Sam.','I’m Sam. Glad to meet you.','My name’s Sam. Nice to meet you.','Happy to meet you, Leo. I’m Sam.','Hey, Leo. Sam here. Good to meet you.','Hi! Sam. Nice to meet you.','Nice to meet you, Leo. I’m Sam.'],
        [
          '(?:hi|hey|hello)? ?(?:leo )?(?:it is )?(?:nice|good|great|lovely|glad|happy) to meet you(?: leo)? (?:i am |my name is |the name is )?sam',
          '(?:(?:hi|hey|hello)(?: leo)? |and )?(?:i am |my name is |call me )?sam(?: here)? (?:it is )?(?:nice|good|great|lovely|glad|happy) to meet you(?: leo)?',
          '(?:i am |my name is )?sam (?:glad|happy|pleased) to meet you(?: leo)?',
          '(?:glad|happy) to meet you(?: leo)? (?:i am |my name is )?sam',
          '(?:hi|hey|hello)(?: leo)? (?:i am |my name is )?sam'
        ],
        {correct:['Hello, Leo. Sam. Great to meet you.','Good to meet you, Leo. My name is Sam.', 'Hey, I’m Sam. Glad to meet you!','Hi Leo, I’m Sam.'],
          acceptable:['I am Sam. Pleased to make your acquaintance.'],
          error:['Nice to meet you. I Sam.','My name are Sam. Nice to meet you.','Nice to meet to you. I’m Sam.','Nice to meet you. I’m Joe.'],
          unknown:['Nice to meet you.','Sam lives here.','Nice to meet you. I know Sam.']},
        {intent:'Ответить на приветствие и представиться.',required:'Ученика зовут Сэм.',
          ellipsis:'Sam после приветствия или реакции на знакомство представляет говорящего. Hi, Leo, I’m Sam выражает взаимное знакомство без отдельного Nice to meet you.',
          beContractions:['name'],
          styleAlternatives:[style('Pleased to make your acquaintance','Nice to meet you','Для знакомства у подъезда это церемонная фраза. Обычно говорят Nice to meet you.')],
          errors:[
            error('(nice|good) to meet you i sam','i sam','Перед именем в I am Sam нужен глагол am.','Nice to meet you. I’m Sam.'),
            error('my name are sam (nice|good) to meet you','are','После My name нужна форма is.','My name is Sam. Nice to meet you.'),
            error('(nice|good) to meet to you i am sam','meet to you','После meet перед you здесь предлог не нужен.','Nice to meet you. I’m Sam.'),
            error('(nice|good) to meet you i am (?:joe|leo)',/(?:joe|leo)$/,'По заданию говорящего зовут Сэм. Лео — имя собеседника.','Nice to meet you. I’m Sam.','wrong-name')
          ]}),

      turn('Good to meet you, Sam. Are we on the same floor?','Приятно познакомиться, Сэм. Мы на одном этаже?',
        'Я на втором этаже. А ты?','I’m on the second floor. How about you?',
        ['Second floor. What about you?','I live on the second floor. And you?','I’m on floor two. What floor are you on?','Second floor for me. Where are you?','I’m on the second floor. Which floor are you on?','My place is on the second floor. And yours?','I’m on two. How about you?','I’m on the second floor. Where do you live?','I’m on the second floor. Are you?'],
        [
          '(?:(?:i am|i live|my (?:place|apartment) is) on |on )?'+second+'(?: for me)? (?:and you|and yours|how about you|what about you|what about yours)',
          '(?:(?:(?:i am|i live|my (?:place|apartment) is) on |on )?'+second+'|(?:i am |i live )?on (?:two|2)) (?:what|which) floor (?:are you on|do you live on|is yours|is your (?:apartment|place) on)',
          '(?:(?:(?:i am|i live|my (?:place|apartment) is) on |on )?'+second+'|(?:i am |i live )?on (?:two|2)) (?:where do you live|where is your (?:place|apartment)|where are you|are you there too|are you(?: too)?|are you on (?:that floor|the same floor|two|2)(?: too)?)',
          '(?:the )?second floor for me (?:where do you live|where are you|are you there too)',
          '(?:what|which) floor are you on i (?:am|live) on '+second,
          '(?:i am |i live )?on (?:two|2) (?:and you|how about you|what about you)',
          '(?:second|2nd)(?: floor)?(?: for me)? (?:you|and you|how about you|what about you)'
        ],
        {correct:['On the second floor. How about you?','My apartment’s on the second floor. Which floor is yours?','On two. Are you there too?'],
          acceptable:['I reside on the second floor. How about you?'],
          error:['I’m in the second floor. How about you?','I’m on second floor. How about you?','I’m on the third floor. How about you?','I live on the second floor. Where you live?'],
          unknown:['I’m on the second floor.','And you?','I’m in apartment two. How about you?']},
        {intent:'Сообщить свой этаж и спросить про этаж Лео.',
          required:'Второй этаж и встречный вопрос.',ellipsis:'Second floor называет свой этаж, And you? возвращает тот же вопрос.',
          beContractions:['place','apartment'],
          styleAlternatives:[style('I reside on','I live on','I reside on звучит официально для соседского разговора. Обычно говорят I live on.')],
          errors:[
            error('i (?:am|live) (?:in|at) '+second+' (?:and you|how about you|what about you)',/\b(?:in|at)(?= )/,'Для этажа употребляется on: on the second floor.','I’m on the second floor. How about you?'),
            error('i (?:am|live) on second floor (?:and you|how about you|what about you)','second floor','Перед порядковым числительным при названии этажа нужен the: on the second floor.','I’m on the second floor. How about you?','missing-determiner'),
            error('i (?:am|live) on (?:the (?:first|third|fourth|1st|3rd|4th) floor|floor (?:one|three|four|1|3|4)) (?:and you|how about you|what about you)',/(?:the (?:first|third|fourth|1st|3rd|4th) floor|floor (?:one|three|four|1|3|4))/,'В задании говорится о втором этаже.','I’m on the second floor. How about you?','wrong-number'),
            error('i (?:am|live) on '+second+' where you live','where you live','В прямом вопросе с live нужно do: Where do you live?','I’m on the second floor. Where do you live?')
          ]}),

      turn('Right above you, in 3B. There’s another box in the car, but this one’s the heavy one.','Прямо над тобой, в квартире 3B. В машине ещё одна коробка, но вот эта тяжёлая.',
        'Тебе помочь с этой коробкой?','Want some help with this one?',
        ['Can I help with this box?','Need a hand with this one?','Want me to help you with this box?','Can I give you a hand with this one?','Would you like some help with this box?','How about I help with this one?','Can I help you carry this one?','Let me help you with that box.','I can help with this one if you want.'],
        [
          `(?:${ask}|shall i|should i) help(?: you)? (?:with|carry|to carry|move|to move) ${box}`,
          `(?:do you )?(?:want|need) (?:some |any |a little )?(?:help|a hand) (?:with|carrying|moving) ${box}`,
          `(?:would you like|do you (?:want|need)) (?:some |any )?(?:help|a hand) with ${box}`,
          `(?:would you like|(?:do you )?want) me to (?:help(?: you)? (?:with|carry|move)|help you to carry|carry|move) ${box}`,
          `(?:${ask}|shall i) (?:give you a hand with|carry|take) ${box}(?: for you)?`,
          `(?:let me|how about i|i can) help(?: you)? (?:with|carry|move) ${box}(?: if (?:you want|you like|you need it))?`,
          `(?:help|a hand) with ${box}`,
          `(?:${ask} (?:help(?: you)?|give you a hand)|(?:do you )?(?:want|need) (?:some |any )?(?:help|a hand))`
        ],
        {correct:['Could I help you move this one?','Do you need a hand with that box?','Would you like me to carry this box?','Need help?'],
          acceptable:['May I assist you with this box?','Do you require help with this box?'],
          error:['Can I helping you with this box?','Want me help you with this box?','Can I help you with this boxes?','Can I help with the other box in your car?'],
          unknown:['Do you have help at the car?','Can you help me with this box?','Can I help with both boxes?']},
        {intent:'Предложить собственную помощь с коробкой у подъезда.',required:'Помощь с той коробкой, которая сейчас у Лео.',
          ellipsis:'Need help? отсылает к коробке у подъезда: Лео только что сказал, что она тяжёлая. This one также заменяет коробку.',
          styleAlternatives:[
            style('assist you with','help you with','Assist уместно в формальной ситуации. Здесь соседи скорее сказали бы help.'),
            style('require help','need help','В бытовом предложении помощи need звучит проще, чем require.')
          ],
          errors:[
            error(`(?:can|could) i helping(?: you)? with ${box}`,'helping','После can или could нужна исходная форма help.','Can I help you with this box?'),
            error(`(?:do you )?want me help(?: you)? with ${box}`,'me help','После want me перед глаголом нужно to.','Want me to help with this box?'),
            error('(?:can|could) i help(?: you)? with (this|that) boxes','boxes','This и that здесь указывают на одну коробку: this box.','Can I help with this box?'),
            error('(?:can|could) i help(?: you)? with (?:the other|the second) box(?: in (?:the|your) car)?',/(?:other|second) box/,'По заданию помощь предлагают с коробкой перед вами. Вторая пока в машине.','Can I help with this box?','wrong-object')
          ]}),

      turn('Thanks. It’s full of books.','Спасибо. Она полна книг.',
        'Давай понесём её вместе.','Let’s carry it together.',
        ['We can carry it together.','How about we carry it together?','Why don’t we carry this one together?','Let’s both carry the box.','Let’s take it together.','How about carrying it together?','Let’s both take a side.','Between the two of us, we can carry it.','I’ll take one side and you take the other.'],
        [
          `(?:let us|we can|we could|we should|why do not we|how about we|(?:can|could|shall) we) (?:carry|take|move|lift) ${box} (?:together|between us|between the two of us)`,
          `(?:let us|we can|we could|why do not we|how about we) both (?:carry|take|move|lift) ${box}(?: together)?`,
          `how about (?:carrying|taking|moving|lifting) ${box} together`,
          '(?:let us|we can|we could) (?:both|each) (?:take|grab) (?:one|a) (?:side|end)',
          `(?:between the two of us|the two of us) we can (?:carry|move|take) ${box}`,
          'i will (?:take|grab) one (?:side|end) and you (?:can )?(?:take|grab) the other(?: side| end)?',
          `(?:you and i|the two of us) (?:can|could) (?:carry|take|move) ${box}(?: together)?`
        ],
        {correct:['Lets move the box together.','Shall we carry this together?','Why don’t we both lift it?'],
          acceptable:['Let’s transport it together.','We should jointly carry the box.'],
          error:['Let’s to carry it together.','Let’s carrying it together.','Let’s carry together it.','Let’s carry both boxes together.'],
          unknown:['I’ll carry it by myself.','You can carry it.','Let’s carry it to the car.']},
        {intent:'Предложить нести коробку вдвоём.',required:'Оба помогают нести эту коробку.',
          ellipsis:'It и this отсылают к коробке с книгами. We each take a side передает совместное действие.',
          allowLets:true,
          styleAlternatives:[
            style('transport','carry','Transport звучит формальнее, чем обычное carry для переноски коробки.'),
            style('jointly carry the box','carry the box together','В таком разговоре together после carry the box обычнее, чем jointly.')
          ],
          errors:[
            error(`let us to (?:carry|move|take) ${box} together`,'to','После Let’s глагол идет без to.','Let’s carry it together.'),
            error(`let us (?:carrying|taking|moving) ${box} together`,'carrying','После Let’s нужна исходная форма глагола: carry.','Let’s carry it together.'),
            error(`let us (?:carry|take|move) together ${box}`,'together','В этой фразе дополнение идет сразу после глагола: carry it together.','Let’s carry it together.'),
            error('let us (?:carry|move|take) (?:both boxes|the two boxes) together','boxes','Соседи пока несут одну коробку. Вторая осталась в машине.','Let’s carry it together.','wrong-quantity')
          ]}),

      turn('Good idea. Can you take this side?','Хорошая идея. Возьмёшься с этой стороны?',
        'Да. Подожди, входная дверь закрыта.','Sure. Wait, the front door’s closed.',
        ['Yeah. Hold on, the front door is closed.','Of course. Oh, the door’s closed.','Hang on. The front door is shut.','The front door’s closed.','One second. The building door is shut.','Sure. Wait, the entrance door is closed.','Okay. Hold on, the front door isn’t open.','Oh, the front door is closed.','Sure. Hang on, the front door’s not open.'],
        [
          `(?:(?:wait|hold on|hang on|one (?:second|sec|minute)|oh|whoa) )?${lobbyDoor} is (?:closed|shut|not open)`,
          `(?:(?:wait|hold on|hang on|one (?:second|sec|minute)|oh) )?${lobbyDoor} is all (?:closed|shut)(?: up)?`,
          '(?:wait|hold on|hang on|oh) it is (?:closed|shut)',
          '(?:wait|hold on|hang on|oh) the entrance is (?:closed|shut|not open)',
          `look ${lobbyDoor} is (?:closed|shut)`,
          `(?:we have a problem )?${lobbyDoor} is not open yet`
        ],
        {correct:['Hold on, the main door’s shut.','Oh, the door’s not open.','Yep. The main entrance door is closed.'],
          acceptable:['Sure. Please wait a moment. The front door is closed.'],
          error:['Sure. Wait, the front door are closed.','Yeah. Wait, front door is closed.','Wait, the front door is open.'],
          unknown:['Sure.','Wait, my apartment door is closed.','Hold on, the front door is broken.']},
        {intent:'Остановиться у закрытой входной двери.',required:'Дверь подъезда закрыта.',
          ellipsis:'Состояние двери передает причину остановки. Отдельное подтверждение и Wait можно опустить.',
          beContractions:['door','entrance'],
          styleAlternatives:[
            style('Please wait a moment','Hold on','Короткое Hold on звучит естественнее между соседями, которые вместе несут коробку.')
          ],
          errors:[
            error(`(?:wait |hold on )?${lobbyDoor} are (?:closed|shut)`,'are','Door в единственном числе сочетается с is.','Wait, the front door is closed.'),
            error('(?:wait |hold on )?(?:front|main|entrance) door is (?:closed|shut)',/(?:front|main|entrance) door/,'О конкретной входной двери говорят the front door.','Wait, the front door is closed.','missing-determiner'),
            error(`(?:wait |hold on )?${lobbyDoor} is (?:wide )?open`,'open','В задании дверь закрыта. Open означает «открыта».','Wait, the front door is closed.','opposite-intent')
          ]}),

      turn('I’ve got my key, but my hands are full.','Ключ у меня, но руки заняты.',
        'Давай поставим коробку. Я открою дверь.','Let’s put the box down. I’ll open the door.',
        ['Let’s set it down. I’ll get the door.','We can put it down. I’ll open up.','Put it down for a second. I can get the door.','How about we set this down? I’ll open the door.','Let’s put it down and I’ll get the door.','I’ll open the door. Let’s set this down first.','Let’s put this box on the ground. I’ll get the door.','Set it down with me and I’ll open the door.','Let’s put the box down. I’ll unlock the door.'],
        [
          `(?:let us |we can |we could |how about we |why do not we )?(?:put|set) (?:${box} (?:down|on the ground)|down (?:this box|the box))\\b(?: with me| first| for (?:a|one) (?:second|minute|sec))?(?: and| then)? i (?:will|can) (?:open|unlock|get) ${lobbyDoor}`,
          `(?:let us |we can |we could |how about we )?(?:put|set) ${box} down(?: (?:first|for a second))?(?: and| then)? i (?:will|can) (?:open up|get it|open it|unlock it)`,
          `i (?:will|can) (?:open|unlock|get) ${lobbyDoor} (?:but )?(?:let us|we can) (?:put|set) ${box} down first`,
          `(?:let us|we can) (?:put|set) ${box} down(?: and| then)? i (?:will|can) (?:open|unlock|get) ${lobbyDoor} (?:with my key|for (?:us|you))`,
          `how about (?:putting|setting) ${box} down i (?:will|can) (?:get|open|unlock) ${lobbyDoor}`,
          `i (?:will|can) (?:open|unlock|get) ${lobbyDoor} (?:once|as soon as|after) we (?:put|set) ${box} down`
        ],
        {correct:['Lets set the box down. I’ll open the front door for us.','Let’s put down this box. I’ll get the front door.','How about setting it down? I can open the door.'],
          acceptable:['Let’s place the box on the ground. I’ll open the door.'],
          error:['Let’s put down it. I’ll open the door.','Let’s to put it down. I’ll open the door.','Let’s put it down. I’ll opens the door.'],
          unknown:['I’ll open the door.','Let’s put the box down.','Put it down and open the door.','Let’s put it down. You open the door.']},
        {intent:'Освободить руки и взять на себя открывание двери.',required:'Коробку ставят, дверь открывает ученик.',
          ellipsis:'It перед put down — коробка. В open up или get the door ясно, о какой двери идёт речь.',
          allowLets:true,
          styleAlternatives:[style('place the box on the ground','put the box down','В совместной бытовой просьбе естественнее короткое put the box down.')],
          errors:[
            error(`(?:let us )?put down it(?: and)? i (?:will|can) (?:open|get) ${lobbyDoor}`,'put down it','Местоимение it ставится между put и down: put it down.','Let’s put it down. I’ll open the door.'),
            error(`let us to (?:put|set) ${box} down(?: and)? i (?:will|can) (?:open|get) ${lobbyDoor}`,'to','После Let’s перед put или set не нужно to.','Let’s put it down. I’ll open the door.'),
            error(`(?:let us )?(?:put|set) ${box} down(?: and)? i will opens ${lobbyDoor}`,'opens','После will нужна форма open без -s.','Let’s put it down. I’ll open the door.')
          ]}),

      turn('Thanks. Which way?','Спасибо. Куда теперь?',
        'Лифт слева.','The elevator is on the left.',
        ['The elevator’s on your left.','The lift is to the left.','The elevator is over on the left.','There’s an elevator on the left.','On the left, by the elevator.','To the left. We can take the elevator.','This way. The elevator’s on the left.','The elevator is just to your left.','We can take the elevator on the left.'],
        [
          `(?:(?:this way|right here|look|come on) )?(?:the )?(?:elevator|lift) is (?:just |right )?${left}`,
          `there is (?:an elevator|a lift) (?:just |right )?${left}`,
          `${left} (?:by|to|toward) (?:the )?(?:elevator|lift)`,
          `${left} (?:we can|we will|let us) take (?:the )?(?:elevator|lift)`,
          `(?:we can|we will|let us) take ${elevator} (?:just |right )?${left}`,
          `${left} ${elevator} is (?:right )?there`,
          `(?:it is )?${left}`
        ],
        {correct:['The lift’s on your left.','Over on the left.','There’s a lift right on the left.'],
          acceptable:['The elevator is situated on the left.'],
          error:['The elevator are on the left.','The elevator is at the left.','The elevator is on the right.'],
          unknown:['Where’s the elevator?','We’ll take the stairs on the left.','The elevator isn’t on the left.']},
        {intent:'Показать, что лифт слева.',required:'Двигаться влево к лифту.',
          ellipsis:'On the left в ответ на Which way? дает нужное направление. Лифт — ориентир для движения, а не новый вопрос.',
          stage:'Ты открываешь дверь своим ключом. Вы снова берётесь за коробку и заходите в подъезд.',
          beContractions:['elevator','lift'],
          styleAlternatives:[style('is situated','is','Situated звучит как указатель или формальное описание. В разговоре достаточно is.')],
          errors:[
            error(`${elevator} are ${left}`,'are','С одним лифтом нужна форма is.','The elevator is on the left.'),
            error(`${elevator} is at (?:the|your) left`,'at','Для этого указания направления естественно on the left или to your left.','The elevator is on the left.'),
            error(`${elevator} is (?:on|to) (?:the|your) right`,'right','По заданию лифт слева. Right означает «справа».','The elevator is on the left.','wrong-direction')
          ]}),

      turn('Here’s my place. The door’s open.','Вот моя квартира. Дверь открыта.',
        'Куда поставить коробку?','Where should we put the box?',
        ['Where do you want it?','Where does this go?','Where can we set this down?','Where should I put this?','Where do you want us to put the box?','Where would you like the box?','Where do we put it?','Where should this go?','Where to?'],
        [
          `where (?:do|can|should|could) (?:i|we) (?:put|set|leave|place) ${box}(?: down)?`,
          `where (?:do|would) you (?:want|like) ${box}(?: put| set| to go)?`,
          `where (?:do|would) you (?:want|like) (?:me|us) to (?:put|set|place|leave) ${box}(?: down)?`,
          `where (?:does ${box}|should ${box}) go`,
          `where (?:do|can|should|could) (?:i|we) put down (?:the|this) box`,
          'where to(?: now)?',
          'where(?: would you like it to go| shall (?:i|we) put it)?'
        ],
        {correct:['Where would you like us to set it down?','Where do you want this one to go?','Where should we leave it?'],
          acceptable:['Where would you prefer to have the box placed?'],
          error:['Where we should put the box?','Where do we puts the box?','Where should we put down it?','Where should I put box?'],
          unknown:['Can I put it down here?','Which box do you want?','Where did you put it?']},
        {intent:'Спросить у хозяина, куда поставить то, что вы несёте.',
          required:'Нужное место для коробки.',ellipsis:'Where to? у открытой двери задает вопрос, куда нести коробку дальше. This и it ссылаются на коробку.',
          stage:'Вы поднимаетесь на лифте на третий этаж. Лео ведёт тебя по коридору и открывает свою дверь.',
          styleAlternatives:[style('would you prefer to have the box placed','do you want the box','В бытовом разговоре короткое Where do you want the box? естественнее формального пассива.')],
          errors:[
            error(`where (?:i|we) should (?:put|set|place|leave) ${box}`,'we should','В прямом вопросе should ставится перед подлежащим: Where should we…?','Where should we put the box?'),
            error(`where (?:do|should|can) (?:i|we) puts ${box}`,'puts','После do, should или can нужна форма put.','Where should we put the box?'),
            error('where (?:do|should|can) (?:i|we) put down it','put down it','Местоимение it ставится между put и down.','Where should we put it down?'),
            error('where (?:do|should|can) (?:i|we) put box','box','У box в единственном числе здесь нужен определитель: the box или this box.','Where should I put the box?','missing-determiner')
          ]}),

      turn('By the window, please. Thanks! Oh, where do I get my mail?','У окна, пожалуйста. Спасибо! А где мне забирать почту?',
        'Почтовые ящики у входа в подъезд.','The mailboxes are by the building entrance.',
        ['Downstairs, by the door.','They’re by the entrance downstairs.','There are mailboxes next to the front door downstairs.','They’re just inside the building entrance.','Your mailbox is right next to the door downstairs.','The mailboxes are beside the building entrance.','Just inside the main entrance.','Look by the door downstairs. The mailboxes are there.','By the door we came in through.'],
        [
          `(?:(?:${mailboxes} are|(?:there are|you will find|you can find) (?:the )?(?:mail ?boxes|letter ?boxes)) )?${nearDoor}`,
          '(?:(?:the mail ?boxes|they) are )?(?:just )?(?:by|near|next to|beside|inside) (?:the|our) (?:building |main |front )?entrance',
          `(?:(?:your|the) (?:mail ?box|letter ?box) is|there is a (?:mail ?box|letter ?box)) ${nearDoor}`,
          `(?:look|check) ${nearDoor} (?:the mail ?boxes are there|they are there|your mail ?box is there)`,
          '(?:(?:the mail ?boxes|they) are )?(?:right )?(?:by|next to|beside|near) the door we (?:came|went) in(?: through)?',
          `(?:you can get (?:it|your mail)|pick up your mail) ${nearDoor}`,
          `(?:(?:they are|the mail ?boxes are) )?${nearDoor} inside`,
          `(?:(?:${mailboxes} are|your mail ?box is|there (?:are mail ?boxes|is a mail ?box)|you (?:will|can) find (?:them|your mail ?box|the mail ?boxes)|look) )?(?:downstairs )?${positionByEntrance}(?: downstairs)?(?: the mail ?boxes are there| they are there)?`,
          '(?:(?:they are|the mail ?boxes are|your mail ?box is) )?downstairs (?:right |just )?(?:by|near|beside|next to|inside) the door',
          '(?:(?:your|the) mail ?box is )?(?:right |just )?(?:by|near|beside|next to|inside) the door downstairs'
        ],
        {correct:['The letterboxes are near the front door.','Just inside the main entrance.','They’re right next to the main entrance door.', 'You’ll find them downstairs next to the front door.'],
          acceptable:['The mailboxes are adjacent to the front door.'],
          error:['The mailboxes is next to the front door.','The mailboxes are next the front door.','The mailboxes are next to front door.','The mailboxes are by the back door.'],
          unknown:['They’re by my apartment door.','There are mailboxes.','The mailboxes are upstairs.']},
        {intent:'Сказать, где забирать почту дома.',required:'Почтовые ящики находятся у общей входной двери.',
          ellipsis:'Downstairs, by the door отвечает на вопрос о месте. They указывает на ящики, даже если Лео сказал mail.',
          styleAlternatives:[style('adjacent to','next to','Adjacent to звучит официально для устного ориентира. Обычная фраза — next to.')],
          errors:[
            error(`${mailboxes} is ${nearDoor}`,'is','С mailboxes или they нужна форма are.','The mailboxes are next to the front door.'),
            error(`${mailboxes} are next ${lobbyDoor}`,'next','В значении «рядом с» используется next to.','The mailboxes are next to the front door.'),
            error(`${mailboxes} are (?:by|near|beside|next to) front door`,'front door','Нужен определитель для конкретной входной двери: the front door.','The mailboxes are next to the front door.','missing-determiner'),
            error(`${mailboxes} are (?:by|near|beside|next to) the back door`,'back door','По заданию ящики у входной двери. Здесь back door означает дверь с задней стороны здания.','The mailboxes are next to the front door.','wrong-object')
          ]}),

      turn('Good to know! I think I’m done for now.','Буду знать! Думаю, пока всё.',
        'Заходи, если что-нибудь понадобится.','Come by if you need anything.',
        ['Stop by if you need anything.','If you need anything, come by.','Come knock if you need help.','Just drop by if you need anything.','Feel free to come by if you need anything.','If you need help, you can knock on my door.','You can always stop by if you need something.','Come over if you need anything.','If there’s anything you need, just come by.'],
        [
          '(?:(?:feel free to|you can(?: always)?|you are welcome to) )?(?:just )?(?:come (?:by|(?:on )?over|down|to my place)|(?:drop|stop|swing) by|(?:come and |come )?knock(?: on my door)?) (?:if|whenever) you (?:need|want) (?:anything|something|(?:any |some )?help|a hand)(?: at all)?',
          '(?:if|whenever) you (?:need|want) (?:anything|something|(?:any |some )?help|a hand)(?: at all)? (?:(?:feel free to|you can(?: always)?|you are welcome to) )?(?:just )?(?:come (?:by|(?:on )?over|down|to my place)|(?:drop|stop|swing) by|(?:come and |come )?knock(?: on my door)?)',
          'if there is anything you need (?:just )?(?:come (?:by|(?:on )?over|down)|(?:drop|stop|swing) by|knock on my door)',
          '(?:come (?:by|(?:on )?over|down)|(?:stop|drop) by) if there is anything you need',
          '(?:do not hesitate to) (?:come by|stop by|knock on my door) if you need (?:anything|something|help)',
          '(?:need|want) (?:anything|something|help|a hand) (?:just )?(?:come (?:by|(?:on )?over|down)|(?:drop|stop|swing) by|knock on my door)'
        ],
        {correct:['If you need a hand, just stop by.','You’re welcome to drop by whenever you need help.','Need anything? Knock on my door.'],
          acceptable:['Come by should you need anything.'],
          error:['Come by if you needs anything.','Come by if you to need anything.','Come by if you don’t need anything.','You can to stop by if you need anything.'],
          unknown:['See you tomorrow.','Come by for dinner.','Call me if you need anything.']},
        {intent:'Пригласить соседа зайти за помощью при необходимости.',
          required:'Зайти к ученику, если что-то понадобится.',ellipsis:'Come down означает к соседу этажом ниже. Местоимение my необязательно, если речь о квартире говорящего.',
          styleAlternatives:[style('should you need anything','if you need anything','Инверсия should you need звучит официально. В соседском разговоре проще if you need anything.')],
          errors:[
            error('(?:come (?:by|over)|stop by|drop by) if you needs (?:anything|something|help)','needs','После you употребляется need без -s.','Come by if you need anything.'),
            error('(?:come (?:by|over)|stop by|drop by) if you to need (?:anything|something|help)','to need','В условии с if перед need не нужно to.','Come by if you need anything.'),
            error('(?:come (?:by|over)|stop by|drop by) if you do not need (?:anything|help)','do not','В приглашении речь о случае, когда помощь понадобится.','Come by if you need anything.','opposite-intent'),
            error('you can to (?:come by|stop by|drop by) if you need (?:anything|something|help)','to','После can употребляется глагол без to.','You can stop by if you need anything.')
          ]})
    ],
    ending:{en:'I will. Thanks again, Sam. See you around!',ru:'Обязательно. Ещё раз спасибо, Сэм. Увидимся!'}
  });

  const assistant = '(?:a new (?:office )?assistant|the (?:office )?assistant who (?:just started|started today|has just started)|the new (?:office )?assistant|your new (?:office )?assistant)';
  const chair = '(?:(?:the|my|this|that) (?:desk |office )?chair|it)';
  const printMachine = '(?:it|(?:the|this) (?:printer|copier|copy machine|machine))';
  const copies = '(?:the (?:six )?(?:copies|printouts)|them|these(?: copies| pages)?|those(?: copies| pages)?)';
  const meetingRoom = '(?:the|our|this|that|my) (?:team |ten o clock |10 o clock )?meeting';

  root.DIALOGUES.push({
    id:'a1-office',topic:'first-day-at-work',topicLabel:'Первый день на работе',title:'Первое утро в офисе',
    speaker:'Майя, коллега',level:'A1',length:'long',checking:'construction',
    context:'У тебя первый рабочий день в небольшом офисе. Ты приходишь утром с сумкой. У входа к тебе подходит сотрудница.',
    tone:'Простой доброжелательный разговор с коллегой, которая помогает освоиться.',
    authorSynopsis:'Майя показывает рабочее место. Ученик возвращает стул из переговорной, а затем сам готовит копии к первому совещанию.',
    reviewFunctions:[
      'Назвать свою роль, чтобы коллега могла помочь.',
      'Найти своё рабочее место.',
      'Сообщить, что на рабочем месте нет стула.',
      'Предложить самостоятельно забрать свой стул.',
      'Уточнить, что потребуется на первом совещании.',
      'Выяснить число копий страницы.',
      'Попросить показать работу копира.',
      'Сообщить, что аппарат не отреагировал, и проверить питание.',
      'Подтвердить, что аппарат работает, и взять на себя доставку копий.',
      'Узнать комнату совещания.'
    ],
    turns:[
      turn('Hi! Can I help you?','Здравствуйте! Вам помочь?',
        'Привет! Я новый ассистент.','Hi! I’m the new assistant.',
        ['Hi there. I’m your new assistant.','Hello, I’m the new office assistant.','I’m the new assistant here.','Hi! I just started as the office assistant.','I’m starting here today as the new assistant.','Hi, I’m here to start my new job as an assistant.','Hello, I’m new here. I’m an assistant.','Hi. The new assistant. That’s me.','Hey, I’m new. I’m your new office assistant.'],
        [
          `(?:(?:hi|hey|hello)(?: there)? )?(?:i am |i am here as |i am working here as )?${assistant}(?: here)?`,
          '(?:(?:hi|hey|hello)(?: there)? )?i (?:am (?:starting|working)|start|just started) (?:here )?(?:today )?as (?:the |your )?(?:new )?(?:office )?assistant(?: here| today)?',
          '(?:(?:hi|hello|hey) )?i am here to start (?:work|my (?:new )?job) as (?:an|the|your) (?:office )?assistant',
          '(?:(?:hi|hello|hey) )?i am new(?: here)? i am (?:an|the|your) (?:new )?(?:office )?assistant',
          '(?:(?:hi|hello|hey) )?(?:i am|i work) (?:as )?an (?:office )?assistant i (?:just started|am new)(?: here)?',
          '(?:(?:hi|hello|hey) )?the new (?:office )?assistant that is me'
        ],
        {correct:['Hey there. I’m the new office assistant here.','Hi, I’m starting as the assistant today.','Hello! The new assistant.'],
          acceptable:['Greetings. I’m the new assistant.'],
          error:['Hi. I’m new assistant.','Hello, I’m the new assistent.','I are the new assistant.','Hi, I’m the new manager.'],
          unknown:['Hi, I’m new here.','Hi, I’m looking for the new assistant.','Hi, I’m here for an interview.']},
        {intent:'Представиться коллеге по рабочей роли.',required:'Ученика приняли на работу ассистентом.',
          ellipsis:'The new assistant после приветствия позволяет представиться, когда сотрудница пытается понять, кто пришел.',
          styleAlternatives:[style('Greetings','Hi','Greetings звучит церемонно при обычном знакомстве с коллегой. Hi достаточно.')],
          errors:[
            error('(?:(?:hi|hello|hey) )?i am new (?:office )?assistant',/new (?:office )?assistant/,'В этой фразе перед единственным assistant нужен определитель: the new assistant.','I’m the new assistant.','missing-determiner'),
            error('(?:(?:hi|hello|hey) )?i am (?:the|your) new assistent','assistent','В слове assistant пишется -ant.','I’m the new assistant.','spelling'),
            error(`(?:(?:hi|hello|hey) )?i are ${assistant}`,'are','С I нужна форма am.','I’m the new assistant.'),
            error('(?:(?:hi|hello|hey) )?i am the new (?:office )?manager','manager','Герой — новый ассистент. Manager означает «руководитель».','I’m the new assistant.','wrong-role')
          ]}),

      turn('Welcome! I’m Maya. Come on in.','Добро пожаловать! Я Майя. Заходи.',
        'А где моё рабочее место?','Where’s my desk?',
        ['Where do I sit?','Where will I be sitting?','Which desk is mine?','Can you show me my desk?','Where should I sit?','What desk am I at?','Where am I sitting?','Can you show me where I’ll be working?','Where’s my spot?'],
        [
          'where is (?:my (?:new )?(?:desk|seat|spot|workstation|work space|workspace)|the desk i (?:will|am going to) use)',
          'where (?:do i|should i|can i|will i|am i going to) (?:sit|work)(?: today| here)?',
          'where (?:am i|will i be|am i going to be) (?:sitting|working)(?: today| here)?',
          '(?:what|which) (?:desk|seat|spot) (?:is mine|(?:am i|will i be) at|(?:do i|should i|will i) (?:use|sit at))',
          'which one is (?:mine|my (?:desk|seat|spot))',
          `(?:${request}|will you) (?:show me|tell me) (?:which (?:desk|seat|spot) is mine|where my (?:desk|seat|spot) is|where (?:i (?:sit|work|should sit|should work|will be sitting|will be working)|to (?:sit|work)))`,
          `(?:${request}|will you) show me (?:my (?:new )?(?:desk|seat|spot|workstation)|to my (?:new )?(?:desk|seat|spot|workstation)|the desk i will use)`,
          'what is (?:my desk|my spot) here'
        ],
        {correct:['Can you tell me where my desk is?','Which desk should I use?','Where am I going to sit?'],
          acceptable:['Where is my assigned workstation?'],
          error:['Where my desk is?','Where are my desk?','Where I should sit?','Where do I sits?'],
          unknown:['Where’s your desk?','Is this my desk?','What time should I be at my desk?']},
        {intent:'Найти своё рабочее место.',required:'Вопрос, где будет работать или сидеть сам ученик.',
          ellipsis:'Where do I sit? уместно в первый день в офисе. Вопрос о месте работы подразумевает рабочий стол.',
          beContractions:['one'],
          styleAlternatives:[style('my assigned workstation','my desk','Assigned workstation подходит для официального распределения рабочих мест. Между коллегами проще my desk.')],
          errors:[
            error('where my (?:desk|seat|spot) is',/my (?:desk|seat|spot) is/,'В прямом вопросе is ставится перед подлежащим: Where is my desk?','Where’s my desk?'),
            error('where are my (?:desk|seat|spot)','are','С одним столом или местом употребляется is.','Where’s my desk?'),
            error('where i (?:should|can|will) (?:sit|work)',/i (?:should|can|will)/,'В прямом вопросе здесь вспомогательный глагол ставится перед I: Where should I sit?','Where should I sit?'),
            error('where (?:do|should|can|will) i (?:sits|works)',/(?:sits|works)/,'Здесь нужна исходная форма глагола без -s.','Where do I sit?')
          ]}),

      turn('See that desk? It’s yours. There’s a hook under it for your bag.','Видишь тот стол? Он твой. Под ним крючок для сумки.',
        'Здесь нет стула.','There’s no chair here.',
        ['No chair here.','I don’t have a chair.','There isn’t a chair here.','I don’t see a chair.','There’s no chair at my desk.','I’m missing a chair.','My desk doesn’t have a chair.','There’s nowhere to sit here.','I don’t have anywhere to sit.'],
        [
          '(?:oh |but |wait )?(?:there is no (?:desk |office )?chair|there are no (?:desk |office )?chairs|no (?:desk |office )?chairs?)(?: here| at (?:my|this|the) desk| by (?:my|this|the) desk)?',
          '(?:oh |but )?there (?:is not a (?:desk |office )?chair|are not any (?:desk |office )?chairs)(?: here| at (?:my|this|the) desk)?',
          '(?:oh |but )?(?:i )?(?:do not have|have not got|do not see|cannot see|cannot find) (?:a (?:desk |office )?chair|any (?:desk |office )?chairs)(?: here| at (?:my|this|the) desk)?',
          '(?:i am missing|my (?:new )?desk is missing) (?:a|its|my) (?:desk |office )?chair',
          '(?:my|this|the) desk (?:does not have a (?:desk |office )?chair|has no (?:desk |office )?chair|is (?:without|missing) a chair)',
          '(?:there is nowhere|i do not have anywhere) to sit(?: here| at my desk)?',
          '(?:i am|my desk is) without a (?:desk |office )?chair'
        ],
        {correct:['There aren’t any chairs here.','Can’t see a chair.','There’s no office chair by the desk.'],
          acceptable:[],
          error:['There are no chair here.','There’s no a chair here.','I don’t have chair.','There’s a chair here.'],
          unknown:['There’s no desk here.','The chair is too low.','Can I get a chair?']},
        {intent:'Сообщить, что к столу не поставили стул.',required:'Нет стула на новом рабочем месте.',
          ellipsis:'No chair here достаточно с видимым столом. Здесь I don’t see a chair означает, что стула у рабочего места нет.',
          errors:[
            error('there are no (?:desk |office )?chair(?: here)?','are','При единственном chair нужно is: There is no chair. С chairs можно are.','There’s no chair here.'),
            error('there is no a (?:desk |office )?chair(?: here)?','no a','No и a здесь не употребляются вместе. Возможны no chair и not a chair.','There’s no chair here.'),
            error('i do not have (?:desk |office )?chair(?: here)?','chair','Перед единственным chair здесь нужен определитель: a chair.','I don’t have a chair.','missing-determiner'),
            error('there is (?:a|one) (?:desk |office )?chair here','a chair','Этот ответ сообщает, что стул есть. По заданию стула нет.','There’s no chair here.','opposite-intent')
          ]}),

      turn('Oh, we needed an extra chair in the kitchen. It’s still there.','Ой, на кухне нужен был ещё один стул. Он до сих пор там.',
        'Можно я схожу за ним?','Can I go get it?',
        ['Can I get it?','Can I go and get the chair?','Is it okay if I go get it?','Could I go grab it?','Can I pick up my chair?','Want me to get it?','Should I go get the chair?','Can I bring it back myself?','I can go get it, if that’s okay.'],
        [
          `(?:${ask}|should i|shall i|is it (?:okay|ok|all right) if i|(?:do you |would you )?mind if i) (?:(?:go|go and|go to) )?(?:get|grab|pick up|bring back|fetch) ${chair}(?: myself| from there| from the kitchen)?`,
          `(?:${ask}|should i|shall i|(?:do you |would you )?mind if i) (?:go |go and )?bring ${chair} back(?: myself| here)?`,
          `(?:do you )?want me to (?:(?:go|go and) )?(?:get|grab|fetch|pick up) ${chair}(?: myself)?`,
          `i can (?:(?:go|go and) )?(?:get|grab|pick up|fetch) ${chair}(?: myself)?(?: if (?:that is|it is) (?:okay|ok)| if you (?:want|like))`,
          `would (?:it be (?:okay|ok|all right)|you mind) if i (?:went to|go and|go) (?:get|grab|fetch) ${chair}`,
          `(?:${ask}|should i) go (?:for|after) (?:my|the) (?:desk |office )?chair`
        ],
        {correct:['Can I go and pick up my chair?','May I fetch it from the kitchen?','Would it be okay if I went to get the chair?'],
          acceptable:[],
          error:['Can I to go get it?','Can I go gets it?','Can I go and take chair?'],
          unknown:['Can you go get it?','Can I go to the meeting room?','Can I get a new chair?']},
        {intent:'Предложить самому пойти за стулом.',required:'Ученик просит разрешения или предлагает принести именно этот стул.',
          ellipsis:'It означает стул, а отдельное упоминание переговорной не нужно.',
          errors:[
            error(`(?:can|could|may) i to (?:go |go and )?(?:get|grab|fetch) ${chair}`,'to','После can, could, may употребляется глагол без to.','Can I go get it?'),
            error(`(?:can|could|may) i (?:go |go and )?(?:gets|grabs) ${chair}`,'gets','Здесь нужна форма get без -s: Can I go get it?','Can I go get it?'),
            error('(?:can|could|may) i (?:go |go and )?(?:get|take|grab) chair','chair','Перед единственным chair здесь нужен определитель: the chair.','Can I go and get the chair?','missing-determiner')
          ]}),

      turn('All set? There’s a team meeting at ten.','Устроился? В десять у нас совещание.',
        'Мне нужно что-нибудь принести?','Do I need to bring anything?',
        ['Should I bring anything?','Do I have to bring something?','Is there anything I should bring?','Anything I need to bring?','What should I bring, if anything?','Want me to bring anything?','Do you need me to bring anything?','Am I supposed to bring anything?','Do I need to take anything with me?'],
        [
          '(?:do i (?:need|have) to|should i|am i supposed to|do you (?:want|need) me to|(?:do you )?want me to) (?:bring|take) (?:anything|something)(?: (?:with me|to (?:it|the meeting|the team meeting)))?',
          '(?:is there )?(?:anything|something) (?:i (?:should|can|could|need to|have to)|you (?:want|need) me to) (?:bring|take)(?: with me| to the meeting)?',
          '(?:what|what else) (?:should i|do i (?:need|have) to|do you (?:want|need) me to) (?:bring|take)(?: with me| to the meeting)?(?: if anything)?',
          '(?:anything|something) to (?:bring|take)(?: with me| to the meeting)?',
          '(?:should i|do i need to) have (?:anything|something) (?:with me|for the meeting)',
          'do you (?:want|need) anything (?:from me )?(?:at|for) the meeting'
        ],
        {correct:['Is there something I have to bring to the meeting?','Should I bring something to it?','What do you need me to bring?'],
          acceptable:['Am I required to bring anything?'],
          error:['Do I need bring anything?','Should I to bring anything?','Do I needs to bring anything?','Do I need to bring nothing?'],
          unknown:['Can I bring a friend?','Should I go to the meeting?','What should I buy?']},
        {intent:'Уточнить, что требуется принести с собой на совещание.',required:'Вопрос о том, нужно ли принести что-либо.',
          ellipsis:'Anything I need to bring? можно сказать без Is there. Совещание уже названо.',
          stage:'Майя кивает и показывает, где кухня. Ты забираешь стул и вешаешь сумку на крючок. Майя подходит к твоему столу с листом бумаги.',
          styleAlternatives:[style('am i required to','do i need to','Required звучит как вопрос об официальном правиле. Коллеге естественнее задать простой вопрос с need.')],
          errors:[
            error('do i need (?:bring|take) (?:anything|something)(?: with me)?','need','После need перед другим глаголом употребляется to: need to bring.','Do I need to bring anything?'),
            error('should i to (?:bring|take) (?:anything|something)(?: with me)?','to','После should употребляется глагол без to.','Should I bring anything?'),
            error('do i needs to (?:bring|take) (?:anything|something)(?: with me)?','needs','После do перед to нужна форма need без -s.','Do I need to bring anything?'),
            error('do i need to bring nothing','nothing','В задании спрашивают, нужно ли что-то принести. Nothing меняет вопрос на «нужно ли ничего не приносить».','Do I need to bring anything?','opposite-intent')
          ]}),

      turn('Yes. Can you copy this page for me?','Да. Сделаешь для меня копии этой страницы?',
        'Сколько копий нужно?','How many copies do we need?',
        ['How many?','How many copies?','How many should I make?','How many copies do you need?','How many do we need?','How many of these should I make?','How many copies would you like?','How many copies should we make?','How many copies do you want me to make?'],
        [
          'how many(?: (?:copies|printouts))?',
          'how many(?: (?:copies|printouts)| of (?:these|them|this page))? (?:do (?:you|we) (?:need|want)|would you like)(?: (?:me|us) to (?:make|print|bring))?',
          'how many(?: (?:copies|printouts)| of (?:these|them|this page))? (?:should|do) (?:i|we) (?:make|print|bring|copy)',
          'how many(?: (?:copies|printouts))? (?:do (?:i|we) (?:have|need) to|am i supposed to) (?:make|print|bring)',
          'how many (?:copies|printouts) (?:are (?:needed|required)|are you looking for|do you think we need)',
          'how many (?:copies|printouts) of (?:it|this|this page|the page)(?: do (?:you|we) (?:need|want)| should i (?:make|print))?',
          'how many times (?:should|do) i (?:copy|print) (?:it|this|the page|this page)'
        ],
        {correct:['How many of them do we need?','How many printouts would you like?','How many do I need to make?'],
          acceptable:['What number of copies do we need?'],
          error:['How much copies do we need?','How many copy do we need?','How many copies we need?','How many copies do we needs?'],
          unknown:['How many pages do we need?','Do we need six copies?','Which copy do you need?']},
        {intent:'Спросить о числе экземпляров страницы.',required:'Нужное количество копий.',ellipsis:'How many? достаточно после слова copies.',
          styleAlternatives:[style('what number of copies','how many copies','На работе в таком вопросе обычно говорят How many copies?')],
          errors:[
            error('how much (?:copies|printouts)(?: do (?:you|we) (?:need|want))?','much','Для исчисляемых copies спрашивают How many copies?','How many copies do we need?'),
            error('how many (?:copy|printout)(?: do (?:you|we) (?:need|want))?',/(?:copy|printout)(?= |$)/,'После how many здесь нужно множественное copies.','How many copies do we need?'),
            error('how many (?:copies|printouts) (?:we|you) (?:need|want)',/(?:we|you) (?:need|want)/,'В прямом вопросе с need или want нужно do: How many copies do we need?','How many copies do we need?'),
            error('how many (?:copies|printouts) do (?:we|you) needs','needs','После do нужна исходная форма need.','How many copies do we need?')
          ]}),

      turn('Six, please. There’s a copier by the kitchen.','Шесть, пожалуйста. Копир рядом с кухней.',
        'Покажешь, как им пользоваться?','Can you show me how to use it?',
        ['Could you show me how this works?','Can you show me how to make a copy?','Show me how to use it?','Do you mind showing me how it works?','Can you help me use the copier?','I don’t know how to use it. Could you show me?','How do I use it? Can you show me?','Could you walk me through it?','Will you show me what to do?'],
        [
          `(?:(?:${request}|will you) )?show me how (?:to use ${printMachine}|(?:it|this|(?:the|this) (?:copier|machine|printer)) works|to (?:copy (?:it|this|the page)|make (?:a copy|(?:some |the )?copies)|do it|work it))`,
          `(?:${request}|will you) (?:show me what to do|show me(?: on (?:the|this) copier)?|help me (?:use ${printMachine}|(?:to )?make (?:a copy|copies)|with (?:it|the copier|the machine))|walk me through (?:it|this|how to use ${printMachine}))`,
          `(?:(?:do|would) you )?mind showing me (?:how to use ${printMachine}|how (?:it|(?:the|this) copier|this) works|how to make (?:a copy|copies)|what to do)`,
          `i do not know how to use ${printMachine} (?:${request}|will you) show me`,
          `how (?:do|should|can) i (?:use ${printMachine}|make (?:a copy|copies))(?:(?: can| could| would| will) you show me)?`,
          'how does (?:it|this|the copier|the copy machine) work',
          'show me (?:what to do|how to make (?:a copy|copies))'
        ],
        {correct:['Could you please show me how to use the copy machine?','Would you walk me through how to use the copier?','How do I make a copy?'],
          acceptable:['Can you demonstrate how to use it?'],
          error:['Can you to show me how to use it?','Can you show me how use it?','Can you show me how does it work?','Can you show me how to using it?'],
          unknown:['Can you make all the copies for me?','Can you show me where it is?','Can you tell me what it costs?']},
        {intent:'Попросить коллегу показать, как работать с копиром.',required:'Помощь с использованием аппарата.',
          ellipsis:'В этом разговоре Show me? просит продемонстрировать работу только что названного копира. How do I use it? запрашивает те же инструкции.',
          styleAlternatives:[style('demonstrate','show me','Demonstrate звучит официально для помощи с копиром. Естественнее show me.')],
          errors:[
            error(`(?:can|could|would) you to show me how to use ${printMachine}`,'to','После can, could или would перед show не нужно to.','Can you show me how to use it?'),
            error(`(?:can|could|would) you show me how use ${printMachine}`,'how use','В этой конструкции нужно how to use.','Can you show me how to use it?'),
            error('(?:can|could|would) you show me how does (?:it|this|the copier) work','how does','В косвенном вопросе нужен прямой порядок: how it works.','Can you show me how it works?'),
            error(`(?:can|could|would) you show me how to using ${printMachine}`,'using','После how to употребляется исходная форма use.','Can you show me how to use it?')
          ]}),

      turn('This is the copy button. Go ahead and press it.','Вот кнопка копирования. Нажми её.',
        'Ничего не произошло. Он включён?','Nothing happened. Is it on?',
        ['Nothing’s happening. Is it switched on?','It didn’t do anything. Is the copier on?','Nothing. Is it on?','Nothing happened. Is the power on?','It’s not doing anything. Did we turn it on?','Nothing came out. Is it turned on?','Nothing happens. Is this thing on?','Did you turn it on? Nothing happened.','I pressed it, but nothing happened. Is it on?'],
        [
          `(?:i pressed (?:it|the button)(?: and| but) )?(?:nothing(?: (?:is happening|happened|happens|came out))?|(?:it )?(?:did not|does not) do anything|it is not doing anything) (?:is (?:${printMachine}|this thing|the power) (?:on|switched on|turned on)|did (?:you|we) (?:turn|switch) (?:it on|on the copier)|have (?:you|we) (?:turned|switched) it on)`,
          `(?:is (?:${printMachine}|this thing|the power) (?:on|switched on|turned on)|did (?:you|we) (?:turn|switch) it on) (?:nothing (?:happened|happens|came out)|it did not do anything)`,
          'nothing(?: (?:is happening|happened|came out))? does (?:it|the copier) have power',
          'it (?:did not|does not) (?:respond|start|run|make a copy) is (?:it|the copier|the machine) (?:on|turned on)',
          'nothing (?:is happening|happened|came out) it is on (?:right|is it not)',
          'i got nothing is (?:it|the machine|the copier|the power) (?:on|turned on)'
        ],
        {correct:['It didn’t start. Is the machine on?','Nothing’s happening. Did you switch it on?','I pressed the button and nothing came out. Is it on?'],
          acceptable:['There was no response. Is it on?'],
          error:['Nothing happen. Is it on?','It didn’t did anything. Is it on?','Nothing happened. Is it in?','Nothing happened. Are the copier on?'],
          unknown:['Nothing happened.','Is it on?','A copy came out. Is it on?','Nothing happened. Is the kitchen light on?']},
        {intent:'Связать отсутствие реакции с возможным отсутствием питания.',required:'Ничего не вышло после нажатия и вопрос, включен ли аппарат.',
          ellipsis:'Nothing достаточно описывает результат, it обозначает копир.',
          stage:'Вы подходите к копиру. Майя кладёт лист на стекло и опускает крышку.',
          beContractions:['nothing','copier','power'],
          styleAlternatives:[style('there was no response','nothing happened','There was no response похоже на формулировку отчёта. Рядом с аппаратом обычно говорят Nothing happened.')],
          errors:[
            error('nothing happen is (?:it|the copier) on','happen','В прошедшем нужна форма happened. Для общего настоящего — nothing happens.','Nothing happened. Is it on?'),
            error('it did not did anything is (?:it|the copier) on','did anything','После didn’t нужно do.','It didn’t do anything. Is it on?'),
            error(`nothing happened is ${printMachine} in`,'in','О включенном аппарате говорят It’s on, а не It’s in.','Nothing happened. Is it on?'),
            error('nothing happened are (?:the|this) (?:copier|machine|printer) on','are','У единственного copier нужна форма is.','Nothing happened. Is the copier on?')
          ]}),

      turn('There you go. I have to get back to my desk.','Вот и всё. Мне нужно вернуться к себе за стол.',
        'Работает! Я принесу копии.','It works! I’ll bring the copies.',
        ['It’s working! I’ll bring them.','That worked! I’ll take the copies to the meeting.','Got it working. I can bring the copies.','It’s working now. I’ll bring the pages.','It works now. I’ll take them with me.','There we go! I’ll bring the copies.','It copied! I’ll bring them to the meeting.','It’s making copies now. I’ll take them with me.','That did it! I’ll bring the copies with me.'],
        [
          `(?:(?:it|that|the copier|this) (?:works|worked|is working|is making copies|copied)(?: now)?|got it working|there we go|that did it) i (?:will|can) (?:bring|take|carry) ${copies}(?: with me| along| to (?:it|the meeting|you|the meeting room))?`,
          `i (?:will|can) (?:bring|take|carry) ${copies}(?: with me| to (?:the meeting|you))? (?:and|since|because)? ?(?:it|that|the copier) (?:works|worked|is working)(?: now)?`,
          `(?:it works|it is working|it worked)(?: now)? i (?:will|can) bring (?:all (?:six|6)|all of them|the (?:six|6) copies)`,
          `(?:(?:now )?it is (?:on and working|printing)|the (?:first )?copy came out) i (?:will|can) (?:bring|take) ${copies}(?: with me| to the meeting)?`,
          `(?:(?:it|that) (?:works|worked|is working)|there we go) i am going to (?:bring|take) ${copies}(?: with me| to the meeting)?`,
          `(?:it works|now it works|it is working now) i (?:will|can) (?:bring|take) (?:my|the) (?:pages|copies)(?: with me| to the meeting)?`
        ],
        {correct:['The copier’s working now. I’ll bring the copies to the meeting.','It works! I can bring all six.','It worked. I’m going to take them to the meeting.'],
          acceptable:['It’s operational now. I’ll bring the copies.'],
          error:['It work! I’ll bring the copies.','It works! I’ll brings the copies.','It works! I’ll bring the six copy.','It works! I’ll bring the two copies.'],
          unknown:['It works!','I’ll bring the copies.','It works! Can you bring the copies?','It works! I’ll leave the copies here.']},
        {intent:'Подтвердить работу копира и взять копии на совещание.',required:'Аппарат заработал, копии приносит ученик.',
          ellipsis:'Them отсылает к копиям, а место назначения можно опустить после разговора о совещании.',
          stage:'Майя включает копир. Ты ещё раз нажимаешь кнопку, и из копира выходит лист.',
          beContractions:['copier'],
          styleAlternatives:[style('it is operational now','it is working now','It’s operational now звучит технически. Коллеге у копира обычно говорят It’s working now.')],
          errors:[
            error(`it work i (?:will|can) (?:bring|take) ${copies}`,'work','При it в простом настоящем нужна форма works.','It works! I’ll bring the copies.'),
            error(`it works i will (?:brings|takes) ${copies}`,'brings','После will нужна исходная форма bring: I will bring.','It works! I’ll bring the copies.'),
            error('it works i (?:will|can) (?:bring|take) (?:the )?(?:six|6) copy','copy','После six здесь нужна форма copies.','It works! I’ll bring all six copies.'),
            error('it works i (?:will|can) (?:bring|take) (?:the )?(?:two|three|four|five|2|3|4|5) copies',/(?:two|three|four|five|2|3|4|5) copies/,'Для встречи договорились подготовить шесть копий.','It works! I’ll bring the six copies.','wrong-number')
          ]}),

      turn('Great. I’ll see you there.','Отлично. Тогда увидимся там.',
        'В какой комнате будет совещание?','Which room is the meeting in?',
        ['Where’s the meeting?','What room is the meeting in?','Which room are we meeting in?','Where are we meeting?','Where’s the meeting going to be?','Which room should I go to for the meeting?','What room are we using?','Which room?','Where should I go for the meeting?'],
        [
          `(?:what|which) room (?:is ${meetingRoom} in|will ${meetingRoom} be in|are we (?:meeting|going to meet) in|are we using(?: for ${meetingRoom})?|(?:should i|do i) go to(?: for ${meetingRoom})?)`,
          `where (?:is ${meetingRoom}(?: going to be| being held)?|will ${meetingRoom} be|are we (?:meeting|going to meet)|(?:do|should) i go(?: for ${meetingRoom})?)`,
          '(?:what|which) (?:meeting |conference )?room(?: is it in| are we in| are we using| should i go to)?',
          '(?:where|which room) (?:is that|will that be|is it(?: going to be)?|will it be)',
          `(?:do you know|can you tell me) (?:where ${meetingRoom} is|which room ${meetingRoom} is in|where we are meeting)`,
          `where (?:do|will|should) we (?:meet|have ${meetingRoom})`
        ],
        {correct:['Where’s the team meeting going to be?','Which conference room are we in?','What room will our meeting be in?'],
          acceptable:['In which room will the meeting take place?'],
          error:['Which room the meeting is in?','Which room is the meeting?','Where the meeting is?','Where are the meeting?'],
          unknown:['What time is the meeting?','Which room was the meeting in?','How long is the meeting?']},
        {intent:'Узнать, куда идти на совещание.',required:'Место текущего совещания.',
          ellipsis:'Which room? после I’ll see you there выясняет, где именно встреча.',
          styleAlternatives:[style('in which room will the meeting take place','which room will the meeting be in','Для разговора с коллегой проще Which room will the meeting be in?')],
          errors:[
            error(`(?:what|which) room ${meetingRoom} is in`,'meeting is','В прямом вопросе здесь нужен порядок is the meeting.','Which room is the meeting in?'),
            error(`(?:what|which) room is ${meetingRoom}`,'room','С Which room нужно in в конце либо перед which room. Без in можно спросить Where’s the meeting?','Which room is the meeting in?'),
            error(`where ${meetingRoom} is`,'meeting is','В прямом вопросе с where форму is ставят перед подлежащим.','Where’s the meeting?'),
            error(`where are ${meetingRoom}`,'are','Для одного совещания нужна форма is.','Where’s the meeting?')
          ]})
    ],
    ending:{en:'The big room across from the kitchen. See you at ten!',ru:'В большой комнате напротив кухни. Увидимся в десять!'}
  });
})(typeof window!=='undefined'?window:globalThis);
