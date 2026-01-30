import React, { useState } from "react";
import Nirmalbanglogo from "../../assets/Images/nirmalbanglogo.png";
import Images1 from "../../assets/Images/images1.png";
import Images2 from "../../assets/Images/images2.jpg";
import Images3 from "../../assets/Images/images3.png";
import Map from "../../assets/Images/Map.png";
import Rokicon from "../../assets/Svg/Rokicon.svg";
import Crossicon from "../../assets/Svg/Crossicon.svg";
import AUMicon from "../../assets/Svg/AUMicon.svg";
import MFDicon from "../../assets/Svg/MFDicon.svg";
import investorAddicon from "../../assets/Svg/investorAddicon.svg";
import MFDpersonicon from "../../assets/Svg/MFDPersonsvg.svg";
import Arrowupicon from "../../assets/Svg/Arrowupicon.svg";
import Personrupeesicon from "../../assets/Svg/Personrupeesicon.svg";
import Moneybag from "../../assets/Svg/moneybag.svg";
import CircleFrame from "../../assets/Images/circleframe.png";
import diversion from "../../assets/Svg/diversion.svg";
import goalbased from "../../assets/Svg/goalbased.svg";
import Leverage from "../../assets/Svg/Leverage.svg";
import Capitalize from "../../assets/Svg/Capitalize.svg";
import Position from "../../assets/Svg/Position.svg";
import Transparent from "../../assets/Svg/Transparent.svg";
import Flexibility from "../../assets/Svg/Flexibility.svg";
import Relationships from "../../assets/Svg/Relationships.svg";
import SIP from "../../assets/Svg/SIP.svg";
import Trail from "../../assets/Svg/Trail.svg";
import Commision from "../../assets/Svg/Commision.svg";
import Lifetime from "../../assets/Svg/Lifetime.svg";
import Insurance from "../../assets/Svg/Insurance.svg";
import Digital from "../../assets/Svg/Digital.svg";
import download from "../../assets/Images/download.png";
import imp from "../../assets/Images/imp.png";
import Mutual from "../../assets/Svg/Mutual.svg";
import Portfolio from "../../assets/Svg/Portfolio.svg";
import Income from "../../assets/Svg/Income.svg";
import Alternative from "../../assets/Svg/Alternative.svg";
import money from "../../assets/Images/money.png";

