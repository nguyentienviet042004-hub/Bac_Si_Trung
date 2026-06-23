import { SectionReveal } from "./SectionReveal";
import { StaggerReveal, StaggerItem } from "./StaggerReveal";

interface PainPoint {
  num: string;
  title: string;
  desc: string;
}

export function PainPointsSection() {
  const painPoints: PainPoint[] = [
    {
      num: "01",
      title: "Đau khớp gối",
      desc: "Đau âm ỉ khi lên xuống cầu thang, tiếng lục khục khi co duỗi, cản trở đi lại hàng ngày."
    },
    {
      num: "02",
      title: "Đau vai gáy",
      desc: "Đau mỏi ê ẩm vùng cổ vai, lan xuống bả vai, tê bì cánh tay, hạn chế quay đầu."
    },
    {
      num: "03",
      title: "Đau cột sống",
      desc: "Đau mỏi thắt lưng khi ngồi/đứng lâu, nhói khi cúi hoặc mang vác, giảm hiệu suất lao động."
    },
    {
      num: "04",
      title: "Thoát vị đĩa đệm",
      desc: "Đĩa đệm lệch chèn ép rễ thần kinh, gây đau buốt lan xuống mông, đùi, chân kèm tê râm ran."
    },
    {
      num: "05",
      title: "Thoái hóa khớp",
      desc: "Bào mòn sụn khớp theo thời gian, viêm sưng định kỳ, mất sự trơn tru linh hoạt khi cử động."
    },
    {
      num: "06",
      title: "Hạn chế vận động",
      desc: "Giảm linh hoạt vận động, e ngại di chuyển, suy giảm cơ bắp và ảnh hưởng đến tinh thần."
    }
  ];

  return (
    <SectionReveal
      id="pain-points"
      className="py-20 bg-background relative border-b border-border"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-12">
          <span className="text-xs uppercase tracking-widest font-mono text-medical-blue font-bold">
            NHỮNG VẤN ĐỀ THƯỜNG GẶP
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-medical-navy italic tracking-tight leading-tight mt-2 mb-4">
            Cơn đau không chỉ ảnh hưởng đến khớp, mà còn làm thay đổi cách người bệnh sống mỗi ngày.
          </h2>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed font-light">
            Mỗi biểu hiện bất thường của khớp hay cột sống là một tín hiệu từ cơ thể. Thấu hiểu đúng bản chất cơn đau giúp định hướng phương pháp chăm sóc y khoa kịp thời và chính xác.
          </p>
        </div>

        {/* 6 Pain Point Cards grid */}
        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {painPoints.map((point) => (
            <StaggerItem key={point.num}>
              <div className="bg-surface border border-border rounded-2xl p-6 md:p-8 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-primary-blue flex flex-col gap-4 group h-full">
                
                {/* Blue ordinal number */}
                <span className="text-3xl font-serif italic text-primary-blue/80 font-bold">
                  {point.num}
                </span>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-serif italic text-medical-navy font-bold group-hover:text-primary-blue transition-colors">
                  {point.title}
                </h3>

                {/* Patient empathetic description */}
                <p className="text-sm md:text-base text-text-secondary leading-relaxed font-light font-sans">
                  {point.desc}
                </p>

              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>

      </div>
    </SectionReveal>
  );
}
