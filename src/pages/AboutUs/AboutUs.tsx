// import SectionBlock from "../../components/SectionBlock/SectionBlock";
import AboutHero from "./components/AboutHero/AboutHero";
import OurHistory from "./components/OurHistory/OurHistory";
import OurMission from "./components/OurMission/OurMission";
import OurTeam from "./components/OurTeam/OurTeam";
import Recognitions from "./components/Recognitions/Recognitions";

const AboutUs = () => {
  const dataHero = {
    img: "/HeroImg.png",
    btn: "Overview",
    heroHeader: "Welcome to Little Learners Academy",
    heroPara:
      "A leading kinder garden school dedicated to providing a nurturing and stimulating environment for young learners. With a commitment to excellence in early education, we believe in shaping curious minds and building a strong foundation for a lifelong love of learning. Our holistic approach fosters intellectual, social, emotional, and physical development, ensuring that each child reaches their full potential.",
  };
  const dataMissoin = [
    {
      title: "Mission",
      img: "/Mission.png",
      para: "At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially, and emotionally, setting the stage for a successful educational journey.",
    },
    {
      title: "Vision",
      img: "/Vision.png",
      para: "Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover, and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical thinking, empathy, and a deep appreciation for diversity.",
    },
  ];
  const testimonialsData = [
    {
      name: "Jennifer B",
      text: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!",
      img: "/test1.png",
    },
    {
      name: "David K",
      text: "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment.",
      img: "/test2.png",
    },
    {
      name: "Emily L",
      text: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
      img: "/test3.png",
    },
  ];
  const historyData = [
    {
      img: "/History.png",
      year: "2023",
      title: "Resilience and Future Horizons",
      para: "Adapting to new challenges, we remained committed to our mission of providing an exceptional early education. Looking ahead with optimism, we envision a future filled with boundless possibilities as we continue shaping the leaders and thinkers of tomorrow.",
    },
    {
      img: "/History.png",
      year: "2017",
      title: "Innovation and Technology",
      para: "Innovation became the driving force behind our kindergarten's progress from 2016 to 2020. Embracing the latest educational technologies, we crafted engaging and interactive learning experiences for our students.",
    },
    {
      img: "/History.png",
      year: "2012",
      title: "Expansion and Recognition",
      para: "These years marked as a period of expansion and recognition for our school. As we extended our facilities and enhanced our curriculum, we received accolades for our commitment to quality education and innovative teaching methodologies.",
    },
    {
      img: "/History.png",
      year: "2005",
      title: "Inception and Growth",
      para: "Established in 2005, our kindergarten school began its journey with a vision to provide a nurturing space for young minds to explore, learn, and grow. Over the next five years, we witnessed significant growth.",
    },
  ];
  const teamData = [
    {
      img: "/Team1.png",
      name: "Ms. Sarah Anderson",
      qualification:
        "Qualification:Bachelor's Degree in Early Childhood Education",
      desc: "Ms. Sarah is a passionate educator with over 10 years of experience in guiding young minds. Her warm and nurturing approach creates a welcoming classroom environment where children feel comfortable to explore and learn.",
    },
    {
      img: "/Team2.png",
      name: "Mr. David Roberts",
      qualification: "Qualification: Master's Degree in Elementary Education",
      desc: "With a strong background in elementary education, Mr. David brings a creative and interactive teaching style to his classroom. His enthusiasm for learning inspires students to ask questions and think critically.",
    },
    {
      img: "/Team3.png",
      name: "Ms. Emily Hernandez",
      qualification: "Qualification: Diploma in Child Psychology",
      desc: "Ms. Emily's expertise in child psychology enables her to understand each child's unique needs and provide individualized support. Her caring nature fosters a strong sense of belonging and confidence in her students.",
    },
    {
      img: "/Team4.png",
      name: "Mr. Michael Turner",
      qualification: "Qualification: Bachelor's Degree in Physical Education",
      desc: "Mr. Michael's passion for physical fitness and sports shines through in his energetic classes. He encourages students to stay active, promoting teamwork and a healthy lifestyle.",
    },
    {
      img: "/Team5.png",
      name: "Ms. Jessica Lee",
      qualification: "Qualification: Master's Degree in Special Education",
      desc: "Ms. Jessica's specialization in special education allows her to create an inclusive and supportive learning environment for all students. She is dedicated to helping every child reach their full potential.",
    },
    {
      img: "/Team6.png",
      name: "Mr. William Parker",
      qualification: "Qualification: Bachelor's Degree in Fine Arts",
      desc: "Mr. William's background in fine arts brings creativity and imagination to his classroom. Through art projects and activities, he nurtures the artistic expression and self-confidence of his students.",
    },
  ];
  return (
    <>
      <AboutHero {...dataHero} />
      <OurMission data={dataMissoin} />
      <Recognitions data={testimonialsData} />
      <OurHistory data={historyData} />
      <OurTeam data={teamData} />
    </>
  );
};

export default AboutUs;
