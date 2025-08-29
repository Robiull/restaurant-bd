import React, { Component } from 'react'
import DISHES from '../../data/dishes'
import { MenuItem } from './MenuItem'
import { DishDetail } from './DishDetail'
import { Container, Row } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

export default class Menu extends Component {

    state={
        dishes:DISHES,
        selectedDish:null,
        selectedItem:false
    }

    selectItemClose=()=>{
        this.setState({selectedItem:false})
    }

    selectItemOpen=()=>{
        this.setState({selectedItem:true})
    }

    onDishSelected=dish=>{
        this.setState({
            selectedDish:dish,
            selectedItem:!this.state.selectedItem
        })
    }
    
  render() {
    let menu=this.state.dishes.map((item)=>{
        return(
            <MenuItem dish={item} key={item.id} dishSelect={this.onDishSelected}/>
        )
        
    })
    let dishDetail=null
    let dishName=null
    if(this.state.selectedDish!=null){
        dishDetail=<DishDetail dish={this.state.selectedDish} key={this.state.dishes.id}/>
        dishName=this.state.selectedDish.name
        // console.log("Dish",this.state.selectedDish.name)
    }
    document.title="Menu ||"        
    return (
        <Container fluid={true}>
            <Row lg={3} md={2} sm={12} xl={12} >
                {menu}
            </Row>
            <Modal size='lg' show={this.state.selectedItem} onHide={this.selectItemClose}>
                <Modal.Header closeButton>
                    <Modal.Title id="modal_title">{dishName}</Modal.Title>
                </Modal.Header>
                <Modal.Body>{dishDetail}</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={this.selectItemClose}>Close</Button>
                </Modal.Footer>
            </Modal>
        </Container>
        
        // <div className='container'>
        //     <div className='row'>
        //         {this.state.dishes.map(item=>{
        //             return(
        //                 <div className='col-12 col-lg-6 pb-4'>
        //                      <MenuItem dish={item} key={item.id} dishSelect={this.onDishSelected}/>
        //                 </div>
        //             )             
        //         })
        //         }
                
        //         <div className='col-12 col-lg-6 pb-4'>
        //             {dishDetail}
        //         </div>
        //         {/* {this.state.selectedItem &&(<div className='col-12 col-lg-6 pb-4'>
        //             {dishDetail}
        //         </div>)
        //         } */}

                
        //     </div>   
        // </div>
    )
  }
}
