const zod = require("zod");
// if this is an array of number with atleast 1 input,
function validateInput(obj) {
    const schema = zod.object({
        email: zod. string(). email(),
        password: zod.string( ).min(8)
    })
    const response = schema.safeParse(obj);
    console. log (response);
}
validateInput({
    email: "hjarkirat@gmail.cmo",
    password: "123123123123"
});
