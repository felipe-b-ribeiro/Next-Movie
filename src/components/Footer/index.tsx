import { FaLinkedin } from "react-icons/fa";
import { SC_Footer } from "./styles";

const Footer = () => {
  return (
    <SC_Footer>
        <a href="https://www.linkedin.com/in/felipe-bitencourt-ribeiro-440398382/">
            <FaLinkedin size={20} color="rgb(10, 102, 194)"/>
        </a>
        <span>
            Built by{" "}
            <a
            href="https://github.com/felipe-b-ribeiro"
            target="blank"
            rel="noreferrer"
            >
            <b>Felipe Ribeiro</b>
            </a>
        </span>
    </SC_Footer>
  );
};

export default Footer;
