'use client'
import { useState } from "react"

type ExpandableOverviewProps = {
    overview: string,
    maxLength?: number
}

const ExpandableOverview = ({overview, maxLength = 100}: ExpandableOverviewProps) => {
  
    const [isExpanded, setIsExpanded] = useState(false);
    const toggleExpand = () => setIsExpanded(!isExpanded);
    const displayText = isExpanded ? overview : `${overview.substring(0, maxLength)}...`;

    return (
    <>
      <h5 className="overview">{displayText}</h5>
      <button onClick={toggleExpand} className="expand-overview" type="button">
        {isExpanded ? 'Ver menos' : 'Ver mais'}
      </button>
    </>
    )
}

export default ExpandableOverview