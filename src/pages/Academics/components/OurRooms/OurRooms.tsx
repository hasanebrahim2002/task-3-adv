import SectionBlock from "../../../../components/SectionBlock/SectionBlock";
import { useState, useEffect, useRef } from "react";
import "./OurRooms.css";

const OurRooms = ({
  roomsData,
}: {
  roomsData: Array<{ title: string; text: string; images: Array<string> }>;
}) => {
  const [itemsPerView, setItemsPerView] = useState<number>(4);
  const [slideWidth, setSlideWidth] = useState<number>(0);

  const [indexes, setIndexes] = useState<number[]>(Array(5).fill(0));

  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      let newItems = 4;
      if (w <= 600) newItems = 1;
      else if (w <= 900) newItems = 2;
      else if (w <= 1200) newItems = 3;

      setItemsPerView(newItems);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setIndexes(Array(5).fill(0));
  }, [itemsPerView]);

  useEffect(() => {
    if (refs.current[0]) {
      setSlideWidth(refs.current[0].offsetWidth / itemsPerView);
    }
  }, [itemsPerView]);

  const next = (i: number) => {
    setIndexes((prev) => {
      const copy = [...prev];
      const max = roomsData[i].images.length - itemsPerView;
      copy[i] = copy[i] >= max ? max : copy[i] + 1;
      return copy;
    });
  };

  const prev = (i: number) => {
    setIndexes((prev) => {
      const copy = [...prev];
      copy[i] = copy[i] <= 0 ? 0 : copy[i] - 1;
      return copy;
    });
  };

  return (
    <>
      <SectionBlock
        badge="Our Gallery"
        title="Our Rooms Gallery"
        text="Step into our Gallery and immerse yourself in a visual journey."
      />
      <div className="filterRooms">
        <span>all</span>
        <span>Classrooms</span>
        <span>Library</span>
        <span>Science Lab</span>
        <span>Computer Lab</span>
        <span>Garden and Nature Area</span>
      </div>
      {roomsData.map((room, i) => (
        <div key={i} className="sliderRooms">
          <div
            className="trackRooms"
            ref={(el) => (refs.current[i] = el)}
            style={{
              transform: `translateX(-${indexes[i] * slideWidth}px)`,
            }}
          >
            {room.images.map((img, j) => (
              <div
                className="slideRooms"
                key={j}
                style={{
                  flex: `0 0 ${100 / itemsPerView}%`,
                }}
              >
                <img src={img} alt="" />
              </div>
            ))}
          </div>

          <div className="bottomRooms">
            <h2>{room.title}</h2>

            <div className="navRooms">
              <button onClick={() => prev(i)}>‹</button>
              <button onClick={() => next(i)}>›</button>
            </div>
          </div>

          <p>{room.text}</p>
        </div>
      ))}
    </>
  );
};

export default OurRooms;
