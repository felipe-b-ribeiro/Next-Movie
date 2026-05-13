import Link from "next/link";
import { SC_ImageWrapper } from "./styles";

const Index = () => {
  return (
    <Link href="/">
      <SC_ImageWrapper>
          <img
            src="/logo.svg"
            alt="Logotipo do Next Movie"
            width="100%"
            height="100%"
          />
          <h4>
            Find your next experience.
          </h4>
      </SC_ImageWrapper>
    </Link>
  );
};

export default Index;
