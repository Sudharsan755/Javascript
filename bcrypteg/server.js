const bcrypt= require('bcrypt');
async function passwordDemo()
{
    const password='welcome123';
    const hash1=await bcrypt.hash(password,10);
    const hash2=await bcrypt.hash(password,10);
    console.log('Original Password: ',password);
    console.log('\n First Hash: ',hash1);
    console.log('\n Second Hash: ',hash2);
    const result1 = await bcrypt.compare(password,hash1);
    console.log('\n Correct Password: ',result1);
    const result2 = await bcrypt.compare('wrong123',hash1);
    console.log('Incorrect Password: ',result2);    
}
passwordDemo();
