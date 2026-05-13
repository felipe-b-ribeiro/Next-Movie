import {createGlobalStyle} from 'styled-components'

const UtilitaryClasses = createGlobalStyle`
    .flex {display: flex;}
    .flex-column {flex-direction: column;}
    .gap-10 {gap: 10px;}
    .gap-5 {gap: 5px;}
    .p-20 {padding: 20px;}
`

export default UtilitaryClasses;