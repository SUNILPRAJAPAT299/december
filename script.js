
const letters = [
  {
    icon: "💗",
    title: "Open when you miss me",
    subtitle: "Tumhara Bhondu bhi tumhe miss karta hai",
    message: `Hey Shrutiiii... ❤️

Kya hua Bhondu? Aaj meri yaad aa rahi hai?

Kaash abhi tum mere paas hoti. Tumhare saath baithna, tumse random baatein karna, tumhe pareshan karna aur tumhari woh cute si smile dekhna... sab kuch kitna special lagta hai.

Pata hai, tumhare saath bitaya hua har chhota sa moment mere liye bahut precious hai.

Kabhi kabhi bas mann karta hai ki waqt wahi ruk jaaye jab hum saath hote hain.

I miss you, Bhondu. Bahut zyada. 🥺

Aur haan, apna khayal rakhna, mer Betu. ❤️`
  },

  {
    icon: "🥺",
    title: "Open when you're sad",
    subtitle: "Meri Bhondu, please smile",
    message: `Shrutiiii, meri baat suno...

Sabse pehle ek tight hug! 🫂❤️

Mujhe nahi pata tumhare mann mein kya chal raha hai, lekin ek baat yaad rakhna...

Tumhe har waqt strong banne ki zarurat nahi hai. Kabhi rona aaye toh ro lena, kabhi mann udaas ho toh udaas reh lena.

Main chahta hoon ki tum bina kisi hesitation ke apni har baat mujhse share kar sako.

Kaash main tumhare paas hota, tumhara haath pakadta aur kehta ki sab theek ho jayega.

Aur meri Bhondu, duniya ki tension thodi kam liya karo.

Tumhari smile bahut pyaari hai. Use khona mat. ❤️

I am always here to listen.`
  },

  {
    icon: "😂",
    title: "Open when you need a smile",
    subtitle: "Hello meri nautanki Bhondu!",
    message: `Oyyyy Shrutiiii! 😂❤️

Kya hua meri Bhondu ko?

Kisne pareshan kar diya mere Betu ko?

Achha suno, zyada overthinking nahi karni hai.

Tumhe pata hai na, tum kitni cute ho? Aur haan, kabhi kabhi thodi pagal bhi ho. 😂

Tumhare saath masti karna, tumhe chidhana, tumhari baatein sunna aur phir khud hi hasne lag jaana...

Ye sab meri favourite cheezon mein se hai.

Bas ab ek pyaari si smile do.

Aur haan, mujhe tang karne ka quota abhi khatam nahi hua hai. 😂💗

Love you, Bhondu!`
  },

  {
    icon: "🌙",
    title: "Open when you can't sleep",
    subtitle: "Raat ki kuch dil wali baatein",
    message: `Hey meri Shrutii...

Neend nahi aa rahi kya?

Pata nahi tum is waqt kya soch rahi hogi, lekin main chahta hoon ki tum thoda relax karo.

Kabhi kabhi zindagi mein bahut saari baatein ek saath dimaag mein chalti rehti hain.

Lekin mere Betu, har baat ka jawab aaj hi milna zaroori nahi hai.

Bas aankhein band karo aur un khoobsurat moments ko yaad karo jo humne saath bitaye hain.

Our little travels, our moments, our silly conversations...

Mujhe nahi pata future mein kya likha hai, lekin main aaj ke in moments ke liye genuinely thankful hoon.

Good night, Bhondu. 🌙

Sweet dreams. ❤️`
  },

  {
    icon: "❤️",
    title: "Open when you need to know how special you are",
    subtitle: "Ek baat jo main shayad keh nahi pata",
    message: `Shrutiiii...

Pata hai, tum meri life mein kitni special ho?

Shayad main har baar express nahi kar pata, lekin tumhare hone se meri life mein bahut kuch beautiful feel hota hai.

Mujhe humari saath wali trips yaad aati hain, woh moments jab hum ek saath hote hain, woh first kiss aur woh chhoti-chhoti memories jo shayad kisi aur ke liye normal hongi, lekin mere liye bahut special hain.

Tumhare saath bitaya hua time kabhi ordinary nahi lagta.

Bas itna yaad rakhna...

You are genuinely special to me, Shrutii. ❤️`
  },

  {
    icon: "💌",
    title: "One last thing...",
    subtitle: "Sirf tumhare liye, meri Bhondu",
    message: `Dear Shrutii... ❤️

Pata nahi ye sab padhte waqt tumhare face par smile hogi ya tum mujhe phir se Bhondu bologi. 😂

Lekin aaj main tumhe dil se kuch kehna chahta hoon.

Mujhe nahi pata humari story ka next chapter kya hoga.

Lekin jo moments humne saath jiye hain, jo memories banayi hain, jo hasi-mazaak kiya hai, woh mere liye bahut special hain.

Tumhare saath travel karna, tumhare paas rehna, tumhe dekhna, tumhe hug karna...

I wish ki aise aur bhi bahut saare beautiful moments humari life mein aayein.

Aur haan...

Meri Bhondu, chahe main tumhe kitna bhi tang karun, tum mere liye bahut precious ho.

I love you so, so much, Shrutii. ❤️

Forever your Bhondu. 🫶`
  }
];

