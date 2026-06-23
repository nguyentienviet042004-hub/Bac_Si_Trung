export interface DoctorProfile {
  fullName: string;
  degree: string;
  hospitalTitle: string;
  specialty: string;
  hospital: string;
  experience?: string;
  languages?: string[];
  focusAreas: string[];
  shortIntroduction: string;
  fullIntroduction: string[];
  quote?: string;
  portraitImage: string;
  workingImage?: string;
}

export const doctorProfile: DoctorProfile = {
  fullName: "BS. Đàm Quang Trung",
  degree: "MMed (Thạc sĩ Y khoa)",
  hospitalTitle: "Chuyên khoa Điều trị Đau & Gây tê",
  specialty: "Điều trị Đau & Gây tê",
  hospital: "Bệnh viện Bưu điện Trung ương",
  experience: "15+ năm kinh nghiệm lâm sàng",
  languages: ["Tiếng Việt", "Tiếng Anh"],
  focusAreas: [
    "Từ trường xuyên sọ (TMS) — điều trị đau mạn tính không xâm lấn",
    "Đau cổ vai gáy — chẩn đoán & can thiệp tối thiểu",
    "Đau dây thần kinh — điều trị đau thần kinh ngoại biên",
    "Đau xương cụt — tiêm corticoid & phong bế thần kinh",
    "Đau sau Zona thần kinh — phác đồ đa mô thức",
    "Phong bế thần kinh & Gây tê dưới hướng dẫn siêu âm"
  ],
  shortIntroduction:
    "Bác sĩ Trung là chuyên gia trong lĩnh vực Điều trị Đau & Gây tê, tốt nghiệp Global Online Pain Fellowship tại Đại học Minnesota (Hoa Kỳ) và sở hữu chứng chỉ đào tạo TMS chuyên sâu. Bác sĩ đồng hành cùng người bệnh trong kiểm soát cơn đau và phục hồi chức năng vận động.",
  fullIntroduction: [
    "Tốt nghiệp chuyên ngành Y khoa, bác sĩ Đàm Quang Trung đã hoàn thành chương trình Global Online Pain Fellowship kéo dài 12 tháng tại Đại học Minnesota (Hoa Kỳ), được cấp chứng nhận bởi Khoa Gây mê — một trong những trung tâm đào tạo gây tê hàng đầu thế giới.",
    "Bác sĩ cũng tốt nghiệp khóa đào tạo chuyên sâu về Điều trị bằng Từ trường Xuyên sọ (TMS) tại Đại học Y Dược Thành phố Hồ Chí Minh (520 tiết học, 2025), trang bị nền tảng vững chắc trong phương pháp điều trị đau không xâm lấn tiên tiến nhất."
  ],
  quote: "Tận tâm trong điều trị — Xuất sắc trong chuyên môn.",
  portraitImage: "/images/doctor/doctor-portrait.jpg",
  workingImage: "/images/doctor/doctor-working.jpg"
};
