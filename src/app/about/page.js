import AboutCard from '@/components/cards/AboutCard';
import React from 'react';
import { Code } from "lucide-react";

const about = () => {
    return (
        <div>
            <section className='about container '>
                <AboutCard 
                title={ "Specialized in React & Next.js"}
                subtitle={ "Modern Front-End Development"}
                description={
                "I work with React, Next.js, Tailwind CSS, and JavaScript to create scalable, accessible, and responsive web experiences. I follow clean architecture, reusable components, and performance-first principles in all my projects."
                }
                icon={ Code}
                className= {""}

/>
            </section>
        </div>
    );
}

export default about;
