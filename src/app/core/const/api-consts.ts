export const BaseUrl = 'https://localhost:7183';

export const ApiEndpoints = {
    register: `${BaseUrl}/Users`,    
    inquiries: `${BaseUrl}/Inquiry`,
    login: `${BaseUrl}/login`,
}


export const StorageKeys = {
    loggedInUser: "loggedInUser",
    authToken: "authToken"
}