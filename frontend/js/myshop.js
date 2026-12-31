const app = document.querySelector('#app');
const api = axios.create({baseURL: config.baseUrl});
const money = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
const render = (id, data) => Mustache.render(document.getElementById(id).innerHTML, data);
const escapeText = value => Mustache.escape(String(value));
const asset = file => 'images/products/' + (file === 'womens-jean-jacket.jpg' ? 'jean-jacket.jpg' : file);
const monsterUrl = '#catalog?q=White%20Monster';
const friends = [
    ['tom','Tom','woo!! :)','Hot Import Nights',"white-tshirt blue-jeans reebok-classic",
        "White tee and blue jeans for Hot Import Nights. I swapped in the Reeboks because the convention floor is bigger than it looks.", 'Internet, movies, reading, karaoke, baseball and travel','The Beatles, Weezer, Radiohead',"Hey Perla, welcome to MyShop! Looks like I got here first. :)"],
    ['chelsea','chelsea ♥ wentz','rawr means ily','Front Row or Bust',"underground-tour-tee ripped-skinny-jeans-studded-belt combat-boots",
        "Tour tee, ripped skinnies with the studded belt, and combat boots. Perla, hold my spot at the barricade.", 'Sewing patches, collecting setlists, going to shows with Perla','The Used, Suicide Silence, Fall Out Boy, letlive., Bring Me the Horizon',"PERLA GET OFF THE COMPUTER mom said it was my turn at 7"],
    ['kimiko','kimiko.exe','brb, previews!!','Sunset at the Park',"purple-velour-star-jacket denim-mini-skirt converse-knee-high",
        "The purple stars match my glitter pen. I wore the jacket with a denim mini and knee-high Converse for our movie marathon.",'Movie marathons, doodling DVD covers, making friendship bracelets','Metro Station, Bring Me the Horizon, Chiodos',"we have the same answers on that survey even the part where u spelled lasagna wrong xD"],
    ['ninjava','Ninjava','you want some of this?','Midnight Java',"ninja-outfit ninja-balaclava tabi-ninja-boots",
        "Tonight at the dojo, I’m wearing the ninja outfit set, matching balaclava and split-toe tabi boots. The coffee stays in the dojo.",'Java, espresso and stealth mode','Keyboard clicks, lo-fi beats',"I saw that semicolon you erased. Put it back."],
    ['monster','White Monster Energy','','','','','','',"*pssshhh*"],
    ['alexa','† Alexa Afterdark','out of toner again','Cherry Static',"red-plaid-flannel plaid-bondage-pants black-canvas-shoes",
        "Red plaid over darker plaid, with scuffed black canvas shoes. Matches the Late Fee flyer I just ran out of toner printing.",'Xerox zines, bass tabs, red hair dye and midnight movies','Green Day, The Distillers, AFI, Flyleaf',"ur sister took a poll about me at lunch. im moving schools bye"],
    ['david','david_tellem','YUUU!','Blue Hour',"oversized-white-tee jnco-baggy-jeans basketball-shoes",
        "Baggy jeans, an oversized tee and basketball shoes for our next dance video. My dog already knows where to stand.",'Puppies, skate parks and blue plaid','Soulja Boy, T-Pain, blink-182',"vic is my witness. u owe me a new pencil. how do u borrow one and give me back JUST the metal part"],
    ['damaris','Damaris ☆彡','faith, hope & love','After the Last Bell',"womens-jean-jacket floral-dress brown-leather-clogs",
        "I wore a jean jacket over my floral dress for Sunday and slipped on brown clogs for the walk to the pizza place with youth group.",'Youth group, Bible journaling and making mix CDs','Skillet, Flyleaf, Switchfoot, Relient K',"ur mom picked up when i called and i said hi is ur mom there. i can never call again"]
].map(([id,name,vibe,title,files,post,about,music,message],index) => ({
    id,name,vibe,title,post,about,music,message,
    pieces:files ? files.split(' ').map(file => file + '.jpg') : [],
    summary:files.replaceAll('-', ' '),
    time:index < 4 ? '01:26p' : '01:25p',
    image:'images/top8/' + id + '.png',
    href:id === 'monster' ? monsterUrl : '#blog/' + id
}));
const blurbs = {
    tom: {
        extra:'On the road', note:'Boston for Hot Import Nights, then back to Santa Monica. Anybody know a good karaoke place?',
        bio:"I once drove 40 minutes to photograph a bowling alley sign because the neon was coming down Monday. Now I have a folder called Signs, a folder called Better Signs and absolutely no pictures from my birthday. If your town has a good one, send me a photo!",
        second:"I keep score at baseball games in pencil. I still think the guy two rows behind me in Boston was right about that error.",
        label:"Roadside photography",
        hobby:"Neon motel signs, especially the ones with a diving lady.",
        meet:"Anyone with a spare projector for our backyard movie nights. I have the sheet and a very long extension cord.",

    },
    chelsea: {
        backstage:true, extra:'★ my locker door ★', note:'Pete Wentz centerfold, 3 ticket stubs, a photo booth strip of me & Perla and one tiny spot left for Mitch Lucker.',
        bio:"perla asked me to fix ONE hole in her hoodie and i gave it a whole rib cage in white embroidery thread. she wore it to school the next day so i guess i get to live <3",
        second:"i run a tiny merch table out of my locker. two safety pins for a patch. a cherry coke gets u a custom one. if it says FALL OUT B0Y that was on purpose ok",
        label:"Current project",
        hobby:"Teaching myself double kick with two busted Rock Band pedals.",
        meet:'Pete Wentz so he can sign my copy of From Under the Cork Tree. Mitch Lucker from Suicide Silence so i can finally stop practicing what to say.'
    },
    kimiko: {
        cinema:true,
        extra:'now showing ☆', note:'i drew tiny movie posters on the backs of my ticket stubs. my whole pencil box is a theater now :3',
        bio:"welcome to the only movie review page where the opening credits get their own score :3 i keep a little flashlight in my bag so i can write down the names of songs in the theater.",
        second:"last saturday i made a stop motion horror movie with gummy bears. the villain melted under my desk lamp so now it has a sad ending. 43 seconds long. accepting festival invites.",
        label:"Director commentary",
        hobby:"Flapjack voices over muted Dexter scenes. i do all the parts.",
        meet:'someone who can go from Metro Station to Chiodos on the same mix CD and stay through the credits with me.',
        tv:'Dexter, Adventure Time, The Marvelous Misadventures of Flapjack'
    },
    ninjava: {
        dojo:true,
        extra:'~/dojo $ javac Friday.java', note:'Line 418: expected coffee, found tea. Build failed.',
        bio:"My first Java program picked a random martial arts movie for Friday night. It picked the same one six weeks in a row. That was how I learned about testing.",
        second:"I fold origami throwing stars out of rejected printouts. If you find one with a working solution inside, please return it. I need it for class tomorrow.",
        label:"Personal best",
        hobby:"One full round of DDR without spilling the coffee on the speaker.",
        meet:'The person who borrowed my USB drive at the last LAN party. My entire Winamp skin collection is on there.'
    },
    alexa: {
        punk:true, extra:'LATE FEE // issue 03', note:'35 copies. 2 staples each. free if you come to practice and help us move the couch.',
        bio:"i play bass in a garage band called LATE FEE. our drummer works at the video store so technically we have a sponsor. we learned half of Dookie before we agreed on a name.",
        second:"i cut up old TV Guides to make flyers and run off copies at the library. mom thought the red streaks on my pillow were hair dye. for once it was stamp ink.",
        label:"On my amp",
        hobby:"A Green Day sticker holding the battery cover on. do NOT peel it.",
        meet:"Mike Dirnt. i have one bass question and about 900 follow ups. also whoever keeps putting our flyers up upside down.",

    },
    david: {
        extra:'CAMCORDER FILES // 007', note:'Crank That practice, take 12. Dog walked into frame again. Keeping this one.',
        bio:"ok so my dog knows the first eight counts of Crank That. he hears the speakers pop on and takes his mark on the rug. i have been trying to teach him to sit for two years.",
        second:"i film skate clips at the empty tennis courts. my cousin lands one kickflip and i give him three camera angles, slow motion and a whole end credits sequence. windows movie maker owes me a scholarship.",
        label:"Side hustle",
        hobby:"Custom shades. White paint pen. Two bucks or a bag of hot fries.",
        meet:'Soulja Boy Tell’Em!! also somebody with a firewire cable so i can get these skate clips into Windows Movie Maker.'
    },
    damaris: {
        faith:true,
        extra:'on repeat: Skillet', note:'my copy of Comatose skips in the exact same spot every time. still my favorite CD <3',
        bio:"my favorite part of church is the ten minutes after everybody says goodbye and nobody actually leaves. we end up around the piano trying to figure out Skillet songs by ear. i get the left hand :)",
        second:"i started taking a disposable camera to youth group because our scrapbook was all camp flyers and no faces. now every page has at least one picture of somebody laughing with a mouth full of pizza.",
        label:"Sunday ritual",
        hobby:"Writing a prayer on the back of a photo and mailing it to the person in it.",
        meet:"Skillet!! and anyone who wants to trade Christian rock mix CDs. i draw the covers by hand so give me a few days lol."
    }
};


