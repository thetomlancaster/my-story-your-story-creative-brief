/* Editorial content for the prototype. In production this lives in the CMS. */
window.MSYS = window.MSYS || {};

MSYS.collections = [
  {id:"peace", title:"Stories of finding peace", title_de:"Geschichten vom Frieden finden", sub:"For minds that never switch off."},
  {id:"starting-again", title:"Stories of starting again", title_de:"Geschichten vom Neuanfang", sub:"When the plan fell apart."},
  {id:"freedom", title:"Stories of freedom", title_de:"Geschichten von Freiheit", sub:"From the things that held on too long."},
  {id:"forgiveness", title:"Stories of forgiveness", title_de:"Geschichten von Vergebung", sub:"Given, received, and still in progress."},
  {id:"purpose", title:"Stories of finding purpose", title_de:"Geschichten von Sinn", sub:"Successful, and still asking why."},
  {id:"unexpected", title:"Stories of unexpected faith", title_de:"Geschichten von unerwartetem Glauben", sub:"People who never thought they would."},
  {id:"hope-after-loss", title:"Stories of hope after loss", title_de:"Geschichten von Hoffnung nach Verlust", sub:"Grief that is honest, hope that is real."},
  {id:"zurich", title:"Stories from Zürich", title_de:"Geschichten aus Zürich", sub:"Where this begins. Kreis 1 to Winterthur."},
  {id:"world", title:"Stories from around the world", title_de:"Geschichten aus aller Welt", sub:"Lagos, London, Beirut, Stockholm."}
];

MSYS.topics = [
  {id:"peace", label:"Peace", de:"Frieden", q:"Is there a peace that doesn't depend on circumstances?"},
  {id:"purpose", label:"Purpose", de:"Sinn", q:"What is any of this for?"},
  {id:"identity", label:"Identity", de:"Identität", q:"Who am I when nobody is watching?"},
  {id:"relationships", label:"Relationships", de:"Beziehungen", q:"Can broken things be rebuilt?"},
  {id:"addiction", label:"Addiction", de:"Sucht", q:"What if I can't stop?"},
  {id:"forgiveness", label:"Forgiveness", de:"Vergebung", q:"How do you forgive what shouldn't have happened?"},
  {id:"grief", label:"Grief", de:"Trauer", q:"Where is God when someone dies?"},
  {id:"loneliness", label:"Loneliness", de:"Einsamkeit", q:"Why do I feel alone in a full room?"},
  {id:"freedom", label:"Freedom", de:"Freiheit", q:"What does it mean to be free?"},
  {id:"doubt", label:"Doubt", de:"Zweifel", q:"Is God even real?"},
  {id:"faith", label:"Faith", de:"Glaube", q:"What does it actually mean to believe?"},
  {id:"healing", label:"Healing", de:"Heilung", q:"Can what's broken in me heal?"},
  {id:"hope", label:"Hope", de:"Hoffnung", q:"Is there still something to hope for?"},
  {id:"starting-again", label:"Starting again", de:"Neuanfang", q:"Is it too late for me?"},
  {id:"anxiety", label:"Anxiety", de:"Angst", q:"How do I quiet my mind?"},
  {id:"meaning", label:"Meaning", de:"Bedeutung", q:"Is this it?"}
];

/* Natural-language search: phrase → topics. Deliberately simple, transparent and stateless.
   Queries are never stored or attached to a person. */
