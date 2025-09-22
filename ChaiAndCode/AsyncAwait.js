//https://www.youtube.com/watch?v=6nv3qy3oNkc

// async - is a keyword that is used before a func to create async func
// eg: async function below
    /*async function getData() {

        }*/
//Diff b/w async func & Noemal func
// = async func always return a promise, async func always return a promise if you return 
// any single value also either string, boolean, nmber or any it will wrap in a promise &
// then return

    async function getData() {
        return "Shahbaz"
    }

    const dataPromise = getData() //it will wrap & return a promise
    console.log(dataPromise);  // Promise { 'Shahbaz' }

// Then how do I get data i.e shahbaz frm this promise
    dataPromise.then(result => console.log(result))

//Returning a promise example

const pro = new Promise((resolve, reject) => {
    resolve("Promise Resolved Val...");  
})

  async function getDatas() {
    return pro
  }

  const dtaPromise = getDatas()
  dtaPromise.then(res => console.log(res))

//<------------------------------------------------------------------------------->  
//Async await combo = is used to handle promises

//How promise was handle without Async await
    const prom = new Promise((resolve, reject) => {
    resolve("Promise Resolved status...");  
})

    function gtdata(){
        prom.then((res) => console.log(res))
    }
    gtdata();

//How promise works with Async await  
  const promm = new Promise((resolve, reject) => {
    resolve("Promise Resolved Value...");  
})
    async function handlePromise(){
       const val =  await promm   // await is a keyword that can only be used inside a async func
       console.log(val)
       
    }
    
handlePromise()

//<*************************************************************************************>