const shortcuts = [
    {label:'Shop the Top 8',copy:'Meet the friends behind the fits.',target:'top8',action:'Browse Top 8'},
    {label:'Read the Style Blogs',copy:'See how members put pieces together.',target:'blogs',action:'Read Blogs'},
    {label:'Shop by Outfit',copy:'Find a look and shop its pieces.',target:'looks',action:'Shop Outfits'},
    {label:'View Your Cart',copy:'Review the pieces you’ve picked.',target:'cart',action:'View Cart'}
];
let products = [];
let categories = [];
let user = JSON.parse(localStorage.getItem('user') || 'null');
let cart = null;
let returnPage = '#home';
let loading = true;
let cartQueue = Promise.resolve();
let timer;

function notice(message) {
    const box = document.querySelector('#notice');
    box.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => box.textContent = '', 4500);
}

function session(value) {
    user = value;
    cart = null;
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
}

function authForm(signup = false) {
    return render('auth', {signup, username:signup ? '' : localStorage.getItem('remembered'),
        passwordType:signup ? 'new-password' : 'current-password'});
}

function isAdmin() {
    return Boolean(user?.token && ['ADMIN', 'ROLE_ADMIN'].includes(user.role));
}

function header() {
    document.querySelector('#account').innerHTML = user ? '<a href="#logout">Log Out</a>' : '<a href="#signup">SignUp</a>';
    if (isAdmin()) {
        document.querySelector('#account').insertAdjacentHTML('afterbegin',
            '<a href="#myspace">MySpace Profile</a> | <a href="admin.html">Manage Store</a> | ');
    }
    const count = Object.values(cart?.items || {}).reduce((sum,item) => sum + item.quantity, 0);
    document.querySelector('#bag').textContent = count ? 'Cart (' + count + ')' : 'Cart';
}

