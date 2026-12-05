export interface CaseStudyChallenge {
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  company: string;
  role: string;
  period: string;
  problem: string;
  goal: string;
  activities: string[];
  challenges: CaseStudyChallenge[];
  workflowSteps: string[];
  outcome: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string; // Link website publik yang bisa diakses
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    id: "dna-client-survey",
    title: "PT DNA Client Experience Survey",
    description:
      "Sistem survei kepuasan klien 5-tahap interaktif untuk PT DNA Jaya Group dengan alur terpadu deklarasi Google Maps review, kompresi foto otomatis, integrasi Supabase, dan dashboard admin internal.",
    tags: ["HTML5", "CSS3", "JavaScript", "Supabase", "Vercel"],
    image: "/dna-survey-preview.png",
    liveUrl: "https://pt-dna-survey.vercel.app/",
    caseStudy: {
      company: "PT DNA Jaya Group",
      role: "Web Developer Intern (PKL)",
      period: "20 Juli – 4 Desember 2026",
      problem:
        "PT DNA Jaya Group membutuhkan media survei kepuasan klien yang terstruktur, cepat diakses dari perangkat klien, sekaligus memiliki pusat pemantauan internal yang rapi agar data ulasan dan bukti review mudah diverifikasi.",
      goal:
        "Merancang dan membangun halaman web survei klien yang ramah pengguna beserta dashboard khusus admin yang terhubung langsung ke basis data cloud Supabase.",
      activities: [
        "Membuat halaman web survei kepuasan klien interaktif menggunakan HTML5, CSS3, dan JavaScript.",
        "Mengembangkan dashboard admin khusus untuk memantau, menyaring, dan mengelola data survei secara internal.",
        "Melakukan konfigurasi dan pengaturan database PostgreSQL pada Supabase untuk penyimpanan data survei serta verifikasi penilaian digital.",
        "Memperbaiki dan menyempurnakan tampilan desain (UI/UX) pada website survei klien maupun dashboard admin agar responsif dan rapi.",
      ],
      challenges: [
        {
          title: "Alur Pengisian Survei 5-Tahap yang Jelas",
          detail:
            "Menyusun langkah demi langkah mulai dari penilaian layanan, deklarasi ulasan Google Maps, hingga kompresi foto otomatis di browser agar proses kirim tetap ringan dan tidak membuat klien bingung.",
        },
        {
          title: "Sinkronisasi Web Klien & Dashboard Admin dengan Supabase",
          detail:
            "Mengatur skema tabel dan koneksi Supabase sehingga setiap kiriman survei klien langsung tersimpan rapi dan dapat dipantau secara khusus melalui dashboard admin.",
        },
        {
          title: "Penyempurnaan Desain Antarmuka (UI/UX)",
          detail:
            "Melakukan iterasi perbaikan tata letak, hierarki teks, dan responsivitas pada tampilan web klien serta dashboard admin memakai HTML, CSS, dan JavaScript.",
        },
      ],
      workflowSteps: [
        "Klien membuka web survei publik dan mengisi identitas singkat",
        "Klien memberikan penilaian pengalaman layanan secara terstruktur",
        "Tahap deklarasi ulasan Google Maps terintegrasi dalam alur survei",
        "Unggah foto pendukung dengan kompresi otomatis di sisi browser",
        "Data terverifikasi masuk ke database Supabase dan dipantau melalui dashboard admin internal",
      ],
      outcome:
        "Website survei klien aktif online di pt-dna-survey.vercel.app dan terhubung penuh dengan database Supabase serta dashboard khusus admin untuk mendukung evaluasi layanan PT DNA Jaya Group.",
    },
  },
];
