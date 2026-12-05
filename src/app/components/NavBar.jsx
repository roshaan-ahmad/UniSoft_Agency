"use client"
import React, { useState } from 'react'
import Link from "next/link"
import Image from "next/image"
import "../styles.css"

// Single source of truth for the "Blogs & Services" menu (used on desktop AND mobile)
const menuGroups = [
  {
    title: "Explore",
    items: [
      { name: "Blogs", href: "/blogs", icon: "ri-article-line" },
      { name: "All Services", href: "/services", icon: "ri-briefcase-line" },
    ],
  },
  {
    title: "Build",
    items: [
      { name: "Software Development", href: "/services/software-development", icon: "ri-code-s-slash-line" },
      { name: "Web Development", href: "/services/web-development", icon: "ri-global-line" },
      { name: "UI/UX Design", href: "/services/ui-ux-design", icon: "ri-palette-line" },
      { name: "Automation Solutions", href: "/services/automation-solutions", icon: "ri-cpu-line" },
    ],
  },
  {
    title: "Grow",
    items: [
      { name: "SEO Services", href: "/services/seo-services", icon: "ri-line-chart-line" },
      { name: "Digital Marketing", href: "/services/digital-marketing", icon: "ri-megaphone-line" },
    ],
  },
]

const NavBar = () => {
  const [nav, setNav] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <div className=""><Link href="/"><Image src="/assets/logo.jpeg" alt="logo" width={50} height={50} /></Link></div>
          <div className="title"><Link href="/"><h2>UniSoft</h2></Link></div>
        </div>
        <div className="navLinks">
          <Link className="navItem" href="/">Home</Link>
          <div className="navDropdownWrapper">
            <span className="navItem">
              About <i className="ri-arrow-down-s-line navArrow" />
            </span>
            <div className="navDropdownMenu">
              <div className="">
                <Link href="/about" className="navDropdownItem">
                  <i className="fa-solid fa-building"></i>
                  <span>Company</span>
                </Link>
              </div>
              <div className="">
                <Link href="/ceo" className="navDropdownItem">
                  <i className="fa-solid fa-user-tie"></i>
                  <span>CEO</span>
                </Link>
              </div>
            </div>
          </div>

          {/* BLOGS & SERVICES MEGA MENU — same style as More */}
          <div className="navDropdown">
            <span className="navItem">
              Blogs &amp; Services <i className="ri-arrow-down-s-line navArrow" />
            </span>
            <div className="megaMenu">
              {menuGroups.map((group) => (
                <div className="menuColumn" key={group.title}>
                  <h4>{group.title}</h4>
                  {group.items.map((item) => (
                    <Link key={item.href} href={item.href}>{item.name}</Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* PRICING — standalone */}
          <Link className="navItem" href="/pricing">Pricing</Link>

          <div className="navDropdown">
            <span className="navItem">
              More <i className="ri-arrow-down-s-line navArrow" />
            </span>
            <div className="megaMenu">
              <div className="menuColumn">
                <h4>Company</h4>
                <Link href="/teams">Our Team</Link>
                <Link href="/portfolio">Portfolio</Link>
                <Link href="/solutions">Solutions</Link>
              </div>

              <div className="menuColumn">
                <h4>Resources</h4>
                <Link href="/chatbot">AI ChatBot</Link>
              </div>

              <div className="menuColumn">
                <h4>Legal</h4>
                <Link href="/privacy-policy">Privacy Policy</Link>
                <Link href="/contact">Contact</Link>
              </div>
            </div>
          </div>
        </div>

        {nav && <div className="navLinksNav" >
          <i className='fa fa-close closeBtnNav' onClick={() => setNav(false)}></i>

          <Link className="mobileNavItem" href="/" onClick={() => setNav(false)}>Home</Link>

          {/* About Dropdown */}
          <div className="mobileDropdown">
            <div className="mobileDropdownTrigger" onClick={() => setAboutOpen(!aboutOpen)}>
              <span>About</span>
              <i className={`ri-arrow-down-s-line ${aboutOpen ? 'rotated' : ''}`} />
            </div>
            {aboutOpen && (
              <div className="mobileDropdownMenu">
                <Link href="/about" className="mobileDropdownItem" onClick={() => setNav(false)}>
                  <i className="fa-solid fa-building"></i><span>Company</span>
                </Link>
                <Link href="/ceo" className="mobileDropdownItem" onClick={() => setNav(false)}>
                  <i className="fa-solid fa-user-tie"></i><span>CEO</span>
                </Link>
              </div>
            )}
          </div>

          {/* Blogs & Services Dropdown — grouped like the desktop menu */}
          <div className="mobileDropdown">
            <div className="mobileDropdownTrigger" onClick={() => setServicesOpen(!servicesOpen)}>
              <span>Blogs &amp; Services</span>
              <i className={`ri-arrow-down-s-line ${servicesOpen ? 'rotated' : ''}`} />
            </div>
            {servicesOpen && (
              <div className="mobileDropdownMenu">
                {menuGroups.map((group) => (
                  <React.Fragment key={group.title}>
                    <div className="mobileDropdownHeading">{group.title}</div>
                    {group.items.map((item) => (
                      <Link key={item.href} href={item.href} className="mobileDropdownItem" onClick={() => setNav(false)}>
                        <i className={item.icon}></i><span>{item.name}</span>
                      </Link>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* Pricing — standalone */}
          <Link className="mobileNavItem" href="/pricing" onClick={() => setNav(false)}>Pricing</Link>

          {/* More Dropdown */}
          <div className="mobileDropdown">
            <div className="mobileDropdownTrigger" onClick={() => setMoreOpen(!moreOpen)}>
              <span>More</span>
              <i className={`ri-arrow-down-s-line ${moreOpen ? 'rotated' : ''}`} />
            </div>
            {moreOpen && (
              <div className="mobileDropdownMenu">
                <Link href="/portfolio" className="mobileDropdownItem" onClick={() => setNav(false)}><i className="ri-briefcase-4-line"></i><span>Portfolio</span></Link>
                <Link href="/solutions" className="mobileDropdownItem" onClick={() => setNav(false)}><i className="ri-tools-line"></i><span>Solutions</span></Link>
                <Link href="/teams" className="mobileDropdownItem" onClick={() => setNav(false)}><i className="ri-team-line"></i><span>Our Team</span></Link>
                <Link href="/chatbot" className="mobileDropdownItem" onClick={() => setNav(false)}><i className="ri-robot-line"></i><span>AI ChatBot</span></Link>
                <Link href="/privacy-policy" className="mobileDropdownItem" onClick={() => setNav(false)}><i className="ri-shield-line"></i><span>Privacy Policy</span></Link>
                <Link href="/contact" className="mobileDropdownItem" onClick={() => setNav(false)}><i className="ri-mail-line"></i><span>Contact</span></Link>
                {/* <Link href="/scanner" className="mobileDropdownItem" onClick={() => setNav(false)}><i className="ri-mail-line"></i><span>Attendance Scanner</span></Link> */}
              </div>
            )}
          </div>

          <Link href="/quote" className="mobileConsultBtn" onClick={() => setNav(false)}>
            <i className="ri-customer-service-2-line"></i> Get Free Consultation
          </Link>
        </div>}
        <Link href="/quote" aria-label="Get a free software consultation from UniSoft"><button className="navBtn">Get Free Consultation</button></Link>
        <div className="hamBurger" onClick={() => setNav(!nav)}><i className='fa fa-bars' id='bars'></i></div>
      </nav>
    </>
  )
}

export default NavBar