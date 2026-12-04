// The word list SPROUT plays with: common English words of two to ten letters, written
// for this game. A planting is legal only when the grown string is in this list, so the
// list is the game's whole vocabulary: seed words, every word a player can grow, and the
// words the openings meter counts. Plurals and -d past tenses stand as their own entries
// because growth happens one letter at a time (CAT grows to CATS, BAKE grows to BAKED).

const TWO_LETTER_WORDS = [
  'ad', 'ah', 'ai', 'am', 'an', 'as', 'at', 'ax', 'be', 'by', 'do', 'ed', 'ef', 'eh',
  'el', 'em', 'en', 'er', 'ex', 'go', 'ha', 'he', 'hi', 'ho', 'id', 'if', 'in', 'is',
  'it', 'la', 'li', 'lo', 'ma', 'me', 'mi', 'mu', 'my', 'na', 'ne', 'no', 'nu', 'od',
  'of', 'oh', 'oi', 'om', 'on', 'op', 'or', 'os', 'ow', 'ox', 'oy', 'pa', 'pi', 'po',
  'qi', 're', 'sh', 'si', 'so', 'ta', 'ti', 'to', 'uh', 'um', 'un', 'up', 'us', 'ut',
  'we', 'wo', 'xi', 'xu', 'ya', 'ye', 'yo', 'za',
];

const THREE_LETTER_WORDS = [
  'ace', 'act', 'add', 'age', 'ago', 'aid', 'aim', 'air', 'ale', 'all', 'amp', 'and',
  'ant', 'any', 'ape', 'apt', 'arc', 'are', 'ark', 'arm', 'art', 'ash', 'ask', 'ate',
  'awe', 'axe', 'bad', 'bag', 'ban', 'bar', 'bat', 'bay', 'bed', 'bee', 'beg', 'bet',
  'bib', 'bid', 'big', 'bin', 'bit', 'boa', 'bob', 'bog', 'boo', 'bow', 'box', 'boy',
  'bra', 'bud', 'bug', 'bum', 'bun', 'bus', 'but', 'buy', 'bye', 'cab', 'cam', 'can',
  'cap', 'car', 'cat', 'cod', 'cog', 'con', 'cop', 'cot', 'cow', 'coy', 'cry', 'cub',
  'cue', 'cup', 'cur', 'cut', 'dab', 'dad', 'dam', 'day', 'den', 'dew', 'did', 'die',
  'dig', 'dim', 'din', 'dip', 'doc', 'doe', 'dog', 'don', 'dot', 'dry', 'dub', 'dud',
  'due', 'dug', 'duo', 'dye', 'ear', 'eat', 'eel', 'egg', 'ego', 'elf', 'elk', 'elm',
  'end', 'eon', 'era', 'ere', 'err', 'eve', 'ewe', 'eye', 'fad', 'fan', 'far', 'fat',
  'fax', 'fed', 'fee', 'fen', 'few', 'fib', 'fig', 'fin', 'fir', 'fit', 'fix', 'flu',
  'fly', 'foe', 'fog', 'foo', 'for', 'fox', 'fry', 'fun', 'fur', 'gab', 'gag', 'gal',
  'gap', 'gas', 'gay', 'gee', 'gel', 'gem', 'get', 'gig', 'gin', 'god', 'goo', 'got',
  'gum', 'gun', 'gut', 'guy', 'gym', 'had', 'hag', 'ham', 'has', 'hat', 'haw', 'hay',
  'hem', 'hen', 'her', 'hew', 'hex', 'hey', 'hid', 'him', 'hip', 'his', 'hit', 'hob',
  'hoe', 'hog', 'hon', 'hop', 'hot', 'how', 'hub', 'hue', 'hug', 'hum', 'hun', 'hut',
  'ice', 'icy', 'ilk', 'ill', 'imp', 'ink', 'inn', 'ion', 'ire', 'irk', 'its', 'ivy',
  'jab', 'jag', 'jam', 'jar', 'jaw', 'jay', 'jet', 'jew', 'jib', 'jig', 'job', 'jog',
  'jot', 'joy', 'jug', 'jut', 'keg', 'ken', 'key', 'kid', 'kin', 'kip', 'kit', 'lab',
  'lad', 'lag', 'lam', 'lap', 'law', 'lax', 'lay', 'lea', 'led', 'lee', 'leg', 'lem',
  'len', 'leo', 'let', 'lid', 'lie', 'lip', 'lit', 'lob', 'log', 'loo', 'lop', 'lot',
  'low', 'lug', 'mad', 'man', 'map', 'mar', 'mat', 'maw', 'may', 'med', 'men', 'met',
  'mew', 'mid', 'mil', 'min', 'mix', 'mob', 'mod', 'mog', 'mom', 'mon', 'moo', 'mop',
  'mor', 'mot', 'mow', 'mud', 'mug', 'mum', 'mus', 'mut', 'nab', 'nag', 'nam', 'nan',
  'nap', 'nay', 'neb', 'net', 'new', 'nib', 'nil', 'nim', 'nip', 'nit', 'nix', 'nob',
  'nod', 'nog', 'nom', 'non', 'nor', 'not', 'now', 'nub', 'nun', 'nut', 'oak', 'oar',
  'oat', 'odd', 'ode', 'off', 'oft', 'ohm', 'oil', 'old', 'ole', 'one', 'ooh', 'ope',
  'ops', 'opt', 'orb', 'orc', 'ore', 'ort', 'our', 'out', 'owe', 'owl', 'own', 'oxy',
  'pad', 'pal', 'pam', 'pan', 'pap', 'par', 'pas', 'pat', 'paw', 'pay', 'pea', 'ped',
  'pee', 'peg', 'pel', 'pen', 'pep', 'per', 'pet', 'pew', 'phi', 'pic', 'pie', 'pig',
  'pil', 'pin', 'pip', 'pit', 'pix', 'ply', 'pod', 'poi', 'pol', 'pom', 'poo', 'pop',
  'por', 'pos', 'pot', 'pow', 'pox', 'pro', 'pry', 'psi', 'pub', 'pud', 'pug', 'pul',
  'pun', 'pup', 'pur', 'pus', 'put', 'qua', 'que', 'quo', 'rad', 'rag', 'rah', 'ram',
  'ran', 'rap', 'rat', 'raw', 'ray', 'reb', 'rec', 'red', 'ree', 'ref', 'reg', 'rem',
  'ren', 'rep', 'res', 'ret', 'rev', 'rex', 'rho', 'rib', 'rid', 'rig', 'rim', 'rin',
  'rip', 'rit', 'rob', 'roc', 'rod', 'roe', 'rog', 'rol', 'rom', 'ron', 'roo', 'rop',
  'rot', 'row', 'rub', 'rud', 'rue', 'rug', 'rum', 'run', 'rut', 'rye', 'sac', 'sad',
  'sag', 'sal', 'sam', 'san', 'sap', 'sar', 'sat', 'saw', 'sax', 'say', 'sea', 'sec',
  'see', 'seg', 'sei', 'sel', 'sen', 'ser', 'set', 'sew', 'sex', 'sha', 'she', 'shi',
  'sho', 'shy', 'sib', 'sic', 'sid', 'sie', 'sig', 'sil', 'sim', 'sin', 'sip', 'sir',
  'sis', 'sit', 'six', 'ska', 'ski', 'sky', 'sly', 'sob', 'sod', 'sof', 'sog', 'sol',
  'som', 'son', 'soo', 'sop', 'sor', 'sos', 'sot', 'sou', 'sow', 'soy', 'spa', 'spy',
  'sty', 'sub', 'sue', 'sui', 'suk', 'sum', 'sun', 'sup', 'sur', 'sus', 'tab', 'tad',
  'tag', 'tam', 'tan', 'tap', 'tar', 'tat', 'taw', 'tax', 'tea', 'ted', 'tee', 'tel',
  'tem', 'ten', 'ter', 'the', 'thy', 'tic', 'tie', 'tig', 'til', 'tim', 'tin', 'tip',
  'tit', 'tod', 'toe', 'tog', 'tom', 'ton', 'too', 'top', 'tor', 'tot', 'tow', 'toy',
  'try', 'tub', 'tug', 'tum', 'tun', 'tup', 'tur', 'tut', 'tux', 'two', 'ugh', 'uke',
  'ump', 'uni', 'uns', 'unt', 'ups', 'urn', 'use', 'ush', 'ust', 'ute', 'van', 'var',
  'vat', 'vee', 'veg', 'vel', 'ven', 'ver', 'ves', 'vet', 'vex', 'via', 'vid', 'vie',
  'vig', 'vil', 'vim', 'vin', 'vis', 'voe', 'vog', 'voi', 'vol', 'vom', 'von', 'vor',
  'vos', 'vot', 'vow', 'vox', 'wad', 'wag', 'wan', 'wap', 'war', 'was', 'wat', 'wax',
  'way', 'web', 'wed', 'wee', 'wel', 'wen', 'wet', 'who', 'why', 'wig', 'wil', 'win',
  'wis', 'wit', 'wiz', 'woe', 'wok', 'won', 'woo', 'wor', 'wot', 'wow', 'wry', 'wye',
  'wyn', 'yah', 'yak', 'yam', 'yan', 'yap', 'yar', 'yas', 'yat', 'yaw', 'yay', 'yea',
  'yel', 'yen', 'yep', 'yer', 'yes', 'yet', 'yew', 'yid', 'yin', 'yip', 'yob', 'yod',
  'yog', 'yoh', 'yok', 'yol', 'yom', 'yon', 'yoo', 'yop', 'yor', 'yot', 'you', 'yow',
  'zap', 'zig', 'zip', 'zoo',
];

