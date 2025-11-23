import React from 'react';

const Navbar = () => {
    return (
        <div>
            <nav className="flex justify-between items-center p-4 bg-white shadow">
                <h1 className="text-2xl font-bold text-red">Portfolio</h1>
                <ul className="flex gap-6">
                    <li>Home</li>
                    <li>Projects</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
            </nav>

        </div>
    );
}

export default Navbar;
