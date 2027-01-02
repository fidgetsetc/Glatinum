const DEFAULT_APPS = [
  /* pastebox */
  /* ── Web ── */
  /* ── Office ── */
  /* ── Categories were removed as they weren't being used in any theme other than MPC-Default (oldest), but for compatibility, the category was set to be just...blank ── */
  {
    id: 'app-suggest',
    name: 'Suggest Applications',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSemCGt2Ukhjqpyy_msSgjqb_nt9FsY-yQsPZLC9YqPpAS891Q/viewform?usp=dialog',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/10782/10782398.png',
    resolution: 100
  },
  {
    id:'app-plugins',
    name:'Plugins',
    url:'./plugins/index.html',
    icon:'gear',
    cat:'',
    iconUrl:'./newimg/image2.png',
    resolution:100
  },
  {
    id: 'app-ppt',
    name: 'PPTX Maker (DeckCraft, like PowerPoint)',
    url: './ppt/index.html',
    icon: 'file-powerpoint',
    cat: '',
    iconUrl: './ppt/deckcraft-b8fcbb36ecec0385.ico',
    resolution: 100
  },
  {
    id: 'app-doc',
    name: 'DOCX Maker (WordCraft, like Word)',
    url: './doc/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './doc/wordcraft-fa59e09a3f921e03.ico',
    resolution: 100
  },
  {
    id: 'app-edit',
    name: 'Video Editor',
    url: './edit/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/6979/6979672.png',
    resolution: 80
  },
  {
    id: 'app-isweartogodifyoufindthenotebookhotiwilldisinegrateyou',
    name: 'MyDraw',
    url: './mydraw/index.html',
    icon: 'image',
    cat: '',
    iconUrl: './mydraw/index.png',
    resolution: 100
  },
  /* ── Entertainment ── */
  {
    id: 'app-yt',
    name: 'YouTube',
    url: './tube/index.html',
    icon: 'youtube',
    cat: 'Entertainment',
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhy32aF9Osqt7wk4B_rfhG5StGPvBfEkB471DZSiHQ_Q&s=10',
    resolution: 100
  },
  {
    id: 'app-book',
    name: 'Reader',
    url: './read/index.html',
    icon: 'book',
    cat: 'Entertainment',
    iconUrl: './newimg/image4.png',
    resolution: 100
  },

  /* ── Tools ── */
  {
    id: 'app-calc',
    name: 'Calculator',
    url: './calc/index.html',
    icon: 'calculator',
    cat: '',
    iconUrl: 'https://i5.walmartimages.com/asr/2f493faf-12b9-454e-8d7f-aea81de40e6f.d91932f59c2d53b60f1d7c3c7e619fb3.jpeg',
    resolution: 80
  },
  {
    id: 'app-tts',
    name: 'Text to Speech',
    url: './tts/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/5256/5256064.png',
    resolution: 100
  },

  /* ── Chat ── */
  {
    id: 'app-ai',
    name: 'AI Chat',
    url: './ai/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://assets.streamlinehq.com/image/private/w_240,h_240,ar_1/f_auto/v1/icons/ai-actions/ai-chat-spark-gqpotmo80h88iytqljg4o9.png/ai-chat-spark-n76s7ehrah2tdmhwoxso9.png?_a=DATAiZAAZAA0',
    resolution: 100
  },

  /* ── Fun ── */

  /* ── Games: existing standalone apps ── */
  {
    id: 'app-mc112',
    name: 'MC 1.12',
    url: './mc/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-coghtBjhY3r1o6nz6TjaZMbOxCrwgxQjscBs0heEpA&s=10',
    resolution: 100
  },
  {
    id: 'app-mc262',
    name: 'MC 26.2',
    url: './mc/262/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-coghtBjhY3r1o6nz6TjaZMbOxCrwgxQjscBs0heEpA&s=10',
    resolution: 100
  },
  {
    id: 'app-mcsm',
    name: 'MC Story Mode',
    url: './mc/sm/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './mc/sm/index.png',
    resolution: 100
  },
  {
    id: 'app-1v1lol',
    name: '1v1.lol',
    url: './1v1lol/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './1v1lol/index.png',
    resolution: 100
  },
  {
    id: 'app-ab',
    name: 'Angry Birds SWF',
    url: './ab/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://static.wikia.nocookie.net/angrybirds/images/9/98/Angry_Birds_Original_2009_Icon.svg',
    resolution: 100
  },
  {
    id: 'app-au',
    name: 'Among Us',
    url: './au/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://static.wikia.nocookie.net/among-us-wiki/images/8/84/Among_Us.png/',
    resolution: 100
  },
  {
    id: 'app-bp',
    name: 'Bad Piggies',
    url: 'r#../bp/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://play-lh.googleusercontent.com/iXET8vmU1PZJ5BepnivZ7016tDgxhmNZUXc6xN8nbimnRl_-jWvmtONxS5Y069JshzKKZgZPIZ4S4u0URySLEQ',
    resolution: 100
  },
  {
    id: 'app-brp',
    name: 'Brick',
    url: './brickplus/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './big-tmp/playing/img/brick.png',
    resolution: 100
  },
  {
    id: 'app-block-blast',
    name: 'Block Blast',
    url: './bb2/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './big-tmp/playing/img/bb.webp',
    resolution: 100
  },
  {
    id: 'app-dm',
    name: 'DuckMath',
    url: './dm/sug.html?back=1',
    icon: 'gear',
    cat: '',
    iconUrl: './dm/index.png',
    resolution: 100
  },
  {
    id: 'app-gn',
    name: 'GNMath',
    url: './gn/sug.html?back=1',
    icon: 'gear',
    cat: '',
    iconUrl: './gn/index.png',
    resolution: 100
  },

  /* ── Games from gplay-tmp ── */
  {
    id: 'app-sb',
    name: 'Soccer Bros OG',
    url: './sb/og/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './sb/index.png',
    resolution: 100
  },
  {
    id: 'app-sb',
    name: 'Soccer Bros 2',
    url: './sb/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './sb/index.png',
    resolution: 100
  },
  {
    id: 'app-baseb',
    name: 'Baseball Bros',
    url: './baseb/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/baseb.png',
    resolution: 100
  },
  {
    id: 'app-basket-bros',
    name: 'Basket Bros',
    url: './bb/index.html?h',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/bb.png',
    resolution: 100
  },
  {
    id: 'app-fob',
    name: 'Football Bros',
    url: './fob/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/fob.png',
    resolution: 100
  },
  {
    id: 'app-fight',
    name: 'Fight Bros',
    url: './bros/fight/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './bros/fight/index.png',
    resolution: 100
  },
  {
    id: 'app-hockey',
    name: 'Hockey Bros',
    url: './bros/hockey/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './bros/hockey/index.avif',
    resolution: 100
  },
  {
    id: 'app-wrestle',
    name: 'Wrestle Bros',
    url: './bros/wrestle/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './bros/wrestle/index.jpg',
    resolution: 100
  },
  {
    id: 'app-ctr',
    name: 'Cut the Rope',
    url: './ctr/resize/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/ctr.png',
    resolution: 100
  },
  {
    id: 'app-dd4',
    name: 'Droistroy 4',
    url: './dd4/index.html?basic',
    icon: 'gamepad',
    cat: '',
    iconUrl: './big-tmp/playing/img/dd4.png',
    resolution: 100
  },
  {
    id: 'app-gdo',
    name: 'Geometry Dash (Real, longer load)',
    url: './gd/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/gd.png',
    resolution: 100
  },
  {
    id: 'app-gdr',
    name: 'Geometry Dash (Remake, shorter load)',
    url: './gd/inder.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/gd.png',
    resolution: 100
  },
  {
    id: 'app-slope',
    name: 'Slope',
    url: 'r#../slope/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/slope.png',
    resolution: 100
  },
  {
    id: 'app-sm',
    name: 'Slice Master',
    url: './sm/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/sm.png',
    resolution: 100
  },
  {
    id: 'app-tif',
    name: 'Tiny Fishing',
    url: './tif/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/tif.png',
    resolution: 100
  },
  {
    id: 'app-gs',
    name: 'Google Snake',
    url: './gs/resize/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/gs.png',
    resolution: 100
  },

  /* ── Additional games from HARDCODED_GAMES ── */
  {
    id: 'app-fb',
    name: 'Flappy Bird',
    url: './scratchget/index.html?id=1376043784',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/fb.jpg',
    resolution: 100
  },
  {
    id: 'app-cc1',
    name: 'Cookie Clicker',
    url: './dm/index.html#/class/cookie-clicker',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/cc1.webp',
    resolution: 100
  },
  {
    id: 'app-db',
    name: 'Drift Boss',
    url: './dm/index.html#/class/drift-boss',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/db.webp',
    resolution: 100
  },
  {
    id: 'app-r1',
    name: 'Run 1',
    url: './r1/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/run.png',
    resolution: 100
  },
  {
    id: 'app-r2',
    name: 'Run 2',
    url: './r2/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/r2.png',
    resolution: 100
  },
  {
    id: 'app-r3',
    name: 'Run 3',
    url: './dm/index.html#/class/run-3',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/r3.png',
    resolution: 100
  },
  {
    id: 'app-chess-ai',
    name: 'Chess AI',
    url: './scratchget/index.html?id=148769358',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/chess.jpg',
    resolution: 100
  },
  {
    id: 'app-bloxorz',
    name: 'Bloxorz',
    url: './blo/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/blo.png',
    resolution: 100
  },
  {
    id: 'app-smb',
    name: 'Mario Bros',
    url: './dm/index.html#/class/super-mario-bros',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/smb.ico',
    resolution: 100
  },
  {
    id: 'app-smb3',
    name: 'Mario Bros 3',
    url: './scratchget/index.html?id=396544900',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/smb3.png',
    resolution: 100
  },
  {
    id: 'app-mm',
    name: 'Megaman',
    url: './scratchget/index.html?id=26274285&mm',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/mm.png',
    resolution: 100
  },
  {
    id: 'app-unor',
    name: 'UNO! (MPC Version)',
    url: './uno/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/uno.webp',
    resolution: 100
  },
  {
    id: 'app-uno',
    name: 'UNO! (DM Version)',
    url: './dm/index.html#/class/uno',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/uno.webp',
    resolution: 100
  },
  {
    id: 'app-jj',
    name: 'Jetpack Joyride',
    url: './dm/index.html#/class/jetpack-joyride',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/jj.webp',
    resolution: 100
  },
  {
    id: 'app-cricket',
    name: 'Google Cricket',
    url: './c/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/c.png',
    resolution: 100
  },
  {
    id: 'app-gso',
    name: 'Google Solitaire',
    url: './gso/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/gso.png',
    resolution: 100
  },
  {
    id: 'app-gb',
    name: 'Google Baseball',
    url: './gb/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/gb.png',
    resolution: 100
  },
  {
    id: 'app-pvz',
    name: 'Plants vs Zombies',
    url: './dm/index.html#/class/plants-vs-zombies',
    icon: 'gamepad',
    cat: '',
    iconUrl: './gplay-tmp/img/pvz.webp',
    resolution: 100
  },

  /* ── Activities ── */

  /* ── Games from big-tmp ── */
  {
    id: 'app-fnf',
    name: 'F-N-F',
    url: './html/fnf/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './big-tmp/playing/img/fnf.webp',
    resolution: 100
  },
  {
    id: 'app-cc',
    name: 'Collab Clicker',
    url: './big-tmp/playing/html/cc/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './big-tmp/playing/img/cc.png',
    resolution: 100
  },
  {
    id: 'app-yio',
    name: 'YellItOut',
    url: './big-tmp/playing/html/yio/index.html?x=1',
    icon: 'gamepad',
    cat: '',
    iconUrl: './big-tmp/playing/img/yio.png',
    resolution: 100
  },
  {
    id: 'app-abe',
    name: 'Angry Birds Epic',
    url: './abe/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: 'https://cdn.jsdelivr.net/gh/daknux/covers@main/208.png',
    resolution: 100
  },
  {
    id: 'app-ab2',
    name: 'Angry Birds 2',
    url: './ab2/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: 'https://cdn.jsdelivr.net/gh/daknux/covers@main/72.png',
    resolution: 100
  },
  {
    id: 'app-te',
    name: 'TossIt',
    url: './te/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './te/index.png',
    resolution: 100
  },
  {
    id: 'app-bfdia5b',
    name: 'BFDIA 5b',
    url: './bfdia5b/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './bfdia5b/index.webp',
    resolution: 100
  },
  {
    id: 'app-bfdia5b530',
    name: 'BFDIA 5b: 5*30',
    url: './bfdia5b530/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './bfdia5b/index.webp',
    resolution: 100
  },
  {
    id: 'app-oscocc',
    name: 'OSC OC Creator',
    url: './oscocc/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './oscocc/index.png',
    resolution: 100
  },
  {
    id: 'app-pvzhstm',
    name: 'Plants vs Zombies Hybrid Story Mod',
    url: './dm/index.html#/class/plants-vs-zombie-hybrid-story-mod',
    icon: 'gamepad',
    cat: '',
    iconUrl: '',
    resolution: 100
  },
  {
    id: 'app-linux',
    name: 'Linux (TinyCore)',
    url: './linux/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './linux/index.jpg',
    resolution: 100
  },
  {
    id: 'app-tok',
    name: 'WatchTok',
    url: './watchtok/index.html',
    icon: 'gamepad',
    cat: 'Entertainment',
    iconUrl: './watchtok/index.png',
    resolution: 100
  },
  {
    id: 'app-fnaf1',
    name: 'FNAF',
    url: './fnaf/1.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './fnaf/1.webp',
    resolution: 100
  },
  {
    id: 'app-fnaf2',
    name: 'FNAF 2',
    url: './fnaf/2.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './fnaf/2.webp',
    resolution: 100
  },
  {
    id: 'app-fnaf3',
    name: 'FNAF 3',
    url: './fnaf/index.html#3.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './fnaf/3.webp',
    resolution: 100
  },
  {
    id: 'app-fnaf4',
    name: 'FNAF 4',
    url: './fnaf/index.html#4.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './fnaf/4.webp',
    resolution: 100
  },
  {
    id: 'app-rblx',
    name: 'Roblox',
    url: './roblox/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './roblox/index.png',
    resolution: 100
  },
  {
    id: 'app-pou',
    name: 'Pou (emulated)',
    url: './pou/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './pou/index.png',
    resolution: 100
  },
  {
    id: 'app-l2f',
    name: 'Learn 2 Fly 1',
    url: './ltf/1.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './ltf/1.html',
    resolution: 100
  },
  {
    id: 'app-l2f2',
    name: 'Learn 2 Fly 2',
    url: './dm/index.html#/class/learn-2-fly-2',
    icon: 'gamepad',
    cat: '',
    iconUrl: 'https://duckmath.com/lessons/learntofly2.webp',
    resolution: 100
  },
  {
    id: 'app-l2f3',
    name: 'Learn 2 Fly 3',
    url: './ltf/3.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './ltf/3.webp',
    resolution: 100
  },
  {
    id: 'app-l2fi',
    name: 'Learn 2 Fly Idle',
    url: './ltf/idle.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './ltf/idle.webp',
    resolution: 100
  },
  {
    id: 'app-popplay',
    name: 'Poppy Playtime',
    url: './popplay/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './popplay/index.png',
    resolution: 100
  },
  {
    id: 'app-wc',
    name: 'WebChat',
    url: './chat/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './chat/index.png',
    resolution: 100
  },
  {
    id: 'app-cam',
    name: 'Camera',
    url: './cam/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './cam/index.png',
    resolution: 100
  },
  {
    id: 'app-rb',
    name: 'Retro Bowl',
    url: './rb/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './rb/index.webp',
    resolution: 100
  },
  {
    id: 'app-rbc',
    name: 'Retro Bowl College',
    url: './rb/college.html',
    icon: 'gear',
    cat: '',
    iconUrl: './rb/college.webp',
    resolution: 100
  },
  {
    id: 'app-60sa',
    name: '60 Seconds Reatomized',
    url: './60sa/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './60sa/index.webp',
    resolution: 100
  },
  {
    id: 'app-pb2d',
    name: 'PhysBox2D',
    url: './pb2d/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: '',
    resolution: 100
  },
  {
    id: 'app-x3m',
    name: 'Moto X3M',
    url: './dm/index.html#/class/moto-x3m',
    icon: 'gear',
    cat: '',
    iconUrl: 'https://duckmath.com/lessons/motox3m.webp',
    resolution: 100
  },
  {
    id: 'app-pt',
    name: 'Polytrack',
    url: './pt/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './pt/images.jpg',
    resolution: 100
  },
  {
    id: 'app-',
    name: 'BlockShot by MPCSim',
    url: './bs/index.html',
    icon: 'gear',
    cat: '',
    iconUrl: './bs/index.png',
    resolution: 100
  },
  {
    id: 'app-gus',
    name: 'Dune',
    url: './dm/index.html#/class/dune',
    icon: 'gamepad',
    cat: '',
    iconUrl: 'https://duckmath.com/lessons/img/dune.jpg',
    resolution: 100
  },
  {
    id: 'app-mtd',
    name: 'myTeardrop',
    url: './mtd/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './mtd/index.webp',
    resolution: 100
  },
  {
    id: 'app-sr3d',
    name: 'Snow Rider 3D',
    url: './sr3d/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: './sr3d/index.webp',
    resolution: 100
  },
  {
    id: 'app-dd',
    name: 'Drive Destroy',
    url: './dd/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: '',
    resolution: 100
  },
  {
    id: 'app-term',
    name: 'Terminal Simulator (Linux)',
    url: './term/index.html',
    icon: 'gamepad',
    cat: '',
    iconUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/GNOME_Terminal_icon_2019.svg/1280px-GNOME_Terminal_icon_2019.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail',
    resolution: 100
  },
];
// ── Site Bookmarklets (Sparkles) ──

  const SITE_BOOKMARKLETS = [
    {
      name: "X-GUI (Blooket)",
      url: "./bookmarklet/xgui.txt",
      site: "https://blooket.com"
    },
  ];
  // Browser Mode //
  const WALLPAPER_PRESETS = [
  {name:'Default 1', url:'./wp/default/1.png'},
  {name:'Mountains', url:'https://picsum.photos/seed/win81-mountains/1600/900'},
  {name:'Forest',    url:'https://picsum.photos/seed/win81-forest/1600/900'},
  {name:'Ocean',      url:'https://picsum.photos/seed/win81-ocean/1600/900'},
  {name:'Desert',     url:'https://picsum.photos/seed/win81-desert/1600/900'},
  {name:'City Night', url:'https://picsum.photos/seed/win81-citynight/1600/900'},
  {name:'Autumn',     url:'https://picsum.photos/seed/win81-autumn/1600/900'},
  {name:'Abstract',   url:'https://picsum.photos/seed/win81-abstract/1600/900'},
  {name:'Minimal',    url:'https://picsum.photos/seed/win81-minimal/1600/900'},
  {name:'Snow',       url:'https://picsum.photos/seed/win81-snow/1600/900'},
  {name:'Space',      url:'https://picsum.photos/seed/win81-space/1600/900'},
  {name:'d13',      url:'./wp/d13.svg'},
  {name:'d12', url:'./wp/d12.png'},
  {name:'d11',    url:'./wp/d11.png'},
  {name:'d10',      url:'./wp/d10.svg'},
  {name:'d9',     url:'./wp/d9.svg'},
  {name:'d8', url:'./wp/d8.svg'},
  {name:'d7',     url:'./wp/d7.png'},
  {name:'d6',   url:'./wp/d6.svg'},
  {name:'d5',   url:'./wp/d5.png'},
  {name:'d4',       url:'./wp/d4.jpg'},
  {name:'Glatinum-Default Concept BG',light:false,url:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20preserveAspectRatio%3D%22none%22%20viewBox%3D%220%200%201%201%22%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23485468%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230b2342%22%2F%3E%3C%2FlinearGradient%3E%3Crect%20width%3D%221%22%20height%3D%221%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E"},
];
const DEFAULT_TILES = [
  {id:'tl0',appId:'app-suggest', size:'small',   group:'Apps',        color:'#2d7d9a'},
  {id:'tl2',appId:'app-bs', size:'small',   group:'Apps',        color:'#2d7d9a'},
  {id:'tl3',appId:'app-tok', size:'small',   group:'Apps',        color:'#2d7d9a'},
  {id:'tl4',appId:'app-calc', size:'small',   group:'Apps',        color:'#2d7d9a'},
  {id:'tl5',appId:'app-yt', size:'small',   group:'Apps',        color:'#2d7d9a'},
  {id:'tl6',appId:'app-linux', size:'small',   group:'Apps',        color:'#2d7d9a'},
  {id:'tl7',appId:'app-ai', size:'small',   group:'Apps',        color:'#2d7d9a'},
  {id:'tl8',appId:'app-term', size:'small',   group:'Apps',        color:'#0c0c0c'},
  {id:'tl9',appId:'app-wc', size:'small',   group:'Apps',        color:'#e74856'},
  {id:'tl10',appId:'app-dm', size:'small',   group:'Apps',        color:'#8e44ad'},
  {id:'tl11',appId:'app-gn', size:'small',   group:'Apps',        color:'#744da9'},

];
const DEFAULT_DICONS = [
];
const DEFAULT_GROUPS = ['Apps'];
const ACCENT_COLORS = ['#0078d4','#1a6ebd','#e74856','#00b294','#00b4d8','#744da9','#e3008c','#107c10','#ff8c00','#d13438','#038387','#2d7d9a','#8e562e','#515151','#ea005e','#4a5568'];
const BG_COLORS = ['#0d1f3c','#1a3a5c','#0f3460','#16213e','#1b4332','#2d0c57','#6d0033','#3a1f00','#1a1a2e','#2c2c2c','#000d1a','#001a00','#1a0000','#1a1700','#0a0a0a','#1e293b'];
const TILE_COLORS = ['#0078d4','#107c10','#e81123','#744da9','#e3008c','#ff8c00','#00b294','#038387','#d13438','#515151','#2d7d9a','#1a6ebd','#00b4d8','#8e562e'];
const PATTERNS = ['None','Waves','Dots','Lines','Squares','Cross'];
const THEMES={
  glatinumdefault:{name:'Glatinum-Default',previews:['./preview/glatinumdefaultdesktop.png','./preview/glatinumdefaultmenu.png'],orb:'fa-solid fa-grip',panel:false,alias:['glatinum','glatinumdefault','gdefault']},
  defaultnewest:{name:'MPC-Default (new)',previews:['./preview/defaultnewest.png'],orb:'fa-solid fa-grip',panel:false,alias:['newest','defaultnewest']},
  defaultnew:{name:'MPC-Default (old)',previews:['./preview/defaultnew.png'],orb:'fa-solid fa-grip',panel:false,alias:['new','defaultnew']},
  default:{name:'MPC-Default (oldest)',previews:['./preview/defaultolddesktop.png','./preview/defaultoldstart.png'],orb:'fa-solid fa-grip',panel:false,startBg:true,alias:[]},
  win11:{name:'Windows 11',previews:['./preview/w11.png'],orb:'fa-brands fa-windows',panel:true,alias:['windows11','w11']},
  win10:{name:'Windows 10',previews:['./preview/w10.png'],orb:'fa-brands fa-windows',panel:true,alias:['windows10','w10']},
  win81: {name: 'Windows 8.1',alias: ['win81', 'win8', 'windows81'],orb: 'fa-brands fa-windows',panel: false,Bg: true,previews: []},
  win7:{name:'Windows 7',previews:['./preview/w7.png'],orb:'fa-brands fa-windows',panel:true,alias:['windows7','w7']},
  mac:{name:'macOS',previews:['./preview/macosdesktop.png','./preview/macosstart.png'],orb:'fa-solid fa-rocket',panel:false,alias:['macos','osx','apple']},
  gnome:{name:'GNOME',previews:['./preview/gnomedesktop.png','./preview/gnomestart.png'],orb:'fa-solid fa-circle',panel:false,alias:['linux']},
  chromeos:{name:'ChromeOS',previews:['./preview/chromeos.png'],orb:'fa-solid fa-circle',panel:true,alias:['chrome','chromebook']},
  android:{name:'Android',previews:["./preview/androidstart.png","./preview/androidesktop.png"],orb:'fa-solid fa-grip',panel:false,alias:['and','aosp','a16']},
  ipados:{name:'iPadOS',alias:['ipados','ipad','ios'],orb:'fa-solid fa-grip',panel:false,startBg:false,previews:["./preview/ipadosdesktop.png", "./preview/ipadosstart.png"]},
};