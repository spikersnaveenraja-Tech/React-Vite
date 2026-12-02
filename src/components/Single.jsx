

export default function Single({
    val
}){


    return(
        <>

        <div className="flex-grow-1 border p-3">
                                            <img
                                                src={val.image}
                                                alt={val.title}
                                                className="img-fluid"
                                            />
                                        </div>

                                        <div className="flex-grow-1 border p-3">
                                            <h2>{val.title}</h2>
                                            <p>${val.price}</p>
                                            <button className="btn btn-primary">
                                                Add to Cart
                                            </button>
                                        </div>

                                         {/* <div className="flex-grow-1 border p-3">
                                            <img
                                                src={val.image}
                                                alt={val.title}
                                                className="img-fluid"
                                            />
                                        </div>

                                        <div className="flex-grow-1 border p-3">
                                            <h2>{val.title}</h2>
                                            <p>${val.price}</p>
                                            <button className="btn btn-primary">
                                                Add to Cart
                                            </button>
                                        </div> */}

                                        {/* <div className="col-md-6">
                                            <img
                                                src={val.image}
                                                alt={val.title}
                                                className="img-fluid"
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <h2>{val.title}</h2>
                                            <p>{val.description}</p>
                                        </div> */}

        </>
    )
}
  