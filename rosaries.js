// Each rosary: `pendant` lists what you hold from the cross upwards, `loop` starts at the
// piece joining the pendant and goes round. A step's `at` is an index into [...pendant, ...loop].
// 'gap' is empty string between groups of beads. `sets` are the versions to choose from; one means no choice.

const PRAYERS = {
  sign: ['Sign of the Cross', 'In the name of the Father, and of the Son, and of the Holy Ghost. Amen.'],
  creed: ["Apostles' Creed", `I believe in God, the Father Almighty, Creator of heaven and earth; and in Jesus Christ, His only Son, our Lord; who was conceived by the Holy Ghost, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried.
He descended into hell; the third day He rose again from the dead; He ascended into heaven, sitteth at the right hand of God, the Father Almighty; from thence He shall come to judge the living and the dead.
I believe in the Holy Ghost, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.`],
  ourFather: ['Our Father', `Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven.
Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.`],
  hailMary: ['Hail Mary', `Hail Mary, full of grace, the Lord is with thee; blessed art thou among women, and blessed is the fruit of thy womb, Jesus.
Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.`],
  gloryBe: ['Glory Be', `Glory be to the Father, and to the Son, and to the Holy Ghost.
As it was in the beginning, is now, and ever shall be, world without end. Amen.`],
  fatima: ['Fatima Prayer', 'O my Jesus, forgive us our sins, save us from the fires of hell, and lead all souls to heaven, especially those most in need of Thy mercy.'],
  hailHolyQueen: ['Hail, Holy Queen', `Hail, holy Queen, Mother of mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears.
Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.
Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ.`],
  closing: ['Closing Prayer', 'Let us pray. O God, whose only-begotten Son, by His life, death, and resurrection, has purchased for us the rewards of eternal life; grant, we beseech Thee, that by meditating upon these mysteries of the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen.'],
};

Object.assign(PRAYERS, {
  opening: ['Opening', `O God, come to my assistance.
O Lord, make haste to help me.`],
  beseech: ['We Beseech Thee', 'We beseech Thee, therefore, help Thy servants, whom Thou hast redeemed with Thy Precious Blood.'],
  offering: ['Closing Prayer', 'Eternal Father, I offer Thee the Precious Blood of Jesus Christ in atonement for my sins, in supplication for the holy souls in Purgatory and for the needs of Holy Church. Amen.'],
});

// Wording: "The Rosary" (San Francisco, 1915), Project Gutenberg 58213.
Object.assign(PRAYERS, {
  angelic: ['Hail Mary, first part', `Hail Mary, full of grace, the Lord is with thee.
Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.`],
  dominicanOpening: ['Opening', `Thou, O Lord, wilt open my lips.
And my tongue shall announce Thy praise.
Incline unto my aid, O God.
O Lord, make haste to help me.`],
  alleluia: ['Alleluia', `Alleluia.
From Septuagesima, the third Sunday before Lent, until Easter, say instead: Praise be to Thee, O Lord, King of eternal glory.`],
  dominicanQueen: ['Hail, Holy Queen', PRAYERS.hailHolyQueen[1].replace('Pray for us, O holy Mother of God,', 'Queen of the most holy Rosary, pray for us,')],
});

const DECADE = Array(10).fill('small');

function easter(year) { // Gregorian calendar, the "anonymous" algorithm
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return new Date(year, Math.floor(n / 31) - 1, n % 31 + 1);
}

const MODERN = {
  tradition: 'catholic',
  kind: 'rosary',
  id: 'rosary',
  name: 'Modern rosary',
  about: 'Five decades, with the Fatima Prayer after each and the Luminous Mysteries added in 2002.',
  pendant: ['cross', 'large', 'small', 'small', 'small', 'large'],
  loop: ['medal', ...Array(4).fill([...DECADE, 'large']).flat(), ...DECADE],
  setLabel: 'Mysteries',
  sets: [
    { name: 'Joyful', days: 'Monday, Saturday', items: ['The Annunciation', 'The Visitation', 'The Nativity', 'The Presentation in the Temple', 'The Finding in the Temple'] },
    { name: 'Sorrowful', days: 'Tuesday, Friday', items: ['The Agony in the Garden', 'The Scourging at the Pillar', 'The Crowning with Thorns', 'The Carrying of the Cross', 'The Crucifixion'] },
    { name: 'Glorious', days: 'Wednesday, Sunday', items: ['The Resurrection', 'The Ascension', 'The Descent of the Holy Ghost', 'The Assumption of Mary', 'The Coronation of Mary'] },
    { name: 'Luminous', days: 'Thursday', items: ['The Baptism of the Lord', 'The Wedding at Cana', 'The Proclamation of the Kingdom', 'The Transfiguration', 'The Institution of the Eucharist'] },
  ],
  setForDay: date => [2, 0, 1, 2, 3, 1, 0][date.getDay()], // Sunday first
  opening: [
    { at: 0, where: 'On the crucifix', prayers: [PRAYERS.sign, PRAYERS.creed] },
    { at: 1, where: 'On the large bead', prayers: [PRAYERS.ourFather] },
    ...['faith', 'hope', 'charity'].map((virtue, i) => ({
      at: 2 + i, where: `Small bead ${i + 1} of 3, for ${virtue}${i === 2 ? ', then the Glory Be' : ''}`,
      prayers: i === 2 ? [PRAYERS.hailMary, PRAYERS.gloryBe] : [PRAYERS.hailMary],
    })),
  ],
  decadeEnd: [PRAYERS.gloryBe, PRAYERS.fatima],
  closing: [PRAYERS.hailHolyQueen, PRAYERS.closing, PRAYERS.sign],
  steps(set) {
    const p = PRAYERS;
    const steps = [...this.opening];
    set.items.forEach((mystery, d) => {
      const heading = `${['First', 'Second', 'Third', 'Fourth', 'Fifth'][d]} ${set.name} Mystery: ${mystery}`;
      const first = 7 + d * 11; // first small bead of this decade
      steps.push(
        // The first Our Father is on the pendant; the others are on the loop, before their decade.
        { at: d ? first - 1 : 5, heading, where: 'On the large bead', prayers: [p.ourFather] },
        ...DECADE.map((_, i) => ({
          at: first + i, heading, where: `Small bead ${i + 1} of 10${i === 9 ? ', then the Glory Be' : ''}`,
          prayers: i === 9 ? [p.hailMary, ...this.decadeEnd] : [p.hailMary],
        })),
      );
    });
    steps.push({ at: 6, where: 'On the medal', prayers: this.closing });
    return steps;
  },
};

const BEFORE_FATIMA = {
  ...MODERN,
  id: 'before-fatima',
  name: 'Rosary before Fatima',
  about: 'Five decades as they were prayed before the apparitions of 1917: fifteen mysteries in all, and no Fatima Prayer.',
  sets: [
    { ...MODERN.sets[0], days: 'Monday, Thursday, Sundays from Advent to Lent' },
    { ...MODERN.sets[1], days: 'Tuesday, Friday, Sundays in Lent' },
    { ...MODERN.sets[2], days: 'Wednesday, Saturday, Sundays from Easter to Advent' },
  ],
  setForDay(date) {
    const day = date.getDay();
    if (day) return [, 0, 1, 2, 0, 1, 2][day];
    const start = easter(date.getFullYear());
    const lent = new Date(start.getFullYear(), start.getMonth(), start.getDate() - 46);
    const advent = new Date(date.getFullYear(), 10, 27); // Advent Sunday is the first Sunday from here
    return date < lent || date >= advent ? 0 : date < start ? 1 : 2;
  },
  decadeEnd: [PRAYERS.gloryBe],
};

const DOMINICAN = {
  ...BEFORE_FATIMA,
  id: 'dominican',
  name: 'Dominican rosary',
  about: 'The way of the Dominican friars, from a book of 1915. It opens with short verses instead of the Creed and goes straight to the first mystery.',
  opening: [{ at: 0, where: 'On the crucifix', prayers: [PRAYERS.sign, PRAYERS.angelic, PRAYERS.dominicanOpening, PRAYERS.gloryBe, PRAYERS.alleluia] }],
  closing: [PRAYERS.dominicanQueen, PRAYERS.closing, PRAYERS.sign],
};

