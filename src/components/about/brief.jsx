import './brief.css'
import { DotOutlineIcon } from "@phosphor-icons/react";
import portrait from "../../assets/portrait.png";



const NOW = [
  ["status", "Graduate student"],
  ["studying", "Computational & data science"],
  ["focus", "Backend systems"],
  ["open_to", "Backend engineering roles"],
  ["based_in", "Salt Lake City, UT"],
];

export  function NowBox() {
  return (
    <div className="now-box">
      <div className="now-comment">// now</div>
      {NOW.map(([key, value]) => (
        <div key={key}>
          {key}: <span className="now-value">"{value}"</span>
        </div>
      ))}
    </div>
  );
}

export default function Brief() {
  return (
    <div className="brief">
      <div className="left">
        <div className="loc">
          SOFTWARE ENGINEER 
          <DotOutlineIcon size={10} weight="fill" />
          SALT LAKE CITY, UT
        </div>
        <h1>
          Backend Engineer building systems that scale quietly.
        </h1>
        <p>
          I'm a computational and data science grad student who 
          enjoys the backend side of software. I'm looking for a 
          team where I can build and learn.
        </p>
        <div className="brief-btns">
          <button className="view-btn">View my work</button>
          <button>Get in touch</button>
        </div>
      </div>
      <div className="right">
        <img
          className="portrait"
          src={portrait}
          alt="Portrait of Michael Olufade"
        />
        <NowBox />      
      </div>
    </div> 

  ) 
}
