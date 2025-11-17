const btn = document.getElementById('toggleBtn');
const main = document.getElementById('mainSideBar');
const content = document.getElementById("mainContent");
const open = document.getElementById("open");
const close = document.getElementById("close");
const search = document.getElementById('search');
const categories = document.getElementById('categories');
const area = document.getElementById('area');
const ingredients = document.getElementById('ingredients');
const contact = document.getElementById('contact');
btn.addEventListener('click', () => {
    main.classList.toggle('w-64');
    content.classList.toggle("opacity-100");
    open.classList.toggle("hidden");
    close.classList.toggle("hidden");
    document.querySelector('.search').classList.toggle('ml-60');
    document.querySelector('.categories').classList.toggle('ml-60');
    document.querySelector('.area').classList.toggle('ml-60');
    document.querySelector('.ingredients').classList.toggle('ml-60');
    document.querySelector('.contact').classList.toggle('ml-60');
    });


async function opening() {
    try{
    let cartone =""  ;  
    var open = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
    var openData = await open.json();
    for(let i=0; i<openData.meals.length; i++){
        
        cartone+= `<button class="details">
        <div class="relative h-80 overflow-hidden rounded-lg group ">
              <img src="${openData.meals[i].strMealThumb}" class=" w-full object-cover h-full" alt="">
              <div class="absolute bottom-0 overflow-hidden left-0 bg-white/70 w-full h-0 flex items-center transition-all duration-500 group-hover:h-full">
                <span class="mx-3 text-3xl font-medium">
                  ${openData.meals[i].strMeal}
                </span>
              </div>
            </div>
      </button>`;
      document.querySelector('.container.result .grid').innerHTML='' ;

      
    }
    document.querySelector('.container').innerHTML=`<div class="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-6 grid-cols-1">
            ${cartone}
        </div>`;

      
    }
    catch(err){
        document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
    }
    finally{
      
      
      seeDetails(openData);
      
    }

}
opening();



search.addEventListener('click', function(){
    document.querySelector('.container').innerHTML=`
            <div class="grid grid-cols-2 gap-5">
          <input oninput="searchByName(this)" type="text" placeholder="Search By Name" class="bg-white border-black  text-black focus:outline-none focus:border-blue-900/40 border-4 p-2 rounded-md basis-1/2">
          <input maxlength="1" oninput="searchByLetter(this)" type="text" placeholder="Search By First letter" class="bg-white border-black  text-black focus:outline-none focus:border-blue-900/40 border-4 p-2 rounded-md basis-1/2">
          </div>
          `
    main.classList.toggle('w-64');
    content.classList.toggle("opacity-100");
    open.classList.toggle("hidden");
    close.classList.toggle("hidden");
    document.querySelector('.search').classList.toggle('ml-60');
    document.querySelector('.categories').classList.toggle('ml-60');
    document.querySelector('.area').classList.toggle('ml-60');
    document.querySelector('.ingredients').classList.toggle('ml-60');
    document.querySelector('.contact').classList.toggle('ml-60');
})


async function searchByName(searchName){
    try{
      document.querySelector('.container.result .grid').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
    let name = searchName.value;
    let cartona='';
    var result = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    var resultData = await result.json();
    for(let i=0; i<resultData.meals.length; i++){
        
        cartona+= `<button class="details">
        <div class="relative h-80 overflow-hidden rounded-lg group ">
              <img src="${resultData.meals[i].strMealThumb}" class=" w-full object-cover h-full" alt="">
              <div class="absolute bottom-0 overflow-hidden left-0 bg-white/70 w-full h-0 flex items-center transition-all duration-500 group-hover:h-full">
                <span class="mx-3 text-3xl font-medium">
                  ${resultData.meals[i].strMeal}
                </span>
              </div>
            </div>
      </button>`
    }
    document.querySelector('.container.result .grid').innerHTML=cartona ;
    }
    catch(err){
        document.querySelector('.container.result .grid').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
    }
    finally{
      seeDetails(resultData);
    }
}

