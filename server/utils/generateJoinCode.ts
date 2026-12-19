
export function generateJoinCode():string{
    let code = "";
    const allowedCharacters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

    for(let i = 0; i < 6; i++){
        let randomNum = Math.floor(Math.random() * allowedCharacters.length);
        code += allowedCharacters.charAt(randomNum);
    }
 
    return code;
}