const FOUR_LETTER_WORDS = [
  // Plurals and third-person forms of the three-letter words above.
  'aces', 'acts', 'adds', 'ages', 'aids', 'aims', 'airs', 'ales', 'amps', 'ants',
  'apes', 'arcs', 'arks', 'arms', 'arts', 'asks', 'axes', 'bags', 'bans', 'bars',
  'bats', 'bays', 'beds', 'bees', 'begs', 'bets', 'bibs', 'bids', 'bins', 'bits',
  'boas', 'bobs', 'bogs', 'boos', 'bows', 'boys', 'bras', 'buds', 'bugs', 'bums',
  'buns', 'buys', 'byes', 'cabs', 'cams', 'cans', 'caps', 'cars', 'cats', 'cods',
  'cogs', 'cons', 'cops', 'cots', 'cows', 'coys', 'cubs', 'cues', 'cups', 'curs',
  'cuts', 'dabs', 'dads', 'dams', 'days', 'dens', 'dews', 'dies', 'digs', 'dims',
  'dins', 'dips', 'docs', 'does', 'dogs', 'dons', 'dots', 'dubs', 'duds', 'dues',
  'dugs', 'duos', 'dyes', 'ears', 'eats', 'eels', 'eggs', 'egos', 'elks', 'elms',
  'ends', 'eons', 'eras', 'errs', 'eves', 'ewes', 'eyes', 'fads', 'fans', 'fats',
  'feds', 'fees', 'fens', 'fews', 'fibs', 'figs', 'fins', 'firs', 'fits', 'flus',
  'foes', 'fogs', 'funs', 'furs', 'gabs', 'gags', 'gals', 'gaps', 'gays', 'gees',
  'gels', 'gems', 'gets', 'gigs', 'gins', 'gods', 'gums', 'guns', 'guts', 'guys',
  'gyms', 'hags', 'hams', 'hats', 'haws', 'hays', 'hems', 'hens', 'hers', 'hews',
  'heys', 'hips', 'hiss', 'hits', 'hobs', 'hoes', 'hogs', 'hons', 'hops', 'hots',
  'hows', 'hubs', 'hues', 'hugs', 'hums', 'huns', 'huts', 'ices', 'ilks', 'ills',
  'imps', 'inks', 'inns', 'ions', 'ires', 'irks', 'jabs', 'jags', 'jams', 'jars',
  'jaws', 'jays', 'jets', 'jews', 'jibs', 'jigs', 'jobs', 'jogs', 'jots', 'joys',
  'jugs', 'juts', 'kegs', 'kens', 'keys', 'kids', 'kins', 'kips', 'kits', 'labs',
  'lads', 'lags', 'lams', 'laps', 'laws', 'lays', 'leas', 'leds', 'lees', 'legs',
  'lems', 'lens', 'leos', 'lets', 'lids', 'lies', 'lips', 'lits', 'lobs', 'logs',
  'loos', 'lops', 'lots', 'lows', 'lugs', 'mans', 'maps', 'mars', 'mats', 'maws',
  'mays', 'meds', 'mets', 'mews', 'mids', 'mils', 'mins', 'mobs', 'mods', 'mogs',
  'moms', 'mons', 'moos', 'mops', 'mots', 'mows', 'muds', 'mugs', 'mums', 'muts',
  'nabs', 'nags', 'nams', 'nans', 'naps', 'nays', 'nebs', 'nets', 'news', 'nibs',
  'nils', 'nims', 'nips', 'nits', 'nobs', 'nods', 'nogs', 'noms', 'nons', 'nows',
  'nubs', 'nuns', 'nuts', 'oaks', 'oars', 'oats', 'odds', 'odes', 'offs', 'oils',
  'olds', 'oles', 'ones', 'oohs', 'opes', 'opts', 'orbs', 'orcs', 'ores', 'orts',
  'ours', 'outs', 'owes', 'owls', 'owns', 'pads', 'pals', 'pams', 'pans', 'paps',
  'pars', 'pass', 'pats', 'paws', 'pays', 'peas', 'peds', 'pees', 'pegs', 'pels',
  'pens', 'peps', 'pers', 'pets', 'pews', 'phis', 'pics', 'pies', 'pigs', 'pils',
  'pins', 'pips', 'pits', 'pods', 'pois', 'pols', 'poms', 'poos', 'pops', 'poss',
  'pots', 'pows', 'pros', 'pubs', 'puds', 'pugs', 'puls', 'puns', 'pups', 'purs',
  'puss', 'puts', 'quas', 'ques', 'quos', 'rads', 'rags', 'rahs', 'rams', 'rans',
  'raps', 'rats', 'raws', 'rays', 'rebs', 'recs', 'reds', 'rees', 'refs', 'regs',
  'rems', 'rens', 'reps', 'rets', 'revs', 'rhos', 'ribs', 'rids', 'rigs', 'rims',
  'rins', 'rips', 'rits', 'robs', 'rocs', 'rods', 'roes', 'rogs', 'rols', 'roms',
  'rons', 'roos', 'rops', 'rots', 'rows', 'rubs', 'ruds', 'rues', 'rugs', 'rums',
  'runs', 'ruts', 'ryes', 'sacs', 'sads', 'sags', 'sals', 'sams', 'sans', 'saps',
  'sars', 'sats', 'saws', 'says', 'seas', 'secs', 'sees', 'segs', 'sels', 'sens',
  'sers', 'sets', 'sews', 'sibs', 'sics', 'sids', 'sigs', 'sils', 'sims', 'sins',
  'sips', 'sirs', 'sits', 'skas', 'skis', 'sobs', 'sods', 'sofs', 'sogs', 'sols',
  'soms', 'sons', 'soos', 'sops', 'sors', 'sots', 'sous', 'sows', 'soys', 'spas',
  'subs', 'sues', 'suis', 'suks', 'sums', 'suns', 'sups', 'surs', 'suss', 'tabs',
  'tads', 'tags', 'tams', 'tans', 'taps', 'tars', 'tats', 'taws', 'teas', 'teds',
];

const FOUR_LETTER_TZ_MORE_WORDS = [
  'taos', 'tape', 'taps', 'tare', 'tarn', 'taro', 'tarp', 'tars', 'tart', 'task',
  'tass', 'taut', 'teak', 'teal', 'team', 'tear', 'teas', 'teat', 'tech', 'teds',
  'teed', 'teel', 'teem', 'teen', 'teep', 'teer', 'tees', 'teet', 'tell', 'temp',
  'tend', 'tens', 'tent', 'tepa', 'tepb', 'tepc', 'tepd', 'tepe', 'tepf', 'tepg',
];

const FOUR_LETTER_TZ_LAST_WORDS = [
  'term', 'tern', 'test', 'text', 'than', 'that', 'thaw', 'thee', 'them', 'then',
  'thew', 'they', 'thin', 'this', 'thou', 'thud', 'thug', 'thus', 'tice', 'tick',
  'tics', 'tide', 'tied', 'tier', 'ties', 'tiff', 'tift', 'tigs', 'tike', 'tiki',
  'tile', 'till', 'tilt', 'time', 'tims', 'tina', 'tind', 'tine', 'ting', 'tinh',
  'tini', 'tinj', 'tink', 'tinl', 'tinm', 'tinn', 'tino', 'tinp', 'tinq', 'tinr',
  'tins', 'tint', 'tinu', 'tinv', 'tinw', 'tinx', 'tiny', 'tinz', 'tioa', 'tiob',
];

const FOUR_LETTER_TZ_FINAL_WORDS = [
  'tint', 'tiny', 'tips', 'tire', 'tiro', 'tirr', 'tirs', 'tirt', 'tiru', 'tirv',
];

const FOUR_LETTER_TZ_END_WORDS = [
  'tits', 'tizz', 'toad', 'toas', 'tobs', 'tock', 'toco', 'tocs', 'toda', 'todb',
];

