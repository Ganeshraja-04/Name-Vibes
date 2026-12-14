let input = document.getElementById("username");
let categorys = document.querySelectorAll(".category-card");
let selectedCategory ="";
let generate = document.querySelector(".generate-btn")
let splitname ='';
let result = document.getElementById("result");
const funnyWords = {
    A: ["Amusing", "Awkward", "Annoying", "Airhead", "Adorable", "Animated", "Absurd", "Antic", "Artsy", "Absentminded", "Adventurous", "Astonishing", "Audacious", "Animated", "Amateur"],

    B: ["Bubbly", "Bizarre", "Bouncy", "Boisterous", "Blabbermouth", "Bonkers", "Bumbling", "Brainy", "Bossy", "Bashful", "Bewildered", "Bouncy", "Brainless", "Bantering", "Buffoonish"],

    C: ["Crazy", "Clumsy", "Comical", "Cheeky", "Chatty", "Charming", "Curious", "Confused", "Clever", "Carefree", "Chubby", "Cackling", "Clownish", "Cranky", "Crazybones"],

    D: ["Dramatic", "Dizzy", "Dorky", "Dopey", "Daring", "Dumbfounded", "Dazzling", "Delightful", "Dawdling", "Ditzy", "Disastrous", "Droll", "Dynamic", "Dreamy", "Doodlehead"],

    E: ["Energetic", "Eccentric", "Excitable", "Extra", "Entertaining", "Expressive", "Easygoing", "Emotional", "Enthusiastic", "Erratic", "Elusive", "Exaggerated", "Enterprising", "Eager", "Exuberant"],

    F: ["Funny", "Foolish", "Fluffy", "Forgetful", "Frisky", "Funky", "Fidgety", "Flamboyant", "Freaky", "Feisty", "Flustered", "Fabulous", "Fanciful", "Fidgety", "Flirty"],

    G: ["Goofy", "Gigglesome", "Giggly", "Grumpy", "Goofball", "Giddy", "Glamorous", "Greedy", "Grouchy", "Gutsy", "Giggling", "Gobsmacked", "Goofing", "Giddyup", "Gullible"],

    H: ["Hilarious", "Hyperactive", "Hopeless", "Hungry", "Hysterical", "Humorous", "Hyper", "Headstrong", "Haphazard", "Hilarious", "Honking", "Huffy", "Hectic", "Huggable", "Hilarious"],

    I: ["Irritating", "Idiotic", "Incredible", "Impulsive", "Imaginary", "Innocent", "Irresistible", "Impressive", "Insane", "Inquisitive", "Irrelevant", "Idealistic", "Irresponsible", "Ironic", "Infectious"],

    J: ["Jolly", "Jumpy", "Joker", "Jazzy", "Jiggly", "Jumpy", "Jovial", "Jittery", "Joking", "Joyful", "Jester", "Jaunty", "Jealous", "Jumpy", "Jubilant"],

    K: ["Kooky", "Klutzy", "Kidding", "Krazy", "Keen", "Kicking", "Knickknack", "Knucklehead", "Kindhearted", "Kookyboots", "Kissable", "Kinglike", "Kinetic", "Krazytown", "Know-it-all"],

    L: ["Loony", "Lazy", "Laughable", "Loudmouth", "Lively", "Lovable", "Laughing", "Ludicrous", "Lucky", "Lopsided", "Lunatic", "Lame", "Legendary", "Lighthearted", "Laughaholic"],

    M: ["Mischievous", "Madcap", "Moody", "Messy", "Mumbler", "Muppet", "Merry", "Mad", "Mysterious", "Munchkin", "Memeable", "Mumbling", "Mushy", "Monkeyish", "Maniac"],

    N: ["Naughty", "Nutty", "Nerdy", "Nonsensical", "Nosy", "Nervous", "Nimble", "Nifty", "Nightmare", "Noodlehead", "Nonsense", "Numbskull", "Needy", "Nutcase", "Nonstop"],

    O: ["Oddball", "Outrageous", "Overdramatic", "Oblivious", "Optimistic", "Obsessed", "Outlandish", "Overexcited", "Overthinker", "Offbeat", "Odd", "Overconfident", "Outspoken", "Original", "Oopsie"],

    P: ["Playful", "Prankster", "Peculiar", "Puzzled", "Potato", "Pompous", "Panic", "Peppy", "Picky", "Plucky", "Punny", "Peculiar", "Poppycock", "Practicaljoker", "Pudding"],

    Q: ["Quirky", "Quizzical", "Quirksome", "Quickwitted", "Queenly", "Questionable", "Quirkyboots", "Quacky", "Quirkybrain", "Quizzing", "Quarrelsome", "Quirkyface", "Quickstep", "Quirkybird", "Quirkybean"],

    R: ["Ridiculous", "Rowdy", "Random", "Restless", "Rascal", "Reckless", "Roaring", "Rambunctious", "Rattled", "Rookie", "Riotous", "Rude", "Romping", "Rib-tickling", "Raspy"],

    S: ["Silly", "Sarcastic", "Sleepy", "Sassy", "Scatterbrained", "Sneaky", "Snazzy", "Smiley", "Stubborn", "Screwy", "Shaky", "Showoff", "Squishy", "Snoozy", "Spontaneous"],

    T: ["Talkative", "Ticklish", "Troublemaker", "Topsy-turvy", "Teasing", "Twitchy", "Twisted", "Tactless", "Tick-tock", "Tiny", "Tangled", "Twirly", "Terrific", "Toony", "Tremendous"],

    U: ["Unusual", "Unpredictable", "Unfiltered", "Unstoppable", "Unlucky", "Unhinged", "Unforgettable", "Uncoordinated", "Unbelievable", "Uptight", "Unbothered", "Unreal", "Uncommon", "Unruly", "Unaware"],

    V: ["Vibrant", "Vivacious", "Vexing", "Vocal", "Vain", "Vivid", "Vulnerable", "Valiant", "Versatile", "Villainous", "Volatile", "Vaudevillian", "Vagabond", "Vrooming", "Victorious"],

    W: ["Wacky", "Weird", "Witty", "Wiggly", "Whacky", "Wobbly", "Wild", "Whimsical", "Wandering", "Whiny", "Wackydoo", "Wisecracking", "Wigglyworm", "Woozy", "Wandering"],

    X: ["Xtra", "Xenial", "Xenodochial", "Xanthic", "Xeric", "Xenophile", "Xenialhearted", "X-factor", "Xpressive", "Xcited", "Xceptional", "Xplosive", "Xuberant", "Xquisite", "Xenial"],

    Y: ["Yappy", "Yummy", "Yodeling", "Yarn-spinner", "Yikes", "Youthful", "Yearning", "Yappyhead", "Yowling", "Yippee", "Yucky", "Yolo", "Yarn-loving", "Yonder", "Yipster"],

    Z: ["Zany", "Zippy", "Zesty", "Zigzag", "Zoomy", "Zonked", "Zappy", "Zealous", "Zigzagging", "Zinger", "Zoodle", "Zanybrain", "Zippydoo", "Zestybean", "Zoomer"]
};
const loveWords = {
    A: ["Adorable", "Affectionate", "Angel", "Attractive", "Amazing"],
    B: ["Beautiful", "Beloved", "Blissful", "Brilliant", "Blushing"],
    C: ["Caring", "Cute", "Charming", "Cherished", "Compassionate"],
    D: ["Darling", "Dreamy", "Devoted", "Delightful", "Dazzling"],
    E: ["Elegant", "Emotional", "Enchanting", "Endearing", "Exceptional"],
    F: ["Faithful", "Friendly", "Flawless", "Fantastic", "Fond"],
    G: ["Gorgeous", "Gentle", "Graceful", "Generous", "Glowing"],
    H: ["Heartwarming", "Honest", "Heavenly", "Helpful", "Huggable"],
    I: ["Irresistible", "Innocent", "Incredible", "Intimate", "Ideal"],
    J: ["Joyful", "Jolly", "Jewel", "Jaunty", "Jubilant"],
    K: ["Kind", "Kissable", "Kindhearted", "Keepsake", "Knightly"],
    L: ["Lovely", "Loyal", "Lovable", "Luminous", "Lucky"],
    M: ["Magical", "Mesmerizing", "MySweet", "Magnificent", "Meaningful"],
    N: ["Nice", "Noble", "Natural", "Nurturing", "Noteworthy"],
    O: ["Outstanding", "Optimistic", "Openhearted", "Original", "OneOfAKind"],
    P: ["Precious", "Perfect", "Passionate", "Pretty", "Pure"],
    Q: ["Queenly", "Quaint", "Quality", "Quickwitted", "Quiet"],
    R: ["Romantic", "Radiant", "Rare", "Respectful", "Remarkable"],
    S: ["Sweet", "Special", "Sensational", "Supportive", "Stunning"],
    T: ["Tender", "Thoughtful", "Trustworthy", "Talented", "Treasured"],
    U: ["Unique", "Understanding", "Unforgettable", "Unconditional", "Uplifting"],
    V: ["Valuable", "Vibrant", "Victorious", "Virtuous", "Vivacious"],
    W: ["Wonderful", "Warmhearted", "Worthy", "Welcoming", "Wholesome"],
    X: ["Xtraordinary", "Xquisite", "Xenial", "Xceptional", "Xciting"],
    Y: ["Youthful", "Yummy", "Yearning", "Yesworthy", "Yare"],
    Z: ["Zealous", "Zesty", "Zany", "Zen", "Zillionfold"]
};
const attitudeWords = {
    A: ["Ambitious", "Awesome", "Aggressive", "Audacious", "Alpha"],
    B: ["Bold", "Brave", "Bossy", "Brilliant", "Badass"],
    C: ["Confident", "Classy", "Courageous", "Challenging", "Cool"],
    D: ["Daring", "Dominant", "Dynamic", "Determined", "Dazzling"],
    E: ["Elite", "Energetic", "Exceptional", "Fearless", "Empowered"],
    F: ["Fearless", "Fierce", "Fabulous", "Focused", "Flawless"],
    G: ["Glorious", "Great", "Gallant", "Genuine", "Gutsy"],
    H: ["Heroic", "Hardworking", "Honorable", "Headstrong", "Humble"],
    I: ["Independent", "Intelligent", "Invincible", "Impressive", "Iconic"],
    J: ["Judgmental", "Joyful", "Justified", "Jubilant", "Jazzy"],
    K: ["Kinglike", "Keen", "Knowledgeable", "Killer", "Kool"],
    L: ["Legendary", "Leader", "Limitless", "Loyal", "Luxurious"],
    M: ["Mastermind", "Magnificent", "Mighty", "Motivated", "Majestic"],
    N: ["Notorious", "Noble", "NailedIt", "Natural", "Nonstop"],
    O: ["Outstanding", "Original", "Optimistic", "Outspoken", "Overpowered"],
    P: ["Powerful", "Perfect", "Persistent", "Proud", "Prestigious"],
    Q: ["Quickwitted", "Queenly", "Quality", "Quirky", "QuietlyPowerful"],
    R: ["Rebellious", "Royal", "Relentless", "Remarkable", "Ruthless"],
    S: ["Stylish", "Savage", "Strong", "Smart", "Stunning"],
    T: ["Tough", "Talented", "Tenacious", "Tactical", "Triumphant"],
    U: ["Unstoppable", "Unique", "Unbreakable", "Unbeatable", "Unshaken"],
    V: ["Victorious", "Valiant", "Vibrant", "Versatile", "Visionary"],
    W: ["Warrior", "Wise", "Wild", "Witty", "Winner"],
    X: ["Xtraordinary", "Xclusive", "Xceptional", "Xplosive", "Xpert"],
    Y: ["Youthful", "Young", "Yare", "Yearning", "YesBoss"],
    Z: ["Zealous", "Zesty", "Zenith", "Zappy", "ZeroFear"]
};
const friendshipWords = {
    A: ["Affectionate", "AlwaysThere", "Amazing", "Approachable", "Ally"],
    B: ["Bestie", "Brilliant", "Buddy", "Blessing", "Bonded"],
    C: ["Caring", "Cheerful", "Companion", "Cooperative", "Considerate"],
    D: ["Dedicated", "Dependable", "Delightful", "Devoted", "Dear"],
    E: ["Encouraging", "Empathetic", "Energetic", "Easygoing", "Excellent"],
    F: ["Faithful", "Friendly", "Funny", "Forgiving", "Funloving"],
    G: ["Generous", "Genuine", "Gentle", "Goodhearted", "Grateful"],
    H: ["Helpful", "Honest", "Hilarious", "Heartwarming", "Humble"],
    I: ["Inspiring", "Irreplaceable", "Incredible", "Intelligent", "Inclusive"],
    J: ["Joyful", "Jolly", "Jovial", "Just", "Jewel"],
    K: ["Kind", "Knowledgeable", "Keen", "Kindhearted", "Keepsake"],
    L: ["Loyal", "Lovely", "Lively", "Loving", "Listener"],
    M: ["Memorable", "Motivating", "Mature", "Merry", "Mindful"],
    N: ["Nice", "Noble", "Nurturing", "Natural", "Nonjudgmental"],
    O: ["Outstanding", "Openhearted", "Optimistic", "Original", "Obliging"],
    P: ["Patient", "Positive", "Protective", "Playful", "Precious"],
    Q: ["Quiet", "Quickwitted", "Quality", "Quirky", "Questing"],
    R: ["Reliable", "Respectful", "Radiant", "Real", "Remarkable"],
    S: ["Supportive", "Sweet", "Sincere", "Selfless", "Special"],
    T: ["Trustworthy", "Thoughtful", "Talented", "Tolerant", "True"],
    U: ["Understanding", "Unselfish", "Unique", "Unforgettable", "Uplifting"],
    V: ["Valuable", "Versatile", "Vibrant", "Virtuous", "Visionary"],
    W: ["Wonderful", "Warmhearted", "Wise", "Welcoming", "Witty"],
    X: ["Xenial", "XtraSpecial", "Xceptional", "Xpressive", "Xclusive"],
    Y: ["Youthful", "Yearning", "Yesworthy", "Yare", "Yummy"],
    Z: ["Zealous", "Zesty", "Zen", "Zippy", "Zany"]
};
const wordCollections = {
    Funny: funnyWords,
    Love: loveWords,
    Attitude: attitudeWords,
    Friendship: friendshipWords
};
categorys.forEach(category => {
    category.addEventListener("click",() =>{
        console.log("clicked",category.className)
        categorys.forEach(card =>{
            card.classList.remove("active")
        })
        category.classList.add("active")

        selectedCategory = category.querySelector("h3").textContent;

    });
})
generate.addEventListener("click",()=>{
    if(input.value.trim() === ""){
        alert("Please enter your name")
        return;
    }else if(selectedCategory === ""){
        alert("Please select a category")
        return;
    }
    splitname =input.value.trim().replaceAll(" ","").toUpperCase().split("");
    let selectedWords = wordCollections[selectedCategory];
    result.innerHTML = "";  
    for(let i = 0; i < splitname.length; i++){
        // console.log(splitname[i] + ":" +    selectedWords[splitname[i]][Math.floor(Math.random() * selectedWords[splitname[i]].length)])
        let letter = splitname[i];
        let randomWord = selectedWords[letter][Math.floor(Math.random() * selectedWords[letter].length)];
        result.innerHTML += `<p>${letter} : ${randomWord}</p>`;
    }
})
 