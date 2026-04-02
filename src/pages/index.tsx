import Head from "next/head";
import Link from "next/link";
import { useState } from "react";

import styles from "@/styles/oleq-home.module.css";

const tickerItems = [
  { symbol: "OLEQ", name: "Off Lease Equipment Advisory" },
  { symbol: "CAA", name: "Capital Asset Architects" },
  { symbol: "IRONWV", name: "Specialty Equipment Brokerage" },
  { symbol: "DEAL", name: "Live Deal Room Active" },
  { symbol: "SPEC", name: "Rare Equipment Finder" },
  { symbol: "OLEQ.C", name: "Capital Division" },
  { symbol: "ASST", name: "Asset Advisory Services" },
  { symbol: "LEND", name: "Direct Lending Available" },
] as const;

const services = [
  {
    number: "SVC 01",
    name: "Equipment Advisory",
    description:
      "Strategic guidance on off-lease equipment acquisition, valuation, and disposition. We help buyers and sellers navigate the full lifecycle from lease expiration to remarketing.",
  },
  {
    number: "SVC 02",
    name: "Direct Lending & Finance",
    description:
      "Structured financing solutions for equipment acquisition, from direct lending and sale-leaseback to bridge capital and credit facilities. We connect borrowers with the right lenders.",
  },
  {
    number: "SVC 03",
    name: "Brokerage & Sourcing",
    description:
      "Active buy-side and sell-side brokerage for off-lease, specialty, and hard-to-find equipment across industrial, construction, medical, energy, and transportation sectors.",
  },
  {
    number: "SVC 04",
    name: "Capital Structuring",
    description:
      "Complex transaction structuring for portfolio acquisitions, fleet dispositions, and multi-asset deals. We architect the capital stack so each party maximizes value at close.",
  },
  {
    number: "SVC 05",
    name: "Insurance & Warranty",
    description:
      "Access to vetted insurance carriers and warranty providers for off-lease and used equipment. We match assets to appropriate coverage to protect buyers, sellers, and lenders.",
  },
  {
    number: "SVC 06",
    name: "Market Intelligence",
    description:
      "Proprietary market data, valuation benchmarks, and off-lease deal flow intelligence so you know what assets are coming off-lease, where they are priced, and who is buying.",
  },
] as const;

const stats = [
  { value: "$2T", label: "US Equipment Leasing Market" },
  { value: "30%", label: "Avg. Discount vs. New" },
  { value: "12+", label: "Specialty Categories" },
  { value: "48hr", label: "Avg. Sourcing Response" },
  { value: "$0", label: "Cost to Inquire" },
] as const;

const processSteps = [
  {
    number: "01",
    title: "Submit Your Inquiry",
    description:
      "Tell us what you're looking for or what you have available: equipment type, quantity, budget, timeline, and any services needed. Takes under 3 minutes.",
  },
  {
    number: "02",
    title: "We Assess & Match",
    description:
      "Our team reviews your inquiry within 48 hours, taps our network of verified partners, and identifies the best available options on either side of the transaction.",
  },
  {
    number: "03",
    title: "Structure the Deal",
    description:
      "We build the transaction structure, financing terms, advisory recommendations, insurance coverage, or remarketing pathway tailored to your situation.",
  },
  {
    number: "04",
    title: "Close with Confidence",
    description:
      "With every party aligned and every risk addressed, we guide the transaction to close. Our job is not done until capital and iron have both found their right home.",
  },
] as const;

const specialtyCategories = [
  { number: "CAT 01", name: "Heavy Construction", subtitle: "Cranes · Excavators · Dozers · Graders", badge: "HC" },
  { number: "CAT 02", name: "Custom Fabricated", subtitle: "One-Off · Modified · Bespoke Builds", badge: "CF" },
  { number: "CAT 03", name: "Oil & Gas", subtitle: "Drilling · Production · Pipeline", badge: "OG" },
  { number: "CAT 04", name: "Aviation GSE", subtitle: "Ground Support · Loaders · Tugs", badge: "AV" },
  { number: "CAT 05", name: "Medical", subtitle: "Imaging · Surgical · Laboratory", badge: "MD" },
  { number: "CAT 06", name: "Mining", subtitle: "Extraction · Processing · Hauling", badge: "MN" },
  { number: "CAT 07", name: "Marine", subtitle: "Vessels · Offshore · Port Equipment", badge: "MR" },
  { number: "CAT 08", name: "CNC & Machining", subtitle: "Precision · Production · Tooling", badge: "CN" },
  { number: "CAT 09", name: "Forestry", subtitle: "Harvesters · Skidders · Processors", badge: "FR" },
  { number: "CAT 10", name: "Commercial Fleet", subtitle: "Trucks · Trailers · Specialty Vehicles", badge: "FL" },
  { number: "CAT 11", name: "Power & Energy", subtitle: "Generators · Transformers · Solar", badge: "PW" },
  { number: "CAT 12", name: "Industrial", subtitle: "Manufacturing · Processing · Plant", badge: "IN" },
] as const;