async function searchByLetter(letter){
    let inputLetter = letter.value;
    let cartona='';
    try{
    document.querySelector('.container.result .grid').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`  
    let result = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${inputLetter}`);
    let resultData = await result.json();
    if(resultData.meals==='no data found'){
      result = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=a`);
      resultData = await result.json();
    }
      for(let i=0; i<resultData.meals.length; i++){
        
        cartona+= `<button class="details">
        <div class="relative h-80 overflow-hidden rounded-lg group ">
              <img src="${resultData.meals[i].strMealThumb}" class=" w-full object-cover h-full" alt="">
              <div class="absolute bottom-0 overflow-hidden left-0 bg-white/70 w-full h-0 flex items-center transition-all duration-500 group-hover:h-full">
                <span class="mx-3 text-3xl font-medium">
                  ${resultData.meals[i].strMeal}
                </span>
              </div>
            </div>
      </button>`
    }
    
    document.querySelector('.container.result .grid').innerHTML=cartona ;
    seeDetails(resultData);
    }
    catch(err){
      document.querySelector('.container.result .grid').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
    }
    finally{
      seeDetails(resultData);
    }
    
}



function seeDetails(data){
  const details = Array.from(document.querySelectorAll('.details'));
  let mealsList = structuredClone(data);

  
  
for(let i=0; i<details.length; i++){
  details[i].addEventListener('click', 
    function(e){
      let recipes =[];
      
      for(let index=1; index<=20; index++){
        if(mealsList.meals[i][`strIngredient${index}`]!==''){
          recipes.push(mealsList.meals[i][`strMeasure${index}`]+" "+mealsList.meals[i][`strIngredient${index}`])
        }
      }
      
      document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
      let cartona=`<div class="details flex gap-5 w-full  text-white">
          <div class="w-1/3 ">
            <img src="${mealsList.meals[i].strMealThumb}" class="w-full object-cover h-96 rounded-lg" alt="">
          <span class="text-3xl font-medium">${mealsList.meals[i].strMeal}</span>
          </div>
          <div class="w-2/3">
            <h1 class="text-4xl font-medium mb-2">Instructions</h1>
            <p class="font-normal">${mealsList.meals[i].strInstructions}</p>
            <p class="font-medium text-3xl my-2">Area : ${mealsList.meals[i].strArea}</p>
            <p class="font-medium text-3xl my-2">Category : ${mealsList.meals[i].strCategory}</p>
            <p class="font-medium text-3xl my-2">Recipes :</p>
            <div class="flex flex-wrap gap-2">
              ${Recipes(recipes)}
            </div>
            <p class="font-medium text-3xl my-6">Tags :</p>
            <button onclick="source( '${mealsList.meals[i].strSource}')" class="py-2 px-5 rounded-md bg-green-700 text-white ">source</button>
            <button onclick="source( '${mealsList.meals[i].strYoutube}')" class="py-2 px-5 rounded-md bg-red-500 text-white ">youtube</button>
          </div>
        </div>`;
      document.querySelector('.container').innerHTML=cartona;
       document.querySelector('.container.result .grid').innerHTML='' ;
    }
  )
}
}

function Recipes (arr){
  let cartona ='';
  for (let i=0 ; i< arr.length; i++){
    cartona+=`<div class=" rounded-xl w-fit bg-blue-300 p-1 text-blue-950">
              ${arr[i]}
            </div>`
  }
  return cartona;
}
function source( list) {
  if(list === ''){
    window.open(window.location.href, '_blank')
  }
  else{
    window.open(list, '_blank');
  }
}



categories.addEventListener('click', async function(e){
  try{
    document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
   let cartona='' ;
  let result = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
  let resultData = await result.json();
  for(let i=0; i<resultData.categories.length;i++){
    cartona+=`<button onclick="catList('${resultData.categories[i].strCategory}')" class="details">
        <div class="relative h-40 overflow-hidden rounded-lg group ">
              <img src="${resultData.categories[i].strCategoryThumb}" class=" w-full object-contain h-full" alt="">
              <div class="absolute bottom-0 overflow-hidden left-0 bg-white/70 w-full h-0 flex flex-col items-center content-center transition-all duration-500 group-hover:h-full">
                <span class="mx-3 text-3xl font-medium">
                  ${resultData.categories[i].strCategory}
                </span>
                <p class="mx-3 text-1xl font-normal">
                  ${limitation(resultData.categories[i].strCategoryDescription)}
                </p>
              </div>
            </div>
      </button>`
  }
  document.querySelector('.container').innerHTML=`<div class="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-6 grid-cols-1">
            ${cartona}
        </div>`;
        document.querySelector('.container.result .grid').innerHTML='' ;
        main.classList.toggle('w-64');
    content.classList.toggle("opacity-100");
    open.classList.toggle("hidden");
    close.classList.toggle("hidden");
    document.querySelector('.search').classList.toggle('ml-60');
    document.querySelector('.categories').classList.toggle('ml-60');
    document.querySelector('.area').classList.toggle('ml-60');
    document.querySelector('.ingredients').classList.toggle('ml-60');
    document.querySelector('.contact').classList.toggle('ml-60');

  }
  catch(err){
      document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
  }
  
})

function limitation(desc){
  let text = desc
let result = text.split(" ").slice(0, 20).join(" ");
return result;
}


async function catList(cat){
    let category = cat;
    try{
      document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
      let result = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
      let resultData = await result.json();
      let cartona = "";
      for(let i=0; i<resultData.meals.length; i++){
        cartona+= `<button onclick="getDataId(${resultData.meals[i].idMeal})" class="details">
        <div class="relative h-80 overflow-hidden rounded-lg group ">
              <img src="${resultData.meals[i].strMealThumb}" class=" w-full object-cover h-full" alt="">
              <div class="absolute bottom-0 overflow-hidden left-0 bg-white/70 w-full h-0 flex items-center transition-all duration-500 group-hover:h-full">
                <span class="mx-3 text-3xl font-medium">
                  ${resultData.meals[i].strMeal}
                </span>
              </div>
            </div>
      </button>`;
      }
      document.querySelector('.container').innerHTML=`<div class="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-6 grid-cols-1">
            ${cartona}
        </div>`;
        document.querySelector('.container.result .grid').innerHTML='' ;

      
    }
    catch(err){
        document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
    }
    
}

async function getDataId(id){
    try{
      document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
    let result = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let resultData = await result.json();
    let recipes =[];
    for(let index=1; index<=20; index++){
        if(resultData.meals[0][`strIngredient${index}`]!==''){
          recipes.push(resultData.meals[0][`strMeasure${index}`]+" "+resultData.meals[0][`strIngredient${index}`])
        }
      }
    let cartona=`<div class="details flex gap-5 w-full  text-white">
          <div class="w-1/3 ">
            <img src="${resultData.meals[0].strMealThumb}" class="w-full object-cover h-96 rounded-lg" alt="">
          <span class="text-3xl font-medium">${resultData.meals[0].strMeal}</span>
          </div>
          <div class="w-2/3">
            <h1 class="text-4xl font-medium mb-2">Instructions</h1>
            <p class="font-normal">${resultData.meals[0].strInstructions}</p>
            <p class="font-medium text-3xl my-2">Area : ${resultData.meals[0].strArea}</p>
            <p class="font-medium text-3xl my-2">Category : ${resultData.meals[0].strCategory}</p>
            <p class="font-medium text-3xl my-2">Recipes :</p>
            <div class="flex flex-wrap gap-2">
              ${Recipes(recipes)}
            </div>
            <p class="font-medium text-3xl my-6">Tags :</p>
            <button onclick="source( '${resultData.meals[0].strSource}')" class="py-2 px-5 rounded-md bg-green-700 text-white ">source</button>
            <button onclick="source( '${resultData.meals[0].strYoutube}')" class="py-2 px-5 rounded-md bg-red-500 text-white ">youtube</button>
          </div>
        </div>`;
      document.querySelector('.container').innerHTML=cartona;
      document.querySelector('.container.result .grid').innerHTML='' ;
    }
    catch{
      document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
    }
}




area.addEventListener('click', async function() {
  try{
    document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
  let cartona='' ;
  let result = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
  let resultData = await result.json();
  console.log(resultData);
  
  
  for(let i=0; i<resultData.meals.length;i++){
    cartona+=`<button onclick="listArea('${resultData.meals[i].strArea}', 'a')" class="details">
        <div class="relative h-28 overflow-hidden rounded-lg group flex flex-col content-center items-center">
              <i class="fa-solid fa-house text-white text-7xl"></i>
              <span class="mx-3 text-3xl font-medium text-white">${resultData.meals[i].strArea}</span>
            </div>
      </button>`
  }
  document.querySelector('.container').innerHTML=`<div class="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-6 grid-cols-1">
        ${cartona}
        </div>`;
        document.querySelector('.container.result .grid').innerHTML='' ;
        main.classList.toggle('w-64');
    content.classList.toggle("opacity-100");
    open.classList.toggle("hidden");
    close.classList.toggle("hidden");
    document.querySelector('.search').classList.toggle('ml-60');
    document.querySelector('.categories').classList.toggle('ml-60');
    document.querySelector('.area').classList.toggle('ml-60');
    document.querySelector('.ingredients').classList.toggle('ml-60');
    document.querySelector('.contact').classList.toggle('ml-60');

  }
  catch(err){
      document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
  }
  

})

async function listArea(nameArea, type){
  
  let name = nameArea;
  try{
    document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
      let result = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?${type}=${name}`);
      let resultData = await result.json();
      console.log(resultData);
      let cartona = "";
      for(let i=0; i<resultData.meals.length; i++){
        cartona+= `<button onclick="getDataId(${resultData.meals[i].idMeal})" class="details">
        <div class="relative h-80 overflow-hidden rounded-lg group ">
              <img src="${resultData.meals[i].strMealThumb}" class=" w-full object-cover h-full" alt="">
              <div class="absolute bottom-0 overflow-hidden left-0 bg-white/70 w-full h-0 flex items-center transition-all duration-500 group-hover:h-full">
                <span class="mx-3 text-3xl font-medium">
                  ${resultData.meals[i].strMeal}
                </span>
              </div>
            </div>
      </button>`;
      }
      document.querySelector('.container').innerHTML=`<div class="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-6 grid-cols-1">
            ${cartona}
        </div>`;
        document.querySelector('.container.result .grid').innerHTML='' ;

      
    }
    catch(err){
          document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
    } 
}


