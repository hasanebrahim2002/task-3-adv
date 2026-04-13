import "./Navigate.css";
import { GoArrowRight } from "react-icons/go";
type Page = {
  title: string;
  desc: string;
};

type Props = {
  data: Page[];
};

const Navigate = ({ data }: Props) => {
  return (
    <section className="pages">
      <div className="pagesHeader">
        <span className="badge">Explore More</span>
        <h2>Navigate through our Pages</h2>
        <p>
          Your gateway to discovering a wealth of valuable information about our
          kindergarten school, Feel free to explore and learn more about the
          enriching experiences that await your child at our kindergarten school
        </p>
      </div>

      <div className="pages-grid">
        {data.map((item, index) => (
          <div className="page-card" key={index}>
            <h3>{item.title}</h3>

            <div className="line">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p>{item.desc}</p>
            <button>
              Learn More
              <span>
                <GoArrowRight />
              </span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Navigate;