export default function WebsiteNBAI() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="nb-page">
      <div className="nb-gradient">
        {/* ===================== TOP NAV ===================== */}
        <header className="nb-nav">
          <div className="nb-shell nb-nav__row">
            <div className="nb-mobile-nav">
              <div className="nb-brand">
                <img
                  className="nb-brand__logo"
                  src={Nirmalbanglogo}
                  alt="Nirmal Bang"
                />
              </div>
              {/* Hamburger (mobile only) */}
              <button
                className="nb-hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                ☰
              </button>
            </div>

            {/* Menu wrapper */}
            <div className={`nb-mobile ${menuOpen ? "open" : ""}`}>
              <nav className="nb-menu">
                <a className="nb-menu__item nb-menu__item--active" href="#home">
                  HOME
                </a>
                <a className="nb-menu__item" href="#market">
                  MARKET
                </a>
                <a className="nb-menu__item" href="#opportunities">
                  OPPORTUNITIES
                </a>
                <a className="nb-menu__item" href="#platform">
                  PLATFORM
                </a>
              </nav>

              <a className="nb-menu__item" href="#start">
                HOW TO START
              </a>

              <a className="nb-login" href="#login">
                LOGIN
              </a>
            </div>
          </div>
        </header>

        {/* ===================== HERO ===================== */}
        <section id="home" className="nb-hero">
          <div className="nb-shell">
            <div className="nb-hero__badge">
              <span className="nb-hero__badgeIcon" aria-hidden>
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 27 27"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M26.641 13.32C26.641 20.676 20.677 26.64 13.321 26.64C5.964 26.64 0 20.676 0 13.32C0 5.963 5.964 0 13.321 0C20.677 0 26.641 5.963 26.641 13.32Z"
                    fill="#C0C5DD"
                  />
                </svg>
                <img
                  src={Rokicon}
                  alt="Rok Icon"
                  style={{ position: "relative", right: "19px" }}
                />
              </span>
              <span
                className="indiaplarform"
                style={{ position: "relative", right: "16px", bottom: "4px" }}
              >
                India's Fastest Growing Distribution Platform
              </span>
            </div>

            <h1 className="nb-hero__h1">
              <span className="nb-hero__h1Light">BUILD YOUR</span>
              <br />
              MUTUAL FUND DISTRIBUTION BUSINESS
            </h1>

            <p className="nb-hero__p">
              Backed by professional fund management, financial products -
              mutual funds, fixed income, PMS &amp; AIFs - open accessible
              pathways for long-term wealth creation for investors.
              <br />
              Become a mutual fund distributor and offer clear guidance,
              practical insights, and steadfast support to investors while
              growing your income.
            </p>

            <div className="nb-hero__cta">
              <button className="nb-btn nb-btn--primary">
                START YOUR JOURNEY <span aria-hidden>→</span>
              </button>
              <button className="nb-btn nb-btn--secondary">
                EXPLORE PLATFORM{" "}
                <span aria-hidden >
                  <img src={Crossicon} alt="cross icon" className="crossicon"/>
                </span>
              </button>
            </div>

            <div className="nb-hero__stats">
              <StatCard
                icon={<img src={AUMicon} alt="AUM" className="AUMICON"/>}
                big="74 Lakh Cr"
                small="Total Industry AUM"

              />
              <StatCard
                icon={<img src={MFDicon} alt="MFD" className="AUMICON"/>}
                big="10+ Lakh"
                small="MFDs Needed by 2030"
              />
              <StatCard
                icon={<img src={investorAddicon} alt="investorAdd" className="AUMICON"/>}
                big="5.4 Cr"
                small="New Investors Added"
              />
            </div>
          </div>

          <div className="nb-hero__imageWrap">
            <div className="nb-hero__rings" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <div className="nb-hero__blueDisk" aria-hidden />
            <img
              className="nb-hero__img"
              src={Images1}
              alt="Advisor meeting with family"
            />
          </div>

          <div className="nb-divider nb-divider--thick" />
        </section>
      </div>

      {/* ===================== MARKET OVERVIEW ===================== */}
      <section id="market" className="nb-section nb-market">
        <div className="nb-shell">
          <div className="nb-pill">MARKET OVERVIEW</div>
          <h2 className="nb-h2">
            <span style={{ color: "#8390E3" }}>UNPRECEDENTED</span> GROWTH
            OPPORTUNITY
          </h2>
          <p className="nb-sub">
            India's mutual fund industry is experiencing unprecedented growth,
            creating massive opportunities for distributors
          </p>

          <div className="nb-rowCards nb-rowCards--4">
            <MiniStat
              icon={<img src={AUMicon} alt="AUM icon" />}
              big="74.1 Lakh Cr"
              small="Industry AUM"
            />
            <MiniStat
              icon={<img src={MFDpersonicon} alt="MFD person icon" />}
              big="8.08 Lakh"
              small="Active MFDs"
            />
            <MiniStat
              icon={<img src={Personrupeesicon} alt="Person rupees icon" />}
              big="5.4 Cr"
              small="New Investors"
            />
            <MiniStat
              icon={<img src={Arrowupicon} alt="Arrow up icon" />}
              big="30%"
              small="Tier 2/3 Growth"
            />
          </div>
        </div>
      </section>

      {/* ===================== GROWTH STORY ===================== */}
      <section className="nb-section nb-growth">
        <div className="nb-shell nb-growth__grid">
          <div>
            <h3 className="nb-h3">
              <span style={{ color: "rgb(129, 143, 224)" }}>MUTUAL FUND</span>{" "}
              INDUSTRY GROWTH STORY
            </h3>
            <p className="nb-sub">
              The Indian Mutual Fund Industry AUM has grown from ₹1 Lakh Crore
              in March 2002 to ₹80.80 Lakh Crore in November 2025, translating
              into a growth of more than 80 times.
            </p>

            <div className="nb-rowCards nb-rowCards--3">
              <MiniStat1
                icon="Lakh Crore"
                big="80.80"
                small="Mutual Fund AUM •"
              />
              <MiniStat1
                icon="Crore"
                big="25.86"
                small="Mutual Fund Investor Accounts • Crore"
              />
              <MiniStat1
                icon="Crore"
                big="9.87"
                small="SIP Accounts • Crore"
              />
            </div>

            <div className="nb-notePill">
              Mutual Fund AUM has Grown 6 Times in 10 Years with 20.00% Annual
              Growth
            </div>
          </div>

          <div className="nb-growth__ringsArea" aria-hidden>
            <div className="circle1"></div>
            <div className="circle2"></div>
          </div>
        </div>
      </section>

      {/* ===================== YOU ARE THE NEXT ===================== */}
      <section className="nb-section nb-next">
        <div className="nb-shell nb-next__grid">
          {/* LEFT CONTENT */}
          <div className="nb-next__left">
            <div className="nb-pill">YOU ARE THE NEXT!</div>

            <h2 className="nb-h2 nb-h2--tight">
              India Needs 10+ Lakh MFDs by 2030
            </h2>

            <p className="nb-sub">
              To promote financial literacy in tier-2/3 cities, rural areas, and
              small businesses.
              <br />
              The future of wealth creation depends on a well-informed investor
              base.
            </p>

            <div className="nb-stackCards">
              <MiniStat
                icon={<img src={investorAddicon} alt="Investor add icon" />}
                big="30%"
                small="Investors in Tier 2/3"
              />
              <MiniStat
                icon={<img src={investorAddicon} alt="Investor add icon" />}
                big="5 Cr+"
                small="Micro SIPs"
              />
              <MiniStat
                icon={<img src={Digital} alt="Digital icon" />}
                big="0.6%"
                small="Digital Adoption"
              />
              <MiniStat
                icon={<img src={download} alt="Download icon" />}
                big="2.78 Cr"
                small="Growing Base"
              />
            </div>

            <button className="nb-btn nb-btn--primary nb-btn--small">
              START YOUR JOURNEY <span aria-hidden>→</span>
            </button>
          </div>

          {/* RIGHT IMAGE STACK */}
          <div className="nb-next__right">
            <div className="nb-halfCircle">
              <img src={Map} alt="Map" className="nb-halfCircle__img" />
            </div>
          </div>
        </div>

        <div className="nb-divider nb-divider--thin" />
      </section>

      {/* ===================== MULTIPLE INCOME OPPORTUNITIES ===================== */}
      <section id="opportunities" className="nb-section nb-income">
        <div className="nb-shell nb-income__grid">
          <div>
            <h2 className="nb-h2">
              <span style={{ color: "rgb(129, 143, 224)" }}>MULTIPLE</span>{" "}
              INCOME OPPORTUNITIES
            </h2>
            <p className="nb-sub">
              Build a diversified revenue portfolio with multiple commission
              structures
              <br />
              and income streams
            </p>

            <div className="nb-incomeCards">
              <IncomeCard
                title="Upfront MF Distribution Income"
                icon={<img src={AUMicon} alt="AUM icon" />}
                desc="Earn immediate commissions on client investments with transparent commission structures from day one."
              />
              <IncomeCard
                title="Regular SIP Income"
                icon={<img src={SIP} alt="SIP icon" />}
                desc="Create recurring revenue through systematic investment plans with predictable monthly income."
              />
              <IncomeCard
                title="Trail Commission"
                icon={<img src={Trail} alt="Trail icon" />}
                desc="Generate passive income from your existing client base with ongoing trail commissions."
              />
              <IncomeCard
                title="Lifetime Renewal"
                icon={<img src={Lifetime} alt="Lifetime icon" />}
                desc="Build sustainable business with lifetime renewal commissions and long-term client relationships."
              />
              <IncomeCard
                title="Flexible Commission"
                icon={<img src={Commision} alt="Commission icon" />}
                desc="Choose between upfront and brokerage models that best suit your business strategy"
              />
              <IncomeCard
                title="Insurance Brokerage"
                icon={<img src={Insurance} alt="Insurance icon" />}
                desc="Expand offerings with insurance products for comprehensive financial solutions."
              />
            </div>

            <button className="nb-btn nb-btn--primary nb-btn--small">
              START YOUR JOURNEY <span aria-hidden>→</span>
            </button>
          </div>

          <div className="nb-income__image">
            <div className="nb-income__ring" aria-hidden />
            <div className="nb-income__ring1" aria-hidden />
            <img src={Images2} alt="Professional celebrating success" />
          </div>
        </div>
      </section>

      {/* ===================== CAPITALIZING ===================== */}
      <section id="platform" className="nb-section nb-cap">
        <div className="nb-shell">
          <div className="nb-cap__bar">
            CAPITALIZING ON THE DISTRIBUTION OPPORTUNITY
          </div>

          <h2 className="nb-h2 nb-h2--tight">
            India Needs 10+ Lakh MFDs by 2030
          </h2>
          <p className="nb-sub">
            To promote financial literacy in tier-2/3 cities, rural areas, and
            small businesses.
            <br />
            The future of wealth creation depends on a well-informed investor
            base.
          </p>

          <div className="nb-cap__grid">
            <CapCard
              icon={<img src={Leverage} alt="Leverage icon" />}
              title={
                <>
                  Leverage India's <br />
                  Expanding Financial Products Landscape
                </>
              }
            />
            <CapCard
              icon={<img src={Capitalize} alt="Capitalize icon" />}
              title={
                <>
                  Capitalize On The <br /> Recurring Income Model
                </>
              }
            />
            <CapCard
              icon={<img src={goalbased} alt="Goal based icon" />}
              title="Adopt A Goal-Based Advisory Approach"
            />
            <CapCard
              icon={<img src={Position} alt="Position icon" />}
              title="Position Yourself As A Trusted Guide"
            />
            <CapCard
              icon={<img src={diversion} alt="Diversion icon" />}
              title="Diversification Across Asset Classes"
            />
            <CapCard
              icon={<img src={Transparent} alt="Transparent icon" />}
              title="Transparent Structures & Reporting"
            />
            <CapCard
              icon={<img src={Moneybag} alt="Moneybag icon" />}
              title="Low Barriers To Entry"
            />
            <CapCard
              icon={<img src={Flexibility} alt="Flexibility icon" />}
              title="Flexibility Across Solutions"
            />
            <CapCard
              icon={<img src={Relationships} alt="Relationships icon" />}
              title={
                <>
                  Build Long-Term Relationships,
                  <br /> Not Momentary Engagements
                </>
              }
              wide
            />
          </div>

          <div className="nb-cap__ctaRow">
            <div />
            <button className="nb-btn nb-btn--primary nb-btn--small">
              START YOUR JOURNEY <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===================== 3 STEPS ===================== */}
      <section id="start" className="nb-section nb-steps">
        <div className="nb-shell">
          <div className="nb-pill">JUST 3 STEPS!</div>
          <h2 className="nb-h2 nb-h2--tight">
            Become a Nirmal Bang Mutual Fund Distributor in just 3 steps
          </h2>

          <div className="nb-steps__canvas">
            <div style={{ position: "relative", top: "95px", left: "470px" }}>
              <svg
                width="210"
                height="159"
                viewBox="0 0 210 159"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.993652 158.194C5.21965 120.805 32.6576 8.72002 209.605 0.999023"
                  stroke="#6674BC"
                  strokeWidth="2"
                  strokeDasharray="8.07 8.07"
                />
              </svg>
            </div>
            <div
              style={{ position: "relative", bottom: "76px", left: "681px" }}
            >
              <svg
                width="18"
                height="20"
                viewBox="0 0 18 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.22778 9.3929C2.55178 9.3479 3.88478 9.3079 5.22578 9.2749"
                  stroke="#6674BC"
                  strokeWidth="2"
                />
                <path
                  d="M17.3 9.131C11.668 11.363 4.702 15.113 0.419 19.017L3.649 9.432L0 0C4.451 3.711 11.575 7.151 17.3 9.131Z"
                  fill="#6674BC"
                />
              </svg>
            </div>
            <StepCard
              n="1"
              title="Register With Nirmal Bang"
              desc="Post registering access comprehensive learning support and begin your journey as distributors of financial products"
              style={{ left: "40px", top: "391px" }}
            />
            <div style={{ position: "relative", top: "69px", left: "183px" }}>
              <svg
                width="210"
                height="159"
                viewBox="0 0 210 159"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.993652 158.194C5.21965 120.805 32.6576 8.72002 209.605 0.999023"
                  stroke="#6674BC"
                  strokeWidth="2"
                  strokeDasharray="8.07 8.07"
                />
              </svg>
            </div>
            <div
              style={{ position: "relative", bottom: "102px", left: "397px" }}
            >
              <svg
                width="18"
                height="20"
                viewBox="0 0 18 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.22778 9.3929C2.55178 9.3479 3.88478 9.3079 5.22578 9.2749"
                  stroke="#6674BC"
                  strokeWidth="2"
                />
                <path
                  d="M17.3 9.131C11.668 11.363 4.702 15.113 0.419 19.017L3.649 9.432L0 0C4.451 3.711 11.575 7.151 17.3 9.131Z"
                  fill="#6674BC"
                />

              </svg>
            </div>
            <StepCard
              n="2"
              title="Get NISM Certified"
              desc="Appear for the NISM examination with our guidance and study materials to get certified."
              style={{ left: "420px", top: "210px" }}
            />
            <StepCard
              n="3"
              title="Apply for ARN Code"
              desc="Submit your application to AMFI for your AMFI Registration Number (ARN) and begin offering your services as distributors of our financial products"
              style={{ left: "707px", top: "40px" }}
            />

            <div className="nb-steps__decor" aria-hidden />
          </div>

          <button className="nb-btn nb-btn--primary nb-btn--small">
            START YOUR JOURNEY <span aria-hidden>→</span>
          </button>
        </div>
      </section>

      {/* ===================== WEALTH ADVANTAGE ===================== */}
      <section className="nb-section nb-adv">
        <div className="nb-shell" style={{ height: "766px" }}>
          <div className="nb-pill nb-pill--wide">
            The Nirmal Bang Wealth Advantage
          </div>
          <p className="nb-sub nb-sub--center">
            Build a Business That Scales With strong research, reliable
            technology, and structured support across multiple financial products
          </p>

          <div className="nb-adv__radial">
            <img
              src={imp}
              alt="Map"
              className="nb-halfCircle__img"
              style={{
                height: "622px",
                width: "1511px",
                marginLeft: "24px",
              }}
            />
          </div>
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section className="nb-section nb-about">
        <div className="nb-shell">
          {/* Title pill */}
          <div className="nb-pill nb-pill--wide">ABOUT NIRMAL BANG WEALTH</div>

          <div className="nb-about__grid">
            {/* LEFT CONTENT */}
            <div className="nb-about__content">
              <p className="nb-about__p">
                <strong>Nirmal Bang Wealth Pvt Ltd (NBWPL)</strong> provides
                end-to-end solutions to financial market intermediaries and
                distributors of financial products. Supported by robust
                technology and a solid commitment to service excellence, NBWPL
                empowers Business Associates to focus on their clients while the
                company manages operations seamlessly behind the scenes.
              </p>

              <p className="nb-about__p">
                As part of the Nirmal Bang Group, our Financial Products
                Distribution arm has built a large network of distributors of
                financial products across India, demonstrating steady and
                consistent growth. Our partnerships with every Asset Management
                Company in the country enable distributors to offer an extensive
                range of high-quality investment options.
              </p>

              <p className="nb-about__p">
                NBWPL delivers a comprehensive suite of investment products
                including:
              </p>

              {/* LIST */}
              <div className="nb-about__list">
                <AboutRow icon={Mutual} text="Mutual Funds" />
                <AboutRow icon={Portfolio} text="Portfolio Management Services (PMS)" />
                <AboutRow icon={Alternative} text="Alternative Investment Funds (AIFs)" />
                <AboutRow
                  icon={Income}
                  text="Fixed Income Products – Government Securities, Primary & Secondary Market Bonds, NCDs, MLDs, Corporate Fixed Deposits"
                />
              </div>

              <p className="nb-about__p">
                This breadth ensures distributors can meet the diverse needs of
                every investor profile.
              </p>

              <p className="nb-about__p">
                Nirmal Bang Wealth stands as your trusted partner, helping
                distributors of financial products build a strong, future-ready,
                and client-centered advisory practice that grows sustainably
                over time.
              </p>
            </div>

            {/* RIGHT ART */}
            <div className="nb-about__art">
              <img src={money} alt="Wealth Illustration" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ----------------- tiny components ----------------- */

