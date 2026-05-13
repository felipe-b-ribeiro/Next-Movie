import styled from 'styled-components';

export const SC_MoviePage = styled.main`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    width: 100%;
    min-height: calc(100vh - 110px);
    margin: 20px 0 0;

    & .movie-section {
        display: flex;
        gap: 30px;
        border-radius: 20px;
        padding: 30px;
        background-color: #169dd777;
        width: 85%;
        height: fit-content;
        box-shadow: 1px 0px 10px 1px #204188;
        margin-bottom: 20px;

        @media (max-width: 1024px) {flex-direction: column;}

        > a {
            width: 120%;

            @media (max-width: 1024px) {
                width: 80%;
                align-self: center;
            }
        }

        & .movie-poster {
            border-radius: 30px;
            corner-shape: squircle;
            width: 100%;
            height: fit-content;
            border: 2px solid #204188;
        }

        & .movie-info {
            position: relative;
            display: flex;
            padding: 30px 10px 10px;
            flex-direction: column;
            gap: 10px;

            & .movie-genres-list {
                position: absolute;
                top: 3px;
                display: flex;
                justify-content: center;
                gap: 10px;
                flex-wrap: wrap;
                font-size: 14px;
                
                @media (max-width: 1024px) {
                    width: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    &:has(span:nth-child(4)) {
                        top: -25px;
                    } 
                }

                > span {
                    border-radius: 10px;
                    padding: 2px 10px;
                    background-color: #169dd7;
                    color: #fff;
                }
            }

            & .movie-vote-average {
                user-select: none;
                display: flex;
                align-items: center;
                background-color: lightgray;
                border: 1px solid gray;
                padding: 5px;
                width: fit-content;
                border-radius: 15px;
                corner-shape: squircle;
                font-size: 13px;
                gap: 5px;
                > svg {
                    margin-bottom: 2px;
                    filter:
                    drop-shadow(1px 0px 0px rgba(0, 0, 0))
                    drop-shadow(-1px 0px 0px rgba(0, 0, 0))
                    drop-shadow(0px 1px 0px rgba(0, 0, 0))
                    drop-shadow(0px -1px 0px rgba(0, 0, 0));
                }

                ~ a {
                    display: flex;
                    align-items: center;
                    order: -1;
                }
            }

            & .movie-overview {
                font-size: 18px;
                text-align: justify;
            }

            & .companies {
                user-select: none;
                display: flex;
                align-items: center;
                background-color: lightgray;
                border: 1px solid gray;
                max-width: fit-content;
                border-radius: 15px;
                corner-shape: squircle;
                gap: 20px;
                padding: 10px 15px;
                flex-wrap: wrap;
                justify-content: center;

                @media (max-width: 1024px) {
                    padding: 10px 20px;
                }
            }
        }
    }
`;