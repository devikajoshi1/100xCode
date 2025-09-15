const mongoose = require( "mongoose");

mongoose. connect ("mongodb+srv://admin:devika123joshi@cluster0.fjwol.mongodb.net/userdata")
const User = mongoose.model( 'Users', { name: String, email: String,
password: String });

const user = new User ({
 name: 'Devika',
email: 'tzirw@example.com' ,
password: '123456'
}) ;
user .save();
res. json({
"msg": "User created successfully"
} )