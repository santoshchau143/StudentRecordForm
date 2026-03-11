let editIndex = null;

// Form Submit
document.getElementById("myform").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let DOB = document.getElementById("DOB").value;
let password = document.getElementById("password").value;

let users = JSON.parse(localStorage.getItem("users")) || [];

// Duplicate check (only when creating new user)
if(editIndex === null){
    let exist = users.some(user => user.email === email);

    if(exist){
        alert("User already exists!");
        return;
    }
}

// User object
let formdata = {
    name: name,
    email: email,
    DOB: DOB,
    password: password.replace(/./g,"*")
};

// CREATE or UPDATE
if(editIndex === null){
    users.push(formdata);
}else{
    users[editIndex] = formdata;
    editIndex = null;
}

localStorage.setItem("users", JSON.stringify(users));

document.getElementById("myform").reset();

displayUsers();

});


// Display Users
function displayUsers(){

let users = JSON.parse(localStorage.getItem("users")) || [];

let table = document.getElementById("userTable");

table.innerHTML = "";

users.forEach((user,index)=>{

let row = `
<tr>
<td>${user.name}</td>
<td>${user.email}</td>
<td>${user.DOB}</td>
<td>${user.password}</td>
<td>
<button onclick="editUser(${index})">Edit</button>
<button onclick="deleteUser(${index})">Delete</button>
</td>
</tr>
`;

table.innerHTML += row;

});

}


// Delete User
function deleteUser(index){

let users = JSON.parse(localStorage.getItem("users")) || [];

if(confirm("Are you sure to delete this user?")){

users.splice(index,1);

localStorage.setItem("users", JSON.stringify(users));

displayUsers();

}

}


// Edit User
function editUser(index){

let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("name").value = users[index].name;
document.getElementById("email").value = users[index].email;
document.getElementById("DOB").value = users[index].DOB;

editIndex = index;

}


// Load users when page opens
displayUsers();