const decemberLetters = [
  {
    icon: "❄️",
    title: "Open when December feels different",
    subtitle: "Mere liye is month ka matlab tum ho",
    message: `Shrutii, December aate hi dil thoda sa soft ho jaata hai.

Is month mein hum mile the, aur tab se December ke saath tumhari yaad bhi aa gayi.

Koi grand reason nahi chahiye mujhe ise special maanne ke liye. Bas itna kaafi hai ki isi month ne mujhe tumse milwaya.

Meri Bhondu, tum meri December wali favourite feeling ho. ❤️`
  },
  {
    icon: "💌",
    title: "Open when you think of our first meeting",
    subtitle: "Ek chhoti mulaqat, ek pyaari si beginning",
    message: `Beta, kabhi kabhi main sochta hoon ki us pehli mulaqat ke waqt hum dono ko kya pata tha.

Ek normal sa moment tha, par aaj woh meri favourite memories mein se ek hai.

Us din se judi har chhoti detail mere liye apni jagah special hai, kyunki us memory mein tum ho.

Thank you for being the beginning of so many beautiful moments, Shrutii. ❤️`
  },
  {
    icon: "😊",
    title: "Open when you need a reminder of your smile",
    subtitle: "Tumhari smile meri favourite hai",
    message: `Meri Bhondu, tumhari smile ka ek alag hi magic hai.

Jab tum genuinely hasti ho na, toh aas-paas ka mood bhi halka aur happy lagne lagta hai.

Main shayad har baar bolta nahi, par tumhari woh smile dekhna mere din ke best parts mein se ek hota hai.

Bas aaj apne liye bhi thoda smile kar lena, Beta. You deserve that little bit of joy. ❤️`
  },
  {
    icon: "🫶",
    title: "Open when you want to feel cared for",
    subtitle: "Tumhara khayal rakhna mujhe accha lagta hai",
    message: `Shrutii, tumhara khayal rakhna mere liye koi duty nahi hai.

Yeh bas dil se aata hai — poochhna ki tumne khana khaya, tum thaki toh nahi, ya tumhara din kaisa tha.

Tumhe har waqt sab kuch khud handle karne ki zarurat nahi. Kabhi bas baat karni ho, main sunne ke liye hoon.

Take it easy, meri Beta. You matter to me, exactly as you are. ❤️`
  },
  {
    icon: "😂",
    title: "Open when you miss our silly moments",
    subtitle: "Thodi masti, thodi si tumhari nautanki",
    message: `Oye Bhondu, apni random baatein yaad hain?

Woh chhoti si masti, ek doosre ko chidhana, aur phir kisi silly baat par hasna — in sab ka koi replacement nahi.

Tumhare saath mujhe apna bilkul natural, goofy side dikhane ka comfort milta hai.

Humari hasi-mazaak wali memories meri all-time favourites hain. Aise hi meri life mein thodi si nautanki rehne dena. 😂❤️`
  },
  {
    icon: "🌷",
    title: "Open when friendship feels like home",
    subtitle: "Pehle apnapan, phir itni saari feelings",
    message: `Beta, mujhe humare beech ka apnapan bahut pyaara lagta hai.

Ek doosre se baat karna, hasi share karna, bina pretend kiye apne aap rehna — isi comfort mein kuch bahut khoobsurat grow hua.

Meri favourite baat yeh hai ki tum meri close friend bhi ho aur woh person bhi jiske liye mera dil extra soft ho jaata hai.

Thank you for being such a lovely part of my everyday world, Shrutii. ❤️`
  },
  {
    icon: "✨",
    title: "Open when an ordinary day needs magic",
    subtitle: "Tumhare saath normal moments bhi special hain",
    message: `Shrutii, har memory ko special banane ke liye kisi big plan ki zarurat nahi hoti.

Kabhi ek chhoti si conversation, saath mein bitaya hua waqt, ya tumhara bas paas hona hi kaafi hota hai.

Tumhare saath ordinary moments bhi baad mein yaad aate hain aur dil ko warm kar dete hain.

I hope tumhe pata ho ki tumhari presence alone mere liye kitni precious hai, Bhondu. ❤️`
  },
  {
    icon: "🧣",
    title: "Open on a chilly evening",
    subtitle: "Ek warm sa note, sirf tumhare liye",
    message: `Meri Bhondu, agar aaj thand lag rahi ho toh please apna dhyaan rakhna.

Kuch warm pehen lena, kuch accha sa kha lena, aur apne aap ko thoda rest dena.

Kaash main paas hota toh ek warm hug dekar tumhe thoda aur cozy feel karwata.

Filhaal yeh chhota sa note aur bahut saara pyaar tumhare naam. Stay warm, Beta. 🧣❤️`
  },
  {
    icon: "📸",
    title: "Open when you look back at our memories",
    subtitle: "Har yaad apni jagah ek chhota treasure hai",
    message: `Beta, humari saath wali memories mere liye kisi photo album se kam nahi.

Kuch moments funny hain, kuch peaceful, aur kuch aise jinhe yaad karke bas smile aa jaati hai.

Mujhe accha lagta hai ki humne apne tareeke se itni saari little memories collect ki hain.

Main un sab ko dil ke ek soft se corner mein sambhaal ke rakhta hoon. Thank you for making them with me, Shrutii. ❤️`
  },
  {
    icon: "💭",
    title: "Open when you wonder if I notice the little things",
    subtitle: "Haan Bhondu, main notice karta hoon",
    message: `Tumhari chhoti-chhoti baatein mujhe yaad rehti hain, Shrutii.

Tumhara kisi cheez ke baare mein excited ho jaana, apne tareeke se care dikhana, aur woh expressions jo tum shayad khud notice bhi nahi karti.

Inhi little things se tum, tum lagti ho — aur mujhe tumhara yeh real, everyday version bahut pasand hai.

So yes, Beta, I notice. And I treasure the little things too. ❤️`
  },
  {
    icon: "🌙",
    title: "Open at the end of a long day",
    subtitle: "Aaj ke liye bas itna: you did enough",
    message: `Hey Shrutii, aaj ka din long tha?

Toh ab thoda sa pause lo. Har cheez ka perfect hona zaroori nahi, aur har baat ka answer aaj hi milna bhi zaroori nahi.

Tumne aaj jitna kar paayi, woh enough hai. Apne aap se thoda gently baat karna, okay?

Good night, meri Bhondu. I hope kal tumhare liye thoda lighter aur brighter ho. ❤️`
  },
  {
    icon: "🤍",
    title: "Open when words feel hard",
    subtitle: "Tumhe explain karne ki zarurat nahi",
    message: `Meri Beta, kabhi kabhi feelings ko words mein rakhna mushkil hota hai.

Tumhe mere saamne har baat explain karni ya hamesha cheerful dikhna zaroori nahi.

Jab mann ho tab share karna, aur jab bas quiet rehna ho tab woh bhi bilkul okay hai.

Main tumhe sunne aur samajhne ki koshish karta rahunga — bina jaldi kiye, bina pressure diye. ❤️`
  },
  {
    icon: "🗺️",
    title: "Open when you remember our little adventures",
    subtitle: "Saath ka waqt hi best destination tha",
    message: `Shrutii, humari little trips aur saath bitaya hua waqt yaad karke mujhe hamesha khushi hoti hai.

Jagah se zyada mujhe woh moments yaad rehte hain — saath chalna, baatein karna, aur beech beech mein tumhe dekhkar smile karna.

Tumhare saath chhoti si outing bhi memory ban jaati hai.

Jab bhi kisi adventure ki yaad aaye, bas jaan lena ki main bhi usse utne hi pyaar se yaad karta hoon, Bhondu. ❤️`
  },
  {
    icon: "💗",
    title: "Open when you need to hear what you mean to me",
    subtitle: "Tum meri life ka bahut pyaara hissa ho",
    message: `Meri Shrutii, tum meri life mein bahut pyaara sa space rakhti ho.

Tumhari friendship, tumhari care, tumhari baatein — yeh sab meri days ko genuinely better banate hain.

Main grateful hoon ki hum mile, dheere dheere ek doosre ko jaana, aur apne beech itni saari memories banayi.

Tum jaisi ho, waise hi bahut special ho, Beta. Never doubt that. ❤️`
  },
  {
    icon: "🎄",
    title: "Open when December is almost over",
    subtitle: "Month khatam, memory hamesha",
    message: `December chala bhi jaaye, toh bhi uski sabse pyaari baat mere saath rahegi — tum.

Isi month ki wajah se humari first meeting ki yaad har saal aur special lagti hai.

Par tum sirf December ki memory nahi ho; tum meri everyday smiles, meri close friend, aur mere dil ka bahut pyaara hissa ho.

Thank you for this journey so far, Bhondu. Aage jo bhi little moments aayein, unhe saath treasure karenge. ❤️`
  }
];

