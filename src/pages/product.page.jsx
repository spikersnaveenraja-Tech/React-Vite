import { useEffect, useState } from "react"
import { fetchApiCall } from "../services/fetch.api.service"
import { Card } from "react-bootstrap"
import { useParams } from "react-router-dom"


export default function Product() {
    const [prod, setProd] = useState([])
    const params = useParams()

    useEffect(() => {
        
        const endPointPathname = params['prod_id'] ? `products/${params['prod_id']}` : 'products'
        
        fetchApiCall(endPointPathname)
            .then((response) => setProd(Array.isArray(response) ? response : [response]))
            .catch((error) => console.error(error))
    }, [])

    return (
        <>

            <div className="container">
                <h1>Product Page</h1>
                <div className={params['prod_id'] !== undefined ? 'd-flex' : 'd-flex gap-2 flex-wrap'}>
                    {(prod !== undefined && prod[0] !== undefined) ? (
                        <>
                            {params['prod_id'] !== undefined ?
                                (prod.map((val, key) => (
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
                                )))
                                :
                                (prod.map((val, key) => (
                                    <Card style={{ width: '18rem' }}>
                                        <Card.Img variant='top' src={val?.image} style={{ objectFit: "contain", height: "300px" }} />

                                        <Card.Body>
                                            <Card.Title> {val?.title} </Card.Title>
                                            <Card.Text>  {val?.price}</Card.Text>
                                        </Card.Body>
                                    </Card>
                                )
                                ))
                            }
                        </>
                    ) : (
                        <div className="text-center text-danger"> No Products </div>
                    )}
                </div>
            </div>
        </>
    )
}