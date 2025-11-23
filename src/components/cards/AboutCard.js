import React from 'react';

const AboutCard = ({title,subtitle,description, Icon,className=""}) => {
    return (
        <div
        className={` m-3 p-6 rounded-xl shadow-sm hover:shadow-md bg-white transition-all border border-gray-100 ${className}`}
      > 
        {/* Icon Section */}
        {Icon && (
          <div className="mb-3 text-gray-700">
            <Icon className="w-8 h-8" />
          </div>
        )}
  
        {/* Text Section */}
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
  
        {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
  
        <p className="text-gray-700 mt-3 leading-relaxed">{description}</p>
      </div>
    );
}

export default AboutCard;