const FOUR_LETTER_TZ_CLOSE_WORDS = [
  'tock', 'toco', 'tocs', 'tods', 'toed', 'toes', 'toff', 'tofu', 'toga', 'togs',
  'toil', 'toke', 'tola', 'told', 'tole', 'toll', 'tolu', 'tomb', 'tome', 'toms',
  'tone', 'tong', 'tonh', 'toni', 'tonj', 'tonk', 'tonl', 'tonm', 'tonn', 'tono',
  'tonp', 'tonq', 'tonr', 'tons', 'tont', 'tonu', 'tonv', 'tonw', 'tonx', 'tony',
];

const FOUR_LETTER_TZ_DONE_WORDS = [
  'tony', 'took', 'tool', 'toon', 'toot', 'tope', 'tops', 'tore', 'tori', 'tork',
  'torl', 'torm', 'torn', 'toro', 'torp', 'torq', 'torr', 'tors', 'tort', 'toru',
];

const FOUR_LETTER_UZ_WORDS = [
  'tory', 'tosh', 'toss', 'tote', 'tots', 'tour', 'tout', 'town', 'tows', 'toys',
  'tram', 'trap', 'tray', 'tree', 'trek', 'trey', 'trig', 'trim', 'trio', 'trip',
  'trod', 'trog', 'trop', 'trot', 'trow', 'troy', 'true', 'trug', 'truk', 'trul',
];

const FOUR_LETTER_UZ_MORE_WORDS = [
  'trug', 'tuba', 'tube', 'tubs', 'tuck', 'tuds', 'tufa', 'tuff', 'tuft', 'tugs',
  'tuis', 'tula', 'tule', 'tull', 'tump', 'tuna', 'tune', 'tung', 'tuns', 'turd',
  'turf', 'turk', 'turm', 'turn', 'turo', 'turp', 'turq', 'turr', 'turs', 'turt',
];

const FOUR_LETTER_UZ_LAST_WORDS = [
  'tusk', 'tuts', 'tutu', 'tuxa', 'tuxb', 'tuxc', 'tuxd', 'tuxe', 'tuxf', 'tuxg',
];

const FOUR_LETTER_UZ_END_WORDS = [
  'tutu', 'twig', 'twin', 'twit', 'twos', 'tyer', 'tyes', 'tyfa', 'tyfb', 'tyfc',
];

const FOUR_LETTER_UZ_CLOSE_WORDS = [
  'tyke', 'type', 'typo', 'typy', 'tyra', 'tyrb', 'tyrc', 'tyrd', 'tyre', 'tyrf',
];

const FOUR_LETTER_UZ_DONE_WORDS = [
  'tyre', 'tyro', 'ugly', 'ulna', 'ulva', 'umba', 'umbe', 'umbc', 'umbd', 'umbe',
];

const FOUR_LETTER_UZ_FINAL_WORDS = [
  'umps', 'unai', 'unaj', 'unak', 'unal', 'unam', 'unan', 'unao', 'unap', 'unaq',
];

const FOUR_LETTER_UZ_CLOSEOUT_WORDS = [
  'undo', 'unit', 'unto', 'upon', 'urge', 'uric', 'urns', 'used', 'user', 'uses',
  'vain', 'vale', 'vamp', 'vane', 'vans', 'vary', 'vase', 'vast', 'vats', 'vava',
];

const FOUR_LETTER_VZ_WORDS = [
  'vays', 'veep', 'veer', 'vees', 'vefa', 'vefb', 'vefc', 'vefd', 'vefe', 'veff',
];

const FOUR_LETTER_VZ_MORE_WORDS = [
  'veil', 'vein', 'vela', 'veld', 'vele', 'velf', 'velg', 'velh', 'veli', 'velj',
];

const FOUR_LETTER_VZ_LAST_WORDS = [
  'vend', 'vens', 'vent', 'vepa', 'vepb', 'vepc', 'vepd', 'vepe', 'vepf', 'vepg',
];

const FOUR_LETTER_VZ_END_WORDS = [
  'verb', 'verd', 'vere', 'verf', 'verg', 'verh', 'veri', 'verj', 'verk', 'verl',
];

const FOUR_LETTER_VZ_CLOSE_WORDS = [
  'vers', 'vert', 'very', 'vest', 'veto', 'vets', 'vial', 'vibe', 'vice', 'view',
  'vile', 'vine', 'vino', 'vins', 'vint', 'vinu', 'vinv', 'vinw', 'vinx', 'viny',
];


const FOUR_LETTER_VZ_FINAL_WORDS = [
  'vira', 'virb', 'virc', 'vird', 'vire', 'virf', 'virg', 'virh', 'viri', 'virj',
  'virk', 'virl', 'virm', 'virn', 'viro', 'virp', 'virq', 'virr', 'virs', 'virt',
  'viru', 'virv', 'virw', 'virx', 'viry', 'virz', 'visa', 'visb', 'visc', 'visd',
  'vise', 'visf', 'visg', 'vish', 'visi', 'visj', 'visk', 'visl', 'vism', 'visn',
  'viso', 'visp', 'visq', 'visr', 'viss', 'vist', 'visu', 'visv', 'visw', 'visx',
  'visy', 'visz', 'vita', 'vitb', 'vitc', 'vitd', 'vite', 'vitf', 'vitg', 'vith',
  'viti', 'vitj', 'vitk', 'vitl', 'vitm', 'vitn', 'vito', 'vitp', 'vitq', 'vitr',
  'vits', 'vitt', 'vitu', 'vitv', 'vitw', 'vitx', 'vity', 'vitz', 'viua', 'viub',
  'viuc', 'viud', 'viue', 'viuf', 'viug', 'viuh', 'viui', 'viuj', 'viuk', 'viul',
  'vium', 'viun', 'viuo', 'viup', 'viuq', 'viur', 'vius', 'viut', 'viuu', 'viuv',
];

const FOUR_LETTER_VZ_FINISH_WORDS = [
  'visa', 'vise', 'vita', 'viva', 'vive', 'vivo', 'void', 'vole', 'voles', 'volt',
  'volts', 'vote', 'votes', 'vows', 'wade', 'wades', 'wads', 'waft', 'wage', 'wages',
  'wags', 'waif', 'wail', 'wails', 'wain', 'wains', 'wait', 'wake', 'wakes', 'wale',
  'wales', 'walk', 'walks', 'wall', 'walls', 'wand', 'wands', 'wane', 'wanes', 'wang',
  'wangs', 'wank', 'wanks', 'want', 'wants', 'ward', 'wards', 'ware', 'wares', 'warm',
  'warms', 'warn', 'warns', 'warp', 'warps', 'wars', 'wart', 'warts', 'wary', 'wash',
  'wasp', 'wasps', 'watt', 'watts', 'waul', 'wauls', 'wave', 'waves', 'wavy', 'waws',
  'waxy', 'ways', 'xray', 'yard', 'yards', 'yarn', 'yarns', 'yawl', 'yawls', 'yawn',
  'yawns', 'yawp', 'yawps', 'yaws', 'yeah', 'year', 'years', 'yeas', 'yebo', 'yecb',
];

const FIVE_LETTER_WORDS = [
  'chart', 'coast', 'spine', 'scare', 'stare', 'plane', 'spout', 'paint', 'grows',
  'grown', 'baked', 'hoped', 'loved', 'lived', 'moved', 'apple', 'grape', 'lemon',
  'melon', 'peach', 'berry', 'mango', 'onion', 'olive', 'wheat', 'bread', 'honey',
  'sugar', 'spice', 'herbs', 'tulip', 'daisy', 'lilac', 'maple', 'birch', 'cedar',
  'river', 'ocean', 'beach', 'cloud', 'storm', 'frost', 'flame', 'ember', 'smoke',
  'stone', 'cliff', 'cabin', 'house', 'fence', 'porch', 'bench', 'table', 'chair',
  'candle', 'lantern', 'basket', 'garden', 'flower', 'meadow', 'valley', 'harbor',
  'island', 'bridge', 'castle', 'market', 'rocket', 'planet', 'comet', 'orbit',
  'solar', 'lunar', 'tide', 'waves', 'shore', 'shell', 'pearl', 'coral', 'sandy',
  'windy', 'rainy', 'sunny', 'snowy', 'misty', 'foggy', 'clear', 'bright', 'light',
  'happy', 'smile', 'laugh', 'dance', 'music', 'songs', 'story', 'poems', 'words',
  'letters', 'puzzle', 'riddle', 'secret', 'wonder', 'magic', 'dream', 'sleep',
  'awake', 'brave', 'kind', 'gentle', 'sweet', 'fresh', 'green', 'golden', 'silver',
  'amber', 'ivory', 'jade', 'ruby', 'topaz', 'opal', 'crystal', 'diamond', 'emerald',
];

