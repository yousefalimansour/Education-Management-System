const NAMES = [
     'users', 'categories', 'courses', 'enrollments', 'modules', 'lessons',
  'progress', 'assignments', 'submissions', 'exams', 'questions', 'attempts',
  'announcements', 'notifications', 'discussions', 'issues', 'certificates',
]







function getAllStorage(name){
    const storage = localStorage.getItem('edu_'+name);
    return JSON.parse(storage) || [];
}

function saveAllStorage(name , data){
    const saved = JSON.stringify(data);
    const named = 'edu_' + name;
    localStorage.setItem(named , saved);
}

// ids setted in nums so i improved that even my solution not the best  🤦‍♂️
function newId(){
    return Date.now();
}



// Sessions ==> login , logout , roles

function getSession(){
    return JSON.parse(localStorage.getItem('edu_session'));
}


function startSession(user){
    const session = {
        userId : user.id,
        role : user.role,
        loginAt : new Date().toISOString(),
    };
    localStorage.setItem('edu_session',JSON.stringify(session));
}


function logout(){
    localStorage.removeItem('edu_session');
    window.location.href= '../shared/login.html';
}


function requireRole(...roles){
    const session = getSession();
    if(!session){
        window.location.href = '../shared/login.html';
        return null;
    }

    if(!roles.includes(session.role)){
        window.location.href = '../shared/access-denied.html'
        return null;
    }
    return session;
}


async function seedData(){
    if (localStorage.getItem('edu_certificates')) return;

    for (const name of NAMES){
        const result = await fetch('../data/' + name + '.json');

        const list = await result.json();

        saveAllStorage(name , list)
    }
}