const serviceNeeds = ["Financing", "Insurance", "Warranty", "Transport", "Remarketing", "Valuation"] as const;
const transactionTypes = ["Buying", "Selling", "Financing", "Advisory"] as const;

const directoryData = {
  warranty: [
    {
      company: "Assurant Equipment Protection",
      description:
        "National warranty and extended service contracts across construction, medical, and industrial equipment.",
    },
    {
      company: "AmTrust Financial Services",
      description:
        "Specialty warranty programs for commercial and industrial equipment with flexible coverage terms.",
    },
    {
      company: "Arch Warranty Group",
      description:
        "Extended warranty solutions for heavy equipment, fleet vehicles, and specialty machinery.",
    },
    {
      company: "Endurance Warranty",
      description:
        "Comprehensive warranty products for off-lease and used equipment buyers across multiple sectors.",
    },
    {
      company: "iA American Warranty",
      description:
        "Commercial equipment warranty programs with nationwide service network and rapid claims processing.",
    },
    {
      company: "SquareTrade (Allstate)",
      description:
        "Technology and equipment protection plans backed by Allstate, available across lease-end transitions.",
    },
  ],
  insurance: [
    {
      company: "AIG Equipment Insurance",
      description:
        "Global equipment insurance programs including inland marine, contractor's equipment, and specialty assets.",
    },
    {
      company: "Chubb Industrial Risk",
      description:
        "High-value equipment insurance for complex commercial and industrial assets with dedicated underwriters.",
    },
    {
      company: "Travelers Equipment",
      description:
        "Broad equipment floater and inland marine coverage for contractors, fleets, and off-lease portfolios.",
    },
    {
      company: "Markel Specialty",
      description:
        "Niche and specialty equipment insurance including hard-to-place risks and unique asset classes.",
    },
    {
      company: "Philadelphia Insurance",
      description:
        "Commercial equipment coverage with strong construction, healthcare, and industrial verticals.",
    },
    {
      company: "Nationwide Commercial",
      description:
        "Equipment breakdown and commercial property coverage for businesses managing off-lease transitions.",
    },
  ],
  remarketing: [
    {
      company: "Ritchie Bros. / RB Global",
      description:
        "World's largest industrial auction company with global reach across heavy equipment and commercial assets.",
    },
    {
      company: "IronPlanet",
      description:
        "Online heavy equipment auctions with IronClad Assurance inspection program for buyer confidence.",
    },
    {
      company: "Machinery Trader",
      description:
        "Leading marketplace for new and used construction, agriculture, and industrial equipment listings.",
    },
    {
      company: "Purple Wave Auction",
      description:
        "No-reserve online auctions focused on agricultural, construction, and municipal equipment.",
    },
    {
      company: "GovPlanet",
      description:
        "Government surplus equipment auctions covering heavy machinery, fleet vehicles, and specialty assets.",
    },
    {
      company: "EquipmentWatch",
      description:
        "Equipment valuation data and residual value analysis used by fleet managers and lenders nationwide.",
    },
  ],
  brokers: [
    {
      company: "Smarter Finance USA",
      description:
        "Equipment financing brokers with access to 100+ lenders across all credit profiles and asset classes.",
    },
    {
      company: "Clarify Capital",
      description:
        "Business financing brokers specializing in equipment loans, leases, and lines of credit for SMBs.",
    },
    {
      company: "Oakmont Capital Services",
      description:
        "Independent equipment finance company with direct lending and broker programs for all industries.",
    },
    {
      company: "Blue Bridge Financial",
      description:
        "Equipment leasing and financing with specialty focus on startups, challenged credit, and niche assets.",
    },
    {
      company: "Commercial Fleet Financing",
      description:
        "Fleet and commercial vehicle financing programs for owner-operators, fleets, and logistics companies.",
    },
    {
      company: "Ironmart Equipment",
      description:
        "Buy and sell heavy equipment with financing connections and inspection services nationwide.",
    },
  ],
  lenders: [
    {
      company: "Channel Capital Group (CCG)",
      description:
        "Specialty equipment finance company providing direct lending and portfolio acquisition services.",
    },
    {
      company: "Keystone Equipment Finance",
      description:
        "Independent equipment finance company serving small to mid-market businesses across all industries.",
    },
    {
      company: "Crest Capital",
      description:
        "Equipment financing and leasing programs with fast approvals and flexible structures for businesses.",
    },
    {
      company: "Ascentium Capital",
      description:
        "Nationwide equipment finance company with technology-driven underwriting and rapid funding timelines.",
    },
    {
      company: "TIAA / EverBank Commercial",
      description:
        "Institutional-grade equipment finance programs for middle-market and enterprise borrowers.",
    },
    {
      company: "Stonebriar Commercial Finance",
      description:
        "Large-ticket equipment financing specializing in complex structures, portfolios, and sale-leasebacks.",
    },
  ],
} as const;