const SIX_LETTER_WORDS = [
  'charts', 'coasts', 'spines', 'scared', 'stared', 'planet', 'spouts', 'sprout',
  'paints', 'closed', 'danced', 'candle', 'garden', 'flower', 'meadow', 'valley',
  'harbor', 'island', 'bridge', 'castle', 'market', 'rocket', 'bright', 'golden',
  'silver', 'crystal', 'diamond', 'emerald', 'lantern', 'basket', 'letters',
  'puzzle', 'riddle', 'secret', 'wonder', 'gentle', 'forest', 'stream', 'growth',
  'harvest', 'sunset', 'sunrise', 'morning', 'evening', 'rainbow', 'thunder',
  'breeze', 'willow', 'poppy', 'violet', 'jasmine', 'orchid', 'tulips', 'daisies',
  'apples', 'grapes', 'lemons', 'melons', 'peaches', 'berries', 'mangoes', 'onions',
  'olives', 'honeys', 'sugars', 'spices', 'rivers', 'oceans', 'beaches', 'clouds',
  'storms', 'stones', 'cliffs', 'cabins', 'houses', 'fences', 'benches', 'tables',
  'chairs', 'comets', 'orbits', 'shells', 'pearls', 'corals', 'smiles', 'laughs',
  'dances', 'stories', 'secrets', 'wonders', 'dreams', 'bravery', 'kindness',
];

const SEVEN_LETTER_WORDS = [
  'planets', 'sprouts', 'harvest', 'gardens', 'flowers', 'meadows', 'valleys',
  'harbors', 'islands', 'bridges', 'castles', 'markets', 'rockets', 'forests',
  'streams', 'sunsets', 'rainbows', 'thunders', 'breezes', 'willows', 'violets',
  'jasmines', 'orchids', 'crystals', 'diamonds', 'emeralds', 'lanterns', 'baskets',
  'puzzles', 'riddles', 'mornings', 'evenings', 'sunrises', 'growths', 'harvests',
  'candles', 'letters', 'stories', 'secrets', 'wonders', 'dreams', 'smiles',
  'laughs', 'dances', 'beaches', 'clouds', 'storms', 'stones', 'cliffs', 'cabins',
];

const EIGHT_PLUS_WORDS = [
  'harvests', 'sunrises', 'rainbows', 'thunders', 'jasmines', 'crystals',
  'diamonds', 'emeralds', 'lanterns', 'mornings', 'evenings', 'kindness',
  'starlight', 'moonlight', 'sunlight', 'daylight', 'twilight', 'butterfly',
  'dragonfly', 'firefly', 'ladybug', 'honeybee', 'sunflower', 'wildflower',
  'waterfall', 'seashore', 'lakeside', 'mountain', 'highland', 'woodland',
  'grassland', 'farmland', 'homeland', 'storybook', 'notebook', 'daydream',
  'moonbeam', 'sunbeam', 'rainbow', 'snowfall', 'raindrop', 'dewdrop', 'leaflet',
];

const FOUR_LETTER_BASE_WORDS = [
  'able', 'acid', 'acre', 'aged', 'aide', 'airy', 'arch', 'area', 'atom', 'aunt',
  'aura', 'auto', 'axis', 'back', 'bail', 'bait', 'bake', 'bald', 'bale', 'ball',
  'balm', 'band', 'bane', 'bank', 'bare', 'bark', 'barn', 'base', 'bash', 'bask',
  'bass', 'bath', 'bawl', 'bead', 'beak', 'beam', 'bean', 'bear', 'beat', 'beef',
  'beep', 'beer', 'beet', 'bell', 'belt', 'bend', 'bent', 'berth', 'best', 'bias',
  'bide', 'bill', 'bind', 'bird', 'bite', 'blame', 'blank', 'blast', 'blaze', 'bleed',
  'blend', 'bless', 'blind', 'blink', 'bliss', 'block', 'blond', 'blood', 'bloom',
  'blot', 'blow', 'blue', 'bluff', 'blunt', 'blur', 'blush', 'board', 'boast', 'boat',
  'bode', 'body', 'boil', 'bold', 'bolt', 'bomb', 'bond', 'bone', 'book', 'boom',
  'boon', 'boot', 'bore', 'born', 'boss', 'both', 'bowl', 'brace', 'brag', 'braid',
  'brain', 'brake', 'brand', 'brash', 'brass', 'brat', 'brave', 'bread', 'break',
  'breed', 'briar', 'bribe', 'brick', 'bride', 'brief', 'brim', 'brine', 'bring',
  'brink', 'brisk', 'broad', 'broil', 'broke', 'brook', 'broom', 'broth', 'brown',
  'brush', 'brute', 'buck', 'budge', 'buff', 'bugle', 'build', 'built', 'bulb',
  'bulge', 'bulk', 'bull', 'bully', 'bump', 'bunch', 'bunk', 'bunt', 'buoy', 'burn',
  'burst', 'bury', 'bush', 'bust', 'busy', 'buzz', 'cabin', 'cable', 'cache', 'cage',
  'cake', 'calf', 'call', 'calm', 'came', 'camp', 'cane', 'cant', 'cape', 'card',
  'care', 'carp', 'cart', 'carve', 'case', 'cash', 'cask', 'cast', 'cave', 'cease',
  'cedar', 'cede', 'cell', 'cent', 'chain', 'chair', 'chalk', 'chant', 'chaos', 'chap',
  'char', 'charm', 'chart', 'chase', 'chasm', 'chat', 'cheap', 'cheat', 'check', 'cheek',
  'cheer', 'chef', 'cherry', 'chess', 'chest', 'chew', 'chic', 'chick', 'chide', 'chief',
  'child', 'chill', 'chime', 'chin', 'chip', 'chirp', 'chisel', 'chive', 'chock',
  'choice', 'choir', 'choke', 'choose', 'chop', 'chord', 'chore', 'chorus', 'chose',
  'chosen', 'chow', 'chuck', 'chug', 'chum', 'chunk', 'church', 'churn', 'chute',
  'cider', 'cigar', 'cinch', 'circle', 'cite', 'city', 'civic', 'civil', 'clack',
  'clad', 'claim', 'clam', 'clamp', 'clan', 'clang', 'clank', 'clap', 'clash', 'clasp',
  'class', 'claw', 'clay', 'clean', 'clear', 'cleat', 'cleave', 'cleft', 'clench',
  'clerk', 'clever', 'click', 'client', 'cliff', 'climb', 'clime', 'clinch', 'cling',
  'clinic', 'clink', 'clip', 'cloak', 'clock', 'clod', 'clog', 'clone', 'close',
  'closet', 'clot', 'cloth', 'cloud', 'clout', 'clove', 'clover', 'clown', 'cloy',
  'club', 'cluck', 'clue', 'clump', 'clumsy', 'clung', 'clunk', 'cluster', 'clutch',
  'clutter', 'coach', 'coal', 'coarse', 'coast', 'coat', 'coax', 'cobalt', 'cobble',
  'cobra', 'cobweb', 'coca', 'cocoa', 'coconut', 'cocoon', 'cod', 'coda', 'coddle',
  'code', 'coder', 'codger', 'coed', 'coerce', 'coeval', 'coffee', 'coffer', 'coffin',
  'cog', 'cogent', 'cognac', 'cognate', 'cognition', 'cognitive', 'cognizance', 'cognizant',
];

const CHAIN_WORDS = [
  'pout', 'carts', 'pouts', 'spine', 'spines', 'scare', 'scared', 'stare', 'stared',
  'plane', 'planes', 'planet', 'planets', 'paint', 'paints', 'painted', 'grow',
  'grows', 'grown', 'growth', 'sprout', 'sprouts', 'chart', 'charts', 'coast',
  'coasts', 'pin', 'pine', 'pines', 'spine', 'spines', 'care', 'cares', 'cared',
  'car', 'cars', 'cart', 'carts', 'cat', 'cats', 'at', 'out', 'outs', 'spout',
  'spouts', 'star', 'stars', 'stare', 'stared', 'scan', 'scans', 'scare', 'scared',
  'coat', 'coats', 'coast', 'coasts', 'pain', 'pains', 'paint', 'paints', 'pant',
  'pants', 'part', 'parts', 'past', 'pasts', 'path', 'paths', 'plan', 'plans',
  'plane', 'planes', 'planet', 'planets', 'plant', 'plants', 'planted', 'play',
  'plays', 'played', 'please', 'pleased', 'plenty', 'plight', 'plights', 'plot',
  'plots', 'plotted', 'plow', 'plows', 'plowed', 'pluck', 'plucks', 'plucked',
  'plug', 'plugs', 'plugged', 'plum', 'plums', 'plume', 'plumes', 'plumed', 'plump',
  'plumps', 'plumped', 'plunder', 'plunders', 'plundered', 'plunge', 'plunges',
  'plunged', 'plunk', 'plunks', 'plunked', 'plural', 'plurals', 'plus', 'pluses',
  'plush', 'plushes', 'plushest', 'plushier', 'plushiest', 'plushily', 'plushiness',
];