const container = document.getElementById("letters");
const decemberContainer = document.getElementById("decemberLetters");
const letterModal = document.getElementById("modal");
const surpriseOverlay = document.getElementById("surpriseOverlay");
const surpriseIntro = document.getElementById("surpriseIntro");
const surpriseReveal = document.getElementById("surpriseReveal");
const surpriseOpenButton = document.getElementById("openSurpriseLetter");
const letterBox = document.querySelector(".letter-box");
let surpriseTimer;
let snowfallTimer;

const messages = [
  "Aaj meri Bhondu ko ek extra hug chahiye. ❤️",
  "Beta, smile kar do zara! 🥹",
  "Someone is thinking about you right now. 💗",
  "You make my ordinary days special.",
  "Aaj bhi tum meri favourite notification ho. 💕",
  "I wish I could hug you right now. 🫂",
  "Meri favourite person, always you. ❤️"
];

document.getElementById("randomMessage").textContent =
  messages[Math.floor(Math.random() * messages.length)];

function renderLetters() {
  container.innerHTML = "";

  const shuffledLetters = [...letters];

  for (let i = shuffledLetters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledLetters[i], shuffledLetters[j]] =
      [shuffledLetters[j], shuffledLetters[i]];
  }

  shuffledLetters.forEach((letter) => {
    const card = document.createElement("div");
    card.className = "letter-card";

    const heading = document.createElement("h3");
    heading.textContent = `${letter.icon} ${letter.title}`;

    const description = document.createElement("p");
    description.textContent = letter.subtitle;

    card.append(heading, description);

    card.addEventListener("click", () => {
      openLetter(letters.indexOf(letter));
    });

    container.appendChild(card);
  });
}

