import "./App.css";
import Benefits from "./components/Benefits/Benefits";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import { IoArrowForward } from "react-icons/io5";
import Slider from "./components/Slider/Slider";
import Frequently from "./components/Frequently/Frequently";
import Navigate from "./components/Navigate/Navigate";
import Footer from "./components/Footer/Footer";
function App() {
  const benefitsData = [
    {
      icon: "/ben1.png",
      title: "Holistic Learning Approach",
      descrption:
        "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.",
    },
    {
      icon: "/ben2.png",
      title: "Experienced Educators",
      descrption:
        "Our passionate and qualified teachers create a supportive and stimulating learning environment.",
    },
    {
      icon: "/ben3.png",
      title: "Nurturing Environment",
      descrption:
        "We prioritize safety and provide a warm and caring atmosphere for every child.",
    },
    {
      icon: "/ben4.png",
      title: "Play-Based Learning",
      descrption:
        "We believe in the power of play to foster creativity, problem-solving skills, and imagination.",
    },
    {
      icon: "/ben5.png",
      title: "Individualized Attention",
      descrption:
        "Our small class sizes enable personalized attention, catering to each child's unique needs.",
    },
    {
      icon: "/ben6.png",
      title: "Parent Involvement",
      descrption:
        "We foster a strong parent-school partnership to ensure seamless communication and collaboration.",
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
  const frequentlyData = [
    {
      question: "What are the school hours at Little Learners Academy?",
      answer:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      question: "Is there a uniform policy for students?",
      answer: "........",
    },
    {
      question: "What extracurricular activities are available for students?",
      answer: "........",
    },
    {
      question: "What extracurricular activities are available for students?",
      answer: "........",
    },
    {
      question: "How do you handle food allergies and dietary restrictions?",
      answer: "........",
    },
    {
      question:
        "What is the teacher-to-student ratio at Little Learners Academy?",
      answer: "........",
    },
    {
      question: "How do you handle discipline and behavior management?",
      answer: ".........",
    },
    {
      question: "How do I apply for admission to Little Learners Academy?",
      answer: ".........",
    },
  ];
  const navigateData = [
    {
      title: "About Us",
      desc: "Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.",
    },
    {
      title: "Academics",
      desc: "Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.",
    },
    {
      title: "Student Life",
      desc: "Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable.",
    },
    {
      title: "Admissions",
      desc: "Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.",
    },
  ];
  return (
    <>
      <Header text="Admission is Open, Grab your seat now">
        <IoArrowForward className="iconHead" />
      </Header>
      <Navbar
        links={["Home", "About Us", "Academics", "Admissions", "Student Life"]}
        btn="Contact"
      />
      <Hero
        image="/hero.png"
        subTitle="Welcome to Little Learners Academy"
        title="Where Young Minds Blossom and"
        spanTitle="Dreams Take Flight."
        description="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!"
        stats={[
          { number: "+7000", label: "Students Passed Out" },
          { number: "+37", label: "Awards & Recognitions" },
          { number: "+15", label: "Experience Educators" },
        ]}
      />
      <Benefits data={benefitsData} />
      <Slider data={testimonialsData} />
      <Frequently data={frequentlyData} />
      <Navigate data={navigateData} />
      <Footer />
    </>
  );
}

export default App;
