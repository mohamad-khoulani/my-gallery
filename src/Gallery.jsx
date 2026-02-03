import React from "react";
import photo1 from "./assets/img1.jpg";
import photo2 from "./assets/img2.jpg";
import photo3 from "./assets/img3.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";

const Gallery = () => {
  const myImages = [
    {
      id: 1,
      src: photo1,
      title: "عملي الأول",
      desc: "وصف تعتمد هذه اللوحة على أسلوب الخداع البصري (Optical Illusion)، حيث تدمج بين الوجوه البشرية والعمارة: الأولى هنا",
    },
    {
      id: 2,
      src: photo2,
      title: "عملي الثاني",
      desc: "هذه اللوحة تبرز جمال الألوان والخطوط البسيطة، وتبدو كعمل فني معاصر",
    },
    {
      id: 3,
      src: photo3,
      title: "عملي الثالث",
      desc: "هذه واحدة من أشهر اللوحات في تاريخ الفن العالمي",
    },
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 animate__animated animate__fadeIn">
        معرض أعمالي الخاص
      </h2>

      <div className="row">
        {myImages.map((img) => (
          <div
            key={img.id}
            className="col-md-4 mb-4 animate__animated animate__zoomIn"
          >
            <div className="card shadow border-0 h-100">
              <img
                src={img.src}
                className="card-img p-2 rounded"
                alt={img.title}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">{img.title}</h5>
                <p className="card-text text-muted small">{img.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
