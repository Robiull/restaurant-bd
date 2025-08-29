import React, { Fragment } from 'react'
import { Col, Container } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

export const MenuItem = (props) => {
  return (
    <div>
        <Fragment>
            <Container>
                <Col style={{paddingBottom:"2rem"}}>
                    <Card style={{ width: '25rem', backgroundColor:"#fd9827"}}>
                        <Card.Img variant="top" src={props.dish.image} style={{width:'auto',height:'18rem'}}/>
                        <Card.Body style={{width:'auto',height:'6rem'}}>
                            <Card.Title style={{cursor:"pointer"}} onClick={()=>props.dishSelect(props.dish)}>{props.dish.name}</Card.Title>
                            <Card.Text >
                                {props.dish.description}
                            </Card.Text>
                        </Card.Body>
                        <ListGroup className="list-group-flush " >
                            <ListGroup.Item style={{backgroundColor:"#E5F4FF" }}><b>Category: {props.dish.category}</b></ListGroup.Item>
                            <ListGroup.Item style={{backgroundColor:"#E5F4FF" }}><b>Label: {props.dish.label}</b></ListGroup.Item>
                            <ListGroup.Item style={{backgroundColor:"#E5F4FF" }}><b>Price: ${props.dish.price}</b></ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Container>
        </Fragment>
    </div>
  )
}
