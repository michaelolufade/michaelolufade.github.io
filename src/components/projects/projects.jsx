import { load } from "js-yaml";
import configYaml from "../../data/config.yaml?raw";
import "./projects.css"
import { ArrowRightIcon } from "@phosphor-icons/react"


const images = import.meta.glob('../../assets/images/*', {
  eager: true,
  query: '?url',
  import: 'default',
});


function Project({ name, stacks, highlight, year, img_name }) {
  return (
  <div className="project">
    <img className="project-img" src={images[`../../assets/images/${img_name}.png`]} alt={name}/>
    <p>{year}</p>
    <div className="title">{name}</div>
    <p>{highlight}</p>
    <div className="tech-stacks">
      <ul>
        {stacks.map(stack => (
          <li key={`${name}-${stack}`}>{stack}</li>
        ))}
      </ul>
    </div>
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
          name={item.name} key={item.name}
          stacks={item.tech_stack}
          highlight={item.short_desc}
          year={item.year}
          img_name={item.img_name}
      />)}
    </div>
   </div>
  )

}