function renderDecemberLetters() {
  decemberContainer.innerHTML = "";

  const shuffledLetters = [...decemberLetters];
  for (let i = shuffledLetters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledLetters[i], shuffledLetters[j]] =
      [shuffledLetters[j], shuffledLetters[i]];
  }

  shuffledLetters.forEach((letter) => {
    const card = document.createElement("div");
    card.className = "letter-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${letter.title}. ${letter.subtitle}`);

    const heading = document.createElement("h3");
    heading.textContent = `${letter.icon} ${letter.title}`;

    const description = document.createElement("p");
    description.textContent = letter.subtitle;

    const open = () => openDecemberLetter(letter);
    card.append(heading, description);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
    decemberContainer.appendChild(card);
  });
}

function enterWebsite() {
  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("mainContent").classList.remove("hidden");
  renderLetters();
  renderDecemberLetters();
}

function openLetter(index) {
  const letter = letters[index];

  document.getElementById("letterTitle").textContent = letter.title;
  document.getElementById("letterMessage").textContent = letter.message;
  letterBox.classList.remove("envelope-reveal");
  letterModal.classList.add("show");
}

function openDecemberLetter(letter, animateEnvelope = false) {
  document.getElementById("letterTitle").textContent = letter.title;
  document.getElementById("letterMessage").textContent = letter.message;
  letterBox.classList.toggle("envelope-reveal", animateEnvelope);
  letterModal.classList.add("show");
}

