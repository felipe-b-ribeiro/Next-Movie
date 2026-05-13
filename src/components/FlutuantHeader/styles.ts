import styled from "styled-components";

export const SC_Header = styled.header`
  align-items: center;
  background-color: #ddd;
  display: flex;
  height: 80px;
  margin: 10px auto;
  justify-content: space-between;
  padding: 12px min(3vw, 25px);
  position: relative; 
  width: fit-content;
  z-index: 1000;
  border-radius: 20px;

  & .header-left, .header-right, .header-center {
    display: flex;
    align-items: center;
    width: fit-content;
  }
  
  & .header-left, .header-right {gap: 10px;}
  & .header-center {align-self: center;}
`;
