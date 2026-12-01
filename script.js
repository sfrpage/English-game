// Little Talkers — learning activities
// The visual design and all CSS animations remain unchanged.

const games = {
  snack: {
    title: "Snack Time!", badge: "SPEAK & ASK", character: "🐰", name: "Bunny",
    rounds: [
      { phase: "Let's learn", prompt: "Bunny is thirsty. What would you like to ask for?", helper: "Let's practise asking politely.", choices: ["💧 Water", "🥛 Milk", "🧃 Juice"], targets: ["water", "milk", "juice"], sentence: v => v === "water" ? "Can I have some water, please?" : v === "milk" ? "Can I have some milk, please?" : "Can I have some juice, please?", response: "Thank you for asking so nicely!" },
      { phase: "Let's learn", prompt: "Bunny is hungry. What would you like?", helper: "You can ask for something to eat.", choices: ["🍪 A cookie", "🍎 An apple", "🍌 A banana"], targets: ["cookie", "apple", "banana"], sentence: v => v === "apple" ? "Can I have an apple, please?" : v === "banana" ? "Can I have a banana, please?" : "Can I have a cookie, please?", response: "Yummy! Let's have a little snack!" },
      { phase: "Let's learn", prompt: "Bunny needs the toilet. What can Bunny say?", helper: "Sometimes we need to tell a grown-up what we need.", choices: ["🚽 The toilet", "🧸 A teddy", "⚽ A ball"], targets: ["toilet", "teddy", "ball"], sentence: v => v === "toilet" ? "I need the toilet, please." : v === "teddy" ? "Can I have my teddy, please?" : "Can I have the ball, please?", response: "Of course! I'll help you." },
      { phase: "Let's learn", prompt: "Oh! Bunny can't open the lunchbox. What can Bunny say?", helper: "Let's practise asking someone for help.", choices: ["🥪 Open the lunchbox", "🧩 Fix the puzzle", "🧃 Open the juice"], targets: ["lunchbox", "puzzle", "juice"], sentence: () => "Can you help me, please?", response: "Of course! We can do it together." },
      { phase: "Your turn!", prompt: "Bunny has been running and feels thirsty. What could Bunny say?", helper: "Can you remember how to ask? Choose a picture and say it.", choices: ["💧 Water", "🍪 A cookie", "🧸 A teddy"], targets: ["water", "cookie", "teddy"], sentence: v => v === "water" ? "Can I have some water, please?" : v === "cookie" ? "Can I have a cookie, please?" : "Can I have my teddy, please?", response: "That's a lovely way to ask!" },
      { phase: "Your turn!", prompt: "Bunny sees the cookie jar. Bunny would like a treat. What could Bunny say?", helper: "Tell Bunny what you would say in this situation.", choices: ["🍪 A cookie", "🥛 Some milk", "🍎 An apple"], targets: ["cookie", "milk", "apple"], sentence: v => v === "milk" ? "Can I have some milk, please?" : v === "apple" ? "Can I have an apple, please?" : "Can I have a cookie, please?", response: "Yummy! Thank you for asking!" },
      { phase: "Your turn!", prompt: "Bunny needs to go to the toilet. What should Bunny tell a grown-up?", helper: "You know this one. What could Bunny say?", choices: ["🚽 The toilet", "🌳 The garden", "🛏️ Bed"], targets: ["toilet", "garden", "bed"], sentence: v => v === "toilet" ? "I need the toilet, please." : v === "garden" ? "Can we go outside, please?" : "I'm ready for bed.", response: "Well done telling me what you need!" },
      { phase: "Your turn!", prompt: "Bunny's lunchbox is stuck. Bunny can't open it alone. What could Bunny say?", helper: "Think about what you can say when something is difficult.", choices: ["🥪 Help, please", "⚽ Let's play", "🌈 Look at that"], targets: ["help", "play", "look"], sentence: v => v === "help" ? "Can you help me, please?" : v === "play" ? "Let's play together!" : "Look at that!", response: "Of course! Friends help each other." }
    ]
  },
  shop: {
    title: "The Toy Shop", badge: "CHOOSE & TELL", character: "🐻", name: "Bear",
    rounds: [
      { phase: "Let's learn", prompt: "Bear is playing with a ball. You would like a turn too!", helper: "Let's learn a kind way to ask.", choices: ["⚽ The ball", "🚗 The car", "🧸 The teddy"], targets: ["ball", "car", "teddy"], sentence: () => "Can I have a turn, please?", response: "Of course! It's your turn!" },
      { phase: "Let's learn", prompt: "Bear is building a tower. You want to play together.", helper: "What could you say to invite Bear to play?", choices: ["🧱 Build together", "🚂 Play trains", "🎨 Draw together"], targets: ["build", "trains", "draw"], sentence: () => "Let's play together!", response: "Yes! Playing together is fun!" },
      { phase: "Let's learn", prompt: "Bear's blocks have fallen down. Bear needs a little help.", helper: "Let's practise offering help.", choices: ["🧱 The blocks", "🧸 The teddy", "🚗 The car"], targets: ["blocks", "teddy", "car"], sentence: () => "Can I help you?", response: "Thank you! That's so kind." },
      { phase: "Your turn!", prompt: "Bear has the toy you want. How could you ask for a turn?", helper: "Choose the toy, then ask Bear in your own words.", choices: ["🚂 The train", "⚽ The ball", "🪁 The kite"], targets: ["train", "ball", "kite"], sentence: () => "Can I have a turn, please?", response: "Yes! Let's take turns." },
      { phase: "Your turn!", prompt: "Bear is playing alone. You want to join in. What could you say?", helper: "Can you invite Bear to play?", choices: ["🧱 Build a tower", "🎨 Draw a picture", "🚗 Play cars"], targets: ["tower", "draw", "cars"], sentence: () => "Can I play too?", response: "Of course! Come and play!" },
      { phase: "Your turn!", prompt: "Bear can't reach a toy on the shelf. What could you say?", helper: "Think of a kind thing you could say to Bear.", choices: ["🤝 Offer help", "🎵 Sing a song", "👋 Say goodbye"], targets: ["help", "song", "goodbye"], sentence: () => "Can I help you?", response: "Thank you, friend. You are very helpful!" }
    ]
  },
  adventure: {
    title: "Fox's Adventure", badge: "LOOK & DESCRIBE", character: "🦊", name: "Fox",
    rounds: [
      { phase: "Let's explore", prompt: "Fox has lost the ball! Where shall we look first?", helper: "Look at the pictures and tell Fox where it is.", choices: ["🌳 Under the tree", "🪑 On the chair", "🌼 By the flowers"], targets: ["tree", "chair", "flowers"], sentence: v => v === "chair" ? "It's on the chair!" : v === "flowers" ? "It's by the flowers!" : "It's under the tree!", response: "Let's go and look there!" },
      { phase: "Let's explore", prompt: "We can't see the ball. Where should we look next?", helper: "Let's make a little plan together.", choices: ["🌿 Behind the bush", "🏡 Inside the house", "🌸 Next to the flowers"], targets: ["bush", "house", "flowers"], sentence: v => v === "house" ? "Let's look inside the house!" : v === "flowers" ? "Let's look next to the flowers!" : "Let's look behind the bush!", response: "Good idea! Let's go!" },
      { phase: "Let's explore", prompt: "Hooray! We found something. What did Fox find?", helper: "Tell Fox what you can see.", choices: ["⚽ A ball", "🍂 A leaf", "🎩 A hat"], targets: ["ball", "leaf", "hat"], sentence: v => v === "leaf" ? "I found a leaf!" : v === "hat" ? "I found a hat!" : "I found the ball!", response: "You found it! Thank you, friend!" },
      { phase: "Your turn!", prompt: "Fox can hear a bird but can't see it. What can Fox say?", helper: "Describe what you can see or hear.", choices: ["🐦 A bird", "🐸 A frog", "🐱 A cat"], targets: ["bird", "frog", "cat"], sentence: v => "I can see a " + v + "!", response: "What a lovely little animal!" },
      { phase: "Your turn!", prompt: "Oh dear, it's starting to rain! What should Fox do?", helper: "Tell Fox what you think is a good idea.", choices: ["🏡 Go inside", "☂️ Get an umbrella", "🌳 Stay under a tree"], targets: ["inside", "umbrella", "tree"], sentence: v => v === "umbrella" ? "Let's get an umbrella!" : v === "tree" ? "Let's stand under the tree!" : "Let's go inside!", response: "Good thinking! Let's keep dry." },
      { phase: "Your turn!", prompt: "Fox has found the ball and is very happy. Tell Fox how you feel!", helper: "You can use 'I feel...' to talk about yourself.", choices: ["😊 Happy", "😴 Tired", "🤗 Excited"], targets: ["happy", "tired", "excited"], sentence: v => "I feel " + v + "!", response: "Thank you for telling me how you feel!" }
    ]
  }
  ,
  duckling: {
    title: "Duckling's Words", badge: "SPANISH TO ENGLISH", character: "🐥", name: "Duckling",
    rounds: [
      { phase: "Let's learn", prompt: "How do you say “gracias” in English?", helper: "Listen, choose the English words and say them out loud.", choices: ["💛 Thank you", "🌷 Please", "🌧️ Sorry"], targets: ["thank you", "please", "sorry"], answer: "thank you", sentence: v => v, response: "That's right! Gracias means thank you." },
      { phase: "Let's learn", prompt: "How do you say “por favor” in English?", helper: "We use these kind words when we ask for something.", choices: ["👋 Hello", "🌷 Please", "💛 Thank you"], targets: ["hello", "please", "thank you"], answer: "please", sentence: v => v, response: "Lovely! Por favor means please." },
      { phase: "Let's learn", prompt: "How do you say “tengo hambre” in English?", helper: "Imagine it's lunchtime. What would you tell a grown-up?", choices: ["😴 I'm tired", "🍎 I'm hungry", "💧 I'm thirsty"], targets: ["tired", "hungry", "thirsty"], answer: "hungry", sentence: v => v === "hungry" ? "I'm hungry." : v === "thirsty" ? "I'm thirsty." : "I'm tired.", response: "Yes! Tengo hambre means I'm hungry." },
      { phase: "Let's learn", prompt: "How do you say “tengo sed” in English?", helper: "What do you say when you need a drink?", choices: ["💧 I'm thirsty", "🍎 I'm hungry", "🥶 I'm cold"], targets: ["thirsty", "hungry", "cold"], answer: "thirsty", sentence: v => v === "thirsty" ? "I'm thirsty." : v === "hungry" ? "I'm hungry." : "I'm cold.", response: "That's it! Tengo sed means I'm thirsty." },
      { phase: "Let's learn", prompt: "How do you say “¿me ayudas?” in English?", helper: "You can use this when something is difficult.", choices: ["🤝 Can you help me?", "🎲 Can I play?", "👀 Can you see?"], targets: ["can you help me", "can i play", "can you see"], answer: "can you help me", sentence: v => v + "?", response: "Great! ¿Me ayudas? means Can you help me?" },
      { phase: "Your turn!", prompt: "Duckling says: “No entiendo”. How would you say that in English?", helper: "Think first, then say the English sentence. You can choose an answer or use the microphone.", choices: ["💬 I don't understand", "😊 I understand", "👋 I don't know"], targets: ["i don't understand", "i understand", "i don't know"], answer: "i don't understand", sentence: v => v + ".", response: "Yes! No entiendo means I don't understand." },
      { phase: "Your turn!", prompt: "How do you say “quiero jugar” in English?", helper: "Imagine you see your friend playing. What would you say?", choices: ["🎨 I want to draw", "🧸 I want to play", "🏠 I want to go home"], targets: ["i want to draw", "i want to play", "i want to go home"], answer: "i want to play", sentence: v => v + ".", response: "That's right! Quiero jugar means I want to play." },
      { phase: "Your turn!", prompt: "How do you say “¿puedo ir al baño?” in English?", helper: "This is a useful question to ask at nursery or when you're out.", choices: ["🚽 Can I go to the toilet?", "💧 Can I have some water?", "🏡 Can I go outside?"], targets: ["can i go to the toilet", "can i have some water", "can i go outside"], answer: "can i go to the toilet", sentence: v => v + "?", response: "Exactly! ¿Puedo ir al baño? means Can I go to the toilet?" },
      { phase: "Your turn!", prompt: "Duckling wants a turn. How do you say “¿me toca a mí?” in English?", helper: "Think about playing a game together.", choices: ["🙋 Is it my turn?", "🤝 Can you help me?", "👋 Is it bedtime?"], targets: ["is it my turn", "can you help me", "is it bedtime"], answer: "is it my turn", sentence: v => v + "?", response: "Well done! ¿Me toca a mí? means Is it my turn?" },
      { phase: "Your turn!", prompt: "How do you say “tengo sueño” in English?", helper: "It's nearly bedtime. Tell Duckling how you feel.", choices: ["😴 I'm sleepy", "🤗 I'm excited", "🥶 I'm cold"], targets: ["sleepy", "excited", "cold"], answer: "sleepy", sentence: v => "I'm " + v + ".", response: "Yes! Tengo sueño means I'm sleepy." }
    ]
  }
};

