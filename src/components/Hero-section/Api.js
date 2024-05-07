import  axios  from "axios"
import { authBaseDomain,stage } from "../../constants/authApis"

export const tryForFree = (payload)=> {
    return axios.post(`${authBaseDomain}${stage}/support/freetrial`,payload)
}