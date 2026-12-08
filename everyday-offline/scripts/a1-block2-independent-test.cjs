// Probes written during the independent reading of the second A1 block.
const assert = require('node:assert/strict');

const probes = {
  'a1-office': [
    {
      correct: ["Hi, I'm the assistant who just started.", "Hey there. I'm the new assistant."],
      reject: ["I'm the new manager.", "I'm here to see the new assistant."],
    },
    {
      correct: ["Where will I be sitting?", "Which one’s my desk?"],
      reject: ["Where is your desk?", "May I sit in the meeting room?"],
    },
    {
      correct: ["There's nowhere to sit here.", "The desk doesn't have a chair."],
      reject: ["I have a chair here.", "There's no desk here."],
    },
    {
      correct: ["Mind if I go grab it?", "Can I pick up the chair myself?"],
      reject: ["Can you go get it for me?", "Can I leave it there?"],
    },
    {
      correct: ["Should I bring something to the meeting?", "Anything you need me to bring?"],
      reject: ["Do I have to go to the meeting?", "Do you need to bring anything?"],
    },
    {
      correct: ["How many should I make?", "How many copies are you looking for?"],
      reject: ["How many pages is this?", "How much are the copies?"],
    },
    {
      correct: ["Can you show me how the copier works?", "Mind showing me how it works?"],
      reject: ["Can you make the copies for me?", "Can I show you how it works?"],
    },
    {
      correct: ["Didn't do anything. Is the copier on?", "Nothing's happening—is the power on?"],
      error: ["Nothing happen. Is it on?"],
      reject: ["Nothing happened. Is the copier broken?", "It worked. Is it on?"],
    },
    {
      correct: ["It's working now. I can bring them.", "It worked! I'll bring them along."],
      reject: ["It doesn't work. I'll bring the copies.", "It works. Can you bring the copies?"],
    },
    {
      correct: ["Where are we meeting?", "What room are we meeting in?"],
      reject: ["What time is the meeting?", "Which room has the copier?"],
    },
  ],
  'a1-market': [
    {
      correct: ["Got any peaches for a picnic?", "I'd like to get some peaches for my picnic."],
      reject: ["I need nectarines for a picnic.", "I need some peaches to bake a pie.", "I need any peaches for a picnic."],
    },
    {
      correct: ["Later on today.", "We're going this afternoon."],
      reject: ["Tomorrow afternoon.", "Late next week."],
    },
    {
      correct: ["Could I have a little taste?", "Would it be okay if I tried a slice?"],
      reject: ["Can I try an apple?", "Can I buy a whole box?"],
    },
    {
      correct: ["These are nice! What do they cost?", "Tastes good. How much for the peaches?"],
      reject: ["They taste awful. How much are they?", "These taste good. How many are there?"],
    },
    {
      correct: ["How many of these make up a pound?", "Roughly how many to the pound?"],
      reject: ["How many dollars per pound?", "How much does one peach cost?", "How many peaches do I get for a pound?"],
    },
    {
      correct: ["Six of those for me.", "Can I get half a dozen of those?"],
      reject: ["Can I get six pounds?", "Six of the yellow ones."],
    },
    {
      correct: ["Actually, make that four.", "I'll go with four instead."],
      reject: ["Actually, make that five.", "Four dollars is better."],
    },
    {
      correct: ["I do, but it's got water bottles inside.", "Yeah, there are bottles of water in my bag, though."],
      reject: ["I have an empty bag.", "Yeah, but there's nothing in it."],
    },
    {
      correct: ["Could you box these up for me?", "Do you have a box you could put them in?"],
      error: ["Could you place the peaches in box?"],
      reject: ["Can you put them in a bag?", "Could you take them out of the box?"],
    },
    {
      correct: ["Can you shut the lid? I came by bike.", "Would you mind closing the lid? I'm biking."],
      reject: ["Can you leave the lid open? I'm biking.", "Could you close the box? I'm driving."],
    },
  ],
  'a1-train': [
    {
      correct: ["One for Milltown, please.", "Could I get a ticket for Milltown?"],
      reject: ["A ticket from Milltown.", "Could I get two tickets to Milltown?"],
    },
    {
      correct: ["A return. Coming back tonight.", "Round trip, please. I'll be heading back this evening."],
      reject: ["One way. I'll come back this evening.", "Round trip. I'll be back tomorrow."],
    },
    {
      correct: ["When does the next train leave?", "When's the next one out?"],
      reject: ["When does the last train leave?", "When does it get to Milltown?"],
    },
    {
      correct: ["Will I need to transfer?", "Is it a direct train?"],
      reject: ["Do I have to buy another ticket?", "Where do I get off in Milltown?"],
    },
    {
      correct: ["Which platform do I catch it from?", "What platform is it on?"],
      reject: ["What time does it leave from here?", "What platform does it get into?"],
    },
    {
      correct: ["It's showing 2 on the board.", "It says platform two up there."],
      error: ["The display say track 2."],
      reject: ["It says platform one on the board.", "It says two minutes on the board.", "I see two."],
    },
    {
      correct: ["How do I get over there?", "Which way to platform two?"],
      reject: ["Where is platform one?", "Which train goes to Milltown?"],
    },
    {
      correct: ["Any elevator? It's a heavy bag.", "I have a heavy bag. Is there a lift?"],
      reject: ["Any stairs? It's a heavy bag.", "Is there an elevator? My bag's light."],
    },
    {
      correct: ["Will anyone check my ticket before I board?", "Should I show it to someone before I get on?"],
      reject: ["Do I need to show the ticket after I get on?", "Do I need to pay for my bag before I get on?"],
    },
    {
      correct: ["Thanks. I should get going then.", "Thank you. I'd better head out now."],
      reject: ["Thank you. I'll wait here.", "Thanks. You can go now."],
    },
  ],
  'a1-weather': [
    {
      correct: ["Hang on, it's raining out.", "Hold up a sec, it's raining outside."],
      reject: ["Wait, it's snowing.", "It's not raining outside."],
    },
    {
      correct: ["No umbrella here either.", "I haven't got one with me either."],
      reject: ["I have my umbrella here.", "I don't have a raincoat either."],
    },
    {
      correct: ["Let's stay home for a little while.", "Why don't we stay inside for now?"],
      reject: ["Let's go out now.", "Let's stay home all day."],
    },
    {
      correct: ["Why don't we play a game of cards?", "Want to play cards?", "How about we play a game of cards together?"],
      acceptable: ["How about we engage in a game of cards?"],
      reject: ["Why don't we watch a movie?", "I don't want to play cards."],
    },
    {
      correct: ["Top drawer."],
      acceptable: ["They're in the uppermost drawer."],
      error: ["They're in top drawer."],
      reject: ["In the top cabinet.", "In the bottom drawer."],
    },
    {
      correct: ["Can you show me how to play?", "Will you teach me the game?"],
      reject: ["Can I teach you how to play?", "Can you play this game?"],
    },
    {
      correct: ["Hey, the rain's stopped.", "Look! It's not raining anymore."],
      reject: ["Look, it's started raining.", "The rain hasn't stopped."],
    },
    {
      correct: ["The steps still have water on them.", "There's some water left on the steps."],
      reject: ["There was water on the steps earlier.", "There's still water on the table."],
    },
    {
      correct: ["How about waiting ten more minutes?", "Give it another 10 minutes?"],
      reject: ["Let's wait another five minutes.", "Let's go in ten hours."],
    },
    {
      correct: ["Sure. I just need to get my jacket.", "Yep, just grabbing my jacket."],
      reject: ["Yeah, let me grab your jacket.", "I'll leave my jacket here."],
    },
  ],
  'a1-gym': [
    {
      correct: ["I'm here to try today's class.", "Here for the trial class today."],
      reject: ["I'm here for tomorrow's trial class.", "I'm here to teach today's class."],
    },
    {
      correct: ["Sam.", "Sam is the name on the booking."],
      reject: ["It's under Emma.", "The reservation isn't under Sam."],
    },
    {
      correct: ["Where does my bag go?", "Is there somewhere I can leave my bag?"],
      error: ["Where should I leave bag?"],
      reject: ["Where can I pick up my bag?", "Where can I put my jacket?"],
    },
    {
      correct: ["How do you lock one?", "What do I lock it with?"],
      reject: ["Where is the locker?", "How do I unlock it?"],
    },
    {
      correct: ["No. Do you have one I can borrow?", "Didn't bring one. Could I borrow one?"],
      reject: ["No, I don't need one.", "Yes, I have a lock. Could I borrow one?"],
    },
    {
      correct: ["Could you show me how this lock works?", "Would you mind showing me how to close it?"],
      reject: ["Can I show you how it works?", "Can you show me how to open it?"],
    },
    {
      correct: ["Do you want me to return it after class?", "Bring it back here after the class?", "Back here after class?"],
      unknown: ["After class?"],
      reject: ["Should I bring it back before class?", "Should I keep it after class?"],
    },
    {
      correct: ["Yep. Is class already underway?", "All set. Did class start already?"],
      reject: ["No. Has class started?", "Yes. Has class ended?"],
    },
    {
      correct: ["Can I join them now?", "Would it be okay to go in now?"],
      reject: ["Can I leave now?", "Can Emma go in now?"],
    },
    {
      correct: ["Thanks. Can you let Emma know I'll be right there?", "Thank you. Please tell her I'm on my way."],
      reject: ["Tell her I'll be there tomorrow.", "Thanks. I'll tell her you're on your way."],
    },
  ],
  'a1-neighbor': [
    {
      correct: ["Hey, I'm Sam. Glad to meet you!", "And I'm Sam. Good to meet you, Leo."],
      reject: ["Hi, I'm Leo.", "Nice to meet you. That's Sam over there."],
    },
    {
      correct: ["Second. You?", "I live on floor two. Which floor are you on?"],
      reject: ["I'm on the first floor. What about you?", "Second floor."],
    },
    {
      correct: ["Want me to help you with that box?", "Can I give you a hand with this box?", "Need help?"],
      reject: ["Want a hand with the box in the car?", "Can you help me with my box?"],
    },
    {
      correct: ["How about we carry it together?", "We could both carry it."],
      reject: ["You can carry it yourself.", "Let's carry the other one together."],
    },
    {
      correct: ["Yep. Hold on—the door to the building is shut.", "Wait—the front door is shut."],
      error: ["Wait, front door is shut."],
      reject: ["Sure. Hang on, the front door is open.", "Sure, I'll take this side."],
    },
    {
      correct: ["Let's set it down. I'll get the door.", "We can put the box down. I'll open it."],
      reject: ["Let's put it down. You open the door.", "Let's open the door without putting it down.", "I'll open the door. After that, let's put the box down."],
    },
    {
      correct: ["Elevator's to your left.", "The lift is over to the left."],
      reject: ["The elevator's on the right.", "The stairs are on the left."],
    },
    {
      correct: ["Where do you want this?", "Where would you like us to set it down?"],
      reject: ["What should we put in the box?", "Where did you put it?"],
    },
    {
      correct: ["By the entrance downstairs.", "You'll find them downstairs next to the front door."],
      reject: ["The mailboxes are next to your apartment door.", "The mailboxes are upstairs."],
    },
    {
      correct: ["If there's anything you need, just swing by.", "Come on over if you need anything."],
      reject: ["Call me if you need anything.", "Come by if you don't need help."],
    },
  ],
};

