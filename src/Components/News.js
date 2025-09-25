import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spiner from  './Spiner'
import PropTypes from 'prop-types'


export class News extends Component {
  
  static defaultProps={
    country: 'US',
    pageSize:6,
    category:'general'
  }

    constructor(){
    super(); 
    this.state={
    articles: [],
    loading:false,
    page:1
    
    }
  }

async componentDidMount(){

let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&apiKey=8285806384ef46e7858341db33c4caf8&page=1&pageSize=${this.props.pageSize}`;
this.setState({loading:true})   
let data=await fetch(url);
let parsedata=await data.json();
console.log(data);
this.setState({
  articles:parsedata.articles,
  totalResults:parsedata.totalResults,
  loading:false
  })



}


handlepreOnclick= async()=>
{
let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&apiKey=8285806384ef46e7858341db33c4caf8&page=${this.state.page-1}&pageSize=${this.props.pageSize}`;
      this.setState({loading:true})      
      let data=await fetch(url);
      let parsedata=await data.json();
      console.log(data);      
      this.setState({
       page:this.state.page-1,
        articles:parsedata.articles,
        loading:false
      })
  
     console.log('this is previous button click....')
}


    handleNextOnclick= async()=>
    {
      // if (!{this.state.page+1>Math.ceil(this.state.totalResults/6)})
      // {

      if (!(this.state.page + 1 > Math.ceil(this.state.totalResults / 6))) {
  // your code here


      
      // else
      //   {

          
          let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&apiKey=8285806384ef46e7858341db33c4caf8&page=${this.state.page+1}&pageSize=${this.props.pageSize}`;
          this.setState({loading:true})
          let data=await fetch(url);
          let parsedata=await data.json();
          console.log(data);   
          this.setState({
          page:this.state.page+1,
            articles:parsedata.articles,
            loading:false
            
          })
          
       //}
      }
    }

  render() {
    return (
      <div className="container my-3">
    <h2 className='text-center'>Rahul's News Top headline..</h2>
    {this.state.loading&&<Spiner/>}
     <div className="row">
              {
                !this.state.loading&& this.state.articles.map((element) => {
                  return (
                    <div className="col-md-4" key={element.url}>
                      <NewsItem title={element.title?element.title.slice(0,44):""} description={element.description?element.description.slice(0,88):""}  ImageUrl={element.urlToImage} newsUrl={element.url}/>
                    </div>
                  );
                })
              }



      {/* {
        <this.state.articles.map{(Element)=>{
          return  <div className="col-md-4" key={Element.url}>
                 <NewsItem title={Element.title} description={Element.description} ImageUrl={Element.urlToImage}/>
            </div>
        }
       }

      } */}

           
           

    </div>
      <div className='Container d-flex justify-content-between'>
        <button disabled={this.state.page<=1} type="button" className="btn btn-sm btn-dark" onClick={this.handlepreOnclick}>&larr; Previous</button>
        <button disabled={this.state.page+1>Math.ceil(this.state.totalResults/this.props.pageSize)}  type="button" className="btn btn-sm btn-dark" onClick={this.handleNextOnclick}>Next &rarr;</button>

      </div>
      </div>
    )
  }
}

export default News
