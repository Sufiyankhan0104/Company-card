import React from 'react'
import { Bookmark } from 'lucide-react';
// import Image from "../assets/amazon.jpeg";
import "./Card.css"

const Card = (props) => {
    return (
        <div className='Full-Card'>
            <div className="header">
                <img src={props.brandLogo} alt="img"  className='img' />
                <button type="button">Save <Bookmark size={"12px"} /></button>
            </div>
            <div className="hero">
                <h3>{props.companyName}<span>{props.datePosted}</span></h3>
                <h2>{props.post}</h2>
                <div className="time">
                    <h5>{props.tag1}</h5>
                    <h5>{props.tag2}</h5>
                </div>
            </div>


            <div className="footer">
                <div className="currency">
                    <h3>{props.payPerHour}</h3>
                    <p>{props.location}</p>
                </div>

                <button>Apply Now</button>

            </div>

        </div>
    )
}

export default Card
