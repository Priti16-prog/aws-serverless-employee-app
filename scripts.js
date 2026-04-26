var API_ENDPOINT = "https://3sxycnkf9e.execute-api.ap-south-1.amazonaws.com/employeeapi";

// Save Employee
document.getElementById("saveemployee").onclick = function () {

    var inputData = {
        employeeid: $('#employeeid').val(),
        name: $('#name').val(),
        department: $('#department').val(),
        salary: $('#salary').val()
    };

    $.ajax({
        url: API_ENDPOINT,
        type: 'POST',
        data: JSON.stringify(inputData),
        contentType: 'application/json',
        success: function(response){
            document.getElementById("EmployeeSaved").innerHTML =
            "Employee Data Saved!";
        },
        error: function(error){
            console.log(error);
            alert("Error saving employee data");
        }
    });

};


// Get Employees
document.getElementById("getemployees").onclick = function(){

    $.ajax({
        url: API_ENDPOINT,
        type: 'GET',
        contentType: 'application/json',

        success: function(response){

            $('#EmployeeTable tr').slice(1).remove();

            jQuery.each(response,function(i,data){

                $("#EmployeeTable").append(
                    "<tr>\
                    <td>"+data.employeeid+"</td>\
                    <td>"+data.name+"</td>\
                    <td>"+data.department+"</td>\
                    <td>"+data.salary+"</td>\
                    </tr>"
                );

            });

        },

        error: function(error){
            console.log(error);
            alert("Error retrieving employee data");
        }

    });

};