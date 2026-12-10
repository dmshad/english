// Independent responses based on the A2 scenes, with exact partial-feedback spans.
const assert = require('node:assert/strict');

const contentByDialogue = {
  'a2-sink': 'a',
  'a2-recording': 'a',
  'a2-return': 'b',
  'a2-carpool': 'b',
  'a2-shift': 'c'
};
const probes = {
  'a2-sink': [
    {correct:["Water's leaking underneath my kitchen sink.", "I've got a leak below the sink in my kitchen."], reject:["There's a leak under my bathroom sink.", "My kitchen faucet won't turn on.", "There's water is leaking under my kitchen sink."], acceptable:["I'm calling to report a leak under our kitchen sink."], error:["There are a leak under our kitchen sink."]},
    {correct:["I first saw it doing the dishes this morning.", "When I was washing up this morning."], reject:["I noticed it last night while I was doing the dishes.", "I first saw it this morning when I got home."]},
    {correct:["Only with the tap running.", "It doesn't leak unless I turn the faucet on."], reject:["It leaks even when the faucet's off.", "No, it leaks only after I turn the faucet off."]},
    {correct:["A bit. I've set a bucket underneath the sink.", "Not much. I stuck a bucket under the leak."], reject:["There's a lot of water. I put a bucket under it.", "Just a little. I need to find a bucket."]},
    {correct:["4B, second floor.", "I'm in apartment 4B, on the second floor."], reject:["4D, second floor.", "4B, on the fourth floor."]},
    {correct:["Could someone come out today instead?", "Could you get a plumber here sometime today?"], reject:["Could someone come out tomorrow instead?", "I'll come in to see someone today."]},
    {correct:["I don't get off work till four.", "I'll be at work up until 4."], reject:["I start work at four.", "I'll be home until four."]},
    {correct:["Works for me. I'll be back by five.", "Sure, I can be home no later than five."], reject:["Sounds good. I won't be there until six.", "Five works, but I won't be home until after five."]},
    {correct:["No, they usually keep the front door locked.", "Not usually. The building entrance is normally locked."], reject:["Yes, the front door is usually locked.", "No, the apartment door is usually locked."]},
    {correct:["Have them ring my apartment, and I'll buzz them in.", "Buzz 4B. I'll let the plumber inside."], reject:["I'll let them in.", "They can ring the apartment, but I can't let them in."]},
    {correct:["Can I get a text when the plumber's on the way?", "Could the plumber text me once they've set off?"], reject:["Could you call my neighbor when they're on their way?", "Can you text me after the plumber leaves my apartment?"]},
    {correct:["I'll have my phone on me.", "Okay. I'll keep my phone handy."], reject:["Okay. I'll leave my phone at work.", "Okay, I won't have my phone with me."]},
    {correct:["Thanks. I'll leave the sink alone until they get here.", "Thanks. I’ll wait until then to use the sink."], reject:["Thanks. I'll use the sink before the plumber gets here.", "Thanks. I won't use the shower until then."]}
  ],
  'a2-recording': [
    {correct:["Let's make a short test recording first.", "How about we record for a few seconds to check the sound?"], reject:["Let's do the whole interview now.", "Let's listen to Ben's recording first."]},
    {correct:["Let me move a little nearer. Can you hear me any better like this?", "I'll get a bit closer. Is my voice clearer now?"], reject:["I'll move a little farther away. Can you hear me better now?", "I'll move a little closer. Can you see me better now?"]},
    {correct:["I can make out people talking out in the hall.", "I hear voices in the hallway."], reject:["I hear people talking in this room.", "I can't hear anyone in the hall."]},
    {correct:["Can we try a room that's a little quieter?", "Do you know of a quieter room?"], reject:["Can we go somewhere louder?", "Is that the group in the hallway?"]},
    {correct:["Is there somewhere to plug it in upstairs?", "Does that room have a power outlet?"], reject:["Is there a microphone up there?", "Is there an outlet downstairs?"], error:["Is there outlet upstairs?"]},
    {correct:["I've got a longer cord in my bag.", "There's a long cable in my bag we can use."], reject:["I've got a short cable in my bag.", "The long cable is in your bag."]},
    {correct:["I'll text Ben and tell him to head straight up there.", "I'll send Ben a text so he knows to come right to room three."], reject:["I'll text Ben to wait for us downstairs.", "Can you text Ben to go straight there?"]},
    {correct:["Way quieter here than it was downstairs.", "There's a lot less noise up here than there was downstairs."], reject:["It's just as noisy here as it was downstairs.", "It's a lot quieter downstairs."]},
    {correct:["Let's ask what his first day at the club was like.", "We could start by asking Ben how his first day went."], reject:["Let's ask how his last day at the club went.", "Let's ask about his first day at school."]},
    {correct:["Let's not talk over him.", "We should let him finish before we jump in."], reject:["Let's jump in before he finishes talking.", "Let's ask him not to interrupt us."]},
    {correct:["If I lose my place, could you show me the list?", "Can you show me the list if I can't remember what comes next?"], reject:["Show Ben the list if he forgets the next question.", "If I forget the next question, please tell me the time."]},
    {correct:["Hang on. I need a minute to explain the plan to him first.", "Give me a second to go over what we're going to do with him."], reject:["Give me a minute to get my bag.", "Can you explain to him what we're doing?"]},
    {correct:["Go ahead and hit record. I'll do the introductions.", "You can start the recording. I'll introduce everybody."], reject:["Stop the recording. I'll introduce us.", "Start recording. Can you introduce us?"]}
  ],
  'a2-return': [
    {correct:["Is there any way I can exchange this fan?", "I need a replacement for this fan."], reject:["I'd like to buy this fan.", "I'd like a refund for this desk lamp."]},
    {correct:["It wouldn't come on this morning, and I only bought it yesterday.", "I got it yesterday. It didn't turn on when I tried it this morning."], reject:["I bought it today, but it doesn't work.", "I bought it yesterday and it turned on fine this morning."]},
    {correct:["Still nothing after I tried two different sockets.", "I plugged it into two separate outlets, but it wouldn't work."], reject:["I tried three different outlets; it still didn't work.", "I tried two outlets, and it worked in the second one."]},
    {correct:["Only on my phone.", "I don't have a paper copy, but here's the receipt on my phone."], reject:["It's printed out in my bag.", "I don't have the receipt anywhere."]},
    {correct:["The other fan was for my mom. I'm just bringing this one back.", "I got the other fan for my mom, so I only want to return this one."], reject:["This fan was for my mom. I'm only returning it.", "I bought the other one for my mom, and I'm returning both."]},
    {correct:["Same model, please. It's the right size for my desk.", "I'd like another one just like this; it fits my desk."], reject:["A different model, please. This one fits on my desk.", "The same one. It won't fit on my desk."]},
    {correct:["When are you getting more of these in?", "Do you know when they'll be back in stock?"], reject:["When will you stop selling this model?", "Where will I find a different fan?"]},
    {correct:["That's too long to wait. I'd rather have my money back.", "I can't wait that long. Could you give me a refund instead?"], reject:["That's fine. I'll wait until Friday.", "That's too long. Can I get another fan instead?"]},
    {correct:["When should I see it back on my card?", "How soon will the refund come through on my card?"], reject:["How much will you put back on my card?", "How long will it take to get the cash?"]},
    {correct:["Could you send me the confirmation by email?", "Can I get a confirmation emailed to me?"], reject:["Could you print me a confirmation?", "Can you text me a receipt instead?"], acceptable:["Can you transmit the refund confirmation to my email?"], error:["Could you emails me the refund confirmation?"]},
    {correct:["That's right. I'll look for the email when I get home.", "Yes, that’s still my address. I'll check it once I’m home."], reject:["No, it ends in dot com. I'll check it when I get home.", "Yes. I won't be checking my email at home."]},
    {correct:["Do you need me to leave the box here?", "Would you like me to leave the box with you?"], reject:["Do you want me to take the box home?", "Should I leave the receipt here?"]},
    {correct:["No problem. I'll borrow a fan from my neighbor for the day.", "That's all right. I'll ask my neighbor to lend me one for today."], reject:["I'll lend my neighbor a fan today.", "No problem. I'll buy one from my neighbor tomorrow."]}
  ],
  'a2-carpool': [
    {correct:["Sure, as long as you're passing the train station.", "That'd be great if you're going by the station."], reject:["Sure, unless you're going past the train station.", "Thanks, but I'm taking the train."]},
    {correct:["I have to pick up my keys from my brother at the station.", "My brother's meeting me there to give me my keys."], reject:["I need to drop off my keys for my brother there.", "I need to get my brother's keys from him there."]},
    {correct:["That works as long as we get the keys before eight.", "Yeah, provided we pick them up before eight."], reject:["Yes, if we pick up the keys after eight.", "Yes, if we get to work by eight."]},
    {correct:["He can be at the station by twenty to eight.", "By seven forty at the latest."], reject:["He'll be there by seven thirty.", "He won't make it until after seven forty."]},
    {correct:["No, he'll be waiting right outside the entrance.", "We don't have to. He'll be by the entrance."], reject:["Yes, he'll wait by the entrance.", "No, he'll meet us inside the station."]},
    {correct:["Could I bring my backpack, or is there no room?", "Is there enough space for my backpack?"], reject:["Do you have room for my brother?", "Can I leave my backpack at the station?"]},
    {correct:["I have my laptop in my backpack, so I'll keep it up front with me.", "I'll keep the backpack with me since my laptop's in there."], reject:["My laptop's in it, so I'll put it in the trunk.", "My keys are in it, so I'll keep the backpack with me."]},
    {correct:["You won't be able to pull into my driveway. It's blocked off.", "The driveway's blocked, so please don't pull in."], reject:["My driveway is clear. You can pull in.", "The driveway's blocked. Please try to pull in anyway."]},
    {correct:["How about meeting at the corner drugstore?", "I can meet you at the pharmacy on the corner."], reject:["Let's meet inside the train station.", "Let's meet at the corner grocery store."]},
    {correct:["Not that one. The pharmacy at the end of my street.", "No, I mean the one where my street ends."], reject:["Yes, the one at the end of my street.", "No, the one at the end of your street."]},
    {correct:["I can get there at half past seven.", "Seven thirty works for me."], reject:["I can be there at seven forty.", "I can't get there until after seven thirty."]},
    {correct:["Can you send me a text as you head out?", "Text me when you set off, okay?"], reject:["Can you call me when you get to work?", "Can you text me after you pick me up?"], acceptable:["Could you text me when you depart?"], error:["Could you texts me when you leave?"]},
    {correct:["I'll let my brother know to expect us at about 7:40.", "Then I'll tell my brother we should get there around twenty to eight."], reject:["I'll tell my brother to expect us at seven thirty.", "Then I'll tell you that he'll arrive at about seven forty."]}
  ],
  'a2-shift': [
    {correct:["They've got me working Saturday morning, but I can't make it.", "I'm supposed to work Saturday morning, and I can't come in."], reject:["I'm on the schedule for Saturday night, but I can't work then.", "I'm on the schedule for Saturday morning, and I can work then."]},
    {correct:["My sister's moving, and I told her I'd help.", "I said I'd help my sister move."], reject:["My sister's moving, but I didn't say I'd help.", "I promised to help my brother move."]},
    {correct:["Eight a.m. Would you be able to take my shift?", "It starts at eight. Any chance you could work it for me?"], reject:["Nine a.m. Could you cover my shift?", "At eight. Can you cover Alex's shift?"]},
    {correct:["Two p.m. Alex is taking over then.", "You'd finish at two, when Alex comes in to take over for you."], reject:["At three. Alex will take over then.", "At two. Kim will take over for you."], acceptable:["You'd finish at two, when Alex comes in to relieve you."]},
    {correct:["Which shift do you want me to cover?", "Which one do you need a hand with?"], reject:["What time do you get off?", "Which shift am I working?"]},
    {correct:["When do you go in?", "When are you supposed to start work?"], reject:["What time does the concert start?", "What time is your shift over?"]},
    {correct:["I'm only free after six.", "I won't be able to get there till after six."], reject:["I can be there at six sharp.", "I can only work until six."], error:["Can’t to come in till after six."]},
    {correct:["I can take over from you from then on.", "I could work the rest of the shift for you, then."], reject:["I can cover your whole shift from five.", "I could cover the first part of your shift."]},
    {correct:["Is Kim still around?", "Has she gone home already?"], reject:["Is Alex still at work?", "Will Kim be at work tomorrow?"]},
    {correct:["Let's send her a message in the group.", "How about we write to Kim in the chat?"], reject:["Let's call her instead.", "Let's message Alex in the group chat."]},
    {correct:["I'll put both days and the hours in the message.", "Sure, I'll say which two days and what times."], reject:["Sure. I'll include the days, but leave out the times.", "Sure. I'll just write down the hours for Saturday."]},
    {correct:["Until we hear back from her, nothing changes, right?", "We're still following the old schedule until she gets back to us, aren't we?"], reject:["We can change the schedule before she replies, right?", "We need to cancel both shifts until she replies, right?"]},
    {correct:["Great! I'll forward the updated schedule once it's posted.", "Great. As soon as the new schedule comes out, I'll send it your way."], reject:["Great. I'll send out the old schedule.", "Great. I'll send her the updated schedule when it's posted."]}
  ]
};
const mixedProbes = {
  'a2-sink': [{
    number: 1,
    answer: 'There is leak beneath my kitchen sink. Zorb.',
    spans: [
      ['There', 0, 5, 'correct'], ['is', 6, 8, 'correct'], ['leak', 9, 13, 'correct'],
      ['beneath', 14, 21, 'correct'], ['my', 22, 24, 'correct'], ['kitchen', 25, 32, 'correct'],
      ['sink', 33, 37, 'correct'], ['Zorb', 39, 43, 'neutral']
    ],
    insertions: [[9, 'a']]
  }],
  'a2-recording': [
    {
      number: 5,
      answer: 'Is there outlet upstairs? Zorb.',
      spans: [
        ['Is', 0, 2, 'correct'], ['there', 3, 8, 'correct'], ['outlet', 9, 15, 'correct'],
        ['upstairs', 16, 24, 'correct'], ['Zorb', 26, 30, 'neutral']
      ],
      insertions: [[9, 'an']]
    },
    {
      number: 10,
      answer: 'Lets not to interrupt him. Zorb.',
      spans: [
        ['Lets', 0, 4, 'correct'], ['not', 5, 8, 'correct'], ['to', 9, 11, 'error'],
        ['interrupt', 12, 21, 'correct'], ['him', 22, 25, 'correct'], ['Zorb', 27, 31, 'neutral']
      ]
    }
  ],
  'a2-return': [
    {
      number: 10,
      answer: 'Could you emails me the refund confirmation? Zorb.',
      spans: [
        ['Could', 0, 5, 'correct'], ['you', 6, 9, 'correct'], ['emails', 10, 16, 'error'],
        ['me', 17, 19, 'correct'], ['the', 20, 23, 'correct'], ['refund', 24, 30, 'correct'],
        ['confirmation', 31, 43, 'correct'], ['Zorb', 45, 49, 'neutral']
      ]
    },
    {
      number: 10,
      answer: 'Could you transmit the refund confirmation to my email? Zorb.',
      spans: [
        ['Could', 0, 5, 'correct'], ['you', 6, 9, 'correct'], ['transmit', 10, 18, 'acceptable'],
        ['the', 19, 22, 'correct'], ['refund', 23, 29, 'correct'], ['confirmation', 30, 42, 'correct'],
        ['to', 43, 45, 'correct'], ['my', 46, 48, 'correct'], ['email', 49, 54, 'correct'], ['Zorb', 56, 60, 'neutral']
      ]
    }
  ],
  'a2-carpool': [{
    number: 9,
    answer: 'Lets meet by drugstore on the corner. Zorb.',
    spans: [
      ['Lets', 0, 4, 'correct'], ['meet', 5, 9, 'correct'], ['by', 10, 12, 'correct'],
      ['drugstore', 13, 22, 'correct'], ['on', 23, 25, 'correct'], ['the', 26, 29, 'correct'],
      ['corner', 30, 36, 'correct'], ['Zorb', 38, 42, 'neutral']
    ],
    insertions: [[13, 'the']]
  }],
  'a2-shift': [
    {
      number: 7,
      answer: '  Can’t to come in till after six. Zorb.',
      spans: [
        ['Can’t', 2, 7, 'correct'], ['to', 8, 10, 'error'], ['come', 11, 15, 'error'],
        ['in', 16, 18, 'correct'], ['till', 19, 23, 'correct'], ['after', 24, 29, 'correct'],
        ['six', 30, 33, 'correct'], ['Zorb', 35, 39, 'neutral']
      ]
    },
    {
      number: 7,
      answer: 'I’m not available to report for work until after six. Zorb.',
      spans: [
        ['I’m', 0, 3, 'correct'], ['not', 4, 7, 'correct'], ['available', 8, 17, 'correct'], ['to', 18, 20, 'correct'],
        ['report', 21, 27, 'acceptable'], ['for', 28, 31, 'acceptable'], ['work', 32, 36, 'acceptable'],
        ['until', 37, 42, 'correct'], ['after', 43, 48, 'correct'], ['six', 49, 52, 'correct'], ['Zorb', 54, 58, 'neutral']
      ]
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
    assert.equal(dialogue.level, 'A2', id);
    assert.equal(dialogue.turns.length, 13, id);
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
          if (matches && expected === 'acceptable') {
            assert.ok(result.note && result.annotations.some(token => token.color === 'acceptable'), answer);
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
  console.log(`${checks} independent A2 block 1 checks passed.`);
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
  const contentFiles = Array.from(variants, key => `content-a2-block1-${key}.js`);
  for (const file of ['engine.js', 'structured.js', 'content-a1-batch.js', ...contentFiles]) {
    const source = path.join(__dirname, '..', file);
    vm.runInNewContext(fs.readFileSync(source, 'utf8'), context, {filename: file});
  }
  const {DIALOGUES, OfflineEngine} = context.globalThis;
  runIndependentTests(DIALOGUES, OfflineEngine, {only});
}
