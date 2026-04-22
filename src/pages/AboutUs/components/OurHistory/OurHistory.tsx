import SectionBlock from "../../../../components/SectionBlock/SectionBlock";
import "./OurHistory.css";
interface HistoryItem {
  img: string;
  year: string;
  title: string;
  para: string;
}

interface Props {
  data: Array<HistoryItem>;
}
const OurHistory = ({ data }: Props) => {
  return (
    <>
      <SectionBlock
        badge="Our Teachers With Experties"
        title="Our Team Members"
        text="At Little Learners Academy, our teaching team is the heart of our educational journey. We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development. Our teachers create a warm and engaging atmosphere, encouraging curiosity, instilling confidence, and fostering a love for learning."
      />
      <section className="historySection">
        <div className="containerHistory">
          {data.map((item, index) => (
            <div className="cardHistory" key={index}>
              <div className="leftHistory">
                <div className="historyImg">
                  <img src={item.img} />
                </div>
                <h2 className="year">{item.year}</h2>
              </div>

              <div className="rightHistory">
                <h3>{item.title}</h3>
                <p>{item.para}</p>
              </div>
              <div className="connector"></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default OurHistory;
