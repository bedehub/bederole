export const companyConfig = {
  company_name: "Bede Grup",
  industry: "Media Lokal & Digital Agency",
  founded_year: 2024,
  website_status: "Proper & Professional Standard",

  company_profile: {
    about:
      "Bede Grup adalah perusahaan media lokal yang berdedikasi untuk memberikan informasi akurat dan solusi digital inovatif. Kami mengelola ekosistem media yang mencakup berita online, produksi konten, dan layanan teknologi.",
    vision:
      "Menjadi grup media lokal paling berpengaruh di Indonesia melalui digitalisasi yang progresif.",
    mission: [
      "Menyediakan platform berita lokal yang cepat dan terpercaya.",
      "Mengembangkan talenta kreatif dalam produksi konten digital.",
      "Mendorong transparansi informasi melalui laporan publik yang berkala.",
    ],
    address: "Jakarta, Indonesia",
    social_media: {
      instagram: "@bedegrup",
      youtube: "TerPodcast Official",
      news_portal: "warungbede.biz.id",
    },
  },

  programs: [
    {
      id: "PRG001",
      name: "Warung Bede News",
      description:
        "Portal berita lokal yang fokus pada isu terkini dan edukasi masyarakat.",
      status: "Running",
      image_url: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400",
    },
    {
      id: "PRG002",
      name: "BedeTech Agency",
      description:
        "Layanan pembuatan website profesional dan template blogspot untuk UMKM.",
      status: "Running",
      image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    },
    {
      id: "PRG003",
      name: "TerPodcast",
      description:
        "Program bincang santai mengenai teknologi, gaya hidup, dan kewirausahaan.",
      status: "Active",
      image_url: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400",
    },
  ],

  periodic_reports: [
    {
      report_id: "REP2026-Q1",
      title: "Laporan Kinerja Kuartal I 2026",
      publish_date: "2026-03-01",
      file_url: "/downloads/reports/Q1-2026-BedeGrup.pdf",
      summary:
        "Peningkatan traffic media sebesar 25% dibandingkan tahun sebelumnya.",
    },
  ],

  press_releases: [
    {
      release_id: "PR-2026-001",
      title:
        "Bede Grup Resmi Meluncurkan Dashboard Monitoring Kinerja Terintegrasi",
      date: "2026-03-08",
      author: "CEO Office",
      image_url: "", // optional hero image
      content:
        "Jakarta - PT Bede Grup hari ini resmi memperkenalkan sistem admin panel terbaru untuk meningkatkan efisiensi operasional grup media...",
      tags: ["Corporate", "Tech Update"],
    },
  ],

  admin_panel_config: {
    dashboard_access: ["CEO", "Admin", "Manager"],
    modules: {
      profile_manager: {
        editable_fields: ["About", "Vision", "Mission", "Contact"],
        last_update: "2026-03-08",
      },
      program_editor: {
        allow_add_new: true,
        allow_delete: false,
        track_performance_metrics: true,
      },
      report_uploader: {
        allowed_format: [".pdf", ".xlsx"],
        max_file_size: "10MB",
      },
      press_release_studio: {
        status_options: ["Draft", "Published", "Archived"],
        rich_text_editor: true,
      },
    },
    performance_monitoring: {
      metrics_tracked: [
        "Visitor Count",
        "Engagement Rate",
        "Ads Revenue",
        "Project Status",
      ],
    },
  },
};
