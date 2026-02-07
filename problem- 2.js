function validOtp(otp) {
    
    if (typeof otp !== 'string') {
        return "Invalid";
    }

   
    if (otp.length === 8 && otp.slice(0, 3) === "ph-") {
       
        return true;
    } 
    else {
       
        return false;
    }
}


console.log(validOtp("ph-10985"));
console.log(validOtp("ph-1234"));
console.log(validOtp("abc-12345"));
console.log(validOtp(["ph-10985"]));
console.log(validOtp(12345678));