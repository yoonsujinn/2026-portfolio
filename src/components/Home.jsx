import "../style/section.css";
import {forwardRef} from "react";
const Home = ({clsName}, ref) => {
  return (
    <div className="homeWrap" ref={ref}>
      <p>
        <span>WELCOME</span>
        <span>TO</span>
        <span>MY</span>
        <span>PORTFOLIO</span>
      </p>
      <h1>
        <span>안녕하세요.</span>
        <span>프론트엔드 개발자</span>
        <span>윤수진입니다.</span>
      </h1>
      <h2>
        <span>웹 표준과 접근성을 기반으로,</span>
        <span>유지보수와 확장성을 고려한 개발을</span>
        <span>지향합니다.</span>
      </h2>
    </div>
  );
};
export default Home;
