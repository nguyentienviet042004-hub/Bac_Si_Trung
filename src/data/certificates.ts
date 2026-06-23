export interface CertificateItem {
  id: string;
  title: string;
  issuer?: string;
  year?: string;
  image: string;
  alt: string;
}

export const certificates: CertificateItem[] = [
  {
    id: "cert-01",
    title: "Chứng chỉ Đào tạo TMS",
    issuer: "Đại học Y Dược TP. HCM",
    year: "520 tiết • 11/2025",
    image: "/images/certificates/certificate-01.jpg",
    alt: "Chứng chỉ đào tạo TMS - Đại học Y Dược TP. HCM"
  },
  {
    id: "cert-02",
    title: "Chứng nhận Gây tê Hoa Kỳ",
    issuer: "University of Minnesota",
    year: "Fellowship • 03/2026",
    image: "/images/certificates/certificate-02.jpg",
    alt: "Chứng nhận Gây tê Hoa Kỳ - University of Minnesota"
  },
  {
    id: "cert-03",
    title: "Hội nghị Đau Quốc tế",
    issuer: "Bangkok, Thái Lan",
    year: "Chứng nhận 2024",
    image: "/images/certificates/certificate-03.jpg",
    alt: "Chứng nhận tham gia Hội nghị Đau Quốc tế tại Thái Lan"
  },
  {
    id: "cert-04",
    title: "PTTK Việt Nam lần thứ 24",
    issuer: "Hội nghị Phẫu thuật Thần kinh",
    year: "Chứng nhận tham gia",
    image: "/images/certificates/certificate-04.jpg",
    alt: "Chứng nhận tham gia Hội nghị Phẫu thuật Thần kinh VN lần 24"
  },
  {
    id: "cert-05",
    title: "PTTK Việt Nam lần thứ 23",
    issuer: "Hội nghị Phẫu thuật Thần kinh",
    year: "Chứng nhận tham gia",
    image: "/images/certificates/certificate-05.jpg",
    alt: "Chứng nhận tham gia Hội nghị Phẫu thuật Thần kinh VN lần 23"
  },
  {
    id: "cert-06",
    title: "PTTK Trẻ VN & Điều dưỡng TK Châu Á",
    issuer: "Hội nghị quốc tế",
    year: "Chứng nhận tham gia",
    image: "/images/certificates/certificate-06.jpg",
    alt: "Chứng nhận tham gia PTTK Trẻ VN & Hội nghị Điều dưỡng Thần kinh Châu Á"
  }
];