const mixedProbes = {
  'a1-train': [{
    number: 6,
    answer: 'The display say track 2. Blorven.',
    spans: [
      ['The', 0, 3, 'correct'], ['display', 4, 11, 'correct'], ['say', 12, 15, 'error'],
      ['track', 16, 21, 'correct'], ['2', 22, 23, 'correct'], ['Blorven', 25, 32, 'neutral'],
    ],
  }],
  'a1-market': [{
    number: 9,
    answer: 'Could you place the peaches in box? Blorven.',
    spans: [
      ['Could', 0, 5, 'correct'], ['you', 6, 9, 'correct'], ['place', 10, 15, 'acceptable'],
      ['the', 16, 19, 'acceptable'], ['peaches', 20, 27, 'acceptable'], ['in', 28, 30, 'correct'],
      ['box', 31, 34, 'correct'], ['Blorven', 36, 43, 'neutral'],
    ],
    insertions: [[31, 'a']],
  }],
  'a1-weather': [{
    number: 5,
    answer: "  They're in the uppermost drawer. Blorven.",
    spans: [
      ["They're", 2, 9, 'correct'], ['in', 10, 12, 'correct'], ['the', 13, 16, 'correct'],
      ['uppermost', 17, 26, 'acceptable'], ['drawer', 27, 33, 'acceptable'], ['Blorven', 35, 42, 'neutral'],
    ],
  }],
  'a1-gym': [{
    number: 3,
    answer: 'Where should I leave bag? Blorven.',
    spans: [
      ['Where', 0, 5, 'correct'], ['should', 6, 12, 'correct'], ['I', 13, 14, 'correct'],
      ['leave', 15, 20, 'correct'], ['bag', 21, 24, 'correct'], ['Blorven', 26, 33, 'neutral'],
    ],
    insertions: [[21, 'my']],
  }],
  'a1-neighbor': [{
    number: 5,
    answer: 'Wait, front door is shut. Blorven.',
    spans: [
      ['Wait', 0, 4, 'correct'], ['front', 6, 11, 'correct'], ['door', 12, 16, 'correct'],
      ['is', 17, 19, 'correct'], ['shut', 20, 24, 'correct'], ['Blorven', 26, 33, 'neutral'],
    ],
    insertions: [[6, 'the']],
  }],
};

