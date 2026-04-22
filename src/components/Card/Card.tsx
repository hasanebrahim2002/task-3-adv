import "./Card.css";
type Props = {
  icon: string;
  title: string;
  description: string;
};

const Card = ({ icon, title, description }: Props) => {
  return (
    <div className="card">
      <div className="icon">
        <img src={icon} alt="" />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};
export default Card;
