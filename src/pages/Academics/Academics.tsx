import AboutHero from "../AboutUs/components/AboutHero/AboutHero";
import Features from "./components/Features/Features";
import OurRooms from "./components/OurRooms/OurRooms";
import StudentsLearn from "./components/StudentsLearn/StudentsLearn";
const dataHero = {
  img: "/HeroImg.png",
  btn: "Academics",
  heroHeader: "Nurturing Young Minds for Success",
  heroPara:
    "Welcome to our Academics page, where we take pride in providing a comprehensive and stimulating educational experience for your child. Our kindergarten school's academic program is thoughtfully designed to foster a love for learning while building a strong foundation of essential skills and knowledge. From language arts and mathematics to science and social studies, our curriculum is carefully crafted to spark curiosity and encourage active exploration.",
};
const studentsData = [
  {
    img: "/student1.png",
    title: "Language Arts",
    desc: "Reading, writing, storytelling, and communication skills.",
  },
  {
    img: "/student2.png",
    title: "Mathematics",
    desc: "Number sense, basic operations, problem-solving, and logic.",
  },
  {
    img: "/student3.png",
    title: "Science",
    desc: "Exploring the natural world through hands-on experiments and investigations.",
  },
  {
    img: "/student4.png",
    title: "Social Studies",
    desc: "Cultivating an understanding of diverse cultures and communities.",
  },
  {
    img: "/student5.png",
    title: "Arts and Crafts",
    desc: "Encouraging creativity through various art forms and crafts.",
  },
  {
    img: "/student6.png",
    title: "Physical Education",
    desc: "Promoting physical fitness, coordination, and teamwork.",
  },
];
const roomsData = [
  {
    title: "Classrooms",
    text: "Our well-equipped classrooms are designed to provide a nurturing and stimulating learning environment. Each classroom is thoughtfully arranged to inspire creativity, curiosity, and engagement.",
    images: ["/Rooms1.png", "/Rooms2.png", "/Rooms3.png", "/Rooms4.png"],
  },
  {
    title: "Library",
    text: "Our expansive library is a treasure trove of books, fostering a love for reading and supporting students' literacy development.",
    images: ["/Rooms5.png", "/Rooms6.png", "/Rooms7.png", "/Rooms8.png"],
  },
  {
    title: "Science Lab",
    text: "Our hands-on science lab allows students to conduct experiments and explore scientific concepts in a fun and interactive way.",
    images: ["/Rooms9.png", "/Rooms10.png", "/Rooms11.png", "/Rooms12.png"],
  },
  {
    title: "Computer Lab",
    text: "Equipped with age-appropriate technology, the computer lab enhances students' digital literacy and computational skills",
    images: ["/Rooms13.png", "/Rooms14.png", "/Rooms15.png", "/Rooms16.png"],
  },
  {
    title: "Garden and Nature Area",
    text: "Our garden and nature area offer an opportunity for children to connect with nature and learn about plants and the environment.",
    images: ["/Rooms17.png", "/Rooms18.png", "/Rooms19.png", "/Rooms20.png"],
  },
];

const Academics = () => {
  return (
    <>
      <AboutHero {...dataHero} />
      <Features />
      <StudentsLearn data={studentsData} />
      <OurRooms roomsData={roomsData} />
    </>
  );
};

export default Academics;
