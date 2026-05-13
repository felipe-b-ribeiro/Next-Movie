import styled from "styled-components";

export const SC_MovieCard = styled.article`
    display: flex;
    flex-direction: column;
    gap: 5px;
    background-color: #169dd777;
    padding: 5px;
    border-radius: 20px;
    corner-shape: squircle;

    & img {
        border-radius: 20px;
        corner-shape: squircle;
        transition: 0.5s ease;

        &:hover {filter: brightness(0.65);}
    }

    & .movie-title {text-align: center}

    & .release-date {
        font-weight: normal;
        text-align: center;
    }

    & .overview {
        font-weight: normal;
        text-align: justify;
        max-width: 90%;
        align-self: center;
    }

    & .expand-overview {
        corner-shape: squircle;
        width: fit-content;
        padding: 5px;
        border-radius: 10px;
        align-self: center;
        font-size: 12px;
        cursor: pointer;
    }

    & .img-wrapper {
        position: relative;
        background-color: transparent;
        border: none;
        cursor: pointer;
        
        & .vote-avg {
            display: flex;
            align-items: left;
            background-color: lightgray;
            border: 1px solid gray;
            padding: 5px;
            width: fit-content;
            border-radius: 15px;
            corner-shape: squircle;
            position: absolute;
            bottom: 10px;
            left: 5px;
            font-size: 13px;

            > span:first-of-type {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                > svg {
                    margin-bottom: 2px;
                    filter:
                    drop-shadow(1px 0px 0px rgba(0, 0, 0))
                    drop-shadow(-1px 0px 0px rgba(0, 0, 0))
                    drop-shadow(0px 1px 0px rgba(0, 0, 0))
                    drop-shadow(0px -1px 0px rgba(0, 0, 0));
                }
            }

        }
    }

`;
