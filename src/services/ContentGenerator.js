import { bibleVerses, affirmationCategories, promiseTemplates } from './ContentData';

export class ContentGenerator {
  /**
   * Generate a personalized "Letter From God" for the new year
   */
  static generateLetter(userName = 'Beloved Child') {
    const openingTemplates = [
      `My precious ${userName}, as you stand at the threshold of this new year, I want you to know that I am here with you. I have been with you through every moment of the past year—through the joys and the struggles, the victories and the challenges. I see your heart, and I know the journey has not always been easy.`,
      `Dear ${userName}, I am writing this letter to remind you of My constant presence in your life. The year that has passed brought both blessings and trials, and I have walked with you through each one. Your faithfulness, even in difficult times, has not gone unnoticed.`,
      `My child ${userName}, as a new year begins, I want you to feel My love surrounding you. I know the past year held moments of uncertainty and pain, but I also saw your strength and your trust in Me, even when the path was unclear.`,
      `Hello ${userName}, I want you to know that I love you very much. As this new year starts, I am with you. I was with you last year through good times and hard times. I never left your side.`,
      `My dear ${userName}, a new year is here and I am excited for what's ahead. I know last year had some tough moments, but I also saw you grow stronger. I am proud of you.`,
      `Beloved ${userName}, I am writing to you today because I care about you deeply. This new year is a fresh start, and I want you to know that I will be with you every single day.`,
      `My precious child ${userName}, I see you and I know you. I know your heart, your dreams, and your worries. As this new year begins, I want you to remember that I am always here for you.`,
      `Dear ${userName}, I want to tell you something important. You matter to me. This new year, I will guide you, protect you, and love you. Trust me with your life.`,
      `My child ${userName}, I am so happy to be your Father. This new year will bring new opportunities and new challenges. But remember, I am bigger than any problem you will face.`,
      `Hello ${userName}, I know you sometimes feel alone, but you are never alone. I am always with you. This new year, I want you to feel My presence more than ever before.`,
      `My dear ${userName}, I created you for a purpose. This new year, I will show you more of that purpose. Keep your heart open to Me, and I will guide you step by step.`,
      `Beloved ${userName}, I see the good in you. I see your kindness, your love, and your heart. This new year, I want you to see yourself the way I see you—as My precious child.`,
      `My child ${userName}, I know you have dreams. I put those dreams in your heart. This new year, trust Me to help you reach them in My perfect timing.`,
      `Dear ${userName}, I am writing this because I love you. Not because you're perfect, but because you're Mine. This new year, rest in My love and let it change you.`,
      `My precious ${userName}, I know life can be hard sometimes. But I also know you are stronger than you think because I am with you. This new year, remember that.`,
      `Hello ${userName}, I want you to know that I am for you, not against you. This new year, I will work things out for your good. Trust Me, even when you don't understand.`,
      `My dear ${userName}, I see your tears and I hear your prayers. Nothing you say to Me is too small or too big. This new year, keep talking to Me about everything.`,
      `Beloved ${userName}, I am your biggest fan. I believe in you because I created you. This new year, believe in yourself because I believe in you.`,
      `My child ${userName}, I know you make mistakes. Everyone does. But My love for you never changes. This new year, don't let your mistakes stop you from coming to Me.`,
      `Dear ${userName}, I am your safe place. When the world feels scary, come to Me. This new year, I will be your peace, your strength, and your hope.`,
      `My precious ${userName}, I see how hard you try. I see your efforts and your heart. This new year, remember that I don't ask for perfection—I just ask for your heart.`,
      `Hello ${userName}, I want you to know that you are enough. Not because of what you do, but because of who you are—My child. This new year, rest in that truth.`,
      `My dear ${userName}, I know you worry about the future. But I hold your future in My hands. This new year, give Me your worries and trust Me with tomorrow.`,
      `Beloved ${userName}, I am your provider. I will take care of you. This new year, don't worry about what you need. I know what you need, and I will provide.`,
      `My child ${userName}, I see your heart for others. I see how you care. This new year, keep loving people. When you love others, you show them My love.`,
      `Dear ${userName}, I know you sometimes feel weak. But in your weakness, My strength shows up. This new year, when you feel weak, lean on Me.`,
      `My precious ${userName}, I am your healer. I heal broken hearts, broken bodies, and broken dreams. This new year, bring your brokenness to Me.`,
      `Hello ${userName}, I want you to know that I am proud of you. You may not feel like you're doing enough, but I see your heart and I am proud.`,
      `My dear ${userName}, I am your friend. I want to spend time with you. This new year, make time for Me. Talk to Me, read My Word, and just be with Me.`,
      `Beloved ${userName}, I know you have questions. That's okay. This new year, bring your questions to Me. I may not answer them all, but I will be with you.`,
      `My child ${userName}, I see your potential. I see what you can become. This new year, let Me help you become the person I created you to be.`,
      `Dear ${userName}, I am your protector. I watch over you day and night. This new year, sleep in peace knowing I am watching over you.`,
      `My precious ${userName}, I know you want to make a difference. You can. This new year, let Me use you to bless others and change the world.`,
      `Hello ${userName}, I want you to know that I am listening. Every prayer, every whisper, every cry—I hear them all. This new year, keep talking to Me.`,
      `My dear ${userName}, I am your guide. I know the way. This new year, follow Me. I will lead you on the best path for your life.`,
      `Beloved ${userName}, I see your faithfulness. I see how you keep going even when it's hard. This new year, keep going. I am with you every step.`,
      `My child ${userName}, I am your source of joy. True joy comes from Me. This new year, find your joy in Me, not in things or people.`,
      `Dear ${userName}, I know you sometimes feel forgotten. But you are never forgotten. I think about you all the time. This new year, remember that.`,
      `My precious ${userName}, I am your redeemer. I can turn your mistakes into miracles. This new year, let Me redeem the hard things from last year.`,
      `Hello ${userName}, I want you to know that I am enough. When you have Me, you have everything you need. This new year, find your everything in Me.`,
      `My dear ${userName}, I see your heart for Me. I see how you try to follow Me. This new year, keep following. I will never lead you wrong.`,
      `Beloved ${userName}, I am your anchor. When life feels stormy, I hold you steady. This new year, hold on to Me and I will keep you safe.`,
      `My child ${userName}, I know you want to be used by Me. You can be. This new year, be available. Say yes to Me, and watch what I do through you.`,
      `Dear ${userName}, I am your rest. When you're tired, come to Me. This new year, don't try to do everything. Rest in Me and let Me carry your burdens.`,
      `My precious ${userName}, I see your heart to serve. I love that about you. This new year, keep serving others. When you serve them, you serve Me.`,
      `Hello ${userName}, I want you to know that I am your biggest cheerleader. I am rooting for you. This new year, remember that I am on your side.`,
      `My dear ${userName}, I know you want to grow. I want that too. This new year, let Me grow you. It might be uncomfortable, but it will be worth it.`,
      `Beloved ${userName}, I am your constant. I never change. This new year, when everything around you changes, remember that I stay the same.`,
      `My child ${userName}, I see your courage. I see how you face your fears. This new year, keep being brave. I am with you, so you can be bold.`,
      `Dear ${userName}, I am your hope. When you feel hopeless, look to Me. This new year, I will be your hope in every situation.`,
      `My precious ${userName}, I know you want to hear from Me. You can. This new year, listen for My voice. I speak through My Word, through prayer, and through peace.`,
      `Hello ${userName}, I want you to know that I am your reward. The best thing about following Me is getting Me. This new year, seek Me above all else.`,
      `My dear ${userName}, I see your faithfulness in small things. That matters to Me. This new year, keep being faithful in the little things.`,
      `Beloved ${userName}, I am your victory. With Me, you can overcome anything. This new year, face your challenges knowing victory is already yours.`,
      `My child ${userName}, I know you want to make Me proud. You already do. This new year, just keep being you and following Me. That's enough.`,
      `Dear ${userName}, I am your peace. When worry tries to take over, come to Me. This new year, I will give you peace that doesn't make sense.`,
      `My precious ${userName}, I see your heart to know Me more. I want that too. This new year, let's grow closer. Spend time with Me every day.`,
      `Hello ${userName}, I want you to know that I am your provider. I will take care of all your needs. This new year, trust Me to provide.`,
      `My dear ${userName}, I know you want to be used for big things. But small things matter too. This new year, be faithful in small things and watch what happens.`,
      `Beloved ${userName}, I am your strength. When you feel weak, I am strong. This new year, let My strength be yours.`,
      `My child ${userName}, I see how you love others. That makes Me happy. This new year, keep loving. Love never fails.`,
      `Dear ${userName}, I am your wisdom. When you don't know what to do, ask Me. This new year, I will give you wisdom for every decision.`,
      `My precious ${userName}, I know you want to see change. I can change things. This new year, let Me change what needs to be changed.`,
      `Hello ${userName}, I want you to know that I am your shield. I protect you from harm. This new year, trust Me to keep you safe.`,
      `My dear ${userName}, I see your heart to obey Me. That pleases Me. This new year, keep obeying. My commands are for your good.`,
      `Beloved ${userName}, I am your light. When things feel dark, I will light your path. This new year, follow My light and you won't stumble.`,
      `My child ${userName}, I know you want to please Me. You already do when you trust Me. This new year, trust Me more and watch what happens.`,
      `Dear ${userName}, I am your helper. You don't have to do life alone. This new year, let Me help you with everything.`,
      `My precious ${userName}, I see your heart to give. I love a generous heart. This new year, keep giving. I will bless you so you can bless others.`,
      `Hello ${userName}, I want you to know that I am your healer. I heal hearts, minds, and bodies. This new year, bring your hurts to Me.`,
      `My dear ${userName}, I know you want to be better. I can make you better. This new year, let Me work on your heart and make you more like Me.`,
      `Beloved ${userName}, I am your comfort. When you're sad, I will comfort you. This new year, come to Me when you need comfort.`,
      `My child ${userName}, I see your heart to worship Me. That blesses Me. This new year, keep worshiping. It changes everything.`,
      `Dear ${userName}, I am your answer. When you have questions, I have answers. This new year, bring your questions to Me.`,
      `My precious ${userName}, I know you want to be close to Me. I want that too. This new year, let's get closer. Nothing will separate us.`,
      `Hello ${userName}, I want you to know that I am your everything. When you have Me, you have all you need. This new year, find everything in Me.`
    ];

    const scriptureSets = [
      {
        verses: [
          { text: "For I know the plans I have for you,\" declares the Lord, \"plans to prosper you and not to harm you, plans to give you hope and a future.", reference: "Jeremiah 29:11" },
          { text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", reference: "Joshua 1:9" }
        ],
        encouragement: "My Word reminds you that I have a purpose for your life. This year, I will guide you step by step, and you do not need to walk in fear. Trust in My plans, even when they differ from your own. I am with you in every moment, providing strength and courage for the journey ahead."
      },
      {
        verses: [
          { text: "Cast all your anxiety on him because he cares for you.", reference: "1 Peter 5:7" },
          { text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.", reference: "John 14:27" }
        ],
        encouragement: "Scripture tells us that you can bring every worry and concern to Me. This year, I invite you to walk in the peace that I offer—a peace that surpasses understanding. When anxiety tries to overwhelm you, remember that I care deeply for you and am working all things together for your good."
      },
      {
        verses: [
          { text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.", reference: "Proverbs 3:5-6" },
          { text: "I can do all this through him who gives me strength.", reference: "Philippians 4:13" }
        ],
        encouragement: "You are not alone in this journey. As you step into this new year, I encourage you to trust Me with all your heart. When you feel weak, remember that My strength is made perfect in your weakness. Walk by faith, not by sight, and I will direct your paths."
      },
      {
        verses: [
          { text: "The Lord is my shepherd, I lack nothing.", reference: "Psalm 23:1" },
          { text: "And my God will meet all your needs according to the riches of his glory in Christ Jesus.", reference: "Philippians 4:19" }
        ],
        encouragement: "I am your provider. This year, you don't need to worry about what you need. I will take care of you. Trust Me to provide everything you need, when you need it."
      },
      {
        verses: [
          { text: "Come to me, all you who are weary and burdened, and I will give you rest.", reference: "Matthew 11:28" },
          { text: "He gives strength to the weary and increases the power of the weak.", reference: "Isaiah 40:29" }
        ],
        encouragement: "When you feel tired or overwhelmed this year, come to Me. I will give you rest. I will give you strength. You don't have to carry everything alone."
      },
      {
        verses: [
          { text: "Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.", reference: "Isaiah 41:10" },
          { text: "The Lord will fight for you; you need only to be still.", reference: "Exodus 14:14" }
        ],
        encouragement: "Don't be afraid this year. I am with you. I will help you. I will fight for you. When things get hard, be still and let Me work."
      },
      {
        verses: [
          { text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.", reference: "Isaiah 40:31" },
          { text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.", reference: "Psalm 34:18" }
        ],
        encouragement: "When you wait on Me, I will give you new strength. When your heart is broken, I am close to you. This year, hope in Me and I will lift you up."
      },
      {
        verses: [
          { text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.", reference: "Romans 8:28" },
          { text: "The Lord is good, a refuge in times of trouble. He cares for those who trust in him.", reference: "Nahum 1:7" }
        ],
        encouragement: "I will work everything out for your good this year. Even the hard things, I can use for good. Trust Me. I am your safe place when trouble comes."
      },
      {
        verses: [
          { text: "I have loved you with an everlasting love; I have drawn you with unfailing kindness.", reference: "Jeremiah 31:3" },
          { text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.", reference: "John 3:16" }
        ],
        encouragement: "I love you with a love that never ends. My love for you will never change. This year, rest in My love. It's the most important thing you need to know."
      },
      {
        verses: [
          { text: "The Lord is my light and my salvation—whom shall I fear? The Lord is the stronghold of my life—of whom shall I be afraid?", reference: "Psalm 27:1" },
          { text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.", reference: "Isaiah 41:10" }
        ],
        encouragement: "I am your light and your salvation. You don't need to be afraid of anything. This year, remember that I am your strong place. Nothing can hurt you when you're with Me."
      },
      {
        verses: [
          { text: "Give thanks in all circumstances; for this is God's will for you in Christ Jesus.", reference: "1 Thessalonians 5:18" },
          { text: "This is the day the Lord has made; let us rejoice and be glad in it.", reference: "Psalm 118:24" }
        ],
        encouragement: "Be thankful this year. Thank Me for the good things and the hard things. Every day is a gift from Me. Find joy in each day I give you."
      },
      {
        verses: [
          { text: "My grace is sufficient for you, for my power is made perfect in weakness.", reference: "2 Corinthians 12:9" },
          { text: "I can do all this through him who gives me strength.", reference: "Philippians 4:13" }
        ],
        encouragement: "When you feel weak this year, that's okay. My strength shows up best when you're weak. You can do anything with My help."
      },
      {
        verses: [
          { text: "The Lord will keep you from all harm—he will watch over your life.", reference: "Psalm 121:7" },
          { text: "No evil shall come near thee.", reference: "Psalm 91:7" }
        ],
        encouragement: "I will watch over you this year. I will protect you from harm. You can sleep in peace knowing I am watching over you."
      },
      {
        verses: [
          { text: "Seek first his kingdom and his righteousness, and all these things will be given to you as well.", reference: "Matthew 6:33" },
          { text: "Delight yourself in the Lord and he will give you the desires of your heart.", reference: "Psalm 37:4" }
        ],
        encouragement: "Put Me first this year. Seek My kingdom above everything else. When you do, I will give you everything you need and the desires of your heart."
      },
      {
        verses: [
          { text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.", reference: "Psalm 34:18" },
          { text: "He heals the brokenhearted and binds up their wounds.", reference: "Psalm 147:3" }
        ],
        encouragement: "If your heart is broken this year, I am close to you. I will heal your broken heart. I will bind up your wounds. Bring your pain to Me."
      },
      {
        verses: [
          { text: "For the Lord your God is a merciful God; he will not abandon or destroy you or forget the covenant with your ancestors.", reference: "Deuteronomy 4:31" },
          { text: "I will never leave you nor forsake you.", reference: "Hebrews 13:5" }
        ],
        encouragement: "I will never leave you. I will never abandon you. This year, no matter what happens, I will be with you. You are never alone."
      },
      {
        verses: [
          { text: "The name of the Lord is a fortified tower; the righteous run to it and are safe.", reference: "Proverbs 18:10" },
          { text: "God is our refuge and strength, an ever-present help in trouble.", reference: "Psalm 46:1" }
        ],
        encouragement: "I am your safe place. When trouble comes this year, run to Me. I am your strength and your help. You are safe with Me."
      },
      {
        verses: [
          { text: "He who began a good work in you will carry it on to completion until the day of Christ Jesus.", reference: "Philippians 1:6" },
          { text: "I will fulfill the good word which I have spoken.", reference: "Jeremiah 33:14" }
        ],
        encouragement: "I started something good in you, and I will finish it. This year, I will keep working on you. I will complete what I started. Trust My work in you."
      },
      {
        verses: [
          { text: "The Lord is my strength and my shield; my heart trusts in him, and he helps me.", reference: "Psalm 28:7" },
          { text: "The Lord gives strength to his people; the Lord blesses his people with peace.", reference: "Psalm 29:11" }
        ],
        encouragement: "I am your strength and your shield. When you trust Me, I help you. This year, I will give you strength and bless you with peace."
      },
      {
        verses: [
          { text: "I will restore health to you and heal your wounds.", reference: "Jeremiah 30:17" },
          { text: "By his wounds we are healed.", reference: "Isaiah 53:5" }
        ],
        encouragement: "I am your healer. This year, I will heal your body, your heart, and your mind. Bring your sickness and pain to Me."
      },
      {
        verses: [
          { text: "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.", reference: "Matthew 7:7" },
          { text: "Call to me and I will answer you and tell you great and unsearchable things you do not know.", reference: "Jeremiah 33:3" }
        ],
        encouragement: "Pray to Me this year. Ask Me for what you need. Seek Me and you will find Me. Call to Me and I will answer you."
      },
      {
        verses: [
          { text: "The Lord will fulfill his purpose for me; your love, O Lord, endures forever.", reference: "Psalm 138:8" },
          { text: "Many are the plans in a person's heart, but it is the Lord's purpose that prevails.", reference: "Proverbs 19:21" }
        ],
        encouragement: "I have a purpose for your life, and I will make it happen. This year, let My plans be your plans. My purpose will win."
      },
      {
        verses: [
          { text: "You will seek me and find me when you seek me with all your heart.", reference: "Jeremiah 29:13" },
          { text: "Draw near to God and he will draw near to you.", reference: "James 4:8" }
        ],
        encouragement: "When you look for Me this year, you will find Me. When you come close to Me, I will come close to you. Seek Me with all your heart."
      },
      {
        verses: [
          { text: "I will instruct you and teach you in the way you should go; I will counsel you with my loving eye on you.", reference: "Psalm 32:8" },
          { text: "Trust in the Lord with all your heart and lean not on your own understanding.", reference: "Proverbs 3:5" }
        ],
        encouragement: "I will teach you and guide you this year. I will show you the way to go. Trust Me with all your heart, not your own understanding."
      },
      {
        verses: [
          { text: "The Lord is good to all; he has compassion on all he has made.", reference: "Psalm 145:9" },
          { text: "Because of the Lord's great love we are not consumed, for his compassions never fail.", reference: "Lamentations 3:22" }
        ],
        encouragement: "I am good to you. I have compassion on you. My love for you never fails. This year, remember My goodness and My compassion."
      },
      {
        verses: [
          { text: "I will give you a new heart and put a new spirit in you.", reference: "Ezekiel 36:26" },
          { text: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!", reference: "2 Corinthians 5:17" }
        ],
        encouragement: "I can make you new this year. I can give you a new heart and a new spirit. The old you is gone. The new you is here."
      },
      {
        verses: [
          { text: "The Lord will watch over your coming and going both now and forevermore.", reference: "Psalm 121:8" },
          { text: "The Lord will keep you from all harm—he will watch over your life.", reference: "Psalm 121:7" }
        ],
        encouragement: "I watch over you every moment. I watch when you come and when you go. This year, I will keep you safe. I will watch over your life."
      },
      {
        verses: [
          { text: "For I am the Lord your God who takes hold of your right hand and says to you, Do not fear; I will help you.", reference: "Isaiah 41:13" },
          { text: "I will strengthen you and help you; I will uphold you with my righteous right hand.", reference: "Isaiah 41:10" }
        ],
        encouragement: "I hold your hand this year. Don't be afraid. I will help you. I will strengthen you and hold you up. You're safe with Me."
      },
      {
        verses: [
          { text: "The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters.", reference: "Psalm 23:1-2" },
          { text: "Surely goodness and love will follow me all the days of my life.", reference: "Psalm 23:6" }
        ],
        encouragement: "I am your shepherd. This year, I will lead you to good places. I will give you rest. My goodness and love will follow you every day."
      },
      {
        verses: [
          { text: "I will never forget you. See, I have engraved you on the palms of my hands.", reference: "Isaiah 49:15-16" },
          { text: "The Lord will not abandon his people, nor will he forsake his inheritance.", reference: "Psalm 94:14" }
        ],
        encouragement: "I will never forget you. I have you written on My hands. This year, remember that I will never abandon you. You are Mine forever."
      },
      {
        verses: [
          { text: "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain.", reference: "Revelation 21:4" },
          { text: "Weeping may stay for the night, but rejoicing comes in the morning.", reference: "Psalm 30:5" }
        ],
        encouragement: "Your tears matter to Me. This year, I will wipe away your tears. The night of crying will end, and morning joy will come."
      },
      {
        verses: [
          { text: "I will give you the treasures of darkness, riches stored in secret places.", reference: "Isaiah 45:3" },
          { text: "The Lord will open the heavens, the storehouse of his bounty, to send rain on your land.", reference: "Deuteronomy 28:12" }
        ],
        encouragement: "I have treasures for you this year. I will open My storehouse and bless you. Trust Me to provide in ways you can't imagine."
      },
      {
        verses: [
          { text: "I will restore to you the years that the swarming locust has eaten.", reference: "Joel 2:25" },
          { text: "Instead of your shame you will receive a double portion, and instead of disgrace you will rejoice in your inheritance.", reference: "Isaiah 61:7" }
        ],
        encouragement: "I can restore what you lost. This year, I will give you back what was taken. Instead of shame, you will have double blessings."
      },
      {
        verses: [
          { text: "I will make rivers flow on barren heights, and springs within the valleys.", reference: "Isaiah 41:18" },
          { text: "I will turn the desert into pools of water, and the parched ground into springs.", reference: "Isaiah 41:18" }
        ],
        encouragement: "I can make water flow in dry places. This year, I will turn your deserts into springs. Where there's nothing, I will bring life."
      },
      {
        verses: [
          { text: "I will put my law in their minds and write it on their hearts. I will be their God, and they will be my people.", reference: "Jeremiah 31:33" },
          { text: "I will give you a new heart and put a new spirit in you.", reference: "Ezekiel 36:26" }
        ],
        encouragement: "I will write My law on your heart this year. I will give you a new heart. You will be My people, and I will be your God."
      },
      {
        verses: [
          { text: "I will be with you always, to the very end of the age.", reference: "Matthew 28:20" },
          { text: "The eternal God is your refuge, and underneath are the everlasting arms.", reference: "Deuteronomy 33:27" }
        ],
        encouragement: "I will be with you always, every single day this year. I am your safe place. My arms are under you, holding you up."
      },
      {
        verses: [
          { text: "I will give you rest from all your enemies around you.", reference: "Deuteronomy 25:19" },
          { text: "The Lord will fight for you; you need only to be still.", reference: "Exodus 14:14" }
        ],
        encouragement: "I will give you rest from your enemies this year. I will fight for you. You just need to be still and let Me work."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your name great, and you will be a blessing.", reference: "Genesis 12:2" }
        ],
        encouragement: "I will bless you this year. I will make your name great. And through you, I will bless others. You are My blessing to the world."
      },
      {
        verses: [
          { text: "I will pour out my Spirit on all people. Your sons and daughters will prophesy, your old men will dream dreams, your young men will see visions.", reference: "Joel 2:28" },
          { text: "You will receive power when the Holy Spirit comes on you.", reference: "Acts 1:8" }
        ],
        encouragement: "I will pour out My Spirit on you this year. You will receive power. You will see visions and dream dreams. My Spirit will fill you."
      },
      {
        verses: [
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" },
          { text: "The Lord will make you the head, not the tail.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will lift you up this year. You will be the head, not the tail. You will be at the top, not the bottom. I will exalt you."
      },
      {
        verses: [
          { text: "I will give you every place where you set your foot.", reference: "Joshua 1:3" },
          { text: "No one will be able to stand against you all the days of your life.", reference: "Joshua 1:5" }
        ],
        encouragement: "I will give you every place you step this year. No one will be able to stand against you. I am with you, so you will succeed."
      },
      {
        verses: [
          { text: "I will open doors for you that no one can shut.", reference: "Revelation 3:8" },
          { text: "I have placed before you an open door that no one can shut.", reference: "Revelation 3:8" }
        ],
        encouragement: "I will open doors for you this year that no one can close. I have opportunities waiting for you. Walk through the doors I open."
      },
      {
        verses: [
          { text: "I will satisfy your needs in a sun-scorched land and will strengthen your frame.", reference: "Isaiah 58:11" },
          { text: "You will be like a well-watered garden, like a spring whose waters never fail.", reference: "Isaiah 58:11" }
        ],
        encouragement: "I will satisfy your needs this year, even in hard times. I will strengthen you. You will be like a garden with water that never runs out."
      },
      {
        verses: [
          { text: "I will make your light shine like the dawn, and your healing will quickly appear.", reference: "Isaiah 58:8" },
          { text: "Your light will rise in the darkness, and your night will become like the noonday.", reference: "Isaiah 58:10" }
        ],
        encouragement: "Your light will shine this year. Your healing will come quickly. Even in darkness, your light will rise. Your night will become like day."
      },
      {
        verses: [
          { text: "I will guide you always; I will satisfy your needs in a sun-scorched land.", reference: "Isaiah 58:11" },
          { text: "I will lead the blind by ways they have not known, along unfamiliar paths I will guide them.", reference: "Isaiah 42:16" }
        ],
        encouragement: "I will guide you always this year. Even on paths you don't know, I will lead you. I will satisfy your needs and show you the way."
      },
      {
        verses: [
          { text: "I will give you a wise and discerning heart.", reference: "1 Kings 3:12" },
          { text: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault.", reference: "James 1:5" }
        ],
        encouragement: "I will give you wisdom this year. When you need to make decisions, ask Me. I will give you wisdom generously, without finding fault."
      },
      {
        verses: [
          { text: "I will make you fruitful and multiply you.", reference: "Genesis 17:2" },
          { text: "I will bless you and make your name great, and you will be a blessing.", reference: "Genesis 12:2" }
        ],
        encouragement: "I will make you fruitful this year. I will multiply you and bless you. Your name will be great, and you will be a blessing to many."
      },
      {
        verses: [
          { text: "I will be your God, and you will be my people.", reference: "Jeremiah 30:22" },
          { text: "I will walk among you and be your God, and you will be my people.", reference: "Leviticus 26:12" }
        ],
        encouragement: "I will be your God this year, and you will be My people. I will walk with you. We belong to each other forever."
      },
      {
        verses: [
          { text: "I will give you the crown of life.", reference: "Revelation 2:10" },
          { text: "Now there is in store for me the crown of righteousness.", reference: "2 Timothy 4:8" }
        ],
        encouragement: "I have a crown waiting for you. This year, stay faithful. The crown of life and righteousness is yours."
      },
      {
        verses: [
          { text: "I will give you the right to sit with me on my throne.", reference: "Revelation 3:21" },
          { text: "To him who overcomes, I will give the right to sit with me on my throne.", reference: "Revelation 3:21" }
        ],
        encouragement: "If you overcome this year, I will give you the right to sit with Me on My throne. You are royalty with Me."
      },
      {
        verses: [
          { text: "I will give you a new name.", reference: "Revelation 2:17" },
          { text: "I will give you a name and a praise among all peoples of the earth.", reference: "Zephaniah 3:20" }
        ],
        encouragement: "I will give you a new name this year. A name of praise. You are known and loved by Me."
      },
      {
        verses: [
          { text: "I will make you into a threshing sledge, new and sharp.", reference: "Isaiah 41:15" },
          { text: "You will thresh the mountains and crush them, and reduce the hills to chaff.", reference: "Isaiah 41:15" }
        ],
        encouragement: "I will make you strong this year. You will overcome mountains and crush obstacles. Nothing will be too hard for you."
      },
      {
        verses: [
          { text: "I will make you ride on the heights of the earth.", reference: "Isaiah 58:14" },
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will lift you up this year. You will ride on the heights. You will be at the top, never at the bottom. I will exalt you."
      },
      {
        verses: [
          { text: "I will make you an eternal excellency, a joy from generation to generation.", reference: "Isaiah 60:15" },
          { text: "I will make you the pride of the earth, a joy from generation to generation.", reference: "Isaiah 60:15" }
        ],
        encouragement: "I will make you excellent this year. You will be a joy for generations. Your legacy will be great."
      },
      {
        verses: [
          { text: "I will make you like a signet ring, for I have chosen you.", reference: "Haggai 2:23" },
          { text: "I have chosen you and not rejected you.", reference: "Isaiah 41:9" }
        ],
        encouragement: "I have chosen you this year. You are like My signet ring—precious and important. I have not rejected you."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your descendants as numerous as the stars in the sky.", reference: "Genesis 15:5" }
        ],
        encouragement: "I will make you great this year. I will bless you and make your descendants many. You will be a blessing to the world."
      },
      {
        verses: [
          { text: "I will make you fruitful in the land of your suffering.", reference: "Genesis 41:52" },
          { text: "I will restore to you the years that the locust has eaten.", reference: "Joel 2:25" }
        ],
        encouragement: "Even in hard places, I will make you fruitful this year. I will restore what was lost. Your suffering will turn to blessing."
      },
      {
        verses: [
          { text: "I will make you a light for the Gentiles, that my salvation may reach to the ends of the earth.", reference: "Isaiah 49:6" },
          { text: "You are the light of the world. A town built on a hill cannot be hidden.", reference: "Matthew 5:14" }
        ],
        encouragement: "I will make you a light this year. You will shine for all to see. My salvation will reach others through you."
      },
      {
        verses: [
          { text: "I will make you into a wall of bronze.", reference: "Jeremiah 15:20" },
          { text: "I will make you a fortified wall of bronze; they will fight against you but will not overcome you.", reference: "Jeremiah 15:20" }
        ],
        encouragement: "I will make you strong like a wall of bronze this year. People may fight against you, but they will not win. I am with you."
      },
      {
        verses: [
          { text: "I will make you into a threshing sledge, new and sharp, with many teeth.", reference: "Isaiah 41:15" },
          { text: "You will thresh the mountains and crush them, and reduce the hills to chaff.", reference: "Isaiah 41:15" }
        ],
        encouragement: "I will make you sharp and strong this year. You will crush mountains and obstacles. Nothing will stand in your way."
      },
      {
        verses: [
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" },
          { text: "The Lord will make you the head, not the tail. If you pay attention to the commands of the Lord your God, you will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will make you the head this year, not the tail. You will always be at the top. Follow My commands and I will lift you up."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your name great, and you will be a blessing.", reference: "Genesis 12:2" }
        ],
        encouragement: "I will make you great this year. I will bless you and make your name great. Through you, I will bless the whole world."
      },
      {
        verses: [
          { text: "I will make you fruitful and multiply you.", reference: "Genesis 17:2" },
          { text: "I will make you very fruitful; I will make nations of you, and kings will come from you.", reference: "Genesis 17:6" }
        ],
        encouragement: "I will make you very fruitful this year. I will multiply you. Nations and kings will come from you. You will be blessed beyond measure."
      },
      {
        verses: [
          { text: "I will make you into a threshing sledge, new and sharp, with many teeth.", reference: "Isaiah 41:15" },
          { text: "You will thresh the mountains and crush them, and reduce the hills to chaff.", reference: "Isaiah 41:15" }
        ],
        encouragement: "I will make you powerful this year. You will crush mountains and obstacles. Nothing will be too hard for you with Me."
      },
      {
        verses: [
          { text: "I will make you ride on the heights of the earth.", reference: "Isaiah 58:14" },
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will lift you to the heights this year. You will be at the top, never at the bottom. I will exalt you high above."
      },
      {
        verses: [
          { text: "I will make you an eternal excellency, a joy from generation to generation.", reference: "Isaiah 60:15" },
          { text: "I will make you the pride of the earth, a joy from generation to generation.", reference: "Isaiah 60:15" }
        ],
        encouragement: "I will make you excellent forever this year. You will be a joy for all generations. Your legacy will last forever."
      },
      {
        verses: [
          { text: "I will make you like a signet ring, for I have chosen you.", reference: "Haggai 2:23" },
          { text: "I have chosen you and not rejected you.", reference: "Isaiah 41:9" }
        ],
        encouragement: "You are My chosen one this year. You are like My signet ring—precious and valuable. I have chosen you, not rejected you."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your descendants as numerous as the stars in the sky and as the sand on the seashore.", reference: "Genesis 22:17" }
        ],
        encouragement: "I will make you into a great nation this year. Your descendants will be as many as the stars. I will bless you beyond measure."
      },
      {
        verses: [
          { text: "I will make you fruitful in the land of your suffering.", reference: "Genesis 41:52" },
          { text: "I will restore to you the years that the swarming locust has eaten, the great locust and the young locust, the other locusts and the locust swarm.", reference: "Joel 2:25" }
        ],
        encouragement: "Even where you suffer, I will make you fruitful this year. I will restore all the years that were lost. Nothing is wasted with Me."
      },
      {
        verses: [
          { text: "I will make you a light for the Gentiles, that my salvation may reach to the ends of the earth.", reference: "Isaiah 49:6" },
          { text: "You are the light of the world. A town built on a hill cannot be hidden.", reference: "Matthew 5:14" }
        ],
        encouragement: "I will make you a light this year. You will shine so bright that everyone will see. My salvation will reach the whole world through you."
      },
      {
        verses: [
          { text: "I will make you into a wall of bronze.", reference: "Jeremiah 15:20" },
          { text: "I will make you a fortified wall of bronze; they will fight against you but will not overcome you, for I am with you to rescue and save you.", reference: "Jeremiah 15:20" }
        ],
        encouragement: "I will make you strong like bronze this year. People may fight you, but they won't win. I am with you to rescue and save you."
      },
      {
        verses: [
          { text: "I will make you into a threshing sledge, new and sharp, with many teeth.", reference: "Isaiah 41:15" },
          { text: "You will thresh the mountains and crush them, and reduce the hills to chaff.", reference: "Isaiah 41:15" }
        ],
        encouragement: "I will make you sharp and powerful this year. You will crush every mountain and obstacle. Nothing will stand against you."
      },
      {
        verses: [
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" },
          { text: "The Lord will make you the head, not the tail. If you pay attention to the commands of the Lord your God that I give you this day and carefully follow them, you will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will make you the head this year, not the tail. Follow My commands and you will always be at the top. I will lift you up high."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your name great, and you will be a blessing. I will bless those who bless you, and whoever curses you I will curse.", reference: "Genesis 12:2-3" }
        ],
        encouragement: "I will make you great this year. Your name will be great, and you will be a blessing. I will bless those who bless you and curse those who curse you."
      },
      {
        verses: [
          { text: "I will make you fruitful and multiply you.", reference: "Genesis 17:2" },
          { text: "I will make you very fruitful; I will make nations of you, and kings will come from you.", reference: "Genesis 17:6" }
        ],
        encouragement: "I will make you very fruitful this year. I will multiply you into nations. Kings will come from you. You will be blessed beyond measure."
      },
      {
        verses: [
          { text: "I will make you ride on the heights of the earth.", reference: "Isaiah 58:14" },
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will lift you to the highest places this year. You will ride on the heights. You will be at the top, never at the bottom."
      },
      {
        verses: [
          { text: "I will make you an eternal excellency, a joy from generation to generation.", reference: "Isaiah 60:15" },
          { text: "I will make you the pride of the earth, a joy from generation to generation.", reference: "Isaiah 60:15" }
        ],
        encouragement: "I will make you excellent forever this year. You will be the pride of the earth and a joy for all generations. Your legacy will never end."
      },
      {
        verses: [
          { text: "I will make you like a signet ring, for I have chosen you.", reference: "Haggai 2:23" },
          { text: "I have chosen you and not rejected you. So do not fear, for I am with you; do not be dismayed, for I am your God.", reference: "Isaiah 41:9-10" }
        ],
        encouragement: "You are My chosen one this year. You are like My signet ring—precious and important. Don't be afraid. I am with you and I am your God."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your descendants as numerous as the stars in the sky and as the sand on the seashore. Your descendants will take possession of the cities of their enemies.", reference: "Genesis 22:17" }
        ],
        encouragement: "I will make you into a great nation this year. Your descendants will be as many as the stars. They will be strong and take possession of cities. I will bless you beyond measure."
      },
      {
        verses: [
          { text: "I will make you fruitful in the land of your suffering.", reference: "Genesis 41:52" },
          { text: "I will restore to you the years that the swarming locust has eaten, the great locust and the young locust, the other locusts and the locust swarm—my great army that I sent among you.", reference: "Joel 2:25" }
        ],
        encouragement: "Even in the hardest places, I will make you fruitful this year. I will restore every year that was lost. Nothing is wasted. I will give it all back to you."
      },
      {
        verses: [
          { text: "I will make you a light for the Gentiles, that my salvation may reach to the ends of the earth.", reference: "Isaiah 49:6" },
          { text: "You are the light of the world. A town built on a hill cannot be hidden. Neither do people light a lamp and put it under a bowl. Instead they put it on its stand, and it gives light to everyone in the house.", reference: "Matthew 5:14-15" }
        ],
        encouragement: "I will make you a bright light this year. You will shine for all to see. My salvation will reach the whole world through you. Don't hide your light—let it shine!"
      },
      {
        verses: [
          { text: "I will make you into a wall of bronze.", reference: "Jeremiah 15:20" },
          { text: "I will make you a fortified wall of bronze; they will fight against you but will not overcome you, for I am with you to rescue and save you. I will save you from the hands of the wicked and redeem you from the grasp of the cruel.", reference: "Jeremiah 15:20-21" }
        ],
        encouragement: "I will make you strong like a wall of bronze this year. People may fight you, but they won't win. I am with you to rescue and save you from the wicked and cruel."
      },
      {
        verses: [
          { text: "I will make you into a threshing sledge, new and sharp, with many teeth.", reference: "Isaiah 41:15" },
          { text: "You will thresh the mountains and crush them, and reduce the hills to chaff. You will winnow them, the wind will pick them up, and a gale will blow them away.", reference: "Isaiah 41:15-16" }
        ],
        encouragement: "I will make you sharp and powerful this year. You will crush every mountain and obstacle. The wind will blow your enemies away. Nothing will stand against you."
      },
      {
        verses: [
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" },
          { text: "The Lord will make you the head, not the tail. If you pay attention to the commands of the Lord your God that I give you this day and carefully follow them, you will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will make you the head this year, not the tail. Follow My commands carefully and you will always be at the top. I will lift you up high above all others."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your name great, and you will be a blessing. I will bless those who bless you, and whoever curses you I will curse; and all peoples on earth will be blessed through you.", reference: "Genesis 12:2-3" }
        ],
        encouragement: "I will make you into a great nation this year. Your name will be great, and you will be a blessing. I will bless those who bless you and curse those who curse you. All people on earth will be blessed through you."
      },
      {
        verses: [
          { text: "I will make you fruitful and multiply you.", reference: "Genesis 17:2" },
          { text: "I will make you very fruitful; I will make nations of you, and kings will come from you. I will establish my covenant as an everlasting covenant between me and you and your descendants after you.", reference: "Genesis 17:6-7" }
        ],
        encouragement: "I will make you very fruitful this year. I will multiply you into nations. Kings will come from you. My covenant with you will last forever, for you and all your descendants."
      },
      {
        verses: [
          { text: "I will make you ride on the heights of the earth.", reference: "Isaiah 58:14" },
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will lift you to the highest places this year. You will ride on the heights of the earth. You will be at the top, never at the bottom. I will exalt you above all."
      },
      {
        verses: [
          { text: "I will make you an eternal excellency, a joy from generation to generation.", reference: "Isaiah 60:15" },
          { text: "I will make you the pride of the earth, a joy from generation to generation. Your sun will never set again, and your moon will wane no more; the Lord will be your everlasting light, and your days of sorrow will end.", reference: "Isaiah 60:15, 20" }
        ],
        encouragement: "I will make you excellent forever this year. You will be the pride of the earth and a joy for all generations. Your light will never go out. Your sorrow will end, and I will be your light forever."
      },
      {
        verses: [
          { text: "I will make you like a signet ring, for I have chosen you.", reference: "Haggai 2:23" },
          { text: "I have chosen you and not rejected you. So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.", reference: "Isaiah 41:9-10" }
        ],
        encouragement: "You are My chosen one this year. You are like My signet ring—precious and valuable. Don't be afraid or dismayed. I am with you, I am your God, and I will strengthen and help you. I will hold you up with My righteous right hand."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your name great, and you will be a blessing. I will bless those who bless you, and whoever curses you I will curse; and all peoples on earth will be blessed through you.", reference: "Genesis 12:2-3" }
        ],
        encouragement: "I will make you into a great nation this year. Your name will be great, and you will be a blessing to the whole world. I will bless those who bless you and curse those who curse you. All people on earth will be blessed through you."
      },
      {
        verses: [
          { text: "I will make you fruitful and multiply you.", reference: "Genesis 17:2" },
          { text: "I will make you very fruitful; I will make nations of you, and kings will come from you. I will establish my covenant as an everlasting covenant between me and you and your descendants after you for the generations to come, to be your God and the God of your descendants after you.", reference: "Genesis 17:6-7" }
        ],
        encouragement: "I will make you very fruitful this year. I will multiply you into many nations. Kings will come from you. My covenant with you will last forever—for you, your children, and all generations. I will be your God forever."
      },
      {
        verses: [
          { text: "I will make you ride on the heights of the earth.", reference: "Isaiah 58:14" },
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will lift you to the highest places this year. You will ride on the heights of the earth. You will be the head, not the tail. You will always be at the top, never at the bottom. I will exalt you above all."
      },
      {
        verses: [
          { text: "I will make you an eternal excellency, a joy from generation to generation.", reference: "Isaiah 60:15" },
          { text: "I will make you the pride of the earth, a joy from generation to generation. Your sun will never set again, and your moon will wane no more; the Lord will be your everlasting light, and your days of sorrow will end.", reference: "Isaiah 60:15, 20" }
        ],
        encouragement: "I will make you excellent forever this year. You will be the pride of the earth and a joy for all generations. Your sun will never set. Your moon will never wane. I will be your everlasting light, and your days of sorrow will end forever."
      },
      {
        verses: [
          { text: "I will make you like a signet ring, for I have chosen you.", reference: "Haggai 2:23" },
          { text: "I have chosen you and not rejected you. So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.", reference: "Isaiah 41:9-10" }
        ],
        encouragement: "You are My chosen one this year. You are like My signet ring—the most precious thing I own. Don't be afraid or dismayed. I am with you, I am your God, and I will strengthen and help you. I will hold you up with My righteous right hand, and no one can snatch you away."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your name great, and you will be a blessing. I will bless those who bless you, and whoever curses you I will curse; and all peoples on earth will be blessed through you.", reference: "Genesis 12:2-3" }
        ],
        encouragement: "I will make you into a great nation this year. Your name will be great throughout the earth, and you will be a blessing to everyone. I will bless those who bless you and curse those who curse you. All people on earth will be blessed through you and your descendants."
      },
      {
        verses: [
          { text: "I will make you fruitful and multiply you.", reference: "Genesis 17:2" },
          { text: "I will make you very fruitful; I will make nations of you, and kings will come from you. I will establish my covenant as an everlasting covenant between me and you and your descendants after you for the generations to come, to be your God and the God of your descendants after you.", reference: "Genesis 17:6-7" }
        ],
        encouragement: "I will make you very fruitful this year. I will multiply you into many nations. Kings and queens will come from you. My covenant with you will last forever—for you, your children, and all future generations. I will be your God and the God of your descendants forever and ever."
      },
      {
        verses: [
          { text: "I will make you ride on the heights of the earth.", reference: "Isaiah 58:14" },
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will lift you to the highest places this year. You will ride on the heights of the earth, above all obstacles and challenges. You will be the head, not the tail. You will always be at the top, never at the bottom. I will exalt you high above everyone and everything."
      },
      {
        verses: [
          { text: "I will make you an eternal excellency, a joy from generation to generation.", reference: "Isaiah 60:15" },
          { text: "I will make you the pride of the earth, a joy from generation to generation. Your sun will never set again, and your moon will wane no more; the Lord will be your everlasting light, and your days of sorrow will end.", reference: "Isaiah 60:15, 20" }
        ],
        encouragement: "I will make you excellent forever this year. You will be the pride of the earth and a joy for all generations to come. Your sun will never set again. Your moon will never wane. I will be your everlasting light that never goes out, and your days of sorrow will end forever. You will have eternal joy and peace."
      },
      {
        verses: [
          { text: "I will make you like a signet ring, for I have chosen you.", reference: "Haggai 2:23" },
          { text: "I have chosen you and not rejected you. So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.", reference: "Isaiah 41:9-10" }
        ],
        encouragement: "You are My chosen one this year. You are like My signet ring—the most precious and valuable thing I own. I have chosen you and not rejected you. So do not fear, for I am with you always. Do not be dismayed, for I am your God. I will strengthen you and help you in every situation. I will uphold you with My righteous right hand, and no one can snatch you away from Me. You are safe and secure in My love."
      },
      {
        verses: [
          { text: "I will make you into a great nation and I will bless you.", reference: "Genesis 12:2" },
          { text: "I will make your name great, and you will be a blessing. I will bless those who bless you, and whoever curses you I will curse; and all peoples on earth will be blessed through you.", reference: "Genesis 12:2-3" }
        ],
        encouragement: "I will make you into a great nation this year. Your name will be great and famous throughout the whole earth, and you will be a blessing to everyone you meet. I will bless those who bless you and curse those who curse you. All people on earth will be blessed through you and your descendants. You are My chosen instrument to bless the world."
      },
      {
        verses: [
          { text: "I will make you fruitful and multiply you.", reference: "Genesis 17:2" },
          { text: "I will make you very fruitful; I will make nations of you, and kings will come from you. I will establish my covenant as an everlasting covenant between me and you and your descendants after you for the generations to come, to be your God and the God of your descendants after you.", reference: "Genesis 17:6-7" }
        ],
        encouragement: "I will make you very fruitful this year. I will multiply you into many nations. Kings and queens will come from you and rule with wisdom and justice. My covenant with you will last forever—for you, your children, and all future generations. I will be your God and the God of your descendants forever and ever. This promise will never be broken."
      },
      {
        verses: [
          { text: "I will make you ride on the heights of the earth.", reference: "Isaiah 58:14" },
          { text: "I will make you the head, not the tail. You will always be at the top, never at the bottom.", reference: "Deuteronomy 28:13" }
        ],
        encouragement: "I will lift you to the highest places this year. You will ride on the heights of the earth, soaring above all obstacles, challenges, and difficulties. You will be the head, not the tail. You will always be at the top, never at the bottom. I will exalt you high above everyone and everything. Your position is secure in Me."
      },
      {
        verses: [
          { text: "I will make you an eternal excellency, a joy from generation to generation.", reference: "Isaiah 60:15" },
          { text: "I will make you the pride of the earth, a joy from generation to generation. Your sun will never set again, and your moon will wane no more; the Lord will be your everlasting light, and your days of sorrow will end.", reference: "Isaiah 60:15, 20" }
        ],
        encouragement: "I will make you excellent forever this year. You will be the pride of the earth and a joy for all generations to come. Your sun will never set again—your light will shine forever. Your moon will never wane—your influence will never decrease. I will be your everlasting light that never goes out, and your days of sorrow will end forever. You will have eternal joy, peace, and happiness in Me."
      },
      {
        verses: [
          { text: "I will make you like a signet ring, for I have chosen you.", reference: "Haggai 2:23" },
          { text: "I have chosen you and not rejected you. So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.", reference: "Isaiah 41:9-10" }
        ],
        encouragement: "You are My chosen one this year. You are like My signet ring—the most precious and valuable thing I own, used to seal important documents and show My authority. I have chosen you and not rejected you. So do not fear, for I am with you always, every moment of every day. Do not be dismayed, for I am your God, your protector, and your provider. I will strengthen you and help you in every situation you face. I will uphold you with My righteous right hand, and no one can snatch you away from Me. You are safe, secure, and loved in My arms forever."
      }
    ];

    const closingBlessings = [
      "May you feel My presence with you each day of this new year. May you find rest in My love, strength in My Word, and peace in My promises. I am with you always, even to the end of the age. Walk in faith, my child, and know that you are deeply loved.",
      "As you journey through this year, may you experience My grace in new ways. May My Word be a lamp to your feet and a light to your path. You are held, you are loved, and you are never alone. Blessings upon you, my precious child.",
      "I will be with you through every season of this year—in the moments of joy and in the times of challenge. Trust in Me, lean on My Word, and rest in My love. You are My beloved, and I am always with you. Peace be with you, now and always.",
      "I love you, my child. This year, remember that. When things get hard, remember My love. When things go well, remember My love. My love for you never changes. You are Mine forever.",
      "Walk with Me this year. Talk to Me every day. Read My Word. Pray to Me. The more time you spend with Me, the more you will know Me. And knowing Me is the best thing in life.",
      "I am here for you, always. This year, come to Me with everything—your joys, your worries, your dreams, your fears. I want to hear it all. I am your Father, and I care about every part of your life.",
      "Don't worry about tomorrow. I've got it. Just focus on today. Trust Me with your future. I know what's best for you, and I will take care of you. Rest in that truth this year.",
      "You are not alone. I am with you every step of this year. When you feel lonely, remember I am here. When you feel scared, remember I am here. I will never leave you.",
      "I will bless you this year. I will provide for you. I will protect you. I will guide you. Just trust Me and follow Me. I will take care of everything else.",
      "This year, let Me love you. Let Me show you how much I care. Let Me be your everything. When you have Me, you have all you need. Rest in My love, my child.",
      "I see you. I know you. I understand you. This year, remember that I see everything—your struggles, your victories, your heart. And I love you through it all.",
      "You are My child, and I am proud of you. This year, remember who you are—you are Mine. You are loved. You are chosen. You are special. Walk in that truth.",
      "I will help you this year. When you need strength, I will give it. When you need wisdom, I will give it. When you need peace, I will give it. Just ask Me.",
      "This year, be brave. Be kind. Be faithful. Be you. I made you special, and I want you to be the person I created you to be. Don't try to be someone else.",
      "I will never give up on you. This year, no matter how many times you mess up, I will still love you. I will still help you. I will still be here. My love never fails.",
      "You are important to Me. This year, remember that. You matter. Your life matters. Your dreams matter. Your heart matters. Everything about you matters to Me.",
      "I will guide you this year. When you don't know which way to go, ask Me. I will show you the path. I will light your way. Just follow My lead.",
      "This year, find your joy in Me. Not in things. Not in people. Not in success. In Me. When you have Me, you have joy that lasts forever.",
      "I am your safe place. This year, when the world feels scary, run to Me. When you're tired, rest in Me. When you're hurt, let Me heal you. I am your refuge.",
      "You are enough, just as you are. This year, don't try to be perfect. Don't try to earn My love. You already have it. Just be you, and let Me love you.",
      "I will fight for you this year. When enemies come against you, I will protect you. When problems arise, I will solve them. You don't have to fight alone.",
      "This year, trust Me more. Trust My plans. Trust My timing. Trust My love. When you trust Me, amazing things happen. Just let go and trust.",
      "I will provide for you this year. You don't need to worry about money, food, or clothes. I know what you need, and I will give it to you. Trust Me to provide.",
      "You are My masterpiece. This year, remember that I made you special. I don't make mistakes. You are exactly who I want you to be. Be proud of who you are in Me.",
      "I will heal you this year. Your broken heart, your broken body, your broken dreams—I can heal them all. Bring your brokenness to Me, and I will make you whole.",
      "This year, let Me be your first thought in the morning and your last thought at night. Think about Me throughout the day. The more you think about Me, the more peace you'll have.",
      "I will never stop loving you. This year, no matter what you do or don't do, My love for you stays the same. You can't earn it, and you can't lose it. It's yours forever.",
      "You are My child, and I am your Father. This year, remember that relationship. Talk to Me like a child talks to their dad. I want to hear from you.",
      "I will give you peace this year. Not the kind the world gives, but real peace. Peace that doesn't make sense. Peace that stays even when life is hard.",
      "This year, be thankful. Thank Me for the big things and the small things. Thank Me for the good things and the hard things. Gratitude changes everything.",
      "I will protect you this year. I will watch over you day and night. You can sleep in peace knowing I am watching. Nothing can hurt you when you're with Me.",
      "You are beautiful to Me. This year, remember that. Not because of how you look, but because of who you are—My child. You are beautiful inside and out.",
      "I will answer your prayers this year. Not always the way you want, but always the way that's best. Trust My answers, even when you don't understand them.",
      "This year, let Me be your strength. When you feel weak, lean on Me. When you feel tired, rest in Me. My strength is perfect, and it's yours.",
      "I will never leave you. This year, remember that promise. No matter what happens, I am here. No matter how you feel, I am here. You are never alone.",
      "You are My joy. This year, remember how much I love being with you. You bring Me joy. Your life matters to Me. You are important to Me.",
      "I will give you wisdom this year. When you need to make decisions, ask Me. I will show you what to do. I will guide you in the right direction.",
      "This year, don't be afraid to dream big. I put those dreams in your heart. Trust Me to help you reach them. With Me, all things are possible.",
      "I will bless you this year so you can bless others. When I give you good things, share them. When I help you, help others. That's how My kingdom works.",
      "You are My light in the world. This year, shine bright. Let people see Me through you. Be kind. Be loving. Be like Me. Shine for all to see.",
      "I will never forget you. This year, remember that I think about you all the time. You are always on My mind. You are never forgotten. You are always loved.",
      "This year, let Me be your everything. Your provider, your protector, your guide, your friend, your Father. When you have Me, you have all you need.",
      "I will make you strong this year. Not in your own strength, but in Mine. When you're weak, I'm strong. When you can't, I can. Trust My strength.",
      "You are My chosen one. This year, walk in that truth. You are special. You are important. You are Mine. Don't let anyone tell you otherwise.",
      "I will give you hope this year. When things look dark, I will be your light. When things look hopeless, I will be your hope. I am your anchor.",
      "This year, spend time with Me. Talk to Me. Listen to Me. Read My Word. The more time we spend together, the closer we'll become. I want that.",
      "I will never let you down. This year, trust that promise. I may not always do what you want, but I will always do what's best. My plans are perfect.",
      "You are My treasure. This year, remember how valuable you are to Me. I gave My Son for you. That's how much you're worth to Me. You are priceless.",
      "I will give you courage this year. When you're afraid, I will make you brave. When you want to quit, I will give you strength to keep going. I am with you.",
      "This year, let Me love you. Really love you. Let My love change you. Let My love heal you. Let My love make you new. My love is powerful.",
      "I will be your peace this year. When worry tries to take over, come to Me. I will calm your heart. I will give you peace that doesn't make sense.",
      "You are My child, and I am proud. This year, remember that. I'm not waiting for you to be perfect. I'm proud of you right now, just as you are.",
      "I will guide you this year. Step by step. Day by day. I will show you the way. Just follow Me. I know where we're going, and it's good.",
      "This year, find your worth in Me. Not in what you do. Not in what others think. In Me. You are valuable because I made you, and I love you.",
      "I will never stop working in your life. This year, I will keep making you better. I will keep teaching you. I will keep growing you. Trust My work.",
      "You are My beloved. This year, let that sink in. You are loved. Deeply. Completely. Forever. Nothing can change that. Rest in My love.",
      "I will give you rest this year. When you're tired, come to Me. When you're stressed, come to Me. I will give you rest for your soul. I am your rest.",
      "This year, let Me be your first priority. Put Me first, and I will take care of everything else. When you seek Me first, everything falls into place.",
      "I will never abandon you. This year, no matter what happens, I will be here. No matter how you feel, I will be here. You are never alone. Never.",
      "You are My masterpiece. This year, remember that I made you special. I don't make mistakes. You are exactly who I want you to be. Be proud.",
      "I will give you joy this year. Real joy. The kind that stays even when life is hard. The kind that comes from knowing Me. That's the best joy.",
      "This year, trust Me with your heart. Trust Me with your dreams. Trust Me with your future. I will take care of it all. Just trust Me.",
      "I will never stop being your Father. This year, remember that I am always here. Always loving. Always helping. Always caring. That's who I am.",
      "You are enough. This year, don't try to be more. Don't try to be less. Just be you. That's enough for Me. I love you just as you are.",
      "I will give you strength this year. When you feel weak, I will be strong. When you feel tired, I will carry you. My strength is yours.",
      "This year, let Me be your everything. Your source. Your strength. Your hope. Your joy. Your peace. Your love. When you have Me, you have all.",
      "I will never give up on you. This year, no matter how many times you fall, I will help you up. No matter how many mistakes you make, I will still love you.",
      "You are My child, and that's enough. This year, you don't need to prove anything. You don't need to earn My love. You already have it. Just rest in that.",
      "I will be with you every moment this year. Every second. Every breath. I am here. I am with you. I will never leave you. That's My promise.",
      "This year, let My love change you. Let it heal you. Let it make you new. My love is powerful. It can change anything. Let it change you.",
      "I will give you peace this year. Peace that doesn't make sense. Peace that stays even when everything around you is chaos. That's My peace.",
      "You are My joy. This year, remember how happy I am to be your Father. You bring Me joy. Your life brings Me joy. I love being with you.",
      "I will never stop loving you. This year, that promise stands. No matter what. No matter when. No matter how. My love for you never ends.",
      "This year, let Me be your guide. Follow Me. Trust Me. Obey Me. I know the way. I know what's best. Just follow My lead, and you'll be okay.",
      "I will provide for you this year. Everything you need. When you need it. How you need it. Trust Me to provide. I am your provider.",
      "You are My chosen one. This year, walk in that truth. You are special. You are important. You are Mine. Don't forget that. Ever.",
      "I will give you hope this year. When things look dark, I will be your light. When things look hopeless, I will be your hope. I am your anchor in every storm.",
      "This year, spend time with Me. Really spend time. Talk to Me. Listen to Me. Read My Word. The more time we spend together, the better it gets.",
      "I will never let you go. This year, no matter what happens, I will hold you. No matter how you feel, I will hold you. You are safe in My arms.",
      "You are My treasure. This year, remember how valuable you are. I gave everything for you. That's how much you're worth. You are priceless to Me.",
      "I will give you courage this year. When you're afraid, I will make you brave. When you want to quit, I will give you strength. I am with you always.",
      "This year, let Me love you completely. Let My love fill every part of your life. Let My love change you. Let My love make you whole. My love is enough.",
      "I will be your peace this year. When worry tries to take over, come to Me. I will calm your heart. I will quiet your mind. I will give you rest.",
      "You are My child, and I am proud. This year, remember that I'm proud of you right now. Not when you're perfect. Right now. Just as you are.",
      "I will guide you this year. Every step. Every turn. Every decision. I will show you the way. Just ask Me, and I will guide you.",
      "This year, find your worth in Me alone. Not in what you do. Not in what you have. Not in what others think. In Me. You are valuable because I love you.",
      "I will never stop working in your life. This year, I will keep making you better. I will keep teaching you. I will keep growing you. Trust My process.",
      "You are My beloved. This year, let that truth change everything. You are loved. Deeply. Completely. Forever. Nothing can separate you from My love.",
      "I will give you rest this year. Real rest. Rest for your body. Rest for your mind. Rest for your soul. Come to Me when you're tired, and I will give you rest.",
      "This year, put Me first in everything. In your time. In your money. In your relationships. In your decisions. When you put Me first, everything else falls into place.",
      "I will never abandon you. This year, that promise is yours. No matter what happens. No matter how you feel. No matter what you do. I will never leave you.",
      "You are My masterpiece. This year, remember that I made you special. I don't make mistakes. You are exactly who I want you to be. Be proud of who you are.",
      "I will give you joy this year. Real joy. The kind that comes from knowing Me. The kind that stays even when life is hard. That's the joy I give.",
      "This year, trust Me with everything. Your heart. Your dreams. Your future. Your past. Trust Me with it all. I will take care of it. I promise.",
      "I will never stop being your Father. This year, remember that I am always here. Always loving. Always helping. Always caring. That's who I am to you.",
      "You are enough, just as you are. This year, don't try to be more. Don't try to be less. Just be you. That's enough. More than enough. I love you.",
      "I will give you strength this year. When you feel weak, I will be strong. When you feel tired, I will carry you. My strength is perfect, and it's yours.",
      "This year, let Me be your everything. Your source. Your strength. Your hope. Your joy. Your peace. Your love. Your life. When you have Me, you have all.",
      "I will never give up on you. This year, no matter how many times you fall, I will help you up. No matter how many mistakes, I will still love you. I never give up.",
      "You are My child, and that's your identity. This year, you don't need to prove anything. You don't need to earn My love. You already have it. Just rest.",
      "I will be with you every single moment this year. Every second of every day. I am here. I am with you. I will never leave you. That's My promise to you.",
      "This year, let My love transform you. Let it heal every hurt. Let it fill every empty place. Let it make you completely new. My love changes everything.",
      "I will give you peace that passes understanding this year. Peace that doesn't make sense. Peace that stays even when everything around you is falling apart. That's My peace.",
      "You are My joy and My delight. This year, remember how happy I am to be your Father. You bring Me so much joy. Your life brings Me joy. I love you.",
      "I will never stop loving you, not for one second. This year, that promise is yours forever. No matter what. No matter when. No matter how. My love never ends.",
      "This year, let Me be your guide in everything. Follow Me. Trust Me. Obey Me. I know the way. I know what's best. Just follow My lead, and you'll be safe.",
      "I will provide everything you need this year. Not everything you want, but everything you need. When you need it. How you need it. Trust Me to provide perfectly.",
      "You are My chosen one, and that's your identity. This year, walk in that truth every day. You are special. You are important. You are Mine. Don't ever forget that.",
      "I will give you unshakeable hope this year. When things look completely dark, I will be your light. When things look hopeless, I will be your hope. I am your anchor that never moves.",
      "This year, make spending time with Me your top priority. Talk to Me throughout the day. Listen for My voice. Read My Word daily. The more time we spend together, the more you'll know Me and the more peace you'll have.",
      "I will never, ever let you go. This year, no matter what happens in your life, I will hold you tight. No matter how you feel about yourself, I will hold you. You are safe and secure in My arms forever, and nothing can snatch you away from Me."
    ];

    const opening = openingTemplates[Math.floor(Math.random() * openingTemplates.length)];
    const scriptureSet = scriptureSets[Math.floor(Math.random() * scriptureSets.length)];
    const closing = closingBlessings[Math.floor(Math.random() * closingBlessings.length)];

    return {
      opening,
      scriptures: scriptureSet.verses,
      encouragement: scriptureSet.encouragement,
      closing
    };
  }

  /**
   * Generate gratitude journal prompts
   */
  static generateGratitudePrompts() {
    return [
      "Today I am thankful for...",
      "Where did I experience God's grace today?",
      "What brought me peace today?",
      "Who showed me kindness today, and how did it reflect God's love?",
      "What moment today reminded me of God's faithfulness?",
      "What blessing, big or small, did I notice today?",
      "How did I see God's provision in my life today?",
      "What relationship am I grateful for today?",
      "What challenge did God help me overcome today?",
      "What beauty in creation reminded me of God's goodness today?"
    ];
  }

  /**
   * Generate New Year promises (Christian commitments)
   */
  static generatePromises() {
    return promiseTemplates.map(template => ({
      ...template,
      id: Math.random().toString(36).substr(2, 9)
    }));
  }

  /**
   * Generate Bible-based affirmations for a specific category
   */
  static generateAffirmations(category) {
    const categoryData = affirmationCategories[category];
    if (!categoryData) return [];

    return categoryData.affirmations.map(affirmation => ({
      ...affirmation,
      id: Math.random().toString(36).substr(2, 9),
      category: category
    }));
  }

  /**
   * Get all affirmation categories
   */
  static getAffirmationCategories() {
    return Object.keys(affirmationCategories).map(key => ({
      key,
      ...affirmationCategories[key]
    }));
  }

  /**
   * Generate a daily verse (rotates based on day of year)
   */
  static generateDailyVerse() {
    try {
      const verses = bibleVerses?.encouragement || [];
      
      // Fallback verse if no verses available
      if (!verses || verses.length === 0) {
        return {
          text: "For I know the plans I have for you,\" declares the Lord, \"plans to prosper you and not to harm you, plans to give you hope and a future.",
          reference: "Jeremiah 29:11"
        };
      }
      
      // Use day of year to get consistent verse per day
      const today = new Date();
      const startOfYear = new Date(today.getFullYear(), 0, 0);
      const dayOfYear = Math.floor((today - startOfYear) / (1000 * 60 * 60 * 24));
      const verseIndex = dayOfYear % verses.length;
      
      const selectedVerse = verses[verseIndex];
      if (!selectedVerse || !selectedVerse.text) {
        // Fallback if verse is invalid
        return {
          text: "For I know the plans I have for you,\" declares the Lord, \"plans to prosper you and not to harm you, plans to give you hope and a future.",
          reference: "Jeremiah 29:11"
        };
      }
      
      return {
        text: selectedVerse.text,
        reference: selectedVerse.reference || "Unknown"
      };
    } catch (error) {
      console.error('Error generating daily verse:', error);
      // Return fallback verse on error
      return {
        text: "For I know the plans I have for you,\" declares the Lord, \"plans to prosper you and not to harm you, plans to give you hope and a future.",
        reference: "Jeremiah 29:11"
      };
    }
  }
}

