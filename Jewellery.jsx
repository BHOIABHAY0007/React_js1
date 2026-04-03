import React, { useEffect, useState } from "react";

function Jewellery() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/womens-jewellery")
      .then((res) => res.json())
      .then((res) => {
        setData(res.products || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h4 className="text-center mt-5 text-primary">Loading Jewellery...</h4>;
  }

  return (
    <div className="bg-light min-vh-100 py-4">

      <div className="container">

        <div className="bg-warning text-dark p-3 rounded shadow mb-4 text-center">
          <h3 className="mb-0">💍 Jewellery Collection</h3>
        </div>

   
        <div className="row">
          {data.length > 0 ? (
            data.map((item) => (
              <div key={item.id} className="col-md-4 col-sm-6 mb-4">

                <div className="card h-100 shadow-sm border-0">

             
                  <div className="bg-body-tertiary text-center">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="img-fluid p-3"
                      style={{ height: "200px", objectFit: "contain" }}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/200";
                      }}
                    />
                  </div>

              
                  <div className="card-body d-flex flex-column">

                    <h6 className="card-title">{item.title}</h6>

              
                    <span className="badge bg-success mb-2 w-50">
                      ⭐ {item.rating}
                    </span>

                   
                    <h5 className="text-danger fw-bold">
                      ${item.price}
                    </h5>


                  

                  </div>

                </div>

              </div>
            ))
          ) : (
            <h5 className="text-center text-danger">No Jewellery Found</h5>
          )}
        </div>

      </div>

    </div>
  );
}

export default Jewellery;