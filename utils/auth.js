const fakeUser ={
    name:"Hari Prasad",
    email:"hariprasad@gmail.com"
}

async function loginViaApi(){
    const base64Payload = Buffer.from(JSON.stringify(fakeUser)).toString('base64');
    const fakeToken =`header.${base64Payload}.signature`;
    return fakeToken;
}
module.exports = {loginViaApi};