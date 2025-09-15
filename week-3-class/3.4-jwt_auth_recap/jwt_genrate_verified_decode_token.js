const jwt = require('jsonwebtoken');

const value = {
  name: "devika",
  account:123123123
}
// const token =jwt.sign(value,"secret")
// console.log(token)

const verified =jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiZGV2aWthIiwiYWNjb3VudCI6MTIzMTIzMTIzLCJpYXQiOjE3MzA3ODM5MjB9.QU79KFQ8_DlVZTDL7fE8-QM4MA1BTEKGqER4LDCR2NY","secret")
console.log(verified)
