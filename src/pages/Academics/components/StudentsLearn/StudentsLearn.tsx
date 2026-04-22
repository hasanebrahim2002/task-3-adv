import SectionBlock from "../../../../components/SectionBlock/SectionBlock";
import "./StudentsLearn.css";

interface StudentItem {
  img: string;
  title: string;
  desc: string;
}

interface Props {
  data: StudentItem[];
}

const StudentsLearn = ({ data }: Props) => {
  return (
    <>
      <SectionBlock
        badge="Our Features"
        title="What Students Learn"
        text="At Little Learners Academy, we strive to cultivate a love for learning and equip children with essential skills for their future success. Our academic programs cover a wide range of subjects, allowing students to develop a strong foundation and discover their interests. Some key areas of learning include"
      />

      <section className="studentsSection">
        <div className="studentContainer">
          {data.map((item, index) => (
            <div className="studentCard" key={index}>
              <div className="studentmg">
                <img src={item.img} alt={item.title} />
              </div>
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default StudentsLearn;
