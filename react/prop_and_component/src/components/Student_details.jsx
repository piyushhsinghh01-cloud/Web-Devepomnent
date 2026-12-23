const Studentdetails=(StudentData)=>{
    return(
        <>
        <div className="border rounded p-4">
            <div className="text-2xl" >StudentDetails</div>
                <p>
                    <span className="font-bold">Name :</span>
                    <span>{StudentData.Name}</span>
                </p>

                <p>
                    <span className="font-bold">Age :</span>
                    <span>{StudentData.Age}</span>
                </p>
      
        </div>
                      
        </>
    );
};

export default Studentdetails;