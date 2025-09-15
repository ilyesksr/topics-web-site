import React, { useEffect, useRef, useState } from "react";
import "./SliderSteps.css";
import { RiSearchLine, RiBookmarkLine, RiBookOpenLine } from "react-icons/ri";

export default function SliderSteps() {
  const steps = [
    {
      title: "Search your favourite topic",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, cumque magnam? Sequi, cupiditate quibusdam alias illum sed esse ad dignissimos libero sunt.",
      icon: <RiSearchLine />,
    },
    {
      title: "Bookmark & Keep it for yourself",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint animi necessitatibus aperiam repudiandae nam omnis est vel quo, nihil repellat quia velit error modi earum similique odit labore.",
      icon: <RiBookmarkLine />,
    },
    {
      title: "Read & Enjoy",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi vero quisquam, rem assumenda similique voluptas distinctio, iste est hic eveniet debitis ut ducimus.",
      icon: <RiBookOpenLine />,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef([]);
  stepRefs.current = [];

  const setStepRef = (el) => {
    if (el) stepRefs.current.push(el);
  };

  useEffect(() => {
    if (!stepRefs.current.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const index = stepRefs.current.indexOf(visible[0].target);
          if (index !== -1) setActiveIndex(index);
        }
      },
      { threshold: [0.2, 0.5, 0.8] }
    );

    stepRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [steps.length]);

  const progressPercent = ((activeIndex + 1) / steps.length) * 100;

  return (
    <section className="timeline-section section-padding" id="section_3">
      <div className="section-overlay" />
      <div className="row">
        <div className="col-12 text-center">
          <h2 className="text-white mb-4">How does it work?</h2>
        </div>

        <div className="col-lg-10 col-12 mx-auto">
          <div className="timeline-container">
            <ul className="vertical-scrollable-timeline">
              <div className="list-progress">
                <div
                  className="inner"
                  style={{ height: `${progressPercent}%` }}
                />
              </div>

              {steps.map((s, i) => (
                <li
                  key={i}
                  ref={setStepRef}
                  className={i === activeIndex ? "active" : ""}
                >
                  <div className="icon-holder">{s.icon}</div>
                  <div className="step-content">
                    <h4 className="text-white mb-3">{s.title}</h4>
                    <p className="text-white">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-12 text-center mt-5">
          <p className="text-white">
            Want to learn more?
            <a href="#" className="btn custom-btn custom-border-btn ms-3">
              Check out Youtube
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
