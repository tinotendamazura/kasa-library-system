import React from 'react';
import { Link } from 'react-router-dom';
import { Fade, Slide, Zoom } from 'react-awesome-reveal';

const AboutKasa = () => {
  return (
    <div className="relative min-h-screen">
      {/* Background image (from public/sdaa.jpg) */}
      <div className="absolute inset-0 z-0">
        <img
          src="/sdaa.jpg"
          alt="KASA background"
          className="w-full h-full object-cover filter blur-[2px] brightness-105 saturate-105 object-center"
        />
        {/* subtle overlay for contrast */}
        <div
          className="absolute inset-0 bg-black/10 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-6 py-16 relative z-10">
        <Fade triggerOnce>
          <header className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-neutral-900 leading-tight">
              Kakinada Adventist Students Association (KASA)
            </h1>
            <p className="mt-4 text-neutral-700 text-base md:text-lg max-w-2xl mx-auto">
              Nurturing faith, fostering relationships, and serving humanity.
            </p>
          </header>
        </Fade>

        <div className="space-y-8">
          {/* Identity & Purpose — slide up on reveal */}
          <Slide triggerOnce direction="up" cascade damping={0.06} distance="30px">
            {/* hover lift + darker black shadow for section card */}
            <section className="bg-neutral-50/95 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-200 p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900 mb-3 hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                Our Identity & Purpose
              </h2>
              <p className="text-neutral-800 leading-relaxed mb-4">
                We as the Seventh-day Adventist faith in Kakinada unite to form the Kakinada Adventist
                Students Association. Inspired by the principles of faith, service and community, we
                strive to nurture spiritual growth, foster meaningful relationships and serve humanity.
              </p>

              <div className="grid gap-3 md:grid-cols-2">
                <ul className="list-disc list-inside text-neutral-800 space-y-2">
                  <li>
                    The name of this organization is Kakinada Adventist Students Association (KASA).
                  </li>
                  <li className="hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    KASA is a recognized Public Campus Ministry (PCM) Chapter under the East Central Indian Union.
                  </li>
                </ul>
                <ul className="list-disc list-inside text-neutral-800 space-y-2">
                  <li className="hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Member of the All Indian African Adventist Students Association.
                  </li>
                  <li className="hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Operates under the guidance and mentorship of the Kakinada Seventh‑day Adventist Church.
                  </li>
                </ul>
              </div>
            </section>
          </Slide>

          {/* Recognition */}
          <Slide triggerOnce direction="up" distance="20px">
            <section className="bg-white/95 backdrop-blur-sm rounded-lg border border-neutral-100 shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-200 p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-2 hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                Officially Recognized PCM Chapter
              </h3>
              <p className="text-neutral-800 leading-relaxed">
                On <strong>July 28, 2024</strong>, KASA was officially designated as a PCM Chapter following a visit by
                Prof. M. Ravindra Shankar, Director of PCM at the Southern Union Division. This recognition
                is a significant milestone, empowering us to further our mission and outreach in the community.
              </p>
            </section>
          </Slide>

          {/* Mission & Objectives */}
          <Slide triggerOnce direction="up" cascade damping={0.06} distance="24px">
            <section className="bg-neutral-50/95 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-200 p-6 md:p-8">
              <h3 className="text-2xl md:text-3xl font-semibold text-neutral-900 mb-4 hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                Our Mission & Objectives
              </h3>

              <div className="grid gap-6 md:grid-cols-2">
                <ul className="list-disc list-inside text-neutral-800 space-y-2">
                  <li className="hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Engage in Public Campus Ministry by following Jesus, embracing the mission and changing the world.
                  </li>
                  <li className="hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Strengthen faith, commitment and fellowship of students to Seventh‑day Adventist beliefs and values.
                  </li>
                  <li className="hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Share the love and hope of Jesus Christ with our campus and community through literature evangelism,
                    Bible study and social programs.
                  </li>
                </ul>

                <ul className="list-disc list-inside text-neutral-800 space-y-2">
                  <li className="hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Foster a spirit of unity, compassion and service among students and an individual experience with God.
                  </li>
                  <li className="hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Engage and participate in local church programs, events and the worldwide church at large.
                  </li>
                </ul>
              </div>
            </section>
          </Slide>

          {/* Membership */}
          <Slide triggerOnce direction="up" distance="18px">
            <section className="bg-white/95 backdrop-blur-sm rounded-lg border border-neutral-100 shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-200 p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-2 hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                Membership
              </h3>
              <p className="text-neutral-800 leading-relaxed mb-2">
                Open to all full‑time and part‑time SDA students of Kakinada. Also open to Non‑SDA students who express
                interest in our beliefs, values and subscribe to the objectives of the Association.
              </p>
              <p className="text-neutral-900 font-medium">
                Current Members: <span className="font-semibold">32 Baptized</span>,{' '}
                <span className="font-semibold">6 Unbaptized</span>.
              </p>
            </section>
          </Slide>

          {/* Events & Ministries */}
          <Slide triggerOnce direction="up" cascade damping={0.06} distance="26px">
            <section className="bg-neutral-50/95 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-200 p-6 md:p-8">
              <h3 className="text-2xl md:text-3xl font-semibold text-neutral-900 mb-4 hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                KASA Events & Ministries Hub
              </h3>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-lg md:text-xl font-semibold text-neutral-900 mb-1 hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Sabbath Services
                  </h4>
                  <p className="text-neutral-800 mb-3">
                    Every Sabbath, we gather for a time of fellowship from <strong>2:00 PM to 5:00 PM</strong>. A
                    special time to connect, share, and grow together.
                  </p>

                  <h4 className="text-lg md:text-xl font-semibold text-neutral-900 mb-1 hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Active Prayer Band
                  </h4>
                  <p className="text-neutral-800 mb-3">
                    The KASA Prayer Band meets daily, morning and evening, for prayer and devotion. A prayer-less church
                    is a powerless church.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg md:text-xl font-semibold text-neutral-900 mb-1 hover:text-indigo-600 transition-colors duration-200 cursor-pointer">
                    Systematic Bible Studies
                  </h4>
                  <p className="text-neutral-800 mb-3">
                    KASA recently completed a 28-part series on the 28 Fundamental Beliefs and a 13-part online series
                    based on Ellen White&apos;s <em>Steps to Christ</em>.
                  </p>
                </div>
              </div>
            </section>
          </Slide>

          {/* What We Believe — 28 Fundamental Beliefs (compact, expandable) */}
          <Slide triggerOnce direction="up" distance="28px">
            <section id="beliefs" className="bg-white/95 backdrop-blur-sm rounded-lg border border-neutral-100 shadow-sm p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <h3 className="text-2xl md:text-4xl font-semibold text-neutral-900">
                  What We Believe — The 28 Fundamental Beliefs
                </h3>
              </div>

              <Fade triggerOnce cascade damping={0.03}>
                <div className="grid gap-4">
                  {/* use <details> so users can expand each belief */}
                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">1. Holy Scriptures</summary>
                    <p className="mt-2 text-neutral-700">The Bible is God’s inspired revelation and the supreme authority for faith and life.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: 2 Tim 3:16–17; 2 Pet 1:20–21.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">2. The Trinity</summary>
                    <p className="mt-2 text-neutral-700">One God — Father, Son, and Holy Spirit — united in character, purpose and mission.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Matt 28:19; John 1:1; 2 Cor 13:14.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">3. God the Father</summary>
                    <p className="mt-2 text-neutral-700">God the Father is the Source of all created things and the One in whom we live and move.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Gen 1:1; Matt 6:9; 1 Cor 8:6.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">4. God the Son (Jesus Christ)</summary>
                    <p className="mt-2 text-neutral-700">Jesus is God incarnate — Creator, Redeemer, and Savior who lived, died and was resurrected for us.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: John 1:14; Phil 2:5–11; 1 Cor 15:3–4.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">5. God the Holy Spirit</summary>
                    <p className="mt-2 text-neutral-700">The Holy Spirit convicts, converts, empowers and guides believers into truth and service.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: John 14:16–17; Acts 1:8; Titus 3:5–6.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">6. Creation</summary>
                    <p className="mt-2 text-neutral-700">God created the universe and all life; creation testifies to His power and purpose.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Gen 1; Col 1:16–17.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">7. Nature of Humanity</summary>
                    <p className="mt-2 text-neutral-700">Humans were created in God’s image, but sin has affected every person; we need God’s restoration.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Gen 1:26–27; Rom 3:23.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">8. The Great Controversy</summary>
                    <p className="mt-2 text-neutral-700">A cosmic conflict between Christ and rebellion explains the presence of evil and God’s plan of redemption.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Gen 3; Rev 12:7–12.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">9. Life, Death, and Resurrection of Christ</summary>
                    <p className="mt-2 text-neutral-700">Christ’s life, death, and resurrection provide the only basis for our salvation and victory over death.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Isa 53; 1 Cor 15:3–4; John 11:25.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">10. Experience of Salvation</summary>
                    <p className="mt-2 text-neutral-700">Salvation is by grace through faith, calling us to repentance, acceptance and new life in Christ.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Eph 2:8–9; Acts 3:19; Rom 10:9–10.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">11. Growing in Christ</summary>
                    <p className="mt-2 text-neutral-700">Christian growth is a lifelong process of becoming more like Christ through the Holy Spirit’s work.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: 2 Pet 3:18; Gal 2:20.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">12. The Church</summary>
                    <p className="mt-2 text-neutral-700">The church is the community of believers called to worship, nurture and witness to the world.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Acts 2:42–47; Matt 28:19–20.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">13. The Remnant and Its Mission</summary>
                    <p className="mt-2 text-neutral-700">God preserves a faithful people to proclaim His last-day message and witness to all nations.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Rev 12:17; Rev 14:6–12.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">14. Unity in the Body of Christ</summary>
                    <p className="mt-2 text-neutral-700">Although diverse, the church is called to the unity of the Spirit in the bond of peace.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: John 17:20–23; Eph 4:3–6.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">15. Baptism</summary>
                    <p className="mt-2 text-neutral-700">Baptism by immersion symbolizes repentance, forgiveness and a new life in Christ.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Matt 28:19; Rom 6:3–4.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">16. The Lord’s Supper</summary>
                    <p className="mt-2 text-neutral-700">The Lord’s Supper commemorates Christ’s sacrifice and calls believers to remember and proclaim Him.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Luke 22:19–20; 1 Cor 11:23–26.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">17. Spiritual Gifts and Ministries</summary>
                    <p className="mt-2 text-neutral-700">God bestows gifts to equip the church for service and effective ministry.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: 1 Cor 12:4–11; Eph 4:11–13.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">18. The Gift of Prophecy</summary>
                    <p className="mt-2 text-neutral-700">The prophetic gift is an identifying mark of God’s end-time church and a source of counsel and encouragement.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Rev 12:17; Amos 3:7.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">19. The Law of God</summary>
                    <p className="mt-2 text-neutral-700">God’s law reveals His character and moral will; the Ten Commandments continue to guide Christian life.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Exod 20:1–17; Matt 22:37–40.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">20. The Sabbath</summary>
                    <p className="mt-2 text-neutral-700">The seventh-day Sabbath is a memorial of creation and a day for worship, rest and spiritual renewal.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Gen 2:2–3; Exod 20:8–11; Mark 2:27–28.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">21. Stewardship</summary>
                    <p className="mt-2 text-neutral-700">Believers are called to be faithful stewards of God’s gifts—time, talents, and resources—for His glory.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: 1 Cor 4:2; Luke 12:48.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">22. Christian and Family Life</summary>
                    <p className="mt-2 text-neutral-700">Marriage and family are God‑ordained institutions for companionship, nurture and spiritual growth.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Gen 2:24; Eph 5:22–33; Prov 22:6.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">23. Christ’s Ministry in the Heavenly Sanctuary</summary>
                    <p className="mt-2 text-neutral-700">Since His ascension, Christ ministers in the heavenly sanctuary as our High Priest and Advocate.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Heb 8:1–2; Heb 4:14–16; Heb 7:25.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">24. The Second Coming of Christ</summary>
                    <p className="mt-2 text-neutral-700">Christ will return visibly and gloriously to resurrect the righteous and gather His people.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Acts 1:11; 1 Thess 4:16–17; Titus 2:13.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">25. Death and Resurrection</summary>
                    <p className="mt-2 text-neutral-700">The dead are unconscious until the resurrection; eternal life is granted at Christ’s return.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: John 11:11–14; 1 Thess 4:16; John 5:28–29.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">26. Millennium and the End of Sin</summary>
                    <p className="mt-2 text-neutral-700">After Christ’s return there will be a final period of cleansing and judgment leading to the end of sin.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Rev 20:1–6; Rev 20:11–15.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">27. New Heavens and New Earth</summary>
                    <p className="mt-2 text-neutral-700">God will create a new heaven and a new earth where righteousness dwells and suffering is no more.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Rev 21:1–4; Isa 65:17–25.</p>
                  </details>

                  <details className="rounded-lg p-4 bg-neutral-50 hover:shadow-xl hover:shadow-black/10 transition">
                    <summary className="font-semibold cursor-pointer">28. The Mission of the Church</summary>
                    <p className="mt-2 text-neutral-700">The church is called to proclaim the gospel, serve humanity, and prepare the world for Christ’s return.</p>
                    <p className="mt-1 text-sm text-neutral-500 italic">Key verses: Matt 28:18–20; Mark 16:15; Acts 1:8.</p>
                  </details>

                  {/* download button kept inside Slide+Fade flow */}
                  <a
                    href="https://adventist.org/wp-content/uploads/2020/06/ADV-28Beliefs2020.pdf"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Download full 28 Fundamental Beliefs PDF"
                    className="inline-block px-6 py-3 rounded-full bg-neutral-900 text-white text-sm md:text-base font-semibold shadow-md hover:shadow-lg transition mt-4"
                  >
                    Download full beliefs (PDF)
                  </a>
                </div>
              </Fade>
            </section>
          </Slide>
        </div>

        {/* Button */}
        <Zoom triggerOnce className="mt-8">
          <div className="mt-10 flex justify-center">
            <Link
              to="/library"
              className="inline-block px-6 py-3 rounded-full bg-neutral-900 text-white text-sm md:text-base font-semibold shadow-md hover:shadow-lg transition"
            >
              Access Our Online Library
            </Link>
          </div>
        </Zoom>
      </div>
    </div>
  );
};

export default AboutKasa;
