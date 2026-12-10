// All the wording on the About page. Edit here, not in the components.
// The leadership team lives in ./leaders.js.

export const meta = {
  title: "About KASA | Kakinada Adventist Students' Association",
  description:
    'Who we are, our mission and objectives, membership, ministries, beliefs and leaders of the Kakinada Adventist Students Association (KASA).',
};

export const hero = {
  eyebrow: 'About KASA',
  title: "Kakinada Adventist Students' Association",
  tagline: 'Nurturing faith, fostering relationships, and serving humanity.',
  tags: ['Seventh-day Adventist', 'Public Campus Ministry chapter', 'Kakinada, Andhra Pradesh'],
  imageAlt: 'Kakinada Seventh-day Adventist Church',
};

export const identity = {
  eyebrow: 'Who we are',
  title: 'Our identity & purpose',
  paragraph:
    'We, as Seventh-day Adventist students in Kakinada, unite to form the Kakinada Adventist Students Association. Inspired by the principles of faith, service and community, we strive to nurture spiritual growth, foster meaningful relationships and serve humanity.',
  facts: [
    {
      icon: 'name',
      title: 'Our name',
      text: 'The name of this organisation is Kakinada Adventist Students Association (KASA).',
    },
    {
      icon: 'network',
      title: 'Our network',
      text: 'KASA is a member of the All India African Adventist Students Association.',
    },
    {
      icon: 'recognition',
      title: 'Our recognition',
      text: 'KASA is a recognised Public Campus Ministry (PCM) Chapter under the East Central India Union.',
    },
    {
      icon: 'church',
      title: 'Our church home',
      text: 'KASA operates under the guidance and mentorship of the Kakinada Seventh-day Adventist Church.',
    },
  ],
};

// Add later milestones to this list and they appear as a timeline, in order.
export const milestones = [
  {
    day: '28',
    monthYear: 'July 2024',
    date: '2024-07-28',
    title: 'Officially recognised as a PCM Chapter',
    text: 'On 28 July 2024, KASA was officially designated as a PCM Chapter following a visit by Prof. M. Ravindra Shankar, Director of PCM at the Southern Asia Division. This recognition is a significant milestone, empowering us to further our mission and outreach in the community.',
  },
];

export const mission = {
  eyebrow: 'What drives us',
  title: 'Our mission & objectives',
  objectives: [
    'Engage in Public Campus Ministry by following Jesus, embracing the mission and changing the world.',
    'Strengthen faith, commitment and fellowship of students to Seventh-day Adventist beliefs and values.',
    'Share the love and hope of Jesus Christ with our campus and community through literature evangelism, Bible study and social programs.',
    'Foster a spirit of unity, compassion and service among students and an individual experience with God.',
    'Engage and participate in local church programs, events and the worldwide church at large.',
  ],
};

export const membership = {
  eyebrow: 'Join us',
  title: 'Membership',
  text: 'Open to all full-time and part-time SDA students of Kakinada. Also open to Non-SDA students who express interest in our beliefs, values and subscribe to the objectives of the Association.',
  countsLabel: 'Current members',
  counts: [
    { value: 32, label: 'Baptized' },
    { value: 6, label: 'Unbaptized' },
  ],
};

export const ministries = {
  eyebrow: 'Life together',
  title: 'KASA events & ministries',
  items: [
    {
      icon: 'sabbath',
      title: 'Sabbath Services',
      text: 'Every Sabbath, we gather for a time of fellowship from 2:00 PM to 5:00 PM. A special time to connect, share, and grow together.',
    },
    {
      icon: 'prayer',
      title: 'Active Prayer Band',
      text: 'The KASA Prayer Band meets daily, morning and evening, for prayer and devotion. A prayer-less church is a powerless church.',
    },
    {
      icon: 'study',
      title: 'Systematic Bible Studies',
      text: 'KASA recently completed a 28-part series on the 28 Fundamental Beliefs and a 13-part online series based on Ellen White’s ',
      // Printed in italics after the text above
      bookTitle: 'Steps to Christ',
    },
  ],
};

export const belonging = {
  eyebrow: 'Part of something bigger',
  title: 'Where we belong',
  links: [
    {
      label: 'Our mentor',
      name: 'Kakinada Seventh-day Adventist Church',
      text: 'We operate under its guidance and mentorship.',
    },
    {
      label: 'Our chapter',
      name: 'Public Campus Ministry, East Central India Union',
      text: 'A recognised PCM Chapter since 28 July 2024.',
    },
    {
      label: 'Our network',
      name: 'All India African Adventist Students Association',
      text: 'KASA is a member of this association.',
    },
  ],
};

export const leadersSection = {
  eyebrow: 'Serving this year',
  title: 'Meet our leaders',
};

export const beliefsSection = {
  eyebrow: 'What we believe',
  title: 'The 28 Fundamental Beliefs',
  pdf: {
    label: 'Download full beliefs (PDF)',
    href: 'https://adventist.org/wp-content/uploads/2020/06/ADV-28Beliefs2020.pdf',
  },
  libraryLabel: 'Access Our Online Library',
};

