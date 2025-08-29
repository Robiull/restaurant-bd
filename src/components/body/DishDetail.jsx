import React from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import { DishComment } from './DishComment';

export const DishDetail = props => {
  return (
    <div>
        <Card style={{ width: '48rem', backgroundColor:"#E5F4FF" }}>
            <Card.Img variant="top" src={props.dish.image} style={{width:'auto',height:'18rem'}}/>
            <Card.Body style={{width:'auto',height:'8rem'}}>
                <Card.Title style={{cursor:"pointer"}} onClick={()=>props.dishSelect(props.dish)}>{props.dish.name}</Card.Title>
                <Card.Text >
                    {props.dish.description}
                </Card.Text>
            </Card.Body>
            <ListGroup className="list-group-flush " >
                <ListGroup.Item style={{backgroundColor:"#fd9827" }}><b>Category: {props.dish.category}</b></ListGroup.Item>
                <ListGroup.Item style={{backgroundColor:"#fd9827" }}><b>Label: {props.dish.label}</b></ListGroup.Item>
                <ListGroup.Item style={{backgroundColor:"#fd9827" }}><b>Price: ${props.dish.price}</b></ListGroup.Item>
            </ListGroup>
            <hr></hr>
            <DishComment comments={props.dish.comments}/>
            
        </Card>
    </div>
  )
}
