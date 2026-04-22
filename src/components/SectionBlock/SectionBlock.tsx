import "./SectionBlock.css";
type Props = {
  badge: string;
  title: string;
  text: string;
};
const SectionBlock = ({ badge, title, text }: Props) => {
  return (
    <div className="headerSection">
      <span className="badge">{badge}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
};

export default SectionBlock;