export const beliefs = [
  {
    title: "Holy Scriptures",
    text: "The Bible is God’s inspired revelation and the supreme authority for faith and life.",
    verses: "2 Tim 3:16–17; 2 Pet 1:20–21.",
  },
  {
    title: "The Trinity",
    text: "One God — Father, Son, and Holy Spirit — united in character, purpose and mission.",
    verses: "Matt 28:19; John 1:1; 2 Cor 13:14.",
  },
  {
    title: "God the Father",
    text: "God the Father is the Source of all created things and the One in whom we live and move.",
    verses: "Gen 1:1; Matt 6:9; 1 Cor 8:6.",
  },
  {
    title: "God the Son (Jesus Christ)",
    text: "Jesus is God incarnate — Creator, Redeemer, and Savior who lived, died and was resurrected for us.",
    verses: "John 1:14; Phil 2:5–11; 1 Cor 15:3–4.",
  },
  {
    title: "God the Holy Spirit",
    text: "The Holy Spirit convicts, converts, empowers and guides believers into truth and service.",
    verses: "John 14:16–17; Acts 1:8; Titus 3:5–6.",
  },
  {
    title: "Creation",
    text: "God created the universe and all life; creation testifies to His power and purpose.",
    verses: "Gen 1; Col 1:16–17.",
  },
  {
    title: "Nature of Humanity",
    text: "Humans were created in God’s image, but sin has affected every person; we need God’s restoration.",
    verses: "Gen 1:26–27; Rom 3:23.",
  },
  {
    title: "The Great Controversy",
    text: "A cosmic conflict between Christ and rebellion explains the presence of evil and God’s plan of redemption.",
    verses: "Gen 3; Rev 12:7–12.",
  },
  {
    title: "Life, Death, and Resurrection of Christ",
    text: "Christ’s life, death, and resurrection provide the only basis for our salvation and victory over death.",
    verses: "Isa 53; 1 Cor 15:3–4; John 11:25.",
  },
  {
    title: "Experience of Salvation",
    text: "Salvation is by grace through faith, calling us to repentance, acceptance and new life in Christ.",
    verses: "Eph 2:8–9; Acts 3:19; Rom 10:9–10.",
  },
  {
    title: "Growing in Christ",
    text: "Christian growth is a lifelong process of becoming more like Christ through the Holy Spirit’s work.",
    verses: "2 Pet 3:18; Gal 2:20.",
  },
  {
    title: "The Church",
    text: "The church is the community of believers called to worship, nurture and witness to the world.",
    verses: "Acts 2:42–47; Matt 28:19–20.",
  },
  {
    title: "The Remnant and Its Mission",
    text: "God preserves a faithful people to proclaim His last-day message and witness to all nations.",
    verses: "Rev 12:17; Rev 14:6–12.",
  },
  {
    title: "Unity in the Body of Christ",
    text: "Although diverse, the church is called to the unity of the Spirit in the bond of peace.",
    verses: "John 17:20–23; Eph 4:3–6.",
  },
  {
    title: "Baptism",
    text: "Baptism by immersion symbolizes repentance, forgiveness and a new life in Christ.",
    verses: "Matt 28:19; Rom 6:3–4.",
  },
  {
    title: "The Lord’s Supper",
    text: "The Lord’s Supper commemorates Christ’s sacrifice and calls believers to remember and proclaim Him.",
    verses: "Luke 22:19–20; 1 Cor 11:23–26.",
  },
  {
    title: "Spiritual Gifts and Ministries",
    text: "God bestows gifts to equip the church for service and effective ministry.",
    verses: "1 Cor 12:4–11; Eph 4:11–13.",
  },
  {
    title: "The Gift of Prophecy",
    text: "The prophetic gift is an identifying mark of God’s end-time church and a source of counsel and encouragement.",
    verses: "Rev 12:17; Amos 3:7.",
  },
  {
    title: "The Law of God",
    text: "God’s law reveals His character and moral will; the Ten Commandments continue to guide Christian life.",
    verses: "Exod 20:1–17; Matt 22:37–40.",
  },
  {
    title: "The Sabbath",
    text: "The seventh-day Sabbath is a memorial of creation and a day for worship, rest and spiritual renewal.",
    verses: "Gen 2:2–3; Exod 20:8–11; Mark 2:27–28.",
  },
  {
    title: "Stewardship",
    text: "Believers are called to be faithful stewards of God’s gifts—time, talents, and resources—for His glory.",
    verses: "1 Cor 4:2; Luke 12:48.",
  },
  {
    title: "Christian and Family Life",
    text: "Marriage and family are God-ordained institutions for companionship, nurture and spiritual growth.",
    verses: "Gen 2:24; Eph 5:22–33; Prov 22:6.",
  },
  {
    title: "Christ’s Ministry in the Heavenly Sanctuary",
    text: "Since His ascension, Christ ministers in the heavenly sanctuary as our High Priest and Advocate.",
    verses: "Heb 8:1–2; Heb 4:14–16; Heb 7:25.",
  },
  {
    title: "The Second Coming of Christ",
    text: "Christ will return visibly and gloriously to resurrect the righteous and gather His people.",
    verses: "Acts 1:11; 1 Thess 4:16–17; Titus 2:13.",
  },
  {
    title: "Death and Resurrection",
    text: "The dead are unconscious until the resurrection; eternal life is granted at Christ’s return.",
    verses: "John 11:11–14; 1 Thess 4:16; John 5:28–29.",
  },
  {
    title: "Millennium and the End of Sin",
    text: "After Christ’s return there will be a final period of cleansing and judgment leading to the end of sin.",
    verses: "Rev 20:1–6; Rev 20:11–15.",
  },
  {
    title: "New Heavens and New Earth",
    text: "God will create a new heaven and a new earth where righteousness dwells and suffering is no more.",
    verses: "Rev 21:1–4; Isa 65:17–25.",
  },
  {
    title: "The Mission of the Church",
    text: "The church is called to proclaim the gospel, serve humanity, and prepare the world for Christ’s return.",
    verses: "Matt 28:18–20; Mark 16:15; Acts 1:8.",
  },
];
