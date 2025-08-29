import React, { Component, Fragment  } from 'react'
import { Container } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

export default class Contact extends Component {
  constructor(){
    super();
    this.state={
      firstName:"",
      lastName:"",
      mobile:"",
      email:"",
      message:"",
      agree:false
    }

    

  }
  handleInputChange=event=>{
    const value=event.target.type==='checkbox'? event.target.checked:event.target.value
    const name=event.target.name;
    this.setState({
      [name]:value
    })
  }
  handelSubmit=event=>{
    console.log(this.state)
    event.preventDefault()
  }
  render() {
    return (
      <div className='bg-dark text-light py-5 shadow'>
        <Fragment>
          <Container>
            <Form onSubmit={this.handelSubmit}>
              <h1 className='text-center'>Send us your Feedback</h1>
              <Row className="mb-3">
                <Form.Group as={Col}>
                  <Form.Label>First Name</Form.Label>
                  <Form.Control type="text" name="firstName" placeholder="First Name" value={this.state.firstName} onChange={this.handleInputChange}/>
                </Form.Group>

                <Form.Group as={Col}>
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control type="text" name='lastName' placeholder="Last Name" value={this.state.lastName} onChange={this.handleInputChange}/>
                </Form.Group>
              </Row>
              <Row className="mb-3">
                <Form.Group as={Col}>
                  <Form.Label>Mobile Number</Form.Label>
                  <Form.Control type="number" name='mobile' placeholder="Mobile Number" value={this.state.mobile} onChange={this.handleInputChange}/>
                </Form.Group>

                <Form.Group as={Col}>
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name='email' placeholder="Enter your Email" value={this.state.email} onChange={this.handleInputChange}/>
                </Form.Group>
              </Row>
              <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" label="Message">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" name='message' rows={3} placeholder='Leave a message here' value={this.state.message} onChange={this.handleInputChange}/>
              </Form.Group>
              <Form.Group className="mb-3" id="formGridCheckbox">
                <Form.Check type="checkbox" name='agree' label="May we contact you?" checked={this.state.agree} onChange={this.handleInputChange}/>
              </Form.Group>

              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
          </Container>
        </Fragment>
      </div>
    )
  }
}