function closeLetter() {
  letterModal.classList.remove("show");
  letterBox.classList.remove("envelope-reveal");
}

letterModal.addEventListener("click", (event) => {
  if (event.target.id === "modal") closeLetter();
});

function showSurprise() {
  clearTimeout(surpriseTimer);
  surpriseIntro.classList.remove("hidden");
  surpriseReveal.classList.add("hidden");
  surpriseOpenButton.disabled = false;
  surpriseOpenButton.textContent = "Apna surprise kholo ❤️";
  surpriseOverlay.classList.add("is-visible");
  surpriseOverlay.setAttribute("aria-hidden", "false");
}

function closeSurprise() {
  clearTimeout(surpriseTimer);
  surpriseOverlay.classList.remove("is-visible");
  surpriseOverlay.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-replay-surprise]").forEach((button) => {
  button.addEventListener("click", showSurprise);
});
document.getElementById("closeSurprise").addEventListener("click", closeSurprise);
document.getElementById("surpriseDone").addEventListener("click", closeSurprise);
surpriseOverlay.addEventListener("click", (event) => {
  if (event.target === surpriseOverlay) closeSurprise();
});
surpriseOpenButton.addEventListener("click", () => {
  surpriseOpenButton.disabled = true;
  surpriseOpenButton.textContent = "Tumhara khat khul raha hai…";
  surpriseIntro.classList.add("hidden");
  surpriseReveal.classList.remove("hidden");
  surpriseReveal.classList.add("is-opening");
  surpriseTimer = setTimeout(() => {
    surpriseReveal.classList.remove("is-opening");
  }, 900);
});

document.getElementById("secretButton").addEventListener("click", () => {
  openDecemberLetter({
    title: "Bhondu, ek secret hai...",
    message: `Shrutii, mera secret bahut simple hai.

Tumhari presence meri life ko zyada warm, zyada fun aur zyada apni si bana deti hai.

Tumhare saath main friendship bhi feel karta hoon, comfort bhi, aur woh pyaar bhi jo chhoti chhoti baaton mein dikh jaata hai.

Bas itna kehna tha, meri Bhondu: I am really glad it was you. ❤️`
  });
});

document.getElementById("randomSurpriseButton").addEventListener("click", () => {
  const letter = decemberLetters[Math.floor(Math.random() * decemberLetters.length)];
  openDecemberLetter(letter, true);
});

