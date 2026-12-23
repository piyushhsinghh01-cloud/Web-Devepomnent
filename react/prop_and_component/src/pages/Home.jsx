import Coursecard from "../components/Coursecard";
import Studentdetails from "../components/Student_details";

const Home =() => {
    const Course ={
        CName:'java full Stack Devlopment',
        Cduration:"200 hours",

    };
    return(
        <>
        <div>This is Home Page</div>
        <Studentdetails Name ="abcd" Age="22"/>
         <Studentdetails Name ="dbcd" Age="23"/>
          <Studentdetails Name ="fbcd" Age="24"/>
           <Coursecard Course ={Course}/>

        </>
    );
};

export default Home;