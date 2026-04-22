import "./Testimonials.css";
import { useEffect, useState } from "react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import SectionBlock from "../../../../components/SectionBlock/SectionBlock";

type Testimonial = {
  name: string;
  text: string;
  img: string;
};

type SliderInterface = {
  data: Testimonial[];
};

const Testimonials = ({ data }: SliderInterface) => {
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
        badge="Their Happy Words 😊"
        title="Our Testimonials"
        text=" Our testimonials are heartfelt reflections of the nurturing
          environment we provide, where children flourish both academically and
          emotionally."
      />
      <div className="slider-wrapper">
        <button className="nav" onClick={prev}>
          <MdKeyboardArrowLeft />
        </button>

        <div className="slider">
          <div
            className="track"
            style={{
              transform: `translateX(-${index * (100 / itemsPerView)}%)`,
            }}
          >
            {data.map((item, index) => (
              <div
                className="slide"
                key={index}
                style={{
                  flex: `0 0 calc((100% - ${
                    (itemsPerView - 1) * 20
                  }px) / ${itemsPerView})`,
                }}
              >
                <div className="card">
                  <div className="avatar">
                    <img src={item.img} alt={item.name} />
                  </div>

                  <h3>{item.name}</h3>
                  <div className="stars">★★★★★</div>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="nav" onClick={next}>
          <MdKeyboardArrowRight />
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
