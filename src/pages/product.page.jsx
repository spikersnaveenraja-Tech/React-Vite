import { useEffect, useState } from "react"
import { fetchApiCall } from "../services/fetch.api.service"
import { Card } from "react-bootstrap"
import { useParams } from "react-router-dom"
import Single from "../components/Single"
import Multiple from "../components/Multiple"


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
                                        {
                                            <Single val={val}/>
                                        }

                                    </>
                                )))
                                :
                                (prod.map((val, key) => (
                                    <>
                                     {
                                        <Multiple val={val}/>
                                     }
                                     </>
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