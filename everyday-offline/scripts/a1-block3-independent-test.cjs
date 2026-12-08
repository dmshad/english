// Independent replies written after reading the scenes and before reading their answer patterns.
const assert = require('node:assert/strict');

const contentByDialogue = {
  'a1-haircut': 'a',
  'a1-museum': 'a',
  'a1-donation': 'b',
  'a1-school-pickup': 'b',
  'a1-garden': 'c'
};
const probes = {
  'a1-haircut': [
    {correct:["Just a little trim, please.", "I'd just like the ends trimmed."], reject:["I'd like a new style.", "No trim, thanks."]},
    {correct:["An inch or so.", "Take off around an inch, please."], reject:["Just two inches.", "Please leave about an inch."]},
    {correct:["I've got a photo here on my phone.", "There's a picture on my phone I can show you."], reject:["I don't have a picture on my phone.", "I've got a picture at home."], error:["I have photo on my phone."]},
    {correct:["Not usually. I tend to put it up.", "I usually pull it back, actually."], reject:["Yes, I usually tie it back.", "I usually leave it down."]},
    {correct:["Keep the front long, please.", "Could you leave it a bit longer at the front?"], reject:["I'd like it shorter in front.", "Leave it longer in the back, please."]},
    {correct:["The back looks good already.", "Looks great from behind."], reject:["It looks good in the front.", "The back still doesn't look right."]},
    {correct:["Just a bit shorter here, please.", "Could you take a little more off right here?"], reject:["Much shorter all over, please.", "A little longer here, please."]},
    {correct:["Could I see the back again?", "May I have a look at the back?"], reject:["Can I see the front now?", "I don't want to see the back."]},
    {correct:["Looks good now!", "That's how I want it. Let's leave it there."], reject:["It's good now, but take off a bit more.", "I still don't like it. Let's leave it."]},
    {correct:["No, thanks. I need to get going.", "I'll skip the gel. I've got to go."], reject:["Yes, please. I have to go.", "No, thanks. I've got plenty of time."]}
  ],
  'a1-museum': [
    {correct:["Right here on my phone.", "I've got both of them on my phone."], reject:["I left them at home.", "They're on Nina's phone."]},
    {correct:["Are photos OK here?", "Would it be okay if we took some pictures?"], reject:["Where can we buy pictures?", "We can't take pictures here."]},
    {correct:["Can you help us find the old boat?", "Where could we find the old boat?"], reject:["We're looking for the new boat.", "We're looking for the old bridge."]},
    {correct:["What did they make it out of?", "What kind of material is it made from?"], reject:["Who made it?", "Where was it made?"], error:["What was that boat built?"]},
    {correct:["My granddad used to live near here, by the river.", "My grandfather lived next to this river."], reject:["My mom lived by this river.", "My grandpa never lived by the river."]},
    {correct:["What was its name?", "Do you know the name of the town?"], reject:["Where is that town?", "What was the boat called?"]},
    {correct:["Yes. That's where I was born.", "Yep, it's my birthplace."], reject:["Yes, I was born near there.", "Yes, I grew up there."]},
    {correct:["I’d love for my mom to see this.", "I'd like to show my mom that photo."], reject:["I'd like to show my sister that photo.", "I don't want to show my mom."]},
    {correct:["Could I step a little closer?", "A bit closer, if that's okay?"], reject:["Can I touch it?", "Could I take a step back?"]},
    {correct:["Got it, thanks for pointing out the photo.", "I did. I'm glad you showed me that picture. Thanks."], reject:["No, I didn't get it. Thanks anyway.", "Yes. Thanks for taking the picture for me."]}
  ],
  'a1-donation': [
    {correct:["I've got some clothes and a lamp here.", "A lamp and some clothes."], reject:["A lamp and a table.", "Only a lamp."]},
    {correct:["Yes, I just washed them yesterday.", "Washed them yesterday."], reject:["I washed them today.", "No, I haven't washed them."]},
    {correct:["A little lamp for a desk.", "It's a small lamp you put on a desk."], reject:["A little floor lamp.", "Just an empty box."]},
    {correct:["It does. There's just no light bulb in it.", "It works, but it doesn't have a light bulb."], reject:["It's got a bulb, but it doesn't work.", "No, it needs a new cord."]},
    {correct:["Where do you want it?", "Where would you like me to set the lamp down?"], reject:["Where can I buy the lamp?", "Where should I put the pillows?", "Where do you like the lamp?"], error:["Where should I leave lamp?"], acceptable:["Where can I place it?"]},
    {correct:["I've got two old pillows as well.", "And a couple of old pillows."], reject:["Just one old pillow.", "Two brand-new pillows, too."]},
    {correct:["Is there somewhere else I can take them?", "Where else could I give them away?"], reject:["Where can I buy a pillow?", "Can I leave them here after all?"]},
    {correct:["Is that place open today?", "Do you know if they're open today?"], reject:["Are they open tomorrow?", "Are you open today?"]},
    {correct:["Then I'll drop them off there right now.", "I'll head there with the pillows now."], reject:["I'll take them home now.", "I'll drop them off there next week."]},
    {correct:["Yes, for the pillows.", "Please. The pillows can go back in the bag."], reject:["No, you can keep the bag.", "Yes, I'll put the lamp back in there."]}
  ],
  'a1-school-pickup': [
    {correct:["No, his sister.", "I'm picking up his sister, actually."], reject:["Yes, I'm here for his sister.", "No, I'm picking up Sam."]},
    {correct:["Yeah, in art class.", "Yes, she's got a drawing class."], reject:["No, she's in art class.", "Yes, she's in music class."]},
    {correct:["When do they get out?", "What time is art class over?"], reject:["What time did it start?", "Where is her art class?"]},
    {correct:["Another ten minutes, then.", "So there's ten minutes left."], reject:["So we have twenty minutes.", "Then ten minutes have already passed."], error:["We have 5 more minutes."], acceptable:["We have ten additional minutes."]},
    {correct:["We searched high and low for that thing!", "Looked all over for it!"], reject:["I know. We didn't look for it.", "We looked only in the kitchen."]},
    {correct:["Got it with you?", "Did you bring the bottle with you?"], reject:["Does Ella have it with her?", "Did you bring the backpack with you?"]},
    {correct:["Would you ask him to hand it to Ella?", "Could you have Sam give Ella her bottle back?"], reject:["Can you ask Ella to give it to Sam?", "Can you ask him to give it to Max?", "Can you let him give it to her?"]},
    {correct:["We'll stay right here by the door.", "Okay, let's wait by the door."], reject:["We'll wait by the steps.", "We won't wait by the door."]},
    {correct:["Look, Ella's waving at us!", "That's Ella over there. She's waving at us."], reject:["There's Ella. She's waving to Sam.", "There’s Sam! He’s waving at us."]},
    {correct:["Give them a sec.", "Let's wait a little and give them a chance to talk."], reject:["Let's go over right now.", "Let's give one of them a minute."]}
  ],
  'a1-garden': [
    {correct:["Where should we begin?", "What would you like to start with?"], reject:["What should we do last?", "I can't help before work."]},
    {correct:["Should we water these tomatoes?", "Do I need to water the tomatoes?"], reject:["Do the beans need water?", "The tomatoes are already wet."]},
    {correct:["The ground's bone dry.", "It's all dried out."], reject:["The soil is still wet.", "The leaves are really dry."]},
    {correct:["Where do we keep the watering can?", "Do we have a watering can somewhere?"], reject:["Where is it?", "Where do we keep the hose?"], error:["Where are a watering can?"], acceptable:["Where may I obtain a watering can?"]},
    {correct:["I'll use the smaller can. It'll be too heavy if I fill the big one.", "The small one, please. The big one's too heavy full of water."], reject:["I'll take the big one. The small one's too heavy.", "I'll take the small one. It's too heavy when full."]},
    {correct:["Should I fill it to the top?", "Do you want me to fill it right up?"], reject:["Should I fill it halfway?", "Can you turn the water off?"]},
    {correct:["Look, we've got a red one already!", "Hey, one tomato has already turned red!"], reject:["Look, all the tomatoes are red!", "That one's still green!"]},
    {correct:["Let's keep this one for Rosa.", "How about we set it aside for Rosa?"], reject:["Let's keep it for ourselves.", "Let's save two tomatoes for Rosa."]},
    {correct:["How's she going to know it's hers?", "How can we let her know it's for her?"], reject:["How will we know it's for us?", "When will she pick the tomato?"]},
    {correct:["I'll go get a bag and something to write with.", "I can grab the bag and a pen."], reject:["I'll get a bag.", "I'll get a box and a pen."]}
  ]
};
const mixedProbes = {
  'a1-haircut': [
    {
      number: 3,
      answer: 'I possess picture on my phone. Blorven.',
      spans: [
        ['I', 0, 1, 'correct'], ['possess', 2, 9, 'acceptable'], ['picture', 10, 17, 'correct'],
        ['on', 18, 20, 'correct'], ['my', 21, 23, 'correct'], ['phone', 24, 29, 'correct'], ['Blorven', 31, 38, 'neutral']
      ],
      insertions: [[10, 'a']]
    },
    {
      number: 3,
      answer: 'Have photo on my phone. Blorven.',
      spans: [
        ['Have', 0, 4, 'correct'], ['photo', 5, 10, 'correct'], ['on', 11, 13, 'correct'],
        ['my', 14, 16, 'correct'], ['phone', 17, 22, 'correct'], ['Blorven', 24, 31, 'neutral']
      ],
      insertions: [[5, 'a']]
    }
  ],
  'a1-museum': [{
    number: 4,
    answer: '  What’s that old boat make from? Blorven.',
    spans: [
      ['What’s', 2, 8, 'correct'], ['that', 9, 13, 'correct'], ['old', 14, 17, 'correct'],
      ['boat', 18, 22, 'correct'], ['make', 23, 27, 'error'], ['from', 28, 32, 'correct'], ['Blorven', 34, 41, 'neutral']
    ]
  }],
  'a1-donation': [{
    number: 5,
    answer: 'Where can I place lamp? Zorb.',
    spans: [
      ['Where', 0, 5, 'correct'], ['can', 6, 9, 'correct'], ['I', 10, 11, 'correct'],
      ['place', 12, 17, 'acceptable'], ['lamp', 18, 22, 'correct'], ['Zorb', 24, 28, 'neutral']
    ],
    insertions: [[18, 'the']]
  }],
  'a1-school-pickup': [
    {
      number: 7,
      answer: 'Can you ask he to give it to her? Blorven.',
      spans: [
        ['Can', 0, 3, 'correct'], ['you', 4, 7, 'correct'], ['ask', 8, 11, 'correct'], ['he', 12, 14, 'error'],
        ['to', 15, 17, 'correct'], ['give', 18, 22, 'correct'], ['it', 23, 25, 'correct'],
        ['to', 26, 28, 'correct'], ['her', 29, 32, 'correct'], ['Blorven', 34, 41, 'neutral']
      ]
    },
    {
      number: 4,
      answer: 'We has ten additional minutes, then. Blorven.',
      spans: [
        ['We', 0, 2, 'correct'], ['has', 3, 6, 'error'], ['ten', 7, 10, 'correct'],
        ['additional', 11, 21, 'acceptable'], ['minutes', 22, 29, 'correct'],
        ['then', 31, 35, 'correct'], ['Blorven', 37, 44, 'neutral']
      ]
    }
  ],
  'a1-garden': [
    {
      number: 4,
      answer: 'Where are the watering can? Blorven.',
      spans: [
        ['Where', 0, 5, 'correct'], ['are', 6, 9, 'error'], ['the', 10, 13, 'correct'],
        ['watering', 14, 22, 'correct'], ['can', 23, 26, 'correct'], ['Blorven', 28, 35, 'neutral']
      ]
    },
    {
      number: 4,
      answer: 'Where is watering can? Blorven.',
      spans: [
        ['Where', 0, 5, 'correct'], ['is', 6, 8, 'correct'], ['watering', 9, 17, 'correct'],
        ['can', 18, 21, 'correct'], ['Blorven', 23, 30, 'neutral']
      ],
      insertions: [[9, 'the']]
    }
  ]
};