document.getElementById("snowfallButton").addEventListener("click", () => {
  const layer = document.getElementById("snowfallLayer");
  const message = document.getElementById("snowfallMessage");
  clearTimeout(snowfallTimer);
  layer.replaceChildren();

  for (let i = 0; i < 32; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = i % 4 === 0 ? "♡" : "❄";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDelay = `${Math.random() * 2.5}s`;
    flake.style.animationDuration = `${4 + Math.random() * 4}s`;
    layer.appendChild(flake);
  }

  layer.classList.add("is-snowing");
  message.classList.add("is-visible");
  snowfallTimer = setTimeout(() => {
    layer.classList.remove("is-snowing");
    message.classList.remove("is-visible");
    layer.replaceChildren();
  }, 8000);
});


const hugOverlay = document.getElementById("hugOverlay");
function closeHug() {
  hugOverlay.classList.remove("is-visible");
  hugOverlay.setAttribute("aria-hidden", "true");
}
document.getElementById("hugButton").addEventListener("click", () => {
  hugOverlay.classList.add("is-visible");
  hugOverlay.setAttribute("aria-hidden", "false");
});
document.getElementById("closeHug").addEventListener("click", closeHug);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLetter();
    closeSurprise();
    closeHug();
  }
});

const newYearTimestamp = new Date("2027-01-01T00:00:00+05:30").getTime();
const countdownSection = document.getElementById("countdownSection");
const newYearMessage = document.getElementById("newyearMessage");
const fireworksCanvas = document.getElementById("newyearFireworks");
const fireworksContext = fireworksCanvas.getContext("2d");
let fireworksStarted = false;
let fireworksParticles = [];

function updateNewYearCountdown() {
  const difference = newYearTimestamp - Date.now();

  if (difference <= 0) {
    countdownSection.classList.add("hidden");
    newYearMessage.classList.remove("hidden");

    if (!fireworksStarted) {
      startNewYearFireworks();
    }

    return;
  }

  const values = {
    newyearDays: Math.floor(difference / 86400000),
    newyearHours: Math.floor((difference / 3600000) % 24),
    newyearMinutes: Math.floor((difference / 60000) % 60),
    newyearSeconds: Math.floor((difference / 1000) % 60)
  };

  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}

function resizeFireworksCanvas() {
  const pixelRatio = window.devicePixelRatio || 1;
  fireworksCanvas.width = Math.floor(window.innerWidth * pixelRatio);
  fireworksCanvas.height = Math.floor(window.innerHeight * pixelRatio);
  fireworksCanvas.style.width = `${window.innerWidth}px`;
  fireworksCanvas.style.height = `${window.innerHeight}px`;
  fireworksContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function createNewYearFirework(x, y) {
  const colors = ["#ffd700", "#ff426d", "#ffffff", "#ff9f43", "#b388ff"];

  for (let i = 0; i < 55; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1.5;
    fireworksParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animateNewYearFireworks() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  fireworksContext.clearRect(0, 0, width, height);
  fireworksParticles = fireworksParticles.filter((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.035;
    particle.alpha -= 0.014;

    if (particle.alpha <= 0) return false;

    fireworksContext.globalAlpha = particle.alpha;
    fireworksContext.fillStyle = particle.color;
    fireworksContext.beginPath();
    fireworksContext.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
    fireworksContext.fill();
    return true;
  });
  fireworksContext.globalAlpha = 1;
  window.requestAnimationFrame(animateNewYearFireworks);
}

function startNewYearFireworks() {
  if (fireworksStarted) return;
  fireworksStarted = true;
  resizeFireworksCanvas();
  animateNewYearFireworks();
  createNewYearFirework(window.innerWidth * 0.5, window.innerHeight * 0.3);
  window.setInterval(() => {
    createNewYearFirework(
      Math.random() * window.innerWidth,
      Math.random() * window.innerHeight * 0.6
    );
  }, 700);
}

window.addEventListener("resize", resizeFireworksCanvas);
updateNewYearCountdown();
window.setInterval(updateNewYearCountdown, 1000);

showSurprise();
