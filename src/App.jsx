import React, { Component } from 'react'
import Card from './components/card'
import User from './components/User'

export class App extends Component {
    render() {
   const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    DatePosted: "5 days ago",
    Post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    Pay:"$72/hr" ,
    location: "Srinagar"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    DatePosted: "2 weeks ago",
    Post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    Pay:"$58/hr",
    location: "Jammu"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    DatePosted: "10 days ago",
    Post: "Cloud Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    Pay:"$120/hr",
    location: "Srinagar"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    DatePosted: "3 weeks ago",
    Post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Junior Level",
    Pay:"$200/hr",
    location: "Jammu"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    DatePosted: "6 days ago",
    Post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    Pay:"$190/hr",
    location: "Srinagar"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    DatePosted: "1 week ago",
    Post: "Full Stack Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    Pay:"$100/hr",
    location: "Jammu"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    DatePosted: "4 days ago",
    Post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    Pay:"$90/hr",
    location: "Srinagar"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    DatePosted: "8 days ago",
    Post: "AI Research Assistant",
    tag1: "Full Time",
    tag2: "Junior Level",
    Pay:"$150/hr",
    location: "Jammu"
  },
  {
    brandLogo: "https://logo.clearbit.com/ibm.com",
    companyName: "IBM",
    DatePosted: "5 weeks ago",
    Post: "DevOps Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    Pay: "$250/hr",
    location: "Srinagar"
  },
  {
    brandLogo: "https://logo.clearbit.com/oracle.com",
    companyName: "Oracle",
    DatePosted: "10 weeks ago",
    Post: "Database Administrator",
    tag1: "Full Time",
    tag2: "Junior Level",
    Pay:"$350/hr",
    location: "Jammu"
  }
];


    return (
      <div className='parent'>
        {jobOpenings.map(function(elm,indx){
          
          return <div key={indx}>
          <Card Company={elm.companyName} Post={elm.Post} tag1={elm.tag1} tag2={elm.tag2}
           Pay={elm.Pay} location={elm.location} brandLogo={elm.brandLogo} DatePosted={elm.DatePosted}/>
            </div>
            }
        )}
     
        </div>
    )
  }
}

export default App