function updateCart(method = 'get', suffix = '', data) {
    const owner = user;
    cartQueue = cartQueue.then(() => sendCartRequest(owner, method, suffix, data));
    return cartQueue;
}

async function sendCartRequest(owner, method, suffix, data) {
    if (!owner || user !== owner) return;
    try {
        const result = await api.request({method,url:'/cart' + suffix,data,
            headers:{Authorization:'Bearer ' + owner.token}});
        if (user !== owner) return;
        cart = result.data;
        header();
        if (location.hash === '#cart') route();
        if (method === 'post') notice('Added to your cart.');
    } catch (error) {
        if (user !== owner) return;
        if ([401,403].includes(error.response?.status)) {
            session(null);
            route();
            notice('Please log in again.');
        } else {
            if (location.hash === '#cart') route();
            notice('Could not update the cart. Please try again.');
        }
    }
}

function productCard(product, item) {
    return render('product', {...product, image:asset(product.imageUrl), price:money.format(product.price),
        color:product.subCategory, available:product.stock > 0, signed:!!user, inCart:!!item,
        quantity:item?.quantity,line:item && money.format(item.lineTotal)});
}

function cartPage() {
    if (!user) return authForm();
    if (!cart) return '<button id="retry">Load cart</button>';
    const items = Object.values(cart.items);
    if (!items.length) return '<p>Your cart is empty. <a href="#catalog">Browse the catalog</a></p>';
    return '<h2>My Cart</h2><div class="list">' +
        items.map(item => productCard(item.product,item)).join('') +
        '</div><div class="row"><strong>Total ' + money.format(cart.total) +
        '</strong><button id="clear">Clear Cart</button><a href="#catalog">Continue shopping</a></div>';
}

