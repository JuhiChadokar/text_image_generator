const API_KEY='vk-Yuyw3s4jwwkh710o2DKcosx2F6uHQIvifO7Uqp2Sy8zUCS';
const API_URL='https://api.vyro.ai/v2/image/generations';
 
const imageResultElement=document.getElementById('imageResult'); 
const imageContainer=document.getElementById('imageContainer'); 


//function to genrate images
function generateImage(){
    //get imput from input fields
    const promptValue=document.getElementById('prompt').value;
    const styleValue =document.getElementById('dropdownStyles').value;
    const ratioValue=document.getElementById('dropdownRatio').value;
  
    //if prompt is empty
    if(!promptValue){
        alert("Please enter a prompt");
        return;
    }

    setLoadingState(true);

    var myHeaders = new Headers();
    myHeaders.append("Authorization", "Bearer "+API_KEY);

    //prepare form data for the api requests 
    const formData=new FormData();
    formData.append('prompt',promptValue);
    formData.append('style',styleValue);
    formData.append('aspect_ratio',ratioValue);

    var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body:formData ,
        redirect: 'follow'
     };

    fetch(API_URL, requestOptions)
        .then(response => response.blob())
        .then(blob => {
            //create an object URL for the blob
            const imageURL=URL.createObjectURL(blob);
            //set the image source to dispaly it
            imageResultElement.src=imageURL;
        
        })
        .catch(error => {
            console.log('error', error);
            alert('An error occured while generating the image. ')
        
        })

        .finally(() => { 
            //Restore the loading state
            setLoadingState(false);
        
        })


}

 function setLoadingState(isLoading){
    if(isLoading){
        imageResultElement.style.display='none';
        imageContainer.classList.add('loading');
    }
    else{
        imageResultElement.style.display='block';
        imageContainer.classList.remove('loading');
    }
 }

 function downloadImage(){
    const imageURL= imageResultElement.src;
    
    //if image URL  is empty
    if(!imageURL){
        alert('No image available for download. ');
        return;

    }

    //Create a temporary anchor element to initiate download
    const link= document.createElement('a');
    link.href=imageURL;
    link.download='ai-generated-image-jpg';
    link.click();
 }
