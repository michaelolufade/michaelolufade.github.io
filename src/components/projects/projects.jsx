import { load } from "js-yaml";
import configYaml from "../../data/config.yaml?raw";
import "./projects.css"
import { ArrowRightIcon } from "@phosphor-icons/react"


function Project({ name, stacks, highlight, year }) {
  return (
  <div className="project" key={name}>
    <div className="project-img"></div>
    <p>{year}</p>
    <div className="title">{name}</div>
    <p>{highlight}</p>  
  </div>
  )
}

export default function Projects() {
  const parsed = load(configYaml)

  return (
  <div className="selected">
    <div className="selected-top">
      <h2>Selected Work</h2>
      <button>
        ALL PROJECTS <ArrowRightIcon size={14} weight="light" />
      </button>
    </div>
    
    
    <div className="projects">
      {parsed.projects.map(item => <Project 
          name={item.name} 
          stacks={item.tech_stack} 
          highlight={item.highlight}
          year={item.year}/>)}
    </div>
  </div>
  )

}
