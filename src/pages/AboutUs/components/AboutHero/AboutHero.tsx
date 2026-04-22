import "./AboutHero.css";
interface AboutInterface {
  img: string;
  btn: string;
  heroHeader: string;
  heroPara: string;
}
const AboutHero = (props: AboutInterface) => {
  return (
    <section className="aboutSection">
      <div className="heroImg">
        <img src={props.img} alt="" />
      </div>
      <div className="container">
        <div className="left">
          <button className="AboutBtn">{props.btn}</button>
          <h2>{props.heroHeader}</h2>
        </div>
        <div className="right">
          <p>{props.heroPara}</p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
