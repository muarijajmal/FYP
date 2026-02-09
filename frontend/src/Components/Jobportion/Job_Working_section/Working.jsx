import React from 'react'
import "./Working.css"

const Working = () => {
  return (
    <>
       <div className="working-section">
          {/* <div className="video">
            <h1>Hire experts freelancers today for any job, any time.</h1>
            <p>how it works</p>
             yaha per aik video add karni ha 
          </div> */}
          <div className="working-content">
            <h1>how it works</h1>
            <p>
              It's easy. Simply post a job you need completed and receive
              competitive bids from freelancers within minutes
            </p>
            <div className="guide">
              <div className="guide1">
                <i className="fa-regular fa-user"></i>
                <p>sign up</p>
              </div>
              <div className="guide1">
                <i className="fa-solid fa-gavel"></i>
                <p>post a job</p>
              </div>
              <div className="guide1">
                <i className="fa-regular fa-thumbs-up"></i>
                <p>hire a expert</p>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export  {Working}
