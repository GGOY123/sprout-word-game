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
];

export const WORDS = new Set(
  ALL_WORD_LISTS.flat().map((word) => word.toUpperCase()),
);

export const SEEDS_BY_LEVEL = {
  1: ['AT', 'IN', 'ON', 'AN', 'IT', 'OR', 'UP', 'US', 'GO', 'DO', 'SO', 'ME', 'WE', 'AS', 'OX', 'AX', 'BE'],
  2: ['CAT', 'CAR', 'ART', 'OUT', 'PIN', 'PINE', 'CARE', 'CART', 'PANT', 'PART'],
  3: ['CART', 'CARE', 'PINE', 'PAIN', 'COAT', 'COST', 'SCAN', 'STAR', 'SPIN', 'OUT'],
};

export function isWord(word) {
  return WORDS.has(word.toUpperCase());
}



