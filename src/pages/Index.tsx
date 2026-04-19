import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";

import imgLogo from "@/assets/pdf/page_1_image_1_v2.jpg";
import imgHadithTypes from "@/assets/pdf/page_5_image_1_v2.jpg";
import imgHadithLineage from "@/assets/pdf/page_5_image_2_v2.jpg";
import imgPillars from "@/assets/pdf/page_6_image_1_v2.jpg";
import imgTayammum from "@/assets/pdf/page_9_image_1_v2.jpg";
import imgWudhu from "@/assets/pdf/page_10_image_1_v2.jpg";
import imgPrayerClock from "@/assets/pdf/page_13_chart_1_v2.jpg";
import imgPray1 from "@/assets/pdf/page_15_image_1_v2.jpg";
import imgQibla from "@/assets/pdf/page_15_image_2_v2.jpg";
import imgQiyam from "@/assets/pdf/page_15_image_3_v2.jpg";
import imgRuku from "@/assets/pdf/page_16_image_1_v2.jpg";
import imgArabic2 from "@/assets/pdf/page_16_image_2_v2.jpg";
import imgFolded from "@/assets/pdf/page_16_image_3_v2.jpg";
import imgFatiha from "@/assets/pdf/page_16_image_4_v2.jpg";
import imgSajdah1 from "@/assets/pdf/page_17_image_1_v2.jpg";
import imgSajdah2 from "@/assets/pdf/page_17_image_2_v2.jpg";
import imgSitting from "@/assets/pdf/page_17_image_3_v2.jpg";
import imgFriday from "@/assets/pdf/page_19_image_1_v2.jpg";
import imgHaramHalal from "@/assets/pdf/page_23_image_1_v2.jpg";
import imgScience from "@/assets/pdf/page_30_image_1_v2.jpg";
import imgDay2 from "@/assets/pdf/page_33_image_1_v2.jpg";
import imgKahf from "@/assets/pdf/page_41_image_1_v2.jpg";
import imgKahfSummary from "@/assets/pdf/page_43_chart_1_v2.jpg";
import imgPuzzle1 from "@/assets/pdf/puzzle_61.jpg";
import imgPuzzle2 from "@/assets/pdf/puzzle_62.jpg";

const Page = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <div className="relative">
    <span className="absolute -left-2 -top-2 text-[10px] font-mono text-muted-foreground/60 sm:-left-10 sm:top-0">p.{n}</span>
    {children}
  </div>
);

const Ar = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`arabic text-2xl sm:text-3xl text-foreground my-4 ${className}`}>{children}</p>
);

const Translit = ({ children }: { children: React.ReactNode }) => (
  <p className="text-foreground/85 italic"><span className="font-medium not-italic text-foreground">Transliteration:</span> {children}</p>
);

const Trans = ({ children }: { children: React.ReactNode }) => (
  <p className="text-foreground/85"><span className="font-medium text-foreground">Translation:</span> {children}</p>
);

const ChapterHeader = ({ num, title, sub }: { num: string; title: string; sub?: string }) => (
  <div className="mb-12 mt-4 border-b border-[hsl(var(--hairline))] pb-8">
    <span className="eyebrow">Chapter {num}</span>
    <h2 className="display mt-4 text-4xl sm:text-5xl text-foreground">{title}</h2>
    {sub && <p className="mt-3 text-lg text-muted-foreground">{sub}</p>}
  </div>
);

