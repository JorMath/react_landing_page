import React from 'react';
import './Projects.css';

const Projects = () => {
  return (
    <section className="projects">
      <h2>My Projects</h2>
      <div className="project-list">
        {/* Add your project components here */}
        <div className="project">
          <h3>Project 1</h3>
          <p>Project description</p>
        </div>
        <div className="project">
          <h3>Project 2</h3>
          <p>Project description</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
