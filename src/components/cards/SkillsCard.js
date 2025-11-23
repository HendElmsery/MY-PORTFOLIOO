import { Icon } from 'lucide-react'
import React from 'react'

export default function SkillsCard({skill_name,Icon}) {
  return (
    <div className='m-4 bg-white-100 round-6 flex box-shadow'>
        <div className='skill card'>
             {Icon && (
          <div className="mb-3 text-gray-700">
            <Icon className="w-8 h-8" />
          </div>
        )}
            <h2>{skill_name}</h2>
        </div>
    </div>
  )
}
