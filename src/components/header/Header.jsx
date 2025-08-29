import React, { Component } from 'react'
import Navigation from './Navigation'
import DISHES from '../../data/dishes'
export default class Header extends Component {
    state={
        dishes:DISHES
    }
  render() {
    return (
      <div>
        <Navigation dishes={this.state.dishes}/>
      </div>
    )
  }
}