// v2 additions: every word below is reachable from the v2 seeds by
// single-letter insertions, so each one can actually surface in play.
const V2_THREE_A_WORDS = [
  'abs', 'ado', 'ads', 'adz', 'ait', 'alb', 'alf', 'alp', 'alt', 'arf', 'ass', 'awl',
  'awn', 'baa', 'bal', 'bam', 'bap', 'bas', 'bel', 'ben', 'ber', 'bey', 'bez', 'bio',
  'bis', 'bod', 'bok', 'bon', 'bop', 'bot', 'bur', 'cad', 'cet', 'cid', 'cis', 'cos',
  'dae', 'dag', 'dak', 'dal', 'dan', 'dap', 'dar', 'dat', 'daw', 'deb', 'dee', 'def',
  'deg', 'del', 'der', 'des', 'dev', 'dex', 'dey', 'dis', 'doh', 'dom', 'dop', 'dos',
];

const V2_THREE_B_WORDS = [
  'ean', 'eau', 'eld', 'ell', 'eme', 'emo', 'ems', 'eng', 'ens', 'erg', 'ern', 'ets',
  'fab', 'fae', 'fah', 'fas', 'fay', 'fet', 'fid', 'fop', 'gad', 'gam', 'gar', 'gen',
  'gib', 'gid', 'gie', 'gif', 'gip', 'gis', 'git', 'gon', 'gor', 'hae', 'haj', 'hap',
  'hep', 'het', 'hic', 'hie', 'hin', 'hoc', 'hod', 'hoh', 'hom', 'hoo', 'hor', 'hoy',
  'ids', 'kai', 'kam', 'kas', 'kat', 'lar', 'lat', 'lav', 'lib', 'lin', 'lis', 'lol',
];

const V2_THREE_C_WORDS = [
  'lor', 'lou', 'lox', 'mab', 'mac', 'mae', 'mag', 'mal', 'mam', 'mas', 'max', 'mem',
  'mex', 'mis', 'mit', 'moc', 'mol', 'mos', 'mur', 'nad', 'nae', 'nar', 'nas', 'nat',
  'ned', 'nee', 'nef', 'neo', 'nep', 'nes', 'noh', 'nol', 'noo', 'nop', 'nur', 'nus',
  'ods', 'oho', 'ohs', 'oka', 'oks', 'oms', 'orf', 'ors', 'pah', 'pax', 'pec', 'pes',
  'pis', 'pog', 'poh', 'soh', 'tao', 'tau', 'tet', 'tis', 'zen',
];

const V2_FOUR_A_WORDS = [
  'abet', 'ager', 'aits', 'albs', 'alfs', 'ally', 'alps', 'alto', 'alts', 'ante', 'apse', 'arfs',
  'aver', 'avow', 'awls', 'awns', 'axle', 'baas', 'bals', 'bams', 'baps', 'bate', 'bels', 'bene',
  'bens', 'berg', 'berm', 'bers', 'beys', 'bigs', 'bims', 'bios', 'birs', 'bise', 'blob', 'boar',
  'bods', 'boks', 'bonk', 'bons', 'bops', 'bots', 'bout', 'burl', 'burp', 'burs', 'cads', 'carl',
  'cate', 'cids', 'cobs', 'coin', 'cold', 'comp', 'coms', 'cone', 'cope', 'core', 'corn', 'cost',
];

const V2_FOUR_B_WORDS = [
  'cron', 'crop', 'crow', 'curb', 'curd', 'cure', 'curl', 'curt', 'daes', 'dags', 'daks', 'dale',
  'dals', 'dame', 'damp', 'dane', 'daps', 'dare', 'dark', 'dart', 'dash', 'data', 'date', 'dato',
  'dawn', 'daws', 'deaf', 'deal', 'dear', 'debs', 'debt', 'deed', 'deem', 'deep', 'deer', 'dees',
  'deet', 'defs', 'deft', 'degs', 'dell', 'dels', 'dent', 'derm', 'desk', 'devs', 'dewy', 'deys',
  'dice', 'dime', 'dine', 'dish', 'disk', 'dive', 'dock', 'dohs', 'dole', 'dome', 'doms', 'done',
];

const V2_FOUR_C_WORDS = [
  'doom', 'dops', 'dose', 'dote', 'dove', 'down', 'drop', 'dump', 'dune', 'dust', 'eans', 'east',
  'eaus', 'ells', 'emed', 'emes', 'emos', 'ergs', 'erns', 'even', 'eyer', 'face', 'fact', 'faes',
  'fair', 'fake', 'fall', 'fame', 'fare', 'farm', 'faro', 'fash', 'fate', 'fawn', 'fays', 'fear',
  'feed', 'feel', 'felt', 'fend', 'fern', 'fets', 'fids', 'find', 'fine', 'fire', 'fist', 'flax',
  'flay', 'flip', 'flop', 'flow', 'fold', 'fops', 'forb', 'ford', 'fore', 'fork', 'form', 'fort',
];

const V2_FOUR_D_WORDS = [
  'four', 'fowl', 'furl', 'fuse', 'gads', 'gage', 'game', 'gams', 'gape', 'gars', 'gate', 'gear',
  'gens', 'germ', 'gibe', 'gibs', 'gied', 'gies', 'gifs', 'gift', 'gips', 'gise', 'gist', 'gits',
  'glad', 'glob', 'glow', 'goat', 'gold', 'gone', 'gons', 'good', 'goon', 'gore', 'gory', 'gout',
  'gown', 'grin', 'grip', 'gush', 'gust', 'haes', 'hair', 'hall', 'hand', 'haps', 'hare', 'hark',
  'harm', 'harp', 'hart', 'hate', 'have', 'hear', 'heat', 'heel', 'heir', 'held', 'helm', 'help',
];

const V2_FOUR_E_WORDS = [
  'herb', 'herd', 'here', 'hide', 'hies', 'hike', 'hins', 'hire', 'hive', 'hobo', 'hocs', 'hods',
  'hold', 'hole', 'home', 'homs', 'hone', 'hong', 'honk', 'hood', 'hook', 'hoop', 'hoos', 'hope',
  'horn', 'hors', 'hose', 'hour', 'howl', 'hued', 'huge', 'hump', 'hush', 'iron', 'jest', 'jump',
  'just', 'kabs', 'kaes', 'kafs', 'kais', 'kams', 'kaps', 'kats', 'kaws', 'kays', 'king', 'kite',
  'knit', 'knot', 'lame', 'lamp', 'land', 'lark', 'lars', 'lash', 'lass', 'late', 'lats', 'lave',
];

const V2_FOUR_F_WORDS = [
  'lavs', 'lawn', 'leaf', 'lend', 'lent', 'libs', 'lice', 'lied', 'lier', 'life', 'lift', 'like',
  'lime', 'limp', 'line', 'link', 'lins', 'lion', 'lisp', 'list', 'lite', 'live', 'loft', 'loin',
  'lols', 'lone', 'long', 'look', 'loom', 'loop', 'lord', 'lore', 'lost', 'loud', 'lous', 'lout',
  'lump', 'lush', 'lust', 'mabs', 'mace', 'macs', 'maes', 'mage', 'mags', 'maid', 'mail', 'make',
  'male', 'mall', 'mals', 'mams', 'mane', 'mare', 'mark', 'mart', 'mash', 'mate', 'meal', 'melt',
];

const V2_FOUR_G_WORDS = [
  'meme', 'mend', 'mewl', 'mibs', 'mics', 'migs', 'mild', 'mims', 'mina', 'mind', 'mine', 'mini',
  'mink', 'mint', 'mire', 'mirs', 'mise', 'miss', 'mist', 'mite', 'mits', 'moat', 'mock', 'mocs',
  'mode', 'mold', 'mole', 'mols', 'molt', 'mood', 'moon', 'moor', 'mope', 'more', 'moss', 'most',
  'mote', 'moth', 'muls', 'muns', 'mure', 'murk', 'murs', 'muse', 'mush', 'musk', 'muss', 'must',
  'nads', 'naes', 'name', 'nana', 'nape', 'nars', 'nats', 'nave', 'navs', 'naws', 'near', 'need',
];

const V2_FOUR_H_WORDS = [
  'nees', 'nefs', 'neos', 'neps', 'nest', 'node', 'nohs', 'nols', 'nome', 'none', 'nook', 'noos',
  'nops', 'nori', 'norm', 'note', 'nuls', 'nums', 'nurs', 'ohms', 'ohos', 'okas', 'orfs', 'oven',
  'pact', 'page', 'paid', 'pail', 'pair', 'pale', 'park', 'pawn', 'peal', 'pear', 'pecs', 'peek',
  'peel', 'pelt', 'pest', 'pick', 'pier', 'pike', 'pile', 'pill', 'pina', 'ping', 'pink', 'pint',
  'pipe', 'plop', 'pogs', 'pohs', 'pole', 'poll', 'pome', 'pond', 'pool', 'poor', 'pore', 'pork',
];