ingredients.addEventListener('click', async function() {
  try{
    main.classList.toggle('w-64');
    content.classList.toggle("opacity-100");
    open.classList.toggle("hidden");
    close.classList.toggle("hidden");
    document.querySelector('.search').classList.toggle('ml-60');
    document.querySelector('.categories').classList.toggle('ml-60');
    document.querySelector('.area').classList.toggle('ml-60');
    document.querySelector('.ingredients').classList.toggle('ml-60');
    document.querySelector('.contact').classList.toggle('ml-60');
    document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
  let cartona='' ;
  let result = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
  let resultData = await result.json();
  let firstTwenty = structuredClone(resultData.meals.slice(0, 20)) ;
  console.log(firstTwenty);
  
  
  for(let i=0; i<firstTwenty.length;i++){
    cartona+=`<button onclick="listArea('${firstTwenty[i].strIngredient}', 'i')"  class="details">
        <div class="relative h-64 overflow-hidden rounded-lg group flex flex-col content-center items-center">
              <i class="fa-solid fa-drumstick-bite text-white text-7xl"></i>
              <span class="mx-3 text-3xl font-medium text-white">${firstTwenty[i].strIngredient}</span>
              <span class="mx-3 text-1xl font-medium text-white">${limitation(firstTwenty[i].strDescription)}</span>
            </div>
      </button>`
  }
  
  document.querySelector('.container').innerHTML=`<div class="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-6 grid-cols-1">
        ${cartona}
        </div>`;
        document.querySelector('.container.result .grid').innerHTML='' ;
        

  }
  catch(err){
      document.querySelector('.container').innerHTML=`
      <span class="loader absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
`
  } 
  

})


