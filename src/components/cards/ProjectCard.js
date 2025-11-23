import projects from '@/lib/data/projects';
import React from 'react';
const ProjectCard = ({project}) => {
    return (
        <div>
            <div className="p-6  rounded-xl shadow-sm hover:shadow-md transition ">
                <h2 className="text-xl font-semibold text-black">{project.project_name}</h2>
                <p className="text-gray-600 mt-2">{project.description}</p>
            </div>

        </div>
    );
}

export default ProjectCard;
