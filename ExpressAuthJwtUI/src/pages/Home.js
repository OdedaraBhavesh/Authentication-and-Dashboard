import { Grid } from "@mui/material";
import { useSelector } from "react-redux";

const Home = () => {
  // Getting User Data from Redux Store
  const myData = useSelector((state) => state.user);
  console.log("Home", myData);

  return (
    <Grid container justifyContent="center">
      <Grid item sm={10}>
        <h1>Home page {myData.name}</h1>
        <hr />
        <p>
          HOME Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tenetur
          delectus eos repudiandae sint perferendis dolorum aperiam assumenda
          numquam officiis sed neque voluptas earum, laborum est ex, officia,
          optio quae fugit?
        </p>
      </Grid>
    </Grid>
  );
};

export default Home;