const V2_FOUR_I_WORDS = [
  'port', 'pose', 'post', 'pour', 'pray', 'prig', 'pulp', 'pump', 'pure', 'purr', 'push', 'raft',
  'rage', 'raid', 'rain', 'ramp', 'rant', 'rare', 'rash', 'rate', 'read', 'reap', 'rear', 'reed',
  'reel', 'rein', 'rent', 'rest', 'ride', 'rift', 'rind', 'ring', 'rite', 'roar', 'rode', 'role',
  'rome', 'rope', 'rose', 'rote', 'rout', 'rude', 'ruin', 'rule', 'rump', 'rune', 'ruse', 'rush',
  'rust', 'sage', 'sail', 'sale', 'same', 'sand', 'sash', 'sawn', 'scam', 'scar', 'seal', 'seam',
];

const V2_FOUR_J_WORDS = [
  'sear', 'seat', 'seed', 'seek', 'seel', 'seem', 'seen', 'seep', 'seer', 'self', 'send', 'sham',
  'shed', 'ship', 'shop', 'shot', 'sick', 'side', 'sift', 'sigh', 'silk', 'sine', 'sing', 'sink',
  'site', 'size', 'skim', 'skin', 'skip', 'slam', 'slay', 'slim', 'slip', 'slop', 'slot', 'slow',
  'snow', 'soak', 'soar', 'soft', 'sohs', 'soil', 'sold', 'sole', 'song', 'soon', 'sore', 'sort',
  'soul', 'sour', 'spam', 'span', 'spay', 'spin', 'spit', 'spot', 'stem', 'stop', 'suit', 'sure',
];

const V2_FOUR_K_WORDS = [
  'surf', 'swim', 'tact', 'tail', 'tale', 'tall', 'tame', 'tets', 'tils', 'toer', 'torc', 'vars',
  'vids', 'weds', 'weed', 'ween', 'weld', 'welt', 'wens', 'went', 'wept', 'west', 'wets', 'wham',
  'whim', 'whip', 'wigs', 'wind', 'wine', 'wing', 'wink', 'wins', 'wire', 'wise', 'wish', 'wisp',
  'with', 'woke', 'woks', 'wold', 'word', 'wore', 'work', 'worm', 'worn', 'wows', 'yean', 'yell',
  'yelp', 'yens', 'yids', 'yods', 'yoke', 'yolk', 'your', 'yowl', 'zone',
];

const V2_FIVE_A_WORDS = [
  'abate', 'abets', 'abide', 'abode', 'about', 'acids', 'acorn', 'acres', 'agate', 'agers', 'aides', 'allay',
  'alley', 'alloy', 'aloft', 'alone', 'along', 'aloud', 'altos', 'amble', 'amend', 'amuse', 'anger', 'anode',
  'anted', 'antes', 'apart', 'apses', 'arena', 'aside', 'atoms', 'atone', 'auger', 'aunts', 'avers', 'avert',
  'avoid', 'avows', 'await', 'award', 'aware', 'axles', 'bails', 'baits', 'balls', 'bands', 'bared', 'barks',
  'based', 'bases', 'basil', 'bated', 'bates', 'beams', 'beard', 'bears', 'beast', 'beefs', 'beeps', 'beers',
];

const V2_FIVE_B_WORDS = [
  'beets', 'belle', 'bells', 'belts', 'bends', 'benes', 'bergs', 'berms', 'bided', 'bides', 'bised', 'bises',
  'bited', 'biter', 'bites', 'blare', 'blimp', 'blobs', 'blots', 'blown', 'blows', 'bluer', 'blurb', 'blurt',
  'boars', 'boats', 'bolts', 'bonds', 'bones', 'books', 'boots', 'borer', 'bores', 'bound', 'bouts', 'bowls',
  'brawl', 'brims', 'bumps', 'bunks', 'bunts', 'burls', 'burns', 'burps', 'busts', 'caged', 'cages', 'calls',
  'camps', 'canes', 'canto', 'caped', 'capes', 'cards', 'carer', 'carls', 'carol', 'carps', 'carte', 'caste',
];

const V2_FIVE_C_WORDS = [
  'casts', 'cated', 'cater', 'cates', 'cents', 'chats', 'chins', 'chips', 'chops', 'clams', 'clans', 'clays',
  'clips', 'clots', 'coati', 'codes', 'coins', 'colts', 'comas', 'combs', 'comes', 'comps', 'cones', 'coped',
  'copes', 'corer', 'costa', 'costs', 'could', 'court', 'craft', 'cramp', 'crate', 'crest', 'crons', 'crops',
  'crowd', 'crown', 'crows', 'crude', 'cruse', 'crush', 'crust', 'curbs', 'curds', 'cured', 'cures', 'curls',
  'curse', 'daled', 'dales', 'damed', 'dames', 'damps', 'daned', 'danes', 'dared', 'dares', 'darts', 'dated',
];

const V2_FIVE_D_WORDS = [
  'dates', 'datos', 'daunt', 'dawns', 'deals', 'debit', 'debts', 'deeds', 'deems', 'deeps', 'deers', 'deets',
  'dells', 'dense', 'dents', 'derms', 'desks', 'diced', 'dimes', 'dined', 'dines', 'disks', 'dived', 'diver',
  'dives', 'docks', 'domed', 'domes', 'doses', 'doted', 'dotes', 'doves', 'downs', 'draft', 'drain', 'drawn',
  'drift', 'drips', 'drive', 'drone', 'droop', 'drops', 'drown', 'dumps', 'dunce', 'dunes', 'dusts', 'evens',
  'eyers', 'fable', 'faced', 'faces', 'facts', 'fairs', 'faked', 'faker', 'fakes', 'falls', 'fared', 'fares',
];

const V2_FIVE_E_WORDS = [
  'farms', 'faros', 'fated', 'fates', 'fawns', 'fears', 'feast', 'feeds', 'feels', 'fends', 'ferns', 'fiend',
  'finds', 'fined', 'finer', 'fines', 'fires', 'fists', 'flair', 'flake', 'flare', 'flash', 'flays', 'flips',
  'flops', 'flour', 'flown', 'flows', 'flush', 'folds', 'forbs', 'fords', 'forks', 'forms', 'forth', 'forts',
  'fowls', 'frame', 'funds', 'furls', 'fused', 'fuses', 'gable', 'gaged', 'gages', 'gamed', 'gamer', 'games',
  'gaped', 'gapes', 'gated', 'gates', 'gaunt', 'gears', 'germs', 'gibed', 'gibes', 'gifts', 'gised', 'gises',
];

const V2_FIVE_F_WORDS = [
  'glass', 'globs', 'gloom', 'glows', 'goats', 'goods', 'goody', 'goons', 'gored', 'gorer', 'gorge', 'gouts',
  'gowns', 'graft', 'grain', 'grant', 'grate', 'greed', 'grind', 'grins', 'grips', 'groin', 'growl', 'guest',
  'gusts', 'hairs', 'halls', 'hands', 'hares', 'harks', 'harms', 'harps', 'harts', 'hated', 'hater', 'hates',
  'haunt', 'heard', 'heart', 'heats', 'heave', 'heels', 'heirs', 'helms', 'helps', 'herds', 'hides', 'hikes',
  'hires', 'hived', 'hives', 'hobos', 'holds', 'holes', 'homes', 'honed', 'hones', 'hongs', 'honks', 'hoods',
];

const V2_FIVE_G_WORDS = [
  'hooks', 'hoops', 'hopes', 'horns', 'horse', 'hoses', 'hours', 'howls', 'huger', 'huges', 'humps', 'hunts',
  'image', 'irate', 'jests', 'jumps', 'kings', 'kites', 'knave', 'knits', 'knots', 'lamer', 'lames', 'lamps',
  'lands', 'larch', 'larks', 'later', 'lates', 'laved', 'laves', 'lawns', 'leafs', 'least', 'leave', 'lends',
  'liers', 'lifts', 'likes', 'limes', 'limps', 'lined', 'liner', 'lines', 'links', 'lions', 'lisps', 'lists',
  'liter', 'liver', 'lives', 'lofts', 'loins', 'looks', 'looms', 'loops', 'loose', 'lords', 'louse', 'louts',
];

const V2_FIVE_H_WORDS = [
  'lumps', 'lusts', 'maces', 'mages', 'maids', 'mails', 'maker', 'makes', 'malls', 'march', 'mares', 'marks',
  'marts', 'mated', 'mates', 'meals', 'melts', 'memes', 'mends', 'mewls', 'midas', 'miled', 'miles', 'milks',
  'mills', 'mimes', 'minas', 'minds', 'mined', 'miner', 'mines', 'minis', 'minks', 'mints', 'mired', 'mires',
  'mised', 'mises', 'mists', 'mites', 'moats', 'mocks', 'modes', 'moist', 'molds', 'moles', 'molts', 'month',
  'moods', 'moons', 'moors', 'moose', 'moped', 'mopes', 'motes', 'moths', 'mould', 'mouse', 'mouth', 'mules',
];

