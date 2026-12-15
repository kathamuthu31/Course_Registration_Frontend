function showCourses(){
    
    fetch("https://course-registration-system-2-9y8w.onrender.com/courses")
    .then((response)=>response.json())
    .then((courses)=>{
             const dataTable=document.getElementById("coursetable") 
             courses.forEach(course =>{
    var row=` <tr>
    <td>${course.courseId}</td>
    <td>${course.courseName}</td>
    <td>${course.trainer}</td>
    <td>${course.durationInWeeks}</td> </tr>`
    dataTable.innerHTML+=row;
})
    });
}
function showEntrolledStudent(){
    
    fetch("https://course-registration-system-2-9y8w.onrender.com/courses/enrolled")
    .then((response)=>response.json())
    .then((students)=>{
        const dataTable=document.getElementById("enrolledtable")
        students.forEach(student =>{
            var row=`<tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.emailId}</td>
            <td>${student.courseName}</td></tr>`
            dataTable.innerHTML+=row;

        })
    });
}
