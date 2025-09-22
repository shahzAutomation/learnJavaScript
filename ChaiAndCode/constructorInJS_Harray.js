class RailwayForm {

    constructor(names, trainNo) {
        this.names = names,
        this.trainNo = trainNo
    }


    submit(){
        console.log(`${this.names} your form has been submitted... for train number ${this.trainNo}`);
        
    }
    cancel(){
        console.log(`${this.names} your form has been cancel... for train number ${this.trainNo}`);
        
    }
}

let shahbaz = new RailwayForm('shahbaz', 12386)
let Alam = new RailwayForm('Alam', 12286)
shahbaz.submit()
Alam.cancel()