async function getCat() {
    response=await fetch("http://127.0.0.1:5500/src/data/categories.json");
    myCat= await response.json();
    return myCat;
}
async function getCrs() {
    response=await fetch("http://127.0.0.1:5500/src/data/courses.json");
    myCrs= await response.json();
    return myCrs;
}
async function getCat() {
    response=await fetch("http://127.0.0.1:5500/src/data/categories.json");
    myCat= await response.json();
    return myCat;
}
async function getLes() {
    response=await fetch("http://127.0.0.1:5500/src/data/lessons.json");
    myLes= await response.json();
    return myLes;
}
async function getusers() {
    response=await fetch("http://127.0.0.1:5500/src/data/users.json");
    myUsers= await response.json();
    return myUsers;
}

let categories=document.querySelector("#selec");
let crsItem=document.querySelector("#courses");
let allSele=document.querySelector("#all");
              
async function dispCatalog() {
    let catogry=await getCat();
    let courses=await getCrs();
    let users=await getusers();
    allSele.addEventListener("click",()=>{
    
    document.querySelectorAll("#selec li").forEach((ele) => {
        ele.classList.remove("seleItem");
    });
    allSele.classList.add("seleItem")
    crsItem.querySelectorAll(".crsItem").forEach(ele => {
            ele.style.display="block"
        });
})

        catogry.forEach((ele) => {
        let nLi=document.createElement("li");
        nLi.textContent=ele.name;
        categories.appendChild(nLi);

        nLi.addEventListener("click",()=>{
            document.querySelectorAll("#selec li").forEach((ele)=>{
            ele.classList.remove("seleItem")
            })
            nLi.classList.toggle("seleItem")
            crsItem.querySelectorAll(".crsItem").forEach((element) => {
                 let selecCat=element.querySelector(".subj");
                    if(selecCat.dataset.category.toLowerCase() === nLi.textContent.toLowerCase()){
                        element.style.display="block";
                    }
                    else element.style.display="none"
                });     
        });  
    });  
    courses.forEach(element => {
        let cat=catogry.find((cat) => cat.id===element.categoryId)
        let instructor=users.find((ins)=> ins.id===element.instructorId)
        let crs=document.createElement("a");
        crs.href="http://127.0.0.1:5500/src/student/course-details.html"
        crs.classList.add("crsItem");
        crs.innerHTML=` <div class="cItem">
          <div class="imgback"><img
            src="../assets/design-assets/icons/book.png"
            class="crsImg"
          /></div>
          <div class="subInfo text-caption">
            <span class="subj secondary-btn" data-category="${cat.name}">${cat.name}</span>
            <span>12 lesson</span>
          </div>
          <h2 class="text-h2">${element.title}</h2>
          <p class="text-caption">${instructor.fullName}</p>
          <ul id="crsInfo" class="text-body-strong">
            <li>${element.capacity} seats left</li>
            <li>Details</li>
            <li>Enrolled ✓</li>
          </ul>
        </div>`;
         crsItem.appendChild(crs);
    }); 

    
   
}

dispCatalog();