MSYS.lexicon = [
  [/\b(lost|direction|confus|stuck|empty|pointless|meaning|is this it|why am i here)/i, ["purpose","meaning","identity"]],
  [/\b(peace|calm|anxi|panic|worr|stress|overwhelm|can'?t sleep|racing|ruhe|angst|frieden)/i, ["peace","anxiety"]],
  [/\b(god exist|god real|believe in god|atheis|sceptic|skeptic|proof|evidence|science|doubt|question|gott)/i, ["doubt","faith"]],
  [/\b(start again|start over|fresh start|second chance|failed|mess(ed)? up|rebuild|neu anfangen|neuanfang)/i, ["starting-again","hope"]],
  [/\b(alone|lonely|isolat|no friends|nobody|einsam)/i, ["loneliness","relationships"]],
  [/\b(grief|griev|died|death|loss|lost my|mourning|funeral|trauer)/i, ["grief","hope"]],
  [/\b(forgiv|resent|bitter|angry at|hurt me|betray|vergeb)/i, ["forgiveness","healing"]],
  [/\b(addict|gambl|drink|alcohol|drug|porn|can'?t stop|sucht)/i, ["addiction","freedom"]],
  [/\b(marriage|divorce|husband|wife|partner|relationship|family|father|mother|parents|ehe)/i, ["relationships","forgiveness"]],
  [/\b(enough|perfect|prove|worth|identity|who i am|comparison|instagram|followers|social media)/i, ["identity","peace"]],
  [/\b(success|money|career|rich|everything|unfulfilled|burn ?out|burned out)/i, ["purpose","identity"]],
  [/\b(free|freedom|trapped|control|abusive|frei)/i, ["freedom","healing"]],
  [/\b(heal|broken|trauma|pain|wound)/i, ["healing","hope"]],
  [/\b(hope|hopeless|future|hoffnung)/i, ["hope","starting-again"]],
  [/\b(jesus|christian|church|bible|pray|faith|believe|glaube)/i, ["faith","doubt"]]
];
MSYS.crisisPattern = /\b(suicid|kill myself|end my life|end it all|don'?t want to live|self[- ]?harm|hurt myself|not safe|abuse[ds]? me|umbringen|suizid)\b/i;

MSYS.prompts = ["I feel lost.", "I'm struggling to find peace.", "I don't know whether God exists.", "I want to start again.", "Why do I feel so alone?", "I can't forgive them."];
MSYS.prompts_de = ["Ich fühle mich verloren.", "Ich finde keinen Frieden.", "Ich weiss nicht, ob es Gott gibt.", "Ich will neu anfangen.", "Warum fühle ich mich so allein?", "Ich kann nicht vergeben."];

MSYS.support = [
  {name:"Emergency (Switzerland)", n:"144 · 117 · 112", d:"Ambulance 144, police 117, European emergency 112."},
  {name:"Die Dargebotene Hand", n:"143", d:"Anonymous listening line, day and night. German, French, Italian. Also chat: 143.ch"},
  {name:"Pro Juventute (under 25)", n:"147", d:"Phone, SMS and chat for children and young people. 147.ch"},
  {name:"Outside Switzerland", n:"Local services", d:"In a live product this list is localised by country automatically. Contact local emergency services."}
];

/* ---------------- the gospel (EN/DE) ---------------- */
MSYS.gospel = {
 en:[
  {n:"01", h:"Who is Jesus?", p:["Every story on this platform has the same person at the centre. Not a set of rules. Not a religious system. A person.", "Jesus was a Jewish teacher from Nazareth who lived two thousand years ago. He healed people, ate with outsiders and spoke about God as a Father who comes looking for His children.", "But He claimed more than any teacher has a right to claim: that He was God come among us, and that knowing Him is how we come home to God."], v:"I am the way and the truth and the life. No one comes to the Father except through me.", r:"John 14:6"},
  {n:"02", h:"Why do we need Him?", p:["Most of us know something is wrong — in the world, and if we're honest, in us. We hurt people we love. We live for things that cannot hold our weight.", "The Bible calls this sin: turning away from the God who made us and trying to be the centre of our own story. It breaks our relationship with God, with each other and with ourselves.", "It isn't that some people are good and others are bad. It's that all of us need rescuing — the impressive and the ashamed alike."], v:"For all have sinned and fall short of the glory of God, and all are justified freely by his grace.", r:"Romans 3:23–24"},
  {n:"03", h:"What He did", p:["Jesus did not only teach about love. He went to the cross. He died in our place, carrying the weight of everything that separates us from God.", "Three days later, He rose from the dead. The first witnesses were frightened, sceptical people who were changed so deeply that they gave their lives telling others.", "The resurrection means death is not the end of the story — and that what Jesus said about Himself is true."], v:"Christ died for our sins… he was buried… he was raised on the third day.", r:"1 Corinthians 15:3–4"},
  {n:"04", h:"Grace: a gift, not a wage", p:["You cannot earn this. Nobody on this platform did. Forgiveness is offered as a gift — paid for by Jesus, received with empty hands.", "That's offensive to the part of us that wants to prove ourselves. And it's the best news possible for the part of us that knows we can't."], v:"For it is by grace you have been saved, through faith — and this is not from yourselves, it is the gift of God.", r:"Ephesians 2:8"},
  {n:"05", h:"Turn, trust, follow", p:["Responding to Jesus means three simple, life-long things.", "Turn — the Bible's word is repent: an honest change of direction, away from running your own life, towards God.", "Trust — believe that Jesus died and rose for you, and rely on Him rather than on your own goodness.", "Follow — begin a real relationship with Him, day by day, together with other people who follow Him too. You will not do it perfectly. Nobody does."], v:"If you declare with your mouth, “Jesus is Lord,” and believe in your heart that God raised him from the dead, you will be saved.", r:"Romans 10:9"}
 ],
 de:[
  {n:"01", h:"Wer ist Jesus?", p:["Im Zentrum jeder Geschichte auf dieser Plattform steht dieselbe Person. Kein Regelwerk. Kein religiöses System. Eine Person.", "Jesus war ein jüdischer Lehrer aus Nazareth, der vor zweitausend Jahren lebte. Er heilte Menschen, ass mit Aussenseitern und sprach von Gott als einem Vater, der seine Kinder sucht.", "Doch er beanspruchte mehr, als einem Lehrer zusteht: dass er Gott ist, der zu uns gekommen ist — und dass wir durch ihn zu Gott heimkommen."], v:"Ich bin der Weg und die Wahrheit und das Leben; niemand kommt zum Vater denn durch mich.", r:"Johannes 14,6"},
  {n:"02", h:"Warum brauchen wir ihn?", p:["Die meisten von uns spüren, dass etwas nicht stimmt — in der Welt und, ehrlich gesagt, in uns. Wir verletzen Menschen, die wir lieben. Wir leben für Dinge, die uns nicht tragen.", "Die Bibel nennt das Sünde: sich von dem Gott abzuwenden, der uns gemacht hat, und selbst das Zentrum der eigenen Geschichte sein zu wollen.", "Es geht nicht darum, dass manche gut und andere schlecht sind. Wir alle brauchen Rettung — die Beeindruckenden genauso wie die Beschämten."], v:"Denn alle haben gesündigt und ermangeln der Herrlichkeit Gottes und werden ohne Verdienst gerecht aus seiner Gnade.", r:"Römer 3,23–24"},
  {n:"03", h:"Was er getan hat", p:["Jesus hat nicht nur über Liebe gesprochen. Er ging ans Kreuz. Er starb an unserer Stelle und trug alles, was uns von Gott trennt.", "Drei Tage später stand er von den Toten auf. Die ersten Zeugen waren verängstigte, skeptische Menschen — und wurden so verändert, dass sie ihr Leben dafür einsetzten, es weiterzusagen.", "Die Auferstehung bedeutet: Der Tod ist nicht das Ende der Geschichte."], v:"Christus ist gestorben für unsre Sünden … er ist begraben worden … er ist auferstanden am dritten Tage.", r:"1. Korinther 15,3–4"},
  {n:"04", h:"Gnade: ein Geschenk, kein Lohn", p:["Du kannst dir das nicht verdienen. Niemand auf dieser Plattform hat es verdient. Vergebung ist ein Geschenk — von Jesus bezahlt, mit leeren Händen empfangen.", "Das kränkt den Teil in uns, der sich beweisen will. Und es ist die beste Nachricht für den Teil in uns, der weiss, dass er es nicht kann."], v:"Denn aus Gnade seid ihr gerettet durch Glauben, und das nicht aus euch: Gottes Gabe ist es.", r:"Epheser 2,8"},
  {n:"05", h:"Umkehren, vertrauen, nachfolgen", p:["Auf Jesus zu antworten bedeutet drei einfache, lebenslange Dinge.", "Umkehren — eine ehrliche Richtungsänderung: weg davon, das eigene Leben allein zu steuern, hin zu Gott.", "Vertrauen — glauben, dass Jesus für dich gestorben und auferstanden ist, und dich auf ihn verlassen statt auf deine eigene Güte.", "Nachfolgen — eine echte Beziehung mit ihm beginnen, Tag für Tag, gemeinsam mit anderen. Niemand macht das perfekt."], v:"Wenn du mit deinem Munde bekennst, dass Jesus der Herr ist, und in deinem Herzen glaubst, dass ihn Gott von den Toten auferweckt hat, so wirst du gerettet.", r:"Römer 10,9"}
 ]
};

MSYS.prayer = "Jesus, I believe You are who You said You are. I have lived my own way, and I'm sorry. Thank You for dying for me and rising again. I receive Your forgiveness as a gift. I want to turn and follow You from today. Lead me, and help me not to do this alone. Amen.";
MSYS.prayer_de = "Jesus, ich glaube, dass du bist, wer du gesagt hast. Ich habe nach meinem eigenen Weg gelebt, und das tut mir leid. Danke, dass du für mich gestorben und auferstanden bist. Ich nehme deine Vergebung als Geschenk an. Ich will umkehren und dir ab heute nachfolgen. Führe mich, und hilf mir, das nicht allein zu tun. Amen.";

/* ---------------- discipleship: Your Story Begins Here ---------------- */
MSYS.modules = [
 {n:1, t:"Who is Jesus?", film:"daniel-okafor", v:"“But what about you?” he asked. “Who do you say I am?”", r:"Mark 8:29", e:"Christianity is not first a set of beliefs but a relationship with a person. In the Gospels, Jesus keeps asking people to look at Him closely. This week, do exactly that: read one Gospel slowly, as if you were meeting Him for the first time.", q:"What surprises you most about Jesus so far?", p:"Jesus, I want to know You as You really are, not as I imagined You.", step:"Read Mark chapters 1–3 this week. Ten minutes a day is enough."},
 {n:2, t:"Grace and salvation", film:"lea-brunner", v:"Come to me, all you who are weary and burdened, and I will give you rest.", r:"Matthew 11:28", e:"Following Jesus doesn't start with you trying harder. It starts with receiving what He has already done. Grace means you are fully forgiven and fully accepted — before you change anything. Change comes as a response, not a requirement.", q:"Where are you still trying to earn God's approval?", p:"Thank You that I am forgiven. Help me to rest in that today.", step:"Write down one thing you feel guilty about, then read Romans 8:1 over it."},
 {n:3, t:"Prayer", film:"amira-haddad", v:"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.", r:"Philippians 4:6", e:"Prayer is simply talking with God — honestly, in your own words. You don't need special language. The Psalms show people praying with joy, confusion and anger. A helpful start: thank, sorry, please.", q:"What would you say to God if you knew He was listening?", p:"Teach me to pray. I'll start with what's actually on my mind.", step:"Pray for two minutes each morning this week. Set a reminder if it helps."},
 {n:4, t:"Reading the Bible", film:"sofia-lindqvist", v:"Your word is a lamp for my feet, a light on my path.", r:"Psalm 119:105", e:"The Bible is a library of 66 books written over centuries, telling one story that leads to Jesus. Start with a Gospel. Read small portions, ask what it shows you about God and about people, and what you might do in response.", q:"Which passage has stayed with you this week, and why?", p:"Open my eyes to see You in what I read.", step:"Use a simple pattern: read, notice, respond. One paragraph a day."},
 {n:5, t:"The Holy Spirit", film:"kenji-arai", v:"The Advocate, the Holy Spirit, whom the Father will send in my name, will teach you all things.", r:"John 14:26", e:"Jesus promised that His followers would not be left alone. The Holy Spirit is God present with us — comforting, guiding, and slowly changing us from the inside. You don't have to manufacture change by willpower.", q:"Where do you most need help that you can't give yourself?", p:"Holy Spirit, fill me and lead me today.", step:"At the end of each day, ask: where did I notice God today?"},
 {n:6, t:"Following Jesus in everyday life", film:"tomas-silva", v:"Whatever you do, work at it with all your heart, as working for the Lord.", r:"Colossians 3:23", e:"Faith isn't a Sunday hobby. It shapes how you work, spend money, treat people, use your phone and rest. Start small and specific. Jesus cares about Tuesday afternoons.", q:"What is one ordinary area of your life you'd like to bring to God?", p:"Jesus, be Lord of my ordinary days.", step:"Choose one habit to change this month — and tell one person about it."},
 {n:7, t:"Christian community", film:"grace-mensah", v:"Let us not give up meeting together… but let us encourage one another.", r:"Hebrews 10:25", e:"Nobody in these stories followed Jesus alone. The church is not a building or a performance — it's a family of imperfect people learning to love each other. Finding the right local church matters more than any app, including this one.", q:"What makes it hard for you to be part of a community?", p:"Lead me to people I can grow with.", step:"Visit a local church this month. We can help you choose one and introduce you."},
 {n:8, t:"Water baptism", film:"samuel-ruth-ammann", v:"We were therefore buried with him through baptism into death in order that… we too may live a new life.", r:"Romans 6:4", e:"Baptism is a public sign of an inward reality: your old life is buried and you rise to a new one with Jesus. It doesn't save you — Jesus does — but He asked His followers to be baptised. Talk to a local church leader about it.", q:"What questions do you have about baptism?", p:"Thank You for my new life. Give me courage to say it publicly.", step:"Ask your church contact what baptism looks like in their community."},
 {n:9, t:"Spiritual growth", film:"jonas-keller", v:"Being confident of this, that he who began a good work in you will carry it on to completion.", r:"Philippians 1:6", e:"Growth is slow and real. You will have setbacks. That is not failure; it's the normal shape of a life with God. Rhythms help: Scripture, prayer, community, rest, generosity and serving others.", q:"What rhythm would help you most in this season?", p:"Keep growing me, even when I can't see it.", step:"Design a simple weekly rhythm — and share it with someone who'll ask about it."},
 {n:10, t:"Sharing your story", film:"marta-rossi", v:"Go home to your own people and tell them how much the Lord has done for you.", r:"Mark 5:19", e:"Every story on this platform began because someone shared theirs. Yours doesn't need to be dramatic. Honest is enough. When you're ready, you can tell a friend — or share it here.", q:"Who is one person who might need to hear your story?", p:"Use my story to begin someone else's.", step:"Write your story in three sentences: before, the turn, today."}
];

/* ---------------- church network (fictional demo listings) ---------------- */
MSYS.churches = [
 {id:"kreis4", name:"Kirche im Kreis", city:"Zürich", area:"Kreis 4", lang:["German","English"], den:"Evangelical (FEG)", support:["Discipleship course","Baptism","Young adults","English service"], contact:"Pastoral team", size:"180 people", lead:"Miriam & Andreas S.", desc:"Small, mixed community near Langstrasse. Coffee after every service and a Thursday course for new believers."},
 {id:"hbf", name:"City Church Zürich", city:"Zürich", area:"Hauptbahnhof", lang:["English"], den:"Non-denominational", support:["Discipleship course","Baptism","Recovery group","Young adults"], contact:"Welcome team", size:"420 people", lead:"Pastor James O.", desc:"International English-speaking church, two minutes from Zürich HB. Many members are new to Switzerland."},
 {id:"kreis5", name:"Gemeinde Kreis 5", city:"Zürich", area:"Kreis 5", lang:["German"], den:"Reformed (EKS)", support:["Discipleship course","Arts & music","Grief support"], contact:"Pfarrerin Ruth B.", size:"150 people", lead:"Pfarrerin Ruth B.", desc:"A historic congregation with a monthly jazz evening and a gentle, liturgical Sunday service."},
 {id:"winterthur", name:"Hoffnung Winterthur", city:"Winterthur", area:"Altstadt", lang:["German"], den:"Evangelical (Chrischona)", support:["Recovery group","Marriage course","Baptism"], contact:"Werner K.", size:"260 people", lead:"Werner K.", desc:"Practical, warm and known for its recovery groups. Bad coffee, very good people."},
 {id:"uster", name:"Treffpunkt Uster", city:"Uster", area:"Zentrum", lang:["German"], den:"Evangelical (FEG)", support:["Marriage course","Families","Discipleship course"], contact:"Beat & Sandra M.", size:"200 people", lead:"Beat M.", desc:"Family church with a long-running couples' course and children's programme."},
 {id:"bern", name:"Bümpliz Chapel", city:"Bern", area:"Bümpliz", lang:["German","French"], den:"Methodist", support:["Grief support","Discipleship course"], contact:"Pastoral care", size:"130 people", lead:"Pfarrer Daniel R.", desc:"Quiet community with a respected grief support group."},
 {id:"basel", name:"Kleinbasel Community", city:"Basel", area:"Kleinbasel", lang:["German","English"], den:"Baptist", support:["Questions & sceptics group","Discipleship course","Young adults"], contact:"Pastor Tobias L.", size:"240 people", lead:"Tobias L.", desc:"Welcomes hard questions. Monthly 'Doubt Night' for people who aren't sure."},
 {id:"geneva", name:"Église de la Lumière", city:"Geneva", area:"Plainpalais", lang:["French","English","Arabic"], den:"Evangelical", support:["Prayer evenings","Discipleship course","International"], contact:"Accueil", size:"310 people", lead:"Pasteur Samuel N.", desc:"International community with evening prayer services in candlelight and an Arabic-speaking group."},
 {id:"lugano", name:"Chiesa del Lago", city:"Lugano", area:"Centro", lang:["Italian"], den:"Evangelical", support:["Discipleship course","Counselling referrals"], contact:"Pastore Luca F.", size:"120 people", lead:"Luca F.", desc:"Lakeside church with strong links to local counselling services."},
 {id:"london", name:"Southwark Gathering", city:"London", area:"Southwark", lang:["English"], den:"Anglican", support:["Welcome team","Discipleship course","Young adults"], contact:"Welcome team", size:"500 people", lead:"Rev. Patience A.", desc:"Historic building, young congregation. Sunday lunches for anyone new."},
 {id:"stockholm", name:"Söder Kyrka", city:"Stockholm", area:"Södermalm", lang:["Swedish","English"], den:"Lutheran", support:["Questions & sceptics group","Discipleship course"], contact:"Student team", size:"220 people", lead:"Pastor Erik H.", desc:"University-area church known for its open discussion nights."}
];

MSYS.questions = [
 {q:"Is God real? How could anyone know?", a:"Christians don't claim to have proof like a lab result. They point to evidence that is worth weighing: the existence of a universe at all, our deep sense of right and wrong, and above all the historical person of Jesus and the claim that He rose from the dead. Faith isn't believing without reasons; it's trusting on the basis of reasons.", s:["daniel-okafor","sofia-lindqvist"]},
 {q:"If God is good, why is there so much suffering?", a:"This is the hardest question, and Christians feel it too. The Bible doesn't give a tidy formula. It does show a God who does not stand at a distance from suffering, but enters it — Jesus wept, was betrayed and died. Christians hope in a future where every wrong is put right.", s:["elias-wagner","amira-haddad"]},
 {q:"Isn't the Bible just a collection of myths?", a:"The Gospels were written within living memory of Jesus by people who knew eyewitnesses, and they have more early manuscript support than any other ancient text. You don't need to settle every question first. Many people start simply by reading one Gospel and asking: who is this?", s:["sofia-lindqvist"]},
 {q:"Do I have to become a good person first?", a:"No. That's the heart of grace. Jesus was criticised for spending time with people others considered beyond hope. You come as you are; change follows, slowly and honestly.", s:["jonas-keller","lea-brunner"]},
 {q:"What about other religions?", a:"Respectfully, Christianity makes a unique claim: not that we climb up to God, but that God came down to us in Jesus. It's worth looking at Jesus directly and making up your own mind.", s:["amira-haddad","kenji-arai"]},
 {q:"What happens if I go to a church?", a:"Usually: music, a talk based on the Bible, prayer, and coffee afterwards. You don't have to sing, give money or speak to anyone. We can introduce you to someone in advance so you don't walk in alone.", s:["grace-mensah","kenji-arai"]}
];

/* ---------------- i18n (modular dictionary; untranslated keys fall back to English) ---------------- */
MSYS.i18n = {
 en:{
  discover:"Discover", clips:"Clips", topics:"Topics", jesus:"Explore Jesus", journey:"My Journey", search:"Search",
  featured:"Featured story", watch:"Watch", watchClip:"Watch the clip", watchFilm:"Watch the film", fullStory:"Full story",
  shortClips:"Short clips", shortClipsSub:"Thirty to ninety seconds. Sound optional, subtitles on.", seeAll:"See all",
  people:"People bring questions here", closingQ:"What could your story become?", closingP:"Every story here started with someone being honest about where they were. If something you watched stayed with you, there's more to explore — at your own pace, with no sign-up.",
  exploreJesus:"Explore who Jesus is", keepWatching:"Keep watching", continueW:"Continue watching", saved:"Saved", save:"Save", share:"Share",
  myStory:"This is my story.", couldIt:"Could it become yours?", related:"More stories like this", illustrative:"Illustrative story",
  searchPh:"Search stories, or say how you feel…", allTopics:"All topics", stories:"stories", fromZurich:"Stories from Zürich",
  respondQ:"Could this become your story?", yes:"Yes — I want to follow Jesus", yesD:"I'm ready to turn, trust and follow.", more:"I want to know more", moreD:"I have questions. Show me more.", talk:"I'd like to talk to someone", talkD:"A real person, no pressure.", no:"Not today", noD:"Thanks for showing me. I'll keep my distance for now.",
  untranslated:"This page has not been translated into German yet. You're seeing the English version."
 },
 de:{
  discover:"Entdecken", clips:"Clips", topics:"Themen", jesus:"Jesus entdecken", journey:"Mein Weg", search:"Suche",
  featured:"Im Fokus", watch:"Ansehen", watchClip:"Clip ansehen", watchFilm:"Film ansehen", fullStory:"Ganze Geschichte",
  shortClips:"Kurze Clips", shortClipsSub:"Dreissig bis neunzig Sekunden. Ton optional, Untertitel an.", seeAll:"Alle ansehen",
  people:"Fragen, die Menschen mitbringen", closingQ:"Was könnte aus deiner Geschichte werden?", closingP:"Jede Geschichte hier begann damit, dass jemand ehrlich war, wo er stand. Wenn dich etwas berührt hat, gibt es mehr zu entdecken — in deinem Tempo, ohne Anmeldung.",
  exploreJesus:"Wer ist Jesus?", keepWatching:"Weiterschauen", continueW:"Weiterschauen", saved:"Gespeichert", save:"Merken", share:"Teilen",
  myStory:"Das ist meine Geschichte.", couldIt:"Könnte sie deine werden?", related:"Ähnliche Geschichten", illustrative:"Illustrative Geschichte",
  searchPh:"Geschichten suchen oder sagen, wie es dir geht…", allTopics:"Alle Themen", stories:"Geschichten", fromZurich:"Geschichten aus Zürich",
  respondQ:"Könnte das deine Geschichte werden?", yes:"Ja — ich will Jesus nachfolgen", yesD:"Ich bin bereit umzukehren, zu vertrauen und zu folgen.", more:"Ich will mehr wissen", moreD:"Ich habe Fragen. Zeig mir mehr.", talk:"Ich möchte mit jemandem reden", talkD:"Ein echter Mensch, ohne Druck.", no:"Heute nicht", noD:"Danke. Ich lasse es für den Moment.",
  untranslated:"Diese Seite ist noch nicht auf Deutsch übersetzt. Du siehst die englische Version."
 }
};
