const get_user_server = require('./api/get_user_server');

// async use of get_User_Data
(async () => {
    const user = await get_user_server();
    console.log(user);
    console.log(user.data.services)
})();