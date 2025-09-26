window.api.getData().then(data => {
    // get the users full name
    const user = data.data.firstname + ' ' + data.data.lastname;
    // get the users email
    const email = data.data.email
    // get the users profile picture
    const profile_picture = data.data.profile_image
    //display the data
    const userNameElem = document.getElementById('user-name');
    if (userNameElem) {
        userNameElem.innerText = user;
    }
    const emailElem = document.getElementById('profile_picture')
    if (emailElem) {
        emailElem.src = profile_picture;
    }
});