contact.addEventListener('click', function(){
  document.querySelector('.container').innerHTML=`
  <<div class="grid grid-cols-1 w-1/3 mx-auto gap-3 ">
          <input oninput="validation(this)" id="name" type="text" placeholder="Enter Your Name" class="bg-white text-gray-700 p-2 rounded-sm">
          <div  class="bg-red-400 name hidden text-black p-3 rounded-sm text-center">Special characters and numbers not allowed</div>
          
          <input oninput="validation(this)" id="email" type="text" placeholder="Enter Your Email" class="bg-white text-gray-700 p-2 rounded-sm">
          <div class="bg-red-400 email hidden text-black p-3 rounded-sm text-center">Email not valid *exemple@yyy.zzz</div>
          
          <input oninput="validation(this)" id="phone" type="text" placeholder="Enter Your Phone" class="bg-white text-gray-700 p-2 rounded-sm">
          <div class="bg-red-400 phone hidden text-black p-3 rounded-sm text-center">Enter valid Phone Number</div>
          
          <input oninput="validation(this)" id="age" type="text" placeholder="Enter Your Age" class="bg-white text-gray-700 p-2 rounded-sm">
          <div class="bg-red-400 age hidden text-black p-3 rounded-sm text-center">Enter valid age</div>
          
          <input oninput="validation(this)" id="password" type="password" placeholder="Enter Your Password" class="bg-white text-gray-700 p-2 rounded-sm">
          <div class="bg-red-400 password hidden text-black p-3 rounded-sm text-center">Enter valid password *Minimum eight characters, at least one letter and one number:*</div>
          
          <input oninput="validation(this)"  id="repassword" type="password" placeholder="Enter Your Repassword" class="bg-white text-gray-700 p-2 rounded-sm">
          <div class="bg-red-400 repassword hidden text-black p-3 rounded-sm text-center">Enter valid repassword</div>
          
          <button disabled id="submitBtn"  class=" text-blue-800 border-blue-800 border-solid border-2 w-fit px-3 py-1 rounded-sm focus:bg-blue-800 focus:text-black  duration-200">submit</button>
        </div>
  `
  document.querySelector('.container.result .grid').innerHTML='' ;
  main.classList.toggle('w-64');
    content.classList.toggle("opacity-100");
    open.classList.toggle("hidden");
    close.classList.toggle("hidden");
    document.querySelector('.search').classList.toggle('ml-60');
    document.querySelector('.categories').classList.toggle('ml-60');
    document.querySelector('.area').classList.toggle('ml-60');
    document.querySelector('.ingredients').classList.toggle('ml-60');
    document.querySelector('.contact').classList.toggle('ml-60');
})

