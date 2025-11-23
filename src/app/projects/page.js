import ProjectCard from '@/components/cards/ProjectCard';
import projects from '@/lib/data/projects';
import React from 'react';

const ProjectsPage = () => {
   
    console.log(projects)
    return (
        <div className='container m-4 m-auto bg-gray-500'>
            <section>
            <h1>Projcet Section</h1>
            {
                projects? projects.map((project)=>
                 <ProjectCard project={project} key={project.id}/>
                ):<p>Error</p>
            }
            </section>
          
        </div>
    );
}

export default ProjectsPage;
