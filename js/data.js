/* ============================================================
   EDIT THIS FILE to change anything on your portfolio.
   Text goes between "quotes". Keep the commas at line ends.
   Images live in assets/images/, PDFs live in assets/pdf/.
   ============================================================ */
window.SITE = {

  /* ---------- You ---------- */
  name: "Ian Jay Kyle Tipanero",
  firstName: "Ian Jay Kyle",
  initials: "IJ",
  role: "Full Stack Developer · Graphic Designer",   // shown in the sidebar
  badge: "IT Graduate",                              // shown under your photo on Home
  photo: "assets/images/ProfileniIan.png",                // replace this file with your own photo
  available: "Open for new clients",                 // leave "" to hide the green status pill

  /* ---------- Home page ---------- */
  hero: {
    title: "Websites that work. Designs that stick.",
    text: "I'm Ian Jay Kyle, a Full Stack Developer and Graphic Designer from Bato, Camarines Sur. I turn complex ideas into clean, simple websites, and I also offer basic IT support.",
    button: "Work with me"
  },
  focus: {
    text: "Building web, shaping visuals, supporting users.",
    label: "Web Developer"
  },
  aboutCard: {
    text: "The person behind the work: my story, skills and what I'm aiming for.",
    detail: "I build user-friendly websites, create visual designs, and offer practical IT support—turning ideas into clear digital experiences.",
    chips: ["Developer", "Designer", "IT Support"]
  },
  projectsCardText: "Websites, apps, games and system documentation I've built.",

  /* Services card on Home. icon = any icon name from the list in README.md */
  services: [
    { icon: "monitor",     title: "Website development",      text: "Responsive, fast, easy to update" },
    { icon: "paint-brush", title: "Graphic design", text: "Layouts, banners, product images" },
    { icon: "headset",     title: "Basic IT support",         text: "Software, hardware and network setup" }
  ],

  /* ---------- Social links (use the full https:// address) ---------- */
  socials: [
    { icon: "b-linkedin",  label: "LinkedIn",  url: "https://www.linkedin.com/in/ian-jay-kyle-tipanero-1a547038a?utm_source=share_via&utm_content=profile&utm_medium=member_ios" },
    { icon: "b-github",    label: "GitHub",    url: "https://github.com/IannQt" },
    { icon: "b-facebook",  label: "Facebook",  url: "https://www.facebook.com/ianjaykyletipanero" },
    { icon: "b-instagram", label: "Instagram", url: "https://www.instagram.com/iann_qtt?fbclid=IwY2xjawWRqE9leHRuA2FlbQIxMABicmlkETFMNm9HSmtkRGpnY1ZUWUwzc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHpGOSUDk_hXKkFobBG5y78FH_Y3wDtGVI329LDJQFZsfSd_lwDn_UcGsls7G_aem_VNmLciA-FWGmi5KWuwismQ" }
  ],

  /* ---------- Contact ---------- */
  contact: {
    email: "kyletipanero19@gmail.com",
    phone: "+63 951 497 9533",
    location: "Masoli, Bato, Camarines Sur, Bicol, Philippines"
  },

  /* ---------- About page ---------- */
  about: {
    intro: "Full stack developer, Graphic Designer and aspiring IT support specialist.",
    paragraphs: [
      "I'm Ian Jay Kyle Tipanero, a Full Stack Developer, Graphic Designer and aspiring IT Support Specialist from Bato, Camarines Sur. I specialize in web development and focus on transforming complex ideas into clean, simple and intuitive digital experiences.",
      "I build websites that are functional, user-friendly and visually engaging. I make sure every project reflects your brand identity while keeping clarity, usability and modern design standards. I also provide basic technical support, including software and hardware troubleshooting, and basic networking setup and configuration. My goal is to deliver solutions that are both reliable and efficient."
    ]
  },

  education: [
    { school: "Camarines Sur Polytechnic Colleges", period: "August 2022 to July 2026", detail: "Bachelor of Science in Information Technology" }
  ],

  skills: [
    "Full stack web development", "UI/UX design", "Graphic design", "Responsive websites",
    "Software troubleshooting", "Hardware troubleshooting", "Basic networking"
  ],

  experience: [
    {
      title: "Web Developer & Graphic Designer Intern, Wellness Pro Incorporated",
      period: "February 2026 to May 2026",
      text: "Designed and developed a visually appealing, user-friendly website that showcased the company's products and services. Worked with the marketing team on banners, product images and promotional materials for the site."
    },
    {
      title: "Full Stack Developer, Commission based",
      period: "November 2024 to January 2025",
      text: "Developed and maintained BusinessPro websites for clients, making them visually appealing, user-friendly and optimized for performance. Worked with clients to understand their goals and recommended improvements to design and functionality."
    },
    {
      title: "Full Stack Developer, Barangay System",
      period: "October 2023 to December 2023",
      text: "Designed and developed a Barangay Clearance and Certification System website for the local government unit. Worked with local officials to understand their needs and recommended improvements to design and functionality."
    },
    {
      title: "Community IT Support, Voluntary",
      period: "December 2022 to February 2023",
      text: "Provided basic technical support to community members, including software and hardware troubleshooting and basic networking setup. Helped maintain and update the community's IT infrastructure. Ran training sessions on basic computer skills, internet safety and common software, and worked with local organizations to identify IT needs."
    }
  ],

  /* ---------- Sliding tech stack on Home ----------
     icon  = logo name (see README.md), color = logo color */
  tools: [
    { icon: "b-html5",        name: "HTML5",              color: "#e34f26" },
    { icon: "b-css",          name: "CSS3",               color: "#2d8fe0" },
    { icon: "b-javascript",   name: "JavaScript",         color: "#f7df1e" },
    { icon: "b-bootstrap",    name: "Bootstrap",          color: "#8d63d6" },
    { icon: "b-tailwindcss",  name: "Tailwind CSS",       color: "#06b6d4" },
    { icon: "b-php",          name: "PHP",                color: "#8a8fd0" },
    { icon: "b-java",         name: "Java",               color: "#0074bd" },
    { icon: "b-mysql",        name: "MySQL",              color: "#4f9fd1" },
    { icon: "b-react",        name: "React Native",       color: "#61dafb" },
    { icon: "i-code",         name: "Visual Studio Code", color: "#2b9bf0" },
    { icon: "b-sublimetext",  name: "Sublime Text",       color: "#ff9800" },
    { icon: "b-ps",           name: "Adobe Photoshop",    color: "#31a8ff" },
    { icon: "b-word",         name: "Microsoft Word",     color: "#2b7cd3" },
    { icon: "b-excel",        name: "Microsoft Excel",    color: "#21a366" },
    { icon: "b-powerpoint",   name: "Microsoft PowerPoint", color: "#ed6c47" },
    { icon: "b-claude",       name: "Claude AI",           color: "#d97757" },
    { icon: "b-openai",       name: "ChatGPT",             color: "var(--fg)" },
    { icon: "b-canva",        name: "Canva",              color: "#00c4cc" },
    { icon: "b-git",          name: "Git",                color: "#f05032" },
    { icon: "b-github",       name: "GitHub",             color: "var(--fg)" },
    { icon: "b-xampp",        name: "XAMPP",              color: "#fb7a24" },
    { icon: "b-codeigniter",  name: "CodeIgniter",        color: "#ef4223" }
  ],

  /* ---------- Projects ----------
     category filter buttons are made from these names automatically.
     image  = thumbnail in assets/images/
     live   = live project URL ("" to hide the button)
     pdf    = PDF in assets/pdf/ ("" to hide the button), opens inside the site
     gallery = optional screenshot paths, opens as an in-page gallery */
  projects: [
    { title: "Sizzling Pinoy - Pinoy Food Recipe", category: "Web development",
      image: "assets/images/sizzlingg.jpg", live: "https://iannqt.github.io/SizzlingPinoyWeb/home.html", pdf: "" },
    { title: "Business Pro", category: "Web development",
      image: "assets/images/BussinessPro.png", live: "https://iannqt.github.io/BussinessPro/", pdf: "" },
    { title: "PocketBudget", category: "Application Development",
      image: "assets/images/login.png", live: "https://github.com/IannQt/pocketbudget-mobile-app/blob/master/README.md", pdf: "" },
    { title: "Personal Game Branding", category: "Game Development",
      image: "assets/images/Game.png", live: "https://iannqt.github.io/Personal-Game-branding/Branding.html", pdf: "" },
    { title: "Gym Members Record Management System", category: "PDF Documentation",
      image: "assets/images/gym.png", live: "", pdf: "assets/pdf/IT2BGroup5 - Proposal.pdf" },
    { title: "Barangay Clearance And Certification System", category: "Web development",
      image: "assets/images/admin.png", live: "", pdf: "assets/images/barangay/admin/Tipanero_IanJayKyle_D..pdf",
      gallery: [
        "assets/images/barangay/user/register.png",
        "assets/images/barangay/user/usertype.png",
        "assets/images/barangay/user/dashboard.png",
        "assets/images/barangay/user/request.png",
        "assets/images/barangay/user/track.png",
        "assets/images/barangay/user/document.png",
        "assets/images/barangay/user/profile.png",
        "assets/images/barangay/user/user.png",
        "assets/images/barangay/admin/admin-dashboard.png",
        "assets/images/barangay/admin/admin-request.png",
        "assets/images/barangay/admin/admin-viewinfo.png",
        "assets/images/barangay/admin/admin-approve.png",
        "assets/images/barangay/admin/admin-reject.png",
        "assets/images/barangay/admin/admin-userregister.png",
        "assets/images/barangay/admin/admin.png"
      ] },
      { title: "Web Based Health Management System With Data Analytics And RFID For Camarines Sur Polytechnic Colleges Clinic", category: "PDF Documentation",
      image: "assets/images/Clinic.jpg", live: "", pdf: "assets/pdf/CapstoneSystemDocumentation.pdf" }
    
  ]
};
