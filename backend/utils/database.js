
import mongoose from "mongoose"
const databaseConnection = () =>{

  mongoose.connect(process.env.mongo_url).then(()=>{
    console.log("mongodb connected successfully");
  }).catch((error)=>{
    console.log(error);
  });
};
export default databaseConnection;


//   const connection = async()=>{
//     try {
//       await mongoose.connect(process.env.mongo_uri);
//       console.log("mongodb connected successfully");
//     } catch(error) {
//       console.log("Error connecting to mongodb:", error);
//     }
//   }
//   connection();
 