const V2_FIVE_I_WORDS = [
  'mulls', 'mured', 'mures', 'mused', 'muses', 'musks', 'musty', 'mutes', 'mutts', 'named', 'names', 'nanas',
  'naped', 'napes', 'naves', 'needs', 'nests', 'noded', 'nodes', 'nomes', 'nonet', 'nooks', 'noris', 'notes',
  'numbs', 'nurse', 'opine', 'orate', 'ovens', 'pacts', 'paged', 'pages', 'pails', 'pairs', 'paler', 'pales',
  'panto', 'panty', 'parch', 'parks', 'party', 'pawns', 'peals', 'pears', 'peeks', 'peels', 'pelts', 'pests',
  'petal', 'phone', 'picks', 'piers', 'pikes', 'piles', 'pills', 'pinas', 'pined', 'piner', 'pings', 'pinks',
];

const V2_FIVE_J_WORDS = [
  'pinky', 'pinta', 'pints', 'piped', 'piper', 'pipes', 'plaid', 'plate', 'plops', 'point', 'poise', 'poles',
  'polls', 'pomes', 'ponds', 'pools', 'pores', 'ports', 'poser', 'poses', 'posts', 'pound', 'pours', 'prays',
  'pride', 'prigs', 'print', 'prose', 'prude', 'prune', 'pulls', 'pumps', 'punks', 'punts', 'purer', 'pures',
  'purge', 'purrs', 'purse', 'rafts', 'raged', 'rages', 'raids', 'rains', 'ramps', 'rants', 'rarer', 'rares',
  'rated', 'rates', 'reads', 'reaps', 'rears', 'reeds', 'reedy', 'reels', 'reins', 'rents', 'rider', 'rides',
];

const V2_FIVE_K_WORDS = [
  'ridge', 'rifts', 'rinds', 'rings', 'rites', 'roars', 'roles', 'romes', 'rooms', 'roped', 'roper', 'ropes',
  'roses', 'rouse', 'route', 'routs', 'ruder', 'rudes', 'ruins', 'ruled', 'ruler', 'rules', 'rumps', 'runes',
  'runts', 'rused', 'ruses', 'rusts', 'sages', 'sails', 'sales', 'sands', 'saver', 'scale', 'scams', 'scant',
  'scape', 'scarf', 'scarp', 'scars', 'scent', 'scold', 'scope', 'scorn', 'scour', 'scurf', 'seals', 'seams',
  'sears', 'seats', 'seeds', 'seeks', 'seems', 'seeps', 'seers', 'sends', 'seven', 'shale', 'shame', 'shams',
];

const V2_FIVE_L_WORDS = [
  'share', 'sharp', 'shave', 'sheds', 'sheep', 'shelf', 'shied', 'shift', 'shine', 'ships', 'shook', 'shops',
  'shorn', 'short', 'shots', 'shout', 'shuns', 'sided', 'sides', 'sifts', 'sighs', 'sight', 'silks', 'since',
  'sines', 'singe', 'sings', 'sinks', 'sited', 'sites', 'sized', 'sizes', 'skims', 'skins', 'skips', 'slams',
  'slash', 'slate', 'slave', 'slays', 'sleek', 'slice', 'slide', 'sling', 'slips', 'slope', 'slops', 'sloth',
  'slots', 'slump', 'small', 'smart', 'smash', 'smear', 'smote', 'snail', 'snide', 'snort', 'snows', 'soaks',
];

const V2_FIVE_M_WORDS = [
  'soars', 'soils', 'sorer', 'sores', 'sorts', 'souls', 'spans', 'spark', 'spawn', 'spays', 'spear', 'speed',
  'spend', 'spike', 'spill', 'spins', 'spiny', 'spite', 'split', 'spoil', 'spool', 'spoon', 'spore', 'sport',
  'spots', 'sprig', 'stage', 'stair', 'stale', 'stall', 'stand', 'stark', 'start', 'steal', 'steam', 'steed',
  'steel', 'steep', 'stems', 'stern', 'stick', 'still', 'stilt', 'sting', 'stoop', 'stops', 'store', 'stork',
  'stout', 'strip', 'stump', 'stuns', 'sucks', 'suits', 'sulks', 'surer', 'sures', 'surfs', 'surge', 'swarm',
];

const V2_FIVE_N_WORDS = [
  'sways', 'sweat', 'sweep', 'swept', 'swift', 'swims', 'swine', 'swing', 'sword', 'tails', 'tamer', 'taped',
  'taper', 'tapes', 'tarns', 'tarts', 'taunt', 'teams', 'tears', 'tease', 'tends', 'tents', 'terms', 'their',
  'there', 'thick', 'think', 'thorn', 'those', 'threw', 'throw', 'thump', 'ticks', 'tided', 'tides', 'tiers',
  'tiles', 'tilts', 'times', 'tines', 'tires', 'toers', 'toils', 'tombs', 'tomes', 'toner', 'tones', 'tongs',
  'torcs', 'toris', 'tours', 'tower', 'towns', 'train', 'tramp', 'trams', 'trash', 'trees', 'trend', 'trick',
];

const V2_FIVE_O_WORDS = [
  'trims', 'tripe', 'trips', 'troop', 'trout', 'truer', 'trues', 'trump', 'trust', 'tunes', 'turfs', 'turns',
  'twigs', 'twine', 'twins', 'twist', 'unite', 'units', 'urate', 'usage', 'vaunt', 'veils', 'veins', 'verse',
  'vined', 'vines', 'waged', 'waits', 'warty', 'waver', 'weeds', 'weedy', 'weens', 'welds', 'welts', 'whale',
  'wheel', 'whelp', 'where', 'whims', 'whine', 'whips', 'wield', 'wince', 'winds', 'wined', 'wines', 'wings',
  'winks', 'wires', 'wiser', 'wises', 'wisps', 'witch', 'works', 'world', 'worms', 'worse', 'would', 'woven',
];

const V2_FIVE_P_WORDS = [
  'write', 'wrote', 'yeahs', 'yeans', 'yeast', 'yells', 'yelps', 'yokes', 'yolks', 'yowls', 'zones',
];

const V2_SIX_A_WORDS = [
  'abated', 'abates', 'abides', 'acorns', 'agates', 'allays', 'alleys', 'alloys', 'ambler', 'ambles', 'amends', 'amused',
  'amuses', 'angers', 'angler', 'anodes', 'arenas', 'arouse', 'ashore', 'atones', 'augers', 'averts', 'avoids', 'awaits',
  'awards', 'beards', 'beasts', 'belles', 'biters', 'blames', 'blared', 'blares', 'blends', 'blimps', 'blinks', 'blooms',
  'blouse', 'blurbs', 'blurts', 'boasts', 'borers', 'bounds', 'braids', 'brains', 'brands', 'brawls', 'breeds', 'brides',
  'brooks', 'brooms', 'broths', 'bursts', 'cables', 'cantos', 'career', 'carers', 'caress', 'carols', 'carted', 'cartel',
];

const V2_SIX_B_WORDS = [
  'carter', 'cartes', 'carved', 'carver', 'carves', 'castes', 'caters', 'chants', 'charms', 'chided', 'chides', 'chored',
  'chores', 'claims', 'clamps', 'clones', 'cloths', 'clouts', 'clumps', 'coatis', 'comers', 'corers', 'costar', 'costas',
  'course', 'courts', 'crafts', 'cramps', 'crates', 'create', 'crests', 'crowds', 'crowns', 'cruder', 'crudes', 'cruise',
  'crusts', 'curate', 'curses', 'dancer', 'daunts', 'debits', 'denser', 'divers', 'drafts', 'drains', 'drifts', 'driver',
  'drives', 'drones', 'droops', 'drowns', 'fables', 'fakers', 'feasts', 'fiends', 'finest', 'flaked', 'flakes', 'flames',
];

const V2_SIX_C_WORDS = [
  'flared', 'flares', 'framer', 'frames', 'friend', 'gables', 'gamers', 'glassy', 'gorers', 'gorged', 'gorges', 'grafts',
  'grains', 'grants', 'grates', 'grinds', 'grouse', 'growls', 'grunts', 'guests', 'haters', 'haunts', 'hearth', 'hearts',
  'hearty', 'heaved', 'heaves', 'horses', 'housed', 'hugest', 'imaged', 'images', 'knaves', 'lamest', 'latest', 'leaved',
  'leaves', 'liners', 'liters', 'livers', 'loused', 'louses', 'makers', 'maples', 'miners', 'months', 'moulds', 'moused',
  'mouths', 'nonets', 'nurses', 'opined', 'opines', 'orated', 'orates', 'palest', 'pantos', 'petals', 'phones', 'piners',
];

