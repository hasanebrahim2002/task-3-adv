import "./Footer.css";
import { MdEmail, MdLocationPin } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";
import { IoLogoFacebook } from "react-icons/io5";
import { VscTwitter } from "react-icons/vsc";
import { IoLogoLinkedin } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footerContainer">
        <div className="footerLeft">
          <div className="logo">
            <img src="/Logo.png" alt="" />
          </div>
          <p>
            We believe in the power of play to foster creativity,
            problem-solving skills, and imagination.
          </p>
          <div className="contact">
            <div className="contactItem">
              <div className="icons">
                <MdEmail />
              </div>
              <span>hello@littlelearners.com</span>
            </div>
            <div className="contactItem">
              <div className="icons">
                <BsFillTelephoneFill />
              </div>
              <span>+91 76576 76 8798</span>
            </div>
            <div className="contactItem">
              <div className="icons">
                <MdLocationPin />
              </div>
              <span>Somewhere in the World</span>
            </div>
          </div>
        </div>
        <div className="footerLink">
          <div className="column">
            <h4>Home</h4>
            <a>Features</a>
            <a>Our Testimonials</a>
            <a>FAQ</a>
          </div>

          <div className="column">
            <h4>About Us</h4>
            <a>Our Mission</a>
            <a>Our Vision</a>
            <a>Awards</a>
            <a>History</a>
            <a>Teachers</a>
          </div>

          <div className="column">
            <h4>Academics</h4>
            <a>Special Features</a>
            <a>Gallery</a>
          </div>

          <div className="column">
            <h4>Contact Us</h4>
            <a>Information</a>
            <a>Map & Direction</a>
          </div>
        </div>
      </div>

      <div className="footerbottom">
        <div className="policies">
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
          <span>Cookie Policy</span>
        </div>

        <div className="socials">
          <div className="icons icons1">
            <IoLogoFacebook />
          </div>

          <div className="icons icons1">
            <VscTwitter />
          </div>

          <div className="icons icons1">
            <IoLogoLinkedin />
          </div>
        </div>
      </div>

      <div className="copyright">
        Copyright © [2023] Little Learners Academy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
