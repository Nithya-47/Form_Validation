const form=document.querySelector('#form');
const username=document.querySelector('#username');
const email=document.querySelector('#email');
const password=document.querySelector('#password');
const cpassword=document.querySelector('#cpassword');
form.addEventListener('submit',(event)=>{
    event.preventDefault();
    validate();
});
const setError=(element,message)=>{
    const inputGroup=element.parentElement;
    const errorDisplay=inputGroup.querySelector('.error');
    errorDisplay.innerText=message;
    inputGroup.classList.add('error');
    inputGroup.classList.remove('success');
};
const setSuccess=element=>{
    const inputGroup=element.parentElement;
    const errorDisplay=inputGroup.querySelector('.error');
    errorDisplay.innerText='';
    inputGroup.classList.add('success');
    inputGroup.classList.remove('error');
}
const isValidEmail=email=>{
    const re=/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}
const validate=()=>{
    const usernameValue=username.value.trim();
    const emailValue=email.value.trim();
    const passwordValue=password.value.trim();
    const cpasswordValue=cpassword.value.trim();
    if(usernameValue===''){
        setError(username,'username is required');
    }
    else{
        setSuccess(username);
    }
    if(emailValue===''){
        setError(email,'email is required');
    }
    else if(!isValidEmail(emailValue)){
        setError(email,'provide a valid email address');
    }
    else{
        setSuccess(email);
    }
    if(passwordValue===''){
        setError(password,'password is required');
    }

    else if(passwordValue.length<8){
        setError(password,'password must be at least 8 characters');
    }
    else{
        setSuccess(password);
    }
    if(cpasswordValue===''){
        setError(cpassword,'please confirm your password');
    }
    else if(cpasswordValue!==passwordValue){
        setError(cpassword,'passwords do not match');
    }
    else{
        setSuccess(cpassword);
    }
};




