
import "./App.css";
import Card from './component/Card'

const App = () => {
  const jobOpenings = [
    {
      brandLogo: "/googl-img.jpeg",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full-time",
      tag2: "Junior Level",
      payPerHour: "$45/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo: "/meta-img.jpeg",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      post: "UI/UX Designer",
      tag1: "Part-time",
      tag2: "Mid Level",
      payPerHour: "$65/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo: "/amazon.jpeg",
      companyName: "Amazon",
      datePosted: "10 days ago",
      post: "React Developer",
      tag1: "Full-time",
      tag2: "Senior Level",
      payPerHour: "$70/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo: "/apple-img.jpeg",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "3D Visualization Engineer",
      tag1: "Full-time",
      tag2: "Junior Level",
      payPerHour: "$60/hr",
      location: "Pune, India",
    },
    {
      brandLogo: "/netflix-logo-circle-png-5.png",
      companyName: "Netflix",
      datePosted: "1 week ago",
      post: "Backend Developer",
      tag1: "Full-time",
      tag2: "Senior Level",
      payPerHour: "$80/hr",
      location: "Delhi, India",
    },
    {
      brandLogo: "/micro-img.png",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Software Engineer",
      tag1: "Full-time",
      tag2: "Junior Level",
      payPerHour: "$68/hr",
      location: "Noida, India",
    },
    {
      brandLogo: "/tesla-img.jpeg",
      companyName: "Tesla",
      datePosted: "2 weeks ago",
      post: "Data Engineer",
      tag1: "Full-time",
      tag2: "Mid Level",
      payPerHour: "$75/hr",
      location: "Austin, USA",
    },
    {
      brandLogo: "/nvidia-img.png",
      companyName: "NVIDIA",
      datePosted: "10 weeks ago",
      post: "AI Researcher",
      tag1: "Full-time",
      tag2: "Senior Level",
      payPerHour: "$54/hr",
      location: "California, USA",
    },
    {
      brandLogo: "/openAI-img.png",
      companyName: "OpenAI",
      datePosted: "6 days ago",
      post: "Machine Learning Engineer",
      tag1: "Part-time",
      tag2: "Senior Level",
      payPerHour: "$85/hr",
      location: "San Francisco, USA",
    },
    {
      brandLogo: "/adobe-img.png",
      companyName: "Adobe",
      datePosted: "3 weeks ago",
      post: "Creative Cloud Developer",
      tag1: "Full-time",
      tag2: "Mid Level",
      payPerHour: "$71/hr",
      location: "Bangalore, India",
    },
  ];


  return (
    <div className="parents">
      {jobOpenings.map(function (item,index) {

        return <Card  key ={index} brandLogo={item.brandLogo} companyName={item.companyName} datePosted={item.datePosted}
          post={item.post} tag1={item.tag1} tag2={item.tag2} payPerHour={item.payPerHour} location={item.location} />
      })}


    </div>
  )
}

export default App