type DirectoryTab = keyof typeof directoryData;

function Ornament({ variant = "green" }: { variant?: "green" | "gold" | "white" | "navy" }) {
  const variantClass =
    variant === "gold"
      ? styles.ornamentGold
      : variant === "white"
        ? styles.ornamentWhite
        : variant === "navy"
          ? styles.ornamentNavy
          : styles.ornamentGreen;

  return (
    <div className={`${styles.ornament} ${variantClass}`}>
      <span className={styles.ornamentLine} />
      <span className={styles.ornamentDiamond} />
      <span className={styles.ornamentLine} />
    </div>
  );
}

export default function Home() {
  const [transactionType, setTransactionType] = useState<(typeof transactionTypes)[number]>("Buying");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<DirectoryTab>("warranty");
  const [submitted, setSubmitted] = useState(false);

  const toggleNeed = (need: string) => {
    setSelectedNeeds((current) =>
      current.includes(need) ? current.filter((item) => item !== need) : [...current, need],
    );
  };

  return (
    <>
      <Head>
        <title>OLE-q | Off Lease Equipment Advisory & Capital Services</title>
        <meta
          name="description"
          content="Where iron meets capital. OLE-q is the advisory and capital platform for off-lease, specialty, and hard-to-source equipment."
        />
      </Head>

      <main className={styles.pageShell}>
        <div className={styles.ticker}>
          <div className={styles.tickerTrack}>
            {[...tickerItems, ...tickerItems].map((item, index) => (
              <span className={styles.tickerItem} key={`${item.symbol}-${index}`}>
                <span className={styles.tickerSymbol}>{item.symbol}</span>
                {item.name}
                <span className={styles.tickerDivider}>|</span>
              </span>
            ))}
          </div>
        </div>

        <nav className={styles.navbar}>
          <a className={styles.brandMark} href="#top">
            <span className={styles.brandOle}>OLE-</span>
            <span className={styles.brandQi}>q</span>
          </a>
          <div className={styles.navLinks}>
            <a href="#services">Services</a>
            <a href="#specialty">Specialty Equipment</a>
            <a href="#directory">Directory</a>
            <a href="#inquiry">Inquire</a>
            <a href="#dealroom">Deal Room</a>
          </div>
          <a className={styles.navCta} href="#inquiry">
            Get Started
          </a>
        </nav>

        <section className={styles.heroSection} id="top">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <div className={styles.heroEyebrow}>Off Lease Equipment Advisory &amp; Capital Services</div>
              <div className={styles.heroMark}>
                <span className={styles.heroOle}>OLE-</span>
                <span className={styles.heroQi}>q</span>
              </div>
              <div className={styles.heroOrnament}>
                <Ornament />
              </div>
              <div className={styles.heroTagline}>Where Iron Meets Capital.</div>
              <div className={styles.heroSubline}>Capital Asset Architects · Est. 2025</div>
              <div className={styles.heroButtons}>
                <a className={styles.primaryButton} href="#inquiry">
                  Submit an Inquiry
                </a>
                <a className={styles.outlineButton} href="#services">
                  Our Services
                </a>
              </div>
            </div>

            <aside className={styles.heroBoard}>
              <div className={styles.heroBoardLabel}>Platform At A Glance</div>
              {[
                ["6", "Advisory Services"],
                ["12+", "Equipment Categories"],
                ["30+", "Verified Partners"],
                ["$0", "Platform Access Fee"],
              ].map(([value, label]) => (
                <div className={styles.heroBoardStat} key={label}>
                  <div className={styles.heroBoardValue}>{value}</div>
                  <div className={styles.heroBoardName}>{label}</div>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionLight}`} id="services">
          <div className={styles.sectionInner}>
            <div className={`${styles.sectionEyebrow} ${styles.sectionEyebrowGreen}`}>01 - Services</div>
            <h2 className={styles.sectionHeading}>
              What We <em>Do</em>
            </h2>
            <div className={styles.sectionRule} />
            <p className={styles.sectionBody}>
              OLE-q sits at the intersection of equipment lifecycle and structured capital, sourcing, advising, and
              financing off-lease assets across every major vertical.
            </p>

            <div className={styles.servicesGrid}>
              {services.map((service) => (
                <article className={styles.serviceCard} key={service.number}>
                  <div className={styles.serviceNumber}>{service.number}</div>
                  <div className={styles.serviceName}>{service.name}</div>
                  <div className={styles.serviceOrnament}>
                    <Ornament />
                  </div>
                  <p className={styles.serviceDescription}>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionDark}`}>
          <div className={styles.sectionInner}>
            <div className={`${styles.sectionEyebrow} ${styles.sectionEyebrowWhite}`}>The Market</div>
            <h2 className={`${styles.sectionHeading} ${styles.sectionHeadingLight}`}>
              The Off-Lease <em>Advantage</em>
            </h2>
            <div className={`${styles.sectionRule} ${styles.sectionRuleWhite}`} />
            <p className={`${styles.sectionBody} ${styles.sectionBodyLight}`}>
              The off-lease equipment market is one of the most underserved and highest-yield capital markets in the
              country. OLE-q exists to give sophisticated buyers and sellers an institutional-grade edge.
            </p>

            <div className={styles.statsGrid}>
              {stats.map((stat) => (
                <article className={styles.statCard} key={stat.label}>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionWarm}`}>
          <div className={styles.sectionInner}>
            <div className={styles.sectionEyebrow}>02 - Process</div>
            <h2 className={styles.sectionHeading}>
              Source It. Structure It. <em>Close It.</em>
            </h2>
            <div className={styles.sectionRule} />

            <div className={styles.processGrid}>
              {processSteps.map((step) => (
                <article className={styles.processCard} key={step.number}>
                  <div className={styles.processNumber}>{step.number}</div>
                  <div className={styles.processTitle}>{step.title}</div>
                  <p className={styles.processDescription}>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.specialtySection} id="specialty">
          <div className={styles.specialtyBackgroundMark}>q</div>
          <div className={styles.specialtyHeader}>
            <div className={styles.specialtyEyebrow}>03 - Specialty Equipment Division</div>
            <div className={styles.specialtyFlag}>
              <span className={styles.specialtyPole} />
              <span className={styles.specialtyBanner} />
            </div>
            <h2 className={styles.specialtyTitle}>Rare Finds.</h2>
            <h2 className={`${styles.specialtyTitle} ${styles.specialtyTitleGold}`}>Real Financing.</h2>
            <p className={styles.specialtySubtitle}>
              The categories most platforms cannot handle. We make our home here.
            </p>
            <div className={styles.specialtyOrnamentWrap}>
              <span className={styles.specialtyOrnamentLine} />
              <div className={styles.specialtyOrnamentCenter}>
                <span className={styles.specialtyDiamond} />
                <span>12 Specialty Categories</span>
                <span className={styles.specialtyDiamond} />
              </div>
              <span className={styles.specialtyOrnamentLine} />
            </div>
          </div>

          <div className={styles.specialtyGrid}>
            {specialtyCategories.map((category) => (
              <article className={styles.specialtyCard} key={category.number}>
                <div className={styles.specialtyCardTop} />
                <div className={styles.specialtyArt}>
                  <span>{category.badge}</span>
                </div>
                <div className={styles.specialtyBody}>
                  <div className={styles.specialtyNumber}>{category.number}</div>
                  <div className={styles.specialtyName}>{category.name}</div>
                  <div className={styles.specialtySubtitleText}>{category.subtitle}</div>
                  <div className={styles.specialtyRule} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionLight}`} id="inquiry">
          <div className={styles.sectionInner}>
            <div className={`${styles.sectionEyebrow} ${styles.sectionEyebrowGreen}`}>04 - Inquiry</div>
            <h2 className={styles.sectionHeading}>
              Start a <em>Conversation</em>
            </h2>
            <div className={styles.sectionRule} />
            <p className={styles.sectionBody}>
              Whether you&apos;re a buyer, seller, or lender, tell us what you need. Every inquiry receives a personal
              response within 48 hours.
            </p>

            <div className={styles.formShell}>
              <div className={styles.formIntro}>Equipment Inquiry Form</div>
              <div className={styles.formGrid}>
                {[
                  ["First Name", "First name", "text"],
                  ["Last Name", "Last name", "text"],
                  ["Company", "Company or organization", "text"],
                  ["Email", "your@email.com", "email"],
                  ["Phone", "(000) 000-0000", "tel"],
                ].map(([label, placeholder, type]) => (
                  <label className={styles.formGroup} key={label}>
                    <span className={styles.formLabel}>{label}</span>
                    <input className={styles.formInput} type={type} placeholder={placeholder} />
                  </label>
                ))}

                <div className={styles.formGroup}>
                  <span className={styles.formLabel}>Transaction Type</span>
                  <div className={styles.pillGroup}>
                    {transactionTypes.map((item) => (
                      <button
                        className={`${styles.pill} ${styles.pillGreen} ${
                          transactionType === item ? styles.pillActive : ""
                        }`}
                        key={item}
                        onClick={() => setTransactionType(item)}
                        type="button"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <label className={`${styles.formGroup} ${styles.formGroupFull}`}>
                  <span className={styles.formLabel}>Equipment Type / Category</span>
                  <input
                    className={styles.formInput}
                    type="text"
                    placeholder="e.g. Crane, CNC Machine, Medical Imaging, Oil & Gas Drilling Equipment..."
                  />
                </label>

                <label className={styles.formGroup}>
                  <span className={styles.formLabel}>Make / Model / Year</span>
                  <input className={styles.formInput} type="text" placeholder="If known" />
                </label>

                <label className={styles.formGroup}>
                  <span className={styles.formLabel}>Quantity</span>
                  <input className={styles.formInput} type="text" placeholder="Number of units" />
                </label>

                <label className={styles.formGroup}>
                  <span className={styles.formLabel}>Budget Range</span>
                  <select className={styles.formInput} defaultValue="">
                    <option value="">Select range</option>
                    <option>Under $50K</option>
                    <option>$50K - $250K</option>
                    <option>$250K - $1M</option>
                    <option>$1M - $5M</option>
                    <option>$5M - $25M</option>
                    <option>$25M+</option>
                  </select>
                </label>

                <label className={styles.formGroup}>
                  <span className={styles.formLabel}>Urgency</span>
                  <select className={styles.formInput} defaultValue="Exploring Options">
                    <option>Exploring Options</option>
                    <option>Within 30 Days</option>
                    <option>Within 90 Days</option>
                    <option>Ready to Transact Now</option>
                  </select>
                </label>

                <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                  <span className={styles.formLabel}>Services Needed</span>
                  <div className={styles.pillGroup}>
                    {serviceNeeds.map((need) => (
                      <button
                        className={`${styles.pill} ${selectedNeeds.includes(need) ? styles.pillActive : ""}`}
                        key={need}
                        onClick={() => toggleNeed(need)}
                        type="button"
                      >
                        {need}
                      </button>
                    ))}
                  </div>
                </div>

                <label className={`${styles.formGroup} ${styles.formGroupFull}`}>
                  <span className={styles.formLabel}>Additional Details</span>
                  <textarea
                    className={`${styles.formInput} ${styles.formTextarea}`}
                    placeholder="Tell us anything else, condition, location, history, what makes this equipment unique, your ideal timeline..."
                  />
                </label>
              </div>

              <button className={styles.formSubmit} onClick={() => setSubmitted(true)} type="button">
                Submit Inquiry
              </button>
              <div className={styles.formNote}>
                All inquiries are reviewed personally within 48 hours. Your information is never shared without your
                consent.
              </div>

              {submitted ? (
                <div className={styles.formSuccess}>
                  <div className={styles.formSuccessTitle}>Inquiry Received</div>
                  <div className={styles.formSuccessBody}>
                    Thank you. A member of the OLE-q team will review your inquiry and reach out within 48 hours.
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionWarm}`} id="directory">
          <div className={styles.sectionInner}>
            <div className={`${styles.sectionEyebrow} ${styles.sectionEyebrowGreen}`}>05 - Directory</div>
            <h2 className={styles.sectionHeading}>
              Verified <em>Partners</em>
            </h2>
            <div className={styles.sectionRule} />
            <p className={styles.sectionBody}>
              Our curated directory of US-based equipment service providers vetted across warranty, insurance,
              remarketing, brokerage, and finance.
            </p>

            <div className={styles.directoryTabs}>
              {(Object.keys(directoryData) as DirectoryTab[]).map((tab) => (
                <button
                  className={`${styles.directoryTab} ${activeTab === tab ? styles.directoryTabActive : ""}`}
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  type="button"
                >
                  {tab === "brokers" ? "Brokers" : tab === "lenders" ? "Finance" : `${tab[0]?.toUpperCase()}${tab.slice(1)}`}
                </button>
              ))}
            </div>

            <div className={styles.directoryGrid}>
              {directoryData[activeTab].map((entry) => (
                <article className={styles.directoryCard} key={entry.company}>
                  <div className={styles.directoryCategory}>
                    {activeTab === "lenders" ? "Lender" : activeTab === "brokers" ? "Broker" : activeTab}
                  </div>
                  <div className={styles.directoryCompany}>{entry.company}</div>
                  <p className={styles.directoryDescription}>{entry.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.quoteSection}>
          <div className={styles.quoteMark}>&quot;</div>
          <div className={styles.quoteText}>
            Advisory-Grade Access. Street-Level Speed. The market others miss is exactly where we work.
          </div>
          <div className={styles.quoteAttribution}>OLE-q · Capital Asset Architects</div>
        </section>

        <section className={styles.dealRoomSection} id="dealroom">
          <div className={styles.dealRoomInner}>
            <div>
              <div className={`${styles.sectionEyebrow} ${styles.sectionEyebrowGold}`}>06 - Live Deal Room</div>
              <h2 className={`${styles.sectionHeading} ${styles.sectionHeadingLight}`}>
                The Market <em>Moves Here.</em>
              </h2>
              <div className={`${styles.sectionRule} ${styles.sectionRuleWhite}`} />
              <p className={`${styles.sectionBody} ${styles.sectionBodyLight}`}>
                A private deal room where buyers, sellers, and capital connect in real time. Pitch your asset or
                capital need, connect directly with counterparties, and transact, all inside the OLE-q platform.
              </p>
              <div className={styles.badgeRow}>
                {["Crypto Pay-to-Play", "Live Deal Feed", "Verified Members", "Private Pitches"].map((badge) => (
                  <span className={styles.dealBadge} key={badge}>
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.dealRoomActions}>
              <a className={styles.dealRoomPrimary} href="#inquiry">
                Request Access
              </a>
              <a className={styles.dealRoomOutline} href="#inquiry">
                Learn More
              </a>
            </div>
          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerTop}>
              <div className={styles.footerBrand}>
                <div className={styles.footerBrandMark}>
                  <span className={styles.footerOle}>OLE-</span>
                  <span className={styles.footerQi}>q</span>
                </div>
                <div className={styles.footerOrnament}>
                  <Ornament variant="white" />
                </div>
                <div className={styles.footerTag}>Off Lease Equipment Advisory &amp; Capital Services</div>
                <p className={styles.footerDescription}>
                  Where iron meets capital. OLE-q is the advisory and capital platform for off-lease, specialty, and
                  hard-to-source equipment.
                </p>
              </div>

              <div>
                <div className={styles.footerHeading}>Services</div>
                <ul className={styles.footerLinks}>
                  {[
                    "Equipment Advisory",
                    "Direct Lending",
                    "Brokerage",
                    "Capital Structuring",
                    "Insurance & Warranty",
                    "Market Intelligence",
                  ].map((item) => (
                    <li key={item}>
                      <Link href="#services">{item}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className={styles.footerHeading}>Platform</div>
                <ul className={styles.footerLinks}>
                  {[
                    "Submit Inquiry",
                    "Partner Directory",
                    "Specialty Equipment",
                    "Live Deal Room",
                    "Capital Asset Architects",
                  ].map((item) => (
                    <li key={item}>
                      <Link href="#inquiry">{item}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className={styles.footerHeading}>Company</div>
                <ul className={styles.footerLinks}>
                  {["About OLE-q", "LinkedIn Group", "Press", "Privacy Policy", "Terms of Service"].map((item) => (
                    <li key={item}>
                      <Link href="#top">{item}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.footerRule} />
            <div className={styles.footerBottom}>
              <span>© 2025 OLE-q · Off Lease Equipment Advisory &amp; Capital Services</span>
              <span>Capital Asset Architects · NYSE Edition</span>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
