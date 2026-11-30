document.addEventListener("DOMContentLoaded", () => {
  // 1. Topbar Scroll Effect
  const topbar = document.getElementById("topbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 35) {
      topbar.classList.add("scrolled");
    } else {
      topbar.classList.remove("scrolled");
    }
  });

  // 2. Smooth Scroll & Auto-Focus on Hero Conversion Form
  const focusFormBtn = document.getElementById("focusFormBtn");
  const stickyCta = document.getElementById("stickyCta");
  const fullNameInput = document.getElementById("fullName");

  const scrollToForm = (e) => {
    e.preventDefault();
    const formSection = document.getElementById("hero-form");
    formSection.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      fullNameInput.focus();
    }, 550);
  };

  if (focusFormBtn) {
    focusFormBtn.addEventListener("click", scrollToForm);
  }
  if (stickyCta) {
    stickyCta.addEventListener("click", scrollToForm);
  }

  // 3. Lead Form Conversion Handler
  const leadForm = document.getElementById("leadForm");
  const formFeedback = document.getElementById("formFeedback");
  const slotCount = document.getElementById("slotCount");
  let remainingSlots = 4;

  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = fullNameInput.value.trim();
    const brand = document.getElementById("brandName").value.trim();
    const contact = document.getElementById("contactInfo").value.trim();
    const goal = document.getElementById("primaryGoal").value;

    if (remainingSlots > 1) {
      remainingSlots -= 1;
      slotCount.textContent = remainingSlots + " Tersisa";
    }

    formFeedback.textContent =
      "Terima kasih, " +
      name +
      ". Campaign Blueprint untuk " +
      brand +
      " (Target: " +
      goal +
      ") akan dikirim ke " +
      contact +
      " dalam 24 jam.";
    leadForm.reset();
  });

  // 4. Interactive 5-Pillar Blueprint Content (Chapter 11 PDF)
  const pillars = [
    {
      step: "KOMPONEN 01 DARI 05",
      title: "Goal Setting and Tracking",
      desc: "Menetapkan tujuan yang jelas dan terukur sebagai fondasi utama agar efektivitas kampanye media digital dapat dievaluasi dan dioptimalkan.",
      items: [
        {
          title: "Define SMART Goals",
          text: "Specific, Measurable, Achievable, Relevant, Time-bound (contoh: meningkatkan trafik website +20% pada Q3).",
        },
        {
          title: "Key Performance Indicators (KPIs)",
          text: "Metrik spesifik seperti Conversion Rates, Engagement Metrics, Click-Through Rates (CTR), dan Customer Acquisition Costs (CAC).",
        },
        {
          title: "Establish Benchmarks",
          text: "Menganalisis data historis dan performa saat ini sebagai garis dasar (baseline) penetapan target yang realistis.",
        },
        {
          title: "Continuous Monitoring",
          text: "Pemantauan kinerja secara real-time melalui dasbor analitik agar penyesuaian strategi dapat dilakukan dengan cepat.",
        },
      ],
    },
    {
      step: "KOMPONEN 02 DARI 05",
      title: "Campaign Insight",
      desc: "Wawasan pasar, lanskap persaingan, dan pemahaman audiens untuk meminimalkan risiko serta memandu keputusan strategis.",
      items: [
        {
          title: "Market Research",
          text: "Mendalami tren industri, pergeseran perilaku konsumen, dan teknologi baru untuk mengidentifikasi peluang serta ancaman.",
        },
        {
          title: "Competitor Analysis",
          text: "Mengevaluasi strategi digital, penempatan iklan, pesan, dan interaksi audiens kompetitor untuk merumuskan USP.",
        },
        {
          title: "SWOT Analysis",
          text: "Evaluasi komprehensif atas Strengths, Weaknesses, Opportunities, dan Threats untuk menguji kelayakan kampanye.",
        },
        {
          title: "Audience Research",
          text: "Mengumpulkan data demografi, psikografi, dan kebiasaan daring audiens target untuk menyusun pesan yang tepat.",
        },
      ],
    },
    {
      step: "KOMPONEN 03 DARI 05",
      title: "Segmentation and Targeting",
      desc: "Memastikan pesan kampanye menjangkau orang yang tepat pada waktu yang tepat sehingga relevansi dan keterlibatan meningkat maksimal.",
      items: [
        {
          title: "Demographic & Geographic",
          text: "Mengelompokkan audiens berdasarkan usia, pendidikan, serta penargetan spesifik wilayah, kota, atau lingkungan lokal.",
        },
        {
          title: "Psychographic Segmentation",
          text: "Memetakan nilai, sikap, dan gaya hidup untuk menggali motivasi terdalam di balik keputusan audiens.",
        },
        {
          title: "Behavioural Segmentation",
          text: "Menargetkan pengguna berdasarkan kebiasaan pembelian, interaksi situs web, penggunaan produk, dan loyalitas.",
        },
        {
          title: "Buyer Persona Development",
          text: "Menyusun profil pembeli ideal yang detail agar kampanye terasa empatik dan relevan bagi setiap segmen.",
        },
      ],
    },
    {
      step: "KOMPONEN 04 DARI 05",
      title: "Offer and Message Development",
      desc: "Penawaran yang memikat dan pesan yang kuat untuk mengubah ketertarikan audiens menjadi tindakan nyata melalui komunikasi nilai yang jernih.",
      items: [
        {
          title: "Focus on Benefits, Not Just Features",
          text: "Menjelaskan masalah apa yang diselesaikan produk dan bagaimana produk tersebut meningkatkan kualitas hidup pelanggan.",
        },
        {
          title: "Unique Value Proposition (UVP)",
          text: "Menonjolkan nilai pembeda utama yang memisahkan merek Anda dari para kompetitor di pasar.",
        },
        {
          title: "Persuasive Storytelling & CTA",
          text: "Menggunakan bahasa persuasif, alur cerita relevan, serta Call to Action (CTA) yang jelas dan tidak ambigu.",
        },
        {
          title: "Brand Consistency",
          text: "Menjaga keseragaman identitas dan pesan merek di seluruh titik sentuh (touchpoints) interaksi audiens.",
        },
      ],
    },
    {
      step: "KOMPONEN 05 DARI 05",
      title: "Integration into Overall Media Schedule or Plan",
      desc: "Menyatukan kampanye digital ke dalam strategi pemasaran dan jadwal media secara keseluruhan agar setiap kanal saling memperkuat.",
      items: [
        {
          title: "Timing & Phasing",
          text: "Menyelaraskan peluncuran kampanye digital dan pesan utama dengan rilis produk baru atau momentum musiman.",
        },
        {
          title: "Channel Synergy",
          text: "Memastikan konsistensi pesan dan branding di seluruh kanal digital maupun offline agar saling melengkapi.",
        },
        {
          title: "Budget Allocation",
          text: "Mengoptimalkan distribusi belanja media digital berdasarkan ekspektasi ROI dan metrik kinerja tiap kanal.",
        },
        {
          title: "Cross-Functional Collaboration",
          text: "Kolaborasi erat antara tim digital marketing, kreator konten, sales, dan PR menuju satu sasaran bersama.",
        },
      ],
    },
  ];

  const pillarButtons = document.querySelectorAll(".pillar-btn");
  const detailStep = document.getElementById("detailStep");
  const detailTitle = document.getElementById("detailTitle");
  const detailDesc = document.getElementById("detailDesc");
  const detailItems = document.getElementById("detailItems");

  const renderPillar = (idx) => {
    const item = pillars[idx];
    detailStep.textContent = item.step;
    detailTitle.textContent = item.title;
    detailDesc.textContent = item.desc;

    detailItems.innerHTML = "";
    item.items.forEach((sub) => {
      const card = document.createElement("div");
      card.className = "p-subcard";

      const h4 = document.createElement("h4");
      h4.textContent = sub.title;

      const p = document.createElement("p");
      p.textContent = sub.text;

      card.appendChild(h4);
      card.appendChild(p);
      detailItems.appendChild(card);
    });
  };

  pillarButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      pillarButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPillar(parseInt(btn.dataset.index, 10));
    });
  });

  renderPillar(0);

  // 5. Interactive Campaign Previewer
  const modeButtons = document.querySelectorAll(".mode-btn");
  const prevKpi = document.getElementById("prevKpi");
  const prevChannel = document.getElementById("prevChannel");

  const previewModes = {
    sales: {
      kpi: "Conversion Rate, Customer Acquisition Cost (CAC), dan Return on Investment (ROI) melalui Google Analytics & Direct Attribution Links.",
      channel:
        "Sinergi Google Search Ads (high-intent keywords), Instagram Shopping Ads, Email Loyalty Program, serta penawaran diskon terbatas yang menonjolkan manfaat utama.",
    },
    traffic: {
      kpi: "Pertumbuhan Sesi Website (+20% dalam Q3), Click-Through Rate (CTR), dan Engagement Metrics pada dasbor pemantauan real-time.",
      channel:
        "Kombinasi TikTok Short-Form Video, konten edukatif di media sosial, serta Google Search Ads dengan Call to Action (CTA) yang tegas.",
    },
    awareness: {
      kpi: "Kenaikan Brand Mentions (+20%), jangkauan audiens (Reach), dan interaksi konten melalui Social Media Insights.",
      channel:
        "Kolaborasi influencer autentik di Instagram, video storytelling behind-the-scenes di TikTok, serta pesan merek yang konsisten di seluruh touchpoints.",
    },
  };

  const renderPreview = (mode) => {
    prevKpi.textContent = previewModes[mode].kpi;
    prevChannel.textContent = previewModes[mode].channel;
  };

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPreview(btn.dataset.mode);
    });
  });

  renderPreview("sales");

  // 6. Scroll Reveal Animation
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((el) => observer.observe(el));
});
