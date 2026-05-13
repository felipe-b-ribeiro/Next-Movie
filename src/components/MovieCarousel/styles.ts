import styled from 'styled-components';

export const SC_MovieCarousel = styled.section`
    display: flex;
    gap: 10px;
    padding: 20px;
    overflow-x: auto;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE e Edge antigo */

    &::-webkit-scrollbar { /* Chrome, Safari e Opera */
        display: none;
        width: 0;
        background: transparent;
    }
`