import "./BeforeAfterGallery.css";
import grillBefore from "../../img/grill-przed.webp";
import grillAfter from "../../img/grill-po.webp";
import spoilerBefore from "../../img/lotka-przed.webp";
import spoilerAfter from "../../img/lotka-po.webp";


function BeforeAfterGallery() {
  const images = [
    {
      title: "Front Grill",
      before: grillBefore,
      after: grillAfter,
    },
    {
      title: "Rear Spoiler",
      before: spoilerBefore,
      after: spoilerAfter,
    },
  ];
  return (
    <div className="gallery-container">
      <h1>Before & After Gallery</h1>
      <p className="gallery-desc">
        Compare the quality of our 3D-printed parts before and after post-processing.
      </p>

      <div className="gallery-grid">
        {images.map((item, index) => (
          <div key={index} className="gallery-item">
            <h2>{item.title}</h2>
            <div className="image-comparison">
              <div className="image before">
                <img src={item.before} alt={`${item.title} before`} />
                <span className="label">Before</span>
              </div>
              <div className="image after">
                <img src={item.after} alt={`${item.title} after`} />
                <span className="label">After</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BeforeAfterGallery;