function runIndependentTests(dialogues, engine, {only = Object.keys(contentByDialogue)} = {}) {
  const failures = [];
  let checks = 0;
  for (const id of only) {
    const dialogue = dialogues.find(dialogue => dialogue.id === id);
    const turns = probes[id];
    assert.ok(dialogue, `Missing scene: ${id}`);
    assert.ok(turns, `Missing probes: ${id}`);
    assert.equal(turns.length, dialogue.turns.length, id);
    for (const [index, groups] of turns.entries()) {
      const turn = dialogue.turns[index];
      for (const [expected, answers] of Object.entries(groups)) {
        for (const answer of answers) {
          const result = engine.check(answer, turn);
          const matches = expected === 'reject'
            ? ['error', 'unknown'].includes(result.status)
            : result.status === expected;
          checks++;
          if (!matches) failures.push({id, turn: index + 1, answer, expected, actual: result.status});
          if (matches && expected === 'error') {
            assert.ok(result.note && result.correction, `${id} / ${index + 1}: ${answer}`);
            assert.ok(result.insertions.length || result.annotations.some(token => token.color === 'error'), answer);
          }
        }
      }
    }
    for (const {number, answer, spans, insertions = []} of mixedProbes[id] || []) {
      const result = engine.check(answer, dialogue.turns[number - 1]);
      const actual = {
        status: result.status,
        spans: Array.from(result.annotations, ({start, end, color}) => [answer.slice(start, end), start, end, color]),
        insertions: Array.from(result.insertions, ({at, label}) => [at, label])
      };
      checks++;
      try {
        assert.deepEqual(actual, {status: 'unknown', spans, insertions});
        for (const diagnostic of result.diagnostics) {
          assert.ok(diagnostic.note && diagnostic.correction, 'Missing partial explanation or correction');
        }
        if (spans.some(([, , , color]) => color === 'acceptable')) {
          assert.ok(result.diagnostics.some(item => item.status === 'acceptable'));
        }
        if (spans.some(([, , , color]) => color === 'error') || insertions.length) {
          assert.ok(result.diagnostics.some(item => (item.status || 'error') === 'error'));
        }
      } catch (error) {
        failures.push({id, turn: number, answer, expected: {status: 'unknown', spans, insertions}, actual, reason: error.message});
      }
    }
  }
  assert.equal(failures.length, 0, JSON.stringify(failures, null, 2));
  console.log(`${checks} independent A1 block 3 checks passed.`);
  return checks;
}

module.exports = runIndependentTests;

if (require.main === module) {
  const fs = require('node:fs');
  const path = require('node:path');
  const vm = require('node:vm');
  const context = {globalThis: {DIALOGUES: []}};
  const only = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(contentByDialogue);
  const variants = new Set(only.map(id => {
    assert.ok(Object.hasOwn(contentByDialogue, id), `Unknown probe dialogue: ${id}`);
    return contentByDialogue[id];
  }));
  const contentFiles = Array.from(variants, key => `content-a1-block3-${key}.js`);
  for (const file of ['engine.js', 'structured.js', 'content-a1-batch.js', ...contentFiles]) {
    const source = path.join(__dirname, '..', file);
    vm.runInNewContext(fs.readFileSync(source, 'utf8'), context, {filename: file});
  }
  const {DIALOGUES, OfflineEngine} = context.globalThis;
  runIndependentTests(DIALOGUES, OfflineEngine, {only});
}