const $ = id => document.getElementById(id);
const modal = $("gameModal"), title = $("gameTitle"), character = $("character"), promptText = $("prompt");
const helper = $("helper"), choices = $("choices"), status = $("speechStatus"), feedback = $("feedback");
const micBtn = $("micBtn"), nextBtn = $("nextBtn"), hintBtn = $("hintBtn");
let currentGame = null, round = 0, selected = null, recognition = null, listening = false, soundOn = true, finished = false;
const supported = "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
const clean = s => (s || "").toLowerCase().replace(/[.,!?']/g, " ").replace(/\s+/g, " ").trim();

function speak(text) {
  if (!soundOn || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-GB";
  utterance.rate = 0.82;
  utterance.pitch = 1.08;
  window.speechSynthesis.speak(utterance);
}
function stopListening() {
  if (recognition && listening) { try { recognition.stop(); } catch (_) {} }
  listening = false;
  micBtn.classList.remove("listening");
  micBtn.querySelector("strong").textContent = "My turn to talk!";
}
function startListening() {
  if (!supported) {
    status.textContent = "Voice listening isn't available in this browser. Choose a picture and say the sentence together!";
    speak("You can choose a picture and say the sentence together.");
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR();
  recognition.lang = "en-GB";
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;
  recognition.continuous = false;
  recognition.onstart = () => {
    listening = true; micBtn.classList.add("listening");
    micBtn.querySelector("strong").textContent = "I'm listening…";
    status.textContent = "I'm listening! Take your time.";
  };
  recognition.onresult = e => {
    const heard = Array.from(e.results[0]).map(r => r.transcript).join(" ");
    evaluateSpeech(heard);
  };
  recognition.onerror = e => {
    status.textContent = e.error === "not-allowed" ? "Microphone permission is off. You can still play with the pictures." : "I didn't catch that. Let's try together, or choose a picture.";
  };
  recognition.onend = () => stopListening();
  try { recognition.start(); } catch (_) { status.textContent = "Let's use the pictures to play this round."; }
}
function openGame(key) {
  currentGame = games[key]; round = 0; finished = false;
  nextBtn.textContent = "Next adventure →";
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  renderRound();
}
function closeGame() {
  stopListening();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  modal.classList.add("hidden"); document.body.style.overflow = "";
}
function renderRound() {
  stopListening(); selected = null; finished = false;
  const data = currentGame.rounds[round];
  $("gameBadge").textContent = data.phase.toUpperCase();
  $("roundCount").textContent = "Round " + (round + 1) + " of " + currentGame.rounds.length;
  title.textContent = currentGame.title; character.textContent = currentGame.character;
  promptText.textContent = data.prompt; helper.textContent = data.helper;
  choices.innerHTML = ""; feedback.classList.add("hidden"); nextBtn.classList.add("hidden");
  status.textContent = supported ? "Tap the microphone and tell me!" : "Choose a picture, then say the sentence together.";
  data.choices.forEach((choice, i) => {
    const b = document.createElement("button"); b.className = "choice-btn"; b.textContent = choice;
    b.addEventListener("click", () => choose(i, true)); choices.appendChild(b);
  });
  speak(currentGame.name + " says: " + data.prompt);
}
function choose(i, announce) {
  selected = i;
  [...choices.children].forEach((b, n) => b.classList.toggle("selected", n === i));
  const data = currentGame.rounds[round];
  const label = data.choices[i].replace(/^[^\p{L}\p{N}]+/u, "").trim();
  const target = data.targets[i] || data.targets[0];
  const sentence = data.sentence(target);
  const recallPhase = data.phase === "Your turn!";
  if (currentGame === games.duckling) {
    status.textContent = "You chose: " + label + ". Now say it in English!";
    feedback.classList.remove("hidden");
    const isCorrect = target === data.answer;
    feedback.textContent = isCorrect
      ? (recallPhase ? "🌟 Yes! That's right. Say it once more: “" + sentence + "”" : "💛 That's right! In English, we say: “" + sentence + "”")
      : "💛 Good try! The English answer is: “" + data.sentence(data.answer) + "”. Let's say it together.";
    nextBtn.textContent = "Next word →";
    nextBtn.classList.remove("hidden");
    if (announce) speak(recallPhase ? "What is the English phrase? " + sentence : "In English, we say, " + sentence);
    return;
  }
  if (!recallPhase) {
    status.textContent = "Your picture: " + label + ". Can you say, “" + sentence + "”";
    feedback.classList.remove("hidden");
    feedback.textContent = "💛 Try saying: “" + sentence + "”";
    nextBtn.textContent = "Next adventure →";
    nextBtn.classList.remove("hidden");
    if (announce) speak("You chose " + label + ". Can you say, " + sentence);
  } else {
    status.textContent = "Your picture: " + label + ". What could you say to " + currentGame.name + "?";
    feedback.classList.remove("hidden");
    feedback.textContent = "💛 Can you ask or tell your friend in your own words?";
    nextBtn.textContent = "I've had a go →";
    nextBtn.classList.remove("hidden");
    if (announce) speak("You chose " + label + ". What could you say?");
  }
}
function evaluateSpeech(heard) {
  const data = currentGame.rounds[round];
  const spoken = clean(heard);
  const matchedIndex = data.choices.findIndex((choice, i) => {
    const target = clean(data.targets[i] || data.targets[0]);
    const label = clean(choice.replace(/^[^\p{L}\p{N}]+/u, ""));
    return spoken.includes(target) || spoken.includes(label);
  });
  if (matchedIndex >= 0) {
    selected = matchedIndex;
    [...choices.children].forEach((b, n) => b.classList.toggle("selected", n === selected));
  }
  const target = data.targets[selected === null ? Math.max(0, matchedIndex) : selected] || data.targets[0];
  const sentence = data.sentence(target);
  const phraseLike = spoken.split(" ").filter(Boolean).length >= 2;
  feedback.classList.remove("hidden");
  status.textContent = "I heard: “" + heard + "”";
  if (currentGame === games.duckling) {
    const correct = spoken.includes(clean(data.answer));
    feedback.textContent = correct
      ? "🌟 Yes! You said it in English. " + data.response
      : "💛 Good try! In English, we say: “" + data.sentence(data.answer) + "”. Let's say it together.";
    speak(correct ? "Yes! " + data.response : "Good try. You can say, " + data.sentence(data.answer));
    nextBtn.textContent = "Next word →";
    nextBtn.classList.remove("hidden");
    return;
  }
  if (phraseLike) {
    feedback.textContent = "🌟 Lovely talking! " + currentGame.name + " says: “" + data.response + "”";
    speak("Well done! " + data.response);
  } else {
    feedback.textContent = "💛 I heard you! Let's make it a little longer: “" + sentence + "”";
    speak("I heard you! You could say, " + sentence);
  }
  nextBtn.classList.remove("hidden");
}
function showHint() {
  const data = currentGame.rounds[round];
  const i = selected === null ? 0 : selected;
  const target = data.targets[i] || data.targets[0];
  const sentence = data.sentence(target);
  feedback.classList.remove("hidden");
  feedback.textContent = currentGame === games.duckling ? "💡 In English, you can say: “" + sentence + "”" : "💡 Listen first, then try: “" + sentence + "”";
  status.textContent = "You can say it with me!";
  speak("You can say, " + sentence + ". " + sentence);
  nextBtn.textContent = currentGame === games.duckling ? "Next word →" : "Next adventure →";
  nextBtn.classList.remove("hidden");
}
function finishGame() {
  finished = true; stopListening();
  title.textContent = "You did it!"; character.textContent = "🎉";
  promptText.textContent = "You helped your friend and used your English!";
  helper.textContent = "Every little word helps you grow.";
  choices.innerHTML = ""; feedback.classList.remove("hidden");
  feedback.textContent = "🌟 Hooray! Let's play another adventure when you're ready.";
  status.textContent = "You were a brilliant helper!";
  nextBtn.textContent = "Choose another game"; nextBtn.classList.remove("hidden");
  speak("Hooray! You were a brilliant helper. Let's play again soon!");
}
document.querySelectorAll("[data-game]").forEach(b => b.addEventListener("click", () => openGame(b.dataset.game)));
$("startBtn").addEventListener("click", () => $("games").scrollIntoView({behavior:"smooth"}));
$("closeModal").addEventListener("click", closeGame);
modal.addEventListener("click", e => { if (e.target === modal) closeGame(); });
micBtn.addEventListener("click", () => listening ? stopListening() : startListening());
hintBtn.addEventListener("click", showHint);
nextBtn.addEventListener("click", () => {
  if (finished) { closeGame(); $("games").scrollIntoView({behavior:"smooth"}); return; }
  if (round < currentGame.rounds.length - 1) { round++; renderRound(); }
  else finishGame();
});
$("soundToggle").addEventListener("click", () => {
  soundOn = !soundOn;
  $("soundToggle").setAttribute("aria-pressed", String(soundOn));
  $("soundToggle").innerHTML = soundOn ? '🔊 <span>Sound on</span>' : '🔇 <span>Sound off</span>';
  if (!soundOn && "speechSynthesis" in window) window.speechSynthesis.cancel();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.classList.contains("hidden")) closeGame(); });
