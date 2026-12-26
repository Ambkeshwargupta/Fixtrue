
(function () {
  "use strict";

  var studentBuilderUrl = "https://studentbuilder-ixynu2uo6-team-aarambh.vercel.app/";
  var linkedinSearchUrl = "https://www.linkedin.com/search/results/all/?keywords=Fixtrue";
  var githubIssuesUrl = "https://github.com/Ambkeshwargupta/Fixtrue/issues/new";
  var githubRepoUrl = "https://github.com/Ambkeshwargupta/Fixtrue";

  function iconMark() {
    return '<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5.5 18V6h8.2c2.9 0 4.8 1.7 4.8 4.2s-1.9 4.2-4.8 4.2H9.4" stroke="white" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.4 14.4 17.5 18" stroke="#63d3dd" stroke-width="2.1" stroke-linecap="round"/></svg></span>';
  }

  function header(active) {
    var links = [
      ["/", "Home", "home"],
      ["/about", "About", "about"],
      ["/updates", "Updates", "updates"],
      ["/outreach", "Student Outreach", "outreach"]
    ];
    var nav = links.map(function (item) {
      var current = item[2] === active ? ' aria-current="page"' : "";
      return '<a href="' + item[0] + '"' + current + '>' + item[1] + '</a>';
    }).join("");
    return '<header class="site-header"><div class="container header-inner"><a class="brand" href="/" aria-label="Fixtrue home">' +
      iconMark() + '<span><span class="brand-name">fixtrue<span>.</span></span><span class="brand-note">Student opportunity media</span></span></a>' +
      '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">Menu <span aria-hidden="true">☰</span></button>' +
      '<nav class="nav" id="primary-nav" aria-label="Main navigation">' + nav +
      '<a href="/verify-certificate">Verify certificate</a><a class="nav-cta" href="' + linkedinSearchUrl + '" target="_blank" rel="noopener noreferrer">Find us on LinkedIn ↗</a></nav></div></header>';
  }

  function footer() {
    return '<footer class="site-footer"><div class="container"><div class="footer-top">' +
      '<div class="footer-brand"><a class="brand" href="/">' + iconMark() + '<span class="brand-name">fixtrue<span>.</span></span></a>' +
      '<p>Independent student-opportunity media and outreach. Clear information for curious, ambitious students.</p></div>' +
      '<div><div class="footer-heading">Explore</div><div class="footer-links"><a href="/about">About Fixtrue</a><a href="/updates">Updates</a><a href="/outreach">Student Outreach Network</a><a href="/verify-certificate">Certificate verification</a><a href="' + studentBuilderUrl + '" target="_blank" rel="noopener noreferrer">StudentBuilder ↗</a></div></div>' +
      '<div><div class="footer-heading">Connect</div><div class="footer-links"><a href="' + linkedinSearchUrl + '" target="_blank" rel="noopener noreferrer">Find Fixtrue on LinkedIn ↗</a><a href="/contact">Contact</a><a href="/privacy">Privacy policy</a><a href="/terms">Terms</a><a href="' + githubRepoUrl + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div>' +
      '</div><div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' Fixtrue. Independent student-opportunity media.</span><span>Discover Opportunities. Unlock Potential.</span></div></div></footer>';
  }

  function homePage() {
    return '<main id="main-content">' +
      '<section class="hero"><div class="container hero-grid"><div><div class="eyebrow">Independent student-opportunity media</div>' +
      '<h1>Good information opens <em>better possibilities.</em></h1>' +
      '<p class="lead">Fixtrue helps students stay informed through carefully curated updates, useful context and a growing network of student voices. Less noise. More clarity about what comes next.</p>' +
      '<div class="actions"><a class="button" href="/updates">Explore Fixtrue updates <span aria-hidden="true">→</span></a><a class="button secondary" href="' + studentBuilderUrl + '" target="_blank" rel="noopener noreferrer">Discover opportunities on StudentBuilder ↗</a></div></div>' +
      '<div class="hero-visual" aria-label="Fixtrue editorial identity"><div class="visual-top"><span class="visual-label">A clearer view of what is possible</span><span class="visual-index">01 / MEDIA</span></div>' +
      '<div><div class="visual-mark">F<span>.</span></div><div class="visual-rule"></div><div class="visual-caption">Discover opportunities.<br>Unlock potential.</div></div>' +
      '<div class="visual-bottom"><small>INFORM · CONNECT · EMPOWER</small><small>FIXTRUE / EST. 2026</small></div></div></div></section>' +

      '<section class="section"><div class="container"><div class="section-head"><div><p class="section-kicker">The editorial desk</p><h2>Updates worth your attention.</h2><p class="section-intro">A considered selection of announcements, student information and opportunity stories — with context and links back to original sources.</p></div><a class="arrow-link" href="/updates">Visit the updates desk →</a></div>' +
      '<div class="editorial-empty"><div class="empty-date">Publication desk</div><div class="empty-copy"><h3>Our first briefing is being prepared.</h3><p>We will publish an update when its source, eligibility details and relevant dates have been checked. No placeholder listings, no invented deadlines.</p></div><a class="arrow-link" href="/updates">How we publish →</a></div></div></section>' +

      '<section class="section soft"><div class="container"><div class="section-head"><div><p class="section-kicker">What guides us</p><h2>Useful information, responsibly shared.</h2></div></div><div class="principles">' +
      '<div class="principle"><span class="principle-no">01 / SOURCES</span><h3>Start with the source.</h3><p>We aim to point readers to the official announcement or primary source, not ask them to rely on a repost.</p></div>' +
      '<div class="principle"><span class="principle-no">02 / CONTEXT</span><h3>Make the details clearer.</h3><p>Eligibility, timelines and important conditions deserve to be easy to understand — and clearly qualified when uncertain.</p></div>' +
      '<div class="principle"><span class="principle-no">03 / STUDENTS</span><h3>Keep students at the centre.</h3><p>We share information to help students make their own informed decisions. We do not promise selection or outcomes.</p></div>' +
      '</div></div></section>' +

      '<section class="section dark"><div class="container split-cta"><div><p class="section-kicker">Two initiatives. Different roles.</p><h2>Read the story with Fixtrue. Find opportunities with StudentBuilder.</h2><p class="section-intro">Fixtrue is the media and outreach initiative. StudentBuilder is the separate discovery platform built to help students explore opportunities.</p></div><a class="button" href="' + studentBuilderUrl + '" target="_blank" rel="noopener noreferrer">Explore StudentBuilder ↗</a></div></section>' +
      '</main>';
  }

  function aboutPage() {
    return '<main id="main-content"><section class="page-hero"><div class="container"><div class="eyebrow">About Fixtrue</div><h1>Make opportunity information easier to understand — and easier to act on.</h1><p class="lead">Fixtrue is an independent student-opportunity media and outreach initiative built around one simple belief: access to clear information should not depend on being in the right group chat.</p></div></section>' +
      '<section class="section"><div class="container prose"><h2>Our purpose</h2><p>Students encounter opportunities across many different places: institutional websites, program announcements, events, communities and professional networks. The information can be scattered, time-sensitive or difficult to interpret.</p><p>Fixtrue exists to bring useful updates into a more accessible editorial space. We share selected information, explain why details matter and encourage readers to confirm requirements with the organisation responsible for each program.</p>' +
      '<h2>How we approach the work</h2><div class="numbered-list"><div class="numbered-row"><span class="num">01</span><div><h3>Source-led publishing</h3><p>When an announcement is published, the intended standard is to include the original source, a publication or update date, and clear notes on what is known.</p></div></div><div class="numbered-row"><span class="num">02</span><div><h3>Clear editorial context</h3><p>We distinguish confirmed information from interpretation, and avoid presenting an estimate or an unverified claim as an official fact.</p></div></div><div class="numbered-row"><span class="num">03</span><div><h3>Student-centred outreach</h3><p>We invite students to help useful information travel responsibly through their campus and peer networks.</p></div></div></div>' +
      '<h2>What Fixtrue is — and is not</h2><p>Fixtrue is an independent media and outreach initiative. Unless an announcement explicitly says otherwise, Fixtrue is not the organiser, sponsor, recruiter, selection authority or official representative of the opportunity being discussed.</p><div class="note-box"><strong>Important distinction:</strong> Fixtrue and StudentBuilder are separate initiatives. Fixtrue focuses on media, editorial information and student outreach. StudentBuilder is the opportunity discovery and aggregation platform. Fixtrue does not reproduce StudentBuilder’s search, filters, dashboards or application discovery tools.</div>' +
      '<h2>Our promise to readers</h2><p>We will not invent statistics, partnerships, testimonials, selection outcomes or application deadlines to make a story look more impressive. When information is incomplete, we will say so. Final eligibility and application decisions always belong to the official program organiser.</p><div class="actions"><a class="button" href="/updates">Read Fixtrue updates</a><a class="button secondary" href="/outreach">Explore student outreach</a></div></div></section></main>';
  }

  function updatesPage() {
    return '<main id="main-content"><section class="page-hero"><div class="container"><div class="eyebrow">The Fixtrue desk</div><h1>Announcements, with the context that matters.</h1><p class="lead">Selected opportunity highlights, event announcements and important student information — presented as editorial updates, not an all-purpose opportunity database.</p></div></section>' +
      '<section class="section"><div class="container"><div class="section-head"><div><p class="section-kicker">Latest updates</p><h2>Carefully chosen. Clearly sourced.</h2><p class="section-intro">Each published update should identify its source and the date it was checked. We would rather publish less than publish information that cannot be responsibly supported.</p></div></div>' +
      '<div class="editorial-empty"><div class="empty-date">No posts published</div><div class="empty-copy"><h3>The first editorial update is not live yet.</h3><p>There are no published announcements on this page at the moment. We will add an article here only when the underlying source and relevant details are ready to cite.</p></div></div>' +
      '<div class="prose"><h2>What you can expect here</h2><div class="editorial-list"><div class="editorial-item"><div class="editorial-meta">Opportunity highlights</div><div><h3>What was announced — and who it may suit.</h3><p>Concise context around selected programs, including eligibility notes and a link to the organiser’s official page.</p></div><div class="editorial-tag">CURATED</div></div><div class="editorial-item"><div class="editorial-meta">Events & initiatives</div><div><h3>Important student-facing events and initiatives.</h3><p>Editorial summaries of selected events, calls for participation and relevant updates.</p></div><div class="editorial-tag">BRIEFINGS</div></div><div class="editorial-item"><div class="editorial-meta">Student information</div><div><h3>Guidance for reading the fine print.</h3><p>Practical explainers on application conditions, source checks and responsible participation.</p></div><div class="editorial-tag">EXPLAINERS</div></div></div></div>' +
      '<div class="note-box">Fixtrue is not an application portal or an official opportunity provider. Always follow the organiser’s own website and instructions for the latest requirements.</div></div></section></main>';
  }

  function outreachPage() {
    return '<main id="main-content"><section class="page-hero"><div class="container"><div class="eyebrow">Student Outreach Network</div><h1>Good information travels further when students share it responsibly.</h1><p class="lead">The Fixtrue Student Outreach Network is intended to connect student volunteers who want to make useful information more visible across their campus communities.</p></div></section>' +
      '<section class="section"><div class="container"><div class="section-head"><div><p class="section-kicker">Contribute with purpose</p><h2>What participation can look like.</h2><p class="section-intro">Roles and responsibilities will be defined in each official intake notice. The outline below describes the initiative’s intended contribution model.</p></div></div>' +
      '<div class="numbered-list"><div class="numbered-row"><span class="num">01</span><div><h3>Student outreach volunteer</h3><p>Share published Fixtrue updates with relevant student groups, help peers find the original sources and bring useful feedback to the editorial team.</p></div></div><div class="numbered-row"><span class="num">02</span><div><h3>Campus outreach coordinator</h3><p>Support a small campus network, coordinate responsible distribution of approved updates and help maintain clear communication with volunteers.</p></div></div><div class="numbered-row"><span class="num">03</span><div><h3>Editorial or community contributor</h3><p>Suggest story ideas, help review publicly available source information and contribute student perspectives for editorial consideration.</p></div></div></div>' +
      '<div class="prose"><h2>Contribution expectations</h2><ul><li>Share only the latest approved Fixtrue material and retain the original source link.</li><li>Do not change eligibility, deadlines or program conditions when reposting information.</li><li>Never claim to represent an organiser or guarantee selection, access or benefits.</li><li>Respect campus rules, community guidelines and the privacy of other students.</li><li>Be transparent about your volunteer role and raise corrections promptly.</li></ul>' +
      '<h2>Application process</h2><p>When an intake opens, Fixtrue will publish an official notice outlining available roles, eligibility, expectations, review steps and the application route. There is no active online application form on this website today; we will not collect student information until a proper submission channel is configured.</p>' +
      '<h2>Certificates and recognition</h2><p>Certificates are not automatic and are not promised simply for joining a group. Any certificate eligibility, contribution period and review criteria will be stated in the relevant official intake notice. A certificate will be represented as verifiable only after a real issuance record exists in the verification system.</p>' +
      '<h2>Code of conduct</h2><ul><li>Be respectful, inclusive and honest in all campus interactions.</li><li>No spam, misleading promotion, harassment or pressure to participate.</li><li>Do not collect fees, passwords, identity documents or private student data on behalf of Fixtrue.</li><li>Do not create false claims about partnerships, endorsements or official affiliations.</li><li>Use Fixtrue materials only for the stated outreach purpose and report issues responsibly.</li></ul>' +
      '<div class="note-box"><strong>Current status:</strong> Online applications are not enabled. Follow the updates page for an official intake announcement. No certificate eligibility or selection outcome is implied by this information page.</div>' +
      '<div class="actions"><a class="button" href="/updates">Check official updates</a><a class="button secondary" href="/contact">Contact Fixtrue</a></div></div></div></section></main>';
  }

  function verifyPage() {
    return '<main id="main-content"><section class="page-hero"><div class="container"><div class="eyebrow">Public certificate service</div><h1>Verify a Fixtrue Certificate</h1><p class="lead">Use the unique certificate ID printed on a Fixtrue certificate to check its record. Verification is currently unavailable while the secure register is being configured.</p></div></section>' +
      '<section class="section"><div class="container"><div class="status-panel"><div class="status-line"><span class="status-dot"></span> Verification service inactive</div><h2>Certificate records are not connected yet.</h2><p>The secure certificate register and authorised issuer console have not been configured. This page cannot currently confirm whether a certificate is valid, revoked or not found. No certificate will be marked valid without checking its actual issuance record.</p>' +
      '<div class="lookup-form"><input type="text" name="certificate-id" placeholder="Certificate ID" aria-label="Certificate ID" disabled><button class="button" type="button" disabled>Verify certificate</button></div>' +
      '<p class="status-footnote">Status: INACTIVE · Database lookup: NOT CONFIGURED · QR verification: NOT ACTIVE</p></div>' +
      '<div class="prose"><h2>What a live verification result will show</h2><p>When the issuance register is connected, a verified lookup will display only the fields needed to confirm a certificate: recipient name, certificate title, initiative or program, issuing organisation, issue date, certificate ID, authorised issuer and status.</p><p>The service is planned to support three clear outcomes: <strong>Valid</strong>, <strong>Revoked</strong> and <strong>Not Found</strong>. An unavailable service will remain explicitly separate from those record outcomes.</p><div class="note-box">If you have received a certificate, retain the original document and QR code. Do not treat this inactive page as confirmation of authenticity. Contact the issuing team through an official channel once one is published.</div></div></div></section></main>';
  }

  function contactPage() {
    return '<main id="main-content"><section class="page-hero"><div class="container"><div class="eyebrow">Contact Fixtrue</div><h1>Have a useful update, a question or a correction?</h1><p class="lead">We welcome thoughtful messages from students, communities and organisations. Share enough context for the team to understand your note, and always include the original source for announcements.</p></div></section>' +
      '<section class="section"><div class="container"><div class="prose"><h2>Choose the right route</h2><p>The website does not currently have a private contact form or application backend. For now, the repository issue tracker is available for general, non-sensitive messages and website corrections.</p></div>' +
      '<div class="contact-row"><div class="contact-option"><h3>General enquiry or correction</h3><p>Open a GitHub issue for a public, non-sensitive message about the website or its content. Issues may be visible to anyone.</p><a href="' + githubIssuesUrl + '" target="_blank" rel="noopener noreferrer">Open a public GitHub issue ↗</a></div>' +
      '<div class="contact-option"><h3>Discover student opportunities</h3><p>For opportunity discovery and aggregation, visit StudentBuilder. It is a separate platform from Fixtrue.</p><a href="' + studentBuilderUrl + '" target="_blank" rel="noopener noreferrer">Visit StudentBuilder ↗</a></div></div>' +
      '<div class="note-box">Please do not post phone numbers, identity documents, passwords, private application details or other sensitive personal information in public GitHub issues. A dedicated private contact channel can be added when an official address or form backend is configured.</div></div></section></main>';
  }

  function privacyPage() {
    return '<main id="main-content"><section class="page-hero"><div class="container"><div class="eyebrow">Website information</div><h1>Privacy notice</h1><p class="lead">A plain-language note about the current Fixtrue website and the information it does — and does not — collect through its own features.</p></div></section>' +
      '<section class="section"><div class="container prose"><p><strong>Last updated: 27 December 2026</strong></p><h2>Current website state</h2><p>Fixtrue is currently a static information website. It does not provide user accounts, an online student application form, or a working certificate lookup. Those services will not be represented as active until the necessary systems are configured.</p><h2>Information you choose to share</h2><p>If you open a public GitHub issue through the contact link, the content you post may be visible publicly and is handled by GitHub under its own policies. Do not submit sensitive personal information there.</p><h2>Hosting and technical information</h2><p>The website is hosted on Vercel. Hosting infrastructure may process technical request information as part of delivering and securing the site. Refer to the hosting provider’s privacy information for details about its processing.</p><h2>Future features</h2><p>Before enabling applications, certificate issuance, verification or administrator access, Fixtrue should publish an updated privacy notice explaining the data collected, purpose, retention, access controls and contact route for privacy requests.</p><h2>Questions</h2><p>A private privacy contact channel is not configured on this site yet. Do not use public issue tracking for private data requests.</p></div></section></main>';
  }

  function termsPage() {
    return '<main id="main-content"><section class="page-hero"><div class="container"><div class="eyebrow">Website information</div><h1>Terms of use</h1><p class="lead">A guide to using Fixtrue’s information pages responsibly.</p></div></section>' +
      '<section class="section"><div class="container prose"><p><strong>Last updated: 27 December 2026</strong></p><h2>Independent information initiative</h2><p>Fixtrue is an independent student-opportunity media and outreach initiative. Unless an individual notice explicitly states otherwise, Fixtrue is not the organiser, sponsor, recruiter, selection authority or official representative of any third-party program, event, scholarship, internship or opportunity mentioned.</p><h2>Use original sources</h2><p>Information can change after publication. Readers should check the official organiser’s website and current notice for eligibility, deadlines, fees, requirements and application instructions before taking action.</p><h2>No guarantee of outcomes</h2><p>Fixtrue does not guarantee selection, admission, employment, rewards, certificates or any other outcome. Participation in outreach activities does not create an entitlement to a certificate unless the relevant official criteria are published and met.</p><h2>Responsible participation</h2><p>Do not misuse Fixtrue’s name or materials, impersonate organisers, misrepresent a volunteer role, spam communities or collect information from other students without a lawful and clear purpose.</p><h2>Separate initiatives</h2><p>Fixtrue and StudentBuilder are distinct initiatives. Fixtrue provides editorial media and student outreach. StudentBuilder is the separate opportunity discovery and aggregation platform.</p><h2>Availability</h2><p>Some features described as planned may not yet be active. An inactive application or certificate verification service should not be treated as proof of a submission, issuance or verification.</p></div></section></main>';
  }

  var pathname = window.location.pathname.replace(/\\/+$/, "") || "/";
  var routeTable = {
    "/": { title: "Fixtrue — Discover Opportunities. Unlock Potential.", active: "home", render: homePage },
    "/about": { title: "About Fixtrue", active: "about", render: aboutPage },
    "/updates": { title: "Updates — Fixtrue", active: "updates", render: updatesPage },
    "/outreach": { title: "Student Outreach Network — Fixtrue", active: "outreach", render: outreachPage },
    "/verify-certificate": { title: "Verify a Fixtrue Certificate", active: "", render: verifyPage },
    "/contact": { title: "Contact Fixtrue", active: "", render: contactPage },
    "/privacy": { title: "Privacy Notice — Fixtrue", active: "", render: privacyPage },
    "/terms": { title: "Terms of Use — Fixtrue", active: "", render: termsPage }
  };
  var page = routeTable[pathname] || routeTable["/"];
  document.title = page.title + " | Fixtrue";
  document.getElementById("site-header").innerHTML = header(page.active);
  document.getElementById("main-content").outerHTML = page.render();
  document.getElementById("site-footer").innerHTML = footer();

  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
  }
})();
