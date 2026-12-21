const Student = ()=> {
    const Subject =["java", "css", "js", "bootstrap"]

    
        const studentdata=[
            {
                name:"piyush",
                subject:"html"
            }
        ];
            
        
    return(
        
        <>
        <div>Student</div>
        
        <div>{Student[0]}</div>
        <div>{Student[1]}</div>
        <div>{Student[2]}</div>
        <div>{Student[3]}</div>
        <div>{Student[4]}</div>

        <ul>
            {studentdata.map}
        </ul>


        </>
    );
}

export default Student;