export interface MedicalEvent {
  id: string;
  title: string;
  type: "Hội nghị" | "Diễn đàn" | "Hội thảo" | "Khóa đào tạo";
  date?: string;
  location?: string;
  summary: string;
  coverImage: string;
  images: {
    src: string;
    alt: string;
  }[];
}

export const medicalEvents: MedicalEvent[] = [
  {
    id: "event-01",
    title: "Hội nghị Phẫu thuật Thần kinh Việt Nam lần thứ 24",
    type: "Hội nghị",
    date: "2024",
    location: "Việt Nam",
    summary: "Cập nhật kỹ thuật phẫu thuật thần kinh tiên tiến và xu hướng điều trị bảo tồn cột sống, khớp.",
    coverImage: "/images/events/event-01/cover.jpg",
    images: [
      { src: "/images/events/event-01/img-1.jpg", alt: "Bác sĩ tham gia báo cáo tại hội trường lớn" },
      { src: "/images/events/event-01/img-2.jpg", alt: "Thảo luận chuyên môn cùng hội đồng y khoa" },
      { src: "/images/events/event-01/img-3.jpg", alt: "Ảnh chụp cùng các đồng nghiệp tại hội nghị" }
    ]
  },
  {
    id: "event-02",
    title: "Hội nghị Đau Quốc tế 2024",
    type: "Hội nghị",
    date: "2024",
    location: "Bangkok, Thái Lan",
    summary: "Trao đổi kinh nghiệm quốc tế về can thiệp khớp ít xâm lấn và quản lý đau mạn tính.",
    coverImage: "/images/events/event-02/cover.jpg",
    images: [
      { src: "/images/events/event-02/img-1.jpg", alt: "Chứng nhận tham gia Hội nghị Đau Quốc tế" },
      { src: "/images/events/event-02/img-2.jpg", alt: "Chứng nhận tham gia Hội nghị PTTK Việt Nam" },
      { src: "/images/events/event-02/img-3.jpg", alt: "Chụp ảnh lưu niệm tại hội nghị" }
    ]
  },
  {
    id: "event-03",
    title: "The 4th Evolution of Pulsed Radiofrequency Symposium",
    type: "Hội nghị",
    date: "2024",
    location: "Hà Lan - Pháp",
    summary: "Cập nhật kỹ thuật PRF thế hệ mới trong can thiệp giảm đau từ các chuyên gia hàng đầu châu Âu.",
    coverImage: "/images/events/event-03/cover.jpg",
    images: [
      { src: "/images/events/event-03/img-1.jpg", alt: "Trình bày bài chia sẻ thực hành lâm sàng tại bệnh viện" },
      { src: "/images/events/event-03/img-2.jpg", alt: "Bác sĩ hướng dẫn thực hành kỹ năng siêu âm khớp" },
      { src: "/images/events/event-03/img-3.jpg", alt: "Giải đáp thắc mắc chuyên môn trong buổi hội thảo" }
    ]
  },
  {
    id: "event-04",
    title: "Global Online Pain Fellowship – Đại học Minnesota",
    type: "Khóa đào tạo",
    date: "2025–2026",
    location: "Hoa Kỳ (Đào tạo từ xa)",
    summary: "Chương trình đào tạo chuyên sâu về quản lý đau toàn diện – Đại học Minnesota, Hoa Kỳ.",
    coverImage: "/images/events/event-04/cover.jpg",
    images: [
      { src: "/images/events/event-04/img-1.jpg", alt: "Chứng nhận Hội nghị Đau Quốc tế" },
      { src: "/images/events/event-04/img-2.jpg", alt: "Chứng nhận Hội nghị PTTK Việt Nam lần thứ 24" },
      { src: "/images/events/event-04/img-3.jpg", alt: "Chứng nhận Hội nghị PTTK Trẻ VN & Điều dưỡng TK Châu Á" }
    ]
  },
  {
    id: "event-05",
    title: "Hội nghị Phẫu thuật Thần kinh Việt Nam lần thứ 23",
    type: "Hội nghị",
    date: "2023",
    location: "Việt Nam",
    summary: "Cập nhật tiến bộ chẩn đoán và điều trị bệnh lý cột sống, thần kinh ngoại biên.",
    coverImage: "/images/events/event-05/cover.jpg",
    images: [
      { src: "/images/events/event-05/img-1.jpg", alt: "Chứng nhận tham gia Hội nghị Đau Quốc tế" },
      { src: "/images/events/event-05/img-2.jpg", alt: "Chứng nhận tham gia Hội nghị PTTK Việt Nam" },
      { src: "/images/events/event-05/img-3.jpg", alt: "Chứng nhận tham gia Hội nghị PTTK Trẻ VN" }
    ]
  }
];