// Dominic of Prussia's "Life of Jesus" rosary, Trier, 1409-1415. The fifty points and their order are his;
// the wording is ours, as he expressly allowed. The Hail Mary is the short form used before 1568.
const CARTHUSIAN = {
  ...MODERN,
  id: 'carthusian',
  name: 'Carthusian rosary',
  about: 'From before the Council of Trent: the rosary of Dominic of Prussia, a monk at Trier, written about 1410. It has the older, short Hail Mary, with a moment from the life of Christ on every bead.',
  sets: [{}],
  setForDay: () => 0,
  clauses: [
    'whom thou didst conceive of the Holy Ghost at the message of the Angel.',
    'with whom, newly conceived, thou didst go to visit Saint Elizabeth.',
    'whom thou didst bear with joy, a virgin in body and soul.',
    'whom thou didst nurse at thy breast and adore as thy Creator.',
    'whom thou didst wrap in swaddling clothes and lay in a manger.',
    'whom the Angels praised with Glory to God in the highest, and the shepherds found in Bethlehem.',
    'who was circumcised on the eighth day and given the name Jesus.',
    'whom the Wise Men adored and honoured with their gifts.',
    'whom thou didst carry to the Temple and present to God His Father.',
    'whom old Simeon took into his arms, and the widow Anna acknowledged.',
    'with whom thou didst flee into Egypt from the persecution of Herod.',
    'with whom thou didst return home after seven years, at the bidding of the Angel.',
    'whom thou didst lose in Jerusalem at twelve years old, and find in the Temple after three days.',
    'who grew day by day in age and in grace before God and men.',
    'whom John baptised in the Jordan and pointed out as the Lamb of God.',
    'who fasted forty days in the desert and overcame the temptations of the devil.',
    'who chose His disciples and preached the kingdom of God.',
    'who gave sight to the blind, cleansed the lepers, raised up the lame and cast out devils.',
    'whose feet Mary Magdalene washed with her tears, dried with her hair and anointed with ointment.',
    'who raised Lazarus and others from the dead.',
    'whom the people received with rejoicing on Palm Sunday.',
    'who at the Last Supper gave us the Sacrament of His Body and Blood.',
    'who prayed long in the garden, and whose sweat became as drops of blood.',
    'who went out to meet His enemies and gave Himself freely into their hands.',
    'who was seized and bound, and led before the high priest.',
    'who was falsely accused, blindfolded, struck and spat upon.',
    'who was brought before Caiaphas and Pilate as though He were an evildoer.',
    'who was stripped of His garments and cruelly scourged.',
    'who was crowned with thorns, clothed in purple and mocked as a king.',
    'who was condemned to a shameful death and led out with two thieves.',
    'who was nailed to the Cross and offered gall and vinegar to drink.',
    'who prayed for those who slew Him: Father, forgive them, for they know not what they do.',
    'who said to the thief at His right hand: This day thou shalt be with me in paradise.',
    'who said to thee: Behold thy son, and to John: Behold thy mother.',
    'who cried from the Cross: My God, my God, why hast Thou forsaken me?',
    'who said: I thirst, and when He had tasted the vinegar: It is consummated.',
    'who cried at the last: Father, into Thy hands I commend my spirit.',
    'who suffered a bitter and holy death for us poor sinners.',
    'whose side was opened with a spear, and poured out blood and water for the forgiveness of our sins.',
    'whose sacred body was taken down from the Cross and laid in thine arms.',
    'whose body holy men wrapped in linen with spices and laid in the tomb.',
    'whose tomb was sealed with a stone and watched by guards.',
    'whose holy soul went down among the dead and led the holy fathers into heaven.',
    'who rose again on the third day and filled thee with joy beyond telling.',
    'who after His Resurrection appeared often to His disciples and strengthened their faith.',
    'who in thy sight and theirs ascended into heaven, and sitteth at the right hand of the Father.',
    'who sent the Holy Ghost upon His Apostles at Pentecost, as He had promised.',
    'who at the last called thee, His dear Mother, to Himself, and crowned thee with glory at His right hand.',
    'who will call us also, His servants and thine, out of this life into the kingdom of His Father.',
    'who with the Father and the Holy Ghost, and with thee, His most holy Mother, liveth and reigneth in glory for ever.',
  ],
  steps() {
    const p = PRAYERS;
    const steps = [{ at: 0, where: 'On the crucifix', prayers: [p.sign] }];
    this.clauses.forEach((clause, i) => {
      const at = 7 + i + Math.floor(i / 10); // a large bead follows every ten
      if (i % 10 === 0) steps.push({ at: i ? at - 1 : 5, where: 'On the large bead', prayers: [p.ourFather] });
      steps.push({ at, where: `Small bead ${i % 10 + 1} of 10`, prayers: [['Hail Mary', `Hail Mary, full of grace, the Lord is with thee; blessed art thou among women, and blessed is the fruit of thy womb, Jesus Christ,
${clause}
Amen. Alleluia.`]] });
    });
    steps.push({ at: 6, where: 'On the medal', prayers: [p.sign] });
    return steps;
  },
};

// The next chaplets follow the Raccolta (London, 1910, tr. Ambrose St John) unless noted. Each group of
// beads is one large bead and the small ones after it.
const ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth'];
const groups = (count, small) => Array(count).fill(['large', ...Array(small).fill('small')]).flat();
const CHAPLET = { tradition: 'catholic', kind: 'chaplet', sets: [{}], setForDay: () => 0 };

const SAINT_MICHAEL = {
  ...CHAPLET,
  id: 'saint-michael',
  name: 'Chaplet of Saint Michael',
  about: 'Nine greetings to the nine choirs of angels, approved by Pius IX in 1851.',
  pendant: ['cross', 'large', 'large', 'large', 'large'],
  loop: ['medal', ...groups(9, 3)],
  choirs: [
    ['Seraphim', 'At the intercession of Saint Michael and the heavenly choir of the Seraphim, may it please God to make us worthy to receive into our hearts the fire of His perfect charity. Amen.'],
    ['Cherubim', 'At the intercession of Saint Michael and the heavenly choir of the Cherubim, may God grant us grace to abandon the ways of sin, and follow the path of Christian perfection. Amen.'],
    ['Thrones', 'At the intercession of Saint Michael and the sacred choir of the Thrones, may it please God to infuse into our hearts a true and earnest spirit of humility. Amen.'],
    ['Dominations', 'At the intercession of Saint Michael and the heavenly choir of the Dominations, may it please God to grant us grace to have dominion over our senses, and to correct our depraved passions. Amen.'],
    ['Powers', 'At the intercession of Saint Michael and the heavenly choir of the Powers, may God vouchsafe to keep our souls from the wiles and temptations of the devil. Amen.'],
    ['Virtues', 'At the intercession of Saint Michael and the choir of the admirable celestial Virtues, may our Lord keep us from falling into temptations and deliver us from evil. Amen.'],
    ['Principalities', 'At the intercession of Saint Michael and the heavenly choir of the Principalities, may it please God to fill our souls with the spirit of true and hearty obedience. Amen.'],
    ['Archangels', 'At the intercession of Saint Michael and the heavenly choir of Archangels, may it please God to grant us the gift of perseverance in the faith and in all good works, that we may thereby be enabled to attain unto the glory of Paradise. Amen.'],
    ['Angels', 'At the intercession of Saint Michael and the heavenly choir of Angels, may God vouchsafe to grant that the Holy Angels may protect us during life, and after death may lead us into the everlasting glory of heaven. Amen.'],
  ],
  steps() {
    const p = PRAYERS;
    const steps = [{ at: 5, where: 'On the medal', prayers: [p.sign, p.opening, p.gloryBe] }];
    this.choirs.forEach(([choir, text], c) => {
      const heading = `${ORDINALS[c]} Salutation: the ${choir}`;
      const at = 6 + c * 4;
      steps.push({ at, heading, where: 'On the large bead, ending with the Our Father', prayers: [['Salutation', text], p.ourFather] });
      for (let i = 1; i <= 3; i++) steps.push({ at: at + i, heading, where: `Small bead ${i} of 3`, prayers: [p.hailMary] });
    });
    ['Saint Michael', 'Saint Gabriel', 'Saint Raphael', 'our Guardian Angel'].forEach((angel, i) => {
      steps.push({ at: 4 - i, heading: `In honour of ${angel}`, where: `Large bead ${i + 1} of 4, towards the cross`, prayers: [p.ourFather] });
    });
    steps.push({ at: 0, where: 'On the cross', prayers: [
      ['To Saint Michael', `Michael, glorious Prince, chief and champion of the heavenly host, guardian of the souls of men, conqueror of the rebel angels, who art set over the palace of God, our worthy captain under Jesus Christ, endowed with superhuman excellence and virtue; vouchsafe to free us from every evil, who with full confidence have recourse to thee; and by thy powerful protection enable us to make progress every day in the faithful service of our God.
Pray for us, most blessed Michael, Prince of the Church of Jesus Christ, that we may be made worthy of His promises.`],
      ['Closing Prayer', 'Let us pray. Almighty and eternal God, who in Thy own marvellous goodness and pity didst, for the common salvation of man, choose the glorious Archangel Michael to be the Prince of Thy Church; make us worthy, we pray Thee, to be delivered by his beneficent protection from all our enemies, that at the hour of our death no one of them may approach to harm us, and that by the same Archangel Michael we may be introduced into the presence of Thy high and heavenly Majesty. Through the merits of Jesus Christ our Lord. Amen.'],
      p.sign,
    ] });
    return steps;
  },
};

const SEVEN_SORROWS = {
  ...CHAPLET,
  id: 'seven-sorrows',
  name: 'Chaplet of the Seven Sorrows',
  about: 'The Servite rosary: seven sorrows of Our Lady, with seven Hail Marys for each.',
  pendant: ['cross', 'small', 'small', 'small'],
  loop: ['medal', ...groups(7, 7)],
  sorrows: [
    ['The Prophecy of Simeon', 'Mary, Virgin Mother of my God, presented Jesus her only Son in the Temple, laid Him in the arms of holy and aged Simeon, and heard his prophetic word, "The sword of grief shall pierce thy soul," foretelling thereby the Passion and Death of her Son Jesus.'],
    ['The Flight into Egypt', 'She was obliged to fly into Egypt by reason of the persecution of cruel Herod, who impiously sought to slay her well-beloved Son.'],
    ['The Loss of Jesus for Three Days', 'After having gone up to Jerusalem at the Paschal Feast with Joseph her spouse and Jesus her beloved Son, she lost Him on the way back to her poor house, and for three days bewailed the loss of her only Love.'],
    ['Meeting Jesus on the Way to Calvary', 'She met her dear Son Jesus carrying to Mount Calvary on His tender shoulders the heavy Cross whereon He was to be crucified for our salvation.'],
    ['The Crucifixion', "She saw her Son Jesus raised upon the hard tree of the Cross, and blood flowing from every part of His sacred Body, and then beheld Him die after three hours' agony."],
    ['Jesus Taken Down from the Cross', 'She saw the lance pierce the sacred Side of Jesus, her beloved Son, the nails withdrawn, and His holy Body laid in her purest bosom.'],
    ['The Burial of Jesus', 'She, Queen and Advocate of us, her servants, miserable sinners, saw the holy Body of her Son buried in the grave.'],
  ],
  steps() {
    const p = PRAYERS;
    const steps = [{ at: 4, where: 'On the medal', prayers: [p.sign, ['Act of Contrition', `My Lord, Thou who alone art most worthy of my love, behold me standing before Thy Divine Presence utterly overwhelmed by the thought of the many grievous injuries I have done Thee. I ask Thy pardon for them with my whole heart, repenting of them purely for love of Thee, and at the thought of Thy great goodness hating and loathing them above every evil of this life. As I would rather have died a thousand times than have offended Thee, so now I am most firmly resolved to die a thousand deaths rather than offend Thee again.
My crucified Jesus, I firmly purpose to cleanse my soul as soon as possible by Thy most Precious Blood in the Sacrament of Penance. And thou, most tender Virgin, Mother of mercy and Refuge of sinners, do thou obtain for me by virtue of thy bitter pains the pardon of sin which I desire.`]] }];
    this.sorrows.forEach(([name, text], s) => {
      const heading = `${ORDINALS[s]} Sorrow: ${name}`;
      const at = 5 + s * 8;
      steps.push({ at, heading, where: 'On the large bead, ending with the Our Father', prayers: [['Meditation', text], p.ourFather] });
      for (let i = 1; i <= 7; i++) steps.push({ at: at + i, heading, where: `Small bead ${i} of 7`, prayers: [p.hailMary] });
    });
    for (let i = 1; i <= 3; i++) steps.push({ at: 4 - i, heading: 'In honour of the tears of Our Lady', where: `Small bead ${i} of 3, towards the cross`, prayers: [p.hailMary] });
    steps.push({ at: 0, where: 'On the cross', prayers: [['Closing Prayer', `Pray for us, Virgin most sorrowful, that we may be made worthy of the promises of Christ.
Let us pray. Grant, we beseech Thee, O Lord Jesus Christ, that the most blessed Virgin Mary, Thy Mother, may intercede for us before the throne of Thy mercy, now and at the hour of our death, whose most holy soul was transfixed with the sword of sorrow in the hour of Thine own Passion. Through Thee, Jesus Christ, Saviour of the world, who livest and reignest for ever and ever. Amen.`], p.sign] });
    return steps;
  },
};

