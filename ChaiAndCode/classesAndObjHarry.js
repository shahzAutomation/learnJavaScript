class RailwayForm {
    submit(){
        console.log("For has been submitted...");
        
    }
    cancel(){
        console.log("This form is cancelled...");
        
    }
}

let shahbaz = new RailwayForm()
let Alam = new RailwayForm()

shahbaz.submit()
Alam.submit()
Alam.cancel()