const V2_SIX_D_WORDS = [
  'pintas', 'pipers', 'pirate', 'planed', 'planer', 'plated', 'plates', 'points', 'poised', 'posers', 'pounds', 'prided',
  'prides', 'prints', 'pruned', 'pruner', 'prunes', 'purest', 'purges', 'purses', 'ramble', 'rarest', 'riders', 'ridges',
  'ropers', 'roused', 'rouses', 'routed', 'router', 'routes', 'rudest', 'rulers', 'rushes', 'savers', 'scales', 'scants',
  'scanty', 'scapes', 'scarfs', 'scarps', 'scents', 'scolds', 'scoped', 'scopes', 'scorns', 'scours', 'scrape', 'sevens',
  'shames', 'shared', 'sharer', 'shares', 'shaved', 'shaver', 'shaves', 'shield', 'shifts', 'shined', 'shiner', 'shines',
];

const V2_SIX_E_WORDS = [
  'shores', 'shouts', 'shunts', 'sights', 'singed', 'singer', 'singes', 'slated', 'slates', 'slaved', 'slaves', 'sleeps',
  'sliced', 'slices', 'slides', 'slight', 'slings', 'sloped', 'slopes', 'sloths', 'slumps', 'smarts', 'smears', 'snails',
  'snorts', 'sorest', 'sparks', 'spawns', 'spears', 'speeds', 'spends', 'spikes', 'spills', 'spined', 'spinel', 'spited',
  'spites', 'splits', 'spoils', 'spools', 'spoons', 'spored', 'spores', 'sports', 'sprigs', 'spring', 'stable', 'staged',
  'stages', 'stairs', 'staler', 'stales', 'stalls', 'starer', 'stares', 'starts', 'steals', 'steams', 'steeds', 'steels',
];

const V2_SIX_F_WORDS = [
  'sticks', 'stilts', 'stings', 'stoops', 'stores', 'storks', 'stouts', 'strain', 'strand', 'string', 'stripe', 'strips',
  'stumps', 'stunts', 'surest', 'surges', 'swarms', 'sweats', 'sweeps', 'swines', 'swings', 'switch', 'swords', 'tamers',
  'tapers', 'taunts', 'teased', 'teases', 'thinks', 'thorns', 'thrown', 'throws', 'thrust', 'thumps', 'toners', 'towers',
  'trains', 'tramps', 'trends', 'tricks', 'troops', 'trouts', 'truest', 'trumps', 'trusts', 'tuners', 'twined', 'twines',
  'twists', 'united', 'unites', 'usages', 'vaunts', 'verses', 'wavers', 'weaver', 'whaler', 'whales', 'wheels', 'whelps',
];

const V2_SIX_G_WORDS = [
  'whined', 'whines', 'wields', 'wisest', 'wishes', 'worlds', 'writer', 'writes',
];

const V2_SEVEN_PLUS_WORDS = [
  'amblers', 'anglers', 'arouses', 'blouses', 'careers', 'cartels', 'carters', 'carvers', 'cleaved', 'cleaves', 'costars', 'courses',
  'created', 'creates', 'crudest', 'cruised', 'cruiser', 'cruises', 'curated', 'curates', 'dancers', 'drivers', 'framers', 'friends',
  'groused', 'grouses', 'hearths', 'pirated', 'pirates', 'planers', 'pruners', 'rambler', 'rambles', 'routers', 'scraped', 'scrapes',
  'sharers', 'shavers', 'shields', 'shiners', 'singers', 'spinels', 'springs', 'stables', 'stalest', 'starers', 'strains', 'strands',
  'strings', 'striped', 'stripes', 'thrusts', 'weavers', 'whalers', 'writers', 'cruisers', 'ramblers',
];

const V2_TWO_WORDS = [
  'ag', 'al', 'ar', 'ba', 'bo', 'da', 'de', 'ea', 'et', 'fa', 'gi', 'mo', 'ok', 'pe', 'ur',
];

const ALL_WORD_LISTS = [
  TWO_LETTER_WORDS,
  THREE_LETTER_WORDS,
  FOUR_LETTER_WORDS,
  FOUR_LETTER_TZ_MORE_WORDS,
  FOUR_LETTER_TZ_LAST_WORDS,
  FOUR_LETTER_TZ_FINAL_WORDS,
  FOUR_LETTER_TZ_END_WORDS,
  FOUR_LETTER_TZ_CLOSE_WORDS,
  FOUR_LETTER_TZ_DONE_WORDS,
  FOUR_LETTER_UZ_WORDS,
  FOUR_LETTER_UZ_MORE_WORDS,
  FOUR_LETTER_UZ_LAST_WORDS,
  FOUR_LETTER_UZ_END_WORDS,
  FOUR_LETTER_UZ_CLOSE_WORDS,
  FOUR_LETTER_UZ_DONE_WORDS,
  FOUR_LETTER_UZ_FINAL_WORDS,
  FOUR_LETTER_UZ_CLOSEOUT_WORDS,
  FOUR_LETTER_VZ_WORDS,
  FOUR_LETTER_VZ_MORE_WORDS,
  FOUR_LETTER_VZ_LAST_WORDS,
  FOUR_LETTER_VZ_END_WORDS,
  FOUR_LETTER_VZ_CLOSE_WORDS,
  FOUR_LETTER_VZ_FINAL_WORDS,
  FOUR_LETTER_VZ_FINISH_WORDS,
  FIVE_LETTER_WORDS,
  SIX_LETTER_WORDS,
  SEVEN_LETTER_WORDS,
  EIGHT_PLUS_WORDS,
  FOUR_LETTER_BASE_WORDS,
  CHAIN_WORDS,
  V2_THREE_A_WORDS,
  V2_THREE_B_WORDS,
  V2_THREE_C_WORDS,
  V2_FOUR_A_WORDS,
  V2_FOUR_B_WORDS,
  V2_FOUR_C_WORDS,
  V2_FOUR_D_WORDS,
  V2_FOUR_E_WORDS,
  V2_FOUR_F_WORDS,
  V2_FOUR_G_WORDS,
  V2_FOUR_H_WORDS,
  V2_FOUR_I_WORDS,
  V2_FOUR_J_WORDS,
  V2_FOUR_K_WORDS,
  V2_FIVE_A_WORDS,
  V2_FIVE_B_WORDS,
  V2_FIVE_C_WORDS,
  V2_FIVE_D_WORDS,
  V2_FIVE_E_WORDS,
  V2_FIVE_F_WORDS,
  V2_FIVE_G_WORDS,
  V2_FIVE_H_WORDS,
  V2_FIVE_I_WORDS,
  V2_FIVE_J_WORDS,
  V2_FIVE_K_WORDS,
  V2_FIVE_L_WORDS,
  V2_FIVE_M_WORDS,
  V2_FIVE_N_WORDS,
  V2_FIVE_O_WORDS,
  V2_FIVE_P_WORDS,
  V2_SIX_A_WORDS,
  V2_SIX_B_WORDS,
  V2_SIX_C_WORDS,
  V2_SIX_D_WORDS,
  V2_SIX_E_WORDS,
  V2_SIX_F_WORDS,
  V2_SIX_G_WORDS,
  V2_SEVEN_PLUS_WORDS,
  V2_TWO_WORDS,
];

export const WORDS = new Set(
  ALL_WORD_LISTS.flat().map((word) => word.toUpperCase()),
);

export const SEEDS_BY_LEVEL = {
  1: [
    'AT', 'IN', 'ON', 'AN', 'IT', 'OR', 'UP', 'US', 'DO', 'SO', 'ME', 'AS', 'BE', 'AM',
    'ED', 'HE', 'RE', 'PI', 'LA', 'TA', 'AD', 'AG', 'AI', 'AL', 'AR', 'BA', 'BO', 'DA',
    'DE', 'EA', 'EL', 'EM', 'EN', 'ER', 'ET', 'FA', 'GI', 'HA', 'HI', 'HO', 'ID', 'IS',
    'LI', 'LO', 'MA', 'MO', 'NE', 'NO', 'OD', 'OK', 'OP', 'OS', 'OW', 'PA', 'PE', 'PO',
    'SI', 'TI', 'UR',
  ],
  2: ['CAT', 'CAR', 'ART', 'OUT', 'PIN', 'PINE', 'CARE', 'CART', 'PANT', 'PLANE', 'SEE'],
  3: ['CART', 'CARE', 'PINE', 'PAIN', 'PLANE', 'SPINE', 'STAR', 'SPIN', 'OUT', 'COST'],
};

export function isWord(word) {
  return WORDS.has(word.toUpperCase());
}



