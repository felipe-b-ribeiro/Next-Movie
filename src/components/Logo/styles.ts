import styled from "styled-components";

export const SC_ImageWrapper = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: -20px;
    width: 250px;
    height: 60px;
    user-select: none;
    cursor: pointer;

    & img {
        object-fit: cover;
        height: 100%;
        width: 100%;
        pointer-events: none;
    }

    & h4 {
      font-weight: normal;
      width: fit-content;
      white-space: nowrap;
      align-self: center;
      margin-top: -15px;
      font-family: var(--font-alatsi), serif;
    }
`;