// Guest writers have posts, but no account or profile.
const regulars = [
    ['cass','cass.in.stereo','Jeans over sneakers',"pink-striped-thermal apple-pocket-flare-jeans white-canvas-shoes","The stripes pick up the embroidery on my flare jeans. I wore white canvas shoes and made my brother take twelve mall photos until you could see the pockets."],
    ['tori','tori.takedown','Friday at the arcade',"skeleton-wings-hoodie skinny-jeans skate-shoes","Skeleton wings hoodie, skinny jeans and skate shoes for the arcade. Every quarter I own is in the hoodie pocket."],
    ['mel','mel_on_hold','After nine is free',"star-halter-top palazzo-pants sandals","The rhinestone halter does all the work. I kept it easy with wide-leg pants and sandals for hanging out after nine."],
    ['shay','oh.shay!','Last day of school',"pink-velour-tracksuit high-top-sneakers","I wore the pink velour set with high tops on the last day of school. Everybody wanted to sign the sleeves. Absolutely not."],
    ['duo','kit + jay','Two for one',"checkered-zip-hoodie camo-cargo-pants vans-checkerboard-slip-on","Kit picked the checkered hoodie and matching Vans. Jay added the camo cargos. We’re sharing the hoodie until one of us loses it."],
    ["jaz","jazzy.spaz","Picture day redo","faux-fur-coat wrap-dress heels","I put a faux fur coat over my wrap dress for picture day retakes. Wore heels for the photo and took them off before climbing back down."],
    ["manny","manny_360","Big pants are back","buttergoods-hoodie olive-multi-pocket-cargos osiris-skate-shoes","ButterGoods hoodie, olive cargos and chunky Osiris shoes for the library steps. There’s a pocket for wax and another for my camera."],
    ["bee","bee.mine","Fairground pleats","cardigan pleated-skirt ballet-flats","A soft cardigan, a pleated skirt and flats for the fair. The cardigan pocket fits exactly three ride tickets and a melted mint."],
    ["vic","vic.vicious","All black in June","studded-denim-vest black-jeans leather-boots","I swapped my hoodie for a studded vest with black jeans and leather boots. It’s finally warm enough to see the patches I spent all winter sewing."],
    ["lulu","lulu :3","Grandma lent me her pins","skull-bow-baby-tee high-waist-jeans loafers","I tucked my skull bow tee into high-waisted jeans and borrowed loafers from Grandma. She said the skull was cute."],
    ["nico","n!co","First job, first paycheck","polo-shirt khaki-chinos adidas-campus","The theater said polo and khakis. Nobody said anything about sneakers, so my first paycheck went to the Campus pair."],
    ["rae","rae.dio","Record store run","cassette-raglan-tee denim-shorts slip-on-shoes","Cassette raglan, cuffed denim shorts and slip-ons for the record store. I bought a tape and then remembered my player eats them."],
    ["ollie","ollie_oops","Bus stop uniform","champion-hoodie track-pants running-shoes","I leave my Champion hoodie, track pants and runners by the door. Looking like you meant to go running helps when you chase the bus three blocks."],
    ["kat","kat & chaos","My movie date outfit","navy-sweater denim-mini-skirt striped-arm-warmers ballet-flats","Navy sweater and a denim mini for the movies. I packed striped arm warmers because that theater is always freezing."],
    ["ren","ren.wav","The sleeves stay rolled","button-shirt board-shorts flip-flops","I wore my button-down open over board shorts on the way to the pool. Lost one flip-flop on the bus before I even got there."]
].map(([id,name,title,files,post]) => ({
    id,name,title,post,href:'#home',image:'images/regulars/'+id+'.png',
    pieces:files.split(' ').map(file => file + '.jpg')
}));
const members = new Map([...friends,...regulars].map(person => [person.id,person]));
const blogFeed = ['shay','vic','tom','jaz','cass','chelsea','mel','manny','kimiko','bee','duo','ninjava','tori','alexa','lulu','david','nico','damaris','rae','kat','ollie','ren'].map((id,index) => {
    const writer = members.get(id);
    const time = ['09:42p','06:15p','03:28p','11:07a'][index % 4];
    return {...writer,time,date:'Jun ' + (12 - Math.floor(index / 4)) + ', 2007',
        post:writer.post,postLink:'#post/'+id};
});

const guestPosts = blogFeed.filter(post => post.href === '#home');
// Personal rankings are separate from the storefront's featured members.
const friendRanks = {
    tom:     ['nico','david','kimiko','chelsea','manny','damaris','ren','shay'],
    chelsea: ['tom','alexa','damaris','kimiko','bee','jaz','tori','duo'],
    kimiko:  ['tom','lulu','chelsea','david','kat','cass','damaris','mel'],
    ninjava: ['tom','david','manny','nico','alexa','ren','ollie','monster'],
    alexa:   ['tom','chelsea','jaz','vic','damaris','david','tori','rae'],
    david:   ['tom','vic','kimiko','ninjava','manny','alexa','ollie','duo'],
    damaris: ['tom','bee','chelsea','lulu','alexa','kimiko','shay','cass']
};