function StatCard({ icon, big, small }) {
  return (
    <div className="nb-stat">
      <div className="nb-stat__icon" aria-hidden>
        {icon}
      </div>
      <div className="nb-stat__sep" aria-hidden />
      <div>
        <div className="nb-stat__big">{big}</div>
        <div className="nb-stat__small">{small}</div>
      </div>
    </div>
  );
}

function MiniStat({ icon, big, small }) {
  return (
    <div className="nb-mini">
      <div className="nb-mini__icon" aria-hidden>
        {icon}
      </div>
      <div className="nb-mini__sep" aria-hidden />
      <div>
        <div className="nb-mini__big">{big}</div>
        <div className="nb-mini__small">{small}</div>
      </div>
    </div>
  );
}

function MiniStat1({ icon, big, small }) {
  return (
    <div className="nb-mini1">
      <div className="nb-mini__small1">{small}</div>

      <div>
        <div className="nb-mini__big1">{big}</div>
        <div className="nb-mini__icon1" aria-hidden>
          {icon}
        </div>
      </div>
    </div>
  );
}

function IncomeCard({ title, desc, icon }) {
  return (
    <div className="nb-incomeCard">
      <div className="nb-incomeCard__top">
        <div className="nb-incomeCard__ico" aria-hidden>
          {icon}
        </div>
        <div className="nb-incomeCard__title">{title}</div>
      </div>
      <div className="nb-incomeCard__desc">{desc}</div>
    </div>
  );
}

function CapCard({ icon, title, wide }) {
  return (
    <div className={`nb-capCard ${wide ? "nb-capCard--wide" : ""}`}>
      <div className="nb-capCard__ico" aria-hidden>
        {icon}
      </div>
      <div className="nb-capCard__title">{title}</div>
    </div>
  );
}

function StepCard({ n, title, desc, style }) {
  return (
    <div className="nb-step" style={style}>
      <div>
        <div className="nb-step__n">{n}</div>
        <div className="nb-step__card">
          <div className="nb-step__title">{title}</div>
        </div>
      </div>

      <div className="nb-step__desc">{desc}</div>
    </div>
  );
}

function AboutRow({ icon, text }) {
  return (
    <div className="nb-aboutRow">
      <img src={icon} className="nb-aboutRow__ico" alt="" />
      <span className="nb-aboutRow__text">{text}</span>
    </div>
  );
}