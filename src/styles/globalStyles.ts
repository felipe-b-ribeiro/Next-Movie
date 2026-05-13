import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: 'Alatsi', sans-serif;
    }

    html, body, #root {
        overflow-x: hidden;
    }

    a {
        text-decoration: none;
        color: inherit;
    }
`;

export default GlobalStyle;