function validation(input) { 
  let data = input.value;
  let regex = {
    name : /^[A-Za-z][a-zA-Z .'_]*[A-Za-z][^-]$/ ,
    email : /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/ , 
    phone : /^01[0125][0-9]{8}$/gm ,
    age : /^\S[0-9]{1,3}$/ ,
    password : /^(?=.*[A-Za-z])(?=.*\d).{8,}$/ ,
  }

    let valid = false;
    if(input.id === "repassword"){
    let pass = document.getElementById("password").value;
    if(input.value === pass && pass !== ""){
      document.querySelector(`.${input.id}`).classList.add('hidden');
      valid = true;
    
    } else {
      document.querySelector(`.${input.id}`).classList.remove('hidden');
      valid = false;
    

    }
  } else {
    if (regex[input.id].test(data)){
        document.querySelector(`.${input.id}`).classList.add('hidden');
        valid = true;
        }
  else{
    document.querySelector(`.${input.id}`).classList.remove('hidden');
    valid = false;
    
    }
  }

  const allInputs = document.querySelectorAll('input');
let allValid = true;

allInputs.forEach(inp => {
  if(inp.id === "repassword") {
    const pass = document.getElementById("password").value;
    if(inp.value !== pass || inp.value === "") allValid = false;
  } else {
    if(!regex[inp.id]?.test(inp.value)) allValid = false;
  }
});


document.getElementById('submitBtn').disabled = !allValid;
  }

document.getElementById('submitBtn').addEventListener('submit', function(e){
  e.preventDefault();
});



  
  
  
  






