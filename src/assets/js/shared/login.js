
const DASHBOARDS = {
    admin :'../admin/dashboard.html',
    instructor : '../instructor/dashboard.html',
    ta : '../TA/dashboard.html',
    student : '../student/dashboard.html',
}

const form = document.getElementById('login-form');
const errortxt = document.getElementById('login-error');


function showError(msg){
    errortxt.textContent = msg;
    errortxt.hidden = false;
}


seedData().then(() =>{
    const session = getSession();
    if(session){
        window.location.href = DASHBOARDS[session.role]
        return;
    }

    form.addEventListener('submit',(e) =>{
        e.preventDefault();
        const email = form.email.value.trim().toLowerCase();
        const password = form.password.value;

        const user = getAllStorage('users').find(
            (u) =>  u.email.toLowerCase() === email && u.password === password
            );
        
        if(!user){
            showError('Invalid email or password');
            return;
        }
        if(user.status !== 'active'){
            showError('Your account is inactive. Contact the admin. ');
            return;
        }

        startSession(user);
        window.location.href = DASHBOARDS[user.role];
    });
});


