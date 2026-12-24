// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Ph.D. student in Computer Science at UIUC, working on physics-informed machine learning for cyber-physical systems and the intersection of AI and control.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-our-paper-cat-is-accepted-by-kdd-2024-and-received-the-best-paper-award-congratulations-to-viet",
          title: 'Our paper CAT is accepted by KDD 2024 and received the best paper...',
          description: "",
          section: "News",},{id: "news-our-paper-vf-node-is-accepted-by-iclr-2025",
          title: 'Our paper VF-NODE is accepted by ICLR 2025.',
          description: "",
          section: "News",},{id: "news-our-paper-phy-ssm-is-accepted-by-icml-2025-congratulations-to-yuchen",
          title: 'Our paper Phy-SSM is accepted by ICML 2025. Congratulations to Yuchen!',
          description: "",
          section: "News",},{id: "news-our-paper-restorml-is-accepted-by-dcoss-iot-2025-and-received-best-paper-award-congratulations-to-jinyang",
          title: 'Our paper RestorML is accepted by DCOSS-IoT 2025 and received best paper award....',
          description: "",
          section: "News",},{id: "news-our-paper-adats-is-accepted-by-neurips-2025-congratulations-to-deniz",
          title: 'Our paper AdaTS is accepted by NeurIPS 2025. Congratulations to Deniz!',
          description: "",
          section: "News",},{id: "news-our-paper-odesteer-is-accepted-by-iclr-2026",
          title: 'Our paper ODESteer is accepted by ICLR 2026!',
          description: "",
          section: "News",},{id: "news-our-papers-westworld-is-accepted-by-iclr-2026-workshop-world-models-congratulations-to-yuchen",
          title: 'Our papers WestWorld is accepted by ICLR 2026 Workshop World Models.Congratulations to Yuchen!...',
          description: "",
          section: "News",},{id: "news-our-papers-westworld-and-dywave-are-accepted-by-icml-2026-and-westworld-receives-a-spotlight-distinction-congratulations-to-yuchen-and-tommy",
          title: 'Our papers WestWorld and Dywave are accepted by ICML 2026, and WestWorld receives...',
          description: "",
          section: "News",},{id: "news-i-am-recognized-as-a-gold-reviewer-for-icml-2026",
          title: 'I am recognized as a Gold Reviewer for ICML 2026!',
          description: "",
          section: "News",},{id: "news-two-papers-have-been-accepted-for-2027-conditional-complementary-feature-learning-for-early-exit-networks-will-appear-at-iclr-and-spar-on-learning-from-distributed-sensors-will-appear-at-sensys",
          title: 'Two papers have been accepted for 2027! Conditional Complementary Feature Learning for Early-Exit...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%6F%6E%67%6A%75%65%32@%69%6C%6C%69%6E%6F%69%73.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ZhaoHongjue", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0007-8501-6982", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=OoBQWBUAAAAJ", "_blank");
        },
      },{
        id: 'social-wechat_qr',
        title: 'Wechat_qr',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
