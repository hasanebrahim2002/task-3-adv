import "./Benefits.css";

type BenefitInterface = {
  icon: string;
  title: string;
  descrption: string;
};

type Props = {
  data: BenefitInterface[];
};
const Benefits = ({ data }: Props) => {
  return (
    <section className="benefits">
      <div className="headerSection">
        <span className="badge">Children Deserve Bright Future</span>
        <h2>Our Benefits</h2>
        <p>
          With a dedicated team of experienced educators, state-of-the-art
          facilities, and a comprehensive curriculum, we aim to lay a strong
          foundation for your child's future.
        </p>
      </div>

      <div className="cardsSection">
        {data.map((item, i) => (
          <div className="card" key={i}>
            <div className="icon">
              <img src={item.icon} alt="" />
            </div>

            <h3>{item.title}</h3>
            <p>{item.descrption}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Benefits;
