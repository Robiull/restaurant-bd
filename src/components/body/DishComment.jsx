import React from 'react'
import Table from 'react-bootstrap/Table';
import dateFormat from "dateformat";
import '../../assets/css/main.css'
export const DishComment = props => {
    return (
        props.comments.map((comment)=>{
            return(
                <div>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>id</th>
                                <th>author</th>
                                <th>rating</th>
                                <th>date</th>
                                <th>comment</th>
                            </tr>
                        </thead>    
                        <tbody>
                            <tr>
                                <td>{comment.id}</td>
                                <td>{comment.author}</td>
                                <td>{comment.rating}</td>
                                <td>{dateFormat(comment.date, "dddd, mmmm dS, yyyy, h:MM:ss TT")}</td>
                                <td>{comment.comment}</td>
                            </tr>
                        </tbody>
                    </Table>     
                </div>
            )
        })
    )
}
