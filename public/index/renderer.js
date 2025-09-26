
// use the api to get the user data
window.api.getData().then(data => {
    // get the users full name
    const user = data.data.firstname + ' ' + data.data.lastname;
    // get the users email
    const email = data.data.email
    // get the users profile picture
    const profile_picture = data.data.profile_image
    // get the users balance
    const balance = data.data.balance
    //display the data
    const userNameElem = document.getElementById('user-name');
    if (userNameElem) {
        userNameElem.innerText = user;
    }
    const profilePictureElem = document.getElementById('profile_picture')
    if (profilePictureElem) {
        profilePictureElem.src = profile_picture;
    }
    const emailElem = document.getElementById('email')
    if (emailElem) {
        emailElem.innerText = email;
    }
    const balanceElem = document.getElementById('balance')
    if (balanceElem) {
        balanceElem.innerText = 'balance: ' + balance;
    }
});