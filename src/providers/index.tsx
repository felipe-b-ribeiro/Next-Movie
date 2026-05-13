import type { ReactNode } from 'react'
import { StyledRegistry } from './styled-registry';

const Providers = ({children}: {children: ReactNode}) => {
  return (
    <StyledRegistry>
    {children}
    </StyledRegistry>
  )
}

export default Providers;