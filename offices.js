// Morning Prayer, Evening Prayer and Compline, Rite Two, from the Book of Common Prayer (1979), which is in the public domain.
// Text: bcponline.org, corrected against a PDF of the printed book. The absolution is in the form for lay people ("us"). Words in <b> are the people's responses.
const GLORIA = `Glory to the Father, and to the Son, and to the Holy Spirit: *
as it was in the beginning, is now, and will be for ever. Amen.`;
const OPENING = { // by season
  advent: `In the wilderness prepare the way of the Lord, make straight in the desert a highway for our God.
<i>Isaiah 40:3</i>`,
  christmas: `Behold, I bring you good news of a great joy which will come to all the people; for to you is born this day in the city of David, a Savior, who is Christ the Lord.
<i>Luke 2:10, 11</i>`,
  lent: `Rend your hearts and not your garments. Return to the Lord your God, for he is gracious and merciful, slow to anger and abounding in steadfast love, and repents of evil.
<i>Joel 2:13</i>`,
  easter: `On this day the Lord has acted; we will rejoice and be glad in it.
<i>Psalm 118:24</i>`,
  ascension: `Christ has entered, not into a sanctuary made with hands, a copy of the true one, but into heaven itself, now to appear in the presence of God on our behalf.
<i>Hebrews 9:24</i>`,
  pentecost: `You shall receive power when the Holy Spirit has come upon you; and you shall be my witnesses in Jerusalem, and in all Judea, and Samaria, and to the ends of the earth.
<i>Acts 1:8</i>`,
  ordinary: `Send out your light and your truth, that they may lead me, and bring me to your holy hill and to your dwelling.
<i>Psalm 43:3</i>`,
};
const EVENING_OPENING = `Let my prayer be set forth in your sight as incense, the lifting up of my hands as the evening sacrifice.
<i>Psalm 141:2</i>`;
const ANTIPHON = {
  advent: `Our King and Savior now draws near: Come let us adore him.`,
  christmas: `Alleluia. To us a child is born: Come let us adore him. Alleluia.`,
  lent: `The Lord is full of compassion and mercy: Come let us adore him.`,
  easter: `Alleluia. The Lord is risen indeed: Come let us adore him. Alleluia.`,
  ascension: `Alleluia. Christ the Lord has ascended into heaven: Come let us adore him. Alleluia.`,
  pentecost: `Alleluia. The Spirit of the Lord renews the face of the earth: Come let us adore him. Alleluia.`,
  ordinary: `The earth is the Lord’s, for he made it: Come let us adore him.`,
};
const CONFESSION = [
  ['Confession of Sin', `Most merciful God,
we confess that we have sinned against you
in thought, word, and deed,
by what we have done,
and by what we have left undone.
We have not loved you with our whole heart;
we have not loved our neighbors as ourselves.
We are truly sorry and we humbly repent.
For the sake of your Son Jesus Christ,
have mercy on us and forgive us;
that we may delight in your will,
and walk in your ways,
to the glory of your Name. Amen.`],
  ['Absolution', `Almighty God have mercy on us, forgive us all our sins through our Lord Jesus Christ, strengthen us in all goodness, and by the power of the Holy Spirit keep us in eternal life. Amen.`],
];
const VENITE = `Come, let us sing to the Lord; *
let us shout for joy to the Rock of our salvation.
Let us come before his presence with thanksgiving *
and raise a loud shout to him with psalms.
For the Lord is a great God, *
and a great King above all gods.
In his hand are the caverns of the earth, *
and the heights of the hills are his also.
The sea is his, for he made it, *
and his hands have molded the dry land.
Come, let us bow down, and bend the knee, *
and kneel before the Lord our Maker.
For he is our God,
and we are the people of his pasture and the sheep of his hand. *
Oh, that today you would hearken to his voice!`;
const TE_DEUM = ['You Are God (Te Deum)', `You are God: we praise you;
You are the Lord: we acclaim you;
You are the eternal Father:
All creation worships you.
To you all angels, all the powers of heaven,
Cherubim and Seraphim, sing in endless praise:
Holy, holy, holy Lord, God of power and might,
heaven and earth are full of your glory.
The glorious company of apostles praise you.
The noble fellowship of prophets praise you.
The white-robed army of martyrs praise you.
Throughout the world the holy Church acclaims you;
Father, of majesty unbounded,
your true and only Son, worthy of all worship,
and the Holy Spirit, advocate and guide.
You, Christ, are the king of glory,
the eternal Son of the Father.
When you became man to set us free
you did not shun the Virgin’s womb.
You overcame the sting of death
and opened the kingdom of heaven to all believers.
You are seated at God’s right hand in glory.
We believe that you will come and be our judge.
Come then, Lord, and help your people,
bought with the price of your own blood,
and bring us with your saints
to glory everlasting.`];
const PENITENCE = ['A Song of Penitence (Kyrie Pantokrator)', `O Lord and Ruler of the hosts of heaven, *
God of Abraham, Isaac, and Jacob,
and of all their righteous offspring:
You made the heavens and the earth, *
with all their vast array.
All things quake with fear at your presence; *
they tremble because of your power.
But your merciful promise is beyond all measure; *
it surpasses all that our minds can fathom.
O Lord, you are full of compassion, *
long-suffering, and abounding in mercy.
You hold back your hand; *
you do not punish as we deserve.
In your great goodness, Lord,
you have promised forgiveness to sinners, *
that they may repent of their sin and be saved.
And now, O Lord, I bend the knee of my heart, *
and make my appeal, sure of your gracious goodness.
I have sinned, O Lord, I have sinned, *
and I know my wickedness only too well.
Therefore I make this prayer to you: *
Forgive me, Lord, forgive me.
Do not let me perish in my sin, *
nor condemn me to the depths of the earth.
For you, O Lord, are the God of those who repent, *
and in me you will show forth your goodness.
Unworthy as I am, you will save me,
in accordance with your great mercy, *
and I will praise you without ceasing all the days of my life.
For all the powers of heaven sing your praises, *
and yours is the glory to ages of ages. Amen.`];
const BENEDICTUS = ['The Song of Zechariah (Benedictus)', `Blessed be the Lord, the God of Israel; *
he has come to his people and set them free.
He has raised up for us a mighty savior, *
born of the house of his servant David.
Through his holy prophets he promised of old,
that he would save us from our enemies, *
from the hands of all who hate us.
He promised to show mercy to our fathers *
and to remember his holy covenant.
This was the oath he swore to our father Abraham, *
to set us free from the hands of our enemies,
Free to worship him without fear, *
holy and righteous in his sight
all the days of our life.
You, my child, shall be called the prophet of the Most High, *
for you will go before the Lord to prepare his way,
To give his people knowledge of salvation *
by the forgiveness of their sins.
In the tender compassion of our God *
the dawn from on high shall break upon us,
To shine on those who dwell in darkness and the
shadow of death, *
and to guide our feet into the way of peace.
Glory to the Father, and to the Son, and to the Holy Spirit: *
as it was in the beginning, is now, and will be for ever. Amen.`];
const MAGNIFICAT = ['The Song of Mary (Magnificat)', `My soul proclaims the greatness of the Lord,
my spirit rejoices in God my Savior; *
for he has looked with favor on his lowly servant.
From this day all generations will call me blessed: *
the Almighty has done great things for me,
and holy is his Name.
He has mercy on those who fear him *
in every generation.
He has shown the strength of his arm, *
he has scattered the proud in their conceit.
He has cast down the mighty from their thrones, *
and has lifted up the lowly.
He has filled the hungry with good things, *
and the rich he has sent away empty.
He has come to the help of his servant Israel, *
for he has remembered his promise of mercy,
The promise he made to our fathers, *
to Abraham and his children for ever.
Glory to the Father, and to the Son, and to the Holy Spirit: *
as it was in the beginning, is now, and will be for ever. Amen.`];
const NUNC_DIMITTIS = ['The Song of Simeon (Nunc Dimittis)', `Lord, you now have set your servant free *
to go in peace as you have promised;
For these eyes of mine have seen the Savior, *
whom you have prepared for all the world to see:
A Light to enlighten the nations, *
and the glory of your people Israel.
Glory to the Father, and to the Son, and to the Holy Spirit: *
as it was in the beginning, is now, and will be for ever. Amen.`];
const PHOS_HILARON = ['O Gracious Light (Phos Hilaron)', `O gracious Light,
pure brightness of the everliving Father in heaven,
O Jesus Christ, holy and blessed!
Now as we come to the setting of the sun,
and our eyes behold the vesper light,
we sing your praises, O God: Father, Son, and Holy Spirit.
You are worthy at all times to be praised by happy voices,
O Son of God, O Giver of life,
and to be glorified through all the worlds.`];
const APOSTLES_CREED = ['The Apostles’ Creed', `I believe in God, the Father almighty,
creator of heaven and earth.
I believe in Jesus Christ, his only Son, our Lord.
He was conceived by the power of the Holy Spirit
and born of the Virgin Mary.
He suffered under Pontius Pilate,
was crucified, died, and was buried.
He descended to the dead.
On the third day he rose again.
He ascended into heaven,
and is seated at the right hand of the Father.
He will come again to judge the living and the dead.
I believe in the Holy Spirit,
the holy catholic Church,
the communion of saints,
the forgiveness of sins,
the resurrection of the body,
and the life everlasting. Amen.`];
const LORDS_PRAYER = ['The Lord’s Prayer', `Our Father, who art in heaven,
hallowed be thy Name,
thy kingdom come,
thy will be done,
on earth as it is in heaven.
Give us this day our daily bread.
And forgive us our trespasses,
as we forgive those
who trespass against us.
And lead us not into temptation,
but deliver us from evil.
For thine is the kingdom,
and the power, and the glory,
for ever and ever. Amen.`];
const SUFFRAGES = ['Suffrages', `Show us your mercy, O Lord;
<b>And grant us your salvation.</b>
Clothe your ministers with righteousness;
<b>Let your people sing with joy.</b>
Give peace, O Lord, in all the world;
<b>For only in you can we live in safety.</b>
Lord, keep this nation under your care;
<b>And guide us in the way of justice and truth.</b>
Let your way be known upon earth;
<b>Your saving health among all nations.</b>
Let not the needy, O Lord, be forgotten;
<b>Nor the hope of the poor be taken away.</b>
Create in us clean hearts, O God;
<b>And sustain us with your Holy Spirit.</b>`];
const COLLECTS = { // by weekday, Sunday first
  morning: [
    ['A Collect for Sundays', `O God, you make us glad with the weekly remembrance of the glorious resurrection of your Son our Lord: Give us this day such blessing through our worship of you, that the week to come may be spent in your favor; through Jesus Christ our Lord. Amen.`],
    ['A Collect for the Renewal of Life', `O God, the King eternal, whose light divides the day from the night and turns the shadow of death into the morning: Drive far from us all wrong desires, incline our hearts to keep your law, and guide our feet into the way of peace; that, having done your will with cheerfulness during the day, we may, when night comes, rejoice to give you thanks; through Jesus Christ our Lord. Amen.`],
    ['A Collect for Peace', `O God, the author of peace and lover of concord, to know you is eternal life and to serve you is perfect freedom: Defend us, your humble servants, in all assaults of our enemies; that we, surely trusting in your defense, may not fear the power of any adversaries; through the might of Jesus Christ our Lord. Amen.`],
    ['A Collect for Grace', `Lord God, almighty and everlasting Father, you have brought us in safety to this new day: Preserve us with your mighty power, that we may not fall into sin, nor be overcome by adversity; and in all we do, direct us to the fulfilling of your purpose; through Jesus Christ our Lord. Amen.`],
    ['A Collect for Guidance', `Heavenly Father, in you we live and move and have our being: We humbly pray you so to guide and govern us by your Holy Spirit, that in all the cares and occupations of our life we may not forget you, but may remember that we are ever walking in your sight; through Jesus Christ our Lord. Amen.`],
    ['A Collect for Fridays', `Almighty God, whose most dear Son went not up to joy but first he suffered pain, and entered not into glory before he was crucified: Mercifully grant that we, walking in the way of the cross, may find it none other than the way of life and peace; through Jesus Christ your Son our Lord. Amen.`],
    ['A Collect for Saturdays', `Almighty God, who after the creation of the world rested from all your works and sanctified a day of rest for all your creatures: Grant that we, putting away all earthly anxieties, may be duly prepared for the service of your sanctuary, and that our rest here upon earth may be a preparation for the eternal rest promised to your people in heaven; through Jesus Christ our Lord. Amen.`],
  ],
  evening: [
    ['A Collect for Sundays', `Lord God, whose Son our Savior Jesus Christ triumphed over the powers of death and prepared for us our place in the new Jerusalem: Grant that we, who have this day given thanks for his resurrection, may praise you in that City of which he is the light, and where he lives and reigns for ever and ever. Amen.`],
    ['A Collect for Peace', `Most holy God, the source of all good desires, all right judgments, and all just works: Give to us, your servants, that peace which the world cannot give, so that our minds may be fixed on the doing of your will, and that we, being delivered from the fear of all enemies, may live in peace and quietness; through the mercies of Christ Jesus our Savior. Amen.`],
    ['A Collect for Aid against Perils', `Be our light in the darkness, O Lord, and in your great mercy defend us from all perils and dangers of this night; for the love of your only Son, our Savior Jesus Christ. Amen.`],
    ['A Collect for Protection', `O God, the life of all who live, the light of the faithful, the strength of those who labor, and the repose of the dead: We thank you for the blessings of the day that is past, and humbly ask for your protection through the coming night. Bring us in safety to the morning hours; through him who died and rose again for us, your Son our Savior Jesus Christ. Amen.`],
    ['A Collect for the Presence of Christ', `Lord Jesus, stay with us, for evening is at hand and the day is past; be our companion in the way, kindle our hearts, and awaken hope, that we may know you as you are revealed in Scripture and the breaking of bread. Grant this for the sake of your love. Amen.`],
    ['A Collect for Fridays', `Lord Jesus Christ, by your death you took away the sting of death: Grant to us your servants so to follow in faith where you have led the way, that we may at length fall asleep peacefully in you and wake up in your likeness; for your tender mercies’ sake. Amen.`],
    ['A Collect for Saturdays', `O God, the source of eternal light: Shed forth your unending day upon us who watch for you, that our lips may praise you, our lives may bless you, and our worship on the morrow give you glory; through Jesus Christ our Lord. Amen.`],
  ],
};
const MISSION = {
  morning: [
    ['A Prayer for Mission', `Almighty and everlasting God, by whose Spirit the whole body of your faithful people is governed and sanctified: Receive our supplications and prayers which we offer before you for all members of your holy Church, that in their vocation and ministry they may truly and devoutly serve you; through our Lord and Savior Jesus Christ. Amen.`],
    ['A Prayer for Mission', `O God, you have made of one blood all the peoples of the earth, and sent your blessed Son to preach peace to those who are far off and to those who are near: Grant that people everywhere may seek after you and find you; bring the nations into your fold; pour out your Spirit upon all flesh; and hasten the coming of your kingdom; through Jesus Christ our Lord. Amen.`],
    ['A Prayer for Mission', `Lord Jesus Christ, you stretched out your arms of love on the hard wood of the cross that everyone might come within the reach of your saving embrace: So clothe us in your Spirit that we, reaching forth our hands in love, may bring those who do not know you to the knowledge and love of you; for the honor of your Name. Amen.`],
  ],
  evening: [
    ['A Prayer for Mission', `O God and Father of all, whom the whole heavens adore: Let the whole earth also worship you, all nations obey you, all tongues confess and bless you, and men and women everywhere love you and serve you in peace; through Jesus Christ our Lord. Amen.`],
    ['A Prayer for Mission', `Keep watch, dear Lord, with those who work, or watch, or weep this night, and give your angels charge over those who sleep. Tend the sick, Lord Christ; give rest to the weary, bless the dying, soothe the suffering, pity the afflicted, shield the joyous; and all for your love’s sake. Amen.`],
    ['A Prayer for Mission', `O God, you manifest in your servants the signs of your presence: Send forth upon us the Spirit of love, that in companionship with one another your abounding grace may increase among us; through Jesus Christ our Lord. Amen.`],
  ],
};
const THANKSGIVING = ['The General Thanksgiving', `Almighty God, Father of all mercies,
we your unworthy servants give you humble thanks
for all your goodness and loving-kindness
to us and to all whom you have made.
We bless you for our creation, preservation,
and all the blessings of this life;
but above all for your immeasurable love
in the redemption of the world by our Lord Jesus Christ;
for the means of grace, and for the hope of glory.
And, we pray, give us such an awareness of your mercies,
that with truly thankful hearts we may show forth your praise,
not only with our lips, but in our lives,
by giving up our selves to your service,
and by walking before you
in holiness and righteousness all our days;
through Jesus Christ our Lord,
to whom, with you and the Holy Spirit,
be honor and glory throughout all ages. Amen.`];
const CHRYSOSTOM = ['A Prayer of St. Chrysostom', `Almighty God, you have given us grace at this time with one accord to make our common supplication to you; and you have promised through your well-beloved Son that when two or three are gathered together in his Name you will be in the midst of them: Fulfill now, O Lord, our desires and petitions as may be best for us; granting us in this world knowledge of your truth, and in the age to come life everlasting. Amen.`];
const GRACE = `The grace of our Lord Jesus Christ, and the love of God, and the fellowship of the Holy Spirit, be with us all evermore. Amen.`;
const COMPLINE_PSALMS = [
  ['Psalm 4', `1 Answer me when I call, O God, defender of my cause; *
you set me free when I am hard-pressed; have mercy on me and hear my prayer.
2 “You mortals, how long will you dishonor my glory; *
how long will you worship dumb idols and run after false gods?”
3 Know that the LORD does wonders for the faithful; *
when I call upon the LORD, he will hear me.
4 Tremble, then, and do not sin; *
speak to your heart in silence upon your bed.
5 Offer the appointed sacrifices *
and put your trust in the LORD.
6 Many are saying, “Oh, that we might see better times!” *
Lift up the light of your countenance upon us, O LORD.
7 You have put gladness in my heart, *
more than when grain and wine and oil increase.
8 I lie down in peace; at once I fall asleep; *
for only you, LORD, make me dwell in safety.`],
  ['Psalm 31:1-5', `1 In you, O LORD, have I taken refuge; let me never be put to shame; *
deliver me in your righteousness.
2 Incline your ear to me; *
make haste to deliver me.
3 Be my strong rock, a castle to keep me safe, for you are my crag and my stronghold; *
for the sake of your Name, lead me and guide me.
4 Take me out of the net that they have secretly set for me, *
for you are my tower of strength.
5 Into your hands I commend my spirit, *
for you have redeemed me, O LORD, O God of truth.`],
  ['Psalm 91', `1 He who dwells in the shelter of the Most High, *
abides under the shadow of the Almighty.
2 He shall say to the LORD, “You are my refuge and my stronghold, *
my God in whom I put my trust.”
3 He shall deliver you from the snare of the hunter *
and from the deadly pestilence.
4 He shall cover you with his pinions, and you shall find refuge under his wings; *
his faithfulness shall be a shield and buckler.
5 You shall not be afraid of any terror by night, *
nor of the arrow that flies by day;
6 Of the plague that stalks in the darkness, *
nor of the sickness that lays waste at mid-day.
7 A thousand shall fall at your side and ten thousand at your right hand, *
but it shall not come near you.
8 Your eyes have only to behold *
to see the reward of the wicked.
9 Because you have made the LORD your refuge, *
and the Most High your habitation,
10 There shall no evil happen to you, *
neither shall any plague come near your dwelling.
11 For he shall give his angels charge over you, *
to keep you in all your ways.
12 They shall bear you in their hands, *
lest you dash your foot against a stone.
13 You shall tread upon the lion and adder; *
you shall trample the young lion and the serpent under your feet.
14 Because he is bound to me in love, therefore will I deliver him; *
I will protect him, because he knows my Name.
15 He shall call upon me, and I will answer him; *
I am with him in trouble; I will rescue him and bring him to honor.
16 With long life will I satisfy him, *
and show him my salvation.`],
  ['Psalm 134', `1 Behold now, bless the LORD, all you servants of the LORD, *
you that stand by night in the house of the LORD.
2 Lift up your hands in the holy place and bless the LORD; *
the LORD who made heaven and earth bless you out of Zion.`],
];
const COMPLINE_READINGS = [
  `Lord, you are in the midst of us, and we are called by your Name: Do not forsake us, O Lord our God.
<i>Jeremiah 14:9,22</i>`,
  `Come to me, all who labor and are heavy-laden, and I will give you rest. Take my yoke upon you, and learn from me; for I am gentle and lowly in heart, and you will find rest for your souls. For my yoke is easy, and my burden is light.
<i>Matthew 11:28-30</i>`,
  `May the God of peace, who brought again from the dead our Lord Jesus, the great shepherd of the sheep, by the blood of the eternal covenant, equip you with everything good that you may do his will, working in you that which is pleasing in his sight, through Jesus Christ; to whom be glory for ever and ever.
<i>Hebrews 13:20-21</i>`,
  `Be sober, be watchful. Your adversary the devil prowls around like a roaring lion, seeking someone to devour. Resist him, firm in your faith.
<i>1 Peter 5:8-9a</i>`,
];
const COMPLINE_CONFESSION = [
  ['Confession of Sin', `Almighty God, our heavenly Father:
We have sinned against you,
through our own fault,
in thought, and word, and deed,
and in what we have left undone.
For the sake of your Son our Lord Jesus Christ,
forgive us all our offenses;
and grant that we may serve you
in newness of life,
to the glory of your Name. Amen.`],
  ['Absolution', `May the Almighty God grant us forgiveness of all our sins, and the grace and comfort of the Holy Spirit. Amen.`],
];
const COMPLINE_LORDS_PRAYER = ['The Lord’s Prayer', LORDS_PRAYER[1].replace(/evil\.[^]*/, 'evil.')]; // Compline leaves out the ending
const COMPLINE_VERSICLES = `Into your hands, O Lord, I commend my spirit;
<b>For you have redeemed me, O Lord, O God of truth.</b>
Keep us, O Lord, as the apple of your eye;
<b>Hide us under the shadow of your wings.</b>`;
const COMPLINE_COLLECTS = [
  ['Collect', `Be our light in the darkness, O Lord, and in your great mercy defend us from all perils and dangers of this night; for the love of your only Son, our Savior Jesus Christ. Amen.`],
  ['Collect', `Be present, O merciful God, and protect us through the hours of this night, so that we who are wearied by the changes and chances of this life may rest in your eternal changelessness; through Jesus Christ our Lord. Amen.`],
  ['Collect', `Look down, O Lord, from your heavenly throne, and illumine this night with your celestial brightness; that by night as by day your people may glorify your holy Name; through Jesus Christ our Lord. Amen.`],
  ['Collect', `Visit this place, O Lord, and drive far from it all snares of the enemy; let your holy angels dwell with us to preserve us in peace; and let your blessing be upon us always; through Jesus Christ our Lord. Amen.`],
];
const COMPLINE_SATURDAY = ['A Collect for Saturdays', `We give you thanks, O God, for revealing your Son Jesus Christ to us by the light of his resurrection: Grant that as we sing your glory at the close of this day, our joy may abound in the morning as we celebrate the Paschal mystery; through Jesus Christ our Lord. Amen.`];
const COMPLINE_PRAYERS = [
  ['For Those Who Watch', `Keep watch, dear Lord, with those who work, or watch, or weep this night, and give your angels charge over those who sleep. Tend the sick, Lord Christ; give rest to the weary, bless the dying, soothe the suffering, pity the afflicted, shield the joyous; and all for your love’s sake. Amen.`],
  ['For Those Who Work at Night', `O God, your unfailing providence sustains the world we live in and the life we live: Watch over those, both night and day, who work while others sleep, and grant that we may never forget that our common life depends upon each other’s toil; through Jesus Christ our Lord. Amen.`],
];
const COMPLINE_ANTIPHON = `Guide us waking, O Lord, and guard us sleeping; that awake we may watch with Christ, and asleep we may rest in peace.`;

