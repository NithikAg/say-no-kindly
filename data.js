// Content only. Add a scenario here and the app picks it up automatically.
// scores = [clear, kind, self-respect], each 0 to 2
const reply = (style, text, reaction, tip, scores) => ({ style, text, reaction, tip, scores });

const SCENARIOS = [
  { title: "Money, again", rounds: [
    { them: "Bro, can you send ₹2000? I'll return it soon, promise.", replies: [
      reply("soft", "Umm... let me see, maybe later?", "Cool, I'll ask again tonight!", "'Maybe' sounds like yes, just slower.", [0,1,0]),
      reply("harsh", "You never return anything. Stop asking.", "Wow. Okay.", "True or not, this attacks him instead of answering.", [2,0,1]),
      reply("clear", "Sounds like a tight week. I can't lend money this time.", "Oh... okay.", "You noticed his problem and still gave a clear answer.", [2,2,2]) ]},
    { them: "Come on, I thought we were friends.", replies: [
      reply("soft", "Okay fine, last time.", "You're the best!", "Guilt worked, so it will be used again.", [0,1,0]),
      reply("harsh", "Friends don't use friends.", "Forget it then.", "Now the fight is about the friendship, not the money.", [1,0,1]),
      reply("clear", "We are friends. It's still a no on the money. Want help figuring it out?", "...Yeah, actually.", "Repeat the no calmly. You don't need a new reason.", [2,2,2]) ]} ]},
  { title: "Group project", rounds: [
    { them: "You're so good at this, can you just do my slides too?", replies: [
      reply("soft", "Sure, no problem.", "Amazing, doing the report too?", "A quiet yes becomes your permanent job.", [0,1,0]),
      reply("harsh", "Do your own work for once.", "Chill, I only asked.", "The point is fair. The delivery starts a war.", [2,0,1]),
      reply("clear", "I can't take on your slides. I can show you my template.", "Hmm, okay, send it.", "A limit plus a small, real offer.", [2,2,2]) ]},
    { them: "But the deadline is tomorrow, we'll all lose marks!", replies: [
      reply("soft", "Ugh, send it to me.", "Knew I could count on you.", "Their urgency became your emergency.", [0,1,0]),
      reply("harsh", "That's your problem.", "It's a group project!", "It is partly your problem, so this backfires.", [1,0,1]),
      reply("clear", "Then let's start now. You do your slides, I'll review them at 9.", "Fine. Starting.", "Help with the goal without taking over the work.", [2,2,2]) ]} ]},
  { title: "Nosy relative", rounds: [
    { them: "So, what marks did you get? Sharma ji's son got 96%.", replies: [
      reply("soft", "Haha... not that much...", "Why not? What happened?", "Apologising invites more questions.", [0,1,0]),
      reply("harsh", "Why do you care?", "So rude! Ask your parents what they taught you.", "Now your tone is the topic.", [1,0,1]),
      reply("clear", "I'd rather not compare, aunty. How's your garden?", "Oh! The roses are finally blooming.", "Decline, then change the subject warmly.", [2,2,2]) ]},
    { them: "Arre, we're family. Tell me na.", replies: [
      reply("soft", "Okay, it was 71.", "Only? Let me tell you about tuitions...", "You shared what you wanted to keep private.", [0,1,0]),
      reply("harsh", "Leave me alone.", "Everyone, did you hear that?", "Walking away is fine. Snapping costs you more.", [1,0,1]),
      reply("clear", "I know you care. I'm keeping this one to myself.", "Hmm. As you like.", "Name the good intention, keep the boundary.", [2,2,2]) ]} ]},
  { title: "Party pressure", rounds: [
    { them: "One drink won't kill you. Everyone's having it!", replies: [
      reply("soft", "Umm, maybe just hold it for me.", "Great, here you go!", "Half a yes gets treated as a full yes.", [0,1,0]),
      reply("harsh", "You people are pathetic.", "Whoa, relax.", "Judging the group makes you the target.", [2,0,1]),
      reply("clear", "No thanks, I'm good with my juice.", "Suit yourself.", "Short and casual. No speech needed.", [2,2,2]) ]},
    { them: "Don't be boring, yaar.", replies: [
      reply("soft", "Fine, just one.", "Yesss!", "The label pushed you, not your own choice.", [0,1,0]),
      reply("harsh", "Shut up.", "Okay, what's your problem?", "Anger keeps the topic alive.", [2,0,1]),
      reply("clear", "Boring is fine. Still no. Who's up for music?", "Okay, DJ, go on.", "Accept the label, hold the line, move on.", [2,2,2]) ]} ]},
  { title: "Share your password", rounds: [
    { them: "Send me your login, I just need to check one thing.", replies: [
      reply("soft", "Uh, I'll send it later.", "Cool, waiting.", "Now you owe them a password.", [0,1,0]),
      reply("harsh", "Are you trying to scam me?", "Excuse me?", "Accusing starts a fight you don't need.", [2,0,1]),
      reply("clear", "I don't share passwords. Tell me what you need and I'll check.", "Okay, can you check my marks?", "A rule sounds less personal than a refusal.", [2,2,2]) ]},
    { them: "What, you don't trust me?", replies: [
      reply("soft", "No no, of course I do. Here.", "Thanks!", "Proving trust cost you your account.", [0,1,0]),
      reply("harsh", "Obviously not.", "Wow.", "Honest or not, it hurts and escalates.", [2,0,1]),
      reply("clear", "I do. I just don't share passwords with anyone.", "Fair enough.", "'Anyone' makes it clear it isn't about them.", [2,2,2]) ]} ]},
  { title: "Extra shift", rounds: [
    { them: "Can you stay late today? And probably all week.", replies: [
      reply("soft", "I guess I can manage.", "Perfect, I'll count on it.", "'I guess' becomes the new schedule.", [0,1,0]),
      reply("harsh", "Not my job.", "That attitude won't help you.", "It sounds like you don't care at all.", [2,0,1]),
      reply("clear", "I can't do all week. I can stay one hour today.", "Alright, one hour helps.", "State your limit and what is possible.", [2,2,2]) ]},
    { them: "A real team player would do it.", replies: [
      reply("soft", "Okay, I'll stay.", "Great.", "The guilt label decided for you.", [0,1,0]),
      reply("harsh", "Then find a real one.", "Let's talk about this tomorrow.", "Sarcasm can follow you for months.", [2,0,1]),
      reply("clear", "I want the team to do well. One hour today is what I can give.", "Understood.", "Agree with the goal, repeat the limit.", [2,2,2]) ]} ]}
];
