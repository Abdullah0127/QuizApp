import React from 'react'

function Progressbar({current, total}) {

  const Progress = ((current + 1)/total) * 100
  return (
    <div className="progress mb-3">
            <div className="progress-bar" style={{width: `${Progress}%`}}>{Math.round(Progress)}%</div>
        </div>
  )
}

export default Progressbar