// Shuffle once per page load, keeping the blog feed in date order.
function pickSpotlight(posts) {
    const shuffled = posts.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 8);
}
const monster = members.get('monster');
const artists = [
    {
        "name": "Exit 13, Eventually",
        "genre": "Emo / Post-Hardcore / Indie",
        "town": "Jersey City, NEW JERSEY",
        "bio": "Four friends, one basement and a broken van. Their first 50 demos came with handwritten directions to the show. Only 12 people found it.",
        "position": "left top"
    },
    {
        "name": "Kiki Call Waiting",
        "genre": "Electropop / R&B / Dance",
        "town": "Atlanta, GEORGIA",
        "bio": "Kiki samples the little sounds at her aunt's beauty shop. That click on her first single? The hood dryer shutting off right on beat.",
        "position": "right top"
    },
    {
        "name": "Halfpipe Detention",
        "genre": "Pop Punk / Ska / Garage",
        "town": "Mesa, ARIZONA",
        "bio": "These three met scraping stickers off the principal's car. Now they play the skate park every Friday and bring a fresh stack of stickers.",
        "position": "left bottom"
    },
    {
        "name": "Neon Vacancy Club",
        "genre": "Dream Pop / Shoegaze / Indie",
        "town": "Tacoma, WASHINGTON",
        "bio": "June and Liv wrote their first EP on diner receipts after the late shift. You can still hear the coffee machine under the last chorus.",
        "position": "right bottom"
    },
    {
        "name": "A Stairwell in Static",
        "genre": "Post-Hardcore / Screamo",
        "town": "Dayton, OHIO",
        "bio": "The club lost power halfway through their first set. The crowd followed them into the stairwell and finished the chorus. They still end every show unplugged.",
        "position": "left top",
        "square": true
    },
    {
        "name": "Lena Marisol",
        "genre": "Acoustic / Folk Pop",
        "town": "Tucson, ARIZONA",
        "bio": "Lena recorded her porch demos on a borrowed four-track. Her neighbor got a thank-you in the liner notes for waiting until noon to mow the lawn.",
        "position": "center top",
        "square": true
    },
    {
        "name": "Chain Net Radio",
        "genre": "Hip-Hop / Rap",
        "town": "Oakland, CALIFORNIA",
        "bio": "Cousins Dee and Rome traded verses on the walk home from practice. Their first mixtape doubles as a pickup game invite. Flip the cover over for directions.",
        "position": "right top",
        "square": true
    },
    {
        "name": "Exact Change Only",
        "genre": "Ska / Punk / Reggae",
        "town": "Fullerton, CALIFORNIA",
        "bio": "Four roommates started playing the laundromat on Sundays. Their set lasts exactly one wash cycle, with a trumpet solo for the spin.",
        "position": "left bottom",
        "square": true
    },
    {
        "name": "Sleepmode FM",
        "genre": "Electronica / Chiptune",
        "town": "Portland, OREGON",
        "bio": "Miles makes tiny dance tracks on a thrift store keyboard with two dead keys. His fans trade homemade Winamp skins on his message board.",
        "position": "center bottom",
        "square": true
    }
];

function pickArtist() {
    let pool = artists;
    try {
        const last = sessionStorage.getItem('myshop.lastArtist');
        pool = artists.filter(artist => artist.name !== last);
    } catch { /* Storage can be disabled. */ }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    try { sessionStorage.setItem('myshop.lastArtist',pick.name); } catch {}
    return pick;
}
const artist = pickArtist();
const spotlight = pickSpotlight([...blogFeed, {...monster, postLink:monster.href}]);

