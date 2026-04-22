import SectionBlock from "../../../../components/SectionBlock/SectionBlock";
import "./OurMission.css";
interface cardInterface {
  title: string;
  img: string;
  para: string;
}
interface Props {
  data: Array<cardInterface>;
}
const OurMission = ({ data }: Props) => {
  return (
    <>
      <SectionBlock
        badge="Mission & Visions"
        title="Our Mission & Visions"
        text="We are here to provide a nurturing and inclusive environment where young minds can thrive, fostering a love for learning and personal growth."
      />
      <section className="ourMission">
        {data.map((item, index) => (
          <div key={index} className="cardMission">
            <div className="mission">
              <h2>{item.title}</h2>
              <img src={item.img} alt="" />
            </div>
            <p>{item.para}</p>
          </div>
        ))}
      </section>
    </>
  );
};

export default OurMission;
