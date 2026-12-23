// // const response = fetch('https://fakestoreapi.com/products/1')
// // console.log(response);


// // async function get_data(){

// //     try{
// //         const response = await fetch('https://fakestoreapi.com/products/1')
// //         if (!response.ok) {
// //             throw new Error(`HTTP error! Status: ${response.status}`);
// //         }

// //         const result = await response.json();
// //         console.log(result);
// //     }catch{
// //         console.error('Fetch failed:', error.message);
// //     }

    
// // }

// // get_data()
// // // get_data().then(function(data){
// // //     console.log(data);
    
// // // })



// async function get_categories(){
//     const response = await fetch('https://fakestoreapi.com/products/categories')
//     const result = await response.json();
//     console.log(result);
    
// }

// get_categories()

// links = ["https://jsonplaceholder.typicode.com/users/1","https://jsonplaceholder.typicode.com/posts?userId=1"]


// async function get_data(){
//     const response = await fetch(links[1])
//     const result = await response.json();
//     console.log(result);
    
// }

// get_data();


// async function get_profile(naam){
//     link = "https://api.github.com/users/" + `${naam}`
//     const response = await fetch(link)
//     const result = await response.json();
//     console.log(result);
    
// }

// get_profile("krishsagar108")
async function get_profile(naam){
    link = "https://api.github.com/users/krishsagar108/repos"
    const response = await fetch(link)
    const result = await response.json();
    console.log(result);
    
}

get_profile("krishsagar108")