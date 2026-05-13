import { SC_Header } from "./styles";

type HeaderProps = {
    center?: React.ReactNode;
    left?: React.ReactNode;
    right?: React.ReactNode;
}

const Index = ({center, left, right}: HeaderProps) => {
  return (
    <SC_Header>
      {left && <div className='header-left'>{left}</div>}
      {center && <div className="header-center">{center}</div>}
      {right && <div className="header-right">{right}</div>}
    </SC_Header>
  )
}

export default Index