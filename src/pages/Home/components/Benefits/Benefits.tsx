import Card from "../../../../components/Card/Card";
import SectionBlock from "../../../../components/SectionBlock/SectionBlock";
import "./Benefits.css";
const benefitsData = [
  {
    icon: "/ben1.png",
    title: "Holistic Learning Approach",
    description:
      "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.",
  },
  {
    icon: "/ben2.png",
    title: "Experienced Educators",
    description:
      "Our passionate and qualified teachers create a supportive and stimulating learning environment.",
  },
  {
    icon: "/ben3.png",
    title: "Nurturing Environment",
    description:
      "We prioritize safety and provide a warm and caring atmosphere for every child.",
  },
  {
    icon: "/ben4.png",
    title: "Play-Based Learning",
    description:
      "We believe in the power of play to foster creativity, problem-solving skills, and imagination.",
  },
  {
    icon: "/ben5.png",
    title: "Individualized Attention",
    description:
      "Our small class sizes enable personalized attention, catering to each child's unique needs.",
  },
  {
    icon: "/ben6.png",
    title: "Parent Involvement",
    description:
      "We foster a strong parent-school partnership to ensure seamless communication and collaboration.",
  },
];
const Benefits = () => {
  return (
    <>
      <SectionBlock
        badge="Children Deserve Bright Future"
        title="Our Benefits"
        text=" With a dedicated team of experienced educators, state-of-the-art
         facilities, and a comprehensive curriculum, we aim to lay a strong
         foundation for your child's future."
      />
      <section className="benefits">
        <div className="cardsSection">
          {benefitsData.map((item, index) => (
            <Card
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default Benefits;
