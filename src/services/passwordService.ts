export function generatePassword(passwordLength = 8): string {
    let charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let password = "";
    for (let index = 0; index < passwordLength; index++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return password;
}