function seasonOf(date) {
  const y = date.getFullYear(), sunday = easter(y);
  const day = new Date(y, date.getMonth(), date.getDate());
  const after = n => new Date(y, sunday.getMonth(), sunday.getDate() + n);
  const advent = new Date(y, 10, 27); // Advent Sunday is the first Sunday from here
  advent.setDate(advent.getDate() + (7 - advent.getDay()) % 7);
  if (day >= new Date(y, 11, 25) || day < new Date(y, 0, 6)) return 'christmas';
  if (day >= advent) return 'advent';
  if (day >= after(-46) && day < sunday) return 'lent';
  if (day >= sunday && day < after(39)) return 'easter';
  if (day >= after(39) && day < after(49)) return 'ascension';
  return +day === +after(49) ? 'pentecost' : 'ordinary';
}

// The BCP has 30 days of psalms and no rule for the 31st; here the psalms of the 30th are said again.
const psalmsFor = (date, evening) => PSALTER[(Math.min(date.getDate(), 30) - 1) * 2 + evening];
// A lesson: the text comes from bible/, so app.js fills it in when the page opens.
function lesson(date, evening, index) {
  const { feast, readings } = readingsFor(date, evening);
  const reading = readings[index];
  return [`${index ? 'Second' : 'First'} Lesson: ${reading.replaceAll('-', '–')}`,
    `${feast ? `<i>For ${feast}</i>\n\n` : ''}<span data-reading="${reading}">Loading the reading…</span>\n\nThe Word of the Lord.\n<b>Thanks be to God.</b>`];
}
const opening = (versicle, response, season) => ['Invitatory', `${versicle}\n<b>${response}</b>\n\n${GLORIA.replace(' *\n', ' ')}${season === 'lent' ? '' : ' Alleluia.'}`];
const dayCollect = (date, evening) => {
  const [name, text] = collectOfDay(date, evening);
  return [`Collect of the Day: ${name}`, text];
};
const prayers = [['The Prayers', 'The Lord be with you.\n<b>And also with you.</b>\nLet us pray.'], LORDS_PRAYER, SUFFRAGES];
const dismissal = season => {
  const alleluia = ['easter', 'ascension', 'pentecost'].includes(season) ? ' Alleluia, alleluia.' : '';
  return ['Dismissal', `Let us bless the Lord.${alleluia}\n<b>Thanks be to God.${alleluia}</b>\n\n${GRACE}`];
};

