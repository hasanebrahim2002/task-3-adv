import "./Recognitions.css";
import { useEffect, useState } from "react";
import SectionBlock from "../../../../components/SectionBlock/SectionBlock";
import Card from "../../../../components/Card/Card";
const benefitsData = [
  {
    icon: "/Recognitions1.png",
    title: "Outstanding Early Childhood Education Awar",
    description:
      "Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment.",
  },
  {
    icon: "/Recognitions2.png",
    title: "Innovative STEAM Education Award",
    description:
      "Awarded by the Education Excellence Association for our pioneering efforts in introducing innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that ignite creativity and critical thinking in young learners.",
  },
  {
    icon: "/Recognitions3.png",
    title: "Environmental Stewardship Award",
    description:
      "Received from the Green Earth Society for our dedication to environmental education, sustainable practices, and fostering a love for nature in our students.",
  },
];

type Testimonial = {
  name: string;
  text: string;
  img: string;
};

type SliderInterface = {
  data: Testimonial[];
};

const Recognitions = ({ data }: SliderInterface) => {
  const [index, setIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setItemsPerView(1);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(data.length - itemsPerView, 0);
  const next = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };
  const prev = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="testimonials">
      <SectionBlock
        badge="Our Achievements"
        title="Our Awards and Recognitions"
        text="Little Learners Academy takes pride in our commitment to delivering high-quality education and outstanding student experiences. We are honored to have received various awards and recognitions for our dedication to early childhood education. These accolades reflect our team's relentless efforts in creating an exceptional learning environment for our students."
      />
      <div className="benefits">
        <div className="slider-wrapper">
          <button className="nav" onClick={prev}>
            ◀
          </button>

          <div className="slider">
            <div
              className="track"
              style={{
                transform: `translateX(-${index * (100 / itemsPerView)}%)`,
              }}
            >
              {benefitsData.map((item, i) => (
                <div
                  className="slide"
                  key={i}
                  style={{
                    flex: `0 0 calc((100% - ${
                      (itemsPerView - 1) * 20
                    }px) / ${itemsPerView})`,
                  }}
                >
                  <Card
                    icon={item.icon}
                    title={item.title}
                    description={item.description}
                  />
                </div>
              ))}
            </div>
          </div>

          <button className="nav" onClick={next}>
            ▶
          </button>
        </div>
      </div>
    </section>
  );
};

export default Recognitions;
