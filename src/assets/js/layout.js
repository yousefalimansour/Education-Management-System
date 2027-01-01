


const ROLE_LABLES = {
    admin : 'Admin',
    instructor : 'Instructor',
    ta : 'Teaching Assistant',
    student : 'Student',
};


async function loadLayout(...roles){
    await seedData();

    const session = requireRole(...roles);

    if(!session) return null;


    const result = await fetch( '../components/sidebar-' + session.role + '.html');
    const sidebar = document.getElementById('sidebar');

    sidebar.innerHTML = await result.text();

    sidebar.querySelectorAll('.nav-link').forEach((link) =>{
        if(link.pathname === window.location.pathname){
            link.classList.add('active');
        }
    });

    document.getElementById('logout-btn').addEventListener('click',logout);

    const me = getAllStorage('users').find(
    (u)=> u.id === session.userId
    );

    const intials = me.fullName.split(' ').map((word)=>word[0]
    ).join('').slice(0,2);

    document.getElementById('topbar-avatar').textContent = intials;
    document.getElementById('topbar-name').textContent = me.fullName;
    document.getElementById('topbar-role').textContent =ROLE_LABLES[me.role];


    return me;
}