// Each office is prayed like a rosary without beads: a list of steps, chosen by the date.
const office = (id, name, parts) => ({
  tradition: 'office', id, name, sets: [{}], setForDay: () => 0,
  steps(_, date = new Date()) {
    const pages = parts(date, seasonOf(date));
    const today = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    return pages.map((page, i) => ({ heading: i ? '' : `${name} for ${today}`, where: `${name}, part ${i + 1} of ${pages.length}`, prayers: page }));
  },
});

const OFFICES = [
  office('morning', 'Morning Prayer', (date, season) => [
    [['Opening Sentence', OPENING[season]]],
    CONFESSION,
    [opening('Lord, open our lips.', 'And our mouth shall proclaim your praise.', season),
      ['Psalm 95 (Venite)', `${ANTIPHON[season]}\n\n${VENITE}\n\n${ANTIPHON[season]}`]],
    [...psalmsFor(date, 0), ['Glory to the Father', GLORIA]],
    [lesson(date, 0, 0), season === 'lent' ? PENITENCE : TE_DEUM],
    [lesson(date, 0, 1), BENEDICTUS],
    [APOSTLES_CREED],
    prayers,
    [dayCollect(date, 0), COLLECTS.morning[date.getDay()], MISSION.morning[date.getDate() % 3]],
    [THANKSGIVING, CHRYSOSTOM],
    [dismissal(season)],
  ]),
  office('evening', 'Evening Prayer', (date, season) => [
    [['Opening Sentence', EVENING_OPENING]],
    CONFESSION,
    [opening('O God, make speed to save us.', 'O Lord, make haste to help us.', season), PHOS_HILARON],
    [...psalmsFor(date, 1), ['Glory to the Father', GLORIA]],
    [lesson(date, 1, 0), MAGNIFICAT],
    [lesson(date, 1, 1), NUNC_DIMITTIS],
    [APOSTLES_CREED],
    prayers,
    [dayCollect(date, 1), COLLECTS.evening[date.getDay()], MISSION.evening[date.getDate() % 3]],
    [THANKSGIVING, CHRYSOSTOM],
    [dismissal(season)],
  ]),
  office('night', 'Compline', (date, season) => {
    const n = date.getDate();
    const alleluia = ['easter', 'ascension', 'pentecost'].includes(season) ? ' Alleluia, alleluia, alleluia.' : '';
    return [
      [['Opening', 'The Lord Almighty grant us a peaceful night and a perfect end. Amen.\n\nOur help is in the Name of the Lord;\n<b>The maker of heaven and earth.</b>']],
      COMPLINE_CONFESSION,
      [opening('O God, make speed to save us.', 'O Lord, make haste to help us.', season)],
      [COMPLINE_PSALMS[n % 4], ['Glory to the Father', GLORIA]],
      [['Reading', `${COMPLINE_READINGS[n % 4]}\n\n<b>Thanks be to God.</b>`]],
      [['The Prayers', `${COMPLINE_VERSICLES}\n\nLord, have mercy.\n<b>Christ, have mercy.</b>\nLord, have mercy.`], COMPLINE_LORDS_PRAYER],
      [['Lord, Hear Our Prayer', 'Lord, hear our prayer;\n<b>And let our cry come to you.</b>\nLet us pray.'],
        date.getDay() === 6 ? COMPLINE_SATURDAY : COMPLINE_COLLECTS[n % 4], COMPLINE_PRAYERS[n % 2]],
      [[NUNC_DIMITTIS[0], `${COMPLINE_ANTIPHON}${alleluia}\n\n${NUNC_DIMITTIS[1]}\n\n${COMPLINE_ANTIPHON}${alleluia}`]],
      [['Conclusion', 'Let us bless the Lord.\n<b>Thanks be to God.</b>\n\nThe almighty and merciful Lord, Father, Son, and Holy Spirit, bless us and keep us. Amen.']],
    ];
  }),
];
