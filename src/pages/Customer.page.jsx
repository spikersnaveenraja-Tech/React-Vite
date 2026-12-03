import { useEffect } from "react";
import { Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";


export default function Customer(){

      const location = useLocation()

      useEffect(()=>{
        if(location.search != ''){
            const queryParams = new URLSearchParams(location.search)
            const id = queryParams.get('id')
            console.log(id)
        }
      },[])

    return(
        <>
         <Container>

               <div className="h2 text-center text-primary">Customer Page</div>
         </Container>
        </>
    )
}