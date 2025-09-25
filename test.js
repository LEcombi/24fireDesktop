const get_User_Data = require('./api/get_user_data');

// async use of get_User_Data
(async () => {
    const user = await get_User_Data();
    console.log(user);
})();