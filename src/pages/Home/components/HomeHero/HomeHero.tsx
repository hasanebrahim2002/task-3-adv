import "./HomeHero.css";
type Stat = {
  number: string;
  label: string;
};
interface HeroProps {
  image: string;
  subTitle: string;
  title: string;
  spanTitle: string;
  description: string;
  stats: Stat[];
}
const Hero = ({
  image,
  subTitle,
  title,
  spanTitle,
  description,
  stats,
}: HeroProps) => {
  return (
    <section className="hero">
      <div className="container">
        <div className="imageBox">
          <img src={image} alt="" />
        </div>
        <div className="content">
          <p className="sub">{subTitle}</p>
          <h1>
            {title} <span>{spanTitle}</span>
          </h1>
          <p className="desc">{description}</p>
          <div className="stats">
            {stats.map((item, index) => (
              <div key={index}>
                <h3>{item.number}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