// Order of prayers: Catholic Encyclopedia, 1908, "Franciscan Crown". It quotes the first two clauses; the rest follow their pattern.
const FRANCISCAN_CROWN = {
  ...CHAPLET,
  id: 'franciscan-crown',
  name: 'Franciscan Crown',
  about: 'Seven decades for the seven joys of Our Lady, prayed by Franciscans since 1422 by their tradition. It has seventy-two Hail Marys, for the years she is said to have lived.',
  pendant: MODERN.pendant,
  loop: ['medal', ...Array(6).fill([...DECADE, 'large']).flat(), ...DECADE],
  joys: [
    ['The Annunciation', 'whom thou didst joyfully conceive'],
    ['The Visitation', 'whom thou didst joyfully carry to Elizabeth'],
    ['The Nativity', 'whom thou didst joyfully bring forth'],
    ['The Adoration of the Magi', 'whom thou didst joyfully show to the Magi'],
    ['The Finding in the Temple', 'whom thou didst joyfully find in the Temple'],
    ['The Resurrection', 'whom thou didst joyfully behold risen from the dead'],
    ['The Assumption and Coronation', 'who joyfully received thee into heaven and crowned thee there'],
  ],
  steps() {
    const p = PRAYERS;
    const steps = [
      { at: 0, where: 'On the crucifix', prayers: [p.sign, p.creed] },
      { at: 1, where: 'On the large bead', prayers: [p.ourFather] },
      ...[1, 2, 3].map(i => ({ at: 1 + i, where: `Small bead ${i} of 3`, prayers: [p.hailMary] })),
    ];
    this.joys.forEach(([name, clause], j) => {
      const heading = `${ORDINALS[j]} Joy: ${name}`;
      const first = 7 + j * 11;
      steps.push({ at: j ? first - 1 : 5, heading, where: 'On the large bead', prayers: [p.ourFather] });
      DECADE.forEach((_, i) => steps.push({
        at: first + i, heading, where: `Small bead ${i + 1} of 10`,
        prayers: [i ? p.hailMary : ['Hail Mary', p.hailMary[1].replace('Jesus.', `Jesus, ${clause}.`)]],
      }));
    });
    steps.push({ at: 6, where: 'On the medal, two Hail Marys to make seventy-two', prayers: [p.hailMary, p.hailMary, p.sign] });
    return steps;
  },
};

const SACRED_HEART = {
  ...CHAPLET,
  id: 'sacred-heart',
  name: 'Chaplet of the Sacred Heart',
  about: 'Five prayers to the Heart of Jesus, each with an Our Father and five Glory Bes. Pius VII granted it an indulgence in 1815.',
  pendant: ['cross'],
  loop: ['medal', ...groups(5, 5)],
  meditations: [
    'My most loving Jesus, when I ponder over Thy most Sacred Heart, all tenderness and sweetness for sinners, then doth my heart rejoice, and I am filled with hope of Thy kind welcome. But, ah me, my sins! how many and how great! With Peter and with Magdalen, I bewail and abhor them, because they are an offence to Thee, my Sovereign Good. Oh, grant me pardon for them all. I pray Thy Sacred Heart that I may rather die than offend Thee again, and may live only to love Thee.',
    'My Jesus, I bless Thy most humble Heart; and I give thanks unto Thee, who in making It my model dost urge me with strong pleadings to imitate It, and also, at the cost of so many humiliations, dost vouchsafe Thyself to point out and smooth for me the way to follow Thee. Fool and ungrateful that I am, how have I wandered far away from Thee! Pardon me, my Jesus! Take away from me all hateful pride and ambition, that with lowly heart I may follow Thee, my Jesus, amidst humiliations, and so gain peace and salvation. Strengthen me, Thou who canst, and I will ever bless Thy Sacred Heart.',
    'My Jesus, I marvel at Thy most patient Heart, and I give Thee thanks for all the wondrous examples of unwearied patience which Thou hast left us. It grieves me that these examples still have to reproach me for my excessive delicacy, shrinking from every little pain. Pour, then, into my heart, O dear Jesus, a fervent and constant love of suffering and the cross, of mortification and of penance, that, following Thee to Calvary, I may with Thee attain the joys of Paradise.',
    'Dear Jesus, beside Thy most gentle Heart I set my own, and shudder to see how unlike mine is to Thine. How am I wont to fret and grieve when a hint, a look, or a word thwarts me! Pardon all my violence, and give me for the future grace to imitate in every contradiction Thy unalterable meekness, that so I may enjoy an everlasting holy peace.',
    'Let us sing praise to Jesus for His generous Heart, Conqueror of death and hell; for well It merits every praise. Still more than ever confounded am I, looking upon my coward heart, which dreads even a rough word or injurious taunt. But it shall be so with me no more. My Jesus, I pray Thee for such strength that, fighting and conquering self on earth, I may one day rejoice triumphantly with Thee in heaven.',
  ],
  steps() {
    const p = PRAYERS;
    const steps = [{ at: 1, where: 'On the medal', prayers: [p.sign, p.opening, p.gloryBe] }];
    this.meditations.forEach((text, m) => {
      const heading = `${ORDINALS[m]} Prayer to the Sacred Heart`;
      const at = 2 + m * 6;
      steps.push({ at, heading, where: 'On the large bead, ending with the Our Father', prayers: [['To the Sacred Heart', text], p.ourFather] });
      for (let i = 1; i <= 5; i++) steps.push({
        at: at + i, heading, where: `Small bead ${i} of 5${i === 5 ? ', then Sweet Heart of my Jesus' : ''}`,
        prayers: i === 5 ? [p.gloryBe, ['Sweet Heart of my Jesus', `Sweet Heart of my Jesus,
Make me love Thee ever more and more.`]] : [p.gloryBe],
      });
    });
    steps.push({ at: 0, where: 'On the cross', prayers: [
      ['To Our Lady', 'By all the virtue of thy most sweet heart obtain for me, great Mother of God, our Mother Mary, a true and enduring devotion to the Sacred Heart of Jesus, thy Son, that, bound up in every thought and affection in union with His Heart, I may fulfil each duty of my state, serving Jesus evermore with readiness of heart, and specially this day.'],
      ['Closing Prayer', `Heart of Jesus, burning with love of us, inflame our hearts with love of Thee.
Let us pray. Lord, we beseech Thee, let Thy Holy Spirit kindle in our hearts that fire of charity which our Lord Jesus Christ, Thy Son, sent forth from His inmost Heart upon this earth, and willed that it should burn exceedingly. Who liveth and reigneth with Thee, in the unity of the same Holy Spirit, God for ever and ever. Amen.`],
      p.sign,
    ] });
    return steps;
  },
};