const Index = () => {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28" style={{ background: "var(--gradient-hero)" }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <span className="eyebrow flex justify-center text-base sm:text-lg">
              Students Islamic Organisation of India · Karnataka Zone
            </span>

            <h1 className="display mt-6 text-6xl sm:text-8xl leading-tight text-foreground">
              Quranic Youth Camp
            </h1>

            <p className="mt-6 text-2xl sm:text-3xl text-muted-foreground">
              Towards a Meaningful Life
            </p>

            <img
              src={imgLogo}
              alt="SIO logo"
              className="mx-auto mt-12 h-40 sm:h-48 w-auto"
            />

            <div className="mt-14 mx-auto max-w-xl card-soft text-left p-6 sm:p-8 space-y-3">
              <p className="text-base text-muted-foreground flex justify-between">
                <span>Name:</span>
                <span className="text-foreground border-b border-foreground w-2/3"></span>
              </p>

              <p className="text-base text-muted-foreground flex justify-between">
                <span>Father's Name:</span>
                <span className="text-foreground border-b border-foreground w-2/3"></span>
              </p>

              <p className="text-base text-muted-foreground flex justify-between">
                <span>Phone No:</span>
                <span className="text-foreground border-b border-foreground w-2/3"></span>
              </p>

              <p className="text-base text-muted-foreground flex justify-between">
                <span>Education:</span>
                <span className="text-foreground border-b border-foreground w-2/3"></span>
              </p>

              <p className="text-base text-muted-foreground flex justify-between">
                <span>Unit:</span>
                <span className="text-foreground border-b border-foreground w-2/3"></span>
              </p>

              <p className="text-base text-muted-foreground flex justify-between">
                <span>District:</span>
                <span className="text-foreground border-b border-foreground w-2/3"></span>
              </p>

              <p className="text-base text-muted-foreground flex justify-between">
                <span>Team Name/No.:</span>
                <span className="text-foreground border-b border-foreground w-2/3"></span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTENTS */}
      <section id="contents" className="py-20">
        <div className="container-prose">
          <Reveal>
            <span className="eyebrow">Contents</span>
            <h2 className="display mt-4 text-4xl text-foreground">Chapters</h2>
            <ul className="mt-8 divide-y divide-[hsl(var(--hairline))]">
              {[
                { n: "1", t: "Basics of Islam · Pillars of Islam", h: "#ch1" },
                { n: "2", t: "Ghusl · Tayammum · Wudhu · Azaan · Namaz", h: "#ch2" },
                { n: "3", t: "Purpose of Life · Halal & Haram · Creator and Its Creation", h: "#ch3" },
                { n: "4", t: "Quran Study Circle", h: "#ch4" },
                { n: "5", t: "Case Studies", h: "#ch5" },
                { n: "6", t: "Drama, Skit & Reels", h: "#ch6" },
                { n: "7", t: "Dua'en", h: "#ch7" },
                { n: "8", t: "Puzzles · Quiz", h: "#ch8" },
              ].map((c) => (
                <li key={c.n}>
                  <a href={c.h} className="flex items-baseline gap-6 py-4 group">
                    <span className="font-display text-2xl text-primary w-10">{c.n}</span>
                    <span className="text-base text-foreground/80 group-hover:text-foreground transition-colors">{c.t}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CHAPTER 1 */}
      <section id="ch1" className="py-20 bg-[hsl(var(--surface))]">
        <div className="container-prose prose-body">
          <ChapterHeader num="1" title="Basics of Islam" />

          <Page n={3}>
            <h3 className="display text-2xl mt-8 mb-3">What is Islam?</h3>
            <p>Islam is the same truth that God revealed through all His prophets to every people. For one fifth of the world's population, Islam is both a religion and <em>a complete way of life</em>. Muslims follow a religion of peace, mercy, and forgiveness, and the majority have nothing to do with the extremely grave events which have come to be associated with their faith.</p>

            <h3 className="display text-2xl mt-8 mb-3">What does Islam mean?</h3>
            <p>The Arabic word 'Islam' simply means 'submission' and derives from a word meaning 'peace'. In a religious context it means <em>peace acquired by submitting your will to Almighty God Allah (SWT)</em>. 'Allah' is the Arabic name for God, which is used by Arab Muslims and Christians alike.</p>

            <h3 className="display text-2xl mt-8 mb-3">What is the Quran?</h3>
            <p>The Quran is a record of the exact words revealed by Allah through the Angel Gabriel to the Prophet Muhammad (PBUH) fourteen centuries ago. It was memorized by Muhammad (PBUH) and then dictated to his Companions, and written down by scribes, who cross-checked it during his lifetime. Not one word of its 114 chapters, suras, has been changed over the centuries, so that the Quran is in every detail the unique and miraculous text.</p>

            <h3 className="display text-2xl mt-8 mb-3">What is the Quran about?</h3>
            <p>The Quran, the last revealed Word of Allah, is the prime source of every Muslim's faith and practice. It deals with all the subjects which concern us as human beings: <em>wisdom, doctrine, worship and law</em> but its basic theme is the relationship between Allah and His creatures. At the same time, it provides guidelines for a just society, proper human conduct and an equitable economic system.</p>

            <h3 className="display text-2xl mt-8 mb-3">What are Hadeeth?</h3>
            <p>Hadeeth are oral traditions relating to the words and deeds of the Islamic prophet Muhammad. Hadeeth refers to reports about the statements or actions of the Islamic Prophet Muhammad (PBUH), or about his tacit approval of something said or done in his presence.</p>
            <p>In religious tradition, hadeeth is something attributed to Muhammad (PBUH), as opposed to the Qur'an. They are useful in understanding the Quran, knowing about the actions of the prophet. They also provide details on particular Islamic laws, and maybe regarded as the second source of</p>
          </Page>

          <Page n={4}>
            <p>Islam, after the Quran. It has been mentioned in the Quran, that we have a very good example in the life of Prophet Muhammad (PBUH).</p>

            <h4 className="font-display text-xl mt-6 mb-3">Required Components of Hadith Authentication</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Hadith
                <ul className="list-[circle] pl-6 mt-1 space-y-1">
                  <li>Isnad (Sanad)
                    <ul className="list-[square] pl-6 mt-1 space-y-1">
                      <li>Hadith Narrator – Chain of Narrator (Reporter)
                        <ul className="list-disc pl-6 mt-1 space-y-1">
                          <li>Connected Isnad
                            <ul className="list-[circle] pl-6 mt-1 space-y-1">
                              <li>Date of Death</li>
                              <li>Biography of Narrator</li>
                            </ul>
                          </li>
                          <li>Trustworthy Narrator
                            <ul className="list-[circle] pl-6 mt-1 space-y-1">
                              <li>Being Muslim</li>
                              <li>Reached Puberty Age</li>
                              <li>Not Open Sinner</li>
                              <li>Wise</li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                  <li>Matn
                    <ul className="list-[square] pl-6 mt-1 space-y-1">
                      <li>Hadith Text (Contents)
                        <ul className="list-disc pl-6 mt-1 space-y-1">
                          <li>Contradiction with Quran</li>
                          <li>Vocabulary usage according to time</li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
            </ul>
            <figure className="my-6">
              <img src={imgHadithLineage} alt="Diagram showing components of Hadith" className="w-full rounded-lg border border-[hsl(var(--hairline))]" />
            </figure>
            <h4 className="font-display text-xl mt-8 mb-3">The six major collections of hadith are:</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-[hsl(var(--hairline))]">
                <thead className="bg-secondary"><tr><th className="px-4 py-3 border-b border-[hsl(var(--hairline))]">Name</th><th className="px-4 py-3 border-b border-[hsl(var(--hairline))]">Collector</th></tr></thead>
                <tbody className="text-foreground/85">
                  {[["Sahih Bukhari","Imam Bukhari"],["Sahih Muslim","Muslim Ibn al-Hajjaj"],["Sunan Abi Da'ud","Abu Da'ud"],["Sunan al-Tirmidhi","Al-Tirmidhi"],["Sunan al-Sughra","Al-Nasa'i"],["Sunan Ibn Maja","Ibn Maja"]].map(([a,b])=>(
                    <tr key={a} className="border-b border-[hsl(var(--hairline))]"><td className="px-4 py-3">{a}</td><td className="px-4 py-3">{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Page>

          <Page n={5}>
            <h3 className="display text-2xl mt-8 mb-3">Types of Hadees:</h3>
            <figure className="my-6">
              <img src={imgHadithTypes} alt="Diagram showing the classification of Hadith into Sahih (authentic), Hasan (good), Da'if (weak), and Muwathaq (dependable)" className="w-full rounded-lg border border-[hsl(var(--hairline))]" />
            </figure>

            <p>The following are the points which summarize the whole of the <strong>Islamic system of life</strong>:</p>

            <h4 className="font-display text-xl mt-6 mb-2">1. Tawhid (Oneness of Allah)</h4>
            <p>Tawhid means the oneness of Allah. It is the main part of Iman (Faith) and is beautifully expressed in the Quran. Tawhid is the most important Islamic belief. It implies that everything on this earth is from the One and Only Creator, Allah, who is also the Sustainer of the universe and the Sole Source of its Guidance.</p>
            <p>Tawhid is the belief in Allah with all His powers, Allah is All-knowing, All-wise and All-powerful. He is the most Merciful and the most Kind. He is with us all the time. He sees us, but we do not see Him. He is, was and always will be. He is the First and the Last. He has no partners or son. He gives us life and takes it away. We must return to him after death.</p>

            <h4 className="font-display text-xl mt-6 mb-2">2. Risalah (Prophethood)</h4>
            <p>Risalah is the channel of communication between Allah and mankind. Allah, in His infinite mercy has provided man with guidance to follow the right course and hence make this world a happy and peaceful place to live in. There will be a great reward in the life after death for those who follow this guidance. Since the beginning of the Creation, Allah has sent His guidance for mankind through His selected people. These chosen people are called prophets or messengers. They asked the people of their time to obey and worship Allah alone. They taught, guided and trained the people to follow the way of Allah.</p>

            <h4 className="font-display text-xl mt-6 mb-2">3. Akhirah (Life after death)</h4>
            <p>Belief in Akhirah is very important and is vital for all Muslims. Our life on this earth is temporary and is meant to be a test for Akhirah which is never ending. Life on this earth becomes meaningless if good actions are not rewarded and bad conduct punished. No student would write the examination if he knows that there is not going to be any result for the examination. In the same way, our life on earth (test) is meaningless without the Day of Judgment (result) (<em>Yawmal Akhirah</em> or <em>Yawmuddin</em>) in the court of Justice of Almighty Allah.</p>
          </Page>

          <Page n={6}>
            <h2 className="display text-3xl sm:text-4xl mt-12 mb-6">Pillars of Islam</h2>
            <figure className="my-6">
              <img src={imgPillars} alt="Illustration of the five pillars of Islam: Shahada, Salah, Sawm, Zakat, and Hajj" className="w-full rounded-lg border border-[hsl(var(--hairline))]" />
            </figure>

            <h3 className="display text-2xl mt-8 mb-3">Faith (Eman / Shahada)</h3>
            <p>Declare the belief that "There is no God but Allah and Muhammad (PBUH) is His last Messenger".</p>
            <p>6 articles of faith are belief in:</p>
            <p><strong>I. Allah</strong> - Believe Allah Almighty is One, Unique, unlike His creation, perfect in every way.</p>
            <p><strong>II. Angels</strong> - Made from Noor (light), follow Allah's orders perfectly, never make mistakes and are never disobedient. There are thousands of angels. We only know some of them by name.</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Angel Gibrael brought "wahi" (revelation) to the prophets.</li>
              <li>Angel Mikail is in charge of providing rain and food.</li>
              <li>Angel Israfil will blow the trumpet twice on doomsday.</li>
              <li>Angel Izrail is the angel of death who extracts the soul of a person.</li>
              <li>Malik is the angel at the gate of Hell.</li>
              <li>Ridwan is the guard of Heaven.</li>
              <li>Kiraman & Katibeen are the two angels who enter a dead man's grave as soon as he is buried; they question him about his Lord, his religion, his prophet.</li>
              <li>Munkir & Nakeer are the two angels who write the good and bad deeds of every person.</li>
            </ul>
            <p><strong>III. Books</strong> – There must have been many revealed books. Many people in the world today claim to have the "Word of God", they may be right. But just as we don't know all the thousands of prophets, we also don't know all the books Allah has revealed.</p>
            <p>The Quran mentions only the following books:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>The Zaboor (Psalms) given to Prophet Dawood (David) (A.S).</li>
              <li>The Suhuf or Sahifa (scrolls) given to Prophet Ibrahim (Abraham) (A.S).</li>
            </ul>
          </Page>

          <Page n={7}>
            <ul className="list-disc pl-6 space-y-1">
              <li>The Taurat (Torah) given to Prophet Musa (Moses) (A.S).</li>
              <li>The Injeel (Gospel, Bible) given to Prophet Eesa (Jesus) (A.S).</li>
              <li>The Quran given to Prophet Mohammed (SAW).</li>
            </ul>
            <p>But all these books have been modified with the passage of time, except the last revelation, The Holy Quran.</p>
            <p><strong>IV. Prophets</strong> - Adam, Noah, Abraham, Jacob, Moses, David, Solomon, Jesus, Muhammad, and others mentioned in the Books, peace be upon them all.</p>
            <p><strong>V. Resurrection</strong> - All people, believers and disbelievers, will be resurrected for Judgment Day in real flesh and blood to be judged based on their deeds in this world.</p>
            <p><strong>VI. Predestination</strong> – Everything in the universe has a pre-determined set course which has been decided by Almighty Allah.</p>

            <h3 className="display text-2xl mt-8 mb-3">Salah (Prayer)</h3>
            <p>The special form of worship which includes standing, bowing, and prostrating to Allah while facing the Ka'aba.</p>

            <h3 className="display text-2xl mt-8 mb-3">Fasting (Sawm)</h3>
            <p>Fasting in the month of Ramzan. Not eating or drinking during the daylight hours for the month of Ramzan (Lunar calendar). This month provides an opportunity for Muslims to get closer to Allah.</p>

            <h3 className="display text-2xl mt-8 mb-3">Zakat</h3>
            <p>Zakat is the amount of money that every adult, mentally stable, free, and financially able Muslim, male and female, has to pay to support specific categories of people. 2.5% of excess wealth distributed annually to the poor and needy.</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>For the Fuqara (poor), and Al-Masakin (needy).</li>
              <li>And to attract the hearts of those who have been inclined (towards Islam).</li>
              <li>And to free the captives.</li>
              <li>And for those in debt.</li>
              <li>And for Allah's Cause.</li>
              <li>And for the wayfarer (a traveller who is cut off from everything).</li>
              <li>A duty imposed by Allah. And Allah is All-Knower, All-Wise." (Quran, 9:60)</li>
            </ul>

            <h3 className="display text-2xl mt-8 mb-3">Hajj</h3>
            <p>The annual pilgrimage to Makkah - The Hajj - is an obligation only for those who are physically and financially able to perform it. Nevertheless, about two million people go to Makkah each year from every corner of the globe providing a unique opportunity for those of different nations to meet one another &amp; to promote brotherhood.</p>
          </Page>
        </div>
      </section>

      {/* CHAPTER 2 */}
      <section id="ch2" className="py-20">
        <div className="container-prose prose-body">
          <ChapterHeader num="2" title="Namaz, Taharah & Ghusl" />

          <Page n={8}>
            <h3 className="display text-2xl mt-4 mb-3">I. Ghusl</h3>
            <h4 className="font-display text-xl mt-6 mb-2">Fara'id of Ghusl</h4>
            <p>There are three fard (obligatory) acts. If one of these acts is omitted, it must be returned to and completed before the remaining acts.</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Rinsing the inner mouth (gargle with water).</li>
              <li>Irrigate nose (rinse inside of nose) with water and blowout.</li>
              <li>Washing the entire body.</li>
            </ul>

            <h4 className="font-display text-xl mt-6 mb-2">Sunnah of Ghusl</h4>
            <p>An optional alternate method as demonstrated by the Islamic prophet, Muhammad:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Washing both hands up to the elbows.</li>
              <li>Wash the private parts and remove dirt or filth from the body (using your left hand).</li>
              <li>Perform wudu (ablution).</li>
              <li>Pour water over the head three times, and rub the hair so that the water reaches the roots of the hair.</li>
              <li>Then wash the body, ensuring the water reaches all parts, starting with the right side of the body and then the left, and rubbing it with the hands so that the water reaches the entire body.</li>
            </ul>

            <h4 className="font-display text-xl mt-6 mb-2">When is Ghusl Required?</h4>
            <p>Ghusl becomes obligatory after certain events, including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>After intimate marital relations or sexual discharge</li>
              <li>Upon completing the menstrual cycle or postpartum bleeding</li>
              <li>After accepting Islam (for new converts)</li>
              <li>In preparation for the Hajj or Umrah pilgrimage. Understanding these requirements ensures that we perform Ghusl when it is most needed, maintaining our spiritual cleanliness.</li>
            </ul>
          </Page>

          <Page n={9}>
            <h3 className="display text-2xl mt-8 mb-3">II. Tayammum</h3>
            <p><strong>Circumstances:</strong></p>
            <p>In the following seven circumstances, one has to make Tayammum rather than Wudu (ablution) or ghusl (a ritual bath):</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>when access to water is restricted or impractical</li>
              <li>when sufficient amounts of water for ritual washing are not available.</li>
              <li>when using the available water for wudu or ghusl will leave insufficient water for drinking and will put you and your dependents at risk of dying of thirst or illness.</li>
              <li>when obtaining water is hazardous or prohibitively expensive.</li>
              <li>when using water poses a health risk.</li>
              <li>when the water available is impure.</li>
            </ul>
            <p><strong>Procedure:</strong></p>
            <figure className="my-6">
              <img src={imgTayammum} alt="Illustration showing steps for performing Tayammum" className="w-full rounded-lg border border-[hsl(var(--hairline))]" />
            </figure>
            <ul className="list-disc pl-6 space-y-1">
              <li>Finding a piece of ground which is free of <em>najaasah</em> (unclean elements). This may be any kind of ground surface that naturally collects dust like rock or sand</li>
              <li>Intending <em>tayammum</em></li>
              <li>Reciting the <em>bismillah</em></li>
              <li>Placing one's hands on the surface of the ground.</li>
              <li>Dusting off the hands</li>
              <li>Rubbing the hands with one another</li>
              <li>Rubbing the face with both hands</li>
            </ul>
          </Page>

          <Page n={10}>
            <h3 className="display text-2xl mt-8 mb-3">III. Wudhu</h3>
            <h4 className="font-display text-xl mt-4 mb-2">Procedure:</h4>
            <ul className="list-disc pl-6 space-y-2">
              <li>Make the intention to perform wudu (ablution).</li>
              <li>Say "Bismillah" (In the name of Allah).</li>
              <li>Wash both hands up to the wrists three times, starting with the right hand. Make sure to clean between the fingers.</li>
              <li>Rinse your mouth three times by taking water in your mouth and spitting it out.</li>
              <li>Sniff water into your nose using your right hand three times, then blow it out.</li>
              <li>Wash your face completely from the hairline to the chin. If you have a beard, run your wet fingers through it.</li>
              <li>Wash your right arm up to and including the elbow three times, then do the same for your left arm. Ensure no part remains dry, including under rings, bracelets, or certain earrings.</li>
              <li>Wipe your head (masah) by passing your wet hands over your hair from front to back. Do not wipe over a cap.</li>
              <li>Clean your ears by using your index fingers to wipe inside and your thumbs to wipe the back of your ears.</li>
              <li>Wash your feet, starting with the right foot, up to and including the ankles three times. Ensure to clean between the toes.</li>
            </ul>
            <figure className="my-6">
              <img src={imgWudhu} alt="Illustration showing 15 steps of performing Wudu" className="w-full rounded-lg border border-[hsl(var(--hairline))]" />
            </figure>
          </Page>

          <Page n={11}>
            <h3 className="display text-2xl mt-8 mb-3">IV. Azaan</h3>
            <div className="card-soft my-4 space-y-2">
              <Ar>ٱللَّهُ أَكْبَر</Ar>
              <Translit>Allahu Akbar (four times)</Translit>
              <Trans>Allah is the Greatest. (Recited four times)</Trans>
            </div>
            <div className="card-soft my-4 space-y-2">
              <Ar>أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا ٱللَّه</Ar>
              <Translit>Ashhadu alla ilaha illallah (twice)</Translit>
              <Trans>I bear witness that there is none worthy of worship except Allah. (Recited twice)</Trans>
            </div>
            <div className="card-soft my-4 space-y-2">
              <Ar>أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ ٱللَّه</Ar>
              <Translit>Ashhadu anna Muhammadar Rasulullah (twice)</Translit>
              <Trans>I bear witness that Muhammad is the Messenger of Allah. (Recited twice)</Trans>
            </div>
            <div className="card-soft my-4 space-y-2">
              <Ar>حَيَّ عَلَى ٱلصَّلَاة</Ar>
              <Translit>Hayya 'alas-Salah (twice)</Translit>
              <Trans>Come to Prayer. (Recited twice)</Trans>
            </div>
            <div className="card-soft my-4 space-y-2">
              <Ar>حَيَّ عَلَى ٱلْفَلَاح</Ar>
              <Translit>Hayya 'alal-Falah (twice)</Translit>
              <Trans>Come to success. (Recited twice)</Trans>
            </div>
            <div className="card-soft my-4 space-y-2">
              <Ar>ٱللَّهُ أَكْبَر</Ar>
              <Translit>Allahu Akbar (twice)</Translit>
              <Trans>Allah is the Greatest. (Recited twice)</Trans>
            </div>
          </Page>

          <Page n={12}>
            <div className="card-soft my-4 space-y-2">
              <Ar>لا إله إلا الله</Ar>
              <Translit><em>La ilaha illallah</em></Translit>
              <Trans><em>There is none worthy of worship except Allah.</em></Trans>
            </div>
            <p>During the Adhan for Fajr Prayer, the Mu'adhdhin should also recite the words given below twice after saying, Hayya 'alal-Falah:</p>
            <div className="card-soft my-4 space-y-2">
              <Ar>الصلوة خير من النوم</Ar>
              <Translit>Assalatu khairum-minan-naum (twice)</Translit>
              <Trans>Prayer is better than sleep. (Recited twice)</Trans>
            </div>
            <p><strong>Dua after Azaan:</strong></p>
            <div className="card-soft my-4 space-y-2">
              <Ar>اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ وَالدَّرَجَةَ الرَّفِيعَةَ وَابْعَثْهُ مَقَامًا الْمَحْمُودَا الَّذِي وَعَدْتَهُ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ</Ar>
              <Translit><em>Allahumma Rabba hadhihidda'watit-tammati wassalatil qa'imati, ati Muhammada-nil-wasilata wal-fadilata waddarajatar-rafi'ata, wab'ath-hu maqamam-mahmuda-nilladhi wa'attahu. Innaka la tukhliful mi'ad. (Bukhari, Kitabul-Adhan)</em></Translit>
              <Trans>"O Allah, Lord of this perfect call and the established prayer, grant Muhammad (SAW) Al-Wasilah (a means of nearness to You) and Al-Fadilah (virtue and excellence), and raise him to the honored station that You have promised him. Indeed, You do not break Your promise."</Trans>
            </div>
            <p>The special form of worship which includes standing, bowing, prostrating to Allah while facing Ka'aba.</p>
          </Page>

          <Page n={13}>
            <h3 className="display text-2xl mt-8 mb-3">V. Namaz</h3>
            <p>Number of Rakats in Prayers:</p>
            <div className="overflow-x-auto my-4">
              <table className="w-full text-left border border-[hsl(var(--hairline))] text-sm">
                <thead className="bg-secondary">
                  <tr>{["SALAH","SUNNAH","FARZ","SUNNAH","NAFL","WITR","NAFL"].map(h=><th key={h} className="px-3 py-2 border-b border-[hsl(var(--hairline))]">{h}</th>)}</tr>
                </thead>
                <tbody className="text-foreground/85">
                  {[
                    ["FAJR","2*","2","-","-","-","-"],
                    ["ZOHAR","4*","4","2*","2","-","-"],
                    ["ASAR","4","4","-","-","-","-"],
                    ["MAGHRIB","-","3","2*","2","-","-"],
                    ["ISHA","4","4","2*","2","3*","2"],
                    ["JUMAH","4*","2","4* and 2","2","-",""],
                  ].map(row=>(
                    <tr key={row[0]} className="border-b border-[hsl(var(--hairline))]">
                      <td className="px-3 py-2 font-semibold">{row[0]}</td>
                      {row.slice(1).map((c,i)=><td key={i} className="px-3 py-2">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p><em>Note:</em> The Sunnat salats mentioned with the sign '*' are Sunnat-e-Moakida &amp; must be prayed.</p>
            <figure className="my-6">
              <img src={imgPrayerClock} alt="Diagram showing prayer times on a circular clock face" className="mx-auto max-w-md w-full rounded-lg border border-[hsl(var(--hairline))]" />
            </figure>
            <h4 className="font-display text-xl mt-6 mb-2">Timings for Namaz:</h4>
            <ul className="list-disc pl-6 space-y-2">
              <li>Fajr (Dawn Prayer) – Begins at dawn (true sunrise) and ends just before sunrise.</li>
              <li>Dhuhr (Noon Prayer) – Begins after the sun passes its zenith (midday) and lasts until the shadow of an object becomes equal to its length.</li>
              <li>Asr (Afternoon Prayer) – Begins when the shadow of an object is equal to its length (or twice its length in the Hanafi school) and lasts until just before sunset.</li>
              <li>Maghrib (Evening Prayer) – Begins immediately after sunset and lasts until the twilight (red glow) disappears.</li>
              <li>Isha (Night Prayer) – Begins when the twilight disappears and lasts until midnight (or Fajr time).</li>
            </ul>
          </Page>

          <Page n={14}>
            <h3 className="display text-2xl mt-8 mb-3">Arkan of Namaz</h3>
            <p>The Arkan (pillars) of Salah are essential acts that must be performed for the prayer to be valid. If any of these are missing, the prayer becomes invalid. The key Arkan of Salah are:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Takbir al-Ihram – Saying "Allahu Akbar" at the beginning of Salah.</li>
              <li>Standing (Qiyam) – Standing while reciting (if able).</li>
              <li>Recitation of Surah Al-Fatiha – In every rak'ah.</li>
              <li>Ruku (Bowing) – Bending at the waist with hands on the knees and back straight.</li>
              <li>Rising from Ruku (I'tidal) – Standing straight after bowing.</li>
              <li>Sujood (Prostration) – Placing the forehead, nose, palms, knees, and toes on the ground.</li>
              <li>Sitting between two Sujood – Sitting properly between the two prostrations.</li>
              <li>Final Tashahhud – Reciting the Tashahhud in the last sitting.</li>
              <li>Sitting for the Final Tashahhud – Sitting until the end of the prayer.</li>
              <li>Tasleem (Salam) – Saying "As-salamu 'alaykum wa rahmatullah" to end the prayer.</li>
            </ul>
            <p>These are the obligatory pillars of Salah. If any of these are missed intentionally or by mistake (without correction), the prayer becomes invalid.</p>

            <h3 className="display text-2xl mt-8 mb-3">Procedure of Salah</h3>
            <p>Prayer is a Muslim's communication with Allah. Prayer purifies and cleans the mind five times a day and serves to bring peace to our lives. Allah speaks to us through the Qur'an and prayer is our way of thanking Allah. It reminds us that Allah is watching over our lives, giving us the courage to face even the toughest of times. This below given steps explains how the obligatory Islamic prayer, <em>Salah</em> or <em>Namaz</em>, is performed according to one of the five major Islamic schools of jurisprudence, the Hanafi School. Other schools differ in many small details - which from their point of view, are very important.</p>

            <h4 className="font-display text-xl mt-6 mb-2">Steps:</h4>
            <h5 className="font-display text-lg mt-4 mb-2">1. Prepare for Salah</h5>
            <p>Preparing for prayer includes cleaning yourself, wearing clean clothes, finding a clean and pure place to pray and clearing the mind of worldly thoughts.</p>
            <p>Wear clean clothes. Men should cover at least the part of their body between the navel and the knees, but it is preferable to wear a (preferably long sleeved) shirt. The lower garment must extend to below the knees but must be above the ankles.</p>
          </Page>

          <Page n={15}>
            <p>Pray in a clean place. The place where you pray must be clean and pure. If you are not sure whether the ground is clean or not, spread a clean cloth or prayer mat over it. Ensure the area is not wet because it may contain urine.</p>

            <h5 className="font-display text-lg mt-6 mb-2">2. Stand to face the Qibla.</h5>
            <figure className="my-4"><img src={imgQibla} alt="A man standing facing the Kaaba" className="mx-auto max-w-sm w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
            <p>The Qibla is the direction towards the Kaaba. Some compasses modified for this purpose are now available. Many hotel rooms also have the Qibla direction marked somewhere on the roof. You must be looking towards the spot where your head will touch the ground during the Sajdah and your feet must be evenly spaced.</p>

            <h5 className="font-display text-lg mt-6 mb-2">3. Make the intention to pray</h5>
            <p>You do not need to say it out loud, but you will need to know which prayer of the day you are performing, what will be the type of the rakaat, and the number of rakaats. An example would be to think, "I will perform 2/4 rakaat/ fard/ sunnat/ nafil of the Fajr/ Zuhr/ Asr/ Maghrib/ Isha prayer". Remind yourself that you are praying to Allah alone and not show off or for the sake of another person (i.e parents).</p>
            <figure className="my-4"><img src={imgPray1} alt="Two people raising their hands in prayer" className="mx-auto max-w-sm w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>

            <h5 className="font-display text-lg mt-6 mb-2">4. Perform the Takbiratul Ihram</h5>
            <p>This starts the prayer. Raise your hands, palms facing forwards, up till your ear lobes but if you are woman your hands go to your shoulders. Say out loud "Allahu Akbar" (الله أكبر), which means "Allah is the greatest".</p>

            <h5 className="font-display text-lg mt-6 mb-2">5. Perform Qiyam</h5>
            <figure className="my-4"><img src={imgQiyam} alt="A man standing with hands folded in prayer" className="mx-auto max-w-sm w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
            <p>Qiyam is where you stand up, your hands should be straight and at your sides. Recite the du'a al-istiftaah (opening du'a). It is, "Subhaanaka Allahumma w'a bi hamdieka, w'a tabaaraka ismuka, wa ta'aala jadduka wa laa ilaaha ghayruk" (which means, "Glory and praise be to You, O Allah; blessed be Your name, exalted be Your Majesty, and there is no god but You").</p>
          </Page>

          <Page n={16}>
            <p>Begin reciting Surah Al Fatiha (the first chapter in the order of the Qur'an) and another portion (Surah) of the Qur'an.</p>

            <h5 className="font-display text-lg mt-6 mb-2">6. Stand up straight, with your hands folded</h5>
            <p>Your right hand should be over your left, and they should overlap till the wrists only. Men place their folded hands below their navel, and women at chest level. Three of the Sunni schools of Islamic law- the Hanafi, Shafi'i and Hanbali groups - pray with their hands folded. Malikis pray with their arms at their sides. If you are a Shia, stand with your arms at your sides.</p>
            <figure className="my-4"><img src={imgFolded} alt="Illustration showing a man standing with his hands folded" className="mx-auto max-w-sm w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>

            <h5 className="font-display text-lg mt-6 mb-2">7. Recite Surah Al-Fatihah</h5>
            <figure className="my-4"><img src={imgFatiha} alt="Text box containing Arabic prayer text" className="mx-auto max-w-md w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
            <p>Your voice can be audible to yourself, but if it is not, thinking the prayer perhaps in your brain or mind is also a valid method. If you are a new Muslim and have not yet learned Surah Al-Fatihah, then praise Allah repeatedly. Until you memorize the Surah, you can start saying it.</p>

            <h5 className="font-display text-lg mt-6 mb-2">8. Recite a portion of the Qur'an, a 'surah'</h5>
            <p>It is helpful to have memorized small surahs of the Qur'an by heart. The last of the 30 parts of the Qur'an contains many small surahs that are easy to memorize. Commonly recited surahs are Surah Al-Ikhlas, Surah Al-Falaq, Surah Al-Nas, and Surah Al-Kafirun. Again, if you are a new Muslim and have not yet learned Surah Al-Fatihah then praise Allah repeatedly.</p>
            <figure className="my-4"><img src={imgArabic2} alt="Text box containing Arabic prayer text" className="mx-auto max-w-md w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>

            <h5 className="font-display text-lg mt-6 mb-2">9. Perform the Ruk</h5>
            <figure className="my-4"><img src={imgRuku} alt="Illustration showing a man bowing in prayer" className="mx-auto max-w-sm w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
            <p>The ruku is basically a bow. You unfold your hands and bow, then placing your hands on your knees. Your back should become parallel to the ground, almost like carrying a glass of water on your back. It is essential to completely bow, not just tilt your body at 45° to the vertical. Say "Allahu Akbar" (الله أكبر) as you perform this step. When you are in ruku, recite Subhana</p>
          </Page>

          <Page n={17}>
            <p>Rabbiyal al-Adheem (سبحان ربى العظيم), which means "All praises to Allah, the great". Say this three times.</p>

            <h5 className="font-display text-lg mt-6 mb-2">10. Rise up</h5>
            <p>Rise up from the bow, while saying, "Sam'i Allahu liman hamidah (سمع لله من حمد) which means Allah listens to those who praise Him. Then say "Rabana walakel hummed" (ربنا للك الحمد), which means "Our lord, to you is due to all praise."</p>

            <h5 className="font-display text-lg mt-6 mb-2">11. Perform the prostration</h5>
            <p>Say "Allahu Akbar" (الله أكبر) once again and prostrate on the ground. Make sure you have placed your forehead, palms, and knees all on the floor, touching the ground. The bases of the toes on both feet also need to touch the ground. Have your forehead be bare - a covered forehead invalidates prayer. Recite "Subhan rabbi alAla" (سبحان ربي الأعلى) three times which means "Glory be to my Lord, the Most high." Everyone must keep their elbows raised above the ground.</p>
            <figure className="my-4"><img src={imgSajdah2} alt="A person in a white shirt and dark pants performing prostration on the ground" className="mx-auto max-w-sm w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>

            <h5 className="font-display text-lg mt-6 mb-2">12. Rise to a sitting position, saying "Allahu Akbar" (الله أكبر)</h5>
            <figure className="my-4"><img src={imgSitting} alt="A man sitting on a prayer mat with a speech bubble saying 'Allahu Akbar'" className="mx-auto max-w-sm w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
            <p>When you are in this position, you must keep your eyes staring at your lap. Men must turn up the heel, and bend the toes, of the right foot. Women must keep both their feet and soles up under their body.</p>

            <h5 className="font-display text-lg mt-6 mb-2">13. Prostrate again, saying "Allahu Akbar" (الله أكبر)</h5>
            <p>The second prostration is exactly identical to the first one.</p>
            <figure className="my-4"><img src={imgSajdah1} alt="A person in white clothing prostrating on a blue surface with a speech bubble saying 'Allahu Akbar'" className="mx-auto max-w-sm w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
          </Page>

          <Page n={18}>
            <h5 className="font-display text-lg mt-6 mb-2">14. Rise up to proceed to the next raka'at, saying "Allahu Akbar" (الله أكبر)</h5>
            <p>The second raka'at is identical to the first one up till the second prostration, but without the Takbiratul Ihram.</p>
            <p>Perform the <em>Tashahhud</em> at the end of the second raka'at. After the second prostration, stay in a sitting position and recite the Tashahhud (also known as Tahiyat).</p>
            <Ar>التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ</Ar>
            <Translit>Atta-hiyyatu lillahi was-salawatu wat-tayyibatu As-salamu 'alaika ayyuhann-Nabiyyu wa rahmat-ullahi wa barakatuhu As-salamu 'alaina wa 'alaa 'ibaadillaahiss-saliheen. Ash-hadu-al-la-ilaha illAllahu wa ash-hadu anna Muhammadan 'abduhu wa Rasuluh.</Translit>
            <Trans>All worships - oral, physical and momentary - are for Allah. Allah's peace be upon you, O Prophet, and His mercy and blessings. Peace be on us and on all righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His Servant and Messenger.</Trans>
            <p className="mt-4">If you are performing only two raka'ats, then this is the last raka'at. After saying the Tasyahhud, say the Durud,</p>
            <Ar>اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ</Ar>
            <Translit>Allahuma sali ala Muhammad wa ala Aali Muhammad kama saliet ala Ibrahim wa ala Aali Ibrahim ennak hameed majeed, wa barik ala Muhammad wa ala Aali Muhammad kama barakta ala Ibrahim wa ala Aali Ibrahim ennak hameed majeed</Translit>
            <Ar>اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ، وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ</Ar>
            <Trans>Allahumma inne zalamtu nafsi zulman kasira wala yagfiru junuba inna anta fagfirulu magfiratam min indika war hamni inna kala gafirur rahima" or "rabbi ja'alni muqeemus salaati wa min zurriyati rabbana wataqabbal du'a rabbanaghfirli waliwalidaiyya walil mu'mineena yauma yaqoom-ul-hisaab.</Trans>
          </Page>

          <Page n={19}>
            <p>Then complete the prayer by looking over your right shoulder (where the angel who records your good deeds is) and saying the Salaam</p>
            <Ar>السلام عليكم ورحمة الله وبركاته</Ar>
            <p>and then looking over your left shoulder (where the angel who records your wrongful deeds is) and saying the same.</p>
            <p>Do not say the Durud or the Salaam if you are performing more than two raka'ats</p>
            <p>Rise after saying the Tasyahhud and proceed to the next raka'at. The third raka'at is performed just like the first one, and you rise directly after the second prostration without saying the Tasyahhud or Salaam, unless it is your last raka'at. After your last raka'at, complete the prayer after the second prostration by reciting the Tasyahhud, Durud, and Salaam, as described in the step above.</p>

            <h3 className="display text-2xl mt-8 mb-3">Things to do on Friday (Jummah)</h3>
            <figure className="my-6">
              <img src={imgFriday} alt="Infographic showing things to do on Friday" className="w-full rounded-lg border border-[hsl(var(--hairline))]" />
            </figure>
          </Page>
        </div>
      </section>

      {/* CHAPTER 3 */}
      <section id="ch3" className="py-20 bg-[hsl(var(--surface))]">
        <div className="container-prose prose-body">
          <ChapterHeader num="3" title="Purpose of Life · Halal & Haram · Creator and Its Creation" />

          <Page n={20}>
            <h2 className="display text-3xl sm:text-4xl mb-6">Purpose of Life</h2>
            <h3 className="display text-2xl mt-6 mb-3">Beginning of the Universe</h3>
            <p>The first evidence that points to the existence of God relates to understanding the origin of the universe.</p>
            <p>Imagine walking in a desert and finding a watch. We know a watch consists of glass, plastic and metal. Glass comes from sand, plastic from oil, and metal extracted from the ground – all these components are found in the desert. Would you believe that the watch formed itself? That the Sun shone, the wind blew, lightning struck, the oil bubbled to the surface and mixed with the sand and metal, and over millions of years the watch came together by random or natural coincidences?</p>
            <p>Some may ask, "Who created God"? God, the Creator, is different to His creation. God is eternal, has always existed and has no beginning; therefore, the question of who created God is irrational.</p>
            <p>Human experience and simple logic tell us that something that has a beginning does not simply come from nothing, nor can something create itself. Therefore, the most rational explanation is that a higher "being" created the universe. This "being" must be powerful and intelligent as it brought the whole universe into existence and created the 'laws of science' which govern it. We can also reason that this "being" is timeless and spaceless, because time, space and matter began at the creation of the universe. All of these attributes make up the basic concept of God, the creator of the universe. This is in perfect agreement with modern science which concludes that the universe is finite and has a beginning.</p>
            <h3 className="display text-2xl mt-6 mb-3">Perfection of the Universe</h3>
            <p>The second evidence that points to the existence of an intelligent creator is the order and perfect balance of our complex universe.</p>
            <p>Many features in the universe clearly indicate it to be specially designed to support life, such as the earth's distance from the sun, the thickness of the earth's crust, the speed at which the earth revolves, the percentage of oxygen in the atmosphere, and even the earth's tilt. If these measurements were slightly different to what they currently are, life could not exist.</p>
            <p>In the same way that a watch has an intelligent maker to keep accurate time, so too must the earth have an intelligent maker to keep accurate time around the sun. Could this occur by itself?</p>
          </Page>

          <Page n={21}>
            <p>When we see the order, precise laws and systems within ourselves and throughout the universe, is it not rational they have an organiser? This 'organiser' is best explained by the existence of God – the one who brought about this order.</p>

            <h3 className="display text-2xl mt-6 mb-3">Revelation from God</h3>
            <p>The third evidence that points to the existence of God is the actual revelation that God has sent to humankind as a sign of His existence. There are clear signs that the book of Islam, the Quran, is the word of God. Below is a brief summary of reasons that support this claim. The Quran:</p>
            <p>Is over 1400 years old and contains many scientific facts that were unknown to people of that time and which have only been discovered recently by science. Examples include: water being the origin of all living things (Quran 21:30); the expanding universe (Quran 51:47); and the individual orbits of the sun and moon (Quran 21:33).</p>
            <p>Contains many historical facts that were unknown to the people of that time as well as numerous predictions which have proven to be correct.</p>
            <p>Is free from any errors or contradictions despite gradual revelation over 23 years and covering a wide variety of topics.</p>
            <p>Has been preserved, word-for-word, since its revelation in its original Arabic language, unlike other scriptures which no longer exist in their original form.</p>
            <p>Has a simple, pure and universal message which appeals to Man's intellect and inherent beliefs about Almighty God. Has a deep and moving effect on people. Was revealed to Prophet Muhammad (peace be upon him) who was known to be illiterate, yet contains a unique style of language that is universally known as the pinnacle of Arabic eloquence and linguistic beauty. The most rational explanation for the many unique and miraculous aspects of the Quran is that it is from God.</p>

            <h3 className="display text-2xl mt-6 mb-3">God Sends Guidance</h3>
            <p>Upon acknowledging that we have been created by the All-Wise Creator, we would expect to be informed of our purpose. How can we know what God expects from us? Do we live in trial and error, or make our own purpose? Do we "go with the flow" by following others? No. God sent Prophets and revelation to inform us of our purpose.</p>
            <p>God sent thousands of Prophets, at least one to every nation, with the same message: to worship God alone and to follow His guidance. They included Adam, Noah, Abraham, Moses, Jesus and Muhammad (peace be upon them all).</p>
            <p>Prophet Muhammad (peace be upon him), the last in the chain of Prophets, was the perfect example of an honest, just, compassionate and brave human being. He was sent with the final revelation from God, the Quran, to demonstrate how its teachings should be applied.</p>
          </Page>

          <Page n={22}>
            <p>The Quran is a book of guidance and explains many concepts such as the purpose of our existence; who God is; the actions liked and disliked by God; the stories of the Prophets and their lessons; accounts of Heaven, Hell, and the Day of Judgement. It aims to clarify misunderstandings about the nature of God, such as clarifying the nature and role of Jesus compared to the nature of God.</p>
            <p>Jesus, like all the other Prophets, performed miracles and called to the worship of The One true God (Quran 19:36).</p>

            <h3 className="display text-2xl mt-6 mb-3">So…Why am I here?</h3>
            <p>Everyone would acknowledge that our body parts, such as our eyes, ears, brains and hearts, have a purpose. Wouldn't it then make sense that the individual, as a whole, also has a purpose? God, the All Wise, did not create us to simply wander aimlessly or to only fulfil our basic instincts and desires. Rather, we have a higher purpose – to acknowledge and worship God alone, so that we live upon the guidance of our Creator. This guidance enables us to live a successful and blessed life in all aspects. This includes personal acts of virtue like prayer, as well as beneficial acts to society, like being good to one's neighbors, supporting one's family, honesty, and caring for animals.</p>
            <p>God forbids us from worshiping anything else (e.g. statues, the sun, moon, saints, priests or even Prophets). He does not need any partners or intermediaries. Everyone can always worship God directly.</p>
            <p>God describes this life as a test, and people are tested in different ways. We cannot control what happens to us, but we can control how we react. Patience during adversities, and gratitude for blessings, are a means of getting closer to God and attaining eternal Paradise. We are also warned of a terrible punishment in Hell if we choose to disbelieve and ignore His commands.</p>

            <h3 className="display text-2xl mt-6 mb-3">So… What do I do now?</h3>
            <p>The test of one's faith is in using one's intellect to contemplate and recognise God's signs and live according to His guidance. This is done by submitting to God's commands, which in Arabic means to become a "Muslim".</p>
            <p>God, the One and only Creator – 'Allah' in Arabic – has made Islam accessible to everyone, regardless of their history, background or present situation. Therefore, anyone can become a Muslim by simply believing in, and uttering the following testimony of faith:</p>
            <p>"I testify that there is no god worthy of worship except Allah, and I testify that Muhammad is Allah's Messenger." Isn't it time for you to fulfil your purpose of life, submit to the truth and acknowledge your Creator?</p>
          </Page>

          <Page n={23}>
            <h2 className="display text-3xl sm:text-4xl mt-12 mb-6">Halal and Haram in Islam</h2>
            <p>Halal (Arabic: حلال ḥalāl, "permissible"), also spelled hallal or halaal, refers to what is permissible or lawful in traditional Islamic law.</p>
            <p>Haram (Arabic: حرام ḥarām) is an Arabic term meaning "forbidden". Thus, it may refer to: either something sacred to which access is forbidden to the people who are not in a state of purity or who are not initiated into the sacred knowledge; or to an evil thus "sinful action that is forbidden to be done".</p>
            <figure className="my-6">
              <img src={imgHaramHalal} alt="Comparison table of Haram and Halal concepts" className="w-full rounded-lg border border-[hsl(var(--hairline))]" />
            </figure>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-[hsl(var(--hairline))]">
                <thead className="bg-secondary"><tr><th className="px-4 py-3 border-b border-[hsl(var(--hairline))]">HARAM</th><th className="px-4 py-3 border-b border-[hsl(var(--hairline))]">HALAL</th></tr></thead>
                <tbody>
                  {[["ALCOHOL","WATER, MILK, HONEY"],["FORNICATION","MARRIAGE"],["RIBA (Usury/Interest)","TRADE, CHARITY"],["BACKBITING","SPEAKING GOOD OR STAYING SILENT"],["ARROGANCE","HUMILITY"],["HARMING OTHERS","MERCY AND FORGIVENESS"]].map(([a,b])=>(
                    <tr key={a} className="border-b border-[hsl(var(--hairline))]"><td className="px-4 py-3">{a}</td><td className="px-4 py-3">{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Page>

          <Page n={24}>
            <h2 className="display text-3xl sm:text-4xl mt-12 mb-6">Creator and Its Creation</h2>
            <p>Men who celebrate the praises of Allah, standing, sitting, and lying down on their sides, and contemplate the (wonders of) creation in the heavens and the earth, (With the thought): "Our Lord! Not for naught Hast Thou created (all) this! Glory to Thee! Give us salvation from the penalty of the Fire." (<em>Qur'an 3:191</em>)</p>
            <p>Let's begin by acknowledging the fact that we are neither Gods nor we have any knowledge; apart from that we have gained through books and other worldly resources. It is also imperative to pure our heart from any prejudices and notions of how everything came into being and how is it being sustained. The real question is what do you think of God? Give a thought to this</p>
            <p>If there is a creation, there must be a Creator.</p>
            <p>If there is a Creator, He must be the Sustainer.</p>
            <p>The Creator Cannot Create Himself.</p>
            <p>If He is the sole Creator/Sustainer — He must be ONE.</p>
            <p>Do we agree that this is a creation? Or do we accept that nothing came out of nothing to form this entire universe? The Quran clearly states there must be something in existence already which created all that we know to exist. And that "something" needs to be called upon in times of need and thanksgiving. As Allah says in Holy Quran "I only created you all to worship Me Alone."</p>
            <p>Let's throw some light on the creation of the universe and nature from Islam's and Science's perspective.</p>

            <h3 className="display text-2xl mt-6 mb-3">1. Creation of the universe</h3>
            <p>"Then turn He to the heaven when it was smoke, and said unto it and unto the earth: Come both of you, willingly or not. They said: we come obedient" (41:11)</p>
            <p>Didn't the Quran say that the Heaven was smoke before its creation? Modern science has every reason to maintain that the universe was formed from a gaseous mass principally composed of hydrogen and a certain amount of helium that was slowly rotating. We, therefore, see no contradiction in the Quranic use of the Arabic word "dukhan" (translated smoke) and a modern interpretation of that word as "a gaseous mass with fine particles" when speaking of the formation of the universe.</p>
            <ul className="list-disc pl-6 space-y-1"><li><strong>More than one world</strong></li></ul>
            <p>According to Holy Quran "Praise to be Allah, Lord of the Worlds".</p>
            <p>Before the science was in its inaugural stage the Quran revealed about the presence of the worlds other than the earth and substantiated the fact that Allah is the sole ruler of</p>
          </Page>

          <Page n={25}>
            <p>all worlds. With scientific progress we now know that there are multiple galaxies and other planets besides Earth. Sky, without any support. Before the advent of Islam, the pagans believed that mountains acted as pillars for the sky. However, Quran contradicted this in these words "God is He who raised up the heavens without any support….." (Surah ar-rad, 2).</p>
            <ul className="list-disc pl-6 space-y-1"><li><strong>The proportion of Rain</strong></li></ul>
            <p>The Quran states that rain is sent down on earth in specific measure. "It is He who sends down water in due measure from the sky, by which he brings a dead land back to life." The modern science has discovered the measured quantity in rain. They have estimated that in one second, approximately 16 million tons of water evaporates from the earth, i.e., 513 trillion tons of water in one year. This number is equal to the amount of rain that falls on the Earth in a year.</p>
            <p>The rain keeps falling every year in exactly the same quantity as revealed in the Quran. This is yet another great miracle of the Quran.</p>
            <ul className="list-disc pl-6 space-y-1"><li><strong>The Mountains</strong></li></ul>
            <p>"Have we not made the earth as a bed, and the mountains as pegs?" (78:6-7)</p>
            <p>Geologists have surveyed that mountains have underlying roots. These roots are deeply embedded in the ground; thus, mountains have a shape like a peg. Geologists have proven that mountains have deep roots under the surface of the ground and that these roots can reach several times their elevations above the surface of the ground. So, the most suitable word to describe mountains on the basis of this information is the word 'peg'. Didn't the Quran use the word 'peg' in the verse above? The modern science has substantiated the truth of Quranic verse.</p>
            <ul className="list-disc pl-6 space-y-1"><li><strong>The seas not mingling with each other</strong></li></ul>
            <p>According to Quran "He has set free two seas meeting together. There is a barrier between them.</p>
            <p>They do not transgress" According to the present-day science where two different seas meet, there is a barrier between them. This barrier divides the two seas so that each has its own temperature, salinity and density. But when the Quran speaks about the divider between the fresh and salt water, it mentions the existence of a "forbidding partition" with the barrier.</p>
          </Page>

          <Page n={26}>
            <h3 className="display text-2xl mt-8 mb-3">2. Science In Quran</h3>
            <p>"We (God) shall show them our signs in the Universe and within themselves, until it becomes clear to them that this is the Truth." Quran 41:53</p>
            <p>The Quran, the book of Islam, is the final book of revelation from God to humanity and the last in the line of revelations given to the Prophets.</p>
            <p>Although the Quran (revealed over 1400 years ago), is not primarily a book of science, it does contain scientific facts that have only been discovered recently through the advancement of technology and scientific knowledge. Islam encourages reflection and scientific research because understanding the nature of creation enables people to further appreciate their Creator and the extent of His power and wisdom.</p>
            <p>The Quran was revealed at a time when Science was primitive; there were no telescopes, microscopes or anything close to today's technology. People believed that the sun orbited the earth and the sky was held up by pillars at the corners of a flat earth. Against this backdrop the Quran was revealed, containing many scientific facts on topics ranging from astronomy to biology, geology to zoology.</p>
            <p>Some of the many scientific facts found in the Quran</p>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #1 – Origin of Life</h4>
            <p>Water is pointed out as the origin of all life. All living things are made of cells and we now know that cells are mostly made of water. This was discovered only after the invention of the microscope. In the deserts of Arabia, it would be inconceivable to think that someone would have guessed that all life came from water.</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"And We (God) made every living thing from water. Will they not believe?" <em>Quran 21:30</em></blockquote>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #2 – Human Embryonic Development</h4>
            <p>God speaks about the stages of man's embryonic development:</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"We (God) created man from an extract of clay. Then We made him as a drop in a place of settlement, firmly fixed. Then We made the drop into an alaqah [leech, suspended thing, and blood clot], then We made the alaqah into a mudghah [chewed substance]…" <em>Quran 23:12-14</em></blockquote>
            <p>The Arabic word "alaqah" has three meanings: a leech, a suspended thing and a blood clot. "Mudghah" means a chewed substance. Embryology scientists have observed that the usage of these terms in describing the formation of the embryo is accurate and in conformity with our current scientific understanding of the development process.</p>
          </Page>

          <Page n={27}>
            <p>Little was known about the staging and classification of human embryos until the twentieth century, which means that the descriptions of the human embryo in the Quran cannot be based on scientific knowledge from the seventh century.</p>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #3 – Expansion of the Universe</h4>
            <p>At a time when the science of Astronomy was still primitive, the following verse in the Quran was revealed:</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"And the heaven We (God) constructed with strength, and indeed, We (God) are [its] expander." <em>Quran 51:47</em></blockquote>
            <p>One of the intended meanings of the above verse is that God is expanding the universe (i.e. heavens). Other meanings are that God provides for, and has power over, the universe – which are also true.</p>
            <p>The fact that the universe is expanding (e.g. planets are moving further away from each other) was discovered in the last century. Physicist Stephen Hawking in his book 'A Brief History of Time' writes, "The discovery that the universe is expanding was one of the great intellectual revolutions of the twentieth century."</p>
            <p>The Quran alludes to the expansion of the universe even before the invention of the telescope!</p>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #4 – Iron Sent Down</h4>
            <p>Iron is not natural to earth, as it came to this planet from outer space. Scientists have found that billions of years ago, the earth was struck by meteorites which were carrying iron from distant stars which had exploded.</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"We sent down iron with its great inherent strength and its many benefits for humankind." <em>Quran 57:25</em></blockquote>
            <p>God uses the words 'sent down'. The fact that iron was sent down to earth from outer space is something which could not be known by the primitive science of the seventh century.</p>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #5 – Sky's Protection</h4>
            <p>The sky plays a crucial role in protecting the earth and its inhabitants from the lethal rays of the sun, as well as the freezing cold of space.</p>
            <p>God asks us to consider the sky in the following verse:</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"We (God) made the sky a protective ceiling. And yet they are turning away from Our signs!" <em>Quran 21:32</em></blockquote>
          </Page>

          <Page n={28}>
            <p>The Quran points to the sky's protection as a sign of God, protective properties which were discovered by scientific research conducted in the twentieth century.</p>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #6 – Mountains</h4>
            <p>God draws our attention to an important characteristic of mountains:</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"Did We not make the earth a resting place, and the mountains as stakes?" <em>Quran 78:6-7</em></blockquote>
            <p>The Quran accurately describes the deep roots of mountains by using the word "stakes". Mount Everest, for example, has an approximate height of 9km above ground, while its root is deeper than 125km!</p>
            <p>The fact that mountains have deep 'stake'-like roots was not known until after the development of the theory of plate tectonics in the beginning of the twentieth century. God also says in the Quran (16:15), that the mountains have a role in stabilising the earth "…so that it would not shake," which has just begun to be understood by scientists.</p>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #7 – Sun's Orbit</h4>
            <p>In 1512, astronomer Nicholas Copernicus put forward his theory that the Sun is motionless at the centre of the solar system and the planets revolve around it. This belief was widespread amongst astronomers until the twentieth century. It is now a well-established fact that the Sun is not stationary but is moving in an orbit around the centre of our Milky Way galaxy.</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"It is He who created night and day, the Sun and the Moon, each floating in its orbit." <em>Quran 21:33</em></blockquote>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #8 – Internal Waves in the Ocean</h4>
            <p>It was commonly thought that waves only occur on the surface of the ocean. However, oceanographers have discovered that there are internal waves that take place below the surface which are invisible to the human eye and can only be detected by specialised equipment.</p>
            <p>The Quran mentions:</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"… a deep ocean which is covered by waves, above which are waves, above which are clouds, layers of darkness, one upon the other…" <em>Quran 24:40</em></blockquote>
          </Page>

          <Page n={29}>
            <p>This description is amazing because 1400 years ago there was no specialist equipment to discover the internal waves deep inside the oceans.</p>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #9 – Lying & Movement</h4>
            <p>There was a cruel oppressive tribal leader who lived during the time of Prophet Muhammad (peace be upon him). God revealed a verse to warn him:</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"No Indeed! If he does not stop, we will seize him by the forehead; his lying, sinful forehead." Quran 96:15-16</blockquote>
            <p>God does not call this person a liar, but calls his forehead (the front part of the brain) 'lying' and 'sinful', and warns him to stop. Numerous studies have found that the front part of our brain (frontal lobe) is responsible for both lying and voluntary movement, and hence sin. These functions were discovered with medical imaging equipment which was developed in the twentieth century.</p>

            <h4 className="font-display text-xl mt-6 mb-2">Fact #10 – The Two Seas that do not Mix Regarding the seas</h4>
            <p>Our Creator says</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"He has let loose the two seas, converging together, with a barrier between them which they do not break through." Quran 55:19-20</blockquote>
            <p>A physical force called surface tension prevents the waters of neighboring seas from mixing, due to the difference in the density of these waters. It is as if a thin wall were between them. This has only very recently been discovered by oceanographers.</p>

            <p className="mt-6"><strong>Couldn't Muhammad Have Authored the Quran?</strong></p>
            <p>The Prophet Muhammad (peace be upon him) was known in history to be illiterate; he could not read nor write and was not educated in any field that could account for the scientific accuracies in the Quran.</p>
            <p>Some may claim that he copied it from learned people or scientists of his time. If it was copied, we would have expected to see all the incorrect scientific assumptions of the time also being copied. Rather, we find that the Quran does not contain any errors whatsoever – be they scientific or otherwise cannot be the case because it is a historically documented fact that the Quran is preserved in its original language – which is a miracle in itself Just a Coincidence?</p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-4">"We (God) will show them Our Signs in the universe, and in their own selves, until it becomes manifest to them that this Quran is the truth." Quran 41:53</blockquote>
          </Page>

          <Page n={30}>
            <p>While this pamphlet has only focused on scientific miracles, there are many more types of miracles mentioned in the Quran: historical miracles; prophecies that have come true; linguistic and literary styles that cannot be matched; not to mention the moving effect it has on people. All these miracles cannot be due to coincidence. They clearly indicate that the Quran is from God, the Creator of all these laws of science. He is the one and same God who sent all the Prophets with the same message – to worship the one God only and to follow the teachings of his Messenger.</p>
            <p>The Quran is a book of guidance that demonstrates that God did not create humans to simply wander aimlessly. Rather, it teaches us that we have a meaningful and higher purpose in life – to acknowledge God's complete perfection, greatness and uniqueness, and obey him.</p>
            <p>It is up to each person to use their God-given intellect and reasoning abilities to contemplate and recognise God's signs – the Quran being the most important sign. Read and discover the beauty and truth of the Quran, so that you may attain success!</p>

            <h3 className="display text-2xl mt-6 mb-3">Summary:</h3>
            <figure className="my-6"><img src={imgScience} alt="SCIENCE IN QURAN: ANCIENT VERSES, MODERN DISCOVERIES infographic" className="w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
          </Page>
        </div>
      </section>

      {/* CHAPTER 4 */}
      <section id="ch4" className="py-20">
        <div className="container-prose prose-body">
          <ChapterHeader num="4" title="Quran Study Circle" />

          <Page n={31}>
            <h3 className="display text-2xl mt-4 mb-3">Day - 1</h3>
            <h4 className="font-display text-xl mt-4 mb-2">1. Introduction to the Muqaddimah of Tafheem-ul-Quran</h4>
            <p>The <em>Muqaddimah</em> (Introduction) of <em>Tafheem-ul-Quran</em> by Maulana Abul Ala Maududi serves as a foundational preface to his comprehensive exegesis of the Quran. In this introduction, Maududi emphasizes the Quran's role as a complete code of life, addressing not only spiritual matters but also social, economic, and political aspects. He underscores the necessity of understanding the Quran in its entirety, advocating for a holistic approach that integrates its teachings into daily life. Maududi also highlights the importance of contextual comprehension, urging readers to consider the circumstances of revelation to fully grasp the intended meanings. This approach aims to bridge the gap between the Quranic text and its practical application in contemporary society.</p>

            <h4 className="font-display text-xl mt-6 mb-2">2. Shan-e-Nuzul and Zaman-e-Nuzul: Understanding the Context of Revelation</h4>
            <p>Shan-e-Nuzul (Circumstances of Revelation): This term refers to the specific events or situations that prompted the revelation of particular Quranic verses. Recognizing these circumstances aids in comprehending the immediate application and underlying message of the verses. For instance, certain injunctions were revealed in response to specific incidents faced by the early Muslim community, providing tailored guidance that also carries universal lessons.</p>
            <p>Zaman-e-Nuzul (Time of Revelation): This pertains to the chronological context in which verses were revealed, distinguishing between the Meccan and Medinan periods. Meccan revelations often focus on foundational beliefs and moral principles, addressing themes like monotheism, prophethood, and the afterlife. In contrast, Medinan revelations deal more with legislative aspects, community affairs, and social justice, reflecting the evolving needs of the growing Muslim society. Understanding the timing provides insight into the developmental phases of Islamic teachings.</p>

            <h4 className="font-display text-xl mt-6 mb-2">3. Guidelines on Reading Tafseer of the Quran</h4>
            <p>To engage effectively with Quranic exegesis (<em>Tafseer</em>), consider the following steps:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Begin with the Quran Itself: Interpret the Quran by cross-referencing its verses, as some passages elucidate others.</li>
            </ul>
          </Page>

          <Page n={32}>
            <ul className="list-disc pl-6 space-y-2">
              <li>Consult Authentic Hadith: The sayings and practices of Prophet Muhammad (PBUH) serve as a vital resource for understanding the Quran's application.</li>
              <li>Study the Context of Revelation: Familiarize yourself with the <em>Shan-e-Nuzul</em> to grasp the specific circumstances that led to particular revelations.</li>
              <li>Refer to Reputable Tafseer Works: Utilize exegeses by recognized scholars, such as <em>Tafheem-ul-Quran</em>, ensuring interpretations are grounded in sound scholarship</li>
              <li>Seek Guidance from Knowledgeable Scholars: Engage with learned individuals to clarify complex interpretations and avoid misunderstandings.</li>
              <li>Reflect and Apply: Contemplate the meanings and strive to implement the teachings in personal and communal life.</li>
            </ul>

            <h4 className="font-display text-xl mt-6 mb-2">4. The Importance of Pondering Over the Quran</h4>
            <p>Reflective contemplation (<em>Tadabbur</em>) of the Quran is essential for deepening one's faith and understanding. The Quran itself encourages believers to ponder its verses to unlock profound wisdom and guidance. Engaging in such reflection leads to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Enhanced Spiritual Connection: Deep contemplation fosters a closer relationship with Allah and a greater appreciation of His guidance.</li>
              <li>Moral and Ethical Development: Understanding the underlying principles aids in cultivating virtues and ethical conduct.</li>
              <li>Informed Decision-Making: Applying Quranic insights to contemporary issues promotes choices aligned with Islamic values.</li>
              <li>Community Betterment: Collective reflection can inspire social initiatives that embody Quranic teachings, contributing to societal well-being.</li>
            </ul>

            <h4 className="font-display text-xl mt-6 mb-2">Conclusion</h4>
            <p>Engaging with the Quran through study circles enhances collective understanding and fosters a supportive environment for spiritual growth. By appreciating the context of revelation, adhering to sound interpretative methodologies, and actively reflecting on the divine message, believers can integrate the Quran's teachings into their lives, fulfilling its role as a comprehensive guide.</p>
          </Page>

          <Page n={33}>
            <h3 className="display text-2xl mt-4 mb-3">Day - 2</h3>
            <p><strong>Topic:</strong> Shahadat-e-Haq; <strong>Verses:</strong> Surah Al-Baqhara 143</p>
            <Ar>وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَن يَتَّبِعُ الرَّسُولَ مِمَّن يَنقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِن كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۗ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَّحِيمٌ (١٣)</Ar>
            <p>143. And it is thus that We appointed you to be the community of the middle way so that you might be witnesses to all mankind and the Messenger might be a witness to you. We appointed the direction which you formerly observed so that we might distinguish those who follow the Messenger from those who turn on their heels. For it was indeed burdensome except for those whom Allah guided. And Allah will never leave your faith to waste. Allah is full of gentleness and mercy to mankind.</p>
            <p>144. This constitutes the proclamation appointing the religious community (ummah) consisting of the followers of Muhammad to religious guidance and leadership of the world.</p>
            <p>'And it is thus', which precedes this proclamation, contains two allusions. It alludes, in the first place, to that Divine Guidance which enabled the followers of Muhammad to know the Straight Way so that they could attain progress to the point of being proclaimed 'the community of the middle way' (or 'the mid-most community' or 'the community justly balanced'- Ed.) In the second place there is an allusion to the change in the direction of Prayer from Jerusalem to the Ka'bah. People of limited intelligence could see no significance in this change of direction although the substitution of Jerusalem by the Ka'bah amounted to the removal of the Children of Israel from their position of world leadership and their replacement by the ummah of Muhammad (PBUH).</p>
            <p>The Arabic expression which we have translated as 'the community of the middle way' is too rich in meaning to find an adequate equivalent in any other language. It signifies that distinguished group of people which follows the path of justice and equity, of balance and moderation, a group which occupies a central position among the nations of the world so that its friendship with all is based on righteousness and justice and none receives its support in wrong and injustice.</p>
            <p>The purpose of creating 'the community of the middle way', according to this Qur'anic verse, is to make it stand as witness 'before all mankind and the Messenger might be a witness before you'. What this means is that when the whole of mankind is called to account, the Prophet, as God's representative, will stand witness to the fact that he had communicated to the Muslims and had put into practice the teachings postulating sound beliefs, righteous conduct and a balanced system of life which he had received from on high. The Muslims, acting on behalf of</p>
          </Page>

          <Page n={34}>
            <p>the Prophet after his return to the mercy of God, will he asked to bear the same witness before the rest of mankind and to say that they had spared no effort in either communicating to mankind what the Prophet had communicated to them, or in exemplifying in their own lives what the Prophet had, by his own conduct, translated into actual practice.</p>
            <p>This position of standing witness before all mankind on behalf of God, which has been conferred on this community, amounts to its being invested with the leadership of all mankind. This is at once a great honour and a heavy responsibility. For what it actually means is that just as the Prophet served as a living example of godliness and moral rectitude, of equity and fair play before the Muslim community, so is the Muslim community required to stand vis-à-vis the whole world. What is expected of this community is that it should be able to make known, both by word and deed, the meaning of godliness and righteousness, of equity and fair play.</p>
            <p>Furthermore. just as the Prophet had been entrusted with the heavy responsibility of conveying to the Muslims the guidance which he had received. in a like manner a heavy responsibility has been laid on the Muslims to communicate this guidance to all mankind. If the Muslims fail to establish before God that they did their duty in conveying to mankind the guidance they had received through the Prophet they will be taken to task seriously and their honorable position as the leaders of the whole world, far from being of any help to them, will spell their disaster. They will be held responsible along with the protagonists of evil for all the errors of belief and conduct which have spread during their term of leadership. They will have to face the grim question: What were they doing when the world was convulsed by storms of transgression, injustice and error?</p>
            <p>145. One purpose of this change in the direction of Prayer was to find out who was blinkered by irrational prejudices and chained by chauvinistic attachment to land and blood, and who, having liberated himself from those bonds, was capable of rising to the heights and grasping the Truth.</p>
            <p>On the one hand were the Arabs who were steeped in their national and racial arrogance. For them, taking Jerusalem as the direction of their Prayer (as originally practiced by the Prophet) was too hard a blow to their national vanity to be accepted with equanimity. On the other hand, the Jews were essentially no different. They, too, were obsessed with racial pride so that it was difficult for them to accept any other than the direction of Prayer which they had inherited from the past. How could the people whose hearts were full of such idols respond to the call of the Messenger of God? Hence, God saw to it that the worshippers of such idols were distinguished from the genuine worshippers of God by first fixing Jerusalem as the direction of Prayer. This was bound to alienate all those who had worshipped the idol of Arabianism. Later, the fixing of the Ka'bah as the direction of Prayer led to the alienation of those who were engrossed in the worship of the idol of Israel. Thus, there were left with the Prophet only, those who truly worshipped none but the One True God</p>
          </Page>

          <Page n={35}>
            <h3 className="display text-2xl mt-8 mb-3">Day - 3</h3>
            <p><strong>Topic:</strong> Surah Asr (103)</p>
            <Ar>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Ar>
            <Ar>وَالْعَصْرِ</Ar>
            <p>1. By the time!</p>
            <Ar>إِنَّ الْإِنسَانَ لَفِي خُسْرٍ</Ar>
            <p>2. Lo! Man is in a state of loss;</p>
            <p>3. Save those who have faith and do righteous deeds, and counsel each other to hold on to truth and counsel each other to be steadfast.</p>
            <p>In this Surah an oath has been sworn by the Time to impress the point that man is in sheer loss and only those people are an exception from the loss who are characterized by four qualities:</p>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Faith.</li>
              <li>Righteous deeds.</li>
              <li>Exhorting one another to truth.</li>
              <li>Exhorting one another to patience.</li>
            </ol>
            <p>Let us examine each part of Surah Al-Asr for deeper understanding.</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>The Oath by Time:</strong> Allah swears by Time—not due to its greatness as a creation, but because it testifies to the truth being declared. Time here includes both past and present. The past serves as a witness that all who lacked the four qualities eventually suffered loss. The passing moment, like time ticking away in an exam, symbolizes the fleeting opportunity each person and nation has to act. Imam Razi relates the wisdom of an ice-seller, who lamented, "Have mercy on the one whose wealth is melting away!"—highlighting that our lifespan, like melting ice, is slipping away. Thus, Time itself testifies that without the four qualities, man wastes his life in unprofitable pursuits.</li>
            </ul>
          </Page>

          <Page n={36}>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Man in Loss:</strong> Although "man" is in the singular, it implies all of humanity. The loss referred to is universal—individuals, groups, and nations are all at risk. Just as poison affects anyone who consumes it, loss affects all who lack the four traits. The Quranic term <em>khusr</em> (loss) contrasts with <em>falah</em> (success), which in Quranic usage means not just worldly gain, but success in the Hereafter. Similarly, <em>khusr</em> means failure both in this world and the next. Even apparent worldly success, if not rooted in truth, ultimately ends in loss.</li>
            </ul>
            <p className="mt-4">The Four Saving Qualities:</p>
            <ol className="list-decimal pl-6 space-y-3">
              <li><strong>Iman (Faith):</strong> True faith is not mere verbal affirmation but heartfelt belief—faith in Allah as the only God, belief in the Prophet as His Messenger, the angels, divine books, the Quran, and the Hereafter. This belief anchors morality and character. Without it, life is rudderless and exposed to misguidance.</li>
              <li><strong>Amal Salih (Righteous Deeds):</strong> Good deeds must stem from sincere faith and align with divine guidance. The Quran never promises reward for deeds without faith. True faith naturally leads to righteous actions, and without these, faith is incomplete—like a seed that never grows into a tree.</li>
              <li><strong>Tawasi bil-Haqq (Exhorting to Truth):</strong> Believers must form a just and morally upright society, encouraging each other to uphold the truth. Truth includes correct beliefs and just conduct, and it demands that individuals don't remain passive while injustice spreads. This mutual exhortation strengthens society against moral decay. Past nations, like the Israelites, were condemned for failing to prevent wrongdoing among themselves.</li>
              <li><strong>Tawasi bis-Sabr (Exhorting to Patience):</strong> Supporting truth often leads to hardship. Therefore, believers must also encourage each other to endure difficulties with patience and steadfastness. This collective fortitude is crucial for staying committed to the truth and avoiding loss.</li>
            </ol>
            <p className="mt-4">Surah Al-Asr, though brief, encapsulates a complete framework for success: Faith, righteous action, mutual encouragement toward truth, and collective perseverance. Without these, mankind is in undeniable loss.</p>
          </Page>

          <Page n={37}>
            <h3 className="display text-2xl mt-8 mb-3">Day - 4</h3>
            <h4 className="font-display text-xl mt-2 mb-2">Topic: Surah Ma'oon (107)</h4>
            <Ar>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Ar>
            <Ar>أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ</Ar>
            <p><em>1. Have you seen the one who denies the Judgment (or religion)?</em></p>
            <p>The phrase "Have you seen" addresses the Prophet ﷺ but also serves to draw the attention of every thinking person to reflect on the moral effects of denying the Hereafter. The word <em>ad-dīn</em> here likely refers to the Judgment Day—denial of which leads to certain corrupt moral traits. However, some scholars also take it to mean the religion of Islam, making the verse a critique of those who reject Islam's moral framework.</p>
            <Ar>فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ</Ar>
            <p><em>2. Then he is the one who repulses the orphan.</em></p>
            <p>This verse illustrates one outcome of disbelief: cruelty to orphans. This includes denying them their rights, mistreating them, or dismissing them when they seek help. The Arabic verb implies persistent harshness, not an isolated act. A story is cited of Abu Jahl refusing an orphan's inheritance, until the Prophet ﷺ personally intervened—demonstrating both the harshness of disbelievers and the Prophet's elevated moral conduct.</p>
            <Ar>وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ</Ar>
            <p><em>3. And does not urge feeding the poor.</em></p>
            <p>This person neither feeds the needy nor encourages others to do so. Importantly, the phrase used implies that feeding the poor is their right—not a charitable favor. Similar sentiments are found in other verses, indicating that the poor have a due share in the wealth of the well-off.</p>
            <Ar>فَوَيْلٌ لِلْمُصَلِّينَ</Ar>
            <p><em>4. So, woe to those who pray,</em></p>
          </Page>

          <Page n={38}>
            <p>This shifts the focus from open disbelievers to the hypocrites—those who outwardly pray but inwardly deny the Hereafter. The word <em>musallin</em> here refers to people associated with prayer, i.e., Muslims in appearance.</p>
            <Ar>الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ</Ar>
            <p>5. Those who are heedless of their prayer.</p>
            <p>Not those who make occasional errors or distractions during prayer, but those who are careless, delay it, perform it without attention, or treat it as a burden. This is a sign of weak or insincere faith. The Prophet ﷺ described such a prayer as that of the hypocrite—done reluctantly and with little remembrance of God.</p>
            <Ar>الَّذِينَ هُمْ يُرَاءُونَ</Ar>
            <p>6. Those who do good only to be seen.</p>
            <p>Their worship and acts of righteousness are driven by the desire for praise, not sincerity. Ibn Abbas and others explain that these are people who pray only when seen, and abandon it when alone. This hypocrisy reflects their lack of true belief in divine accountability.</p>
            <Ar>وَيَمْنَعُونَ الْمَاعُونَ</Ar>
            <p>7. And withhold small acts of kindness.</p>
            <p><em>Ma'un</em> refers to both zakat and everyday items people borrow—tools, utensils, or small favors like sharing water, salt, or a matchstick. The truly mean-spirited deny even these minor forms of help, showing their stinginess and lack of social responsibility. Denial of the Hereafter fosters this type of selfishness. True believers, in contrast, embody generosity and care, even in the smallest things.</p>
            <p><strong>Summary:</strong> Surah Al-Ma'un illustrates how disbelief in the Hereafter—and even insincere belief—corrupts a person's character: they oppress the weak, neglect the needy, are careless in worship, act for show, and lack basic generosity. The Surah serves as a stark warning and a call to sincere faith, heartfelt worship, and active compassion.</p>
          </Page>

          <Page n={39}>
            <h3 className="display text-2xl mt-8 mb-3">Day - 5</h3>
            <p><strong>Topic:</strong> Surah Muminun (23:1-11)</p>
            <Ar>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Ar>
            <Ar>قَدْ أَفْلَحَ الْمُؤْمِنُونَ</Ar>
            <p><em>1. The believers have indeed attained success.</em></p>
            <p>This declaration affirms the true success of the believers—those who accepted the Prophet Muhammad ﷺ, followed his guidance, and upheld his teachings. Despite the apparent prosperity of the disbelieving Quraysh elite, true success lies not in wealth but in accepting divine guidance, which guarantees lasting success in this world and the Hereafter.</p>
            <Ar>الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ</Ar>
            <p><em>2. Those who humble themselves in their prayers.</em></p>
            <p>True believers exhibit <em>khushuʿ</em>—inner humility and outer reverence in their prayers. The heart fears and submits to Allah, and the body reflects this with stillness and attentiveness. External etiquettes (e.g., gaze, posture) help maintain inner focus. Though distractions may arise, the sincere believer redirects their thoughts to the prayer.</p>
            <Ar>وَالَّذِينَ هُمْ عَنِ اللَّغْوِ مُعْرِضُونَ</Ar>
            <p><em>3. Who avoid vain things.</em></p>
            <p><em>Laghu</em> includes all that is frivolous or unproductive. Believers avoid wasteful speech, indecent jokes, and time-wasting entertainment. They treat life like an exam, using every moment productively—even recreation is purposeful. Their nature and taste incline to dignity, purity, and meaningful pursuits.</p>
            <Ar>وَالَّذِينَ هُمْ لِلزَّكَاةِ فَاعِلُونَ</Ar>
            <p><em>4. Who give zakah.</em></p>
            <p>Here, zakah signifies both the specific obligation of wealth and the broader sense of personal and social purification. Believers consistently purify their wealth, morals, and society, understanding that success is tied to inner growth and fulfilling the rights of others.</p>
          </Page>

          <Page n={40}>
            <Ar>... وَالَّذِينَ هُمْ لِفُرُوجِهِمْ حَافِظُونَ</Ar>
            <p>5–7. Who guard their private parts—except with their spouses or those their right hands possess... but whoever seeks beyond that are transgressors.</p>
            <p>Believers are modest, avoiding all unlawful sexual acts. Lawful relations are only within marriage or with slave women (in the context of that era). This verse clarifies that Islam does not condemn sexual desire itself but prohibits seeking its fulfillment outside permissible means. It also implicitly refutes <em>mut'ah</em> (temporary marriage) by affirming lawful boundaries.</p>
            <Ar>وَالَّذِينَ هُمْ لِأَمَانَاتِهِمْ وَعَهْدِهِمْ رَاعُونَ</Ar>
            <p>8. Who honor their trusts and covenants.</p>
            <p><em>Amanat</em> includes all trusts—divine, societal, or personal. <em>'Ahd</em> covers all commitments and promises. Fulfilling them is a mark of faith. The Prophet ﷺ stated: one without trustworthiness or promise-keeping lacks true faith and Islam. Breaking promises and trust are signs of hypocrisy.</p>
            <Ar>وَالَّذِينَ هُمْ عَلَىٰ صَلَاتِهِمْ يُحَافِظُونَ</Ar>
            <p>9. Who guard their prayers.</p>
            <p>Beyond just performing prayer (<em>salat</em>), believers are consistent and careful with its timing, requirements, and presence of heart. They don't rush it or treat it as a burden but perform it with full awareness, humility, and sincerity.</p>
            <Ar>... أَوْلَٰئِكَ هُمُ الْوَارِثُونَ ... الَّذِينَ يَرِثُونَ الْفِرْدَوْسَ</Ar>
            <p>10–11. Such are the inheritors of Paradise (Al-Firdaus), where they will abide forever.</p>
            <p>These traits define the people of Paradise. Al-Firdaus refers to the highest gardens of bliss, rich in beauty and spiritual reward. Their inheritance is not worldly success but eternal, rooted in faith and action.</p>
            <p><strong>Summary of the Passage:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>These traits are universal, not bound by race or nationality.</li>
              <li>Success comes from sincere faith, moral excellence, and obedience.</li>
              <li>True success includes both worldly righteousness and eternal reward.</li>
              <li>These virtues are a living proof of the truth of the Prophet's message, as his followers embody this transformation.</li>
            </ul>
          </Page>

          <Page n={41}>
            <h3 className="display text-2xl mt-8 mb-3">Day - 6</h3>
            <p>Topic: Lessons from Surah Kahf</p>
            <figure className="my-6"><img src={imgKahf} alt="Four lessons from the stories of Surah Kahf infographic" className="w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
            <p><strong>Story - 01:</strong></p>
            <p>The first story that is mentioned in the Surah is the story of the men of cave. They were the people who were believers and lived in a country of non-believers. Thus, when they noticed that people will threat their lives because of the faith, they leave the city and go to a cave for the sake of Allah and their faith. Thus, there Allah Almighty bestowed sleep over them and when they woke up from their sleep, by that time all the people of their city had become believers. Thus, this story shows that when a person puts his or her belief in Allah Almighty, He always comes to their rescue and helps them in easing their difficulties.</p>
            <p><strong>Lesson</strong> – The lesson to learn from this story is that Allah Almighty puts the faith of a person to trial. When Allah Almighty puts the faith to trial and when a believer is steadfast in his or her faith, then Allah assists them in ways that are beyond comprehension. Moreover, the story also gives the lesson that a Muslim must always remain in the company of people who are good and righteous. The men of cave were all righteous, thus, their being together is one of the factors that attracted the mercy and assistance of Allah Almighty. Thus, a Muslim should be steadfast in his or her faith and remain in the company of good people, as is mentioned in Quran:</p>
          </Page>

          <Page n={42}>
            <Ar>وَأَصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُم بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ وَلَا تَعْدُ عَيْنَاكَ عَنْهُمْ تُرِيدُ زِينَةَ الْحَيَاةِ الدُّنْيَا وَلَا تُطِعْ مَنْ أَغْفَلْنَا قَلْبَهُ عَن ذِكْرِنَا وَاتَّبَعَ هَوَاهُ وَكَانَ أَمْرُهُ فُرُطًا</Ar>
            <p>"And keep yourself patient [by being] with those who call upon their Lord in the morning and the evening, seeking His countenance. And let not your eyes pass beyond them, desiring adornments of the worldly life, and do not obey one whose heart We have made heedless of Our remembrance and who follows his desire and whose affair is ever [in] neglect." (18:28)</p>
            <p><strong>Story - 02:</strong></p>
            <p>The second story in the Surah is a person who was the owner of two gardens and was wealthy and rich in every regard. However, his wealth lead him astray and he started doubting his faith, as a result of which Allah Almighty deprived him of all the worldly artifice and bounties, which made him realize the transients nature of the things of this world but by then it was too late for him.</p>
            <p><strong>Lesson</strong> – From this story also a Muslim can learn two lessons. The first lesson is that all the wealth is also a test from Allah Almighty. Therefore, to those whom He grants, He is actually testing them whether they will be grateful to Him or not. Secondly, a Muslim must also learn the lesson that the things of this world are all temporary and transient, therefore, when they are available one must thank Allah and spend on the ones who don't have these worldly pleasures available to them. In Quran, Allah Almighty perfectly explains the condition of the worldly things:</p>
            <Ar>وَأَضْرِبْ لَهُم مَّثَلَ الْحَيَاةِ الدُّنْيَا كَمَاءٍ أَنزَلْنَاهُ مِنَ السَّمَاءِ فَاخْتَلَطَ بِهِ نَبَاتُ الْأَرْضِ فَأَصْبَحَ هَشِيمًا تَذْرُوهُ الرِّيَاحُ وَكَانَ اللَّهُ عَلَىٰ كُلِّ شَيْءٍ مُّقْتَدِرًا</Ar>
            <p>"And present to them the example of the life of this world, [its being] like rain which We send down from the sky, and the vegetation of the earth mingles with it and [then] it becomes dry remnants, scattered by the winds. And Allah is ever, over all things, Perfect in Ability." (18:45)</p>
            <p><strong>Story - 03:</strong></p>
            <p>The third story mentioned in Surah Kahaf is of Hazrat Musa (AS) and Hazrat Khizar (AS). When Hazrat Musa (AS) thought that no one in this world had more knowledge of things than him, then Allah Almighty sent him to meet Hazrat Khizr, who throughout the story proved that he knew more than Musa (AS).</p>
          </Page>

          <Page n={43}>
            <p>Lesson – The lesson to be learnt from this story is that knowledge is not something, which one should be proud of, rather, having knowledge of things should teach humility to a person and one should know that there is always someone who is more knowledgeable and has a better understanding of things than one's own self.</p>
            <p><strong>Story - 04:</strong></p>
            <p>The fourth story that Allah Almighty mentions in Quran in this particular Surah is the story of great king Dhul-Qarnayn who travelled all across the world to help the people who were in need and spread good wherever he went. He was the one who provided relief to people from the menace of Gag Magog.</p>
            <p><strong>Lesson</strong> – The lesson to be learnt from this story is that power is also a gift from Allah and to those whom He gives power; He tests them by doing so. Therefore, those who have power over and compared to others should use this power to do good and make the lives of other easier and fight evil as well.</p>
            <h4 className="font-display text-xl mt-6 mb-2">Summary</h4>
            <figure className="my-6"><img src={imgKahfSummary} alt="Surah Kahaf summary chart showing stories, lessons, and boats of success" className="w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-[hsl(var(--hairline))]">
                <thead className="bg-secondary"><tr><th className="px-4 py-3 border-b border-[hsl(var(--hairline))]">Category</th><th className="px-4 py-3 border-b border-[hsl(var(--hairline))]">Content</th></tr></thead>
                <tbody>
                  <tr className="border-b border-[hsl(var(--hairline))]"><td className="px-4 py-3"><strong>Stories &amp; Lessons</strong></td><td className="px-4 py-3"><strong>4</strong></td></tr>
                  <tr className="border-b border-[hsl(var(--hairline))]"><td className="px-4 py-3"><strong>Stories</strong></td><td className="px-4 py-3">• The people of Cave<br/>• The Owner of two gardens<br/>• Hazrat Moosa &amp; Khizar<br/>• Dhul-Qarnayn</td></tr>
                  <tr className="border-b border-[hsl(var(--hairline))]"><td className="px-4 py-3"><strong>Lessons</strong></td><td className="px-4 py-3">• Trial of Faith<br/>• Trial of wealth<br/>• Trial of knowledge<br/>• Trial of authority</td></tr>
                  <tr className="border-b border-[hsl(var(--hairline))]"><td className="px-4 py-3"><strong>Boats of Success</strong></td><td className="px-4 py-3">• Know the reality of Life<br/>• Good Companions<br/>• Calling to Allah<br/>• Humility<br/>• Sincerity<br/>• Prepare for Hereafter</td></tr>
                </tbody>
              </table>
            </div>
          </Page>
        </div>
      </section>

      {/* CHAPTER 5 */}
      <section id="ch5" className="py-20 bg-[hsl(var(--surface))]">
        <div className="container-prose prose-body">
          <ChapterHeader num="5" title="Case Studies" />

          <Page n={44}>
            <p><strong>Topic 1 - Social Media &amp; Youth</strong></p>
            <p className="mt-4 underline">Case Study 1: Privacy vs. Exposure</p>
            <p><strong>Scenario:</strong></p>
            <p>Azzam is a social media fanatic. He uses all apps, from Snapchat to Instagram, and posts over 4 to 5 stories daily about his lifestyle. His friend Jabbar raises concerns about the amount of data collected by these platforms, stating that companies and even governments use this data for tracking and advertising. Azzam responds, "If I have nothing to hide, then why should I be concerned about privacy?"</p>
            <p><strong>Discussion Questions:</strong></p>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Do you find an issue with Azzam's lifestyle?</li>
              <li>What would you do if you encountered a person like Azzam in your organisation or friend circle?</li>
              <li>How do you refute Azzam's statement, "If I have nothing to hide, then why should I be concerned about privacy?"</li>
            </ol>
            <p className="mt-4 underline">Case Study 2: Dependency on Social Media</p>
            <p><strong>Scenario:</strong></p>
            <p>Rija, a student, has been using Instagram for two years and averages over 3 hours of daily screen time. As exams approach, her parents ask her to give up her phone for 20 days. Rija refuses, saying she needs WhatsApp for study material and that it's impossible to function today without social media.</p>
            <p><strong>Discussion Questions:</strong></p>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Roti, Kapda, Makan... and now Education and Healthcare were added. Should social media be added to this list?</li>
              <li>Is it possible to have a social life or build meaningful relationships without social media today?</li>
              <li>Can you imagine your life without social media? If yes, how is it different? If not, then why?</li>
            </ol>
          </Page>

          <Page n={45}>
            <h4 className="font-display text-xl mt-4 mb-2">Case Study 3: Information vs. Mental Health</h4>
            <h5 className="font-display text-lg mt-2 mb-1">Scenario:</h5>
            <p>Ravish, a graduate student, stays updated on current affairs through social media. He believes it's the new 'One Click Information Hub'. His friend Dinesh disagrees, saying social media is damaging reading habits and mental health, and that it contributes to anxiety, ADHD, and depression.</p>
            <h5 className="font-display text-lg mt-2 mb-1">Discussion Questions:</h5>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Are you with Ravish or Dinesh? Explain your reasoning.</li>
              <li>In this era of technology, is ignorance a choice?</li>
              <li>Has social media affected your mental health or that of someone you know?</li>
              <li>Can a person be well-informed without using social media?</li>
            </ol>
            <h4 className="font-display text-xl mt-6 mb-2">Case Study 4: Image vs. Reality</h4>
            <h5 className="font-display text-lg mt-2 mb-1">Scenario:</h5>
            <p>Zunik is a billionaire with over 2 million followers. His Instagram is filled with images of abs, yachts, and luxury. He posts over 30 stories a day. When his friend John calls him a narcissist and claims his profile is fake, Zunik is annoyed.</p>
            <h5 className="font-display text-lg mt-2 mb-1">Discussion Questions:</h5>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Is self-image and self-portraiture on social media a new form of Takabbur (arrogance)?</li>
              <li>Do you ever feel jealousy or inadequacy when seeing others' social media profiles?</li>
              <li>Do you agree with the phrase, "Jo dikhta hai, wohi bikta hai" (Only what is seen, sells)?</li>
              <li>What influences your decision to post something on social media?</li>
            </ol>
          </Page>

          <Page n={46}>
            <p className="bg-accent/40 inline-block px-2 py-1 font-semibold">Topic 2 - Dawah Interfaith &amp; Intra-faith Dialogue Scenarios</p>
            <p className="mt-4 underline">Case Study 1: Dealing with an Atheist</p>
            <p><strong>Scenario:</strong></p>
            <p>After attending a lecture on the concept of worship, where the professor explains prayer as a means of spiritual relaxation and self-growth, you find yourself in a discussion with a friend who identifies as an atheist. He questions the very idea of God and doesn't find the concept meaningful. You wish to explain the Islamic worldview without sounding harsh or disrespectful.</p>
            <p><strong>Common Questions an Atheist May Ask:</strong></p>
            <ol className="list-decimal pl-6 space-y-1">
              <li>What evidence is there for the existence of God?</li>
              <li>How do you know the Quran is the word of Allah and not written by humans?</li>
              <li>If everything is predestined by Allah, how can humans be accountable for their actions?</li>
            </ol>
            <p><strong>Discussion Points:</strong></p>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Use logical reasoning and examples from nature, the universe, and human consciousness.</li>
              <li>Emphasize the Quran's literary and scientific uniqueness.</li>
              <li>Clarify the concept of Qadr (destiny) with human free will and responsibility.</li>
            </ol>
            <p className="mt-4 underline">Case Study 2: Dealing with a Hindu Friend</p>
            <p><strong>Scenario:</strong></p>
            <p>You and your Hindu classmate meet on the first day of college and gradually become friends. During a lunch break near a masjid, you go to pray while he waits. Upon your return, he asks about the obligation of praying five times a day and the reason why charity (Zakah) is made compulsory in Islam.</p>
            <p><strong>Common Questions a Hindu Friend May Ask:</strong></p>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Why is it necessary to pray five times a day? On what basis?</li>
              <li>Why is charity made compulsory in Islam when it could be voluntary?</li>
            </ol>
            <p><strong>Discussion Points:</strong></p>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Explain prayer as discipline, remembrance of God, and spiritual purification.</li>
              <li>Describe Zakah as a system to uplift society, ensure social justice, and purify wealth.</li>
              <li>Maintain respect and avoid comparing religions directly.</li>
            </ol>
          </Page>

          <Page n={47}>
            <h4 className="font-display text-xl mt-4 mb-2">Case Study 3: Dealing with a Christian Friend</h4>
            <h5 className="font-display text-lg mt-2 mb-1">Scenario:</h5>
            <p>XYZ and his Christian friend ABC are students at a prestigious institute. Over a coffee break, they engage in a respectful interfaith conversation. XYZ shares that Islam is not a new religion from the Prophet Muhammad (PBUH) but the continuation of the same message from Adam (AS), with finality in the Quran. ABC becomes more curious.</p>
            <h5 className="font-display text-lg mt-2 mb-1">Common Questions a Christian Friend May Ask:</h5>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Why don't Muslims follow the Bible completely if it was revealed to Jesus (Isa AS)?</li>
              <li>What is the core belief of Islam?</li>
            </ol>
            <h5 className="font-display text-lg mt-2 mb-1">Discussion Points:</h5>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Highlight the belief in all previous prophets and scriptures, but explain how previous scriptures were altered over time.</li>
              <li>Introduce Tawheed (Oneness of God), Prophethood, and the Afterlife as the core pillars.</li>
              <li>Show common ground while emphasizing finality of the Quran.</li>
            </ol>
            <h4 className="font-display text-xl mt-6 mb-2">Case Study 4: Dealing with a Muslim Peer</h4>
            <h5 className="font-display text-lg mt-2 mb-1">Scenario:</h5>
            <p>On a secular campus, you meet a group of Muslim students who are not practicing. They invite you to their circle, but you politely decline, fearing it may impact your own practice. Another classmate later confronts you, saying you missed a chance to influence them positively and change their lives.</p>
            <h5 className="font-display text-lg mt-2 mb-1">Common Questions a Muslim Friend May Ask:</h5>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Was it right to refuse the invitation of that group?</li>
              <li>If a non-Muslim questioned your refusal and judgment of fellow Muslims, how would you respond?</li>
            </ol>
            <h5 className="font-display text-lg mt-2 mb-1">Discussion Points:</h5>
            <ol className="list-decimal pl-6 space-y-1">
              <li>Emphasize the importance of protecting one's Imaan while maintaining respectful ties.</li>
              <li>Reflect on the balance between self-preservation and gentle dawah.</li>
              <li>Highlight that dawah is a process and must be done with wisdom and sincerity.</li>
            </ol>
          </Page>
        </div>
      </section>

      {/* CHAPTER 6 */}
      <section id="ch6" className="py-20">
        <div className="container-prose prose-body">
          <ChapterHeader num="6" title="Drama, Skit & Reels" />

          <Page n={48}>
            <h3 className="display text-2xl mt-4 mb-3">I. Purpose of Drama in Campus</h3>
            <p>Drama and skits are powerful tools to express values, address social issues, and inspire action. When used well, they can educate, emotionally move, and motivate audiences to think deeply about important topics such as faith, justice, and moral conduct.</p>

            <h3 className="display text-2xl mt-6 mb-3">II. Choosing the Right Topic</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Choose a topic that is relevant to youth and aligns with the goals of the camp.</li>
              <li>It should offer space for emotional depth, a message, and some light creative elements.</li>
              <li>The topic should ideally involve conflict-resolution, moral clarity, or social insight.</li>
              <li>Examples of Topics:
                <ul className="list-[circle] pl-6 mt-1 space-y-1">
                  <li>A friend questioning Deen</li>
                  <li>Injustice on campus</li>
                  <li>Dawah to non-Muslims</li>
                  <li>Addiction to digital content</li>
                  <li>Brainstorming &amp; Story Development</li>
                </ul>
              </li>
            </ul>

            <h4 className="font-display text-xl mt-6 mb-2">1. Group Brainstorming</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Form a circle and let everyone share their ideas.</li>
              <li>Ask questions like: What's the message? What emotions do we want to show? Who is the target audience?</li>
            </ul>
            <h4 className="font-display text-xl mt-6 mb-2">2. Develop the Core Message</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>What do you want your audience to feel or think after watching this performance?</li>
              <li>Every scene and character should reinforce this central idea.</li>
            </ul>
            <h4 className="font-display text-xl mt-6 mb-2">3. Building the Story Arc</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Beginning: Introduce the setting and characters.</li>
              <li>Conflict: Present the challenge or dilemma.</li>
              <li>Climax: The most intense moment — confrontation, decision.</li>
              <li>Resolution: The moral or outcome — ideally with a hopeful or instructive end.</li>
            </ul>
            <h4 className="font-display text-xl mt-6 mb-2">4. Character Creation</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Each character should have a clear role, personality, and goal.</li>
              <li>Avoid making characters overly perfect or evil — aim for relatable human struggles.</li>
            </ul>
          </Page>

          <Page n={49}>
            <h3 className="display text-2xl mt-4 mb-3">III. Writing the Script</h3>
            <p><strong>Script Format:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Clearly label scenes, dialogue, and stage directions.</li>
              <li>Keep dialogue natural and age-appropriate.</li>
              <li>Avoid long monologues unless necessary.</li>
              <li>Use short, impactful lines.</li>
              <li>Include humor, suspense, or emotion where relevant.</li>
              <li>End scenes with clarity — what should the audience take away?</li>
              <li>Sample Snippet:</li>
            </ul>
            <div className="card-soft my-4 font-mono text-sm">
              <p>Scene 2: Campus Bench</p>
              <p className="mt-2">Ali: (sits with phone, scrolling) I don't know, man. Faith feels like a phase we've outgrown.</p>
              <p className="mt-2">Hamza: Or maybe it's the phase we never really understood. Want to talk?</p>
            </div>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Rehearsals
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>Divide the script into scenes and rehearse them separately before doing full runs.</li>
                  <li>Assign one team member as the director.</li>
                </ul>
              </li>
              <li>Stage Planning
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>Define entry and exit points.</li>
                  <li>Keep props simple and symbolic.</li>
                  <li>Practice scene transitions smoothly.</li>
                </ul>
              </li>
              <li>Props and Costumes
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>Use minimal yet meaningful props.</li>
                  <li>Costumes can be basic, just enough to show character identity.</li>
                </ul>
              </li>
              <li>Timing
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>Target 7–10 minutes for a full skit.</li>
                  <li>Avoid dragging scenes — every minute should add value.</li>
                </ul>
              </li>
            </ol>
            <h3 className="display text-2xl mt-6 mb-3">IV. Acting Techniques &amp; Engagement</h3>
            <p><strong>1. Acting Skills</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Voice modulation: Adjust pitch and tone to match emotion.</li>
              <li>Facial expressions: Practice in front of a mirror.</li>
              <li>Body language: Use gestures, posture, and movement to show character.</li>
            </ul>
          </Page>

          <Page n={50}>
            <h4 className="font-display text-xl mt-4 mb-2">2. Emotions</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Don't overact; stay believable.</li>
              <li>Use pauses, eye contact, and volume strategically.</li>
            </ul>
            <h4 className="font-display text-xl mt-6 mb-2">3. Making It Engaging</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Open with a strong hook (dialogue or visual).</li>
              <li>End with an emotionally powerful or thought-provoking line.</li>
              <li>Use background nasheeds or sound effects if possible.</li>
            </ul>
            <h4 className="font-display text-xl mt-6 mb-2">4. Audience Impact</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Think from the audience's perspective: What would move them?</li>
              <li>Leave them with a question or a call to action.</li>
            </ul>
            <p className="mt-4"><strong>V. Closing:</strong></p>
            <p>Drama is not just performance — it's purposeful storytelling. Put your heart into it, and let your message shine through.</p>
          </Page>
        </div>
      </section>

      {/* CHAPTER 7 - DUAS */}
      <section id="ch7" className="py-20 bg-[hsl(var(--surface))]">
        <div className="container-prose prose-body">
          <ChapterHeader num="7" title="Dua'en" />

          {[
            { p: 51, n: 1, t: "Upon Going to sleep", ar: "اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا", tl: "Allah humma bis-mika aamu'tu wa aah'ya", tr: "O Allah, In Your Name, I die and I live" },
            { p: 51, n: 2, t: "Wake up from sleep", ar: "الحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُور", tl: "Alhamdu lillahil-lathee ahyana ba'da ma amatana wa-ilayhin-nushoor", tr: "All praise be to Allah, who gave us life after killing us (sleep is a form of death) and to Him will we be raised and returned" },
            { p: 51, n: 3, t: "Entering the Toilet", ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبْثِ وَالْخَبَائِثِ", tl: "Bismil-lah-allahumma innee aa'oozuu bika minal-khubthi wal-khaba-ith", tr: "In the name of Allah, O Allah. I seek refuge in You from the male female evil and Jinn's" },
            { p: 51, n: 4, t: "Leaving the Toilet", ar: "غُفْرَانَكَ. الْحَمْدُ لِلَّهِ الَّذِي أَذْهَبَ عَنِّي الْأَذَى وَعَافَانِي", tl: "Ghufranak, alhamdu lillah-hil lazee-aaz haba annil-aaza wa'aafani", tr: "O Allah, I seek forgiveness and pardon from You, All Praise be to Allah, who removed the difficulty from me and gave me ease (relief)" },
            { p: 52, n: 5, t: "Start of Wudu", ar: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", tl: "Bismilla hir-rahma nir-Raheem", tr: "I begin in the name of Allah, who is the Most Merciful, Most Gracious" },
            { p: 52, n: 6, t: "Completion of Wudu", ar: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ. اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ المُتَطَهِّرِينَ", tl: "Ashhadu al la ilaha illal-lahu wahdahu la shareeka lah, wa-ashhadu anna Muhammadan aab-duhu warasooluh; Allāhummaj`alnī minat-tawwābīna waj`alnī minal-mutaṭahhirīn.", tr: "I testify that there is no one worthy of worship besides Allah. He is all by Himself and has no partner and I testify that Muhammad is Allah's Rasul (Messenger); O Allah, make me among those who turn to You in repentance, and make me among those who are purified." },
            { p: 52, n: 7, t: "Entering the Mosque", ar: "بِسْمِ اللهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", tl: "Bismil-lah, wassalatu wassalamu ala rasoolil-lah, allahummaf tah-lee aab-wa ba rahmatik.", tr: "In the Name of Allah, and peace and blessings be upon the Messenger of Allah, O Allah, open the doors of mercy" },
            { p: 52, n: 8, t: "Leaving the Mosque", ar: "بِسْمِ اللهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", tl: "Bismil-lah – wassalatu wassalamu ala rasoolil-lah, allahumma innee as-aluka min fadlik", tr: "In the Name of Allah, and peace and blessings be upon the Messenger of Allah. O Allah, I ask for Your favor, O Allah, protect me Satan." },
            { p: 53, n: 9, t: "Before the Meals", ar: "بِسْمِ اللهِ", tl: "Bismil-lah", tr: "In the name of Allah" },
            { p: 53, n: 10, t: "Forgetting to recite Bismillah", ar: "بِسْمِ اللهِ فِي أَوَّلِهِ وَآخِرِهِ", tl: "Bismil-lahi fee awwalihi wa-akhirih", tr: "In the name of Allah in the beginning and end" },
            { p: 53, n: 11, t: "After Meals", ar: "ٱلْحَمْدُ لِلَّهِ ٱلَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ", tl: "Alḥamdu lillāhi alladhī aṭʿamanā wa saqānā wa jaʿalanā muslimīn", tr: "All praise is due to Allah, who has fed us, given us drink, and made us Muslims." },
            { p: 53, n: 12, t: "Ayatul Kursi", ar: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ", tl: "Allāhu lā ilāha illā huwa 'l-Ḥayyul-Qayyūm. lā ta'khudhuhu sinatun wa lā nawm. lahu mā fis-samāwāti wa mā fil-ardh. man dhal-ladhī yashfa`u `indahu illā bi'idhnih. ya`lamu mā bayna 'aydīhim wa mā khalfahum. wa lā yuḥītūna bishay'im-min `ilmihi illā bimā shā'a. wasi`a kursiyyuhus-samāwāti wal-ardh. wa lā ya'ūduhu hifẓuhumā. wa huwal-`Aliyyu 'l-`Aẓīm.", tr: "Allah! There is none worthy of worship but He, the Ever-Living, the One Who sustains and protects all that exists. Neither slumber nor sleep overtakes Him. To Him belongs whatever is in the heavens and whatever is on the earth. Who is he that can intercede with Him except with His Permission? He knows what happens to them in this world, and what will happen to them in the Hereafter. And they will never compass anything of His Knowledge except that which He wills. His Throne extends over the heavens and the earth, and He feels no fatigue in guarding and preserving them. And He is the Most High, the Most Great. (Recite in Arabic after each prayer.)" },
            { p: 54, n: 13, t: "Leaving Home", ar: "بِسْمِ اللهِ، تَوَكَّلْتُ عَلَى اللهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ", tl: "Bismil-lah, tawakkaltu alal-lah, wala hawla wala quwwata illa billah", tr: "I depart with Allah's name, relying on Him. It is Allah who saves us from sins with His guidance (the ability to do so)" },
            { p: 54, n: 14, t: "Entering Home", ar: "بِسْمِ اللهِ وَلَجْنَا، وَبِسْمِ اللهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا", tl: "Bismil-lahi walajna, wabismil-lahi kharajna, wa'ala rabbina tawakkalna", tr: "In the Name of Allah we enter, in the Name of Allah we leave, & upon our Lord we depend [then say As-Salaamu 'Alaykum to those present]" },
            { p: 54, n: 15, t: "On Journey", ar: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ", tl: "Subha-nal-lazi sakh-kha ralana haza wama kunna lahu mukhri-nee-na wa-inna ila rabbina lamun-qaliboon", tr: "Allah is pure, He has given control and without His power we would not have any control. Without doubt we are to return to him" },
            { p: 55, n: 16, t: "When Sneezing", ar: "الْحَمْدُ لِلَّهِ", tl: "Alhamdu lillah", tr: "All praise is for Allah" },
            { p: 55, n: 17, t: "Hearing someone sneeze", ar: "يَرْحَمُكَ اللَّهُ", tl: "Yaarha-muk-Allah", tr: "May Allah have mercy on you" },
            { p: 55, n: 18, t: "Sneezers replies back", ar: "يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ", tl: "Yahdeekumul-lahu wayuslihu balakum", tr: "May Allah guide you and rectify your condition" },
            { p: 55, n: 19, t: "Adhaan", ar: "حَيَّ عَلَى الصَّلَاةِ ، حَيَّ عَلَى الْفَلَاحِ — Reply: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", tl: "Hayya 'alas-Salaah; Hayya 'alal-Falaah → Laa hawla wa laa quwwata 'illaa billaah", tr: "For Adhaan: Repeat what the Mu'aththin says, except when he says 'Hayya 'alas-Salah' and 'Hayya 'alal-Falah' — here you should say: 'There is no power and no strength except with Allah.'" },
            { p: 56, n: null, t: "Dua After Adhaan", ar: "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ، إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ", tl: "Allahumma rabba hathihid-da'watit-tammah, wassalatil-qa-imah, ati Muhammadan alwaseelata wal-fadeelah, wab-aas-hu maqaman mahmoodan, al-la-zee wa'aad-tah, innaka la tukhliful-mee'ad", tr: "O Allah, the Lord of this total call (invitation, proclamation) and the Lord of the Salat to begin, grant Muhammad 'intercession' (a status) and grant him superiority and let him reach Mooqame Mahmood which You have promised, for definitely You do not go back on Your promises" },
            { p: 56, n: 20, t: "One in Distress", ar: "لَا إِلَٰهَ إِلَّا أَنْتَ، سُبْحَانَكَ، إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", tl: "La Illaha Illa Anta Subhanaka Inni Kuntu Minz zalmin", tr: "No one has the right to be worshipped except you. How perfect you are, verily I was among the wrong-doers" },
            { p: 56, n: 21, t: "Leaving all affair to Allah", ar: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", tl: "HasbunAllahu wa ni`mal wakil", tr: "Allah is sufficient for us, and how fine a trustee (He is)" },
          ].map(d => (
            <Page key={`${d.p}-${d.n}-${d.t}`} n={d.p}>
              <div className="card-soft my-4 space-y-2">
                <h4 className="font-display text-xl">{d.n !== null ? `Dua ${d.n}: ` : ""}{d.t}</h4>
                <Ar>{d.ar}</Ar>
                <Translit>{d.tl}</Translit>
                <Trans>{d.tr}</Trans>
              </div>
            </Page>
          ))}

          <Page n={56}>
            <div className="card-soft my-4">
              <h4 className="font-display text-xl mb-2">Dua 22: Du'a for Janaza</h4>
              <p>Salat Al Janaza for Male &amp; Female</p>
              <p className="mt-3"><strong>1st Takbir</strong> — Say <span className="arabic">اللهُ أَكْبَر</span> and fold hands</p>
              <p className="mt-2"><em>Opinion 1:</em></p>
              <Ar>سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ</Ar>
              <p><em>Opinion 2:</em></p>
              <Ar>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Ar>
              <p>Recite Surah Al-Fatiha:</p>
              <Ar>الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ……</Ar>
              <p>Followed by a short Surah or some ayas</p>
              <p className="mt-3"><strong>2nd Takbir</strong> — Say <span className="arabic">اللهُ أَكْبَر</span> without raising hands</p>
              <p><em>Opinion 1 &amp; 2:</em> Recite (Durood-e-Ibrahim)</p>
              <Ar>اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ</Ar>
              <p className="mt-3"><strong>3rd Takbir</strong> — Say <span className="arabic">اللهُ أَكْبَر</span> without raising hands</p>
              <p><em>Opinion 1:</em></p>
              <Ar>اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَصَغِيرِنَا وَكَبِيرِنَا وَذَكَرِنَا وَأُنْثَانَا</Ar>
              <Ar>اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ</Ar>
              <Ar>اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهُ، وَلَا تُضِلَّنَا بَعْدَهُ</Ar>
              <p>Dua for Boy and Dua for Girl (Opinion 1):</p>
              <Ar>اللَّهُمَّ اجْعَلْهُ لَنَا فَرَطًا وَذُخْرًا وَأَجْرًا</Ar>
            </div>
          </Page>

          <Page n={58}>
            <div className="card-soft my-4">
              <p><strong>4th Takbir</strong> — Say <span className="arabic">اللهُ أَكْبَر</span> without raising hands and conclude with salam</p>
              <p><em>Opinion 1 &amp; 2 (Right &amp; Left):</em></p>
              <Ar>السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ</Ar>
              <Translit>Allahummagh-fir lihayyina wamayyitina washahidina, wagha-ibina, wasagheerina wakabeerina, wathakarina wa-oong-saana. Allahumma man ahyaytahu minna fa-ahyihi alal-islam, waman tawaffaytahu minna fatawaffahu alal-eeman, allahumma la tahrimna ajrah, wala tudillana ba'dah</Translit>
              <Trans>O Allah, forgive our living and our dead, those present and those absent, our young and our old, our males and our females. O Allah, whom amongst us You keep alive, then let such a life be upon Islam, and whom amongst us You take unto Yourself, then let such a death be upon faith. O Allah, do not deprive us of his reward and do not let us stray after him</Trans>
            </div>
            <div className="card-soft my-4 space-y-2">
              <h4 className="font-display text-xl">Dua 23: Protection from Hellfire</h4>
              <Ar>اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ</Ar>
              <Translit>Allah humma aa jirnee minan naar</Translit>
              <Trans>O Allah, save me from the fire</Trans>
              <p className="text-sm text-muted-foreground">Note: It is Mustahab for the believer to ask Allah for Paradise and to seek protection from Hell fire without any particular prayer, or at any particular time.</p>
            </div>
            <div className="card-soft my-4 space-y-2">
              <h4 className="font-display text-xl">Dua 24: Fear of shirk</h4>
              <Ar>اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ شَيْئًا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ</Ar>
              <Translit>Allahumma innee a'oozu bika an ushrika bika shay-an a'alam, wa-astaghfiruka limaa laa a'alam</Translit>
              <Trans>O Allah we seek refuge in You from associating anything with You knowingly, and we seek Your forgiveness for what we do unknowingly</Trans>
            </div>
          </Page>

          {[
            { p: 59, n: 25, t: "Du'a for the Parents", ar: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ — رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", tl: "Rabbighfir lii wali-waalidayya walilmum-iniina yauma yaquumul hisaab (Also recite) Rabbirhamhumaa kamaa rabbayaani sag-hiiraa", tr: "Our Lord! Forgive me and my parents, and (all) the believers on the Day when the reckoning will be established (Also recite) My Lord! Have mercy on them both as they did care for me when I was young" },
            { p: 59, n: 26, t: "When visiting sick", ar: "لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ", tl: "Laa ba'sa, tahoorun 'inshaa'Allaah", tr: "Do not worry, it will be a purification (for you) Allah willing" },
            { p: 59, n: 27, t: "For good health [Recite 7 times]", ar: "أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَكَ", tl: "As'alullaahal'Adheema, Rabbal-'Arshil-'Adheemi, aan yashfiyaka", tr: "I ask Almighty Allah, Lord of the Magnificent Throne, to make you well." },
            { p: 59, n: 28, t: "Cure of any illness", ar: "أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، وَاشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا", tl: "Azhibil-bah-saa rabban-naasi waasfi aan-tash-shafee la shifa-aah illah shifa-wooka shifa-woon laa you-gaa dee-ru sha-qaa-maa", tr: "O Lord of the people, remove this pain and cure it, you are the one who cures and there is no one besides You who can cure, grant such a cure that no illness remains" },
            { p: 60, n: 29, t: "Visiting the graves", ar: "السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَلَاحِقُونَ، نَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ", tl: "As-salaamu 'alaykum ahl-ad-diyaari mi-nal-mu'mineena wal-muslimeena, wa in-naa in shaa'-allaahu la-laaḥiqoona, nas'al-ullaaha lanaa wa-lakumul-'aafiyah", tr: "Peace be upon you, people of this abode, from among the believers and those who are Muslims, and we, by the Will of Allah, shall be joining you. I ask Allah to grant us and you strength" },
            { p: 60, n: 30, t: "Difficult affairs [i.e. Exams, Test]", ar: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا", tl: "Allahumma la sahla illa ma ja'altahu sahla, wa 'anta taj-alul hazna idha shi'ta sahla", tr: "O Allah! There is nothing easy except what You make easy, and You make the difficult easy if it be Your Will." },
          ].map(d => (
            <Page key={`${d.p}-${d.n}`} n={d.p}>
              <div className="card-soft my-4 space-y-2">
                <h4 className="font-display text-xl">Dua {d.n}: {d.t}</h4>
                <Ar>{d.ar}</Ar>
                <Translit>{d.tl}</Translit>
                <Trans>{d.tr}</Trans>
              </div>
            </Page>
          ))}

          <Page n={60}>
            <div className="card-soft my-4">
              <p><strong>Extras:</strong></p>
              <ul className="list-disc pl-6">
                <li>Dua-e-Qunoot</li>
                <li>Dua-e-Ishtikara</li>
                <li>Dua-e-Magfirah</li>
              </ul>
            </div>
          </Page>
        </div>
      </section>

      {/* CHAPTER 8 */}
      <section id="ch8" className="py-20">
        <div className="container-prose prose-body">
          <ChapterHeader num="8" title="Puzzles · Quiz" />

          <Page n={61}>
            <h3 className="display text-2xl mt-4 mb-3">Puzzles</h3>
            <figure className="my-6"><img src={imgPuzzle1} alt="Puzzle page 1" className="w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
          </Page>
          <Page n={62}>
            <figure className="my-6"><img src={imgPuzzle2} alt="Puzzle page 2" className="w-full rounded-lg border border-[hsl(var(--hairline))]" /></figure>
          </Page>

          <Page n={63}>
            <h3 className="display text-2xl mt-4 mb-3">Quiz - 01</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>What was the first word of the Qur'an which was revealed to Prophet Muhammad (SAW)?</li>
              <li>Through which angel did Allah reveal the Holy Qur'an to Prophet Muhammad (SAW)?</li>
              <li>Give the name of the cave where the Prophet (SAW) used to meditate, and in which it was first made known to him that he had been chosen to be the Messenger of Allah?</li>
              <li>In which month and year was the Qur'an revealed to Prophet Muhammad (SAW)?</li>
              <li>What is the meaning of the Arabic word Qur'an?</li>
              <li>Who was the first person to whom the Prophet (SAW) told of his unusual experience of revelation?</li>
              <li>What was the age of the Prophet Muhammad (SAW) when Allah appointed him to be His Messenger?</li>
              <li>Into how many parts or ajza (singular juz) is the Holy Qur'an divided?</li>
              <li>How many chapters or surahs does the Qur'an contain?</li>
              <li>What is the name of the third Khalifa of Islam who prepared one unified version of reading the Qur'an?</li>
              <li>True or False: There is not a single letter or dot added or left out of the message that the prophet (SAW) received from Allah in the form of the Qur'an.</li>
              <li>Give the name of the longest surah of the Qur'an?</li>
              <li>Give the names of the shortest surahs of the Qur'an which contain only three ayat each?</li>
              <li>Each chapter or surah of the Qur'an contains a number of verses. What are they called in arabic?</li>
              <li>In which language was the Qur'an revealed?</li>
              <li>Over how many years was the Qur'an revealed?</li>
              <li>How many ayat does the Qur'an contain?</li>
              <li>How many surahs of the Qur'an were revealed in Makkah and how many in Madinah?</li>
              <li>Which surah of the Qur'an begins without the words 'Bismillahir Rahmanir Rahim'?</li>
              <li>Give the name of the surah, which was completely revealed for the first time to the prophet (SAW) through Jibra'il (AS) in one sitting, and which is also the opening surah of the Qur'an.</li>
            </ol>
          </Page>

          <Page n={64}>
            <h3 className="display text-2xl mt-4 mb-3">Quiz - 02</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Who was the first Prophet and who was the last Prophet?</li>
              <li>How many Prophets are mentioned by name in the Qur'an in whom we should believe?</li>
              <li>What are the Arabic names given to these other three sacred books:</li>
              <li>The Old Testament of Musa (AS)</li>
              <li>The Psalms of Da'ud (AS)</li>
              <li>The New Testament of Isa (AS)?</li>
              <li>Which Arabic word is used for the words and sayings of the Prophet Muhammad (SAW)?</li>
              <li>Give the names of the five most important Prophets?</li>
              <li>In which year was Prophet Muhammad (SAW) born?</li>
              <li>What were the names of the mother and father of the Prophet Muhammad (SAW)?</li>
              <li>What was the name of the wet-nurse who looked after Prophet Muhammad (SAW) in his early childhood?</li>
              <li>Prophet Muhammad's (SAW) father died before he was born. Who took care of the Prophet (SAW) when he lost his mother at the age of six?</li>
              <li>When Prophet Muhammad (SAW) was about eight or nine years old, he lost his grandfather. Who became his guardian after that?</li>
              <li>To which country did the Prophet (SAW) go for the first time on a trade journey with his uncle?</li>
              <li>In which city of Arabia was Prophet Muhammad (SAW) born?</li>
              <li>What is the name of the Prophet's (SAW) tribe?</li>
              <li>To which clan of this tribe did Prophet Muhammad (SAW) belong?</li>
              <li>What is the other name of Madinah where the Prophet (SAW) migrated to from Makkah?</li>
              <li>Which word is used for the Islamic calendar year, which begins from the date when the Prophet (SAW) and his followers migrated from Makkah to Madinah?</li>
              <li>What is the Arabic word for those people of Madinah who converted to Islam and helped the</li>
              <li>Muhajireen (those who had migrated) from Makkah?</li>
              <li>Which single Arabic word describes the characteristics of the pre-Islamic Arabs and means the Age of Ignorance or the Age of Darkness?</li>
              <li>What is the name given to the cube-shaped first house ever to be established for mankind for the worship of Allah and which is situated in Makkah?</li>
              <li>Who were the first builders of this house?</li>
            </ol>
          </Page>

          <Page n={65}>
            <h3 className="display text-2xl mt-4 mb-3">Quiz - 03</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Who was with the Prophet Ibrahim (AS) and his Egyptian wife Hajra (RA), when they entered the valley of Makkah?</li>
              <li>The Prophet Isma'il (AS) married a girl from the tribe of Jurham. This led to the foundation of which Arab tribe to which the Prophet Muhammad (SAW) belonged?</li>
              <li>Give another Arabic word for Ka'bah which means 'Sacred Sanctuary', whose priests and custodians were the people of Quraysh in the pre-Islamic days.</li>
              <li>What is the name given to the year in which Abraha made an unsuccessful attempt to destroy the</li>
              <li>Ka'bah with his Abyssinian army?</li>
              <li>Which surah of the Qur'an describes the invasion of the Ka'bah by Abraha?</li>
              <li>In the days before Islam, how many idols or statues were worshipped in the Ka'bah?</li>
              <li>Who was the most ruthless, powerful and bitter enemy of Islam in its early days?</li>
              <li>What was the name of the Nestorian monk who first noticed the signs of Prophethood in Muhammad (SAW) when he was only a young boy?</li>
              <li>At what age did the Prophet Muhammad (SAW) marry his first wife Khadijah (RA) who was then about 40 years of age?</li>
              <li>Did the Prophet Muhammad (SAW) marry any other woman while his first wife Khadijah (RA) was alive?</li>
              <li>Who was the first child to embrace Islam?</li>
              <li>Who was the first woman to embrace Islam?</li>
              <li>Who was the first man to embrace Islam?</li>
              <li>What were the names of the two sons of the Prophet Muhammad (SAW) and his first wife Khadijah (RA), both of whom died at a very early age?</li>
              <li>What was the bone of contention between different clans of Quraysh at the time of rebuilding the</li>
              <li>Ka'bah, which was peacefully settled by the Prophet Muhammad (SAW)?</li>
              <li>Dhul-Qadah, Dhul-Hijjah and Muharram are three of the sacred Islamic months. Can you name the fourth sacred Islamic month?</li>
              <li>What is the Arabic word used for the biography of the Prophet Muhammad (SAW)?</li>
            </ol>
          </Page>

          <Page n={66}>
            <h3 className="display text-2xl mt-4 mb-3">Quiz - 04</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Give the name of the Qur'anic surah which is translated as follows: Say, He is Allah, One Allah, the Everlasting, who has not begotten and has not been begotten and no-one is equal to him.</li>
              <li>Who first gave us the name Muslims?</li>
              <li>What was the original name of Makkah which is also mentioned in the Qur'an?</li>
              <li>Name the first mosque which was built in Madinah soon after the Hijrah or migration of the Prophet Muhammad (SAW) and the other Muslims.</li>
              <li>How many years after the first revelation did the Prophet Muhammad (SAW) start preaching Islam publicly?</li>
              <li>Whose entry into Islam in the early stages helped to strengthen it and enable Muslims to perform their salah openly in the Ka'bah for the first time?</li>
              <li>The years following the first revelation, after which the Prophet Muhammad (SAW) became the Prophet of Allah are called…?</li>
              <li>In which year of Prophethood was performing salah five times a day made compulsory?</li>
              <li>What was the most important event in the thirteenth year of Prophethood?</li>
              <li>Which uncle of the Prophet (SAW) embraced Islam in the sixth year of Prophethood and laid down his life for the cause of Islam during the Battle of Uhud?</li>
              <li>With which historical event does the Islamic calendar begin?</li>
              <li>Gregorian calendar months are also called solar months because they are based on the way that the sun moves. What are Islamic Calendar months also called because they depend on the way that moon moves?</li>
              <li>What are the first and last months of the Islamic calendar?</li>
              <li>Which was the most important battle of Islam that took place in the second year of Hijrah and in which the Muslims were victorious?</li>
              <li>When did the Battle of Uhud take place?</li>
              <li>The letters AD after a Christian calendar date stands for Anno Domini which means Year of the Lord (Christ). What do the letters AH stand for after an Islamic calendar date?</li>
              <li>Which surah of the Qur'an contains the orders for Muslims to change their direction of prayer or Qiblah from Jerusalem to Makkah?</li>
              <li>In which month and year were the orders to change the Qiblah received?</li>
              <li>Who first gave the idea for the call to salah or adhan in the first year of Hijrah?</li>
              <li>Who was the first Muadhin or caller of adhan?</li>
            </ol>
          </Page>

          <Page n={67}>
            <h3 className="display text-2xl mt-4 mb-3">Quiz - 05</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>What is the Arabic word for the Unity of Allah?</li>
              <li>There are six articles of faith in Islam: Unity of Allah, Belief in the Angels, Belief in the Holy Books, Belief in the Prophets that Allah sent, Belief in the Day of Judgement and life after death. What is the sixth one?</li>
              <li>There are five basic principles or arkan of Islam, which must be followed: Kalima Tayyiba, Salah (five times daily prayer), Zakat (giving a fixed portion of our wealth to the needy). What are the other two?</li>
              <li>What proportion of the world's population is Muslim?</li>
              <li>In which year was fasting during the month of Ramadan made compulsory?</li>
              <li>What is the alternative to wudu (ablution before salah) if there is no water available or one cannot use water for health reasons?</li>
              <li>What was the date of the conquest of Makkah?</li>
              <li>The deeds and actions of the Prophet (SAW) which all Muslims should try to follow are called what?</li>
              <li>Prophet Muhammad (SAW) and his wife Khadijah (RA) had four daughters. Can you name them?</li>
              <li>During his last Hajj, the Prophet (SAW) delivered his farewell sermon at Uranah Valley of Mount Arafat in 10th Hijrah. How many Muslims were present?</li>
              <li>When and where did the Prophet Muhammad (SAW) die?</li>
              <li>What is the Arabic word used in the Qur'an for the Christians?</li>
              <li>Does the Qur'an say that Isa (AS) was crucified on the cross or not?</li>
              <li>Do Muslims believe that Isa (AS) is the Son of God or that he is the son of Maryam (AS) and a Prophet of Allah?</li>
              <li>Which important event mentioned in the Qur'an occurred one year before the Hijrah?</li>
              <li>What was the name of the Prophet Muhammad's (SAW) youngest son whose mother was the Prophet's (SAW) coptic wife, Maria (RA)?</li>
              <li>At what age does praying five times a day become compulsory for the Muslim child?</li>
              <li>What is the name given to the group of young believers whom Allah saved from evil by sending them to sleep for several years in a protected cave with their dog?</li>
              <li>Which two surahs of the Qur'an are named after insects? Try to give the Arabic names of the surahs as well as the English translation.</li>
              <li>Give the name of an historically important well near Ka'bah.</li>
            </ol>
          </Page>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
