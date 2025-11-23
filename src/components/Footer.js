import React from 'react';

const Footer = () => {
    return (
        <div>
           <footer >
            <div className=' flex  p-4  links' >
            <ul className="flex gap-6 items-center">
                    <li>LinkedIn</li>
                    <li>Github</li>
                    <li>Email</li>
                    <li>Phone</li>
                </ul>
            </div>
          
           <div className='copy-rights'>
           <p> Creative creation made by @Hend </p>
           </div>
           </footer>
        </div>
    );
}

export default Footer;
