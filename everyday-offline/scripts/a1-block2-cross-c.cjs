// Cross-review probes for the weather and gym scenes by the market/train author.
// Each turn records natural replies and near neighbors to reject.
module.exports = {
  'a1-weather': [
    [['Hold up, it’s raining out.', 'Wait a second. It’s raining out there.'], ['Wait, it was raining.', 'Wait, it stopped raining.']],
    [['I haven’t got one either.', 'I’m without an umbrella too.'], ['I’ve got one, though.', 'My umbrella’s in the car too.']],
    [['How about staying inside a bit longer?', 'Let’s not go out just yet.'], ['Let’s go out for now.', 'Let’s stay here all day.']],
    [['Want to play a game of cards?', 'Why don’t we play cards?'], ['How about a game of chess?', 'Maybe we can buy some cards.']],
    [['The top drawer has them.', 'They’re in the highest drawer.'], ['On top of the drawer.', 'In the second drawer.']],
    [['Will you show me how to play?', 'Would you teach me the game?'], ['Can I teach you?', 'I already know how to play.']],
    [['Hey, the rain’s stopped now.', 'Hey, it isn’t raining now.'], ['Look, it’s starting to rain.', 'It’s still raining, just not as hard.']],
    [['There’s still some water out on the steps.', 'The steps still have water on them.'], ['There’s still water on the floor.', 'The steps are dry now.']],
    [['Can we give it ten more minutes?', 'Let’s wait an extra ten minutes.'], ['Give it twenty more minutes.', 'Let’s go out in ten hours.']],
    [['I’m ready. I just have to get my jacket.', 'Sure, one sec. I’ll grab my jacket.'], ['Yeah, just let me grab my umbrella.', 'No, I’d rather stay in.']]
  ],
  'a1-gym': [
    [['I came for the trial class today.', 'I’m here to try out today’s class.'], ['I came for tomorrow’s trial class.', 'I’m here to teach today’s class.']],
    [['You’ll find it under Sam.', 'I booked it under Sam.'], ['It’s in Pam’s name.', 'I signed up as Sam’s teacher.']],
    [['Where should I leave my bag?', 'Where can I store this bag?'], ['Can I take my bag in?', 'Where can I get a bag?']],
    [['How can I lock this locker?', 'How am I supposed to lock it?'], ['How do I unlock it?', 'How do I open the bag?']],
    [['I didn’t. Could I borrow one of yours?', 'Can you lend me one? I didn’t bring one.'], ['No, I can lend you one.', 'I brought mine, but can I borrow the key?']],
    [['Could you show me how to shut the lock?', 'Can you show me how this lock closes?'], ['Can you show me where the lock is?', 'Could you show me how to close the bag?']],
    [['Do you want me to bring it back when class is over?', 'Would you like the lock back after the lesson?'], ['Do you want me to bring it back before class?', 'Should I take the lock home after class?']],
    [['I did. Did class start already?', 'It’s in a locker. Is the class underway?'], ['No, I still have my bag. Has class started?', 'I put it away. Is the class over?']],
    [['Is it too late to go in?', 'Can I still come in and join the class?'], ['Can I still leave?', 'Am I too early to go in?']],
    [['Thanks! Please tell Emma I’ll be right up.', 'Thanks. Could you tell her I’m on my way?'], ['Tell her I’ll be there tomorrow.', 'Thanks. Please tell Emma I’m already there.']]
  ]
};
