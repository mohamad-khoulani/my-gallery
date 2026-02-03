import React, { useState, useEffect } from "react";

const Home = () => {
  const [paintings, setPaintings] = useState([]);

  useEffect(() => {
    fetch(
      "https://api.artic.edu/api/v1/artworks/search?q=painting&limit=6&fields=id,title,image_id",
    )
      .then((res) => res.json())
      .then((json) => setPaintings(json.data))
      .catch((err) => console.log("خطأ في النظم:", err));
  }, []);

  return (
    <div className="row mt-4">
      {paintings.map((art) => (
        <div key={art.id} className="col-md-4 mb-4">
          <div className="card shadow-sm border-0 h-100">
            <img
              src={`https://www.artic.edu/iiif/2/${art.image_id}/full/400,/0/default.jpg`}
              style={{ height: "250px", objectFit: "cover" }}
            />
            <div>
              <h6>{art.title}</h6>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
