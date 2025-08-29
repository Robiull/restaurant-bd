import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Image from 'react-bootstrap/Image';
import { Link } from 'react-router-dom';
import '../../assets/css/main.css'

const Navigation = (props) => {
  return (
    <div className='pb-4'>
        <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        <Link to="/" className='navItem'>
          <Navbar.Brand style={{ display: 'flex', alignItems: 'center' ,textDecoration:"none"}}>
              <Image src="/assets/images/cutlery.png" alt='Logo' width="30" height="30"/>
              <span style={{ fontSize: '24px' }} >Restaurant</span>
          </Navbar.Brand>
        </Link>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
          </Nav>
          
          <Nav >
            <Nav.Link><Link to="/menu" className='navItem'>Menu</Link></Nav.Link>
            <Nav.Link><Link to="/about" className='navItem'>About</Link></Nav.Link>
            <NavDropdown title="Category" id="collapsible-nav-dropdown" >
            {
              props.dishes.filter((item,index,self)=>index===self.findIndex(ct=>ct.category===item.category)).map((item)=>{
                return(
                  <NavDropdown.Item key={item.id} as={"span"}><Link to={`/category/${item.category.toLowerCase().replace(/\s+/g, '-')}`} className='navItem'>{item.category}</Link></NavDropdown.Item>
                )
              })
            }
              
              {/* <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item> */}
            </NavDropdown>
            {/* <Nav.Link><Link to="/category">Category</Link></Nav.Link> */}
            <Nav.Link><Link to="/contact" className='navItem'>Contact</Link></Nav.Link>
          </Nav>
          
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Navigation