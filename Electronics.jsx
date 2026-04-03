import React, { useEffect, useState } from 'react'

function Electronics() {
    const [api, setApi] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [sort, setSort] = useState("")

    useEffect(() => {
        fetch("https://dummyjson.com/products/category/smartphones")
            .then((res) => res.json())
            .then((data) => {
                setApi(data?.products || [])
                setLoading(false)
            })
            .catch((err) => {
                console.log("Error:", err)
                setLoading(false)
            })
    }, [])

   
    const filteredData = api.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    )


    const sortedData = [...filteredData].sort((a, b) => {
        if (sort === "low") return a.price - b.price
        if (sort === "high") return b.price - a.price
        return 0
    })

   
    const getRatingColor = (rating) => {
        if (rating >= 4.5) return "bg-success"
        if (rating >= 4) return "bg-primary"
        if (rating >= 3) return "bg-warning text-dark"
        return "bg-danger"
    }

    if (loading) {
        return <h3 className="text-center mt-5 text-primary">Loading...</h3>
    }

    return (
        <div className="bg-light min-vh-100 py-4">

            <div className="container">

             
                <div className="bg-primary text-white p-4 rounded shadow mb-4 text-center">
                    <h2 className="mb-0">Mobile  Store</h2>
                    <small>Latest Smartphones Collection</small>
                </div>

          
                <div className="card border-0 shadow-sm p-3 mb-4 bg-white">
                    <div className="row">

                        <div className="col-md-6 mb-2">
                            <input
                                type="text"
                                className="form-control border-primary"
                                placeholder="🔍 Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="col-md-6 mb-2">
                            <select
                                className="form-select border-success"
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                            >
                                <option value="">Sort by</option>
                                <option value="low">💰 Price: Low to High</option>
                                <option value="high">💸 Price: High to Low</option>
                            </select>
                        </div>

                    </div>
                </div>

             
                <div className="row">
                    {sortedData.length > 0 ? (
                        sortedData.map((el) => (
                            <div key={el.id} className="col-md-4 col-sm-6 mb-4">

                                <div className="card h-100 shadow border-0">

                                    <div className="bg-body-tertiary text-center">
                                        <img
                                            src={el.thumbnail}
                                            alt={el.title}
                                            className="img-fluid p-3"
                                            style={{ height: "200px", objectFit: "contain" }}
                                            onError={(e) => {
                                                e.target.src = "https://via.placeholder.com/200"
                                            }}
                                        />
                                    </div>

                                    <div className="card-body d-flex flex-column">

                                        <h6 className="card-title">{el.title}</h6>
 
                                        <span className={`badge ${getRatingColor(el.rating)} mb-2`}>
                                            ⭐ {el.rating}
                                        </span>

                                  
                                        <h5 className="text-success fw-bold">
                                            ${el.price}
                                        </h5>

                                      

                            
                                    </div>

                                </div>

                            </div>
                        ))
                    ) : (
                        <div className="text-center">
                            <h5 className="text-danger">No products found</h5>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default Electronics