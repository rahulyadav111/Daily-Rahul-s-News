
import './App.css';


import React, { Component } from 'react'
import Navbar from './Components/Navbar';
import News from './Components/News';


export default class App extends Component {
  name='Rahul yadav';
  currentLocation='Mumbai'
  render() {
    return (
      <div>
     <Navbar></Navbar>
    
        <News pageSize='6' country='us'/>
      </div>
    )
    
  }

  
}