function runIndependentTests(dialogues, engine, {only, report = true} = {}) {
  const failures = [];
  let checks = 0;
  for (const id of only || Object.keys(probes)) {
    const turns = probes[id];
    assert.ok(turns, `Unknown probe dialogue: ${id}`);
    const dialogue = dialogues.find(dialogue => dialogue.id === id);
    assert.ok(dialogue, id);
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
      } catch {
        failures.push({id, turn: number, answer, expected: {status: 'unknown', spans, insertions}, actual});
      }
    }
  }
  assert.equal(failures.length, 0, JSON.stringify(failures, null, 2));
  if (report) console.log(`${checks} independent A1 block 2 checks passed.`);
  return checks;
}

module.exports = runIndependentTests;

if (require.main === module) {
  const fs = require('node:fs');
  const path = require('node:path');
  const vm = require('node:vm');
  const context = {globalThis: {DIALOGUES: []}};
  const contentFiles = ['a', 'b', 'c'].map(key => `content-a1-block2-${key}.js`);
  for (const file of ['engine.js', 'structured.js', 'content-a1-batch.js', ...contentFiles]) {
    const source = path.join(__dirname, '..', file);
    vm.runInNewContext(fs.readFileSync(source, 'utf8'), context, {filename: file});
  }
  const {DIALOGUES, OfflineEngine} = context.globalThis;
  const only = process.argv.slice(2);
  runIndependentTests(DIALOGUES, OfflineEngine, {only: only.length ? only : undefined});
}
