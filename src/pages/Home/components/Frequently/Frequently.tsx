import { useState } from "react";
import "./Frequently.css";
import SectionBlock from "../../../../components/SectionBlock/SectionBlock";

type FaqItem = {
  question: string;
  answer: string;
};

type FrequentlyInterface = {
  data: FaqItem[];
};

const Frequently = ({ data }: FrequentlyInterface) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const toggle = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };
  const half = Math.ceil(data.length / 2);
  return (
    <section className="freq">
      <SectionBlock
        badge="Solutions For The Doubts"
        title="Frequently Asked Questions"
        text=" Find all the essential information you need in our FAQ section,
          designed to address the most frequently asked questions and help you
          make informed decisions for your child's education."
      />

      <div className="freq-columns">
        <div className="column">
          {data.slice(0, half).map((item, i) => (
            <div
              key={i}
              className={`freq-item ${activeIndex === i ? "active" : ""}`}
            >
              <button className="freq-question" onClick={() => toggle(i)}>
                {item.question}
                <span>{activeIndex === i ? "−" : "+"}</span>
              </button>
              <div className="freq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="column">
          {data.slice(half).map((item, i) => {
            const index = i + half;
            return (
              <div
                key={index}
                className={`freq-item ${activeIndex === index ? "active" : ""}`}
              >
                <button className="freq-question" onClick={() => toggle(index)}>
                  {item.question}
                  <span>{activeIndex === index ? "−" : "+"}</span>
                </button>

                <div className="freq-answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Frequently;