// Eastern Orthodox. Ropes of knots, with marker beads to help the count. Each set is a length, with its own loop.
// Wording: Service Book, tr. Isabel Hapgood (Boston, 1906), except the Jesus Prayer, given in its usual form.
const HAVE_MERCY = 'Lord, have mercy.';
const GLORY = 'Glory to the Father, and to the Son, and to the Holy Spirit, now, and ever, and unto ages of ages. Amen.';
const JESUS_PRAYER = ['Jesus Prayer', 'Lord Jesus Christ, Son of God, have mercy on me, a sinner.'];
const rope = (count, knots) => ['marker', ...Array(count).fill([...Array(knots).fill('knot'), 'marker']).flat().slice(0, -1)];
const JESUS_PRAYER_ROPE = {
  tradition: 'orthodox',
  kind: 'rope',
  id: 'jesus-prayer',
  name: 'The Jesus Prayer',
  about: 'One short prayer on each knot of the prayer rope. Choose the length you have, or the time you have. The larger beads only help you keep count.',
  pendant: ['knotcross'],
  setLabel: 'Length',
  sets: [
    { name: '100 knots', loop: rope(10, 10) },
    { name: '50 knots', loop: rope(5, 10) },
    { name: '33 knots', loop: rope(3, 11) },
  ],
  setForDay: () => 0,
  before: [{ at: 0, where: 'On the cross', prayers: [['Sign of the Cross', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.']] }],
  after: [],
  steps({ loop }) {
    const knots = [...this.pendant, ...loop].flatMap((type, at) => type === 'knot' ? [at] : []);
    return [
      ...this.before,
      ...knots.map((at, i) => ({ at, where: `Knot ${i + 1} of ${knots.length}`, prayers: [JESUS_PRAYER] })),
      ...this.after,
    ];
  },
};

// Order: "The Rule of St. Pachomius", St. Jonah Orthodox Church.
const PACHOMIUS = {
  ...JESUS_PRAYER_ROPE,
  sets: JESUS_PRAYER_ROPE.sets.slice(0, 1), // the rule asks for a hundred
  id: 'pachomius',
  name: 'Rule of Saint Pachomius',
  about: 'By tradition an angel gave this rule to Saint Pachomius, a desert father of the fourth century. Opening prayers, a psalm and the Creed come first, then a hundred Jesus Prayers.',
  before: [
    { at: 0, where: 'On the cross, 1 of 4', prayers: [
      ['Opening', `Through the prayers of our holy Fathers, O Lord Jesus Christ, our God, have mercy upon us. Amen.
Glory to Thee, our God; glory to Thee.`],
      ['O Heavenly King', 'O heavenly King, the Comforter, Spirit of Truth, who art in all places and fillest all things; Treasury of good things and Giver of life: come and take up Thine abode in us, and cleanse us from every stain; and save our souls, O Good One.'],
      ['Holy God, three times', `O Holy God, Holy Mighty, Holy Immortal One, have mercy upon us.
${GLORY}`],
      ['O All-holy Trinity', `O all-holy Trinity, have mercy upon us. O Lord, wash away our sins. O Master, pardon our transgressions. O Holy One, visit and heal our infirmities, for Thy Name's sake.
${HAVE_MERCY} (Three times)
${GLORY}`],
    ] },
    { at: 0, where: 'On the cross, 2 of 4', prayers: [
      ['Our Father', 'Our Father, who art in heaven, hallowed be Thy Name. Thy kingdom come. Thy will be done on earth, as it is in heaven. Give us this day our daily bread. And forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation; but deliver us from the Evil One.'],
      ['Lord, Have Mercy, twelve times', `${HAVE_MERCY}
${GLORY}`],
      ['O Come, Let Us Worship', `O come, let us worship God our King.
O come, let us worship and fall down before Christ, our King and our God.
O come, let us worship and fall down before the Very Christ, our King and our God.`],
    ] },
    { at: 0, where: 'On the cross, 3 of 4', prayers: [['Psalm 50 (51)', `Have mercy upon me, O God, after Thy great goodness; according to the multitude of Thy mercies do away mine offences. Wash me throughly from my wickedness, and cleanse me from my sin. For I acknowledge my faults, and my sin is ever before me.
Against Thee only have I sinned, and done this evil in Thy sight; that Thou mightest be justified in Thy saying, and clear when Thou art judged. Behold, I was shapen in wickedness, and in sin hath my mother conceived me. But lo, Thou requirest truth in the inward parts, and shalt make me to understand wisdom secretly.
Thou shalt purge me with hyssop, and I shall be clean; Thou shalt wash me, and I shall be whiter than snow. Thou shalt make me hear of joy and gladness, that the bones which Thou hast broken may rejoice. Turn Thy face from my sins, and put out all my misdeeds.
Make me a clean heart, O God, and renew a right spirit within me. Cast me not away from Thy presence, and take not Thy Holy Spirit from me. O give me the comfort of Thy help again, and stablish me with Thy free Spirit. Then shall I teach Thy ways unto the wicked, and sinners shall be converted unto Thee.
Deliver me from blood-guiltiness, O God, Thou that art the God of my health; and my tongue shall sing of Thy righteousness. Thou shalt open my lips, O Lord, and my mouth shall show Thy praise. For Thou desirest no sacrifice, else would I give it Thee; but Thou delightest not in burnt-offerings. The sacrifice of God is a troubled spirit: a broken and contrite heart, O God, shalt Thou not despise.
O be favourable and gracious unto Zion: build Thou the walls of Jerusalem. Then shalt Thou be pleased with the sacrifice of righteousness, with the burnt-offerings and oblation: then shall they offer young bullocks upon Thine altar.`]] },
    { at: 0, where: 'On the cross, 4 of 4', prayers: [['The Creed', `I believe in one God the Father Almighty, Maker of heaven and earth, and of all things visible and invisible:
And in one Lord Jesus Christ, the only-begotten Son of God, begotten of His Father before all worlds; Light of Light, Very God of very God, begotten, not made; being of one Essence with the Father; by whom all things were made; who, for us men, and for our salvation, came down from heaven, and was incarnate by the Holy Ghost of the Virgin Mary, and was made man. And was crucified also for us under Pontius Pilate, and suffered and was buried. And the third day He rose again, according to the Scriptures. And ascended into heaven, and sitteth on the right hand of the Father. And He shall come again with glory to judge both the quick and the dead; whose kingdom shall have no end.
And in the Holy Ghost, the Lord and Giver of Life, who proceedeth from the Father, who with the Father and the Son together is worshipped and glorified, who spake by the Prophets. In one Holy Catholic and Apostolic Church. I acknowledge one Baptism for the remission of sins. I look for the Resurrection of the dead, and the Life of the world to come. Amen.`]] },
  ],
  after: [{ at: 0, where: 'On the cross, to finish', prayers: [
    ['Meet Is It, in Truth', `Meet is it, in truth, to bless thee, the Birth-giver of God, ever-blessed, and all-undefiled, and the Mother of our God. More honourable than the Cherubim, and beyond compare more glorious than the Seraphim, thou who without defilement barest God the Word, true Birth-giver of God, we magnify thee.`],
    ['Ending', `${GLORY}
${HAVE_MERCY} (Three times)
Through the prayers of our holy Fathers, O Lord Jesus Christ, our God, have mercy upon us. Amen.`],
  ] }],
};

// Anglican prayer beads: a cross, the invitatory bead, then four cruciform beads, each followed by a "week" of seven.
// The way the prayers are set on the beads follows The Collect Project (episcopalcollect); the wording is from the older sources named below.
// `cross`, `invitatory`, `cruciform` and `weeks` hold prayers; `cruciform` is one prayer or four, `weeks` one list of seven or four.
const together = p => Array.isArray(p[0]) ? p : [p]; // a bead can carry one prayer or several
const anglican = ({ id, name, about, cross, invitatory, cruciform, weeks, lastCruciform, lastInvitatory = invitatory, lastCross }) => ({
  tradition: 'anglican',
  id,
  name,
  about,
  pendant: ['cross', 'large'],
  loop: Array(4).fill(['large', ...Array(7).fill('small')]).flat(),
  sets: [{}],
  setForDay: () => 0,
  steps: () => [
    { at: 0, where: 'On the cross', prayers: [cross] },
    { at: 1, where: 'On the invitatory bead', prayers: [invitatory] },
    ...ORDINALS.slice(0, 4).flatMap((nth, w) => [
      { at: 2 + 8 * w, where: `On the ${nth.toLowerCase()} cruciform bead`, prayers: together(Array.isArray(cruciform[0]) ? cruciform[w] : cruciform) },
      ...weeks[w % weeks.length].map((prayer, i) => (
        { at: 3 + 8 * w + i, where: `${nth} week, bead ${i + 1} of 7`, prayers: [prayer] })),
    ]),
    ...(lastCruciform ? [{ at: 2, where: 'On the first cruciform bead again', prayers: together(lastCruciform) }] : []),
    { at: 1, where: 'On the invitatory bead again', prayers: [lastInvitatory] },
    { at: 0, where: 'On the cross, to finish', prayers: [lastCross] },
  ],
});
const week = (title, ...lines) => lines.map(line => [title, line]);
const IN_THE_NAME = ['Sign of the Cross', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'];

// Wording: Book of Common Prayer (1979), except the Jesus Prayer.
const TRISAGION = anglican({
  id: 'jesus-prayer',
  name: 'Jesus Prayer and Trisagion',
  about: 'Two short and very old prayers for mercy: “Holy God” on the four large beads of the loop, and the Jesus Prayer on the small ones. A good place to begin.',
  cross: IN_THE_NAME,
  invitatory: ['O God, Make Speed to Save Us', `O God, make speed to save us.
O Lord, make haste to help us.
Glory to the Father, and to the Son, and to the Holy Spirit: as it was in the beginning, is now, and will be for ever. Amen.`],
  cruciform: ['Trisagion', 'Holy God, Holy and Mighty, Holy Immortal One, have mercy upon us.'],
  weeks: [week('Jesus Prayer', ...Array(7).fill('Lord Jesus Christ, Son of God, have mercy on me.'))],
  lastCross: ['Let Us Bless the Lord', `Let us bless the Lord.
Thanks be to God.`],
});

// Wording: tr. Cecil Frances Alexander (1889), as in The English Hymnal (1906).
const NAME_OF_THE_TRINITY = 'I bind unto myself to-day the strong name of the Trinity, by invocation of the same, the Three in One, and One in Three.';
const BIND = ['The Strong Name', NAME_OF_THE_TRINITY];
const DOXOLOGY = ['The Strong Name of the Trinity', 'I bind unto myself the name, the strong name of the Trinity; by invocation of the same, the Three in One, and One in Three. Of whom all nature hath creation; eternal Father, Spirit, Word: praise to the Lord of my salvation, salvation is of Christ the Lord. Amen.'];
const BREASTPLATE = anglican({
  id: 'breastplate',
  name: 'Saint Patrick’s Breastplate',
  about: 'The old Irish prayer for protection, in the words of Cecil Frances Alexander’s hymn. Each small bead has its own line.',
  cross: DOXOLOGY,
  invitatory: ['Christ Be with Me', 'Christ be with me, Christ within me, Christ behind me, Christ before me, Christ beside me, Christ to win me, Christ to comfort and restore me, Christ beneath me, Christ above me, Christ in quiet, Christ in danger, Christ in hearts of all that love me, Christ in mouth of friend and stranger.'],
  cruciform: BIND,
  weeks: [
    week('The Life of Christ',
      'I bind this day to me for ever, by power of faith, Christ’s Incarnation;',
      'His baptism in Jordan river;',
      'His death on Cross for my salvation;',
      'His bursting from the spicèd tomb;',
      'His riding up the heavenly way;',
      'His coming at the day of doom;',
      'I bind unto myself to-day.'),
    week('The Company of Heaven',
      'I bind unto myself the power of the great love of Cherubim;',
      'The sweet “Well done” in judgement hour;',
      'The service of the Seraphim,',
      'Confessors’ faith, Apostles’ word,',
      'The Patriarchs’ prayers, the Prophets’ scrolls,',
      'All good deeds done unto the Lord,',
      'And purity of virgin souls.'),
    week('Creation',
      'I bind unto myself to-day the virtues of the star-lit heaven,',
      'The glorious sun’s life-giving ray,',
      'The whiteness of the moon at even,',
      'The flashing of the lightning free,',
      'The whirling wind’s tempestuous shocks,',
      'The stable earth, the deep salt sea,',
      'Around the old eternal rocks.'),
    week('The Strength of God',
      'I bind unto myself to-day the power of God to hold and lead,',
      'His eye to watch, His might to stay,',
      'His ear to hearken to my need.',
      'The wisdom of my God to teach,',
      'His hand to guide, His shield to ward;',
      'The word of God to give me speech,',
      'His heavenly host to be my guard.'),
  ],
  lastCruciform: BIND,
  lastCross: DOXOLOGY,
});

// Wording: The Preces Privatae of Lancelot Andrewes, tr. F. E. Brightman (1903). The opening of the
// invitatory is from the Liturgy of Saint Basil, which Andrewes used, in Isabel Hapgood's Service Book (1906).
const ANDREWES = anglican({
  id: 'andrewes',
  name: 'Prayers of Lancelot Andrewes',
  about: 'From the private prayer book of Lancelot Andrewes (1555–1626), Bishop of Winchester and one of the translators of the King James Bible.',
  cross: ['Let the Power of the Father Shepherd Me', 'Let the power of the Father shepherd me, the wisdom of the Son enlighten me, the operation of the Spirit quicken me. Preserve my soul, stablish my body, upraise my senses, direct my conversation, compose my manners, bless my actions, perfect my prayers, inspire holy meditations; the sins done aforetime forgive, the present correct, the future prevent. Amen.'],
  invitatory: ['Helper of the Helpless', `Thou, O Lord, art the Helper of the helpless, the Hope of the hopeless, the Saviour of the storm-tossed, the Haven of the voyager. Be Thyself all things unto all men.
The glorious majesty of the Lord our God be upon us: prosper Thou the works of our hands upon us, O prosper Thou our handywork.`],
  cruciform: ['My Strength, My Rock', 'My strength, my rock, my fortress, my deliverer, my God, my strong rock, in whom I will trust; my shield, my horn of salvation, my high tower.'],
  weeks: [week('Be, Lord, within Me',
    'Be, Lord, within me to strengthen me,',
    'Without me to preserve,',
    'Over me to shelter,',
    'Beneath me to support,',
    'Before me to direct,',
    'Behind me to bring back,',
    'Round about me to fortify.')],
  lastCross: ['Now unto Him', 'Now unto Him that is able to do exceeding abundantly above all that we ask or think, according to the power that worketh in us, to Him be glory in the Church by Christ throughout all ages, world without end. Amen.'],
});

// Wording: Burial of the Dead, Rite Two, Book of Common Prayer (1979), with "them" for "him". Cruciform and week beads: after Luke 23.
const DEPARTED = anglican({
  id: 'departed',
  name: 'For the Departed',
  about: 'For someone who has died, with words from the burial service of the Book of Common Prayer. Say their name where you see N.',
  cross: IN_THE_NAME,
  invitatory: ['In Sure and Certain Hope', 'In sure and certain hope of the resurrection to eternal life through our Lord Jesus Christ, we commend to Almighty God our friend N.; earth to earth, ashes to ashes, dust to dust. The Lord bless them and keep them, the Lord make his face to shine upon them and be gracious to them, the Lord lift up his countenance upon them and give them peace. Amen.'],
  cruciform: ['Jesus, Remember', 'Jesus, remember N. in your kingdom.'],
  weeks: [week('Into Your Hands', ...Array(7).fill('Into your hands, O Lord, I commend N.'))],
  lastInvitatory: ['Father of All', 'Father of all, we pray to you for N., and for all those whom we love but see no longer. Grant to them eternal rest. Let light perpetual shine upon them. May their soul and the souls of all the departed, through the mercy of God, rest in peace. Amen.'],
  lastCross: ['O God of Grace and Glory', 'O God of grace and glory, we remember before you this day our friend N. We thank you for giving them to us, their family and friends, to know and to love as a companion on our earthly pilgrimage. In your boundless compassion, console us who mourn. Give us faith to see in death the gate of eternal life, so that in quiet confidence we may continue our course on earth, until, by your call, we are reunited with those who have gone before; through Jesus Christ our Lord. Amen.'],
});

const every = (title, line) => week(title, ...Array(7).fill(line));
const BLESSING = ['Blessing', 'May the blessing of God Almighty, the Father, the Son, and the Holy Spirit, be among us, and remain with us always. Amen.'];

// Wording: Compline, Book of Common Prayer (1979).
const COMPLINE = anglican({
  id: 'compline',
  name: 'Compline',
  about: 'For the end of the day, with the Song of Simeon and other words from the night service of the Book of Common Prayer.',
  cross: ['A Peaceful Night', 'The Lord Almighty grant us a peaceful night and a perfect end. Amen.'],
  invitatory: ['Guide Us Waking', 'Guide us waking, O Lord, and guard us sleeping; that awake we may watch with Christ, and asleep we may rest in peace.'],
  cruciform: week('The Song of Simeon',
    'Lord, you now have set your servant free to go in peace as you have promised;',
    'For these eyes of mine have seen the Savior, whom you have prepared for all the world to see:',
    'A Light to enlighten the nations, and the glory of your people Israel.',
    'Glory to the Father, and to the Son, and to the Holy Spirit: as it was in the beginning, is now, and will be for ever. Amen.'),
  weeks: [every('Into Your Hands', 'Into your hands, O Lord, I commend my spirit.')],
  lastCross: ['Keep Watch, Dear Lord', 'Keep watch, dear Lord, with those who work, or watch, or weep this night, and give your angels charge over those who sleep. Tend the sick, Lord Christ; give rest to the weary, bless the dying, soothe the suffering, pity the afflicted, shield the joyous; and all for your love’s sake. Amen.'],
});

// Wording: Revelations of Divine Love, ed. Grace Warrack (1901).
const JULIAN = anglican({
  id: 'julian',
  name: 'Julian of Norwich',
  about: '“All shall be well”: words from the Revelations of Divine Love by Julian of Norwich, who lived as an anchoress in the 14th century.',
  cross: ['Give Me Thyself', 'God, of Thy Goodness, give me Thyself: for Thou art enough to me, and I may nothing ask that is less that may be full worship to Thee; and if I ask anything that is less, ever me wanteth, but only in Thee I have all.'],
  invitatory: ['Kept in One Love', 'If any such lover be in earth which is continually kept from falling, I know it not: for it was not shewed me. But this was shewed: that in falling and in rising we are ever preciously kept in one Love.'],
  cruciform: ['Ere God Made Us', 'Ere God made us He loved us; which love was never slacked, nor ever shall be.'],
  weeks: [every('All Shall Be Well', 'All shall be well, and all shall be well, and all manner of thing shall be well.')],
  lastCross: ['Love Was His Meaning', 'Wouldst thou learn thy Lord’s meaning in this thing? Learn it well: Love was His meaning. Who shewed it thee? Love. What shewed He thee? Love. Wherefore shewed it He? For Love.'],
});

// Wording: The Temple (1633): "The Elixir", "The Call" and "Discipline".
const HERBERT = anglican({
  id: 'herbert',
  name: 'George Herbert',
  about: 'Lines from three poems, “The Call”, “The Elixir” and “Discipline”, by George Herbert (1593–1633), poet and parish priest.',
  cross: IN_THE_NAME,
  invitatory: ['The Elixir', 'Teach me, my God and King, in all things Thee to see, and what I do in anything, to do it as for Thee.'],
  cruciform: [
    ['The Call', 'Come, my Way, my Truth, my Life: such a Way, as gives us breath: such a Truth, as ends all strife: and such a Life, as killeth death.'],
    ['The Call', 'Come, my Light, my Feast, my Strength: such a Light, as shows a feast: such a Feast, as mends in length: such a Strength, as makes his guest.'],
    ['The Call', 'Come, my Joy, my Love, my Heart: such a Joy, as none can move: such a Love, as none can part: such a Heart, as joys in love.'],
    ['Discipline', 'Then let wrath remove; Love will do the deed: for with love stony hearts will bleed.'],
  ],
  weeks: [
    every('The Call', 'Come, my Way, my Truth, my Life.'),
    every('The Call', 'Come, my Light, my Feast, my Strength.'),
    every('The Call', 'Come, my Joy, my Love, my Heart.'),
    every('Discipline', 'For with love stony hearts will bleed.'),
  ],
  lastCross: BLESSING,
});

// Wording: Devotions, Meditation XVII; "Good Friday, 1613", ed. E. K. Chambers; Holy Sonnet XIV.
const DONNE = anglican({
  id: 'donne',
  name: 'John Donne',
  about: '“No man is an island”: from the devotions and poems of John Donne (1572–1631), Dean of Saint Paul’s Cathedral.',
  cross: IN_THE_NAME,
  invitatory: ['Good Friday, 1613', 'Burn off my rust, and my deformity; restore Thine image, so much, by Thy grace, that Thou mayst know me, and I’ll turn my face.'],
  cruciform: ['For Whom the Bell Tolls', 'Any man’s death diminishes me, because I am involved in mankind, and therefore never send to know for whom the bell tolls; it tolls for thee.'],
  weeks: [every('No Man Is an Island', 'No man is an island, entire of itself; every man is a piece of the continent, a part of the main.')],
  lastInvitatory: ['Batter My Heart', 'Batter my heart, three-person’d God; for you as yet but knock; breathe, shine, and seek to mend; that I may rise, and stand, o’erthrow me, and bend your force, to break, blow, burn, and make me new.'],
  lastCross: BLESSING,
});

// Wording: Holy Living (1650), and Saint Augustine's Confessions, tr. E. B. Pusey (1838). The last prayer is from the Book of Common Prayer (1979), shortened.
const TAYLOR = anglican({
  id: 'taylor',
  name: 'Jeremy Taylor',
  about: 'For steadiness in a changing world, with a prayer from Holy Living by Bishop Jeremy Taylor (1613–1667) and words of Saint Augustine.',
  cross: IN_THE_NAME,
  invitatory: ['Never New, Never Old', 'Most merciful, yet most just; most hidden, yet most present; unchangeable, yet all-changing; never new, never old; ever working, ever at rest; creating, nourishing, and maturing.'],
  cruciform: ['Guide Me, O Lord', 'Guide me, O Lord, in all the changes and varieties of the world, that in all things that shall happen, I may have an evenness and tranquillity of spirit.'],
  weeks: [every('Have Mercy', 'Lord, have mercy upon us.')],
  lastCross: ['O God, Whose Days Are without End', 'O God, whose days are without end, and whose mercies cannot be numbered: Make us, we pray, deeply aware of the shortness and uncertainty of human life; and let your Holy Spirit lead us in holiness and righteousness all our days; through Jesus Christ our Lord. Amen.'],
});

// Wording: Anima Christi, tr. John Henry Newman; Isaiah 53, King James Version. The cruciform prayers were written for this site.
const wound = part => ['The Wounds of Christ', `O Christ, we remember the wound of Thy ${part}. Lord, have mercy.`];
const FIVE_WOUNDS = anglican({
  id: 'five-wounds',
  name: 'The Five Wounds',
  about: 'The old prayer “Soul of Christ” (Anima Christi) on the small beads, with one of the wounds of Christ remembered on each cruciform bead.',
  cross: IN_THE_NAME,
  invitatory: ['Isaiah 53:5', 'He was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.'],
  cruciform: [wound('right hand'), wound('left hand'), wound('right foot'), wound('left foot')],
  weeks: [week('Soul of Christ',
    'Soul of Christ, be my sanctification; Body of Christ, be my salvation;',
    'Blood of Christ, fill all my veins; Water of Christ’s side, wash out my stains;',
    'Passion of Christ, my comfort be; O good Jesus, listen to me;',
    'In Thy wounds I fain would hide; ne’er to be parted from Thy side;',
    'Guard me, should the foe assail me; call me when my life shall fail me;',
    'Bid me come to Thee above, with Thy saints to sing Thy love,',
    'World without end. Amen.')],
  lastCruciform: wound('side'),
  lastCross: BLESSING,
});

// Wording: Acts 7, King James Version; collect from the Book of Common Prayer (1979).
const STEPHEN = anglican({
  id: 'stephen',
  name: 'Saint Stephen',
  about: 'The last words of Saint Stephen, deacon and first martyr, who prayed for the people who were killing him.',
  cross: IN_THE_NAME,
  invitatory: ['Acts 7:56', 'Behold, I see the heavens opened, and the Son of man standing on the right hand of God.'],
  cruciform: ['Acts 7:60', 'Lord, lay not this sin to their charge.'],
  weeks: [every('Acts 7:59', 'Lord Jesus, receive my spirit.')],
  lastCross: ['Collect of Saint Stephen', 'We give you thanks, O Lord of glory, for the example of the first martyr Stephen, who looked up to heaven and prayed for his persecutors to your Son Jesus Christ, who stands at your right hand; where he lives and reigns with you and the Holy Spirit, one God, in glory everlasting. Amen.'],
});

// Wording: collects from the Book of Common Prayer (1979); 1 John 3, King James Version; Bede, Ecclesiastical History, old English translation.
const ALBAN = anglican({
  id: 'alban',
  name: 'Saint Alban',
  about: 'The first known martyr of Britain. The small beads carry his answer to the judge, as Saint Bede tells it.',
  cross: IN_THE_NAME,
  invitatory: ['A Collect for Guidance', 'Heavenly Father, in you we live and move and have our being: We humbly pray you so to guide and govern us by your Holy Spirit, that in all the cares and occupations of our life we may not forget you, but may remember that we are ever walking in your sight; through Jesus Christ our Lord. Amen.'],
  cruciform: ['1 John 3:16', 'Hereby perceive we the love of God, because he laid down his life for us: and we ought to lay down our lives for the brethren.'],
  weeks: [every('The Words of Saint Alban', 'I worship and adore the true and living God, who created all things.')],
  lastInvitatory: ['Collect of a Martyr', 'Almighty God, by whose grace and power your holy martyr Alban triumphed over suffering and was faithful even to death: Grant us, who now remember him in thanksgiving, to be so faithful in our witness to you in this world, that we may receive with him the crown of life; through Jesus Christ our Lord, who lives and reigns with you and the Holy Spirit, one God, for ever and ever. Amen.'],
  lastCross: BLESSING,
});

// Wording: Gregory of Nyssa, The Life of St. Macrina, tr. W. K. Lowther Clarke (1916).
const MACRINA = anglican({
  id: 'macrina',
  name: 'Saint Macrina',
  about: 'The prayer of Saint Macrina the Younger on her deathbed in the year 379, written down by her brother, Saint Gregory of Nyssa.',
  cross: IN_THE_NAME,
  invitatory: ['O God Eternal', 'O God eternal, to Whom I have been attached from my mother’s womb, Whom my soul has loved with all its strength, do Thou give me an angel of light to conduct me to the place of refreshment, where is the water of rest, in the bosom of the holy Fathers.'],
  cruciform: week('The Prayer of Saint Macrina',
    'Thou, O Lord, hast freed us from the fear of death. Thou hast made the end of this life the beginning to us of true life.',
    'Thou for a season restest our bodies in sleep and awakest them again at the last trump.',
    'One day Thou wilt take again what Thou hast given, transfiguring with immortality and grace our mortal remains.',
    'Thou hast shown us the way of resurrection, having broken the gates of hell.'),
  weeks: [every('Forgive Me', 'O Thou Who hast power on earth to forgive sins, forgive me, that I may be refreshed.')],
  lastCruciform: ['The Prayer of Saint Macrina', 'Thou hast given a sign to those that fear Thee in the symbol of the Holy Cross, to destroy the adversary and save our life.'],
  lastCross: IN_THE_NAME,
});

// Wording: The Writings of Saint Francis, tr. Paschal Robinson (1906).
const praised = text => ['Canticle of the Sun', `Praised be my Lord for ${text}`];
const FRANCIS = anglican({
  id: 'francis',
  name: 'Saint Francis',
  about: 'The Praises of God, which Saint Francis of Assisi wrote for Brother Leo, with his Canticle of the Sun on the large beads.',
  cross: ['Almighty, Eternal, Just', 'Almighty, eternal, just, and merciful God, give to us wretches to do for Thee what we know Thee to will and to will always that which is pleasing to Thee. Amen.'],
  invitatory: ['Praises of God', 'Thou art holy, Lord God, who alone workest wonders. Thou art strong. Thou art great. Thou art most high.'],
  cruciform: [
    praised('sister moon and for the stars, in heaven Thou hast formed them clear and precious and fair.'),
    praised('brother wind, and for the air and clouds and fair and every kind of weather, by the which Thou givest to Thy creatures nourishment.'),
    praised('sister water, the which is greatly helpful and humble and precious and pure.'),
    praised('brother fire, by the which Thou lightest up the dark.'),
  ],
  weeks: [week('Praises of God', 'Thou art charity, love.', 'Thou art wisdom. Thou art humility.', 'Thou art patience. Thou art security.', 'Thou art quietude. Thou art joy and gladness.', 'Thou art beauty. Thou art meekness.', 'Thou art strength. Thou art refreshment.', 'Thou art our hope. Thou art our faith.')],
  lastCruciform: praised('our sister, mother earth, the which sustains and keeps us and brings forth diverse fruits with grass and flowers bright.'),
  lastInvitatory: ['Canticle of the Sun', 'Praise ye and bless ye my Lord, and give Him thanks, and be subject unto Him with great humility.'],
  lastCross: BLESSING,
});

// Wording: The Dialogue of the Seraphic Virgin Catherine of Siena, tr. Algar Thorold (1896, 1907), shortened.
const CATHERINE = anglican({
  id: 'catherine',
  name: 'Saint Catherine of Siena',
  about: 'On the love of God, as deep as the sea: from the Dialogue of Saint Catherine of Siena (1347–1380).',
  cross: IN_THE_NAME,
  invitatory: ['A Deep Sea', 'Thou, oh eternal Trinity, art a deep Sea, into which the deeper I enter the more I find, and the more I find the more I seek.'],
  cruciform: ['As the Fish Is in the Sea', 'The soul is in God, and God in the soul, as the fish is in the sea, and the sea in the fish.'],
  weeks: [every('Fire of Love', 'Oh eternal Trinity, fire and abyss of love!')],
  lastInvitatory: ['Thou Didst Love Me', 'Thou didst love me before I existed, and Thy love for me is ineffable.'],
  lastCross: BLESSING,
});

// Wording: Matelda and the Cloister of Hellfde, tr. Frances Bevan (1896).
const MECHTHILD = anglican({
  id: 'mechthild',
  name: 'Mechthild of Magdeburg',
  about: 'The soul and God speak to each other in these verses by Mechthild of Magdeburg, a German mystic of the 13th century.',
  cross: IN_THE_NAME,
  invitatory: ['The Fish and the Bird', `The fish drowns not in the mighty sea,
The bird sinks not in the air,
The gold in the furnace fire may be,
And is yet more radiant there.
For God to each of His creatures gave
The place to its nature known,
And shall it not be that my heart should crave
For that which is mine own?`],
  cruciform: ['God Speaks to the Soul', 'I am the Light, and the lamp thou art; the River, and thou the thirsty land; to thee thy sighs have drawn My heart, and ever beneath thee is My hand.'],
  weeks: [every('God Speaks to the Soul', 'Thy heart from Mine can none divide.')],
  lastInvitatory: ['The Dance', `Thou must lead me on,
And I will dance as they;
I move to music of Thy song
Rejoicing over me,
And so my halting steps are strong
To follow after Thee.`],
  lastCross: BLESSING,
});

// Wording: "O Ignis Spiritus Paracliti", tr. Richard Frederick Littledale (1833–1890).
const fire = text => ['O Fire of God, the Comforter', text];
const HILDEGARD = anglican({
  id: 'hildegard',
  name: 'Saint Hildegard',
  about: 'A hymn to the Holy Spirit by Saint Hildegard of Bingen (1098–1179), abbess, composer and healer.',
  cross: IN_THE_NAME,
  invitatory: fire(`O Fire of God, the Comforter, O life of all that live,
Holy art thou to quicken us, and holy, strength to give:
To heal the broken-hearted ones, their sorest wounds to bind,
O Spirit of all holiness, O Lover of mankind!`),
  cruciform: [
    fire(`O sweetest taste within the breast, O grace upon us poured,
That saintly hearts may give again their perfume to the Lord.`),
    fire(`O purest fountain! we can see, clear mirrored in thy streams,
That God brings home the wanderers, that God the lost redeems.`),
    fire(`O surest way, that through the height and through the lowest deep
And through the earth dost pass, and all in firmest union keep.`),
    fire(`From thee the clouds and ether move, from thee the moisture flows,
From thee the waters draw their rills, and earth with verdure glows.`),
  ],
  weeks: [every('O Life of All That Live', 'O life of all that live, holy art thou to quicken us.')],
  lastCruciform: fire(`Defend those who in dungeon dark are prisoned by the foe,
And, for thy will is aye to save, let thou the captives go.`),
  lastInvitatory: fire(`All praise to thee, O joy of life, O hope and strength, we raise,
Who givest us the prize of light, who art thyself all praise.`),
  lastCross: BLESSING,
});

// Wording: "On the Baptism of Christ", tr. H. A. Wilson, Nicene and Post-Nicene Fathers II.5 (1893).
const NYSSA = anglican({
  id: 'gregory-of-nyssa',
  name: 'Saint Gregory of Nyssa',
  about: 'Thanksgiving for baptism, from a sermon by Saint Gregory of Nyssa, a bishop of the 4th century and brother of Saint Macrina.',
  cross: IN_THE_NAME,
  invitatory: ['A Garment of Salvation', 'Let my soul be joyful in the Lord: for He has clothed me with a garment of salvation, and has put upon me a robe of gladness.'],
  cruciform: week('Thou Didst Recall Us',
    'Thou didst hate, and wert reconciled; Thou didst curse, and didst bless.',
    'Thou didst banish us from Paradise, and didst recall us.',
    'Thou didst strip off the fig-tree leaves, an unseemly covering, and put upon us a costly garment.',
    'Thou didst open the prison, and didst release the condemned.'),
  weeks: [every('Fount of Goodness', 'Thou, O Lord, art the pure and eternal fount of goodness.')],
  lastCruciform: ['Thou Didst Recall Us', 'Thou didst sprinkle us with clean water, and cleanse us from our filthiness.'],
  lastCross: BLESSING,
});

// Wording: Songs and Hymns of Earliest Greek Christian Poets, tr. Allen W. Chatfield (1876).
const NAZIANZUS = anglican({
  id: 'gregory-of-nazianzus',
  name: 'Saint Gregory of Nazianzus',
  about: 'A hymn to God, who is beyond every name. It has long been credited to Saint Gregory of Nazianzus (4th century).',
  cross: IN_THE_NAME,
  invitatory: ['Hymn to God', `O Thou, the One Supreme o’er all!
For by what other name
May we upon Thy greatness call,
Or celebrate Thy fame?`],
  cruciform: week('Hymn to God',
    `Unuttered Thou! all uttered things
Have had their birth from Thee:
The One unknown! from Thee the springs
Of all we know and see!`,
    `Mindful, and mindless, all things yield
To Thy parental sway:
For Thou to all art life and shield:
They honour and obey.`,
    `For round Thee centre all the woes
Of night and darkling day,
The common wants and common throes;
And all to Thee do pray.`,
    `And all things as they move along
In order fixed by Thee,
Thy watchword heed, in silent song
Hymning Thy majesty.`),
  weeks: [every('Hymn to God', 'All things abide in Thee.')],
  lastCruciform: ['Hymn to God', `Be Thou propitious! ever send
Bright tokens of Thy love!`],
  lastInvitatory: ['Hymn to God', `And lo! all things abide in Thee,
And through the complex whole,
Thou spread’st Thine own Divinity,
Thyself of all the goal.`],
  lastCross: BLESSING,
});

// Wording: The Martyrdom of Polycarp 14 and Polycarp to the Philippians 12, Ante-Nicene Fathers I (1885), with "you" for "thee", shortened.
const POLYCARP = anglican({
  id: 'polycarp',
  name: 'Saint Polycarp',
  about: 'The prayer of Saint Polycarp, Bishop of Smyrna, before his martyrdom in the 2nd century, with a blessing from his letter to the Philippians.',
  cross: IN_THE_NAME,
  invitatory: ['Polycarp to the Philippians', 'May the God and Father of our Lord Jesus Christ, and Jesus Christ Himself, who is the Son of God, and our everlasting High Priest, build us up in faith and truth, and in all meekness, gentleness, patience, long-suffering, forbearance, and purity.'],
  cruciform: ['The Prayer of Saint Polycarp', 'O Lord God Almighty, the Father of your beloved and blessed Son Jesus Christ, by whom we have received the knowledge of you, I give you thanks that you have counted me worthy of this day and this hour.'],
  weeks: [every('The Prayer of Saint Polycarp', 'I praise you for all things, I bless you, I glorify you.')],
  lastCross: ['The Prayer of Saint Polycarp', 'I praise you for all things, I bless you, I glorify you, along with the everlasting and heavenly Jesus Christ, your beloved Son, with whom, to you, and the Holy Ghost, be glory both now and to all coming ages. Amen.'],
});

// Wording: Confessions, tr. E. B. Pusey (1838).
const late = text => ['Too Late Loved I Thee', text];
const AUGUSTINE = anglican({
  id: 'augustine',
  name: 'Saint Augustine',
  about: '“Our heart is restless”: from the Confessions of Saint Augustine of Hippo (354–430).',
  cross: IN_THE_NAME,
  invitatory: ['Our Heart Is Restless', 'Thou madest us for Thyself, and our heart is restless, until it repose in Thee.'],
  cruciform: [
    late('Too late loved I Thee, O Thou Beauty of ancient days, yet ever new! too late I loved Thee!'),
    late('Behold, Thou wert within, and I abroad, and there I searched for Thee. Thou wert with me, but I was not with Thee.'),
    late('Thou calledst, and shoutedst, and burstest my deafness. Thou flashedst, shonest, and scatteredst my blindness.'),
    late('I tasted, and hunger and thirst. Thou touchedst me, and I burned for Thy peace.'),
  ],
  weeks: [every('Say unto My Soul', 'Say unto my soul, I am thy salvation.')],
  lastCruciform: ['All My Hope', 'All my hope is no where but in Thy exceeding great mercy. Give what Thou enjoinest, and enjoin what Thou wilt.'],
  lastCross: BLESSING,
});

// Wording: Liturgy of Saint Basil, in Isabel Hapgood's Service Book (1906), shortened.
const remember = text => ['For All People', text];
const BASIL = anglican({
  id: 'basil',
  name: 'Saint Basil',
  about: 'Prayers for other people, from the Liturgy that bears the name of Saint Basil the Great, Bishop of Caesarea in the 4th century.',
  cross: IN_THE_NAME,
  invitatory: ['Have in Remembrance', 'Have in remembrance, O Lord, those who are under trial, and in exile, and in all affliction, distress and tribulation; those also who love us, and those who hate us.'],
  cruciform: [
    remember('Fill their treasuries with every good thing; maintain their marriage-bond in peace and concord.'),
    remember('Rear the infants; guide the young; support the aged; encourage the faint-hearted.'),
    remember('Voyage with those who voyage, journey with those who journey.'),
    remember('Defend the widows; protect the orphans; free the captives; heal the sick.'),
  ],
  weeks: [every('Have Mercy', 'Have mercy upon them and upon us, according to the multitude of thy mercies.')],
  lastInvitatory: ['Those We Have Forgotten', 'And those whom we, through ignorance, or forgetfulness, or the multitude of names, have not remembered, do thou thyself call to mind, O God, who knowest the age and the name of each.'],
  lastCross: BLESSING,
});

// Wording: week beads from Saint Teresa's Book-Mark, as in With God (1911); the poem from Minor Works of St. Teresa, tr. the Benedictines of Stanbrook (1913).
const TERESA = anglican({
  id: 'teresa',
  name: 'Saint Teresa of Ávila',
  about: '“Let nothing disturb thee”: the lines Saint Teresa of Ávila (1515–1582) kept in her prayer book, with part of her poem “Lord, I Am Thine”.',
  cross: IN_THE_NAME,
  invitatory: ['Lord, I Am Thine', 'Lord, I am Thine, for I was born for Thee! Reveal what is it Thou dost ask of me.'],
  cruciform: ['Lord, I Am Thine', `Lo, I am Thine! Thou hast created me:
And I am Thine, Thou hast redeemed me:
And I am Thine, for Thou dost bear with me,
And Thine, for Thou hast called me to Thee.`],
  weeks: [week('Saint Teresa’s Bookmark', 'Let nothing disturb thee,', 'Let nothing affright thee.', 'All things are passing;', 'God only is changeless.', 'Patience gains all things.', 'Who hath God wanteth nothing:', 'Alone God sufficeth.')],
  lastCross: BLESSING,
});

// Wording: Mary Sumner's prayer (1876), as given by Mothers' Union Australia; Revelation 14, King James Version.
const SUMNER = anglican({
  id: 'sumner',
  name: 'Mary Sumner',
  about: 'The daily prayer of Mary Sumner (1828–1921), who founded the Mothers’ Union in 1876.',
  cross: IN_THE_NAME,
  invitatory: ['Revelation 14:13', 'Blessed are the dead which die in the Lord from henceforth: Yea, saith the Spirit, that they may rest from their labours; and their works do follow them.'],
  cruciform: ['Mary Sumner’s Prayer', 'All this day, O Lord, let me touch as many lives as possible for thee; and every life I touch, do thou by thy Spirit quicken, whether through the word I speak, the prayer I breathe, or the life I live. Amen.'],
  weeks: [every('Mary Sumner’s Prayer', 'All this day, O Lord, let me touch as many lives as possible for thee.')],
  lastCross: BLESSING,
});

// Wording: the Sarum Primer (16th century); Collect for Purity, Book of Common Prayer (1979); Psalm 51, King James Version.
const SARUM = anglican({
  id: 'sarum',
  name: 'Sarum Prayer',
  about: 'For guidance. “God be in my head” comes from a prayer book of the 1500s, named after Sarum, the old name of Salisbury.',
  cross: IN_THE_NAME,
  invitatory: ['Collect for Purity', 'Almighty God, to you all hearts are open, all desires known, and from you no secrets are hid: Cleanse the thoughts of our hearts by the inspiration of your Holy Spirit, that we may perfectly love you, and worthily magnify your holy Name; through Christ our Lord. Amen.'],
  cruciform: ['Psalm 51:10', 'Create in me a clean heart, O God; and renew a right spirit within me.'],
  weeks: [every('God Be in My Head', `God be in my head, and in my understanding;
God be in mine eyes, and in my looking;
God be in my mouth, and in my speaking;
God be in mine heart, and in my thinking;
God be at my end, and at my departing.`)],
  lastCross: BLESSING,
});

// Wording: A Tuscan Penitent, tr. Father Cuthbert (1907), shortened.
const MARGARET = anglican({
  id: 'margaret',
  name: 'Saint Margaret of Cortona',
  about: 'Words of longing for God from the life of Saint Margaret of Cortona (1247–1297), a penitent who cared for the sick and poor.',
  cross: IN_THE_NAME,
  invitatory: ['My Eternal Good', 'O Creator of heaven and earth, Thou Mirror without speck, my own Eternal Good!'],
  cruciform: ['Joy in Thy Presence', 'Lord, so great is the joy I find in Thy Presence that beside it all things in heaven and earth pass into nothing.'],
  weeks: [every('Only Thee', 'I neither seek nor wish for aught but only Thee, my Lord Jesus.')],
  lastInvitatory: ['O Fire', 'O Fire which never smoulderest, I desire to be enkindled by Thee, and I would that I knew how great is Thy love for me.'],
  lastCross: BLESSING,
});

// Wording: Carmina Gadelica, tr. Alexander Carmichael (1900); The Deer's Cry, tr. Kuno Meyer (1911).
const BRIGID_COLUMBA = anglican({
  id: 'brigid-columba',
  name: 'Saints Brigid and Columba',
  about: 'Old Gaelic prayers for protection from Scotland and Ireland, in the spirit of Saint Brigid and Saint Columba. They were handed down by many people, not written by the two saints.',
  cross: IN_THE_NAME,
  invitatory: ['A Flame of Love', 'God, kindle Thou in my heart within a flame of love to my neighbour, to my foe, to my friend, to my kindred all.'],
  cruciform: ['I Arise To-day', 'I arise to-day through the strength of heaven.'],
  weeks: [week('I Arise To-day', 'God’s strength to pilot me,', 'God’s might to uphold me,', 'God’s eye to look before me,', 'God’s ear to hear me,', 'God’s hand to guard me,', 'God’s shield to protect me,', 'God’s host to save me.')],
  lastInvitatory: ['Be Thou a Bright Flame', 'Be thou a bright flame before me, be thou a guiding star above me, be thou a smooth path below me, and be a kindly shepherd behind me. To-day, to-night, and for ever.'],
  lastCross: BLESSING,
});

// Wording: "Immanence" (1912), as in The Oxford Book of English Mystical Verse (1917).
const UNDERHILL = anglican({
  id: 'underhill',
  name: 'Evelyn Underhill',
  about: 'God in small things: from the poem “Immanence” by Evelyn Underhill (1875–1941), Anglican writer and retreat leader.',
  cross: IN_THE_NAME,
  invitatory: ['Immanence', 'I come in the little things, saith the Lord: not borne on morning wings of majesty, but I have set My Feet amidst the delicate and bladed wheat that springs triumphant in the furrowed sod.'],
  cruciform: ['Immanence', 'There do I dwell, in weakness and in power; not broken or divided, saith our God!'],
  weeks: [every('Immanence', 'I come in the little things, saith the Lord.')],
  lastInvitatory: ['Immanence', 'Meekly I fit My stature to your need. In beggar’s part about your gates I shall not cease to plead, as man, to speak with man, till by such art I shall achieve My Immemorial Plan, pass the low lintel of the human heart.'],
  lastCross: BLESSING,
});

// Wording: King James Version and the prayers used elsewhere on this site. Four mysteries fit the four weeks, so the fifth comes at the end.
const SORROWFUL = anglican({
  id: 'sorrowful',
  name: 'The Sorrowful Mysteries',
  about: 'The Passion of Christ on Anglican beads, for Lent or for Fridays. Each week of beads follows one mystery, and the Crucifixion comes last.',
  cross: IN_THE_NAME,
  invitatory: PRAYERS.creed,
  cruciform: [
    ['The Agony in the Garden', 'He went a little farther, and fell on his face, and prayed, saying, O my Father, if it be possible, let this cup pass from me: nevertheless not as I will, but as thou wilt. (Matthew 26:39)'],
    ['The Scourging', 'Then released he Barabbas unto them: and when he had scourged Jesus, he delivered him to be crucified. (Matthew 27:26)'],
    ['The Crowning with Thorns', 'And when they had platted a crown of thorns, they put it upon his head, and a reed in his right hand: and they bowed the knee before him, and mocked him. (Matthew 27:29)'],
    ['The Carrying of the Cross', 'And as they came out, they found a man of Cyrene, Simon by name: him they compelled to bear his cross. (Matthew 27:32)'],
  ].map(mystery => [mystery, PRAYERS.ourFather]),
  weeks: [every('Jesus Prayer', 'Lord Jesus Christ, Son of God, have mercy on me.')],
  lastCruciform: [['The Crucifixion', 'And when Jesus had cried with a loud voice, he said, Father, into thy hands I commend my spirit: and having said thus, he gave up the ghost. (Luke 23:46)'], PRAYERS.ourFather],
  lastInvitatory: PRAYERS.gloryBe,
  lastCross: BLESSING,
});

const ROSARIES = [MODERN, BEFORE_FATIMA, DOMINICAN, CARTHUSIAN, {
  tradition: 'catholic',
  kind: 'chaplet',
  id: 'precious-blood',
  name: 'Chaplet of the Precious Blood',
  about: 'Thirty-three Our Fathers, for the seven times Christ shed His Blood',
  pendant: ['cross', 'small', 'small', 'small'],
  loop: ['medal', ...Array(6).fill(['gap', ...Array(5).fill('small')]).flat(), 'gap'],
  sets: [{}],
  setForDay: () => 0,
  // Verses: Douay-Rheims.
  mysteries: [
    ['The Circumcision', 'And after eight days were accomplished, that the child should be circumcised, his name was called JESUS.', 'Luke 2:21', 'chastity of soul and body'],
    ['The Agony in the Garden', 'And his sweat became as drops of blood, trickling down upon the ground.', 'Luke 22:44', 'the spirit of prayer'],
    ['The Scourging', 'Then he released to them Barabbas, and having scourged Jesus, delivered him unto them to be crucified.', 'Matthew 27:26', 'the grace of mortification'],
    ['The Crowning with Thorns', 'And platting a crown of thorns, they put it upon his head, and a reed in his right hand. And bowing the knee before him, they mocked him, saying: Hail, king of the Jews.', 'Matthew 27:29', 'contempt of worldly honours'],
    ['The Carrying of the Cross', 'And bearing his own cross, he went forth to that place which is called Calvary, but in Hebrew Golgotha.', 'John 19:17', 'patience'],
    ['The Crucifixion', 'And when they were come to the place which is called Calvary, they crucified him there; and the robbers, one on the right hand, and the other on the left.', 'Luke 23:33', 'contrition for our sins'],
    ['The Piercing of His Side', 'But one of the soldiers with a spear opened his side, and immediately there came out blood and water.', 'John 19:34', 'the grace of perseverance'],
  ],
  steps() {
    const p = PRAYERS;
    const steps = [{ at: 4, where: 'On the medal', prayers: [p.sign, p.opening, p.gloryBe] }];
    this.mysteries.forEach(([name, verse, source, grace], m) => {
      // Six groups of five go round the loop; the last three beads run down to the cross.
      const beads = m < 6 ? Array.from({ length: 5 }, (_, i) => 6 + m * 6 + i) : [3, 2, 1];
      const heading = `${['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh'][m]} Mystery: ${name}`;
      beads.forEach((at, i) => steps.push({
        at, heading, where: `Bead ${i + 1} of ${beads.length}${i === beads.length - 1 ? ', then the Glory Be' : ''}`,
        ...(i === 0 && { verse, source, ask: `Let us ask for ${grace}.` }),
        prayers: i === beads.length - 1 ? [p.ourFather, p.gloryBe, p.beseech] : [p.ourFather],
      }));
    });
    steps.push({ at: 0, where: 'On the cross', prayers: [p.offering, p.sign] });
    return steps;
  },
}, SAINT_MICHAEL, SEVEN_SORROWS, FRANCISCAN_CROWN, SACRED_HEART, JESUS_PRAYER_ROPE, PACHOMIUS,
  ...[TRISAGION, COMPLINE, BREASTPLATE, SARUM, FIVE_WOUNDS, SORROWFUL, DEPARTED].map(r => ({ ...r, kind: 'everyday' })),
  ...[JULIAN, ANDREWES, HERBERT, DONNE, TAYLOR, SUMNER, UNDERHILL, MECHTHILD].map(r => ({ ...r, kind: 'writers' })),
  ...[STEPHEN, POLYCARP, ALBAN, BASIL, NYSSA, NAZIANZUS, MACRINA, AUGUSTINE, BRIGID_COLUMBA, HILDEGARD, FRANCIS, MARGARET, CATHERINE, TERESA].map(r => ({ ...r, kind: 'saints' }))];