const guestbooks = {
    tom: [
        ["nico","Jun 10 2007 4:32 PM","manny said if i comment u 10 times i get a gold star next to my name. this is #4"],
        ['david','Jun 9 2007 4:12 PM',"tom how do i delete a bulletin BEFORE my mom gets home. kinda time sensitive"],
        ['kimiko','May 30 2007 9:31 PM',"david just called me. if he asks, i was NEVER on his account. also how do u undo a bulletin? :x"],
        ['chelsea','May 26 2007 3:05 PM',"tom how were u my first friend AND perlas first friend when we signed up at the same time??"]
    ],
    chelsea: [
        ["bee","Jun 10 2007 5:14 PM","jaz told me about the poll. why did u let the lunch lady vote too lmaooo"],
        ['alexa','Jun 9 2007 8:24 PM',"CHELSEA. when i said see if he likes me i meant like... discreetly. why did u take a POLL"],
        ['damaris','Jun 2 2007 4:17 PM',"my mom said u can sleep over but if we prank call the house phone again shes making us answer it"],
        ['kimiko','May 31 2007 7:02 PM',"check ur aim. no the OTHER sn. im not typing all that again >:("]
    ],
    kimiko: [
        ["lulu","Jun 10 2007 3:19 PM","I FOUND THE CAMERA!! it was in the freezer next to the pizza rolls. dont ask me how"],
        ['tom','Jun 10 2007 11:18 AM',"I believe the technical term for what you did to my default pic is a crime against Photoshop. Nice tiara though."],
        ['chelsea','Jun 9 2007 6:44 PM',"he got 6 votes for yes and one for who is alexa. DO NOT TELL HER I TOLD U"],
        ['david','Jun 3 2007 5:38 PM',"lulu already saved it so plz delete the one where im holding my nose going down the slide. i have a reputation"]
    ],
    ninjava: [
        ["manny","Jun 10 2007 4:55 PM","sir if nico asks about the gold star just go with it plz"],
        ['david','Jun 10 2007 2:41 PM',"found ur flash drive in my camera bag. why do u have 86 winamp skins bro"],
        ['alexa','Jun 9 2007 1:19 PM',"i put googly eyes on ur coffee mug today. u looked right at it and said good morning back. i saw u"],
        ['tom','Jun 4 2007 8:03 AM',"Found your missing ninja star. It's still stuck in the ceiling tile above my desk."]
    ],
    alexa: [
        ["jaz","Jun 10 2007 6:07 PM","ok i asked him. he said which alexa. i panicked and said alexander graham bell. im changing schools w u"],
        ['chelsea','Jun 10 2007 12:07 PM',"jaz saw it too!! u literally wrote ALEXA + ??? on ur hand and held it up to his face at lunch. im being blamed for WHAT"],
        ['david','Jun 9 2007 10:53 PM',"who is ur away message about o_O actually nvm my sisters reading over my shoulder"],
        ['damaris','Jun 9 2007 4:08 PM',"i did NOT vote who is alexa!!! i was asking which alexa cuz theres two in our class :("]
    ],
    david: [
        ["vic","Jun 10 2007 7:43 PM","bro ur voicemail got my dad. he stood there saying this is victors father for like a whole minute"],
        ['kimiko','Jun 10 2007 3:02 PM',"i took it down but ur mom already asked me for a 5x7 of the slide pic. sry bffl"],
        ['ninjava','Jun 9 2007 9:13 AM',"Your Neopets are safe. Your high score, however, will be missed. RIP."],
        ['alexa','May 28 2007 7:45 PM',"why does ur voicemail say hello then wait like 8 seconds. i just had a whole convo w myself"]
    ],
    damaris: [
        ["bee","Jun 10 2007 3:26 PM","lulu found ur camera!! also can u untag me in the one where im eating the entire string cheese sideways"],
        ['alexa','Jun 10 2007 5:16 PM',"omg i just saw ur comment. I FORGOT ABOUT THE OTHER ALEXA. call me after 9 when its free <333"],
        ['chelsea','Jun 9 2007 2:01 PM',"plz tell ur mom im sorry i asked if her refrigerator was running. i thought perla picked up :("],
        ['tom','Jun 1 2007 6:32 PM',"Your camera was in the lost and found. The last 14 pictures are all of the same duck."]
    ]
};

function contributor(friend, shopping) {
    const pieces = friend.pieces.map(file => products.find(p => p.imageUrl === file)).filter(Boolean);
    const photos = '<div class="look">' + pieces.map(p => '<img src="' + escapeText(asset(p.imageUrl)) + '" alt="' + escapeText(p.name) + '">').join('') + '</div>';
    const back = '<a href="#post/' + friend.id + '">' + friend.name + '’s style blog</a>';
    const details = '<h1>' + friend.title + '</h1><p>' + friend.post + '</p>';
    if (shopping) {
        return back + details + '<div class="split"><section class="featured"><h2>The Full Look</h2>' + photos +
            '</section><section class="list"><h2>Pieces in This Outfit</h2>' +
            pieces.map(p => productCard(p)).join('') + '</section></div>';
    }
    const comments = guestbooks[friend.id].map(([author, date, message]) => ({
        ...members.get(author), date, message
    }));
    return render('friendPage', {...friend, comments, ...blurbs[friend.id], photos, friends:friendRanks[friend.id].map(id => members.get(id)), david:friend.id === 'david', classic:friend.id === 'tom'});
}

function storefrontInventory() {
    if (loading) return '<p>Loading products…</p>';
    if (!products.length) return '';

    const groups = new Map(categories.map(category => [
        String(category.categoryId), {name: category.name, items: []}
    ]));
    const other = {name: 'Other products', items: []};
    for (const product of products) {
        const group = groups.get(String(product.categoryId)) || other;
        group.items.push(product);
    }
    if (other.items.length) groups.set('other', other);

    const options = [];
    const sections = Array.from(groups.values(), ({name, items}, index) => {
        const id = 'category-' + index;
        const label = escapeText(name) + ' (' + items.length + ')';
        options.push('<option value="' + id + '">' + label + '</option>');
        const cards = items.map(product => productCard(product)).join('');
        return '<section class="catalog-group"><details open id="' + id + '">' +
            '<summary>' + label + '</summary>' +
            (cards ? '<div class="grid">' + cards + '</div>' : '<p>No products in this category yet.</p>') +
            '</details><a href="#top8">Back to Top 8</a></section>';
    });
    return '<h2 class="inventory-title">Shop All &middot; ' + products.length +
        ' products<select id="category-jump" aria-label="Jump to category">' +
        '<option value="">Jump to category...</option>' + options.join('') +
        '</select><a href="#catalog">Search &amp; filter</a></h2>' + sections.join('');
}

