import { useParams } from "react-router-dom";

const About = () => {
  const { id } = useParams();

  return (
    <>
      <h1>About Us</h1>
      {id && <p>ID: {id}</p>}
    </>
  );
};

export default About;
