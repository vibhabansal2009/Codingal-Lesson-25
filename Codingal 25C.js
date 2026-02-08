function validate(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const msgBox = document.getElementById('message');

    let message = '';
    if (email === '') {
        message = 'Please Enter An Email Id.';
        msgBox.style.color = 'red';
    } else if (pass === '') {
        message = 'Please Enter A Password.';
        msgBox.style.color = 'red';
    } else if(age === '') {
    message = 'Please Enter Your Age.';
    msgBox.style.color = 'red';
    } else {
    message = 'Login Successful.';
    msgBox.style.color = 'green';
}
   msgBox.innerHTML = message;
}

// Run validate when Login is clicked
document.getElementById("loginForm").onsubmit = validate;

//Real-time validation (like the screenshots)
document.getElementById("email").oninput = () => validate({ preventDefault: () => {} });
document.getElementById("password").oninput = () => validate({ preventDefault: () => { } });
document.getElementById("age").oninput = () => validate({ preventDefault: () => { } });