async function showMonster() {
    app.innerHTML = '<p role="status">Brewing...</p>';
    const status = app.firstElementChild;
    try {
        const response = await api.get('/products', {
            params:{q:'White Monster'},
            validateStatus:code => code === 418 || code === 200
        });
        if (app.firstElementChild !== status) return;
        if (response.status === 418) {
            app.innerHTML = '<section class="teapot"><h2>HTTP ' + response.status + ' &middot; I&#39;m a teapot holding coffee</h2>' +
                '<img src="images/white-monster-silver.gif" alt="Silver White Monster teapot">' +
                '<p class="teapot-message">srsly?? i am a teapot holding coffee. why would u ask me for a white monster energy drink</p>' +
                '<p><b>Currently holding:</b> Coffee</p><p><b>Also in the fridge:</b> SoBe &middot; Sprite Remix &middot; Pepsi Blue</p>' +
                '<p class="comments-off">Comments disabled by profile owner.</p>' +
                '<a href="#home">&raquo; Back to MyShop</a></section>';
        } else {
            status.textContent = 'No teapot today.';
        }
    } catch {
        if (app.firstElementChild === status) status.textContent = 'Unable to reach the store. Please try again.';
    }
}

function catalog(params) {
    const {q='',cat='',color='',min='',max=''} = params;
    if (/^(white monster( energy)?|monster)$/i.test(q.trim())) {
        showMonster();
        return;
    }
    const matches = products.filter(p => (!cat || String(p.categoryId) === cat) &&
        (!color || p.subCategory === color) && (!min || p.price >= Number(min)) &&
        (!max || p.price <= Number(max)) &&
        [p.name,p.description,p.subCategory].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
    const colors = [...new Set(products.map(p => p.subCategory).filter(Boolean))].sort();
    app.innerHTML = render('filters',{categories,colors,q,min,max}) +
        '<h2>Shop All · ' + matches.length + ' products</h2>' +
        (matches.length ? '<div class="grid">' + matches.map(p => productCard(p)).join('') + '</div>' : '<p>No matching products.</p>');
    const form = document.querySelector('#filter');
    form.elements.cat.value = cat;
    form.elements.color.value = color;
}

function perlaProfile() {
    const comments = [
        ...friends,
        {...members.get('jaz'), message:'perla tell chelsea to get off the house phone!! bee and i have been trying to 3 way u for an HOUR'},
        {...members.get('nico'), message:'i waved back at u at the mall and then realized u were waving at manny behind me. deleting my account bye'}
    ];
    const dates = ['06-12','06-10','06-09','06-07','06-06','06-03','05-31','05-28','05-26','05-21'];
    return render('perla', {friends, comments:comments.map((comment,i) => {
        const [month,day] = dates[i].split('-');
        return {...comment,iso:'2007-'+dates[i],date:(month === '06' ? 'Jun ' : 'May ')+Number(day)+' 2007'};
    })});
}

function route() {
    const [path,query] = location.hash.slice(1).split('?');
    const [page,id] = path.split('/');
    const params = Object.fromEntries(new URLSearchParams(query));
    const friend = blogFeed.find(f => f.id === id);
    document.querySelector('#detail').close();
    header();
    document.querySelector('#query').value = params.q || '';
    if (page === 'myspace') {
        if (!isAdmin()) {
            location.replace('#home');
            return;
        }
        app.innerHTML = perlaProfile();
        return;
    }
    if (page === 'logout') {
        session(null);
        location.replace('#home');
        return;
    }
    if (page === 'login' || page === 'signup') {
        app.innerHTML = user ? '<a href="#cart">View Cart</a>' : authForm(page === 'signup');
        return;
    }
    returnPage = location.hash || '#home';
    if (page === 'cart') app.innerHTML = cartPage();
    else if (page === 'top8') app.innerHTML = render('topEight',{friends});
    else if (page === 'blogs') app.innerHTML = render('styleBlogs',{posts:blogFeed});
    else if (page === 'post' && friend) app.innerHTML = render('styleBlogs',{posts:[friend],single:true});
    else if (page === 'help') app.innerHTML = '<h2>MyShop Help</h2><p>Choose a Top 8 member to read their outfit blog. Select a look to shop its pieces. Log in with your store username to add items to your cart.</p><p>Password recovery is unavailable. Contact the store administrator for help.</p><a href="#home">Home</a>';
    else if (page === 'all-products') {
        app.innerHTML = '<div id="inventory">' + storefrontInventory() + '</div>';
    }
    else if (page === 'catalog' || page === 'search') {
        catalog(params);
        if (page === 'search') document.querySelector('#query').focus();
    } else if (friend && (page === 'look' || (page === 'blog' && guestbooks[id]))) app.innerHTML = contributor(friend,page === 'look');
    else {
        const member = user ? '<section class="panel"><h2>Welcome, ' + escapeText(user.username) + '</h2><div class="links"><a href="#cart">View Cart</a><a href="#logout">Log Out</a></div></section>' : authForm();
        const picks = page === 'looks' ? blogFeed : guestPosts.slice(0,2);
        app.innerHTML = render('home',{
            spotlight, artist, bloggers:guestPosts.slice(0,10),
            featured:picks.map(post => ({...post,summary:post.summary || 'Guest pick'})),
            categories,shortcuts,member
        });
        const target = {looks:'.pair'}[page];
        if (typeof target === 'string') app.querySelector(target).parentElement.scrollIntoView();
    }
    if (!loading && !products.length) app.insertAdjacentHTML('afterbegin','<p>Catalog unavailable. <button id="reload">Retry</button></p>');
}

document.addEventListener('submit',async event => {
    const form = event.target;
    if (form.method === 'dialog') return;
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (form.id !== 'signin') {
        const params = form.id === 'search' ? {q:data.query} : data;
        location.hash = 'catalog?' + new URLSearchParams(params);
        return;
    }
    const signup = 'confirmPassword' in data;
    if (signup && data.password !== data.confirmPassword) return notice('Passwords must match.');
    const button = form.querySelector('button');
    button.disabled = true;
    try {
        const {username,password} = data;
        if (signup) await api.post('/register',{...data,role:'USER'});
        const response = await api.post('/login',{username,password});
        session({username,token:response.data.token,userId:response.data.user.id,role:response.data.user.authorities?.find(a => a.name === 'ROLE_ADMIN')?.name ?? response.data.user.authorities?.[0]?.name});
        if (data.remember) localStorage.setItem('remembered',username);
        else localStorage.removeItem('remembered');
        if (location.hash !== returnPage) location.hash = returnPage;
        else route();
        updateCart();
    } catch (error) {
        notice(signup ? 'Could not complete signup. Try signing in or choose another username.' : 'Login failed. Check your username and password.');
    } finally { button.disabled = false; }
});

app.addEventListener('click',event => {
    if (event.target.closest('.music a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        history.replaceState(null, '', '#home');
        location.reload();
        return;
    }
    if (location.hash === '#home' && event.target.closest('a[href="#home"]')) window.scrollTo(0,0);
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id === 'clear') updateCart('delete');
    if (button.id === 'retry') updateCart();
    if (button.id === 'reload') location.reload();
    if (button.dataset.add) updateCart('post','/products/' + button.dataset.add,{});
    if (button.dataset.photo) {
        const p = products.find(p => p.productId === Number(button.dataset.photo));
        if (!p) return;
        const dialog = document.querySelector('#detail');
        dialog.querySelector('div').innerHTML = '<h1>' + escapeText(p.name) + '</h1><img alt="" src="' +
            escapeText(asset(p.imageUrl)) + '"><p>' + escapeText(p.description) + '</p>';
        dialog.showModal();
    }
});
app.addEventListener('change',event => {
    const input = event.target;
    if (input.id === 'category-jump' && input.value) {
        const group = document.getElementById(input.value);
        group.open = true;
        input.selectedIndex = 0;
        group.querySelector('summary').focus({preventScroll:true});
        group.scrollIntoView({block:'start'});
        return;
    }
    if (input.dataset.quantity) {
        if (!input.checkValidity() || !input.value) return route();
        updateCart('put','/products/' + input.dataset.quantity,{quantity:Number(input.value)});
    }
    if (input.closest('#filter') && input.tagName === 'SELECT') input.form.requestSubmit();
});
document.addEventListener('error',event => {
    const image = event.target;
    if (image instanceof HTMLImageElement && !image.src.endsWith('/no-image.jpg')) image.src = asset('no-image.jpg');
},true);
// Refresh the catalogue when Back restores a cached admin session.
window.addEventListener('pageshow', event => {
    if (event.persisted && isAdmin()) location.reload();
});
window.addEventListener('hashchange',() => {
    window.scrollTo(0,0);
    route();
});
route();
if (user) updateCart();
Promise.allSettled([api.get('/products'),api.get('/categories')]).then(([items,groups]) => {
    products = items.value?.data || [];
    categories = groups.value?.data || [];
    const bag = document.querySelector('#bag');
    for (const category of categories) {
        const link = document.createElement('a');
        link.href = '#catalog?cat=' + encodeURIComponent(category.categoryId);
        link.textContent = category.name;
        bag.before(link);
    }
    loading = false;
    const form = document.querySelector('#signin');
    route();
    if (form && !user) document.querySelector('#signin')?.replaceWith(form);
});
