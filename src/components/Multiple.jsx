import { Card } from "react-bootstrap";

export default function Multiple({val}) {


    return (

        <>

            <Card style={{ width: '18rem' }}>
                <Card.Img variant='top' src={val?.image} style={{ objectFit: "contain", height: "300px" }} />

                <Card.Body>
                    <Card.Title> {val?.title} </Card.Title>
                    <Card.Text>  {val?.price}</Card.Text>
                </Card.Body>
            </Card>
        </>
    )
}